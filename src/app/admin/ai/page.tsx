import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { AiScreen } from '@/features/admin/ai/ai-screen';

// Rendered behind the client-side staff guard (AreaGuard), so nothing below the layout prerenders.
export const instant = false;

export default function Page() {
  return (
    <Suspense fallback={<LoadingState />}>
      <AiScreen />
    </Suspense>
  );
}
