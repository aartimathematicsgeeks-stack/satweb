'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowRight, CalendarCheck, Check, Gift, LogIn, Sparkles, UserPlus } from 'lucide-react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState, type FormEvent } from 'react';
import { giftLengthLabel, normalizeGiftCode } from '@/shared/billing/gift';
import type { GiftRedeemResponse, GiftViewDto } from '@/shared/types';
import {
  Banner,
  Button,
  ButtonLink,
  Card,
  ErrorState,
  LoadingState,
  TextField,
} from '@/components/ui';
import { signOut } from '@/features/auth/auth';
import { billingKeys } from '@/features/billing/hooks';
import { featureLabel, studentLimitLabel } from '@/features/billing/format';
import { Confetti } from '@/features/student/celebrate';
import { api, ApiError, errorMessage } from '@/lib/api';
import { brand } from '@/lib/config';
import { useMode, useSession } from '@/store/session';
import { GiftCard } from './gift-card';
import styles from './gifts.module.css';
import { forgetPendingGift, rememberPendingGift } from './pending';

const DATE = new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'long', year: 'numeric' });

const STATE_TEXT: Record<Exclude<GiftViewDto['state'], 'READY' | 'CLAIMED'>, string> = {
  EXPIRED: 'This gift can no longer be claimed: the date to claim it has passed.',
  REFUNDED: 'This gift was refunded, so it can’t be claimed.',
  UNPAID: 'This gift hasn’t been paid for yet. Ask the person who sent it to check.',
};

/** /gift/redeem/<code>: the recipient opens their gift and claims it from a parent account. */
export function GiftRedeemScreen() {
  const { code: raw } = useParams<{ code: string }>();
  const code = normalizeGiftCode(decodeURIComponent(raw)) ?? raw;
  const ready = useSession((s) => s.ready);
  const signedIn = useSession((s) => !!s.session);
  const gift = useQuery({
    queryKey: ['gift', code, signedIn],
    queryFn: () => api.gifts.get(code),
    retry: false,
    enabled: ready,
  });

  if (gift.error && !gift.data) {
    if (gift.error instanceof ApiError && gift.error.status === 404)
      return (
        <div className="mx-auto flex max-w-md flex-col gap-6">
          <Banner tone="warning" title="We couldn’t find that gift">
            Check the code or open the whole link from the email.
          </Banner>
          <GiftCodeForm />
        </div>
      );
    return <ErrorState error={gift.error} onRetry={() => void gift.refetch()} />;
  }
  if (!gift.data) return <LoadingState label="Opening your gift…" />;
  return <GiftOpened gift={gift.data} />;
}

function GiftOpened({ gift }: { gift: GiftViewDto }) {
  const [claimed, setClaimed] = useState<GiftRedeemResponse | null>(null);
  return (
    <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
      <div className={`flex flex-col gap-4 ${styles.unwrap}`}>
        <GiftCard
          theme={gift.theme}
          planName={gift.planName}
          months={gift.months}
          to={gift.recipientName}
          from={gift.purchaserName}
          size="lg"
          float={!claimed}
        />
        {gift.message ? (
          <figure className="relative rounded-2xl border border-border bg-surface p-5 pt-6 shadow-card">
            <span aria-hidden className="absolute -top-4 left-5 text-3xl">
              💌
            </span>
            <blockquote className="text-lg text-ink-secondary italic">“{gift.message}”</blockquote>
            <figcaption className="mt-2 text-sm font-bold text-ink">
              {gift.purchaserName}
            </figcaption>
          </figure>
        ) : null}
      </div>
      <div className="relative flex flex-col gap-5">
        {claimed ? <Confetti /> : null}
        {claimed ? (
          <Claimed result={claimed} />
        ) : gift.state === 'CLAIMED' ? (
          gift.claimedByYou ? (
            <Claimed
              result={{
                planName: gift.planName,
                months: gift.months,
                startsAt: gift.startsAt!,
                endsAt: gift.endsAt!,
                renewalPushedTo: null,
              }}
              again
            />
          ) : (
            <Finished title="This gift has already been claimed">
              Each gift can be added to one account. If you think this is a mistake, ask{' '}
              {gift.purchaserName} to write to us at {brand.supportEmail}.
            </Finished>
          )
        ) : gift.state !== 'READY' ? (
          <Finished title="This gift can’t be claimed">{STATE_TEXT[gift.state]}</Finished>
        ) : (
          <Claim gift={gift} onClaimed={setClaimed} />
        )}
      </div>
    </div>
  );
}

