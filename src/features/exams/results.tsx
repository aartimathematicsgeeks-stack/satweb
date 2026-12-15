'use client';

import { SatEstimate } from './sat-estimate';
import {
  ArrowRight,
  CheckCircle2,
  CircleMinus,
  CircleX,
  Clock,
  RotateCcw,
  Trophy,
} from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { ExamResultDetail } from '@/shared/types';
import {
  Badge,
  ButtonLink,
  Card,
  EmptyState,
  Page,
  PageHeader,
  ProgressBar,
  ProgressRing,
  Segmented,
  SectionHeader,
  Stat,
} from '@/components/ui';
import { passageNoteFor, passageStarts } from '@/features/questions/passage-view';
import { QuestionView } from '@/features/questions/question-view';
import { recommendationAction, recommendationHref } from '@/features/learn/links';
import { Confetti } from '@/features/student/celebrate';
import { BackLink, QueryView } from '@/features/student/components';
import {
  dateTime,
  duration,
  encouragement,
  percent,
  percentValue,
  score,
} from '@/features/student/format';
import { useRouteParam } from '@/features/student/route-params';
import { useExamResult } from './hooks';

export type ReviewFilter = 'all' | 'incorrect' | 'unanswered';

/** Filters review questions using the server's reveal (never re-scores on the client). */
export function filterQuestions(questions: ExamResultDetail['questions'], filter: ReviewFilter) {
  if (filter === 'unanswered') return questions.filter((q) => q.response === null);
  if (filter === 'incorrect')
    return questions.filter((q) => q.response !== null && !q.reveal.isCorrect);
  return questions;
}

export function ResultsScreen() {
  const attemptId = useRouteParam('attemptId');
  const query = useExamResult(attemptId);
  return (
    <Page>
      <BackLink href="/student/exams">All tests</BackLink>
      <QueryView
        query={query}
        loadingLabel="Adding up your score…"
        errorTitle="We couldn’t load your results"
      >
        {(r) => <ExamResults result={r} />}
      </QueryView>
    </Page>
  );
}

