import type { Metadata } from 'next';
import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { AssignmentsAdminScreen } from '@/features/assignments/admin-screens';

// Rendered behind the client-side staff guard (AreaGuard), so nothing below the layout prerenders.
export const instant = false;

export const metadata: Metadata = { title: 'Assignments', robots: { index: false } };

export default function Page() {
  return (
    <Suspense fallback={<LoadingState />}>
      <AssignmentsAdminScreen />
    </Suspense>
  );
}
