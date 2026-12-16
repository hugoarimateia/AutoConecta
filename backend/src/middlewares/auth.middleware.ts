import { Request, Response, NextFunction } from 'express';
import { env } from '../config/env';
import { PerfilUsuario } from '../config/constants';
import { DbRow, query } from '../config/database';
import { verifyAuthToken } from '../utils/jwt';
import { Errors } from '../utils/errors';

interface AuthUserRow extends DbRow {
  id: number;
  nome: string;
  email: string;
  telefone: string;
  municipio: string;
  uf: string;
  perfil: PerfilUsuario;
  status_conta: 'ATIVO' | 'INATIVO' | 'SUSPENSO';
  candidato_id: number | null;
  instrutor_id: number | null;
}

export async function requireAuth(
  req: Request,
  _res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const token = req.cookies?.[env.COOKIE_NAME];
    if (!token) {
      throw Errors.unauthorized('Sessão ausente ou expirada. Faça login novamente.');
    }

    let payload;
    try {
      payload = verifyAuthToken(token);
    } catch {
      throw Errors.unauthorized('Token de sessão inválido ou expirado.');
    }

    const rows = await query<AuthUserRow>(
      `SELECT u.id, u.nome, u.email, u.telefone, u.municipio, u.uf, u.perfil, u.status_conta,
              c.id AS candidato_id, i.id AS instrutor_id
         FROM usuarios u
         LEFT JOIN candidatos c ON c.usuario_id = u.id
         LEFT JOIN instrutores i ON i.usuario_id = u.id
        WHERE u.id = $1
        LIMIT 1`,
      [payload.sub]
    );

    if (rows.length === 0) {
      throw Errors.unauthorized('Usuário não encontrado.');
    }

    const user = rows[0];
    if (user.status_conta !== 'ATIVO') {
      throw Errors.forbidden('Conta inativa ou suspensa. Contate a administração.');
    }

    req.user = {
      id: user.id,
      nome: user.nome,
      email: user.email,
      telefone: user.telefone,
      municipio: user.municipio,
      uf: user.uf,
      perfil: user.perfil,
      status_conta: user.status_conta,
      candidatoId: user.candidato_id,
      instrutorId: user.instrutor_id,
    };

    next();
  } catch (err) {
    next(err);
  }
}

export function requireRoles(...roles: PerfilUsuario[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(Errors.unauthorized());
    }
    if (!roles.includes(req.user.perfil)) {
      return next(
        Errors.forbidden('Seu perfil não possui autorização para acessar este recurso.')
      );
    }
    next();
  };
}
