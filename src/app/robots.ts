import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site-url';

/**
 * Public marketing pages are crawlable; the API, signed-in areas
 * (incl. their print routes) and account-only auth flows are not. Those areas also send
 * `X-Robots-Tag: noindex` (next.config.ts) in case they're linked from elsewhere.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/api/',
        '/parent',
        '/student',
        '/admin',
        '/onboarding',
        '/reset-password',
        '/forgot-password',
      ],
    },
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