function Claim({
  gift,
  onClaimed,
}: {
  gift: GiftViewDto;
  onClaimed: (r: GiftRedeemResponse) => void;
}) {
  const mode = useMode();
  const qc = useQueryClient();
  const router = useRouter();
  const redeem = useMutation({
    mutationFn: () => api.gifts.redeem(gift.code),
    onSuccess: (r) => {
      forgetPendingGift();
      void qc.invalidateQueries({ queryKey: billingKeys.overview });
      void qc.invalidateQueries({ queryKey: ['parent', 'children'] });
      onClaimed(r);
    },
  });
  // Remembered so the dashboard can offer it after sign-up or log-in.
  useEffect(() => {
    if (mode === 'guest' || mode === 'onboarding') rememberPendingGift(gift.code);
  }, [mode, gift.code]);

  const intro = (
    <div className="flex flex-col gap-3">
      <p className="inline-flex w-fit items-center gap-2 rounded-full bg-warning-soft px-3 py-1 text-sm font-bold text-warning-ink">
        <Gift className="size-4" aria-hidden /> A gift for you
      </p>
      <h1 className="text-4xl font-extrabold tracking-tight text-balance">
        {gift.purchaserName} sent you {giftLengthLabel(gift.months)} of {gift.planName}
      </h1>
      <p className="text-lg text-ink-secondary">
        Already paid for. It starts when you claim it, nothing renews, and no card is needed.
      </p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {[studentLimitLabel(gift.maxStudents), ...gift.featureKeys.map(featureLabel)].map((f) => (
          <li key={f} className="flex items-center gap-2 font-semibold">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-success-soft text-success-ink">
              <Check className="size-3.5" strokeWidth={3} aria-hidden />
            </span>
            {f}
          </li>
        ))}
      </ul>
    </div>
  );

  if (mode === 'parent')
    return (
      <>
        {intro}
        <Card className="flex flex-col gap-3 p-5 shadow-raised">
          <Button
            size="lg"
            icon={Sparkles}
            loading={redeem.isPending}
            onClick={() => redeem.mutate()}
          >
            Add the gift to my account
          </Button>
          <p className="text-sm text-ink-secondary">
            If you already have a plan, the gift is added on top: you won’t pay for the same time
            twice.
          </p>
          <div aria-live="polite">
            {redeem.isError ? <Banner tone="danger">{errorMessage(redeem.error)}</Banner> : null}
          </div>
        </Card>
      </>
    );

  if (mode === 'staff')
    return (
      <>
        {intro}
        <Card className="flex flex-col gap-3 p-5">
          <p className="text-ink-secondary">
            Gifts are claimed with a <strong className="text-ink">parent account</strong>. You’re
            signed in with a team account. Sign out, then open this link again.
          </p>
          <Button variant="secondary" onClick={() => void signOut(qc)}>
            Sign out
          </Button>
        </Card>
      </>
    );

  if (mode === 'student')
    return (
      <>
        {intro}
        <Banner tone="info" title="Ask your parent">
          A parent or guardian needs to claim this gift from their account.
        </Banner>
      </>
    );

  if (mode === 'onboarding')
    return (
      <>
        {intro}
        <Card className="flex flex-col gap-3 p-5">
          <p className="text-ink-secondary">
            Finish setting up your parent account first. We’ll keep the gift ready for you.
          </p>
          <Button size="lg" iconRight={ArrowRight} onClick={() => router.push('/onboarding')}>
            Finish setting up
          </Button>
        </Card>
      </>
    );

  // Guests: create a free parent account (or log in), then claim from the dashboard.
  return (
    <>
      {intro}
      <Card className="flex flex-col gap-3 p-5 shadow-raised">
        <p className="font-bold">Claim it with a free parent account</p>
        <ButtonLink href="/register" size="lg" icon={UserPlus}>
          Create a free account
        </ButtonLink>
        <ButtonLink href="/login" size="lg" variant="secondary" icon={LogIn}>
          I already have an account
        </ButtonLink>
        <p className="text-sm text-ink-secondary">
          It takes a minute. Your gift will be waiting on your dashboard when you’re in. You can
          also come back to this link any time before{' '}
          {gift.claimBy ? DATE.format(new Date(gift.claimBy)) : 'it expires'}.
        </p>
      </Card>
    </>
  );
}

