import { z } from 'zod';

export const createReviewSchema = z.object({
  nota: z.coerce.number().int().min(1, 'Nota mínima é 1.').max(5, 'Nota máxima é 5.'),
  comentario: z.string().trim().max(1000).optional().default(''),
});
