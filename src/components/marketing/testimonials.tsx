import { Star } from 'lucide-react';
import type { PublicTestimonialDto } from '@/shared/types';
import { Section } from './section';

const countryNames = new Intl.DisplayNames(['en'], { type: 'region' });

function place(t: PublicTestimonialDto): string | null {
  let country: string | undefined;
  try {
    country = t.countryCode ? countryNames.of(t.countryCode) : undefined;
  } catch {
    country = undefined;
  }
  return [t.city, country].filter(Boolean).join(', ') || null;
}

function Stars({ rating }: { rating: number }) {
  return (
    <p className="flex gap-0.5" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          aria-hidden
          className={i < rating ? 'size-5 fill-warning text-warning' : 'size-5 text-border-strong'}
        />
      ))}
    </p>
  );
}

/** One published testimonial as a quote card. */
export function TestimonialCard({ t }: { t: PublicTestimonialDto }) {
  const where = place(t);
  return (
    <figure className="flex flex-col gap-4 rounded-card border border-border bg-surface p-6">
      {t.rating ? <Stars rating={t.rating} /> : null}
      <blockquote className="font-display text-lg leading-relaxed text-ink">
        <p>“{t.body}”</p>
      </blockquote>
      <figcaption className="flex items-center gap-3">
        <span
          aria-hidden
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-soft font-bold text-primary"
        >
          {t.authorName.trim().charAt(0).toUpperCase()}
        </span>
        <span className="flex flex-col">
          <span className="font-bold text-ink">{t.authorName}</span>
          {t.authorRole || where ? (
            <span className="text-sm text-muted">
              {[t.authorRole, where].filter(Boolean).join(' · ')}
            </span>
          ) : null}
        </span>
      </figcaption>
    </figure>
  );
}

/** A compact block of up to `max` testimonials (no page section), e.g. in the parent area. */
export function TestimonialQuotes({
  items,
  max = 2,
  title = 'What parents say',
}: {
  items: PublicTestimonialDto[];
  max?: number;
  title?: string;
}) {
  if (items.length === 0) return null;
  return (
    <section aria-label={title} className="flex flex-col gap-4">
      <h2 className="font-display text-xl font-extrabold">{title}</h2>
      <ul className="grid gap-4 md:grid-cols-2">
        {items.slice(0, max).map((t) => (
          <li key={t.id}>
            <TestimonialCard t={t} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Homepage band of published testimonials. Renders nothing when there are none. */
export function Testimonials({ items }: { items: PublicTestimonialDto[] }) {
  if (items.length === 0) return null;
  return (
    <Section
      id="testimonials"
      tone="surface"
      eyebrow="Parents say"
      title="What families tell us"
      intro="In their own words, from parents whose students practice with us."
    >
      <ul className="columns-1 gap-6 md:columns-2 lg:columns-3">
        {items.map((t) => {
          return (
            <li key={t.id} className="mb-6 break-inside-avoid">
              <TestimonialCard t={t} />
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
