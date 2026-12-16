import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const windowMod = require(path.resolve(process.cwd(), 'backend/dist/utils/rate-limit-window.js'));
const { evaluateRateLimitWindow, MemoryRateLimitStore } = windowMod;

function runDeterministicRateLimitTests() {
  const store = new MemoryRateLimitStore();
  const baseNow = 1_700_000_000_000;
  const windowMs = 1_000;

  // 1. Dentro do limite (8 tentativas para ip_email + 15 para ip)
  for (let i = 1; i <= 8; i += 1) {
    const res = evaluateRateLimitWindow(
      store,
      [
        { key: 'login:ip:ipA', limit: 15, windowMs },
        { key: 'login:ip_email:ipA_victim', limit: 8, windowMs },
      ],
      baseNow + i * 10
    );
    assert.equal(res.allowed, true, `Tentativa ${i} deveria ser permitida`);
  }

  // 2. 9ª tentativa no mesmo IP + email bloqueia com Retry-After >= 1
  const blockedByEmail = evaluateRateLimitWindow(
    store,
    [
      { key: 'login:ip:ipA', limit: 15, windowMs },
      { key: 'login:ip_email:ipA_victim', limit: 8, windowMs },
    ],
    baseNow + 200
  );
  assert.equal(blockedByEmail.allowed, false, '9ª tentativa deveria ser bloqueada');
  assert.ok(blockedByEmail.retryAfterSeconds >= 1, 'Retry-After deve ser >= 1s');

  // 3. Atacante no mesmo IP A tenta variar o corpo (outros e-mails) -> bloqueado ao atingir 15 por IP
  for (let j = 0; j < 7; j += 1) {
    const res = evaluateRateLimitWindow(
      store,
      [
        { key: 'login:ip:ipA', limit: 15, windowMs },
        { key: `login:ip_email:ipA_other_${j}`, limit: 8, windowMs },
      ],
      baseNow + 300 + j
    );
    assert.equal(res.allowed, true, `Tentativa de outro email #${j + 1} dentro da cota de IP deveria passar`);
  }

  const blockedByIp = evaluateRateLimitWindow(
    store,
    [
      { key: 'login:ip:ipA', limit: 15, windowMs },
      { key: 'login:ip_email:ipA_fresh_email', limit: 8, windowMs },
    ],
    baseNow + 400
  );
  assert.equal(blockedByIp.allowed, false, 'Alterar corpo/email no mesmo IP após limite de IP deve bloquear');
  assert.equal(blockedByIp.blockedKey, 'login:ip:ipA');

  // 4. Vítima legítima no IP B NÃO é bloqueada pelo ataque originado no IP A (evita DoS em conta de terceiro)
  const victimOtherIp = evaluateRateLimitWindow(
    store,
    [
      { key: 'login:ip:ipB', limit: 15, windowMs },
      { key: 'login:ip_email:ipB_victim', limit: 8, windowMs },
    ],
    baseNow + 450
  );
  assert.equal(victimOtherIp.allowed, true, 'Login legítimo da vítima em outro IP deve funcionar');

  // 5. Concorrência lógica respeita contagem exata sem race condition
  const concurrentStore = new MemoryRateLimitStore();
  const concurrentResults = Array.from({ length: 20 }, () =>
    evaluateRateLimitWindow(
      concurrentStore,
      [{ key: 'login:ip:ipC', limit: 15, windowMs }],
      baseNow + 500
    )
  );
  const allowedCount = concurrentResults.filter((r) => r.allowed).length;
  const blockedCount = concurrentResults.filter((r) => !r.allowed).length;
  assert.equal(allowedCount, 15, 'Exatamente 15 requisições concorrentes devem ser aceitas');
  assert.equal(blockedCount, 5, 'Exatamente 5 requisições excedentes devem ser rejeitadas');

  // 6. Expiração da janela libera novamente o login e limpa todas as chaves expiradas anteriores
  const afterExpiry = evaluateRateLimitWindow(
    store,
    [
      { key: 'login:ip:ipA', limit: 15, windowMs },
      { key: 'login:ip_email:ipA_victim', limit: 8, windowMs },
    ],
    baseNow + windowMs + 1_000
  );
  assert.equal(afterExpiry.allowed, true, 'Após expirar a janela, o bloqueio deve ser liberado');
  assert.equal(store.size(), 2, 'Chaves expiradas devem ser podadas evitando crescimento ilimitado');

  console.log('[RATE-LIMIT:TEST] Todos os 6 cenários determinísticos passaram com sucesso.');
}

runDeterministicRateLimitTests();
