/**
 * Pure question-set generation for exam attempts.
 *  - Pinned-question rules are satisfied first so random rules never steal a pinned question.
 *  - Random rules pick without replacement from their candidate pool, excluding anything
 *    already chosen by an earlier rule (no duplicates across rules).
 *  - Passage-set rules (passageSets × questionsPerPassage) pick whole passages: N passages with at
 *    least K unused questions each, then K questions of each, kept together in passage order. A
 *    passage is drawn at most once per paper (a later passage rule, or a passage of a pinned
 *    question, never adds a second block of the same passage).
 *  - Every shortage is reported (not just the first) so admins/students get precise details.
 */
import type { Difficulty, QuestionType } from '@/shared/constants';
import { shuffle, type Rng } from './random';

export interface RuleSpec {
  ruleId: string;
  sectionId: string;
  /** Position of the rule inside its section. */
  order: number;
  questionId: string | null;
  count: number;
  marks: number;
  negativeMarks: number;
  /** Pick questions of this difficulty first (still at random among them). */
  prefer?: Difficulty | null;
  /** Passage-set rule: number of passages to draw (count = passageSets × questionsPerPassage). */
  passageSets?: number | null;
  /** Passage-set rule: questions taken from each drawn passage. */
  questionsPerPassage?: number | null;
}

export const isPassageRule = (r: {
  passageSets?: number | null;
  questionsPerPassage?: number | null;
}) => Boolean(r.passageSets && r.questionsPerPassage);

export interface Candidate {
  questionId: string;
  versionId: string;
  topicId: string;
  subjectId: string;
  difficulty: Difficulty;
  type: QuestionType;
  optionKeys: string[];
  /** Passage set this question belongs to (null for stand-alone questions). */
  passageId?: string | null;
  passageOrder?: number | null;
}

export interface Pick {
  rule: RuleSpec;
  candidate: Candidate;
}

export interface Shortage {
  ruleId: string;
  sectionId: string;
  requested: number;
  available: number;
  /** Passage-set rules: passages wanted and passages with enough unused questions. */
  passages?: { requested: number; available: number };
}

/** Passages of a pool with at least `k` of the given questions, as id-sorted groups. */
export function passageGroups(pool: readonly Candidate[], k: number): Candidate[][] {
  const groups = new Map<string, Candidate[]>();
  for (const c of pool)
    if (c.passageId) groups.set(c.passageId, [...(groups.get(c.passageId) ?? []), c]);
  return [...groups.entries()]
    .filter(([, g]) => g.length >= k)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, g]) => g);
}

const byPassageOrder = (a: Candidate, b: Candidate) =>
  (a.passageOrder ?? Number.MAX_SAFE_INTEGER) - (b.passageOrder ?? Number.MAX_SAFE_INTEGER) ||
  a.questionId.localeCompare(b.questionId);

export function selectExamQuestions(
  rules: RuleSpec[],
  pools: Map<string, Candidate[]>,
  rng: Rng,
): { picks: Pick[]; shortages: Shortage[] } {
  const used = new Set<string>();
  /** Passages already drawn (by a passage rule or a pinned question): never drawn again. */
  const usedPassages = new Set<string>();
  const picks: Pick[] = [];
  const shortages: Shortage[] = [];
  const pinned = rules.filter((r) => r.questionId);
  const random = rules.filter((r) => !r.questionId);

  for (const rule of pinned) {
    const c = (pools.get(rule.ruleId) ?? []).find((p) => p.questionId === rule.questionId);
    if (!c || used.has(c.questionId)) {
      shortages.push({
        ruleId: rule.ruleId,
        sectionId: rule.sectionId,
        requested: 1,
        available: 0,
      });
      continue;
    }
    used.add(c.questionId);
    if (c.passageId) usedPassages.add(c.passageId);
    picks.push({ rule, candidate: c });
  }
  for (const rule of random) {
    if (isPassageRule(rule)) {
      const n = rule.passageSets as number;
      const k = rule.questionsPerPassage as number;
      const pool = (pools.get(rule.ruleId) ?? []).filter(
        (c) => !used.has(c.questionId) && !(c.passageId && usedPassages.has(c.passageId)),
      );
      const groups = passageGroups(pool, k);
      if (groups.length < n) {
        shortages.push({
          ruleId: rule.ruleId,
          sectionId: rule.sectionId,
          requested: n * k,
          available: groups.length * k,
          passages: { requested: n, available: groups.length },
        });
        continue;
      }
      // Random passages, then K random questions of each, shown in passage order.
      for (const group of shuffle(groups, rng).slice(0, n)) {
        usedPassages.add(group[0]!.passageId as string);
        const sorted = [...group].sort((a, b) => a.questionId.localeCompare(b.questionId));
        for (const c of shuffle(sorted, rng).slice(0, k).sort(byPassageOrder)) {
          used.add(c.questionId);
          picks.push({ rule, candidate: c });
        }
      }
      continue;
    }
    const available = (pools.get(rule.ruleId) ?? []).filter((c) => !used.has(c.questionId));
    // Pools are sorted by id first so the result only depends on the RNG (testable determinism).
    available.sort((a, b) => a.questionId.localeCompare(b.questionId));
    if (available.length < rule.count) {
      shortages.push({
        ruleId: rule.ruleId,
        sectionId: rule.sectionId,
        requested: rule.count,
        available: available.length,
      });
      continue;
    }
    const shuffled = shuffle(available, rng);
    if (rule.prefer) {
      const p = rule.prefer;
      shuffled.sort((a, b) => Number(b.difficulty === p) - Number(a.difficulty === p));
    }
    for (const c of shuffled.slice(0, rule.count)) {
      used.add(c.questionId);
      picks.push({ rule, candidate: c });
    }
  }
  return { picks, shortages };
}

/**
 * Final question order: sections stay contiguous in section order. Inside a section,
 * questions follow rule order unless shuffleQuestions is on. The questions of one passage are a
 * block: shuffling moves the block as a whole and never splits it or reorders it.
 */
export function arrangeQuestions(
  picks: Pick[],
  sectionOrder: string[],
  shuffleQuestions: boolean,
  rng: Rng,
): Pick[] {
  const out: Pick[] = [];
  for (const sectionId of sectionOrder) {
    const inSection = picks
      .filter((p) => p.rule.sectionId === sectionId)
      .sort((a, b) => a.rule.order - b.rule.order);
    const blocks = passageBlocks(inSection);
    out.push(...(shuffleQuestions ? shuffle(blocks, rng) : blocks).flat());
  }
  return out;
}

/** Groups picks into display blocks: one per passage (in passage order), one per other question. */
function passageBlocks(picks: Pick[]): Pick[][] {
  const blocks: Pick[][] = [];
  const byPassage = new Map<string, Pick[]>();
  for (const p of picks) {
    const id = p.candidate.passageId;
    if (!id) {
      blocks.push([p]);
      continue;
    }
    const block = byPassage.get(id);
    if (block) block.push(p);
    else {
      const fresh = [p];
      byPassage.set(id, fresh);
      blocks.push(fresh);
    }
  }
  for (const b of byPassage.values()) b.sort((x, y) => byPassageOrder(x.candidate, y.candidate));
  return blocks;
}

/** Option display order for choice questions when shuffleOptions is on; [] keeps authored order. */
export function optionOrderFor(
  type: QuestionType,
  optionKeys: string[],
  shuffleOptions: boolean,
  rng: Rng,
): string[] {
  if (!shuffleOptions) return [];
  if (type !== 'SINGLE_CHOICE' && type !== 'MULTIPLE_SELECT') return [];
  return shuffle(optionKeys, rng);
}
