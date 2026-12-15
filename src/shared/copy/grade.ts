/**
 * School-year wording is per country: the US says "Grade 10", the UK "Year 10"
 * (Country.gradeLabel). Grades themselves are shared across countries, so their stored name
 * ("Grade 5") is never shown to families; build the label from the country instead.
 */

/** Used when the country is unknown: the launch market's convention. */
export const DEFAULT_GRADE_LABEL = 'Grade';

/**
 * SATGenius uses the Grade model for study programs, not school years: level 1 is the Digital SAT.
 * A program level is shown by its name everywhere ("Digital SAT"), never as "Grade 1".
 */
export const PROGRAM_NAMES: Readonly<Record<number, string>> = { 1: 'Digital SAT' };
/** Used for a known country that we don't list (no Country row): the international norm. */
export const INTERNATIONAL_GRADE_LABEL = 'Grade';

/** "Digital SAT" for a program level, otherwise "Grade 5". */
export function gradeName(level: number, label?: string | null): string {
  const program = PROGRAM_NAMES[level];
  if (program) return program;
  return `${label?.trim() || DEFAULT_GRADE_LABEL} ${level}`;
}
