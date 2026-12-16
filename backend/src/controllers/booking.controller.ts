import { Request, Response, NextFunction } from 'express';
import {
  createBookingSchema,
  proposeRescheduleSchema,
  respondRescheduleSchema,
  updateBookingStatusSchema,
} from '../validators/booking.validator';
import * as bookingService from '../services/booking.service';
import { Errors } from '../utils/errors';

export async function list(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const status = typeof req.query.status === 'string' && req.query.status ? req.query.status : undefined;
    const agendamentos = await bookingService.listMyBookings(req.user!, status);
    res.status(200).json({ agendamentos });
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsed = createBookingSchema.parse(req.body);
    const agendamento = await bookingService.createBooking(req.user!, parsed, req.ip);
    res.status(201).json({ agendamento });
  } catch (err) {
    next(err);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de agendamento inválido.');
    const agendamento = await bookingService.getBookingDetails(req.user!, id);
    res.status(200).json({ agendamento });
  } catch (err) {
    next(err);
  }
}

export async function updateStatus(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de agendamento inválido.');
    const parsed = updateBookingStatusSchema.parse(req.body);
    const agendamento = await bookingService.transitionBookingStatus(
      req.user!,
      id,
      parsed.acao,
      parsed.motivo,
      req.ip
    );
    res.status(200).json({ agendamento });
  } catch (err) {
    next(err);
  }
}

export async function proposeReschedule(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de agendamento inválido.');
    const parsed = proposeRescheduleSchema.parse(req.body);
    const agendamento = await bookingService.proposeReschedule(
      req.user!,
      id,
      parsed.nova_data_hora,
      parsed.motivo,
      req.ip
    );
    res.status(200).json({ agendamento });
  } catch (err) {
    next(err);
  }
}

export async function respondReschedule(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de agendamento inválido.');
    const parsed = respondRescheduleSchema.parse(req.body);
    const agendamento = await bookingService.respondReschedule(
      req.user!,
      id,
      parsed.decisao,
      parsed.motivo,
      req.ip
    );
    res.status(200).json({ agendamento });
  } catch (err) {
    next(err);
  }
}
