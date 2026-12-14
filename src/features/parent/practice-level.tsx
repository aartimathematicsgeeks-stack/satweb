'use client';

import { useState } from 'react';
import { PRACTICE_LEVEL_INFO, PRACTICE_LEVELS, type PracticeLevel } from '@/shared/constants';
import type { PracticeLevelSuggestion, StudentSummary } from '@/shared/types';
import { Banner, Button, Card, ChipGroup } from '@/components/ui';
import { errorMessage } from '@/lib/api';
import { useUpdateChild } from './hooks';

const OPTIONS = PRACTICE_LEVELS.map((l) => ({ value: l, label: PRACTICE_LEVEL_INFO[l].label }));

const mixLine = (level: PracticeLevel) => {
  const m = PRACTICE_LEVEL_INFO[level].mix;
  const pct = (x: number) => `${Math.round(x * 100)}%`;
  return `About ${pct(m.EASY)} easy, ${pct(m.MEDIUM)} medium and ${pct(m.HARD)} hard questions.`;
};

/** Level chips plus a line describing the chosen level. Used in the child form and the panel. */
export function PracticeLevelPicker({
  value,
  onChange,
  disabled,
}: {
  value: PracticeLevel;
  onChange: (level: PracticeLevel) => void;
  disabled?: boolean;
}) {
  // An unknown value (stale data) shows as the default rather than breaking the page.
  const level: PracticeLevel = PRACTICE_LEVEL_INFO[value] ? value : 'STANDARD';
  return (
    <div className="flex flex-col gap-2">
      <ChipGroup
        label="Practice level"
        options={OPTIONS.map((o) => ({ ...o, disabled }))}
        value={level}
        onChange={(v) => onChange(v as PracticeLevel)}
      />
      <p className="text-sm text-ink-secondary">
        {PRACTICE_LEVEL_INFO[level].description} {mixLine(level)}
      </p>
    </div>
  );
}

const NOTE =
  'Applies to everyday practice. Chapter tests, challenge mode and mock tests keep the real exam’s mix.';

/** Parent dashboard panel: change the level straight away, with a suggestion when one applies. */
export function PracticeLevelPanel({
  student,
  suggestion,
}: {
  student: StudentSummary;
  suggestion: PracticeLevelSuggestion | null;
}) {
  const update = useUpdateChild(student.id);
  const [dismissed, setDismissed] = useState(false);
  const save = (practiceLevel: PracticeLevel) => {
    if (practiceLevel !== student.practiceLevel) update.mutate({ practiceLevel });
  };
  // A change made here makes the suggestion stale (the count restarts from the new level).
  const showSuggestion =
    suggestion && !dismissed && !update.variables && suggestion.to !== student.practiceLevel;

  return (
    <Card as="section" className="flex flex-col gap-4 p-5 sm:p-6" aria-label="Practice level">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-extrabold">Practice level</h2>
        <p className="text-sm text-muted">{NOTE}</p>
      </div>
      {showSuggestion ? (
        <Banner
          tone={suggestion.direction === 'UP' ? 'success' : 'info'}
          title={
            suggestion.direction === 'UP'
              ? `Ready for ${PRACTICE_LEVEL_INFO[suggestion.to].label} level?`
              : `${PRACTICE_LEVEL_INFO[suggestion.to].label} level may suit better for now`
          }
          action={
            <Button size="sm" loading={update.isPending} onClick={() => save(suggestion.to)}>
              Switch to {PRACTICE_LEVEL_INFO[suggestion.to].label}
            </Button>
          }
          onDismiss={() => setDismissed(true)}
        >
          {student.displayName} got {suggestion.accuracyPercent}% right in the last{' '}
          {suggestion.answers} practice questions.
          {suggestion.direction === 'UP'
            ? ' Harder questions will stretch them more.'
            : ' Easier questions can rebuild confidence before stepping up again.'}
        </Banner>
      ) : null}
      <PracticeLevelPicker
        value={(!update.isError && update.variables?.practiceLevel) || student.practiceLevel}
        onChange={save}
        disabled={update.isPending}
      />
      <div aria-live="polite">
        {update.isError ? <Banner tone="danger">{errorMessage(update.error)}</Banner> : null}
        {update.isSuccess ? (
          <p className="text-sm text-muted">Saved. New practice sessions use this level.</p>
        ) : null}
      </div>
    </Card>
  );
}
