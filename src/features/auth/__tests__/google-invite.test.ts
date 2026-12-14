import { beforeEach, describe, expect, it, vi } from 'vitest';

const signInWithIdToken = vi.fn();
vi.mock('@/lib/supabase', () => ({ supabase: { auth: { signInWithIdToken } } }));
vi.mock('@/lib/api', () => ({ api: { account: { me: vi.fn().mockResolvedValue(null) } } }));

const { signInWithGoogle, signInWithGoogleAs, WrongGoogleAccountError } = await import('../auth');

/** An unsigned Google-ID-token-shaped JWT carrying `email` (only the payload is read). */
function idToken(email: string) {
  const enc = (o: object) => btoa(JSON.stringify(o)).replace(/=+$/, '');
  return `${enc({ alg: 'RS256' })}.${enc({ email, email_verified: true })}.sig`;
}

describe('Google sign-in from an invitation', () => {
  beforeEach(() => {
    signInWithIdToken.mockReset();
    signInWithIdToken.mockResolvedValue({ data: { session: null }, error: null });
  });

  it('refuses another Google account before calling Supabase (no account is created)', async () => {
    const err = await signInWithGoogleAs(
      idToken('someone.else@gmail.com'),
      'nonce',
      'Priya@Example.com',
    ).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(WrongGoogleAccountError);
    expect((err as Error).message).toBe(
      'Please choose the Google account for priya@example.com, the address this invitation was sent to.',
    );
    expect(signInWithIdToken).not.toHaveBeenCalled();
  });

  it('refuses a token it cannot read', async () => {
    await expect(signInWithGoogleAs('garbage', 'nonce', 'a@b.co')).rejects.toBeInstanceOf(
      WrongGoogleAccountError,
    );
    expect(signInWithIdToken).not.toHaveBeenCalled();
  });

  it('signs in as usual when the Google account is the invited address', async () => {
    await signInWithGoogleAs(idToken('PRIYA@example.com'), 'nonce', 'priya@example.com');
    expect(signInWithIdToken).toHaveBeenCalledWith({
      provider: 'google',
      token: idToken('PRIYA@example.com'),
      nonce: 'nonce',
    });
  });

  it('plain Google sign-in (no invitation) never checks the email', async () => {
    await signInWithGoogle(idToken('anyone@gmail.com'), 'nonce');
    expect(signInWithIdToken).toHaveBeenCalledTimes(1);
  });
});
