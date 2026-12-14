import type { Metadata } from 'next';
import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { ChildWorksheetPrintScreen } from '@/features/printables/screens';

/** Rendered behind a client-side session gate, so navigation can't be validated as instant. */
export const instant = false;

export const metadata: Metadata = { title: 'Worksheet', robots: { index: false } };

export default function ChildWorksheetPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<LoadingState />}>
      {params.then(({ id }) => (
        <ChildWorksheetPrintScreen childId={id} />
      ))}
    </Suspense>
  );
}
