import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { MistakeScreen } from '@/features/mistakes/mistake-screen';

/** Rendered behind the client-side student session gate, so navigation can't be validated as instant. */
export const instant = false;

export default function MistakePage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <MistakeScreen />
    </Suspense>
  );
}
