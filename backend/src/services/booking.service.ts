import { DbClient, DbRow, withTransaction } from '../config/database';
import * as bookingRepo from '../repositories/booking.repository';
import * as instructorRepo from '../repositories/instructor.repository';
import * as availabilityRepo from '../repositories/availability.repository';
import * as vehicleRepo from '../repositories/vehicle.repository';
import { logAudit } from './audit.service';
import { AuthUser } from '../types';
import { Errors } from '../utils/errors';
import {
  addMinutes,
  formatSqlDateTime,
  formatTimeHHMMSS,
  getLocalDayOfWeek,
  isDateNotExpired,
  parseLocalDateTime,
  timeToMinutes,
} from '../utils/date';
import { calculateLessonPrice } from '../utils/money';

async function validateWithinAvailability(
  instrutorId: number,
  startDate: Date,
  endDate: Date
): Promise<void> {
  const diaSemana = getLocalDayOfWeek(startDate);
  const windows = await availabilityRepo.listAvailabilitiesByInstructor(instrutorId);
  const activeDayWindows = windows.filter(
    (w) => Boolean(w.ativo) && Number(w.dia_semana) === diaSemana
  );

  const reqStartMin = timeToMinutes(formatTimeHHMMSS(startDate));
  const reqEndMin = timeToMinutes(formatTimeHHMMSS(endDate));

  const covered = activeDayWindows.some((w) => {
    const wStart = timeToMinutes(String(w.hora_inicio));
    const wEnd = timeToMinutes(String(w.hora_fim));
    return reqStartMin >= wStart && reqEndMin <= wEnd;
  });

  if (!covered) {
    throw Errors.badRequest(
      'O horário escolhido está fora da disponibilidade configurada pelo instrutor.'
    );
  }
}

function assertInstructorEligibleRN01(instructor: DbRow | null): void {
  if (!instructor) {
    throw Errors.notFound('Instrutor não encontrado.');
  }
  if (instructor.status_conta !== 'ATIVO') {
    throw Errors.conflict('Este instrutor não está ativo no momento.');
  }
  if (instructor.status_validacao !== 'APROVADO') {
    throw Errors.conflict(
      'RN01: Somente instrutores aprovados podem receber solicitações de agendamento.'
    );
  }
  if (!isDateNotExpired(instructor.autorizacao_validade)) {
    throw Errors.conflict(
      'RN01: A autorização profissional deste instrutor está vencida ou pendente de atualização.'
    );
  }
  if (!instructor.aceita_solicitacoes) {
    throw Errors.conflict('Este instrutor está temporariamente indisponível para novas solicitações.');
  }
}

export function assertBookingAccessRN05(authUser: AuthUser, booking: DbRow): void {
  if (authUser.perfil === 'ADMIN') return;
  if (
    authUser.perfil === 'CANDIDATO' &&
    authUser.candidatoId &&
    Number(booking.candidato_id) === authUser.candidatoId
  ) {
    return;
  }
  if (
    authUser.perfil === 'INSTRUTOR' &&
    authUser.instrutorId &&
    Number(booking.instrutor_id) === authUser.instrutorId
  ) {
    return;
  }
  throw Errors.forbidden('RN05: Você não possui permissão para acessar este agendamento.');
}

export async function listMyBookings(authUser: AuthUser, status?: string) {
  if (authUser.perfil === 'ADMIN') {
    return bookingRepo.listBookings({ status });
  }
  if (authUser.perfil === 'CANDIDATO' && authUser.candidatoId) {
    return bookingRepo.listBookings({ candidatoId: authUser.candidatoId, status });
  }
  if (authUser.perfil === 'INSTRUTOR' && authUser.instrutorId) {
    return bookingRepo.listBookings({ instrutorId: authUser.instrutorId, status });
  }
  return [];
}

export async function getBookingDetails(authUser: AuthUser, bookingId: number) {
  const booking = await bookingRepo.findBookingById(bookingId);
  if (!booking) throw Errors.notFound('Agendamento não encontrado.');
  assertBookingAccessRN05(authUser, booking);
  const historico = await bookingRepo.findBookingHistory(bookingId);
  return { ...booking, historico };
}

