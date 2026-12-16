import { withTransaction } from '../config/database';
import { env } from '../config/env';
import { MeioPagamento, StatusPagamento } from '../config/constants';
import * as bookingRepo from '../repositories/booking.repository';
import * as paymentRepo from '../repositories/payment.repository';
import { assertBookingAccessRN05 } from './booking.service';
import { getPaymentProvider, PaymentEventAction } from './payment.provider';
import { logAudit } from './audit.service';
import { AuthUser } from '../types';
import { Errors } from '../utils/errors';
import { calculateFeeBreakdown } from '../utils/money';
import { formatSqlDateTime } from '../utils/date';

export async function createPaymentForBooking(
  authUser: AuthUser,
  agendamentoId: number,
  meioPagamento: MeioPagamento,
  ipOrigem?: string
) {
  if (authUser.perfil !== 'CANDIDATO' && authUser.perfil !== 'ADMIN') {
    throw Errors.forbidden('Apenas o candidato titular pode iniciar o pagamento da aula.');
  }

  const provider = getPaymentProvider();

  const paymentId = await withTransaction(async (conn) => {
    const booking = await bookingRepo.findBookingById(agendamentoId, conn);
    if (!booking) throw Errors.notFound('Agendamento não encontrado.');
    assertBookingAccessRN05(authUser, booking);

    if (['RECUSADO', 'CANCELADO'].includes(String(booking.status))) {
      throw Errors.conflict('Não é possível iniciar pagamento para aula cancelada ou recusada.');
    }

    const existing = await paymentRepo.findPaymentByBookingId(agendamentoId, conn);
    if (existing) {
      if (['CONFIRMADO', 'AGUARDANDO_CONFIRMACAO'].includes(String(existing.status))) {
        throw Errors.conflict('Este agendamento já possui um pagamento registrado.');
      }
      // Se anterior foi RECUSADO ou CANCELADO, permite nova tentativa demonstrativa atualizando a transação
      const init = provider.initiatePayment({
        agendamentoId,
        valorTotal: String(booking.preco_contratado),
        meioPagamento,
      });
      const breakdown = calculateFeeBreakdown(booking.preco_contratado, env.PLATFORM_FEE_PERCENT);

      await conn.execute(
        `UPDATE pagamentos
            SET valor_total = $1, taxa_plataforma = $2, valor_liquido = $3, percentual_taxa = $4,
                meio_pagamento = $5, status = 'AGUARDANDO_CONFIRMACAO', provedor = $6,
                transacao_externa_id = $7, evento_idempotencia = NULL, confirmado_em = NULL
          WHERE id = $8`,
        [
          breakdown.valorTotal,
          breakdown.taxaPlataforma,
          breakdown.valorLiquido,
          breakdown.percentualTaxa,
          meioPagamento,
          init.provedor,
          init.transacaoExternaId,
          existing.id,
        ]
      );

      await logAudit(
        {
          responsavelId: authUser.id,
          entidade: 'PAGAMENTO',
          entidadeId: existing.id,
          acao: 'PAGAMENTO_DEMO_REINICIADO',
          detalhes: `Nova tentativa demonstrativa (${meioPagamento}) — transação ${init.transacaoExternaId}.`,
          ipOrigem,
        },
        conn
      );
      return Number(existing.id);
    }

    // Cálculo inteiramente no servidor com base no preco_contratado
    const breakdown = calculateFeeBreakdown(booking.preco_contratado, env.PLATFORM_FEE_PERCENT);
    const init = provider.initiatePayment({
      agendamentoId,
      valorTotal: breakdown.valorTotal,
      meioPagamento,
    });

    const newId = await paymentRepo.insertPayment(conn, {
      agendamentoId,
      valorTotal: breakdown.valorTotal,
      taxaPlataforma: breakdown.taxaPlataforma,
      valorLiquido: breakdown.valorLiquido,
      percentualTaxa: breakdown.percentualTaxa,
      meioPagamento,
      provedor: init.provedor,
      transacaoExternaId: init.transacaoExternaId,
    });

    await logAudit(
      {
        responsavelId: authUser.id,
        entidade: 'PAGAMENTO',
        entidadeId: newId,
        acao: 'PAGAMENTO_DEMO_CRIADO',
        detalhes: `Pagamento demonstrativo #${newId} (${meioPagamento}) de R$ ${breakdown.valorTotal} aguardando evento do provedor.`,
        ipOrigem,
      },
      conn
    );

    return newId;
  });

  return paymentRepo.findPaymentById(paymentId);
}

