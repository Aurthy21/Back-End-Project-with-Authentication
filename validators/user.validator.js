import { z } from 'zod';

export const userSchema = z.object({
  username: z.string().min(3).max(30),
  name: z.string().min(2),
  email: z.string().email(),
  age: z.number().int().min(13),
  password: z.string().min(6).optional(),
  address: z.object({
    street: z.string().optional(),
    city: z.string().optional(),
    country: z.string().optional()
  }).optional()
});

export const userUpdateSchema = userSchema.partial();