import { DbRow, query, withTransaction } from '../config/database';
import * as instructorRepo from '../repositories/instructor.repository';
import * as documentRepo from '../repositories/document.repository';
import * as complaintRepo from '../repositories/complaint.repository';
import * as userRepo from '../repositories/user.repository';
import * as bookingRepo from '../repositories/booking.repository';
import * as paymentRepo from '../repositories/payment.repository';
import * as auditService from './audit.service';
import { AuthUser } from '../types';
import { Errors } from '../utils/errors';

export async function getAdminDashboard() {
  const [counts] = await query<DbRow>(`
    SELECT
      (SELECT COUNT(*) FROM instrutores WHERE status_validacao = 'APROVADO' AND autorizacao_validade >= (NOW() AT TIME ZONE 'America/Fortaleza')::date) AS instrutores_ativos,
      (SELECT COUNT(*) FROM instrutores WHERE status_validacao IN ('PENDENTE', 'CORRECAO_SOLICITADA')) AS instrutores_pendentes,
      (SELECT COUNT(*) FROM usuarios WHERE perfil = 'CANDIDATO') AS total_candidatos,
      (SELECT COUNT(*) FROM agendamentos WHERE status = 'CONFIRMADO') AS aulas_confirmadas,
      (SELECT COUNT(*) FROM agendamentos WHERE status = 'CONCLUIDO') AS aulas_concluidas,
      (SELECT COUNT(*) FROM denuncias WHERE status IN ('ABERTA', 'EM_ANALISE')) AS denuncias_abertas,
      (SELECT COALESCE(SUM(valor_total), 0.00) FROM pagamentos WHERE status = 'CONFIRMADO') AS volume_demo_confirmado
  `);

  const [pendentes, denuncias, auditoriaRecente] = await Promise.all([
    instructorRepo.listInstructorsForAdmin(),
    complaintRepo.listComplaints({}),
    auditService.getAuditLogs({ limit: 10 }),
  ]);

  return {
    indicadores: {
      instrutores_ativos: Number(counts.instrutores_ativos),
      instrutores_pendentes: Number(counts.instrutores_pendentes),
      total_candidatos: Number(counts.total_candidatos),
      aulas_confirmadas: Number(counts.aulas_confirmadas),
      aulas_concluidas: Number(counts.aulas_concluidas),
      denuncias_abertas: Number(counts.denuncias_abertas),
      volume_demo_confirmado: Number(counts.volume_demo_confirmado),
    },
    fila_validacao: pendentes
      .filter((i) => i.status_validacao === 'PENDENTE' || i.status_validacao === 'CORRECAO_SOLICITADA')
      .slice(0, 6),
    denuncias_recentes: denuncias.slice(0, 5),
    auditoria_recente: auditoriaRecente,
  };
}

export async function listInstructorsForValidation(status?: string) {
  const instructors = await instructorRepo.listInstructorsForAdmin(status);
  const withDocs = await Promise.all(
    instructors.map(async (inst) => {
      const documentos = await documentRepo.listDocumentsByInstructor(Number(inst.id));
      return {
        ...inst,
        preco_hora: Number(inst.preco_hora),
        nota_media: Number(inst.nota_media),
        documentos,
      };
    })
  );
  return withDocs;
}

export async function decideInstructorValidation(
  authUser: AuthUser,
  instrutorId: number,
  input: {
    status_validacao: string;
    justificativa: string;
    documentos?: Array<{ id: number; status: string; observacao_admin?: string }>;
  },
  ipOrigem?: string
) {
  if (authUser.perfil !== 'ADMIN') {
    throw Errors.forbidden('Apenas administradores podem alterar o estado de validação.');
  }

  await withTransaction(async (conn) => {
    const inst = await instructorRepo.findInstructorInternalById(instrutorId, conn);
    if (!inst) throw Errors.notFound('Instrutor não encontrado.');

    await instructorRepo.updateInstructorValidation(
      conn,
      instrutorId,
      input.status_validacao,
      input.justificativa,
      authUser.id
    );

    if (input.documentos && input.documentos.length > 0) {
      for (const doc of input.documentos) {
        await documentRepo.updateDocumentStatus(
          conn,
          doc.id,
          instrutorId,
          doc.status,
          doc.observacao_admin
        );
      }
    } else if (input.status_validacao === 'APROVADO' || input.status_validacao === 'RECUSADO') {
      // Atualiza documentos pendentes conforme decisão geral
      await conn.execute(
        `UPDATE documentos_instrutor
            SET status = $1, observacao_admin = $2
          WHERE instrutor_id = $3 AND status = 'PENDENTE'`,
        [input.status_validacao, input.justificativa, instrutorId]
      );
    }

    await auditService.logAudit(
      {
        responsavelId: authUser.id,
        entidade: 'INSTRUTOR',
        entidadeId: instrutorId,
        acao: `VALIDACAO_${input.status_validacao}`,
        detalhes: `Decisão administrativa acadêmica para instrutor #${instrutorId} (${inst.nome}): ${input.justificativa}`,
        ipOrigem,
      },
      conn
    );
  });

  const updated = await instructorRepo.findInstructorInternalById(instrutorId);
  const documentos = await documentRepo.listDocumentsByInstructor(instrutorId);
  return { ...updated, documentos };
}

export async function listComplaintsAdmin(status?: string) {
  return complaintRepo.listComplaints({ status });
}

export async function decideComplaintAdmin(
  authUser: AuthUser,
  complaintId: number,
  input: { status: string; justificativa_admin: string },
  ipOrigem?: string
) {
  if (authUser.perfil !== 'ADMIN') {
    throw Errors.forbidden('Apenas administradores podem analisar denúncias.');
  }

  await withTransaction(async (conn) => {
    const existing = await complaintRepo.findComplaintById(complaintId, conn);
    if (!existing) throw Errors.notFound('Denúncia não encontrada.');

    await complaintRepo.updateComplaintAdmin(
      conn,
      complaintId,
      input.status,
      input.justificativa_admin,
      authUser.id
    );

    await auditService.logAudit(
      {
        responsavelId: authUser.id,
        entidade: 'DENUNCIA',
        entidadeId: complaintId,
        acao: `DENUNCIA_${input.status}`,
        detalhes: `Análise administrativa: ${input.justificativa_admin}`,
        ipOrigem,
      },
      conn
    );
  });

  return complaintRepo.findComplaintById(complaintId);
}

export async function listUsersAdmin(perfil?: string) {
  return userRepo.listAllUsersAdmin(perfil);
}

export async function listBookingsAdmin(status?: string) {
  return bookingRepo.listBookings({ status });
}

export async function listPaymentsAdmin(status?: string) {
  return paymentRepo.listPayments({ status });
}

export async function listAuditAdmin(filters: {
  entidade?: string;
  acao?: string;
  limit?: number;
}) {
  return auditService.getAuditLogs(filters);
}
