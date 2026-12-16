import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { getRuntimeEnv, isWorkersRuntime } from '../config/runtime';
import { Errors } from './errors';

const BCRYPT_ROUNDS = 10;

function timingSafeStringMatch(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function mustUseEdgeHash(): boolean {
  const cfg = getRuntimeEnv();
  return (
    (isWorkersRuntime() || cfg.APP_ENV === 'staging' || cfg.APP_ENV === 'production') &&
    cfg.ALLOW_LOCAL_BCRYPT !== 'true'
  );
}

async function callAuthHashEdgeFunction(
  action: 'hash' | 'verify',
  password: string,
  hash?: string
): Promise<{ hash?: string; valid?: boolean }> {
  const cfg = getRuntimeEnv();
  if (!cfg.AUTH_HASH_FUNCTION_URL || !cfg.AUTH_HASH_INTERNAL_SECRET) {
    throw Errors.serviceUnavailable('Serviço externo de autenticação não configurado.');
  }

  let response: Response;
  try {
    response = await fetch(cfg.AUTH_HASH_FUNCTION_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Internal-Auth': cfg.AUTH_HASH_INTERNAL_SECRET,
      },
      body: JSON.stringify({ action, password, hash }),
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    throw Errors.serviceUnavailable('Serviço de autenticação indisponível no momento.');
  }

  if (!response.ok) {
    throw Errors.serviceUnavailable('Serviço de autenticação indisponível no momento.');
  }

  return (await response.json()) as { hash?: string; valid?: boolean };
}

/**
 * Executa hashing de senha com bcryptjs (10 rounds).
 * Em Workers/staging/produção, exige a Edge Function auth-hash (Alternativa A) sem fallback local,
 * preservando os 10 rounds dentro do limite de 10 ms de CPU do plano gratuito da Cloudflare.
 */
export async function hashPassword(password: string): Promise<string> {
  const cfg = getRuntimeEnv();
  if (cfg.AUTH_HASH_FUNCTION_URL && cfg.AUTH_HASH_INTERNAL_SECRET) {
    const res = await callAuthHashEdgeFunction('hash', password);
    if (!res.hash) {
      throw Errors.serviceUnavailable('Resposta inválida do serviço de autenticação.');
    }
    return res.hash;
  }
  if (mustUseEdgeHash()) {
    throw Errors.serviceUnavailable(
      'Serviço de autenticação externo (auth-hash) não configurado para este ambiente.'
    );
  }
  return bcrypt.hash(password, BCRYPT_ROUNDS);
}

/**
 * Verifica senha contra hash bcrypt existente sem reduzir segurança nem expor segredos.
 * Em Workers/staging/produção, nunca recorre a fallback local caso a Edge Function falhe.
 */
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  const cfg = getRuntimeEnv();
  if (cfg.AUTH_HASH_FUNCTION_URL && cfg.AUTH_HASH_INTERNAL_SECRET) {
    const res = await callAuthHashEdgeFunction('verify', password, hash);
    return Boolean(res.valid);
  }
  if (mustUseEdgeHash()) {
    throw Errors.serviceUnavailable(
      'Serviço de autenticação externo (auth-hash) não configurado para este ambiente.'
    );
  }
  return bcrypt.compare(password, hash);
}

export { timingSafeStringMatch };
