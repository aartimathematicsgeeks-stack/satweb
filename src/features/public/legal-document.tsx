import { Mail } from 'lucide-react';
import { brand } from '@/lib/config';
import { PageHero } from '@/components/marketing/section';
import { ArticleBody } from './article-body';
import { effectiveDate, type LegalDocument } from './legal';

/** Server-rendered legal document with effective date, contact and a table of contents. */
export function LegalDocumentView({ doc }: { doc: LegalDocument }) {
  return (
    <>
      <PageHero
        eyebrow={`Effective ${effectiveDate(doc.version)}`}
        title={doc.title}
        intro={doc.summary}
      >
        <p className="flex flex-wrap items-center gap-2 text-sm text-ink-secondary">
          <Mail className="size-4 text-primary" aria-hidden />
          Questions? Write to{' '}
          <a
            href={`mailto:${brand.supportEmail}`}
            className="font-bold text-primary hover:underline"
          >
            {brand.supportEmail}
          </a>
        </p>
      </PageHero>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-8 lg:grid-cols-[240px_1fr]">
        <nav aria-label="Contents" className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="text-xs font-bold tracking-widest text-muted uppercase">Contents</h2>
          <ol className="mt-3 flex flex-col gap-1 text-sm">
            {doc.sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="inline-flex min-h-8 items-center font-semibold text-ink-secondary hover:text-primary"
                >
                  {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <article className="flex max-w-3xl flex-col gap-10">
          {doc.sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-24">
              <h2 id={`${s.id}-h`} className="mb-4 text-2xl font-extrabold tracking-tight">
                {s.heading}
              </h2>
              <ArticleBody blocks={s.blocks} headingLevel={3} />
            </section>
          ))}
          <p className="text-sm text-muted">
            {brand.companyName === brand.productName
              ? ''
              : `${brand.productName} is a product of ${brand.companyName}. `}
            Effective {effectiveDate(doc.version)} (version {doc.version}).
          </p>
        </article>
      </div>
    </>
  );
}
