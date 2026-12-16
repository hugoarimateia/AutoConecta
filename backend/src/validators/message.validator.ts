import { z } from 'zod';

export const createMessageSchema = z.object({
  conteudo: z
    .string()
    .trim()
    .min(1, 'Digite uma mensagem antes de enviar.')
    .max(1500, 'A mensagem pode ter no máximo 1500 caracteres.'),
});
