import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { createApp } from '../src/app.js';

const app = createApp();
const server = app.listen(0);

try {
  await new Promise<void>((resolve, reject) => {
    server.once('listening', resolve);
    server.once('error', reject);
  });

  const address = server.address() as AddressInfo;
  const baseUrl = `http://127.0.0.1:${address.port}`;

  const healthResponse = await fetch(`${baseUrl}/api/health`);
  assert.equal(healthResponse.status, 200);
  const health = await healthResponse.json() as { status: string; service: string };
  assert.equal(health.status, 'ok');
  assert.equal(health.service, 'players-api');

  const readinessResponse = await fetch(`${baseUrl}/api/ready`);
  assert.ok(readinessResponse.status === 200 || readinessResponse.status === 503);

  const protectedResponse = await fetch(`${baseUrl}/api/admin/enquiries`);
  assert.equal(protectedResponse.status, 401);
  const protectedBody = await protectedResponse.json() as { error: { code: string } };
  assert.equal(protectedBody.error.code, 'UNAUTHORIZED');

  const missingResponse = await fetch(`${baseUrl}/api/not-found`);
  assert.equal(missingResponse.status, 404);

  console.log('API smoke tests passed');
} finally {
  await new Promise<void>((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  });
}
