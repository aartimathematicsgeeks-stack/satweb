'use client';

import {
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  ScanSearch,
  Search,
  Wrench,
} from 'lucide-react';
import { useState } from 'react';
import type { MistakeListItem } from '@/shared/types';
import {
  Badge,
  Banner,
  Button,
  CardLink,
  EmptyState,
  Page,
  PageHeader,
  Segmented,
} from '@/components/ui';
import { RichText } from '@/features/content/rich-text';
import { useStartPractice } from '@/features/practice/hooks';
import { QueryView } from '@/features/student/components';
import { friendlyError } from '@/features/student/errors';
import { MISTAKE_TONE, mistakeLabel, shortDate, whenDue } from './format';
import { useMistakeList, useMistakeSummary } from './hooks';
import { LeakageCard } from './leakage';

const STEPS = [
  {
    icon: Search,
    title: 'Discover it',
    text: 'Every miss is logged with the likely reason: a concept gap, a slip, a misread or a trap.',
  },
  {
    icon: Wrench,
    title: 'Fix it',
    text: 'Relearn the skill, then retest it with a fresh question right away.',
  },
  {
    icon: CheckCircle2,
    title: 'Master it',
    text: 'Retests come back after 3 days and a week. Three in a row and the mistake is fixed.',
  },
];

export function ReviewLabScreen() {
  const summary = useMistakeSummary();
  const [status, setStatus] = useState<'OPEN' | 'FIXED'>('OPEN');
  const [page, setPage] = useState(1);
  const list = useMistakeList(status, page);
  const starter = useStartPractice();
  const due = summary.data?.dueNow ?? 0;

  return (
    <Page>
      <div className="flex flex-col gap-8">
        <PageHeader
          eyebrow="Mistake Detective"
          title="Review Lab"
          subtitle="Every wrong answer has a reason. Discover it, fix it, master it."
          actions={
            <Button
              size="lg"
              icon={ScanSearch}
              disabled={!due}
              loading={starter.isPending}
              onClick={() => starter.start({ mode: 'REVIEW', questionCount: Math.min(10, due) })}
            >
              {due
                ? `Start ${due > 10 ? '10' : due} ${due === 1 ? 'retest' : 'retests'}`
                : 'No retests due'}
            </Button>
          }
        />
        {starter.error ? (
          <Banner tone="warning" title="Couldn’t start the review">
            {starter.problem === 'entitlement'
              ? 'You’ve reached today’s practice limit. Come back tomorrow, or ask your parent about the plan.'
              : friendlyError(starter.error)}
          </Banner>
        ) : !due && summary.data?.nextDueAt ? (
          <p className="flex items-center gap-2 text-sm text-muted">
            <CalendarClock className="size-4" aria-hidden /> Next retest{' '}
            {whenDue(summary.data.nextDueAt)}.
          </p>
        ) : null}

        <ol className="grid gap-3 sm:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-3 rounded-2xl bg-surface-muted p-4">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-surface text-accent">
                <s.icon className="size-5" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-extrabold">
                  {i + 1}. {s.title}
                </p>
                <p className="text-sm text-ink-secondary">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <QueryView query={summary} loadingLabel="Loading your review">
          {(data) => <LeakageCard summary={data} />}
        </QueryView>

        <section className="flex flex-col gap-4" aria-labelledby="error-log">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="error-log" className="text-xl font-bold">
              Error log
            </h2>
            <Segmented
              label="Show"
              value={status}
              onChange={(v) => {
                setStatus(v);
                setPage(1);
              }}
              options={[
                { value: 'OPEN', label: 'To fix' },
                { value: 'FIXED', label: 'Fixed' },
              ]}
            />
          </div>
          <QueryView query={list} loadingLabel="Loading your error log">
            {(data) =>
              data.items.length ? (
                <>
                  <ul className="flex flex-col gap-3">
                    {data.items.map((m) => (
                      <li key={m.id}>
                        <MistakeRow m={m} />
                      </li>
                    ))}
                  </ul>
                  {Math.ceil(data.total / data.pageSize) > 1 ? (
                    <div className="flex items-center justify-between gap-3">
                      <Button
                        variant="ghost"
                        disabled={page <= 1}
                        onClick={() => setPage(page - 1)}
                      >
                        Previous
                      </Button>
                      <span className="text-sm text-muted">
                        Page {data.page} of {Math.ceil(data.total / data.pageSize)}
                      </span>
                      <Button
                        variant="ghost"
                        disabled={page >= Math.ceil(data.total / data.pageSize)}
                        onClick={() => setPage(page + 1)}
                      >
                        Next
                      </Button>
                    </div>
                  ) : null}
                </>
              ) : (
                <EmptyState
                  icon={status === 'OPEN' ? ScanSearch : CheckCircle2}
                  title={status === 'OPEN' ? 'Nothing to fix right now' : 'No fixed mistakes yet'}
                  message={
                    status === 'OPEN'
                      ? 'Questions you miss in practice and mock tests land here, with the reason behind each one.'
                      : 'A mistake counts as fixed after three correct retests in a row.'
                  }
                />
              )
            }
          </QueryView>
        </section>
      </div>
    </Page>
  );
}

function StepDots({ step, steps }: { step: number; steps: number }) {
  return (
    <span className="flex gap-1" aria-label={`${step} of ${steps} retests passed`}>
      {Array.from({ length: steps }, (_, i) => (
        <span
          key={i}
          className={`size-2 rounded-full ${i < step ? 'bg-success' : 'bg-border'}`}
          aria-hidden
        />
      ))}
    </span>
  );
}

function MistakeRow({ m }: { m: MistakeListItem }) {
  return (
    <CardLink href={`/student/review/${m.id}`} className="flex items-center gap-4 p-4">
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={MISTAKE_TONE[m.type]}>{mistakeLabel(m.type)}</Badge>
          <span className="text-xs font-semibold text-muted">
            {m.subject.name} · {m.chapter.title} · {m.topic.title}
          </span>
          {m.missCount > 1 ? <Badge tone="danger">Missed {m.missCount}×</Badge> : null}
          {m.source === 'EXAM' ? <Badge>Mock test</Badge> : null}
        </div>
        <RichText text={m.preview} variant="small" className="line-clamp-2 text-ink" />
        <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
          {m.status === 'FIXED' ? (
            <span className="font-semibold text-success-ink">
              Fixed {m.fixedAt ? shortDate(m.fixedAt) : ''}
            </span>
          ) : m.due ? (
            <span className="font-semibold text-accent-ink">Retest due now</span>
          ) : (
            <span>Next retest {whenDue(m.nextReviewAt)}</span>
          )}
          <StepDots step={m.reviewStep} steps={m.reviewSteps} />
          <span>Missed {shortDate(m.lastMissedAt)}</span>
        </div>
      </div>
      <ChevronRight className="size-5 shrink-0 text-muted" aria-hidden />
    </CardLink>
  );
}
