/**
 * Pure practice question selection.
 *  - Freshness first: questions the student has never seen, then the least-recently attempted.
 *  - Ties are broken by a (seedable) RNG so sessions vary but tests are deterministic.
 *  - Optional balancing round-robins across groups (subjects, topics or difficulties).
 */
import {
  DIFFICULTY_RANK,
  PRACTICE_LEVEL_INFO,
  tierOf,
  type Difficulty,
  type DifficultyTier,
  type PracticeLevel,
} from '@/shared/constants';
import { shuffle, type Rng } from '../../exams/domain/random';

export interface PracticeCandidate {
  questionId: string;
  versionId: string;
  topicId: string;
  chapterId: string;
  subjectId: string;
  difficulty: Difficulty;
  /** Epoch ms of the student's last attempt at this question, null if never attempted. */
  lastAttemptAt: number | null;
  /** Passage set this question belongs to (null/absent for stand-alone questions). */
  passageId?: string | null;
  passageOrder?: number | null;
}

/** Unseen first, then oldest attempt first; RNG decides among equals. */
export function rankByFreshness(
  candidates: readonly PracticeCandidate[],
  rng: Rng,
): PracticeCandidate[] {
  const base = shuffle(
    [...candidates].sort((a, b) => a.questionId.localeCompare(b.questionId)),
    rng,
  );
  // Array.prototype.sort is stable, so the shuffled order survives among equal keys.
  return base.sort((a, b) => (a.lastAttemptAt ?? -1) - (b.lastAttemptAt ?? -1));
}

/** Round-robin interleave of ordered groups. */
export function roundRobin<T>(groups: T[][], count: number): T[] {
  const out: T[] = [];
  const queues = groups.map((g) => [...g]);
  while (out.length < count && queues.some((q) => q.length)) {
    for (const q of queues) {
      const next = q.shift();
      if (next !== undefined) out.push(next);
      if (out.length >= count) break;
    }
  }
  return out;
}

/** Reorders a list so consecutive items alternate between keys, preserving per-key order. */
export function interleaveBy<T>(items: T[], key: (t: T) => string): T[] {
  const groups = new Map<string, T[]>();
  for (const i of items) groups.set(key(i), [...(groups.get(key(i)) ?? []), i]);
  return roundRobin(
    [...groups.keys()].sort().map((k) => groups.get(k) as T[]),
    items.length,
  );
}

export type Balance = 'none' | 'subject' | 'topic' | 'difficulty';

export function selectPractice(
  candidates: readonly PracticeCandidate[],
  count: number,
  balance: Balance,
  rng: Rng,
  /** Everyday practice only: weights the pick towards the child's level (see levelQuotas). */
  level?: PracticeLevel | null,
): PracticeCandidate[] {
  const ranked = rankByFreshness(candidates, rng);
  if (balance === 'difficulty') {
    // Chapter assessment: even spread of difficulties, each spread across topics, easiest first.
    const groups = new Map<Difficulty, PracticeCandidate[]>();
    for (const c of ranked) groups.set(c.difficulty, [...(groups.get(c.difficulty) ?? []), c]);
    const ordered = [...groups.keys()]
      .sort((a, b) => DIFFICULTY_RANK[a] - DIFFICULTY_RANK[b])
      .map((d) => interleaveBy(groups.get(d) as PracticeCandidate[], (c) => c.topicId));
    return roundRobin(ordered, count).sort(
      (a, b) => DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty],
    );
  }
  if (!level) return balanced(ranked, count, balance);

  // Level mix: split by tier, take each tier's quota with the usual balancing, then order the
  // session as a gentle ramp (easier tiers first).
  const byTier: Record<DifficultyTier, PracticeCandidate[]> = { EASY: [], MEDIUM: [], HARD: [] };
  for (const c of ranked) byTier[tierOf(c.difficulty)].push(c);
  // Inside the hard tier, the Advanced level reaches for CHALLENGE questions first and
  // Foundation leaves them for last; freshness still comes first.
  if (level !== 'STANDARD') {
    const challengeFirst = level === 'ADVANCED' ? -1 : 1;
    const pref = (c: PracticeCandidate) => (c.difficulty === 'CHALLENGE' ? challengeFirst : 0);
    byTier.HARD.sort(
      (a, b) => (a.lastAttemptAt ?? -1) - (b.lastAttemptAt ?? -1) || pref(a) - pref(b),
    );
  }
  const quotas = levelQuotas(level, count, {
    EASY: byTier.EASY.length,
    MEDIUM: byTier.MEDIUM.length,
    HARD: byTier.HARD.length,
  });
  return TIERS.flatMap((t) => balanced(byTier[t], quotas[t], balance));
}

const TIERS: DifficultyTier[] = ['EASY', 'MEDIUM', 'HARD'];

/** Freshness-ranked candidates → `count` of them, round-robin across subjects or topics. */
function balanced(
  ranked: PracticeCandidate[],
  count: number,
  balance: Exclude<Balance, 'difficulty'>,
): PracticeCandidate[] {
  if (count <= 0) return [];
  if (balance === 'none') return ranked.slice(0, count);
  const key = (c: PracticeCandidate) => (balance === 'subject' ? c.subjectId : c.topicId);
  const groups = new Map<string, PracticeCandidate[]>();
  for (const c of ranked) groups.set(key(c), [...(groups.get(key(c)) ?? []), c]);
  return roundRobin(
    [...groups.keys()].sort().map((k) => groups.get(k) as PracticeCandidate[]),
    count,
  );
}

/**
 * How many questions to take from each tier for a session of `count`.
 * Starts from the level's mix (largest-remainder rounding). A tier without enough questions passes
 * its shortfall to its nearest tier (Easy → Medium → Hard, Hard → Medium → Easy; Medium leans
 * towards the level's side), so a short pool never makes a short session.
 */
export function levelQuotas(
  level: PracticeLevel,
  count: number,
  available: Record<DifficultyTier, number>,
): Record<DifficultyTier, number> {
  const mix = PRACTICE_LEVEL_INFO[level].mix;
  const total = Math.min(count, available.EASY + available.MEDIUM + available.HARD);
  const raw = TIERS.map((t) => mix[t] * total);
  const q = raw.map(Math.floor);
  const order = TIERS.map((_, i) => i).sort((a, b) => raw[b]! - q[b]! - (raw[a]! - q[a]!) || a - b);
  for (let k = 0; q.reduce((a, b) => a + b, 0) < total; k++) q[order[k % 3]!]!++;
  const quota: Record<DifficultyTier, number> = { EASY: q[0]!, MEDIUM: q[1]!, HARD: q[2]! };

  const fallback: Record<DifficultyTier, DifficultyTier[]> = {
    EASY: ['MEDIUM', 'HARD'],
    MEDIUM: level === 'ADVANCED' ? ['HARD', 'EASY'] : ['EASY', 'HARD'],
    HARD: ['MEDIUM', 'EASY'],
  };
  for (const t of TIERS) {
    let short = quota[t] - available[t];
    if (short <= 0) continue;
    quota[t] = available[t];
    for (const f of fallback[t]) {
      const room = available[f] - quota[f];
      const take = Math.min(room, short);
      if (take > 0) {
        quota[f] += take;
        short -= take;
      }
      if (!short) break;
    }
  }
  return quota;
}

export const DAILY_CHALLENGE_SIZE = 5;

/** Deterministic daily challenge: same (date, grade) → same questions, whoever asks first. */
export function dailyChallengeSeed(date: string, gradeId: string): string {
  return `daily:${date}:${gradeId}`;
}
