import { z } from 'zod';
import { CATEGORIAS_CNH, OBJETIVOS_CANDIDATO } from '../config/constants';

export const registerSchema = z
  .object({
    nome: z.string().trim().min(3, 'Nome deve ter pelo menos 3 caracteres.').max(120),
    email: z.string().trim().toLowerCase().email('E-mail inválido.').max(160),
    telefone: z.string().trim().min(8, 'Telefone inválido.').max(30),
    municipio: z.string().trim().min(2, 'Informe o município.').max(100),
    uf: z
      .string()
      .trim()
      .toUpperCase()
      .regex(/^[A-Z]{2}$/, 'UF deve conter 2 letras (ex.: PB).'),
    perfil: z.enum(['CANDIDATO', 'INSTRUTOR'], {
      error: 'O cadastro público permite apenas CANDIDATO ou INSTRUTOR.',
    }),
    senha: z
      .string()
      .min(8, 'A senha deve conter pelo menos 8 caracteres.')
      .max(100),
    confirmarSenha: z.string(),
    // Campos específicos de candidato
    objetivo: z.enum(OBJETIVOS_CANDIDATO).optional(),
    categoria: z.enum(CATEGORIAS_CNH).optional(),
    // Campos específicos de instrutor
    preco_hora: z.coerce.number().min(20).max(1000).optional(),
    regiao_atuacao: z.string().trim().max(160).optional(),
    autorizacao_numero: z.string().trim().max(80).optional(),
    autorizacao_validade: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, 'Data de validade deve estar no formato AAAA-MM-DD.')
      .optional()
      .or(z.literal('')),
    bio: z.string().trim().max(1000).optional(),
    aceitaTermos: z.boolean().refine((v) => v === true, {
      message: 'É necessário aceitar os termos demonstrativos de uso e privacidade.',
    }),
  })
  .refine((data) => data.senha === data.confirmarSenha, {
    path: ['confirmarSenha'],
    message: 'A confirmação de senha não confere.',
  });

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Informe um e-mail válido.'),
  senha: z.string().min(1, 'Informe sua senha.'),
});
