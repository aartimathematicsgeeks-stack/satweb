import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { QuestionEditorScreen } from '@/features/admin/questions/question-editor-screen';

// Rendered behind the client-side staff guard (AreaGuard), so nothing below the layout prerenders.
export const instant = false;

export default function AdminQuestionPage() {
  return (
    <Suspense fallback={<LoadingState label="Loading question…" />}>
      <QuestionEditorScreen />
    </Suspense>
  );
}
