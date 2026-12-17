/**
 * Valida em qualquer ambiente (local ou staging) o login das 10 contas oficiais,
 * permissões RBAC por perfil e restrições RN01 de instrutores PENDENTE e RECUSADO.
 * Lê DEMO_ADMIN_PASSWORD, DEMO_CANDIDATE_PASSWORD e DEMO_INSTRUCTOR_PASSWORD
 * do ambiente (ou do .env local), sem nenhuma senha hardcoded no repositório.
 */
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

function loadLocalDotEnvIfNeeded() {
  const envPath = path.resolve(process.cwd(), '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf-8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    if (!(key in process.env) && val) {
      process.env[key] = val;
    }
  }
}

loadLocalDotEnvIfNeeded();

const BASE_URL = process.env.API_BASE_URL || 'http://127.0.0.1:3001/api';
const ALLOWED_HTTPS_ORIGIN = (() => {
  try {
    const u = new URL(BASE_URL);
    return u.protocol === 'https:' ? u.origin : null;
  } catch {
    return null;
  }
})();
const DEMO_ADMIN_PASSWORD = process.env.DEMO_ADMIN_PASSWORD;
const DEMO_CANDIDATE_PASSWORD = process.env.DEMO_CANDIDATE_PASSWORD;
const DEMO_INSTRUCTOR_PASSWORD = process.env.DEMO_INSTRUCTOR_PASSWORD;
const CF_ACCESS_CLIENT_ID = process.env.CF_ACCESS_CLIENT_ID;
const CF_ACCESS_CLIENT_SECRET = process.env.CF_ACCESS_CLIENT_SECRET;

if (!DEMO_ADMIN_PASSWORD || !DEMO_CANDIDATE_PASSWORD || !DEMO_INSTRUCTOR_PASSWORD) {
  console.error(
    '[VERIFY:DEMO] Defina DEMO_ADMIN_PASSWORD, DEMO_CANDIDATE_PASSWORD e DEMO_INSTRUCTOR_PASSWORD (ou preencha .env local).'
  );
  process.exit(1);
}

class Client {
  constructor() {
    this.cookies = new Map();
    this.csrfToken = null;
  }

  captureCookies(res) {
    const list =
      typeof res.headers.getSetCookie === 'function'
        ? res.headers.getSetCookie()
        : (res.headers.get('set-cookie') || '').split(/,(?=\s*[A-Za-z0-9_]+=)/).filter(Boolean);
    for (const raw of list) {
      const [pair] = raw.split(';');
      const idx = pair.indexOf('=');
      if (idx === -1) continue;
      const k = pair.slice(0, idx).trim();
      const v = pair.slice(idx + 1).trim();
      if (!v) this.cookies.delete(k);
      else {
        this.cookies.set(k, v);
        if (k === 'autoconecta_csrf') this.csrfToken = decodeURIComponent(v);
      }
    }
  }

