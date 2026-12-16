'use client';

import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Flag,
  Lightbulb,
  MessagesSquare,
  Sparkles,
  Star,
  Target,
  Trophy,
} from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type {
  PracticeAnswerFeedback,
  PracticeSessionDetail,
  PracticeSummary,
} from '@/shared/types';
import type { QuestionResponse } from '@/shared/validation';
import {
  Badge,
  Banner,
  Button,
  ButtonLink,
  Card,
  ScrollArea,
  ConfirmDialog,
  ErrorState,
  LoadingState,
  Page,
  ProgressBar,
  ProgressRing,
} from '@/components/ui';
import { passageNoteFor } from '@/features/questions/passage-view';
import { AnswerFeedback, QuestionView } from '@/features/questions/question-view';
import { RichText } from '@/features/content/rich-text';
import { Confetti, NewBadges, XpPop } from '@/features/student/celebrate';
import { MistakeDetectiveCard, ReviewProgressNote } from '@/features/mistakes/detective-card';
import { BackLink, QueryView } from '@/features/student/components';
import { classifyError, friendly, friendlyError, isTransient } from '@/features/student/errors';
import {
  PRACTICE_MODE_LABEL,
  duration,
  encouragement,
  percent,
  plural,
} from '@/features/student/format';
import { QuestionTutorSheet } from '@/features/tutor/question-tutor-sheet';
import { cn } from '@/lib/cn';
import { newId } from '@/lib/ids';
import { allAnswered, attemptFor, clampTimeTaken, resumeIndex, type AnswerAttempt } from './flow';
import {
  useCompletePractice,
  usePracticeAnswer,
  usePracticeHint,
  usePracticeSession,
  usePracticeSummary,
  useStartPractice,
} from './hooks';

// ---------------------------------------------------------------------------- one question

