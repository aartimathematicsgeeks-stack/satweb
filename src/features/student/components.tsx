'use client';

import type { UseQueryResult } from '@tanstack/react-query';
import {
  ArrowLeft,
  Atom,
  BookOpen,
  Calculator,
  FlaskConical,
  Globe,
  Leaf,
  Lock,
  Sigma,
  type LucideIcon,
} from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { DailyActivityPoint } from '@/shared/types';
import { ErrorState, LoadingState } from '@/components/ui';
import { cn } from '@/lib/cn';
import { classifyError, friendly } from './errors';
import { solid, tint, weekday } from './format';

/** Renders loading / error states for a query, then the children with data. */
export function QueryView<T>({
  query,
  children,
  loadingLabel,
  errorTitle,
}: {
  query: UseQueryResult<T>;
  children: (data: T) => ReactNode;
  loadingLabel?: string;
  errorTitle?: string;
}) {
  if (query.isPending) return <LoadingState label={loadingLabel} />;
  if (query.isError) {
    // Expired sessions are handled globally by the session guard.
    if (classifyError(query.error) === 'auth') return <LoadingState />;
    if (classifyError(query.error) === 'entitlement') return <AskParent />;
    return (
      <ErrorState
        error={friendly(query.error)}
        title={errorTitle}
        onRetry={() => void query.refetch()}
      />
    );
  }
  return <>{children(query.data)}</>;
}

const ICONS: Record<string, LucideIcon> = {
  calculator: Calculator,
  sigma: Sigma,
  math: Calculator,
  maths: Calculator,
  flask: FlaskConical,
  'flask-conical': FlaskConical,
  science: FlaskConical,
  atom: Atom,
  leaf: Leaf,
  globe: Globe,
  book: BookOpen,
};

/** Subject icon in a softly tinted rounded square. */
export function SubjectIcon({
  icon,
  color,
  size = 44,
}: {
  icon: string | null | undefined;
  color: string | null | undefined;
  size?: number;
}) {
  const Icon = ICONS[(icon ?? '').toLowerCase()] ?? BookOpen;
  return (
    <span
      aria-hidden
      className="inline-flex shrink-0 items-center justify-center rounded-2xl"
      style={{ width: size, height: size, background: tint(color, 0.14), color: solid(color) }}
    >
      <Icon style={{ width: size * 0.5, height: size * 0.5 }} />
    </span>
  );
}

/** "Ask your parent" card for plan limits (402 ENTITLEMENT_REQUIRED). Never shows prices to students. */
export function AskParent({ what = 'this', compact }: { what?: string; compact?: boolean }) {
  return (
    <div
      role="status"
      className={cn('flex items-start gap-3 rounded-2xl bg-grape-soft', compact ? 'p-4' : 'p-6')}
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface">
        <Lock className="size-5 text-grape" aria-hidden />
      </span>
      <div className="flex flex-col gap-1">
        <p className="font-extrabold">Not in your current plan</p>
        <p className="text-sm text-ink-secondary">
          To use {what}, your parent needs to update the plan from their account. You can keep
          studying with skill lessons in the meantime.
        </p>
      </div>
    </div>
  );
}

/** Back link used at the top of nested pages. */
export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center gap-1.5 self-start rounded-full pr-3 text-sm font-bold text-primary hover:underline"
    >
      <ArrowLeft className="size-4" aria-hidden />
      {children}
    </Link>
  );
}

/** Mini bar chart of the last 7 days (minutes or XP), with an accessible table fallback. */
export function WeekChart({
  days,
  metric = 'minutes',
  goal,
}: {
  days: DailyActivityPoint[];
  metric?: 'minutes' | 'xp' | 'questionsAttempted';
  goal?: number;
}) {
  const values = days.map((d) => d[metric]);
  const max = Math.max(1, goal ?? 0, ...values);
  const unit = metric === 'minutes' ? 'min' : metric === 'xp' ? 'XP' : 'questions';
  if (!days.length)
    return <p className="text-sm text-muted">No activity yet this week. Start today.</p>;
  return (
    <figure className="flex flex-col gap-2">
      <div className="flex h-28 items-end gap-2" aria-hidden>
        {days.map((d) => {
          const v = d[metric];
          const met = goal !== undefined && v >= goal && goal > 0;
          return (
            <div
              key={d.date}
              className="flex h-full flex-1 flex-col items-center justify-end gap-1"
            >
              <span className="text-[11px] font-bold text-muted">{v > 0 ? v : ''}</span>
              <div
                className={cn(
                  'w-full max-w-9 rounded-t-lg transition-[height] duration-500',
                  met ? 'bg-success' : v > 0 ? 'bg-primary' : 'bg-surface-muted',
                )}
                style={{ height: `${Math.max(6, (v / max) * 100)}%` }}
              />
            </div>
          );
        })}
      </div>
      <div className="flex gap-2" aria-hidden>
        {days.map((d) => (
          <span key={d.date} className="flex-1 text-center text-xs font-bold text-muted">
            {weekday(d.date)}
          </span>
        ))}
      </div>
      <table className="sr-only">
        <caption>Activity in the last 7 days ({unit})</caption>
        <tbody>
          {days.map((d) => (
            <tr key={d.date}>
              <th scope="row">{d.date}</th>
              <td>
                {d[metric]} {unit}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

/** Small labelled mastery meter (server value; null = not started). */
export function MasteryMeter({ value, label }: { value: number | null; label: string }) {
  const pct = value === null ? 0 : Math.round(Math.max(0, Math.min(1, value)) * 100);
  const color =
    value === null
      ? 'bg-border'
      : value >= 0.8
        ? 'bg-success'
        : value >= 0.5
          ? 'bg-primary'
          : 'bg-warning';
  return (
    <div className="flex items-center gap-2">
      <div
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        aria-valuetext={value === null ? 'Not started' : `${pct}%`}
        className="h-2 w-20 overflow-hidden rounded-full bg-surface-muted"
      >
        <div className={cn('h-full rounded-full', color)} style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs font-bold text-muted">{value === null ? 'New' : `${pct}%`}</span>
    </div>
  );
}
