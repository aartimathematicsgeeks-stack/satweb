'use client';

import { ArrowLeft, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { CreateStudentInput } from '@/shared/validation';
import {
  Banner,
  Button,
  ButtonLink,
  Card,
  ConfirmDialog,
  ErrorState,
  LoadingState,
  Page,
  PageHeader,
} from '@/components/ui';
import {
  handoffGradeLevel,
  loadHandoff,
  localStore,
  markGradeUsed,
} from '@/features/assessment/handoff';
import { useCatalog } from '@/features/public/hooks';
import { ApiError, errorMessage, fieldErrors } from '@/lib/api';
import { useSession } from '@/store/session';
import { ChildForm, type ChildFormProblem } from './child-form';
import { childFormDefaults } from './child-form-logic';
import { useChild, useCreateChild, useDeleteChild, useHasConsent, useUpdateChild } from './hooks';
import { paymentsEnabled } from '@/shared/constants';

function toProblem(e: unknown): ChildFormProblem {
  return { message: errorMessage(e), fields: fieldErrors(e) };
}

function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 w-fit items-center gap-1.5 font-bold text-primary hover:underline"
    >
      <ArrowLeft className="size-4" aria-hidden /> {label}
    </Link>
  );
}

/** /parent/children/new */
export function NewChildScreen() {
  const router = useRouter();
  const catalog = useCatalog();
  const ai = useHasConsent('AI_FEATURES');
  const countryCode = useSession((s) => s.me?.user.countryCode ?? null);
  const create = useCreateChild();
  const [formKey, setFormKey] = useState(0);
  const [needsUpgrade, setNeedsUpgrade] = useState(false);
  // Class from the free assessment taken in this browser, if any (localStorage only).
  const [assessedLevel, setAssessedLevel] = useState<number | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage exists only in the browser
    setAssessedLevel(handoffGradeLevel(loadHandoff(localStore())));
  }, []);
  const assessedGradeId = catalog.data?.grades.find((g) => g.level === assessedLevel)?.id ?? null;

  const onSubmit = async (values: CreateStudentInput): Promise<ChildFormProblem | void> => {
    setNeedsUpgrade(false);
    try {
      await create.mutateAsync(values);
      markGradeUsed(localStore());
      setAssessedLevel(null);
      // Routes stay mounted when hidden; start fresh if the parent adds another child later.
      setFormKey((k) => k + 1);
      router.push('/parent');
    } catch (e) {
      if (e instanceof ApiError && e.code === 'ENTITLEMENT_REQUIRED') setNeedsUpgrade(true);
      return toProblem(e);
    }
  };

  return (
    <Page width="reading">
      <BackLink href="/parent" label="Students" />
      <PageHeader
        title="Add a student"
        subtitle="Create a learning profile. You can change any of this later."
      />
      {needsUpgrade && paymentsEnabled() ? (
        <Banner
          tone="warning"
          title="Your plan’s profile limit is reached"
          action={
            <ButtonLink href="/parent/billing" size="sm">
              See plans
            </ButtonLink>
          }
        >
          Upgrade to add more students, each with their own profile.
        </Banner>
      ) : null}
      <Card className="p-5 sm:p-8">
        {catalog.isError ? (
          <ErrorState
            error={new Error(errorMessage(catalog.error))}
            onRetry={() => void catalog.refetch()}
          />
        ) : catalog.data ? (
          <ChildForm
            key={`${formKey}:${assessedGradeId ?? ''}`}
            catalog={catalog.data}
            defaultValues={{
              ...childFormDefaults(catalog.data, null, countryCode),
              ...(assessedGradeId ? { gradeId: assessedGradeId } : {}),
            }}
            aiConsentGranted={ai.loading ? null : ai.granted}
            submitLabel="Create profile"
            onSubmit={onSubmit}
            onCancel={() => router.push('/parent')}
          />
        ) : (
          <LoadingState label="Loading programs…" />
        )}
      </Card>
    </Page>
  );
}

/** /parent/children/[id]/edit */
export function EditChildScreen({ id }: { id: string }) {
  const router = useRouter();
  const catalog = useCatalog();
  const child = useChild(id);
  const ai = useHasConsent('AI_FEATURES');
  const update = useUpdateChild(id);
  const remove = useDeleteChild(id);
  const [confirming, setConfirming] = useState(false);

  const onSubmit = async (values: CreateStudentInput): Promise<ChildFormProblem | void> => {
    try {
      await update.mutateAsync(values);
      router.push(`/parent/children/${id}`);
    } catch (e) {
      return toProblem(e);
    }
  };

  const error = catalog.error ?? child.error;
  if (error)
    return (
      <ErrorState
        error={new Error(errorMessage(error))}
        onRetry={() => void Promise.all([catalog.refetch(), child.refetch()])}
      />
    );
  if (!catalog.data || !child.data) return <LoadingState />;
  const name = child.data.displayName;

  return (
    <Page width="reading">
      <BackLink href={`/parent/children/${id}`} label={`${name}’s progress`} />
      <PageHeader title={`Edit ${name}’s profile`} />
      <Card className="p-5 sm:p-8">
        <ChildForm
          key={child.data.id}
          catalog={catalog.data}
          defaultValues={childFormDefaults(catalog.data, child.data)}
          aiConsentGranted={ai.loading ? null : ai.granted}
          submitLabel="Save changes"
          onSubmit={onSubmit}
          onCancel={() => router.push(`/parent/children/${id}`)}
        />
      </Card>

      <Card
        tone="danger"
        as="section"
        aria-labelledby="delete-title"
        className="flex flex-col gap-3 p-5 sm:p-6"
      >
        <h2 id="delete-title" className="text-lg font-extrabold">
          Delete this profile
        </h2>
        <p className="text-ink-secondary">
          Permanently removes {name}’s learning profile and all of their progress. This can’t be
          undone.
        </p>
        <div>
          <Button variant="danger" icon={Trash2} onClick={() => setConfirming(true)}>
            Delete {name}’s profile
          </Button>
        </div>
      </Card>

      <ConfirmDialog
        open={confirming}
        tone="danger"
        title={`Delete ${name}’s profile?`}
        confirmLabel="Delete permanently"
        loading={remove.isPending}
        onCancel={() => setConfirming(false)}
        onConfirm={() =>
          remove.mutate(undefined, {
            onSuccess: () => {
              setConfirming(false);
              router.replace('/parent');
            },
          })
        }
        message={
          <div className="flex flex-col gap-3">
            <p>This permanently deletes {name}’s learning profile, including:</p>
            <ul className="list-disc pl-5">
              <li>lesson progress, practice answers and mock-test results</li>
              <li>streaks, XP and achievements</li>
              <li>their AI tutor setting and preferences</li>
            </ul>
            <p>
              It’s removed from the live service straight away and from backups within 30 days. Your
              account and any other students aren’t affected.
            </p>
          </div>
        }
      >
        <div aria-live="polite">
          {remove.isError ? <Banner tone="danger">{errorMessage(remove.error)}</Banner> : null}
        </div>
      </ConfirmDialog>
    </Page>
  );
}
