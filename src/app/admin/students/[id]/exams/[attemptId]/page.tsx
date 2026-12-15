import type { Metadata } from 'next';
import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { StaffExamReviewScreen } from '@/features/admin/students/student-screen';

// Rendered behind the client-side staff guard (AreaGuard), so nothing below the layout prerenders.
export const instant = false;

export const metadata: Metadata = { title: 'Mock test review', robots: { index: false } };

export default function Page({ params }: { params: Promise<{ id: string; attemptId: string }> }) {
  return (
    <Suspense fallback={<LoadingState />}>
      {params.then(({ id, attemptId }) => (
        <StaffExamReviewScreen id={id} attemptId={attemptId} />
      ))}
    </Suspense>
  );
}
