'use client';

import { createClient } from '@supabase/supabase-js';
import { appConfig } from './config';

/**
 * Supabase is used ONLY for authentication (sign up, sign in, token refresh, password reset).
 * All data access goes through the app API; the browser never queries tables directly.
 */
/**
 * The browser talks to Supabase Auth through this app's own origin (`/auth/v1/*` is rewritten
 * to the Supabase project in next.config), so no request from the page goes to supabase.co.
 */
export const supabase = createClient(
  typeof window === 'undefined' ? appConfig.siteUrl : window.location.origin,
  appConfig.supabaseAnonKey || 'missing-anon-key',
  {
    auth: {
      storageKey: 'oa.auth',
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  },
);
