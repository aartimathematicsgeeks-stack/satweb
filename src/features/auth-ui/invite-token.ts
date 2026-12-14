'use client';

import type { Session } from '@supabase/supabase-js';

/**
 * The /invite/<token> an invited parent started from, carried to onboarding so the server can
 * accept that invitation (it also matches by email, so losing the token is never fatal):
 * the `?invite=` query, this tab's session storage (Google sign-in), or the sign-up metadata
 * (password sign-up, where the confirmation link may open in another tab).
 */
const KEY = 'satprep.inviteToken';
const TOKEN = /^[A-Za-z0-9_-]{20,64}$/;

export function rememberInviteToken(token: string): void {
  if (!TOKEN.test(token)) return;
  try {
    sessionStorage.setItem(KEY, token);
  } catch {
    // Storage blocked: the server still matches the invitation by email.
  }
}

export function forgetInviteToken(): void {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}

export function inviteTokenFor(session: Session | null): string | undefined {
  const candidates: unknown[] = [];
  try {
    candidates.push(new URLSearchParams(window.location.search).get('invite'));
  } catch {
    // ignore
  }
  try {
    candidates.push(sessionStorage.getItem(KEY));
  } catch {
    // ignore
  }
  candidates.push(session?.user.user_metadata?.invite_token);
  return candidates.find((c): c is string => typeof c === 'string' && TOKEN.test(c));
}
