import type { Metadata } from 'next';
import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { NewAssignmentScreen } from '@/features/assignments/admin-screens';

// Rendered behind the client-side staff guard (AreaGuard), so nothing below the layout prerenders.
export const instant = false;

export const metadata: Metadata = { title: 'New assignment', robots: { index: false } };

export default function Page() {
  return (
    <Suspense fallback={<LoadingState />}>
      <NewAssignmentScreen />
    </Suspense>
  );
}
