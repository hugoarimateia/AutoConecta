import fs from 'node:fs';
import path from 'node:path';
import {
  OFFICIAL_STAGING_URL,
  REPO_ROOT,
  SENSITIVE_ENV_KEYS,
  assertNotProductionArgs,
  loadLocalDotEnv,
  parseWranglerConfig,
  redactSecrets,
  runTool,
} from './lib/release-utils.mjs';

const args = process.argv.slice(2);
assertNotProductionArgs(args);
loadLocalDotEnv();

const withE2e = args.includes('--with-e2e');
const withApi = args.includes('--with-api');
const withDemo = args.includes('--with-demo');

const TEXT_EXTENSIONS = new Set([
  '.ts',
  '.tsx',
  '.js',
  '.jsx',
  '.mjs',
  '.cjs',
  '.json',
  '.jsonc',
  '.css',
  '.html',
  '.sql',
  '.yml',
  '.yaml',
  '.md',
  '.example',
  '.txt',
]);

const RUNTIME_AND_CONFIG_PREFIXES = [
  'backend/',
  'frontend/',
  'scripts/',
  'supabase/',
  '.github/',
  'wrangler.jsonc',
  '.env.example',
  '.dev.vars.example',
  'AGENTS.md',
  'GEMINI.md',
  'package.json',
];

function isRuntimeOrConfigPath(rel) {
  return RUNTIME_AND_CONFIG_PREFIXES.some((prefix) =>
    prefix.endsWith('/') ? rel.startsWith(prefix) : rel === prefix
  );
}

function getSecretRegexChecks({ includeLegacyPassword = true } = {}) {
  const checks = [
    {
      name: 'Cabeçalho de chave privada',
      regex: new RegExp('-----BEGIN[ ]+(?:RSA |EC |OPENSSH )?PRIVATE[ ]KEY-----', 'g'),
    },
    {
      name: 'Token Supabase CLI (sbp_)',
      regex: new RegExp('sbp' + '_[A-Za-z0-9]{20,}', 'g'),
    },
    {
      name: 'Chave secreta Supabase (sb_secret_)',
      regex: new RegExp('sb_secret' + '_[A-Za-z0-9_-]{12,}', 'g'),
    },
    {
      name: 'Token GitHub (ghp_ / github_pat_)',
      regex: new RegExp('(?:' + 'ghp' + '_[A-Za-z0-9]{20,}|' + 'github_pat' + '_[A-Za-z0-9_]{20,})', 'g'),
    },
  ];
  if (includeLegacyPassword) {
    checks.unshift({
      name: 'Senha demonstrativa legada proibida',
      regex: new RegExp('AutoConecta' + '@' + '123', 'g'),
    });
  }
  return checks;
}

function getLocalEnvSecretLiterals() {
  const literals = [];
  for (const key of SENSITIVE_ENV_KEYS) {
    const val = process.env[key];
    if (
      typeof val === 'string' &&
      val.length >= 8 &&
      !val.startsWith('REPLACE_WITH_') &&
      !val.includes('postgres:postgres@127.0.0.1')
    ) {
      literals.push({ key, val });
    }
  }
  return literals;
}

function scanDirectoryForSecrets(dirPath, findings, opts = {}) {
  if (!fs.existsSync(dirPath)) return;
  const regexChecks = getSecretRegexChecks();
  const envLiterals = getLocalEnvSecretLiterals();
  const viteSecretRe = new RegExp('VITE_[A-Z0-9_]*(?:SECRET|SERVICE_ROLE|ACCESS_CLIENT)', 'g');

  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      if (['node_modules', '.git', '.wrangler', 'playwright-report', 'test-results'].includes(entry.name)) {
        continue;
      }
      scanDirectoryForSecrets(full, findings, opts);
      continue;
    }

    const ext = path.extname(entry.name).toLowerCase();
    if (!TEXT_EXTENSIONS.has(ext) && entry.name !== '.env.example') continue;

    const rel = path.relative(REPO_ROOT, full).replace(/\\/g, '/');
    const content = fs.readFileSync(full, 'utf-8');

    for (const check of regexChecks) {
      if (check.regex.test(content)) {
        findings.push(`${rel}: ${check.name}`);
      }
    }

    if (opts.checkViteVars && viteSecretRe.test(content)) {
      findings.push(`${rel}: Variável VITE_ privilegiada não permitida no frontend`);
    }

    for (const { key, val } of envLiterals) {
      if (content.includes(val)) {
        findings.push(`${rel}: Valor literal correspondente a ${key} encontrado no arquivo`);
      }
    }
  }
}

