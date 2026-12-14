/** Abstraction over binary object storage for content assets (images used in questions/lessons). */
export interface StorageProvider {
  /** Human-readable provider name, e.g. "supabase" or "memory". */
  readonly name: string;
  /** Stores the object (idempotent for the same key) and returns its public URL. */
  put(key: string, body: Buffer, contentType: string): Promise<{ url: string }>;
}
