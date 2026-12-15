import { env } from '../config/env.js';

const allowedHostnames = new Set(
  env.TURNSTILE_ALLOWED_HOSTNAMES
    .split(',')
    .map((hostname) => hostname.trim().toLowerCase())
    .filter(Boolean),
);

export const isTurnstileConfigured = Boolean(env.TURNSTILE_SECRET_KEY && allowedHostnames.size > 0);

export async function verifyTurnstileToken(token: string, remoteIp: string | undefined, expectedAction: string) {
  if (!env.TURNSTILE_SECRET_KEY || allowedHostnames.size === 0) {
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
    action?: string;
  };

  const hostnameAllowed = result.hostname ? allowedHostnames.has(result.hostname.toLowerCase()) : false;
  const actionMatches = result.action === expectedAction;

  return {
    success: result.success && actionMatches && hostnameAllowed,
    reason: !result.success
      ? (result['error-codes']?.[0] ?? 'TURNSTILE_FAILED')
      : !actionMatches
        ? 'INVALID_ACTION'
        : !hostnameAllowed
          ? 'INVALID_HOSTNAME'
          : undefined,
  };
}
