import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { NewQuestionScreen } from '@/features/admin/questions/question-editor-screen';

// Rendered behind the client-side staff guard (AreaGuard), so nothing below the layout prerenders.
export const instant = false;

export default function AdminNewQuestionPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <NewQuestionScreen />
    </Suspense>
  );
}
