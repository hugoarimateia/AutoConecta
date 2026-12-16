import crypto from 'node:crypto';
import { Request, Response, NextFunction } from 'express';
import { env } from '../config/env';
import { Errors } from '../utils/errors';

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

function extractOrigin(headerValue?: string): string | null {
  if (!headerValue) return null;
  try {
    const parsed = new URL(headerValue);
    return parsed.origin;
  } catch {
    return null;
  }
}

export function getAllowedOrigins(req?: Request): Set<string> {
  const allowed = new Set<string>([
    ...env.CORS_ALLOWED_ORIGINS,
    env.FRONTEND_URL,
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:8787',
    'http://127.0.0.1:8787',
    `http://localhost:${env.PORT}`,
    `http://127.0.0.1:${env.PORT}`,
  ]);

  if (req) {
    const host = req.get('x-forwarded-host') || req.get('host');
    const proto = req.get('x-forwarded-proto') || req.protocol;
    if (host && proto) {
      allowed.add(`${proto}://${host}`);
    }
  }
  return allowed;
}

function timingSafeMatch(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Proteção CSRF (Double-Submit Cookie + validação dinâmica de Origin/Referer) para operações mutantes.
 */
export function csrfAndOriginProtection(
  req: Request,
  _res: Response,
  next: NextFunction
): void {
  if (SAFE_METHODS.has(req.method.toUpperCase())) {
    return next();
  }

  const allowedOrigins = getAllowedOrigins(req);
  const originHeader = req.get('origin');
  const refererHeader = req.get('referer');

  if (originHeader) {
    const parsedOrigin = extractOrigin(originHeader);
    if (!parsedOrigin || !allowedOrigins.has(parsedOrigin)) {
      return next(Errors.forbidden('Origem da requisição não autorizada.'));
    }
  } else if (refererHeader) {
    const parsedReferer = extractOrigin(refererHeader);
    if (!parsedReferer || !allowedOrigins.has(parsedReferer)) {
      return next(Errors.forbidden('Referência de origem não autorizada.'));
    }
  }

  const hasSessionCookie = Boolean(req.cookies?.[env.COOKIE_NAME]);
  if (hasSessionCookie) {
    const csrfCookie = req.cookies?.[env.CSRF_COOKIE_NAME];
    const csrfHeader = req.get('x-csrf-token');

    if (!csrfCookie || !csrfHeader || !timingSafeMatch(String(csrfCookie), String(csrfHeader))) {
      return next(
        Errors.forbidden(
          'Token de proteção CSRF ausente ou inválido. Atualize a página e tente novamente.'
        )
      );
    }
  }

  next();
}
