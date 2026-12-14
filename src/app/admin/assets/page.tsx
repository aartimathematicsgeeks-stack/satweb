import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { AssetsScreen } from '@/features/admin/assets/assets-screen';

// Rendered behind the client-side staff guard (AreaGuard), so nothing below the layout prerenders.
export const instant = false;

export default function Page() {
  return (
    <Suspense fallback={<LoadingState />}>
      <AssetsScreen />
    </Suspense>
  );
}
