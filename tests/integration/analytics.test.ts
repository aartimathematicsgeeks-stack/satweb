import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { RoleCode } from '@/shared/constants';
import { createTestApp, type TestApp } from './harness';
import { publishedLesson, studentFixture, uuid } from './fixtures';

const RIGHT = { type: 'SINGLE_CHOICE', optionKey: 'B' } as const;
const WRONG = { type: 'SINGLE_CHOICE', optionKey: 'A' } as const;
const ROUTES = [
  'overview',
  'progress',
  'performance',
  'recommendations',
  'activity',
  'achievements',
  'exam-attempts',
];

describe('Analytics, recommendations and gamification', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(() => t.reset());

  it('scopes every child route to the owning parent or the child itself', async () => {
    const f = await studentFixture(t);
    const g = await studentFixture(t);
    const staff = await t.factory.staff([RoleCode.SUPER_ADMIN]);
    for (const r of ROUTES) {
      await t
        .call('GET', `/api/v1/students/${f.student.id}/${r}`, { token: f.parent.token })
        .expect(200);
      await t.call('GET', `/api/v1/students/${f.student.id}/${r}`, { token: f.token }).expect(200);
      await t
        .call('GET', `/api/v1/students/${f.student.id}/${r}`, { token: g.parent.token })
        .expect(404);
      await t.call('GET', `/api/v1/students/${f.student.id}/${r}`, { token: g.token }).expect(404);
      await t
        .call('GET', `/api/v1/students/${f.student.id}/${r}`, { token: staff.token })
        .expect(403);
    }
    await t.call('GET', `/api/v1/students/${f.student.id}/progress`).expect(401);
  });

  it('is honest when there is no data yet', async () => {
    const f = await studentFixture(t);
    await publishedLesson(t, f.a.chapter.id);
    const recs = await t
      .call('GET', `/api/v1/students/${f.student.id}/recommendations`, { token: f.parent.token })
      .expect(200);
    expect(recs.body).toHaveLength(1);
    expect(recs.body[0]).toMatchObject({
      kind: 'START_CHAPTER',
      target: { chapterId: f.a.chapter.id },
      evidence: { attempted: 0 },
    });
    expect(recs.body[0].parentMessage).toMatch(
      /hasn't completed any activities yet, so we don't have enough information/,
    );
    const perf = await t
      .call('GET', `/api/v1/students/${f.student.id}/performance`, { token: f.parent.token })
      .expect(200);
    expect(
      perf.body.topics.every(
        (x: { band: string; accuracy: unknown }) =>
          x.band === 'NOT_ENOUGH_DATA' && x.accuracy === null,
      ),
    ).toBe(true);
    const overview = await t
      .call('GET', `/api/v1/students/${f.student.id}/overview`, { token: f.parent.token })
      .expect(200);
    expect(overview.body).toMatchObject({ strengths: [], needsPractice: [], recentExams: [] });
    expect(overview.body.progress).toMatchObject({
      streak: { current: 0, activeToday: false },
      totals: { accuracy: null },
      level: { level: 1, title: 'Curious Explorer' },
    });
  });

  it('grounds recommendations and parent messages in the real numbers', async () => {
    const f = await studentFixture(t, {});
    await t.prisma.studentProfile.update({
      where: { id: f.student.id },
      data: { displayName: 'Asha' },
    });
    await t.factory.publishedQuestion(f.a.topic2.id);
    await t.prisma.studentTopicProgress.createMany({
      data: [
        {
          studentId: f.student.id,
          topicId: f.a.topic.id,
          attempted: 10,
          correct: 9,
          mastery: 0.9,
          lastPracticedAt: new Date(),
        },
        {
          studentId: f.student.id,
          topicId: f.a.topic2.id,
          attempted: 8,
          correct: 3,
          mastery: 0.35,
          lastPracticedAt: new Date(),
        },
      ],
    });
    const recs = await t
      .call('GET', `/api/v1/students/${f.student.id}/recommendations`, { token: f.parent.token })
      .expect(200);
    expect(recs.body[0]).toMatchObject({
      kind: 'PRACTICE_TOPIC',
      target: { topicId: f.a.topic2.id },
      evidence: { attempted: 8, correct: 3, accuracy: 0.38 },
      parentMessage:
        'Asha is doing well in Equivalent Fractions (9/10 correct) but needs more practice in Comparing Fractions (3/8 correct).',
    });
    const overview = await t
      .call('GET', `/api/v1/students/${f.student.id}/overview`, { token: f.parent.token })
      .expect(200);
    expect(overview.body.strengths.map((s: { id: string }) => s.id)).toEqual([f.a.topic.id]);
    expect(overview.body.needsPractice[0]).toMatchObject({
      id: f.a.topic2.id,
      band: 'NEEDS_PRACTICE',
      accuracy: 0.375,
    });
  });

  it('turns real practice into progress, performance, activity and achievements', async () => {
    const f = await studentFixture(t);
    const achievement = await t.prisma.achievement.create({
      data: {
        code: 'FIRST_CORRECT',
        name: 'First Steps',
        description: 'Answer your first question correctly!',
        icon: 'footsteps',
        criterion: 'QUESTIONS_CORRECT',
        threshold: 1,
        xpReward: 25,
      },
    });
    await t.prisma.achievement.create({
      data: {
        code: 'XP_50',
        name: 'XP Hunter',
        description: 'Earn 50 XP',
        icon: 'flash',
        criterion: 'XP_TOTAL',
        threshold: 50,
        xpReward: 10,
      },
    });
    for (let i = 0; i < 6; i++) await t.factory.publishedQuestion(f.a.topic.id);
    const s = (
      await t
        .call('POST', '/api/v1/practice/sessions', {
          token: f.token,
          body: { mode: 'TOPIC', topicId: f.a.topic.id },
        })
        .expect(201)
    ).body;
    const feedback = [];
    for (const [i, q] of s.questions.entries()) {
      const body = {
        questionId: q.question.questionId,
        response: i === 5 ? WRONG : RIGHT,
        timeTakenMs: 30_000,
        idempotencyKey: uuid(),
      };
      const res = await t
        .call('POST', `/api/v1/practice/sessions/${s.id}/answers`, { token: f.token, body })
        .expect(200);
      feedback.push({ body, res: res.body });
    }
    // First correct answer earned "First Steps" (+25 XP) which pushed XP past 50 → "XP Hunter" too.
    expect(feedback[0].res.newAchievements.map((a: { code: string }) => a.code)).toEqual([
      'FIRST_CORRECT',
    ]);
    const replay = await t
      .call('POST', `/api/v1/practice/sessions/${s.id}/answers`, {
        token: f.token,
        body: feedback[0].body,
      })
      .expect(200);
    expect(replay.body).toEqual(feedback[0].res);
    expect(feedback[5].res.topicMastery).toBe(0.7);
    await t
      .call('POST', `/api/v1/practice/sessions/${s.id}/complete`, { token: f.token })
      .expect(200);

    const notes = await t.prisma.notification.findMany({
      where: { type: 'ACHIEVEMENT_EARNED', userId: f.parent.user.id },
    });
    expect(notes.map((n) => n.title)).toHaveLength(2);

    const progress = (
      await t
        .call('GET', `/api/v1/students/${f.student.id}/progress`, { token: f.parent.token })
        .expect(200)
    ).body;
    // 5×10 correct + 2 effort + 10 session + 25 + 10 achievements = 97 XP → level 1 (level 2 at 100).
    expect(progress).toMatchObject({
      level: { level: 1, totalXp: 97, xpIntoLevel: 97, xpForNextLevel: 100 },
      streak: { current: 1, longest: 1, activeToday: true },
      totals: { questionsAttempted: 6, questionsCorrect: 5, accuracy: 0.8333, learningMinutes: 3 },
      achievementsEarned: 2,
      achievementsTotal: 2,
      todayMinutes: 3,
    });
    expect(progress.week).toHaveLength(7);
    expect(progress.week[6]).toMatchObject({ questionsAttempted: 6, questionsCorrect: 5, xp: 97 });

    const perf = (
      await t.call('GET', '/api/v1/student/performance', { token: f.token }).expect(200)
    ).body;
    const topic = perf.topics.find((x: { id: string }) => x.id === f.a.topic.id);
    expect(topic).toMatchObject({
      attempted: 6,
      correct: 5,
      accuracy: 0.8333,
      mastery: 0.7,
      band: 'DEVELOPING',
    });
    expect(perf.topics.find((x: { id: string }) => x.id === f.a.topic2.id)).toMatchObject({
      band: 'NOT_ENOUGH_DATA',
      accuracy: null,
    });
    expect(perf.subjects[0]).toMatchObject({ attempted: 6, correct: 5 });

    const activity = (
      await t
        .call('GET', `/api/v1/students/${f.student.id}/activity?days=7`, { token: f.parent.token })
        .expect(200)
    ).body;
    expect(activity.daily).toHaveLength(7);
    expect(activity.items.map((i: { type: string }) => i.type)).toEqual(
      expect.arrayContaining(['PRACTICE_COMPLETED', 'ACHIEVEMENT_EARNED']),
    );
    expect(activity.items.some((i: { type: string }) => i.type === 'PRACTICE_ANSWER')).toBe(false);

    const achievements = (
      await t.call('GET', '/api/v1/student/achievements', { token: f.token }).expect(200)
    ).body;
    expect(achievements.find((a: { id: string }) => a.id === achievement.id)).toMatchObject({
      progress: 1,
      xpReward: 25,
    });
    expect(achievements.every((a: { earnedAt: string | null }) => a.earnedAt)).toBe(true);

    // With gamification switched off, activity is still recorded but no XP is granted.
    await t.prisma.featureFlag.create({ data: { key: 'gamification.enabled', enabled: false } });
    t.c.flags.invalidate();
    const s2 = (
      await t
        .call('POST', '/api/v1/practice/sessions', {
          token: f.token,
          body: { mode: 'TOPIC', topicId: f.a.topic.id, questionCount: 1 },
        })
        .expect(201)
    ).body;
    const off = await t
      .call('POST', `/api/v1/practice/sessions/${s2.id}/answers`, {
        token: f.token,
        body: {
          questionId: s2.questions[0].question.questionId,
          response: RIGHT,
          timeTakenMs: 1000,
          idempotencyKey: uuid(),
        },
      })
      .expect(200);
    expect(off.body).toMatchObject({ xpAwarded: 0, newAchievements: [] });
    const p2 = await t.prisma.studentProgress.findFirstOrThrow({
      where: { studentId: f.student.id },
    });
    expect(p2).toMatchObject({ totalXp: 97, questionsAttempted: 7 });
  });

  it('keeps progress per class: a new class starts fresh, and moving back restores it', async () => {
    const f = await studentFixture(t, { gradeLevel: 2 });
    const medal = await t.prisma.achievement.create({
      data: {
        code: 'FIRST_CORRECT',
        name: 'First Steps',
        description: 'Answer your first question correctly!',
        icon: 'footsteps',
        criterion: 'QUESTIONS_CORRECT',
        threshold: 1,
        xpReward: 25,
      },
    });
    await t.factory.publishedQuestion(f.a.topic.id);
    const s = (
      await t
        .call('POST', '/api/v1/practice/sessions', {
          token: f.token,
          body: { mode: 'TOPIC', topicId: f.a.topic.id, questionCount: 1 },
        })
        .expect(201)
    ).body;
    await t
      .call('POST', `/api/v1/practice/sessions/${s.id}/answers`, {
        token: f.token,
        body: {
          questionId: s.questions[0].question.questionId,
          response: RIGHT,
          timeTakenMs: 1000,
          idempotencyKey: uuid(),
        },
      })
      .expect(200);
    await t
      .call('POST', `/api/v1/practice/sessions/${s.id}/complete`, { token: f.token })
      .expect(200);

    const get = async (r: string) =>
      (
        await t
          .call('GET', `/api/v1/students/${f.student.id}/${r}`, { token: f.parent.token })
          .expect(200)
      ).body;
    const snapshot = async () => {
      const [progress, achievements, activity, practice] = await Promise.all([
        get('progress'),
        get('achievements'),
        get('activity?days=7'),
        t.call('GET', '/api/v1/practice/sessions', { token: f.token }).expect(200),
      ]);
      return {
        xp: progress.level.totalXp as number,
        streak: progress.streak.current as number,
        answered: progress.totals.questionsAttempted as number,
        earned: progress.achievementsEarned as number,
        medal: achievements.find((a: { id: string }) => a.id === medal.id).earnedAt !== null,
        feed: activity.items.length as number,
        sessions: practice.body.total as number,
      };
    };
    const class2 = await snapshot();
    expect(class2).toMatchObject({ streak: 1, answered: 1, earned: 1, medal: true, sessions: 1 });
    expect(class2.xp).toBeGreaterThan(25);
    expect(class2.feed).toBeGreaterThan(0);

    // The parent moves the child up to Class 3: everything starts from zero.
    const class3 =
      (await t.prisma.grade.findUnique({ where: { level: 3 } })) ??
      (await t.prisma.grade.create({ data: { level: 3, name: 'Class 3' } }));
    await t.prisma.studentProfile.update({
      where: { id: f.student.id },
      data: { gradeId: class3.id },
    });
    expect(await snapshot()).toEqual({
      xp: 0,
      streak: 0,
      answered: 0,
      earned: 0,
      medal: false,
      feed: 0,
      sessions: 0,
    });

    // Medals can be earned again in the new class.
    await t.prisma.studentProgress.create({
      data: { studentId: f.student.id, gradeId: class3.id, questionsCorrect: 1 },
    });
    const again = await t.prisma.$transaction((tx) =>
      t.c.gamification.evaluateAchievements(tx, f.student.id),
    );
    expect(again.map((a) => a.code)).toEqual(['FIRST_CORRECT']);
    expect(await t.prisma.studentAchievement.count({ where: { studentId: f.student.id } })).toBe(2);
    expect((await snapshot()).xp).toBe(25);

    // While in Class 3, the parent can look back at Class 2 without changing the profile.
    const classes = await get('classes');
    expect(classes).toEqual([
      expect.objectContaining({ gradeId: class3.id, level: 3, current: true, totalXp: 25 }),
      expect.objectContaining({
        gradeId: f.a.grade.id,
        level: 2,
        current: false,
        totalXp: class2.xp,
        achievementsEarned: 1,
      }),
    ]);
    const back = `gradeId=${f.a.grade.id}`;
    const [oldProgress, oldMedals, oldActivity, oldOverview, oldPerformance, oldMocks] =
      await Promise.all([
        get(`progress?${back}`),
        get(`achievements?${back}`),
        get(`activity?days=7&${back}`),
        get(`overview?${back}`),
        get(`performance?${back}`),
        get(`exam-attempts?${back}`),
      ]);
    expect(oldProgress).toMatchObject({
      level: { totalXp: class2.xp },
      totals: { questionsAttempted: 1 },
      achievementsEarned: 1,
    });
    expect(oldMedals.find((a: { id: string }) => a.id === medal.id).earnedAt).not.toBeNull();
    expect(oldActivity.items.length).toBe(class2.feed);
    expect(oldOverview).toMatchObject({
      student: { grade: { level: 3 } },
      recommendations: [],
      levelSuggestion: null,
    });
    expect(oldPerformance.topics.map((x: { id: string }) => x.id)).toContain(f.a.topic.id);
    expect(oldMocks).toEqual([]);
    // The current class is unaffected by looking back.
    expect((await get('progress')).level.totalXp).toBe(25);

    // Back to Class 2: its progress is all still there.
    await t.prisma.studentProfile.update({
      where: { id: f.student.id },
      data: { gradeId: f.a.grade.id },
    });
    expect(await snapshot()).toEqual(class2);
  });
});
