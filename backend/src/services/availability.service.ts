import * as availabilityRepo from '../repositories/availability.repository';
import { AuthUser } from '../types';
import { Errors } from '../utils/errors';
import { timeToMinutes } from '../utils/date';

function ensureNoOverlapWithOwnWindows(
  existingList: Array<{ id: number; dia_semana: number; hora_inicio: string; hora_fim: string; ativo: number }>,
  diaSemana: number,
  horaInicio: string,
  horaFim: string,
  excludeId?: number
): void {
  const newStart = timeToMinutes(horaInicio);
  const newEnd = timeToMinutes(horaFim);
  if (newEnd - newStart < 60) {
    throw Errors.badRequest('A janela de disponibilidade deve ter no mínimo 60 minutos.');
  }

  for (const item of existingList) {
    if (!item.ativo || item.id === excludeId || Number(item.dia_semana) !== diaSemana) continue;
    const s = timeToMinutes(String(item.hora_inicio));
    const e = timeToMinutes(String(item.hora_fim));
    if (newStart < e && newEnd > s) {
      throw Errors.conflict(
        `Já existe disponibilidade cadastrada nesse dia entre ${item.hora_inicio} e ${item.hora_fim}.`
      );
    }
  }
}

export async function listMyAvailabilities(authUser: AuthUser) {
  if (!authUser.instrutorId) {
    throw Errors.forbidden('Apenas instrutores podem gerenciar disponibilidades.');
  }
  return availabilityRepo.listAvailabilitiesByInstructor(authUser.instrutorId);
}

export async function createMyAvailability(
  authUser: AuthUser,
  data: { dia_semana: number; hora_inicio: string; hora_fim: string; regiao_atendimento?: string }
) {
  if (!authUser.instrutorId) {
    throw Errors.forbidden('Apenas instrutores podem criar disponibilidades.');
  }

  const current = await availabilityRepo.listAvailabilitiesByInstructor(authUser.instrutorId);
  ensureNoOverlapWithOwnWindows(
    current as Array<{ id: number; dia_semana: number; hora_inicio: string; hora_fim: string; ativo: number }>,
    data.dia_semana,
    data.hora_inicio,
    data.hora_fim
  );

  const id = await availabilityRepo.createAvailability(authUser.instrutorId, data);
  return availabilityRepo.findAvailabilityById(id);
}

export async function updateMyAvailability(
  authUser: AuthUser,
  availabilityId: number,
  data: {
    dia_semana?: number;
    hora_inicio?: string;
    hora_fim?: string;
    regiao_atendimento?: string;
    ativo?: boolean;
  }
) {
  if (!authUser.instrutorId) {
    throw Errors.forbidden('Apenas instrutores podem editar disponibilidades.');
  }

  const existing = await availabilityRepo.findAvailabilityById(availabilityId);
  if (!existing) throw Errors.notFound('Disponibilidade não encontrada.');
  if (Number(existing.instrutor_id) !== authUser.instrutorId) {
    throw Errors.forbidden('Você não tem permissão para editar esta disponibilidade.');
  }

  const nextDia = data.dia_semana ?? Number(existing.dia_semana);
  const nextInicio = data.hora_inicio ?? String(existing.hora_inicio);
  const nextFim = data.hora_fim ?? String(existing.hora_fim);
  const nextAtivo = data.ativo !== undefined ? data.ativo : Boolean(existing.ativo);

  const nextStartMin = timeToMinutes(nextInicio);
  const nextEndMin = timeToMinutes(nextFim);
  if (nextEndMin - nextStartMin < 60) {
    throw Errors.badRequest('Intervalo inválido: a hora final deve ser pelo menos 60 min após a inicial.');
  }

  // Verifica se a alteração invalida agendamentos futuros confirmados (US10)
  const confirmed = await availabilityRepo.findFutureConfirmedBookingsByInstructorDay(
    authUser.instrutorId,
    Number(existing.dia_semana)
  );
  const oldStartMin = timeToMinutes(String(existing.hora_inicio));
  const oldEndMin = timeToMinutes(String(existing.hora_fim));

  for (const b of confirmed) {
    const bStart = timeToMinutes(String(b.inicio_hhmm));
    const bEnd = timeToMinutes(String(b.fim_hhmm));
    const belongedToWindow = bStart >= oldStartMin && bEnd <= oldEndMin;
    if (!belongedToWindow) continue;

    const stillCovered =
      nextAtivo && nextDia === Number(existing.dia_semana) && bStart >= nextStartMin && bEnd <= nextEndMin;
    if (!stillCovered) {
      throw Errors.conflict(
        `Não é possível alterar esta janela: existe aula confirmada (#${b.id}) em ${b.data_hora}.`
      );
    }
  }

  if (nextAtivo) {
    const all = await availabilityRepo.listAvailabilitiesByInstructor(authUser.instrutorId);
    ensureNoOverlapWithOwnWindows(
      all as Array<{ id: number; dia_semana: number; hora_inicio: string; hora_fim: string; ativo: number }>,
      nextDia,
      nextInicio,
      nextFim,
      availabilityId
    );
  }

  await availabilityRepo.updateAvailability(availabilityId, {
    dia_semana: data.dia_semana,
    hora_inicio: data.hora_inicio,
    hora_fim: data.hora_fim,
    regiao_atendimento: data.regiao_atendimento,
    ativo: data.ativo !== undefined ? (data.ativo ? 1 : 0) : undefined,
  });

  return availabilityRepo.findAvailabilityById(availabilityId);
}

export async function deleteMyAvailability(authUser: AuthUser, availabilityId: number) {
  if (!authUser.instrutorId) {
    throw Errors.forbidden('Apenas instrutores podem remover disponibilidades.');
  }

  const existing = await availabilityRepo.findAvailabilityById(availabilityId);
  if (!existing) throw Errors.notFound('Disponibilidade não encontrada.');
  if (Number(existing.instrutor_id) !== authUser.instrutorId) {
    throw Errors.forbidden('Você não tem permissão para remover esta disponibilidade.');
  }

  const confirmed = await availabilityRepo.findFutureConfirmedBookingsByInstructorDay(
    authUser.instrutorId,
    Number(existing.dia_semana)
  );
  const oldStartMin = timeToMinutes(String(existing.hora_inicio));
  const oldEndMin = timeToMinutes(String(existing.hora_fim));

  for (const b of confirmed) {
    const bStart = timeToMinutes(String(b.inicio_hhmm));
    const bEnd = timeToMinutes(String(b.fim_hhmm));
    if (bStart >= oldStartMin && bEnd <= oldEndMin) {
      throw Errors.conflict(
        `Não é possível excluir esta disponibilidade: existe aula confirmada (#${b.id}) em ${b.data_hora}.`
      );
    }
  }

  await availabilityRepo.deleteAvailability(availabilityId);
}
