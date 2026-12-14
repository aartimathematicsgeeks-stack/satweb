'use client';

import { ChevronDown, ChevronRight } from 'lucide-react';
import { Fragment, useState } from 'react';
import type { AuditLogDto } from '@/shared/types';
import { EmptyState, ErrorState, Page, PageHeader, Skeleton } from '@/components/ui';
import { JsonView } from '../components/json-view';
import { Pagination } from '../components/data-table';
import { FilterBar } from '../components/filter-bar';
import { useAuditLogs } from '../hooks/use-ops';
import { useUrlQuery } from '../hooks/use-url-query';
import { formatDateTime, humanize, relativeTime } from '../lib/format';
import { intParam } from '../lib/url-query';

const KEYS = ['q', 'entityType', 'entityId', 'page'] as const;
const PAGE_SIZE = 25;
/** Entity types the API records (see apps/api audit.record calls); values are case-sensitive. */
const ENTITY_TYPES = [
  'QUESTION',
  'LESSON',
  'EXAM_TEMPLATE',
  'IMPORT_JOB',
  'ASSET',
  'USER',
  'STUDENT',
  'CONSENT',
  'Subscription',
  'SubscriptionPlan',
  'FEATURE_FLAG',
  'APP_SETTING',
  'COUNTRY',
  'CURRICULUM',
  'EXAMINATION_PROVIDER',
  'EXAMINATION',
  'GRADE',
  'SUBJECT',
  'SYLLABUS_VERSION',
  'CHAPTER',
  'TOPIC',
  'CONCEPT',
];

