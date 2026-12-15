'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import type { StaffCalendarDay } from '@/shared/types';
import { Banner, Button, Card, IconButton, Skeleton } from '@/components/ui';
import { errorMessage } from '@/lib/api';
import { cn } from '@/lib/cn';
import { formatMinutes, formatPercent } from '@/features/parent/format';
import {
  dayLabel,
  dayLevel,
  leadingBlanks,
  monthLabel,
  shiftMonth,
  type DayLevel,
} from './calendar';
import { useStaffCalendar } from './hooks';
import { DayActivities } from './activity-log';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const LEVEL_CLASS: Record<DayLevel, string> = {
  none: 'bg-surface-muted text-muted',
  active: 'bg-sky-200 text-sky-950 ring-1 ring-sky-400',
  goal: 'bg-emerald-500 text-white ring-1 ring-emerald-600',
};
const LEGEND: { level: DayLevel; label: string }[] = [
  { level: 'none', label: 'No activity' },
  { level: 'active', label: 'Active, below daily goal' },
  { level: 'goal', label: 'Daily goal met' },
];

/**
 * Month calendar of a child's learning: grey = no activity, blue = active below the daily goal,
 * green = goal met. Picking a day shows that day's progress and every activity in it.
 */
export function ActivityCalendar({
  studentId,
  today,
  firstMonth,
  initialMonth,
  timeZone,
}: {
  studentId: string;
  /** Today in the child's time zone (YYYY-MM-DD). */
  today: string;
  /** Earliest month with activity (navigation stops there). */
  firstMonth: string | null;
  initialMonth: string;
  timeZone: string;
}) {
  const [month, setMonth] = useState(initialMonth);
  const [selected, setSelected] = useState<string | null>(null);
  const cal = useStaffCalendar(studentId, month);
  const thisMonth = today.slice(0, 7);
  const goal = cal.data?.dailyGoalMinutes ?? 0;
  const days = cal.data?.month === month ? cal.data.days : null;
  const picked = days?.find((d) => d.date === selected) ?? null;
  const totals = days ? summarize(days, goal) : null;

  const go = (by: number) => {
    setMonth((m) => shiftMonth(m, by));
    setSelected(null);
  };

  return (
    <div className="flex flex-col gap-6">
      <Card className="flex flex-col gap-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <IconButton
              icon={ChevronLeft}
              label="Previous month"
              disabled={!!firstMonth && month <= firstMonth}
              onClick={() => go(-1)}
            />
            <h2 className="min-w-44 text-center text-lg font-extrabold">{monthLabel(month)}</h2>
            <IconButton
              icon={ChevronRight}
              label="Next month"
              disabled={month >= thisMonth}
              onClick={() => go(1)}
            />
          </div>
          {month !== thisMonth ? (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => (setMonth(thisMonth), setSelected(null))}
            >
              This month
            </Button>
          ) : null}
        </div>

        {totals ? (
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            <Total label="Active days" value={String(totals.activeDays)} />
            <Total label="Goal met" value={`${totals.goalDays} days`} />
            <Total label="Learning time" value={formatMinutes(totals.minutes)} />
            <Total label="Questions" value={totals.questions.toLocaleString()} />
            <Total
              label="Accuracy"
              value={
                totals.questions ? formatPercent(totals.correct / totals.questions) : 'None yet'
              }
            />
          </dl>
        ) : null}

        {cal.isError ? (
          <Banner
            tone="danger"
            action={
              <Button size="sm" variant="secondary" onClick={() => void cal.refetch()}>
                Retry
              </Button>
            }
          >
            {errorMessage(cal.error)}
          </Banner>
        ) : days ? (
          <div className="flex flex-col gap-2">
            <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-bold text-muted sm:gap-2">
              {WEEKDAYS.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>
            <ol
              className="grid grid-cols-7 gap-1.5 sm:gap-2"
              aria-label={`${monthLabel(month)} activity`}
            >
              {Array.from({ length: leadingBlanks(month) }, (_, i) => (
                <li key={`blank-${i}`} aria-hidden />
              ))}
              {days.map((d) => {
                const future = d.date > today;
                const level = dayLevel(d, goal);
                const n = Number(d.date.slice(8));
                return (
                  <li key={d.date}>
                    <button
                      type="button"
                      disabled={future}
                      onClick={() => setSelected(d.date === selected ? null : d.date)}
                      aria-pressed={d.date === selected}
                      aria-label={`${dayLabel(d.date)}: ${
                        level === 'none'
                          ? 'no activity'
                          : `${formatMinutes(d.minutes)}, ${d.questionsAttempted} questions`
                      }`}
                      className={cn(
                        'flex h-14 w-full flex-col items-center justify-center rounded-lg text-sm font-bold transition',
                        future ? 'bg-transparent text-muted/50' : LEVEL_CLASS[level],
                        !future &&
                          'hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                        d.date === selected && 'ring-2 ring-primary ring-offset-2',
                        d.date === today && 'underline decoration-2 underline-offset-4',
                      )}
                    >
                      <span>{n}</span>
                      {!future && d.minutes > 0 ? (
                        <span className="hidden text-[0.65rem] font-semibold opacity-80 sm:block">
                          {d.minutes} min
                        </span>
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ol>
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-secondary">
              {LEGEND.map((l) => (
                <li key={l.level} className="flex items-center gap-2">
                  <span className={cn('size-4 rounded', LEVEL_CLASS[l.level])} aria-hidden />
                  {l.label}
                </li>
              ))}
              {goal ? <li className="text-muted">Daily goal: {goal} minutes</li> : null}
            </ul>
          </div>
        ) : (
          <Skeleton className="h-80 w-full rounded-card" />
        )}
      </Card>

      {picked ? (
        <DayPanel day={picked} goal={goal} studentId={studentId} timeZone={timeZone} />
      ) : days ? (
        <p className="text-sm text-muted">Pick a day to see its progress and every activity.</p>
      ) : null}
    </div>
  );
}

function summarize(days: StaffCalendarDay[], goal: number) {
  return days.reduce(
    (t, d) => ({
      activeDays: t.activeDays + (d.activities > 0 || d.minutes > 0 ? 1 : 0),
      goalDays: t.goalDays + (d.minutes > 0 && dayLevel(d, t.goal) === 'goal' ? 1 : 0),
      minutes: t.minutes + d.minutes,
      questions: t.questions + d.questionsAttempted,
      correct: t.correct + d.questionsCorrect,
      goal: t.goal,
    }),
    { activeDays: 0, goalDays: 0, minutes: 0, questions: 0, correct: 0, goal },
  );
}

function Total({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-surface-muted px-3 py-2.5">
      <dt className="text-xs font-bold text-muted">{label}</dt>
      <dd className="text-lg font-extrabold tabular-nums">{value}</dd>
    </div>
  );
}

/** Daily progress for one day, then that day's activities. */
function DayPanel({
  day,
  goal,
  studentId,
  timeZone,
}: {
  day: StaffCalendarDay;
  goal: number;
  studentId: string;
  timeZone: string;
}) {
  const accuracy = day.questionsAttempted ? day.questionsCorrect / day.questionsAttempted : null;
  return (
    <Card
      as="section"
      aria-label={`Progress on ${dayLabel(day.date)}`}
      className="flex flex-col gap-5 p-5 sm:p-6"
    >
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-extrabold">{dayLabel(day.date)}</h2>
        <p className="text-sm text-muted">
          {day.activities === 0
            ? 'No learning recorded on this day.'
            : goal && day.minutes >= goal
              ? `Daily goal of ${goal} minutes met.`
              : goal
                ? `${Math.max(goal - day.minutes, 0)} minutes short of the ${goal}-minute daily goal.`
                : 'Active on this day.'}
        </p>
      </div>
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <Total label="Learning time" value={formatMinutes(day.minutes)} />
        <Total label="Questions" value={String(day.questionsAttempted)} />
        <Total label="Correct" value={String(day.questionsCorrect)} />
        <Total label="Accuracy" value={accuracy === null ? 'None' : formatPercent(accuracy)} />
        <Total label="Lessons completed" value={String(day.lessonsCompleted)} />
        <Total label="XP earned" value={day.xp.toLocaleString()} />
      </dl>
      {day.activities > 0 ? (
        <DayActivities studentId={studentId} date={day.date} timeZone={timeZone} />
      ) : null}
    </Card>
  );
}
