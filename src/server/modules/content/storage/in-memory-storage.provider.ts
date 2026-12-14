import { createLogger } from '@/server/lib/logger';
import type { StorageProvider } from './storage.provider';

/**
 * DEVELOPMENT / TEST MOCK — NOT A REAL STORAGE BACKEND.
 *
 * Used only when SUPABASE_SERVICE_ROLE_KEY is not configured (e.g. the integration test
 * environment). Objects are kept in process memory and lost on restart; the returned
 * `memory://` URLs are not reachable from browsers. Never rely on this in production
 * (production startup already requires the Supabase service key).
 */
export class InMemoryStorageProvider implements StorageProvider {
  readonly name = 'memory';
  private readonly objects = new Map<string, { body: Buffer; contentType: string }>();

  constructor() {
    createLogger(InMemoryStorageProvider.name).warn(
      'SUPABASE_SERVICE_ROLE_KEY is not set: using the in-memory asset storage MOCK (dev/test only; files are not persisted)',
    );
  }

  async put(key: string, body: Buffer, contentType: string): Promise<{ url: string }> {
    this.objects.set(key, { body, contentType });
    return { url: `memory://${key}` };
  }

  /** Test helper. */
  get(key: string) {
    return this.objects.get(key) ?? null;
  }
}
