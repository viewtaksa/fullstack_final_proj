import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Invalid email address'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z
  .object({
    username: z
      .string()
      .min(1, 'Username is required')
      .min(3, 'Username must be at least 3 characters')
      .max(30, 'Username must not exceed 30 characters'),
    email: z
      .string()
      .min(1, 'Email is required')
      .email('Invalid email address'),
    password: z
      .string()
      .min(1, 'Password is required')
      .min(6, 'Password must be at least 6 characters'),
    passwordConfirm: z
      .string()
      .min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.passwordConfirm, {
    message: 'Passwords do not match',
    path: ['passwordConfirm'],
  });

export const commentSchema = z.object({
  content: z
    .string()
    .min(1, 'Comment cannot be empty')
    .max(1000, 'Comment must not exceed 1000 characters'),
});

export const cardSchema = z.object({
  name: z.string().min(1, 'Card name is required'),
  arcana: z.enum(['Major', 'Minor']),
  suit: z.enum(['Wands', 'Cups', 'Swords', 'Pentacles', 'None']),
  number: z.number().int(),
  meaning: z.object({
    upright: z.string().min(1, 'Upright meaning is required'),
    reversed: z.string().min(1, 'Reversed meaning is required'),
  }),
  description: z.string().min(1, 'Description is required'),
});
