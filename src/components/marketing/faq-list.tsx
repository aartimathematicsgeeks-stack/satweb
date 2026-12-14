import { faqJsonLd, type FaqItem } from '@/features/public/structured-data';
import { JsonLd } from './json-ld';

/** Visible question/answer list plus matching FAQPage structured data (same text). */
export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <>
      <dl className="grid gap-x-12 md:grid-cols-2">
        {items.map((f) => (
          <div key={f.q} className="flex flex-col gap-2 border-t border-border py-6">
            <dt className="font-display text-xl font-extrabold text-ink">{f.q}</dt>
            <dd className="text-ink-secondary">{f.a}</dd>
          </div>
        ))}
      </dl>
      <JsonLd data={faqJsonLd(items)} />
    </>
  );
}
