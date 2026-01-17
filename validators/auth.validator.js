import { z } from 'zod';

export const registerSchema = z.object({
  username: z.string()
    .min(3, "Username must be at least 3 characters")
    .max(30)
    .regex(/^[a-zA-Z0-9_]+$/, "Only letters, numbers, and underscores allowed"),
  name: z.string()
    .min(1, "Name is required")
    .max(50),
  email: z.string()
    .email("Invalid email format")
    .toLowerCase(),
  password: z.string()
    .min(6, "Password must be at least 6 characters")
    .max(100),
  age: z.number()
    .min(13, "You must be at least 13 years old"),
  role: z.enum(['user', 'admin']).optional()
});

export const loginSchema = z.object({
  identifier: z.string().min(1, "Email or Username is required"),
  password: z.string().min(1, "Password is required")
});