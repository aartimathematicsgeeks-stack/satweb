import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { randomUUID } from 'node:crypto';
import { CURRENT_CONSENT_VERSION, RoleCode } from '@/shared/constants';
import type { AiGenerationResult } from '@/shared/types';
import type { AnswerKey } from '@/shared/validation';
import { findExpressions } from '@/server/modules/ai/domain/arithmetic';
import { createTestApp, type TestApp } from './harness';

describe('AI module (mock provider)', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(() => t.reset());

  describe('POST /admin/ai/generate-questions', () => {
    it('stores verified DRAFT AI_GENERATED questions and rejects re-generated duplicates', async () => {
      const a = await t.factory.academics();
      const manager = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
      const body = { topicId: a.topic.id, difficulty: 'MEDIUM', questionType: 'NUMERIC', count: 3 };

      const res = await t
        .call('POST', '/api/v1/admin/ai/generate-questions', { token: manager.token, body: body })
        .expect(200);
      const result = res.body as AiGenerationResult;
      expect(result.providerMode).toBe('mock');
      expect(result.created).toHaveLength(3);
      expect(result.rejected).toEqual([]);
      for (const item of result.created) {
        expect(item.status).toBe('DRAFT');
        expect(item.source).toBe('AI_GENERATED');
        expect(item.publishedVersion).toBeNull();
      }

      const stored = await t.prisma.question.findMany({
        where: { id: { in: result.created.map((c) => c.id) } },
        include: { versions: true },
      });
      for (const q of stored) {
        expect(q.publishedVersionId).toBeNull();
        expect(q.status).toBe('DRAFT');
        const v = q.versions[0]!;
        const key = v.answerKey as unknown as AnswerKey;
        const expr = findExpressions(v.stem);
        expect(expr).toHaveLength(1);
        expect(key).toMatchObject({ type: 'NUMERIC', value: expr[0]!.value });
      }

      const log = await t.prisma.aiRequestLog.findMany({
        where: { feature: 'QUESTION_GENERATION' },
      });
      expect(log).toHaveLength(1);
      expect(log[0]).toMatchObject({
        status: 'SUCCESS',
        provider: 'mock',
        userId: manager.user.id,
      });
      expect(await t.prisma.auditLog.count({ where: { action: 'ai.generate_questions' } })).toBe(1);

      const again = await t
        .call('POST', '/api/v1/admin/ai/generate-questions', { token: manager.token, body: body })
        .expect(200);
      expect(again.body.created).toHaveLength(0);
      expect(again.body.rejected).toHaveLength(3);
      expect(again.body.rejected[0].errors.join(' ')).toMatch(/Duplicate/);
    });

    it('generates every question type for maths', async () => {
      const a = await t.factory.academics();
      const manager = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
      for (const questionType of [
        'SINGLE_CHOICE',
        'MULTIPLE_SELECT',
        'TRUE_FALSE',
        'FILL_BLANK',
        'MATCH',
      ]) {
        const res = await t
          .call('POST', '/api/v1/admin/ai/generate-questions', {
            token: manager.token,
            body: { topicId: a.topic.id, difficulty: 'EASY', questionType, count: 2 },
          })
          .expect(200);
        expect(res.body.created).toHaveLength(2);
        expect(res.body.created[0].type).toBe(questionType);
      }
    });

    it('requires ai.generate and the feature flag; validates the topic', async () => {
      const a = await t.factory.academics();
      const parent = await t.factory.parent();
      const reviewer = await t.factory.staff([RoleCode.CONTENT_REVIEWER]);
      const manager = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
      const body = { topicId: a.topic.id, difficulty: 'EASY', questionType: 'NUMERIC', count: 1 };
      await t
        .call('POST', '/api/v1/admin/ai/generate-questions', { token: parent.token, body: body })
        .expect(403);
      await t
        .call('POST', '/api/v1/admin/ai/generate-questions', { token: reviewer.token, body: body })
        .expect(403);
      await t
        .call('POST', '/api/v1/admin/ai/generate-questions', {
          token: manager.token,
          body: { ...body, topicId: randomUUID() },
        })
        .expect(400);

      await t.prisma.featureFlag.create({
        data: { key: 'ai.question_generation', enabled: false },
      });
      t.c.flags.invalidate();
      const res = await t
        .call('POST', '/api/v1/admin/ai/generate-questions', { token: manager.token, body: body })
        .expect(403);
      expect(res.body.error.code).toBe('FEATURE_DISABLED');
    });
  });

  describe('POST /ai/tutor', () => {
    // NOTE: the route is throttled to 10 requests/minute; this block stays within that budget.
    async function setup(
      opts: { aiEnabled?: boolean; consent?: boolean; entitled?: boolean } = {},
    ) {
      const a = await t.factory.academics();
      const parent = await t.factory.parent();
      const { student, token } = await t.factory.student(
        parent.user.parentProfile!.id,
        parent.user.id,
        a,
      );
      await t.prisma.studentProfile.update({
        where: { id: student.id },
        data: { aiTutorEnabled: opts.aiEnabled ?? true },
      });
      if (opts.consent ?? true)
        await t.prisma.consentRecord.create({
          data: {
            userId: parent.user.id,
            type: 'AI_FEATURES',
            version: CURRENT_CONSENT_VERSION,
            granted: true,
          },
        });
      if (opts.entitled ?? true)
        await t.prisma.entitlement.create({
          data: { userId: parent.user.id, featureKey: 'ai.tutor', source: 'ADMIN' },
        });
      const { question, version } = await t.factory.publishedQuestion(a.topic.id, {
        type: 'NUMERIC',
        options: [],
        answerKey: { type: 'NUMERIC', value: 19, tolerance: 0 },
        stem: 'Calculate $12 + 7$.',
      });
      return { a, parent, student, token, question, version };
    }

    it('enforces audience, per-profile switch, consent and entitlement', async () => {
      const s = await setup({ aiEnabled: false, consent: false, entitled: false });
      const msg = { message: 'How do I add big numbers?' };
      await t.call('POST', '/api/v1/ai/tutor', { token: s.parent.token, body: msg }).expect(403);

      let res = await t.call('POST', '/api/v1/ai/tutor', { token: s.token, body: msg }).expect(403);
      expect(res.body.error.message).toMatch(/turned off/);

      await t.prisma.studentProfile.update({
        where: { id: s.student.id },
        data: { aiTutorEnabled: true },
      });
      res = await t.call('POST', '/api/v1/ai/tutor', { token: s.token, body: msg }).expect(403);
      expect(res.body.error.message).toMatch(/allow AI features/);

      await t.prisma.consentRecord.create({
        data: {
          userId: s.parent.user.id,
          type: 'AI_FEATURES',
          version: CURRENT_CONSENT_VERSION,
          granted: true,
        },
      });
      res = await t.call('POST', '/api/v1/ai/tutor', { token: s.token, body: msg }).expect(402);
      expect(res.body.error.code).toBe('ENTITLEMENT_REQUIRED');
    });

    it('answers in mock mode, hides the answer in hint mode, logs only metadata, and enforces the daily cap', async () => {
      const s = await setup();
      const res = await t
        .call('POST', '/api/v1/ai/tutor', {
          token: s.token,
          body: {
            message: 'I am stuck, can I have a hint?',
            mode: 'hint',
            questionId: s.question.id,
          },
        })
        .expect(200);
      expect(res.body.providerMode).toBe('mock');
      expect(res.body.remainingToday).toBe(39);
      expect(res.body.reply).not.toMatch(/\b19\b/);
      expect(res.body.reply.length).toBeGreaterThan(10);

      const logs = await t.prisma.aiRequestLog.findMany({ where: { studentId: s.student.id } });
      expect(logs).toHaveLength(1);
      const serialised = JSON.stringify(logs[0]);
      expect(serialised).not.toMatch(/stuck|hint\?|12 \+ 7/);
      expect(logs[0]).toMatchObject({
        feature: 'TUTOR',
        status: 'SUCCESS',
        provider: 'mock',
        userId: null,
      });

      // why_wrong needs the practice session in which the question was answered.
      await t
        .call('POST', '/api/v1/ai/tutor', {
          token: s.token,
          body: {
            message: 'Why was I wrong?',
            mode: 'why_wrong',
            questionId: s.question.id,
            practiceSessionId: randomUUID(),
          },
        })
        .expect(404);

      await t.prisma.aiRequestLog.createMany({
        data: Array.from({ length: 39 }, () => ({
          feature: 'TUTOR' as const,
          studentId: s.student.id,
          provider: 'mock',
          model: 'm',
          status: 'SUCCESS' as const,
        })),
      });
      const capped = await t
        .call('POST', '/api/v1/ai/tutor', { token: s.token, body: { message: 'One more?' } })
        .expect(429);
      expect(capped.body.error.code).toBe('RATE_LIMITED');
    });

    it('refuses help with a question from an exam in progress', async () => {
      const s = await setup();
      const template = await t.prisma.examTemplate.create({
        data: { title: 'Mock', gradeId: s.a.grade.id, durationSec: 3600, status: 'PUBLISHED' },
      });
      const section = await t.prisma.examTemplateSection.create({
        data: { templateId: template.id, title: 'A', order: 0 },
      });
      const attempt = await t.prisma.examAttempt.create({
        data: {
          templateId: template.id,
          templateVersion: 1,
          studentId: s.student.id,
          status: 'PAUSED',
          configSnapshot: {},
          deadlineAt: new Date(Date.now() + 3600_000),
          startIdempotencyKey: randomUUID(),
        },
      });
      await t.prisma.examAttemptQuestion.create({
        data: {
          attemptId: attempt.id,
          sectionId: section.id,
          order: 1,
          questionId: s.question.id,
          questionVersionId: s.version.id,
          topicId: s.a.topic.id,
          subjectId: s.a.subject.id,
          marks: 1,
        },
      });
      const res = await t
        .call('POST', '/api/v1/ai/tutor', {
          token: s.token,
          body: { message: 'What is the answer?', mode: 'explain', questionId: s.question.id },
        })
        .expect(403);
      expect(res.body.error.message).toMatch(/not available during an exam/);
    });

    it('tailors the prompt to the learner profile without sending personal data', async () => {
      const s = await setup();
      await t.prisma.studentProfile.update({
        where: { id: s.student.id },
        data: {
          targetScore: 1450,
          practiceLevel: 'FOUNDATION',
          testDate: new Date(Date.now() + 21 * 86_400_000),
        },
      });
      await t.prisma.studentTopicProgress.create({
        data: {
          studentId: s.student.id,
          topicId: s.a.topic.id,
          attempted: 10,
          correct: 4,
          mastery: 0.38,
        },
      });
      await t.prisma.mistake.create({
        data: {
          studentId: s.student.id,
          questionId: s.question.id,
          questionVersionId: s.version.id,
          topicId: s.a.topic.id,
          source: 'PRACTICE',
          diagnosis: 'CALCULATION',
          missCount: 2,
          nextReviewAt: new Date(),
        },
      });
      await t.prisma.lesson.create({
        data: {
          chapterId: s.a.chapter.id,
          topicId: s.a.topic.id,
          title: 'Adding whole numbers',
          status: 'PUBLISHED',
          publishedAt: new Date(),
          publishedSnapshot: {
            title: 'Adding whole numbers',
            summary: null,
            objectives: ['Add in columns'],
            estimatedMinutes: 10,
            sections: [
              {
                id: randomUUID(),
                kind: 'CONCEPT',
                title: 'Column addition',
                order: 0,
                blocks: [{ type: 'paragraph', text: 'Line up the ones, then carry.' }],
              },
            ],
          },
        },
      });
      const spy = vi.spyOn(t.c.llm, 'complete');
      try {
        await t
          .call('POST', '/api/v1/ai/tutor', {
            token: s.token,
            body: { message: 'Explain this one', mode: 'explain', questionId: s.question.id },
          })
          .expect(200);
        const system = spy.mock.calls[0]![0].system;
        expect(system).toContain('LEARNER PROFILE:');
        expect(system).toContain('Target total SAT score: 1450');
        expect(system).toContain('Official SAT in about 3 weeks');
        expect(system).toContain('Practice level: Foundation');
        expect(system).toMatch(
          /This skill \(.+\): 38% mastery, 40% correct over 10 questions \(still building the basics\)/,
        );
        expect(system).toContain(
          'This exact question: missed 2 times (a repeat miss); likely reason: Calculation slip',
        );
        expect(system).toContain('GROUNDING:');
        expect(system).toContain('STYLE EXAMPLE');
        expect(system).toContain('LESSON NOTES:\nLesson: Adding whole numbers');
        expect(system).toContain('Line up the ones, then carry.');
        const student = await t.prisma.studentProfile.findUniqueOrThrow({
          where: { id: s.student.id },
        });
        expect(system).not.toContain(student.displayName);
        expect(system).not.toContain(s.student.id);
        expect(system).not.toContain(s.parent.user.email);
      } finally {
        spy.mockRestore();
      }
    });
  });
});
