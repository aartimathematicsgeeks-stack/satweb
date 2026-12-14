import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { ExamIntroScreen } from '@/features/exams/exam-intro';

/** Rendered behind the client-side student session gate, so navigation can't be validated as instant. */
export const instant = false;

export default function ExamIntroPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <ExamIntroScreen />
    </Suspense>
  );
}
