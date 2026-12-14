import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { ChapterScreen } from '@/features/learn/learn-screens';

/** Rendered behind the client-side student session gate, so navigation can't be validated as instant. */
export const instant = false;

export default function ChapterPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <ChapterScreen />
    </Suspense>
  );
}
