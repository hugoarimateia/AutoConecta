import { withTransaction } from '../config/database';
import * as bookingRepo from '../repositories/booking.repository';
import * as reviewRepo from '../repositories/review.repository';
import { logAudit } from './audit.service';
import { AuthUser } from '../types';
import { Errors } from '../utils/errors';

export async function createReviewForBooking(
  authUser: AuthUser,
  agendamentoId: number,
  input: { nota: number; comentario: string },
  ipOrigem?: string
) {
  if (authUser.perfil !== 'CANDIDATO' || !authUser.candidatoId) {
    throw Errors.forbidden('Apenas candidatos podem enviar avaliações de instrutores.');
  }

  return withTransaction(async (conn) => {
    const booking = await bookingRepo.findBookingById(agendamentoId, conn);
    if (!booking) throw Errors.notFound('Agendamento não encontrado.');
    if (Number(booking.candidato_id) !== authUser.candidatoId) {
      throw Errors.forbidden('RN05: Você só pode avaliar suas próprias aulas.');
    }
    if (booking.status !== 'CONCLUIDO') {
      throw Errors.conflict(
        'RN06: Só é permitido avaliar uma aula após a conclusão registrada pelo instrutor.'
      );
    }

    const existing = await reviewRepo.findReviewByBookingId(agendamentoId, conn);
    if (existing) {
      throw Errors.conflict('Este agendamento já recebeu uma avaliação.');
    }

    const reviewId = await reviewRepo.insertReview(conn, {
      agendamentoId,
      candidatoId: authUser.candidatoId!,
      instrutorId: Number(booking.instrutor_id),
      nota: input.nota,
      comentario: input.comentario,
    });

    await reviewRepo.recalculateInstructorRating(conn, Number(booking.instrutor_id));

    await logAudit(
      {
        responsavelId: authUser.id,
        entidade: 'AVALIACAO',
        entidadeId: reviewId,
        acao: 'AVALIACAO_REGISTRADA',
        detalhes: `Nota ${input.nota}/5 atribuída ao instrutor #${booking.instrutor_id} na aula #${agendamentoId}.`,
        ipOrigem,
      },
      conn
    );

    return reviewRepo.findReviewByBookingId(agendamentoId, conn);
  });
}

export async function listInstructorReviews(instrutorId: number) {
  return reviewRepo.listReviewsByInstructor(instrutorId);
}

export async function listMyCandidateReviews(authUser: AuthUser) {
  if (!authUser.candidatoId) return [];
  return reviewRepo.listReviewsByCandidate(authUser.candidatoId);
}
