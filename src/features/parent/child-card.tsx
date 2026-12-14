'use client';

import type { UseQueryResult } from '@tanstack/react-query';
import { BarChart3, CalendarDays, Flame, Pencil, Play, Sparkles, Target } from 'lucide-react';
import Link from 'next/link';
import type { StudentProgressReport, StudentSummary } from '@/shared/types';
import { Button, ButtonLink, ProgressBar, Skeleton, StudentAvatar } from '@/components/ui';
import { errorMessage } from '@/lib/api';
import { daysUntil } from '@/shared/sat';
import { goalLabel, goalProgress, gradeLabel, overallAccuracy, streakLabel } from './format';

export interface ChildCardProps {
  child: StudentSummary;
  progress: Pick<UseQueryResult<StudentProgressReport>, 'data' | 'isError' | 'isPending'>;
  onOpen: () => void;
  opening: boolean;
  openError?: unknown;
}

/** Child summary card on the parent home: identity, today's goal, streak, level, accuracy. */
export function ChildCard({ child, progress, onOpen, opening, openError }: ChildCardProps) {
  const p = progress.data;
  const acc = p ? overallAccuracy(p.totals) : null;
  const goal = p ? goalProgress(p.todayMinutes, p.dailyGoalMinutes || child.dailyGoalMinutes) : 0;
  return (
    <article
      aria-labelledby={`child-${child.id}`}
      className="flex flex-col gap-5 rounded-card border border-border bg-surface p-5 shadow-card sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-4">
          <StudentAvatar avatar={child.avatar} size={56} />
          <div className="min-w-0">
            <h2 id={`child-${child.id}`} className="truncate text-xl font-extrabold">
              {child.displayName}
            </h2>
            <p className="text-sm text-muted">
              {gradeLabel(child)}
              {child.curriculum.name !== gradeLabel(child) ? ` · ${child.curriculum.name}` : ''}
            </p>
          </div>
        </div>
        <Link
          href={`/parent/children/${child.id}/edit`}
          aria-label={`Edit ${child.displayName}’s profile`}
          className="flex size-11 shrink-0 items-center justify-center rounded-full text-muted hover:bg-surface-muted hover:text-ink"
        >
          <Pencil className="size-5" aria-hidden />
        </Link>
      </div>

      <SatGoal child={child} />

      {p ? (
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between text-sm">
              <span className="font-bold">Today</span>
              <span className="text-muted">
                {goalLabel(p.todayMinutes, p.dailyGoalMinutes || child.dailyGoalMinutes)}
              </span>
            </div>
            <ProgressBar
              value={goal}
              label={`${child.displayName}’s daily goal`}
              color={goal >= 1 ? 'bg-success' : 'bg-primary'}
            />
          </div>
          <dl className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-warning-soft px-2 py-3">
              <dt className="flex items-center justify-center gap-1 text-xs font-bold text-warning-ink">
                <Flame className="size-3.5" aria-hidden /> Streak
              </dt>
              <dd className="mt-1 font-extrabold">{streakLabel(p.streak.current)}</dd>
            </div>
            <div className="rounded-xl bg-grape-soft px-2 py-3">
              <dt className="flex items-center justify-center gap-1 text-xs font-bold text-grape">
                <Sparkles className="size-3.5" aria-hidden /> Level
              </dt>
              <dd className="mt-1 font-extrabold">{p.level.level}</dd>
            </div>
            <div className="rounded-xl bg-info-soft px-2 py-3">
              <dt className="text-xs font-bold text-info-ink">Accuracy</dt>
              <dd
                className={
                  acc?.enough
                    ? 'mt-1 font-extrabold'
                    : 'mt-1 text-xs leading-5 font-bold text-ink-secondary'
                }
                title={acc?.detail}
              >
                {acc?.enough ? acc.value : 'Not enough data'}
              </dd>
            </div>
          </dl>
        </div>
      ) : progress.isError ? (
        <p className="text-sm text-muted">Progress isn’t available right now.</p>
      ) : (
        <div role="status" aria-label="Loading progress" className="flex flex-col gap-3">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-16 w-full" />
        </div>
      )}

      <div className="mt-auto flex flex-col gap-2">
        <div className="flex flex-wrap gap-2">
          <Button icon={Play} loading={opening} onClick={onOpen} className="flex-1">
            Open learning profile
          </Button>
          <ButtonLink
            href={`/parent/children/${child.id}`}
            variant="secondary"
            icon={BarChart3}
            className="flex-1"
          >
            View progress
          </ButtonLink>
        </div>
        <div aria-live="polite">
          {openError ? (
            <p className="text-sm font-semibold text-danger-ink">{errorMessage(openError)}</p>
          ) : null}
        </div>
      </div>
    </article>
  );
}

/** Target score and days to test day, when the parent has set them. */
function SatGoal({ child }: { child: StudentSummary }) {
  if (!child.targetScore && !child.testDate) return null;
  const days = child.testDate
    ? daysUntil(child.testDate, new Date().toLocaleDateString('en-CA'))
    : null;
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      {child.targetScore ? (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 font-bold text-primary">
          <Target className="size-4" aria-hidden /> Target {child.targetScore}
        </span>
      ) : null}
      {days !== null ? (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-muted px-3 py-1 font-bold text-ink-secondary">
          <CalendarDays className="size-4" aria-hidden />
          {days > 1
            ? `${days} days to test day`
            : days === 1
              ? 'Test day is tomorrow'
              : days === 0
                ? 'Test day is today'
                : 'Test date has passed'}
        </span>
      ) : null}
    </div>
  );
}
