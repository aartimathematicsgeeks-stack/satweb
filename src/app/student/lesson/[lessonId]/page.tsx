import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { LessonPlayerScreen } from '@/features/learn/lesson-player';

/** Rendered behind the client-side student session gate, so navigation can't be validated as instant. */
export const instant = false;

export default function LessonPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <LessonPlayerScreen />
    </Suspense>
  );
}
