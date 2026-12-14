'use client';

import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, Inbox } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { EmptyState, ErrorState, Skeleton } from '@/components/ui';
import { cn } from '@/lib/cn';
import { pageWindow, paginationInfo } from '../lib/list-ops';

export interface Column<T> {
  key: string;
  header: string;
  /** Replaces the header text in the table (e.g. a select-all checkbox); `header` stays the label. */
  headerCell?: ReactNode;
  cell: (row: T) => ReactNode;
  /** Server sort field; makes the header a sort button. */
  sortKey?: string;
  className?: string;
  align?: 'left' | 'right' | 'center';
  /** Hidden from the narrow-screen card layout. */
  hideOnCard?: boolean;
  /** Rendered as the row title (linked when rowHref is set). */
  primary?: boolean;
}

export interface SortState {
  key: string;
  dir: 'asc' | 'desc';
}

/** Parses `field:dir` (the API's `sort` param). */
export function parseSort(value: string | undefined | null): SortState | null {
  const m = value ? /^([a-zA-Z]+):(asc|desc)$/.exec(value) : null;
  return m ? { key: m[1] as string, dir: m[2] as 'asc' | 'desc' } : null;
}
/** Next sort after clicking a header: asc → desc → none. */
export function nextSort(current: SortState | null, key: string): string | null {
  if (!current || current.key !== key) return `${key}:asc`;
  return current.dir === 'asc' ? `${key}:desc` : null;
}

export interface PaginationProps {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  label?: string;
}

export function Pagination({
  page,
  pageSize,
  total,
  onPageChange,
  label = 'results',
}: PaginationProps) {
  const info = paginationInfo(page, pageSize, total);
  return (
    <nav
      aria-label="Pagination"
      className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3 text-sm"
    >
      <p className="text-muted" aria-live="polite">
        {total === 0
          ? `No ${label}`
          : `${info.from.toLocaleString('en')}–${info.to.toLocaleString('en')} of ${total.toLocaleString('en')} ${label}`}
      </p>
      {info.pageCount > 1 ? (
        <div className="flex items-center gap-1">
          <PageButton
            label="Previous page"
            disabled={!info.hasPrev}
            onClick={() => onPageChange(info.page - 1)}
          >
            <ChevronLeft className="size-4" aria-hidden />
          </PageButton>
          {pageWindow(info.page, info.pageCount).map((p, i) =>
            p === '…' ? (
              <span key={`gap-${i}`} className="px-1 text-muted" aria-hidden>
                …
              </span>
            ) : (
              <PageButton
                key={p}
                label={`Page ${p}`}
                current={p === info.page}
                onClick={() => onPageChange(p)}
              >
                {p}
              </PageButton>
            ),
          )}
          <PageButton
            label="Next page"
            disabled={!info.hasNext}
            onClick={() => onPageChange(info.page + 1)}
          >
            <ChevronRight className="size-4" aria-hidden />
          </PageButton>
        </div>
      ) : null}
    </nav>
  );
}

function PageButton({
  children,
  label,
  onClick,
  disabled,
  current,
}: {
  children: ReactNode;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  current?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-current={current ? 'page' : undefined}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'inline-flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-lg px-2 font-bold transition-colors disabled:cursor-default disabled:opacity-40',
        current ? 'bg-primary text-white' : 'text-ink-secondary hover:bg-surface-muted',
      )}
    >
      {children}
    </button>
  );
}

export interface DataTableProps<T> {
  columns: Column<T>[];
  rows: T[] | undefined;
  rowKey: (row: T) => string;
  /** Accessible table caption (visually hidden). */
  caption: string;
  rowHref?: (row: T) => string;
  isLoading?: boolean;
  error?: unknown;
  onRetry?: () => void;
  sort?: SortState | null;
  onSortChange?: (sort: string | null) => void;
  pagination?: PaginationProps;
  empty?: { title: string; message?: ReactNode; action?: ReactNode };
  /** Dim rows while a new page loads (keepPreviousData). */
  isFetching?: boolean;
}

/**
 * Accessible data table (real <table> semantics) that collapses to cards on narrow screens.
 * Sorting and pagination are server-driven via callbacks.
 */
