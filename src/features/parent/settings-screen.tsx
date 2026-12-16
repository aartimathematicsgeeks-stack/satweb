'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { Download, LogOut, Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { z } from 'zod';
import type { ConsentType } from '@/shared/constants';
import { optionalPhoneInputSchema, updateMeSchema } from '@/shared/validation';
import { hasDialCode, splitInternational, toE164 } from '@/shared/phone';
import { usePhoneCountry } from '@/features/public/hooks';
import {
  Banner,
  Button,
  Card,
  Dialog,
  Page,
  PageHeader,
  PhoneField,
  Skeleton,
  Switch,
  TextArea,
  TextField,
} from '@/components/ui';
import { signOut } from '@/features/auth/auth';
import { errorMessage, fieldErrors } from '@/lib/api';
import { brand } from '@/lib/config';
import { useSession } from '@/store/session';
import { exportFileName, formatDate } from './format';
import {
  useConsents,
  useExportData,
  useRequestDeletion,
  useUpdateConsent,
  useUpdateMe,
} from './hooks';

function Section({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <Card as="section" aria-labelledby={id} className="flex flex-col gap-5 p-5 sm:p-6">
      <div className="flex flex-col gap-1">
        <h2 id={id} className="text-lg font-extrabold">
          {title}
        </h2>
        {description ? <p className="text-sm text-muted">{description}</p> : null}
      </div>
      {children}
    </Card>
  );
}

/** /parent/settings */
export function SettingsScreen() {
  const qc = useQueryClient();
  const router = useRouter();
  return (
    <Page width="reading">
      <PageHeader eyebrow="Settings" title="Account & privacy" />
      <ProfileSection />
      <EmailSection />
      <ConsentSection />
      <DataSection />
      <Section
        id="signout-h"
        title="Sign out"
        description="Sign out of this device. Your students’ progress is saved to your account."
      >
        <div>
          <Button
            variant="secondary"
            icon={LogOut}
            onClick={async () => {
              await signOut(qc);
              router.replace('/');
            }}
          >
            Sign out
          </Button>
        </div>
      </Section>
      <DeleteAccountSection />
    </Page>
  );
}

const detailsSchema = z.object({
  name: updateMeSchema.shape.name.unwrap(),
  phone: optionalPhoneInputSchema,
});
type DetailsForm = z.infer<typeof detailsSchema>;

/** The form's phone value: the saved number split into country and number, else empty. */
function phoneInput(e164: string | null | undefined, fallbackCountry: string) {
  const split = e164 ? splitInternational(e164, fallbackCountry) : null;
  return split
    ? { country: split.country, number: split.national }
    : { country: fallbackCountry, number: '' };
}

function ProfileSection() {
  const me = useSession((s) => s.me);
  const update = useUpdateMe();
  const [saved, setSaved] = useState(false);
  // An empty number field starts on the account's country, else the visitor's (from their IP).
  const ipCountry = usePhoneCountry();
  const account = me?.user.countryCode;
  const fallbackCountry = hasDialCode(account) ? account : (ipCountry ?? '');
  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isDirty },
    reset,
  } = useForm<DetailsForm>({
    resolver: zodResolver(detailsSchema),
    values: { name: me?.user.name ?? '', phone: phoneInput(me?.user.phone, fallbackCountry) },
  });

  const submit = handleSubmit(async ({ name, phone }) => {
    setSaved(false);
    try {
      // A cleared number removes it.
      const r = await update.mutateAsync({ name, phone: toE164(phone.country, phone.number) });
      reset({
        name: r.user.name ?? name,
        phone: phoneInput(r.user.phone, phone.country || fallbackCountry),
      });
      setSaved(true);
    } catch (e) {
      const fields = fieldErrors(e);
      if (fields.phone) setError('phone', { message: fields.phone });
      else setError('name', { message: fields.name ?? errorMessage(e) });
    }
  });

  return (
    <Section id="profile-h" title="Your details">
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <TextField
          label="Your name"
          autoComplete="name"
          {...register('name', { onChange: () => setSaved(false) })}
          error={
            errors.name ? (errors.name.message ?? 'Enter your name (2–80 characters)') : undefined
          }
        />
        <TextField
          label="Email"
          value={me?.user.email ?? ''}
          readOnly
          disabled
          hint={`To change your sign-in email, contact ${brand.supportEmail}.`}
        />
        <Controller
          control={control}
          name="phone"
          render={({ field }) => (
            <PhoneField
              label="Mobile number (optional)"
              value={field.value}
              onChange={(next) => {
                setSaved(false);
                field.onChange(next);
              }}
              onBlur={field.onBlur}
              error={errors.phone?.message}
              hint="Only used to reach you about your account. Clear it to remove it."
            />
          )}
        />
        <div className="flex items-center gap-3">
          <Button type="submit" loading={update.isPending} disabled={!isDirty}>
            Save
          </Button>
          <span aria-live="polite" className="text-sm font-semibold text-success-ink">
            {saved ? 'Saved' : ''}
          </span>
        </div>
      </form>
    </Section>
  );
}

