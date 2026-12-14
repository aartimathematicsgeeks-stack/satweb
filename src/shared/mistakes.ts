/**
 * Mistake Detective: the reasons a student loses a point, and what to do about each.
 *
 * Authored types describe a wrong answer choice (written with the question). Behavioral types come
 * from how the student answered (timing) or from what the student says happened.
 */

/** Reasons an author can give for a wrong choice. */
export const AUTHORED_MISTAKE_TYPES = [
  'CONCEPT',
  'METHOD',
  'CALCULATION',
  'MISREAD',
  'TRAP',
] as const;
export type AuthoredMistakeType = (typeof AUTHORED_MISTAKE_TYPES)[number];

export const MISTAKE_TYPES = [
  ...AUTHORED_MISTAKE_TYPES,
  'RUSHED',
  'TIME_PRESSURE',
  'GUESS',
  'UNKNOWN',
] as const;
export type MistakeType = (typeof MISTAKE_TYPES)[number];

/** What a student can say happened ("What went wrong?"). */
export const SELF_REPORT_TYPES = [
  'CONCEPT',
  'METHOD',
  'CALCULATION',
  'MISREAD',
  'TIME_PRESSURE',
  'GUESS',
] as const satisfies readonly MistakeType[];
export type SelfReportType = (typeof SELF_REPORT_TYPES)[number];

export interface MistakeCopy {
  /** Short label, e.g. "Calculation slip". */
  label: string;
  /** What it means, one sentence. */
  meaning: string;
  /** The repair, one sentence, addressed to the student. */
  fix: string;
  /** First-person wording for the "What went wrong?" chips. */
  selfReport?: string;
}

export const MISTAKE_COPY: Record<MistakeType, MistakeCopy> = {
  CONCEPT: {
    label: 'Concept gap',
    meaning: 'The idea or rule behind the question is not secure yet.',
    fix: 'Relearn the skill lesson, then try a fresh question on the same skill.',
    selfReport: 'I didn’t know how',
  },
  METHOD: {
    label: 'Wrong approach',
    meaning: 'A formula or strategy was used where it does not fit.',
    fix: 'Compare your setup with the worked solution and note when each method applies.',
    selfReport: 'I used the wrong method',
  },
  CALCULATION: {
    label: 'Calculation slip',
    meaning: 'The setup was right, but a step of arithmetic or algebra went wrong.',
    fix: 'Write one line per step and check signs, fractions and the final substitution.',
    selfReport: 'I made a slip',
  },
  MISREAD: {
    label: 'Misread the question',
    meaning: 'The answer fits a different question from the one asked.',
    fix: 'Before choosing, reread the last line and say what it asks for: x, 2x, a word, the main idea.',
    selfReport: 'I misread it',
  },
  TRAP: {
    label: 'Tempting trap',
    meaning: 'The choice sounds right but is partly true, too extreme, off point or unsupported.',
    fix: 'Rule a choice out the moment one part of it lacks support in the text or the math.',
  },
  RUSHED: {
    label: 'Rushed',
    meaning: 'Answered much faster than this question usually takes.',
    fix: 'Slow down on the last step: check the answer against the question before moving on.',
  },
  TIME_PRESSURE: {
    label: 'Time sink',
    meaning: 'Took far longer than this question usually takes.',
    fix: 'Practice a faster route, and on test day mark it, guess and come back.',
    selfReport: 'I ran out of time',
  },
  GUESS: {
    label: 'Guess',
    meaning: 'The answer was a guess.',
    fix: 'Treat it like a concept gap: learn the skill, then retest it.',
    selfReport: 'I guessed',
  },
  UNKNOWN: {
    label: 'Not diagnosed',
    meaning: 'There is not enough information to tell why this one was missed.',
    fix: 'Read the solution, then say what went wrong so the plan can adapt.',
  },
};

/** Timing rules: much faster than expected is "rushed", much slower is a "time sink". */
export const RUSHED_FRACTION = 0.25;
export const TIME_PRESSURE_FACTOR = 2;

/** A wrong choice's diagnosis, as stored with the question version (`traps`). */
export interface QuestionTrap {
  /** Option key for multiple choice ("A"…"D"). */
  key?: string;
  /** Numeric wrong answer for student-produced responses. */
  value?: number;
  type: AuthoredMistakeType;
  /** One sentence to the student: why this answer is tempting and where it goes wrong. */
  why: string;
}

/**
 * Review Lab schedule: days to wait before retest 1, 2 and 3. Retest 1 is right away (a fresh
 * question on the same skill), retest 2 three days later, retest 3 a week after that (the original
 * question). Three correct retests in a row = fixed; a wrong retest starts over.
 */
export const REVIEW_INTERVAL_DAYS = [0, 3, 7] as const;
export const REVIEW_STEPS_TO_FIX = REVIEW_INTERVAL_DAYS.length;
