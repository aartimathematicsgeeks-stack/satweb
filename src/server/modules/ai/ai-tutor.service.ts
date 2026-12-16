import { createLogger } from '@/server/lib/logger';
import { ConsentType, ErrorCode, ExamAttemptStatus, FeatureKey } from '@/shared/constants';
import type { AiTutorReply } from '@/shared/types';
import type { AiTutorMessageInput, AnswerKey, QuestionResponse } from '@/shared/validation';
import type { StudentPrincipal } from '@/server/auth/principal';
import { localDate } from '@/server/lib/dates';
import { FeatureFlagsService } from '@/server/flags/feature-flags.service';
import { AppError, Errors } from '@/server/http/errors';
import { AppConfig } from '@/server/config/app-config';
import { json, PrismaService } from '@/server/db/prisma';
import { EntitlementsService } from '../billing/entitlements.service';
import {
  buildTutorSystemPrompt,
  buildTutorUserMessage,
  isOffTopicReply,
  offTopicRedirect,
} from './domain/prompts';
import { SERVABLE_LESSON } from '../analytics/student-scope.service';
import { readSnapshot } from '../learn/domain/lesson-snapshot';
import { assembleProfile, type LearnerProfile } from './domain/learner-profile';
import { lessonExcerpt } from './domain/lesson-excerpt';
import type { TutorQuestionContext, TutorSpec } from './domain/specs';
import { MISTAKE_COPY, type QuestionTrap } from '@/shared/mistakes';
import { revealsAnswer, sanitiseTutorReply, SAFE_HINT_NUDGE } from './domain/tutor-text';
import { LlmError, type LlmMessage } from './llm/llm-provider';
import { LlmService } from './llm/llm.service';

const ACTIVE_EXAM = [ExamAttemptStatus.IN_PROGRESS, ExamAttemptStatus.PAUSED];
/** Mistakes from this many days back shape the "most common reasons" line. */
const PROFILE_MISTAKE_DAYS = 90;

/** The author's note on why the learner's (single) wrong choice is tempting, when there is one. */
export function trapFor(
  traps: QuestionTrap[] | null,
  response: QuestionResponse,
): { label: string; why: string } | undefined {
  if (!traps?.length) return undefined;
  const hit =
    response.type === 'SINGLE_CHOICE'
      ? traps.find((t) => t.key === response.optionKey)
      : response.type === 'NUMERIC' && response.value.trim() !== ''
        ? traps.find((t) => t.value !== undefined && t.value === Number(response.value))
        : undefined;
  return hit?.why ? { label: MISTAKE_COPY[hit.type].label, why: hit.why } : undefined;
}

/** Human-readable answer text from an answer key (for why_wrong explanations only). */
export function describeAnswerKey(
  key: AnswerKey,
  options: { key: string; label: string }[],
): string {
  const label = (k: string) => `${k}) ${options.find((o) => o.key === k)?.label ?? ''}`.trim();
  switch (key.type) {
    case 'SINGLE_CHOICE':
      return label(key.correct);
    case 'MULTIPLE_SELECT':
      return key.correct.map(label).join(', ');
    case 'TRUE_FALSE':
      return key.correct ? 'True' : 'False';
    case 'FILL_BLANK':
      return key.blanks.map((b) => b.accepted[0] ?? '').join(', ');
    case 'NUMERIC':
      return `${key.value}${key.unit ? ` ${key.unit}` : ''}`;
    case 'MATCH':
      return Object.entries(key.pairs)
        .map(([l, r]) => `${label(l)} → ${label(r)}`)
        .join('; ');
  }
}

export function describeResponse(
  r: QuestionResponse,
  options: { key: string; label: string }[],
): string {
  const label = (k: string) => `${k}) ${options.find((o) => o.key === k)?.label ?? ''}`.trim();
  switch (r.type) {
    case 'SINGLE_CHOICE':
      return label(r.optionKey);
    case 'MULTIPLE_SELECT':
      return r.optionKeys.length ? r.optionKeys.map(label).join(', ') : '(nothing selected)';
    case 'TRUE_FALSE':
      return r.value ? 'True' : 'False';
    case 'FILL_BLANK':
      return r.values.join(', ') || '(blank)';
    case 'NUMERIC':
      return r.value || '(blank)';
    case 'MATCH':
      return Object.entries(r.pairs)
        .map(([l, rr]) => `${label(l)} → ${label(rr)}`)
        .join('; ');
  }
}

/**
 * Child-facing AI tutor. Privacy: no names or personal data are sent to the provider, and only
 * operational metadata is logged (never prompts or replies). Not available during exams.
 */