function QuestionStep({
  session,
  index,
  onNext,
  onPrev,
  onFinish,
  finishing,
}: {
  session: PracticeSessionDetail;
  index: number;
  onNext: () => void;
  onPrev: () => void;
  onFinish: () => void;
  finishing: boolean;
}) {
  const item = session.questions[index]!;
  const q = item.question;
  const total = session.questions.length;
  const isLast = index === total - 1;
  const answer = usePracticeAnswer(session.id);
  const hint = usePracticeHint(session.id);
  const sessionQuery = usePracticeSession(session.id);
  const [response, setResponse] = useState<QuestionResponse | null>(null);
  const [hintText, setHintText] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<PracticeAnswerFeedback | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [retrying, setRetrying] = useState(false);
  const [tutorOpen, setTutorOpen] = useState(false);
  const [shownAt] = useState(() => performance.now());
  // Created once per answer attempt; reused for retries so the server scores it exactly once.
  const attemptRef = useRef<AnswerAttempt | null>(null);
  const hintUsed = hintText !== null || !!item.answer?.hintUsed;

  const check = () => {
    if (!response || answer.isPending || item.answer) return;
    const attempt = attemptFor(attemptRef.current, q.questionId, newId);
    attemptRef.current = attempt;
    setError(null);
    answer.mutate(
      {
        questionId: q.questionId,
        response,
        hintUsed,
        timeTakenMs: clampTimeTaken(performance.now() - shownAt),
        idempotencyKey: attempt.idempotencyKey,
      },
      {
        onSuccess: (fb) => {
          attemptRef.current = null;
          setFeedback(fb);
        },
        onError: (e) => {
          if (classifyError(e) === 'auth') return;
          if (classifyError(e) === 'conflict') {
            // Already answered (e.g. in another tab): show what the server has.
            attemptRef.current = null;
            void sessionQuery.refetch();
            return;
          }
          if (!isTransient(e)) attemptRef.current = null;
          setRetrying(isTransient(e));
          setError(
            classifyError(e) === 'entitlement'
              ? 'You’ve reached today’s practice limit. Ask your parent about the plan, or come back tomorrow.'
              : friendlyError(e),
          );
        },
      },
    );
  };

  const answered = item.answer;
  // Live feedback from this answer, else what the server stored with it (after a reload).
  const detail = feedback ?? (answered?.reveal as PracticeAnswerFeedback | undefined);
  return (
    <>
      <form
        // Laptops and desktops: a fixed workspace that fills the screen (question on the left; the
        // coach panel and the buttons on the right), so nothing moves when feedback appears and
        // the buttons stay in view. Phones: the same parts stacked, scrolling as usual.
        className="flex flex-col gap-6 lg:min-h-0 lg:flex-1"
        onSubmit={(e) => {
          e.preventDefault();
          if (!answered) check();
          else if (isLast) onFinish();
          else onNext();
        }}
      >
        {/* The question gets most of the width, and keeps it after a correct answer (short
          feedback). A wrong answer brings the explanation and Mistake Detective, so the
          panel widens to almost half. */}
        <div
          className={cn(
            'flex flex-col gap-6 lg:grid lg:min-h-0 lg:flex-1 lg:gap-4 lg:transition-[grid-template-columns] lg:duration-300 motion-reduce:transition-none',
            answered && !answered.reveal.isCorrect
              ? 'lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]'
              : 'lg:grid-cols-[minmax(0,1fr)_clamp(300px,30%,440px)]',
          )}
        >
          <div className="@container flex flex-col rounded-card border border-border bg-surface shadow-card lg:min-h-0 lg:overflow-hidden">
            <ScrollArea
              label="Question"
              className="rounded-[inherit] lg:flex-1"
              innerClassName="p-5 sm:p-7 lg:p-6 lg:short:p-4"
            >
              <QuestionView
                key={q.questionId}
                question={q}
                label={`Question ${index + 1} of ${total}`}
                passageNote={passageNoteFor(
                  session.questions.map((x) => x.question),
                  index,
                )}
                response={answered ? answered.response : response}
                onChange={answered ? undefined : setResponse}
                disabled={!!answered || answer.isPending}
                reveal={answered ? answered.reveal : null}
                showFeedback={false}
                compact
              />
            </ScrollArea>
          </div>

          {/* Right column: the coach panel, with the buttons right under it. */}
          <div className="flex flex-col gap-6 lg:min-h-0 lg:gap-3">
            <ScrollArea
              label="Feedback"
              fade="background"
              className="lg:flex-1"
              innerClassName="flex flex-col gap-4 lg:gap-3 lg:pr-1"
            >
              {answered ? (
                <AnswerFeedback reveal={answered.reveal} question={q} compact />
              ) : (
                <div className="hidden flex-col gap-2 rounded-2xl border border-dashed border-border-strong p-5 text-sm text-muted lg:flex">
                  <p className="font-bold text-ink-secondary">Your coach panel</p>
                  <p>
                    Choose an answer, then press Check. The explanation, and what went wrong if you
                    miss it, appear here.
                  </p>
                </div>
              )}

              {!answered && q.hasHint ? (
                hintText ? (
                  <aside className="flex gap-3 rounded-2xl bg-info-soft p-4" aria-live="polite">
                    <Lightbulb className="mt-0.5 size-5 shrink-0 text-info-ink" aria-hidden />
                    <div>
                      <p className="text-xs font-bold tracking-widest text-info-ink uppercase">
                        Hint
                      </p>
                      <RichText text={hintText} />
                    </div>
                  </aside>
                ) : (
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={Lightbulb}
                    className="self-start"
                    loading={hint.isPending}
                    onClick={() =>
                      hint.mutate(q.questionId, {
                        onSuccess: (r) => setHintText(r.hint),
                        onError: (e) => setError(friendlyError(e)),
                      })
                    }
                  >
                    Show a hint
                  </Button>
                )
              ) : null}

              {answered && detail?.review ? <ReviewProgressNote review={detail.review} /> : null}
              {answered && detail?.mistake ? (
                <MistakeDetectiveCard key={detail.mistake.mistakeId} mistake={detail.mistake} />
              ) : null}

              {answered && (feedback || !answered.reveal.isCorrect) ? (
                <div className="flex flex-wrap items-center gap-3">
                  {feedback ? (
                    <>
                      <XpPop xp={feedback.xpAwarded} />
                      <span className="text-sm font-semibold text-muted">
                        {q.topic.title}: {percent(feedback.topicMastery)} mastery
                      </span>
                    </>
                  ) : null}
                  {!answered.reveal.isCorrect ? (
                    <Button
                      variant="secondary"
                      size="sm"
                      icon={MessagesSquare}
                      className="ml-auto"
                      aria-haspopup="dialog"
                      onClick={() => setTutorOpen(true)}
                    >
                      Ask the tutor why
                    </Button>
                  ) : null}
                </div>
              ) : null}
              {answered && feedback ? <NewBadges achievements={feedback.newAchievements} /> : null}

              {error ? (
                <Banner tone="danger" title="Hmm, that didn’t work">
                  {error}
                </Banner>
              ) : null}
            </ScrollArea>

            <div className="flex flex-wrap items-center justify-between gap-3 lg:shrink-0">
              <Button variant="ghost" icon={ArrowLeft} disabled={index === 0} onClick={onPrev}>
                Previous
              </Button>
              {!answered ? (
                <Button
                  type="submit"
                  size="lg"
                  icon={Check}
                  disabled={!response}
                  loading={answer.isPending}
                >
                  {error && retrying ? 'Try again' : 'Check'}
                </Button>
              ) : isLast ? (
                <Button type="submit" size="lg" variant="success" icon={Flag} loading={finishing}>
                  See my results
                </Button>
              ) : (
                <Button type="submit" size="lg" iconRight={ArrowRight}>
                  Next
                </Button>
              )}
            </div>
          </div>
        </div>
      </form>
      {/* Outside the form: the panel has its own form, and forms can't nest. */}
      {answered && !answered.reveal.isCorrect ? (
        <QuestionTutorSheet
          open={tutorOpen}
          onClose={() => setTutorOpen(false)}
          questionId={q.questionId}
          practiceSessionId={session.id}
          mode="why_wrong"
          questionLabel={`Question ${index + 1} of ${total}`}
        />
      ) : null}
    </>
  );
}

