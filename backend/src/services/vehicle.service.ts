import * as vehicleRepo from '../repositories/vehicle.repository';
import { AuthUser } from '../types';
import { Errors } from '../utils/errors';

export async function listMyVehicles(authUser: AuthUser) {
  if (!authUser.instrutorId) {
    throw Errors.forbidden('Apenas instrutores podem gerenciar veículos.');
  }
  return vehicleRepo.listVehiclesByInstructor(authUser.instrutorId);
}

export async function createMyVehicle(
  authUser: AuthUser,
  data: { modelo: string; ano: number; placa: string; cambio: string; documento_info?: string }
) {
  if (!authUser.instrutorId) {
    throw Errors.forbidden('Apenas instrutores podem cadastrar veículos.');
  }
  const normalizedPlate = data.placa.replace('-', '').toUpperCase();
  const id = await vehicleRepo.createVehicle(authUser.instrutorId, {
    ...data,
    placa: normalizedPlate,
  });
  return vehicleRepo.findVehicleById(id);
}

export async function updateMyVehicle(
  authUser: AuthUser,
  vehicleId: number,
  data: Record<string, unknown>
) {
  if (!authUser.instrutorId) {
    throw Errors.forbidden('Apenas instrutores podem editar veículos.');
  }
  const existing = await vehicleRepo.findVehicleById(vehicleId);
  if (!existing) throw Errors.notFound('Veículo não encontrado.');
  if (Number(existing.instrutor_id) !== authUser.instrutorId) {
    throw Errors.forbidden('Você não tem permissão para alterar este veículo.');
  }

  const fields: Record<string, unknown> = { ...data };
  if (typeof fields.placa === 'string') {
    fields.placa = fields.placa.replace('-', '').toUpperCase();
  }
  if (typeof fields.ativo === 'boolean') {
    fields.ativo = fields.ativo ? 1 : 0;
  }

  await vehicleRepo.updateVehicle(vehicleId, fields);
  return vehicleRepo.findVehicleById(vehicleId);
}

export async function deleteMyVehicle(authUser: AuthUser, vehicleId: number) {
  if (!authUser.instrutorId) {
    throw Errors.forbidden('Apenas instrutores podem remover veículos.');
  }
  const existing = await vehicleRepo.findVehicleById(vehicleId);
  if (!existing) throw Errors.notFound('Veículo não encontrado.');
  if (Number(existing.instrutor_id) !== authUser.instrutorId) {
    throw Errors.forbidden('Você não tem permissão para remover este veículo.');
  }

  const activeBookings = await vehicleRepo.countActiveBookingsForVehicle(vehicleId);
  if (activeBookings > 0) {
    throw Errors.conflict(
      'Não é possível remover este veículo pois existem agendamentos ativos vinculados a ele.'
    );
  }

  await vehicleRepo.deleteVehicle(vehicleId);
}
