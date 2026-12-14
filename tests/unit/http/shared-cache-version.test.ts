import { describe, expect, it } from 'vitest';
import { SHARED_CACHE_SHAPE_FILES, sharedCacheVersion } from '@/server/lib/shared-cache-version';

describe('sharedCacheVersion', () => {
  const files = { 'a.ts': 'type A = 1', 'b.ts': 'type B = 2' };
  const read = (contents: Record<string, string>) => (path: string) => contents[path]!;

  it('is stable for unchanged files', () => {
    const v = sharedCacheVersion(Object.keys(files), read(files));
    expect(v).toMatch(/^[0-9a-f]{12}$/);
    expect(sharedCacheVersion(Object.keys(files), read({ ...files }))).toBe(v);
  });

  it('changes when any shape file changes', () => {
    const v = sharedCacheVersion(Object.keys(files), read(files));
    expect(
      sharedCacheVersion(Object.keys(files), read({ ...files, 'b.ts': 'type B = 3' })),
    ).not.toBe(v);
  });

  it('does not collide when content moves between files', () => {
    expect(sharedCacheVersion(['a', 'b'], read({ a: 'xy', b: '' }))).not.toBe(
      sharedCacheVersion(['a', 'b'], read({ a: 'x', b: 'y' })),
    );
  });

  it('is empty-safe', () => {
    expect(sharedCacheVersion([], read({}))).toMatch(/^[0-9a-f]{12}$/);
  });

  it('reads the real shape files', () => {
    expect(SHARED_CACHE_SHAPE_FILES.length).toBeGreaterThan(0);
    expect(sharedCacheVersion()).toMatch(/^[0-9a-f]{12}$/);
  });
});