export class AiTutorService {
  private readonly logger = createLogger(AiTutorService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly llm: LlmService,
    private readonly flags: FeatureFlagsService,
    private readonly entitlements: EntitlementsService,
    private readonly config: AppConfig,
  ) {}

  async reply(principal: StudentPrincipal, input: AiTutorMessageInput): Promise<AiTutorReply> {
    if (!(await this.flags.isEnabled('ai.tutor'))) throw Errors.featureDisabled('The AI tutor');
    const studentId = principal.studentId;
    const student = await this.prisma.studentProfile.findFirst({
      where: { id: studentId, deletedAt: null },
      select: {
        aiTutorEnabled: true,
        timezone: true,
        targetScore: true,
        testDate: true,
        practiceLevel: true,
        grade: { select: { level: true } },
        parents: { select: { parent: { select: { userId: true } } } },
      },
    });
    if (!student) throw Errors.notFound('Student');
    if (!student.aiTutorEnabled)
      throw Errors.forbidden(
        'The AI tutor is turned off for this profile. A parent can turn it on in settings.',
        { reason: 'TUTOR_DISABLED_FOR_PROFILE' },
      );
    if (!(await this.hasAiConsent(student.parents.map((p) => p.parent.userId))))
      throw Errors.forbidden('A parent needs to allow AI features before the tutor can be used.', {
        reason: 'AI_CONSENT_REQUIRED',
      });
    if (!(await this.entitlements.studentHasFeature(studentId, FeatureKey.AI_TUTOR)))
      throw Errors.entitlementRequired(FeatureKey.AI_TUTOR);

    // No help of any kind while an exam is running.
    const activeExam = await this.prisma.examAttempt.findFirst({
      where: {
        studentId,
        OR: [
          { status: ExamAttemptStatus.PAUSED },
          { status: ExamAttemptStatus.IN_PROGRESS, deadlineAt: { gt: new Date() } },
        ],
      },
      select: { id: true },
    });
    if (activeExam)
      throw Errors.forbidden('The AI tutor is not available during an exam', {
        reason: 'EXAM_IN_PROGRESS',
      });

    const limit = this.config.env.AI_TUTOR_DAILY_LIMIT;
    const usedToday = await this.usedToday(studentId, student.timezone);
    if (usedToday >= limit) {
      await this.log(studentId, 0, 'RATE_LIMITED', 'DAILY_LIMIT');
      throw Errors.rateLimited('You have used all of today’s tutor messages. Come back tomorrow.');
    }

    const context = await this.buildContext(studentId, input);
    const [profile, lessonNotes] = await Promise.all([
      this.learnerProfile(studentId, student, context.topicId, input.questionId),
      this.lessonNotes(context.topicId),
    ]);
    const spec: TutorSpec = {
      mode: input.mode,
      gradeLevel: student.grade.level,
      subjectName: context.subjectName,
      topicTitle: context.topicTitle,
      message: input.message,
      question: context.question,
      profile,
      lessonNotes,
    };

    const messages: LlmMessage[] = input.history
      .filter((h) => h.text.trim())
      .map((h) => ({
        role: h.role === 'student' ? 'user' : 'assistant',
        content: h.text,
      }));
    while (messages[0]?.role === 'assistant') messages.shift();
    messages.push({ role: 'user', content: buildTutorUserMessage(spec) });

    const started = Date.now();
    let response;
    try {
      response = await this.llm.complete({
        system: buildTutorSystemPrompt(spec),
        messages,
        maxTokens: this.config.env.AI_MAX_OUTPUT_TOKENS,
        effort: 'medium',
        mockTask: { kind: 'tutor', spec },
      });
    } catch (e) {
      // The provider declined (safety): answer with the same redirect as an off-topic message.
      if (e instanceof LlmError && e.code === 'REFUSED') {
        await this.log(studentId, Date.now() - started, 'SUCCESS', 'REFUSED');
        return {
          reply: offTopicRedirect(spec),
          remainingToday: Math.max(0, limit - usedToday - 1),
          providerMode: this.llm.mode,
        };
      }
      const code = e instanceof LlmError ? e.code : 'UNKNOWN';
      const detail = e instanceof LlmError ? e.detail : null;
      // errorCode keeps the provider's sanitised reason so failures can be diagnosed.
      await this.log(
        studentId,
        Date.now() - started,
        'ERROR',
        detail ? `${code}: ${detail}`.slice(0, 190) : code,
      );
      this.logger.warn(`AI tutor request failed: ${code}${detail ? ` (${detail})` : ''}`);
      throw new AppError(
        503,
        ErrorCode.INTERNAL,
        'The tutor is unavailable right now. Please try again in a little while.',
      );
    }

    // Out-of-scope messages get a fixed redirect, never model-written text.
    const offTopic = isOffTopicReply(response.text);
    let reply = offTopic ? offTopicRedirect(spec) : sanitiseTutorReply(response.text);
    if (!offTopic && input.mode === 'hint' && context.answerKey && context.question) {
      if (revealsAnswer(reply, context.answerKey, context.question.options, context.question.stem))
        reply = SAFE_HINT_NUDGE;
    }
    if (!reply) reply = SAFE_HINT_NUDGE;

    await this.log(
      studentId,
      Date.now() - started,
      'SUCCESS',
      offTopic ? 'OFF_TOPIC' : null,
      response,
    );
    return {
      reply,
      remainingToday: Math.max(0, limit - usedToday - 1),
      providerMode: this.llm.mode,
    };
  }

