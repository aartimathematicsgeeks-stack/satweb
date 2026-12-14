'use client';

import { useEffect } from 'react';
import type { Session } from '@supabase/supabase-js';
import type { QueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { supabase } from '@/lib/supabase';
import { useSession } from '@/store/session';

/** Loads /me for the current Supabase session (null when signed out). */
export async function refreshMe() {
  const { session, setMe } = useSession.getState();
  if (!session) {
    setMe(null);
    return null;
  }
  try {
    const me = await api.account.me();
    setMe(me);
    return me;
  } catch {
    setMe(null);
    return null;
  }
}

/** Restores persisted sessions once on the client and keeps the store in sync with Supabase. */
export function useAuthBootstrap() {
  useEffect(() => {
    let cancelled = false;
    const store = useSession.getState();
    (async () => {
      store.restoreStudent();
      const { data } = await supabase.auth.getSession();
      if (cancelled) return;
      store.setSession(data.session);
      if (data.session) await refreshMe();
      store.setReady();
    })();
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      useSession.getState().setSession(session);
      if (event === 'SIGNED_IN' || event === 'USER_UPDATED') void refreshMe();
      if (event === 'SIGNED_OUT') useSession.getState().setMe(null);
    });
    return () => {
      cancelled = true;
      sub.subscription.unsubscribe();
    };
  }, []);
}

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim().toLowerCase(),
    password,
  });
  if (error)
    throw new Error(
      error.message === 'Invalid login credentials'
        ? 'That email and password don’t match.'
        : error.message,
    );
  useSession.getState().setSession(data.session);
  return refreshMe();
}

export async function signOut(queryClient?: QueryClient) {
  await supabase.auth.signOut();
  queryClient?.clear();
  useSession.getState().clear();
}

/** Parent gate: re-verifies the parent's password before leaving a child's profile. */
export async function verifyParentPassword(password: string): Promise<boolean> {
  const email = useSession.getState().me?.user.email;
  if (!email) return false;
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.session) return false;
  useSession.getState().setSession(data.session);
  return true;
}

/** Whether the signed-in parent can be verified with a password (has an email identity). */
export function hasPasswordLogin(session: Session | null): boolean {
  const providers = session?.user.app_metadata?.providers;
  if (!Array.isArray(providers)) return session?.user.app_metadata?.provider === 'email';
  return providers.includes('email');
}

/** Whether the signed-in parent has a linked Google identity. */
export function hasGoogleLogin(session: Session | null): boolean {
  const providers = session?.user.app_metadata?.providers;
  return Array.isArray(providers)
    ? providers.includes('google')
    : session?.user.app_metadata?.provider === 'google';
}

/** Signs in (or signs up) with a Google ID token from the Google Identity Services button. */
export async function signInWithGoogle(token: string, nonce: string) {
  const { data, error } = await supabase.auth.signInWithIdToken({
    provider: 'google',
    token,
    nonce,
  });
  if (error) throw error;
  useSession.getState().setSession(data.session);
  return refreshMe();
}

/** Email in a Google ID token (read only to refuse the wrong account; Supabase verifies it). */
export function googleTokenEmail(token: string): string | null {
  try {
    const payload = token.split('.')[1] ?? '';
    const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    const email = (JSON.parse(json) as { email?: unknown }).email;
    return typeof email === 'string' ? email.toLowerCase() : null;
  } catch {
    return null;
  }
}

/**
 * Parent gate for Google-only parents (no password to check). Refuses another Google account
 * before touching the session; otherwise Supabase verifies the token and must return the same
 * user. Anything else signs out entirely so the child never lands in a parent account.
 */
export async function verifyParentWithGoogle(token: string, nonce: string): Promise<boolean> {
  const { session, me } = useSession.getState();
  const parentEmail = me?.user.email?.toLowerCase();
  if (!session || !parentEmail || googleTokenEmail(token) !== parentEmail) return false;
  const { data, error } = await supabase.auth.signInWithIdToken({
    provider: 'google',
    token,
    nonce,
  });
  if (error || !data.session) return false;
  if (data.session.user.id !== session.user.id) {
    await signOut();
    return false;
  }
  useSession.getState().setSession(data.session);
  return true;
}

/** Thrown when the chosen Google account isn't the address an invitation was sent to. */
export class WrongGoogleAccountError extends Error {
  constructor(readonly expectedEmail: string) {
    super(
      `Please choose the Google account for ${expectedEmail}, the address this invitation was sent to.`,
    );
    this.name = 'WrongGoogleAccountError';
  }
}

/**
 * Google sign-in from an invitation (/invite/<token>). The token's email is checked BEFORE it
 * reaches Supabase, so another Google account never creates (or signs in to) a second account.
 * Supabase still verifies the token itself; the email read here only decides whether to ask.
 */
export async function signInWithGoogleAs(token: string, nonce: string, expectedEmail: string) {
  const expected = expectedEmail.trim().toLowerCase();
  if (googleTokenEmail(token) !== expected) throw new WrongGoogleAccountError(expected);
  return signInWithGoogle(token, nonce);
}
