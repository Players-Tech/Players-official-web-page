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
    signal: AbortSignal.timeout(5000),
  });

  if (!response.ok) return { success: false, reason: 'TURNSTILE_PROVIDER_ERROR' };

  const result = await response.json() as {
    success: boolean;
    'error-codes'?: string[];
    hostname?: string;
  };

  const allowedHostnames = env.TURNSTILE_ALLOWED_HOSTNAMES
    .split(',')
    .map((hostname) => hostname.trim().toLowerCase())
    .filter(Boolean);
  const hostnameAllowed = allowedHostnames.length === 0
    || (result.hostname ? allowedHostnames.includes(result.hostname.toLowerCase()) : false);

  return {
    success: result.success && hostnameAllowed,
    reason: result.success && !hostnameAllowed
      ? 'INVALID_HOSTNAME'
      : (result.success ? undefined : (result['error-codes']?.[0] ?? 'TURNSTILE_FAILED')),
  };
}
