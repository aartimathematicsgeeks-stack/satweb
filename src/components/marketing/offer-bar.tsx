'use client';

import { ArrowRight, Check, Copy, Tag, X } from 'lucide-react';
import Link from 'next/link';
import { useState, useSyncExternalStore } from 'react';
import type { PublicOfferDto } from '@/shared/types';
import {
  offerHeadline,
  offerDiscountText,
  offerShortText,
  rememberOffer,
  offerClaimHref,
} from '@/features/billing/offer';
import { useCtaTarget } from '@/features/public/hooks';

const DISMISS_KEY = 'satprep.offer.dismissed';

function readDismissed(): string | null {
  try {
    return localStorage.getItem(DISMISS_KEY);
  } catch {
    return null;
  }
}
const noSubscribe = () => () => undefined;

/** A one-second clock shared by every subscriber; 0 on the server and before hydration. */
let clockNow = 0;
const clockListeners = new Set<() => void>();
let clockTimer: number | undefined;
function subscribeClock(listener: () => void) {
  clockListeners.add(listener);
  if (clockTimer === undefined) {
    clockNow = Date.now();
    clockTimer = window.setInterval(() => {
      clockNow = Date.now();
      clockListeners.forEach((l) => l());
    }, 1000);
  }
  return () => {
    clockListeners.delete(listener);
    if (!clockListeners.size && clockTimer !== undefined) {
      window.clearInterval(clockTimer);
      clockTimer = undefined;
    }
  };
}

/** "3d 04h 12m" (or "04h 12m 09s" in the last day); null once the offer has ended. */
export function countdown(endsAt: number, now: number): string | null {
  const ms = endsAt - now;
  if (ms <= 0) return null;
  const s = Math.floor(ms / 1000);
  const d = Math.floor(s / 86_400);
  const h = Math.floor((s % 86_400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const p = (n: number) => String(n).padStart(2, '0');
  return d > 0 ? `${d}d ${p(h)}h ${p(m)}m` : `${p(h)}h ${p(m)}m ${p(sec)}s`;
}

/** "44d left" / "13h 38m left" from the full countdown. */
export function shortLeft(left: string): string {
  const parts = left.split(' ');
  return `${parts[0]!.endsWith('d') ? parts[0] : `${parts[0]} ${parts[1]}`} left`;
}

/**
 * Site-wide top bar for the featured promo code: what it's worth, a tap-to-copy code "ticket", a
 * live countdown to the end date and a claim link. Hidden once dismissed (per code) or expired.
 */
const onGiftPage = () => window.location.pathname.startsWith('/gift');

export function OfferBar({ offer }: { offer: PublicOfferDto }) {
  const now = useSyncExternalStore(
    subscribeClock,
    () => clockNow,
    () => 0,
  );
  const storedDismissal = useSyncExternalStore(noSubscribe, readDismissed, () => null);
  const [closed, setClosed] = useState(false);
  const [copied, setCopied] = useState(false);
  const { signedIn } = useCtaTarget();
  const mounted = now > 0;
  // On the gift pages, only advertise a code that works on gifts.
  // (Read in the browser: usePathname would force dynamic pages to render on the client.)
  const giftPage = useSyncExternalStore(noSubscribe, onGiftPage, () => false);
  const dismissed = closed || storedDismissal === offer.code;
  const endsAt = offer.expiresAt ? Date.parse(offer.expiresAt) : null;

  const left = endsAt && mounted ? countdown(endsAt, now) : null;
  if (dismissed || (giftPage && !offer.allowGifts) || (mounted && endsAt && !left)) return null;

  const copy = async () => {
    rememberOffer(offer.code);
    try {
      await navigator.clipboard.writeText(offer.code);
    } catch {
      // Clipboard blocked: the code is still visible to type, and remembered for checkout.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const dismiss = () => {
    setClosed(true);
    try {
      localStorage.setItem(DISMISS_KEY, offer.code);
    } catch {
      // Storage blocked: dismissed for this page view only.
    }
  };

  return (
    <aside
      aria-label="Special offer"
      className="relative overflow-hidden bg-night text-white print:hidden"
    >
      <div className="relative mx-auto flex max-w-6xl items-center gap-x-4 gap-y-2 py-2 pr-12 pl-4 sm:px-8 sm:pr-14">
        <Tag className="hidden size-4 shrink-0 text-accent sm:block" aria-hidden />
        <p className="min-w-0 text-sm leading-snug">
          <span className="font-bold">{offerHeadline(offer)}</span>
          <span className="hidden text-white/85 md:inline"> · </span>
          {/* Phones: one short line ("25% off · 44d left"). */}
          <span className="block text-white/90 sm:hidden">
            <strong className="text-accent">{offerShortText(offer)}</strong>
            {left ? <span className="text-white/80"> · {shortLeft(left)}</span> : null}
          </span>
          <span className="hidden text-white/90 sm:block md:inline">
            <strong className="text-accent">{offerDiscountText(offer)}</strong>
            {left ? (
              <span className="text-white/80">
                {' '}
                · ends in{' '}
                <span className="font-mono font-bold text-white tabular-nums">{left}</span>
              </span>
            ) : null}
          </span>
        </p>
        <div className="ml-auto flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => void copy()}
            className="group relative inline-flex min-h-9 cursor-pointer items-center gap-2 overflow-hidden rounded-lg border border-dashed border-accent bg-white/5 px-3 font-mono text-sm font-bold tracking-wider text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label={copied ? `Code ${offer.code} copied` : `Copy promo code ${offer.code}`}
          >
            {offer.code}
            {copied ? (
              <Check className="size-4 text-success" aria-hidden />
            ) : (
              <Copy className="size-4 opacity-80" aria-hidden />
            )}
          </button>
          <Link
            href={offerClaimHref(offer.code, signedIn)}
            onClick={() => rememberOffer(offer.code)}
            className="hidden min-h-9 items-center gap-1 rounded-lg bg-white px-3 text-sm font-bold text-ink transition-colors hover:bg-accent-soft sm:inline-flex"
          >
            Claim <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <span role="status" className="sr-only">
          {copied ? `Code ${offer.code} copied` : ''}
        </span>
      </div>
      <button
        type="button"
        onClick={dismiss}
        className="absolute top-1/2 right-2 inline-flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-white/80 hover:bg-white/15 hover:text-white sm:right-3"
        aria-label="Hide this offer"
      >
        <X className="size-4" aria-hidden />
      </button>
    </aside>
  );
}
