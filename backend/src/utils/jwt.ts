import crypto from 'node:crypto';
import jwt, { SignOptions } from 'jsonwebtoken';
import { Response } from 'express';
import { env } from '../config/env';
import { JwtPayload } from '../types';

export function signAuthToken(payload: JwtPayload): string {
  const options: SignOptions = {
    expiresIn: env.JWT_EXPIRES_IN as SignOptions['expiresIn'],
  };
  return jwt.sign(payload, env.JWT_SECRET, options);
}

export function verifyAuthToken(token: string): JwtPayload {
  const decoded = jwt.verify(token, env.JWT_SECRET);
  if (typeof decoded === 'string' || !decoded || typeof decoded.sub !== 'number') {
    throw new Error('Token inválido');
  }
  return {
    sub: decoded.sub,
    perfil: decoded.perfil,
    email: decoded.email,
  };
}

export function generateCsrfToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

function shouldUseSecureCookies(res: Response): boolean {
  const reqProto = res.req?.get('x-forwarded-proto') || res.req?.protocol;
  return Boolean(
    res.req?.secure ||
      reqProto === 'https' ||
      env.NODE_ENV === 'production' ||
      env.APP_ENV === 'production' ||
      env.APP_ENV === 'staging' ||
      env.FRONTEND_URL.startsWith('https://')
  );
}

export function setAuthCookies(res: Response, token: string): string {
  const isSecure = shouldUseSecureCookies(res);
  const csrfToken = generateCsrfToken();

  res.cookie(env.COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isSecure,
    path: '/',
    maxAge: 12 * 60 * 60 * 1000,
  });

  res.cookie(env.CSRF_COOKIE_NAME, csrfToken, {
    httpOnly: false,
    sameSite: 'lax',
    secure: isSecure,
    path: '/',
    maxAge: 12 * 60 * 60 * 1000,
  });

  return csrfToken;
}

export function clearAuthCookies(res: Response): void {
  const isSecure = shouldUseSecureCookies(res);
  res.clearCookie(env.COOKIE_NAME, { path: '/', sameSite: 'lax', secure: isSecure });
  res.clearCookie(env.CSRF_COOKIE_NAME, { path: '/', sameSite: 'lax', secure: isSecure });
}
