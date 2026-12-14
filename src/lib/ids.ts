/** RFC 4122 v4 UUID for idempotency keys (Web Crypto). */
export function newId(): string {
  return crypto.randomUUID();
}
