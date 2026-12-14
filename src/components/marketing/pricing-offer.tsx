'use client';

import { Check, Copy, Tag } from 'lucide-react';
import { useState } from 'react';
import type { PublicOfferDto } from '@/shared/types';
import { offerDiscountText, offerHeadline, rememberOffer } from '@/features/billing/offer';

/** "December 31, 2026" (US Eastern time, so server and browser render the same date). */
function endDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'America/New_York',
  });
}

/** The featured offer on the pricing page: the code, its terms, the end date and how to use it. */
export function PricingOffer({ offer }: { offer: PublicOfferDto }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    rememberOffer(offer.code);
    try {
      await navigator.clipboard.writeText(offer.code);
    } catch {
      // Clipboard blocked: the code stays visible and is remembered for checkout.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };
  return (
    <div className="flex flex-col gap-5 rounded-card border border-accent/40 bg-accent-soft p-5 sm:flex-row sm:items-center sm:p-6">
      <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent text-white">
        <Tag className="size-6" aria-hidden />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="font-display text-xl font-extrabold text-ink">
          {offerHeadline(offer)}: {offerDiscountText(offer)}
        </p>
        <p className="text-sm text-ink-secondary">
          Choose a plan in your account and the code is applied for you, or enter it at checkout.
          {offer.expiresAt ? (
            <>
              {' '}
              Ends <strong>{endDate(offer.expiresAt)}</strong>.
            </>
          ) : null}
        </p>
      </div>
      <button
        type="button"
        onClick={() => void copy()}
        className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 self-start rounded-lg border-2 border-dashed border-ink bg-surface px-4 font-mono text-base font-bold tracking-wider text-ink hover:bg-surface-muted sm:self-center"
        aria-label={copied ? `Code ${offer.code} copied` : `Copy promo code ${offer.code}`}
      >
        {offer.code}
        {copied ? (
          <Check className="size-4 text-success-ink" aria-hidden />
        ) : (
          <Copy className="size-4" aria-hidden />
        )}
      </button>
      <span role="status" className="sr-only">
        {copied ? `Code ${offer.code} copied` : ''}
      </span>
    </div>
  );
}
