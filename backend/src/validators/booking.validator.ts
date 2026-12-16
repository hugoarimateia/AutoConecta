import { z } from 'zod';
import { TIPOS_SERVICO } from '../config/constants';

export const createBookingSchema = z.object({
  instrutor_id: z.coerce.number().int().positive('Instrutor inválido.'),
  veiculo_id: z.coerce.number().int().positive().nullable().optional(),
  data_hora: z.string().min(10, 'Informe a data e o horário da aula.'),
  duracao_minutos: z.coerce
    .number()
    .int()
    .refine((v) => v === 60 || v === 90 || v === 120, {
      message: 'Duração permitida: 60, 90 ou 120 minutos.',
    })
    .default(60),
  tipo_servico: z.enum(TIPOS_SERVICO).default('AULA_AVULSA'),
  ponto_encontro: z
    .string()
    .trim()
    .min(5, 'Informe o ponto de encontro (mínimo 5 caracteres).')
    .max(255),
});

export const updateBookingStatusSchema = z.object({
  acao: z.enum(['CONFIRMAR', 'RECUSAR', 'CANCELAR']),
  motivo: z.string().trim().max(500).optional(),
});

export const proposeRescheduleSchema = z.object({
  nova_data_hora: z.string().min(10, 'Informe a nova data e horário propostos.'),
  motivo: z.string().trim().min(3, 'Informe o motivo do reagendamento.').max(500),
});

export const respondRescheduleSchema = z.object({
  decisao: z.enum(['ACEITAR', 'RECUSAR']),
  motivo: z.string().trim().max(500).optional(),
});

export const startLessonSchema = z.object({
  hora_inicio_real: z.string().optional(),
});

export const completeLessonSchema = z.object({
  hora_inicio_real: z.string().min(10, 'Informe o horário inicial real da aula.').optional(),
  hora_fim_real: z.string().min(10, 'Informe o horário final real da aula.'),
  exercicios: z
    .string()
    .trim()
    .min(10, 'Descreva os exercícios realizados (mínimo 10 caracteres).')
    .max(2000),
  pontos_melhoria: z
    .string()
    .trim()
    .min(5, 'Informe os pontos de melhoria (mínimo 5 caracteres).')
    .max(2000),
  observacoes: z.string().trim().max(1000).optional(),
});