function scanTrackedFilesAndSecrets() {
  console.log('\n[VALIDATE 1/6] Varredura de segredos e arquivos rastreados no Git...');
  const trackedRes = runTool('git', ['ls-files'], { captureOnly: true });
  const trackedFiles = trackedRes.stdout.split(/\r?\n/).filter(Boolean);

  const forbiddenTracked = trackedFiles.filter((file) => {
    const lower = file.toLowerCase();
    return (
      lower === '.env' ||
      (lower.startsWith('.env.') && lower !== '.env.example') ||
      lower === '.dev.vars' ||
      (lower.startsWith('.dev.vars.') && lower !== '.dev.vars.example') ||
      lower === 'demo_credentials.local.md' ||
      lower.endsWith('.local.md') ||
      lower.endsWith('.pem') ||
      lower.endsWith('.key') ||
      lower.endsWith('.p12') ||
      lower.endsWith('.pfx')
    );
  });

  if (forbiddenTracked.length > 0) {
    throw new Error(`Arquivos sensíveis rastreados no Git: ${forbiddenTracked.join(', ')}`);
  }

  const findings = [];
  const fullRegexChecks = getSecretRegexChecks({ includeLegacyPassword: true });
  const nonLegacyRegexChecks = getSecretRegexChecks({ includeLegacyPassword: false });
  const envLiterals = getLocalEnvSecretLiterals();
  const viteSecretRe = new RegExp('VITE_[A-Z0-9_]*(?:SECRET|SERVICE_ROLE|ACCESS_CLIENT)', 'g');

  for (const rel of trackedFiles) {
    const full = path.join(REPO_ROOT, rel);
    if (!fs.existsSync(full)) continue;
    const ext = path.extname(rel).toLowerCase();
    if (!TEXT_EXTENSIONS.has(ext) && rel !== '.env.example' && rel !== '.dev.vars.example') continue;

    const content = fs.readFileSync(full, 'utf-8');
    const checks = isRuntimeOrConfigPath(rel) ? fullRegexChecks : nonLegacyRegexChecks;
    for (const check of checks) {
      if (check.regex.test(content)) {
        findings.push(`${rel}: ${check.name}`);
      }
    }
    if ((rel.startsWith('frontend/') || rel === '.env.example') && viteSecretRe.test(content)) {
      findings.push(`${rel}: Prefixo VITE_ sensível detectado`);
    }
    for (const { key, val } of envLiterals) {
      if (content.includes(val)) {
        findings.push(`${rel}: Valor literal correspondente a ${key} encontrado no arquivo rastreado`);
      }
    }
  }

  if (findings.length > 0) {
    throw new Error(`Segredos/credenciais detectados no código:\n - ${findings.join('\n - ')}`);
  }

  console.log(`[OK] ${trackedFiles.length} arquivos rastreados verificados: 0 segredos expostos.`);
}

function scanBuiltFrontendBundle() {
  const distDir = path.join(REPO_ROOT, 'frontend', 'dist');
  if (!fs.existsSync(distDir)) {
    throw new Error('frontend/dist não foi gerado pelo build.');
  }
  const findings = [];
  scanDirectoryForSecrets(distDir, findings, { checkViteVars: true });
  if (findings.length > 0) {
    throw new Error(`Vazamento potencial detectado em frontend/dist:\n - ${findings.join('\n - ')}`);
  }
  console.log('[OK] Bundle frontend/dist livre de credenciais ou variáveis privilegiadas.');
}

