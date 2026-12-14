import { friendlyAuthError } from './errors';

export interface LinkNotice {
  tone: 'success' | 'danger';
  message: string;
}

/**
 * What /login should say after the visitor arrives from an email link. Supabase appends
 * `#error=…&error_description=…` when a link is expired or already used; our sign-up link adds
 * `?confirmed=1`. (A valid link normally signs the parent straight in, and the auth layout moves
 * them on to onboarding before this page shows.) Pure so it can be unit-tested.
 */
export function linkNotice(search: string, hash: string): LinkNotice | null {
  const fragment = new URLSearchParams(hash.replace(/^#/, ''));
  const query = new URLSearchParams(search);
  const error = fragment.get('error_description') ?? query.get('error_description');
  if (error) {
    const code = fragment.get('error_code') ?? query.get('error_code') ?? '';
    return {
      tone: 'danger',
      message:
        code === 'otp_expired' || /expired|invalid/i.test(error)
          ? 'That link has expired or was already used. Log in below. If your email still isn’t confirmed, sign up again to get a new link.'
          : friendlyAuthError(error),
    };
  }
  if (query.get('confirmed') === '1')
    return { tone: 'success', message: 'Email confirmed. Please log in to finish setting up.' };
  return null;
}
