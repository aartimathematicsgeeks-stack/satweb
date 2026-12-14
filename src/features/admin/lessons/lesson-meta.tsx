'use client';

import type { AdminLessonDetail } from '@/shared/types';
import { lessonInputSchema, type LessonInput } from '@/shared/validation';
import { TextArea, TextField } from '@/components/ui';
import { AcademicPicker, emptyAcademic, type AcademicValue } from '../components/academic-picker';
import { StringListEditor } from './string-list-editor';

export interface LessonMetaForm {
  academic: AcademicValue;
  title: string;
  summary: string;
  objectives: string[];
  estimatedMinutes: string;
  order: string;
}
export type LessonMetaErrors = Partial<
  Record<
    'chapterId' | 'topicId' | 'title' | 'summary' | 'objectives' | 'estimatedMinutes' | 'order',
    string
  >
>;

export function emptyLessonMeta(): LessonMetaForm {
  return {
    academic: emptyAcademic(),
    title: '',
    summary: '',
    objectives: [],
    estimatedMinutes: '10',
    order: '0',
  };
}

export function lessonMetaFromDetail(d: AdminLessonDetail): LessonMetaForm {
  return {
    academic: {
      gradeId: d.grade.id,
      subjectId: d.subject.id,
      chapterId: d.chapterId,
      topicId: d.topicId ?? '',
      conceptId: '',
    },
    title: d.title,
    summary: d.summary ?? '',
    objectives: [...d.objectives],
    estimatedMinutes: String(d.estimatedMinutes),
    order: String(d.order),
  };
}

const num = (s: string) => (s.trim() === '' ? Number.NaN : Number(s));

/** Raw (unvalidated) payload for create/update. */
export function lessonMetaPayload(f: LessonMetaForm) {
  return {
    chapterId: f.academic.chapterId,
    topicId: f.academic.topicId || null,
    title: f.title,
    summary: f.summary.trim() ? f.summary.trim() : null,
    objectives: f.objectives.map((o) => o.trim()).filter(Boolean),
    estimatedMinutes: num(f.estimatedMinutes),
    order: num(f.order),
  };
}

export function validateLessonMeta(f: LessonMetaForm): {
  data: LessonInput | null;
  errors: LessonMetaErrors;
} {
  const parsed = lessonInputSchema.safeParse(lessonMetaPayload(f));
  if (parsed.success) return { data: parsed.data, errors: {} };
  const errors: LessonMetaErrors = {};
  for (const issue of parsed.error.issues) {
    const key = String(issue.path[0]) as keyof LessonMetaErrors;
    if (errors[key]) continue;
    let msg = issue.message;
    if (key === 'chapterId') msg = 'Choose a chapter';
    else if (/expected number|NaN/i.test(msg)) msg = 'Enter a whole number';
    else if (key === 'title' && /too small/i.test(msg)) msg = 'Title needs at least 2 characters';
    errors[key] = msg;
  }
  return { data: null, errors };
}

export function LessonMetaFields({
  value,
  onChange,
  errors,
}: {
  value: LessonMetaForm;
  onChange: (v: LessonMetaForm) => void;
  errors: LessonMetaErrors;
}) {
  const set = <K extends keyof LessonMetaForm>(k: K, v: LessonMetaForm[K]) =>
    onChange({ ...value, [k]: v });
  return (
    <div className="flex flex-col gap-4">
      <AcademicPicker
        value={value.academic}
        onChange={(a) => set('academic', a)}
        depth="topic"
        required={['gradeId', 'subjectId', 'chapterId']}
        errors={{ chapterId: errors.chapterId, topicId: errors.topicId }}
      />
      <TextField
        label="Title"
        required
        value={value.title}
        maxLength={160}
        error={errors.title}
        onChange={(e) => set('title', e.target.value)}
      />
      <TextArea
        label="Summary"
        rows={2}
        value={value.summary}
        maxLength={1000}
        error={errors.summary}
        onChange={(e) => set('summary', e.target.value)}
        hint="One or two sentences shown on the chapter page."
      />
      <StringListEditor
        label="Learning objectives"
        itemLabel="Objective"
        items={value.objectives}
        max={10}
        addLabel="Add objective"
        placeholder="e.g. Identify the central idea of a passage"
        onChange={(o) => set('objectives', o)}
      />
      {errors.objectives ? (
        <p role="alert" className="text-sm font-semibold text-danger-ink">
          {errors.objectives}
        </p>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          label="Estimated minutes"
          type="number"
          min={1}
          max={120}
          required
          value={value.estimatedMinutes}
          error={errors.estimatedMinutes}
          onChange={(e) => set('estimatedMinutes', e.target.value)}
        />
        <TextField
          label="Order in chapter"
          type="number"
          value={value.order}
          error={errors.order}
          onChange={(e) => set('order', e.target.value)}
          hint="Lower numbers come first."
        />
      </div>
    </div>
  );
}