export async function createBooking(
  authUser: AuthUser,
  input: {
    instrutor_id: number;
    veiculo_id?: number | null;
    data_hora: string;
    duracao_minutos: number;
    tipo_servico: string;
    ponto_encontro: string;
  },
  ipOrigem?: string
) {
  if (authUser.perfil !== 'CANDIDATO' || !authUser.candidatoId) {
    throw Errors.forbidden('Apenas candidatos podem solicitar agendamentos de aulas.');
  }

  let startDate: Date;
  try {
    startDate = parseLocalDateTime(input.data_hora);
  } catch {
    throw Errors.badRequest('Data e horário inválidos.');
  }

  if (startDate.getTime() <= Date.now()) {
    throw Errors.badRequest('Selecione uma data e horário futuros para o agendamento.');
  }

  const endDate = addMinutes(startDate, input.duracao_minutos);
  const inicioSql = formatSqlDateTime(startDate);
  const fimSql = formatSqlDateTime(endDate);

  // RN01 deve prevalecer antes da verificação de janela semanal de horários
  const preCheckInstructor = await instructorRepo.findInstructorInternalById(input.instrutor_id);
  assertInstructorEligibleRN01(preCheckInstructor);

  // Valida disponibilidade semanal do instrutor
  await validateWithinAvailability(input.instrutor_id, startDate, endDate);

  // Valida veículo se selecionado
  let veiculoId: number | null = input.veiculo_id ?? null;
  if (veiculoId) {
    const vehicle = await vehicleRepo.findVehicleById(veiculoId);
    if (!vehicle || Number(vehicle.instrutor_id) !== input.instrutor_id || !vehicle.ativo) {
      throw Errors.badRequest('Veículo informado não pertence ao instrutor ou está inativo.');
    }
  } else {
    const vehicles = await vehicleRepo.listVehiclesByInstructor(input.instrutor_id);
    const activeVeh = vehicles.find((v) => Boolean(v.ativo));
    veiculoId = activeVeh ? Number(activeVeh.id) : null;
  }

  const bookingId = await withTransaction(async (conn: DbClient) => {
    // Bloqueio consistente de linha do instrutor para concorrência (RN02)
    const instructor = await instructorRepo.lockInstructorRow(conn, input.instrutor_id);
    assertInstructorEligibleRN01(instructor);

    // Prevenção de solicitações duplicadas
    const duplicates = await bookingRepo.findDuplicatePendingRequest(
      conn,
      authUser.candidatoId!,
      input.instrutor_id,
      inicioSql,
      fimSql
    );
    if (duplicates.length > 0) {
      throw Errors.conflict(
        'Você já possui uma solicitação ou aula ativa neste intervalo com este instrutor.'
      );
    }

    // RN02 — Impede sobreposição com aulas confirmadas
    const conflicts = await bookingRepo.findConfirmedOverlaps(
      conn,
      input.instrutor_id,
      inicioSql,
      fimSql
    );
    if (conflicts.length > 0) {
      throw Errors.conflict(
        'RN02: Este horário já está reservado por outra aula confirmada do instrutor.'
      );
    }

    // Preço calculado exclusivamente no servidor
    const precoContratado = calculateLessonPrice(instructor!.preco_hora, input.duracao_minutos);

    const newId = await bookingRepo.insertBooking(conn, {
      candidatoId: authUser.candidatoId!,
      instrutorId: input.instrutor_id,
      veiculoId,
      dataHora: inicioSql,
      dataHoraFim: fimSql,
      duracaoMinutos: input.duracao_minutos,
      tipoServico: input.tipo_servico,
      pontoEncontro: input.ponto_encontro,
      precoContratado,
    });

    await bookingRepo.insertBookingHistory(conn, {
      agendamentoId: newId,
      usuarioId: authUser.id,
      statusAnterior: null,
      statusNovo: 'SOLICITADO',
      dataHoraNova: inicioSql,
      observacao: `Solicitação criada (${input.tipo_servico}, ${input.duracao_minutos} min).`,
    });

    await logAudit(
      {
        responsavelId: authUser.id,
        entidade: 'AGENDAMENTO',
        entidadeId: newId,
        acao: 'AGENDAMENTO_SOLICITADO',
        detalhes: `Candidato solicitou aula com instrutor #${input.instrutor_id} para ${inicioSql}.`,
        ipOrigem,
      },
      conn
    );

    return newId;
  });

  return getBookingDetails(authUser, bookingId);
}

