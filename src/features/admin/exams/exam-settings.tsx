'use client';

import type { AdminExamTemplateDetail } from '@/shared/types';
import { examTemplateInputSchema, type ExamTemplateInput } from '@/shared/validation';
import { Select, Switch, TextArea, TextField } from '@/components/ui';
import { useCatalog } from '../hooks/use-academics';

export interface ExamSettingsForm {
  title: string;
  description: string;
  instructions: string;
  examinationId: string;
  gradeId: string;
  durationMinutes: string;
  pausePolicy: 'NONE' | 'ALLOW_PAUSE';
  maxPauses: string;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
  maxAttempts: string;
  isFree: boolean;
}
export type ExamSettingsErrors = Partial<Record<keyof ExamSettingsForm, string>>;

export function emptyExamSettings(): ExamSettingsForm {
  return {
    title: '',
    description: '',
    instructions: '',
    examinationId: '',
    gradeId: '',
    durationMinutes: '60',
    pausePolicy: 'NONE',
    maxPauses: '0',
    shuffleQuestions: true,
    shuffleOptions: false,
    maxAttempts: '',
    isFree: false,
  };
}

export function examSettingsFromDetail(d: AdminExamTemplateDetail): ExamSettingsForm {
  return {
    title: d.title,
    description: d.description ?? '',
    instructions: d.instructions ?? '',
    examinationId: d.examinationId ?? '',
    gradeId: d.gradeId,
    durationMinutes: String(d.durationMinutes),
    pausePolicy: d.pausePolicy,
    maxPauses: String(d.maxPauses),
    shuffleQuestions: d.shuffleQuestions,
    shuffleOptions: d.shuffleOptions,
    maxAttempts: d.maxAttempts === null ? '' : String(d.maxAttempts),
    isFree: d.isFree,
  };
}

const num = (s: string) => (s.trim() === '' ? Number.NaN : Number(s));

export function examSettingsPayload(f: ExamSettingsForm) {
  return {
    title: f.title,
    description: f.description.trim() ? f.description.trim() : null,
    instructions: f.instructions.trim() ? f.instructions.trim() : null,
    examinationId: f.examinationId || null,
    gradeId: f.gradeId,
    durationMinutes: num(f.durationMinutes),
    pausePolicy: f.pausePolicy,
    maxPauses: f.pausePolicy === 'ALLOW_PAUSE' ? num(f.maxPauses) : 0,
    shuffleQuestions: f.shuffleQuestions,
    shuffleOptions: f.shuffleOptions,
    maxAttempts: f.maxAttempts.trim() ? num(f.maxAttempts) : null,
    isFree: f.isFree,
  };
}

export function validateExamSettings(f: ExamSettingsForm): {
  data: ExamTemplateInput | null;
  errors: ExamSettingsErrors;
} {
  const parsed = examTemplateInputSchema.safeParse(examSettingsPayload(f));
  if (parsed.success) return { data: parsed.data, errors: {} };
  const errors: ExamSettingsErrors = {};
  for (const issue of parsed.error.issues) {
    const key = String(issue.path[0]) as keyof ExamSettingsForm;
    if (errors[key]) continue;
    let msg = issue.message;
    if (key === 'gradeId') msg = 'Choose a grade';
    else if (/expected number|NaN/i.test(msg)) msg = 'Enter a whole number';
    errors[key] = msg;
  }
  return { data: null, errors };
}

export function ExamSettingsFields({
  value,
  onChange,
  errors,
}: {
  value: ExamSettingsForm;
  onChange: (v: ExamSettingsForm) => void;
  errors: ExamSettingsErrors;
}) {
  const catalog = useCatalog();
  const set = <K extends keyof ExamSettingsForm>(k: K, v: ExamSettingsForm[K]) =>
    onChange({ ...value, [k]: v });
  const grades = (catalog.data?.grades ?? [])
    .slice()
    .sort((a, b) => a.level - b.level)
    .map((g) => ({ value: g.id, label: g.name }));
  const exams = (catalog.data?.examinations ?? [])
    .filter(
      (e) =>
        !value.gradeId ||
        !e.gradeIds.length ||
        e.gradeIds.includes(value.gradeId) ||
        e.id === value.examinationId,
    )
    .map((e) => ({ value: e.id, label: `${e.name} (${e.code}) · ${e.providerName}` }));
  return (
    <div className="flex flex-col gap-4">
      <TextField
        label="Title"
        required
        value={value.title}
        maxLength={160}
        error={errors.title}
        onChange={(e) => set('title', e.target.value)}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Select
          label="Grade"
          required
          placeholder={catalog.isLoading ? 'Loading…' : 'Choose grade'}
          options={grades}
          value={value.gradeId}
          error={errors.gradeId}
          onChange={(e) => set('gradeId', e.target.value)}
        />
        <Select
          label="Examination"
          placeholder="Not tied to an examination"
          options={exams}
          value={value.examinationId}
          error={errors.examinationId}
          onChange={(e) => set('examinationId', e.target.value)}
        />
      </div>
      <TextArea
        label="Description"
        rows={2}
        maxLength={4000}
        value={value.description}
        error={errors.description}
        onChange={(e) => set('description', e.target.value)}
        hint="Shown on the mock test card."
      />
      <TextArea
        label="Instructions"
        rows={3}
        maxLength={4000}
        value={value.instructions}
        error={errors.instructions}
        onChange={(e) => set('instructions', e.target.value)}
        hint="Shown before the student starts."
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <TextField
          label="Duration (minutes)"
          type="number"
          min={1}
          max={600}
          required
          value={value.durationMinutes}
          error={errors.durationMinutes}
          onChange={(e) => set('durationMinutes', e.target.value)}
        />
        <TextField
          label="Max attempts"
          type="number"
          min={1}
          max={100}
          value={value.maxAttempts}
          error={errors.maxAttempts}
          onChange={(e) => set('maxAttempts', e.target.value)}
          hint="Empty = unlimited"
        />
        <Select
          label="Pausing"
          options={[
            { value: 'NONE', label: 'No pausing (timer keeps running)' },
            { value: 'ALLOW_PAUSE', label: 'Allow pausing' },
          ]}
          value={value.pausePolicy}
          onChange={(e) =>
            set('pausePolicy', e.target.value === 'ALLOW_PAUSE' ? 'ALLOW_PAUSE' : 'NONE')
          }
        />
      </div>
      {value.pausePolicy === 'ALLOW_PAUSE' ? (
        <TextField
          label="Maximum pauses"
          type="number"
          min={0}
          max={20}
          value={value.maxPauses}
          error={errors.maxPauses}
          onChange={(e) => set('maxPauses', e.target.value)}
        />
      ) : null}
      <div className="flex flex-col gap-4 rounded-field bg-surface-muted/50 p-4">
        <Switch
          label="Shuffle questions"
          description="Each attempt gets a different question order."
          checked={value.shuffleQuestions}
          onChange={(v) => set('shuffleQuestions', v)}
        />
        <Switch
          label="Shuffle options"
          description="Randomise answer option order for choice questions."
          checked={value.shuffleOptions}
          onChange={(v) => set('shuffleOptions', v)}
        />
        <Switch
          label="Free mock test"
          description="Available on the free tier."
          checked={value.isFree}
          onChange={(v) => set('isFree', v)}
        />
      </div>
    </div>
  );
}
