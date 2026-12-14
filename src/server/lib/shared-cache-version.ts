import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

/**
 * Files that define what the shared cache's entries hold and how they are encoded. A change to
 * any of them must start a fresh cache, so older entries are never read by newer code.
 */
export const SHARED_CACHE_SHAPE_FILES = [
  'src/lib/server-api.ts',
  'src/server/lib/shared-cache.ts',
  'src/shared/types/index.ts',
];

/**
 * Version of the shared cache's keys: a hash of the shape files. Unlike the commit, it stays the
 * same across deploys that don't touch them, so a deploy reuses the cache instead of rewriting
 * every entry (Upstash bills per command).
 */
export function sharedCacheVersion(
  files: readonly string[] = SHARED_CACHE_SHAPE_FILES,
  read: (path: string) => string = (path) => readFileSync(path, 'utf8'),
): string {
  const hash = createHash('sha256');
  for (const file of files) hash.update(file).update('\0').update(read(file)).update('\0');
  return hash.digest('hex').slice(0, 12);
}
