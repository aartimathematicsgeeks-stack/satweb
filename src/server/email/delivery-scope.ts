import { AsyncLocalStorage } from 'node:async_hooks';

/**
 * Collects the ids of outbox rows enqueued while handling one request, so the route layer can
 * try to deliver exactly those right after the response (next/server `after`). Rows written in a
 * transaction that later rolled back simply aren't found and are skipped.
 */
const scope = new AsyncLocalStorage<Set<string>>();

export async function withEmailDelivery<T>(
  run: () => Promise<T>,
): Promise<{ result: T; enqueued: string[] }> {
  const ids = new Set<string>();
  const result = await scope.run(ids, run);
  return { result, enqueued: [...ids] };
}

export function noteEnqueued(id: string): void {
  scope.getStore()?.add(id);
}
