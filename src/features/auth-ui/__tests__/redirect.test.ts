import { describe, expect, it } from 'vitest';
import { authRedirect } from '../redirect';
import { friendlyAuthError } from '../errors';

const base = { consentRenewalRequired: false, busy: false };

describe('authRedirect', () => {
  it('lets guests use sign-in pages but not onboarding', () => {
    expect(authRedirect({ ...base, mode: 'guest', pathname: '/login' })).toBeNull();
    expect(authRedirect({ ...base, mode: 'guest', pathname: '/onboarding' })).toBe('/login');
  });
  it('sends signed-in users home, and unfinished accounts to onboarding', () => {
    expect(authRedirect({ ...base, mode: 'parent', pathname: '/login' })).toBe('/parent');
    expect(authRedirect({ ...base, mode: 'staff', pathname: '/register' })).toBe('/admin');
    expect(authRedirect({ ...base, mode: 'onboarding', pathname: '/login' })).toBe('/onboarding');
    expect(authRedirect({ ...base, mode: 'onboarding', pathname: '/onboarding' })).toBeNull();
  });
  it('always shows /invite/<token> (the page handles signed-in visitors itself)', () => {
    for (const mode of ['guest', 'parent', 'staff', 'onboarding'] as const)
      expect(
        authRedirect({ ...base, mode, pathname: '/invite/abcdefghijklmnopqrstuvwx' }),
      ).toBeNull();
    // Other pages are unchanged.
    expect(authRedirect({ ...base, mode: 'parent', pathname: '/register/parent' })).toBe('/parent');
  });
  it('keeps parents who must renew consent on onboarding', () => {
    expect(
      authRedirect({
        ...base,
        mode: 'parent',
        pathname: '/onboarding',
        consentRenewalRequired: true,
      }),
    ).toBeNull();
    expect(authRedirect({ ...base, mode: 'parent', pathname: '/onboarding' })).toBe('/parent');
  });
  it('never redirects mid-flight or away from password reset', () => {
    expect(
      authRedirect({ ...base, mode: 'onboarding', pathname: '/register', busy: true }),
    ).toBeNull();
    expect(authRedirect({ ...base, mode: 'parent', pathname: '/reset-password' })).toBeNull();
  });
});

describe('friendlyAuthError', () => {
  it('maps common Supabase messages', () => {
    expect(friendlyAuthError(new Error('User already registered'))).toMatch(/already exists/);
    expect(friendlyAuthError(new Error('Email not confirmed'))).toMatch(/confirm your email/);
    expect(friendlyAuthError(new Error('Failed to fetch'))).toMatch(/can’t reach/);
    expect(friendlyAuthError(new Error('Something specific'))).toBe('Something specific');
  });
});
