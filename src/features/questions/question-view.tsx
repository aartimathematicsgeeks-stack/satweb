'use client';

import { Check, CheckCircle2, CircleX, Lightbulb, Smile, StarHalf, X } from 'lucide-react';
import type { AnswerRevealDto, QuestionOptionDto, StudentQuestionDto } from '@/shared/types';
import type { AnswerKey, QuestionResponse } from '@/shared/validation';
import { Badge } from '@/components/ui';
import { splitPassageStem } from '@/features/content/math-markup';
import { RichText, plainText } from '@/features/content/rich-text';
import { cn } from '@/lib/cn';
import { PassageView } from './passage-view';

export interface QuestionViewProps {
  question: StudentQuestionDto;
  response: QuestionResponse | null;
  onChange?: (response: QuestionResponse | null) => void;
  /** Locks input (after answering, after submission, or when the exam is closed). */
  disabled?: boolean;
  /** Marks options correct/incorrect. Only available after answering (practice) or submission (exams). */
  reveal?: AnswerRevealDto | null;
  /** Optional heading like "Question 3 of 20". */
  label?: string;
  showMeta?: boolean;
  /**
   * Passage-set questions show their reading passage above the stem (default). Lists that show
   * several questions of one passage in a row pass false for all but the first (see passageStarts).
   */
  showPassage?: boolean;
  /** Instruction under the passage title (e.g. "Questions 3–7 are about this passage."). */
  passageNote?: string | null;
  /** Shows the right/wrong feedback panel under a revealed question (default). */
  showFeedback?: boolean;
  /**
   * Tighter spacing for screens that must fit without scrolling (the practice workspace):
   * shorter options, figures capped to the screen height, and a reading text stacked above the
   * question except on very wide screens.
   */
  compact?: boolean;
}

type OptionState = 'idle' | 'selected' | 'correct' | 'incorrect' | 'missed';

function optionState(
  key: string,
  selected: boolean,
  reveal: AnswerRevealDto | null | undefined,
): OptionState {
  if (!reveal) return selected ? 'selected' : 'idle';
  const ak = reveal.correctAnswer;
  const correct =
    ak.type === 'SINGLE_CHOICE'
      ? ak.correct === key
      : ak.type === 'MULTIPLE_SELECT'
        ? ak.correct.includes(key)
        : false;
  if (correct) return selected ? 'correct' : 'missed';
  return selected ? 'incorrect' : 'idle';
}

const stateClass: Record<OptionState, string> = {
  idle: 'border-border bg-surface hover:border-border-strong',
  selected: 'border-primary bg-primary-soft',
  correct: 'border-success bg-success-soft',
  incorrect: 'border-danger bg-danger-soft',
  missed: 'border-success bg-surface',
};
const keyClass: Record<OptionState, string> = {
  idle: 'border-border-strong bg-surface text-ink-secondary',
  selected: 'border-primary bg-primary text-white',
  correct: 'border-success bg-success text-white',
  incorrect: 'border-danger bg-danger text-white',
  missed: 'border-success bg-surface text-success-ink',
};

