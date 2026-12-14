import { beforeEach, describe, expect, it } from 'vitest';
import { z } from 'zod';
import { Permission, RoleCode, UserStatus } from '@/shared/constants';
import type { AuthMode } from '@/server/auth/authenticate';
import type { Principal } from '@/server/auth/principal';
import { Prisma } from '@/server/db/prisma';
import { Errors } from '@/server/http/errors';
import { InMemoryRateLimiter } from '@/server/http/ratelimit';
import { Router } from '@/server/http/router';
import { patchOf } from '@/server/http/validation';

const parent: Principal = {
  type: 'USER',
  userId: 'u1',
  email: 'p@example.test',
  roles: [RoleCode.PARENT],
  permissions: new Set(),
  status: UserStatus.ACTIVE,
  parentProfileId: 'pp1',
  provisioned: true,
};

const ID = '0195f2a4-8c1e-7d3a-9b2f-4e5d6c7b8a90';
const schema = z.object({ name: z.string().min(1), active: z.boolean().default(true) });

function setup() {
  const calls: { auth: AuthMode; permissions?: readonly Permission[] }[] = [];
  const rateLimiter = new InMemoryRateLimiter();
  const r = new Router(() => ({
    authorize: async (authorization, req) => {
      calls.push(req);
      if (req.auth === 'public') return undefined;
      if (authorization !== 'Bearer good') throw Errors.unauthenticated();
      return parent;
    },
    rateLimiter,
    defaultRateLimiter: new InMemoryRateLimiter(),
  }));
  r.get('/things', { auth: 'public' }, ({ query }) => ({ query }));
  r.get('/things/:id', { auth: 'user', params: { id: 'uuid' } }, ({ params, principal }) => ({
    id: params.id,
    user: principal.userId,
  }));
  r.get('/kids/:id', { auth: 'user', params: { id: { notFound: 'Student' } } }, ({ params }) => ({
    id: params.id,
  }));
  r.post('/things', { auth: 'user', body: schema }, ({ body }) => body);
  r.post('/things/action', { auth: 'user', status: 200 }, () => ({ ok: true }));
  r.patch('/things/:id', { auth: 'user', body: patchOf(schema) }, ({ body }) => body);
  r.delete('/things/:id', { auth: 'user', status: 204 }, () => undefined);
  r.get('/limited', { auth: 'public', rateLimit: { key: 'l', limit: 2, windowSec: 60 } }, () => 1);
  r.get(
    '/csv',
    { auth: 'public' },
    () => new Response('a,b', { headers: { 'content-type': 'text/csv' } }),
  );
  r.get('/dup', { auth: 'public' }, () => {
    throw new Prisma.PrismaClientKnownRequestError('dup', {
      code: 'P2002',
      clientVersion: 'test',
      meta: { target: ['code'] },
    });
  });
  r.get('/boom', { auth: 'public' }, () => {
    throw new Error('secret internals');
  });
  return { r, calls };
}

async function send(r: Router, method: string, path: string, init: RequestInit = {}) {
  const res = await r.handle(new Request(`http://localhost/api/v1${path}`, { method, ...init }));
  const text = await res.text();
  return {
    status: res.status,
    headers: res.headers,
    body: text ? JSON.parse(text) : undefined,
    text,
  };
}
const auth = { authorization: 'Bearer good', 'content-type': 'application/json' };

