import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { isWorkersRuntime } from '../config/runtime';
import { Errors } from '../utils/errors';
import {
  evaluateRateLimitWindow,
  MemoryRateLimitStore,
  type RateLimitBucketInput,
} from '../utils/rate-limit-window';

const localStore = new MemoryRateLimitStore();

function sha256(value: string): string {
  return crypto.createHash('sha256').update(value).digest('hex');
}

/**
 * Em Cloudflare Workers, a proteção distribuída (AUTH_RATE_LIMITER + AuthRateLimiterDO SQLite)
 * é aplicada no entrypoint `worker.ts` antes do `httpServerHandler` / bcrypt.
 * Em ambiente Node local / CI, aplica a mesma política atômica em memória por IP + (IP + e-mail normalizado).
 */
export function authRateLimiter(maxRequests = 15, windowMs = 60_000) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    if (isWorkersRuntime()) {
      next();
      return;
    }

    // Em ambiente Node direto (local/CI), ignora X-Forwarded-For/req.ip (spoofável com trust proxy)
    // e usa o endereço real do socket TCP (no Workers, worker.ts já usa exclusivamente cf-connecting-ip).
    const trustedIp = (req.socket?.remoteAddress || req.ip || 'local').trim();
    const action = req.path.includes('register') ? 'register' : 'login';
    const ipHash = sha256(trustedIp);

    const rawEmail =
      req.body && typeof req.body === 'object' && typeof (req.body as { email?: unknown }).email === 'string'
        ? (req.body as { email: string }).email.trim().toLowerCase()
        : '';

    const buckets: RateLimitBucketInput[] = [
      {
        key: `${action}:ip:${ipHash}`,
        limit: maxRequests,
        windowMs,
      },
    ];

    if (rawEmail) {
      buckets.push({
        key: `${action}:ip_email:${sha256(`${trustedIp}|${rawEmail}`)}`,
        limit: Math.max(3, Math.floor(maxRequests / 2)),
        windowMs,
      });
    }

    const decision = evaluateRateLimitWindow(localStore, buckets, Date.now());
    if (!decision.allowed) {
      res.setHeader('Retry-After', String(decision.retryAfterSeconds));
      res.setHeader('X-RateLimit-Remaining', '0');
      next(
        Errors.tooManyRequests(
          `Muitas tentativas em sequência. Aguarde ${decision.retryAfterSeconds}s antes de tentar novamente.`
        )
      );
      return;
    }

    next();
  };
}
