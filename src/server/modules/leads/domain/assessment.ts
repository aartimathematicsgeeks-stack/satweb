/**
 * Pure helpers for the free SAT diagnostic: question choice, scoring summary and bands.
 */
import { DIFFICULTY_RANK } from '@/shared/constants';
import type { AssessmentBand, AssessmentTopicResult } from '@/shared/types';
import type { Rng } from '../../exams/domain/random';
import { selectPractice, type PracticeCandidate } from '../../practice/domain/selection';

/**
 * Picks the questions: both sections spread across sections, a single section spreads across
 * difficulties and skills. Served easiest first so a student starts with confidence.
 */
export function selectAssessment(
  candidates: readonly PracticeCandidate[],
  count: number,
  mixed: boolean,
  rng: Rng,
): PracticeCandidate[] {
  const picked = selectPractice(candidates, count, mixed ? 'subject' : 'difficulty', rng);
  return [...picked].sort((a, b) => DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty]);
}

/** Same thresholds as the app's performance bands. */
export function bandOf(scorePercent: number): AssessmentBand {
  if (scorePercent >= 80) return 'strong';
  if (scorePercent >= 50) return 'developing';
  return 'needs_practice';
}

export interface ScoredItem {
  topicId: string;
  topicTitle: string;
  subjectCode: string;
  subjectName: string;
  isCorrect: boolean;
}

/** Stored in lead_assessments.breakdown. */
export interface LeadAssessmentBreakdown {
  subjects: { code: string; name: string; total: number; correct: number }[];
  topics: (AssessmentTopicResult & { id: string })[];
}

export function breakdownOf(items: readonly ScoredItem[]): LeadAssessmentBreakdown {
  const subjects = new Map<string, LeadAssessmentBreakdown['subjects'][number]>();
  const topics = new Map<string, LeadAssessmentBreakdown['topics'][number]>();
  for (const i of items) {
    const s = subjects.get(i.subjectCode) ?? {
      code: i.subjectCode,
      name: i.subjectName,
      total: 0,
      correct: 0,
    };
    s.total++;
    if (i.isCorrect) s.correct++;
    subjects.set(i.subjectCode, s);
    const t = topics.get(i.topicId) ?? {
      id: i.topicId,
      title: i.topicTitle,
      subjectName: i.subjectName,
      total: 0,
      correct: 0,
    };
    t.total++;
    if (i.isCorrect) t.correct++;
    topics.set(i.topicId, t);
  }
  return { subjects: [...subjects.values()], topics: [...topics.values()] };
}

/** Topics answered fully right, most questions first. */
export function strengthsOf(b: LeadAssessmentBreakdown, limit = 3): AssessmentTopicResult[] {
  return b.topics
    .filter((t) => t.correct === t.total)
    .sort((a, z) => z.total - a.total)
    .slice(0, limit)
    .map(({ id: _id, ...t }) => t);
}

/** Topics with mistakes, weakest first. */
export function focusOf(b: LeadAssessmentBreakdown, limit = 3): AssessmentTopicResult[] {
  return b.topics
    .filter((t) => t.correct < t.total)
    .sort((a, z) => a.correct / a.total - z.correct / z.total || z.total - a.total)
    .slice(0, limit)
    .map(({ id: _id, ...t }) => t);
}

export function percentOf(correct: number, total: number): number {
  return total ? Math.round((correct / total) * 100) : 0;
}

/** Trimmed, lower-cased: one lead per address however it was typed. */
export function normaliseEmail(email: string): string {
  return email.trim().toLowerCase();
}
