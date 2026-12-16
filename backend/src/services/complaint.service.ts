import { withTransaction } from '../config/database';
import * as bookingRepo from '../repositories/booking.repository';
import * as complaintRepo from '../repositories/complaint.repository';
import { assertBookingAccessRN05 } from './booking.service';
import { logAudit } from './audit.service';
import { AuthUser } from '../types';
import { Errors } from '../utils/errors';

export async function createComplaint(
  authUser: AuthUser,
  input: { agendamento_id?: number | null; motivo: string; descricao: string },
  ipOrigem?: string
) {
  const complaintId = await withTransaction(async (conn) => {
    let denunciadoId: number | null = null;
    const agendamentoId = input.agendamento_id ?? null;

    if (agendamentoId) {
      const booking = await bookingRepo.findBookingById(agendamentoId, conn);
      if (!booking) throw Errors.notFound('Agendamento informado não encontrado.');
      assertBookingAccessRN05(authUser, booking);

      denunciadoId =
        authUser.perfil === 'CANDIDATO'
          ? Number(booking.instrutor_usuario_id)
          : Number(booking.candidato_usuario_id);
    }

    const id = await complaintRepo.insertComplaint(conn, {
      agendamentoId,
      autorId: authUser.id,
      denunciadoId,
      motivo: input.motivo,
      descricao: input.descricao,
    });

    await logAudit(
      {
        responsavelId: authUser.id,
        entidade: 'DENUNCIA',
        entidadeId: id,
        acao: 'DENUNCIA_REGISTRADA',
        detalhes: `Ocorrência registrada (${input.motivo})${agendamentoId ? ` vinculada à aula #${agendamentoId}` : ''}.`,
        ipOrigem,
      },
      conn
    );

    return id;
  });

  return complaintRepo.findComplaintById(complaintId);
}

export async function listMyComplaints(authUser: AuthUser) {
  if (authUser.perfil === 'ADMIN') {
    return complaintRepo.listComplaints({});
  }
  return complaintRepo.listComplaints({ autorId: authUser.id });
}
