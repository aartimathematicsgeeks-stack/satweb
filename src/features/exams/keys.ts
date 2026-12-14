/**
 * Idempotency keys that must survive a refresh or double click (exam start and submit).
 * Stored in localStorage until the server confirms the request.
 */
import { newId } from '@/lib/ids';

export const startKeyName = (studentId: string, templateId: string) =>
  `oa.exam.startKey.v1.${studentId}.${templateId}`;
export const submitKeyName = (attemptId: string) => `oa.exam.submitKey.v1.${attemptId}`;

function read(name: string): string | null {
  try {
    return window.localStorage.getItem(name);
  } catch {
    return null;
  }
}

/** Returns the stored key, creating and storing one first if needed. */
export function getOrCreateKey(name: string, make: () => string = newId): string {
  const existing = read(name);
  if (existing) return existing;
  const key = make();
  try {
    window.localStorage.setItem(name, key);
  } catch {
    // Storage unavailable: an in-memory key still de-duplicates retries within this page.
  }
  return key;
}

export function forgetKey(name: string): void {
  try {
    window.localStorage.removeItem(name);
  } catch {
    // ignore
  }
}
