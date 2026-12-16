/**
 * Guarda explícita para impedir que scripts administrativos locais de schema/seed/reset
 * sejam executados acidentalmente contra o banco de produção ou contra bancos remotos sem opt-in.
 */
export function assertSafeDatabaseTarget(operationName: string, databaseUrl?: string): void {
  const appEnv = (process.env.APP_ENV || process.env.NODE_ENV || 'development').toLowerCase();
  const rawUrl = (databaseUrl || '').trim();

  // Bloqueio incondicional para produção
  if (appEnv === 'production' || rawUrl.includes('jwwvzhmxciiyvfzscgjo')) {
    throw new Error(
      `[DB:GUARD] Operação "${operationName}" bloqueada incondicionalmente: alvo pertence ao ambiente de produção.`
    );
  }

  if (!rawUrl) {
    return;
  }

  let hostname = '';
  try {
    hostname = new URL(rawUrl).hostname.toLowerCase();
  } catch {
    throw new Error(`[DB:GUARD] DATABASE_URL inválida para operação "${operationName}".`);
  }

  const localHosts = new Set(['127.0.0.1', 'localhost', '::1', '[::1]', 'postgres', 'db']);
  if (!localHosts.has(hostname)) {
    const allowRemoteStaging =
      appEnv === 'staging' && process.env.ALLOW_REMOTE_STAGING_DB === 'true';
    if (!allowRemoteStaging) {
      throw new Error(
        `[DB:GUARD] Operação "${operationName}" bloqueada contra host remoto (${hostname}). ` +
          'Para homologação controlada, defina explicitamente APP_ENV=staging e ALLOW_REMOTE_STAGING_DB=true.'
      );
    }
  }
}
