/**
 * Suíte automatizada de testes de integração, segurança e aceitação (TA01.1 a TA17.2 + RN02 Concorrência)
 * Executa requisições HTTP reais contra a API AutoConecta + PostgreSQL / Cloudflare Workers.
 */
import fs from 'node:fs';
import path from 'node:path';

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
    let val = trimmed.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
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
const DEMO_SEED_PASSWORD = process.env.DEMO_SEED_PASSWORD;
const DEMO_ADMIN_PASSWORD = process.env.DEMO_ADMIN_PASSWORD || DEMO_SEED_PASSWORD;
const DEMO_CANDIDATE_PASSWORD = process.env.DEMO_CANDIDATE_PASSWORD || DEMO_SEED_PASSWORD;
const DEMO_INSTRUCTOR_PASSWORD = process.env.DEMO_INSTRUCTOR_PASSWORD || DEMO_SEED_PASSWORD;
const CF_ACCESS_CLIENT_ID = process.env.CF_ACCESS_CLIENT_ID;
const CF_ACCESS_CLIENT_SECRET = process.env.CF_ACCESS_CLIENT_SECRET;

if (!DEMO_ADMIN_PASSWORD || !DEMO_CANDIDATE_PASSWORD || !DEMO_INSTRUCTOR_PASSWORD) {
  console.error(
    '[TEST] Variáveis DEMO_ADMIN_PASSWORD, DEMO_CANDIDATE_PASSWORD e DEMO_INSTRUCTOR_PASSWORD (ou DEMO_SEED_PASSWORD legado) ausentes.'
  );
  process.exit(1);
}

class SessionClient {
  constructor(label) {
    this.label = label;
    this.cookies = new Map();
    this.csrfToken = null;
  }

  captureCookies(res) {
    const setCookies =
      typeof res.headers.getSetCookie === 'function'
        ? res.headers.getSetCookie()
        : (res.headers.get('set-cookie') || '').split(/,(?=\s*[A-Za-z0-9_]+=)/).filter(Boolean);

    for (const raw of setCookies) {
      const [pair] = raw.split(';');
      const eqIdx = pair.indexOf('=');
      if (eqIdx === -1) continue;
      const name = pair.slice(0, eqIdx).trim();
      const val = pair.slice(eqIdx + 1).trim();
      if (val === '') {
        this.cookies.delete(name);
      } else {
        this.cookies.set(name, val);
        if (name === 'autoconecta_csrf') this.csrfToken = decodeURIComponent(val);
      }
    }
  }

  cookieHeader() {
    return Array.from(this.cookies.entries())
      .map(([k, v]) => `${k}=${v}`)
      .join('; ');
  }

  async req(method, path, body, opts = {}) {
    const targetUrl = new URL(`${BASE_URL}${path}`);
    const sendAccessHeaders =
      Boolean(ALLOWED_HTTPS_ORIGIN && CF_ACCESS_CLIENT_ID && CF_ACCESS_CLIENT_SECRET) &&
      targetUrl.protocol === 'https:' &&
      targetUrl.origin === ALLOWED_HTTPS_ORIGIN;

    const headers = {
      Origin: BASE_URL.startsWith('http://127.0.0.1:3001') ? 'http://localhost:5173' : new URL(BASE_URL).origin,
      ...(sendAccessHeaders
        ? {
            'CF-Access-Client-Id': CF_ACCESS_CLIENT_ID,
            'CF-Access-Client-Secret': CF_ACCESS_CLIENT_SECRET,
          }
        : {}),
      ...(opts.headers || {}),
    };
    const cookie = this.cookieHeader();
    if (cookie) headers.Cookie = cookie;

    const isForm = body instanceof FormData;
    if (!isForm && body !== undefined) {
      headers['Content-Type'] = 'application/json';
    }
    if (!['GET', 'HEAD', 'OPTIONS'].includes(method) && !opts.omitCsrf && this.csrfToken) {
      headers['X-CSRF-Token'] = this.csrfToken;
    }

    const res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: isForm ? body : body !== undefined ? JSON.stringify(body) : undefined,
    });

    this.captureCookies(res);
    const text = await res.text();
    let json = null;
    try {
      json = text ? JSON.parse(text) : null;
    } catch {
      json = text;
    }
    if (json && typeof json === 'object' && json.csrfToken) {
      this.csrfToken = json.csrfToken;
    }
    return { status: res.status, data: json, headers: res.headers };
  }
}

const results = [];

