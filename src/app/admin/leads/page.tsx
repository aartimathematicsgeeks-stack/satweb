import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { LeadsScreen } from '@/features/admin/leads/leads-screen';

// Rendered behind the client-side staff guard (AreaGuard), so nothing below the layout prerenders.
export const instant = false;

export default function Page() {
  return (
    <Suspense fallback={<LoadingState />}>
      <LeadsScreen />
    </Suspense>
  );
}
