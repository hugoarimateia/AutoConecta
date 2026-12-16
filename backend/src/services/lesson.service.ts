import { withTransaction } from '../config/database';
import * as bookingRepo from '../repositories/booking.repository';
import * as lessonRepo from '../repositories/lesson.repository';
import { logAudit } from './audit.service';
import { AuthUser } from '../types';
import { Errors } from '../utils/errors';
import { formatSqlDateTime, parseLocalDateTime } from '../utils/date';

export async function startLesson(
  authUser: AuthUser,
  agendamentoId: number,
  horaInicioRealInput?: string,
  ipOrigem?: string
) {
  if (authUser.perfil !== 'INSTRUTOR' || !authUser.instrutorId) {
    throw Errors.forbidden('Apenas o instrutor responsável pode iniciar o registro da aula.');
  }

  let inicioDate = new Date();
  if (horaInicioRealInput) {
    try {
      inicioDate = parseLocalDateTime(horaInicioRealInput);
    } catch {
      throw Errors.badRequest('Horário inicial real inválido.');
    }
  }
  const inicioSql = formatSqlDateTime(inicioDate);

  return withTransaction(async (conn) => {
    const booking = await bookingRepo.findBookingById(agendamentoId, conn);
    if (!booking) throw Errors.notFound('Agendamento não encontrado.');
    if (Number(booking.instrutor_id) !== authUser.instrutorId) {
      throw Errors.forbidden('RN05: Você não pode iniciar uma aula de outro instrutor.');
    }
    if (booking.status !== 'CONFIRMADO') {
      throw Errors.conflict('Somente aulas em estado CONFIRMADO podem ser iniciadas.');
    }

    const existing = await lessonRepo.findLessonLogByBookingId(agendamentoId, conn);
    if (existing) {
      return existing;
    }

    await lessonRepo.insertLessonLogStart(conn, agendamentoId, inicioSql);
    await logAudit(
      {
        responsavelId: authUser.id,
        entidade: 'REGISTRO_AULA',
        entidadeId: agendamentoId,
        acao: 'AULA_INICIADA',
        detalhes: `Instrutor registrou início da aula #${agendamentoId} em ${inicioSql}.`,
        ipOrigem,
      },
      conn
    );

    return lessonRepo.findLessonLogByBookingId(agendamentoId, conn);
  });
}

export async function completeLesson(
  authUser: AuthUser,
  agendamentoId: number,
  input: {
    hora_inicio_real?: string;
    hora_fim_real: string;
    exercicios: string;
    pontos_melhoria: string;
    observacoes?: string;
  },
  ipOrigem?: string
) {
  if (authUser.perfil !== 'INSTRUTOR' || !authUser.instrutorId) {
    throw Errors.forbidden('Apenas o instrutor responsável pode concluir e registrar a aula.');
  }

  let fimDate: Date;
  try {
    fimDate = parseLocalDateTime(input.hora_fim_real);
  } catch {
    throw Errors.badRequest('Horário final real inválido.');
  }

  return withTransaction(async (conn) => {
    const booking = await bookingRepo.findBookingById(agendamentoId, conn);
    if (!booking) throw Errors.notFound('Agendamento não encontrado.');
    if (Number(booking.instrutor_id) !== authUser.instrutorId) {
      throw Errors.forbidden('RN05: Você não pode concluir uma aula pertencente a outro instrutor.');
    }
    if (booking.status !== 'CONFIRMADO') {
      throw Errors.conflict(
        `Somente aulas em estado CONFIRMADO podem ser concluídas (estado atual: ${booking.status}).`
      );
    }

    const existingLog = await lessonRepo.findLessonLogByBookingId(agendamentoId, conn);
    let inicioSql: string;
    if (input.hora_inicio_real) {
      try {
        inicioSql = formatSqlDateTime(parseLocalDateTime(input.hora_inicio_real));
      } catch {
        throw Errors.badRequest('Horário inicial real inválido.');
      }
    } else if (existingLog?.hora_inicio_real) {
      inicioSql = String(existingLog.hora_inicio_real);
    } else {
      inicioSql = String(booking.data_hora);
    }

    const inicioDate = parseLocalDateTime(inicioSql);
    if (fimDate.getTime() <= inicioDate.getTime()) {
      throw Errors.badRequest('O horário final real deve ser posterior ao horário inicial real.');
    }

    const fimSql = formatSqlDateTime(fimDate);

    await lessonRepo.completeLessonLog(conn, {
      agendamentoId,
      horaInicioReal: inicioSql,
      horaFimReal: fimSql,
      exercicios: input.exercicios,
      pontosMelhoria: input.pontos_melhoria,
      observacoes: input.observacoes || null,
    });

    await conn.execute(`UPDATE agendamentos SET status = 'CONCLUIDO' WHERE id = $1`, [
      agendamentoId,
    ]);

    await bookingRepo.insertBookingHistory(conn, {
      agendamentoId,
      usuarioId: authUser.id,
      statusAnterior: 'CONFIRMADO',
      statusNovo: 'CONCLUIDO',
      dataHoraNova: inicioSql,
      observacao: 'Aula concluída com relatório pedagógico interno (RN07).',
    });

    await logAudit(
      {
        responsavelId: authUser.id,
        entidade: 'AGENDAMENTO',
        entidadeId: agendamentoId,
        acao: 'AULA_CONCLUIDA',
        detalhes: `Aula #${agendamentoId} concluída (${inicioSql} até ${fimSql}). Relatório disponibilizado ao candidato.`,
        ipOrigem,
      },
      conn
    );

    return lessonRepo.findLessonLogByBookingId(agendamentoId, conn);
  });
}

export async function listMyLessonLogs(authUser: AuthUser) {
  if (authUser.perfil === 'ADMIN') {
    return lessonRepo.listLessonLogs({});
  }
  if (authUser.perfil === 'CANDIDATO' && authUser.candidatoId) {
    return lessonRepo.listLessonLogs({ candidatoId: authUser.candidatoId });
  }
  if (authUser.perfil === 'INSTRUTOR' && authUser.instrutorId) {
    return lessonRepo.listLessonLogs({ instrutorId: authUser.instrutorId });
  }
  return [];
}
