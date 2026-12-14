'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Controller, useForm, useWatch, type FieldError } from 'react-hook-form';
import type { z } from 'zod';
import { AVATARS, LEARNING_INTERESTS } from '@/shared/constants';
import type { CatalogResponse } from '@/shared/types';
import { createStudentSchema, type CreateStudentInput } from '@/shared/validation';
import {
  AVATAR_EMOJI,
  Banner,
  Button,
  ChipGroup,
  Select,
  Switch,
  TextField,
} from '@/components/ui';
import { cn } from '@/lib/cn';
import {
  curriculaFor,
  DAILY_GOAL_OPTIONS,
  examinationsFor,
  gradeOptionLabel,
  pruneSelections,
  type ChildFormDefaults,
} from './child-form-logic';
import { TARGET_SCORES } from '@/shared/sat';
import { INTEREST_LABELS } from './format';
import { PracticeLevelPicker } from './practice-level';

export interface ChildFormProblem {
  message?: string;
  fields?: Record<string, string>;
}

export interface ChildFormProps {
  catalog: CatalogResponse;
  defaultValues: ChildFormDefaults;
  /** Whether the parent has granted the AI-features consent (null while unknown). */
  aiConsentGranted: boolean | null;
  submitLabel: string;
  onSubmit: (values: CreateStudentInput) => Promise<ChildFormProblem | void>;
  onCancel?: () => void;
}

type FormInput = z.input<typeof createStudentSchema>;
const FIELD_KEYS = Object.keys(createStudentSchema.shape) as (keyof FormInput)[];

/** Server-reported errors keep their own wording; client validation uses friendly fallbacks. */
function fieldMessage(error: FieldError | undefined, fallback: string): string | undefined {
  if (!error) return undefined;
  return error.type === 'server' && error.message ? error.message : fallback;
}