  private async hasAiConsent(parentUserIds: string[]): Promise<boolean> {
    for (const userId of parentUserIds) {
      const latest = await this.prisma.consentRecord.findFirst({
        where: { userId, type: ConsentType.AI_FEATURES },
        orderBy: { createdAt: 'desc' },
        select: { granted: true },
      });
      if (latest?.granted) return true;
    }
    return false;
  }

  /** Successful tutor messages since the start of the student's local day. */
  private async usedToday(studentId: string, timeZone: string): Promise<number> {
    const now = new Date();
    const rows = await this.prisma.aiRequestLog.findMany({
      where: {
        studentId,
        feature: 'TUTOR',
        status: 'SUCCESS',
        createdAt: { gte: new Date(now.getTime() - 48 * 3600_000) },
      },
      select: { createdAt: true },
    });
    const today = localDate(now, timeZone);
    return rows.filter((r) => localDate(r.createdAt, timeZone) === today).length;
  }

  private async buildContext(
    studentId: string,
    input: AiTutorMessageInput,
  ): Promise<{
    subjectName: string | null;
    topicTitle: string | null;
    topicId: string | null;
    question: TutorQuestionContext | null;
    answerKey: AnswerKey | null;
  }> {
    let subjectName: string | null = null;
    let topicTitle: string | null = null;
    if (input.topicId) {
      const topic = await this.prisma.topic.findUnique({
        where: { id: input.topicId },
        select: { title: true, chapter: { select: { subject: { select: { name: true } } } } },
      });
      if (!topic) throw Errors.notFound('Topic');
      topicTitle = topic.title;
      subjectName = topic.chapter.subject.name;
    }

    if (input.mode === 'why_wrong' && (!input.questionId || !input.practiceSessionId))
      throw Errors.validation(
        'questionId and practiceSessionId are required to explain a wrong answer',
        [{ path: 'practiceSessionId', message: 'Required for why_wrong' }],
      );
    if (!input.questionId)
      return {
        subjectName,
        topicTitle,
        topicId: input.topicId ?? null,
        question: null,
        answerKey: null,
      };

    const question = await this.prisma.question.findUnique({
      where: { id: input.questionId },
      select: {
        publishedVersionId: true,
        archivedAt: true,
        topic: {
          select: {
            id: true,
            title: true,
            chapter: { select: { subject: { select: { name: true } } } },
          },
        },
      },
    });
    if (!question || !question.publishedVersionId || question.archivedAt)
      throw Errors.notFound('Question');

    const inExam = await this.prisma.examAttemptQuestion.findFirst({
      where: { questionId: input.questionId, attempt: { studentId, status: { in: ACTIVE_EXAM } } },
      select: { id: true },
    });
    if (inExam)
      throw Errors.forbidden('The AI tutor is not available during an exam', {
        reason: 'EXAM_IN_PROGRESS',
      });

    let versionId = question.publishedVersionId;
    let studentResponse: QuestionResponse | null = null;
    if (input.mode === 'why_wrong') {
      const attempt = await this.prisma.questionAttempt.findFirst({
        where: {
          studentId,
          sessionId: input.practiceSessionId,
          questionId: input.questionId,
          session: { studentId },
        },
        select: { questionVersionId: true, response: true },
      });
      if (!attempt) throw Errors.notFound('Answered question in this practice session');
      versionId = attempt.questionVersionId;
      studentResponse = json<QuestionResponse>(attempt.response);
    }

    const version = await this.prisma.questionVersion.findUniqueOrThrow({
      where: { id: versionId },
      select: {
        type: true,
        stem: true,
        answerKey: true,
        explanation: true,
        difficulty: true,
        traps: true,
        options: { orderBy: { order: 'asc' }, select: { key: true, label: true } },
        passage: { select: { title: true, body: true } },
      },
    });
    const answerKey = json<AnswerKey>(version.answerKey);
    const ctx: TutorQuestionContext = {
      stem: version.stem,
      type: version.type,
      options: version.options,
      // Passage-set questions can't be discussed without the passage they are about.
      passage: version.passage,
      difficulty: version.difficulty,
    };
    if (input.mode === 'why_wrong') {
      ctx.correctAnswer = describeAnswerKey(answerKey, version.options);
      ctx.studentAnswer = studentResponse
        ? describeResponse(studentResponse, version.options)
        : undefined;
      ctx.explanation = version.explanation;
      ctx.trap = studentResponse
        ? trapFor(json<QuestionTrap[] | null>(version.traps), studentResponse)
        : undefined;
    }
    return {
      subjectName: subjectName ?? question.topic.chapter.subject.name,
      topicTitle: topicTitle ?? question.topic.title,
      topicId: input.topicId ?? question.topic.id,
      question: ctx,
      answerKey,
    };
  }

