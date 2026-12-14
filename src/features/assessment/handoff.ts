/**
 * Free SAT diagnostic → parent account hand-off, kept only in this browser (localStorage).
 *
 * The results screen (or the register page, when opened from the result email link) saves the
 * program level, section and up to three skills worth practicing. After sign-up the new-student
 * form pre-selects the level, and the parent dashboard shows a dismissible note about the skills.
 * Nothing here is sent to the server; it expires after 30 days and is removed on dismiss.
 */
import {
  cleanFocus,
  HANDOFF_FROM,
  isHandoffGrade,
  isHandoffSubject,
} from '@/shared/assessment-handoff';
import type { AssessmentResultDto } from '@/shared/types';

export interface AssessmentHandoff {
  gradeLevel: number | null;
  subjectCode: string | null;
  /** Topic titles answered with mistakes (weakest first, at most three). */
  focus: string[];
  /** Set once a child profile was created with the pre-selected class. */
  gradeUsed: boolean;
  savedAt: number;
}

const KEY = 'satprep.assessment-handoff';
export const HANDOFF_MAX_AGE_MS = 30 * 86_400_000;

type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

export function localStore(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage;
  } catch {
    return null;
  }
}

export function handoffFromResult(
  r: Pick<AssessmentResultDto, 'gradeLevel' | 'subjectCode' | 'focus'>,
  now = Date.now(),
): AssessmentHandoff {
  return {
    gradeLevel: isHandoffGrade(r.gradeLevel) ? r.gradeLevel : null,
    subjectCode: isHandoffSubject(r.subjectCode) ? r.subjectCode : null,
    focus: cleanFocus(r.focus.map((t) => t.title)),
    gradeUsed: false,
    savedAt: now,
  };
}

/** Reads `?from=assessment&grade=…&subject=…#focus=…`; null when the link isn't a hand-off. */
export function handoffFromUrl(
  search: string,
  hash: string,
  now = Date.now(),
): AssessmentHandoff | null {
  const q = new URLSearchParams(search);
  if (q.get('from') !== HANDOFF_FROM) return null;
  const grade = Number(q.get('grade'));
  const subject = q.get('subject');
  const focus = cleanFocus(new URLSearchParams(hash.replace(/^#/, '')).getAll('focus'));
  return {
    gradeLevel: isHandoffGrade(grade) ? grade : null,
    subjectCode: isHandoffSubject(subject) ? subject : null,
    focus,
    gradeUsed: false,
    savedAt: now,
  };
}

export function loadHandoff(
  storage: Pick<Storage, 'getItem'> | null,
  now = Date.now(),
): AssessmentHandoff | null {
  try {
    const raw = storage?.getItem(KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as Partial<AssessmentHandoff> | null;
    if (!v || typeof v.savedAt !== 'number' || now - v.savedAt > HANDOFF_MAX_AGE_MS) return null;
    return {
      gradeLevel: isHandoffGrade(v.gradeLevel) ? v.gradeLevel : null,
      subjectCode: isHandoffSubject(v.subjectCode) ? v.subjectCode : null,
      focus: cleanFocus(Array.isArray(v.focus) ? v.focus : []),
      gradeUsed: v.gradeUsed === true,
      savedAt: v.savedAt,
    };
  } catch {
    return null;
  }
}

export function saveHandoff(storage: Pick<Storage, 'setItem'> | null, h: AssessmentHandoff): void {
  try {
    storage?.setItem(KEY, JSON.stringify(h));
  } catch {
    // Private mode or full storage: the hand-off is a convenience only.
  }
}

/**
 * Saves a hand-off from a link unless the same one is already stored (a refresh of the register
 * page must not bring back a note the parent dismissed or a class they already used).
 */
export function captureHandoff(storage: Store | null, h: AssessmentHandoff): void {
  const current = loadHandoff(storage, h.savedAt);
  if (
    current &&
    current.gradeLevel === h.gradeLevel &&
    current.subjectCode === h.subjectCode &&
    current.focus.join('\n') === h.focus.join('\n')
  )
    return;
  saveHandoff(storage, h);
}

export function clearHandoff(storage: Pick<Storage, 'removeItem'> | null): void {
  try {
    storage?.removeItem(KEY);
  } catch {
    // Nothing to clean up.
  }
}

/** After the first child profile is created, later profiles start without a pre-selected class. */
export function markGradeUsed(storage: Store | null): void {
  const h = loadHandoff(storage);
  if (h && !h.gradeUsed) saveHandoff(storage, { ...h, gradeUsed: true });
}

/** The class to pre-select on the new-child form, if the hand-off has one still unused. */
export function handoffGradeLevel(h: AssessmentHandoff | null): number | null {
  return h && !h.gradeUsed ? h.gradeLevel : null;
}
