import { Request, Response, NextFunction } from 'express';
import {
  createAvailabilitySchema,
  updateAvailabilitySchema,
} from '../validators/instructor.validator';
import * as availabilityService from '../services/availability.service';
import { Errors } from '../utils/errors';

export async function list(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const disponibilidades = await availabilityService.listMyAvailabilities(req.user!);
    res.status(200).json({ disponibilidades });
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsed = createAvailabilitySchema.parse(req.body);
    const disponibilidade = await availabilityService.createMyAvailability(req.user!, parsed);
    res.status(201).json({ disponibilidade });
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de disponibilidade inválido.');
    const parsed = updateAvailabilitySchema.parse(req.body);
    const disponibilidade = await availabilityService.updateMyAvailability(req.user!, id, parsed);
    res.status(200).json({ disponibilidade });
  } catch (err) {
    next(err);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de disponibilidade inválido.');
    await availabilityService.deleteMyAvailability(req.user!, id);
    res.status(200).json({ message: 'Disponibilidade removida com sucesso.' });
  } catch (err) {
    next(err);
  }
}
