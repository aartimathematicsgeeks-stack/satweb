import { randomUUID } from 'node:crypto';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createTestApp, supabaseToken, type TestApp } from './harness';

describe('Authentication & authorization foundation', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(() => t.reset());

  it('health is public', async () => {
    const res = await t.call('GET', '/api/v1/health').expect(200);
    expect(res.body.status).toBe('ok');
    expect(res.headers.get('x-request-id')).toBeTruthy();
  });

  it('rejects requests without a token', async () => {
    const res = await t.call('GET', '/api/v1/students').expect(401);
    expect(res.body.error.code).toBe('UNAUTHENTICATED');
    expect(res.body.error.requestId).toBe(res.headers.get('x-request-id'));
  });

  it('rejects forged tokens', async () => {
    await t.call('GET', '/api/v1/students', { token: 'not.a.jwt' }).expect(401);
  });

  it('requires onboarding for a Supabase user without a profile', async () => {
    const token = await supabaseToken(randomUUID(), 'new@example.test');
    const res = await t.call('GET', '/api/v1/students', { token });
    expect(res.status).toBe(403);
    expect(res.body.error.code).toBe('ONBOARDING_REQUIRED');
  });

  it('answers 404 with the Nest-compatible message for unknown routes', async () => {
    const missing = await t.call('GET', '/api/v1/nope').expect(404);
    expect(missing.body.error).toMatchObject({
      code: 'NOT_FOUND',
      message: 'Cannot GET /api/v1/nope',
    });
  });

  it('echoes a caller-supplied request id', async () => {
    const res = await t.call('GET', '/api/v1/health', { headers: { 'x-request-id': 'req-123' } });
    expect(res.headers.get('x-request-id')).toBe('req-123');
  });
});
