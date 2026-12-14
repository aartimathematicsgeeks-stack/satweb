import type { DailyActivityPoint } from '@/shared/types';
import { cn } from '@/lib/cn';
import {
  activityDayLabel,
  dayMonth,
  formatMinutes,
  formatPercent,
  summariseActivity,
  weekdayShort,
} from '../format';

/**
 * Accessible bar chart of learning minutes per day. Bars are decorative; each day has a
 * screen-reader description, and a text summary leads the figure.
 */
export function ActivityChart({
  points,
  goalMinutes,
  title = 'Learning minutes per day',
}: {
  points: DailyActivityPoint[];
  goalMinutes?: number;
  title?: string;
}) {
  const summary = summariseActivity(points);
  const max = Math.max(1, goalMinutes ?? 0, ...points.map((p) => p.minutes));
  const goalPct = goalMinutes ? Math.min(100, (goalMinutes / max) * 100) : null;
  const dense = points.length > 10;
  const empty = summary.activeDays === 0;
  const summaryText = empty
    ? 'No learning activity in this period yet.'
    : `${formatMinutes(summary.totalMinutes)} over ${summary.activeDays} active ${summary.activeDays === 1 ? 'day' : 'days'}` +
      (summary.questions > 0
        ? ` · ${summary.questions} ${summary.questions === 1 ? 'question' : 'questions'} (${formatPercent(summary.accuracy)} correct)`
        : '');

  return (
    <figure className="flex flex-col gap-4">
      <figcaption className="flex flex-col gap-0.5">
        <span className="font-bold">{title}</span>
        <span className="text-sm text-muted" aria-live="polite">
          {summaryText}
        </span>
      </figcaption>
      <div className="relative">
        {goalPct !== null && !empty ? (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 border-t-2 border-dashed border-warning"
            style={{ bottom: `calc(${goalPct}% * 0.8 + 1.375rem)` }}
          >
            <span className="absolute -top-5 right-0 rounded bg-warning-soft px-1.5 text-[11px] font-bold text-warning-ink">
              Goal {goalMinutes} min
            </span>
          </div>
        ) : null}
        <ul
          aria-label={title}
          className={cn('flex h-48 items-end', dense ? 'gap-0.5' : 'gap-2 sm:gap-3')}
        >
          {points.map((p, i) => {
            const pct = (p.minutes / max) * 100;
            const showLabel = !dense || i % 5 === 0 || i === points.length - 1;
            return (
              <li
                key={p.date}
                className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5"
              >
                <span className="sr-only">{activityDayLabel(p)}</span>
                <div aria-hidden className="flex h-[80%] w-full items-end justify-center">
                  <div
                    className={cn(
                      'w-full rounded-t-lg transition-[height] duration-500',
                      dense ? 'max-w-3' : 'max-w-10',
                      p.minutes > 0
                        ? goalMinutes && p.minutes >= goalMinutes
                          ? 'bg-success'
                          : 'bg-primary'
                        : 'bg-surface-muted',
                    )}
                    style={{ height: p.minutes > 0 ? `${Math.max(4, pct)}%` : '4px' }}
                    title={activityDayLabel(p)}
                  />
                </div>
                <span
                  aria-hidden
                  className={cn(
                    'h-4 text-[11px] font-bold whitespace-nowrap text-muted',
                    !showLabel && 'invisible',
                  )}
                >
                  {dense ? dayMonth(p.date) : weekdayShort(p.date)}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
      {goalMinutes ? (
        <p aria-hidden className="flex flex-wrap gap-4 text-xs text-muted">
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm bg-success" /> Goal reached
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm bg-primary" /> Some learning
          </span>
        </p>
      ) : null}
    </figure>
  );
}