function Claimed({ result, again }: { result: GiftRedeemResponse; again?: boolean }) {
  const [openedAt] = useState(() => Date.now());
  const startsLater = new Date(result.startsAt).getTime() > openedAt + 60_000;
  return (
    <div className="flex flex-col gap-4">
      <p className="inline-flex w-fit items-center gap-2 rounded-full bg-success-soft px-3 py-1 text-sm font-bold text-success-ink">
        <Check className="size-4" aria-hidden /> {again ? 'On your account' : 'Gift claimed!'}
      </p>
      <h1 className="text-4xl font-extrabold tracking-tight text-balance">
        {again ? `Your ${result.planName} gift is active` : `Enjoy ${result.planName}! 🎉`}
      </h1>
      <Card className="flex flex-col gap-3 p-5">
        <p className="flex items-start gap-3">
          <CalendarCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
          <span>
            {startsLater
              ? `Starts ${DATE.format(new Date(result.startsAt))}, after the plan you already have, and runs`
              : 'Active now, and runs'}{' '}
            until <strong>{DATE.format(new Date(result.endsAt))}</strong>.
          </span>
        </p>
        {result.renewalPushedTo ? (
          <p className="text-sm text-ink-secondary">
            Your subscription’s next payment has moved to{' '}
            {DATE.format(new Date(result.renewalPushedTo))}, so you don’t pay while the gift covers
            you.
          </p>
        ) : (
          <p className="text-sm text-ink-secondary">
            Nothing renews. Before it ends we’ll remind you, and you can choose to continue or stay
            on the free plan.
          </p>
        )}
      </Card>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href="/parent" size="lg" iconRight={ArrowRight}>
          Go to your dashboard
        </ButtonLink>
        <ButtonLink href="/parent/children/new" size="lg" variant="secondary">
          Add a student
        </ButtonLink>
      </div>
    </div>
  );
}

function Finished({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-3xl font-extrabold tracking-tight">{title}</h1>
      <p className="text-lg text-ink-secondary">{children}</p>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href="/" variant="secondary">
          Visit {brand.productName}
        </ButtonLink>
      </div>
    </div>
  );
}

/** Type a gift code (from a printed card or a message). */
export function GiftCodeForm({ compact }: { compact?: boolean }) {
  const router = useRouter();
  const [value, setValue] = useState('');
  const [error, setError] = useState<string | undefined>();
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const code = normalizeGiftCode(value);
    if (!code) {
      setError('Gift codes have 16 letters and numbers, like ABCD-EFGH-JKMN-PQRS');
      return;
    }
    router.push(`/gift/redeem/${code}`);
  };
  return (
    <form onSubmit={submit} className="flex flex-col gap-3" noValidate>
      <TextField
        label="Gift code"
        placeholder="XXXX-XXXX-XXXX-XXXX"
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        className="font-mono tracking-wider uppercase"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          setError(undefined);
        }}
        error={error}
      />
      <Button
        type="submit"
        icon={Gift}
        size={compact ? 'md' : 'lg'}
        variant={compact ? 'secondary' : 'primary'}
      >
        Open gift
      </Button>
    </form>
  );
}

/** /gift/redeem: enter a code. */
export function GiftCodeScreen() {
  return (
    <Card className="mx-auto flex w-full max-w-md flex-col gap-5 p-6 sm:p-8">
      <div className="flex flex-col items-center gap-2 text-center">
        <span aria-hidden className="text-5xl">
          🎁
        </span>
        <h1 className="text-2xl font-extrabold">Claim a gift</h1>
        <p className="text-ink-secondary">
          Enter the code from your gift email or card. The link in the email works too.
        </p>
      </div>
      <GiftCodeForm />
      <p className="text-center text-sm text-muted">
        Want to send one instead?{' '}
        <Link href="/gift" className="font-bold text-primary hover:underline">
          Gift a plan
        </Link>
      </p>
    </Card>
  );
}
