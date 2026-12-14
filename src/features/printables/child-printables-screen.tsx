'use client';

import { ArrowLeft, Clock, FileDown, FileText, ListChecks, Lock, Target } from 'lucide-react';
import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import type { PrintableExamItem, PrintableSubjectItem, PrintablesCatalogDto } from '@/shared/types';
import {
  Badge,
  Banner,
  ButtonLink,
  Card,
  EmptyState,
  ErrorState,
  LoadingState,
  Page,
  PageHeader,
  Segmented,
  type SelectOption,
} from '@/components/ui';
import { errorMessage } from '@/lib/api';
import { useChildPrintables } from './hooks';
import { worksheetSearch } from './params';

const COUNTS: SelectOption<string>[] = ['10', '15', '20', '30'].map((v) => ({
  value: v,
  label: `${v} questions`,
}));

/** /parent/children/[id]/printables — mock test papers and worksheets to print for one child. */
export function ChildPrintablesScreen({ childId }: { childId: string }) {
  const query = useChildPrintables(childId);
  return (
    <Page>
      <Link
        href={`/parent/children/${childId}`}
        className="inline-flex min-h-11 w-fit items-center gap-1.5 font-bold text-primary hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden /> Progress
      </Link>
      {query.isPending ? (
        <LoadingState label="Loading papers and worksheets…" />
      ) : query.isError ? (
        <ErrorState
          error={new Error(errorMessage(query.error))}
          onRetry={() => void query.refetch()}
        />
      ) : (
        <Printables childId={childId} catalogue={query.data} />
      )}
    </Page>
  );
}

function Printables({
  childId,
  catalogue: c,
}: {
  childId: string;
  catalogue: PrintablesCatalogDto;
}) {
  return (
    <>
      <PageHeader
        eyebrow={`${c.displayName} · ${c.className}`}
        title="Worksheets & papers"
        subtitle="Print fresh mock test papers and chapter worksheets for practice away from the screen. Each one comes with an answer key on separate pages."
      />
      {c.worksheetsToday ? <WorksheetAllowance {...c.worksheetsToday} /> : null}
      <PrintablesPicker
        classLabel={c.className}
        exams={c.exams}
        subjects={c.subjects}
        examHref={(templateId) => `/parent/print/${childId}/exam/${templateId}`}
        worksheetHref={(q) => `/parent/print/${childId}/worksheet${worksheetSearch(q)}`}
        locked={
          <ButtonLink href="/parent/billing" variant="secondary" size="sm" icon={Lock}>
            Included in the paid plan
          </ButtonLink>
        }
      />
    </>
  );
}

export interface PrintablesPickerProps {
  /** e.g. "Digital SAT" (used in the empty message). */
  classLabel: string;
  exams: PrintableExamItem[];
  subjects: PrintableSubjectItem[];
  examHref: (templateId: string) => string;
  worksheetHref: (q: { chapterId?: string; topicId?: string; count: number }) => string;
  /** Shown instead of the download button when a paper needs a plan the viewer doesn't have. */
  locked: ReactNode;
}

