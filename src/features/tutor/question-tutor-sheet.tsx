'use client';

import { MessagesSquare, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { cn } from '@/lib/cn';
import type { TutorMode } from './chat';
import { TutorComposer, TutorConversation } from './chat-parts';
import { useTutorChat } from './use-tutor-chat';

const STARTERS: Record<TutorMode, string[]> = {
  why_wrong: [
    'Why is my answer wrong?',
    'Walk me through the right approach',
    'How do I avoid this mistake next time?',
  ],
  hint: ['Give me a small hint', 'What is this question really asking?'],
  explain: ['Explain this question step by step', 'What skill does this question test?'],
};

const GREETING: Record<TutorMode, string> = {
  why_wrong:
    'Let’s look at this question together. Tell me how you got your answer, or pick a question below.',
  hint: 'Stuck? I’ll nudge you in the right direction without giving the answer away.',
  explain: 'Ask me anything about this question and I’ll explain it step by step.',
};

/**
 * Tutor chat about ONE practice question, opened in a side panel (bottom sheet on phones) so the
 * student never leaves the practice page. The question id is fixed for the panel's lifetime; the
 * server builds the question context from it, and mount it with `key={questionId}` so another
 * question starts a fresh conversation. Closing only hides it: reopening keeps the chat.
 */
export function QuestionTutorSheet({
  open,
  onClose,
  questionId,
  practiceSessionId,
  mode = 'why_wrong',
  questionLabel,
}: {
  open: boolean;
  onClose: () => void;
  questionId: string;
  practiceSessionId: string;
  mode?: TutorMode;
  /** e.g. "Question 3 of 15", shown under the title. */
  questionLabel?: string;
}) {
  const chat = useTutorChat({ mode, context: { questionId, practiceSessionId } });
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    return () => {
      if (d.open) d.close();
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="question-tutor-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      className={cn(
        'fixed m-0 max-h-none max-w-none bg-surface p-0 text-ink shadow-raised backdrop:bg-ink/25',
        // Phones: bottom sheet. Large screens: full-height panel on the right, so the question
        // stays visible on the left.
        'inset-x-0 top-auto bottom-0 h-[88dvh] w-full rounded-t-3xl',
        'lg:inset-y-0 lg:right-0 lg:left-auto lg:h-dvh lg:w-[min(30rem,40vw)] lg:rounded-none lg:rounded-l-3xl',
      )}
    >
      {open ? (
        <div className="flex h-full flex-col">
          <header className="flex items-start justify-between gap-3 border-b border-border px-5 py-4">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex size-9 items-center justify-center rounded-full bg-primary-soft">
                <MessagesSquare className="size-5 text-primary" aria-hidden />
              </span>
              <div>
                <h2 id="question-tutor-title" className="text-lg font-bold">
                  Ask the tutor
                </h2>
                <p className="text-sm text-muted">
                  About this question only{questionLabel ? ` · ${questionLabel}` : ''}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close the tutor"
              className="flex size-10 cursor-pointer items-center justify-center rounded-full text-muted hover:bg-surface-muted hover:text-ink"
            >
              <X className="size-5" aria-hidden />
            </button>
          </header>

          <TutorConversation
            chat={chat}
            compact
            className="min-h-0 flex-1 px-5 py-4"
            greeting={<p>{GREETING[mode]}</p>}
            starters={
              <div
                role="group"
                aria-label="Suggested questions"
                className="flex flex-wrap gap-2 pl-11"
              >
                {STARTERS[mode].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => chat.submit(s)}
                    disabled={chat.pending || chat.blocked}
                    className="inline-flex min-h-9 cursor-pointer items-center rounded-full border-[1.5px] border-primary-border bg-surface px-3.5 text-left text-sm font-semibold text-primary transition-colors hover:bg-primary-soft disabled:opacity-50"
                  >
                    {s}
                  </button>
                ))}
              </div>
            }
          />

          <div className="border-t border-border px-5 pt-3 pb-4">
            <TutorComposer chat={chat} compact placeholder="e.g. I picked B because…" />
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