async function test(id, name, fn) {
  try {
    const detail = await fn();
    results.push({ id, name, status: 'APROVADO', detail: detail || 'OK' });
    console.log(`  [PASS] ${id} - ${name}${detail ? ` (${detail})` : ''}`);
  } catch (err) {
    results.push({ id, name, status: 'REPROVADO', detail: err.message });
    console.error(`  [FAIL] ${id} - ${name}: ${err.message}`);
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

function toFortalezaDate(isoOrDate) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Fortaleza' }).format(
    new Date(isoOrDate)
  );
}

function futureWeekday(targetDow, daysAhead = 14) {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  while (d.getDay() !== targetDow) d.setDate(d.getDate() + 1);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

async function run() {
  console.log(`\n=== AUTOCONECTA — TESTES AUTOMATIZADOS (${BASE_URL}) ===\n`);

  const anon = new SessionClient('anon');
  const cand = new SessionClient('candidato');
  const cand2 = new SessionClient('candidato2');
  const inst = new SessionClient('instrutor');
  const inst2 = new SessionClient('instrutor2');
  const pendente = new SessionClient('pendente');
  const admin = new SessionClient('admin');

  const uniqueSuffix = Date.now();
  const ephemeralRegPassword = `TestReg!${uniqueSuffix}_Valid`;
  const newCandEmail = `teste.cand.${uniqueSuffix}@autoconecta.test`;
  const newInstEmail = `teste.inst.${uniqueSuffix}@autoconecta.test`;

  let carlosInstrutorId = 0;
  let carlosVehicleId = 0;
  let pendenteInstrutorId = 0;
  let recusadoInstrutorId = 0;
  let createdBookingId = 0;
  let createdPaymentId = 0;
  let createdComplaintId = 0;
  let createdDocId = 0;
  let newInstRecordId = 0;
  const testDate = futureWeekday(3, 18); // Quarta-feira futura (evita conflito com seed)
  const rescheduleDate = futureWeekday(5, 22); // Sexta-feira futura
  const concDate = futureWeekday(4, 28); // Quinta-feira futura para teste concorrente RN02

  await test('INFRA-01', 'Health check API + PostgreSQL conectado + headers no-store', async () => {
    const r = await anon.req('GET', '/health');
    assert(r.status === 200, `Esperado 200, obteve ${r.status}`);
    assert(r.data.database === 'connected', 'Banco não conectado');
    const cc = r.headers.get('cache-control') || '';
    assert(cc.includes('no-store'), `Esperado Cache-Control no-store, obteve "${cc}"`);
    return `status=${r.data.status}, db=${r.data.database}`;
  });

  await test('INFRA-02', 'Rota /api inexistente retorna JSON 404 (nunca index.html)', async () => {
    const r = await anon.req('GET', '/rota-inexistente-teste');
    assert(r.status === 404, `Esperado 404, obteve ${r.status}`);
    const ct = r.headers.get('content-type') || '';
    assert(ct.includes('application/json'), `Esperado application/json, obteve "${ct}"`);
    return '404 JSON confirmado';
  });

  await test('TA01.1', 'Cadastro público válido de candidato sem vazar senha_hash', async () => {
    const tmp = new SessionClient('newCand');
    const r = await tmp.req('POST', '/auth/register', {
      nome: 'Candidato Teste Automatizado',
      email: newCandEmail,
      telefone: '(83) 99988-7766',
      municipio: 'Patos',
      uf: 'PB',
      perfil: 'CANDIDATO',
      senha: ephemeralRegPassword,
      confirmarSenha: ephemeralRegPassword,
      objetivo: 'PRIMEIRA_HABILITACAO',
      categoria: 'B',
      aceitaTermos: true,
    });
    assert(r.status === 201, `Esperado 201, obteve ${r.status}: ${JSON.stringify(r.data)}`);
    assert(!('senha_hash' in r.data.user), 'senha_hash vazou na resposta!');
    return `user_id=${r.data.user.id}`;
  });

  await test('TA01.2', 'Rejeição de cadastro inválido (perfil ADMIN ou senha curta)', async () => {
    const r1 = await anon.req('POST', '/auth/register', {
      nome: 'Fake Admin',
      email: `admin.fake.${uniqueSuffix}@autoconecta.test`,
      telefone: '83999999999',
      municipio: 'Patos',
      uf: 'PB',
      perfil: 'ADMIN',
      senha: ephemeralRegPassword,
      confirmarSenha: ephemeralRegPassword,
      aceitaTermos: true,
    });
    assert(r1.status === 400, `Esperado 400 para perfil ADMIN, obteve ${r1.status}`);
    const r2 = await anon.req('POST', '/auth/register', {
      nome: 'Jo',
      email: 'invalido',
      telefone: '123',
      municipio: 'P',
      uf: '1',
      perfil: 'CANDIDATO',
      senha: '123',
      confirmarSenha: '456',
      aceitaTermos: false,
    });
    assert(r2.status === 400, `Esperado 400 para dados inválidos, obteve ${r2.status}`);
    return '400 para ADMIN e campos inválidos';
  });

  await test('AUTH-01', 'Login dos três perfis + persistência /auth/me + rejeição de credencial inválida', async () => {
    const bad = await anon.req('POST', '/auth/login', {
      email: 'candidato@autoconecta.test',
      senha: 'SenhaInvalidaQualquer123',
    });
    assert(bad.status === 401, `Esperado 401, obteve ${bad.status}`);

    const rc = await cand.req('POST', '/auth/login', {
      email: 'candidato@autoconecta.test',
      senha: DEMO_CANDIDATE_PASSWORD,
    });
    assert(rc.status === 200 && rc.data.user.perfil === 'CANDIDATO', 'Login candidato falhou');

    const rc2 = await cand2.req('POST', '/auth/login', {
      email: 'candidato2@autoconecta.test',
      senha: DEMO_CANDIDATE_PASSWORD,
    });
    assert(rc2.status === 200, 'Login candidato2 falhou');

    const ri = await inst.req('POST', '/auth/login', {
      email: 'instrutor@autoconecta.test',
      senha: DEMO_INSTRUCTOR_PASSWORD,
    });
    assert(ri.status === 200 && ri.data.user.perfil === 'INSTRUTOR', 'Login instrutor falhou');
    carlosInstrutorId = ri.data.user.instrutor_id;

    const ri2 = await inst2.req('POST', '/auth/login', {
      email: 'instrutor2@autoconecta.test',
      senha: DEMO_INSTRUCTOR_PASSWORD,
    });
    assert(ri2.status === 200, 'Login instrutor2 falhou');

    const rp = await pendente.req('POST', '/auth/login', {
      email: 'pendente@autoconecta.test',
      senha: DEMO_INSTRUCTOR_PASSWORD,
    });
    assert(
      rp.status === 200 && ['PENDENTE', 'CORRECAO_SOLICITADA'].includes(rp.data.user.status_validacao),
      'Login pendente falhou'
    );
    pendenteInstrutorId = rp.data.user.instrutor_id;

    const recusado = new SessionClient('recusado');
    const rrec = await recusado.req('POST', '/auth/login', {
      email: 'recusado@autoconecta.test',
      senha: DEMO_INSTRUCTOR_PASSWORD,
    });
    assert(rrec.status === 200 && rrec.data.user.status_validacao === 'RECUSADO', 'Login recusado falhou');
    recusadoInstrutorId = rrec.data.user.instrutor_id;

    const ra = await admin.req('POST', '/auth/login', {
      email: 'admin@autoconecta.test',
      senha: DEMO_ADMIN_PASSWORD,
    });
    assert(ra.status === 200 && ra.data.user.perfil === 'ADMIN', 'Login admin falhou');

    const me = await cand.req('GET', '/auth/me');
    assert(me.status === 200 && me.data.user.email === 'candidato@autoconecta.test', '/auth/me falhou');
    return 'CANDIDATO, INSTRUTOR, PENDENTE, RECUSADO e ADMIN autenticados';
  });

  await test('SEC-CSRF', 'Bloqueio CSRF em operação autenticada sem cabeçalho X-CSRF-Token', async () => {
    const r = await cand.req(
      'PATCH',
      '/usuarios/me',
      { telefone: '(83) 99911-2233' },
      { omitCsrf: true }
    );
    assert(r.status === 403, `Esperado 403 sem CSRF token, obteve ${r.status}`);
    return '403 Forbidden confirmado';
  });

  await test('TA02.1', 'Busca de instrutores aptos com filtros (RN01 aplicado)', async () => {
    const r = await cand.req('GET', '/instrutores?municipio=Patos&cambio=MANUAL&ordenar=preco_asc');
    assert(r.status === 200, `Esperado 200, obteve ${r.status}`);
    assert(r.data.instrutores.length >= 1, 'Nenhum instrutor encontrado em Patos/MANUAL');
    const hasPending = r.data.instrutores.some((i) => i.status_validacao !== 'APROVADO');
    assert(!hasPending, 'RN01 violada: instrutor não aprovado apareceu na busca!');
    return `${r.data.instrutores.length} aprovado(s) retornado(s)`;
  });

  await test('TA02.2', 'Busca sem resultados retorna lista vazia corretamente', async () => {
    const r = await cand.req('GET', '/instrutores?municipio=CidadeInexistenteXYZ');
    assert(r.status === 200 && r.data.instrutores.length === 0, 'Deveria retornar lista vazia');
    return '0 resultados';
  });

  await test('TA03.1', 'Perfil público do instrutor exibe veículos/disponibilidade sem vazar docs privados', async () => {
    const r = await cand.req('GET', `/instrutores/${carlosInstrutorId}`);
    assert(r.status === 200, `Esperado 200, obteve ${r.status}`);
    assert(r.data.instrutor.veiculos.length >= 1, 'Sem veículos no perfil');
    carlosVehicleId = Number(r.data.instrutor.veiculos[0].id);
    assert(!('documentos' in r.data.instrutor), 'Documentos privados não devem aparecer no perfil público');
    return `${r.data.instrutor.nome}, ${r.data.instrutor.veiculos.length} veículo(s)`;
  });

  await test('RN01-BLOCK', 'Bloqueio de agendamento para instrutor pendente e recusado', async () => {
    const r = await cand.req('POST', '/agendamentos', {
      instrutor_id: pendenteInstrutorId,
      data_hora: `${testDate} 09:00:00`,
      duracao_minutos: 60,
      tipo_servico: 'AULA_AVULSA',
      ponto_encontro: 'Centro de Patos - PB',
    });
    assert(r.status === 409, `Esperado 409 RN01 para PENDENTE, obteve ${r.status}`);

    const rRec = await cand.req('POST', '/agendamentos', {
      instrutor_id: recusadoInstrutorId,
      data_hora: `${testDate} 10:00:00`,
      duracao_minutos: 60,
      tipo_servico: 'AULA_AVULSA',
      ponto_encontro: 'Centro de João Pessoa - PB',
    });
    assert(rRec.status === 409, `Esperado 409 RN01 para RECUSADO, obteve ${rRec.status}`);
    return '409 RN01 bloqueado (PENDENTE e RECUSADO)';
  });

  await test('TA04.1', 'Solicitação de agendamento válida com cálculo de preço no servidor', async () => {
    const slotsRes = await cand.req(
      'GET',
      `/instrutores/${carlosInstrutorId}/disponibilidade?data=${testDate}&duracao=60`
    );
    assert(slotsRes.status === 200 && slotsRes.data.slots.length > 0, 'Slots vazios');

    const r = await cand.req('POST', '/agendamentos', {
      instrutor_id: carlosInstrutorId,
      data_hora: `${testDate} 09:00:00`,
      duracao_minutos: 60,
      tipo_servico: 'DIRECAO_URBANA',
      ponto_encontro: 'Praça Getúlio Vargas, Patos - PB',
    });
    assert(r.status === 201, `Esperado 201, obteve ${r.status}: ${JSON.stringify(r.data)}`);
    assert(r.data.agendamento.status === 'SOLICITADO', 'Status inicial deve ser SOLICITADO');
    assert(Number(r.data.agendamento.preco_contratado) === 80, 'Preço contratado deve ser 80.00');
    createdBookingId = r.data.agendamento.id;
    return `agendamento_id=${createdBookingId}, preco=80.00`;
  });

  await test('TA11.1', 'Confirmação de agendamento pelo instrutor', async () => {
    const r = await inst.req('PATCH', `/agendamentos/${createdBookingId}/status`, {
      acao: 'CONFIRMAR',
    });
    assert(r.status === 200 && r.data.agendamento.status === 'CONFIRMADO', 'Falha ao confirmar');
    return 'SOLICITADO -> CONFIRMADO';
  });

  await test('TA09.2', 'Veículo vinculado a agendamento ativo não pode ser removido', async () => {
    assert(carlosVehicleId > 0, 'carlosVehicleId não capturado');
    const r = await inst.req('DELETE', `/veiculos/${carlosVehicleId}`);
    assert(r.status === 409, `Esperado 409 vínculo ativo, obteve ${r.status}`);
    return '409 vínculo veículo preservado';
  });

  await test('TA04.2', 'RN02: Bloqueio de agendamento conflitante no mesmo horário confirmado', async () => {
    const r = await cand2.req('POST', '/agendamentos', {
      instrutor_id: carlosInstrutorId,
      data_hora: `${testDate} 09:00:00`,
      duracao_minutos: 60,
      tipo_servico: 'AULA_AVULSA',
      ponto_encontro: 'Centro, Patos - PB',
    });
    assert(r.status === 409, `Esperado 409 conflito RN02, obteve ${r.status}`);
    return '409 conflito RN02 bloqueado';
  });

  await test('RN02-CONC', 'RN02 Concorrência: duas confirmações simultâneas para mesmo horário (1 aprova, 1 conflita)', async () => {
    const req1 = await cand.req('POST', '/agendamentos', {
      instrutor_id: carlosInstrutorId,
      data_hora: `${concDate} 10:00:00`,
      duracao_minutos: 60,
      tipo_servico: 'AULA_AVULSA',
      ponto_encontro: 'Ponto Concorrência A, Patos - PB',
    });
    const req2 = await cand2.req('POST', '/agendamentos', {
      instrutor_id: carlosInstrutorId,
      data_hora: `${concDate} 10:00:00`,
      duracao_minutos: 60,
      tipo_servico: 'AULA_AVULSA',
      ponto_encontro: 'Ponto Concorrência B, Patos - PB',
    });
    assert(req1.status === 201 && req2.status === 201, 'Falha ao criar solicitações concorrentes');

    const [c1, c2] = await Promise.all([
      inst.req('PATCH', `/agendamentos/${req1.data.agendamento.id}/status`, { acao: 'CONFIRMAR' }),
      inst.req('PATCH', `/agendamentos/${req2.data.agendamento.id}/status`, { acao: 'CONFIRMAR' }),
    ]);

    const statuses = [c1.status, c2.status].sort((a, b) => a - b);
    assert(
      statuses[0] === 200 && statuses[1] === 409,
      `Esperado [200, 409] na disputa concorrente, obteve [${statuses.join(', ')}]`
    );

    const winnerId = c1.status === 200 ? req1.data.agendamento.id : req2.data.agendamento.id;
    const loserId = c1.status === 200 ? req2.data.agendamento.id : req1.data.agendamento.id;
    await inst.req('PATCH', `/agendamentos/${winnerId}/status`, { acao: 'CANCELAR', motivo: 'Limpeza pós-teste concorrência' });
    await inst.req('PATCH', `/agendamentos/${loserId}/status`, { acao: 'RECUSAR', motivo: 'Limpeza pós-teste concorrência' });
    return '1x 200 + 1x 409 garantido';
  });

  await test('TA11.2', 'Reagendamento proposto + recusa preserva CONFIRMADO + nova proposta aceita', async () => {
    const prop1 = await inst.req('POST', `/agendamentos/${createdBookingId}/reagendar`, {
      nova_data_hora: `${rescheduleDate} 10:00:00`,
      motivo: 'Teste de recusa preservando horário original',
    });
    assert(
      prop1.status === 200 && prop1.data.agendamento.status === 'REAGENDAMENTO_PROPOSTO',
      'Falha ao propor reagendamento 1'
    );

    const rej = await cand.req('POST', `/agendamentos/${createdBookingId}/responder-reagendamento`, {
      decisao: 'RECUSAR',
    });
    assert(
      rej.status === 200 && rej.data.agendamento.status === 'CONFIRMADO',
      'Recusa de reagendamento em aula confirmada deveria manter CONFIRMADO!'
    );

    const prop2 = await inst.req('POST', `/agendamentos/${createdBookingId}/reagendar`, {
      nova_data_hora: `${rescheduleDate} 10:00:00`,
      motivo: 'Ajuste aceito pelo aluno',
    });
    assert(prop2.status === 200, 'Falha ao propor reagendamento 2');

    const acc = await cand.req('POST', `/agendamentos/${createdBookingId}/responder-reagendamento`, {
      decisao: 'ACEITAR',
    });
    assert(
      acc.status === 200 &&
        acc.data.agendamento.status === 'CONFIRMADO' &&
        toFortalezaDate(acc.data.agendamento.data_hora) === rescheduleDate,
      `Aceite de reagendamento não atualizou data_hora para ${rescheduleDate}`
    );
    return `reagendado para ${rescheduleDate} 10:00`;
  });

  await test('TA07.2', 'RN06: Bloqueio de avaliação antes da conclusão da aula', async () => {
    const r = await cand.req('POST', `/agendamentos/${createdBookingId}/avaliacao`, {
      nota: 5,
      comentario: 'Tentativa prematura',
    });
    assert(r.status === 409, `Esperado 409 RN06, obteve ${r.status}`);
    return '409 RN06 bloqueado';
  });

  await test('TA06.1', 'RN04: Pagamento demonstrativo recusado, retentado e confirmado com idempotência', async () => {
    const p1 = await cand.req('POST', `/agendamentos/${createdBookingId}/pagamento`, {
      meio_pagamento: 'CARTAO_DEMO',
    });
    assert(
      p1.status === 201 && p1.data.pagamento.status === 'AGUARDANDO_CONFIRMACAO',
      'Falha ao criar pagamento demo'
    );
    createdPaymentId = p1.data.pagamento.id;

    const simRefuse = await cand.req('POST', `/pagamentos/${createdPaymentId}/simular`, {
      evento: 'RECUSAR',
      evento_idempotencia: `refuse-${uniqueSuffix}`,
    });
    assert(simRefuse.status === 200 && simRefuse.data.payment.status === 'RECUSADO', 'Falha recusa demo');

    const p2 = await cand.req('POST', `/agendamentos/${createdBookingId}/pagamento`, {
      meio_pagamento: 'PIX_DEMO',
    });
    assert(p2.status === 201, 'Falha ao reiniciar pagamento demo');

    const idemKey = `confirm-${uniqueSuffix}`;
    const simOk = await cand.req('POST', `/pagamentos/${createdPaymentId}/simular`, {
      evento: 'CONFIRMAR',
      evento_idempotencia: idemKey,
    });
    assert(simOk.status === 200 && simOk.data.payment.status === 'CONFIRMADO', 'Falha confirmação demo');

    const replay = await cand.req('POST', `/pagamentos/${createdPaymentId}/simular`, {
      evento: 'CONFIRMAR',
      evento_idempotencia: idemKey,
    });
    assert(replay.status === 200 && replay.data.idempotentReplay === true, 'Idempotência falhou');
    return `payment_id=${createdPaymentId} confirmado + replay idempotente`;
  });

  await test('TA15.1', 'Chat autorizado entre candidato e instrutor + bloqueio a terceiros (RN05)', async () => {
    const send = await cand.req('POST', `/agendamentos/${createdBookingId}/mensagens`, {
      conteudo: 'Mensagem de teste automatizado sobre ponto de encontro.',
    });
    assert(send.status === 201, `Esperado 201, obteve ${send.status}`);

    const listInst = await inst.req('GET', `/agendamentos/${createdBookingId}/mensagens`);
    assert(listInst.status === 200 && listInst.data.mensagens.length >= 1, 'Instrutor não leu mensagem');

    const thirdParty = await cand2.req('GET', `/agendamentos/${createdBookingId}/mensagens`);
    assert(thirdParty.status === 403, `Terceiro deveria receber 403, recebeu ${thirdParty.status}`);
    return 'participantes autorizados OK, terceiro 403';
  });

  await test('TA12.1', 'Início e conclusão da aula pelo instrutor + bloqueio a outro instrutor', async () => {
    const otherTry = await inst2.req('POST', `/agendamentos/${createdBookingId}/concluir`, {
      hora_inicio_real: `${rescheduleDate} 10:00:00`,
      hora_fim_real: `${rescheduleDate} 11:00:00`,
      exercicios: 'Tentativa indevida de outro instrutor.',
      pontos_melhoria: 'Deve ser bloqueada.',
    });
    assert(otherTry.status === 403, `Outro instrutor deveria receber 403, obteve ${otherTry.status}`);

    const start = await inst.req('POST', `/agendamentos/${createdBookingId}/iniciar`, {
      hora_inicio_real: `${rescheduleDate} 10:00:00`,
    });
    assert(start.status === 200, 'Falha ao iniciar aula');

    const finish = await inst.req('POST', `/agendamentos/${createdBookingId}/concluir`, {
      hora_inicio_real: `${rescheduleDate} 10:00:00`,
      hora_fim_real: `${rescheduleDate} 11:00:00`,
      exercicios: 'Direção urbana, controle de embreagem e baliza em vaga paralela.',
      pontos_melhoria: 'Antecipar seta ao entrar em rotatórias.',
    });
    assert(finish.status === 200, `Falha ao concluir aula: ${JSON.stringify(finish.data)}`);
    return 'CONFIRMADO -> CONCLUIDO + outro instrutor 403';
  });

  await test('TA05.1', 'Candidato visualiza relatório de progresso da aula concluída', async () => {
    const r = await cand.req('GET', '/registros-aula');
    assert(r.status === 200, `Esperado 200, obteve ${r.status}`);
    const found = r.data.registros.find((reg) => reg.agendamento_id === createdBookingId);
    assert(Boolean(found), 'Relatório recém-concluído não apareceu para o candidato');
    return `relatório #${found.id} visível`;
  });

  await test('TA07.1', 'Avaliação válida pós-conclusão + bloqueio de duplicidade', async () => {
    const r = await cand.req('POST', `/agendamentos/${createdBookingId}/avaliacao`, {
      nota: 5,
      comentario: 'Excelente aula de teste automatizado!',
    });
    assert(r.status === 201, `Esperado 201, obteve ${r.status}`);

    const dup = await cand.req('POST', `/agendamentos/${createdBookingId}/avaliacao`, {
      nota: 4,
      comentario: 'Duplicada',
    });
    assert(dup.status === 409, `Esperado 409 avaliação duplicada, obteve ${dup.status}`);
    return 'nota 5/5 salva + duplicata 409';
  });

  await test('TA08.1', 'Upload privado de documento demonstrativo + controle de acesso no download', async () => {
    const fd = new FormData();
    fd.append('tipo', 'CREDENCIAL_INSTRUTOR');
    fd.append(
      'arquivo',
      new Blob(['Documento ficticio de teste automatizado AutoConecta UEPB'], { type: 'text/plain' }),
      'credencial_teste.txt'
    );
    const up = await inst.req('POST', '/documentos', fd);
    assert(up.status === 201, `Esperado 201, obteve ${up.status}: ${JSON.stringify(up.data)}`);
    createdDocId = up.data.documento.id;

    const dlOwner = await inst.req('GET', `/documentos/${createdDocId}/download`);
    assert(dlOwner.status === 200, 'Dono deveria baixar documento');
    assert(
      (dlOwner.headers.get('cache-control') || '').includes('no-store'),
      'Download privado deve enviar Cache-Control no-store'
    );

    const dlAdmin = await admin.req('GET', `/documentos/${createdDocId}/download`);
    assert(dlAdmin.status === 200, 'Admin deveria baixar documento');

    const dlCand = await cand.req('GET', `/documentos/${createdDocId}/download`);
    assert(dlCand.status === 403, `Candidato deveria receber 403 no download privado, obteve ${dlCand.status}`);
    return `doc_id=${createdDocId} privado OK`;
  });

  await test('TA08.2', 'Rejeição de arquivo com magic bytes incompatíveis (.pdf falso)', async () => {
    const fd = new FormData();
    fd.append('tipo', 'CREDENCIAL_INSTRUTOR');
    fd.append(
      'arquivo',
      new Blob(['conteudo texto plano disfarcado de pdf'], { type: 'application/pdf' }),
      'falso.pdf'
    );
    const up = await inst.req('POST', '/documentos', fd);
    assert(up.status === 400, `Esperado 400 para magic bytes inválidos, obteve ${up.status}`);
    return '400 magic bytes bloqueado';
  });

  await test('TA13.1', 'Painel financeiro do instrutor retorna indicadores calculados do PostgreSQL', async () => {
    const r = await inst.req('GET', '/pagamentos');
    assert(r.status === 200 && r.data.resumo, 'Resumo financeiro ausente');
    assert(r.data.resumo.receita_bruta >= 80, 'Receita bruta deveria incluir pagamentos confirmados');
    return `bruto=R$${r.data.resumo.receita_bruta}, liquido=R$${r.data.resumo.valor_liquido}`;
  });

  await test('TA14.1', 'Cadastro de novo instrutor (PENDENTE) e aprovação administrativa + auditoria', async () => {
    const tmpInst = new SessionClient('newInst');
    const reg = await tmpInst.req('POST', '/auth/register', {
      nome: 'Instrutor Validacao Teste',
      email: newInstEmail,
      telefone: '(83) 99977-6655',
      municipio: 'Patos',
      uf: 'PB',
      perfil: 'INSTRUTOR',
      senha: ephemeralRegPassword,
      confirmarSenha: ephemeralRegPassword,
      preco_hora: 90,
      regiao_atuacao: 'Centro',
      autorizacao_numero: 'DEMO-TEST-999',
      autorizacao_validade: '2027-12-31',
      aceitaTermos: true,
    });
    assert(reg.status === 201 && reg.data.user.status_validacao === 'PENDENTE', 'Instrutor deveria iniciar PENDENTE');
    newInstRecordId = reg.data.user.instrutor_id;

    const approve = await admin.req('PATCH', `/admin/instrutores/${newInstRecordId}/validacao`, {
      status_validacao: 'APROVADO',
      justificativa: 'Aprovado no teste automatizado de validação profissional.',
    });
    assert(
      approve.status === 200 && approve.data.instrutor.status_validacao === 'APROVADO',
      'Falha na aprovação administrativa'
    );
    return `instrutor_id=${newInstRecordId} PENDENTE -> APROVADO`;
  });

  await test('TA16.1', 'Registro de denúncia pelo candidato e resolução administrativa auditada', async () => {
    const create = await cand.req('POST', '/denuncias', {
      agendamento_id: createdBookingId,
      motivo: 'Ocorrência de teste automatizado',
      descricao: 'Registro gerado pela suíte automatizada para validar US16.',
    });
    assert(create.status === 201, `Esperado 201, obteve ${create.status}`);
    createdComplaintId = create.data.denuncia.id;

    const resolve = await admin.req('PATCH', `/admin/denuncias/${createdComplaintId}`, {
      status: 'RESOLVIDA',
      justificativa_admin: 'Ocorrência analisada e encerrada no teste automatizado.',
    });
    assert(resolve.status === 200 && resolve.data.denuncia.status === 'RESOLVIDA', 'Falha ao resolver denúncia');
    return `denuncia_id=${createdComplaintId} ABERTA -> RESOLVIDA`;
  });

  await test('TA17.1', 'RBAC: Bloqueio de rotas administrativas para candidato e instrutor + leitura de auditoria', async () => {
    const rCand = await cand.req('GET', '/admin/dashboard');
    assert(rCand.status === 403, `Candidato em /admin/dashboard deveria ser 403, obteve ${rCand.status}`);

    const rInst = await inst.req('GET', '/admin/auditoria');
    assert(rInst.status === 403, `Instrutor em /admin/auditoria deveria ser 403, obteve ${rInst.status}`);

    const rAdm = await admin.req('GET', '/admin/auditoria?limit=25');
    assert(rAdm.status === 200 && rAdm.data.auditoria.length >= 5, 'Auditoria vazia');
    return `candidato=403, instrutor=403, auditoria=${rAdm.data.auditoria.length} eventos`;
  });

  let observedRetryAfter = 60;
  await test('SEC-RATELIMIT', 'Rate limiting em tentativas repetidas de login bloqueia com HTTP 429 e Retry-After', async () => {
    const rl = new SessionClient('ratelimit');
    let hit429Response = null;
    for (let batch = 0; batch < 5 && !hit429Response; batch += 1) {
      const responses = await Promise.all(
        Array.from({ length: 8 }, () =>
          rl.req('POST', '/auth/login', {
            email: 'naoexiste@autoconecta.test',
            senha: 'SenhaErradaQualquer',
          })
        )
      );
      hit429Response = responses.find((r) => r.status === 429) || null;
    }
    assert(hit429Response, 'Esperado HTTP 429 após exceder limite de tentativas em /auth/login');
    const retryAfterRaw = hit429Response.headers.get('retry-after');
    const retryAfterNum = Number(retryAfterRaw);
    assert(
      Number.isFinite(retryAfterNum) && retryAfterNum >= 1,
      `Header Retry-After ausente ou inválido na resposta 429 (recebido: ${retryAfterRaw})`
    );
    observedRetryAfter = retryAfterNum;
    assert(
      hit429Response.data?.code === 'TOO_MANY_REQUESTS',
      `Código esperado TOO_MANY_REQUESTS, obteve ${hit429Response.data?.code}`
    );
    return `429 Too Many Requests acionado (Retry-After=${retryAfterNum}s)`;
  });

  await test('SEC-RATELIMIT-BYPASS', 'Alterar e-mail no corpo ou spoofar X-Forwarded-For não contorna o bloqueio', async () => {
    const bypass = new SessionClient('ratelimit-bypass');
    const res = await bypass.req(
      'POST',
      '/auth/login',
      { email: `outro-${Date.now()}@autoconecta.test`, senha: 'SenhaErradaQualquer' },
      { headers: { 'X-Forwarded-For': '203.0.113.77' } }
    );
    assert(res.status === 429, `Tentativa de contorno deveria receber HTTP 429, obteve ${res.status}`);
    return 'Bloqueio mantido mesmo alterando corpo/e-mail e X-Forwarded-For';
  });

  if (process.env.VERIFY_RATELIMIT_RECOVERY === 'true') {
    await test('SEC-RATELIMIT-RECOVERY', 'Expiração da janela libera novamente o login legítimo', async () => {
      const waitMs = (Math.min(observedRetryAfter, 65) + 2) * 1000;
      await new Promise((resolve) => setTimeout(resolve, waitMs));
      const clean = new SessionClient('recovery');
      const res = await clean.req('POST', '/auth/login', {
        email: 'candidato@autoconecta.test',
        senha: DEMO_CANDIDATE_PASSWORD,
      });
      assert(res.status === 200, `Login legítimo após expiração deveria retornar 200, obteve ${res.status}`);
      return `Login legítimo restabelecido após ${Math.round(waitMs / 1000)}s`;
    });
  }

  const passed = results.filter((r) => r.status === 'APROVADO').length;
  const failed = results.filter((r) => r.status === 'REPROVADO').length;
  console.log(`\n=== RESUMO: ${passed} APROVADO(S), ${failed} REPROVADO(S) ===\n`);

  if (failed > 0) {
    process.exit(1);
  }
}

run().catch((err) => {
  console.error('Erro fatal nos testes:', err);
  process.exit(1);
});
