import { z } from 'zod';

export const createComplaintSchema = z.object({
  agendamento_id: z.coerce.number().int().positive().nullable().optional(),
  motivo: z.string().trim().min(5, 'Informe o motivo (mínimo 5 caracteres).').max(200),
  descricao: z.string().trim().min(10, 'Descreva a ocorrência (mínimo 10 caracteres).').max(2000),
});
