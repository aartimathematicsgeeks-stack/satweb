'use client';

import {
  Bell,
  BellOff,
  CalendarDays,
  CheckCheck,
  CreditCard,
  GraduationCap,
  Info,
  Trophy,
  type LucideIcon,
} from 'lucide-react';
import Link from 'next/link';
import type { NotificationType } from '@/shared/constants';
import {
  Banner,
  Button,
  EmptyState,
  ErrorState,
  LoadingState,
  Page,
  PageHeader,
} from '@/components/ui';
import { errorMessage } from '@/lib/api';
import { cn } from '@/lib/cn';
import { relativeTime } from './format';
import { useMarkAllNotificationsRead, useMarkNotificationRead, useNotifications } from './hooks';
import { paymentsEnabled } from '@/shared/constants';

const ICONS: Record<NotificationType, { icon: LucideIcon; cls: string }> = {
  EXAM_COMPLETED: { icon: GraduationCap, cls: 'bg-primary-soft text-primary' },
  ACHIEVEMENT_EARNED: { icon: Trophy, cls: 'bg-warning-soft text-warning-ink' },
  WEEKLY_SUMMARY: { icon: CalendarDays, cls: 'bg-info-soft text-info-ink' },
  SUBSCRIPTION: { icon: CreditCard, cls: 'bg-success-soft text-success-ink' },
  SYSTEM: { icon: Info, cls: 'bg-surface-muted text-ink-secondary' },
};

/** /parent/notifications */
export function NotificationsScreen() {
  const list = useNotifications();
  const markRead = useMarkNotificationRead();
  const markAll = useMarkAllNotificationsRead();
  const unread = list.data?.filter((n) => !n.readAt).length ?? 0;

  return (
    <Page width="reading">
      <PageHeader
        eyebrow="Updates"
        title="Notifications"
        subtitle={list.data ? (unread ? `${unread} unread` : 'You’re all caught up.') : undefined}
        actions={
          unread > 0 ? (
            <Button
              variant="secondary"
              icon={CheckCheck}
              loading={markAll.isPending}
              onClick={() => markAll.mutate()}
            >
              Mark all as read
            </Button>
          ) : undefined
        }
      />
      <div aria-live="polite">
        {markAll.isError || markRead.isError ? (
          <Banner tone="danger">{errorMessage(markAll.error ?? markRead.error)}</Banner>
        ) : null}
      </div>
      {list.isError ? (
        <ErrorState
          error={new Error(errorMessage(list.error))}
          onRetry={() => void list.refetch()}
        />
      ) : !list.data ? (
        <LoadingState />
      ) : list.data.length === 0 ? (
        <EmptyState
          icon={BellOff}
          title="No notifications yet"
          message="Mock-test results, achievements and account updates will appear here."
        />
      ) : (
        <ul className="flex flex-col gap-3">
          {list.data.map((n) => {
            const meta = ICONS[n.type] ?? {
              icon: Bell,
              cls: 'bg-surface-muted text-ink-secondary',
            };
            const unreadItem = !n.readAt;
            return (
              <li
                key={n.id}
                className={cn(
                  'flex gap-4 rounded-card border p-4 sm:p-5',
                  unreadItem
                    ? 'border-primary-border bg-surface shadow-card'
                    : 'border-border bg-surface/60',
                )}
              >
                <span
                  className={cn(
                    'flex size-10 shrink-0 items-center justify-center rounded-xl',
                    meta.cls,
                  )}
                >
                  <meta.icon className="size-5" aria-hidden />
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <h2 className="font-bold">
                      {unreadItem ? <span className="sr-only">Unread: </span> : null}
                      {n.title}
                    </h2>
                    <time dateTime={n.createdAt} className="text-xs text-muted">
                      {relativeTime(n.createdAt)}
                    </time>
                  </div>
                  <p className="text-ink-secondary">{n.body}</p>
                  <div className="mt-1 flex flex-wrap gap-3">
                    {n.studentId ? (
                      <Link
                        href={`/parent/children/${n.studentId}`}
                        className="inline-flex min-h-9 items-center text-sm font-bold text-primary hover:underline"
                        onClick={() => unreadItem && markRead.mutate(n.id)}
                      >
                        View progress
                      </Link>
                    ) : null}
                    {n.type === 'SUBSCRIPTION' && paymentsEnabled() ? (
                      <Link
                        href="/parent/billing"
                        className="inline-flex min-h-9 items-center text-sm font-bold text-primary hover:underline"
                        onClick={() => unreadItem && markRead.mutate(n.id)}
                      >
                        See plans
                      </Link>
                    ) : null}
                    {unreadItem ? (
                      <button
                        type="button"
                        onClick={() => markRead.mutate(n.id)}
                        className="inline-flex min-h-9 cursor-pointer items-center text-sm font-bold text-muted hover:text-ink"
                      >
                        Mark as read
                      </button>
                    ) : null}
                  </div>
                </div>
                {unreadItem ? (
                  <span aria-hidden className="mt-2 size-2.5 shrink-0 rounded-full bg-primary" />
                ) : null}
              </li>
            );
          })}
        </ul>
      )}
    </Page>
  );
}
