'use client';

import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Page } from '@/components/ui';
import { ChildProgressView } from './progress/child-progress';

/** /parent/children/[id] — one child's progress dashboard. */
export function ChildDetailScreen({ id }: { id: string }) {
  return (
    <Page>
      <Link
        href="/parent"
        className="inline-flex min-h-11 w-fit items-center gap-1.5 font-bold text-primary hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden /> Students
      </Link>
      <ChildProgressView childId={id} />
    </Page>
  );
}
