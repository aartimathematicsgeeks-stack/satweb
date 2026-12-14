import type { Metadata } from 'next';
import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { ChildExamPrintScreen } from '@/features/printables/screens';

/** Rendered behind a client-side session gate, so navigation can't be validated as instant. */
export const instant = false;

export const metadata: Metadata = { title: 'Mock test paper', robots: { index: false } };

export default function ChildExamPaperPage({
  params,
}: {
  params: Promise<{ id: string; templateId: string }>;
}) {
  return (
    <Suspense fallback={<LoadingState />}>
      {params.then(({ id, templateId }) => (
        <ChildExamPrintScreen childId={id} templateId={templateId} />
      ))}
    </Suspense>
  );
}