export function DataTable<T>({
  columns,
  rows,
  rowKey,
  caption,
  rowHref,
  isLoading,
  error,
  onRetry,
  sort,
  onSortChange,
  pagination,
  empty,
  isFetching,
}: DataTableProps<T>) {
  const router = useRouter();
  const primary = columns.find((c) => c.primary) ?? columns[0];
  const alignCls = (a?: Column<T>['align']) =>
    a === 'right' ? 'text-right' : a === 'center' ? 'text-center' : 'text-left';

  let body: ReactNode;
  if (error && !rows) body = <ErrorState error={error} onRetry={onRetry} />;
  else if (isLoading && !rows)
    body = (
      <div className="flex flex-col gap-3 p-4" role="status" aria-label="Loading">
        {Array.from({ length: 5 }, (_, i) => (
          <Skeleton key={i} className="h-10 w-full" />
        ))}
      </div>
    );
  else if (!rows?.length)
    body = (
      <EmptyState
        icon={Inbox}
        title={empty?.title ?? 'Nothing here yet'}
        message={empty?.message}
        action={empty?.action}
      />
    );
  else
    body = (
      <>
        <table className="hidden w-full border-collapse text-sm md:table">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr className="border-b border-border bg-surface-muted/60">
              {columns.map((c) => {
                const active = sort?.key === c.sortKey;
                return (
                  <th
                    key={c.key}
                    scope="col"
                    aria-sort={
                      c.sortKey && active
                        ? sort?.dir === 'asc'
                          ? 'ascending'
                          : 'descending'
                        : undefined
                    }
                    className={cn(
                      'px-4 py-2.5 text-xs font-bold tracking-wide text-muted uppercase',
                      alignCls(c.align),
                      c.className,
                    )}
                  >
                    {c.sortKey && onSortChange ? (
                      <button
                        type="button"
                        onClick={() => onSortChange(nextSort(sort ?? null, c.sortKey as string))}
                        className="inline-flex cursor-pointer items-center gap-1 uppercase hover:text-ink"
                      >
                        {c.header}
                        {active ? (
                          sort?.dir === 'asc' ? (
                            <ArrowUp className="size-3.5" aria-hidden />
                          ) : (
                            <ArrowDown className="size-3.5" aria-hidden />
                          )
                        ) : (
                          <ArrowUpDown className="size-3.5 opacity-50" aria-hidden />
                        )}
                      </button>
                    ) : (
                      (c.headerCell ?? c.header)
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className={cn(isFetching && 'opacity-60 transition-opacity')}>
            {rows.map((row) => {
              const href = rowHref?.(row);
              return (
                <tr
                  key={rowKey(row)}
                  onClick={
                    href
                      ? (e) => {
                          // Let real links/buttons inside the row handle their own clicks.
                          if (
                            (e.target as HTMLElement).closest(
                              'a,button,input,select,textarea,label,dialog',
                            )
                          )
                            return;
                          router.push(href);
                        }
                      : undefined
                  }
                  className={cn(
                    'border-b border-border last:border-0',
                    href && 'cursor-pointer hover:bg-primary-soft/40',
                  )}
                >
                  {columns.map((c) => (
                    <td
                      key={c.key}
                      className={cn('px-4 py-3 align-middle', alignCls(c.align), c.className)}
                    >
                      {href && c === primary ? (
                        <Link
                          href={href}
                          className="font-bold text-ink hover:text-primary hover:underline"
                        >
                          {c.cell(row)}
                        </Link>
                      ) : (
                        c.cell(row)
                      )}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
        <ul
          className={cn(
            'flex flex-col divide-y divide-border md:hidden',
            isFetching && 'opacity-60',
          )}
          aria-label={caption}
        >
          {rows.map((row) => {
            const href = rowHref?.(row);
            return (
              <li key={rowKey(row)} className="flex flex-col gap-2 p-4">
                <div className="font-bold">
                  {href && primary ? (
                    <Link href={href} className="hover:text-primary hover:underline">
                      {primary.cell(row)}
                    </Link>
                  ) : (
                    primary?.cell(row)
                  )}
                </div>
                <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
                  {columns
                    .filter((c) => c !== primary && !c.hideOnCard)
                    .map((c) => (
                      <div key={c.key} className="contents">
                        <dt className="text-muted">{c.header}</dt>
                        <dd className="min-w-0">{c.cell(row)}</dd>
                      </div>
                    ))}
                </dl>
              </li>
            );
          })}
        </ul>
      </>
    );

  return (
    <div className="overflow-hidden rounded-card border border-border bg-surface shadow-card">
      {error && rows ? (
        <p
          role="alert"
          className="border-b border-border bg-danger-soft px-4 py-2 text-sm text-danger-ink"
        >
          Couldn’t refresh: {error instanceof Error ? error.message : 'unknown error'}
        </p>
      ) : null}
      <div className="overflow-x-auto">{body}</div>
      {pagination && rows?.length ? <Pagination {...pagination} /> : null}
    </div>
  );
}
