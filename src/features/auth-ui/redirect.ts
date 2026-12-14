import { homeFor, type AppMode } from '@/store/session';

export interface AuthRouteState {
  mode: AppMode;
  pathname: string;
  /** The signed-in parent must re-accept updated terms. */
  consentRenewalRequired: boolean;
  /** An auth form is mid-flight and will navigate itself. */
  busy: boolean;
}

/**
 * Where the (auth) layout should send the visitor, or null to stay. Pure so it can be tested.
 * - /reset-password is always reachable (recovery links create a session).
 * - /invite/<token> is always reachable: the page itself explains what to do when signed in.
 * - /onboarding is for signed-in users who must finish onboarding or renew consent.
 * - Sign-in/up pages are for guests; signed-in users go to their home.
 */
export function authRedirect({
  mode,
  pathname,
  consentRenewalRequired,
  busy,
}: AuthRouteState): string | null {
  if (busy || pathname === '/reset-password' || pathname.startsWith('/invite/')) return null;
  const needsOnboarding = mode === 'onboarding' || (mode === 'parent' && consentRenewalRequired);
  if (pathname === '/onboarding') {
    if (mode === 'guest') return '/login';
    return needsOnboarding ? null : homeFor(mode);
  }
  if (mode === 'guest') return null;
  return needsOnboarding ? '/onboarding' : homeFor(mode);
}
