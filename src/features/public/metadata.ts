import type { Metadata } from 'next';
import { brand } from '@/lib/config';
import { absoluteUrl } from '@/lib/site-url';

/** Default home-page title (also the root layout's default). */
export const HOME_TITLE = `${brand.productName} by ${brand.companyName}: Digital SAT Prep, Practice & Full-Length Mocks`;

/**
 * The site-wide share card (app/opengraph-image.tsx). A page that sets `openGraph` replaces
 * the inherited one — including the file-based image — so it's attached explicitly here.
 */
export const SHARE_IMAGE = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: `${brand.productName}: Digital SAT preparation`,
};

/**
 * Per-page SEO metadata: canonical URL (absolute, on the canonical www origin), Open Graph
 * and Twitter card with the site-wide share image. Descriptions are clamped to 155 chars.
 *
 * `title` is the page name — the root layout's template appends " · {brand}". Pass
 * `{ absolute }` (see `seoTitle`) when the suffix would push it past ~60 characters. Omit it
 * for the home page.
 */
export function pageMetadata({
  title,
  description,
  path,
  noIndex,
  article,
}: {
  title?: string | { absolute: string };
  description: string;
  path: string;
  noIndex?: boolean;
  /** An article page: Open Graph type `article` with its last-modified date (YYYY-MM-DD). */
  article?: { modified: string };
}): Metadata {
  description = clampDescription(description);
  const ogTitle =
    title === undefined
      ? HOME_TITLE
      : typeof title === 'string'
        ? `${title} · ${brand.productName}`
        : title.absolute;
  const url = absoluteUrl(path);
  return {
    ...(title !== undefined ? { title } : {}),
    description,
    alternates: { canonical: url },
    openGraph: {
      title: ogTitle,
      description,
      url,
      siteName: brand.productName,
      locale: 'en_US',
      images: [SHARE_IMAGE],
      ...(article ? { type: 'article', modifiedTime: article.modified } : { type: 'website' }),
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description,
      images: [SHARE_IMAGE.url],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}

/** Shortens text to `max` characters at a word boundary, with an ellipsis. */
export function clampDescription(text: string, max = 155): string {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  const space = cut.lastIndexOf(' ');
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,;:.–-]+$/, '')}…`;
}
