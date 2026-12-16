import { z } from 'zod';
import { STATUS_DENUNCIA, STATUS_VALIDACAO } from '../config/constants';

export const validateInstructorSchema = z.object({
  status_validacao: z.enum(STATUS_VALIDACAO),
  justificativa: z
    .string()
    .trim()
    .min(5, 'Informe a justificativa administrativa (mínimo 5 caracteres).')
    .max(1000),
  documentos: z
    .array(
      z.object({
        id: z.coerce.number().int().positive(),
        status: z.enum(STATUS_VALIDACAO),
        observacao_admin: z.string().trim().max(500).optional(),
      })
    )
    .optional(),
});

export const updateComplaintAdminSchema = z.object({
  status: z.enum(STATUS_DENUNCIA),
  justificativa_admin: z
    .string()
    .trim()
    .min(5, 'Informe a justificativa da análise administrativa.')
    .max(1500),
});
