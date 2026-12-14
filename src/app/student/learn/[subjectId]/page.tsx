import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { SubjectChaptersScreen } from '@/features/learn/learn-screens';

/** Rendered behind the client-side student session gate, so navigation can't be validated as instant. */
export const instant = false;

export default function SubjectPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <SubjectChaptersScreen />
    </Suspense>
  );
}