export function AuditScreen() {
  const { values, set, reset } = useUrlQuery(KEYS);
  const page = intParam(values.page, 1);
  const [entityId, setEntityId] = useState(values.entityId);
  const [syncedId, setSyncedId] = useState(values.entityId);
  if (values.entityId !== syncedId) {
    setSyncedId(values.entityId);
    setEntityId(values.entityId);
  }
  const [open, setOpen] = useState<Set<string>>(new Set());
  const logs = useAuditLogs({
    page,
    pageSize: PAGE_SIZE,
    q: values.q || undefined,
    entityType: values.entityType || undefined,
    entityId: values.entityId || undefined,
  });
  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const rows = logs.data?.items;
  return (
    <Page width="wide">
      <PageHeader
        eyebrow="Operations"
        title="Audit log"
        subtitle="Every administrative change, who made it and when."
      />
      <FilterBar
        values={values}
        onChange={(p) => set(p)}
        onReset={reset}
        search={{ placeholder: 'Search actions…' }}
        selects={[
          {
            name: 'entityType',
            label: 'Entity type',
            allLabel: 'All types',
            options: ENTITY_TYPES.map((t) => ({ value: t, label: humanize(t) })),
          },
        ]}
      >
        <form
          className="flex flex-col gap-1"
          onSubmit={(e) => {
            e.preventDefault();
            set({ entityId: entityId.trim() });
          }}
        >
          <label htmlFor="audit-entity-id" className="text-xs font-bold text-muted">
            Entity id
          </label>
          <input
            id="audit-entity-id"
            value={entityId}
            onChange={(e) => setEntityId(e.target.value)}
            onBlur={() => set({ entityId: entityId.trim() })}
            placeholder="UUID, press Enter"
            className="h-10 w-72 rounded-field border-[1.5px] border-border bg-surface px-3 font-mono text-xs focus:border-primary focus:outline-none"
          />
        </form>
      </FilterBar>

      <div className="overflow-hidden rounded-card border border-border bg-surface shadow-card">
        {logs.error && !rows ? (
          <ErrorState error={logs.error} onRetry={() => void logs.refetch()} />
        ) : logs.isLoading ? (
          <div className="flex flex-col gap-3 p-4" role="status" aria-label="Loading">
            {Array.from({ length: 6 }, (_, i) => (
              <Skeleton key={i} className="h-10" />
            ))}
          </div>
        ) : !rows?.length ? (
          <EmptyState title="No audit entries" message="Nothing matches these filters." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <caption className="sr-only">Audit log entries</caption>
              <thead>
                <tr className="border-b border-border bg-surface-muted/60 text-left text-xs font-bold tracking-wide text-muted uppercase">
                  <th scope="col" className="w-10 px-3 py-2.5">
                    <span className="sr-only">Details</span>
                  </th>
                  <th scope="col" className="px-3 py-2.5">
                    When
                  </th>
                  <th scope="col" className="px-3 py-2.5">
                    Actor
                  </th>
                  <th scope="col" className="px-3 py-2.5">
                    Action
                  </th>
                  <th scope="col" className="px-3 py-2.5">
                    Entity
                  </th>
                  <th scope="col" className="px-3 py-2.5">
                    Entity id
                  </th>
                </tr>
              </thead>
              <tbody className={logs.isFetching ? 'opacity-60' : undefined}>
                {rows.map((r) => (
                  <AuditRow
                    key={r.id}
                    log={r}
                    open={open.has(r.id)}
                    onToggle={() => toggle(r.id)}
                    onFilterEntity={(type, id) => set({ entityType: type, entityId: id })}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
        {rows?.length ? (
          <Pagination
            page={page}
            pageSize={PAGE_SIZE}
            total={logs.data?.total ?? 0}
            onPageChange={(p) => set({ page: p })}
            label="entries"
          />
        ) : null}
      </div>
    </Page>
  );
}

function AuditRow({
  log,
  open,
  onToggle,
  onFilterEntity,
}: {
  log: AuditLogDto;
  open: boolean;
  onToggle: () => void;
  onFilterEntity: (type: string, id: string) => void;
}) {
  const hasMeta =
    log.metadata !== null &&
    log.metadata !== undefined &&
    !(typeof log.metadata === 'object' && Object.keys(log.metadata as object).length === 0);
  const Icon = open ? ChevronDown : ChevronRight;
  return (
    <Fragment>
      <tr className="border-b border-border align-top">
        <td className="px-3 py-2.5">
          {hasMeta ? (
            <button
              type="button"
              onClick={onToggle}
              aria-expanded={open}
              aria-label={open ? 'Hide metadata' : 'Show metadata'}
              className="cursor-pointer rounded p-1 text-muted hover:bg-surface-muted hover:text-ink"
            >
              <Icon className="size-4" aria-hidden />
            </button>
          ) : null}
        </td>
        <td className="px-3 py-2.5 whitespace-nowrap">
          <time dateTime={log.createdAt} title={formatDateTime(log.createdAt)}>
            {relativeTime(log.createdAt)}
          </time>
        </td>
        <td className="px-3 py-2.5">
          {log.actor ? (
            <span className="flex flex-col">
              <span className="font-semibold">{log.actor.name ?? 'Unknown'}</span>
              <span className="text-xs text-muted">{log.actor.email}</span>
            </span>
          ) : (
            <span className="text-muted">System</span>
          )}
        </td>
        <td className="px-3 py-2.5">
          <code className="rounded bg-surface-muted px-1.5 py-0.5 text-xs">{log.action}</code>
        </td>
        <td className="px-3 py-2.5">{humanize(log.entityType)}</td>
        <td className="px-3 py-2.5">
          {log.entityId ? (
            <button
              type="button"
              onClick={() => onFilterEntity(log.entityType, log.entityId as string)}
              className="cursor-pointer font-mono text-xs text-primary hover:underline"
              title="Show all entries for this entity"
            >
              {log.entityId.slice(0, 8)}…
            </button>
          ) : (
            'None'
          )}
        </td>
      </tr>
      {open ? (
        <tr className="border-b border-border bg-surface-muted/40">
          <td />
          <td colSpan={5} className="px-3 py-3">
            <JsonView value={log.metadata} label={`Metadata for ${log.action}`} />
          </td>
        </tr>
      ) : null}
    </Fragment>
  );
}
