import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { TutorScreen } from '@/features/tutor/tutor-screen';

/** Rendered behind the client-side student session gate, so navigation can't be validated as instant. */
export const instant = false;

export default function TutorPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <TutorScreen />
    </Suspense>
  );
}
