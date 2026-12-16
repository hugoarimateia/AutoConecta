import { z } from 'zod';
import { CATEGORIAS_CNH, OBJETIVOS_CANDIDATO } from '../config/constants';

export const updateMyProfileSchema = z.object({
  nome: z.string().trim().min(3, 'Nome deve ter pelo menos 3 caracteres.').max(120).optional(),
  telefone: z.string().trim().min(8, 'Telefone inválido.').max(30).optional(),
  municipio: z.string().trim().min(2).max(100).optional(),
  uf: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z]{2}$/, 'UF deve conter 2 letras.')
    .optional(),
  // Campos opcionais do candidato
  objetivo: z.enum(OBJETIVOS_CANDIDATO).optional(),
  categoria: z.enum(CATEGORIAS_CNH).optional(),
});
