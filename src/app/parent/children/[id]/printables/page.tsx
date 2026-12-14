import type { Metadata } from 'next';
import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { ChildPrintablesScreen } from '@/features/printables/child-printables-screen';

/** Rendered behind a client-side session gate, so navigation can't be validated as instant. */
export const instant = false;

export const metadata: Metadata = { title: 'Worksheets & papers', robots: { index: false } };

export default function ChildPrintablesPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<LoadingState />}>
      {params.then(({ id }) => (
        <ChildPrintablesScreen childId={id} />
      ))}
    </Suspense>
  );
}
