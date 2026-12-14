/**
 * schema.org JSON-LD builders for the public site (pure: no React, no I/O). Render with
 * <JsonLd> (components/marketing/json-ld.tsx), which serialises via `serializeJsonLd`.
 * Every value must also be visible on the page it's rendered on.
 */
import type { PlanDto } from '@/shared/types';
import { paymentsEnabled, type BrandConfig } from '@/shared/constants';
import { currencyDecimals, toMajor } from '@/shared/billing/promo';

export type JsonLdObject = { [key: string]: unknown };

/**
 * JSON for a <script type="application/ld+json"> body. Escapes characters that could end
 * the script element or break parsing (`<`, `>`, `&`, U+2028/2029); per the Next.js JSON-LD
 * guide, plain JSON.stringify isn't safe to inline.
 */
export function serializeJsonLd(data: JsonLdObject | JsonLdObject[]): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

const orgId = (origin: string) => `${origin}/#organization`;
const siteId = (origin: string) => `${origin}/#website`;

export function organizationJsonLd(origin: string, brand: BrandConfig): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': orgId(origin),
    name: brand.productName,
    url: `${origin}/`,
    logo: `${origin}/brand/badge-512.png`,
    email: brand.supportEmail,
    description: brand.tagline,
    parentOrganization: { '@type': 'Organization', name: brand.companyName },
    ...(brand.youtubeUrl ? { sameAs: [brand.youtubeUrl] } : {}),
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: brand.supportEmail,
      availableLanguage: ['English'],
    },
  };
}

export function websiteJsonLd(origin: string, brand: BrandConfig): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': siteId(origin),
    name: brand.productName,
    url: `${origin}/`,
    inLanguage: 'en-US',
    publisher: { '@id': orgId(origin) },
  };
}

export interface Crumb {
  name: string;
  /** Site path ("/digital-sat"). */
  path: string;
}

export function breadcrumbJsonLd(origin: string, crumbs: Crumb[]): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${origin}${c.path}`,
    })),
  };
}

export interface FaqItem {
  q: string;
  a: string;
}

export function faqJsonLd(items: FaqItem[]): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

/** Major-unit decimal string ("299.00"; "980" for JPY) for schema.org prices. */
export function priceString(amountMinor: number, currency = 'USD'): string {
  return toMajor(amountMinor, currency).toFixed(currencyDecimals(currency));
}

/**
 * One Product per subscription plan with an Offer per price (currency × interval). The free
 * plan is a single zero-price offer. Prices come from the database, never hard-coded.
 */
export function plansJsonLd(origin: string, brand: BrandConfig, plans: PlanDto[]): JsonLdObject[] {
  return plans
    .filter((p) => p.isActive)
    .map((p) => {
      const offers = p.isFree
        ? [
            {
              '@type': 'Offer',
              price: '0',
              priceCurrency: p.prices[0]?.currency ?? 'USD',
              availability: 'https://schema.org/InStock',
              url: `${origin}/pricing`,
            },
          ]
        : p.prices.map((pr) => ({
            '@type': 'Offer',
            price: priceString(pr.amountMinor, pr.currency),
            priceCurrency: pr.currency,
            availability: 'https://schema.org/InStock',
            url: `${origin}/pricing`,
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: priceString(pr.amountMinor, pr.currency),
              priceCurrency: pr.currency,
              referenceQuantity: {
                '@type': 'QuantitativeValue',
                value: 1,
                unitCode: pr.interval === 'YEAR' ? 'ANN' : 'MON',
              },
            },
          }));
      return {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: `${brand.productName} ${p.name}`,
        description: p.description,
        image: `${origin}/opengraph-image`,
        brand: { '@type': 'Brand', name: brand.productName },
        category: 'Online Digital SAT preparation subscription',
        offers,
      };
    })
    .filter((p) => (p.offers as unknown[]).length > 0);
}

/** A preparation course (e.g. the Digital SAT overview). */
export function courseJsonLd({
  origin,
  brand,
  path,
  name,
  description,
  educationalLevel,
  teaches,
}: {
  origin: string;
  brand: BrandConfig;
  path: string;
  name: string;
  description: string;
  educationalLevel: string;
  teaches: string[];
}): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name,
    description,
    url: `${origin}${path}`,
    inLanguage: 'en-US',
    educationalLevel,
    // Free plan with daily limits; the full library and mock tests need Premium. While payments
    // are switched off everything is free.
    isAccessibleForFree: !paymentsEnabled(),
    ...(teaches.length ? { teaches } : {}),
    provider: {
      '@type': 'Organization',
      '@id': orgId(origin),
      name: brand.productName,
      url: `${origin}/`,
    },
    hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online' },
    offers: {
      '@type': 'Offer',
      category: paymentsEnabled() ? 'Partially Free' : 'Free',
      price: '0',
      priceCurrency: 'USD',
      url: paymentsEnabled() ? `${origin}/pricing` : `${origin}/`,
    },
  };
}
