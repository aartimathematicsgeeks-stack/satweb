'use client';

import { QueryClient } from '@tanstack/react-query';
import { ApiClient, ApiError } from '@/shared/api-client';
import { useSession } from '@/store/session';
import { appConfig } from './config';
import { supabase } from './supabase';

/** Client for parent/staff screens (Supabase access token, refreshed on 401). */
export const api = new ApiClient({
  baseUrl: appConfig.apiUrl,
  getAccessToken: () => useSession.getState().session?.access_token ?? null,
  onUnauthorized: async () => {
    const { data, error } = await supabase.auth.refreshSession();
    if (error || !data.session) return false;
    useSession.getState().setSession(data.session);
    return true;
  },
});

/** Client for student screens (student session token from POST /auth/student-session). */
export const studentApi = new ApiClient({
  baseUrl: appConfig.apiUrl,
  getAccessToken: () => useSession.getState().student?.token ?? null,
});

export { ApiError };

export function errorMessage(e: unknown): string {
  if (e instanceof ApiError) {
    if (e.isNetworkError) return 'We can’t reach the server. Check your connection and try again.';
    return e.message;
  }
  return e instanceof Error ? e.message : 'Something went wrong.';
}

/** Field errors from a VALIDATION_FAILED response, keyed by dotted path. */
export function fieldErrors(e: unknown): Record<string, string> {
  if (!(e instanceof ApiError) || e.code !== 'VALIDATION_FAILED' || !Array.isArray(e.details))
    return {};
  const out: Record<string, string> = {};
  for (const d of e.details as { path: string; message: string }[]) out[d.path] = d.message;
  return out;
}

export function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        retry: (count, e) =>
          !(e instanceof ApiError && e.status >= 400 && e.status < 500) && count < 2,
        refetchOnWindowFocus: false,
      },
      mutations: { retry: false },
    },
  });
}
