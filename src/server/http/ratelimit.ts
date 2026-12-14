import 'server-only';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import { createLogger } from '../lib/logger';

export interface RateLimitResult {
  success: boolean;
  /** Epoch ms when the window frees up again. */
  reset: number;
}

export interface RateLimiter {
  /** Counts one hit for `identifier` against `limit` requests per `windowSec` (sliding window). */
  limit(identifier: string, limit: number, windowSec: number): Promise<RateLimitResult>;
}

/**
 * Per-process sliding-window log. Used for the global per-IP default limit and as the fallback
 * when Upstash is not configured (local dev, tests). Not shared between serverless instances.
 */
export class InMemoryRateLimiter implements RateLimiter {
  private readonly hits = new Map<string, number[]>();
  private static readonly MAX_KEYS = 50_000;

  async limit(identifier: string, limit: number, windowSec: number): Promise<RateLimitResult> {
    const now = Date.now();
    const windowMs = windowSec * 1000;
    const recent = (this.hits.get(identifier) ?? []).filter((t) => t > now - windowMs);
    const success = recent.length < limit;
    if (success) recent.push(now);
    if (this.hits.size >= InMemoryRateLimiter.MAX_KEYS && !this.hits.has(identifier)) this.sweep();
    this.hits.set(identifier, recent);
    return { success, reset: (recent[0] ?? now) + windowMs };
  }

  reset() {
    this.hits.clear();
  }

  /** Drops the oldest half of the keys; limits are best-effort per instance anyway. */
  private sweep() {
    const keys = [...this.hits.keys()];
    for (const k of keys.slice(0, Math.ceil(keys.length / 2))) this.hits.delete(k);
  }
}

/** Upstash Redis (REST) sliding window, shared by every instance. Fails open on Redis errors. */
export class UpstashRateLimiter implements RateLimiter {
  private readonly logger = createLogger(UpstashRateLimiter.name);
  private readonly redis: Redis;
  private readonly limiters = new Map<string, Ratelimit>();

  constructor(
    url: string,
    token: string,
    private readonly fallback: RateLimiter = new InMemoryRateLimiter(),
  ) {
    this.redis = new Redis({ url, token });
  }

  async limit(identifier: string, limit: number, windowSec: number): Promise<RateLimitResult> {
    const key = `${limit}/${windowSec}`;
    let limiter = this.limiters.get(key);
    if (!limiter) {
      limiter = new Ratelimit({
        redis: this.redis,
        limiter: Ratelimit.slidingWindow(limit, `${windowSec} s`),
        prefix: 'satprep:rl',
        ephemeralCache: new Map(),
      });
      this.limiters.set(key, limiter);
    }
    try {
      const r = await limiter.limit(identifier);
      return { success: r.success, reset: r.reset };
    } catch (e) {
      this.logger.warn('Upstash rate limit check failed; using in-memory fallback', { err: e });
      return this.fallback.limit(identifier, limit, windowSec);
    }
  }
}

export function createRateLimiter(env: {
  UPSTASH_REDIS_REST_URL?: string;
  UPSTASH_REDIS_REST_TOKEN?: string;
}): RateLimiter {
  if (env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN)
    return new UpstashRateLimiter(env.UPSTASH_REDIS_REST_URL, env.UPSTASH_REDIS_REST_TOKEN);
  return new InMemoryRateLimiter();
}
