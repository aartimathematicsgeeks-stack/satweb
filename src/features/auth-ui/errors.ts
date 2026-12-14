/** Maps Supabase/auth errors to friendly, non-technical messages. */
export function friendlyAuthError(e: unknown): string {
  const raw = e instanceof Error ? e.message : typeof e === 'string' ? e : '';
  const m = raw.toLowerCase();
  if (!m) return 'Something went wrong. Please try again.';
  if (m.includes('invalid login credentials') || m.includes('don’t match'))
    return 'That email and password don’t match. Check them and try again.';
  if (
    m.includes('already registered') ||
    m.includes('already exists') ||
    m.includes('user_already_exists')
  )
    return 'An account with this email already exists. Try logging in, or reset your password.';
  if (m.includes('email not confirmed'))
    return 'Please confirm your email first. Open the link we sent to your inbox, then log in.';
  if (m.includes('rate limit') || m.includes('too many') || m.includes('only request this after'))
    return 'Too many attempts in a short time. Please wait a minute and try again.';
  if (m.includes('failed to fetch') || m.includes('network') || m.includes('can’t reach'))
    return 'We can’t reach the server. Check your connection and try again.';
  if (m.includes('same password') || m.includes('should be different'))
    return 'Choose a password you haven’t used for this account before.';
  if (m.includes('weak') || m.includes('password should'))
    return 'That password is too easy to guess. Use at least 10 characters with letters and numbers.';
  if (m.includes('expired') || (m.includes('invalid') && m.includes('token')))
    return 'This link has expired. Request a new one and try again.';
  if (m.includes('signups not allowed') || m.includes('signup is disabled'))
    return 'New sign-ups are paused right now. Please try again later.';
  return raw;
}
