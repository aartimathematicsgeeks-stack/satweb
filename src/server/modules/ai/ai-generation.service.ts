import { createLogger } from '@/server/lib/logger';
import { ErrorCode, QuestionSource } from '@/shared/constants';
import type { AiGenerationResult } from '@/shared/types';
import type { AiGenerateQuestionsInput, AiGeneratedQuestion } from '@/shared/validation';
import { AuditService } from '@/server/audit/audit.service';
import type { UserPrincipal } from '@/server/auth/principal';
import { FeatureFlagsService } from '@/server/flags/feature-flags.service';
import { AppError, Errors } from '@/server/http/errors';
import { PrismaService } from '@/server/db/prisma';
import {
  assertQuestionRefs,
  contentHashOf,
  createQuestionRecord,
} from '../questions/domain/question-writer';
import { QuestionsService } from '../questions/questions.service';
import {
  checkGeneratedQuestion,
  extractQuestionItems,
  validateGeneratedItem,
} from './domain/generation-checks';
import { buildGenerationPrompt } from './domain/prompts';
import { isMathsSubject, type GenerationSpec } from './domain/specs';
import { LlmError } from './llm/llm-provider';
import { LlmService } from './llm/llm.service';

const EXPECTED_TIME: Record<AiGeneratedQuestion['difficulty'], number> = {
  EASY: 45,
  MEDIUM: 75,
  HARD: 120,
  CHALLENGE: 180,
};

/**
 * AI-assisted question drafting for content staff. Every generated item is validated with the
 * strict schema and deterministic checks; survivors are stored as DRAFT (source AI_GENERATED)
 * and must go through human review before they can be published.
 */
export class AiGenerationService {
  private readonly logger = createLogger(AiGenerationService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly llm: LlmService,
    private readonly flags: FeatureFlagsService,
    private readonly audit: AuditService,
    private readonly questions: QuestionsService,
  ) {}

