import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { DashboardScreen } from '@/features/admin/dashboard/dashboard-screen';

// Rendered behind the client-side staff guard (AreaGuard), so nothing below the layout prerenders.
export const instant = false;

export default function AdminDashboardPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <DashboardScreen />
    </Suspense>
  );
}
