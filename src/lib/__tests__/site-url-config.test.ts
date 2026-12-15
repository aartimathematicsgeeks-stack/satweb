import { describe, expect, it, vi } from 'vitest';
import { siteUrlFrom } from '@/lib/config';
import { PRODUCTION_SITE_URL } from '@/shared/constants';

describe('siteUrlFrom', () => {
  it('uses a valid URL without the trailing slash', () => {
    expect(siteUrlFrom('https://sat.mathematicsgeek.com/')).toBe('https://sat.mathematicsgeek.com');
    expect(siteUrlFrom('http://localhost:3000')).toBe('http://localhost:3000');
  });

  it('defaults to local development when unset', () => {
    expect(siteUrlFrom(undefined)).toBe('http://localhost:8081');
    expect(siteUrlFrom('  ')).toBe('http://localhost:8081');
  });

  it('falls back to the live address for a placeholder or other junk', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    expect(siteUrlFrom('__SITE_URL__')).toBe(PRODUCTION_SITE_URL);
    expect(siteUrlFrom('sat.mathematicsgeek.com')).toBe(PRODUCTION_SITE_URL);
    expect(siteUrlFrom('ftp://example.com')).toBe(PRODUCTION_SITE_URL);
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });
});
