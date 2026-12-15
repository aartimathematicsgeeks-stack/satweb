'use client';

import { CalendarClock, ClipboardList, Clock, ListChecks, Shuffle, Users } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { AssignmentSummary, StudentAssignmentItem, StudentAssignments } from '@/shared/types';
import { Badge, Card, EmptyState } from '@/components/ui';
import { cn } from '@/lib/cn';
import {
  KIND_LABEL,
  minutes,
  SELECTION_LABEL,
  STATUS_TONE,
  standing,
  statusLabel,
  when,
} from './format';
import { RankTimeline } from './rank-chart';

const STATUS_WORD = {
  UPCOMING: 'Upcoming',
  OPEN: 'Open',
  CLOSED: 'Closed',
  CANCELLED: 'Cancelled',
} as const;

/** Title, badges and the facts of an assignment (what, how long, when). */
export function AssignmentFacts({
  a,
  showCounts,
  actions,
}: {
  a: AssignmentSummary;
  showCounts?: boolean;
  actions?: ReactNode;
}) {
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="primary">{KIND_LABEL[a.kind]}</Badge>
            <Badge tone={STATUS_TONE[a.status]}>{STATUS_WORD[a.status]}</Badge>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">{a.title}</h1>
          <p className="text-sm text-muted">{a.scope}</p>
        </div>
        {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
      </div>
      <dl className="grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <Fact icon={ListChecks} label="Questions">
          {a.totalQuestions} · {a.totalMarks} marks
          {a.difficulty ? ` · ${a.difficulty.toLowerCase()}` : ''}
        </Fact>
        <Fact icon={Clock} label="Time allowed">
          {minutes(a.durationMinutes)}
        </Fact>
        <Fact icon={CalendarClock} label="Window">
          {when(a.startsAt)} – {when(a.endsAt)}
        </Fact>
        <Fact icon={Shuffle} label="Questions given">
          {SELECTION_LABEL[a.selection]}
        </Fact>
        {showCounts ? (
          <Fact icon={Users} label="Class">
            {a.counts.submitted} of {a.counts.eligible} submitted
            {a.status === 'CLOSED' ? ` · ${a.counts.absent} absent` : ''}
          </Fact>
        ) : null}
      </dl>
    </Card>
  );
}

function Fact({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Clock;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-2">
      <Icon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
      <div>
        <dt className="text-xs font-bold tracking-wide text-muted uppercase">{label}</dt>
        <dd className="font-semibold">{children}</dd>
      </div>
    </div>
  );
}

/** One assignment in a child's list: what it is, its window, and where the child stands. */
export function AssignmentItemCard({
  item,
  href,
  action,
}: {
  item: StudentAssignmentItem;
  href: string;
  action?: ReactNode;
}) {
  const you = item.you;
  return (
    <Card as="li" className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="primary">{KIND_LABEL[item.kind]}</Badge>
          <span className="text-xs font-semibold text-muted">{statusLabel(item)}</span>
        </div>
        <Link href={href} className="text-lg font-extrabold hover:underline">
          {item.title}
        </Link>
        <p className="text-sm text-muted">
          {item.scope} · {item.totalQuestions} questions · {minutes(item.durationMinutes)}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="text-right">
          <p
            className={cn(
              'font-extrabold',
              you.status === 'ABSENT' && 'text-danger-ink',
              you.status === 'SUBMITTED' && 'text-primary',
            )}
          >
            {standing(you, item.rankedCount)}
            {you.status === 'SUBMITTED' && item.provisional ? ' so far' : ''}
          </p>
          {you.percentage !== null ? (
            <p className="text-sm text-muted tabular-nums">
              {you.score} / {you.maxScore} · {Math.round(you.percentage)}%
            </p>
          ) : null}
        </div>
        {action}
      </div>
    </Card>
  );
}

/**
 * A child's assignments: the rank timeline, then open and upcoming ones, then past ones. Used by
 * the student, their parent and staff (each passes its own links and actions).
 */
export function ChildAssignmentsView({
  data,
  hrefFor,
  actionFor,
  emptyMessage = 'When a teacher sets a timed practice or mock test, it shows up here.',
}: {
  data: StudentAssignments;
  hrefFor: (item: StudentAssignmentItem) => string;
  actionFor?: (item: StudentAssignmentItem) => ReactNode;
  emptyMessage?: string;
}) {
  if (!data.items.length)
    return <EmptyState icon={ClipboardList} title="No assignments yet" message={emptyMessage} />;
  const current = data.items
    .filter((i) => i.status === 'OPEN' || i.status === 'UPCOMING')
    .sort((a, b) => a.endsAt.localeCompare(b.endsAt));
  const past = data.items.filter((i) => i.status === 'CLOSED');
  const list = (items: StudentAssignmentItem[]) => (
    <ul className="flex flex-col gap-3">
      {items.map((i) => (
        <AssignmentItemCard key={i.id} item={i} href={hrefFor(i)} action={actionFor?.(i)} />
      ))}
    </ul>
  );
  return (
    <div className="flex flex-col gap-6">
      {current.length ? (
        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-extrabold">Open and upcoming</h2>
          {list(current)}
        </section>
      ) : null}
      <RankTimeline points={data.timeline} />
      {past.length ? (
        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-extrabold">Past assignments</h2>
          {list(past)}
        </section>
      ) : null}
    </div>
  );
}
