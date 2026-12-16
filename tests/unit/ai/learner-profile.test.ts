import { describe, expect, it } from 'vitest';
import { trapFor } from '@/server/modules/ai/ai-tutor.service';
import {
  assembleProfile,
  describeProfile,
  type SkillRow,
} from '@/server/modules/ai/domain/learner-profile';
import { buildTutorSystemPrompt } from '@/server/modules/ai/domain/prompts';
import type { TutorSpec } from '@/server/modules/ai/domain/specs';
import { sanitiseTutorReply } from '@/server/modules/ai/domain/tutor-text';

const NOW = new Date('2026-12-16T12:00:00Z');
const skill = (over: Partial<SkillRow>): SkillRow => ({
  topicId: 't',
  title: 'Skill',
  subject: 'Math',
  attempted: 5,
  correct: 3,
  mastery: 0.6,
  ...over,
});

describe('assembleProfile', () => {
  const skills = [
    skill({ topicId: 'lin', title: 'Linear equations', attempted: 10, correct: 9, mastery: 0.9 }),
    skill({ topicId: 'geo', title: 'Circles', attempted: 6, correct: 2, mastery: 0.3 }),
    skill({ topicId: 'new', title: 'Ratios', attempted: 2, correct: 0, mastery: 0.1 }),
    skill({
      topicId: 'tr',
      title: 'Transitions',
      subject: 'Reading and Writing',
      attempted: 8,
      correct: 6,
      mastery: 0.85,
    }),
  ];

  it('summarises sections, secure and shaky skills, habits and the current skill', () => {
    const p = assembleProfile({
      targetScore: 1500,
      testDate: new Date('2027-01-13T00:00:00Z'),
      practiceLevel: 'STANDARD',
      skills,
      currentTopicId: 'geo',
      mistakes: [
        { diagnosis: 'CALCULATION', selfReport: null, pace: null },
        { diagnosis: 'CONCEPT', selfReport: 'CALCULATION', pace: 'RUSHED' },
        { diagnosis: 'TRAP', selfReport: null, pace: 'RUSHED' },
        { diagnosis: 'UNKNOWN', selfReport: null, pace: null },
        { diagnosis: 'MISREAD', selfReport: null, pace: null },
      ],
      thisQuestion: { missCount: 1, reason: 'TRAP' },
      now: NOW,
    });
    expect(p.weeksToTest).toBe(4);
    expect(p.totalAnswered).toBe(26);
    expect(p.sections).toEqual([
      { name: 'Math', attempted: 18, accuracy: 11 / 18 },
      { name: 'Reading and Writing', attempted: 8, accuracy: 0.75 },
    ]);
    expect(p.strongSkills).toEqual(['Linear equations', 'Transitions']);
    // Ratios has too few answers to call it shaky.
    expect(p.weakSkills).toEqual(['Circles']);
    // The learner's own report wins over the diagnosis; singletons and UNKNOWN are left out.
    expect(p.mistakeHabits).toEqual([
      { type: 'CALCULATION', count: 2 },
      { type: 'RUSHED', count: 2 },
    ]);
    expect(p.currentSkill).toEqual({
      title: 'Circles',
      attempted: 6,
      accuracy: 2 / 6,
      mastery: 0.3,
    });

    const text = describeProfile(p);
    expect(text).toContain('Target total SAT score: 1500');
    expect(text).toContain('Official SAT in about 4 weeks');
    expect(text).toContain('Math: 61% correct over 18 questions');
    expect(text).toContain(
      'This skill (Circles): 30% mastery, 33% correct over 6 questions (still building the basics)',
    );
    expect(text).toContain('Shaky skills: Circles');
    expect(text).toContain('Calculation slip (2), Rushed (2)');
    expect(text).toContain('This exact question: missed 1 time; likely reason: Tempting trap');
  });

  it('says so for a new learner and ignores a past test date', () => {
    const p = assembleProfile({
      targetScore: null,
      testDate: new Date('2026-11-01T00:00:00Z'),
      practiceLevel: 'FOUNDATION',
      skills: [],
      currentTopicId: null,
      mistakes: [],
      thisQuestion: null,
      now: NOW,
    });
    expect(p.weeksToTest).toBeNull();
    const text = describeProfile(p);
    expect(text).toContain('none yet');
    expect(text).not.toContain('Target');
  });
});

describe('tutor prompt', () => {
  const spec: TutorSpec = {
    mode: 'why_wrong',
    gradeLevel: 11,
    subjectName: 'Math',
    topicTitle: 'Circles',
    message: 'why?',
    question: {
      stem: 'Area of a circle with radius 3?',
      type: 'SINGLE_CHOICE',
      options: [
        { key: 'A', label: '6π' },
        { key: 'B', label: '9π' },
      ],
      studentAnswer: 'A) 6π',
      correctAnswer: 'B) 9π',
      trap: { label: 'Concept gap', why: '6π is the circumference, not the area.' },
    },
  };

  it('keeps the reply grounded in the question and adds the profile only when there is one', () => {
    const without = buildTutorSystemPrompt(spec);
    expect(without).toContain('GROUNDING:');
    expect(without).toContain('Never claim a different answer is correct');
    expect(without).toContain(
      'If the learner asks about a different question or topic, treat it as out of scope',
    );
    expect(without).toContain(
      "Author note on the learner's choice (Concept gap): 6π is the circumference",
    );
    expect(without).not.toContain('LEARNER PROFILE');

    const profile = assembleProfile({
      targetScore: 1400,
      testDate: null,
      practiceLevel: 'ADVANCED',
      skills: [skill({ topicId: 'c', title: 'Circles' })],
      currentTopicId: 'c',
      mistakes: [],
      thisQuestion: null,
      now: NOW,
    });
    const withProfile = buildTutorSystemPrompt({ ...spec, profile });
    expect(withProfile).toContain('PERSONALISE using LEARNER PROFILE');
    expect(withProfile).toContain('LEARNER PROFILE:\nTarget total SAT score: 1400');
    // The profile comes after the context, at the end of the system prompt.
    expect(withProfile.indexOf('LEARNER PROFILE:')).toBeGreaterThan(
      withProfile.indexOf('CONTEXT:'),
    );
  });
});

describe('trapFor', () => {
  const traps = [
    { key: 'A', type: 'CONCEPT' as const, why: 'Circumference, not area.' },
    { value: 12, type: 'CALCULATION' as const, why: 'Doubled instead of squared.' },
  ];
  it('finds the note for the chosen option or number', () => {
    expect(trapFor(traps, { type: 'SINGLE_CHOICE', optionKey: 'A' })).toEqual({
      label: 'Concept gap',
      why: 'Circumference, not area.',
    });
    expect(trapFor(traps, { type: 'NUMERIC', value: '12' })?.label).toBe('Calculation slip');
    expect(trapFor(traps, { type: 'SINGLE_CHOICE', optionKey: 'C' })).toBeUndefined();
    expect(trapFor(null, { type: 'SINGLE_CHOICE', optionKey: 'A' })).toBeUndefined();
  });
});

describe('sanitiseTutorReply', () => {
  it('keeps inequalities but strips HTML tags', () => {
    expect(sanitiseTutorReply('If $x < 3$ and $y > 1$, then…')).toBe(
      'If $x < 3$ and $y > 1$, then…',
    );
    expect(sanitiseTutorReply('Try <b>this</b> <a href="x">step</a>')).toBe('Try this step');
  });
});
