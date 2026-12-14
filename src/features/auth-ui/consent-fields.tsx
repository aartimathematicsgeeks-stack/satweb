'use client';

import Link from 'next/link';
import {
  Controller,
  type Control,
  type FieldErrors,
  type FieldValues,
  type Path,
} from 'react-hook-form';
import { Checkbox } from '@/components/ui';

export interface ConsentShape {
  acceptTerms: true;
  acceptPrivacy: true;
  acceptChildDataProcessing: true;
  productEmails: boolean;
}

const linkClass = 'font-bold text-primary underline-offset-2 hover:underline';

/** The three required consents (each explicit, never pre-ticked) plus optional product emails. */
export function ConsentFields<T extends FieldValues & ConsentShape, TOut extends FieldValues>({
  control,
  errors,
}: {
  control: Control<T, unknown, TOut>;
  errors: FieldErrors<T>;
}) {
  const msg = (k: keyof ConsentShape) => {
    const e = errors[k as Path<T>];
    return typeof e?.message === 'string' ? e.message : undefined;
  };
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-2 text-[13px] font-bold tracking-wide text-ink-secondary">
        Your consent
      </legend>
      <Controller
        control={control}
        name={'acceptTerms' as Path<T>}
        render={({ field }) => (
          <Checkbox
            checked={!!field.value}
            onChange={field.onChange}
            error={msg('acceptTerms')}
            label={
              <>
                I agree to the{' '}
                <Link href="/terms" target="_blank" className={linkClass}>
                  Terms of Service
                </Link>
                .
              </>
            }
          />
        )}
      />
      <Controller
        control={control}
        name={'acceptPrivacy' as Path<T>}
        render={({ field }) => (
          <Checkbox
            checked={!!field.value}
            onChange={field.onChange}
            error={msg('acceptPrivacy')}
            label={
              <>
                I have read the{' '}
                <Link href="/privacy" target="_blank" className={linkClass}>
                  Privacy Policy
                </Link>
                .
              </>
            }
          />
        )}
      />
      <Controller
        control={control}
        name={'acceptChildDataProcessing' as Path<T>}
        render={({ field }) => (
          <Checkbox
            checked={!!field.value}
            onChange={field.onChange}
            error={msg('acceptChildDataProcessing')}
            label="I am the parent or legal guardian, and I consent to my student’s study data (nickname, test goals and answers) being processed to provide lessons, practice and progress reports."
          />
        )}
      />
      <Controller
        control={control}
        name={'productEmails' as Path<T>}
        render={({ field }) => (
          <Checkbox
            checked={!!field.value}
            onChange={field.onChange}
            label="Optional: send me occasional tips and product news. You can unsubscribe any time."
          />
        )}
      />
    </fieldset>
  );
}