export async function transitionBookingStatus(
  authUser: AuthUser,
  bookingId: number,
  acao: 'CONFIRMAR' | 'RECUSAR' | 'CANCELAR',
  motivo?: string,
  ipOrigem?: string
) {
  await withTransaction(async (conn) => {
    const booking = await bookingRepo.findBookingById(bookingId, conn);
    if (!booking) throw Errors.notFound('Agendamento não encontrado.');
    assertBookingAccessRN05(authUser, booking);

    // Bloqueia linha do instrutor para consistência
    const instructor = await instructorRepo.lockInstructorRow(conn, Number(booking.instrutor_id));
    const currentStatus = String(booking.status);

    if (acao === 'CONFIRMAR') {
      if (authUser.perfil !== 'INSTRUTOR') {
        throw Errors.forbidden('Apenas o instrutor responsável pode confirmar solicitações.');
      }
      if (currentStatus !== 'SOLICITADO') {
        throw Errors.conflict(`Não é possível confirmar um agendamento em estado ${currentStatus}.`);
      }
      assertInstructorEligibleRN01(instructor);

      // Revalida conflito RN02 no momento da confirmação
      const conflicts = await bookingRepo.findConfirmedOverlaps(
        conn,
        Number(booking.instrutor_id),
        String(booking.data_hora),
        String(booking.data_hora_fim),
        bookingId
      );
      if (conflicts.length > 0) {
        throw Errors.conflict(
          'RN02: Conflito de agenda detectado. Já existe outra aula confirmada neste intervalo.'
        );
      }

      await conn.execute(
        `UPDATE agendamentos SET status = 'CONFIRMADO', motivo_alteracao = $1 WHERE id = $2`,
        [motivo || null, bookingId]
      );
      await bookingRepo.insertBookingHistory(conn, {
        agendamentoId: bookingId,
        usuarioId: authUser.id,
        statusAnterior: currentStatus,
        statusNovo: 'CONFIRMADO',
        dataHoraNova: String(booking.data_hora),
        observacao: motivo || 'Solicitação confirmada pelo instrutor.',
      });
      await logAudit(
        {
          responsavelId: authUser.id,
          entidade: 'AGENDAMENTO',
          entidadeId: bookingId,
          acao: 'AGENDAMENTO_CONFIRMADO',
          detalhes: `Instrutor confirmou agendamento #${bookingId} para ${booking.data_hora}.`,
          ipOrigem,
        },
        conn
      );
      return;
    }

    if (acao === 'RECUSAR') {
      if (authUser.perfil !== 'INSTRUTOR') {
        throw Errors.forbidden('Apenas o instrutor pode recusar uma solicitação.');
      }
      if (currentStatus !== 'SOLICITADO') {
        throw Errors.conflict(`Não é possível recusar um agendamento em estado ${currentStatus}.`);
      }
      await conn.execute(
        `UPDATE agendamentos SET status = 'RECUSADO', motivo_alteracao = $1 WHERE id = $2`,
        [motivo || 'Recusado pelo instrutor.', bookingId]
      );
      await bookingRepo.insertBookingHistory(conn, {
        agendamentoId: bookingId,
        usuarioId: authUser.id,
        statusAnterior: currentStatus,
        statusNovo: 'RECUSADO',
        observacao: motivo || 'Solicitação recusada pelo instrutor.',
      });
      await logAudit(
        {
          responsavelId: authUser.id,
          entidade: 'AGENDAMENTO',
          entidadeId: bookingId,
          acao: 'AGENDAMENTO_RECUSADO',
          detalhes: motivo || 'Solicitação recusada pelo instrutor.',
          ipOrigem,
        },
        conn
      );
      return;
    }

    if (acao === 'CANCELAR') {
      if (!['SOLICITADO', 'CONFIRMADO', 'REAGENDAMENTO_PROPOSTO'].includes(currentStatus)) {
        throw Errors.conflict(`Não é possível cancelar um agendamento em estado ${currentStatus}.`);
      }
      await conn.execute(
        `UPDATE agendamentos
            SET status = 'CANCELADO',
                data_hora_proposta = NULL,
                data_hora_fim_proposta = NULL,
                proposto_por = NULL,
                motivo_alteracao = $1
          WHERE id = $2`,
        [motivo || 'Cancelado pelo participante.', bookingId]
      );
      await bookingRepo.insertBookingHistory(conn, {
        agendamentoId: bookingId,
        usuarioId: authUser.id,
        statusAnterior: currentStatus,
        statusNovo: 'CANCELADO',
        observacao: motivo || `Cancelado por ${authUser.perfil}.`,
      });
      await logAudit(
        {
          responsavelId: authUser.id,
          entidade: 'AGENDAMENTO',
          entidadeId: bookingId,
          acao: 'AGENDAMENTO_CANCELADO',
          detalhes: `Cancelado por ${authUser.perfil}: ${motivo || 'Sem justificativa informada.'}`,
          ipOrigem,
        },
        conn
      );
    }
  });

  return getBookingDetails(authUser, bookingId);
}

