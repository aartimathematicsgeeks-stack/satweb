import { describe, expect, it, vi } from 'vitest';
import {
  decodeSharedValue,
  encodeSharedValue,
  SharedCache,
  type SharedCacheStore,
} from '@/server/lib/shared-cache';

class MemoryStore implements SharedCacheStore {
  readonly data = new Map<string, Map<string, string>>();
  readonly ttls = new Map<string, number>();
  fail = false;
  async hget(key: string, field: string) {
    if (this.fail) throw new Error('down');
    return this.data.get(key)?.get(field) ?? null;
  }
  async hset(key: string, field: string, value: string, ttlSec: number) {
    if (this.fail) throw new Error('down');
    const h = this.data.get(key) ?? new Map<string, string>();
    h.set(field, value);
    this.data.set(key, h);
    if (!this.ttls.has(key)) this.ttls.set(key, ttlSec);
  }
  async del(key: string) {
    if (this.fail) throw new Error('down');
    this.data.delete(key);
    this.ttls.delete(key);
  }
}

describe('SharedCache', () => {
  it('loads once, then serves the stored value (JSON round trip)', async () => {
    const store = new MemoryStore();
    const cache = new SharedCache(store, 'ns');
    const load = vi.fn(async () => ({ n: 1, list: ['a'] }));
    expect(await cache.get('g', 'f', 60, load)).toEqual({ n: 1, list: ['a'] });
    expect(await new SharedCache(store, 'ns').get('g', 'f', 60, load)).toEqual({
      n: 1,
      list: ['a'],
    });
    expect(load).toHaveBeenCalledTimes(1);
    expect(store.ttls.get('ns:g')).toBe(60);
  });

  it('shares one load between concurrent misses', async () => {
    const cache = new SharedCache(new MemoryStore(), 'ns');
    const load = vi.fn(async () => 42);
    const all = await Promise.all([1, 2, 3].map(() => cache.get('g', 'f', 60, load)));
    expect(all).toEqual([42, 42, 42]);
    expect(load).toHaveBeenCalledTimes(1);
  });

  it('keeps fields apart and drops a whole group on invalidate', async () => {
    const store = new MemoryStore();
    const cache = new SharedCache(store, 'ns');
    await cache.get('g', 'IN', 60, async () => 'in');
    await cache.get('g', 'US', 60, async () => 'us');
    await cache.get('other', 'x', 60, async () => 'x');
    expect(await cache.get('g', 'US', 60, async () => 'fresh')).toBe('us');
    await cache.invalidate('g');
    expect(await cache.get('g', 'US', 60, async () => 'fresh')).toBe('fresh');
    expect(await cache.get('other', 'x', 60, async () => 'fresh')).toBe('x');
  });

  it('falls back to the loader when the store fails or is absent', async () => {
    const store = new MemoryStore();
    store.fail = true;
    expect(await new SharedCache(store, 'ns').get('g', 'f', 60, async () => 'db')).toBe('db');
    await expect(new SharedCache(store, 'ns').invalidate('g')).resolves.toBeUndefined();
    expect(await new SharedCache(null, 'ns').get('g', 'f', 60, async () => 'db')).toBe('db');
  });

  it('does not cache a failed load', async () => {
    const cache = new SharedCache(new MemoryStore(), 'ns');
    await expect(
      cache.get('g', 'f', 60, async () => {
        throw new Error('db down');
      }),
    ).rejects.toThrow('db down');
    expect(await cache.get('g', 'f', 60, async () => 'ok')).toBe('ok');
  });
});

describe('shared cache value encoding', () => {
  it('round-trips, including non-ASCII and empty values', () => {
    for (const v of ['', '[]', JSON.stringify({ stem: 'Find x: ½ × 4 = ?', opts: ['२', '√2'] })])
      expect(decodeSharedValue(encodeSharedValue(v))).toBe(v);
  });

  it('stores repetitive question JSON much smaller than the raw text', () => {
    const questions = Array.from({ length: 40 }, (_, i) => ({
      id: String(i),
      stem: `Which of the following numbers is the smallest prime greater than ${i * 7}?`,
      explanation: 'A prime has exactly two factors: 1 and itself. Check each option in turn.',
    }));
    const raw = JSON.stringify(questions);
    expect(encodeSharedValue(raw).length).toBeLessThan(raw.length / 4);
  });

  it('rejects a value that was not encoded', () => {
    expect(() => decodeSharedValue('{"plain":"json"}')).toThrow();
  });
});
