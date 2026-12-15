'use client';

import { ArrowLeft, CheckCircle2, CircleMinus, CircleX, Clock, Trophy } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import type { ExamResultDetail } from '@/shared/types';
import {
  Badge,
  Card,
  ErrorState,
  LoadingState,
  Page,
  ProgressBar,
  ProgressRing,
  Segmented,
} from '@/components/ui';
import { RichText } from '@/features/content/rich-text';
import { formatCorrectAnswer, QuestionView } from '@/features/questions/question-view';
import { passageNoteFor, passageStarts } from '@/features/questions/passage-view';
import { errorMessage } from '@/lib/api';
import { cn } from '@/lib/cn';
import { formatDate, formatDuration, formatPercent, formatPercentage } from './format';
import { useChild, useExamResult } from './hooks';
import { useStudentScope } from './student-scope';

type Filter = 'all' | 'incorrect' | 'unanswered';

/** /parent/children/[id]/exams/[attemptId] — full mock-test review for parents. */
export function ExamReviewScreen({ childId, attemptId }: { childId: string; attemptId: string }) {
  const result = useExamResult(childId, attemptId);
  const child = useChild(childId);
  const { childHref } = useStudentScope();
  const back = (
    <Link
      href={childHref(childId)}
      className="inline-flex min-h-11 w-fit items-center gap-1.5 font-bold text-primary hover:underline"
    >
      <ArrowLeft className="size-4" aria-hidden />{' '}
      {child.data ? `${child.data.displayName}’s progress` : 'Back to progress'}
    </Link>
  );
  if (result.isError)
    return (
      <Page>
        {back}
        <ErrorState
          error={new Error(errorMessage(result.error))}
          onRetry={() => void result.refetch()}
        />
      </Page>
    );
  if (!result.data) return <LoadingState label="Loading mock-test review…" />;
  return (
    <Page>
      {back}
      <ExamResultView result={result.data} childName={child.data?.displayName} />
    </Page>
  );
}

