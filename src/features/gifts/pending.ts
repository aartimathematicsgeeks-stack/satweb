'use client';

import { normalizeGiftCode } from '@/shared/billing/gift';

/**
 * A gift a visitor opened before having (or signing in to) a parent account. Kept on this device
 * so the parent dashboard can offer to claim it straight after sign-up or log-in. The emailed
 * link always works too, so losing this is never fatal.
 */
const KEY = 'satprep.pendingGift';

export function rememberPendingGift(code: string): void {
  const c = normalizeGiftCode(code);
  if (!c) return;
  try {
    localStorage.setItem(KEY, c);
  } catch {
    // Storage blocked: the email link still works.
  }
}

export function pendingGift(): string | null {
  try {
    const v = localStorage.getItem(KEY);
    return v ? normalizeGiftCode(v) : null;
  } catch {
    return null;
  }
}

export function forgetPendingGift(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}
