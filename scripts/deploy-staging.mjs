import {
  OFFICIAL_ACCOUNT_ID,
  OFFICIAL_STAGING_REQUIRED_SECRETS,
  OFFICIAL_STAGING_URL,
  OFFICIAL_STAGING_WORKER,
  acquireReleaseLock,
  appendDeployHistory,
  assertNotProductionArgs,
  checkRemoteStagingDeployInProgress,
  findDbOrEdgeFunctionChanges,
  getChangedFilesBetween,
  getGhAvailability,
  getGitStatusEntries,
  hasRuntimeAffectingChanges,
  isPreexistingUntrackedDoc,
  listStagingDeployments,
  loadLocalDotEnv,
  parseWranglerConfig,
  readDeployHistory,
  redactSecrets,
  runTool,
  verifyCloudflareIdentity,
  verifyExpectedCiApproved,
} from './lib/release-utils.mjs';

const args = process.argv.slice(2);
assertNotProductionArgs(args);
loadLocalDotEnv();

const dryRun = args.includes('--dry-run');
const forceRedeploy = args.includes('--force-redeploy');
const ackDbChange = args.includes('--ack-db-change');

function checkWorkspaceCleanliness() {
  const entries = getGitStatusEntries();
  const blocking = [];
  const ignoredDocs = [];

  for (const entry of entries) {
    if (!entry.untracked) {
      blocking.push(`${entry.code} ${entry.path}`);
    } else if (isPreexistingUntrackedDoc(entry.path)) {
      ignoredDocs.push(entry.path);
    } else {
      blocking.push(`?? ${entry.path}`);
    }
  }

  if (ignoredDocs.length > 0) {
    console.log(
      `[INFO] Arquivos locais não rastreados de auditoria/métricas preservados fora do deploy (${ignoredDocs.length} itens em docs/).`
    );
  }

  if (blocking.length > 0) {
    if (dryRun) {
      console.log(
        `[DRY-RUN][AVISO] Workspace possui alterações pendentes (bloqueadas em deploy real):\n - ${blocking.join('\n - ')}`
      );
    } else {
      throw new Error(
        `Workspace não está limpo. Versione/integre antes de publicar em staging:\n - ${blocking.join('\n - ')}`
      );
    }
  } else {
    console.log('[OK] Workspace Git limpo para publicação.');
  }
}

function getMergeCommitSecondParent(sha) {
  const res = runTool('git', ['rev-parse', '--verify', `${sha}^2`], {
    captureOnly: true,
    allowFailure: true,
  });
  return res.status === 0 ? res.stdout.trim() : null;
}

function verifyApprovedDevelopCommit(previousCommitSha) {
  runTool('git', ['fetch', 'origin', 'develop'], { captureOnly: true });
  const branch = runTool('git', ['branch', '--show-current'], { captureOnly: true }).stdout.trim();
  const localSha = runTool('git', ['rev-parse', 'HEAD'], { captureOnly: true }).stdout.trim();
  const originDevelopSha = runTool('git', ['rev-parse', 'origin/develop'], {
    captureOnly: true,
  }).stdout.trim();

  if (branch === 'main') {
    throw new Error('Branch "main" é exclusiva de produção e bloqueada para deploy:staging.');
  }

  if (!dryRun) {
    if (branch !== 'develop') {
      throw new Error(
        `Deploy real de homologação exige checkout na branch "develop" (atual: "${branch || 'detached'}"). Use npm run release:staging.`
      );
    }
    if (localSha !== originDevelopSha) {
      throw new Error(
        `HEAD local (${localSha.slice(0, 7)}) diverge de origin/develop (${originDevelopSha.slice(0, 7)}). Sincronize o commit aprovado antes de publicar.`
      );
    }
  } else {
    console.log(
      `[DRY-RUN] Branch atual="${branch || 'detached'}" (${localSha.slice(0, 7)}) | origin/develop=${originDevelopSha.slice(0, 7)}`
    );
  }

  const headChangedRes = runTool('git', ['diff-tree', '--no-commit-id', '--name-only', '-r', 'HEAD'], {
    captureOnly: true,
    allowFailure: true,
  });
  const headFiles = headChangedRes.stdout.split(/\r?\n/).filter(Boolean);
  const changedSinceLastDeploy =
    previousCommitSha && previousCommitSha !== localSha
      ? getChangedFilesBetween(previousCommitSha, localSha)
      : headFiles;

  const dbOrEdgeChanges = findDbOrEdgeFunctionChanges([...headFiles, ...changedSinceLastDeploy]);
  if (dbOrEdgeChanges.length > 0 && !dryRun && !ackDbChange) {
    throw new Error(
      `Alterações de banco/Edge Function detectadas no histórico recente (${dbOrEdgeChanges.join(', ')}). Aplique migrations/Edge Functions coordenadamente com backup e utilize --ack-db-change após concluir.`
    );
  }
  if (dbOrEdgeChanges.length > 0) {
    console.log(
      `[AVISO:BANCO/EDGE] Intervalo inclui alterações em: ${dbOrEdgeChanges.join(', ')}. Este script publica exclusivamente o Worker.`
    );
  }

  return { branch, localSha, originDevelopSha, changedSinceLastDeploy };
}

