import { Router } from 'express';
import { isEmailConfigured } from '../services/emailService.js';
import { isSupabaseConfigured } from '../services/supabaseService.js';
import { isTurnstileConfigured } from '../services/turnstileService.js';

export const readinessRoutes = Router();

readinessRoutes.get('/ready', (_request, response) => {
  const checks = {
    supabase: isSupabaseConfigured,
    email: isEmailConfigured,
    turnstile: isTurnstileConfigured,
  };

  response.status(Object.values(checks).every(Boolean) ? 200 : 503).json({
    status: Object.values(checks).every(Boolean) ? 'ready' : 'degraded',
    checks,
  });
});
