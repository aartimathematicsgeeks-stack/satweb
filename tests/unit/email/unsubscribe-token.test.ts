import { createHmac } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import {
  signUnsubscribeToken,
  unsubscribeKey,
  verifyUnsubscribeToken,
} from '@/server/email/unsubscribe-token';

const key = unsubscribeKey({ STUDENT_TOKEN_SECRET: 'x'.repeat(48) });
const userId = '019a1b2c-3d4e-7f00-8a00-0123456789ab';

describe('unsubscribe tokens', () => {
  it('round-trips user and kind', () => {
    const token = signUnsubscribeToken({ userId, kind: 'weekly' }, key);
    expect(verifyUnsubscribeToken(token, key)).toEqual({ userId, kind: 'weekly' });
    expect(token).toMatch(/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/); // URL-safe
  });

  it('rejects tampered, foreign-key and malformed tokens', () => {
    const token = signUnsubscribeToken({ userId, kind: 'achievements' }, key);
    const [body, mac] = token.split('.');
    const forged = Buffer.from(JSON.stringify({ u: userId, k: 'weekly' })).toString('base64url');
    expect(verifyUnsubscribeToken(`${forged}.${mac}`, key)).toBeNull();
    expect(verifyUnsubscribeToken(`${body}.${mac!.slice(0, -2)}xx`, key)).toBeNull();
    const other = unsubscribeKey({ STUDENT_TOKEN_SECRET: 'y'.repeat(48) });
    expect(verifyUnsubscribeToken(token, other)).toBeNull();
    for (const bad of ['', 'abc', 'a.b.c', `${body}.`, '.x'])
      expect(verifyUnsubscribeToken(bad, key)).toBeNull();
  });

  it('rejects well-signed payloads with an unknown kind or non-uuid user', () => {
    const signed = (payload: object) => {
      const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
      return `${body}.${createHmac('sha256', key).update(body).digest('base64url')}`;
    };
    expect(verifyUnsubscribeToken(signed({ u: userId, k: 'weekly' }), key)).not.toBeNull();
    expect(verifyUnsubscribeToken(signed({ u: 'not-a-uuid', k: 'weekly' }), key)).toBeNull();
    expect(verifyUnsubscribeToken(signed({ u: userId, k: 'marketing' }), key)).toBeNull();
  });

  it('EMAIL_SIGNING_SECRET takes precedence over the derived key', () => {
    const a = unsubscribeKey({ STUDENT_TOKEN_SECRET: 's'.repeat(40) });
    const b = unsubscribeKey({
      STUDENT_TOKEN_SECRET: 's'.repeat(40),
      EMAIL_SIGNING_SECRET: 'e'.repeat(40),
    });
    expect(a.equals(b)).toBe(false);
  });
});
