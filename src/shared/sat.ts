/**
 * Digital SAT facts and the score estimate shown on practice-test results.
 *
 * The estimate is NOT an official score: the real test is adaptive and each form has its own
 * conversion. We map the share of questions answered correctly in a section onto the 200–800 scale
 * with a fixed piecewise-linear curve that is deliberately a little conservative, and always show it
 * as a range ("about 1250, likely 1200–1300").
 */

export const SAT_SECTIONS = {
  RW: {
    code: 'RW',
    /** Subject.code in the database. */
    subjectCode: 'RW',
    name: 'Reading and Writing',
    shortName: 'Reading & Writing',
    modules: 2,
    questionsPerModule: 27,
    minutesPerModule: 32,
  },
  MATH: {
    code: 'MATH',
    subjectCode: 'MATH',
    name: 'Math',
    shortName: 'Math',
    modules: 2,
    questionsPerModule: 22,
    minutesPerModule: 35,
  },
} as const;
export type SatSectionCode = keyof typeof SAT_SECTIONS;

export const SAT_SCORE = {
  min: 400,
  max: 1600,
  sectionMin: 200,
  sectionMax: 800,
  /** Half-width of the range shown around an estimated section score. */
  sectionBand: 30,
} as const;

/** Total test: 98 questions, 2 hours 14 minutes of testing time (plus a 10-minute break). */
export const SAT_TOTALS = {
  questions: 98,
  minutes: 134,
  breakMinutes: 10,
} as const;

/** Target scores a parent can pick (multiples of 50). */
export const TARGET_SCORES = Array.from({ length: 17 }, (_, i) => 800 + i * 50);

/** (share correct, section score) points; linear in between. */
const CURVE: [number, number][] = [
  [0, 200],
  [0.1, 250],
  [0.2, 310],
  [0.3, 370],
  [0.4, 430],
  [0.5, 490],
  [0.6, 550],
  [0.7, 610],
  [0.8, 670],
  [0.9, 730],
  [0.95, 770],
  [1, 800],
];

const round10 = (n: number) => Math.round(n / 10) * 10;
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/** Estimated 200–800 section score from the share (0–1) of questions answered correctly. */
export function estimateSectionScore(shareCorrect: number): number {
  const x = clamp(Number.isFinite(shareCorrect) ? shareCorrect : 0, 0, 1);
  for (let i = 1; i < CURVE.length; i++) {
    const [x1, y1] = CURVE[i]!;
    const [x0, y0] = CURVE[i - 1]!;
    if (x <= x1) return round10(y0 + ((x - x0) / (x1 - x0)) * (y1 - y0));
  }
  return SAT_SCORE.sectionMax;
}

export interface SectionEstimate {
  score: number;
  low: number;
  high: number;
}

export function sectionEstimate(correct: number, total: number): SectionEstimate | null {
  if (total <= 0) return null;
  const score = estimateSectionScore(correct / total);
  return {
    score,
    low: clamp(score - SAT_SCORE.sectionBand, SAT_SCORE.sectionMin, SAT_SCORE.sectionMax),
    high: clamp(score + SAT_SCORE.sectionBand, SAT_SCORE.sectionMin, SAT_SCORE.sectionMax),
  };
}

export interface SatScoreEstimate {
  rw: SectionEstimate | null;
  math: SectionEstimate | null;
  /** Only when both sections were in the test. */
  total: SectionEstimate | null;
}

/**
 * Score estimate from per-subject results (subject code → correct/total). A section that was not
 * in the test is null; the total needs both.
 */
export function satScoreEstimate(
  bySubject: Record<string, { correct: number; total: number } | undefined>,
): SatScoreEstimate {
  const rwIn = bySubject[SAT_SECTIONS.RW.subjectCode];
  const mathIn = bySubject[SAT_SECTIONS.MATH.subjectCode];
  const rw = rwIn ? sectionEstimate(rwIn.correct, rwIn.total) : null;
  const math = mathIn ? sectionEstimate(mathIn.correct, mathIn.total) : null;
  const total =
    rw && math
      ? {
          score: rw.score + math.score,
          low: rw.low + math.low,
          high: rw.high + math.high,
        }
      : null;
  return { rw, math, total };
}

/** Whole days from `today` (YYYY-MM-DD) until `testDate` (YYYY-MM-DD); negative when past. */
export function daysUntil(testDate: string, today: string): number {
  const a = Date.parse(`${today}T00:00:00Z`);
  const b = Date.parse(`${testDate}T00:00:00Z`);
  return Math.round((b - a) / 86_400_000);
}

/**
 * The eight SAT domains and the skills SATGenius teaches in each (same slugs and titles as the
 * seed content in prisma/seed/sat). Used by the public site; the live catalog is the source of
 * truth inside the app.
 */
export const SAT_DOMAINS: {
  section: SatSectionCode;
  slug: string;
  title: string;
  /** Approximate share of the section's questions on the real test. */
  share: string;
  skills: string[];
}[] = [
  {
    section: 'RW',
    slug: 'information-and-ideas',
    title: 'Information and Ideas',
    share: '≈26%',
    skills: [
      'Central Ideas and Details',
      'Command of Evidence: Textual',
      'Command of Evidence: Quantitative',
      'Inferences',
    ],
  },
  {
    section: 'RW',
    slug: 'craft-and-structure',
    title: 'Craft and Structure',
    share: '≈28%',
    skills: ['Words in Context', 'Text Structure and Purpose', 'Cross-Text Connections'],
  },
  {
    section: 'RW',
    slug: 'expression-of-ideas',
    title: 'Expression of Ideas',
    share: '≈20%',
    skills: ['Rhetorical Synthesis', 'Transitions'],
  },
  {
    section: 'RW',
    slug: 'standard-english-conventions',
    title: 'Standard English Conventions',
    share: '≈26%',
    skills: ['Boundaries', 'Form, Structure, and Sense'],
  },
  {
    section: 'MATH',
    slug: 'algebra',
    title: 'Algebra',
    share: '≈35%',
    skills: [
      'Linear equations in one variable',
      'Linear functions',
      'Linear equations in two variables',
      'Systems of two linear equations',
      'Linear inequalities',
    ],
  },
  {
    section: 'MATH',
    slug: 'advanced-math',
    title: 'Advanced Math',
    share: '≈35%',
    skills: ['Equivalent expressions', 'Nonlinear equations and systems', 'Nonlinear functions'],
  },
  {
    section: 'MATH',
    slug: 'problem-solving-data-analysis',
    title: 'Problem-Solving and Data Analysis',
    share: '≈15%',
    skills: [
      'Ratios, rates and units',
      'Percentages',
      'One-variable data',
      'Two-variable data and scatterplots',
      'Probability',
      'Sample statistics and margin of error',
      'Evaluating statistical claims',
    ],
  },
  {
    section: 'MATH',
    slug: 'geometry-and-trigonometry',
    title: 'Geometry and Trigonometry',
    share: '≈15%',
    skills: [
      'Area and volume',
      'Lines, angles, and triangles',
      'Right triangles and trigonometry',
      'Circles',
    ],
  },
];

/** Number of skills covered (30). */
export const SAT_SKILL_COUNT = SAT_DOMAINS.reduce((n, d) => n + d.skills.length, 0);