const EMAIL_TOGGLES: {
  key: 'emailAchievements' | 'emailWeeklySummary';
  label: string;
  description: string;
}[] = [
  {
    key: 'emailAchievements',
    label: 'Badge emails',
    description:
      'A short note when one of your students earns a badge, so you can say well done. At most one email each time, even if several badges arrive together.',
  },
  {
    key: 'emailWeeklySummary',
    label: 'Weekly summary',
    description:
      'One email on Sunday evening with each student’s week: time spent, questions answered, accuracy and one suggestion for next week.',
  },
];

function EmailSection() {
  const parent = useSession((s) => s.me?.parent);
  const update = useUpdateMe();
  if (!parent) return null;
  return (
    <Section
      id="email-h"
      title="Emails"
      description="Choose which progress emails we send you. Account, security and billing emails are always sent."
    >
      <div className="flex flex-col gap-6">
        {EMAIL_TOGGLES.map((t) => (
          <Switch
            key={t.key}
            label={t.label}
            description={t.description}
            checked={parent[t.key]}
            disabled={update.isPending}
            onChange={(v) => update.mutate({ [t.key]: v })}
          />
        ))}
        <div aria-live="polite">
          {update.isError ? <Banner tone="danger">{errorMessage(update.error)}</Banner> : null}
        </div>
      </div>
    </Section>
  );
}

const TOGGLES: { type: ConsentType; label: string; description: string }[] = [
  {
    type: 'AI_FEATURES',
    label: 'AI features',
    description:
      'Lets you switch on the AI tutor for each student. We send only your student’s message, the question being studied and a short practice summary (level, target score, skill accuracy and common mistake types) to our AI provider, never names, emails or account IDs. Providers may not train on it. Turning this off stops AI features for all your students immediately.',
  },
  {
    type: 'PRODUCT_EMAILS',
    label: 'Tips and product news',
    description:
      'Occasional emails with study tips and new features. Account, security and billing emails are always sent.',
  },
];

const REQUIRED: { type: ConsentType; label: string }[] = [
  { type: 'TERMS', label: 'Terms of Service' },
  { type: 'PRIVACY', label: 'Privacy Policy' },
  { type: 'CHILD_DATA_PROCESSING', label: 'Processing your student’s study data' },
];

