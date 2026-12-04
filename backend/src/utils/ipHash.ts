import { createHash } from 'node:crypto';

export function hashIp(ip: string | undefined) {
  if (!ip) return null;
  return createHash('sha256').update(ip).digest('hex');
}
