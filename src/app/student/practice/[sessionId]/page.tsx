import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { PracticeRoute } from '@/features/practice/practice-route';

/** Rendered behind the client-side student session gate, so navigation can't be validated as instant. */
export const instant = false;

export default function PracticeSessionPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <PracticeRoute />
    </Suspense>
  );
}
