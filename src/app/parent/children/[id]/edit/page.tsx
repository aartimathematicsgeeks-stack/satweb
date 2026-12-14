import type { Metadata } from 'next';
import { Suspense } from 'react';
import { LoadingState } from '@/components/ui';
import { EditChildScreen } from '@/features/parent/child-screens';

/** Rendered behind a client-side session gate, so navigation can't be validated as instant. */
export const instant = false;

export const metadata: Metadata = { title: 'Edit profile', robots: { index: false } };

export default function EditChildPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<LoadingState />}>
      {params.then(({ id }) => (
        <EditChildScreen id={id} />
      ))}
    </Suspense>
  );
}
