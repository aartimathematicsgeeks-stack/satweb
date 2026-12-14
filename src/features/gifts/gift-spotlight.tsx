'use client';

import { useQuery } from '@tanstack/react-query';
import { ArrowRight, CalendarHeart, Gift, HeartHandshake, RotateCcw, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useSyncExternalStore } from 'react';
import { giftLengthLabel } from '@/shared/billing/gift';
import { ButtonLink } from '@/components/ui';
import { api } from '@/lib/api';
import { cn } from '@/lib/cn';
import { GiftCard, GiftCardFan } from './gift-card';
import styles from './gifts.module.css';
import { pendingGift } from './pending';

const POINTS = [
  { icon: RotateCcw, text: 'One payment. Nothing renews, no subscription.' },
  { icon: CalendarHeart, text: 'Send it now, or on their birthday.' },
  { icon: HeartHandshake, text: 'They decide whether to continue when it ends.' },
];

/**
 * Public site: the "gift a plan" band (homepage, pricing). Gifts are for families.
 */
export function GiftSpotlight({ compact }: { compact?: boolean }) {
  return (
    <section aria-labelledby="gift-spotlight-title" className={cn(!compact && 'px-4 py-6 sm:px-8')}>
      <div
        className={cn(
          'relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-[#EADFD2]',
          'bg-[radial-gradient(120%_120%_at_0%_0%,#FFFBEB_0%,#F9FAFB_45%,#ECFEFF_100%)]',
        )}
      >
        <span
          aria-hidden
          className={cn('absolute top-6 left-[46%] text-xl text-warning', styles.twinkle)}
        >
          ✦
        </span>
        <span
          aria-hidden
          className={cn('absolute bottom-10 left-8 text-sm text-grape', styles.twinkle)}
          style={{ animationDelay: '1.2s' }}
        >
          ✦
        </span>
        <div
          className={cn(
            'grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-[1.05fr_1fr]',
            compact ? 'lg:p-10' : 'lg:p-14',
          )}
        >
          <div className="flex flex-col gap-5">
            <p className="inline-flex w-fit items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-sm font-bold text-danger-ink shadow-card">
              <Gift className="size-4" aria-hidden /> New: gift a plan
            </p>
            <h2
              id="gift-spotlight-title"
              className="text-3xl font-extrabold tracking-tight text-balance sm:text-5xl"
            >
              Give the gift of <span className="text-primary">SAT confidence</span>
            </h2>
            <p className="max-w-xl text-lg text-ink-secondary">
              For a niece, a grandchild or a family friend getting ready for the SAT: months of
              skill lessons, practice and full-length practice tests, wrapped up as a gift card.
            </p>
            <ul className="flex flex-col gap-2.5">
              {POINTS.map((p) => (
                <li key={p.text} className="flex items-center gap-3 font-semibold">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-primary shadow-card">
                    <p.icon className="size-4" aria-hidden />
                  </span>
                  {p.text}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-4">
              <ButtonLink href="/gift" size="lg" icon={Gift}>
                Send a gift
              </ButtonLink>
              <Link
                href="/gift/redeem"
                className="inline-flex min-h-11 items-center gap-1 font-bold text-primary hover:underline"
              >
                Got a gift? Claim it <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
          <GiftCardFan />
        </div>
      </div>
    </section>
  );
}

/** Parent dashboard: invite to gift a plan to another family. */
export function GiftDashboardCard() {
  return (
    <section
      aria-labelledby="gift-card-title"
      className="relative overflow-hidden rounded-card border border-[#EADFD2] bg-[linear-gradient(120deg,#FFFBEB_0%,#F9FAFB_55%,#ECFEFF_100%)] p-6 sm:p-8"
    >
      <div className="grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
        <div className="flex flex-col gap-3">
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-bold tracking-wide text-danger-ink uppercase shadow-card">
            <Sparkles className="size-3.5" aria-hidden /> Share the love
          </p>
          <h2 id="gift-card-title" className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            Gift a plan to another SAT family
          </h2>
          <p className="text-ink-secondary">
            A cousin, a classmate or a family friend preparing for the SAT: send 1 to 12 months of
            Premium as a gift card. One payment, nothing renews, and you can pick the day it
            arrives.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <ButtonLink href="/gift" icon={Gift}>
              Send a gift
            </ButtonLink>
            <SentGiftsLink />
          </div>
        </div>
        <div className="mx-auto hidden w-full max-w-72 rotate-[4deg] sm:block">
          <GiftCard
            theme="rocket"
            planName="Premium"
            months={6}
            to="a young learner"
            size="sm"
            float
          />
        </div>
      </div>
    </section>
  );
}

function SentGiftsLink() {
  const sent = useQuery({ queryKey: ['gifts', 'sent'], queryFn: () => api.gifts.sent() });
  const n = sent.data?.length ?? 0;
  if (!n) return null;
  return (
    <Link href="/parent/billing#gifts" className="text-sm font-bold text-primary hover:underline">
      {n === 1 ? '1 gift sent' : `${n} gifts sent`} →
    </Link>
  );
}

const noop = () => () => {};

/**
 * Parent dashboard: a gift opened before signing up or logging in, waiting to be claimed.
 * Hidden once it's claimed or can't be (the gift page says why).
 */
export function GiftWaitingCard() {
  const code = useSyncExternalStore(noop, pendingGift, () => null);
  const gift = useQuery({
    queryKey: ['gift', code, true],
    queryFn: () => api.gifts.get(code!),
    enabled: !!code,
    retry: false,
  });
  const g = gift.data;
  if (!code || !g || g.state !== 'READY') return null;
  return (
    <section
      aria-label="A gift is waiting for you"
      className="relative overflow-hidden rounded-card bg-[linear-gradient(120deg,#0E7490,#155E75)] p-6 text-white shadow-raised sm:p-7"
    >
      <div aria-hidden className={cn('pointer-events-none absolute inset-0', styles.shine)} />
      <div className="relative flex flex-col items-start gap-5 sm:flex-row sm:items-center">
        <span aria-hidden className={cn('text-5xl', styles.float)}>
          🎁
        </span>
        <div className="flex flex-1 flex-col gap-1">
          <p className="text-sm font-bold tracking-wide uppercase opacity-85">A gift is waiting</p>
          <p className="text-xl font-extrabold">
            {g.purchaserName} sent you {giftLengthLabel(g.months)} of {g.planName}
          </p>
          <p className="opacity-90">Claim it now: it starts the moment you do.</p>
        </div>
        <Link
          href={`/gift/redeem/${g.code}`}
          className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-white px-6 font-extrabold text-primary transition hover:bg-primary-soft"
        >
          Open your gift <ArrowRight className="size-[18px]" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