// ---------------------------------------------------------------------------- summary

function SummaryView({ summary }: { summary: PracticeSummary }) {
  const starter = useStartPractice();
  const again =
    summary.mode === 'MIXED' || summary.mode === 'WEAK_TOPICS' || summary.mode === 'DIFFICULT';
  const weakest = [...summary.topicBreakdown]
    .filter((t) => t.attempted > 0)
    .sort((a, b) => a.correct / a.attempted - b.correct / b.attempted)[0];
  return (
    <div className="flex flex-col gap-6">
      {summary.isPersonalBest ? <Confetti /> : null}
      <Card className="flex flex-col items-center gap-4 p-8 text-center">
        <ProgressRing
          value={summary.accuracy}
          size={128}
          stroke={12}
          color="var(--color-success)"
          label="Accuracy"
        >
          <span className="text-3xl font-extrabold">{percent(summary.accuracy)}</span>
        </ProgressRing>
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-extrabold">
            {encouragement(summary.answered ? summary.accuracy : null)}
          </h1>
          <p className="text-muted">
            {summary.correct} of {plural(summary.answered, 'question')} correct
            {summary.answered < summary.total
              ? ` (${summary.total - summary.answered} skipped)`
              : ''}
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {summary.isPersonalBest ? (
            <Badge tone="success" icon={Trophy}>
              Personal best!
            </Badge>
          ) : null}
          <Badge tone="warning" icon={Star}>
            +{summary.xpEarned} XP
          </Badge>
          <Badge icon={Clock}>{duration(summary.timeSpentSec)}</Badge>
        </div>
      </Card>
      <NewBadges achievements={summary.newAchievements} />

      {summary.topicBreakdown.length ? (
        <Card className="flex flex-col gap-4">
          <h2 className="text-lg font-extrabold">Topics</h2>
          <ul className="flex flex-col gap-3">
            {summary.topicBreakdown.map((t) => (
              <li key={t.topicId} className="flex flex-col gap-1.5">
                <div className="flex justify-between gap-3 text-sm">
                  <span className="font-bold">{t.title}</span>
                  <span className="text-muted">
                    {t.correct}/{t.attempted}
                  </span>
                </div>
                <ProgressBar
                  value={t.attempted ? t.correct / t.attempted : 0}
                  label={`${t.title}: ${t.correct} of ${t.attempted} correct`}
                  color="bg-success"
                />
              </li>
            ))}
          </ul>
        </Card>
      ) : null}

      <Card tone="primary" className="flex flex-col gap-3">
        <h2 className="flex items-center gap-2 text-lg font-extrabold">
          <Sparkles className="size-5 text-primary" aria-hidden /> What next?
        </h2>
        {starter.problem === 'entitlement' ? (
          <p className="text-sm">
            You’ve reached today’s practice limit. Ask your parent about the plan, or come back
            tomorrow.
          </p>
        ) : starter.error ? (
          <p className="text-sm">{friendlyError(starter.error)}</p>
        ) : null}
        <div className="flex flex-wrap gap-2">
          {again ? (
            <Button
              icon={Target}
              loading={starter.isPending}
              onClick={() =>
                starter.start({ mode: summary.mode, questionCount: Math.max(5, summary.total) })
              }
            >
              Practice again
            </Button>
          ) : null}
          {weakest && weakest.correct < weakest.attempted ? (
            <Button
              variant={again ? 'secondary' : 'primary'}
              icon={Target}
              loading={starter.isPending && starter.variables?.mode === 'TOPIC'}
              disabled={starter.isPending}
              onClick={() =>
                starter.start({ mode: 'TOPIC', topicId: weakest.topicId, questionCount: 10 })
              }
            >
              Practice {weakest.title}
            </Button>
          ) : null}
          {summary.mode !== 'WEAK_TOPICS' ? (
            <Button
              variant="secondary"
              loading={starter.isPending && starter.variables?.mode === 'WEAK_TOPICS'}
              onClick={() => starter.start({ mode: 'WEAK_TOPICS', questionCount: 10 })}
            >
              Weak topics
            </Button>
          ) : null}
          <ButtonLink href="/student/practice" variant="ghost">
            Back to practice
          </ButtonLink>
        </div>
      </Card>
    </div>
  );
}

