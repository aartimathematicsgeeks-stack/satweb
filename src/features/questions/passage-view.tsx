'use client';

import { BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { useId, useState } from 'react';
import type { PassageDto } from '@/shared/types';
import { RichText } from '@/features/content/rich-text';
import { cn } from '@/lib/cn';

/**
 * A reading passage shown above its questions (passage sets). The text scrolls inside a bounded box
 * so the question stays in view, and on small screens it can be collapsed (it is open by default).
 */
export function PassageView({
  passage,
  note = 'Read the passage, then answer the question.',
  headingLevel = 3,
}: {
  passage: PassageDto;
  /** Small instruction under the title, e.g. "Questions 3–7 are about this passage." */
  note?: string | null;
  headingLevel?: 2 | 3 | 4;
}) {
  const [open, setOpen] = useState(true);
  const id = useId();
  const Heading = `h${headingLevel}` as const;
  return (
    <section
      aria-labelledby={`${id}-title`}
      className="flex flex-col gap-2 rounded-2xl border border-border bg-surface-muted p-4 sm:p-5"
      data-testid="passage"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <p className="text-xs font-bold tracking-widest text-muted uppercase">Reading passage</p>
          <Heading id={`${id}-title`} className="flex items-center gap-2 text-base font-bold">
            <BookOpen className="size-4 shrink-0 text-primary" aria-hidden />
            {passage.title}
          </Heading>
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-body`}
          onClick={() => setOpen((o) => !o)}
          className="flex min-h-9 shrink-0 cursor-pointer items-center gap-1 rounded-full px-3 text-sm font-semibold text-primary hover:bg-primary-soft sm:hidden"
        >
          {open ? 'Hide' : 'Show'}
          {open ? (
            <ChevronUp className="size-4" aria-hidden />
          ) : (
            <ChevronDown className="size-4" aria-hidden />
          )}
          <span className="sr-only"> passage</span>
        </button>
      </div>
      <div id={`${id}-body`} className={cn('flex-col gap-2', open ? 'flex' : 'hidden sm:flex')}>
        {note ? <p className="text-sm text-ink-secondary">{note}</p> : null}
        <div
          // Focusable so keyboard users can scroll a long passage.
          tabIndex={0}
          role="region"
          aria-label={`Passage text: ${passage.title}`}
          className="max-h-[45vh] overflow-y-auto rounded-xl bg-surface p-3 focus:outline-2 focus:outline-primary sm:max-h-[60vh] sm:p-4"
        >
          <RichText text={passage.body} />
          {passage.source ? (
            <p className="mt-3 text-xs text-muted">Source: {passage.source}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/**
 * For a list of questions shown one after another: true at the first question of each run of
 * consecutive questions that share a passage (that is where the passage is shown, once).
 */
export function passageStarts(
  questions: readonly { passage?: { id: string } | null }[],
): boolean[] {
  return questions.map(
    (q, i) => !!q.passage && (i === 0 || questions[i - 1]?.passage?.id !== q.passage.id),
  );
}

/** Size of the run of consecutive questions sharing the passage that starts at `start`. */
export function passageRunLength(
  questions: readonly { passage?: { id: string } | null }[],
  start: number,
): number {
  const id = questions[start]?.passage?.id;
  if (!id) return 0;
  let n = 0;
  while (questions[start + n]?.passage?.id === id) n++;
  return n;
}

/**
 * Note for a question shown on its own (players): "Questions 3–7 are about this passage." when the
 * neighbouring questions share its passage; undefined (the default note) otherwise.
 */
export function passageNoteFor(
  questions: readonly { passage?: { id: string } | null }[],
  index: number,
): string | undefined {
  const id = questions[index]?.passage?.id;
  if (!id) return undefined;
  let start = index;
  while (start > 0 && questions[start - 1]?.passage?.id === id) start--;
  const n = passageRunLength(questions, start);
  return n > 1 ? `Questions ${start + 1}–${start + n} are about this passage.` : undefined;
}
