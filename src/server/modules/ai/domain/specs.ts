import type { LearnerProfile } from './learner-profile';
import type { Difficulty, QuestionType } from '@/shared/constants';

/** Everything a question generator needs (no personal data). */
export interface GenerationSpec {
  subjectCode: string;
  subjectName: string;
  gradeLevel: number;
  chapterTitle: string;
  topicTitle: string;
  difficulty: Difficulty;
  type: QuestionType;
  count: number;
  /** Stable seed so the offline mock is deterministic for the same request. */
  seed: string;
}

export type TutorMode = 'explain' | 'hint' | 'why_wrong';

export interface TutorQuestionContext {
  stem: string;
  type: QuestionType;
  options: { key: string; label: string }[];
  /** Passage-set questions: the reading passage the question is about. */
  passage?: { title: string; body: string } | null;
  /** Only present in why_wrong mode (after the student has answered). */
  correctAnswer?: string;
  studentAnswer?: string;
  explanation?: string;
  /** why_wrong only: the author's note on why the learner's chosen wrong answer is tempting. */
  trap?: { label: string; why: string };
  difficulty?: string;
}

/** Tutor request context. Contains no names or personal data — only grade level and content. */
export interface TutorSpec {
  mode: TutorMode;
  gradeLevel: number;
  subjectName: string | null;
  topicTitle: string | null;
  message: string;
  question: TutorQuestionContext | null;
  /** The learner's practice profile (aggregates only, no personal data). */
  profile?: LearnerProfile | null;
  /** Teaching text from the skill's published lesson, so explanations match the lessons. */
  lessonNotes?: string | null;
}

export function gradeBand(_level: number): 'early' | 'middle' | 'senior' {
  // SATGenius students are high-schoolers preparing for the SAT, whatever the program level.
  return 'senior';
}

export function isMathsSubject(code: string, name: string): boolean {
  return /^MATH/i.test(code) || /math/i.test(name);
}