  async req(method, endpoint, body) {
    const targetUrl = new URL(`${BASE_URL}${endpoint}`);
    const sendAccessHeaders =
      Boolean(ALLOWED_HTTPS_ORIGIN && CF_ACCESS_CLIENT_ID && CF_ACCESS_CLIENT_SECRET) &&
      targetUrl.protocol === 'https:' &&
      targetUrl.origin === ALLOWED_HTTPS_ORIGIN;

    const headers = {
      Origin: BASE_URL.startsWith('http://127.0.0.1:3001')
        ? 'http://localhost:5173'
        : new URL(BASE_URL).origin,
      ...(sendAccessHeaders
        ? {
            'CF-Access-Client-Id': CF_ACCESS_CLIENT_ID,
            'CF-Access-Client-Secret': CF_ACCESS_CLIENT_SECRET,
          }
        : {}),
    };
    const cookie = Array.from(this.cookies.entries())
      .map(([k, v]) => `${k}=${v}`)
      .join('; ');
    if (cookie) headers.Cookie = cookie;
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    if (!['GET', 'HEAD', 'OPTIONS'].includes(method) && this.csrfToken) {
      headers['X-CSRF-Token'] = this.csrfToken;
    }

    const res = await fetch(`${BASE_URL}${endpoint}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    this.captureCookies(res);
    const data = await res.json().catch(() => null);
    if (data?.csrfToken) this.csrfToken = data.csrfToken;
    return { status: res.status, data };
  }
}

async function main() {
  const accounts = [
    { email: 'admin@autoconecta.test', password: DEMO_ADMIN_PASSWORD, perfil: 'ADMIN', validacao: null },
    { email: 'candidato@autoconecta.test', password: DEMO_CANDIDATE_PASSWORD, perfil: 'CANDIDATO', validacao: null },
    { email: 'candidato2@autoconecta.test', password: DEMO_CANDIDATE_PASSWORD, perfil: 'CANDIDATO', validacao: null },
    { email: 'instrutor@autoconecta.test', password: DEMO_INSTRUCTOR_PASSWORD, perfil: 'INSTRUTOR', validacao: ['APROVADO'] },
    { email: 'instrutor2@autoconecta.test', password: DEMO_INSTRUCTOR_PASSWORD, perfil: 'INSTRUTOR', validacao: ['APROVADO'] },
    { email: 'instrutor3@autoconecta.test', password: DEMO_INSTRUCTOR_PASSWORD, perfil: 'INSTRUTOR', validacao: ['APROVADO'] },
    { email: 'instrutor4@autoconecta.test', password: DEMO_INSTRUCTOR_PASSWORD, perfil: 'INSTRUTOR', validacao: ['APROVADO'] },
    { email: 'instrutor5@autoconecta.test', password: DEMO_INSTRUCTOR_PASSWORD, perfil: 'INSTRUTOR', validacao: ['APROVADO'] },
    { email: 'pendente@autoconecta.test', password: DEMO_INSTRUCTOR_PASSWORD, perfil: 'INSTRUTOR', validacao: ['PENDENTE', 'CORRECAO_SOLICITADA'] },
    { email: 'recusado@autoconecta.test', password: DEMO_INSTRUCTOR_PASSWORD, perfil: 'INSTRUTOR', validacao: ['RECUSADO'] },
  ];

  let adminClient = null;
  let candClient = null;
  let instClient = null;
  let pendenteId = 0;
  let recusadoId = 0;

  console.log(`\n=== VERIFICAÇÃO DAS 10 CONTAS OFICIAIS (${BASE_URL}) ===\n`);

  for (const acc of accounts) {
    const client = new Client();
    const res = await client.req('POST', '/auth/login', {
      email: acc.email,
      senha: acc.password,
    });
    assert.equal(res.status, 200, `Login falhou para ${acc.email}: HTTP ${res.status}`);
    assert.equal(res.data?.user?.perfil, acc.perfil, `Perfil divergente para ${acc.email}`);
    assert(!('senha_hash' in res.data.user), `senha_hash exposta em ${acc.email}`);
    if (acc.validacao) {
      assert.ok(
        acc.validacao.includes(res.data?.user?.status_validacao),
        `status_validacao esperado em [${acc.validacao.join(', ')}] para ${acc.email}, obteve ${res.data?.user?.status_validacao}`
      );
    }

    if (acc.email === 'admin@autoconecta.test') adminClient = client;
    if (acc.email === 'candidato@autoconecta.test') candClient = client;
    if (acc.email === 'instrutor@autoconecta.test') instClient = client;
    if (acc.email === 'pendente@autoconecta.test') pendenteId = Number(res.data.user.instrutor_id);
    if (acc.email === 'recusado@autoconecta.test') recusadoId = Number(res.data.user.instrutor_id);

    console.log(
      `  [OK] ${acc.email.padEnd(30)} | perfil=${acc.perfil.padEnd(9)} | validacao=${res.data?.user?.status_validacao || 'N/A'}`
    );
  }

  // RBAC por perfil
  const admDash = await adminClient.req('GET', '/admin/dashboard');
  assert.equal(admDash.status, 200, 'ADMIN deve acessar /admin/dashboard');
  const admAudit = await adminClient.req('GET', '/admin/auditoria?limit=5');
  assert.equal(admAudit.status, 200, 'ADMIN deve acessar /admin/auditoria');

  const candOwn = await candClient.req('GET', '/agendamentos');
  assert.equal(candOwn.status, 200, 'CANDIDATO deve acessar /agendamentos');
  const candAdm = await candClient.req('GET', '/admin/dashboard');
  assert.equal(candAdm.status, 403, 'CANDIDATO deve receber 403 em /admin/dashboard');

  const instOwn = await instClient.req('GET', '/veiculos');
  assert.equal(instOwn.status, 200, 'INSTRUTOR deve acessar /veiculos');
  const instAdm = await instClient.req('GET', '/admin/dashboard');
  assert.equal(instAdm.status, 403, 'INSTRUTOR deve receber 403 em /admin/dashboard');

  // Restrições RN01 para PENDENTE e RECUSADO
  const searchRes = await candClient.req('GET', '/instrutores');
  assert.equal(searchRes.status, 200, 'Busca de instrutores deve responder 200');
  const returnedIds = new Set((searchRes.data?.instrutores || []).map((i) => Number(i.id)));
  assert(!returnedIds.has(pendenteId), 'Instrutor PENDENTE não pode aparecer na busca pública');
  assert(!returnedIds.has(recusadoId), 'Instrutor RECUSADO não pode aparecer na busca pública');

  const futureDate = new Date(Date.now() + 21 * 86_400_000).toISOString().slice(0, 10);
  const bookPend = await candClient.req('POST', '/agendamentos', {
    instrutor_id: pendenteId,
    data_hora: `${futureDate} 09:00:00`,
    duracao_minutos: 60,
    tipo_servico: 'AULA_AVULSA',
    ponto_encontro: 'Centro - Patos/PB',
  });
  assert.equal(bookPend.status, 409, `Agendamento para PENDENTE deveria retornar 409, obteve ${bookPend.status}`);

  const bookRec = await candClient.req('POST', '/agendamentos', {
    instrutor_id: recusadoId,
    data_hora: `${futureDate} 10:00:00`,
    duracao_minutos: 60,
    tipo_servico: 'AULA_AVULSA',
    ponto_encontro: 'Centro - João Pessoa/PB',
  });
  assert.equal(bookRec.status, 409, `Agendamento para RECUSADO deveria retornar 409, obteve ${bookRec.status}`);

  console.log('\n  [OK] RBAC (ADMIN=200, CANDIDATO/INSTRUTOR=403 em /admin) validado.');
  console.log('  [OK] RN01 (PENDENTE e RECUSADO ocultos na busca e bloqueados com 409 no agendamento) validado.\n');
}

main().catch((err) => {
  console.error('\n[VERIFY:DEMO:FALHA]', err.message || err);
  process.exit(1);
});
