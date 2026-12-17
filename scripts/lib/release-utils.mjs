import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const REPO_ROOT = path.resolve(__dirname, '../..');
export const WRANGLER_CONFIG_PATH = path.join(REPO_ROOT, 'wrangler.jsonc');
export const HISTORY_FILE = path.join(REPO_ROOT, '.wrangler', 'staging-deploy-history.json');

export const OFFICIAL_ACCOUNT_ID = '487c35a4b62c1de6169557f2e06528e9';
export const OFFICIAL_STAGING_WORKER = 'autoconecta-staging';
export const OFFICIAL_STAGING_URL = 'https://autoconecta-staging.hugo-arimateia.workers.dev';
export const OFFICIAL_STAGING_HYPERDRIVE_ID = 'e21409d1c3e64629bb91335844e15943';
export const OFFICIAL_STAGING_SUPABASE_REF = 'tuxqikpnzzpcnxkpupru';
export const OFFICIAL_PROD_SUPABASE_REF = 'jwwvzhmxciiyvfzscgjo';
export const OFFICIAL_PROD_WORKER = 'autoconecta-prod';
export const OFFICIAL_REPO_URL = 'https://github.com/hugoarimateia/AutoConecta';
export const BASELINE_V37_VERSION_ID = '53b03837-5b73-4647-84d9-9b289de0ef08';

export const OFFICIAL_STAGING_REQUIRED_SECRETS = [
  'AUTH_HASH_INTERNAL_SECRET',
  'CORS_ALLOWED_ORIGINS',
  'FRONTEND_URL',
  'JWT_SECRET',
  'SUPABASE_SECRET_KEY',
];

export const SENSITIVE_ENV_KEYS = [
  'CF_ACCESS_CLIENT_ID',
  'CF_ACCESS_CLIENT_SECRET',
  'JWT_SECRET',
  'SUPABASE_SECRET_KEY',
  'AUTH_HASH_INTERNAL_SECRET',
  'DEMO_ADMIN_PASSWORD',
  'DEMO_CANDIDATE_PASSWORD',
  'DEMO_INSTRUCTOR_PASSWORD',
  'DEMO_SEED_PASSWORD',
  'DB_PASSWORD',
  'DATABASE_URL',
  'CLOUDFLARE_API_TOKEN',
  'SUPABASE_ACCESS_TOKEN',
  'SUPABASE_DB_PASSWORD',
  'SUPABASE_DB_PASSWORD_STAGING',
  'SUPABASE_DB_PASSWORD_PROD',
];

export const PREEXISTING_UNTRACKED_DOCS_PREFIXES = [
  'docs/ACOMPANHAMENTO_COLETA_METRICAS.md',
  'docs/RELATORIO_METRICAS_CODIGO_AUTOCONECTA.pdf',
  'docs/RELATORIO_METRICAS_EASYPROCESS.md',
  'docs/RELATORIO_METRICAS_SOFTWARE.md',
  'docs/RELATORIO_METRICAS_SOFTWARE.pdf',
  'docs/metricas-easyprocess/',
  'docs/metricas/',
];

const SECRET_PATTERNS = [
  new RegExp('sbp' + '_[A-Za-z0-9]{16,}'),
  new RegExp('sb_secret' + '_[A-Za-z0-9_-]{10,}'),
  new RegExp('ghp' + '_[A-Za-z0-9]{16,}'),
  new RegExp('github_pat' + '_[A-Za-z0-9_]{16,}'),
  new RegExp('Bearer\\s+[A-Za-z0-9._-]{16,}'),
  new RegExp('-----BEGIN[ ]+(?:RSA |EC |OPENSSH )?PRIVATE[ ]KEY-----'),
  new RegExp('postgres(?:ql)?:\\/\\/[^:\\s]+:[^@\\s]+@', 'i'),
];

export function loadLocalDotEnv() {
  const envPath = path.join(REPO_ROOT, '.env');
  if (!fs.existsSync(envPath)) return false;

  const lines = fs.readFileSync(envPath, 'utf-8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (key && !(key in process.env) && val !== '') {
      process.env[key] = val;
    }
  }
  return true;
}

