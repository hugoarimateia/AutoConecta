import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const checks = [];

const nodeMajor = Number(process.versions.node.split('.')[0]);
checks.push({
  name: 'Node.js (>= 20)',
  ok: nodeMajor >= 20,
  detail: `v${process.versions.node}`,
});

function checkCmd(cmd) {
  try {
    return execSync(cmd, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  } catch {
    return null;
  }
}

const npmVer = checkCmd('npm -v');
checks.push({ name: 'npm (>= 10)', ok: Boolean(npmVer), detail: npmVer || 'ausente' });

const gitVer = checkCmd('git --version');
checks.push({ name: 'Git', ok: Boolean(gitVer), detail: gitVer || 'ausente' });

const dockerVer = checkCmd('docker --version');
checks.push({
  name: 'Docker (Supabase local)',
  ok: Boolean(dockerVer),
  detail: dockerVer || 'não instalado (necessário para Supabase local)',
});

const supabaseVer = checkCmd('supabase --version');
checks.push({
  name: 'Supabase CLI',
  ok: Boolean(supabaseVer),
  detail: supabaseVer || 'não instalado globalmente',
});

const rootDir = path.resolve(__dirname, '..');
checks.push({
  name: 'Arquivo .env local',
  ok: fs.existsSync(path.join(rootDir, '.env')),
  detail: fs.existsSync(path.join(rootDir, '.env')) ? 'presente' : 'copie .env.example para .env',
});
checks.push({
  name: 'Arquivo .dev.vars local (Wrangler)',
  ok: fs.existsSync(path.join(rootDir, '.dev.vars')),
  detail: fs.existsSync(path.join(rootDir, '.dev.vars'))
    ? 'presente'
    : 'copie .dev.vars.example para .dev.vars para wrangler dev',
});

console.log('\n=== AutoConecta — Verificação de Ambiente Multiplataforma ===');
for (const c of checks) {
  console.log(`${c.ok ? '[OK]' : '[PENDENTE]'} ${c.name}: ${c.detail}`);
}
