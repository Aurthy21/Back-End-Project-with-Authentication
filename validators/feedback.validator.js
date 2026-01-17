import { z } from 'zod';

export const feedbackSchema = z.object({
  message: z.string().min(5).max(500),
  rating: z.number().int().min(1).max(5).optional()
});
