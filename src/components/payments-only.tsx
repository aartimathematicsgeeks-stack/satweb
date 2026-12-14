import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { paymentsEnabled } from '@/shared/constants';

/**
 * Layout guard for pages that sell something (pricing, gifts, payment links, the parent Plan
 * page): they answer 404 while payments are switched off (see paymentsEnabled()).
 */
export function PaymentsOnly({ children }: { children: ReactNode }) {
  if (!paymentsEnabled()) notFound();
  return children;
}
