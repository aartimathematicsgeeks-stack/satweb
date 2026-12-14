import type { Metadata } from 'next';
import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { StudentWorksheetPrintScreen } from '@/features/printables/screens';

/** Rendered behind the client-side student session gate, so navigation can't be validated as instant. */
export const instant = false;

export const metadata: Metadata = { title: 'Worksheet', robots: { index: false } };

export default function StudentWorksheetPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <StudentWorksheetPrintScreen />
    </Suspense>
  );
}
