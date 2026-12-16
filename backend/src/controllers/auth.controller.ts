import { Request, Response, NextFunction } from 'express';
import { loginSchema, registerSchema } from '../validators/auth.validator';
import * as authService from '../services/auth.service';
import { clearAuthCookies, setAuthCookies } from '../utils/jwt';
import { env } from '../config/env';

export async function register(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsed = registerSchema.parse(req.body);
    const { user, token } = await authService.registerUser(parsed, req.ip);
    const csrfToken = setAuthCookies(res, token);
    res.status(201).json({ user, csrfToken });
  } catch (err) {
    next(err);
  }
}

export async function login(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsed = loginSchema.parse(req.body);
    const { user, token } = await authService.loginUser(parsed.email, parsed.senha);
    const csrfToken = setAuthCookies(res, token);
    res.status(200).json({ user, csrfToken });
  } catch (err) {
    next(err);
  }
}

export async function logout(_req: Request, res: Response): Promise<void> {
  clearAuthCookies(res);
  res.status(200).json({ message: 'Sessão encerrada com sucesso.' });
}

export async function me(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const profile = await authService.getAuthenticatedProfile(req.user!.id);
    let csrfToken = req.cookies?.[env.CSRF_COOKIE_NAME];
    if (!csrfToken) {
      const token = req.cookies?.[env.COOKIE_NAME];
      if (token) csrfToken = setAuthCookies(res, token);
    }
    res.status(200).json({ user: profile, csrfToken });
  } catch (err) {
    next(err);
  }
}
