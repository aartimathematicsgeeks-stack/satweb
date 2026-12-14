import type { Metadata } from 'next';
import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { ExamReviewScreen } from '@/features/parent/exam-review';

/** Rendered behind a client-side session gate, so navigation can't be validated as instant. */
export const instant = false;

export const metadata: Metadata = { title: 'Mock test review', robots: { index: false } };

export default function ExamReviewPage({
  params,
}: {
  params: Promise<{ id: string; attemptId: string }>;
}) {
  return (
    <Suspense fallback={<LoadingState />}>
      {params.then(({ id, attemptId }) => (
        <ExamReviewScreen childId={id} attemptId={attemptId} />
      ))}
    </Suspense>
  );
}
