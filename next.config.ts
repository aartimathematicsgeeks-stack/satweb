import type { NextConfig } from 'next';
import { sharedCacheVersion } from './src/server/lib/shared-cache-version';

const NOINDEX_PATHS = [
  '/parent/:path*',
  '/student/:path*',
  '/admin/:path*',
  '/onboarding',
  '/reset-password',
  '/forgot-password',
  // Admin-sent payment links and invoices (unguessable, personal).
  '/pay/:path*',
  // Admin-sent parent invitations (unguessable, personal).
  '/invite/:path*',
];

const nextConfig: NextConfig = {
  // Allows parallel builds in separate folders (e.g. CI shards / local verification).
  distDir: process.env.NEXT_DIST_DIR ?? '.next',
  cacheComponents: true,
  env: { SHARED_CACHE_VERSION: sharedCacheVersion() },
  partialPrefetching: true,
  poweredByHeader: false,
  // Fonts read at runtime by the gift-card picture (emails).
  outputFileTracingIncludes: { '/api/gift-card/[token]': ['./src/server/email/fonts/**'] },
  // The dev-tools badge overlaps the sidebar account area (bottom-left) during development.
  devIndicators: false,
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      // Signed-in areas (incl. print routes) and account-only auth flows are never indexed:
      // most of these pages are client components that can't export metadata.
      ...NOINDEX_PATHS.map((source) => ({
        source,
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      })),
    ];
  },
  // The browser only ever talks to this domain: Supabase Auth (supabase-js in the browser) and
  // public storage objects (content images) are proxied to the Supabase project.
  async rewrites() {
    const supabase = (process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL ?? '')
      .trim()
      .replace(/\/+$/, '');
    if (!supabase) return [];
    return [
      { source: '/auth/v1/:path*', destination: `${supabase}/auth/v1/:path*` },
      {
        source: '/storage/v1/object/public/:path*',
        destination: `${supabase}/storage/v1/object/public/:path*`,
      },
    ];
  },
  async redirects() {
    // The Vercel production alias serves the same site; send visitors (and crawlers) to the main
    // domain once one is configured. /api/* is left alone so webhooks still pointing here work.
    // Set CANONICAL_HOST (e.g. sat.mathematicsgeek.com) and VERCEL_ALIAS_HOST (e.g. satprep.vercel.app).
    const canonical = process.env.CANONICAL_HOST?.trim();
    const alias = process.env.VERCEL_ALIAS_HOST?.trim();
    if (!canonical || !alias) return [];
    return [
      {
        source: '/:path((?!api/).*)',
        has: [{ type: 'host', value: alias }],
        destination: `https://${canonical}/:path`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
