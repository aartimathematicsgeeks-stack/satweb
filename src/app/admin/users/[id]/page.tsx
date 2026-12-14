import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { UserBillingScreen } from '@/features/admin/users/user-billing-screen';

// Rendered behind the client-side staff guard (AreaGuard), so nothing below the layout prerenders.
export const instant = false;

export default function Page() {
  return (
    <Suspense fallback={<LoadingState label="Loading account…" />}>
      <UserBillingScreen />
    </Suspense>
  );
}
