import { Request, Response, NextFunction } from 'express';
import { createVehicleSchema, updateVehicleSchema } from '../validators/instructor.validator';
import * as vehicleService from '../services/vehicle.service';
import { Errors } from '../utils/errors';

export async function list(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const veiculos = await vehicleService.listMyVehicles(req.user!);
    res.status(200).json({ veiculos });
  } catch (err) {
    next(err);
  }
}

export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsed = createVehicleSchema.parse(req.body);
    const veiculo = await vehicleService.createMyVehicle(req.user!, parsed);
    res.status(201).json({ veiculo });
  } catch (err) {
    next(err);
  }
}

export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de veículo inválido.');
    const parsed = updateVehicleSchema.parse(req.body);
    const veiculo = await vehicleService.updateMyVehicle(req.user!, id, parsed);
    res.status(200).json({ veiculo });
  } catch (err) {
    next(err);
  }
}

export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) throw Errors.badRequest('ID de veículo inválido.');
    await vehicleService.deleteMyVehicle(req.user!, id);
    res.status(200).json({ message: 'Veículo removido com sucesso.' });
  } catch (err) {
    next(err);
  }
}
