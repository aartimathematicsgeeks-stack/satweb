'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { loginFormSchema, type LoginForm } from '@/shared/validation';
import { Banner, Button, TextField } from '@/components/ui';
import { signIn, signInWithGoogle } from '@/features/auth/auth';
import { appConfig, brand } from '@/lib/config';
import { selectMode, useSession } from '@/store/session';
import { AuthCard } from './auth-card';
import { friendlyAuthError } from './errors';
import { useAuthFlow } from './flow';
import { GoogleButton, OrDivider } from './google-button';
import { linkNotice, type LinkNotice } from './link-notice';
import { authRedirect } from './redirect';

/**
 * One log-in for parents and SATGenius staff (admins, content team). Students never log in with an
 * email or password: a parent opens their student's study profile from the parent dashboard.
 */
export function LoginScreen() {
  const [notice] = useState<LinkNotice | null>(() =>
    typeof window === 'undefined' ? null : linkNotice(window.location.search, window.location.hash),
  );
  return <LoginForm notice={notice} />;
}

function LoginForm({ notice }: { notice: LinkNotice | null }) {
  const router = useRouter();
  const setBusy = useAuthFlow((s) => s.setBusy);
  const [problem, setProblem] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: { email: '', password: '' },
  });

  useEffect(() => () => setBusy(false), [setBusy]);

  const goHome = () => {
    const state = useSession.getState();
    const mode = selectMode(state);
    router.replace(
      authRedirect({
        mode,
        pathname: '/login',
        consentRenewalRequired: !!state.me?.consentRenewalRequired,
        busy: false,
      }) ?? '/',
    );
  };

  const submit = handleSubmit(async ({ email, password }) => {
    setProblem(null);
    setBusy(true);
    try {
      await signIn(email, password);
      goHome();
    } catch (e) {
      setBusy(false);
      setProblem(friendlyAuthError(e));
    }
  });

  return (
    <AuthCard
      emoji="🔑"
      title="Welcome back"
      subtitle={`Log in to your ${brand.productName} account.`}
      footer={
        <>
          New here?{' '}
          <Link href="/register/parent" className="font-bold text-primary hover:underline">
            Create a free parent account
          </Link>
        </>
      }
    >
      <form onSubmit={submit} noValidate className="flex flex-col gap-5">
        {notice && !problem ? (
          <div role="status">
            <Banner tone={notice.tone}>{notice.message}</Banner>
          </div>
        ) : null}
        {appConfig.googleAuth ? (
          <>
            <GoogleButton
              onCredential={async ({ token, nonce }) => {
                setProblem(null);
                setBusy(true);
                try {
                  await signInWithGoogle(token, nonce);
                  goHome();
                } catch (e) {
                  setBusy(false);
                  throw e;
                }
              }}
              onError={(e) => setProblem(friendlyAuthError(e))}
            />
            <OrDivider />
          </>
        ) : null}
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          {...register('email')}
          error={errors.email ? 'Enter a valid email address' : undefined}
        />
        <TextField
          label="Password"
          type="password"
          autoComplete="current-password"
          required
          {...register('password')}
          error={errors.password?.message}
        />
        <div className="-mt-2 flex justify-end">
          <Link
            href="/forgot-password"
            className="inline-flex min-h-11 items-center text-sm font-bold text-primary hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        <div aria-live="polite">{problem ? <Banner tone="danger">{problem}</Banner> : null}</div>
        <Button type="submit" size="lg" fullWidth loading={isSubmitting}>
          Log in
        </Button>
        <p className="text-center text-sm text-muted">
          Students don’t need their own login. Open their study profile from your dashboard.
        </p>
      </form>
    </AuthCard>
  );
}
