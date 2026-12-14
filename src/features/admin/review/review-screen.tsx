'use client';

import { CircleCheckBig } from 'lucide-react';
import { useMemo } from 'react';
import { Permission, type ContentEntityType, type ContentStatus } from '@/shared/constants';
import type { ReviewQueueItem } from '@/shared/types';
import { Badge, Page, PageHeader } from '@/components/ui';
import { useSession } from '@/store/session';
import { FlashBanner } from '../components/admin-ui';
import { DataTable, parseSort, type Column } from '../components/data-table';
import { FilterBar } from '../components/filter-bar';
import { StatusBadge } from '../components/status-badge';
import { WorkflowActions } from '../components/workflow-actions';
import { useEntityTransition, useReviewQueue } from '../hooks/use-content';
import { useFlash } from '../hooks/use-editor-guards';
import { useUrlQuery } from '../hooks/use-url-query';
import {
  ENTITY_LABELS,
  STATUS_META,
  entityHref,
  formatDateTime,
  relativeTime,
} from '../lib/format';
import { intParam } from '../lib/url-query';
import { reviewTransitions } from '../lib/workflow';

const KEYS = ['q', 'type', 'status', 'page', 'sort'] as const;
const PAGE_SIZE = 25;
const ENTITY_TYPES: ContentEntityType[] = ['QUESTION', 'LESSON', 'EXAM_TEMPLATE'];
const ENTITY_LABEL_LOWER: Record<ContentEntityType, string> = {
  QUESTION: 'question',
  LESSON: 'lesson',
  EXAM_TEMPLATE: 'mock test',
};

/** Pure filtering/sorting of queue items (client-side; the queue endpoint returns everything waiting). */
export function filterQueue(
  items: readonly ReviewQueueItem[],
  f: { q: string; type: string; status: string; sort: string },
): ReviewQueueItem[] {
  const q = f.q.trim().toLowerCase();
  const sort = parseSort(f.sort) ?? { key: 'submittedAt', dir: 'asc' };
  return items
    .filter(
      (i) =>
        (!f.type || i.entityType === f.type) &&
        (!f.status || i.status === f.status) &&
        (!q || i.title.toLowerCase().includes(q) || i.context.toLowerCase().includes(q)),
    )
    .sort((a, b) => {
      const cmp =
        sort.key === 'title'
          ? a.title.localeCompare(b.title)
          : a.submittedAt.localeCompare(b.submittedAt);
      return sort.dir === 'asc' ? cmp : -cmp;
    });
}

export function ReviewScreen() {
  const permissions = useSession((s) => s.me?.user.permissions ?? []);
  const queue = useReviewQueue();
  const transition = useEntityTransition();
  const flash = useFlash();
  const { values, set, reset } = useUrlQuery(KEYS);
  const page = intParam(values.page, 1);
  const rows = useMemo(() => filterQueue(queue.data ?? [], values), [queue.data, values]);
  const pageRows = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const canAct =
    permissions.includes(Permission.CONTENT_REVIEW) ||
    permissions.includes(Permission.CONTENT_PUBLISH);

  const columns: Column<ReviewQueueItem>[] = [
    {
      key: 'title',
      header: 'Item',
      primary: true,
      sortKey: 'title',
      className: 'min-w-64',
      cell: (i) => <span className="line-clamp-2">{i.title}</span>,
    },
    { key: 'type', header: 'Type', cell: (i) => <Badge>{ENTITY_LABELS[i.entityType]}</Badge> },
    { key: 'status', header: 'Status', cell: (i) => <StatusBadge status={i.status} /> },
    {
      key: 'context',
      header: 'Context',
      className: 'max-w-64',
      cell: (i) => <span className="line-clamp-2 text-ink-secondary">{i.context}</span>,
    },
    {
      key: 'by',
      header: 'Submitted by',
      cell: (i) => <span className="text-ink-secondary">{i.submittedBy?.name ?? 'Unknown'}</span>,
    },
    {
      key: 'submittedAt',
      header: 'Waiting since',
      sortKey: 'submittedAt',
      cell: (i) => (
        <time
          dateTime={i.submittedAt}
          title={formatDateTime(i.submittedAt)}
          className="whitespace-nowrap text-ink-secondary"
        >
          {relativeTime(i.submittedAt)}
        </time>
      ),
    },
  ];
  if (canAct)
    columns.push({
      key: 'actions',
      header: 'Actions',
      cell: (i) => {
        const allowed = reviewTransitions(i.status, permissions);
        return allowed.length ? (
          <WorkflowActions
            size="sm"
            status={i.status}
            allowedTransitions={allowed}
            entityLabel={ENTITY_LABEL_LOWER[i.entityType]}
            onTransition={async (to: ContentStatus, comment?: string) => {
              await transition.mutateAsync({
                entityType: i.entityType,
                id: i.entityId,
                body: { to, ...(comment ? { comment } : {}) },
              });
              flash.success(`“${i.title}” → ${STATUS_META[to].label}.`);
            }}
          />
        ) : (
          <span className="text-xs text-muted">Open to act</span>
        );
      },
    });

  return (
    <Page width="wide">
      <PageHeader
        eyebrow="Content"
        title="Review queue"
        subtitle={
          queue.data
            ? `${queue.data.length} item${queue.data.length === 1 ? '' : 's'} waiting for review or publishing. Oldest first.`
            : 'Questions, lessons and mock tests waiting for review or publishing.'
        }
      />
      <FlashBanner flash={flash.flash} onDismiss={flash.clear} />
      <FilterBar
        values={values}
        onChange={set}
        onReset={reset}
        search={{ placeholder: 'Search titles and context…' }}
        selects={[
          {
            name: 'type',
            label: 'Type',
            allLabel: 'All content',
            options: ENTITY_TYPES.map((t) => ({ value: t, label: ENTITY_LABELS[t] })),
          },
          {
            name: 'status',
            label: 'Status',
            allLabel: 'All statuses',
            options: (['PENDING_REVIEW', 'APPROVED'] as const).map((s) => ({
              value: s,
              label: STATUS_META[s].label,
            })),
          },
        ]}
      />
      <DataTable
        caption="Review queue"
        columns={columns}
        rows={queue.data ? pageRows : undefined}
        rowKey={(i) => `${i.entityType}-${i.entityId}`}
        rowHref={(i) => entityHref(i.entityType, i.entityId)}
        isLoading={queue.isLoading}
        error={queue.error}
        onRetry={() => void queue.refetch()}
        sort={parseSort(values.sort) ?? { key: 'submittedAt', dir: 'asc' }}
        onSortChange={(sort) => set({ sort })}
        pagination={{
          page,
          pageSize: PAGE_SIZE,
          total: rows.length,
          onPageChange: (p) => set({ page: p }),
          label: 'items',
        }}
        empty={
          queue.data?.length
            ? { title: 'Nothing matches your filters' }
            : {
                title: 'All caught up',
                message:
                  'Nothing is waiting for review. New submissions appear here automatically.',
              }
        }
      />
      {!canAct ? (
        <p className="flex items-center gap-2 text-sm text-muted">
          <CircleCheckBig className="size-4" aria-hidden /> You can see the queue, but approving and
          publishing need the reviewer role.
        </p>
      ) : null}
    </Page>
  );
}
