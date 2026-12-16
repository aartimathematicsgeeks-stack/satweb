import { MISTAKE_COPY, type MistakeType } from '@/shared/mistakes';

/**
 * What the tutor knows about how a learner is doing, built from their practice in the app.
 * Contains no personal data: no names, emails, ids, school or location. Only aggregates
 * (accuracy, mastery, mistake habits), skill titles and the learner's goal.
 */
export interface LearnerProfile {
  /** Total SAT score the learner is aiming for (400–1600), when the parent set one. */
  targetScore: number | null;
  /** Whole weeks until the next official SAT, when a future test date is set. */
  weeksToTest: number | null;
  practiceLevel: 'FOUNDATION' | 'STANDARD' | 'ADVANCED';
  /** All practice questions answered so far. */
  totalAnswered: number;
  /** Accuracy per SAT section, from skills with answers. */
  sections: { name: string; attempted: number; accuracy: number }[];
  /** The skill this conversation is about, when known and practised. */
  currentSkill: { title: string; attempted: number; accuracy: number; mastery: number } | null;
  /** Up to three secure and three shaky skills (at least MIN_ATTEMPTS answers each). */
  strongSkills: string[];
  weakSkills: string[];
  /** Most frequent reasons for missed questions recently (diagnosis or the learner's own report). */
  mistakeHabits: { type: MistakeType; count: number }[];
  /** How this exact question has gone before, when the learner has missed it. */
  thisQuestion: { timesMissed: number; reason: MistakeType | null } | null;
}

export const MIN_ATTEMPTS = 3;
const STRONG = 0.8;
const WEAK = 0.6;

export interface SkillRow {
  topicId: string;
  title: string;
  subject: string;
  attempted: number;
  correct: number;
  mastery: number;
}

export interface MistakeRow {
  diagnosis: MistakeType;
  selfReport: MistakeType | null;
  pace: MistakeType | null;
}

/** Pure assembly of the profile from query rows (kept separate so it can be unit tested). */
export function assembleProfile(input: {
  targetScore: number | null;
  testDate: Date | null;
  practiceLevel: LearnerProfile['practiceLevel'];
  skills: SkillRow[];
  currentTopicId: string | null;
  mistakes: MistakeRow[];
  thisQuestion: { missCount: number; reason: MistakeType | null } | null;
  now?: Date;
}): LearnerProfile {
  const now = input.now ?? new Date();
  const practised = input.skills.filter((s) => s.attempted > 0);

  const bySection = new Map<string, { attempted: number; correct: number }>();
  for (const s of practised) {
    const t = bySection.get(s.subject) ?? { attempted: 0, correct: 0 };
    t.attempted += s.attempted;
    t.correct += s.correct;
    bySection.set(s.subject, t);
  }
  const sections = [...bySection.entries()]
    .map(([name, t]) => ({ name, attempted: t.attempted, accuracy: t.correct / t.attempted }))
    .sort((a, b) => a.name.localeCompare(b.name));

  const solid = practised.filter((s) => s.attempted >= MIN_ATTEMPTS);
  const strongSkills = solid
    .filter((s) => s.mastery >= STRONG)
    .sort((a, b) => b.mastery - a.mastery)
    .slice(0, 3)
    .map((s) => s.title);
  const weakSkills = solid
    .filter((s) => s.mastery < WEAK)
    .sort((a, b) => a.mastery - b.mastery)
    .slice(0, 3)
    .map((s) => s.title);

  const current = input.currentTopicId
    ? practised.find((s) => s.topicId === input.currentTopicId)
    : undefined;

  const counts = new Map<MistakeType, number>();
  const bump = (t: MistakeType | null) => {
    if (t && t !== 'UNKNOWN') counts.set(t, (counts.get(t) ?? 0) + 1);
  };
  for (const m of input.mistakes) {
    bump(m.selfReport ?? m.diagnosis);
    bump(m.pace);
  }
  const mistakeHabits = [...counts.entries()]
    .filter(([, n]) => n >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([type, count]) => ({ type, count }));

  const days = input.testDate ? (input.testDate.getTime() - now.getTime()) / 86_400_000 : null;

  return {
    targetScore: input.targetScore,
    weeksToTest: days !== null && days > 0 ? Math.max(1, Math.round(days / 7)) : null,
    practiceLevel: input.practiceLevel,
    totalAnswered: practised.reduce((n, s) => n + s.attempted, 0),
    sections,
    currentSkill: current
      ? {
          title: current.title,
          attempted: current.attempted,
          accuracy: current.correct / current.attempted,
          mastery: current.mastery,
        }
      : null,
    strongSkills,
    weakSkills,
    mistakeHabits,
    thisQuestion: input.thisQuestion
      ? { timesMissed: input.thisQuestion.missCount, reason: input.thisQuestion.reason }
      : null,
  };
}

const pct = (x: number) => `${Math.round(x * 100)}%`;

function skillStage(mastery: number, attempted: number): string {
  if (attempted < MIN_ATTEMPTS) return 'too few answers to judge yet';
  if (mastery < 0.5) return 'still building the basics';
  if (mastery < STRONG) return 'partly secure';
  return 'secure';
}

const LEVEL_TEXT: Record<LearnerProfile['practiceLevel'], string> = {
  FOUNDATION: 'Foundation (more easier questions)',
  STANDARD: 'Standard',
  ADVANCED: 'Advanced (more harder questions)',
};

/** The profile as prompt lines. Facts only; how to use them lives in the system prompt. */
export function describeProfile(p: LearnerProfile): string {
  const lines: string[] = [];
  if (p.targetScore) lines.push(`Target total SAT score: ${p.targetScore}`);
  if (p.weeksToTest)
    lines.push(`Official SAT in about ${p.weeksToTest} week${p.weeksToTest === 1 ? '' : 's'}`);
  lines.push(`Practice level: ${LEVEL_TEXT[p.practiceLevel]}`);
  if (!p.totalAnswered) {
    lines.push('Practice so far: none yet (new learner; make no assumptions about strengths)');
    return lines.join('\n');
  }
  lines.push(`Practice questions answered: ${p.totalAnswered}`);
  for (const s of p.sections)
    lines.push(`${s.name}: ${pct(s.accuracy)} correct over ${s.attempted} questions`);
  if (p.currentSkill)
    lines.push(
      `This skill (${p.currentSkill.title}): ${pct(p.currentSkill.mastery)} mastery, ${pct(p.currentSkill.accuracy)} correct over ${p.currentSkill.attempted} questions (${skillStage(p.currentSkill.mastery, p.currentSkill.attempted)})`,
    );
  if (p.strongSkills.length) lines.push(`Secure skills: ${p.strongSkills.join('; ')}`);
  if (p.weakSkills.length) lines.push(`Shaky skills: ${p.weakSkills.join('; ')}`);
  if (p.mistakeHabits.length)
    lines.push(
      `Most common reasons for recent missed questions: ${p.mistakeHabits
        .map((h) => `${MISTAKE_COPY[h.type].label} (${h.count})`)
        .join(', ')}`,
    );
  if (p.thisQuestion)
    lines.push(
      `This exact question: missed ${p.thisQuestion.timesMissed} time${p.thisQuestion.timesMissed === 1 ? '' : 's'}${p.thisQuestion.timesMissed > 1 ? ' (a repeat miss)' : ''}${p.thisQuestion.reason ? `; likely reason: ${MISTAKE_COPY[p.thisQuestion.reason].label}` : ''}`,
    );
  return lines.join('\n');
}
