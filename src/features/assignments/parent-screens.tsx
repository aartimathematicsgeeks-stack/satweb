'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Page, PageHeader } from '@/components/ui';
import { BackLink, QueryView } from '@/features/student/components';
import { standing } from './format';
import { useQueries } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { assignmentKeys, useChildAssignment, useChildAssignments } from './hooks';
import { actionable, countLine, Spotlight, SpotlightRow } from './spotlight';
import { Leaderboard } from './leaderboard';
import { AssignmentFacts, ChildAssignmentsView } from './views';

const base = (childId: string) => `/parent/children/${childId}`;

/** /parent/children/[id]/assignments: the child's teacher assignments and rank timeline. */
export function ChildAssignmentsScreen({ childId }: { childId: string }) {
  const query = useChildAssignments(childId);
  return (
    <Page>
      <BackLink href={base(childId)}>Back to progress</BackLink>
      <PageHeader
        eyebrow="Teacher assignments"
        title="Timed practices and mock tests"
        subtitle="What the teacher set, how your child did, and how their rank has moved over time."
      />
      <QueryView query={query} loadingLabel="Loading assignments…">
        {(data) => (
          <ChildAssignmentsView
            data={data}
            hrefFor={(i) => `${base(childId)}/assignments/${i.id}`}
          />
        )}
      </QueryView>
    </Page>
  );
}

/** /parent/children/[id]/assignments/[assignmentId]: one assignment's leaderboard. */
export function ChildAssignmentScreen({
  childId,
  assignmentId,
}: {
  childId: string;
  assignmentId: string;
}) {
  const query = useChildAssignment(childId, assignmentId);
  return (
    <Page>
      <BackLink href={`${base(childId)}/assignments`}>All assignments</BackLink>
      <QueryView query={query} loadingLabel="Loading…">
        {(a) => (
          <>
            <AssignmentFacts a={a} />
            <Leaderboard
              rows={a.leaderboard}
              provisional={a.provisional}
              resultHref={(r) =>
                r.isYou && r.attemptId ? `${base(childId)}/exams/${r.attemptId}` : null
              }
            />
          </>
        )}
      </QueryView>
    </Page>
  );
}

/** The child page's panel: the latest few assignments, linking to the full list. */
export function ChildAssignmentsPanel({ childId }: { childId: string }) {
  const query = useChildAssignments(childId);
  const items = query.data?.items.slice(0, 3) ?? [];
  if (!query.data?.items.length) return null;
  return (
    <section className="flex flex-col gap-3 rounded-card border border-border bg-surface p-5 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-extrabold">Teacher assignments</h2>
        <Link
          href={`${base(childId)}/assignments`}
          className="inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline"
        >
          All results and rank chart <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
      <ul className="flex flex-col divide-y divide-border">
        {items.map((i) => (
          <li key={i.id}>
            <Link
              href={`${base(childId)}/assignments/${i.id}`}
              className="group flex min-h-14 items-center justify-between gap-3 py-3"
            >
              <span className="min-w-0">
                <span className="block truncate font-bold group-hover:text-primary">{i.title}</span>
                <span className="text-sm text-muted">{i.scope}</span>
              </span>
              <span className="text-right text-sm font-bold whitespace-nowrap">
                {standing(i.you, i.rankedCount)}
                {i.you.percentage !== null ? (
                  <span className="block font-normal text-muted">
                    {Math.round(i.you.percentage)}%
                  </span>
                ) : null}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/**
 * Parent dashboard: the highlighted "From the teacher" card listing every child's open or upcoming
 * assignments. Shows nothing when none of them has one.
 */
export function ParentAssignmentsSpotlight({
  students,
}: {
  students: { id: string; displayName: string }[];
}) {
  const results = useQueries({
    queries: students.map((c) => ({
      queryKey: assignmentKeys.child(c.id),
      queryFn: () => api.students.assignments(c.id),
    })),
  });
  const rows = students.flatMap((c, i) =>
    actionable(results[i]?.data?.items ?? []).map((item) => ({ child: c, item })),
  );
  if (!rows.length) return null;
  const many = students.length > 1;
  const first = rows[0]!.child;
  const sameChild = rows.every((r) => r.child.id === first.id);
  return (
    <Spotlight
      title="From the teacher"
      subtitle={`${countLine(rows.length)}${many && sameChild ? ` for ${first.displayName}` : ''}. Results and rank appear here after they take it.`}
      href={`${base(first.id)}/assignments`}
    >
      {rows.slice(0, 4).map(({ child, item }) => (
        <SpotlightRow
          key={`${child.id}:${item.id}`}
          item={item}
          who={many ? child.displayName : undefined}
          href={`${base(child.id)}/assignments/${item.id}`}
          action={
            <Link
              href={`${base(child.id)}/assignments/${item.id}`}
              className="inline-flex items-center gap-1 font-bold text-primary hover:underline"
            >
              View <ArrowRight className="size-4" aria-hidden />
            </Link>
          }
        />
      ))}
    </Spotlight>
  );
}
