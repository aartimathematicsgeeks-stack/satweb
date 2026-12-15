/**
 * Shapes of the SAT seed content (prisma/seed/sat/*.ts). Everything here is ORIGINAL content written
 * for SATGenius in the style of the digital SAT. Nothing is copied from College Board materials.
 *
 * Text fields use the app's light markup:
 *   $...$ inline math (KaTeX), $$...$$ display math, **bold**, *italic*, "\n" line break,
 *   and pipe tables: consecutive lines that start and end with "|" become a table; the first row
 *   is the header, e.g. "| Year | Sales |\n| 2019 | 120 |\n| 2020 | 145 |".
 *   A literal dollar sign must be written as \$ inside math or avoided in prose ("USD 5", "5 dollars").
 */

export type SatDifficulty = 'EASY' | 'MEDIUM' | 'HARD';

export interface SatItem {
  /** Stable id, unique within its skill: "q01", "q02", … Never renumber once published. */
  id: string;
  difficulty: SatDifficulty;
  /**
   * Reading and Writing: the short text the question is about (25–150 words, or two short texts
   * labeled "**Text 1**" / "**Text 2**", or a poem/quote, or notes as bullet lines "• …").
   * Use "______" (six underscores) for the blank in Words in Context / Transitions / Conventions.
   * Math: optional context or table shown above the question.
   */
  passage?: string;
  /** The question itself, e.g. "Which choice completes the text with the most logical and precise word or phrase?" */
  stem: string;
  /** Multiple choice: exactly four answer choices (plain text, no "A)" prefixes). */
  choices?: [string, string, string, string];
  /** Index (0–3) of the correct choice. Required with `choices`. */
  correct?: 0 | 1 | 2 | 3;
  /**
   * Student-produced response (Math only, about 25% of Math items): the numeric answer.
   * `tolerance` lets equivalent decimal entries count (e.g. 2/3 → value 0.6667, tolerance 0.001).
   * `display` is how the answer is shown in feedback, e.g. "2/3" or "12.5".
   */
  spr?: { value: number; tolerance?: number; display: string };
  /**
   * Why the answer is correct, step by step, and why the most tempting wrong choices fail.
   * Refer to choices by quoting their text, never by letter (choices may be shuffled).
   */
  explanation: string;
  /** A nudge that does NOT reveal the answer. */
  hint: string;
  /**
   * Mistake Detective, multiple choice: one entry for EVERY wrong choice, keyed by choice index
   * (never the correct index). Says why a student picks it and which kind of mistake that is.
   */
  traps?: Partial<Record<0 | 1 | 2 | 3, SatTrap>>;
  /** Mistake Detective, student-produced response: up to 3 common wrong numeric answers. */
  sprTraps?: (SatTrap & { value: number })[];
  /**
   * A diagram shown with the question: an SVG file in public/figures/sat/<domain slug>/ (e.g.
   * `{ file: 'circles-q114.svg', alt: '…' }`). `alt` (20–300 characters) describes everything a
   * student needs from the figure, for screen readers. See prisma/seed/sat/FIGURES.md.
   */
  figure?: { file: string; alt: string };
}

/** Extra items for a domain, by skill slug (prisma/seed/sat/bank/*.ts). */
export type SatBank = { domain: string; items: Record<string, SatItem[]> };

/**
 * Why a wrong answer is tempting. `type` is one of:
 *   CONCEPT: the underlying idea or rule is missing (e.g. thinks a comma can join two sentences).
 *   METHOD: a formula or strategy that does not fit (e.g. averages two rates instead of weighting).
 *   CALCULATION: right setup, arithmetic or algebra slip (sign error, dropped factor).
 *   MISREAD: answers a different question than the one asked (gives 3x when asked for x, misses
 *     "NOT", reads the wrong row of a table, takes the claim of the wrong text).
 *   TRAP: sounds right but fails: partly true, too extreme, true but off point, unsupported by
 *     the text, or a familiar word used in the wrong sense.
 * `why`: one or two short sentences (20–220 characters) addressed to the student ("you"), saying
 * what thinking leads to this answer and where it goes wrong. Never refer to choices by letter.
 */
export interface SatTrap {
  type: SatTrapType;
  why: string;
}
export type SatTrapType = 'CONCEPT' | 'METHOD' | 'CALCULATION' | 'MISREAD' | 'TRAP';

export interface SatLesson {
  title: string;
  /** One or two sentences. */
  summary: string;
  /** 3–4 learning objectives. */
  objectives: string[];
  /** Estimated minutes (8–15). */
  minutes: number;
  /** Short motivating intro: what this skill is and how it shows up on the SAT. */
  intro: string;
  /** How often / where it appears on the test, or a strategic tip. */
  testTip: string;
  concept: {
    heading: string;
    paragraphs: string[];
    /** Optional KaTeX (no surrounding $). */
    math?: string;
    table?: { headers: string[]; rows: string[][] };
    list?: string[];
    tip: string;
  };
  example: { title: string; problem: string; steps: string[]; answer: string };
  /** A quick "try it" with a hidden answer. */
  reveal: { prompt: string; reveal: string };
  /** Common trap. */
  warning?: string;
  recap: string[];
  remember: string;
}

export interface SatSkill {
  /** kebab-case, unique within the domain. */
  slug: string;
  title: string;
  description: string;
  lesson: SatLesson;
  items: SatItem[];
}

export interface SatDomain {
  slug: string;
  title: string;
  description: string;
  skills: SatSkill[];
}

export type SatSectionCode = 'RW' | 'MATH';
