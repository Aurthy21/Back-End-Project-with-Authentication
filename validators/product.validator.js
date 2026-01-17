import { z } from 'zod';

export const productSchema = z.object({
  name: z.string().min(3).max(100),
  price: z.number().positive(),
  description: z.string().max(500).optional(),
  category: z.string().optional(),
  stock: z.number().int().min(0),
  isAvailable: z.boolean().optional(),
  // Ekhane string array validation add kora hoyeche
  images: z.array(z.string().url("Invalid image URL")).optional() 
});

export const updateProductSchema = productSchema.partial();