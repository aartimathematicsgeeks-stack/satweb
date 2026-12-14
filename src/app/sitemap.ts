import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site-url';
import { paymentsEnabled } from '@/shared/constants';

type Entry = MetadataRoute.Sitemap[number];

const PAGES: {
  path: string;
  priority: number;
  changeFrequency: Entry['changeFrequency'];
}[] = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/how-it-works', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/digital-sat', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/pricing', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/free-assessment', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/about', priority: 0.5, changeFrequency: 'yearly' },
  { path: '/contact', priority: 0.4, changeFrequency: 'yearly' },
  { path: '/gift', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/terms', priority: 0.2, changeFrequency: 'yearly' },
  { path: '/privacy', priority: 0.2, changeFrequency: 'yearly' },
];

/** Pages that sell something; left out while payments are switched off (they answer 404). */
const PAYMENT_PAGES = new Set(['/pricing', '/gift']);

/** All indexable public URLs on the canonical origin. */
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.filter((p) => paymentsEnabled() || !PAYMENT_PAGES.has(p.path)).map((p) => ({
    url: absoluteUrl(p.path),
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}
