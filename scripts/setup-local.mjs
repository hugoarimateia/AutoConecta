#!/usr/bin/env node
/**
 * Script multiplataforma (Windows / Linux / macOS) de onboarding local do AutoConecta.
 * Não requer credenciais administrativas de staging ou produção.
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const root = process.cwd();

function runCheck(cmd) {
  try {
    return execSync(cmd, { encoding: 'utf-8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  } catch {
    return null;
  }
}

console.log('=== AutoConecta — Setup Local Multiplataforma ===\n');

const nodeMajor = Number(process.versions.node.split('.')[0]);
console.log(`Node.js: v${process.versions.node} ${nodeMajor >= 20 ? '(compatível; recomendado 24 LTS)' : '(ATENÇÃO: atualize para Node >= 20 / 24 LTS)'}`);
console.log(`NPM:     ${runCheck('npm -v') ?? 'não encontrado'}`);
console.log(`Git:     ${runCheck('git --version') ?? 'não encontrado'}`);
console.log(`Docker:  ${runCheck('docker --version') ?? 'não detectado (opcional se usar PostgreSQL local instalado)'}`);

const envExamplePath = path.join(root, '.env.example');
const envPath = path.join(root, '.env');

if (!fs.existsSync(envPath)) {
  if (!fs.existsSync(envExamplePath)) {
    throw new Error('.env.example não encontrado na raiz do projeto.');
  }
  const generatedJwt = crypto.randomBytes(48).toString('hex');
  const template = fs.readFileSync(envExamplePath, 'utf-8');
  const content = template.replace(/^JWT_SECRET=.*$/m, `JWT_SECRET=${generatedJwt}`);
  fs.writeFileSync(envPath, content, { encoding: 'utf-8', mode: 0o600 });
  console.log('\n[OK] Arquivo .env criado localmente a partir de .env.example com JWT_SECRET aleatório.');
} else {
  console.log('\n[OK] Arquivo .env local já existe e foi preservado.');
}

console.log('\n[INFO] Instalando dependências (raiz, backend e frontend)...');
execSync('npm run install:all', { stdio: 'inherit', cwd: root });

console.log('\n=== Próximos passos locais ===');
console.log('1. Verifique as variáveis em .env (DATABASE_URL para PostgreSQL local e DEMO_ADMIN_PASSWORD / DEMO_CANDIDATE_PASSWORD / DEMO_INSTRUCTOR_PASSWORD).');
console.log('2. Se possuir Docker + Supabase CLI: npx supabase start');
console.log('   Ou, em PostgreSQL 17 local: npm run db:migrate && npm run db:seed');
console.log('3. Inicie o ambiente local: npm run dev');
console.log('4. Execute validação completa: npm run typecheck && npm run build && npm run test:ratelimit && npm test\n');