function OptionButton({
  option,
  state,
  onSelect,
  disabled,
  multi,
  compact,
}: {
  option: QuestionOptionDto;
  state: OptionState;
  onSelect: () => void;
  disabled: boolean;
  multi?: boolean;
  compact?: boolean;
}) {
  const checked = state === 'selected' || state === 'correct' || state === 'incorrect';
  // A picture-only option puts its letter above the picture so the picture can use the full
  // width of its grid cell (two per row on phones).
  const pictureOnly = Boolean(option.imageUrl) && !option.label.trim();
  const badge = (
    <span
      className={cn(
        'flex size-8 shrink-0 items-center justify-center border-[1.5px] text-[13px] font-bold',
        multi ? 'rounded-lg' : 'rounded-full',
        keyClass[state],
      )}
    >
      {option.key}
    </span>
  );
  const mark =
    state === 'correct' || state === 'missed' ? (
      <CheckCircle2 className="size-6 text-success" aria-label="Correct answer" />
    ) : state === 'incorrect' ? (
      <CircleX className="size-6 text-danger" aria-label="Your answer: incorrect" />
    ) : null;
  if (pictureOnly)
    return (
      <button
        type="button"
        role={multi ? 'checkbox' : 'radio'}
        aria-checked={checked}
        aria-label={`Option ${option.key}`}
        disabled={disabled}
        onClick={onSelect}
        className={cn(
          'flex w-full flex-col gap-1.5 rounded-2xl border-2 p-2 text-left transition-colors',
          stateClass[state],
          disabled ? 'cursor-default' : 'cursor-pointer',
        )}
      >
        <span className="flex items-center justify-between">
          {badge}
          {mark}
        </span>
        <img
          src={option.imageUrl!}
          alt={`Picture for option ${option.key}`}
          className="max-h-56 w-full object-contain"
        />
      </button>
    );
  return (
    <button
      type="button"
      role={multi ? 'checkbox' : 'radio'}
      aria-checked={checked}
      aria-label={
        option.label ? `Option ${option.key}: ${plainText(option.label)}` : `Option ${option.key}`
      }
      disabled={disabled}
      onClick={onSelect}
      className={cn(
        'flex w-full items-center gap-3 rounded-2xl border-2 text-left transition-colors',
        compact ? 'min-h-12 px-3 py-2 short:min-h-11 short:py-1.5' : 'min-h-14 p-3',
        stateClass[state],
        disabled ? 'cursor-default' : 'cursor-pointer',
      )}
    >
      {badge}
      <span className="flex flex-1 flex-col gap-2">
        {option.label ? <RichText text={option.label} /> : null}
        {option.imageUrl ? (
          <img
            src={option.imageUrl}
            alt={`Picture for option ${option.key}`}
            className="max-h-32 w-full max-w-48 object-contain"
          />
        ) : null}
      </span>
      {mark}
    </button>
  );
}

const textInput =
  'h-13 rounded-field border-2 border-border bg-surface px-4 text-question font-semibold text-ink focus:border-primary focus:outline-none disabled:bg-surface-muted';