export function ExamResults({ result: r }: { result: ExamResultDetail }) {
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const shown = useMemo(() => filterQuestions(r.questions, filter), [r.questions, filter]);
  // A passage is shown once, above the first shown question of each run that shares it.
  const passageShown = useMemo(() => passageStarts(shown.map((q) => q.question)), [shown]);
  const fraction = r.maxScore > 0 ? r.percentage / 100 : null;
  const ringColor =
    r.percentage >= 80
      ? 'var(--color-success)'
      : r.percentage >= 50
        ? 'var(--color-primary)'
        : 'var(--color-warning)';

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="Test results"
        title={r.title}
        subtitle={`${r.status === 'AUTO_SUBMITTED' ? 'Submitted automatically when time ran out' : 'Submitted'} · ${dateTime(r.submittedAt)}`}
      />

      <Card className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
        {r.isPersonalBest ? <Confetti /> : null}
        <ProgressRing
          value={r.percentage / 100}
          size={140}
          stroke={12}
          color={ringColor}
          label={`Score ${percentValue(r.percentage)}`}
        >
          <div className="flex flex-col items-center">
            <span className="text-3xl font-extrabold">{percentValue(r.percentage)}</span>
            <span className="text-xs font-bold text-muted">
              {score(r.score)} / {score(r.maxScore)}
            </span>
          </div>
        </ProgressRing>
        <div className="flex flex-1 flex-col gap-3 text-center sm:text-left">
          {r.isPersonalBest ? (
            <Badge tone="warning" icon={Trophy} className="self-center sm:self-start">
              New personal best!
            </Badge>
          ) : null}
          <p className="text-xl font-extrabold">{encouragement(fraction)}</p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Stat icon={CheckCircle2} value={r.correct} label="Correct" tone="success" />
            <Stat icon={CircleX} value={r.incorrect} label="Incorrect" tone="danger" />
            <Stat icon={CircleMinus} value={r.unanswered} label="Skipped" tone="info" />
            <Stat icon={Clock} value={duration(r.timeSpentSec)} label="Time taken" tone="warning" />
          </div>
        </div>
      </Card>

      <SatEstimate result={r} />

      {r.sections.length > 1 || r.subjects.length ? (
        <div className="grid gap-6 lg:grid-cols-2">
          {r.sections.length ? (
            <Card className="flex flex-col gap-4">
              <SectionHeader title="By section" />
              <ul className="flex flex-col gap-4">
                {r.sections.map((s) => (
                  <li key={s.sectionId} className="flex flex-col gap-1.5">
                    <div className="flex justify-between gap-2 text-sm">
                      <span className="font-bold">{s.title}</span>
                      <span className="font-semibold text-muted">
                        {score(s.score)} / {score(s.maxScore)}
                      </span>
                    </div>
                    <ProgressBar
                      value={s.maxScore > 0 ? Math.max(0, s.score) / s.maxScore : 0}
                      label={`${s.title} score`}
                    />
                    <p className="text-xs text-muted">
                      {s.correct} correct · {s.incorrect} incorrect · {s.unanswered} skipped
                    </p>
                  </li>
                ))}
              </ul>
            </Card>
          ) : null}
          {r.subjects.length ? (
            <Card className="flex flex-col gap-4">
              <SectionHeader title="By subject" />
              <ul className="flex flex-col gap-4">
                {r.subjects.map((s) => (
                  <li key={s.subjectId} className="flex flex-col gap-1.5">
                    <div className="flex justify-between gap-2 text-sm">
                      <span className="font-bold">{s.name}</span>
                      <span className="font-semibold text-muted">
                        {score(s.score)} / {score(s.maxScore)} · {percent(s.accuracy)} accuracy
                      </span>
                    </div>
                    <ProgressBar
                      value={s.accuracy}
                      label={`${s.name} accuracy`}
                      color="bg-success"
                    />
                  </li>
                ))}
              </ul>
            </Card>
          ) : null}
        </div>
      ) : null}

      {r.topics.length ? (
        <Card className="flex flex-col gap-4">
          <SectionHeader title="By topic" />
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {[...r.topics]
              .sort((a, b) => a.accuracy - b.accuracy)
              .map((t) => (
                <li key={t.topicId} className="flex items-center gap-3">
                  <span className="min-w-0 flex-1 truncate text-sm font-bold">{t.title}</span>
                  <span className="w-16 text-right text-xs font-semibold text-muted">
                    {t.correct}/{t.total}
                  </span>
                  <span className="w-24 shrink-0">
                    <ProgressBar
                      value={t.accuracy}
                      label={`${t.title} accuracy`}
                      size="sm"
                      color={
                        t.accuracy >= 0.8
                          ? 'bg-success'
                          : t.accuracy >= 0.5
                            ? 'bg-primary'
                            : 'bg-warning'
                      }
                    />
                  </span>
                </li>
              ))}
          </ul>
        </Card>
      ) : null}

      {r.recommendations.length ? (
        <section className="flex flex-col gap-3">
          <SectionHeader title="What to do next" />
          <ul className="grid gap-3 sm:grid-cols-2">
            {r.recommendations
              .slice()
              .sort((a, b) => b.priority - a.priority)
              .map((rec, i) => (
                <li key={`${rec.kind}-${i}`}>
                  <Link
                    href={recommendationHref(rec)}
                    className="flex h-full items-start gap-3 rounded-card border border-border bg-surface p-4 shadow-card transition hover:border-primary-border"
                  >
                    <span className="flex flex-1 flex-col gap-1">
                      <span className="font-bold">{rec.title}</span>
                      <span className="text-sm text-muted">{rec.reason}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm font-bold text-primary">
                      {recommendationAction(rec.kind)}
                      <ArrowRight className="size-4" aria-hidden />
                    </span>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ) : null}

      <section className="flex flex-col gap-4" aria-labelledby="review-title">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="review-title" className="text-xl font-bold">
            Review your answers
          </h2>
          <Segmented<ReviewFilter>
            label="Filter questions"
            value={filter}
            onChange={setFilter}
            options={[
              { value: 'all', label: `All (${r.questions.length})` },
              {
                value: 'incorrect',
                label: `Incorrect (${filterQuestions(r.questions, 'incorrect').length})`,
              },
              {
                value: 'unanswered',
                label: `Skipped (${filterQuestions(r.questions, 'unanswered').length})`,
              },
            ]}
          />
        </div>
        {shown.length ? (
          <ol className="flex flex-col gap-4">
            {shown.map((q, i) => (
              <li key={q.attemptQuestionId}>
                <Card className="flex flex-col gap-3 sm:p-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      tone={
                        q.response === null
                          ? 'neutral'
                          : q.reveal.isCorrect
                            ? 'success'
                            : q.reveal.scoreFraction > 0
                              ? 'warning'
                              : 'danger'
                      }
                    >
                      {q.response === null
                        ? 'Skipped'
                        : q.reveal.isCorrect
                          ? 'Correct'
                          : q.reveal.scoreFraction > 0
                            ? 'Partly correct'
                            : 'Incorrect'}
                    </Badge>
                    <Badge tone="primary">
                      {q.marksAwarded > 0 ? '+' : ''}
                      {score(q.marksAwarded)} {Math.abs(q.marksAwarded) === 1 ? 'mark' : 'marks'}
                    </Badge>
                  </div>
                  <QuestionView
                    question={q.question}
                    response={q.response}
                    reveal={q.reveal}
                    disabled
                    label={`Question ${r.questions.indexOf(q) + 1}`}
                    showPassage={passageShown[i]}
                    passageNote={passageNoteFor(
                      r.questions.map((x) => x.question),
                      r.questions.indexOf(q),
                    )}
                  />
                </Card>
              </li>
            ))}
          </ol>
        ) : (
          <EmptyState
            icon={CheckCircle2}
            title={filter === 'incorrect' ? 'No incorrect answers!' : 'Nothing skipped!'}
            message="Nothing to review here."
          />
        )}
      </section>

      <div className="flex flex-wrap gap-3">
        <ButtonLink href={`/student/exams/${r.templateId}`} variant="secondary" icon={RotateCcw}>
          Test details
        </ButtonLink>
        <ButtonLink href="/student/practice" iconRight={ArrowRight}>
          Keep practicing
        </ButtonLink>
      </div>
    </div>
  );
}
