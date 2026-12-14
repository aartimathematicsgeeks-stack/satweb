import { CheckCircle2, CircleDot, RotateCcw, TrendingDown } from 'lucide-react';
import type { MistakeSummary } from '@/shared/types';
import type { MistakeType } from '@/shared/mistakes';
import { Card, Stat } from '@/components/ui';
import { MISTAKE_BAR, mistakeLabel } from './format';

/**
 * Score Leakage: where points were lost in the last 30 days, by SAT domain and by reason, plus
 * how many mistakes are open and fixed. Used by the student (Review Lab) and the parent.
 */
export function LeakageCard({
  summary,
  audience = 'student',
}: {
  summary: MistakeSummary;
  audience?: 'student' | 'parent';
}) {
  const you = audience === 'student';
  const max = Math.max(1, ...summary.leaks.map((l) => l.misses));
  const types = Object.entries(summary.byType)
    .filter(([, n]) => n)
    .sort((a, b) => b[1] - a[1]) as [MistakeType, number][];

  return (
    <Card className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h2 className="flex items-center gap-2 text-lg font-extrabold">
          <TrendingDown className="size-5 text-accent" aria-hidden />
          {you ? 'Where your points leak' : 'Where points leak'}
        </h2>
        <p className="text-sm text-muted">
          Questions missed in the last {summary.windowDays} days, by SAT domain and by reason.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Stat icon={CircleDot} value={summary.open} label="To fix" tone="warning" />
        <Stat icon={RotateCcw} value={summary.dueNow} label="Retests due" tone="info" />
        <Stat icon={CheckCircle2} value={summary.fixed} label="Fixed" tone="success" />
        <Stat
          icon={TrendingDown}
          value={summary.repeated}
          label="Missed twice or more"
          tone="danger"
        />
      </div>

      {summary.leaks.length ? (
        <>
          <ul className="flex flex-col gap-4">
            {summary.leaks.map((l) => (
              <li key={l.chapterId} className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                  <span className="font-bold">
                    {l.title}{' '}
                    <span className="text-xs font-semibold text-muted">{l.subject.name}</span>
                  </span>
                  <span className="text-muted">
                    {l.misses} missed
                    {l.topType ? (
                      <>
                        {' '}
                        · mostly{' '}
                        <span className="font-semibold text-ink">
                          {mistakeLabel(l.topType).toLowerCase()}
                        </span>
                      </>
                    ) : null}
                  </span>
                </div>
                <div
                  className="flex h-3 overflow-hidden rounded-full bg-surface-muted"
                  role="img"
                  aria-label={`${l.title}: ${Object.entries(l.byType)
                    .map(([t, n]) => `${n} ${mistakeLabel(t as MistakeType).toLowerCase()}`)
                    .join(', ')}`}
                  style={{ width: `${Math.max(8, (l.misses / max) * 100)}%` }}
                >
                  {(Object.entries(l.byType) as [MistakeType, number][])
                    .sort((a, b) => b[1] - a[1])
                    .map(([t, n]) => (
                      <span
                        key={t}
                        className={MISTAKE_BAR[t]}
                        style={{ width: `${(n / l.misses) * 100}%` }}
                      />
                    ))}
                </div>
              </li>
            ))}
          </ul>
          <ul
            className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-ink-secondary"
            aria-label="Reasons"
          >
            {types.map(([t, n]) => (
              <li key={t} className="flex items-center gap-1.5">
                <span className={`size-2.5 rounded-full ${MISTAKE_BAR[t]}`} aria-hidden />
                {mistakeLabel(t)} <span className="font-semibold text-ink">{n}</span>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="rounded-2xl bg-surface-muted p-4 text-sm text-muted">
          {summary.open || summary.fixed
            ? `No misses in the last ${summary.windowDays} days.`
            : you
              ? 'Nothing here yet. Missed questions from practice and mock tests will show up here with the reason behind each one.'
              : 'Nothing here yet. Missed questions from practice and mock tests show up here with the reason behind each one.'}
        </p>
      )}
    </Card>
  );
}
