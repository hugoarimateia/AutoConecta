import { Request, Response, NextFunction } from 'express';
import { createReviewSchema } from '../validators/review.validator';
import * as reviewService from '../services/review.service';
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
    const parsed = createReviewSchema.parse(req.body);
    const avaliacao = await reviewService.createReviewForBooking(
      req.user!,
      agendamentoId,
      parsed,
      req.ip
    );
    res.status(201).json({ avaliacao });
  } catch (err) {
    next(err);
  }
}

export async function listByInstructor(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de instrutor inválido.');
    const avaliacoes = await reviewService.listInstructorReviews(id);
    res.status(200).json({ avaliacoes });
  } catch (err) {
    next(err);
  }
}

export async function listMine(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const avaliacoes = await reviewService.listMyCandidateReviews(req.user!);
    res.status(200).json({ avaliacoes });
  } catch (err) {
    next(err);
  }
}
