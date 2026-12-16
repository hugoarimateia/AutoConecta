import { Request, Response, NextFunction } from 'express';
import {
  createPaymentSchema,
  simulatePaymentEventSchema,
} from '../validators/payment.validator';
import * as paymentService from '../services/payment.service';
import { Errors } from '../utils/errors';

export async function createForBooking(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const agendamentoId = Number(req.params.id);
    if (!Number.isInteger(agendamentoId) || agendamentoId <= 0) {
      throw Errors.badRequest('ID de agendamento inválido.');
    }
    const parsed = createPaymentSchema.parse(req.body);
    const pagamento = await paymentService.createPaymentForBooking(
      req.user!,
      agendamentoId,
      parsed.meio_pagamento,
      req.ip
    );
    res.status(201).json({ pagamento });
  } catch (err) {
    next(err);
  }
}

export async function list(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const status = typeof req.query.status === 'string' && req.query.status ? req.query.status : undefined;
    const data = await paymentService.listMyPayments(req.user!, status);
    res.status(200).json(data);
  } catch (err) {
    next(err);
  }
}

export async function simulate(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const paymentId = Number(req.params.id);
    if (!Number.isInteger(paymentId) || paymentId <= 0) {
      throw Errors.badRequest('ID de pagamento inválido.');
    }
    const parsed = simulatePaymentEventSchema.parse(req.body);
    const result = await paymentService.simulatePaymentEvent(
      req.user!,
      paymentId,
      parsed.evento,
      parsed.evento_idempotencia,
      req.ip
    );
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}
