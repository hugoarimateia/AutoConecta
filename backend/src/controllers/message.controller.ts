import { Request, Response, NextFunction } from 'express';
import { createMessageSchema } from '../validators/message.validator';
import * as messageService from '../services/message.service';
import { Errors } from '../utils/errors';

export async function list(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const agendamentoId = Number(req.params.id);
    if (!Number.isInteger(agendamentoId) || agendamentoId <= 0) {
      throw Errors.badRequest('ID de agendamento inválido.');
    }
    const data = await messageService.listBookingMessages(req.user!, agendamentoId);
    res.status(200).json(data);
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const agendamentoId = Number(req.params.id);
    if (!Number.isInteger(agendamentoId) || agendamentoId <= 0) {
      throw Errors.badRequest('ID de agendamento inválido.');
    }
    const parsed = createMessageSchema.parse(req.body);
    const mensagem = await messageService.sendBookingMessage(
      req.user!,
      agendamentoId,
      parsed.conteudo
    );
    res.status(201).json({ mensagem });
  } catch (err) {
    next(err);
  }
}
