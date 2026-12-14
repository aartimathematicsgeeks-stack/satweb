'use client';

import {
  AlertTriangle,
  Clock,
  FileDown,
  ListChecks,
  Pause,
  Play,
  Save,
  Target,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import type { ExamTemplateDetail } from '@/shared/types';
import { Banner, Button, ButtonLink, Card, Page, PageHeader, Stat } from '@/components/ui';
import { RichText } from '@/features/content/rich-text';
import { AskParent, BackLink, QueryView } from '@/features/student/components';
import { classifyError, friendlyError } from '@/features/student/errors';
import { minutes, percentValue, plural, score } from '@/features/student/format';
import { useRouteParam } from '@/features/student/route-params';
import { useStudent } from '@/features/student/use-student';
import { lockReason } from './exam-list';
import { useExamTemplate, useStartExam } from './hooks';

export function ExamIntroScreen() {
  const templateId = useRouteParam('templateId');
  const query = useExamTemplate(templateId);
  return (
    <Page width="reading">
      <BackLink href="/student/exams">All tests</BackLink>
      <QueryView
        query={query}
        loadingLabel="Loading test details…"
        errorTitle="We couldn’t load this test"
      >
        {(t) => <ExamIntro template={t} />}
      </QueryView>
    </Page>
  );
}

function ExamIntro({ template: t }: { template: ExamTemplateDetail }) {
  const router = useRouter();
  const { student } = useStudent();
  const start = useStartExam(student?.id, t.id);
  const locked = lockReason(t);
  const negative = t.sections.some((s) => s.negativeMarks > 0);

  const onStart = () => {
    if (start.isPending) return;
    start.mutate(undefined, { onSuccess: (res) => router.push(`/student/exam/${res.state.id}`) });
  };
  const problem = start.error ? classifyError(start.error) : null;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow={t.examination?.name ?? 'Mock test'}
        title={t.title}
        subtitle={t.description ?? undefined}
      />

      <Card className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Stat icon={Clock} value={minutes(t.durationMinutes)} label="Time" />
        <Stat icon={ListChecks} value={t.totalQuestions} label="Questions" tone="info" />
        <Stat icon={Target} value={t.totalMarks} label="Marks" tone="success" />
        <Stat
          icon={Save}
          value={t.maxAttempts !== null ? `${t.attemptsUsed}/${t.maxAttempts}` : t.attemptsUsed}
          label="Attempts used"
          tone="warning"
        />
      </Card>

      {t.sections.length ? (
        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-bold">Sections</h2>
          <div className="overflow-x-auto rounded-card border border-border bg-surface">
            <table className="w-full min-w-[28rem] text-left text-sm">
              <thead className="bg-surface-muted text-xs tracking-wide text-muted uppercase">
                <tr>
                  <th scope="col" className="p-3">
                    Section
                  </th>
                  <th scope="col" className="p-3">
                    Questions
                  </th>
                  <th scope="col" className="p-3">
                    Marks
                  </th>
                  <th scope="col" className="p-3">
                    Wrong answer
                  </th>
                </tr>
              </thead>
              <tbody>
                {t.sections.map((s) => (
                  <tr key={s.id} className="border-t border-border">
                    <th scope="row" className="p-3 font-bold">
                      {s.title}
                      {s.subjectName ? (
                        <span className="block text-xs font-semibold text-muted">
                          {s.subjectName}
                        </span>
                      ) : null}
                    </th>
                    <td className="p-3">{s.questionCount}</td>
                    <td className="p-3">{score(s.marks)}</td>
                    <td className="p-3">
                      {s.negativeMarks > 0 ? (
                        <span className="font-bold text-warning-ink">
                          −{score(s.negativeMarks)}
                        </span>
                      ) : (
                        'No penalty'
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-bold">Before you start</h2>
        <ul className="flex flex-col gap-2 text-ink-secondary">
          <li className="flex gap-2">
            <Clock className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            You have {minutes(t.durationMinutes)}. When time runs out, your test is submitted
            automatically.
          </li>
          <li className="flex gap-2">
            {t.pausePolicy === 'ALLOW_PAUSE' ? (
              <Pause className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            ) : (
              <AlertTriangle className="mt-0.5 size-5 shrink-0 text-warning-ink" aria-hidden />
            )}
            {t.pausePolicy === 'ALLOW_PAUSE'
              ? 'You can pause this test a limited number of times. The timer stops while paused.'
              : 'This test can’t be paused: the timer keeps running even if you leave, just like a real exam.'}
          </li>
          <li className="flex gap-2">
            <Save className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            Your answers save automatically, even if the internet drops for a moment.
          </li>
          <li className="flex gap-2">
            <Target className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            {negative
              ? 'Some sections take away marks for wrong answers. If you’re unsure, it can be smarter to skip.'
              : 'Wrong answers don’t cost points, so answer every question.'}
          </li>
        </ul>
        {t.instructions ? (
          <Card tone="muted">
            <RichText text={t.instructions} />
          </Card>
        ) : null}
      </section>

      {t.bestScorePercent !== null ? (
        <p className="text-sm font-semibold text-muted">
          Your best so far: {percentValue(t.bestScorePercent)}
        </p>
      ) : null}

      {problem === 'entitlement' ? <AskParent what="this mock test" /> : null}
      {start.error && problem !== 'entitlement' && problem !== 'auth' ? (
        <Banner
          tone={problem === 'network' || problem === 'server' ? 'warning' : 'danger'}
          title="We couldn’t start the test"
        >
          {friendlyError(start.error)}
        </Banner>
      ) : null}

      <div className="flex flex-wrap gap-3">
        {t.inProgressAttemptId ? (
          <ButtonLink href={`/student/exam/${t.inProgressAttemptId}`} size="lg" icon={Play}>
            Resume test
          </ButtonLink>
        ) : locked ? (
          t.accessible ? (
            <Banner tone="info">{locked}</Banner>
          ) : (
            <AskParent what="this mock test" />
          )
        ) : (
          <Button size="lg" icon={Play} loading={start.isPending} onClick={onStart}>
            {start.error && (problem === 'network' || problem === 'server')
              ? 'Try again'
              : 'Start test'}
          </Button>
        )}
        <ButtonLink href="/student/exams" variant="ghost" size="lg">
          Not now
        </ButtonLink>
      </div>
      {t.isFree || t.accessible ? (
        <div className="flex flex-col gap-1">
          <ButtonLink
            href={`/student/print/exam/${t.id}`}
            variant="secondary"
            icon={FileDown}
            className="self-start"
          >
            Download paper (PDF)
          </ButtonLink>
          <p className="text-xs text-muted">
            Practice on paper: a fresh copy of this test to print. It doesn’t use up an attempt.
          </p>
        </div>
      ) : null}
      <p className="text-xs text-muted">
        {plural(t.totalQuestions, 'question')} · ready when you are. Good luck!
      </p>
    </div>
  );
}
