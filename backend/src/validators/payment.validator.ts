import { z } from 'zod';
import { MEIOS_PAGAMENTO } from '../config/constants';

export const createPaymentSchema = z.object({
  meio_pagamento: z.enum(MEIOS_PAGAMENTO, {
    error: 'Escolha PIX_DEMO, CARTAO_DEMO ou BOLETO_DEMO.',
  }),
});

export const simulatePaymentEventSchema = z.object({
  evento: z.enum(['CONFIRMAR', 'RECUSAR', 'CANCELAR', 'ESTORNAR']),
  evento_idempotencia: z.string().trim().min(3).max(120).optional(),
});
