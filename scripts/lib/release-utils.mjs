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
export const LOCK_FILE = path.join(REPO_ROOT, '.wrangler', 'staging-release.lock');
export const STATE_FILE = path.join(REPO_ROOT, '.wrangler', 'staging-release-state.json');

export const OFFICIAL_ACCOUNT_ID = '487c35a4b62c1de6169557f2e06528e9';
export const OFFICIAL_STAGING_WORKER = 'autoconecta-staging';
export const OFFICIAL_STAGING_URL = 'https://autoconecta-staging.hugo-arimateia.workers.dev';
export const OFFICIAL_STAGING_HYPERDRIVE_ID = 'e21409d1c3e64629bb91335844e15943';
export const OFFICIAL_STAGING_SUPABASE_REF = 'tuxqikpnzzpcnxkpupru';
export const OFFICIAL_PROD_SUPABASE_REF = 'jwwvzhmxciiyvfzscgjo';
export const OFFICIAL_PROD_WORKER = 'autoconecta-prod';
export const OFFICIAL_REPO_URL = 'https://github.com/hugoarimateia/AutoConecta';
export const BASELINE_V37_VERSION_ID = '53b03837-5b73-4647-84d9-9b289de0ef08';
export const SAFE_ROLLBACK_FLOOR_VERSION_ID = 'fd84e065-da41-4e94-b75d-bf05e62c3eba';
export const SAFE_ROLLBACK_FLOOR_CREATED_ON = '2026-12-17T23:07:09.958558Z';
export const EXPECTED_CI_WORKFLOW_FILE = 'ci.yml';
export const EXPECTED_CI_WORKFLOW_NAME = 'CI — Validação e Testes Integrados';

export const RUNTIME_AFFECTING_PATHS = [
  'backend/',
  'frontend/',
  'wrangler.jsonc',
  'package.json',
  'package-lock.json',
  'backend/package.json',
  'backend/package-lock.json',
  'frontend/package.json',
  'frontend/package-lock.json',
];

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

export function readReleaseState() {
  if (!fs.existsSync(STATE_FILE)) return null;
  try {
    return JSON.parse(fs.readFileSync(STATE_FILE, 'utf-8'));
  } catch {
    return null;
  }
}

export function writeReleaseState(state) {
  fs.mkdirSync(path.dirname(STATE_FILE), { recursive: true });
  const payload = {
    updatedAt: new Date().toISOString(),
    ...state,
  };
  fs.writeFileSync(STATE_FILE, `${JSON.stringify(payload, null, 2)}\n`, 'utf-8');
}

function isProcessAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    return err?.code === 'EPERM';
  }
}

