import { z } from 'zod';

export const cartItemSchema = z.object({
  productId: z.string(),
  quantity: z.number().int().min(1)
});

export const addToCartSchema = z.object({
  productId: z.string(),
  quantity: z.number().int().min(1).default(1)
});
