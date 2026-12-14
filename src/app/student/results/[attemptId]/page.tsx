import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { ResultsScreen } from '@/features/exams/results';

/** Rendered behind the client-side student session gate, so navigation can't be validated as instant. */
export const instant = false;

export default function ResultsPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <ResultsScreen />
    </Suspense>
  );
}
