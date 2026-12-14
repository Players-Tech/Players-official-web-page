import { z } from 'zod';

export const projectSchema = z.object({
  id: z.string().trim().min(2).max(100).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().trim().min(2).max(150),
  category: z.string().trim().min(2).max(100),
  status: z.string().trim().min(2).max(100).default('Demonstration Project'),
  shortDesc: z.string().trim().min(20).max(500),
  fullDesc: z.string().trim().min(20).max(5000),
  architecture: z.array(z.string().trim().max(500)).default([]),
  features: z.array(z.string().trim().max(500)).default([]),
  techStack: z.array(z.string().trim().max(100)).default([]),
  visualType: z.enum(['mathgpt', 'opsflow', 'pulsecloud', 'nexus', 'aether']).default('aether'),
  demoLabel: z.string().trim().max(150).optional().default(''),
  repoUrl: z.string().url().optional().or(z.literal('')).default(''),
  liveUrl: z.string().url().optional().or(z.literal('')).default(''),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(false),
  sortOrder: z.number().int().default(0),
});
