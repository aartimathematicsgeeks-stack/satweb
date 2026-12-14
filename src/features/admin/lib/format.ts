import {
  QUESTION_TYPE_LABELS,
  type ContentEntityType,
  type ContentStatus,
  type Difficulty,
  type LessonSectionKind,
  type QuestionFormat,
  type QuestionSource,
  type QuestionType,
} from '@/shared/constants';

let counter = 0;
/** Local, non-persistent id for list items in editors (stable React keys across reorder). */
export function uid(prefix = 'u'): string {
  counter += 1;
  return `${prefix}${Date.now().toString(36)}${counter.toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

/** "PENDING_REVIEW" → "Pending review". */
export function humanize(value: string): string {
  const s = value
    .replace(/[_.-]+/g, ' ')
    .trim()
    .toLowerCase();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export type Tone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info';

export const STATUS_META: Record<ContentStatus, { label: string; tone: Tone }> = {
  DRAFT: { label: 'Draft', tone: 'neutral' },
  PENDING_REVIEW: { label: 'Pending review', tone: 'warning' },
  APPROVED: { label: 'Approved', tone: 'info' },
  PUBLISHED: { label: 'Published', tone: 'success' },
  REJECTED: { label: 'Rejected', tone: 'danger' },
  ARCHIVED: { label: 'Archived', tone: 'neutral' },
};

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  EASY: 'Easy',
  MEDIUM: 'Medium',
  HARD: 'Hard',
  CHALLENGE: 'Challenge',
};
export const DIFFICULTY_TONE: Record<Difficulty, Tone> = {
  EASY: 'success',
  MEDIUM: 'info',
  HARD: 'warning',
  CHALLENGE: 'danger',
};

export const SOURCE_LABELS: Record<QuestionSource, string> = {
  ORIGINAL: 'Original',
  AI_GENERATED: 'AI generated',
  IMPORTED: 'Imported',
  LICENSED: 'Licensed',
};

export const FORMAT_LABELS: Record<QuestionFormat, string> = {
  TEXT: 'Text',
  IMAGE: 'Image',
  DIAGRAM: 'Diagram',
};

export const SECTION_KIND_LABELS: Record<LessonSectionKind, string> = {
  INTRODUCTION: 'Introduction',
  OBJECTIVES: 'Objectives',
  CONCEPT: 'Concept',
  WORKED_EXAMPLE: 'Worked example',
  ILLUSTRATION: 'Illustration',
  INTERACTIVE: 'Interactive',
  KNOWLEDGE_CHECK: 'Knowledge check',
  SUMMARY: 'Summary',
};

export const ENTITY_LABELS: Record<ContentEntityType, string> = {
  QUESTION: 'Question',
  LESSON: 'Lesson',
  EXAM_TEMPLATE: 'Mock test',
};

export function questionTypeLabel(t: QuestionType): string {
  return QUESTION_TYPE_LABELS[t];
}

export function enumOptions<V extends string>(
  values: readonly V[],
  labels?: Partial<Record<V, string>>,
) {
  return values.map((value) => ({ value, label: labels?.[value] ?? humanize(value) }));
}

/** Admin URL for a content entity. */
export function entityHref(entityType: ContentEntityType, id: string): string {
  if (entityType === 'QUESTION') return `/admin/questions/${id}`;
  if (entityType === 'LESSON') return `/admin/lessons/${id}`;
  return `/admin/exam-templates/${id}`;
}

const dateFmt = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', year: 'numeric' });
const dateTimeFmt = new Intl.DateTimeFormat('en', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

export function formatDate(iso: string | null | undefined): string {
  if (!iso) return 'Not set';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? 'Not set' : dateFmt.format(d);
}
export function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return 'Not set';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? 'Not set' : dateTimeFmt.format(d);
}

/** "3 min ago", "2 days ago"; falls back to a date after 30 days. */
export function relativeTime(iso: string | null | undefined, now = Date.now()): string {
  if (!iso) return 'Not set';
  const t = new Date(iso).getTime();
  if (Number.isNaN(t)) return 'Not set';
  const s = Math.round((now - t) / 1000);
  if (s < 45) return 'just now';
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  const d = Math.round(h / 24);
  if (d < 30) return `${d} day${d === 1 ? '' : 's'} ago`;
  return formatDate(iso);
}

export function formatBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}

export function pluralize(n: number, one: string, many = `${one}s`): string {
  return `${n.toLocaleString('en')} ${n === 1 ? one : many}`;
}

/** Lowercase, hyphenated slug for chapters/topics. */
export function slugify(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
}
