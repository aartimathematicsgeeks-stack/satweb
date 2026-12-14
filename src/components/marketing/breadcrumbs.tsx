import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import type { Crumb } from '@/features/public/structured-data';
import { breadcrumbJsonLd } from '@/features/public/structured-data';
import { siteOrigin } from '@/lib/site-url';
import { JsonLd } from './json-ld';

/** Visible breadcrumb trail plus matching BreadcrumbList structured data. Last crumb = page. */
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1 text-sm font-medium text-muted">
          {crumbs.map((c, i) => {
            const last = i === crumbs.length - 1;
            return (
              <li key={c.path} className="flex items-center gap-1">
                {last ? (
                  <span aria-current="page" className="text-ink-secondary">
                    {c.name}
                  </span>
                ) : (
                  <>
                    <Link
                      href={c.path}
                      className="rounded-sm underline-offset-4 hover:text-primary hover:underline"
                    >
                      {c.name}
                    </Link>
                    <ChevronRight className="size-3.5" aria-hidden />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbJsonLd(siteOrigin, crumbs)} />
    </>
  );
}
