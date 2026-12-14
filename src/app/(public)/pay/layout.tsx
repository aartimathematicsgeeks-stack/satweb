import type { ReactNode } from 'react';
import { PaymentsOnly } from '@/components/payments-only';

/** Hidden (404) while payments are switched off. */
export default function Layout({ children }: { children: ReactNode }) {
  return <PaymentsOnly>{children}</PaymentsOnly>;
}
