'use client';

import { AssignmentsTeaser } from '@/features/assignments/student-screens';
import { ArrowRight, CheckCircle2, Clock, History, Lock, Play, Timer, Trophy } from 'lucide-react';
import Link from 'next/link';
import type { ExamAttemptListItem, ExamListItem } from '@/shared/types';
import {
  Badge,
  ButtonLink,
  Card,
  EmptyState,
  Page,
  PageHeader,
  SectionHeader,
} from '@/components/ui';
import { QueryView } from '@/features/student/components';
import { dateTime, minutes, percentValue, plural } from '@/features/student/format';
import { isFinal, useExamAttempts, useExamList } from './hooks';

/** Why an exam can't be started right now (null = it can). */
export function lockReason(e: ExamListItem): string | null {
  if (e.inProgressAttemptId) return null;
  if (!e.accessible)
    return 'This test isn’t in your current plan. Ask your parent about upgrading.';
  if (e.maxAttempts !== null && e.attemptsUsed >= e.maxAttempts)
    return `You’ve used all ${plural(e.maxAttempts, 'attempt')} for this test.`;
  return null;
}

export function ExamListScreen() {
  const exams = useExamList();
  const attempts = useExamAttempts();
  return (
    <Page>
      <PageHeader
        eyebrow="Mock tests"
        title="Practice tests"
        subtitle="Full-length and section tests, timed like the Digital SAT, with a score estimate at the end. Your answers save as you go."
      />
      <AssignmentsTeaser />
      <QueryView query={exams} loadingLabel="Loading tests…">
        {(list) =>
          list.length ? (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((e) => (
                <li key={e.id}>
                  <ExamCard exam={e} />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              icon={Timer}
              title="No tests yet"
              message="Practice tests will appear here soon. In the meantime, skill practice keeps you sharp."
              action={<ButtonLink href="/student/practice">Go to practice</ButtonLink>}
            />
          )
        }
      </QueryView>

      <section className="flex flex-col gap-4">
        <SectionHeader title="Your past tests" />
        <QueryView query={attempts} loadingLabel="Loading your results…">
          {(list) =>
            list.length ? (
              <AttemptHistory attempts={list} />
            ) : (
              <p className="text-muted">When you finish a test, your results will show up here.</p>
            )
          }
        </QueryView>
      </section>
    </Page>
  );
}

function ExamCard({ exam: e }: { exam: ExamListItem }) {
  const locked = lockReason(e);
  return (
    <Card className="flex h-full flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        {e.examination ? <Badge tone="primary">{e.examination.code}</Badge> : null}
        {e.isFree ? <Badge tone="success">Free</Badge> : null}
        {e.inProgressAttemptId ? <Badge tone="warning">In progress</Badge> : null}
        {e.bestScorePercent !== null ? (
          <Badge tone="info" icon={Trophy}>
            Best {percentValue(e.bestScorePercent)}
          </Badge>
        ) : null}
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="text-lg font-extrabold">{e.title}</h3>
        {e.description ? <p className="line-clamp-2 text-sm text-muted">{e.description}</p> : null}
      </div>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-ink-secondary">
        <li className="flex items-center gap-1">
          <Clock className="size-4" aria-hidden /> {minutes(e.durationMinutes)}
        </li>
        <li>{plural(e.totalQuestions, 'question')}</li>
        <li>{plural(e.totalMarks, 'mark')}</li>
        {e.hasNegativeMarking ? <li className="text-warning-ink">Negative marking</li> : null}
      </ul>
      <p className="text-xs text-muted">
        {e.maxAttempts !== null
          ? `${e.attemptsUsed} of ${plural(e.maxAttempts, 'attempt')} used`
          : e.attemptsUsed
            ? `${plural(e.attemptsUsed, 'attempt')} so far`
            : 'Not tried yet'}
      </p>
      <div className="mt-auto">
        {e.inProgressAttemptId ? (
          <ButtonLink
            href={`/student/exam/${e.inProgressAttemptId}`}
            icon={Play}
            className="w-full"
          >
            Resume test
          </ButtonLink>
        ) : locked ? (
          <div className="flex items-start gap-2 rounded-xl bg-surface-muted p-3 text-sm text-ink-secondary">
            <Lock className="mt-0.5 size-4 shrink-0" aria-hidden />
            <span>{locked}</span>
          </div>
        ) : (
          <ButtonLink
            href={`/student/exams/${e.id}`}
            variant="secondary"
            iconRight={ArrowRight}
            className="w-full"
          >
            View test
          </ButtonLink>
        )}
      </div>
    </Card>
  );
}

function AttemptHistory({ attempts }: { attempts: ExamAttemptListItem[] }) {
  return (
    <ul className="flex flex-col divide-y divide-border rounded-card border border-border bg-surface shadow-card">
      {attempts.map((a) => {
        const done = isFinal(a.status);
        return (
          <li key={a.id}>
            <Link
              href={done ? `/student/results/${a.id}` : `/student/exam/${a.id}`}
              className="flex min-h-16 items-center gap-4 px-5 py-3 hover:bg-surface-muted"
            >
              <span className={done ? 'text-success' : 'text-warning-ink'}>
                {done ? (
                  <CheckCircle2 className="size-6" aria-hidden />
                ) : (
                  <History className="size-6" aria-hidden />
                )}
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate font-bold">{a.title}</span>
                <span className="text-xs text-muted">
                  {done && a.submittedAt
                    ? `Finished ${dateTime(a.submittedAt)}`
                    : `Started ${dateTime(a.startedAt)} · ${a.status === 'PAUSED' ? 'paused' : 'in progress'}`}
                  {a.status === 'AUTO_SUBMITTED' ? ' · submitted when time ran out' : ''}
                </span>
              </span>
              <span className="text-lg font-extrabold">
                {done ? percentValue(a.percentage) : 'Resume'}
              </span>
              <ArrowRight className="size-4 text-muted" aria-hidden />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
