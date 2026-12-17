import {
  EXPECTED_CI_WORKFLOW_NAME,
  OFFICIAL_REPO_URL,
  OFFICIAL_STAGING_URL,
  OFFICIAL_STAGING_WORKER,
  acquireReleaseLock,
  assertNotProductionArgs,
  checkRemoteStagingDeployInProgress,
  findDbOrEdgeFunctionChanges,
  getChangedFilesBetween,
  getGhAvailability,
  getGitStatusEntries,
  isBranchMergedIntoOriginDevelop,
  isForbiddenToCommit,
  isPreexistingUntrackedDoc,
  isValidConventionalCommit,
  loadLocalDotEnv,
  redactSecrets,
  runTool,
  verifyExpectedCiApproved,
  writeReleaseState,
} from './lib/release-utils.mjs';

const args = process.argv.slice(2);
assertNotProductionArgs(args);
loadLocalDotEnv();

function readFlagValue(flagNames) {
  const names = Array.isArray(flagNames) ? flagNames : [flagNames];
  for (const name of names) {
    const idx = args.indexOf(name);
    if (idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith('--')) {
      return args[idx + 1];
    }
    const prefixed = args.find((a) => a.startsWith(`${name}=`));
    if (prefixed) return prefixed.slice(name.length + 1);
  }
  return null;
}

function readFilesList() {
  const list = [];
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if ((arg === '--files' || arg === '--file') && args[i + 1]) {
      for (const item of args[i + 1].split(',')) {
        const clean = item.trim().replace(/\\/g, '/');
        if (clean) list.push(clean);
      }
      i += 1;
    } else if (arg.startsWith('--files=')) {
      for (const item of arg.slice('--files='.length).split(',')) {
        const clean = item.trim().replace(/\\/g, '/');
        if (clean) list.push(clean);
      }
    } else if (arg.startsWith('--file=')) {
      const clean = arg.slice('--file='.length).trim().replace(/\\/g, '/');
      if (clean) list.push(clean);
    }
  }
  return Array.from(new Set(list));
}

const dryRun = args.includes('--dry-run');
const continueAfterMerge = args.includes('--continue-after-merge');
const ackDbChange = args.includes('--ack-db-change');
const forceRedeploy = args.includes('--force-redeploy');
const mode = (readFlagValue('--mode') || 'local').toLowerCase();
const commitMessage = readFlagValue(['--message', '-m']);
const prTitle = readFlagValue('--pr-title');
const prBody = readFlagValue('--pr-body');
const explicitFiles = readFilesList();

if (!['local', 'github-cd'].includes(mode)) {
  console.error(`[RELEASE:ERRO] --mode inválido: "${mode}". Use "local" ou "github-cd".`);
  process.exit(1);
}

function ensureSafeBranch() {
  const branch = runTool('git', ['branch', '--show-current'], { captureOnly: true }).stdout.trim();
  if (!branch) {
    throw new Error('Repositório em estado detached HEAD. Faça checkout em uma branch válida antes do release.');
  }
  if (branch === 'main') {
    throw new Error('Release contínuo em staging proibido a partir da branch "main" (produção).');
  }
  if (branch === 'feature/v4-design-system') {
    throw new Error(
      'Não continue desenvolvendo sobre a branch antiga "feature/v4-design-system". Crie uma nova branch a partir de "develop".'
    );
  }
  return branch;
}

function getRelevantDirtyEntries() {
  const entries = getGitStatusEntries();
  const preexistingIgnored = [];
  const relevantEntries = [];

  for (const entry of entries) {
    if (entry.untracked && isPreexistingUntrackedDoc(entry.path)) {
      preexistingIgnored.push(entry.path);
    } else {
      relevantEntries.push(entry);
    }
  }

  return { entries, preexistingIgnored, relevantEntries };
}

