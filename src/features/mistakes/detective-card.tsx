'use client';

import { BookOpen, CalendarClock, CheckCircle2, RotateCcw, ScanSearch, Timer } from 'lucide-react';
import { useState } from 'react';
import type { MistakeDiagnosisDto, ReviewProgressDto } from '@/shared/types';
import { MISTAKE_COPY, SELF_REPORT_TYPES, type SelfReportType } from '@/shared/mistakes';
import { Badge, Banner, ButtonLink } from '@/components/ui';
import { cn } from '@/lib/cn';
import { RichText } from '@/features/content/rich-text';
import { MISTAKE_TONE, mistakeLabel, whenDue } from './format';
import { useReportMistake } from './hooks';

const PACE_NOTE = {
  RUSHED: 'You also answered this much faster than this question usually takes.',
  TIME_PRESSURE: 'This one also took you more than twice the usual time.',
} as const;

/**
 * Shown under a wrong answer: the likely reason, the repair, the Review Lab plan, and a chance
 * for the student to say what actually happened (which then counts instead of the guess).
 */
export function MistakeDetectiveCard({
  mistake: initial,
  allowReport = true,
}: {
  mistake: MistakeDiagnosisDto;
  allowReport?: boolean;
}) {
  const [mistake, setMistake] = useState(initial);
  const report = useReportMistake();
  const copy = MISTAKE_COPY[mistake.type];
  const own = mistake.selfReport !== null;

  return (
    <section
      aria-labelledby={`md-${mistake.mistakeId}`}
      className="flex flex-col gap-4 rounded-2xl border border-accent/25 bg-accent-soft/50 p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center gap-2">
        <ScanSearch className="size-5 text-accent-ink" aria-hidden />
        <h3
          id={`md-${mistake.mistakeId}`}
          className="text-xs font-bold tracking-widest text-accent-ink uppercase"
        >
          Mistake Detective
        </h3>
        <Badge tone={MISTAKE_TONE[mistake.type]}>{mistakeLabel(mistake.type)}</Badge>
        {own ? <Badge>Your call</Badge> : null}
        {mistake.missCount > 1 ? (
          <Badge tone="danger" icon={RotateCcw}>
            Missed {mistake.missCount} times
          </Badge>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        {mistake.why && !own ? (
          <RichText text={mistake.why} variant="small" className="font-semibold text-ink" />
        ) : (
          <p className="text-sm font-semibold">{copy.meaning}</p>
        )}
        {mistake.pace && mistake.pace !== mistake.type ? (
          <p className="flex items-center gap-1.5 text-sm text-ink-secondary">
            <Timer className="size-4" aria-hidden /> {PACE_NOTE[mistake.pace]}
          </p>
        ) : null}
        <p className="text-sm">
          <span className="font-bold">Fix: </span>
          {copy.fix}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {mistake.lesson ? (
          <ButtonLink
            href={`/student/lesson/${mistake.lesson.id}`}
            variant="secondary"
            size="sm"
            icon={BookOpen}
          >
            Relearn: {mistake.lesson.title}
          </ButtonLink>
        ) : null}
        <p className="flex items-center gap-1.5 text-xs font-semibold text-ink-secondary">
          <CalendarClock className="size-4" aria-hidden />
          In your Review Lab: a fresh question on this skill now, another in 3 days, then this one
          again a week later.
        </p>
      </div>

      {allowReport ? (
        <div className="flex flex-col gap-2">
          <p className="text-xs font-bold text-ink-secondary">What went wrong? (optional)</p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="What went wrong?">
            {SELF_REPORT_TYPES.map((t: SelfReportType) => {
              const on = mistake.selfReport === t;
              return (
                <button
                  key={t}
                  type="button"
                  aria-pressed={on}
                  disabled={report.isPending}
                  onClick={() =>
                    report.mutate(
                      { id: mistake.mistakeId, type: t },
                      { onSuccess: (dto) => setMistake(dto) },
                    )
                  }
                  className={cn(
                    'cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition',
                    on
                      ? 'border-primary bg-primary text-white'
                      : 'border-border bg-surface hover:border-primary-border',
                  )}
                >
                  {MISTAKE_COPY[t].selfReport}
                </button>
              );
            })}
          </div>
          {report.isError ? (
            <p className="text-xs text-danger-ink">That didn’t save. Please try again.</p>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}

/** Shown after a Review Lab retest. */
export function ReviewProgressNote({ review }: { review: ReviewProgressDto }) {
  if (review.fixed)
    return (
      <Banner tone="success" title="Mistake fixed">
        You got this skill right {review.reviewSteps} times in a row, spread over time. It leaves
        your Review Lab.
      </Banner>
    );
  if (!review.correct)
    return (
      <Banner tone="warning" title="Not yet">
        This mistake starts its retests over. The next one comes {whenDue(review.nextReviewAt)}.
      </Banner>
    );
  return (
    <Banner tone="success" title={`Retest ${review.reviewStep} of ${review.reviewSteps} passed`}>
      <span className="inline-flex items-center gap-1.5">
        <CheckCircle2 className="size-4" aria-hidden /> Next retest {whenDue(review.nextReviewAt)}.
      </span>
    </Banner>
  );
}
