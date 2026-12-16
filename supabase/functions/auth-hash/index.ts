/**
 * Supabase Edge Function (Alternativa A — Fase 05)
 * Executa exclusivamente hashing e verificação bcrypt (10 rounds) fora do limite
 * de 10 ms de CPU do plano gratuito do Cloudflare Workers, quando habilitada via
 * AUTH_HASH_FUNCTION_URL + AUTH_HASH_INTERNAL_SECRET.
 *
 * Controles rígidos:
 * - Autenticação interna obrigatória via X-Internal-Auth (timingSafeEqual)
 * - Content-Type application/json estrito (HTTP 415 caso contrário)
 * - Limite estrito de payload de 1024 bytes (HTTP 413)
 * - Validação estrita de bcrypt cost 10 ($2[aby]$10$...) para evitar DoS por inflação de rounds
 * - Rate limit local por isolate como defesa em profundidade (a proteção distribuída real ocorre na borda via AuthRateLimiterDO SQLite + X-Internal-Auth)
 * - Zero logs de senha, hash ou secret
 */

import bcrypt from 'npm:bcryptjs@2.4.3';

const INTERNAL_SECRET = Deno.env.get('AUTH_HASH_INTERNAL_SECRET') ?? '';
const BCRYPT_ROUNDS = 10;
const MAX_PAYLOAD_BYTES = 1024;
const VALID_BCRYPT_COST10_REGEX = /^\$2[aby]\$10\$[./A-Za-z0-9]{53}$/;

const attempts = new Map<string, { count: number; resetAt: number }>();

function pruneExpiredAttempts(now: number): void {
  if (attempts.size <= 500) return;
  for (const [k, entry] of attempts.entries()) {
    if (entry.resetAt <= now) {
      attempts.delete(k);
    }
  }
}

function checkRateLimit(key: string): boolean {
  const now = Date.now();
  pruneExpiredAttempts(now);
  const entry = attempts.get(key);
  if (!entry || entry.resetAt <= now) {
    attempts.set(key, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (entry.count >= 60) return false;
  entry.count += 1;
  return true;
}

function timingSafeEqual(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const bufA = enc.encode(a);
  const bufB = enc.encode(b);
  if (bufA.length !== bufB.length) return false;
  let diff = 0;
  for (let i = 0; i < bufA.length; i++) {
    diff |= bufA[i] ^ bufB[i];
  }
  return diff === 0;
}

function jsonNoStore(data: unknown, status: number): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

Deno.serve(async (req: Request): Promise<Response> => {
  if (req.method !== 'POST') {
    return jsonNoStore({ error: 'Método não permitido.' }, 405);
  }

  if (!INTERNAL_SECRET) {
    return jsonNoStore({ error: 'Função não configurada.' }, 503);
  }

  const providedSecret = req.headers.get('x-internal-auth') ?? '';
  if (!providedSecret || !timingSafeEqual(providedSecret, INTERNAL_SECRET)) {
    return jsonNoStore({ error: 'Não autorizado.' }, 401);
  }

  const contentType = req.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonNoStore({ error: 'Content-Type application/json obrigatório.' }, 415);
  }

  const contentLengthHeader = req.headers.get('content-length');
  if (contentLengthHeader !== null && Number(contentLengthHeader) > MAX_PAYLOAD_BYTES) {
    return jsonNoStore({ error: 'Payload excede limite máximo permitido.' }, 413);
  }

  const clientKey = req.headers.get('cf-connecting-ip') ?? req.headers.get('x-forwarded-for') ?? 'internal';
  if (!checkRateLimit(clientKey)) {
    return jsonNoStore({ error: 'Muitas requisições.' }, 429);
  }

  try {
    const rawBody = await req.text();
    const rawByteLength = new TextEncoder().encode(rawBody).length;
    if (rawByteLength === 0 || rawByteLength > MAX_PAYLOAD_BYTES) {
      return jsonNoStore({ error: 'Tamanho de payload inválido.' }, rawByteLength > MAX_PAYLOAD_BYTES ? 413 : 400);
    }

    const body = JSON.parse(rawBody) as {
      action?: 'hash' | 'verify';
      password?: string;
      hash?: string;
    };

    if (
      !body ||
      typeof body.password !== 'string' ||
      body.password.length === 0 ||
      body.password.length > 128
    ) {
      return jsonNoStore({ error: 'Payload inválido.' }, 400);
    }

    if (body.action === 'hash') {
      const hash = await bcrypt.hash(body.password, BCRYPT_ROUNDS);
      return jsonNoStore({ hash }, 200);
    }

    if (body.action === 'verify') {
      if (typeof body.hash !== 'string' || !VALID_BCRYPT_COST10_REGEX.test(body.hash)) {
        return jsonNoStore({ error: 'Formato ou custo de hash inválido.' }, 400);
      }
      const valid = await bcrypt.compare(body.password, body.hash);
      return jsonNoStore({ valid }, 200);
    }

    return jsonNoStore({ error: 'Ação inválida.' }, 400);
  } catch {
    return jsonNoStore({ error: 'Erro ao processar requisição.' }, 400);
  }
});
