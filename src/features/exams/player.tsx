'use client';

import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Eraser,
  Flag,
  Grid3x3,
  LogOut,
  Pause,
  Play,
  Send,
  Timer,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import type { ExamAttemptQuestionDto } from '@/shared/types';
import type { QuestionResponse } from '@/shared/validation';
import { Badge, Banner, Button, ConfirmDialog, Dialog, LoadingState } from '@/components/ui';
import { passageNoteFor } from '@/features/questions/passage-view';
import { QuestionView } from '@/features/questions/question-view';
import { RichText } from '@/features/content/rich-text';
import { QueryView } from '@/features/student/components';
import { score } from '@/features/student/format';
import { useRouteParam } from '@/features/student/route-params';
import { cn } from '@/lib/cn';
import { useExamAttempt, type TimedAttempt } from './hooks';
import { QuestionPalette } from './palette';
import { SaveStatusIndicator } from './save-status';
import { formatClock, spokenClock } from './timer';
import { useExamPlayer, type ExamPlayerModel } from './use-exam-player';

export function ExamPlayerScreen() {
  const attemptId = useRouteParam('attemptId');
  const query = useExamAttempt(attemptId);
  return (
    <QueryView
      query={query}
      loadingLabel="Opening your test…"
      errorTitle="We couldn’t open this test"
    >
      {(t) => <ExamPlayer key={t.state.id} initial={t} />}
    </QueryView>
  );
}

/** Option-key shortcut: 1 → first option, etc. Returns the new response or null if not applicable. */
export function responseForKey(
  q: ExamAttemptQuestionDto['question'],
  current: QuestionResponse | null,
  digit: number,
): QuestionResponse | null {
  if (q.type === 'TRUE_FALSE')
    return digit === 1
      ? { type: 'TRUE_FALSE', value: true }
      : digit === 2
        ? { type: 'TRUE_FALSE', value: false }
        : null;
  if (q.type !== 'SINGLE_CHOICE' && q.type !== 'MULTIPLE_SELECT') return null;
  const opt = q.options[digit - 1];
  if (!opt) return null;
  if (q.type === 'SINGLE_CHOICE') return { type: 'SINGLE_CHOICE', optionKey: opt.key };
  const keys = current?.type === 'MULTIPLE_SELECT' ? current.optionKeys : [];
  const next = keys.includes(opt.key)
    ? keys.filter((k) => k !== opt.key)
    : [...keys, opt.key].sort();
  return { type: 'MULTIPLE_SELECT', optionKeys: next };
}

function isTypingTarget(t: EventTarget | null): boolean {
  if (!(t instanceof HTMLElement)) return false;
  return (
    t.isContentEditable ||
    ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName) ||
    !!t.closest('dialog[open]')
  );
}

