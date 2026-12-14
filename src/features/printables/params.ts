/**
 * URL <-> request parameters for printable pages (pure, unit-tested).
 * Worksheet pages: ?chapterId=…|topicId=…&count=15&difficulty=HARD&seed=…
 */
import { DIFFICULTIES, type Difficulty } from '@/shared/constants';
import {
  WORKSHEET_DEFAULT_QUESTIONS,
  WORKSHEET_MAX_QUESTIONS,
  WORKSHEET_MIN_QUESTIONS,
  type WorksheetQueryInput,
} from '@/shared/validation';

type Params = Pick<URLSearchParams, 'get'>;

const SEED = /^[A-Za-z0-9-]{1,32}$/;

export function readSeed(params: Params): string | undefined {
  const s = params.get('seed')?.trim();
  return s && SEED.test(s) ? s : undefined;
}

export function readCount(params: Params): number {
  const n = Number.parseInt(params.get('count') ?? '', 10);
  if (!Number.isFinite(n)) return WORKSHEET_DEFAULT_QUESTIONS;
  return Math.min(WORKSHEET_MAX_QUESTIONS, Math.max(WORKSHEET_MIN_QUESTIONS, n));
}

export function readDifficulty(params: Params): Difficulty | undefined {
  const d = params.get('difficulty');
  return d && (DIFFICULTIES as readonly string[]).includes(d) ? (d as Difficulty) : undefined;
}

/** null when neither chapterId nor topicId is present. topicId wins when both are given. */
export function readWorksheetQuery(params: Params): WorksheetQueryInput | null {
  const common = {
    count: readCount(params),
    difficulty: readDifficulty(params),
    seed: readSeed(params),
  };
  const topicId = params.get('topicId');
  if (topicId) return { topicId, ...common };
  const chapterId = params.get('chapterId');
  if (chapterId) return { chapterId, ...common };
  return null;
}

/** Builds a query string for a worksheet link (only non-default values). */
export function worksheetSearch(q: {
  chapterId?: string;
  topicId?: string;
  count?: number;
  difficulty?: Difficulty;
  seed?: string;
  from?: string;
}): string {
  const p = new URLSearchParams();
  if (q.topicId) p.set('topicId', q.topicId);
  else if (q.chapterId) p.set('chapterId', q.chapterId);
  if (q.count && q.count !== WORKSHEET_DEFAULT_QUESTIONS) p.set('count', String(q.count));
  if (q.difficulty) p.set('difficulty', q.difficulty);
  if (q.seed) p.set('seed', q.seed);
  if (q.from) p.set('from', q.from);
  return `?${p.toString()}`;
}

/** A fresh seed for "New paper" (8 hex chars). */
export function newSeed(): string {
  const bytes = new Uint8Array(4);
  globalThis.crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}
