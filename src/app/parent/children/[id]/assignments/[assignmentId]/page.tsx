import type { Metadata } from 'next';
import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { ChildAssignmentScreen } from '@/features/assignments/parent-screens';

/** Rendered behind a client-side session gate, so navigation can't be validated as instant. */
export const instant = false;

export const metadata: Metadata = { title: 'Assignment leaderboard', robots: { index: false } };

export default function Page({
  params,
}: {
  params: Promise<{ id: string; assignmentId: string }>;
}) {
  return (
    <Suspense fallback={<LoadingState />}>
      {params.then(({ id, assignmentId }) => (
        <ChildAssignmentScreen childId={id} assignmentId={assignmentId} />
      ))}
    </Suspense>
  );
}