function ExamPlayer({ initial }: { initial: TimedAttempt }) {
  const m = useExamPlayer(initial);
  const router = useRouter();
  const { state, autosave } = m;
  const [index, setIndex] = useState(() => {
    const first = state.questions.findIndex(
      (q) => !autosave.answers[q.attemptQuestionId]?.response,
    );
    return first === -1 ? 0 : first;
  });
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [confirmLeave, setConfirmLeave] = useState(false);
  const [dismissedWarning, setDismissedWarning] = useState<string | null>(null);

  const total = state.questions.length;
  const current = state.questions[Math.min(index, total - 1)];
  const editable =
    state.status === 'IN_PROGRESS' &&
    (m.phase === 'active' || m.phase === 'submit-error') &&
    autosave.ready;

  const goTo = useCallback(
    (i: number) => {
      if (i < 0 || i >= total) return;
      // Changing question is a natural save point.
      void autosave.engine.flush();
      setIndex(i);
      setPaletteOpen(false);
    },
    [autosave.engine, total],
  );

  const setResponse = useCallback(
    (r: QuestionResponse | null) =>
      current &&
      autosave.engine.setResponse(
        current.attemptQuestionId,
        r && r.type === 'MULTIPLE_SELECT' && !r.optionKeys.length ? null : r,
      ),
    [autosave.engine, current],
  );

  // Keyboard: ←/→ move, 1–9 pick options, M marks for review.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || isTypingTarget(e.target) || !current) return;
      if (e.key === 'ArrowRight') return void goTo(index + 1);
      if (e.key === 'ArrowLeft') return void goTo(index - 1);
      if (!editable) return;
      if (e.key === 'm' || e.key === 'M')
        return void autosave.engine.toggleMarked(current.attemptQuestionId);
      const digit = Number(e.key);
      if (Number.isInteger(digit) && digit >= 1 && digit <= 9) {
        const next = responseForKey(
          current.question,
          autosave.answers[current.attemptQuestionId]?.response ?? null,
          digit,
        );
        if (next) {
          e.preventDefault();
          setResponse(next);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [current, index, editable, goTo, autosave.engine, autosave.answers, setResponse]);

  if (m.phase === 'leaving') return <LoadingState label="Opening your results…" />;
  if (!current) return <LoadingState label="Preparing questions…" />;

  const answer = autosave.answers[current.attemptQuestionId];
  const section = state.sections.find((s) => s.id === current.sectionId);
  const firstOfSection =
    state.questions.findIndex((q) => q.sectionId === current.sectionId) === index;
  const showWarning =
    (m.warning === 'five' || m.warning === 'one') && dismissedWarning !== m.warning;

  return (
    <div className="flex min-h-dvh flex-col">
      {/* ---------------------------------------------------------------- top bar */}
      <header className="sticky top-0 z-20 border-b border-border bg-surface/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-6">
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-base font-extrabold sm:text-lg">{state.title}</h1>
            <SaveStatusIndicator
              status={autosave.status}
              onRetry={() => void autosave.engine.retry()}
            />
          </div>
          <TimerChip ms={m.remainingMs} frozen={m.frozen} warning={m.warning} />
          <div className="flex items-center gap-2">
            {m.canPause && m.phase === 'active' ? (
              <Button variant="secondary" size="sm" icon={Pause} onClick={() => void m.pause()}>
                Pause
              </Button>
            ) : null}
            <Button
              size="sm"
              icon={Send}
              onClick={() => setConfirmSubmit(true)}
              disabled={m.phase !== 'active' && m.phase !== 'submit-error'}
            >
              Submit
            </Button>
          </div>
        </div>
        {state.sections.length > 1 ? (
          <div
            className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 pb-2 sm:px-6"
            role="tablist"
            aria-label="Sections"
          >
            {state.sections.map((s) => {
              const first = state.questions.findIndex((q) => q.sectionId === s.id);
              const on = s.id === current.sectionId;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  disabled={first === -1}
                  onClick={() => goTo(first)}
                  className={cn(
                    'min-h-9 shrink-0 cursor-pointer rounded-full px-4 text-sm font-bold transition-colors',
                    on
                      ? 'bg-primary-soft text-primary'
                      : 'text-muted hover:bg-surface-muted hover:text-ink',
                  )}
                >
                  {s.title}
                </button>
              );
            })}
          </div>
        ) : null}
      </header>

      {/* Screen-reader time warnings. */}
      <p className="sr-only" aria-live="assertive">
        {m.warning === 'five' ? '5 minutes left.' : m.warning === 'one' ? '1 minute left.' : ''}
      </p>

      <div className="mx-auto grid w-full max-w-7xl flex-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <main className="flex min-w-0 flex-col gap-5">
          {showWarning ? (
            <Banner
              tone={m.warning === 'one' ? 'danger' : 'warning'}
              title={m.warning === 'one' ? '1 minute left' : '5 minutes left'}
              onDismiss={() => setDismissedWarning(m.warning)}
            >
              {m.warning === 'one'
                ? 'Your answers are saved. The test will be submitted automatically when time runs out.'
                : 'Take a look at any questions you marked for review.'}
            </Banner>
          ) : null}
          {m.error ? (
            <Banner
              tone="danger"
              title="Something needs attention"
              onDismiss={m.clearError}
              action={
                m.phase === 'submit-error' ? (
                  <Button size="sm" onClick={() => void m.retrySubmit()}>
                    Try again
                  </Button>
                ) : undefined
              }
            >
              {m.error}
            </Banner>
          ) : null}

          {firstOfSection && section?.instructions ? (
            <div className="rounded-2xl bg-info-soft p-4">
              <p className="text-xs font-bold tracking-widest text-info-ink uppercase">
                {section.title} · instructions
              </p>
              <RichText text={section.instructions} variant="small" />
            </div>
          ) : null}

          <article className="rounded-card border border-border bg-surface p-5 shadow-card sm:p-7">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <Badge tone="primary">
                +{score(current.marks)} {current.marks === 1 ? 'mark' : 'marks'}
              </Badge>
              {current.negativeMarks > 0 ? (
                <Badge tone="warning">−{score(current.negativeMarks)} if wrong</Badge>
              ) : null}
              {answer?.markedForReview ? (
                <Badge tone="warning" icon={Bookmark}>
                  Marked for review
                </Badge>
              ) : null}
            </div>
            <QuestionView
              question={current.question}
              response={answer?.response ?? null}
              onChange={editable ? setResponse : undefined}
              disabled={!editable}
              label={`Question ${index + 1} of ${total}`}
              showMeta={false}
              passageNote={passageNoteFor(
                state.questions.map((q) => q.question),
                index,
              )}
            />
          </article>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="secondary"
              icon={ArrowLeft}
              onClick={() => goTo(index - 1)}
              disabled={index === 0}
            >
              Previous
            </Button>
            <Button
              variant={answer?.markedForReview ? 'primary' : 'secondary'}
              icon={Flag}
              onClick={() => autosave.engine.toggleMarked(current.attemptQuestionId)}
              disabled={!editable}
              aria-pressed={!!answer?.markedForReview}
            >
              {answer?.markedForReview ? 'Marked' : 'Mark for review'}
            </Button>
            <Button
              variant="ghost"
              icon={Eraser}
              onClick={() => setResponse(null)}
              disabled={!editable || !answer?.response}
            >
              Clear answer
            </Button>
            <span className="flex-1" />
            <Button
              variant="secondary"
              icon={Grid3x3}
              className="lg:hidden"
              onClick={() => setPaletteOpen(true)}
            >
              {m.counts.answered}/{total}
            </Button>
            {index < total - 1 ? (
              <Button iconRight={ArrowRight} onClick={() => goTo(index + 1)}>
                Next
              </Button>
            ) : (
              <Button
                icon={Send}
                onClick={() => setConfirmSubmit(true)}
                disabled={m.phase !== 'active' && m.phase !== 'submit-error'}
              >
                Review &amp; submit
              </Button>
            )}
          </div>
          <p className="hidden text-xs text-muted sm:block">
            Tip: use ← → to move between questions, number keys to choose an option, and M to mark
            for review.
          </p>
        </main>

        <aside className="hidden flex-col gap-4 lg:flex">
          <div className="sticky top-32 flex max-h-[calc(100dvh-10rem)] flex-col gap-4 rounded-card border border-border bg-surface p-5 shadow-card">
            <p className="text-sm font-bold">
              {m.counts.answered} of {total} answered
            </p>
            <QuestionPalette
              state={state}
              answers={autosave.answers}
              current={index}
              onJump={goTo}
              scrollable
            />
            <Button
              variant="ghost"
              size="sm"
              icon={LogOut}
              onClick={() => setConfirmLeave(true)}
              className="self-start"
            >
              Leave for now
            </Button>
          </div>
        </aside>
      </div>

      <Dialog
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        title={`Questions · ${m.counts.answered} of ${total} answered`}
      >
        <QuestionPalette state={state} answers={autosave.answers} current={index} onJump={goTo} />
        <Button
          variant="ghost"
          size="sm"
          icon={LogOut}
          onClick={() => {
            setPaletteOpen(false);
            setConfirmLeave(true);
          }}
          className="self-start"
        >
          Leave for now
        </Button>
      </Dialog>

      <SubmitDialog
        open={confirmSubmit}
        model={m}
        onCancel={() => setConfirmSubmit(false)}
        onConfirm={() => {
          setConfirmSubmit(false);
          void m.submit('student');
        }}
      />

      <ConfirmDialog
        open={confirmLeave}
        title="Leave the test for now?"
        message={
          state.pausePolicy === 'ALLOW_PAUSE'
            ? 'Your answers are saved. The timer keeps running unless you pause the test first.'
            : 'Your answers are saved, but the timer keeps running while you are away, just like a real exam.'
        }
        confirmLabel="Leave"
        onCancel={() => setConfirmLeave(false)}
        onConfirm={() => {
          setConfirmLeave(false);
          void autosave.engine.flush();
          router.push('/student/exams');
        }}
      />

      {m.phase === 'paused' || m.phase === 'resuming' || m.phase === 'pausing' ? (
        <PausedOverlay model={m} />
      ) : null}
      {m.phase === 'submitting' ? <SubmittingOverlay timeUp={m.remainingMs <= 0} /> : null}
    </div>
  );
}

