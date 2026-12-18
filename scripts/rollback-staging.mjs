import {
  OFFICIAL_ACCOUNT_ID,
  OFFICIAL_STAGING_SUPABASE_REF,
  OFFICIAL_STAGING_URL,
  OFFICIAL_STAGING_WORKER,
  SAFE_ROLLBACK_FLOOR_CREATED_ON,
  SAFE_ROLLBACK_FLOOR_VERSION_ID,
  appendDeployHistory,
  assertNotProductionArgs,
  listStagingDeployments,
  loadLocalDotEnv,
  parseWranglerConfig,
  promptText,
  readDeployHistory,
  redactSecrets,
  runTool,
  validateRollbackTargetSafety,
  verifyCloudflareIdentity,
} from './lib/release-utils.mjs';

const args = process.argv.slice(2);
assertNotProductionArgs(args);
loadLocalDotEnv();

function readFlagValue(flagName) {
  const idx = args.indexOf(flagName);
  if (idx !== -1 && args[idx + 1]) return args[idx + 1];
  const prefixed = args.find((a) => a.startsWith(`${flagName}=`));
  return prefixed ? prefixed.slice(flagName.length + 1) : null;
}

const dryRun = args.includes('--dry-run');
const requestedVersion = readFlagValue('--version');
const reason =
  readFlagValue('--reason') ||
  'Rollback controlado de homologação (sem alteração de banco de dados)';

async function main() {
  console.log(
    `\n=== AutoConecta — Rollback Worker Homologação (${OFFICIAL_STAGING_WORKER}${dryRun ? ' [DRY-RUN]' : ''}) ===`
  );

  parseWranglerConfig();
  verifyCloudflareIdentity();
  console.log(`[OK] Conta Cloudflare confirmada (${OFFICIAL_ACCOUNT_ID}).`);

  const deployments = listStagingDeployments();
  const history = readDeployHistory();
  const currentVersionId = deployments[0]?.versionId || null;

  let targetVersionId = requestedVersion;
  if (!targetVersionId) {
    const safePreviousDeployment = deployments.find(
      (d) =>
        d.versionId !== currentVersionId &&
        validateRollbackTargetSafety({ targetVersionId: d.versionId, deployments, history }).safe
    );
    const safeLastDeployEntry = [...history]
      .reverse()
      .find(
        (item) =>
          item?.previousVersionId &&
          item.previousVersionId !== currentVersionId &&
          validateRollbackTargetSafety({
            targetVersionId: item.previousVersionId,
            deployments,
            history,
          }).safe
      );
    targetVersionId =
      safePreviousDeployment?.versionId ||
      safeLastDeployEntry?.previousVersionId ||
      SAFE_ROLLBACK_FLOOR_VERSION_ID;
  }

  if (!/^[0-9a-f-]{36}$/i.test(String(targetVersionId || ''))) {
    throw new Error(`Version ID inválido para rollback: "${targetVersionId}".`);
  }
  if (currentVersionId && targetVersionId === currentVersionId) {
    throw new Error(
      `A versão alvo (${targetVersionId}) já é a versão ativa atual em ${OFFICIAL_STAGING_WORKER}. Informe outra versão com --version <uuid>.`
    );
  }

  const safetyCheck = validateRollbackTargetSafety({
    targetVersionId,
    deployments,
    history,
  });
  if (!safetyCheck.safe) {
    throw new Error(safetyCheck.message);
  }

  const targetMeta = history.find((item) => item?.versionId === targetVersionId);
  const targetDeployment = deployments.find((d) => d.versionId === targetVersionId);

  console.log('\n--- Resumo do Rollback ---');
  console.log(` - Worker alvo:         ${OFFICIAL_STAGING_WORKER}`);
  console.log(` - Versão ativa atual:  ${currentVersionId || 'não identificada'}`);
  console.log(` - Versão a restaurar:  ${targetVersionId}`);
  console.log(` - Criada em:           ${targetDeployment?.createdOn || 'histórico local'}`);
  if (targetMeta?.commitSha) {
    console.log(` - Commit registrado:   ${targetMeta.commitSha}`);
  }
  console.log(
    ` - Segurança cronológica: OK (${safetyCheck.reason}; piso=${SAFE_ROLLBACK_FLOOR_VERSION_ID} @ ${SAFE_ROLLBACK_FLOOR_CREATED_ON})`
  );
  console.log(` - Motivo:              ${reason}`);

  console.log('\n[ATENÇÃO CRÍTICA]');
  console.log(
    ` - O rollback restaura EXCLUSIVAMENTE o Worker/Assets (${OFFICIAL_STAGING_WORKER}).`
  );
  console.log(
    ` - Ele NÃO reverte automaticamente schema, migrations nem dados no Supabase PostgreSQL (${OFFICIAL_STAGING_SUPABASE_REF}).`
  );
  console.log(
    ` - Versões anteriores ao piso pós-rotação (${SAFE_ROLLBACK_FLOOR_VERSION_ID}) estão bloqueadas; para mudanças estruturais prefira git revert + novo deploy.`
  );

  if (dryRun) {
    console.log(
      `\n[DRY-RUN:OK] Comando que seria executado após confirmação:\n  npx wrangler rollback ${targetVersionId} --env staging -m "${reason}" --yes\n`
    );
    return;
  }

  const confirmation = await promptText(
    `\nDigite CONFIRMAR para reverter ${OFFICIAL_STAGING_WORKER} para ${targetVersionId}: `
  );
  if (confirmation !== 'CONFIRMAR') {
    throw new Error('Rollback cancelado por ausência de confirmação explícita ("CONFIRMAR").');
  }

  runTool('wrangler', ['rollback', targetVersionId, '--env', 'staging', '-m', reason, '--yes']);

  appendDeployHistory({
    timestamp: new Date().toISOString(),
    action: 'rollback',
    worker: OFFICIAL_STAGING_WORKER,
    url: OFFICIAL_STAGING_URL,
    previousVersionId: currentVersionId,
    versionId: targetVersionId,
    reason,
  });

  console.log('\n[INFO] Executando health check pós-rollback...');
  runTool('node', ['scripts/health-staging.mjs', '--url', OFFICIAL_STAGING_URL]);
  console.log(`\n[ROLLBACK:OK] Worker ${OFFICIAL_STAGING_WORKER} restaurado para ${targetVersionId}.\n`);
}

main().catch((err) => {
  console.error(`\n[ROLLBACK:FALHA] ${redactSecrets(err.message || String(err))}`);
  process.exit(err.exitCode || 1);
});
