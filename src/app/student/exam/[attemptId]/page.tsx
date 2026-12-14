import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { ExamPlayerScreen } from '@/features/exams/player';

/** Rendered behind the client-side student session gate, so navigation can't be validated as instant. */
export const instant = false;

export default function ExamPlayerPage() {
  return (
    <Suspense fallback={<LoadingState label="Opening your test…" />}>
      <ExamPlayerScreen />
    </Suspense>
  );
}