/** Mock test papers and chapter/topic worksheets to print (for a child or a whole class). */
export function PrintablesPicker({
  classLabel,
  exams,
  subjects,
  examHref,
  worksheetHref: hrefFor,
  locked,
}: PrintablesPickerProps) {
  const [count, setCount] = useState('15');
  const worksheetHref = (q: { chapterId?: string; topicId?: string }) =>
    hrefFor({ ...q, count: Number(count) });
  return (
    <>
      <section className="flex flex-col gap-3" aria-labelledby="papers-heading">
        <h2 id="papers-heading" className="text-xl font-bold">
          Mock test papers
        </h2>
        {exams.length ? (
          <ul className="grid gap-3 md:grid-cols-2">
            {exams.map((e) => (
              <li key={e.id}>
                <Card className="flex h-full flex-col gap-3 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      {e.examination ? (
                        <p className="text-xs font-bold tracking-widest text-primary uppercase">
                          {e.examination.name}
                        </p>
                      ) : null}
                      <p className="font-extrabold">{e.title}</p>
                    </div>
                    {e.isFree ? <Badge tone="success">Free</Badge> : null}
                  </div>
                  <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-4" aria-hidden /> {e.durationMinutes} min
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <ListChecks className="size-4" aria-hidden /> {e.totalQuestions} questions
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Target className="size-4" aria-hidden /> {e.totalMarks} marks
                    </span>
                  </p>
                  <div className="mt-auto">
                    {e.downloadable ? (
                      <ButtonLink
                        href={examHref(e.id)}
                        icon={FileDown}
                        size="sm"
                        aria-label={`Download PDF: ${e.title}`}
                      >
                        Download PDF
                      </ButtonLink>
                    ) : (
                      locked
                    )}
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-2xl bg-surface-muted p-4 text-sm text-muted">
            No mock tests are published for {classLabel} yet.
          </p>
        )}
      </section>

      <section className="flex flex-col gap-4" aria-labelledby="worksheets-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="worksheets-heading" className="text-xl font-bold">
            Worksheets
          </h2>
          <div className="overflow-x-auto">
            <Segmented
              label="Questions per worksheet"
              options={COUNTS}
              value={count}
              onChange={setCount}
            />
          </div>
        </div>
        {subjects.length ? (
          subjects.map((s) => (
            <div key={s.id} className="flex flex-col gap-2">
              <h3 className="font-extrabold">{s.name}</h3>
              <ul className="flex flex-col gap-2">
                {s.chapters.map((ch) => (
                  <li key={ch.id}>
                    <Card className="flex flex-col gap-3 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="font-bold">{ch.title}</p>
                          <p className="text-xs text-muted">
                            {ch.questionsAvailable > 0
                              ? `${ch.questionsAvailable} questions to draw from`
                              : 'Questions coming soon'}
                          </p>
                        </div>
                        {ch.questionsAvailable > 0 ? (
                          <ButtonLink
                            href={worksheetHref({ chapterId: ch.id })}
                            variant="secondary"
                            size="sm"
                            icon={FileText}
                            aria-label={`Chapter worksheet: ${ch.title}`}
                          >
                            Worksheet
                          </ButtonLink>
                        ) : null}
                      </div>
                      {ch.topics.some((tp) => tp.questionsAvailable > 0) ? (
                        <div className="flex flex-wrap gap-2">
                          {ch.topics
                            .filter((tp) => tp.questionsAvailable > 0)
                            .map((tp) => (
                              <Link
                                key={tp.id}
                                href={worksheetHref({ topicId: tp.id })}
                                aria-label={`Topic worksheet: ${tp.title}`}
                                className="inline-flex min-h-9 items-center gap-1.5 rounded-full border-[1.5px] border-border px-3.5 text-sm font-semibold text-ink-secondary hover:border-primary hover:text-primary"
                              >
                                <FileText className="size-3.5" aria-hidden /> {tp.title}
                              </Link>
                            ))}
                        </div>
                      ) : null}
                    </Card>
                  </li>
                ))}
              </ul>
            </div>
          ))
        ) : (
          <EmptyState icon={FileText} title="No chapters yet" message="Check back soon." />
        )}
      </section>
    </>
  );
}

/** Free plan: how many of today's worksheets are left, with the way to unlimited. */
function WorksheetAllowance({ limit, used }: { limit: number; used: number }) {
  const left = Math.max(0, limit - used);
  return (
    <Banner
      tone={left ? 'info' : 'warning'}
      title={
        left
          ? `Free plan: ${left} of ${limit} downloads left today`
          : `You’ve used today’s ${limit} free downloads`
      }
      action={
        <ButtonLink href="/parent/billing" size="sm" variant={left ? 'secondary' : 'primary'}>
          Get Premium
        </ButtonLink>
      }
    >
      {left
        ? `Use them for any worksheet or mock test paper (Free papers never count). Each one counts once a day; opening it again is free. Premium gives unlimited downloads.`
        : `You can open today’s downloads again, or come back tomorrow. Premium gives unlimited worksheets and the full mock-paper library.`}
    </Banner>
  );
}
