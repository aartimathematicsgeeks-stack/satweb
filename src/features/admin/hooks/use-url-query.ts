'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useMemo } from 'react';
import { mergeQuery, readQuery, type QueryPatch } from '../lib/url-query';

/**
 * Filter state synced to URL query params (shareable, survives reloads and back/forward).
 * Must be rendered under <Suspense> (useSearchParams).
 */
export function useUrlQuery<K extends string>(keys: readonly K[]) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const search = params.toString();
  // eslint-disable-next-line react-hooks/exhaustive-deps -- keys is a static list per screen
  const values = useMemo(() => readQuery(search, keys), [search]);
  const set = useCallback(
    (patch: Partial<Record<K, QueryPatch[string]>>) => {
      const next = mergeQuery(search, patch as QueryPatch);
      router.replace(next ? `${pathname}?${next}` : pathname, { scroll: false });
    },
    [search, pathname, router],
  );
  const reset = useCallback(() => router.replace(pathname, { scroll: false }), [pathname, router]);
  return { values, set, reset };
}
