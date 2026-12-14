import { serializeJsonLd, type JsonLdObject } from '@/features/public/structured-data';

/**
 * Structured data for search engines, rendered as a native script tag (not next/script — it
 * isn't executable code). The payload is escaped by `serializeJsonLd`.
 */
export function JsonLd({ data }: { data: JsonLdObject | JsonLdObject[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
