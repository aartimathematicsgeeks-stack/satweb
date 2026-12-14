/**
 * Checks a new password against Have I Been Pwned's list of passwords seen in data breaches,
 * before it is sent to Supabase (Supabase's own check needs a paid plan).
 *
 * k-anonymity: only the first 5 hex characters of the password's SHA-1 leave the browser; the
 * service returns every breached hash with that prefix (padded with fake entries, count 0) and
 * the match happens here. The password itself is never sent.
 *
 * Fails open: if the service is slow or unreachable, the password is treated as not leaked so
 * sign-up is never blocked by a third party. This is guidance, not enforcement: the browser talks
 * to Supabase directly.
 */
export const LEAKED_PASSWORD_MESSAGE =
  'This password has appeared in a data breach, so it’s easy to guess. Choose a different one.';

const RANGE_URL = 'https://api.pwnedpasswords.com/range/';
const TIMEOUT_MS = 4000;

async function sha1Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
}

/** True when the password appears in a known breach; false when it doesn't or we can't tell. */
export async function isPasswordLeaked(
  password: string,
  fetchImpl: typeof fetch = fetch,
): Promise<boolean> {
  try {
    const hash = await sha1Hex(password);
    const prefix = hash.slice(0, 5);
    const suffix = hash.slice(5);
    const res = await fetchImpl(RANGE_URL + prefix, {
      headers: { 'Add-Padding': 'true' },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) return false;
    const body = await res.text();
    for (const line of body.split('\n')) {
      const [candidate, count] = line.trim().split(':');
      if (candidate === suffix) return Number(count) > 0;
    }
    return false;
  } catch {
    return false;
  }
}
