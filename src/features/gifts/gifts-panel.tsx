'use client';

import { useQuery } from '@tanstack/react-query';
import { Gift } from 'lucide-react';
import Link from 'next/link';
import { giftLengthLabel } from '@/shared/billing/gift';
import type { SentGiftDto } from '@/shared/types';
import { Badge, ButtonLink, Card } from '@/components/ui';
import { formatMoney } from '@/features/billing/format';
import { formatDate } from '@/features/parent/format';
import { api } from '@/lib/api';
import { themeMeta } from './gift-card';
import { GiftCodeForm } from './redeem-screen';

const STATUS: Record<
  SentGiftDto['status'],
  { label: string; tone: 'success' | 'info' | 'neutral' }
> = {
  PENDING: { label: 'Not paid', tone: 'neutral' },
  PAID: { label: 'Waiting to be claimed', tone: 'info' },
  REDEEMED: { label: 'Claimed', tone: 'success' },
  REFUNDED: { label: 'Refunded', tone: 'neutral' },
};

/** Parent billing page: claim a gift code, and the gifts this parent has sent. */
export function GiftsPanel() {
  const sent = useQuery({ queryKey: ['gifts', 'sent'], queryFn: () => api.gifts.sent() });
  return (
    <Card
      as="section"
      id="gifts"
      aria-labelledby="gifts-h"
      className="flex flex-col gap-6 p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="gifts-h" className="flex items-center gap-2 text-lg font-extrabold">
          <Gift className="size-5 text-muted" aria-hidden /> Gifts
        </h2>
        <ButtonLink href="/gift" icon={Gift} size="sm">
          Send a gift
        </ButtonLink>
      </div>
      <div className="grid gap-8 md:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-2">
          <h3 className="font-bold">Have a gift code?</h3>
          <GiftCodeForm compact />
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="font-bold">Gifts you’ve sent</h3>
          {!sent.data?.length ? (
            <p className="text-sm text-muted">
              None yet. A gift is a lovely way to share what’s working for your family.
            </p>
          ) : (
            <ul className="flex flex-col divide-y divide-border">
              {sent.data.map((g) => (
                <li key={g.orderToken} className="flex items-center gap-3 py-3">
                  <span
                    aria-hidden
                    className="flex size-10 shrink-0 items-center justify-center rounded-xl text-xl"
                    style={{
                      background: `linear-gradient(135deg, ${themeMeta(g.theme).from}, ${themeMeta(g.theme).to})`,
                    }}
                  >
                    {themeMeta(g.theme).emoji}
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <Link
                      href={`/gift/order/${g.orderToken}`}
                      className="truncate font-bold hover:text-primary hover:underline"
                    >
                      {g.planName}, {giftLengthLabel(g.months)} for {g.recipientName}
                    </Link>
                    <span className="text-sm text-muted">
                      {formatMoney(g.amountMinor, g.currency)}
                      {g.paidAt ? ` · ${formatDate(g.paidAt)}` : ''}
                    </span>
                  </div>
                  <Badge tone={STATUS[g.status].tone}>{STATUS[g.status].label}</Badge>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Card>
  );
}
