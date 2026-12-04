import { z } from 'zod';

export const createEnquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  company: z.string().trim().max(150).optional().default(''),
  projectType: z.string().trim().min(2).max(100),
  budget: z.string().trim().max(100).optional().default(''),
  timeline: z.string().trim().max(100).optional().default(''),
  description: z.string().trim().min(20).max(5000),
  turnstileToken: z.string().trim().min(1).max(5000),
});

export type CreateEnquiryInput = z.infer<typeof createEnquirySchema>;
