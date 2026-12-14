import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { LessonListScreen } from '@/features/admin/lessons/lesson-list-screen';

// Rendered behind the client-side staff guard (AreaGuard), so nothing below the layout prerenders.
export const instant = false;

export default function Page() {
  return (
    <Suspense fallback={<LoadingState />}>
      <LessonListScreen />
    </Suspense>
  );
}
