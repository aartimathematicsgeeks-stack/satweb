'use client';

import { Archive, CircleX, Globe, Send, ThumbsUp, Undo2, type LucideIcon } from 'lucide-react';
import { useId, useState } from 'react';
import type { ContentStatus } from '@/shared/constants';
import { Banner, Button, ConfirmDialog, Dialog, type ButtonVariant } from '@/components/ui';
import { errorMessage } from '@/lib/api';
import { useResetOnHide } from '../hooks/use-editor-guards';

export interface TransitionMeta {
  label: string;
  icon: LucideIcon;
  variant: ButtonVariant;
  order: number;
}

/** Button label/look for a transition, depending on where the content currently is. */
export function transitionMeta(from: ContentStatus, to: ContentStatus): TransitionMeta {
  switch (to) {
    case 'PENDING_REVIEW':
      return { label: 'Submit for review', icon: Send, variant: 'primary', order: 1 };
    case 'APPROVED':
      return { label: 'Approve', icon: ThumbsUp, variant: 'success', order: 1 };
    case 'PUBLISHED':
      return { label: 'Publish', icon: Globe, variant: 'primary', order: 0 };
    case 'REJECTED':
      return { label: 'Reject', icon: CircleX, variant: 'danger', order: 2 };
    case 'ARCHIVED':
      return { label: 'Archive', icon: Archive, variant: 'secondary', order: 5 };
    case 'DRAFT':
      return {
        label:
          from === 'PENDING_REVIEW'
            ? 'Withdraw to draft'
            : from === 'ARCHIVED'
              ? 'Restore as draft'
              : from === 'REJECTED'
                ? 'Revise as draft'
                : 'Back to draft',
        icon: Undo2,
        variant: 'secondary',
        order: 4,
      };
  }
}

const CONFIRM: Partial<
  Record<
    ContentStatus,
    { title: string; message: (l: string) => string; tone: 'primary' | 'danger' }
  >
> = {
  PUBLISHED: {
    title: 'Publish now?',
    message: (l) => `This ${l} becomes visible to students immediately.`,
    tone: 'primary',
  },
  ARCHIVED: {
    title: 'Archive?',
    message: (l) =>
      `This ${l} will be hidden from students and left out of new practice sets and mock tests. You can restore it as a draft later.`,
    tone: 'danger',
  },
};

export interface WorkflowActionsProps {
  status: ContentStatus;
  /** Exactly what the API says this user may do next. */
  allowedTransitions: readonly ContentStatus[];
  onTransition: (to: ContentStatus, comment?: string) => Promise<unknown>;
  /** Transitions allowed by the API but blocked in the UI, with the reason shown. */
  disabledReasons?: Partial<Record<ContentStatus, string>>;
  /** e.g. "question", "lesson", "mock test" — used in dialog copy. */
  entityLabel?: string;
  size?: 'sm' | 'md';
  /** Disable all actions (e.g. while there are unsaved changes). */
  disabled?: boolean;
  disabledMessage?: string;
}

/** One button per allowed workflow transition. Reject requires a comment; publish/archive ask for confirmation. */
export function WorkflowActions({
  status,
  allowedTransitions,
  onTransition,
  disabledReasons,
  entityLabel = 'item',
  size = 'md',
  disabled,
  disabledMessage,
}: WorkflowActionsProps) {
  const [target, setTarget] = useState<ContentStatus | null>(null);
  const [comment, setComment] = useState('');
  const [busy, setBusy] = useState<ContentStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const commentId = useId();
  useResetOnHide(() => {
    setTarget(null);
    setError(null);
  });

  const transitions = [...new Set(allowedTransitions)]
    .filter((t) => t !== status)
    .sort((a, b) => transitionMeta(status, a).order - transitionMeta(status, b).order);
  if (!transitions.length) return null;

  const run = async (to: ContentStatus, c?: string) => {
    setBusy(to);
    setError(null);
    try {
      await onTransition(to, c?.trim() ? c.trim() : undefined);
      setTarget(null);
      setComment('');
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(null);
    }
  };

  const press = (to: ContentStatus) => {
    setError(null);
    setComment('');
    if (to === 'REJECTED' || CONFIRM[to]) setTarget(to);
    else void run(to);
  };

  const confirm = target ? CONFIRM[target] : undefined;
  const reasons = transitions.map((t) => disabledReasons?.[t]).filter((r): r is string => !!r);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Workflow actions">
        {transitions.map((to) => {
          const m = transitionMeta(status, to);
          const reason = disabledReasons?.[to];
          return (
            <Button
              key={to}
              size={size === 'sm' ? 'sm' : 'md'}
              variant={m.variant}
              icon={m.icon}
              loading={busy === to}
              disabled={disabled || !!reason || (busy !== null && busy !== to)}
              title={reason ?? (disabled ? disabledMessage : undefined)}
              onClick={() => press(to)}
            >
              {m.label}
              {to === 'REJECTED' ? '…' : ''}
            </Button>
          );
        })}
      </div>
      {disabled && disabledMessage ? <p className="text-xs text-muted">{disabledMessage}</p> : null}
      {reasons.map((r) => (
        <p key={r} className="text-xs font-semibold text-warning-ink">
          {r}
        </p>
      ))}
      {error && !target ? (
        <Banner tone="danger" onDismiss={() => setError(null)}>
          {error}
        </Banner>
      ) : null}

      <Dialog
        open={target === 'REJECTED'}
        onClose={() => setTarget(null)}
        title="Reject with feedback"
        actions={
          <>
            <Button variant="secondary" onClick={() => setTarget(null)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              icon={CircleX}
              loading={busy === 'REJECTED'}
              disabled={!comment.trim()}
              onClick={() => void run('REJECTED', comment)}
            >
              Reject
            </Button>
          </>
        }
      >
        <p className="text-ink-secondary">
          Explain what needs to change. The author sees your comment in this {entityLabel}’s review
          history.
        </p>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={commentId} className="text-[13px] font-bold text-ink-secondary">
            Comment <span className="text-danger">*</span>
          </label>
          <textarea
            id={commentId}
            rows={4}
            maxLength={1000}
            required
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full rounded-field border-[1.5px] border-border bg-surface px-3.5 py-3 text-base focus:border-primary focus:outline-none"
          />
          <p className="text-xs text-muted">
            {comment.trim() ? `${comment.length}/1000` : 'A comment is required to reject.'}
          </p>
        </div>
        {error ? <Banner tone="danger">{error}</Banner> : null}
      </Dialog>

      {confirm && target ? (
        <ConfirmDialog
          open
          title={confirm.title}
          message={confirm.message(entityLabel)}
          confirmLabel={transitionMeta(status, target).label}
          tone={confirm.tone}
          loading={busy === target}
          onConfirm={() => void run(target, comment)}
          onCancel={() => setTarget(null)}
        >
          {error ? <Banner tone="danger">{error}</Banner> : null}
        </ConfirmDialog>
      ) : null}
    </div>
  );
}
