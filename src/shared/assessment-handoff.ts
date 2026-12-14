/**
 * The free assessment → parent account hand-off link (results screen and result emails).
 *
 * Class and subject travel in the query string (`/register/parent?from=assessment&grade=5&subject=MATH`).
 * Topic titles worth practicing travel in the URL fragment (`#focus=…`), which browsers never send
 * to a server, so they stay on the parent's device: the register page copies them into
 * localStorage for the parent dashboard (see src/features/assessment/handoff.ts).
 */
export const HANDOFF_FROM = 'assessment';
export const HANDOFF_MAX_FOCUS = 3;
const MAX_TITLE = 120;

export interface HandoffLink {
  gradeLevel?: number | null;
  subjectCode?: string | null;
  focus?: readonly string[];
}

export function isHandoffGrade(level: unknown): level is number {
  return typeof level === 'number' && Number.isInteger(level) && level >= 1 && level <= 12;
}

export function isHandoffSubject(code: unknown): code is string {
  return typeof code === 'string' && /^[A-Za-z0-9_-]{1,40}$/.test(code);
}

/** Trimmed, de-duplicated, at most three short titles. */
export function cleanFocus(titles: readonly unknown[]): string[] {
  const out: string[] = [];
  for (const t of titles) {
    if (typeof t !== 'string') continue;
    const v = t.replace(/\s+/g, ' ').trim().slice(0, MAX_TITLE);
    if (v && !out.includes(v)) out.push(v);
    if (out.length >= HANDOFF_MAX_FOCUS) break;
  }
  return out;
}

/** Relative path to the parent sign-up page carrying the assessment context. */
export function assessmentRegisterPath(h: HandoffLink): string {
  const q = new URLSearchParams({ from: HANDOFF_FROM });
  if (isHandoffGrade(h.gradeLevel)) q.set('grade', String(h.gradeLevel));
  if (isHandoffSubject(h.subjectCode)) q.set('subject', h.subjectCode);
  const focus = cleanFocus(h.focus ?? []);
  const hash = focus.length
    ? `#${new URLSearchParams(focus.map((f) => ['focus', f])).toString()}`
    : '';
  return `/register/parent?${q.toString()}${hash}`;
}