export function acquireReleaseLock(commandName, branch = '') {
  const parentLockPid = Number(process.env.AUTOCONECTA_RELEASE_LOCK_PID || 0);
  if (parentLockPid > 0 && parentLockPid === process.ppid && fs.existsSync(LOCK_FILE)) {
    try {
      const lockData = JSON.parse(fs.readFileSync(LOCK_FILE, 'utf-8'));
      if (Number(lockData?.pid) === parentLockPid) {
        return {
          inheritedFromParent: true,
          release() {},
        };
      }
    } catch {
      // segue fluxo normal se não conseguir ler
    }
  }

  fs.mkdirSync(path.dirname(LOCK_FILE), { recursive: true });
  const lockPayload = JSON.stringify({
    pid: process.pid,
    command: commandName,
    branch,
    startedAt: new Date().toISOString(),
  });

  const tryCreate = () => {
    const fd = fs.openSync(LOCK_FILE, 'wx');
    try {
      fs.writeFileSync(fd, `${lockPayload}\n`, 'utf-8');
    } finally {
      fs.closeSync(fd);
    }
  };

  try {
    tryCreate();
  } catch (err) {
    if (err?.code !== 'EEXIST') throw err;
    let existing = null;
    try {
      existing = JSON.parse(fs.readFileSync(LOCK_FILE, 'utf-8'));
    } catch {
      existing = null;
    }

    const existingPid = Number(existing?.pid || 0);
    const ageMs = existing?.startedAt ? Date.now() - Date.parse(existing.startedAt) : 0;
    const stale = !isProcessAlive(existingPid) || ageMs > 30 * 60 * 1000;

    if (!stale) {
      throw new Error(
        `Publicação concorrente bloqueada: "${existing?.command || 'outra operação'}" já está em execução (PID ${existingPid}, iniciada em ${existing?.startedAt || 'N/D'}).`
      );
    }

    fs.rmSync(LOCK_FILE, { force: true });
    tryCreate();
  }

  let released = false;
  const release = () => {
    if (released) return;
    released = true;
    try {
      if (fs.existsSync(LOCK_FILE)) {
        const current = JSON.parse(fs.readFileSync(LOCK_FILE, 'utf-8'));
        if (Number(current?.pid) === process.pid) {
          fs.rmSync(LOCK_FILE, { force: true });
        }
      }
    } catch {
      // evita mascarar saída principal
    }
  };

  process.once('exit', release);
  process.once('SIGINT', () => {
    release();
    process.exit(130);
  });
  process.once('SIGTERM', () => {
    release();
    process.exit(143);
  });

  return { inheritedFromParent: false, release };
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
    (normalized.startsWith('.env.') && normalized !== '.env.example') ||
    normalized === 'backend/.env' ||
    normalized === 'frontend/.env' ||
    normalized === '.dev.vars' ||
    (normalized.startsWith('.dev.vars.') && normalized !== '.dev.vars.example') ||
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
    (normalized.startsWith('backend/storage/uploads/') && !normalized.endsWith('.gitkeep')) ||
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

export function getChangedFilesBetween(baseRef, headRef = 'HEAD') {
  const res = runTool('git', ['diff', '--name-only', `${baseRef}..${headRef}`], {
    captureOnly: true,
    allowFailure: true,
  });
  if (res.status !== 0) return [];
  return res.stdout
    .split(/\r?\n/)
    .map((line) => line.trim().replace(/\\/g, '/'))
    .filter(Boolean);
}

export function findDbOrEdgeFunctionChanges(fileList = []) {
  return Array.from(
    new Set(
      fileList
        .map((f) => String(f || '').replace(/\\/g, '/'))
        .filter((f) => f.startsWith('supabase/migrations/') || f.startsWith('supabase/functions/'))
    )
  );
}

export function hasRuntimeAffectingChanges(fileList = []) {
  return fileList.some((rawPath) => {
    const filePath = String(rawPath || '').replace(/\\/g, '/');
    return RUNTIME_AFFECTING_PATHS.some((prefix) =>
      prefix.endsWith('/') ? filePath.startsWith(prefix) : filePath === prefix
    );
  });
}

export function isBranchMergedIntoOriginDevelop(branchName) {
  const ancRes = runTool('git', ['merge-base', '--is-ancestor', branchName, 'origin/develop'], {
    captureOnly: true,
    allowFailure: true,
  });
  const isAncestor = ancRes.status === 0;

  let mergedPr = null;
  let openPr = null;
  const ghInfo = getGhAvailability();
  if (ghInfo.installed && ghInfo.authenticated) {
    const mergedRes = runTool(
      'gh',
      [
        'pr',
        'list',
        '--head',
        branchName,
        '--base',
        'develop',
        '--state',
        'merged',
        '--limit',
        '1',
        '--json',
        'number,url,mergeCommit,mergedAt,headRefOid',
      ],
      { captureOnly: true, allowFailure: true }
    );
    if (mergedRes.status === 0 && mergedRes.stdout.trim()) {
      try {
        mergedPr = JSON.parse(mergedRes.stdout.trim())[0] || null;
      } catch {
        mergedPr = null;
      }
    }

    if (!mergedPr) {
      const openRes = runTool(
        'gh',
        ['pr', 'list', '--head', branchName, '--base', 'develop', '--state', 'open', '--limit', '1', '--json', 'number,url,headRefOid'],
        { captureOnly: true, allowFailure: true }
      );
      if (openRes.status === 0 && openRes.stdout.trim()) {
        try {
          openPr = JSON.parse(openRes.stdout.trim())[0] || null;
        } catch {
          openPr = null;
        }
      }
    }
  }

  return {
    isAncestor,
    mergedPr,
    openPr,
    isMerged: Boolean(mergedPr || isAncestor),
  };
}

export function checkRemoteStagingDeployInProgress() {
  const ghInfo = getGhAvailability();
  if (!ghInfo.installed || !ghInfo.authenticated) return;

  const res = runTool(
    'gh',
    ['run', 'list', '--workflow', 'deploy-staging.yml', '--limit', '5', '--json', 'databaseId,status,url'],
    { captureOnly: true, allowFailure: true }
  );
  if (res.status !== 0 || !res.stdout.trim()) return;

  try {
    const runs = JSON.parse(res.stdout.trim());
    const active = (Array.isArray(runs) ? runs : []).find((r) =>
      ['in_progress', 'queued', 'waiting', 'requested', 'pending'].includes(String(r?.status || '').toLowerCase())
    );
    if (active) {
      throw new Error(
        `Publicação concorrente bloqueada: workflow deploy-staging.yml está em andamento no GitHub Actions (${active.url || active.databaseId}).`
      );
    }
  } catch (err) {
    if (err.message?.includes('Publicação concorrente bloqueada')) throw err;
  }
}

function sleepMs(ms) {
  if (ms <= 0) return;
  const buf = new SharedArrayBuffer(4);
  const view = new Int32Array(buf);
  Atomics.wait(view, 0, 0, ms);
}

export function verifyExpectedCiApproved({ headSha, mergeCommitSha = null, waitSeconds = 0 } = {}) {
  const ghInfo = getGhAvailability();
  if (!ghInfo.installed || !ghInfo.authenticated) {
    return {
      ok: false,
      status: 'gh_unavailable',
      run: null,
      detail: 'GitHub CLI não disponível/autenticado para verificar aprovação do CI.',
    };
  }

  const targetShas = [headSha, mergeCommitSha].filter(Boolean);
  const deadline = Date.now() + Math.max(0, waitSeconds) * 1000;

  const fetchMatchingRun = () => {
    const res = runTool(
      'gh',
      [
        'run',
        'list',
        '--workflow',
        EXPECTED_CI_WORKFLOW_FILE,
        '--limit',
        '25',
        '--json',
        'databaseId,headSha,status,conclusion,event,name,url,createdAt',
      ],
      { captureOnly: true, allowFailure: true }
    );
    if (res.status !== 0 || !res.stdout.trim()) return null;
    try {
      const runs = JSON.parse(res.stdout.trim());
      if (!Array.isArray(runs)) return null;
      return (
        runs.find(
          (r) =>
            targetShas.includes(r?.headSha) &&
            (!r?.name || r.name === EXPECTED_CI_WORKFLOW_NAME || r.name.includes('CI'))
        ) || null
      );
    } catch {
      return null;
    }
  };

  let matchingRun = fetchMatchingRun();
  while (!matchingRun && Date.now() < deadline) {
    sleepMs(5000);
    matchingRun = fetchMatchingRun();
  }

  if (!matchingRun) {
    return {
      ok: false,
      status: 'missing',
      run: null,
      detail: `Nenhuma execução do workflow obrigatório "${EXPECTED_CI_WORKFLOW_NAME}" (${EXPECTED_CI_WORKFLOW_FILE}) encontrada no GitHub Actions para o commit ${String(headSha || mergeCommitSha || '').slice(0, 7)}. Verificações neutras/ignoradas (como Supabase Preview SKIPPED) não contam como aprovação.`,
    };
  }

  if (['queued', 'in_progress', 'waiting', 'requested', 'pending'].includes(matchingRun.status)) {
    console.log(`[INFO] Aguardando conclusão de ${EXPECTED_CI_WORKFLOW_NAME} (run #${matchingRun.databaseId})...`);
    runTool('gh', ['run', 'watch', String(matchingRun.databaseId), '--exit-status'], {
      passthrough: true,
      allowFailure: true,
    });
    const viewRes = runTool(
      'gh',
      ['run', 'view', String(matchingRun.databaseId), '--json', 'databaseId,headSha,status,conclusion,name,url'],
      { captureOnly: true, allowFailure: true }
    );
    if (viewRes.status === 0 && viewRes.stdout.trim()) {
      try {
        matchingRun = JSON.parse(viewRes.stdout.trim());
      } catch {
        // mantém última leitura
      }
    }
  }

  if (matchingRun.status === 'completed' && matchingRun.conclusion === 'success') {
    return {
      ok: true,
      status: 'approved',
      run: matchingRun,
      detail: `${EXPECTED_CI_WORKFLOW_NAME} aprovado (${matchingRun.url}).`,
    };
  }

  return {
    ok: false,
    status: 'failed',
    run: matchingRun,
    detail: `${EXPECTED_CI_WORKFLOW_NAME} não aprovado: status=${matchingRun.status}, conclusion=${matchingRun.conclusion || 'N/D'} (${matchingRun.url || 'sem URL'}).`,
  };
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

function parseTimestampMs(raw) {
  if (typeof raw !== 'string' || !raw.trim()) return Number.NaN;
  const parsed = Date.parse(raw.trim());
  return Number.isFinite(parsed) ? parsed : Number.NaN;
}

function resolveVersionCreatedMs(versionId, deployments, history, fallbackIso = '') {
  const normalized = String(versionId || '').trim().toLowerCase();
  const dep = (deployments || []).find((d) => String(d?.versionId || '').trim().toLowerCase() === normalized);
  const depMs = parseTimestampMs(dep?.createdOn);
  if (Number.isFinite(depMs)) return { ms: depMs, iso: dep.createdOn };

  const hist = [...(history || [])]
    .reverse()
    .find((h) => String(h?.versionId || '').trim().toLowerCase() === normalized);
  const histRaw = hist?.createdOn || hist?.timestamp || hist?.deployedAt || '';
  const histMs = parseTimestampMs(histRaw);
  if (Number.isFinite(histMs)) return { ms: histMs, iso: histRaw };

  const fallbackMs = parseTimestampMs(fallbackIso);
  if (Number.isFinite(fallbackMs)) return { ms: fallbackMs, iso: fallbackIso };

  return { ms: Number.NaN, iso: '' };
}

/**
 * Valida cronologicamente (via ISO/epoch e ordenação real de deployments, nunca via comparação
 * lexicográfica de UUIDs) se uma versão de destino é segura para rollback após a rotação de
 * JWT_SECRET / credenciais demonstrativas em staging. Falha fechada quando a cronologia não
 * puder ser comprovada.
 */
export function validateRollbackTargetSafety({
  targetVersionId,
  deployments = [],
  history = [],
  floorVersionId = SAFE_ROLLBACK_FLOOR_VERSION_ID,
  floorCreatedOn = SAFE_ROLLBACK_FLOOR_CREATED_ON,
}) {
  const targetNorm = String(targetVersionId || '').trim().toLowerCase();
  const floorNorm = String(floorVersionId || '').trim().toLowerCase();

  if (!/^[0-9a-f-]{36}$/.test(targetNorm)) {
    return {
      safe: false,
      reason: 'invalid_version_id',
      message: `[BLOQUEIO:ROLLBACK] Version ID inválido para rollback: "${targetVersionId}".`,
    };
  }

  if (targetNorm === floorNorm) {
    return {
      safe: true,
      reason: 'target_is_safe_floor',
      message: `Versão ${targetNorm} corresponde exatamente ao piso seguro pós-rotação (${floorCreatedOn}).`,
    };
  }

  const floorTime = resolveVersionCreatedMs(floorNorm, deployments, history, floorCreatedOn);
  const targetTime = resolveVersionCreatedMs(targetNorm, deployments, history, '');

  const targetDepIdx = (deployments || []).findIndex(
    (d) => String(d?.versionId || '').trim().toLowerCase() === targetNorm
  );
  const floorDepIdx = (deployments || []).findIndex(
    (d) => String(d?.versionId || '').trim().toLowerCase() === floorNorm
  );

  if (!Number.isFinite(targetTime.ms)) {
    if (targetDepIdx !== -1 && floorDepIdx !== -1) {
      if (targetDepIdx > floorDepIdx) {
        return {
          safe: false,
          reason: 'predates_secret_rotation',
          message: `[BLOQUEIO:ROLLBACK] Versão ${targetNorm} precede cronologicamente o piso seguro pós-rotação ${floorNorm} (${floorTime.iso}). Rollback bloqueado para evitar restauração de JWT_SECRET antigo.`,
        };
      }
      return {
        safe: true,
        reason: 'post_rotation_verified_position',
        message: `Versão ${targetNorm} confirmada após o piso seguro ${floorNorm} na fila cronológica de deployments.`,
      };
    }

    return {
      safe: false,
      reason: 'unknown_chronology',
      message: `[BLOQUEIO:ROLLBACK] Cronologia desconhecida para a versão ${targetNorm}: não foi possível comprovar no histórico/deployments se ela é posterior ao piso seguro ${floorNorm} (${floorCreatedOn}). Rollback bloqueado por segurança (fail-closed).`,
    };
  }

  if (Number.isFinite(floorTime.ms) && targetTime.ms < floorTime.ms) {
    return {
      safe: false,
      reason: 'predates_secret_rotation',
      message: `[BLOQUEIO:ROLLBACK] Versão ${targetNorm} (${targetTime.iso}) é anterior ao piso seguro pós-rotação ${floorNorm} (${floorTime.iso}). Rollback bloqueado para impedir restauração de secrets anteriores à V4.1.3; use git revert + novo deploy.`,
    };
  }

  if (targetDepIdx !== -1 && floorDepIdx !== -1 && targetDepIdx > floorDepIdx) {
    return {
      safe: false,
      reason: 'predates_secret_rotation',
      message: `[BLOQUEIO:ROLLBACK] Versão ${targetNorm} encontra-se atrás do piso seguro ${floorNorm} na ordem de deployments de staging. Rollback bloqueado.`,
    };
  }

  return {
    safe: true,
    reason: 'post_rotation_verified',
    message: `Versão ${targetNorm} (${targetTime.iso}) verificada como igual ou posterior ao piso seguro pós-rotação ${floorNorm} (${floorTime.iso}).`,
  };
}