describe('Router', () => {
  let r: Router;
  let calls: ReturnType<typeof setup>['calls'];
  beforeEach(() => ({ r, calls } = setup()));

  it('parses query strings (repeated keys become arrays) on public routes', async () => {
    const res = await send(r, 'GET', '/things?a=1&b=2&b=3');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ query: { a: '1', b: ['2', '3'] } });
    expect(calls[0]).toEqual({ auth: 'public', permissions: undefined });
    expect(res.headers.get('x-request-id')).toBeTruthy();
  });

  it('defaults like Nest: POST 201, explicit status, 204 without body', async () => {
    expect((await send(r, 'POST', '/things', { headers: auth, body: '{"name":"x"}' })).status).toBe(
      201,
    );
    expect((await send(r, 'POST', '/things/action', { headers: auth })).status).toBe(200);
    const del = await send(r, 'DELETE', `/things/${ID}`, { headers: auth });
    expect(del.status).toBe(204);
    expect(del.text).toBe('');
  });

  it('validates bodies with field details and applies defaults', async () => {
    const ok = await send(r, 'POST', '/things', { headers: auth, body: '{"name":"x"}' });
    expect(ok.body).toEqual({ name: 'x', active: true });
    const bad = await send(r, 'POST', '/things', { headers: auth, body: '{}' });
    expect(bad.status).toBe(400);
    expect(bad.body.error).toMatchObject({
      code: 'VALIDATION_FAILED',
      message: 'Some fields are invalid',
      details: [{ path: 'name' }],
    });
    const malformed = await send(r, 'POST', '/things', { headers: auth, body: '{nope' });
    expect(malformed.status).toBe(400);
  });

  it('PATCH via patchOf keeps only the keys sent (no defaults re-applied)', async () => {
    const res = await send(r, 'PATCH', `/things/${ID}`, { headers: auth, body: '{"name":"y"}' });
    expect(res.body).toEqual({ name: 'y' });
  });

  it('checks uuid params (400) and notFound params (404, lower-cased)', async () => {
    const bad = await send(r, 'GET', '/things/nope', { headers: auth });
    expect(bad.status).toBe(400);
    expect(bad.body.error.message).toBe('Validation failed (uuid is expected)');
    const ok = await send(r, 'GET', `/things/${ID}`, { headers: auth });
    expect(ok.body).toEqual({ id: ID, user: 'u1' });
    const nf = await send(r, 'GET', '/kids/nope', { headers: auth });
    expect(nf.status).toBe(404);
    expect(nf.body.error.message).toBe('Student not found');
    expect((await send(r, 'GET', `/kids/${ID.toUpperCase()}`, { headers: auth })).body.id).toBe(ID);
  });

  it('authenticates before validating input', async () => {
    const res = await send(r, 'POST', '/things', { body: '{}' });
    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('UNAUTHENTICATED');
  });

  it('rate limits per key and IP with Retry-After', async () => {
    const h = { 'x-forwarded-for': '198.51.100.1, 10.0.0.1' };
    expect((await send(r, 'GET', '/limited', { headers: h })).status).toBe(200);
    expect((await send(r, 'GET', '/limited', { headers: h })).status).toBe(200);
    const res = await send(r, 'GET', '/limited', { headers: h });
    expect(res.status).toBe(429);
    expect(res.body.error).toMatchObject({ code: 'RATE_LIMITED' });
    expect(Number(res.headers.get('retry-after'))).toBeGreaterThan(0);
    expect(
      (await send(r, 'GET', '/limited', { headers: { 'x-real-ip': '198.51.100.2' } })).status,
    ).toBe(200);
  });

  it('passes Response results through', async () => {
    const raw = await r.handle(new Request('http://localhost/api/v1/csv'));
    expect(raw.headers.get('content-type')).toBe('text/csv');
    expect(raw.headers.get('x-request-id')).toBeTruthy();
    expect(await raw.text()).toBe('a,b');
  });

  it('maps Prisma P2002 to 409 and hides internal errors', async () => {
    const dup = await send(r, 'GET', '/dup');
    expect(dup.status).toBe(409);
    expect(dup.body.error).toMatchObject({ code: 'CONFLICT', details: { target: ['code'] } });
    const boom = await send(r, 'GET', '/boom');
    expect(boom.status).toBe(500);
    expect(boom.body.error).toMatchObject({
      code: 'INTERNAL',
      message: 'Something went wrong. Please try again.',
    });
    expect(JSON.stringify(boom.body)).not.toContain('secret');
  });

  it('answers 404 for unknown routes', async () => {
    const missing = await send(r, 'POST', '/nothing');
    expect(missing.status).toBe(404);
    expect(missing.body.error.message).toBe('Cannot POST /api/v1/nothing');
    expect((await send(r, 'GET', `/things/${ID}`, { headers: auth })).status).toBe(200);
  });

  it('rejects duplicate registrations', () => {
    expect(() => r.get('/things', { auth: 'public' }, () => 1)).toThrow(/Duplicate route/);
  });
});
