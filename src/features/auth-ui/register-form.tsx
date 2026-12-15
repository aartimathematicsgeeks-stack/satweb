'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import { parentRegistrationFormSchema } from '@/shared/validation';
import { Banner, Button, PhoneField, Select, TextField, type SelectOption } from '@/components/ui';
import { hasDialCode } from '@/shared/phone';
import { ConsentFields } from './consent-fields';
import { isPasswordLeaked, LEAKED_PASSWORD_MESSAGE } from './leaked-password';

export const registerFormSchema = parentRegistrationFormSchema.extend({
  productEmails: z.boolean(),
});
export type RegisterFormValues = z.infer<typeof registerFormSchema>;

/** Outcome a submit handler can report back (field-level and form-level errors). */
export interface SubmitProblem {
  message?: string;
  fields?: Record<string, string>;
}

export interface RegisterFormProps {
  countries: SelectOption[];
  countriesStatus: 'loading' | 'error' | 'ready';
  onRetryCountries?: () => void;
  defaultCountry?: string;
  /** Dial-code country for the mobile number (the visitor's, from their IP). Else `defaultCountry`. */
  defaultPhoneCountry?: string;
  /** The address an invitation was sent to: shown read-only and always submitted. */
  fixedEmail?: string;
  /** Pre-fills "Your name" (e.g. the name on an invitation). */
  defaultName?: string;
  onSubmit: (values: RegisterFormValues) => Promise<SubmitProblem | void>;
}

/** Parent registration form (presentational; the screen wires Supabase + onboarding). */
export function RegisterForm({
  countries,
  countriesStatus,
  onRetryCountries,
  defaultCountry,
  defaultPhoneCountry,
  fixedEmail,
  defaultName,
  onSubmit,
}: RegisterFormProps) {
  const phoneCountry =
    defaultPhoneCountry ?? (hasDialCode(defaultCountry) ? defaultCountry : undefined);
  const [problem, setProblem] = useState<string | null>(null);
  const {
    register,
    control,
    handleSubmit,
    setError,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<z.input<typeof registerFormSchema>, unknown, RegisterFormValues>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      name: defaultName ?? '',
      email: fixedEmail ?? '',
      password: '',
      countryCode: defaultCountry ?? '',
      phone: { country: phoneCountry ?? '', number: '' },
      productEmails: false,
    },
  });

  // The country list loads asynchronously; preselect the default once it's known.
  useEffect(() => {
    if (defaultCountry && !getValues('countryCode')) setValue('countryCode', defaultCountry);
  }, [defaultCountry, getValues, setValue]);

  // Same for the dial code, which comes from the visitor's IP.
  useEffect(() => {
    if (phoneCountry && !getValues('phone')?.country)
      setValue('phone', { country: phoneCountry, number: getValues('phone')?.number ?? '' });
  }, [phoneCountry, getValues, setValue]);

  const submit = handleSubmit(async (values) => {
    setProblem(null);
    if (await isPasswordLeaked(values.password)) {
      setError('password', { message: LEAKED_PASSWORD_MESSAGE });
      return;
    }
    const result = await onSubmit(fixedEmail ? { ...values, email: fixedEmail } : values);
    if (!result) return;
    for (const [path, message] of Object.entries(result.fields ?? {})) {
      if (path in registerFormSchema.shape) setError(path as keyof RegisterFormValues, { message });
    }
    if (result.message) setProblem(result.message);
  });

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-5">
      <TextField
        label="Your name"
        autoComplete="name"
        required
        {...register('name')}
        error={errors.name?.message}
      />
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        inputMode="email"
        required
        readOnly={!!fixedEmail}
        className={fixedEmail ? 'bg-background text-ink-secondary' : undefined}
        hint={fixedEmail ? 'The address your invitation was sent to.' : undefined}
        {...register('email')}
        error={errors.email?.message}
      />
      <TextField
        label="Password"
        type="password"
        autoComplete="new-password"
        required
        hint="At least 10 characters, with a letter and a number."
        {...register('password')}
        error={errors.password?.message}
      />
      <Select
        label="Country"
        required
        placeholder={countriesStatus === 'loading' ? 'Loading countries…' : 'Select your country'}
        disabled={countriesStatus !== 'ready'}
        options={countries}
        {...register('countryCode')}
        error={errors.countryCode ? 'Select your country' : undefined}
        hint={countriesStatus === 'ready' ? 'Used for local pricing.' : undefined}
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
      {countriesStatus === 'error' ? (
        <Banner
          tone="warning"
          title="We couldn’t load the country list"
          action={
            onRetryCountries ? (
              <Button size="sm" variant="secondary" onClick={onRetryCountries}>
                Retry
              </Button>
            ) : undefined
          }
        >
          Check your connection and try again.
        </Banner>
      ) : null}
      <ConsentFields control={control} errors={errors} />
      <div aria-live="polite">{problem ? <Banner tone="danger">{problem}</Banner> : null}</div>
      <Button type="submit" size="lg" fullWidth loading={isSubmitting}>
        Create account
      </Button>
    </form>
  );
}
