'use client';

import { ChevronDown } from 'lucide-react';
import type { QuestionVersionDto } from '@/shared/types';
import { QUESTION_TYPE_LABELS } from '@/shared/constants';
import { ErrorState, Skeleton } from '@/components/ui';
import { RichText } from '@/features/content/rich-text';
import { JsonView } from '../components/json-view';
import { StatusBadge } from '../components/status-badge';
import { useQuestionVersions } from '../hooks/use-content';
import { DIFFICULTY_LABELS, formatDateTime } from '../lib/format';

/** All versions of a question, newest first; each expands to show its content and answer key. */
export function VersionHistory({
  id,
  publishedVersion,
}: {
  id: string;
  publishedVersion: number | null;
}) {
  const versions = useQuestionVersions(id);
  if (versions.error && !versions.data)
    return (
      <ErrorState
        error={versions.error}
        onRetry={() => void versions.refetch()}
        title="Couldn’t load versions"
      />
    );
  if (!versions.data)
    return (
      <div className="flex flex-col gap-2" role="status" aria-label="Loading versions">
        <Skeleton className="h-10" />
        <Skeleton className="h-10" />
      </div>
    );
  const list = [...versions.data].sort((a, b) => b.version - a.version);
  return (
    <ol className="flex flex-col gap-2" aria-label="Versions">
      {list.map((v) => (
        <VersionItem key={v.id} v={v} live={v.version === publishedVersion} />
      ))}
    </ol>
  );
}

function VersionItem({ v, live }: { v: QuestionVersionDto; live: boolean }) {
  return (
    <li>
      <details className="group rounded-xl border border-border">
        <summary className="flex cursor-pointer list-none flex-wrap items-center gap-2 p-3 text-sm">
          <span className="font-bold">v{v.version}</span>
          <StatusBadge status={v.status} />
          {live ? (
            <span className="rounded-full bg-success-soft px-2 py-0.5 text-xs font-bold text-success-ink">
              Live
            </span>
          ) : null}
          <span className="flex-1 text-xs text-muted">
            {formatDateTime(v.createdAt)}
            {v.createdBy?.name ? ` · ${v.createdBy.name}` : ''}
          </span>
          <ChevronDown
            className="size-4 text-muted transition-transform group-open:rotate-180"
            aria-hidden
          />
          {v.changeNote ? (
            <span className="w-full text-xs text-ink-secondary italic">“{v.changeNote}”</span>
          ) : null}
        </summary>
        <div className="flex flex-col gap-2 border-t border-border p-3 text-sm">
          <p className="text-xs text-muted">
            {QUESTION_TYPE_LABELS[v.type]} · {DIFFICULTY_LABELS[v.difficulty]} · {v.marks} mark
            {v.marks === 1 ? '' : 's'} · {v.expectedTimeSec}s
          </p>
          <RichText text={v.stem} variant="small" />
          {v.options.length ? (
            <ul className="flex flex-col gap-1">
              {v.options.map((o) => (
                <li key={o.key} className="flex gap-2">
                  <span className="font-bold">{o.key}</span>
                  {o.side ? <span className="text-xs text-muted">{o.side}</span> : null}
                  <RichText as="span" text={o.label} variant="small" />
                </li>
              ))}
            </ul>
          ) : null}
          <JsonView value={v.answerKey} label={`Answer key v${v.version}`} />
        </div>
      </details>
    </li>
  );
}