export function redactSecrets(input) {
  if (typeof input !== 'string' || input.length === 0) return '';
  let text = input;

  for (const key of SENSITIVE_ENV_KEYS) {
    const val = process.env[key];
    if (typeof val === 'string' && val.length >= 4) {
      text = text.split(val).join('[REDACTED]');
    }
  }

  for (const pattern of SECRET_PATTERNS) {
    const globalRe = new RegExp(
      pattern.source,
      pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`
    );
    text = text.replace(globalRe, '[REDACTED]');
  }

  return text;
}

function exitBlocked(reason) {
  console.error(`[BLOQUEIO:SEGURANCA] ${redactSecrets(reason)}`);
  process.exit(2);
}

export function assertNotProductionArgs(argv = process.argv.slice(2), extraTargets = []) {
  const joined = argv.map((a) => String(a)).join(' ');
  const targets = [...argv, ...extraTargets].map((t) => String(t || '').trim()).filter(Boolean);

  for (let i = 0; i < argv.length; i += 1) {
    const arg = String(argv[i]);
    const lower = arg.toLowerCase();
    if (lower === '--env' || lower === '-e') {
      const next = String(argv[i + 1] || '').toLowerCase();
      if (next !== 'staging') {
        exitBlocked(`Ambiente inválido para automação de homologação: "--env ${next || '(vazio)'}". Apenas "--env staging" é permitido.`);
      }
    }
    if (lower.startsWith('--env=')) {
      const envVal = lower.slice('--env='.length);
      if (envVal !== 'staging') {
        exitBlocked(`Ambiente inválido para automação de homologação: "${arg}". Apenas "staging" é permitido.`);
      }
    }
  }

  const forbiddenTokens = [
    'production',
    'autoconecta-prod',
    OFFICIAL_PROD_SUPABASE_REF,
    OFFICIAL_PROD_WORKER,
  ];

  for (const target of targets) {
    const lower = target.toLowerCase();
    for (const token of forbiddenTokens) {
      if (lower.includes(token.toLowerCase())) {
        exitBlocked(`Referência proibida a produção detectada ("${token}"). Operação bloqueada.`);
      }
    }
  }

  if (
    process.env.WRANGLER_ENV?.toLowerCase() === 'production' ||
    process.env.APP_ENV?.toLowerCase() === 'production'
  ) {
    exitBlocked('Variável WRANGLER_ENV ou APP_ENV definida como production. Execução bloqueada.');
  }

  if (/\b--branch\s+main\b/i.test(joined) || /\b--base\s+main\b/i.test(joined)) {
    exitBlocked('Alvo para branch main bloqueado pela política de homologação contínua.');
  }
}

export function runTool(tool, args = [], opts = {}) {
  const {
    captureOnly = false,
    allowFailure = false,
    passthrough = false,
    env: extraEnv = {},
    cwd = REPO_ROOT,
  } = opts;

  let command = tool;
  let finalArgs = [...args];
  let useShell = false;

  if (tool === 'wrangler') {
    const wranglerJs = path.join(REPO_ROOT, 'node_modules', 'wrangler', 'bin', 'wrangler.js');
    if (fs.existsSync(wranglerJs)) {
      command = process.execPath;
      finalArgs = [wranglerJs, ...args];
    } else if (process.platform === 'win32') {
      command = 'npx.cmd';
      finalArgs = ['wrangler', ...args];
      useShell = true;
    } else {
      command = 'npx';
      finalArgs = ['wrangler', ...args];
    }
  } else if (tool === 'npm') {
    const npmExecPath = process.env.npm_execpath;
    if (npmExecPath && fs.existsSync(npmExecPath) && /\.(c?m?js)$/i.test(npmExecPath)) {
      command = process.execPath;
      finalArgs = [npmExecPath, ...args];
    } else if (process.platform === 'win32') {
      command = 'npm.cmd';
      useShell = true;
    } else {
      command = 'npm';
    }
  } else if (tool === 'node') {
    command = process.execPath;
  }

  const mergedEnv = {
    ...process.env,
    WRANGLER_HIDE_BANNER: 'true',
    WRANGLER_SEND_METRICS: 'false',
    ...extraEnv,
  };

  const result = spawnSync(command, finalArgs, {
    cwd,
    env: mergedEnv,
    shell: useShell,
    encoding: 'utf-8',
    stdio: passthrough ? 'inherit' : ['ignore', 'pipe', 'pipe'],
    maxBuffer: 16 * 1024 * 1024,
  });

  const stdout = redactSecrets(result.stdout || '');
  const stderr = redactSecrets(result.stderr || '');

  if (!passthrough && !captureOnly) {
    if (stdout) process.stdout.write(stdout);
    if (stderr) process.stderr.write(stderr);
  }

  const status = result.error ? 1 : (result.status ?? 1);
  if (result.error && !captureOnly) {
    console.error(`[ERRO] Falha ao iniciar "${tool}": ${redactSecrets(result.error.message)}`);
  }

  if (status !== 0 && !allowFailure) {
    const err = new Error(`Comando "${tool} ${args.join(' ')}" falhou com código ${status}.`);
    err.exitCode = status;
    err.stdout = stdout;
    err.stderr = stderr;
    throw err;
  }

  return { status, stdout, stderr, error: result.error || null };
}

export function stripJsonc(raw) {
  let out = '';
  let inString = false;
  let escaped = false;
  let inLineComment = false;
  let inBlockComment = false;

  for (let i = 0; i < raw.length; i += 1) {
    const ch = raw[i];
    const next = raw[i + 1];

    if (inLineComment) {
      if (ch === '\n' || ch === '\r') {
        inLineComment = false;
        out += ch;
      }
      continue;
    }

    if (inBlockComment) {
      if (ch === '*' && next === '/') {
        inBlockComment = false;
        i += 1;
      }
      continue;
    }

    if (inString) {
      out += ch;
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }

    if (ch === '"') {
      inString = true;
      out += ch;
      continue;
    }

    if (ch === '/' && next === '/') {
      inLineComment = true;
      i += 1;
      continue;
    }

    if (ch === '/' && next === '*') {
      inBlockComment = true;
      i += 1;
      continue;
    }

    out += ch;
  }

  return out.replace(/,\s*([}\]])/g, '$1');
}

export function parseWranglerConfig() {
  if (!fs.existsSync(WRANGLER_CONFIG_PATH)) {
    throw new Error(`wrangler.jsonc não encontrado em ${WRANGLER_CONFIG_PATH}`);
  }
  const raw = fs.readFileSync(WRANGLER_CONFIG_PATH, 'utf-8');
  const parsed = JSON.parse(stripJsonc(raw));

  if (parsed.account_id !== OFFICIAL_ACCOUNT_ID) {
    throw new Error(`account_id divergente em wrangler.jsonc: ${parsed.account_id}`);
  }
  const staging = parsed?.env?.staging;
  if (!staging || staging.name !== OFFICIAL_STAGING_WORKER) {
    throw new Error(`env.staging.name esperado "${OFFICIAL_STAGING_WORKER}", encontrado "${staging?.name}"`);
  }
  const hyperdriveId = staging?.hyperdrive?.[0]?.id;
  if (hyperdriveId !== OFFICIAL_STAGING_HYPERDRIVE_ID) {
    throw new Error(`Hyperdrive ID de staging divergente em wrangler.jsonc: ${hyperdriveId}`);
  }

  return parsed;
}

export function verifyCloudflareIdentity() {
  const res = runTool('wrangler', ['whoami'], { captureOnly: true, allowFailure: true });
  if (res.status !== 0) {
    throw new Error(
      `Falha na autenticação Cloudflare (${res.stderr.trim() || res.stdout.trim() || 'sem sessão'}). Execute "npx wrangler login".`
    );
  }
  const combined = `${res.stdout}\n${res.stderr}`;
  if (!combined.includes(OFFICIAL_ACCOUNT_ID)) {
    throw new Error(
      `Conta Cloudflare autenticada não contém Account ID oficial ${OFFICIAL_ACCOUNT_ID}.`
    );
  }
  return combined;
}

export function listStagingDeployments() {
  const jsonRes = runTool('wrangler', ['deployments', 'list', '--env', 'staging', '--json'], {
    captureOnly: true,
    allowFailure: true,
  });

  if (jsonRes.status === 0 && jsonRes.stdout.trim()) {
    try {
      const parsed = JSON.parse(jsonRes.stdout.trim());
      const items = Array.isArray(parsed)
        ? parsed
        : Array.isArray(parsed?.deployments)
          ? parsed.deployments
          : [];
      if (items.length > 0) {
        const normalized = items.map((item) => {
          const firstVersion = Array.isArray(item.versions) ? item.versions[0] : null;
          return {
            versionId: firstVersion?.version_id || item.version_id || item.id,
            createdOn: item.created_on || firstVersion?.created_on || '',
            source: item.source || '',
            message: item.annotations?.['workers/message'] || item.message || '',
          };
        });
        return normalized
          .filter((d) => d.versionId)
          .sort((a, b) => String(b.createdOn).localeCompare(String(a.createdOn)));
      }
    } catch {
      // fallback para parser textual abaixo
    }
  }

  const textRes = runTool('wrangler', ['deployments', 'list', '--env', 'staging'], {
    captureOnly: true,
  });
  const blocks = textRes.stdout.split(/\r?\nCreated:\s+/).filter(Boolean);
  const parsedList = [];
  for (const block of blocks) {
    const verMatch = block.match(/\(100%\)\s+([0-9a-f-]{36})/i);
    if (!verMatch) continue;
    const createdMatch = block.match(/^([^\r\n]+)/);
    const sourceMatch = block.match(/Source:\s+([^\r\n]+)/);
    parsedList.push({
      versionId: verMatch[1],
      createdOn: createdMatch ? createdMatch[1].trim() : '',
      source: sourceMatch ? sourceMatch[1].trim() : '',
      message: '',
    });
  }
  return parsedList.sort((a, b) => String(b.createdOn).localeCompare(String(a.createdOn)));
}

export function readDeployHistory() {
  if (!fs.existsSync(HISTORY_FILE)) return [];
  try {
    const data = JSON.parse(fs.readFileSync(HISTORY_FILE, 'utf-8'));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export function appendDeployHistory(entry) {
  const dir = path.dirname(HISTORY_FILE);
  fs.mkdirSync(dir, { recursive: true });
  const history = readDeployHistory();
  history.push(entry);
  fs.writeFileSync(HISTORY_FILE, `${JSON.stringify(history, null, 2)}\n`, 'utf-8');
}

export function getGitStatusEntries() {
  const res = runTool('git', ['status', '--porcelain=v1', '-uall'], { captureOnly: true });
  const entries = [];
  for (const line of res.stdout.split(/\r?\n/)) {
    if (!line) continue;
    const code = line.slice(0, 2);
    let filePath = line.slice(3).trim();
    if (filePath.includes(' -> ')) {
      filePath = filePath.split(' -> ').pop().trim();
    }
    filePath = filePath.replace(/^"|"$/g, '').replace(/\\/g, '/');
    entries.push({ code, path: filePath, untracked: code === '??' });
  }
  return entries;
}

export function isPreexistingUntrackedDoc(relPath) {
  const normalized = relPath.replace(/\\/g, '/');
  return PREEXISTING_UNTRACKED_DOCS_PREFIXES.some((prefix) =>
    prefix.endsWith('/') ? normalized.startsWith(prefix) : normalized === prefix
  );
}

export function isForbiddenToCommit(relPath) {
  const normalized = relPath.replace(/\\/g, '/').toLowerCase();
  if (
    normalized === '.env' ||
    normalized.startsWith('.env.') && normalized !== '.env.example' ||
    normalized === 'backend/.env' ||
    normalized === 'frontend/.env' ||
    normalized === '.dev.vars' ||
    normalized.startsWith('.dev.vars.') && normalized !== '.dev.vars.example' ||
    normalized === 'demo_credentials.local.md' ||
    normalized.endsWith('.local.md') ||
    normalized.endsWith('.pem') ||
    normalized.endsWith('.key') ||
    normalized.endsWith('.p12') ||
    normalized.endsWith('.pfx') ||
    normalized.endsWith('.dump') ||
    normalized.endsWith('.bak') ||
    normalized.endsWith('.sql.bak') ||
    normalized.startsWith('backups/') ||
    normalized.startsWith('backend/storage/uploads/') && !normalized.endsWith('.gitkeep') ||
    normalized.startsWith('playwright-report/') ||
    normalized.startsWith('test-results/')
  ) {
    return 'Arquivo sensível, backup ou artefato local proibido de versionamento';
  }
  if (isPreexistingUntrackedDoc(relPath)) {
    return 'Arquivo pré-existente de auditoria/métricas fora do escopo de release contínuo';
  }
  return null;
}

export function isValidConventionalCommit(message) {
  return /^(feat|fix|chore|docs|refactor|test|style|perf|build|ci)(\([a-z0-9._/-]+\))?: .{5,}$/.test(
    String(message || '').trim()
  );
}

export async function promptText(question) {
  if (!process.stdin.isTTY) {
    return '';
  }
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  try {
    return (await rl.question(question)).trim();
  } finally {
    rl.close();
  }
}

export function getGhAvailability() {
  const versionRes = runTool('gh', ['--version'], { captureOnly: true, allowFailure: true });
  if (versionRes.status !== 0) {
    return { installed: false, authenticated: false, detail: 'gh não instalado no PATH' };
  }
  const authRes = runTool('gh', ['auth', 'status'], { captureOnly: true, allowFailure: true });
  return {
    installed: true,
    authenticated: authRes.status === 0,
    detail: (authRes.stdout || authRes.stderr || '').trim(),
  };
}