function verifyReviewAndCiApproval(localSha) {
  const ghInfo = getGhAvailability();
  if (!ghInfo.installed || !ghInfo.authenticated) {
    if (!dryRun) {
      throw new Error(
        'GitHub CLI ("gh") autenticado é obrigatório para confirmar PR integrado e aprovação do CI antes do deploy.'
      );
    }
    return;
  }

  const prRes = runTool(
    'gh',
    ['pr', 'list', '--state', 'merged', '--base', 'develop', '--search', localSha, '--limit', '5', '--json', 'number,url,mergeCommit,headRefOid'],
    { captureOnly: true, allowFailure: true }
  );

  let mergedPr = null;
  if (prRes.status === 0 && prRes.stdout.trim()) {
    try {
      const prs = JSON.parse(prRes.stdout.trim());
      mergedPr =
        (Array.isArray(prs) ? prs : []).find(
          (p) => p?.mergeCommit?.oid === localSha || p?.headRefOid === localSha
        ) || null;
    } catch {
      mergedPr = null;
    }
  }

  const secondParentSha = getMergeCommitSecondParent(localSha);
  if (!mergedPr && !secondParentSha && !dryRun) {
    throw new Error(
      `Commit ${localSha.slice(0, 7)} não corresponde a um Pull Request integrado em develop. Publique apenas código revisado via PR aprovado.`
    );
  }

  const ciResult = verifyExpectedCiApproved({
    headSha: mergedPr?.headRefOid || secondParentSha || localSha,
    mergeCommitSha: localSha,
    waitSeconds: 0,
  });

  if (ciResult.ok) {
    console.log(`[OK] ${ciResult.detail}`);
    return;
  }

  if (dryRun) {
    console.log(`[DRY-RUN][AVISO:CI] ${ciResult.detail}`);
    return;
  }

  throw new Error(`Deploy bloqueado por ausência de aprovação real do CI: ${ciResult.detail}`);
}

function verifyStagingSecretsPresent() {
  const res = runTool('wrangler', ['secret', 'list', '--env', 'staging'], { captureOnly: true });
  let parsed;
  try {
    parsed = JSON.parse(res.stdout.trim());
  } catch {
    throw new Error('Não foi possível ler a lista de secrets do Worker autoconecta-staging.');
  }

  const presentNames = new Set((Array.isArray(parsed) ? parsed : []).map((item) => item?.name).filter(Boolean));
  const missing = OFFICIAL_STAGING_REQUIRED_SECRETS.filter((name) => !presentNames.has(name));
  if (missing.length > 0) {
    throw new Error(`Secrets obrigatórios ausentes em autoconecta-staging: ${missing.join(', ')}`);
  }

  console.log(
    `[OK] Secrets de homologação preservados (${OFFICIAL_STAGING_REQUIRED_SECRETS.length}/${OFFICIAL_STAGING_REQUIRED_SECRETS.length}: ${OFFICIAL_STAGING_REQUIRED_SECRETS.join(', ')}).`
  );
}

