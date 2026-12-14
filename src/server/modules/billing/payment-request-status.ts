import { PaymentRequestStatus } from '@/shared/constants';
import type { Tx } from '@/server/db/prisma';

/** Requests that can still be paid (an expired invoice can be paid late; Stripe keeps it open). */
export const PAYABLE_REQUEST_STATUSES: PaymentRequestStatus[] = [
  PaymentRequestStatus.SENT,
  PaymentRequestStatus.OPENED,
  PaymentRequestStatus.EXPIRED,
];

/**
 * Marks an admin-sent payment request PAID once the plan it asked for is active. Called from every
 * path that activates a plan bought through one (webhooks, mock completion, paid invoices).
 * Conditional update: idempotent, and true only for the call that made the change.
 */
export async function markPaymentRequestPaid(
  tx: Tx,
  paymentRequestId: string | null | undefined,
  at = new Date(),
): Promise<boolean> {
  if (!paymentRequestId || !/^[0-9a-f-]{36}$/i.test(paymentRequestId)) return false;
  const { count } = await tx.paymentRequest.updateMany({
    where: { id: paymentRequestId, status: { in: PAYABLE_REQUEST_STATUSES } },
    data: { status: PaymentRequestStatus.PAID, paidAt: at },
  });
  return count > 0;
}
