'use client';

import { Bookmark } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { ExamAttemptState } from '@/shared/types';
import { cn } from '@/lib/cn';
import type { LocalAnswer } from './autosave';

/** Question palette grouped by section: answered / unanswered / marked for review. */
export function QuestionPalette({
  state,
  answers,
  current,
  onJump,
  scrollable = false,
}: {
  state: ExamAttemptState;
  answers: Record<string, LocalAnswer>;
  current: number;
  onJump: (index: number) => void;
  /** Fill the parent's height and scroll the question grid on its own (desktop sidebar). */
  scrollable?: boolean;
}) {
  const indexed = state.questions.map((q, i) => ({ q, i }));
  const scroller = useRef<HTMLDivElement>(null);

  // Keep the current question visible inside the scrolling grid (without moving the page).
  useEffect(() => {
    const box = scroller.current;
    const btn = box?.querySelector<HTMLElement>('[aria-current="step"]');
    if (!box || !btn) return;
    const b = box.getBoundingClientRect();
    const r = btn.getBoundingClientRect();
    const pad = 12;
    if (r.top < b.top + pad) box.scrollTop -= b.top + pad - r.top;
    else if (r.bottom > b.bottom - pad) box.scrollTop += r.bottom - (b.bottom - pad);
  }, [current]);

  return (
    <nav
      aria-label="Question palette"
      className={cn('flex flex-col gap-5', scrollable && 'min-h-0 flex-1')}
    >
      <div
        ref={scroller}
        className={cn(
          'flex flex-col gap-5',
          scrollable && '-mx-2 min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-1.5',
        )}
      >
        {state.sections.map((s) => {
          const items = indexed.filter(({ q }) => q.sectionId === s.id);
          if (!items.length) return null;
          return (
            <section key={s.id} className="flex flex-col gap-2">
              <h3 className="text-xs font-bold tracking-widest text-muted uppercase">{s.title}</h3>
              <ul className="grid grid-cols-6 gap-2 sm:grid-cols-8 lg:grid-cols-5">
                {items.map(({ q, i }) => {
                  const a = answers[q.attemptQuestionId];
                  const answered = !!a?.response;
                  const marked = !!a?.markedForReview;
                  const here = i === current;
                  const label = `Question ${i + 1}, ${answered ? 'answered' : 'not answered'}${marked ? ', marked for review' : ''}${here ? ', current' : ''}`;
                  return (
                    <li key={q.attemptQuestionId}>
                      <button
                        type="button"
                        onClick={() => onJump(i)}
                        aria-label={label}
                        aria-current={here ? 'step' : undefined}
                        className={cn(
                          'relative flex size-11 cursor-pointer items-center justify-center rounded-xl border-2 text-sm font-bold transition-colors',
                          answered
                            ? 'border-primary bg-primary text-white'
                            : 'border-border bg-surface text-ink-secondary hover:border-border-strong',
                          here && 'ring-3 ring-primary-border ring-offset-1',
                        )}
                      >
                        {i + 1}
                        {marked ? (
                          <span className="absolute -top-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full bg-warning text-white">
                            <Bookmark className="size-3 fill-current" aria-hidden />
                          </span>
                        ) : null}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
      <ul
        className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-muted"
        aria-label="Palette key"
      >
        <li className="flex items-center gap-1.5">
          <span className="size-3 rounded bg-primary" aria-hidden /> Answered
        </li>
        <li className="flex items-center gap-1.5">
          <span className="size-3 rounded border-2 border-border" aria-hidden /> Not answered
        </li>
        <li className="flex items-center gap-1.5">
          <span className="size-3 rounded-full bg-warning" aria-hidden /> Marked for review
        </li>
      </ul>
    </nav>
  );
}
