'use client';

import { ArrowRight, ClipboardList } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { StudentAssignmentItem } from '@/shared/types';
import { Badge, ButtonLink } from '@/components/ui';
import { KIND_LABEL, minutes, STATUS_TONE, statusLabel } from './format';

/** Open (and not yet submitted) first, soonest to close; then upcoming, soonest to open. */
export function actionable(items: StudentAssignmentItem[]): StudentAssignmentItem[] {
  const open = items
    .filter((i) => i.status === 'OPEN' && i.you.status !== 'SUBMITTED')
    .sort((a, b) => a.endsAt.localeCompare(b.endsAt));
  const upcoming = items
    .filter((i) => i.status === 'UPCOMING')
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt));
  return [...open, ...upcoming];
}

export function countLine(n: number): string {
  return `${n} ${n === 1 ? 'assignment is' : 'assignments are'} open or coming up`;
}

/** The highlighted "From your teacher" card: a heading, a "See all" link and one row per item. */
export function Spotlight({
  title = 'From your teacher',
  subtitle,
  href,
  children,
}: {
  title?: string;
  subtitle: string;
  href: string;
  children?: ReactNode;
}) {
  return (
    <section
      aria-label={title}
      className="flex flex-col gap-4 rounded-card border-2 border-primary/30 bg-primary-soft p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-white">
            <ClipboardList className="size-5" aria-hidden />
          </span>
          <div>
            <h2 className="text-lg font-extrabold">{title}</h2>
            <p className="text-sm text-ink-secondary">{subtitle}</p>
          </div>
        </div>
        <ButtonLink href={href} variant="secondary" size="sm" iconRight={ArrowRight}>
          See all
        </ButtonLink>
      </div>
      {children ? <ul className="flex flex-col gap-2">{children}</ul> : null}
    </section>
  );
}

/** One assignment in the card: what it is, when, and an action (or a link). */
export function SpotlightRow({
  item,
  href,
  who,
  action,
}: {
  item: StudentAssignmentItem;
  href: string;
  /** The child's name, on the parent dashboard. */
  who?: string;
  action?: ReactNode;
}) {
  const state =
    item.you.status === 'IN_PROGRESS'
      ? 'In progress'
      : item.status === 'OPEN'
        ? 'Not taken yet'
        : null;
  return (
    <li className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-surface p-4 shadow-sm">
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="primary">{KIND_LABEL[item.kind]}</Badge>
          <Badge tone={STATUS_TONE[item.status]}>{statusLabel(item)}</Badge>
        </div>
        <Link href={href} className="font-extrabold hover:underline">
          {who ? `${who}: ` : ''}
          {item.title}
        </Link>
        <p className="text-sm text-muted">
          {item.scope} · {item.totalQuestions} questions · {minutes(item.durationMinutes)}
          {state ? ` · ${state}` : ''}
        </p>
      </div>
      {action}
    </li>
  );
}
