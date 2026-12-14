import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';

const configDirectory = path.dirname(fileURLToPath(import.meta.url));
const backendDirectory = path.resolve(configDirectory, '../..');
const rootDirectory = path.resolve(backendDirectory, '..');

dotenv.config({ path: path.join(rootDirectory, '.env') });
dotenv.config({ path: path.join(backendDirectory, '.env'), override: true });

process.env.SUPABASE_URL ||= process.env.SUPABASE_URL;
process.env.SUPABASE_SERVICE_ROLE_KEY ||= process.env.SUPABASE_SECRET_KEY;
process.env.RESEND_FROM_EMAIL ||= process.env.EMAIL_FROM || 'PLAYERS <onboarding@resend.dev>';
process.env.CONTACT_NOTIFICATION_EMAIL ||= process.env.EMAIL_TO;
process.env.FRONTEND_ORIGIN ||= process.env.CORS_ORIGINS || process.env.Fontend_URL;

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
  FRONTEND_ORIGIN: z.string().default('http://localhost:5173'),
  SUPABASE_URL: z.string().url().optional().or(z.literal('')),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional().or(z.literal('')),
  RESEND_API_KEY: z.string().optional().or(z.literal('')),
  RESEND_FROM_EMAIL: z.string().optional().or(z.literal('')),
  CONTACT_NOTIFICATION_EMAIL: z.string().email().optional().or(z.literal('')),
  TURNSTILE_SECRET_KEY: z.string().optional().or(z.literal('')),
  TURNSTILE_ALLOWED_HOSTNAMES: z.string().default(''),
});

export const env = envSchema.parse(process.env);
