'use client';

import { useParams } from 'next/navigation';

/** Reads one dynamic route segment. Components using it must sit under a <Suspense> boundary. */
export function useRouteParam(name: string): string {
  const params = useParams<Record<string, string | string[]>>();
  const v = params?.[name];
  return Array.isArray(v) ? (v[0] ?? '') : (v ?? '');
}
