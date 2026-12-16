import * as instructorRepo from '../repositories/instructor.repository';
import * as vehicleRepo from '../repositories/vehicle.repository';
import * as availabilityRepo from '../repositories/availability.repository';
import * as reviewRepo from '../repositories/review.repository';
import * as bookingRepo from '../repositories/booking.repository';
import { AuthUser } from '../types';
import { Errors } from '../utils/errors';
import { calculateDistanceKm } from '../utils/geo';
import {
  formatTimeHHMMSS,
  getLocalDayOfWeek,
  isDateNotExpired,
  pad2,
  parseLocalDateTime,
  timeToMinutes,
} from '../utils/date';
import { logAudit } from './audit.service';

export async function searchInstructors(params: {
  q?: string;
  municipio?: string;
  uf?: string;
  precoMax?: number;
  notaMin?: number;
  cambio?: 'MANUAL' | 'AUTOMATICO';
  diaSemana?: number;
  ordenar?: 'preco_asc' | 'preco_desc' | 'nota_desc';
  lat?: number;
  lng?: number;
}) {
  const rows = await instructorRepo.searchApprovedInstructors(params);

  return rows.map((row) => {
    let distancia_km: number | null = null;
    if (
      params.lat !== undefined &&
      params.lng !== undefined &&
      !Number.isNaN(params.lat) &&
      !Number.isNaN(params.lng) &&
      row.latitude !== null &&
      row.longitude !== null
    ) {
      distancia_km = calculateDistanceKm(
        params.lat,
        params.lng,
        Number(row.latitude),
        Number(row.longitude)
      );
    }

    return {
      ...row,
      preco_hora: Number(row.preco_hora),
      nota_media: Number(row.nota_media),
      total_avaliacoes: Number(row.total_avaliacoes),
      verificado: row.status_validacao === 'APROVADO' && isDateNotExpired(row.autorizacao_validade),
      cambios: row.cambios ? String(row.cambios).split(',') : [],
      distancia_km,
    };
  });
}

export async function getInstructorPublicProfile(instrutorId: number) {
  const instructor = await instructorRepo.findInstructorPublicById(instrutorId);
  if (!instructor) {
    throw Errors.notFound('Instrutor não encontrado.');
  }

  const [veiculos, disponibilidades, avaliacoes] = await Promise.all([
    vehicleRepo.listVehiclesByInstructor(instrutorId),
    availabilityRepo.listAvailabilitiesByInstructor(instrutorId),
    reviewRepo.listReviewsByInstructor(instrutorId),
  ]);

  const apto =
    instructor.status_validacao === 'APROVADO' &&
    Boolean(instructor.aceita_solicitacoes) &&
    isDateNotExpired(instructor.autorizacao_validade);

  return {
    ...instructor,
    preco_hora: Number(instructor.preco_hora),
    nota_media: Number(instructor.nota_media),
    total_avaliacoes: Number(instructor.total_avaliacoes),
    apto_receber_solicitacoes: apto,
    veiculos: veiculos.filter((v) => Boolean(v.ativo)),
    disponibilidades: disponibilidades.filter((d) => Boolean(d.ativo)),
    avaliacoes,
  };
}

/**
 * Calcula os horários disponíveis de um instrutor para uma data específica (YYYY-MM-DD),
 * descontando horários já ocupados por agendamentos confirmados ou em reagendamento.
 */
export async function getInstructorSlotsForDate(
  instrutorId: number,
  dateStr: string,
  duracaoMinutos = 60
) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    throw Errors.badRequest('Informe a data no formato AAAA-MM-DD.');
  }

  const instructor = await instructorRepo.findInstructorPublicById(instrutorId);
  if (!instructor) {
    throw Errors.notFound('Instrutor não encontrado.');
  }

  const diaSemana = getLocalDayOfWeek(parseLocalDateTime(`${dateStr} 12:00:00`));

  const [disponibilidades, occupied] = await Promise.all([
    availabilityRepo.listAvailabilitiesByInstructor(instrutorId),
    bookingRepo.findOccupiedSlotsForDate(instrutorId, dateStr),
  ]);

  const dayWindows = disponibilidades.filter(
    (item) => Boolean(item.ativo) && Number(item.dia_semana) === diaSemana
  );

  const now = new Date();
  const occupiedIntervals = occupied.map((b) => {
    const startPart = formatTimeHHMMSS(new Date(String(b.data_hora)));
    const endPart = formatTimeHHMMSS(new Date(String(b.data_hora_fim)));
    return {
      startMin: timeToMinutes(startPart),
      endMin: timeToMinutes(endPart),
    };
  });

  const slots: Array<{ hora_inicio: string; hora_fim: string; disponivel: boolean }> = [];

  for (const w of dayWindows) {
    const startMin = timeToMinutes(String(w.hora_inicio));
    const endMin = timeToMinutes(String(w.hora_fim));

    for (let cursor = startMin; cursor + duracaoMinutos <= endMin; cursor += 60) {
      const slotEnd = cursor + duracaoMinutos;
      const startH = Math.floor(cursor / 60);
      const startM = cursor % 60;
      const endH = Math.floor(slotEnd / 60);
      const endM = slotEnd % 60;

      const slotDate = parseLocalDateTime(`${dateStr} ${pad2(startH)}:${pad2(startM)}:00`);
      const isPast = slotDate.getTime() <= now.getTime();
      const overlaps = occupiedIntervals.some((o) => cursor < o.endMin && slotEnd > o.startMin);

      slots.push({
        hora_inicio: `${pad2(startH)}:${pad2(startM)}`,
        hora_fim: `${pad2(endH)}:${pad2(endM)}`,
        disponivel: !isPast && !overlaps,
      });
    }
  }

  return {
    instrutor_id: instrutorId,
    data: dateStr,
    dia_semana: diaSemana,
    duracao_minutos: duracaoMinutos,
    slots,
  };
}

export async function updateMyInstructorProfile(
  authUser: AuthUser,
  data: Record<string, unknown>,
  ipOrigem?: string
) {
  if (!authUser.instrutorId) {
    throw Errors.forbidden('Apenas instrutores podem atualizar o perfil profissional.');
  }

  const payload: Record<string, unknown> = { ...data };
  if (payload.aceita_solicitacoes !== undefined) {
    payload.aceita_solicitacoes = Boolean(payload.aceita_solicitacoes);
  }
  if (payload.atende_sem_veiculo !== undefined) {
    payload.atende_sem_veiculo = Boolean(payload.atende_sem_veiculo);
  }

  await instructorRepo.updateInstructorProfile(authUser.instrutorId, payload);
  await logAudit({
    responsavelId: authUser.id,
    entidade: 'INSTRUTOR',
    entidadeId: authUser.instrutorId,
    acao: 'PERFIL_PROFISSIONAL_ATUALIZADO',
    detalhes: 'Instrutor atualizou informações profissionais.',
    ipOrigem,
  });

  return instructorRepo.findInstructorInternalById(authUser.instrutorId);
}