export async function proposeReschedule(
  authUser: AuthUser,
  bookingId: number,
  novaDataHora: string,
  motivo: string,
  ipOrigem?: string
) {
  if (authUser.perfil === 'ADMIN') {
    throw Errors.forbidden('Apenas candidato ou instrutor podem propor reagendamento.');
  }

  let newStart: Date;
  try {
    newStart = parseLocalDateTime(novaDataHora);
  } catch {
    throw Errors.badRequest('Nova data/hora inválida.');
  }
  if (newStart.getTime() <= Date.now()) {
    throw Errors.badRequest('A nova data proposta deve ser futura.');
  }

  await withTransaction(async (conn) => {
    const booking = await bookingRepo.findBookingById(bookingId, conn);
    if (!booking) throw Errors.notFound('Agendamento não encontrado.');
    assertBookingAccessRN05(authUser, booking);

    const currentStatus = String(booking.status);
    if (!['SOLICITADO', 'CONFIRMADO'].includes(currentStatus)) {
      throw Errors.conflict(
        `Não é possível propor reagendamento para aula em estado ${currentStatus}.`
      );
    }

    const duracao = Number(booking.duracao_minutos);
    const newEnd = addMinutes(newStart, duracao);
    const propInicioSql = formatSqlDateTime(newStart);
    const propFimSql = formatSqlDateTime(newEnd);

    await instructorRepo.lockInstructorRow(conn, Number(booking.instrutor_id));
    await validateWithinAvailability(Number(booking.instrutor_id), newStart, newEnd);

    const conflicts = await bookingRepo.findConfirmedOverlaps(
      conn,
      Number(booking.instrutor_id),
      propInicioSql,
      propFimSql,
      bookingId
    );
    if (conflicts.length > 0) {
      throw Errors.conflict(
        'RN02: O novo horário proposto conflita com outra aula confirmada do instrutor.'
      );
    }

    // Preserva data_hora original e status_anterior enquanto a proposta aguarda resposta
    await conn.execute(
      `UPDATE agendamentos
          SET status_anterior = $1,
              status = 'REAGENDAMENTO_PROPOSTO',
              data_hora_proposta = $2,
              data_hora_fim_proposta = $3,
              proposto_por = $4,
              motivo_alteracao = $5
        WHERE id = $6`,
      [currentStatus, propInicioSql, propFimSql, authUser.perfil, motivo, bookingId]
    );

    await bookingRepo.insertBookingHistory(conn, {
      agendamentoId: bookingId,
      usuarioId: authUser.id,
      statusAnterior: currentStatus,
      statusNovo: 'REAGENDAMENTO_PROPOSTO',
      dataHoraAnterior: String(booking.data_hora),
      dataHoraNova: propInicioSql,
      observacao: `Proposta de reagendamento por ${authUser.perfil}: ${motivo}`,
    });

    await logAudit(
      {
        responsavelId: authUser.id,
        entidade: 'AGENDAMENTO',
        entidadeId: bookingId,
        acao: 'REAGENDAMENTO_PROPOSTO',
        detalhes: `Nova data proposta: ${propInicioSql}. Motivo: ${motivo}`,
        ipOrigem,
      },
      conn
    );
  });

  return getBookingDetails(authUser, bookingId);
}

