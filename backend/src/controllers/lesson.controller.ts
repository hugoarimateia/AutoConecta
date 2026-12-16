import { Request, Response, NextFunction } from 'express';
import { completeLessonSchema, startLessonSchema } from '../validators/booking.validator';
import * as lessonService from '../services/lesson.service';
import { Errors } from '../utils/errors';

export async function start(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de agendamento inválido.');
    const parsed = startLessonSchema.parse(req.body || {});
    const registro = await lessonService.startLesson(
      req.user!,
      id,
      parsed.hora_inicio_real,
      req.ip
    );
    res.status(200).json({ registro });
  } catch (err) {
    next(err);
  }
}

export async function complete(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de agendamento inválido.');
    const parsed = completeLessonSchema.parse(req.body);
    const registro = await lessonService.completeLesson(req.user!, id, parsed, req.ip);
    res.status(200).json({ registro });
  } catch (err) {
    next(err);
  }
}

export async function list(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const registros = await lessonService.listMyLessonLogs(req.user!);
    res.status(200).json({ registros });
  } catch (err) {
    next(err);
  }
}
