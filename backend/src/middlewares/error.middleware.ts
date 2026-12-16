import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../utils/errors';

export function errorMiddleware(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: err.message,
      code: err.code,
      details: err.details,
    });
    return;
  }

  if (err instanceof ZodError) {
    res.status(400).json({
      error: 'Dados de entrada inválidos. Verifique os campos informados.',
      code: 'VALIDATION_ERROR',
      details: err.issues.map((e) => ({
        campo: e.path.join('.'),
        mensagem: e.message,
      })),
    });
    return;
  }

  // Erros PostgreSQL / SQLSTATE (e compatibilidade legada) sem expor detalhes internos
  const dbErr = err as { code?: string; message?: string };
  if (dbErr?.code === '23505' || dbErr?.code === 'ER_DUP_ENTRY') {
    res.status(409).json({
      error: 'Já existe um registro cadastrado com os dados informados.',
      code: 'DUPLICATE_ENTRY',
    });
    return;
  }
  if (dbErr?.code === '23P01') {
    res.status(409).json({
      error: 'RN02: Conflito de agenda detectado. Já existe aula confirmada neste intervalo.',
      code: 'BOOKING_CONFLICT',
    });
    return;
  }
  if (
    dbErr?.code === '23503' ||
    dbErr?.code === 'ER_ROW_IS_REFERENCED_2' ||
    dbErr?.code === 'ER_NO_REFERENCED_ROW_2'
  ) {
    res.status(409).json({
      error: 'Operação não permitida devido a vínculos existentes no sistema.',
      code: 'RELATION_CONFLICT',
    });
    return;
  }

  console.error('[API:ERROR]', err instanceof Error ? err.message : 'Erro interno desconhecido');
  res.status(500).json({
    error: 'Ocorreu um erro interno no servidor. Tente novamente em instantes.',
    code: 'INTERNAL_SERVER_ERROR',
  });
}
