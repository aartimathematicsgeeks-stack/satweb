'use client';

import { CheckCircle2, CloudOff, Loader2, PauseCircle, TriangleAlert } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { SaveStatus } from './autosave';

const COPY: Record<SaveStatus, string> = {
  restoring: 'Loading your answers…',
  saved: 'All changes saved',
  pending: 'Saving…',
  saving: 'Saving…',
  offline: 'Offline: answers are kept on this device',
  error: 'Not saved yet: tap to retry',
  blocked: 'Paused: answers are kept on this device',
  closed: 'Test finished',
};

/** Visible autosave status. Retry is offered when a save failed. */
export function SaveStatusIndicator({
  status,
  onRetry,
}: {
  status: SaveStatus;
  onRetry: () => void;
}) {
  const Icon =
    status === 'saved' || status === 'closed'
      ? CheckCircle2
      : status === 'offline'
        ? CloudOff
        : status === 'error'
          ? TriangleAlert
          : status === 'blocked'
            ? PauseCircle
            : Loader2;
  const tone =
    status === 'saved'
      ? 'text-success-ink'
      : status === 'offline' || status === 'error'
        ? 'text-warning-ink'
        : 'text-muted';
  const content = (
    <>
      <Icon
        className={cn(
          'size-4 shrink-0',
          (status === 'saving' || status === 'pending' || status === 'restoring') && 'animate-spin',
        )}
        aria-hidden
      />
      <span>{COPY[status]}</span>
    </>
  );
  return (
    <div role="status" aria-live="polite" className={cn('text-xs font-bold', tone)}>
      {status === 'error' || status === 'offline' ? (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full px-2 hover:bg-surface-muted"
        >
          {content}
        </button>
      ) : (
        <span className="inline-flex min-h-9 items-center gap-1.5 px-2">{content}</span>
      )}
    </div>
  );
}
