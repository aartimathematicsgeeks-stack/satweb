'use client';

import { CalendarClock, CheckCircle2 } from 'lucide-react';
import { useParams } from 'next/navigation';
import type { MistakeDetail, MistakeDiagnosisDto } from '@/shared/types';
import { Badge, Card, Page } from '@/components/ui';
import { QuestionView } from '@/features/questions/question-view';
import { BackLink, QueryView } from '@/features/student/components';
import { MistakeDetectiveCard } from './detective-card';
import { shortDate, whenDue } from './format';
import { useMistake } from './hooks';

function diagnosisOf(m: MistakeDetail): MistakeDiagnosisDto {
  return {
    mistakeId: m.id,
    type: m.type,
    diagnosis: m.diagnosis,
    selfReport: m.selfReport,
    why: m.why,
    pace: m.pace,
    missCount: m.missCount,
    lesson: m.lesson,
    reviewStep: m.reviewStep,
    reviewSteps: m.reviewSteps,
    nextReviewAt: m.nextReviewAt ?? m.lastMissedAt,
  };
}

/** One error-log entry: the question as it was answered, the solution and the diagnosis. */
export function MistakeScreen() {
  const { mistakeId } = useParams<{ mistakeId: string }>();
  const query = useMistake(mistakeId);
  return (
    <Page width="reading">
      <div className="flex flex-col gap-6">
        <BackLink href="/student/review">Review Lab</BackLink>
        <QueryView query={query} loadingLabel="Loading this mistake">
          {(m) => (
            <>
              <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
                <span className="font-semibold text-ink">
                  {m.chapter.title} · {m.topic.title}
                </span>
                <span>Missed {shortDate(m.lastMissedAt)}</span>
                {m.source === 'EXAM' ? <Badge>Mock test</Badge> : null}
                {m.status === 'FIXED' ? (
                  <Badge tone="success" icon={CheckCircle2}>
                    Fixed {m.fixedAt ? shortDate(m.fixedAt) : ''}
                  </Badge>
                ) : (
                  <Badge tone="info" icon={CalendarClock}>
                    {m.due ? 'Retest due now' : `Next retest ${whenDue(m.nextReviewAt)}`}
                  </Badge>
                )}
              </div>
              <Card className="flex flex-col gap-5 p-5 sm:p-7">
                <QuestionView
                  question={m.question}
                  label="Your answer"
                  response={m.response}
                  disabled
                  reveal={m.reveal}
                />
              </Card>
              <MistakeDetectiveCard mistake={diagnosisOf(m)} allowReport={m.status === 'OPEN'} />
            </>
          )}
        </QueryView>
      </div>
    </Page>
  );
}
