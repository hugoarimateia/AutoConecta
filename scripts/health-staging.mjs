import {
  OFFICIAL_STAGING_URL,
  assertNotProductionArgs,
  loadLocalDotEnv,
  redactSecrets,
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

const rawTargetUrl = readFlagValue('--url') || process.env.STAGING_BASE_URL || OFFICIAL_STAGING_URL;
assertNotProductionArgs([], [rawTargetUrl]);

let targetOrigin;
let baseUrlClean;
try {
  const parsed = new URL(rawTargetUrl);
  if (parsed.protocol !== 'https:') {
    throw new Error(`Protocolo inválido em "${rawTargetUrl}". Apenas HTTPS é permitido para staging.`);
  }
  if (parsed.pathname !== '/' && parsed.pathname !== '') {
    throw new Error(`Informe apenas a URL base sem caminho extra (recebido: "${rawTargetUrl}").`);
  }
  targetOrigin = parsed.origin;
  baseUrlClean = parsed.origin;
} catch (err) {
  console.error(`[HEALTH:ERRO] ${redactSecrets(err.message || String(err))}`);
  process.exit(1);
}

const REQUEST_TIMEOUT_MS = 10_000;
const MAX_ATTEMPTS = 3;

function getOriginScopedAccessHeaders(fullUrl) {
  const clientId = process.env.CF_ACCESS_CLIENT_ID;
  const clientSecret = process.env.CF_ACCESS_CLIENT_SECRET;
  if (!clientId || !clientSecret) return null;

  const parsed = new URL(fullUrl);
  if (parsed.protocol === 'https:' && parsed.origin === targetOrigin) {
    return {
      'CF-Access-Client-Id': clientId,
      'CF-Access-Client-Secret': clientSecret,
    };
  }
  return null;
}

async function fetchWithRetry(endpointPath, { sendAccess = false } = {}) {
  const fullUrl = new URL(endpointPath, baseUrlClean).toString();
  let lastError = null;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    const start = Date.now();
    try {
      const headers = {
        Accept: 'application/json, text/html;q=0.9, */*;q=0.8',
      };
      if (sendAccess) {
        const accessHeaders = getOriginScopedAccessHeaders(fullUrl);
        if (accessHeaders) {
          Object.assign(headers, accessHeaders);
        }
      }

      const res = await fetch(fullUrl, {
        method: 'GET',
        headers,
        redirect: 'manual',
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      const text = await res.text();
      return {
        url: fullUrl,
        status: res.status,
        headers: res.headers,
        text,
        elapsedMs: Date.now() - start,
      };
    } catch (err) {
      lastError = err;
      if (attempt < MAX_ATTEMPTS) {
        await new Promise((resolve) => setTimeout(resolve, attempt * 600));
      }
    }
  }

  throw new Error(
    `Falha de rede após ${MAX_ATTEMPTS} tentativas em ${endpointPath}: ${redactSecrets(lastError?.message || 'timeout')}`
  );
}

function isAccessBlockedResponse(res) {
  if ([302, 303, 401, 403].includes(res.status)) return true;
  const location = res.headers.get('location') || '';
  if (location.includes('cloudflareaccess.com')) return true;
  return res.text.includes('cloudflareaccess.com');
}

async function detectAccessMode() {
  const probe = await fetchWithRetry('/api/health', { sendAccess: false });

  if (probe.status === 200) {
    return {
      protectedByAccess: false,
      sendAccess: false,
      description: 'DESATIVADO/PÚBLICO na URL principal (Service Token não exigido)',
    };
  }

  if (isAccessBlockedResponse(probe)) {
    const hasToken = Boolean(process.env.CF_ACCESS_CLIENT_ID && process.env.CF_ACCESS_CLIENT_SECRET);
    if (!hasToken) {
      throw new Error(
        `Cloudflare Access ativo (${probe.status}), porém CF_ACCESS_CLIENT_ID e CF_ACCESS_CLIENT_SECRET não estão definidos no ambiente/.env.`
      );
    }

    const withToken = await fetchWithRetry('/api/health', { sendAccess: true });
    if (withToken.status !== 200) {
      throw new Error(
        `Service Token configurado, mas /api/health retornou HTTP ${withToken.status}. Verifique política Service Auth.`
      );
    }

    return {
      protectedByAccess: true,
      sendAccess: true,
      description: 'ATIVO (Service Token autenticado exclusivamente na origem HTTPS de staging)',
    };
  }

  throw new Error(`Resposta inesperada ao sondar Cloudflare Access em /api/health: HTTP ${probe.status}`);
}

async function main() {
  console.log(`\n=== AutoConecta — Health Check Staging (${baseUrlClean}) ===`);

  const access = await detectAccessMode();
  console.log(`[INFO] Cloudflare Access: ${access.description}`);

  const checks = [];

  // 1. GET /
  const rootRes = await fetchWithRetry('/', { sendAccess: access.sendAccess });
  const rootCt = rootRes.headers.get('content-type') || '';
  if (rootRes.status !== 200) {
    throw new Error(`GET / retornou HTTP ${rootRes.status} (esperado 200).`);
  }
  if (!rootCt.includes('text/html')) {
    throw new Error(`GET / retornou Content-Type "${rootCt}" (esperado text/html).`);
  }
  if (
    !rootRes.text.includes('AutoConecta') ||
    !rootRes.text.includes('id="root"') ||
    (!rootRes.text.includes('/assets/index-') && !rootRes.text.includes('type="module"'))
  ) {
    throw new Error('GET / retornou HTML inválido ou sem aplicação React/Vite esperada.');
  }
  if (rootRes.text.includes('cloudflareaccess.com')) {
    throw new Error('GET / retornou tela de login do Cloudflare Access.');
  }
  checks.push(`GET / -> 200 text/html (${rootRes.elapsedMs} ms)`);

  // 2. GET /api/health
  const apiRes = await fetchWithRetry('/api/health', { sendAccess: access.sendAccess });
  const apiCt = apiRes.headers.get('content-type') || '';
  if (apiRes.status !== 200) {
    throw new Error(`GET /api/health retornou HTTP ${apiRes.status} (esperado 200).`);
  }
  if (!apiCt.includes('application/json')) {
    throw new Error(`GET /api/health retornou Content-Type "${apiCt}" (esperado application/json).`);
  }
  let healthJson;
  try {
    healthJson = JSON.parse(apiRes.text);
  } catch {
    throw new Error('GET /api/health não retornou JSON válido.');
  }
  if (
    healthJson?.status !== 'ok' ||
    healthJson?.service !== 'autoconecta-api' ||
    healthJson?.database !== 'connected' ||
    Number.isNaN(Date.parse(healthJson?.timestamp || ''))
  ) {
    throw new Error(`Payload inesperado em /api/health: ${redactSecrets(JSON.stringify(healthJson))}`);
  }
  checks.push(
    `GET /api/health -> 200 JSON (database=connected, demoMode=${String(healthJson.demoMode)}, ${apiRes.elapsedMs} ms)`
  );

  // 3. SPA Fallback (/candidato/buscar)
  const spaRes = await fetchWithRetry('/candidato/buscar', { sendAccess: access.sendAccess });
  const spaCt = spaRes.headers.get('content-type') || '';
  if (spaRes.status !== 200 || !spaCt.includes('text/html') || !spaRes.text.includes('id="root"')) {
    throw new Error(
      `SPA fallback em /candidato/buscar falhou (HTTP ${spaRes.status}, Content-Type "${spaCt}").`
    );
  }
  checks.push(`GET /candidato/buscar -> 200 text/html (SPA fallback, ${spaRes.elapsedMs} ms)`);

  // 4. API 404 JSON
  const notFoundRes = await fetchWithRetry('/api/rota-inexistente-health-check', {
    sendAccess: access.sendAccess,
  });
  const nfCt = notFoundRes.headers.get('content-type') || '';
  if (notFoundRes.status !== 404 || !nfCt.includes('application/json')) {
    throw new Error(
      `Rota API inexistente retornou HTTP ${notFoundRes.status} ("${nfCt}"), esperado 404 application/json.`
    );
  }
  try {
    const nfJson = JSON.parse(notFoundRes.text);
    if (!nfJson || typeof nfJson !== 'object') throw new Error('JSON inválido');
  } catch {
    throw new Error('Resposta 404 de /api/* não retornou objeto JSON válido.');
  }
  checks.push(`GET /api/rota-inexistente-health-check -> 404 application/json (${notFoundRes.elapsedMs} ms)`);

  for (const item of checks) {
    console.log(`  [PASS] ${item}`);
  }
  console.log('[HEALTH:OK] Homologação aprovada em todas as verificações de saúde.\n');
}

main().catch((err) => {
  console.error(`\n[HEALTH:FALHA] ${redactSecrets(err.message || String(err))}`);
  process.exit(1);
});