export async function simulatePaymentEvent(
  authUser: AuthUser,
  paymentId: number,
  evento: PaymentEventAction,
  eventoIdempotencia?: string,
  ipOrigem?: string
) {
  const provider = getPaymentProvider();

  const updated = await withTransaction(async (conn) => {
    const payment = await paymentRepo.findPaymentById(paymentId, conn);
    if (!payment) throw Errors.notFound('Pagamento não encontrado.');

    const booking = await bookingRepo.findBookingById(Number(payment.agendamento_id), conn);
    if (!booking) throw Errors.notFound('Agendamento vinculado não encontrado.');
    assertBookingAccessRN05(authUser, booking);

    // Tratamento idempotente
    if (eventoIdempotencia && payment.evento_idempotencia === eventoIdempotencia) {
      return { idempotentReplay: true, payment };
    }

    const result = provider.processEvent(payment.status as StatusPagamento, evento);

    await conn.execute(
      `UPDATE pagamentos
          SET status = $1,
              confirmado_em = $2,
              evento_idempotencia = $3
        WHERE id = $4`,
      [
        result.proximoStatus,
        result.confirmadoEm ? formatSqlDateTime(result.confirmadoEm) : payment.confirmado_em,
        eventoIdempotencia ?? `${evento}-${Date.now()}`,
        paymentId,
      ]
    );

    await logAudit(
      {
        responsavelId: authUser.id,
        entidade: 'PAGAMENTO',
        entidadeId: paymentId,
        acao: `PAGAMENTO_DEMO_${result.proximoStatus}`,
        detalhes: `${result.detalheEvento} (Transação ${payment.transacao_externa_id}).`,
        ipOrigem,
      },
      conn
    );

    const fresh = await paymentRepo.findPaymentById(paymentId, conn);
    return { idempotentReplay: false, payment: fresh };
  });

  return updated;
}

export async function listMyPayments(authUser: AuthUser, status?: string) {
  if (authUser.perfil === 'ADMIN') {
    const items = await paymentRepo.listPayments({ status });
    return { items, resumo: null, demo_mode: env.DEMO_MODE, percentual_taxa: env.PLATFORM_FEE_PERCENT };
  }
  if (authUser.perfil === 'CANDIDATO' && authUser.candidatoId) {
    const items = await paymentRepo.listPayments({ candidatoId: authUser.candidatoId, status });
    return { items, resumo: null, demo_mode: env.DEMO_MODE, percentual_taxa: env.PLATFORM_FEE_PERCENT };
  }
  if (authUser.perfil === 'INSTRUTOR' && authUser.instrutorId) {
    const [items, resumo] = await Promise.all([
      paymentRepo.listPayments({ instrutorId: authUser.instrutorId, status }),
      paymentRepo.getInstructorFinancialSummary(authUser.instrutorId),
    ]);
    return {
      items,
      resumo: {
        receita_bruta: Number(resumo.receita_bruta),
        total_taxas: Number(resumo.total_taxas),
        valor_liquido: Number(resumo.valor_liquido),
        total_pendente: Number(resumo.total_pendente),
        qtd_confirmados: Number(resumo.qtd_confirmados),
        qtd_pendentes: Number(resumo.qtd_pendentes),
        qtd_recusados: Number(resumo.qtd_recusados),
      },
      demo_mode: env.DEMO_MODE,
      percentual_taxa: env.PLATFORM_FEE_PERCENT,
    };
  }
  return { items: [], resumo: null, demo_mode: env.DEMO_MODE, percentual_taxa: env.PLATFORM_FEE_PERCENT };
}