function TimerChip({ ms, frozen, warning }: { ms: number; frozen: boolean; warning: string }) {
  const tone = frozen
    ? 'bg-surface-muted text-muted'
    : warning === 'one' || warning === 'over'
      ? 'bg-danger-soft text-danger-ink'
      : warning === 'five'
        ? 'bg-warning-soft text-warning-ink'
        : 'bg-primary-soft text-primary';
  return (
    <div
      role="timer"
      aria-label={frozen ? `Paused, ${spokenClock(ms)}` : spokenClock(ms)}
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-4 py-2 font-extrabold tabular-nums',
        tone,
      )}
    >
      <Timer className="size-5" aria-hidden />
      <span className="text-lg" aria-hidden>
        {formatClock(ms)}
      </span>
    </div>
  );
}

function SubmitDialog({
  open,
  model,
  onCancel,
  onConfirm,
}: {
  open: boolean;
  model: ExamPlayerModel;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const c = model.counts;
  return (
    <ConfirmDialog
      open={open}
      title="Submit your test?"
      confirmLabel="Submit test"
      onCancel={onCancel}
      onConfirm={onConfirm}
      message={
        <div className="flex flex-col gap-3">
          <dl className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-success-soft p-3">
              <dt className="text-xs font-bold text-success-ink">Answered</dt>
              <dd className="text-2xl font-extrabold">{c.answered}</dd>
            </div>
            <div className="rounded-xl bg-surface-muted p-3">
              <dt className="text-xs font-bold text-muted">Not answered</dt>
              <dd className="text-2xl font-extrabold">{c.unanswered}</dd>
            </div>
            <div className="rounded-xl bg-warning-soft p-3">
              <dt className="text-xs font-bold text-warning-ink">Marked</dt>
              <dd className="text-2xl font-extrabold">{c.marked}</dd>
            </div>
          </dl>
          <p>
            {c.unanswered > 0
              ? `You still have ${c.unanswered} unanswered ${c.unanswered === 1 ? 'question' : 'questions'}. You can go back, or submit now.`
              : 'You’ve answered every question. Nice work!'}{' '}
            Once submitted, answers can’t be changed.
          </p>
        </div>
      }
    />
  );
}

function PausedOverlay({ model }: { model: ExamPlayerModel }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="paused-title"
      className="fixed inset-0 z-40 flex items-center justify-center bg-background p-4"
    >
      <div className="flex w-full max-w-md flex-col items-center gap-4 rounded-3xl border border-border bg-surface p-8 text-center shadow-raised">
        <span className="flex size-16 items-center justify-center rounded-full bg-primary-soft">
          <Pause className="size-8 text-primary" aria-hidden />
        </span>
        <h2 id="paused-title" className="text-2xl font-extrabold">
          Test paused
        </h2>
        <p className="text-ink-secondary">
          Take a short break. The timer is stopped at{' '}
          <strong>{formatClock(model.remainingMs)}</strong>. Questions are hidden while paused.
        </p>
        <p className="text-sm text-muted">
          {model.state.pausesRemaining === 1
            ? '1 pause left'
            : `${model.state.pausesRemaining} pauses left`}
        </p>
        {model.error ? (
          <p role="alert" className="text-sm font-semibold text-danger-ink">
            {model.error}
          </p>
        ) : null}
        <Button
          size="lg"
          icon={Play}
          loading={model.phase !== 'paused'}
          onClick={() => void model.resume()}
          autoFocus
        >
          Resume test
        </Button>
      </div>
    </div>
  );
}

function SubmittingOverlay({ timeUp }: { timeUp: boolean }) {
  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-live="assertive"
      className="fixed inset-0 z-40 flex items-center justify-center bg-background/90 p-4"
    >
      <div className="flex w-full max-w-sm flex-col items-center gap-3 rounded-3xl border border-border bg-surface p-8 text-center shadow-raised">
        <LoadingState
          label={timeUp ? 'Time’s up! Submitting your answers…' : 'Submitting your answers…'}
          className="min-h-0 p-0"
        />
      </div>
    </div>
  );
}
