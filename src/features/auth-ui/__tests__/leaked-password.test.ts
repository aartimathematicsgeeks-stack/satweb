import { describe, expect, it, vi } from 'vitest';
import { isPasswordLeaked } from '../leaked-password';

// SHA-1("password") = 5BAA61E4C9B93F3F0682250B6CF8331B7EE68FD8
const PREFIX = '5BAA6';
const SUFFIX = '1E4C9B93F3F0682250B6CF8331B7EE68FD8';

const respond = (body: string, status = 200) =>
  vi.fn(async () => new Response(body, { status })) as unknown as typeof fetch & {
    mock: { calls: unknown[][] };
  };

describe('isPasswordLeaked', () => {
  it('sends only the 5-character hash prefix, with padding', async () => {
    const f = respond(`${SUFFIX}:10434004\r\n`);
    expect(await isPasswordLeaked('password', f)).toBe(true);
    const [url, init] = f.mock.calls[0] as [string, RequestInit];
    expect(url).toBe(`https://api.pwnedpasswords.com/range/${PREFIX}`);
    expect(url).not.toContain(SUFFIX);
    expect(init.headers).toEqual({ 'Add-Padding': 'true' });
  });

  it('is false when the suffix is absent or only a padding entry (count 0)', async () => {
    expect(
      await isPasswordLeaked('password', respond('0018A45C4D1DEF81644B54AB7F969B88D65:1\r\n')),
    ).toBe(false);
    expect(await isPasswordLeaked('password', respond(`${SUFFIX}:0\r\n`))).toBe(false);
  });

  it('fails open on errors and bad responses', async () => {
    expect(await isPasswordLeaked('password', respond('', 503))).toBe(false);
    const broken = vi.fn(async () => {
      throw new TypeError('offline');
    }) as unknown as typeof fetch;
    expect(await isPasswordLeaked('password', broken)).toBe(false);
  });
});
