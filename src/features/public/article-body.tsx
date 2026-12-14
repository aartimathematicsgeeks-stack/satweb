import { ArrowRight, Lightbulb } from 'lucide-react';
import Link from 'next/link';
import type { ArticleBlock } from './article-blocks';

/** Renders typed article/legal blocks as semantic HTML (server component). */
export function ArticleBody({
  blocks,
  headingLevel = 2,
}: {
  blocks: ArticleBlock[];
  headingLevel?: 2 | 3;
}) {
  const H = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <div className="flex flex-col gap-5 text-[17px] leading-8 text-ink-secondary">
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'h':
            return (
              <H key={i} className="mt-4 text-2xl font-extrabold tracking-tight text-ink">
                {b.text}
              </H>
            );
          case 'p':
            return <p key={i}>{b.text}</p>;
          case 'list': {
            const L = b.ordered ? 'ol' : 'ul';
            return (
              <L
                key={i}
                className={
                  b.ordered
                    ? 'flex list-decimal flex-col gap-2 pl-6 marker:font-bold marker:text-primary'
                    : 'flex list-disc flex-col gap-2 pl-6 marker:text-primary'
                }
              >
                {b.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </L>
            );
          }
          case 'links':
            return (
              <nav key={i} aria-label={b.title} className="flex flex-col gap-2">
                <p className="font-extrabold text-ink">{b.title}</p>
                <ul className="flex flex-col gap-1.5">
                  {b.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="inline-flex items-center gap-1.5 font-bold text-primary hover:underline"
                      >
                        {l.label} <ArrowRight className="size-4" aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            );
          case 'tip':
            return (
              <aside key={i} className="flex gap-3 rounded-card bg-warning-soft p-5">
                <Lightbulb className="mt-1 size-5 shrink-0 text-warning-ink" aria-hidden />
                <div>
                  <p className="font-extrabold text-ink">{b.title}</p>
                  <p className="text-ink-secondary">{b.text}</p>
                </div>
              </aside>
            );
        }
      })}
    </div>
  );
}
