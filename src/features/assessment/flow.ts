/** Pure helpers for the free SAT diagnostic page (no React). */
import { ASSESSMENT } from '@/shared/constants';
import type {
  AssessmentOptionsDto,
  AssessmentResultDto,
  AssessmentStartResponse,
} from '@/shared/types';
import type { QuestionResponse } from '@/shared/validation';
import { SAT_SECTIONS, sectionEstimate, type SectionEstimate } from '@/shared/sat';

export const MIXED = ASSESSMENT.mixed;

/** Label for the "both sections" choice. */
export const MIXED_LABEL = 'Both sections';

/** The level to use without asking when the catalog has exactly one (the Digital SAT); else null. */
export function onlyGrade(options: Pick<AssessmentOptionsDto, 'grades'>): number | null {
  return options.grades.length === 1 ? options.grades[0]!.level : null;
}

/** Sections with questions for the level, "Both sections" first when more than one has any. */
export function subjectChoices(
  options: AssessmentOptionsDto,
  gradeLevel: number | null,
): { value: string; label: string; available: number }[] {
  if (!gradeLevel) return [];
  const counts = options.available[gradeLevel] ?? {};
  const subjects = options.subjects
    .map((s) => ({ value: s.code, label: s.name, available: counts[s.code] ?? 0 }))
    .filter((s) => s.available > 0);
  const total = subjects.reduce((n, s) => n + s.available, 0);
  return subjects.length > 1
    ? [{ value: MIXED, label: MIXED_LABEL, available: total }, ...subjects]
    : subjects;
}

/** The section to preselect for a level: the only one, or both when there are several. */
export function defaultSubject(
  options: AssessmentOptionsDto,
  gradeLevel: number | null,
): string | null {
  const choices = subjectChoices(options, gradeLevel);
  if (choices.length === 1) return choices[0]!.value;
  return choices.some((c) => c.value === MIXED) ? MIXED : null;
}

/** True when the response actually answers something (an empty multi-select doesn't). */
export function isAnswered(r: QuestionResponse | null | undefined): boolean {
  if (!r) return false;
  switch (r.type) {
    case 'MULTIPLE_SELECT':
      return r.optionKeys.length > 0;
    case 'FILL_BLANK':
      return r.values.some((v) => v.trim() !== '');
    case 'NUMERIC':
      return r.value.trim() !== '';
    case 'MATCH':
      return Object.keys(r.pairs).length > 0;
    default:
      return true;
  }
}

/** "about 15 minutes": roughly a minute and a half a question, as on the real test. */
export function durationLabel(count: number): string {
  return `about ${Math.round(count * 1.5)} minutes`;
}

/**
 * The estimated 200–800 section score for a diagnostic that covered a single SAT section, or
 * null for a mixed diagnostic or a subject that isn't an SAT section. An estimate from a handful
 * of our own questions, never an official score.
 */
export function diagnosticEstimate(
  r: Pick<AssessmentResultDto, 'subjectCode' | 'subjects' | 'correct' | 'total'>,
): { sectionName: string; estimate: SectionEstimate } | null {
  const codes = r.subjectCode ? [r.subjectCode] : r.subjects.map((s) => s.code);
  if (codes.length !== 1) return null;
  const section = Object.values(SAT_SECTIONS).find(
    (s) => s.subjectCode.toUpperCase() === codes[0]!.toUpperCase(),
  );
  const estimate = section ? sectionEstimate(r.correct, r.total) : null;
  return section && estimate ? { sectionName: section.name, estimate } : null;
}

// ------------------------------------------------------------------ progress across a refresh

/** An assessment in progress, kept in sessionStorage so a refresh doesn't lose it. */
export interface SavedAssessment {
  start: AssessmentStartResponse;
  email: string;
  answers: Record<string, QuestionResponse | null>;
  index: number;
}

const KEY = 'satprep.assessment';

export function loadSaved(storage: Pick<Storage, 'getItem'> | null): SavedAssessment | null {
  try {
    const raw = storage?.getItem(KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as SavedAssessment;
    return v?.start?.assessmentId && Array.isArray(v.start.questions) ? v : null;
  } catch {
    return null;
  }
}

export function save(storage: Pick<Storage, 'setItem'> | null, v: SavedAssessment): void {
  try {
    storage?.setItem(KEY, JSON.stringify(v));
  } catch {
    // Private mode or full storage: progress just isn't kept across a refresh.
  }
}

export function clearSaved(storage: Pick<Storage, 'removeItem'> | null): void {
  try {
    storage?.removeItem(KEY);
  } catch {
    // ignore
  }
}

export function sessionStore(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.sessionStorage;
  } catch {
    return null;
  }
}