  /**
   * The learner's practice profile for personalising replies: section accuracy, this skill's
   * mastery, secure and shaky skills, recent mistake habits and how this question went before.
   * Aggregates and skill titles only; nothing that identifies the learner.
   */
  private async learnerProfile(
    studentId: string,
    student: {
      targetScore: number | null;
      testDate: Date | null;
      practiceLevel: LearnerProfile['practiceLevel'];
    },
    topicId: string | null,
    questionId: string | undefined,
  ): Promise<LearnerProfile> {
    const [skills, mistakes, thisMistake] = await Promise.all([
      this.prisma.studentTopicProgress.findMany({
        where: { studentId, attempted: { gt: 0 } },
        select: {
          topicId: true,
          attempted: true,
          correct: true,
          mastery: true,
          topic: {
            select: { title: true, chapter: { select: { subject: { select: { name: true } } } } },
          },
        },
      }),
      this.prisma.mistake.findMany({
        where: {
          studentId,
          lastMissedAt: { gte: new Date(Date.now() - PROFILE_MISTAKE_DAYS * 86_400_000) },
        },
        select: { diagnosis: true, selfReport: true, pace: true },
        orderBy: { lastMissedAt: 'desc' },
        take: 200,
      }),
      questionId
        ? this.prisma.mistake.findUnique({
            where: { studentId_questionId: { studentId, questionId } },
            select: { missCount: true, diagnosis: true, selfReport: true },
          })
        : null,
    ]);
    return assembleProfile({
      targetScore: student.targetScore,
      testDate: student.testDate,
      practiceLevel: student.practiceLevel,
      skills: skills.map((s) => ({
        topicId: s.topicId,
        title: s.topic.title,
        subject: s.topic.chapter.subject.name,
        attempted: s.attempted,
        correct: s.correct,
        mastery: Number(s.mastery),
      })),
      currentTopicId: topicId,
      mistakes,
      thisQuestion: thisMistake
        ? {
            missCount: thisMistake.missCount,
            reason: thisMistake.selfReport ?? thisMistake.diagnosis,
          }
        : null,
    });
  }

  /** Teaching text of the skill's first servable lesson, or null when it has none. */
  private async lessonNotes(topicId: string | null): Promise<string | null> {
    if (!topicId) return null;
    const lesson = await this.prisma.lesson.findFirst({
      where: { ...SERVABLE_LESSON, topicId },
      orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
      select: { publishedSnapshot: true },
    });
    const snap = lesson ? readSnapshot(lesson.publishedSnapshot) : null;
    return snap ? lessonExcerpt(snap) : null;
  }

  /** Metadata only — never the prompt, the child's message or the reply. */
  private async log(
    studentId: string,
    latencyMs: number,
    status: 'SUCCESS' | 'ERROR' | 'RATE_LIMITED',
    errorCode: string | null,
    response?: { model: string; usage: { inputTokens: number; outputTokens: number } },
  ) {
    await this.prisma.aiRequestLog.create({
      data: {
        feature: 'TUTOR',
        studentId,
        provider: this.llm.name,
        model: response?.model ?? 'n/a',
        promptTokens: response?.usage.inputTokens ?? 0,
        completionTokens: response?.usage.outputTokens ?? 0,
        latencyMs,
        status,
        errorCode,
      },
    });
  }
}
