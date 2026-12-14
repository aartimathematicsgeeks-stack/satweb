/** Pure helpers for list filters kept in the URL query string. */

export type QueryPatch = Record<string, string | number | boolean | null | undefined>;

/** Reads the given keys from a query string (missing → ''). */
export function readQuery<K extends string>(
  search: string | URLSearchParams,
  keys: readonly K[],
): Record<K, string> {
  const params = typeof search === 'string' ? new URLSearchParams(search) : search;
  const out = {} as Record<K, string>;
  for (const k of keys) out[k] = params.get(k) ?? '';
  return out;
}

/**
 * Applies a patch to a query string. Empty values remove the key. Changing any filter other
 * than `page` resets pagination (removes `page`), so users never land on an empty page.
 */
export function mergeQuery(search: string, patch: QueryPatch): string {
  const params = new URLSearchParams(search);
  let filterChanged = false;
  for (const [k, v] of Object.entries(patch)) {
    const next = v === null || v === undefined || v === '' || v === false ? null : String(v);
    if (k !== 'page' && (params.get(k) ?? null) !== next) filterChanged = true;
    if (next === null) params.delete(k);
    else params.set(k, next);
  }
  if (filterChanged && !('page' in patch)) params.delete('page');
  if (params.get('page') === '1') params.delete('page');
  return params.toString();
}

/** Positive integer from a query value with a fallback. */
export function intParam(value: string, fallback: number): number {
  const n = Number.parseInt(value, 10);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

/** Narrows a query value to one of the allowed enum values (or undefined). */
export function enumParam<V extends string>(value: string, allowed: readonly V[]): V | undefined {
  return (allowed as readonly string[]).includes(value) ? (value as V) : undefined;
}

/** Empty string → undefined (for API query objects). */
export const opt = (v: string): string | undefined => (v ? v : undefined);
