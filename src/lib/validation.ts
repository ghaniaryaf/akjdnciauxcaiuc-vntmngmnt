import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email({ message: 'Email tidak valid' }),
  password: z.string().min(6, { message: 'Minimal 6 karakter' }),
});

export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  fullName: z.string().min(1),
  referralCode: z.string().optional(),
  role: z.enum(['CUSTOMER', 'ORGANIZER']),
  phoneNumber: z.string().optional(),
});

export const eventSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  category: z.string(),
  location: z.string(),
  address: z.string(),
  startDate: z.string(), // bisa pakai z.coerce.date() kalau pakai Date object
  endDate: z.string(),
  availableSeats: z.number().int().min(1),
  basePrice: z.number().min(0),
});

export const reviewSchema = z.object({
  rating: z.number().min(1).max(5),
  comment: z.string().optional(),
  transactionId: z.string(),
});

export const voucherSchema = z.object({
  code: z.string().min(3),
  discountType: z.enum(['PERCENTAGE', 'FIXED']),
  discountValue: z.number().min(1),
  maxUsage: z.number().int().min(1),
  minPurchaseAmount: z.number().min(0).optional(),
  startDate: z.string(),
  endDate: z.string(),
});