function fetchOriginAndCheckBranch(currentBranch) {
  console.log('\n[RELEASE 1/6] Atualizando referências remotas e verificando estado da branch...');
  runTool('git', ['fetch', 'origin', '--prune'], { captureOnly: true });

  const countsRes = runTool(
    'git',
    ['rev-list', '--left-right', '--count', `origin/develop...${currentBranch}`],
    { captureOnly: true }
  );
  const parts = countsRes.stdout.trim().split(/\s+/);
  const behindDevelop = Number(parts[0] || 0);
  const aheadDevelop = Number(parts[1] || 0);

  console.log(
    `[INFO] Branch "${currentBranch}" vs origin/develop: ahead=${aheadDevelop}, behind=${behindDevelop}`
  );

  let mergeInfo = { isAncestor: false, mergedPr: null, openPr: null, isMerged: false };
  if (currentBranch !== 'develop') {
    mergeInfo = isBranchMergedIntoOriginDevelop(currentBranch);
    if (mergeInfo.isMerged) {
      console.log(
        `[INFO] Branch "${currentBranch}" já integrada em origin/develop${mergeInfo.mergedPr ? ` (PR #${mergeInfo.mergedPr.number})` : ''}; rebase dispensado.`
      );
      return { behindDevelop, aheadDevelop, mergeInfo };
    }
  }

  if (currentBranch !== 'develop' && behindDevelop > 0) {
    const mergeTree = runTool(
      'git',
      ['merge-tree', '--write-tree', 'origin/develop', currentBranch],
      { captureOnly: true, allowFailure: true }
    );
    if (mergeTree.status !== 0) {
      throw new Error(
        `Conflito potencial detectado entre "${currentBranch}" e "origin/develop". Faça rebase/merge local e resolva antes do release.`
      );
    }
    throw new Error(
      `A branch "${currentBranch}" está ${behindDevelop} commit(s) atrás de origin/develop. Sincronize ("git rebase origin/develop") antes de prosseguir.`
    );
  }

  if (currentBranch === 'develop' && behindDevelop > 0 && aheadDevelop > 0) {
    throw new Error(
      `Sua branch local "develop" divergiu de "origin/develop" (ahead=${aheadDevelop}, behind=${behindDevelop}). Resolva antes de continuar.`
    );
  }

  return { behindDevelop, aheadDevelop, mergeInfo };
}

function selectAndValidateFiles(currentBranch) {
  const { entries, preexistingIgnored, relevantEntries } = getRelevantDirtyEntries();

  if (preexistingIgnored.length > 0) {
    console.log(
      `[INFO] Preservando ${preexistingIgnored.length} arquivo(s)/diretório(s) não rastreados locais em docs/ fora do commit.`
    );
  }

  const branchCommittedDiff =
    currentBranch !== 'develop' ? getChangedFilesBetween('origin/develop', 'HEAD') : [];

  if (relevantEntries.length === 0) {
    const dbChangesCommitted = findDbOrEdgeFunctionChanges(branchCommittedDiff);
    if (dbChangesCommitted.length > 0 && !ackDbChange) {
      throw new Error(
        `Alterações já commitadas na branch em banco/Edge Function (${dbChangesCommitted.join(', ')}). Exige procedimento coordenado e aprovação explícita (--ack-db-change).`
      );
    }
    return { selectedFiles: [], hasUncommittedWork: false, branchCommittedDiff };
  }

  if (currentBranch === 'develop' && !dryRun) {
    throw new Error(
      'Alterações não commitadas na branch "develop". Crie uma branch de tarefa (feature/*, fix/* ou chore/*) a partir de develop para seguir o fluxo com PR e CI.'
    );
  }

  const stagedFiles = entries
    .filter((e) => e.code[0] !== ' ' && e.code[0] !== '?')
    .map((e) => e.path);

  const selectedFiles = explicitFiles.length > 0 ? explicitFiles : stagedFiles;
  if (selectedFiles.length === 0) {
    const sampleList = relevantEntries.slice(0, 12).map((e) => `${e.code} ${e.path}`).join('\n - ');
    throw new Error(
      `Nenhum arquivo selecionado explicitamente (git add . é proibido). Informe --files <caminho1,caminho2,...> ou selecione com "git add <arquivo>":\n - ${sampleList}`
    );
  }

  for (const file of selectedFiles) {
    const forbiddenReason = isForbiddenToCommit(file);
    if (forbiddenReason) {
      throw new Error(`Arquivo bloqueado no commit seletivo ("${file}"): ${forbiddenReason}.`);
    }
    const isKnown = relevantEntries.some((e) => e.path === file);
    const trackedCheck = runTool('git', ['ls-files', '--error-unmatch', file], {
      captureOnly: true,
      allowFailure: true,
    });
    if (!isKnown && trackedCheck.status !== 0) {
      throw new Error(`Arquivo informado em --files não existe nem está modificado: "${file}".`);
    }
  }

  const dbOrEdgeChanges = findDbOrEdgeFunctionChanges([...selectedFiles, ...branchCommittedDiff]);
  if (dbOrEdgeChanges.length > 0 && !ackDbChange) {
    throw new Error(
      `Alteração detectada no diff completo da tarefa em supabase/migrations/ ou supabase/functions/ (${dbOrEdgeChanges.join(', ')}). Mudanças de banco/Edge Function exigem procedimento coordenado e aprovação explícita (--ack-db-change).`
    );
  }

  if (!commitMessage) {
    throw new Error(
      'Informe a mensagem de commit seguindo Conventional Commits via --message "<tipo>(escopo): descrição".'
    );
  }
  if (!isValidConventionalCommit(commitMessage)) {
    throw new Error(
      `Mensagem fora do padrão Conventional Commits: "${commitMessage}". Ex.: "fix(ui): adjust contrast on mobile cards".`
    );
  }

  return { selectedFiles, hasUncommittedWork: true, branchCommittedDiff };
}

function createOrUpdatePullRequest(currentBranch, ghInfo, headSha) {
  if (!ghInfo.installed || !ghInfo.authenticated) {
    const compareUrl = `${OFFICIAL_REPO_URL}/compare/develop...${encodeURIComponent(currentBranch)}?expand=1`;
    writeReleaseState({
      branch: currentBranch,
      headSha,
      phase: 'pr_manual',
      status: 'paused',
      compareUrl,
      nextAction: 'Abrir PR para develop, aguardar CI e retomar com npm run release:staging -- --continue-after-merge',
    });
    console.log('\n[PAUSADO: AGUARDANDO PR/CI MANUAL]');
    console.log(` - Motivo: GitHub CLI ("gh") ${!ghInfo.installed ? 'não instalado' : 'não autenticado'}.`);
    console.log(` - Abra o Pull Request (${currentBranch} -> develop) em:\n   ${compareUrl}`);
    console.log(' - Após aprovação do CI e merge do PR em develop, retome com:\n   npm run release:staging -- --continue-after-merge\n');
    return { status: 'paused', compareUrl };
  }

  console.log('\n[RELEASE 4/6] Gerenciando Pull Request e aprovação real do GitHub Actions...');
  const listRes = runTool(
    'gh',
    ['pr', 'list', '--head', currentBranch, '--base', 'develop', '--state', 'open', '--json', 'number,url,headRefOid'],
    { captureOnly: true }
  );
  const existingPrs = JSON.parse(listRes.stdout.trim() || '[]');
  let prNumber = existingPrs[0]?.number;
  let prUrl = existingPrs[0]?.url;

  if (!prNumber) {
    const title = prTitle || commitMessage || `chore(release): ${currentBranch}`;
    const body =
      prBody ||
      [
        '## Resumo',
        `- Integração contínua da branch \`${currentBranch}\` para \`develop\` via \`npm run release:staging\`.`,
        '',
        '## Checklist',
        '- [x] `npm run validate` executado localmente',
        `- [ ] \`${EXPECTED_CI_WORKFLOW_NAME}\` (\`ci.yml\`) aprovado no GitHub Actions`,
        '- [ ] Deploy em `autoconecta-staging` (quando aplicável) + `npm run health:staging` validados',
      ].join('\n');

    const createRes = runTool(
      'gh',
      ['pr', 'create', '--base', 'develop', '--head', currentBranch, '--title', title, '--body', body],
      { captureOnly: true }
    );
    prUrl = createRes.stdout.trim().split(/\r?\n/).pop();
    const viewAfter = runTool(
      'gh',
      ['pr', 'view', prUrl, '--json', 'number,url'],
      { captureOnly: true }
    );
    const parsedPr = JSON.parse(viewAfter.stdout.trim());
    prNumber = parsedPr.number;
    prUrl = parsedPr.url;
  }

  console.log(`[INFO] Pull Request #${prNumber}: ${prUrl}`);
  const ciResult = verifyExpectedCiApproved({ headSha, waitSeconds: 30 });

  if (!ciResult.ok) {
    if (ciResult.status === 'missing') {
      writeReleaseState({
        branch: currentBranch,
        headSha,
        prNumber,
        prUrl,
        phase: 'ci_missing',
        status: 'paused',
        reason: ciResult.detail,
        nextAction: `Verifique GitHub Actions para PR #${prNumber} e retome com npm run release:staging -- --continue-after-merge`,
      });
      console.log(`\n[PAUSADO: CI OBRIGATÓRIO NÃO EXECUTADO]`);
      console.log(` - Pull Request #${prNumber}: ${prUrl}`);
      console.log(` - Diagnóstico: ${ciResult.detail}`);
      console.log(
        ' - O pipeline não realiza merge sem aprovação real de "CI — Validação e Testes Integrados".\n - Após o CI concluir e o PR ser integrado, retome com:\n   npm run release:staging -- --continue-after-merge\n'
      );
      return { status: 'paused', prNumber, prUrl };
    }
    throw new Error(ciResult.detail);
  }

  console.log(`[OK] ${ciResult.detail}`);

  const stateRes = runTool(
    'gh',
    ['pr', 'view', String(prNumber), '--json', 'mergeStateStatus,reviewDecision,url'],
    { captureOnly: true }
  );
  const state = JSON.parse(stateRes.stdout.trim());

  if (state.reviewDecision === 'REVIEW_REQUIRED' || state.reviewDecision === 'CHANGES_REQUESTED') {
    writeReleaseState({
      branch: currentBranch,
      headSha,
      prNumber,
      prUrl: state.url,
      phase: 'review_required',
      status: 'paused',
      reviewDecision: state.reviewDecision,
    });
    console.log(`\n[PAUSADO: REVISÃO OBRIGATÓRIA] PR #${prNumber} requer aprovação humana (${state.reviewDecision}): ${state.url}`);
    return { status: 'paused', prNumber, prUrl: state.url };
  }

  if (state.mergeStateStatus === 'BLOCKED') {
    writeReleaseState({
      branch: currentBranch,
      headSha,
      prNumber,
      prUrl: state.url,
      phase: 'branch_protection_blocked',
      status: 'paused',
      mergeStateStatus: state.mergeStateStatus,
    });
    console.log(`\n[PAUSADO: PROTEÇÃO DE BRANCH] PR #${prNumber} bloqueado por política do repositório: ${state.url}`);
    return { status: 'paused', prNumber, prUrl: state.url };
  }

  console.log(`[INFO] Integrando PR #${prNumber} em develop...`);
  runTool('gh', ['pr', 'merge', String(prNumber), '--merge']);
  return { status: 'merged', prNumber, prUrl };
}

function waitForGithubActionsStagingDeploy(targetSha) {
  const ghInfo = getGhAvailability();
  if (!ghInfo.installed || !ghInfo.authenticated) {
    throw new Error(
      'Modo "--mode github-cd" exige GitHub CLI ("gh") autenticado para acompanhar o workflow deploy-staging.yml sem executar deploy concorrente.'
    );
  }
  console.log(`\n[RELEASE 5/6] Acompanhando deploy via GitHub Actions (deploy-staging.yml) para ${targetSha.slice(0, 7)}...`);
  const listRes = runTool(
    'gh',
    ['run', 'list', '--workflow', 'deploy-staging.yml', '--branch', 'develop', '--limit', '5', '--json', 'databaseId,headSha,status,conclusion'],
    { captureOnly: true }
  );
  const runs = JSON.parse(listRes.stdout.trim() || '[]');
  const matching = runs.find((r) => r.headSha === targetSha);
  if (!matching) {
    throw new Error(
      `Nenhuma execução de deploy-staging.yml encontrada para o SHA ${targetSha}. Verifique se STAGING_DEPLOY_ENABLED=true no Environment staging.`
    );
  }
  runTool('gh', ['run', 'watch', String(matching.databaseId), '--exit-status'], { passthrough: true });
  runTool('node', ['scripts/health-staging.mjs', '--url', OFFICIAL_STAGING_URL]);
}

function handleContinueAfterMerge(currentBranch, mergeInfo) {
  const { preexistingIgnored, relevantEntries } = getRelevantDirtyEntries();
  if (preexistingIgnored.length > 0) {
    console.log(
      `[INFO] Preservando ${preexistingIgnored.length} item(ns) não rastreado(s) locais em docs/.`
    );
  }
  if (relevantEntries.length > 0) {
    throw new Error(
      `Existem alterações locais não commitadas; parando sem descartar arquivos:\n - ${relevantEntries.map((e) => `${e.code} ${e.path}`).join('\n - ')}`
    );
  }

  if (currentBranch !== 'develop' && !mergeInfo.isMerged) {
    const openMsg = mergeInfo.openPr
      ? `PR #${mergeInfo.openPr.number} ainda está aberto (${mergeInfo.openPr.url}).`
      : `A branch "${currentBranch}" ainda não foi integrada em origin/develop.`;
    writeReleaseState({
      branch: currentBranch,
      phase: 'awaiting_merge',
      status: 'paused',
      prNumber: mergeInfo.openPr?.number || null,
      prUrl: mergeInfo.openPr?.url || null,
    });
    console.log(`\n[PAUSADO: AGUARDANDO MERGE EM DEVELOP] ${openMsg}\n`);
    return { paused: true, exitCode: 3 };
  }

  console.log('\n[RELEASE 2/6] Sincronizando develop ANTES de validar o commit que será publicado...');
  if (currentBranch !== 'develop') {
    runTool('git', ['checkout', 'develop']);
  }
  runTool('git', ['pull', '--ff-only', 'origin', 'develop']);

  console.log('\n[RELEASE 3/6] Executando npm run validate sobre develop sincronizada...');
  runTool('node', ['scripts/validate.mjs']);
  return { paused: false };
}

function main() {
  console.log(
    `\n=== AutoConecta — Pipeline Contínuo de Release Homologação${dryRun ? ' [DRY-RUN]' : ''} ===`
  );
  console.log(`[INFO] Modo de deploy configurado: ${mode}`);

  const currentBranch = ensureSafeBranch();
  const lock = dryRun
    ? { release() {} }
    : acquireReleaseLock('release:staging', currentBranch);

  try {
    if (!dryRun) {
      checkRemoteStagingDeployInProgress();
    }

    const { mergeInfo } = fetchOriginAndCheckBranch(currentBranch);
    const ghInfo = getGhAvailability();
    console.log(
      `[INFO] GitHub CLI: ${ghInfo.installed ? (ghInfo.authenticated ? 'instalado e autenticado' : 'instalado (não autenticado)') : 'não instalado'}`
    );

    if (continueAfterMerge) {
      const outcome = handleContinueAfterMerge(currentBranch, mergeInfo);
      if (outcome.paused) {
        process.exitCode = outcome.exitCode || 3;
        return;
      }
    } else if (currentBranch !== 'develop' && mergeInfo.isMerged && getRelevantDirtyEntries().relevantEntries.length === 0) {
      console.log('\n[INFO] Branch atual já integrada e sem alterações pendentes; prosseguindo para sincronização de develop...');
      const outcome = handleContinueAfterMerge(currentBranch, mergeInfo);
      if (outcome.paused) {
        process.exitCode = outcome.exitCode || 3;
        return;
      }
    } else {
      const { selectedFiles, hasUncommittedWork } = selectAndValidateFiles(currentBranch);

      console.log('\n[RELEASE 2/6] Executando validações obrigatórias (npm run validate)...');
      runTool('node', ['scripts/validate.mjs']);

      if (dryRun) {
        console.log('\n[DRY-RUN] Resumo simulado do pipeline completo (sem commits, push ou deploy real):');
        console.log(` - Branch atual:         ${currentBranch}`);
        console.log(` - Arquivos seletivos:   ${selectedFiles.length > 0 ? selectedFiles.join(', ') : '(nenhum arquivo novo a commitar)'}`);
        console.log(` - Commit planejado:     ${commitMessage || '(já commitado na branch)'}`);
        console.log(` - Integração alvo:      ${currentBranch} -> PR -> develop (sem --force)`);
        console.log(` - Validação CI:         exige "${EXPECTED_CI_WORKFLOW_NAME}" aprovado (ci.yml)`);
        console.log(` - Deploy homologação:   ${mode === 'local' ? 'deploy-staging.mjs --dry-run (idempotente)' : 'GitHub Actions CD + health-staging.mjs'}`);
        runTool('node', ['scripts/deploy-staging.mjs', '--dry-run']);
        console.log('\n[DRY-RUN:OK] Fluxo release:staging validado sem efeitos colaterais.\n');
        return;
      }

      if (hasUncommittedWork) {
        console.log(`\n[RELEASE 3/6] Commit seletivo (${selectedFiles.length} arquivo(s)) e push sem --force...`);
        runTool('git', ['add', '--', ...selectedFiles]);
        runTool('git', ['commit', '-m', commitMessage]);
      } else {
        console.log('\n[RELEASE 3/6] Nenhuma alteração pendente; utilizando commits já presentes na branch.');
      }

      const branchHeadSha = runTool('git', ['rev-parse', 'HEAD'], { captureOnly: true }).stdout.trim();
      if (currentBranch !== 'develop') {
        runTool('git', ['push', '-u', 'origin', currentBranch]);
        const prOutcome = createOrUpdatePullRequest(currentBranch, ghInfo, branchHeadSha);
        if (prOutcome.status === 'paused') {
          process.exitCode = 3;
          return;
        }
      }

      console.log('\n[RELEASE 5/6] Sincronizando branch develop com o commit exato aprovado...');
      runTool('git', ['checkout', 'develop']);
      runTool('git', ['pull', '--ff-only', 'origin', 'develop']);
    }

    const localDevelopSha = runTool('git', ['rev-parse', 'HEAD'], { captureOnly: true }).stdout.trim();
    const originDevelopSha = runTool('git', ['rev-parse', 'origin/develop'], {
      captureOnly: true,
    }).stdout.trim();

    if (localDevelopSha !== originDevelopSha) {
      throw new Error(
        `SHA de develop (${localDevelopSha}) não corresponde a origin/develop (${originDevelopSha}).`
      );
    }

    if (dryRun) {
      runTool('node', ['scripts/deploy-staging.mjs', '--dry-run']);
      console.log('\n[DRY-RUN:OK] Release simulado concluído em develop.');
      return;
    }

    const childDeployArgs = ['scripts/deploy-staging.mjs'];
    if (forceRedeploy) childDeployArgs.push('--force-redeploy');
    if (ackDbChange) childDeployArgs.push('--ack-db-change');

    if (mode === 'github-cd') {
      waitForGithubActionsStagingDeploy(localDevelopSha);
    } else {
      console.log('\n[RELEASE 6/6] Avaliando publicação em homologação e executando health check...');
      runTool('node', childDeployArgs, {
        env: { AUTOCONECTA_RELEASE_LOCK_PID: String(process.pid) },
      });
    }

    writeReleaseState({
      branch: 'develop',
      commitSha: localDevelopSha,
      mode,
      phase: 'completed',
      status: 'succeeded',
    });

    console.log('\n[RELEASE:OK] Fluxo contínuo em homologação concluído com sucesso.');
    console.log(` - Worker: ${OFFICIAL_STAGING_WORKER}`);
    console.log(` - URL:    ${OFFICIAL_STAGING_URL}`);
    console.log(` - SHA:    ${localDevelopSha}\n`);
  } catch (err) {
    if (!dryRun) {
      writeReleaseState({
        branch: currentBranch,
        mode,
        phase: 'error',
        status: 'failed',
        error: redactSecrets(err.message || String(err)),
        resumeHint: 'Após corrigir a causa, execute: npm run release:staging -- --continue-after-merge',
      });
    }
    throw err;
  } finally {
    lock.release();
  }
}

try {
  main();
} catch (err) {
  console.error(`\n[RELEASE:FALHA] ${redactSecrets(err.message || String(err))}`);
  process.exit(err.exitCode || 1);
}