/** Controlled renderer for all six question types. Never decides correctness itself. */
export function QuestionView({
  question,
  response,
  onChange,
  disabled,
  reveal,
  label,
  showMeta = true,
  showPassage = true,
  passageNote,
  showFeedback = true,
  compact = false,
}: QuestionViewProps) {
  const lock = !!disabled || !onChange;
  const set = (r: QuestionResponse | null) => {
    if (!lock) onChange?.(r);
  };

  const inline = splitPassageStem(question.stem);
  const body = (
    <>
      <RichText text={inline.question} variant={compact ? 'questionCompact' : 'question'} />
      {question.assets.map((a) => (
        <img
          key={a.url}
          src={a.url}
          alt={a.alt}
          className={cn(
            'w-full rounded-2xl bg-surface object-contain',
            compact ? 'max-h-[min(18rem,34dvh)]' : 'max-h-72',
          )}
        />
      ))}

      {question.type === 'SINGLE_CHOICE' && (
        <div
          role="radiogroup"
          aria-label="Answer options"
          className={cn(
            compact ? 'gap-2' : 'gap-2.5',
            pictureOptions(question.options) ? 'grid grid-cols-2' : 'flex flex-col',
          )}
        >
          {question.options.map((o) => (
            <OptionButton
              key={o.key}
              option={o}
              compact={compact}
              disabled={lock}
              state={optionState(
                o.key,
                response?.type === 'SINGLE_CHOICE' && response.optionKey === o.key,
                reveal,
              )}
              onSelect={() => set({ type: 'SINGLE_CHOICE', optionKey: o.key })}
            />
          ))}
        </div>
      )}

      {question.type === 'MULTIPLE_SELECT' && (
        <div
          role="group"
          aria-label="Answer options: select all that apply"
          className="flex flex-col gap-2.5"
        >
          <p className="text-sm text-muted">Select all that apply.</p>
          {question.options.map((o) => {
            const keys = response?.type === 'MULTIPLE_SELECT' ? response.optionKeys : [];
            const selected = keys.includes(o.key);
            return (
              <OptionButton
                key={o.key}
                multi
                compact={compact}
                option={o}
                disabled={lock}
                state={optionState(o.key, selected, reveal)}
                onSelect={() => {
                  const next = selected ? keys.filter((k) => k !== o.key) : [...keys, o.key].sort();
                  set(next.length ? { type: 'MULTIPLE_SELECT', optionKeys: next } : null);
                }}
              />
            );
          })}
        </div>
      )}

      {question.type === 'TRUE_FALSE' && (
        <div role="radiogroup" aria-label="True or false" className="grid grid-cols-2 gap-3">
          {[true, false].map((v) => {
            const selected = response?.type === 'TRUE_FALSE' && response.value === v;
            const correct =
              reveal?.correctAnswer.type === 'TRUE_FALSE'
                ? reveal.correctAnswer.correct === v
                : null;
            const state: OptionState = !reveal
              ? selected
                ? 'selected'
                : 'idle'
              : correct
                ? selected
                  ? 'correct'
                  : 'missed'
                : selected
                  ? 'incorrect'
                  : 'idle';
            const Icon = v ? Check : X;
            return (
              <button
                key={String(v)}
                type="button"
                role="radio"
                aria-checked={selected}
                disabled={lock}
                onClick={() => set({ type: 'TRUE_FALSE', value: v })}
                className={cn(
                  'flex h-16 items-center justify-center gap-2 rounded-2xl border-2 text-lg font-bold transition-colors',
                  stateClass[state],
                  lock ? 'cursor-default' : 'cursor-pointer',
                )}
              >
                <Icon className="size-5" aria-hidden />
                {v ? 'True' : 'False'}
              </button>
            );
          })}
        </div>
      )}

      {question.type === 'FILL_BLANK' && (
        <div className="flex flex-col gap-3">
          {Array.from({ length: Math.max(1, question.blankCount) }, (_, i) => {
            const values = response?.type === 'FILL_BLANK' ? response.values : [];
            const ak = reveal?.correctAnswer.type === 'FILL_BLANK' ? reveal.correctAnswer : null;
            const id = `blank-${question.questionId}-${i}`;
            return (
              <div key={i} className="flex flex-col gap-1.5">
                <label htmlFor={id} className="text-[13px] font-bold text-ink-secondary">
                  {question.blankCount > 1 ? `Blank ${i + 1}` : 'Your answer'}
                </label>
                <input
                  id={id}
                  disabled={lock}
                  value={values[i] ?? ''}
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="Type here"
                  onChange={(e) => {
                    const next = Array.from({ length: Math.max(1, question.blankCount) }, (_, j) =>
                      j === i ? e.target.value : (values[j] ?? ''),
                    );
                    set(next.some((x) => x.trim()) ? { type: 'FILL_BLANK', values: next } : null);
                  }}
                  className={cn(
                    textInput,
                    reveal && (reveal.isCorrect ? 'border-success' : 'border-danger'),
                  )}
                />
                {ak && !reveal?.isCorrect ? (
                  <p className="text-sm font-semibold text-success-ink">
                    Accepted: {ak.blanks[i]?.accepted.join(' / ')}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      )}

      {question.type === 'NUMERIC' && (
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`num-${question.questionId}`}
            className="text-[13px] font-bold text-ink-secondary"
          >
            Your answer
          </label>
          <div className="flex items-center gap-3">
            <input
              id={`num-${question.questionId}`}
              inputMode="decimal"
              autoComplete="off"
              disabled={lock}
              placeholder="e.g. 12 or 3/4"
              value={response?.type === 'NUMERIC' ? response.value : ''}
              onChange={(e) =>
                set(e.target.value.trim() ? { type: 'NUMERIC', value: e.target.value } : null)
              }
              className={cn(
                textInput,
                'w-full max-w-64',
                reveal && (reveal.isCorrect ? 'border-success' : 'border-danger'),
              )}
            />
            {question.unit ? <span className="text-lg font-bold">{question.unit}</span> : null}
          </div>
        </div>
      )}

      {question.type === 'MATCH' && (
        <MatchInput
          question={question}
          response={response}
          onChange={set}
          disabled={lock}
          reveal={reveal}
        />
      )}

      {reveal && showFeedback ? <AnswerFeedback reveal={reveal} question={question} /> : null}
    </>
  );

  return (
    <div className={cn('flex flex-col', compact ? 'gap-4 short:gap-3' : 'gap-5')}>
      {label || showMeta ? (
        <div className="flex flex-wrap items-center justify-between gap-2">
          {label ? (
            <p className="text-xs font-bold tracking-widest text-muted uppercase">{label}</p>
          ) : (
            <span />
          )}
          {showMeta ? (
            <div className="flex gap-1.5">
              <Badge>{question.topic.title}</Badge>
              <Badge tone="primary">
                {question.marks} {question.marks === 1 ? 'mark' : 'marks'}
              </Badge>
            </div>
          ) : null}
        </div>
      ) : null}

      {question.passage && showPassage ? (
        <PassageView passage={question.passage} note={passageNote} />
      ) : null}

      {inline.passage ? (
        <div
          className={cn(
            'grid gap-6',
            // Compact: side by side when the surrounding card (an @container) is wide enough.
            compact
              ? 'gap-4 @3xl:grid-cols-2 @3xl:items-start @3xl:gap-6'
              : 'lg:grid-cols-2 lg:items-start lg:gap-8',
          )}
        >
          <InlinePassage text={inline.passage} compact={compact} />
          <div className={cn('flex flex-col', compact ? 'gap-4' : 'gap-5')}>{body}</div>
        </div>
      ) : (
        body
      )}
    </div>
  );
}

function MatchInput({
  question,
  response,
  onChange,
  disabled,
  reveal,
}: {
  question: StudentQuestionDto;
  response: QuestionResponse | null;
  onChange: (r: QuestionResponse | null) => void;
  disabled: boolean;
  reveal?: AnswerRevealDto | null;
}) {
  const left = question.options.filter((o) => o.side === 'LEFT');
  const right = question.options.filter((o) => o.side === 'RIGHT');
  const pairs = response?.type === 'MATCH' ? response.pairs : {};
  const correct = reveal?.correctAnswer.type === 'MATCH' ? reveal.correctAnswer.pairs : null;
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm text-muted">Match each item on the left with one on the right.</p>
      {left.map((l) => {
        const chosen = pairs[l.key];
        const ok = correct ? correct[l.key] === chosen : null;
        return (
          <div
            key={l.key}
            className={cn(
              'rounded-2xl border-2 bg-surface p-3',
              ok === true ? 'border-success' : ok === false ? 'border-danger' : 'border-border',
            )}
          >
            <div className="flex items-center gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-border-strong text-[13px] font-bold text-ink-secondary">
                {l.key}
              </span>
              <RichText text={l.label} className="flex-1" />
            </div>
            <div
              role="radiogroup"
              aria-label={`Match for ${plainText(l.label)}`}
              className="mt-3 flex flex-wrap gap-2"
            >
              {right.map((r) => {
                const on = chosen === r.key;
                return (
                  <button
                    key={r.key}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    disabled={disabled}
                    onClick={() => onChange({ type: 'MATCH', pairs: { ...pairs, [l.key]: r.key } })}
                    className={cn(
                      'min-h-9 rounded-full border-[1.5px] px-3.5 text-sm font-semibold transition-colors',
                      on
                        ? 'border-primary bg-primary-soft text-primary'
                        : 'border-border text-ink-secondary hover:border-border-strong',
                      disabled ? 'cursor-default' : 'cursor-pointer',
                    )}
                  >
                    {r.key}.{' '}
                    <RichText as="span" text={r.label} variant="small" className="inline" />
                  </button>
                );
              })}
            </div>
            {correct && ok === false ? (
              <p className="mt-2 text-sm font-semibold text-success-ink">
                Correct match: {correct[l.key]}
              </p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

/** Options that are pictures only (no text) are laid out in a 2-column grid. */
function pictureOptions(options: QuestionOptionDto[]): boolean {
  return options.length > 0 && options.every((o) => o.imageUrl && !o.label.trim());
}

/** Human-readable correct answer. */
export function formatCorrectAnswer(key: AnswerKey, options: QuestionOptionDto[]): string {
  const label = (k: string) => {
    const o = options.find((x) => x.key === k);
    if (!o) return k;
    return o.label.trim() ? `${k}. ${plainText(o.label)}` : `${k} (picture)`;
  };
  switch (key.type) {
    case 'SINGLE_CHOICE':
      return label(key.correct);
    case 'MULTIPLE_SELECT':
      return key.correct.map(label).join(', ');
    case 'TRUE_FALSE':
      return key.correct ? 'True' : 'False';
    case 'FILL_BLANK':
      return key.blanks.map((b) => b.accepted[0]).join(', ');
    case 'NUMERIC':
      return `${key.value}${key.unit ? ` ${key.unit}` : ''}`;
    case 'MATCH':
      return Object.entries(key.pairs)
        .map(([l, r]) => `${l} → ${r}`)
        .join(', ');
  }
}

export function AnswerFeedback({
  reveal,
  question,
  compact,
}: {
  reveal: AnswerRevealDto;
  question: StudentQuestionDto;
  /** Smaller type and padding, for a side panel that must fit the screen. */
  compact?: boolean;
}) {
  const partial = !reveal.isCorrect && reveal.scoreFraction > 0;
  const tone = reveal.isCorrect
    ? 'bg-success-soft'
    : partial
      ? 'bg-warning-soft'
      : 'bg-danger-soft';
  const Icon = reveal.isCorrect ? Smile : partial ? StarHalf : Lightbulb;
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn('flex flex-col gap-2 rounded-2xl', compact ? 'p-4' : 'p-5', tone)}
    >
      <p className={cn('flex items-center gap-2 font-bold', compact ? 'text-base' : 'text-lg')}>
        <Icon
          className={cn(
            'size-6',
            reveal.isCorrect
              ? 'text-success-ink'
              : partial
                ? 'text-warning-ink'
                : 'text-danger-ink',
          )}
          aria-hidden
        />
        {reveal.isCorrect
          ? 'Correct: great work!'
          : partial
            ? 'Partly right!'
            : 'Not quite: let’s learn from it'}
      </p>
      {!reveal.isCorrect ? (
        <p className="text-sm font-semibold text-ink-secondary">
          Correct answer:{' '}
          {/* Compact (beside the question): the letter is enough, its option is marked green. */}
          {compact && reveal.correctAnswer.type === 'SINGLE_CHOICE'
            ? reveal.correctAnswer.correct
            : compact && reveal.correctAnswer.type === 'MULTIPLE_SELECT'
              ? reveal.correctAnswer.correct.join(', ')
              : formatCorrectAnswer(reveal.correctAnswer, question.options)}
        </p>
      ) : null}
      <RichText
        text={reveal.explanation}
        variant={compact ? 'small' : 'body'}
        className="text-ink-secondary"
      />
      {reveal.explanationAssets.map((a) => (
        <img
          key={a.url}
          src={a.url}
          alt={a.alt}
          className={cn(
            'w-full rounded-xl bg-surface object-contain',
            compact ? 'max-h-[min(18rem,30dvh)]' : 'max-h-72',
          )}
        />
      ))}
    </div>
  );
}

/**
 * A short reading text stored at the top of the stem (SAT Reading and Writing style: one text,
 * one question). Shown beside the question on wide screens, above it on narrow ones.
 */
function InlinePassage({ text, compact }: { text: string; compact?: boolean }) {
  return (
    <section
      aria-label="Text"
      className={cn(
        'rounded-2xl border border-border bg-surface',
        compact
          ? 'p-4 sm:px-5 short:py-3'
          : 'p-5 sm:p-6 lg:sticky lg:top-4 lg:max-h-[75vh] lg:overflow-y-auto',
      )}
    >
      <RichText
        text={text}
        className={cn(
          'font-display text-ink',
          compact ? 'text-base leading-7' : 'text-[1.0625rem] leading-8',
        )}
      />
    </section>
  );
}
