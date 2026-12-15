import { ContentStatus, FeatureKey, FREE_TIER, WORKSHEET_DAILY_LIMIT } from '@/shared/constants';
import { gradeName } from '@/shared/copy/grade';
import type {
  PrintableAnswerDto,
  PrintableExamItem,
  PrintablePaperDto,
  PrintableSectionDto,
  PrintableSubjectItem,
  PrintablesCatalogDto,
} from '@/shared/types';
import type { AnswerKey, ExamPaperQuery, WorksheetQuery } from '@/shared/validation';
import { FeatureFlagsService } from '@/server/flags/feature-flags.service';
import { Errors } from '@/server/http/errors';
import { localDate } from '@/server/lib/dates';
import { json, num, PrismaService } from '@/server/db/prisma';
import {
  SERVABLE_QUESTION,
  StudentScopeService,
  type ContentScope,
} from '../analytics/student-scope.service';
import { EntitlementsService } from '../billing/entitlements.service';
import { arrangeQuestions, selectExamQuestions } from '../exams/domain/exam-selection';
import { seededRng } from '../exams/domain/random';
import { ExamCatalogService, templateTotals } from '../exams/exam-catalog.service';
import {
  ExamPoolService,
  ruleSpecs,
  TEMPLATE_STRUCTURE_INCLUDE,
  type TemplateWithStructure,
} from '../exams/exam-pool.service';
import { selectPractice, type PracticeCandidate } from '../practice/domain/selection';
import {
  QUESTION_VERSION_INCLUDE,
  toStudentQuestion,
  type QuestionVersionWithRelations,
} from '../questions/domain/question-mapper';
import { keepPassagesTogether } from '../questions/domain/passage';
import type { StudentWithSummary } from '../students/student-summary';
import {
  examPaperSeedKey,
  newPrintableSeed,
  numberSections,
  roundMarks,
  suggestedMinutes,
  worksheetSeedKey,
} from './domain/paper';

const EXAM_PAPER_INSTRUCTIONS =
  'Answer all questions. Write your answers clearly in the space provided.';
const WORKSHEET_INSTRUCTIONS =
  'Answer all questions. Show your work in the space provided, then check your answers.';

function className(s: StudentWithSummary): string {
  return gradeName(s.grade.level, s.country.gradeLabel);
}

interface PaperItem {
  version: QuestionVersionWithRelations;
  marks: number;
  negativeMarks: number;
}

/** Who a paper is printed for (name pre-printed). */
interface PaperTarget {
  className: string;
  studentName: string | null;
}

function studentTarget(s: StudentWithSummary): PaperTarget {
  return { className: className(s), studentName: s.displayName.trim() || null };
}

/**
 * Offline printables: exam papers generated from a published template with the SAME selection
 * logic as attempts, and chapter/topic worksheets from the practice pool. Nothing is persisted:
 * no attempt or session is created, and downloads never count against attempt limits.
 * These responses intentionally include the answer key — the online exam endpoints never do.
 * Papers are generated from a scope (one child's, or a class's) and a target (who it's printed
 * for); access is checked by the caller.
 */