/** Create/edit a student's study profile. Presentational: the screen wires the API. */
export function ChildForm({
  catalog,
  defaultValues,
  aiConsentGranted,
  submitLabel,
  onSubmit,
  onCancel,
}: ChildFormProps) {
  const [problem, setProblem] = useState<string | null>(null);
  const {
    register,
    control,
    handleSubmit,
    setValue,
    getValues,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormInput, unknown, CreateStudentInput>({
    resolver: zodResolver(createStudentSchema),
    defaultValues,
  });

  const [countryId, gradeId, aiTutorEnabled] = useWatch({
    control,
    name: ['countryId', 'gradeId', 'aiTutorEnabled'],
  });
  const country = catalog.countries.find((c) => c.id === countryId);
  const curricula = useMemo(() => curriculaFor(catalog, countryId), [catalog, countryId]);
  const exams = useMemo(
    () => examinationsFor(catalog, countryId, gradeId),
    [catalog, countryId, gradeId],
  );

  // Keep curriculum and examinations consistent with the chosen country and program.
  useEffect(() => {
    const v = getValues();
    const next = pruneSelections(catalog, {
      countryId: v.countryId ?? '',
      gradeId: v.gradeId ?? '',
      curriculumId: v.curriculumId ?? '',
      examinationIds: v.examinationIds ?? [],
    });
    if (next.curriculumId !== v.curriculumId) setValue('curriculumId', next.curriculumId);
    if (next.examinationIds.length !== (v.examinationIds ?? []).length)
      setValue('examinationIds', next.examinationIds);
  }, [catalog, countryId, gradeId, getValues, setValue]);

  const goalOptions = useMemo(() => {
    const set = new Set<number>([...DAILY_GOAL_OPTIONS, defaultValues.dailyGoalMinutes]);
    return [...set].sort((a, b) => a - b).map((m) => ({ value: String(m), label: `${m} min` }));
  }, [defaultValues.dailyGoalMinutes]);

  const submit = handleSubmit(async (values) => {
    setProblem(null);
    const result = await onSubmit(values);
    if (!result) return;
    for (const [path, message] of Object.entries(result.fields ?? {})) {
      const key = path.split('.')[0] as keyof FormInput;
      if (FIELD_KEYS.includes(key)) setError(key, { type: 'server', message });
    }
    if (result.message) setProblem(result.message);
  });

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-8">
      <Banner tone="info" title="We keep this to the minimum">
        Use a nickname or first name only. We never ask for your student’s full name, birthday,
        photo or contact details.
      </Banner>

      <fieldset className="flex flex-col gap-5">
        <legend className="mb-3 text-lg font-extrabold">About your student</legend>
        <TextField
          label="Nickname"
          autoComplete="off"
          maxLength={40}
          required
          hint="Shown to your student in the app."
          {...register('displayName')}
          error={fieldMessage(errors.displayName, 'Enter a nickname (up to 40 characters)')}
        />
        <Controller
          control={control}
          name="avatar"
          render={({ field }) => (
            <div className="flex flex-col gap-2">
              <span
                id="avatar-label"
                className="text-[13px] font-bold tracking-wide text-ink-secondary"
              >
                Avatar
              </span>
              <div
                role="radiogroup"
                aria-labelledby="avatar-label"
                className="grid grid-cols-5 gap-2 sm:max-w-md"
              >
                {AVATARS.map((a) => {
                  const on = field.value === a;
                  return (
                    <button
                      key={a}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      aria-label={a}
                      onClick={() => field.onChange(a)}
                      className={cn(
                        'flex aspect-square min-h-12 cursor-pointer items-center justify-center rounded-2xl border-2 text-3xl transition-colors',
                        on
                          ? 'border-primary bg-primary-soft'
                          : 'border-border bg-surface hover:border-border-strong',
                      )}
                    >
                      <span aria-hidden>{AVATAR_EMOJI[a]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        />
      </fieldset>

      <fieldset className="flex flex-col gap-5">
        <legend className="mb-3 text-lg font-extrabold">Study plan</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Select
            label="Country"
            required
            placeholder="Select a country"
            options={catalog.countries.map((c) => ({ value: c.id, label: c.name }))}
            {...register('countryId')}
            error={fieldMessage(errors.countryId, 'Choose a country')}
          />
          <Select
            label="Curriculum"
            required
            disabled={!countryId}
            placeholder={
              countryId
                ? curricula.length
                  ? 'Select a curriculum'
                  : 'No curricula for this country yet'
                : 'Choose a country first'
            }
            options={curricula.map((c) => ({ value: c.id, label: c.name }))}
            {...register('curriculumId')}
            error={fieldMessage(errors.curriculumId, 'Choose a curriculum')}
          />
          <Select
            label="Program"
            required
            placeholder="Select a program"
            options={catalog.grades.map((g) => ({
              value: g.id,
              label: gradeOptionLabel(g, country),
            }))}
            {...register('gradeId')}
            error={fieldMessage(errors.gradeId, 'Choose a program')}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Select
            label="Target SAT score (optional)"
            placeholder="Not sure yet"
            options={TARGET_SCORES.map((n) => ({ value: String(n), label: String(n) }))}
            {...register('targetScore', {
              setValueAs: (v: unknown) =>
                v === '' || v === null || v === undefined ? null : Number(v),
            })}
            hint="You can change this any time."
            error={errors.targetScore?.message}
          />
          <TextField
            label="Test date (optional)"
            type="date"
            {...register('testDate', {
              setValueAs: (v: unknown) => (typeof v === 'string' && v ? v : null),
            })}
            hint="We count down to it on the dashboard."
            error={errors.testDate?.message}
          />
        </div>
        {exams.length === 0 ? null : (
          <Controller
            control={control}
            name="examinationIds"
            render={({ field }) => (
              <div className="flex flex-col gap-2">
                <span className="text-[13px] font-bold tracking-wide text-ink-secondary">
                  Target examinations (optional)
                </span>
                {!countryId || !gradeId ? (
                  <p className="text-sm text-muted">
                    Choose a country and {(country?.gradeLabel ?? 'program').toLowerCase()} to see
                    matching examinations.
                  </p>
                ) : exams.length === 0 ? (
                  <p className="text-sm text-muted">
                    No examinations are listed for this{' '}
                    {(country?.gradeLabel ?? 'program').toLowerCase()} yet. You can add them later.
                  </p>
                ) : (
                  <ChipGroup
                    label="Target examinations"
                    multiple
                    options={exams.map((e) => ({
                      value: e.id,
                      label: `${e.name} · ${e.providerName}`,
                    }))}
                    value={field.value ?? []}
                    onChange={(v) => field.onChange(v)}
                  />
                )}
                <p className="text-xs text-muted">
                  We’re independent of all examination organizers; this only tailors practice and
                  mock tests.
                </p>
              </div>
            )}
          />
        )}
        <Controller
          control={control}
          name="interests"
          render={({ field }) => (
            <div className="flex flex-col gap-2">
              <span className="text-[13px] font-bold tracking-wide text-ink-secondary">
                Interests (optional)
              </span>
              <ChipGroup
                label="Interests"
                multiple
                options={LEARNING_INTERESTS.map((i) => ({
                  value: i,
                  label: INTEREST_LABELS[i]
                    ? `${INTEREST_LABELS[i].emoji} ${INTEREST_LABELS[i].label}`
                    : i,
                }))}
                value={field.value ?? []}
                onChange={(v) => field.onChange(v)}
              />
              <p className="text-xs text-muted">Used to pick friendlier examples in lessons.</p>
            </div>
          )}
        />
        <Controller
          control={control}
          name="dailyGoalMinutes"
          render={({ field }) => (
            <div className="flex flex-col gap-2">
              <span className="text-[13px] font-bold tracking-wide text-ink-secondary">
                Daily goal
              </span>
              <ChipGroup
                label="Daily goal"
                options={goalOptions}
                value={String(field.value ?? 20)}
                onChange={(v) => field.onChange(Number(v))}
              />
              <p className="text-xs text-muted">
                Short daily sessions beat long weekend ones. 20–30 minutes a day suits most
                students.
              </p>
            </div>
          )}
        />
        <Controller
          control={control}
          name="practiceLevel"
          render={({ field }) => (
            <div className="flex flex-col gap-2">
              <span className="text-[13px] font-bold tracking-wide text-ink-secondary">
                Practice level
              </span>
              <PracticeLevelPicker value={field.value ?? 'STANDARD'} onChange={field.onChange} />
              <p className="text-xs text-muted">
                You can change this any time from your student’s progress page.
              </p>
            </div>
          )}
        />
      </fieldset>

      <fieldset className="flex flex-col gap-4">
        <legend className="mb-3 text-lg font-extrabold">Lesson videos</legend>
        <Controller
          control={control}
          name="lessonVideosEnabled"
          render={({ field }) => (
            <Switch
              label="Show lesson videos"
              description="A short video of each chapter on its page, played only when your student presses play. Turn it off if you would rather your student only reads."
              checked={!!field.value}
              onChange={field.onChange}
            />
          )}
        />
      </fieldset>

      <fieldset className="flex flex-col gap-4">
        <legend className="mb-3 text-lg font-extrabold">AI tutor</legend>
        <Controller
          control={control}
          name="aiTutorEnabled"
          render={({ field }) => (
            <Switch
              label="Allow the AI tutor"
              description="Step-by-step hints and explanations when your student asks for help. It guides rather than giving answers, and can occasionally be wrong."
              checked={!!field.value}
              onChange={field.onChange}
            />
          )}
        />
        {aiTutorEnabled && aiConsentGranted === false ? (
          <Banner tone="warning" title="AI features are switched off for your account">
            The AI tutor only works after you allow AI features in{' '}
            <Link href="/parent/settings" className="font-bold text-primary hover:underline">
              Settings
            </Link>
            . Until then it stays off for your student.
          </Banner>
        ) : (
          <p className="flex items-start gap-2 text-sm text-muted">
            <ShieldCheck className="mt-0.5 size-4 shrink-0" aria-hidden />
            Needs your “AI features” consent in Settings. We send only the question and your
            student’s message, never names or contact details.
          </p>
        )}
      </fieldset>

      <div aria-live="polite">{problem ? <Banner tone="danger">{problem}</Banner> : null}</div>
      <div className="flex flex-wrap gap-3">
        <Button type="submit" size="lg" loading={isSubmitting}>
          {submitLabel}
        </Button>
        {onCancel ? (
          <Button variant="secondary" size="lg" onClick={onCancel}>
            Cancel
          </Button>
        ) : null}
      </div>
    </form>
  );
}
