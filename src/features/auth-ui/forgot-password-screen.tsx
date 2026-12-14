'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Banner, Button, ButtonLink, TextField } from '@/components/ui';
import { appConfig } from '@/lib/config';
import { supabase } from '@/lib/supabase';
import { AuthCard } from './auth-card';
import { friendlyAuthError } from './errors';

const schema = z.object({ email: z.email('Enter a valid email address') });

export function ForgotPasswordScreen() {
  const [sent, setSent] = useState<string | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { email: '' },
  });

  const submit = handleSubmit(async ({ email }) => {
    setProblem(null);
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
      redirectTo: `${appConfig.siteUrl}/reset-password`,
    });
    if (error) setProblem(friendlyAuthError(error));
    else setSent(email);
  });

  if (sent) {
    return (
      <AuthCard emoji="📬" title="Check your inbox">
        <div role="status" aria-live="polite" className="flex flex-col gap-4 text-ink-secondary">
          <p>
            If an account exists for <strong className="text-ink">{sent}</strong>, you’ll receive a
            link to choose a new password in a minute or two. The link works once and expires after
            a short time.
          </p>
          <ButtonLink href="/login" variant="secondary">
            Back to log in
          </ButtonLink>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      emoji="🔒"
      title="Reset your password"
      subtitle="Enter the email you signed up with and we’ll send you a reset link."
      footer={
        <Link href="/login" className="font-bold text-primary hover:underline">
          Back to log in
        </Link>
      }
    >
      <form onSubmit={submit} noValidate className="flex flex-col gap-5">
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          {...register('email')}
          error={errors.email?.message}
        />
        <div aria-live="polite">{problem ? <Banner tone="danger">{problem}</Banner> : null}</div>
        <Button type="submit" size="lg" fullWidth loading={isSubmitting}>
          Send reset link
        </Button>
      </form>
    </AuthCard>
  );
}
