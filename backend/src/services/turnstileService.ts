import { env } from '../config/env.js';

export const isTurnstileConfigured = Boolean(env.TURNSTILE_SECRET_KEY);

export async function verifyTurnstileToken(token: string, remoteIp?: string) {
  if (!env.TURNSTILE_SECRET_KEY) {
    return { success: false, reason: 'TURNSTILE_NOT_CONFIGURED' };
  }

  const body = new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: token });
  if (remoteIp) body.set('remoteip', remoteIp);

  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });

  if (!response.ok) return { success: false, reason: 'TURNSTILE_PROVIDER_ERROR' };

  const result = await response.json() as {
    success: boolean;
    'error-codes'?: string[];
    hostname?: string;
  };

  return {
    success: result.success,
    reason: result.success ? undefined : (result['error-codes']?.[0] ?? 'TURNSTILE_FAILED'),
  };
}
