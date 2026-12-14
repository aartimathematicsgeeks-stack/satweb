import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { QuestionListScreen } from '@/features/admin/questions/question-list-screen';

// Rendered behind the client-side staff guard (AreaGuard), so nothing below the layout prerenders.
export const instant = false;

export default function AdminQuestionsPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <QuestionListScreen />
    </Suspense>
  );
}
