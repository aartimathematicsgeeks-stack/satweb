import type { Metadata } from 'next';
import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { StudentExamPrintScreen } from '@/features/printables/screens';

/** Rendered behind the client-side student session gate, so navigation can't be validated as instant. */
export const instant = false;

export const metadata: Metadata = { title: 'Mock test paper', robots: { index: false } };

export default function StudentExamPaperPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <StudentExamPrintScreen />
    </Suspense>
  );
}
