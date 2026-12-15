import type { Metadata } from 'next';
import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { AssignmentPrintScreen } from '@/features/assignments/admin-screens';

// Rendered behind the client-side staff guard (AreaGuard), so nothing below the layout prerenders.
export const instant = false;

export const metadata: Metadata = { title: 'Assignment paper', robots: { index: false } };

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<LoadingState />}>
      {params.then(({ id }) => (
        <AssignmentPrintScreen id={id} />
      ))}
    </Suspense>
  );
}