export class PrintablesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly scopes: StudentScopeService,
    private readonly catalog: ExamCatalogService,
    private readonly pools: ExamPoolService,
    private readonly entitlements: EntitlementsService,
    private readonly flags: FeatureFlagsService,
  ) {}

  // ---------------------------------------------------------------- exam paper
  async examPaper(
    studentId: string,
    templateId: string,
    query: ExamPaperQuery,
  ): Promise<PrintablePaperDto> {
    await this.catalog.assertEnabled();
    const student = await this.scopes.student(studentId);
    const t = await this.catalog.publishedForStudent(templateId, student.gradeId);
    // Free papers for everyone. Paid papers need the plan, or one of the free plan's daily
    // downloads (shared with worksheets). The monthly free-attempt allowance is for online
    // attempts only — a paper isn't an attempt and doesn't consume one.
    if (t.isFree || (await this.entitlements.studentHasFeature(studentId, FeatureKey.MOCK_EXAMS)))
      return this.examPaperFor(t, query, studentTarget(student));
    const scopeKey = `exam:${t.id}`;
    const paper = await this.examPaperFor(t, query, studentTarget(student));
    if ((await this.downloadAllowance(studentId, scopeKey)) === 'record')
      await this.prisma.worksheetDownload.create({ data: { studentId, scopeKey } });
    return paper;
  }

  private async examPaperFor(
    t: TemplateWithStructure,
    query: ExamPaperQuery,
    target: PaperTarget,
  ): Promise<PrintablePaperDto> {
    const seed = query.seed ?? newPrintableSeed();
    const rng = seededRng(examPaperSeedKey(t.id, seed));
    const pools = await this.pools.pools(t);
    const { picks, shortages } = selectExamQuestions(ruleSpecs(t), pools, rng);
    if (shortages.length)
      throw Errors.conflict(
        "This paper can't be generated right now because there aren't enough questions available.",
        { shortages },
      );
    const arranged = arrangeQuestions(
      picks,
      t.sections.map((s) => s.id),
      t.shuffleQuestions,
      rng,
    );
    const versions = await this.versions(arranged.map((p) => p.candidate.versionId));
    const sections = numberSections<PaperItem>(
      t.sections.map((s) => ({
        title: s.title,
        instructions: s.instructions,
        items: arranged
          .filter((p) => p.rule.sectionId === s.id)
          .map((p) => ({
            version: versions.get(p.candidate.versionId) as QuestionVersionWithRelations,
            marks: p.rule.marks,
            negativeMarks: p.rule.negativeMarks,
          })),
      })),
    );
    const subjects = [...new Set(t.sections.flatMap((s) => (s.subject ? [s.subject.name] : [])))];
    return this.toPaper(sections, target, {
      kind: 'EXAM',
      title: t.title,
      subtitle: t.examination?.name ?? 'Mock test',
      subjectName: subjects.length ? subjects.join(', ') : null,
      durationMinutes: Math.round(t.durationSec / 60),
      totalMarks: templateTotals(t).totalMarks,
      instructions: t.instructions ?? EXAM_PAPER_INSTRUCTIONS,
      seed,
    });
  }

  // ---------------------------------------------------------------- worksheet
  async worksheet(studentId: string, query: WorksheetQuery): Promise<PrintablePaperDto> {
    const scope = await this.scopes.scope(studentId);
    const scopeKey = query.topicId ? `topic:${query.topicId}` : `chapter:${query.chapterId}`;
    // Build first, so a worksheet that can't exist (out of scope, no questions) says so.
    const paper = await this.worksheetFor(scope, query, studentTarget(scope.student));
    const allowance = await this.downloadAllowance(studentId, scopeKey);
    if (allowance === 'record')
      await this.prisma.worksheetDownload.create({ data: { studentId, scopeKey } });
    return paper;
  }

  /**
   * Free plan: FREE_TIER.worksheetsPerDay different chapter/topic worksheets per child per local
   * day. Re-opening, re-sizing or re-shuffling a worksheet already opened today is free. A paid
   * plan (unlimited practice or mock tests) has no limit. Teachers' class worksheets never count.
   */
  private async downloadAllowance(
    studentId: string,
    scopeKey: string,
  ): Promise<'unlimited' | 'already' | 'record'> {
    const used = await this.worksheetsToday(studentId);
    if (!used) return 'unlimited';
    if (used.has(scopeKey)) return 'already';
    if (used.size >= FREE_TIER.worksheetsPerDay)
      throw Errors.entitlementRequired(WORKSHEET_DAILY_LIMIT);
    return 'record';
  }

  /**
   * Free-plan downloads today (child's local day): chapter/topic worksheets and paid mock papers,
   * as scope keys; null on a paid plan (no limit).
   */
  private async worksheetsToday(studentId: string): Promise<Set<string> | null> {
    const [practice, mocks] = await Promise.all([
      this.entitlements.studentHasFeature(studentId, FeatureKey.UNLIMITED_PRACTICE),
      this.entitlements.studentHasFeature(studentId, FeatureKey.MOCK_EXAMS),
    ]);
    if (practice || mocks) return null;
    const student = await this.prisma.studentProfile.findUnique({
      where: { id: studentId },
      select: { timezone: true },
    });
    const tz = student?.timezone ?? 'UTC';
    const now = new Date();
    const today = localDate(now, tz);
    const recent = await this.prisma.worksheetDownload.findMany({
      where: { studentId, createdAt: { gte: new Date(now.getTime() - 36 * 3600_000) } },
      select: { scopeKey: true, createdAt: true },
    });
    return new Set(
      recent.filter((r) => localDate(r.createdAt, tz) === today).map((r) => r.scopeKey),
    );
  }

  private async worksheetFor(
    scope: ContentScope,
    query: WorksheetQuery,
    target: PaperTarget,
  ): Promise<PrintablePaperDto> {
    let topicIds: string[];
    let title: string;
    let chapterTitle: string;
    let subjectId: string;
    let key: { scope: 'chapter' | 'topic'; id: string };
    if (query.topicId) {
      const topic = scope.topics.find((x) => x.id === query.topicId);
      if (!topic) throw Errors.notFound('Topic');
      const chapter = scope.chapters.find((c) => c.id === topic.chapterId);
      topicIds = [topic.id];
      title = `${topic.title} worksheet`;
      chapterTitle = chapter?.title ?? '';
      subjectId = topic.subjectId;
      key = { scope: 'topic', id: topic.id };
    } else {
      const chapter = scope.chapters.find((x) => x.id === query.chapterId);
      if (!chapter) throw Errors.notFound('Chapter');
      topicIds = scope.topics.filter((t) => t.chapterId === chapter.id).map((t) => t.id);
      title = `${chapter.title} worksheet`;
      chapterTitle = chapter.title;
      subjectId = chapter.subjectId;
      key = { scope: 'chapter', id: chapter.id };
    }

    const rows = topicIds.length
      ? await this.prisma.question.findMany({
          where: {
            ...SERVABLE_QUESTION,
            topicId: { in: topicIds },
            ...(query.difficulty ? { publishedVersion: { difficulty: query.difficulty } } : {}),
          },
          select: {
            id: true,
            topicId: true,
            publishedVersionId: true,
            publishedVersion: { select: { difficulty: true } },
            topic: { select: { chapterId: true, chapter: { select: { subjectId: true } } } },
          },
        })
      : [];
    // No attempt history: the paper must depend only on the seed so it can be re-downloaded.
    const candidates: PracticeCandidate[] = rows.flatMap((r) =>
      r.publishedVersionId && r.publishedVersion
        ? [
            {
              questionId: r.id,
              versionId: r.publishedVersionId,
              topicId: r.topicId,
              chapterId: r.topic.chapterId,
              subjectId: r.topic.chapter.subjectId,
              difficulty: r.publishedVersion.difficulty,
              lastAttemptAt: null,
            },
          ]
        : [],
    );
    if (!candidates.length)
      throw Errors.conflict(
        "We don't have questions for this worksheet yet. Please try another topic or difficulty.",
      );
    const seed = query.seed ?? newPrintableSeed();
    const picked = selectPractice(
      candidates,
      query.count,
      query.difficulty ? 'topic' : 'difficulty',
      seededRng(
        worksheetSeedKey({ ...key, count: query.count, difficulty: query.difficulty, seed }),
      ),
    );
    const versions = await this.versions(picked.map((c) => c.versionId));
    // Questions of one reading passage are printed together, in passage order, under the passage.
    const items = keepPassagesTogether(
      picked.map((c) => {
        const version = versions.get(c.versionId) as QuestionVersionWithRelations;
        return { version, marks: num(version.marks), negativeMarks: 0 };
      }),
      (i) => ({ passageId: i.version.passageId, passageOrder: i.version.passageOrder }),
    );
    const subject = scope.subjects.find((s) => s.id === subjectId);
    return this.toPaper(
      numberSections<PaperItem>([{ title: 'Questions', instructions: null, items }]),
      target,
      {
        kind: 'WORKSHEET',
        title,
        subtitle: key.scope === 'topic' ? chapterTitle : 'Chapter worksheet',
        subjectName: subject?.name ?? null,
        durationMinutes: suggestedMinutes(items.map((i) => i.version.expectedTimeSec)),
        totalMarks: roundMarks(items.reduce((a, i) => a + i.marks, 0)),
        instructions: WORKSHEET_INSTRUCTIONS,
        seed,
      },
    );
  }

  // ---------------------------------------------------------------- catalogue
  /** Parent page: what can be printed for one child. */
  async catalogue(studentId: string): Promise<PrintablesCatalogDto> {
    const scope = await this.scopes.scope(studentId);
    const student = scope.student;
    const { exams, subjects } = await this.catalogueFor(scope, (templates) =>
      templates.some((t) => !t.isFree)
        ? this.entitlements.studentHasFeature(studentId, FeatureKey.MOCK_EXAMS)
        : Promise.resolve(false),
    );
    const used = await this.worksheetsToday(studentId);
    // Free plan: a paid paper can be downloaded while today's downloads last (or again, if it
    // was one of them).
    const left = used ? used.size < FREE_TIER.worksheetsPerDay : false;
    return {
      studentId: student.id,
      displayName: student.displayName,
      className: className(student),
      exams: used
        ? exams.map((e) => ({
            ...e,
            downloadable: e.downloadable || left || used.has(`exam:${e.id}`),
          }))
        : exams,
      subjects,
      worksheetsToday: used ? { limit: FREE_TIER.worksheetsPerDay, used: used.size } : null,
    };
  }

  private async catalogueFor(
    scope: ContentScope,
    hasMockPlan: (templates: TemplateWithStructure[]) => Promise<boolean>,
  ): Promise<{ exams: PrintableExamItem[]; subjects: PrintableSubjectItem[] }> {
    const examsOn = await this.flags.isEnabled('exams.enabled');
    const templates = examsOn
      ? await this.prisma.examTemplate.findMany({
          where: { gradeId: scope.gradeId, status: ContentStatus.PUBLISHED },
          include: TEMPLATE_STRUCTURE_INCLUDE,
          orderBy: [{ isFree: 'desc' }, { title: 'asc' }],
        })
      : [];
    const hasMock = await hasMockPlan(templates);
    const counts = scope.topics.length
      ? await this.prisma.question.groupBy({
          by: ['topicId'],
          where: { ...SERVABLE_QUESTION, topicId: { in: scope.topics.map((t) => t.id) } },
          _count: { _all: true },
        })
      : [];
    const perTopic = new Map(counts.map((c) => [c.topicId, c._count._all]));
    return {
      exams: templates.map((t) => {
        const totals = templateTotals(t);
        return {
          id: t.id,
          title: t.title,
          examination: t.examination,
          durationMinutes: Math.round(t.durationSec / 60),
          totalQuestions: totals.totalQuestions,
          totalMarks: totals.totalMarks,
          isFree: t.isFree,
          downloadable: t.isFree || hasMock,
        };
      }),
      subjects: scope.subjects.map((s) => ({
        id: s.id,
        name: s.name,
        color: s.color,
        chapters: scope.chapters
          .filter((c) => c.subjectId === s.id)
          .map((c) => {
            const topics = scope.topics
              .filter((t) => t.chapterId === c.id)
              .map((t) => ({
                id: t.id,
                title: t.title,
                questionsAvailable: perTopic.get(t.id) ?? 0,
              }));
            return {
              id: c.id,
              title: c.title,
              questionsAvailable: topics.reduce((a, t) => a + t.questionsAvailable, 0),
              topics,
            };
          }),
      })),
    };
  }

  // ---------------------------------------------------------------- teacher assignment
  /**
   * A teacher's class paper for a FIXED assignment: exactly the questions every student gets, in
   * the same order, with a blank Name line (no child's name on it).
   */
  async assignmentPaper(
    t: TemplateWithStructure,
    items: { sectionId: string; questionVersionId: string; marks: number; negativeMarks: number }[],
    meta: { title: string; subtitle: string; durationMinutes: number; seed: string },
  ): Promise<PrintablePaperDto> {
    const versions = await this.versions(items.map((i) => i.questionVersionId));
    const sections = numberSections<PaperItem>(
      t.sections.map((s) => ({
        title: s.title,
        instructions: s.instructions,
        items: items
          .filter((i) => i.sectionId === s.id)
          .map((i) => ({
            version: versions.get(i.questionVersionId) as QuestionVersionWithRelations,
            marks: i.marks,
            negativeMarks: i.negativeMarks,
          })),
      })),
    );
    const subjects = [...new Set(t.sections.flatMap((s) => (s.subject ? [s.subject.name] : [])))];
    return this.toPaper(
      sections,
      { className: gradeName(t.grade.level), studentName: null },
      {
        kind: 'EXAM',
        title: meta.title,
        subtitle: meta.subtitle,
        subjectName: subjects.length ? subjects.join(', ') : null,
        durationMinutes: meta.durationMinutes,
        totalMarks: roundMarks(items.reduce((a, i) => a + i.marks, 0)),
        instructions: t.instructions ?? EXAM_PAPER_INSTRUCTIONS,
        seed: meta.seed,
      },
    );
  }

  // ---------------------------------------------------------------- shared
  private async versions(ids: string[]): Promise<Map<string, QuestionVersionWithRelations>> {
    const rows = await this.prisma.questionVersion.findMany({
      where: { id: { in: ids } },
      include: QUESTION_VERSION_INCLUDE,
    });
    return new Map(rows.map((v) => [v.id, v]));
  }

  private toPaper(
    sections: ReturnType<typeof numberSections<PaperItem>>,
    target: PaperTarget,
    meta: Omit<PrintablePaperDto, 'sections' | 'answerKey' | 'generatedAt' | keyof PaperTarget>,
  ): PrintablePaperDto {
    const out: PrintableSectionDto[] = [];
    const answerKey: PrintableAnswerDto[] = [];
    for (const s of sections) {
      out.push({
        title: s.title,
        instructions: s.instructions,
        questions: s.items.map(({ number, item }) => ({
          number,
          marks: roundMarks(item.marks),
          negativeMarks: roundMarks(item.negativeMarks),
          // Authored option order: printed letters must match the answer key.
          question: toStudentQuestion(item.version),
        })),
      });
      for (const { number, item } of s.items)
        answerKey.push({
          number,
          correctAnswer: json<AnswerKey>(item.version.answerKey),
          explanation: item.version.explanation?.trim() || null,
          explanationAssets: item.version.assets
            .filter((a) => a.role === 'EXPLANATION')
            .map((a) => ({ url: a.url, alt: a.alt, role: 'EXPLANATION' as const })),
        });
    }
    return {
      ...meta,
      // A child's paper pre-prints their name; a class paper leaves the Name line blank.
      ...target,
      generatedAt: new Date().toISOString(),
      sections: out,
      answerKey,
    };
  }
}