function reportChangeScopeAndTestMatrix() {
  const diffRes = runTool('git', ['diff', '--name-only', 'origin/develop...HEAD'], {
    captureOnly: true,
    allowFailure: true,
  });
  const localRes = runTool('git', ['diff', '--name-only'], {
    captureOnly: true,
    allowFailure: true,
  });

  const changed = Array.from(
    new Set([
      ...diffRes.stdout.split(/\r?\n/).filter(Boolean),
      ...localRes.stdout.split(/\r?\n/).filter(Boolean),
    ])
  );

  const touchesBackendOrDb = changed.some(
    (f) =>
      f.startsWith('backend/') ||
      f.startsWith('supabase/migrations/') ||
      f.startsWith('supabase/functions/')
  );
  const touchesFrontend = changed.some((f) => f.startsWith('frontend/'));

  console.log('\n=== Classificação dos Testes (Validação Executada vs Escopo Integrado) ===');
  console.log(' - Estáticos / Segurança: varredura de segredos, typecheck, build, frontend/dist, audit:all -> EXECUTADO [OK]');
  console.log(' - Unitários / Determinísticos: npm run test:ratelimit (6 cenários) + npm run test:rollback-guard (6 cenários) -> EXECUTADO [OK]');
  console.log(' - Empacotamento Workers: wrangler deploy --env staging --dry-run -> EXECUTADO [OK]');
  console.log(
    ` - Integrados (PostgreSQL / API / E2E sem mocks): ${
      withApi || withE2e || withDemo
        ? 'EXECUTADO via flags explícitas'
        : 'Executados no GitHub Actions CI (postgres:17-alpine) e contra homologação quando aplicável (mocks não substituem API/DB).'
    }`
  );

  if (touchesBackendOrDb) {
    console.log(
      '[AVISO:ESCOPO] Foram detectadas alterações em backend/ ou supabase/. Valide obrigatoriamente a suíte integrada com PostgreSQL real no GitHub Actions CI (e procedimento coordenado se houver migration/auth-hash).'
    );
  }
  if (touchesFrontend) {
    console.log(
      `[INFO:ESCOPO] Foram detectadas alterações em frontend/. Após publicação em homologação, recomenda-se validar também com E2E real (${OFFICIAL_STAGING_URL}).`
    );
  }
}

function main() {
  console.log('=== AutoConecta — Pipeline Permanente de Validação (Staging) ===');
  const wranglerConfig = parseWranglerConfig();
  console.log(
    `[INFO] Configuração Wrangler confirmada: worker=${wranglerConfig.env.staging.name}, hyperdrive=${wranglerConfig.env.staging.hyperdrive[0].id}`
  );

  scanTrackedFilesAndSecrets();

  console.log('\n[VALIDATE 2/6] Executando npm run typecheck...');
  runTool('npm', ['run', 'typecheck']);

  console.log('\n[VALIDATE 3/6] Executando npm run build + varredura do bundle...');
  runTool('npm', ['run', 'build'], { env: { NODE_ENV: 'production' } });
  scanBuiltFrontendBundle();

  console.log('\n[VALIDATE 4/6] Executando npm run audit:all...');
  runTool('npm', ['run', 'audit:all']);

  console.log('\n[VALIDATE 5/6] Executando npm run test:ratelimit e npm run test:rollback-guard (unitários)...');
  runTool('npm', ['run', 'test:ratelimit']);
  runTool('npm', ['run', 'test:rollback-guard']);

  console.log('\n[VALIDATE 6/6] Executando Wrangler dry-run explícito de staging...');
  runTool('wrangler', [
    'deploy',
    '--env',
    'staging',
    '--dry-run',
    '--outdir',
    '.wrangler/dry-run-staging',
  ]);

  if (withDemo) {
    console.log('\n[EXTRA] Executando npm run verify:demo-accounts...');
    runTool('npm', ['run', 'verify:demo-accounts']);
  }
  if (withApi) {
    console.log('\n[EXTRA] Executando npm test (suíte API)...');
    runTool('npm', ['test']);
  }
  if (withE2e) {
    console.log('\n[EXTRA] Executando npm run test:e2e (Playwright headless)...');
    runTool('npm', ['run', 'test:e2e']);
  }

  reportChangeScopeAndTestMatrix();
  console.log('\n[VALIDATE:OK] Todas as verificações obrigatórias foram aprovadas.');
}

try {
  main();
} catch (err) {
  console.error(`\n[VALIDATE:FALHA] ${redactSecrets(err.message || String(err))}`);
  process.exit(err.exitCode || 1);
}