function main() {
  console.log(
    `\n=== AutoConecta — Deploy Homologação (${OFFICIAL_STAGING_WORKER}${dryRun ? ' [DRY-RUN]' : ''}) ===`
  );

  const lock = dryRun
    ? { release() {} }
    : acquireReleaseLock('deploy:staging', 'develop');

  let localSha = null;
  let previousVersionId = null;

  try {
    const config = parseWranglerConfig();
    console.log(
      `[OK] wrangler.jsonc válido: account=${config.account_id}, worker=${config.env.staging.name}, hyperdrive=${config.env.staging.hyperdrive[0].id}`
    );

    if (!dryRun) {
      checkRemoteStagingDeployInProgress();
    }

    const history = readDeployHistory();
    const lastDeployEntry = [...history].reverse().find((item) => item?.action === 'deploy');
    const previousCommitSha = lastDeployEntry?.commitSha || null;

    checkWorkspaceCleanliness();
    const commitInfo = verifyApprovedDevelopCommit(previousCommitSha);
    localSha = commitInfo.localSha;

    verifyReviewAndCiApproval(localSha);

    verifyCloudflareIdentity();
    console.log(`[OK] Conta Cloudflare autenticada confirmada (${OFFICIAL_ACCOUNT_ID}).`);

    verifyStagingSecretsPresent();

    const deploymentsBefore = listStagingDeployments();
    previousVersionId = deploymentsBefore[0]?.versionId || null;

    console.log(
      `[INFO] Versão ativa antes do deploy: ${previousVersionId || 'não identificada'} (commit anterior: ${previousCommitSha ? previousCommitSha.slice(0, 7) : 'não registrado'})`
    );

    const sameShaActive =
      !forceRedeploy &&
      previousCommitSha === localSha &&
      lastDeployEntry?.versionId &&
      lastDeployEntry.versionId === previousVersionId;

    const nonRuntimeOnlySinceDeploy =
      !forceRedeploy &&
      previousCommitSha &&
      lastDeployEntry?.versionId === previousVersionId &&
      commitInfo.changedSinceLastDeploy.length > 0 &&
      !hasRuntimeAffectingChanges(commitInfo.changedSinceLastDeploy);

    if (sameShaActive || nonRuntimeOnlySinceDeploy) {
      const skipReason = sameShaActive
        ? `Commit ${localSha.slice(0, 7)} já está publicado como versão ativa (${previousVersionId}).`
        : `Apenas arquivos fora do runtime (scripts/docs) foram alterados desde ${previousCommitSha.slice(0, 7)}; republicação do Worker dispensada.`;

      if (dryRun) {
        console.log(`[DRY-RUN][IDEMPOTENTE] ${skipReason} (use --force-redeploy para forçar).`);
      } else {
        console.log(`\n[DEPLOY:SKIP] ${skipReason}`);
        console.log('[INFO] Executando health check para confirmar homologação saudável...');
        runTool('node', ['scripts/health-staging.mjs', '--url', OFFICIAL_STAGING_URL]);
        return;
      }
    }

    console.log('\n[DEPLOY 1/3] Executando build completo (npm run build)...');
    runTool('npm', ['run', 'build'], { env: { NODE_ENV: 'production' } });

    console.log('\n[DEPLOY 2/3] Executando Wrangler dry-run (--env staging)...');
    runTool('wrangler', [
      'deploy',
      '--env',
      'staging',
      '--dry-run',
      '--outdir',
      '.wrangler/dry-run-staging',
    ]);

    if (dryRun) {
      console.log('\n[DRY-RUN:OK] Simulação de deploy em staging validada sem alterações remotas:');
      console.log(` - Worker destino: ${OFFICIAL_STAGING_WORKER}`);
      console.log(` - URL destino:    ${OFFICIAL_STAGING_URL}`);
      console.log(` - Versão atual:   ${previousVersionId || 'N/D'}`);
      console.log(` - HEAD analisado: ${localSha}`);
      console.log(' - Migrations/Seeds/Edge Functions/Produção: NÃO EXECUTADOS');
      return;
    }

    console.log('\n[DEPLOY 3/3] Publicando Worker autoconecta-staging (npx wrangler deploy --env staging)...');
    const deployRes = runTool('wrangler', ['deploy', '--env', 'staging']);
    const match = deployRes.stdout.match(/Current Version ID:\s*([0-9a-f-]{36})/i);
    const deploymentsAfter = listStagingDeployments();
    const newVersionId = match?.[1] || deploymentsAfter[0]?.versionId || null;

    if (!newVersionId) {
      throw new Error('Deploy executado, mas não foi possível confirmar o novo Worker Version ID.');
    }

    appendDeployHistory({
      timestamp: new Date().toISOString(),
      action: 'deploy',
      worker: OFFICIAL_STAGING_WORKER,
      url: OFFICIAL_STAGING_URL,
      commitSha: localSha,
      previousCommitSha,
      previousVersionId,
      versionId: newVersionId,
    });

    console.log(`\n[OK] Worker publicado com Version ID: ${newVersionId}`);
    console.log('[INFO] Executando health check automático pós-deploy...');

    try {
      runTool('node', ['scripts/health-staging.mjs', '--url', OFFICIAL_STAGING_URL]);
    } catch (err) {
      console.error('\n[ALERTA:CRITICO] Health check pós-deploy falhou!');
      if (previousVersionId) {
        console.error(
          `[ROLLBACK:SUGERIDO] Para restaurar a versão anterior do Worker (sem alterar o banco), execute:\n  npm run rollback:staging -- --version ${previousVersionId}`
        );
      }
      throw err;
    }

    console.log('\n[DEPLOY:OK] Publicação e health check de homologação concluídos com sucesso.');
    console.log(` - URL:            ${OFFICIAL_STAGING_URL}`);
    console.log(` - Commit SHA:     ${localSha}`);
    console.log(` - Version ID:     ${newVersionId}`);
    console.log(` - Anterior:       ${previousVersionId || 'N/D'}\n`);
  } catch (err) {
    if (!dryRun && localSha) {
      appendDeployHistory({
        timestamp: new Date().toISOString(),
        action: 'deploy_failed',
        worker: OFFICIAL_STAGING_WORKER,
        url: OFFICIAL_STAGING_URL,
        commitSha: localSha,
        previousVersionId,
        error: redactSecrets(err.message || String(err)),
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
  console.error(`\n[DEPLOY:FALHA] ${redactSecrets(err.message || String(err))}`);
  process.exit(err.exitCode || 1);
}