export async function respondReschedule(
  authUser: AuthUser,
  bookingId: number,
  decisao: 'ACEITAR' | 'RECUSAR',
  motivo?: string,
  ipOrigem?: string
) {
  await withTransaction(async (conn) => {
    const booking = await bookingRepo.findBookingById(bookingId, conn);
    if (!booking) throw Errors.notFound('Agendamento não encontrado.');
    assertBookingAccessRN05(authUser, booking);

    if (booking.status !== 'REAGENDAMENTO_PROPOSTO') {
      throw Errors.conflict('Este agendamento não possui proposta de reagendamento pendente.');
    }
    if (booking.proposto_por === authUser.perfil) {
      throw Errors.forbidden('Aguarde a resposta da outra parte para a proposta enviada.');
    }

    const instructor = await instructorRepo.lockInstructorRow(conn, Number(booking.instrutor_id));

    if (decisao === 'ACEITAR') {
      assertInstructorEligibleRN01(instructor);
      const propInicio = String(booking.data_hora_proposta);
      const propFim = String(booking.data_hora_fim_proposta);

      const conflicts = await bookingRepo.findConfirmedOverlaps(
        conn,
        Number(booking.instrutor_id),
        propInicio,
        propFim,
        bookingId
      );
      if (conflicts.length > 0) {
        throw Errors.conflict(
          'RN02: O horário proposto não está mais disponível devido a conflito na agenda.'
        );
      }

      await conn.execute(
        `UPDATE agendamentos
            SET data_hora = $1,
                data_hora_fim = $2,
                status = 'CONFIRMADO',
                status_anterior = NULL,
                data_hora_proposta = NULL,
                data_hora_fim_proposta = NULL,
                proposto_por = NULL,
                motivo_alteracao = $3
          WHERE id = $4`,
        [propInicio, propFim, motivo || 'Reagendamento aceito.', bookingId]
      );

      await bookingRepo.insertBookingHistory(conn, {
        agendamentoId: bookingId,
        usuarioId: authUser.id,
        statusAnterior: 'REAGENDAMENTO_PROPOSTO',
        statusNovo: 'CONFIRMADO',
        dataHoraAnterior: String(booking.data_hora),
        dataHoraNova: propInicio,
        observacao: motivo || 'Reagendamento aceito e confirmado.',
      });

      await logAudit(
        {
          responsavelId: authUser.id,
          entidade: 'AGENDAMENTO',
          entidadeId: bookingId,
          acao: 'REAGENDAMENTO_ACEITO',
          detalhes: `Novo horário confirmado: ${propInicio}.`,
          ipOrigem,
        },
        conn
      );
    } else {
      // Se já existia agendamento CONFIRMADO antes da proposta, preserva CONFIRMADO no horário original!
      const restoredStatus = booking.status_anterior === 'CONFIRMADO' ? 'CONFIRMADO' : 'RECUSADO';

      await conn.execute(
        `UPDATE agendamentos
            SET status = $1,
                status_anterior = NULL,
                data_hora_proposta = NULL,
                data_hora_fim_proposta = NULL,
                proposto_por = NULL,
                motivo_alteracao = $2
          WHERE id = $3`,
        [
          restoredStatus,
          motivo ||
            (restoredStatus === 'CONFIRMADO'
              ? 'Proposta recusada; horário original mantido confirmado.'
              : 'Proposta de reagendamento recusada.'),
          bookingId,
        ]
      );

      await bookingRepo.insertBookingHistory(conn, {
        agendamentoId: bookingId,
        usuarioId: authUser.id,
        statusAnterior: 'REAGENDAMENTO_PROPOSTO',
        statusNovo: restoredStatus,
        dataHoraNova: String(booking.data_hora),
        observacao:
          motivo ||
          (restoredStatus === 'CONFIRMADO'
            ? 'Proposta recusada; mantido agendamento confirmado original.'
            : 'Proposta recusada.'),
      });

      await logAudit(
        {
          responsavelId: authUser.id,
          entidade: 'AGENDAMENTO',
          entidadeId: bookingId,
          acao: 'REAGENDAMENTO_RECUSADO',
          detalhes: `Estado resultante: ${restoredStatus}.`,
          ipOrigem,
        },
        conn
      );
    }
  });

  return getBookingDetails(authUser, bookingId);
}
