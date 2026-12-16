import { CHAT_AUTHORIZED_STATUSES, CHAT_SEND_ALLOWED_STATUSES, StatusAgendamento } from '../config/constants';
import * as bookingRepo from '../repositories/booking.repository';
import * as messageRepo from '../repositories/message.repository';
import { AuthUser } from '../types';
import { Errors } from '../utils/errors';

async function validateMessageParticipant(
  authUser: AuthUser,
  agendamentoId: number,
  requireSendPermission: boolean
) {
  const booking = await bookingRepo.findBookingById(agendamentoId);
  if (!booking) throw Errors.notFound('Agendamento não encontrado.');

  const isCandidate =
    authUser.perfil === 'CANDIDATO' &&
    authUser.candidatoId &&
    Number(booking.candidato_id) === authUser.candidatoId;
  const isInstructor =
    authUser.perfil === 'INSTRUTOR' &&
    authUser.instrutorId &&
    Number(booking.instrutor_id) === authUser.instrutorId;

  if (!isCandidate && !isInstructor) {
    throw Errors.forbidden(
      'RN05: Acesso negado. Apenas o candidato e o instrutor vinculados a esta aula podem acessar esta conversa.'
    );
  }

  const status = booking.status as StatusAgendamento;
  const allowedList = requireSendPermission
    ? CHAT_SEND_ALLOWED_STATUSES
    : CHAT_AUTHORIZED_STATUSES;

  if (!allowedList.includes(status)) {
    throw Errors.conflict(
      'O chat é habilitado apenas para agendamentos confirmados ou concluídos.'
    );
  }

  return booking;
}

export async function listBookingMessages(authUser: AuthUser, agendamentoId: number) {
  const booking = await validateMessageParticipant(authUser, agendamentoId, false);
  const mensagens = await messageRepo.listMessagesByBooking(agendamentoId);
  return {
    agendamento: {
      id: booking.id,
      status: booking.status,
      data_hora: booking.data_hora,
      candidato_nome: booking.candidato_nome,
      instrutor_nome: booking.instrutor_nome,
    },
    mensagens,
  };
}

export async function sendBookingMessage(
  authUser: AuthUser,
  agendamentoId: number,
  conteudo: string
) {
  await validateMessageParticipant(authUser, agendamentoId, true);
  await messageRepo.insertMessage(agendamentoId, authUser.id, conteudo);
  const mensagens = await messageRepo.listMessagesByBooking(agendamentoId);
  return mensagens[mensagens.length - 1];
}
