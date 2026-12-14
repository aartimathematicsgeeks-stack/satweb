import 'server-only';
import { brotliCompressSync, brotliDecompressSync, constants } from 'node:zlib';
import { Redis } from '@upstash/redis';
import { createLogger } from './logger';

/**
 * A cache shared by every server instance and build worker (Upstash Redis), for public data that
 * is expensive to load and the same for everyone (public plan prices, SAT catalog data).
 *
 * Why: `'use cache'` keeps entries in each instance's memory, so on Vercel every cold serverless
 * instance and every build worker re-ran the queries; that was most of the database egress.
 * Callers keep `'use cache'` in front of this as the first, in-memory layer.
 *
 * Entries live in one Redis hash per group (`field` = the variant, e.g. a country code), so a
 * group can be dropped in one call. Keys carry a hash of the files that shape the entries
 * (shared-cache-version), so a deploy that changes a DTO's shape never reads entries written by
 * older code, while other deploys keep using the cache.
 *
 * Without Upstash (local dev, tests) or when Redis fails, it simply calls the loader.
 */
export interface SharedCacheStore {
  hget(key: string, field: string): Promise<string | null>;
  /** Stores the field and, when the hash has no expiry yet, expires the hash after `ttlSec`. */
  hset(key: string, field: string, value: string, ttlSec: number): Promise<void>;
  del(key: string): Promise<void>;
}

export class SharedCache {
  private readonly logger = createLogger(SharedCache.name);
  /** Loads in progress in this process, so concurrent misses for one entry share a query. */
  private readonly inflight = new Map<string, Promise<unknown>>();

  constructor(
    private readonly store: SharedCacheStore | null,
    private readonly namespace: string,
  ) {}

  private key(group: string): string {
    return `${this.namespace}:${group}`;
  }

  /** The cached value of `group`/`field`, or `load()`'s result (then stored for `ttlSec`). */
  async get<T>(group: string, field: string, ttlSec: number, load: () => Promise<T>): Promise<T> {
    const store = this.store;
    if (!store) return load();
    const id = `${group}\u0000${field}`;
    const pending = this.inflight.get(id);
    if (pending) return pending as Promise<T>;

    const run = (async () => {
      const key = this.key(group);
      try {
        const hit = await store.hget(key, field);
        if (hit != null) return JSON.parse(hit) as T;
      } catch (err) {
        this.logger.warn('Shared cache read failed; loading from the database', { err, group });
      }
      const value = await load();
      try {
        await store.hset(key, field, JSON.stringify(value), ttlSec);
      } catch (err) {
        this.logger.warn('Shared cache write failed', { err, group });
      }
      return value;
    })();
    this.inflight.set(id, run);
    try {
      return await run;
    } finally {
      this.inflight.delete(id);
    }
  }

  /** Drops every entry of `group` (e.g. after an admin change). Never throws. */
  async invalidate(group: string): Promise<void> {
    if (!this.store) return;
    try {
      await this.store.del(this.key(group));
    } catch (err) {
      this.logger.warn('Shared cache invalidation failed', { err, group });
    }
  }
}

/**
 * Values are stored Brotli-compressed (base64, as the REST API carries strings): the entries are
 * question text that shrinks several times, and the free plan's limit is bandwidth.
 */
export function encodeSharedValue(value: string): string {
  return brotliCompressSync(value, {
    params: { [constants.BROTLI_PARAM_QUALITY]: 6 },
  }).toString('base64');
}

export function decodeSharedValue(stored: string): string {
  return brotliDecompressSync(Buffer.from(stored, 'base64')).toString('utf8');
}

export class UpstashSharedCacheStore implements SharedCacheStore {
  private readonly redis: Redis;

  constructor(url: string, token: string) {
    // Values are JSON strings we parse ourselves.
    this.redis = new Redis({ url, token, automaticDeserialization: false });
  }

  async hget(key: string, field: string): Promise<string | null> {
    const stored = await this.redis.hget<string>(key, field);
    return stored == null ? null : decodeSharedValue(stored);
  }

  async hset(key: string, field: string, value: string, ttlSec: number): Promise<void> {
    const p = this.redis.pipeline();
    p.hset(key, { [field]: encodeSharedValue(value) });
    p.expire(key, ttlSec, 'NX');
    await p.exec();
  }

  async del(key: string): Promise<void> {
    await this.redis.del(key);
  }
}

let shared: SharedCache | undefined;

/** The process-wide shared cache (Upstash when UPSTASH_REDIS_REST_URL/TOKEN are set). */
export function sharedCache(): SharedCache {
  if (!shared) {
    const url = process.env.UPSTASH_REDIS_REST_URL;
    const token = process.env.UPSTASH_REDIS_REST_TOKEN;
    const version = process.env.SHARED_CACHE_VERSION || 'dev';
    shared = new SharedCache(
      url && token ? new UpstashSharedCacheStore(url, token) : null,
      `satprep:shared:${version}`,
    );
  }
  return shared;
}
