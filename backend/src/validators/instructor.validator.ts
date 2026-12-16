import { z } from 'zod';
import { TIPOS_CAMBIO } from '../config/constants';

export const updateInstructorProfileSchema = z.object({
  preco_hora: z.coerce.number().min(20, 'Preço mínimo de R$ 20,00.').max(1000).optional(),
  regiao_atuacao: z.string().trim().min(2).max(160).optional(),
  bio: z.string().trim().max(1000).optional(),
  autorizacao_numero: z.string().trim().min(3).max(80).optional(),
  autorizacao_validade: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Informe a data no formato AAAA-MM-DD.')
    .optional(),
  aceita_solicitacoes: z.boolean().optional(),
  atende_sem_veiculo: z.boolean().optional(),
  latitude: z.coerce.number().min(-90).max(90).nullable().optional(),
  longitude: z.coerce.number().min(-180).max(180).nullable().optional(),
});

export const createVehicleSchema = z.object({
  modelo: z.string().trim().min(2, 'Informe o modelo do veículo.').max(120),
  ano: z.coerce
    .number()
    .int()
    .min(1995, 'Ano mínimo 1995.')
    .max(new Date().getFullYear() + 1, 'Ano inválido.'),
  placa: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z]{3}-?[0-9][A-Z0-9][0-9]{2}$/, 'Placa inválida (ex.: ABC1D23 ou ABC-1234).'),
  cambio: z.enum(TIPOS_CAMBIO),
  documento_info: z.string().trim().max(255).optional().or(z.literal('')),
});

export const updateVehicleSchema = createVehicleSchema.partial().extend({
  ativo: z.boolean().optional(),
});

const timeRegex = /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/;

export const createAvailabilitySchema = z
  .object({
    dia_semana: z.coerce.number().int().min(0).max(6),
    hora_inicio: z.string().regex(timeRegex, 'Hora inicial inválida (HH:mm).'),
    hora_fim: z.string().regex(timeRegex, 'Hora final inválida (HH:mm).'),
    regiao_atendimento: z.string().trim().max(160).optional().or(z.literal('')),
  })
  .refine(
    (d) => {
      const [h1, m1] = d.hora_inicio.split(':').map(Number);
      const [h2, m2] = d.hora_fim.split(':').map(Number);
      return h2 * 60 + m2 - (h1 * 60 + m1) >= 60;
    },
    { message: 'A disponibilidade deve ter hora final maior que inicial (mínimo de 60 minutos).' }
  );

export const updateAvailabilitySchema = z.object({
  dia_semana: z.coerce.number().int().min(0).max(6).optional(),
  hora_inicio: z.string().regex(timeRegex, 'Hora inicial inválida (HH:mm).').optional(),
  hora_fim: z.string().regex(timeRegex, 'Hora final inválida (HH:mm).').optional(),
  regiao_atendimento: z.string().trim().max(160).optional().or(z.literal('')),
  ativo: z.boolean().optional(),
});
