'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { MailCheck } from 'lucide-react';
import { Banner, ButtonLink } from '@/components/ui';
import { useCatalog, usePhoneCountry, useSignupCountry } from '@/features/public/hooks';
import { signInWithGoogle } from '@/features/auth/auth';
import { ApiError, errorMessage, fieldErrors } from '@/lib/api';
import { appConfig } from '@/lib/config';
import { homeFor, selectMode, useSession } from '@/store/session';
import { AuthCard } from './auth-card';
import { friendlyAuthError } from './errors';
import { useAuthFlow } from './flow';
import { GoogleButton, OrDivider } from './google-button';
import { afterOnboardingPath, registerParent } from './register';
import { RegisterForm, type RegisterFormValues, type SubmitProblem } from './register-form';

export function RegisterScreen() {
  const router = useRouter();
  const catalog = useCatalog();
  const setBusy = useAuthFlow((s) => s.setBusy);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [googleProblem, setGoogleProblem] = useState<string | null>(null);
  const countries = useMemo(
    () => (catalog.data?.countries ?? []).map((c) => ({ value: c.code, label: c.name })),
    [catalog.data],
  );
  const defaultCountry = useSignupCountry(countries);
  const phoneCountry = usePhoneCountry();

  useEffect(() => () => setBusy(false), [setBusy]);

  const onSubmit = async (values: RegisterFormValues): Promise<SubmitProblem | void> => {
    setBusy(true);
    try {
      const result = await registerParent(values);
      if (result.outcome === 'confirm-email') {
        setBusy(false);
        setSentTo(values.email);
        return;
      }
      router.replace(afterOnboardingPath(result.payPath));
    } catch (e) {
      // Stay "busy" if a session now exists so the layout doesn't bounce away mid-retry.
      if (e instanceof ApiError) return { message: errorMessage(e), fields: fieldErrors(e) };
      setBusy(false);
      return { message: friendlyAuthError(e) };
    }
  };

  if (sentTo) {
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
            Open the link to confirm your email, then log in. We’ll finish setting up your account
            (it takes a few seconds) the first time you sign in.
          </p>
          <p className="text-sm">
            Can’t find it? Check your spam folder, or wait a minute and try again.
          </p>
          <ButtonLink href="/login" size="lg">
            Go to log in
          </ButtonLink>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      emoji="👋"
      title="Create your parent account"
      subtitle="Parents and guardians sign up here. You’ll add your student’s profile next."
      footer={
        <>
          Already have an account?{' '}
          <Link href="/login" className="font-bold text-primary hover:underline">
            Log in
          </Link>
          <span className="mt-2 block">
            Not a parent?{' '}
            <Link href="/register" className="font-bold text-primary hover:underline">
              Choose another account type
            </Link>
          </span>
        </>
      }
    >
      {appConfig.googleAuth ? (
        <div className="flex flex-col gap-5">
          <GoogleButton
            text="signup_with"
            onCredential={async ({ token, nonce }) => {
              setGoogleProblem(null);
              setBusy(true);
              try {
                const me = await signInWithGoogle(token, nonce);
                // New Google accounts give consent on /onboarding; existing ones go home.
                router.replace(
                  !me || me.onboardingRequired
                    ? '/onboarding'
                    : homeFor(selectMode(useSession.getState())),
                );
              } catch (e) {
                setBusy(false);
                throw e;
              }
            }}
            onError={(e) => setGoogleProblem(friendlyAuthError(e))}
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
        onSubmit={onSubmit}
      />
    </AuthCard>
  );
}
