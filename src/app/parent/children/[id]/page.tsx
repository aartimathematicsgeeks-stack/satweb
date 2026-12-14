import type { Metadata } from 'next';
import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { ChildDetailScreen } from '@/features/parent/child-detail-screen';

/** Rendered behind a client-side session gate, so navigation can't be validated as instant. */
export const instant = false;

export const metadata: Metadata = { title: 'Progress', robots: { index: false } };

export default function ChildPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<LoadingState />}>
      {params.then(({ id }) => (
        <ChildDetailScreen id={id} />
      ))}
    </Suspense>
  );
}
