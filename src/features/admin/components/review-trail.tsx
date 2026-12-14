import { ArrowRight, MessageSquare } from 'lucide-react';
import type { ContentReviewDto } from '@/shared/types';
import { ErrorState, Skeleton } from '@/components/ui';
import { formatDateTime, relativeTime } from '../lib/format';
import { StatusBadge } from './status-badge';

/** Chronological workflow history (who moved the item where, with reviewer comments). */
export function ReviewTrail({
  reviews,
  isLoading,
  error,
  onRetry,
}: {
  reviews: ContentReviewDto[] | undefined;
  isLoading?: boolean;
  error?: unknown;
  onRetry?: () => void;
}) {
  if (error && !reviews)
    return <ErrorState error={error} onRetry={onRetry} title="Couldn’t load the review history" />;
  if (isLoading && !reviews)
    return (
      <div className="flex flex-col gap-2" role="status" aria-label="Loading review history">
        <Skeleton className="h-12" />
        <Skeleton className="h-12" />
      </div>
    );
  if (!reviews?.length)
    return (
      <p className="text-sm text-muted">
        No workflow activity yet. Submitting for review starts the trail.
      </p>
    );
  const sorted = [...reviews].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return (
    <ol className="flex flex-col gap-3" aria-label="Review history">
      {sorted.map((r) => (
        <li key={r.id} className="flex flex-col gap-1.5 border-l-2 border-border pl-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <StatusBadge status={r.fromStatus} />
            <ArrowRight className="size-3.5 text-muted" aria-label="to" />
            <StatusBadge status={r.toStatus} />
          </div>
          <p className="text-xs text-muted">
            <span className="font-bold text-ink-secondary">{r.actor.name ?? 'Unknown user'}</span> ·{' '}
            <time dateTime={r.createdAt} title={formatDateTime(r.createdAt)}>
              {relativeTime(r.createdAt)}
            </time>
          </p>
          {r.comment ? (
            <p className="flex gap-1.5 rounded-lg bg-surface-muted p-2 text-sm text-ink-secondary">
              <MessageSquare className="mt-0.5 size-3.5 shrink-0 text-muted" aria-hidden />
              <span className="whitespace-pre-wrap">{r.comment}</span>
            </p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
