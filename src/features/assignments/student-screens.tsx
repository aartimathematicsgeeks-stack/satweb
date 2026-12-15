'use client';

import { Play } from 'lucide-react';
import { useRouter } from 'next/navigation';
import type { AssignmentSummary, LeaderboardRow } from '@/shared/types';
import { Button, ButtonLink, Page, PageHeader } from '@/components/ui';
import { BackLink, QueryView } from '@/features/student/components';
import { friendlyError } from '@/features/student/errors';
import { useRouteParam } from '@/features/student/route-params';
import { useStudent } from '@/features/student/use-student';
import { useMyAssignment, useMyAssignments, useStartAssignment } from './hooks';
import { Leaderboard } from './leaderboard';
import { actionable, countLine, Spotlight, SpotlightRow } from './spotlight';
import { AssignmentFacts, ChildAssignmentsView } from './views';

/** Start / continue / see result, for the signed-in student's own line. */
function MyAction({
  a,
  you,
  size = 'md',
}: {
  a: Pick<AssignmentSummary, 'id' | 'status'>;
  you: LeaderboardRow;
  size?: 'md' | 'lg';
}) {
  const router = useRouter();
  const { student } = useStudent();
  const start = useStartAssignment(student?.id);
  if (you.status === 'SUBMITTED' && you.attemptId)
    return (
      <ButtonLink href={`/student/results/${you.attemptId}`} variant="secondary" size={size}>
        See result
      </ButtonLink>
    );
  if (a.status !== 'OPEN' && you.status !== 'IN_PROGRESS') return null;
  return (
    <div className="flex flex-col items-end gap-1">
      <Button
        size={size}
        icon={Play}
        loading={start.isPending}
        onClick={() =>
          start.mutate(a.id, { onSuccess: (t) => router.push(`/student/exam/${t.state.id}`) })
        }
      >
        {you.status === 'IN_PROGRESS' ? 'Continue' : 'Start'}
      </Button>
      {start.error ? (
        <p role="alert" className="text-sm font-semibold text-danger-ink">
          {friendlyError(start.error)}
        </p>
      ) : null}
    </div>
  );
}

/** /student/assignments: everything teachers set for this student, with the rank timeline. */
export function StudentAssignmentsScreen() {
  const query = useMyAssignments();
  return (
    <Page>
      <BackLink href="/student/exams">Tests</BackLink>
      <PageHeader
        eyebrow="Tests"
        title="From your teacher"
        subtitle="Timed practices and mock tests your teacher set. Each one is open for a set time and you get one try."
      />
      <QueryView query={query} loadingLabel="Loading your assignments…">
        {(data) => (
          <ChildAssignmentsView
            data={data}
            hrefFor={(i) => `/student/assignments/${i.id}`}
            actionFor={(i) => <MyAction a={i} you={i.you} />}
          />
        )}
      </QueryView>
    </Page>
  );
}

/** /student/assignments/[id]: the assignment, the student's action and the leaderboard. */
export function StudentAssignmentScreen() {
  const id = useRouteParam('assignmentId');
  const query = useMyAssignment(id);
  return (
    <Page>
      <BackLink href="/student/assignments">From your teacher</BackLink>
      <QueryView query={query} loadingLabel="Loading…">
        {(a) => (
          <>
            <AssignmentFacts
              a={a}
              actions={a.you ? <MyAction a={a} you={a.you} size="lg" /> : null}
            />
            {a.status === 'OPEN' && a.you?.status === 'NOT_STARTED' ? (
              <p className="-mt-4 text-sm text-muted">
                The timer starts when you press Start and stops at the end time, whichever comes
                first. You can’t pause it.
              </p>
            ) : null}
            <Leaderboard
              rows={a.leaderboard}
              provisional={a.provisional}
              resultHref={(r) =>
                r.isYou && r.attemptId ? `/student/results/${r.attemptId}` : null
              }
            />
          </>
        )}
      </QueryView>
    </Page>
  );
}

/**
 * The highlighted "From your teacher" card (student home and the Tests page): every open or
 * upcoming assignment with its Start button. With nothing to do it shows a short link to past
 * results, or nothing at all with `hideWhenIdle` (the home screen).
 */
export function AssignmentsTeaser({ hideWhenIdle = false }: { hideWhenIdle?: boolean }) {
  const query = useMyAssignments();
  const items = query.data?.items ?? [];
  if (!items.length) return null;
  const todo = actionable(items);
  if (!todo.length)
    return hideWhenIdle ? null : (
      <Spotlight
        subtitle="See your results, leaderboards and how your rank has moved."
        href="/student/assignments"
      />
    );
  return (
    <Spotlight subtitle={`${countLine(todo.length)}.`} href="/student/assignments">
      {todo.slice(0, 3).map((i) => (
        <SpotlightRow
          key={i.id}
          item={i}
          href={`/student/assignments/${i.id}`}
          action={<MyAction a={i} you={i.you} />}
        />
      ))}
    </Spotlight>
  );
}
