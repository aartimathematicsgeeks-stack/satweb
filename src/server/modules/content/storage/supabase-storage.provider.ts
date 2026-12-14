import { createLogger } from '@/server/lib/logger';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { PUBLIC_STORAGE_PATH } from '@/shared/validation';
import type { StorageProvider } from './storage.provider';

/**
 * Supabase Storage backend (service-role key, server-side only).
 * The bucket is created as PUBLIC on first use if it does not exist; assets are content
 * images (no personal data), referenced by a site-relative path that this app proxies to
 * Supabase (next.config rewrites), so browsers never request the Supabase domain.
 */
export class SupabaseStorageProvider implements StorageProvider {
  readonly name = 'supabase';
  private readonly logger = createLogger(SupabaseStorageProvider.name);
  private readonly client: SupabaseClient;
  private bucketReady: Promise<void> | null = null;

  constructor(
    url: string,
    serviceRoleKey: string,
    private readonly bucket: string,
  ) {
    this.client = createClient(url, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }

  private ensureBucket(): Promise<void> {
    this.bucketReady ??= (async () => {
      const { data } = await this.client.storage.getBucket(this.bucket);
      if (data) return;
      const { error } = await this.client.storage.createBucket(this.bucket, {
        public: true,
        fileSizeLimit: 5 * 1024 * 1024,
        allowedMimeTypes: ['image/png', 'image/jpeg', 'image/webp', 'image/gif'],
      });
      if (error && !/already exists/i.test(error.message))
        throw new Error(`Cannot create bucket: ${error.message}`);
      this.logger.log(`Created public storage bucket "${this.bucket}"`);
    })().catch((e: unknown) => {
      this.bucketReady = null;
      throw e;
    });
    return this.bucketReady;
  }

  async put(key: string, body: Buffer, contentType: string): Promise<{ url: string }> {
    await this.ensureBucket();
    const { error } = await this.client.storage
      .from(this.bucket)
      .upload(key, body, { contentType, upsert: true, cacheControl: '31536000' });
    if (error) throw new Error(`Storage upload failed: ${error.message}`);
    return { url: `${PUBLIC_STORAGE_PATH}${this.bucket}/${key}` };
  }
}