  async generate(
    principal: UserPrincipal,
    input: AiGenerateQuestionsInput,
  ): Promise<AiGenerationResult> {
    if (!(await this.flags.isEnabled('ai.question_generation')))
      throw Errors.featureDisabled('AI question generation');

    const topic = await this.prisma.topic.findUnique({
      where: { id: input.topicId },
      include: {
        concepts: { orderBy: { order: 'asc' }, select: { title: true } },
        chapter: {
          include: {
            subject: true,
            grade: true,
            syllabi: {
              include: {
                syllabusVersion: { include: { curriculum: { include: { country: true } } } },
              },
            },
          },
        },
      },
    });
    if (!topic)
      throw Errors.validation('Topic does not exist', [
        { path: 'topicId', message: 'Unknown topic' },
      ]);
    const examination = input.examinationId
      ? await this.prisma.examination.findUnique({
          where: { id: input.examinationId },
          select: { code: true, name: true },
        })
      : null;
    if (input.examinationId && !examination)
      throw Errors.validation('Examination does not exist', [
        { path: 'examinationId', message: 'Unknown examination' },
      ]);

    const { chapter } = topic;
    const curricula = chapter.syllabi.map((s) => s.syllabusVersion.curriculum);
    const countries = [...new Map(curricula.map((c) => [c.country.id, c.country])).values()];
    const prompt = buildGenerationPrompt({
      countries: countries.map((c) => c.name),
      curricula: [...new Set(curricula.map((c) => c.name))],
      gradeLabel: countries[0]?.gradeLabel ?? 'Grade',
      gradeLevel: chapter.grade.level,
      subjectName: chapter.subject.name,
      chapterTitle: chapter.title,
      topicTitle: topic.title,
      topicDescription: topic.description,
      concepts: topic.concepts.map((c) => c.title),
      difficulty: input.difficulty,
      type: input.questionType,
      count: input.count,
      examination,
      extraInstructions: input.extraInstructions,
    });
    const spec: GenerationSpec = {
      subjectCode: chapter.subject.code,
      subjectName: chapter.subject.name,
      gradeLevel: chapter.grade.level,
      chapterTitle: chapter.title,
      topicTitle: topic.title,
      difficulty: input.difficulty,
      type: input.questionType,
      count: input.count,
      seed: `${topic.id}:${input.difficulty}:${input.questionType}:${input.count}`,
    };

    const started = Date.now();
    let response;
    try {
      response = await this.llm.complete({
        system: prompt.system,
        messages: [{ role: 'user', content: prompt.user }],
        maxTokens: Math.min(4000, Math.max(800, 700 * input.count)),
        json: true,
        effort: 'high',
        mockTask: { kind: 'generate', spec },
      });
    } catch (e) {
      await this.log(
        principal,
        Date.now() - started,
        'ERROR',
        e instanceof LlmError ? e.code : 'UNKNOWN',
      );
      this.logger.warn(`AI generation failed: ${e instanceof Error ? e.message : String(e)}`);
      throw new AppError(
        502,
        ErrorCode.INTERNAL,
        'The AI provider is unavailable right now. Please try again later.',
      );
    }
    const latencyMs = Date.now() - started;

    const items = extractQuestionItems(response.text);
    if (!items) {
      await this.log(principal, latencyMs, 'ERROR', 'BAD_RESPONSE', response);
      throw new AppError(
        502,
        ErrorCode.INTERNAL,
        'The AI provider returned an unreadable response. Please try again.',
      );
    }

    const isMaths = isMathsSubject(chapter.subject.code, chapter.subject.name);
    const rejected: AiGenerationResult['rejected'] = [];
    const survivors: { index: number; q: AiGeneratedQuestion; hash: string }[] = [];
    const batchHashes = new Set<string>();
    items.slice(0, input.count).forEach((raw, index) => {
      const v = validateGeneratedItem(raw);
      if (!v.ok) return rejected.push({ index, errors: v.errors });
      const problems = checkGeneratedQuestion(v.question, {
        requestedType: input.questionType,
        isMaths,
      });
      const hash = contentHashOf({
        stem: v.question.stem,
        options: v.question.options,
        answerKey: v.question.answerKey,
      });
      if (batchHashes.has(hash)) problems.push('Duplicate of another question in this batch');
      if (problems.length) return rejected.push({ index, errors: problems });
      batchHashes.add(hash);
      survivors.push({ index, q: v.question, hash });
    });
    if (items.length > input.count)
      this.logger.warn(
        `AI returned ${items.length} questions; only the first ${input.count} were considered`,
      );

    if (survivors.length) {
      const existing = await this.prisma.question.findMany({
        where: { contentHash: { in: survivors.map((s) => s.hash) } },
        select: { contentHash: true },
      });
      const taken = new Set(existing.map((e) => e.contentHash));
      for (let i = survivors.length - 1; i >= 0; i--) {
        if (taken.has(survivors[i]!.hash)) {
          rejected.push({
            index: survivors[i]!.index,
            errors: ['Duplicate of an existing question in the bank'],
          });
          survivors.splice(i, 1);
        }
      }
    }
    rejected.sort((a, b) => a.index - b.index);

    const sourceReference = `ai:${this.llm.name}:${response.model}`;
    const createdIds = await this.prisma.$transaction(async (tx) => {
      const ids: string[] = [];
      const examinationIds = input.examinationId ? [input.examinationId] : [];
      if (survivors.length) await assertQuestionRefs(tx, { topicId: topic.id, examinationIds });
      for (const { q } of survivors) {
        ids.push(
          await createQuestionRecord(
            tx,
            {
              type: q.type,
              format: 'TEXT',
              difficulty: input.difficulty,
              stem: q.stem,
              options: q.options,
              answerKey: q.answerKey,
              explanation: q.explanation,
              hint: q.hint,
              marks: q.suggestedMarks,
              expectedTimeSec: EXPECTED_TIME[input.difficulty],
              learningObjective: q.learningObjective,
              assets: [],
              topicId: topic.id,
              conceptId: null,
              source: QuestionSource.AI_GENERATED,
              sourceReference,
              tags: ['ai-generated'],
              examinationIds,
            },
            {
              createdById: principal.userId,
              changeNote: 'Generated by AI: requires human review',
            },
          ),
        );
      }
      await tx.aiRequestLog.create({
        data: {
          feature: 'QUESTION_GENERATION',
          userId: principal.userId,
          provider: this.llm.name,
          model: response.model,
          promptTokens: response.usage.inputTokens,
          completionTokens: response.usage.outputTokens,
          latencyMs,
          status: ids.length ? 'SUCCESS' : 'REJECTED',
        },
      });
      await this.audit.record(
        principal,
        {
          action: 'ai.generate_questions',
          entityType: 'TOPIC',
          entityId: topic.id,
          metadata: {
            requested: input.count,
            created: ids.length,
            rejected: rejected.length,
            type: input.questionType,
            difficulty: input.difficulty,
            provider: this.llm.name,
            questionIds: ids,
          },
        },
        tx,
      );
      return ids;
    });

    return {
      created: await this.questions.listItems(createdIds),
      rejected,
      providerMode: this.llm.mode,
    };
  }

  private async log(
    principal: UserPrincipal,
    latencyMs: number,
    status: 'ERROR' | 'REJECTED',
    errorCode: string,
    response?: { model: string; usage: { inputTokens: number; outputTokens: number } },
  ) {
    await this.prisma.aiRequestLog.create({
      data: {
        feature: 'QUESTION_GENERATION',
        userId: principal.userId,
        provider: this.llm.name,
        model: response?.model ?? 'unknown',
        promptTokens: response?.usage.inputTokens ?? 0,
        completionTokens: response?.usage.outputTokens ?? 0,
        latencyMs,
        status,
        errorCode,
      },
    });
  }
}