// ---------------------------------------------------------------------------- player

function PlayerBody({ session, back }: { session: PracticeSessionDetail; back: ReactNode }) {
  const [index, setIndex] = useState(() => resumeIndex(session.questions));
  const [confirm, setConfirm] = useState(false);
  const complete = useCompletePractice(session.id);
  const summary = usePracticeSummary(session.id);
  const autoCompleted = useRef(false);
  const total = session.questions.length;
  const unanswered = session.questions.filter((q) => !q.answer).length;

  // A finished session: the server returns the summary again from /complete (idempotent).
  useEffect(() => {
    if (session.status !== 'ACTIVE' && !summary.data && !autoCompleted.current) {
      autoCompleted.current = true;
      complete.mutate();
    }
  }, [session.status, summary.data, complete]);

  const finish = () => {
    if (!allAnswered(session.questions)) setConfirm(true);
    else complete.mutate();
  };

  if (summary.data)
    return (
      <ReadingColumn>
        {back}
        <SummaryView summary={summary.data} />
      </ReadingColumn>
    );
  if (session.status !== 'ACTIVE') {
    return (
      <ReadingColumn>
        {back}
        {complete.isError ? (
          <ErrorState error={friendly(complete.error)} onRetry={() => complete.mutate()} />
        ) : (
          <LoadingState label="Adding up your results…" />
        )}
      </ReadingColumn>
    );
  }
  if (!total)
    return (
      <ReadingColumn>
        {back}
        <ErrorState error={new Error('This practice set has no questions.')} />
      </ReadingColumn>
    );

  return (
    // Laptops and desktops: exactly one screen tall (the app shell has no top bar there).
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6 sm:px-8 sm:py-10 lg:h-dvh lg:max-w-[1600px] lg:gap-3 lg:px-6 lg:py-3">
      {/* Phones: back link, title, then progress. Laptops: all on one compact row. */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3 lg:contents">
          <div className="flex flex-col lg:flex-row lg:items-center lg:gap-4">
            {back}
            <div className="lg:border-l lg:border-border lg:pl-4">
              <p className="text-xs font-bold tracking-widest text-primary uppercase">
                {PRACTICE_MODE_LABEL[session.mode] ?? 'Practice'}
              </p>
              <h1 className="text-xl font-extrabold lg:text-base lg:leading-tight">
                {session.title}
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-2 lg:order-last">
            <Badge tone="warning" icon={Star}>
              {session.xpEarned} XP
            </Badge>
            <Button
              variant="ghost"
              size="sm"
              icon={Flag}
              onClick={finish}
              loading={complete.isPending}
            >
              Finish now
            </Button>
          </div>
        </div>
        <div className="flex items-center gap-3 lg:min-w-0 lg:flex-1">
          <div className="min-w-0 flex-1">
            <ProgressBar
              value={session.answeredCount / total}
              label={`${session.answeredCount} of ${total} answered`}
              size="lg"
            />
          </div>
          <span className="hidden shrink-0 text-sm font-semibold text-muted tabular-nums lg:inline">
            {session.answeredCount}/{total} answered
          </span>
        </div>
      </div>
      {complete.isError ? (
        <Banner tone="danger" title="We couldn’t finish just now">
          {friendlyError(complete.error)}
        </Banner>
      ) : null}
      <QuestionStep
        key={session.questions[index]!.question.questionId}
        session={session}
        index={index}
        onNext={() => setIndex((i) => Math.min(total - 1, i + 1))}
        onPrev={() => setIndex((i) => Math.max(0, i - 1))}
        onFinish={finish}
        finishing={complete.isPending}
      />
      <ConfirmDialog
        open={confirm}
        title="Finish practice?"
        message={`You still have ${plural(unanswered, 'question')} left. You can finish now. We’ll count only the ones you answered.`}
        confirmLabel="Finish"
        loading={complete.isPending}
        onCancel={() => setConfirm(false)}
        onConfirm={() => {
          setConfirm(false);
          complete.mutate();
        }}
      />
    </div>
  );
}

/** Loading, error and results states: the usual single reading column. */
function ReadingColumn({ children }: { children: ReactNode }) {
  return <Page width="reading">{children}</Page>;
}

export function PracticePlayer({ sessionId }: { sessionId: string }) {
  const session = usePracticeSession(sessionId);
  const back = session.data?.chapter ? (
    <BackLink href={`/student/chapter/${session.data.chapter.id}`}>
      {session.data.chapter.title}
    </BackLink>
  ) : (
    <BackLink href="/student/practice">Practice</BackLink>
  );
  if (!session.data)
    return (
      <ReadingColumn>
        {back}
        <QueryView query={session} loadingLabel="Getting your questions ready…">
          {() => null}
        </QueryView>
      </ReadingColumn>
    );
  return <PlayerBody session={session.data} back={back} />;
}
