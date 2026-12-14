import { createHmac, timingSafeEqual } from 'node:crypto';
import { GIFT_MONTHS, GIFT_THEMES, type GiftTheme } from '@/shared/billing/gift';

/** What the gift-card picture shows. */
export interface GiftCardPicture {
  theme: GiftTheme;
  planName: string;
  months: number;
  to: string;
  from: string;
}

/** Card size on the gift page; the picture is twice that for sharp screens. */
export const GIFT_CARD_SIZE = { width: 400, height: 253 } as const;

/**
 * The HMAC key for gift-card picture links (domain-separated from the unsubscribe key), so only
 * pictures for real gifts can be made: nobody can render a branded card with words of their own.
 */
export function giftCardKey(env: { EMAIL_SIGNING_SECRET?: string; STUDENT_TOKEN_SECRET: string }) {
  const base = env.EMAIL_SIGNING_SECRET ?? env.STUDENT_TOKEN_SECRET;
  return createHmac('sha256', base).update('satprep:gift-card-image:v1').digest();
}

const sign = (body: string, key: Buffer) =>
  createHmac('sha256', key).update(body).digest('base64url').slice(0, 32);

/** `<base64url(JSON)>.<signature>`: everything the picture needs, nothing to look up. */
export function signGiftCard(card: GiftCardPicture, key: Buffer): string {
  const body = Buffer.from(
    JSON.stringify({
      t: card.theme,
      p: card.planName.slice(0, 40),
      m: card.months,
      a: card.to.slice(0, 60),
      b: card.from.slice(0, 80),
    }),
  ).toString('base64url');
  return `${body}.${sign(body, key)}`;
}

/** The card for a valid token, or null. */
export function verifyGiftCard(token: string, key: Buffer): GiftCardPicture | null {
  const [body, sig] = token.split('.');
  if (!body || !sig || token.length > 1200) return null;
  const want = Buffer.from(sign(body, key));
  const got = Buffer.from(sig);
  if (want.length !== got.length || !timingSafeEqual(want, got)) return null;
  try {
    const v = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as Record<
      string,
      unknown
    >;
    if (!(GIFT_THEMES as readonly unknown[]).includes(v.t)) return null;
    if (!(GIFT_MONTHS as readonly unknown[]).includes(v.m)) return null;
    if (typeof v.p !== 'string' || typeof v.a !== 'string' || typeof v.b !== 'string') return null;
    return { theme: v.t as GiftTheme, planName: v.p, months: v.m as number, to: v.a, from: v.b };
  } catch {
    return null;
  }
}

/** Absolute URL of the picture (served by src/app/api/gift-card/[token]/route.tsx). */
export function giftCardImageUrl(webUrl: string, card: GiftCardPicture, key: Buffer): string {
  return `${webUrl.replace(/\/+$/, '')}/api/gift-card/${signGiftCard(card, key)}`;
}