export function ExamResultView({
  result,
  childName,
}: {
  result: ExamResultDetail;
  childName?: string;
}) {
  const [filter, setFilter] = useState<Filter>('all');
  const questions = result.questions
    .filter((q) =>
      filter === 'all'
        ? true
        : filter === 'unanswered'
          ? q.response === null
          : q.response !== null && !q.reveal.isCorrect,
    )
    .sort((a, b) => a.order - b.order);
  // A passage is shown once, above the first listed question of each run that shares it.
  const passageShown = passageStarts(questions.map((q) => q.question));

  return (
    <div className="flex flex-col gap-6">
      <Card className="flex flex-col gap-6 p-5 sm:flex-row sm:items-center sm:p-8">
        <ProgressRing
          value={result.percentage / 100}
          size={120}
          stroke={12}
          label="Score percentage"
        >
          <span className="text-2xl font-extrabold">{formatPercentage(result.percentage)}</span>
        </ProgressRing>
        <div className="flex flex-1 flex-col gap-2">
          <p className="text-xs font-bold tracking-widest text-primary uppercase">
            Mock test review{childName ? ` · ${childName}` : ''}
          </p>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{result.title}</h1>
          <p className="text-muted">
            Submitted{' '}
            {formatDate(result.submittedAt, {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
              hour: 'numeric',
              minute: '2-digit',
            })}
            {result.status === 'AUTO_SUBMITTED'
              ? ' · submitted automatically when time ran out'
              : ''}
          </p>
          <div className="flex flex-wrap gap-2">
            <Badge tone="primary">
              {result.score} / {result.maxScore} marks
            </Badge>
            <Badge tone="success" icon={CheckCircle2}>
              {result.correct} correct
            </Badge>
            <Badge tone="danger" icon={CircleX}>
              {result.incorrect} incorrect
            </Badge>
            <Badge icon={CircleMinus}>{result.unanswered} unanswered</Badge>
            <Badge tone="info" icon={Clock}>
              {formatDuration(result.timeSpentSec)}
            </Badge>
            {result.isPersonalBest ? (
              <Badge tone="warning" icon={Trophy}>
                Personal best
              </Badge>
            ) : null}
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {result.sections.length > 0 ? (
          <Card as="section" aria-labelledby="sections-h" className="flex flex-col gap-4">
            <h2 id="sections-h" className="text-lg font-extrabold">
              By section
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[360px] text-left text-sm">
                <thead className="text-muted">
                  <tr>
                    <th scope="col" className="py-2 font-bold">
                      Section
                    </th>
                    <th scope="col" className="py-2 font-bold">
                      Score
                    </th>
                    <th scope="col" className="py-2 font-bold">
                      ✓
                    </th>
                    <th scope="col" className="py-2 font-bold">
                      ✗
                    </th>
                    <th scope="col" className="py-2 font-bold">
                      Unanswered
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {result.sections.map((s) => (
                    <tr key={s.sectionId}>
                      <th scope="row" className="py-2.5 font-semibold">
                        {s.title}
                      </th>
                      <td className="py-2.5">
                        {s.score} / {s.maxScore}
                      </td>
                      <td className="py-2.5">
                        <span className="sr-only">Correct: </span>
                        {s.correct}
                      </td>
                      <td className="py-2.5">
                        <span className="sr-only">Incorrect: </span>
                        {s.incorrect}
                      </td>
                      <td className="py-2.5">
                        <span className="sr-only">Unanswered: </span>
                        {s.unanswered}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        ) : null}
        {result.subjects.length > 0 ? (
          <Card as="section" aria-labelledby="subjects-h" className="flex flex-col gap-4">
            <h2 id="subjects-h" className="text-lg font-extrabold">
              By subject
            </h2>
            <ul className="flex flex-col gap-4">
              {result.subjects.map((s) => (
                <li key={s.subjectId} className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-sm">
                    <span className="font-bold">{s.name}</span>
                    <span className="text-muted">
                      {s.score} / {s.maxScore} · {formatPercent(s.accuracy)} accuracy
                    </span>
                  </div>
                  <ProgressBar value={s.accuracy} label={`${s.name} accuracy`} size="sm" />
                </li>
              ))}
            </ul>
          </Card>
        ) : null}
      </div>

      {result.topics.length > 0 ? (
        <Card as="section" aria-labelledby="topics-h" className="flex flex-col gap-4">
          <h2 id="topics-h" className="text-lg font-extrabold">
            By topic
          </h2>
          <p className="text-sm text-muted">
            One mock test has only a few questions per topic. Use this to spot patterns, not to
            judge a topic.
          </p>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {[...result.topics]
              .sort((a, b) => a.accuracy - b.accuracy)
              .map((t) => (
                <li key={t.topicId} className="flex flex-col gap-1">
                  <div className="flex justify-between gap-2 text-sm">
                    <span className="font-semibold">{t.title}</span>
                    <span className="shrink-0 text-muted">
                      {t.correct} of {t.total}
                    </span>
                  </div>
                  <ProgressBar
                    value={t.accuracy}
                    label={`${t.title}: ${t.correct} of ${t.total} correct`}
                    size="sm"
                    color={
                      t.accuracy >= 0.8
                        ? 'bg-success'
                        : t.accuracy >= 0.5
                          ? 'bg-info'
                          : 'bg-warning'
                    }
                  />
                </li>
              ))}
          </ul>
        </Card>
      ) : null}

      {result.recommendations.length > 0 ? (
        <Card as="section" tone="primary" aria-labelledby="next-h" className="flex flex-col gap-3">
          <h2 id="next-h" className="text-lg font-extrabold">
            What to do next
          </h2>
          <ul className="flex flex-col gap-2">
            {result.recommendations.map((r, i) => (
              <li key={i}>
                <p className="font-bold">{r.parentMessage || r.title}</p>
                <p className="text-sm text-ink-secondary">{r.reason}</p>
              </li>
            ))}
          </ul>
        </Card>
      ) : null}

      <section aria-labelledby="questions-h" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="questions-h" className="text-xl font-extrabold">
            Questions
          </h2>
          <Segmented<Filter>
            label="Filter questions"
            value={filter}
            onChange={setFilter}
            options={[
              { value: 'all', label: `All (${result.questions.length})` },
              { value: 'incorrect', label: `Incorrect (${result.incorrect})` },
              { value: 'unanswered', label: `Unanswered (${result.unanswered})` },
            ]}
          />
        </div>
        {questions.length === 0 ? (
          <p className="text-muted">No questions match this filter.</p>
        ) : null}
        <ol className="flex flex-col gap-4">
          {questions.map((q, i) => {
            const answered = q.response !== null;
            const state = !answered
              ? 'unanswered'
              : q.reveal.isCorrect
                ? 'correct'
                : q.reveal.scoreFraction > 0
                  ? 'partial'
                  : 'incorrect';
            return (
              <li key={q.attemptQuestionId}>
                <Card className="flex flex-col gap-5 p-5 sm:p-6">
                  <QuestionView
                    question={q.question}
                    response={q.response}
                    reveal={q.reveal}
                    disabled
                    label={`Question ${q.order}`}
                    showPassage={passageShown[i]}
                    passageNote={passageNoteFor(
                      result.questions.map((x) => x.question),
                      result.questions.indexOf(q),
                    )}
                  />
                  <div
                    className={cn(
                      'flex flex-col gap-2 rounded-2xl p-4',
                      state === 'correct'
                        ? 'bg-success-soft'
                        : state === 'partial'
                          ? 'bg-warning-soft'
                          : state === 'incorrect'
                            ? 'bg-danger-soft'
                            : 'bg-surface-muted',
                    )}
                  >
                    <p className="font-bold">
                      {state === 'correct'
                        ? 'Correct'
                        : state === 'partial'
                          ? 'Partly correct'
                          : state === 'incorrect'
                            ? 'Incorrect'
                            : 'Not answered'}
                      <span className="font-semibold text-muted">
                        {' '}
                        · {q.marksAwarded} / {q.question.marks}{' '}
                        {q.question.marks === 1 ? 'mark' : 'marks'}
                      </span>
                    </p>
                    {state !== 'correct' ? (
                      <p className="text-sm font-semibold text-ink-secondary">
                        Correct answer:{' '}
                        {formatCorrectAnswer(q.reveal.correctAnswer, q.question.options)}
                      </p>
                    ) : null}
                    <RichText
                      text={q.reveal.explanation}
                      variant="small"
                      className="text-ink-secondary"
                    />
                  </div>
                </Card>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
