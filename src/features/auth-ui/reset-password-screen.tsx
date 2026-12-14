'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { passwordSchema } from '@/shared/validation';
import { Banner, Button, ButtonLink, TextField } from '@/components/ui';
import { supabase } from '@/lib/supabase';
import { homeFor, useMode, useSession } from '@/store/session';
import { AuthCard } from './auth-card';
import { friendlyAuthError } from './errors';
import { isPasswordLeaked, LEAKED_PASSWORD_MESSAGE } from './leaked-password';

const schema = z
  .object({ password: passwordSchema, confirm: z.string() })
  .refine((v) => v.password === v.confirm, {
    path: ['confirm'],
    message: 'The passwords don’t match',
  });

export function ResetPasswordScreen() {
  const session = useSession((s) => s.session);
  const mode = useMode();
  const [done, setDone] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { password: '', confirm: '' },
  });

  const submit = handleSubmit(async ({ password }) => {
    setProblem(null);
    if (await isPasswordLeaked(password)) {
      setError('password', { message: LEAKED_PASSWORD_MESSAGE });
      return;
    }
    const { error } = await supabase.auth.updateUser({ password });
    if (error) setProblem(friendlyAuthError(error));
    else setDone(true);
  });

  if (done) {
    return (
      <AuthCard emoji="✅" title="Password updated">
        <div role="status" aria-live="polite" className="flex flex-col gap-4">
          <p className="text-ink-secondary">
            Your new password is saved. Use it next time you log in.
          </p>
          <ButtonLink href={homeFor(mode)} size="lg">
            Continue
          </ButtonLink>
        </div>
      </AuthCard>
    );
  }

  if (!session) {
    return (
      <AuthCard emoji="⏳" title="This link has expired">
        <div className="flex flex-col gap-4">
          <p className="text-ink-secondary">
            Password reset links work once and only for a short time. Request a new one and open it
            on this device.
          </p>
          <ButtonLink href="/forgot-password" size="lg">
            Send a new link
          </ButtonLink>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      emoji="🔐"
      title="Choose a new password"
      subtitle={session.user.email ? <>For {session.user.email}</> : undefined}
    >
      <form onSubmit={submit} noValidate className="flex flex-col gap-5">
        <TextField
          label="New password"
          type="password"
          autoComplete="new-password"
          required
          hint="At least 10 characters, with a letter and a number."
          {...register('password')}
          error={errors.password?.message}
        />
        <TextField
          label="Confirm new password"
          type="password"
          autoComplete="new-password"
          required
          {...register('confirm')}
          error={errors.confirm?.message}
        />
        <div aria-live="polite">{problem ? <Banner tone="danger">{problem}</Banner> : null}</div>
        <Button type="submit" size="lg" fullWidth loading={isSubmitting}>
          Save new password
        </Button>
      </form>
    </AuthCard>
  );
}
