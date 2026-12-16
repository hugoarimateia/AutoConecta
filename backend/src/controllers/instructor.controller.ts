import { Request, Response, NextFunction } from 'express';
import { updateInstructorProfileSchema } from '../validators/instructor.validator';
import * as instructorService from '../services/instructor.service';
import { Errors } from '../utils/errors';

export async function search(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const q = typeof req.query.q === 'string' ? req.query.q.trim() : undefined;
    const municipio =
      typeof req.query.municipio === 'string' ? req.query.municipio.trim() : undefined;
    const uf = typeof req.query.uf === 'string' ? req.query.uf.trim() : undefined;
    const precoMax = req.query.precoMax ? Number(req.query.precoMax) : undefined;
    const notaMin = req.query.notaMin ? Number(req.query.notaMin) : undefined;
    const cambio =
      req.query.cambio === 'MANUAL' || req.query.cambio === 'AUTOMATICO'
        ? req.query.cambio
        : undefined;
    const diaSemana =
      req.query.diaSemana !== undefined && req.query.diaSemana !== ''
        ? Number(req.query.diaSemana)
        : undefined;
    const ordenar =
      req.query.ordenar === 'preco_asc' ||
      req.query.ordenar === 'preco_desc' ||
      req.query.ordenar === 'nota_desc'
        ? req.query.ordenar
        : 'nota_desc';
    const lat = req.query.lat ? Number(req.query.lat) : undefined;
    const lng = req.query.lng ? Number(req.query.lng) : undefined;

    const instrutores = await instructorService.searchInstructors({
      q,
      municipio,
      uf,
      precoMax,
      notaMin,
      cambio,
      diaSemana,
      ordenar,
      lat,
      lng,
    });

    res.status(200).json({ instrutores });
  } catch (err) {
    next(err);
  }
}

export async function getPublicById(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de instrutor inválido.');
    const instrutor = await instructorService.getInstructorPublicProfile(id);
    res.status(200).json({ instrutor });
  } catch (err) {
    next(err);
  }
}

export async function getAvailabilitySlots(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de instrutor inválido.');
    const data = typeof req.query.data === 'string' ? req.query.data : '';
    const duracao = req.query.duracao ? Number(req.query.duracao) : 60;
    const result = await instructorService.getInstructorSlotsForDate(id, data, duracao);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}

export async function updateMe(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsed = updateInstructorProfileSchema.parse(req.body);
    const instrutor = await instructorService.updateMyInstructorProfile(req.user!, parsed, req.ip);
    res.status(200).json({ instrutor });
  } catch (err) {
    next(err);
  }
}
