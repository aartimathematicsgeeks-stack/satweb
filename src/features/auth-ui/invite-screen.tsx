'use client';

import { useQuery, useQueryClient } from '@tanstack/react-query';
import { MailCheck } from 'lucide-react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import type { ParentInviteArrangementDto, ParentInviteViewDto } from '@/shared/types';
import { Banner, Button, ButtonLink, ErrorState, LoadingState } from '@/components/ui';
import { signInWithGoogleAs, signOut, WrongGoogleAccountError } from '@/features/auth/auth';
import { useCatalog, usePhoneCountry } from '@/features/public/hooks';
import { api, ApiError, errorMessage, fieldErrors } from '@/lib/api';
import { appConfig, brand } from '@/lib/config';
import { homeFor, selectMode, useMode, useSession } from '@/store/session';
import { AuthCard } from './auth-card';
import { friendlyAuthError } from './errors';
import { useAuthFlow } from './flow';
import { GoogleButton, OrDivider } from './google-button';
import { rememberInviteToken } from './invite-token';
import { afterOnboardingPath, registerParent } from './register';
import { RegisterForm, type RegisterFormValues, type SubmitProblem } from './register-form';

const DATE = new Intl.DateTimeFormat('en-US', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/** The arrangement in plain words, or null when nothing was arranged. */
export function arrangementText(a: ParentInviteArrangementDto): string | null {
  if (a.kind === 'GRANT')
    return `${a.planName} is arranged for your family until ${DATE.format(new Date(a.until))}, free of charge.`;
  if (a.kind === 'PAYMENT_LINK')
    return `${a.planName} (${a.interval === 'YEAR' ? 'yearly' : 'monthly'}) is set up for your family${a.discountLabel ? ` with ${a.discountLabel}` : ''}. After sign-up we’ll take you to the payment page.`;
  return null;
}

const STATE_TEXT: Record<Exclude<ParentInviteViewDto['state'], 'READY'>, string> = {
  ACCEPTED: 'This invitation has already been used to create an account. Log in to continue.',
  EXPIRED:
    'This invitation has expired. Reply to our email and we’ll send you a new one, or log in if you already have an account.',
  CANCELLED:
    'This invitation has been withdrawn. Reply to our email if you think this is a mistake, or log in if you already have an account.',
};

/**
 * /invite/<token>: a team admin invited this address to create a parent account. The
 * parent signs up themselves with the invited address only (Google or a password); parent
 * onboarding then accepts the invitation and applies what was arranged.
 */
export function InviteScreen() {
  const { token } = useParams<{ token: string }>();
  const invite = useQuery({
    queryKey: ['invite', token],
    queryFn: () => api.invite.get(token),
    retry: false,
  });

  if (invite.error && !invite.data) {
    const notFound = invite.error instanceof ApiError && invite.error.status === 404;
    return notFound ? (
      <AuthCard emoji="🔗" title="This invitation link isn’t valid">
        <p className="text-ink-secondary">
          Check that you opened the whole link from our email. If it still doesn’t work, reply to
          the email and we’ll help.
        </p>
        <ButtonLink href="/login" size="lg">
          Log in
        </ButtonLink>
      </AuthCard>
    ) : (
      <ErrorState error={invite.error} onRetry={() => void invite.refetch()} />
    );
  }
  if (!invite.data) return <LoadingState />;
  const d = invite.data;

  if (d.state !== 'READY')
    return (
      <AuthCard emoji="✉️" title={`You’re invited to ${brand.productName}`}>
        <Banner tone={d.state === 'ACCEPTED' ? 'success' : 'info'}>{STATE_TEXT[d.state]}</Banner>
        <ButtonLink href="/login" size="lg">
          Log in
        </ButtonLink>
      </AuthCard>
    );
  return <ReadyInvite token={token} invite={d} />;
}

function ReadyInvite({ token, invite }: { token: string; invite: ParentInviteViewDto }) {
  const mode = useMode();
  const signedInEmail = useSession(
    (s) => s.me?.user.email ?? s.session?.user.email ?? null,
  )?.toLowerCase();
  const busy = useAuthFlow((s) => s.busy);

  useEffect(() => rememberInviteToken(token), [token]);

  // Mid sign-in: the form navigates by itself.
  if (mode === 'guest' || busy) return <GuestInvite token={token} invite={invite} />;
  return (
    <SignedInInvite
      token={token}
      invite={invite}
      signedInEmail={signedInEmail ?? ''}
      onboarding={mode === 'onboarding'}
    />
  );
}

/** Someone is already signed in on this device. */
function SignedInInvite({
  token,
  invite,
  signedInEmail,
  onboarding,
}: {
  token: string;
  invite: ParentInviteViewDto;
  signedInEmail: string;
  onboarding: boolean;
}) {
  const router = useRouter();
  const qc = useQueryClient();
  const mode = useMode();
  const [leaving, setLeaving] = useState(false);
  const same = signedInEmail === invite.email;
  const out = async () => {
    setLeaving(true);
    await signOut(qc);
    setLeaving(false);
  };

  if (same && onboarding)
    return (
      <AuthCard
        emoji="🌱"
        title="Finish setting up your account"
        subtitle="You’re signed in with the invited address. Add a couple of details to finish."
      >
        <Button size="lg" onClick={() => router.push(`/onboarding?invite=${token}`)}>
          Continue
        </Button>
      </AuthCard>
    );
  return (
    <AuthCard emoji="✉️" title={`You’re invited to ${brand.productName}`}>
      <p className="text-ink-secondary">
        You’re signed in as <strong className="text-ink">{signedInEmail}</strong>.{' '}
        {same
          ? 'This address already has an account, so there is nothing more to set up.'
          : `This invitation is for ${invite.email}. Sign out first to accept it.`}
      </p>
      <div className="flex flex-col gap-3">
        {same ? (
          <ButtonLink href={homeFor(mode)} size="lg">
            Go to your account
          </ButtonLink>
        ) : (
          <Button size="lg" loading={leaving} onClick={() => void out()}>
            Sign out
          </Button>
        )}
      </div>
    </AuthCard>
  );
}

function GuestInvite({ token, invite }: { token: string; invite: ParentInviteViewDto }) {
  const router = useRouter();
  const catalog = useCatalog();
  const phoneCountry = usePhoneCountry();
  const setBusy = useAuthFlow((s) => s.setBusy);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [googleProblem, setGoogleProblem] = useState<string | null>(null);
  const countries = useMemo(
    () => (catalog.data?.countries ?? []).map((c) => ({ value: c.code, label: c.name })),
    [catalog.data],
  );
  const defaultCountry =
    countries.find((c) => c.value === 'IN')?.value ??
    (countries.length === 1 ? countries[0]!.value : undefined);
  const arranged = arrangementText(invite.arrangement);

  useEffect(() => () => setBusy(false), [setBusy]);

  const onSubmit = async (values: RegisterFormValues): Promise<SubmitProblem | void> => {
    setBusy(true);
    try {
      const result = await registerParent({ ...values, email: invite.email }, token);
      if (result.outcome === 'confirm-email') {
        setBusy(false);
        setSentTo(invite.email);
        return;
      }
      router.replace(afterOnboardingPath(result.payPath));
    } catch (e) {
      if (e instanceof ApiError) return { message: errorMessage(e), fields: fieldErrors(e) };
      setBusy(false);
      return { message: friendlyAuthError(e) };
    }
  };

  if (sentTo)
    return (
      <AuthCard
        emoji="📬"
        title="Check your inbox"
        subtitle={
          <>
            We’ve sent a confirmation link to <strong className="text-ink">{sentTo}</strong>.
          </>
        }
      >
        <div role="status" aria-live="polite" className="flex flex-col gap-4 text-ink-secondary">
          <p className="flex items-start gap-3">
            <MailCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            Open the link to confirm your email, then log in. We’ll finish setting up your account,
            including what we arranged for your family, the first time you sign in.
          </p>
          <ButtonLink href="/login" size="lg">
            Go to log in
          </ButtonLink>
        </div>
      </AuthCard>
    );

  return (
    <AuthCard
      emoji="✉️"
      title={`You’re invited to ${brand.productName}`}
      subtitle={
        <>
          Create your parent account for <strong className="text-ink">{invite.email}</strong>.
          You’ll add your student’s profile next.
        </>
      }
      footer={
        <>
          Already have an account?{' '}
          <Link href="/login" className="font-bold text-primary hover:underline">
            Log in
          </Link>
        </>
      }
    >
      {arranged ? <Banner tone="success">{arranged}</Banner> : null}
      {appConfig.googleAuth ? (
        <div className="flex flex-col gap-5">
          <GoogleButton
            text="continue_with"
            loginHint={invite.email}
            onCredential={async ({ token: idToken, nonce }) => {
              setGoogleProblem(null);
              setBusy(true);
              try {
                const me = await signInWithGoogleAs(idToken, nonce, invite.email);
                router.replace(
                  !me || me.onboardingRequired
                    ? `/onboarding?invite=${token}`
                    : homeFor(selectMode(useSession.getState())),
                );
              } catch (e) {
                setBusy(false);
                throw e;
              }
            }}
            onError={(e) =>
              setGoogleProblem(
                e instanceof WrongGoogleAccountError ? e.message : friendlyAuthError(e),
              )
            }
          />
          {googleProblem ? (
            <div aria-live="polite">
              <Banner tone="danger">{googleProblem}</Banner>
            </div>
          ) : null}
          <OrDivider />
        </div>
      ) : null}
      <RegisterForm
        countries={countries}
        countriesStatus={catalog.isPending ? 'loading' : catalog.isError ? 'error' : 'ready'}
        onRetryCountries={() => void catalog.refetch()}
        defaultCountry={defaultCountry}
        defaultPhoneCountry={phoneCountry}
        fixedEmail={invite.email}
        defaultName={invite.name ?? undefined}
        onSubmit={onSubmit}
      />
    </AuthCard>
  );
}
