import { DEFAULT_BRAND, PRODUCTION_SITE_URL, type BrandConfig } from '@/shared/constants';

/**
 * NEXT_PUBLIC_SITE_URL without a trailing slash. Unset means local development. A value that is
 * not an http(s) URL (say a leftover placeholder) falls back to the live address, so a bad
 * setting can't break the build.
 */
export function siteUrlFrom(raw: string | undefined): string {
  if (raw === undefined || raw.trim() === '') return 'http://localhost:8081';
  const value = raw.trim().replace(/\/+$/, '');
  try {
    const { protocol } = new URL(value);
    if (protocol === 'http:' || protocol === 'https:') return value;
  } catch {
    // fall through
  }
  console.warn(`NEXT_PUBLIC_SITE_URL is not a valid URL; using ${PRODUCTION_SITE_URL}`);
  return PRODUCTION_SITE_URL;
}

/** Public build-time configuration (NEXT_PUBLIC_* only — never secrets). */
export const appConfig = {
  /**
   * API origin. Empty (the default) means same origin: the API is served by this app under
   * /api/v1. Set NEXT_PUBLIC_API_URL only to point the browser at a different deployment.
   */
  apiUrl: (process.env.NEXT_PUBLIC_API_URL ?? '').replace(/\/$/, ''),
  siteUrl: siteUrlFrom(process.env.NEXT_PUBLIC_SITE_URL),
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? '',
  /** Supabase publishable key (newer name) or legacy anon key — both are public by design. */
  supabaseAnonKey:
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    '',
  /** Show "Continue with Google" (enable the Google provider in Supabase first). */
  googleAuth:
    process.env.NEXT_PUBLIC_AUTH_GOOGLE_ENABLED === 'true' &&
    !!process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
  /** Google OAuth Web client ID (public) for the Google Identity Services button. */
  googleClientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? '',
  /** Launch market used for public pricing (ISO 3166-1 alpha-2). */
  defaultCountry: (process.env.NEXT_PUBLIC_DEFAULT_COUNTRY || 'US').toUpperCase(),
};

/** Brand is configurable per deployment — never hardcode the product name in UI. */
export const brand: BrandConfig = {
  productName: process.env.NEXT_PUBLIC_BRAND_PRODUCT_NAME ?? DEFAULT_BRAND.productName,
  companyName: process.env.NEXT_PUBLIC_BRAND_COMPANY_NAME ?? DEFAULT_BRAND.companyName,
  tagline: DEFAULT_BRAND.tagline,
  supportEmail: DEFAULT_BRAND.supportEmail,
  youtubeUrl: DEFAULT_BRAND.youtubeUrl,
};
