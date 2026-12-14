import { createHmac, timingSafeEqual } from 'node:crypto';
import type { UnsubscribeKind } from './templates';

export interface UnsubscribePayload {
  /** User id; for kind `leads` the lead id. */
  userId: string;
  kind: UnsubscribeKind;
}

const KINDS: readonly UnsubscribeKind[] = ['achievements', 'weekly', 'leads'];
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * The HMAC key for unsubscribe links: EMAIL_SIGNING_SECRET when set, else a key derived from
 * STUDENT_TOKEN_SECRET (domain-separated, so a token of one kind can never verify as the other).
 */
export function unsubscribeKey(env: {
  EMAIL_SIGNING_SECRET?: string;
  STUDENT_TOKEN_SECRET: string;
}): Buffer {
  const base = env.EMAIL_SIGNING_SECRET ?? env.STUDENT_TOKEN_SECRET;
  return createHmac('sha256', base).update('satprep:email-unsubscribe:v1').digest();
}

function sign(body: string, key: Buffer): string {
  return createHmac('sha256', key).update(body).digest('base64url');
}

/**
 * `<base64url(JSON {u,k})>.<base64url(HMAC-SHA256)>`. No expiry on purpose: unsubscribe links in
 * old emails must keep working. The token only lets its holder turn one email type off (or on
 * from Settings), so the blast radius of a leaked link is tiny.
 */
export function signUnsubscribeToken(payload: UnsubscribePayload, key: Buffer): string {
  const body = Buffer.from(JSON.stringify({ u: payload.userId, k: payload.kind })).toString(
    'base64url',
  );
  return `${body}.${sign(body, key)}`;
}

/** Returns the payload, or null for anything malformed or tampered with. */
export function verifyUnsubscribeToken(token: string, key: Buffer): UnsubscribePayload | null {
  if (typeof token !== 'string' || token.length > 512) return null;
  const [body, mac, extra] = token.split('.');
  if (!body || !mac || extra !== undefined) return null;
  const expected = Buffer.from(sign(body, key));
  const given = Buffer.from(mac);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  try {
    const data = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as {
      u?: unknown;
      k?: unknown;
    };
    if (typeof data.u !== 'string' || !UUID.test(data.u)) return null;
    if (!KINDS.includes(data.k as UnsubscribeKind)) return null;
    return { userId: data.u.toLowerCase(), kind: data.k as UnsubscribeKind };
  } catch {
    return null;
  }
}
