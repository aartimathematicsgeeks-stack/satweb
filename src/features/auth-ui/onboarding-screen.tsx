'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { CURRENT_CONSENT_VERSION } from '@/shared/constants';
import {
  Banner,
  Button,
  Checkbox,
  ErrorState,
  LoadingState,
  PhoneField,
  Select,
  TextField,
} from '@/components/ui';
import { refreshMe, signOut } from '@/features/auth/auth';
import { useCatalog, usePhoneCountry, useSignupCountry } from '@/features/public/hooks';
import { splitInternational } from '@/shared/phone';
import { api, errorMessage, fieldErrors } from '@/lib/api';
import { useSession } from '@/store/session';
import { AuthCard } from './auth-card';
import { ConsentFields } from './consent-fields';
import { useAuthFlow } from './flow';
import { inviteTokenFor } from './invite-token';
import { afterOnboardingPath, completeOnboarding } from './register';
import { registerFormSchema } from './register-form';

const onboardingFormSchema = registerFormSchema.omit({ email: true, password: true });
type OnboardingFormValues = z.infer<typeof onboardingFormSchema>;

function metaString(meta: Record<string, unknown> | undefined, key: string): string {
  const v = meta?.[key];
  return typeof v === 'string' ? v : '';
}

/** Finishes parent onboarding, or asks for renewed consent after the legal text changes. */
export function OnboardingScreen() {
  const me = useSession((s) => s.me);
  const session = useSession((s) => s.session);
  const [retrying, setRetrying] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const onFailed = useCallback(() => setLoadError(true), []);

  if (!me) {
    if (loadError) {
      return (
        <ErrorState
          title="We couldn’t load your account"
          error={new Error('Check your connection and try again.')}
          onRetry={async () => {
            setRetrying(true);
            const r = await refreshMe();
            setRetrying(false);
            setLoadError(!r);
          }}
        />
      );
    }
    return <AccountLoader retrying={retrying} onFailed={onFailed} />;
  }
  if (me.onboardingRequired)
    return (
      <FinishProfile
        defaultName={me.user.name ?? metaString(session?.user.user_metadata, 'name')}
        defaultCountry={
          me.user.countryCode ?? metaString(session?.user.user_metadata, 'country_code')
        }
        defaultEmails={session?.user.user_metadata?.product_emails === true}
        defaultPhone={metaString(session?.user.user_metadata, 'phone')}
      />
    );
  return <RenewConsent />;
}

function AccountLoader({ retrying, onFailed }: { retrying: boolean; onFailed: () => void }) {
  useEffect(() => {
    let cancelled = false;
    void refreshMe().then((r) => {
      if (!cancelled && !r) onFailed();
    });
    return () => {
      cancelled = true;
    };
  }, [onFailed]);
  return <LoadingState label={retrying ? 'Trying again…' : 'Loading your account…'} />;
}