function ConsentSection() {
  const consents = useConsents();
  const update = useUpdateConsent();
  const granted = (t: ConsentType) => consents.data?.find((c) => c.type === t);
  return (
    <Section
      id="consent-h"
      title="Privacy choices"
      description="You’re in control. Changes take effect straight away."
    >
      {consents.isError ? (
        <Banner
          tone="danger"
          action={
            <Button size="sm" variant="secondary" onClick={() => void consents.refetch()}>
              Retry
            </Button>
          }
        >
          {errorMessage(consents.error)}
        </Banner>
      ) : !consents.data ? (
        <div role="status" aria-label="Loading" className="flex flex-col gap-3">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {TOGGLES.map((t) => (
            <Switch
              key={t.type}
              label={t.label}
              description={t.description}
              checked={!!granted(t.type)?.granted}
              disabled={update.isPending}
              onChange={(v) => update.mutate({ type: t.type, granted: v })}
            />
          ))}
          <div aria-live="polite">
            {update.isError ? <Banner tone="danger">{errorMessage(update.error)}</Banner> : null}
          </div>
          <div className="flex flex-col gap-2 border-t border-border pt-4">
            <h3 className="text-sm font-bold text-muted">Required to use the service</h3>
            <ul className="flex flex-col gap-1.5 text-sm text-ink-secondary">
              {REQUIRED.map((r) => {
                const rec = granted(r.type);
                return (
                  <li key={r.type} className="flex flex-wrap justify-between gap-2">
                    <span>{r.label}</span>
                    <span className="text-muted">
                      {rec?.granted
                        ? `Accepted ${formatDate(rec.updatedAt)} · v${rec.version}`
                        : 'Not recorded'}
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="text-xs text-muted">
              To withdraw these, delete a student’s profile or your account below.
            </p>
          </div>
        </div>
      )}
    </Section>
  );
}

function DataSection() {
  const exp = useExportData();
  const [done, setDone] = useState(false);
  const download = () => {
    setDone(false);
    exp.mutate(undefined, {
      onSuccess: (data) => {
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = exportFileName(brand.productName);
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        setDone(true);
      },
    });
  };
  return (
    <Section
      id="data-h"
      title="Download my data"
      description="A machine-readable (JSON) copy of your account, your students’ profiles and their study history."
    >
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="secondary" icon={Download} loading={exp.isPending} onClick={download}>
          Download my data
        </Button>
        <span aria-live="polite" className="text-sm">
          {exp.isError ? (
            <span className="font-semibold text-danger-ink">{errorMessage(exp.error)}</span>
          ) : done ? (
            <span className="font-semibold text-success-ink">Download started.</span>
          ) : null}
        </span>
      </div>
    </Section>
  );
}

function DeleteAccountSection() {
  const qc = useQueryClient();
  const router = useRouter();
  const del = useRequestDeletion();
  const [open, setOpen] = useState(false);
  const [confirm, setConfirm] = useState('');
  const [reason, setReason] = useState('');
  const ok = confirm === 'DELETE';

  const submit = () => {
    if (!ok) return;
    del.mutate(
      { confirm: 'DELETE', reason: reason.trim() || undefined },
      {
        onSuccess: async () => {
          setOpen(false);
          await signOut(qc);
          router.replace('/');
        },
      },
    );
  };

  return (
    <Card
      tone="danger"
      as="section"
      aria-labelledby="delete-h"
      className="flex flex-col gap-3 p-5 sm:p-6"
    >
      <h2 id="delete-h" className="text-lg font-extrabold">
        Delete account
      </h2>
      <p className="text-ink-secondary">
        Deletes your account and every student profile with all study data. Any subscription is
        canceled.
      </p>
      <div>
        <Button variant="danger" icon={Trash2} onClick={() => setOpen(true)}>
          Delete my account
        </Button>
      </div>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Delete your account?"
        actions={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" disabled={!ok} loading={del.isPending} onClick={submit}>
              Delete account
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-4 text-ink-secondary">
          <p>
            This schedules permanent deletion of your account, all student profiles, progress,
            mock-test results and achievements. You’ll be signed out straight away.
          </p>
          <p>
            Billing records are kept only as long as tax law requires. Consider downloading your
            data first.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
            className="flex flex-col gap-4"
          >
            <TextField
              label={
                <>
                  Type <strong>DELETE</strong> to confirm
                </>
              }
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              autoComplete="off"
              autoCapitalize="characters"
            />
            <TextArea
              label="Anything we could do better? (optional)"
              rows={3}
              maxLength={500}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </form>
          <div aria-live="polite">
            {del.isError ? <Banner tone="danger">{errorMessage(del.error)}</Banner> : null}
          </div>
        </div>
      </Dialog>
    </Card>
  );
}
