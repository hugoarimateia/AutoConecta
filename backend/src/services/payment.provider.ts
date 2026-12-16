import crypto from 'crypto';
import { env } from '../config/env';
import { MeioPagamento, StatusPagamento } from '../config/constants';
import { Errors } from '../utils/errors';

export type PaymentEventAction = 'CONFIRMAR' | 'RECUSAR' | 'CANCELAR' | 'ESTORNAR';

export interface PaymentInitRequest {
  agendamentoId: number;
  valorTotal: string;
  meioPagamento: MeioPagamento;
}

export interface PaymentInitResponse {
  provedor: string;
  transacaoExternaId: string;
  statusInicial: StatusPagamento;
  demonstrativo: boolean;
}

export interface PaymentEventResult {
  proximoStatus: StatusPagamento;
  confirmadoEm: Date | null;
  detalheEvento: string;
}

/**
 * Interface de abstração de provedor de pagamentos para evolução futura (gateway real).
 */
export interface PaymentProvider {
  readonly name: string;
  initiatePayment(req: PaymentInitRequest): PaymentInitResponse;
  processEvent(currentStatus: StatusPagamento, action: PaymentEventAction): PaymentEventResult;
}

/**
 * Provedor local exclusivamente demonstrativo (ativo somente quando DEMO_MODE=true).
 */
export class MockPaymentProvider implements PaymentProvider {
  public readonly name = 'MockPaymentProvider';

  private ensureDemoEnabled(): void {
    if (!env.DEMO_MODE) {
      throw Errors.forbidden(
        'Provedor demonstrativo desabilitado fora do ambiente acadêmico (DEMO_MODE=false).'
      );
    }
  }

  public initiatePayment(req: PaymentInitRequest): PaymentInitResponse {
    this.ensureDemoEnabled();
    const randomPart = crypto.randomBytes(4).toString('hex').toUpperCase();
    return {
      provedor: this.name,
      transacaoExternaId: `MOCK-${req.agendamentoId}-${Date.now()}-${randomPart}`,
      statusInicial: 'AGUARDANDO_CONFIRMACAO',
      demonstrativo: true,
    };
  }

  public processEvent(
    currentStatus: StatusPagamento,
    action: PaymentEventAction
  ): PaymentEventResult {
    this.ensureDemoEnabled();

    if (action === 'CONFIRMAR') {
      if (currentStatus !== 'AGUARDANDO_CONFIRMACAO') {
        throw Errors.conflict(
          `RN04: Não é possível confirmar pagamento em estado ${currentStatus}.`
        );
      }
      return {
        proximoStatus: 'CONFIRMADO',
        confirmadoEm: new Date(),
        detalheEvento: 'Evento simulado CONFIRMAR processado pelo MockPaymentProvider.',
      };
    }

    if (action === 'RECUSAR') {
      if (currentStatus !== 'AGUARDANDO_CONFIRMACAO') {
        throw Errors.conflict(`Não é possível recusar pagamento em estado ${currentStatus}.`);
      }
      return {
        proximoStatus: 'RECUSADO',
        confirmadoEm: null,
        detalheEvento: 'Evento simulado RECUSAR processado pelo MockPaymentProvider.',
      };
    }

    if (action === 'CANCELAR') {
      if (currentStatus !== 'AGUARDANDO_CONFIRMACAO') {
        throw Errors.conflict(`Não é possível cancelar pagamento em estado ${currentStatus}.`);
      }
      return {
        proximoStatus: 'CANCELADO',
        confirmadoEm: null,
        detalheEvento: 'Evento simulado CANCELAR processado pelo MockPaymentProvider.',
      };
    }

    if (action === 'ESTORNAR') {
      if (currentStatus !== 'CONFIRMADO') {
        throw Errors.conflict('Apenas pagamentos confirmados podem ser estornados.');
      }
      return {
        proximoStatus: 'ESTORNADO',
        confirmadoEm: null,
        detalheEvento: 'Evento simulado ESTORNAR processado pelo MockPaymentProvider.',
      };
    }

    throw Errors.badRequest('Evento de pagamento não suportado.');
  }
}

export function getPaymentProvider(): PaymentProvider {
  if (env.DEMO_MODE) {
    return new MockPaymentProvider();
  }
  throw Errors.forbidden(
    'Nenhum provedor de pagamento real está configurado neste ambiente.'
  );
}