function FinishProfile({
  defaultName,
  defaultCountry,
  defaultEmails,
  defaultPhone,
}: {
  defaultName: string;
  defaultCountry: string;
  defaultEmails: boolean;
  /** E.164 saved at sign-up (in the Supabase user metadata), or "". */
  defaultPhone: string;
}) {
  const router = useRouter();
  const catalog = useCatalog();
  const setBusy = useAuthFlow((s) => s.setBusy);
  const [problem, setProblem] = useState<string | null>(null);
  const countries = useMemo(
    () => (catalog.data?.countries ?? []).map((c) => ({ value: c.code, label: c.name })),
    [catalog.data],
  );
  const {
    register,
    control,
    handleSubmit,
    setError,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<z.input<typeof onboardingFormSchema>, unknown, OnboardingFormValues>({
    resolver: zodResolver(onboardingFormSchema),
    defaultValues: {
      name: defaultName,
      countryCode: defaultCountry.toUpperCase(),
      phone: (() => {
        const split = defaultPhone ? splitInternational(defaultPhone) : null;
        return split
          ? { country: split.country, number: split.national }
          : { country: '', number: '' };
      })(),
      productEmails: defaultEmails,
    },
  });

  useEffect(() => () => setBusy(false), [setBusy]);

  // Google sign-ups arrive without a country: preselect the visitor's.
  const suggestedCountry = useSignupCountry(countries);
  useEffect(() => {
    if (suggestedCountry && !getValues('countryCode')) setValue('countryCode', suggestedCountry);
  }, [suggestedCountry, getValues, setValue]);

  // And the mobile number's dial code, from the visitor's IP.
  const phoneCountry = usePhoneCountry();
  useEffect(() => {
    if (phoneCountry && !getValues('phone')?.country)
      setValue('phone', { country: phoneCountry, number: getValues('phone')?.number ?? '' });
  }, [phoneCountry, getValues, setValue]);

  const submit = handleSubmit(async (values) => {
    setProblem(null);
    setBusy(true);
    try {
      const { me, payPath } = await completeOnboarding(
        values,
        inviteTokenFor(useSession.getState().session),
      );
      if (!me)
        throw new Error(
          'Your profile was saved, but we couldn’t reload your account. Refresh the page to continue.',
        );
      router.replace(afterOnboardingPath(payPath));
    } catch (e) {
      setBusy(false);
      const fields = fieldErrors(e);
      for (const [k, message] of Object.entries(fields))
        if (k === 'name' || k === 'countryCode' || k === 'phone') setError(k, { message });
      setProblem(errorMessage(e));
    }
  });

  return (
    <AuthCard
      emoji="🌱"
      title="Finish setting up your account"
      subtitle="Just a couple of details and your consent, then you can add your student."
    >
      <form onSubmit={submit} noValidate className="flex flex-col gap-5">
        <TextField
          label="Your name"
          autoComplete="name"
          required
          {...register('name')}
          error={errors.name?.message}
        />
        <Select
          label="Country"
          required
          placeholder={catalog.isPending ? 'Loading countries…' : 'Select your country'}
          disabled={!catalog.data}
          options={countries}
          {...register('countryCode')}
          error={errors.countryCode ? 'Select your country' : undefined}
        />
        <Controller
          control={control}
          name="phone"
          render={({ field }) => (
            <PhoneField
              label="Mobile number (optional)"
              value={field.value ?? { country: '', number: '' }}
              onChange={field.onChange}
              onBlur={field.onBlur}
              error={errors.phone?.message}
              hint="Only used to reach you about your account."
            />
          )}
        />
        {catalog.isError ? (
          <Banner
            tone="warning"
            title="We couldn’t load the country list"
            action={
              <Button size="sm" variant="secondary" onClick={() => void catalog.refetch()}>
                Retry
              </Button>
            }
          >
            Check your connection and try again.
          </Banner>
        ) : null}
        <ConsentFields control={control} errors={errors} />
        <div aria-live="polite">{problem ? <Banner tone="danger">{problem}</Banner> : null}</div>
        <Button type="submit" size="lg" fullWidth loading={isSubmitting}>
          Continue
        </Button>
        <SignOutLink />
      </form>
    </AuthCard>
  );
}

function RenewConsent() {
  const router = useRouter();
  const setMe = useSession((s) => s.setMe);
  const [accepted, setAccepted] = useState(false);
  const [touched, setTouched] = useState(false);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  const renew = async () => {
    setTouched(true);
    if (!accepted) return;
    setBusy(true);
    setProblem(null);
    try {
      setMe(await api.account.renewConsents());
      router.replace('/parent');
    } catch (e) {
      setProblem(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthCard
      emoji="📄"
      title="We’ve updated our terms"
      subtitle={`Please review the updated Terms of Service and Privacy Policy (version ${CURRENT_CONSENT_VERSION}) to keep using your account.`}
    >
      <div className="flex flex-col gap-5">
        <ul className="flex flex-col gap-2 text-ink-secondary">
          <li>
            <Link href="/terms" target="_blank" className="font-bold text-primary hover:underline">
              Read the Terms of Service
            </Link>
          </li>
          <li>
            <Link
              href="/privacy"
              target="_blank"
              className="font-bold text-primary hover:underline"
            >
              Read the Privacy Policy
            </Link>
          </li>
        </ul>
        <Checkbox
          checked={accepted}
          onChange={setAccepted}
          error={touched && !accepted ? 'Please accept the updated terms to continue' : undefined}
          label="I accept the updated Terms of Service and Privacy Policy, and continue to consent to my student’s study data being processed."
        />
        <p className="text-sm text-muted">
          Your choices for AI features and product emails stay as they are. You can change them in
          Settings.
        </p>
        <div aria-live="polite">{problem ? <Banner tone="danger">{problem}</Banner> : null}</div>
        <Button size="lg" fullWidth loading={busy} onClick={renew}>
          Accept and continue
        </Button>
        <SignOutLink />
      </div>
    </AuthCard>
  );
}

function SignOutLink() {
  const qc = useQueryClient();
  const router = useRouter();
  return (
    <button
      type="button"
      className="mx-auto min-h-11 cursor-pointer text-sm font-bold text-muted hover:text-ink"
      onClick={async () => {
        await signOut(qc);
        router.replace('/');
      }}
    >
      Not now, sign out
    </button>
  );
}
