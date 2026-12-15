import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { StudentAssignmentScreen } from '@/features/assignments/student-screens';

/** Rendered behind the client-side student session gate, so navigation can't be validated as instant. */
export const instant = false;

export default function AssignmentPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <StudentAssignmentScreen />
    </Suspense>
  );
}
