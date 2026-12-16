import type { NextFunction, Request, Response } from 'express';
import { getRuntimeEnv } from '../config/runtime';
import { Errors } from '../utils/errors';

const localBucket = new Map<string, { count: number; resetAt: number }>();

export function authRateLimiter(maxRequests = 20, windowMs = 60_000) {
  return async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    const clientIp =
      req.get('cf-connecting-ip') ||
      req.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.ip ||
      'unknown';
    const key = `${req.path}:${clientIp}`;

    const binding = getRuntimeEnv().AUTH_RATE_LIMITER;
    if (binding) {
      const outcome = await binding.limit({ key });
      if (!outcome.success) {
        next(Errors.tooManyRequests('Muitas tentativas em sequência. Aguarde um minuto.'));
        return;
      }
      next();
      return;
    }

    // Fallback local em memória apenas para desenvolvimento Node / CI
    const now = Date.now();
    const current = localBucket.get(key);
    if (!current || now > current.resetAt) {
      localBucket.set(key, { count: 1, resetAt: now + windowMs });
      next();
      return;
    }
    current.count += 1;
    if (current.count > maxRequests) {
      next(Errors.tooManyRequests('Muitas tentativas em sequência. Aguarde um minuto.'));
      return;
    }
    next();
  };
}
