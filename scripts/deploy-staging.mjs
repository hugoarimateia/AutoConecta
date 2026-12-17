import {
  OFFICIAL_ACCOUNT_ID,
  OFFICIAL_STAGING_REQUIRED_SECRETS,
  OFFICIAL_STAGING_URL,
  OFFICIAL_STAGING_WORKER,
  appendDeployHistory,
  assertNotProductionArgs,
  getGitStatusEntries,
  isPreexistingUntrackedDoc,
  listStagingDeployments,
  loadLocalDotEnv,
  parseWranglerConfig,
  readDeployHistory,
  redactSecrets,
  runTool,
  verifyCloudflareIdentity,
} from './lib/release-utils.mjs';

const args = process.argv.slice(2);
assertNotProductionArgs(args);
loadLocalDotEnv();

const dryRun = args.includes('--dry-run');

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

function verifyApprovedDevelopCommit() {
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
  if (
    headFiles.some((f) => f.startsWith('supabase/migrations/') || f.startsWith('supabase/functions/auth-hash/'))
  ) {
    console.log(
      '[AVISO:BANCO/EDGE] O commit HEAD inclui alterações em supabase/migrations ou auth-hash. Este script publica exclusivamente o Worker; aplique migrations/Edge Functions apenas via procedimento coordenado.'
    );
  }

  return { branch, localSha, originDevelopSha };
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

  const config = parseWranglerConfig();
  console.log(
    `[OK] wrangler.jsonc válido: account=${config.account_id}, worker=${config.env.staging.name}, hyperdrive=${config.env.staging.hyperdrive[0].id}`
  );

  checkWorkspaceCleanliness();
  const { localSha } = verifyApprovedDevelopCommit();

  verifyCloudflareIdentity();
  console.log(`[OK] Conta Cloudflare autenticada confirmada (${OFFICIAL_ACCOUNT_ID}).`);

  verifyStagingSecretsPresent();

  const deploymentsBefore = listStagingDeployments();
  const previousVersionId = deploymentsBefore[0]?.versionId || null;
  const history = readDeployHistory();
  const lastDeployEntry = [...history].reverse().find((item) => item?.action === 'deploy');
  const previousCommitSha = lastDeployEntry?.commitSha || null;

  console.log(
    `[INFO] Versão ativa antes do deploy: ${previousVersionId || 'não identificada'} (commit anterior: ${previousCommitSha ? previousCommitSha.slice(0, 7) : 'não registrado'})`
  );

  console.log('\n[DEPLOY 1/3] Executando build completo (npm run build)...');
  runTool('npm', ['run', 'build']);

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
}

try {
  main();
} catch (err) {
  console.error(`\n[DEPLOY:FALHA] ${redactSecrets(err.message || String(err))}`);
  process.exit(err.exitCode || 1);
}
