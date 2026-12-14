'use client';

import { CheckCircle2, CircleX, RefreshCw, TriangleAlert } from 'lucide-react';
import { DIFFICULTIES, type Difficulty } from '@/shared/constants';
import type { ExamTemplatePreview } from '@/shared/types';
import { Badge, Button, ErrorState, Skeleton } from '@/components/ui';
import { cn } from '@/lib/cn';
import { useExamTemplatePreview } from '../hooks/use-content';
import { DIFFICULTY_LABELS } from '../lib/format';

const DIFF_COLOR: Record<Difficulty, string> = {
  EASY: 'bg-success',
  MEDIUM: 'bg-info',
  HARD: 'bg-warning',
  CHALLENGE: 'bg-danger',
};

export function DifficultyBar({
  distribution,
}: {
  distribution: ExamTemplatePreview['difficultyDistribution'];
}) {
  const total = DIFFICULTIES.reduce((n, d) => n + (distribution[d] ?? 0), 0);
  return (
    <div className="flex flex-col gap-2">
      <div
        className="flex h-3 w-full overflow-hidden rounded-full bg-surface-muted"
        role="img"
        aria-label={`Difficulty distribution: ${DIFFICULTIES.map((d) => `${DIFFICULTY_LABELS[d]} ${distribution[d] ?? 0}`).join(', ')}`}
      >
        {total > 0
          ? DIFFICULTIES.map((d) =>
              (distribution[d] ?? 0) > 0 ? (
                <div
                  key={d}
                  className={DIFF_COLOR[d]}
                  style={{ width: `${((distribution[d] ?? 0) / total) * 100}%` }}
                />
              ) : null,
            )
          : null}
      </div>
      <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-ink-secondary">
        {DIFFICULTIES.map((d) => (
          <li key={d} className="flex items-center gap-1.5">
            <span className={cn('size-2.5 rounded-full', DIFF_COLOR[d])} aria-hidden />
            {DIFFICULTY_LABELS[d]} <span className="font-bold">{distribution[d] ?? 0}</span>
            {total > 0 ? (
              <span className="text-muted">
                ({Math.round(((distribution[d] ?? 0) / total) * 100)}%)
              </span>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Live check of the saved structure against the question bank. */
export function ExamPreviewPanel({ id, dirty }: { id: string; dirty: boolean }) {
  const preview = useExamTemplatePreview(id);
  if (preview.isLoading)
    return (
      <div className="flex flex-col gap-2" role="status" aria-label="Loading preview">
        <Skeleton className="h-8" />
        <Skeleton className="h-24" />
      </div>
    );
  if (preview.error || !preview.data)
    return (
      <ErrorState
        error={preview.error ?? new Error('No preview')}
        onRetry={() => void preview.refetch()}
        title="Couldn’t check the structure"
      />
    );
  const p = preview.data;
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        {p.isValid ? (
          <Badge tone="success" icon={CheckCircle2}>
            Ready to publish
          </Badge>
        ) : (
          <Badge tone="danger" icon={CircleX}>
            Not enough questions
          </Badge>
        )}
        <Button
          size="sm"
          variant="ghost"
          icon={RefreshCw}
          loading={preview.isFetching}
          onClick={() => void preview.refetch()}
        >
          Re-check
        </Button>
      </div>
      {dirty ? (
        <p className="text-xs font-semibold text-warning-ink">
          Preview reflects the last saved structure. Save to re-check your changes.
        </p>
      ) : null}
      <dl className="grid grid-cols-3 gap-2 text-center">
        {[
          ['Questions', p.totalQuestions],
          ['Marks', p.totalMarks],
          ['Minutes', p.durationMinutes],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl bg-surface-muted p-2">
            <dt className="text-xs text-muted">{label}</dt>
            <dd className="text-lg font-bold">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-col gap-1.5">
        <h3 className="text-sm font-bold">Difficulty mix</h3>
        <DifficultyBar distribution={p.difficultyDistribution} />
      </div>
      {p.sections.map((s) => (
        <div key={s.sectionId} className="flex flex-col gap-1.5">
          <h3 className="text-sm font-bold">{s.title}</h3>
          <table className="w-full text-xs">
            <caption className="sr-only">
              Rules in {s.title}: requested versus available questions
            </caption>
            <thead>
              <tr className="text-left text-muted">
                <th scope="col" className="py-1 font-bold">
                  Rule
                </th>
                <th scope="col" className="py-1 text-right font-bold">
                  Need
                </th>
                <th scope="col" className="py-1 text-right font-bold">
                  Have
                </th>
                <th scope="col" className="py-1">
                  <span className="sr-only">OK</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {s.rules.map((r) => (
                <tr
                  key={r.ruleId}
                  className={cn('border-t border-border', !r.ok && 'bg-danger-soft/40')}
                >
                  <td className="py-1.5 pr-2">{r.description}</td>
                  <td className="py-1.5 text-right font-bold">{r.requested}</td>
                  <td className={cn('py-1.5 text-right font-bold', !r.ok && 'text-danger-ink')}>
                    {r.available}
                  </td>
                  <td className="py-1.5 pl-1.5">
                    {r.ok ? (
                      <CheckCircle2 className="size-4 text-success" aria-label="Enough questions" />
                    ) : (
                      <CircleX className="size-4 text-danger" aria-label="Not enough questions" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
      {p.warnings.length ? (
        <ul className="flex flex-col gap-1.5" aria-label="Warnings">
          {p.warnings.map((w) => (
            <li key={w} className="flex gap-1.5 text-xs text-warning-ink">
              <TriangleAlert className="mt-0.5 size-3.5 shrink-0" aria-hidden />
              {w}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
