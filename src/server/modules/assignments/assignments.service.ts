import {
  AssignmentKind,
  AssignmentSelection,
  ContentStatus,
  ExamAttemptStatus,
  type Difficulty,
} from '@/shared/constants';
import { gradeName } from '@/shared/copy/grade';
import type {
  AssignmentDetail,
  AssignmentOptions,
  AssignmentStaffItem,
  AssignmentSummary,
  ExamAttemptState,
  LeaderboardRow,
  PrintablePaperDto,
  RankPoint,
  StudentAssignmentItem,
  StudentAssignments,
} from '@/shared/types';
import type { AssignmentListQuery, CreateAssignmentInput } from '@/shared/validation';
import type { AuditService } from '@/server/audit/audit.service';
import type { UserPrincipal } from '@/server/auth/principal';
import { num, type Prisma, type PrismaService } from '@/server/db/prisma';
import { AppError, Errors } from '@/server/http/errors';
import { SERVABLE_QUESTION, type StudentScopeService } from '../analytics/student-scope.service';
import type { AttemptItem, ExamAttemptService } from '../exams/exam-attempt.service';
import { templateTotals } from '../exams/exam-catalog.service';
import type { ExamFinalizerService } from '../exams/exam-finalizer.service';
import { TEMPLATE_STRUCTURE_INCLUDE } from '../exams/exam-pool.service';
import type { PrintablesService } from '../printables/printables.service';
import type { EmailService } from '@/server/email/email.service';
import { assignmentStatus, competitionRanks } from './domain/ranking';

const INCLUDE = {
  template: { include: TEMPLATE_STRUCTURE_INCLUDE },
  subject: { select: { name: true } },
  chapter: { select: { title: true } },
  topic: { select: { title: true } },
  createdBy: { select: { name: true, email: true } },
  _count: { select: { questions: true } },
} as const satisfies Prisma.AssignmentInclude;
type Row = Prisma.AssignmentGetPayload<{ include: typeof INCLUDE }>;

const FINAL = [ExamAttemptStatus.SUBMITTED, ExamAttemptStatus.AUTO_SUBMITTED];
const isFinal = (s: string) => (FINAL as string[]).includes(s);
const round2 = (n: number) => Math.round(n * 100) / 100;

const NOT_ENOUGH =
  'There aren’t enough questions for this choice. Pick fewer questions, another difficulty or a wider scope.';

const ATTEMPT_SELECT = {
  id: true,
  studentId: true,
  status: true,
  submittedAt: true,
  result: { select: { score: true, maxScore: true, percentage: true, timeSpentSec: true } },
} as const satisfies Prisma.ExamAttemptSelect;
type AttemptRow = Prisma.ExamAttemptGetPayload<{ select: typeof ATTEMPT_SELECT }>;

interface Viewer {
  /** Staff see student ids and every attempt; families see names only. */
  staff: boolean;
  /** The child the view is for (parent and student views). */
  studentId: string | null;
}

/**
 * Teacher assignments: a timed practice or mock test for every student of a class, open between a
 * start and an end. Each student gets one attempt, run by the exam engine (the same player, timer,
 * autosave and scoring as mock tests). FIXED assignments freeze one question list for everyone;
 * RANDOM ones draw a fresh list per student from the same rules. Leaderboards rank submitted
 * attempts by score (equal scores share a rank); students who never took it are absent, unranked.
 */
export class AssignmentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly scopes: StudentScopeService,
    private readonly attempts: ExamAttemptService,
    private readonly finalizer: ExamFinalizerService,
    private readonly printables: PrintablesService,
    private readonly audit: AuditService,
    private readonly email: EmailService,
  ) {}

  // ---------------------------------------------------------------- staff
  async options(): Promise<AssignmentOptions> {
    const [chapters, counts, mocks, students] = await Promise.all([
      this.prisma.chapter.findMany({
        where: { isActive: true, subject: { isActive: true } },
        orderBy: [{ order: 'asc' }, { title: 'asc' }],
        select: {
          id: true,
          title: true,
          grade: { select: { id: true, level: true } },
          subject: { select: { id: true, name: true, order: true } },
          topics: {
            where: { isActive: true },
            orderBy: [{ order: 'asc' }, { title: 'asc' }],
            select: { id: true, title: true },
          },
        },
      }),
      this.prisma.question.groupBy({
        by: ['topicId'],
        where: { ...SERVABLE_QUESTION },
        _count: { _all: true },
      }),
      this.prisma.examTemplate.findMany({
        where: { status: ContentStatus.PUBLISHED, assignmentOnly: false },
        include: TEMPLATE_STRUCTURE_INCLUDE,
        orderBy: { title: 'asc' },
      }),
      this.prisma.studentProfile.findMany({
        where: { deletedAt: null },
        orderBy: { displayName: 'asc' },
        select: {
          id: true,
          displayName: true,
          avatar: true,
          gradeId: true,
          parents: {
            orderBy: { isPrimary: 'desc' },
            take: 1,
            select: { parent: { select: { user: { select: { name: true, email: true } } } } },
          },
        },
      }),
    ]);
    const perTopic = new Map(counts.map((c) => [c.topicId, c._count._all]));
    const grades = new Map<string, AssignmentOptions['grades'][number]>();
    const gradeOrder = new Map<string, number>();
    for (const ch of chapters) {
      let g = grades.get(ch.grade.id);
      if (!g) {
        g = { id: ch.grade.id, name: gradeName(ch.grade.level), subjects: [] };
        grades.set(ch.grade.id, g);
        gradeOrder.set(ch.grade.id, ch.grade.level);
      }
      let sub = g.subjects.find((x) => x.id === ch.subject.id);
      if (!sub) {
        sub = { id: ch.subject.id, name: ch.subject.name, questionCount: 0, chapters: [] };
        g.subjects.push(sub);
      }
      const topics = ch.topics.map((t) => ({
        id: t.id,
        title: t.title,
        questionCount: perTopic.get(t.id) ?? 0,
      }));
      const questionCount = topics.reduce((a, t) => a + t.questionCount, 0);
      sub.chapters.push({ id: ch.id, title: ch.title, questionCount, topics });
      sub.questionCount += questionCount;
    }
    const subjectOrder = new Map(chapters.map((c) => [c.subject.id, c.subject.order]));
    for (const g of grades.values())
      g.subjects.sort((a, b) => (subjectOrder.get(a.id) ?? 0) - (subjectOrder.get(b.id) ?? 0));
    return {
      grades: [...grades.values()].sort(
        (a, b) => (gradeOrder.get(a.id) ?? 0) - (gradeOrder.get(b.id) ?? 0),
      ),
      mocks: mocks.map((t) => ({
        id: t.id,
        title: t.title,
        gradeId: t.gradeId,
        durationMinutes: Math.round(t.durationSec / 60),
        totalQuestions: templateTotals(t).totalQuestions,
      })),
      students: students.map((s) => {
        const parent = s.parents[0]?.parent.user;
        return {
          id: s.id,
          displayName: s.displayName,
          avatar: s.avatar,
          gradeId: s.gradeId,
          parent: parent ? (parent.name ?? parent.email) : null,
        };
      }),
    };
  }

  async create(principal: UserPrincipal, input: CreateAssignmentInput): Promise<AssignmentDetail> {
    const { templateId, gradeId, durationSec, scope } =
      input.kind === AssignmentKind.MOCK
        ? await this.mockTemplate(input)
        : await this.practiceTemplate(principal, input);
    const studentIds = [...new Set(input.studentIds)];
    const students = await this.prisma.studentProfile.count({
      where: { id: { in: studentIds }, gradeId, deletedAt: null },
    });
    if (students !== studentIds.length) {
      if (input.kind === AssignmentKind.PRACTICE)
        await this.prisma.examTemplate.delete({ where: { id: templateId } });
      throw Errors.validation('Choose students from this class only', {
        studentIds: ['Some of these students are not in this class'],
      });
    }
    const template = await this.prisma.examTemplate.findUniqueOrThrow({
      where: { id: templateId },
      include: TEMPLATE_STRUCTURE_INCLUDE,
    });
    // Draw now: a FIXED assignment keeps this list; a RANDOM one just proves a full draw works.
    let items: AttemptItem[];
    try {
      items = await this.attempts.drawQuestions(template);
    } catch (e) {
      if (template.assignmentOnly)
        await this.prisma.examTemplate.delete({ where: { id: template.id } });
      if (e instanceof AppError && e.status === 409) throw Errors.conflict(NOT_ENOUGH);
      throw e;
    }
    const created = await this.prisma.$transaction(async (tx) => {
      const a = await tx.assignment.create({
        data: {
          title: input.title,
          kind: input.kind,
          selection: input.selection,
          templateId,
          gradeId,
          subjectId: scope.subjectId,
          chapterId: scope.chapterId,
          topicId: scope.topicId,
          difficulty: scope.difficulty,
          durationSec,
          startsAt: input.startsAt,
          endsAt: input.endsAt,
          createdById: principal.userId,
          ...(input.selection === AssignmentSelection.FIXED
            ? {
                questions: {
                  create: items.map((p, i) => ({
                    order: i + 1,
                    sectionId: p.sectionId,
                    questionId: p.questionId,
                    questionVersionId: p.questionVersionId,
                    topicId: p.topicId,
                    subjectId: p.subjectId,
                    marks: p.marks,
                    negativeMarks: p.negativeMarks,
                    optionOrder: p.optionOrder,
                  })),
                },
              }
            : {}),
          students: { create: studentIds.map((studentId) => ({ studentId })) },
        },
      });
      // Parents hear about it with the assignment (one email per parent, sent after the commit).
      await this.email.assignmentSet(tx, a.id);
      return a;
    });
    await this.audit.record(principal, {
      action: 'assignment.create',
      entityType: 'ASSIGNMENT',
      entityId: created.id,
      metadata: {
        title: input.title,
        kind: input.kind,
        selection: input.selection,
        students: studentIds.length,
      },
    });
    return this.detail(created.id, { staff: true, studentId: null });
  }

  private async mockTemplate(input: CreateAssignmentInput) {
    const t = await this.prisma.examTemplate.findFirst({
      where: { id: input.templateId, status: ContentStatus.PUBLISHED, assignmentOnly: false },
      select: { id: true, gradeId: true, durationSec: true },
    });
    if (!t) throw Errors.notFound('Mock test');
    return {
      templateId: t.id,
      gradeId: t.gradeId,
      durationSec: t.durationSec,
      scope: { subjectId: null, chapterId: null, topicId: null, difficulty: null },
    };
  }

  /** A hidden one-section template for a timed practice: N questions from the chosen scope. */
  private async practiceTemplate(principal: UserPrincipal, input: CreateAssignmentInput) {
    const gradeId = input.gradeId as string;
    const subject = await this.prisma.subject.findUnique({
      where: { id: input.subjectId },
      select: { id: true, name: true },
    });
    if (!subject) throw Errors.notFound('Subject');
    const topic = input.topicId
      ? await this.prisma.topic.findUnique({
          where: { id: input.topicId },
          select: { id: true, chapterId: true },
        })
      : null;
    if (input.topicId && !topic) throw Errors.notFound('Skill');
    const chapterId = input.chapterId ?? topic?.chapterId ?? null;
    if (topic && input.chapterId && topic.chapterId !== input.chapterId)
      throw Errors.validation('That skill is not in the chosen chapter');
    if (chapterId) {
      const chapter = await this.prisma.chapter.findUnique({
        where: { id: chapterId },
        select: { subjectId: true, gradeId: true },
      });
      if (!chapter) throw Errors.notFound('Chapter');
      if (chapter.subjectId !== subject.id || chapter.gradeId !== gradeId)
        throw Errors.validation('That chapter is not in the chosen class and subject');
    } else if (!(await this.prisma.chapter.count({ where: { gradeId, subjectId: subject.id } })))
      throw Errors.validation('That subject has no chapters in the chosen class');
    const durationSec = (input.durationMinutes as number) * 60;
    const t = await this.prisma.examTemplate.create({
      data: {
        title: input.title,
        gradeId,
        durationSec,
        // Never in the catalogue or the admin list; only this assignment uses it.
        status: ContentStatus.ARCHIVED,
        assignmentOnly: true,
        shuffleQuestions: true,
        shuffleOptions: false,
        createdById: principal.userId,
        sections: {
          create: [
            {
              title: subject.name,
              subjectId: subject.id,
              order: 0,
              rules: {
                create: [
                  {
                    chapterId,
                    topicId: topic?.id ?? null,
                    difficulty: input.difficulty ?? null,
                    count: input.questionCount as number,
                    marksPerQuestion: 1,
                  },
                ],
              },
            },
          ],
        },
      },
      select: { id: true },
    });
    return {
      templateId: t.id,
      gradeId,
      durationSec,
      scope: {
        subjectId: subject.id,
        chapterId,
        topicId: topic?.id ?? null,
        difficulty: (input.difficulty ?? null) as Difficulty | null,
      },
    };
  }

  async list(q: AssignmentListQuery): Promise<AssignmentStaffItem[]> {
    const now = new Date();
    const rows = await this.prisma.assignment.findMany({
      where:
        q.status === 'current'
          ? { cancelledAt: null, endsAt: { gt: now } }
          : q.status === 'past'
            ? { OR: [{ endsAt: { lte: now } }, { cancelledAt: { not: null } }] }
            : {},
      include: INCLUDE,
      orderBy: { startsAt: 'desc' },
      take: 200,
    });
    const out: AssignmentStaffItem[] = [];
    for (const r of rows)
      out.push({
        ...(await this.summary(r, now)),
        createdBy: r.createdBy?.name ?? r.createdBy?.email ?? null,
        cancelledAt: r.cancelledAt?.toISOString() ?? null,
      });
    return out;
  }

  async cancel(principal: UserPrincipal, id: string): Promise<AssignmentDetail> {
    const a = await this.prisma.assignment.findUnique({ where: { id }, select: { title: true } });
    if (!a) throw Errors.notFound('Assignment');
    await this.prisma.assignment.updateMany({
      where: { id, cancelledAt: null },
      data: { cancelledAt: new Date() },
    });
    await this.audit.record(principal, {
      action: 'assignment.cancel',
      entityType: 'ASSIGNMENT',
      entityId: id,
      metadata: { title: a.title },
    });
    return this.detail(id, { staff: true, studentId: null });
  }

  /** The class paper of a FIXED assignment (the exact questions, no name on it). */
  async paper(id: string): Promise<PrintablePaperDto> {
    const r = await this.row(id);
    if (r.selection !== AssignmentSelection.FIXED)
      throw Errors.conflict('Only an assignment with fixed questions can be printed');
    const items = await this.prisma.assignmentQuestion.findMany({
      where: { assignmentId: id },
      orderBy: { order: 'asc' },
      select: { sectionId: true, questionVersionId: true, marks: true, negativeMarks: true },
    });
    return this.printables.assignmentPaper(
      r.template,
      items.map((i) => ({ ...i, marks: num(i.marks), negativeMarks: num(i.negativeMarks) })),
      {
        title: r.title,
        subtitle: r.kind === AssignmentKind.MOCK ? 'Mock test' : 'Timed practice',
        durationMinutes: Math.round(r.durationSec / 60),
        seed: id.slice(-8),
      },
    );
  }

  // ---------------------------------------------------------------- everyone
  /** Staff: any assignment. A child (or their parent): their own class's, never a cancelled one. */
  async detail(id: string, viewer: Viewer): Promise<AssignmentDetail> {
    const r = await this.row(id);
    if (!viewer.staff) {
      await this.scopes.student(viewer.studentId as string);
      if (r.cancelledAt || !(await this.isFor(r.id, viewer.studentId as string)))
        throw Errors.notFound('Assignment');
    }
    const now = new Date();
    const board = await this.board(r, viewer, now);
    const status = assignmentStatus(r, now);
    return {
      ...(await this.summary(r, now)),
      provisional: status !== 'CLOSED',
      leaderboard: board,
      you: viewer.studentId ? (board.find((b) => b.isYou) ?? null) : null,
      createdBy: viewer.staff ? (r.createdBy?.name ?? r.createdBy?.email ?? null) : null,
      cancelledAt: r.cancelledAt?.toISOString() ?? null,
    };
  }

  /** A child's assignments, newest first, with their rank in each and the rank timeline. */
  async forStudent(studentId: string): Promise<StudentAssignments> {
    const student = await this.scopes.student(studentId);
    await this.finalizer.finalizeOverdueForStudent(studentId);
    const now = new Date();
    const rows = await this.prisma.assignment.findMany({
      where: { cancelledAt: null, students: { some: { studentId } } },
      include: INCLUDE,
      orderBy: { startsAt: 'desc' },
    });
    if (!rows.length) return { items: [], timeline: [] };
    const ids = rows.map((r) => r.id);
    const finals = await this.prisma.examAttempt.findMany({
      where: {
        assignmentId: { in: ids },
        status: { in: FINAL },
        result: { isNot: null },
        student: { deletedAt: null },
      },
      select: { assignmentId: true, studentId: true, result: { select: { score: true } } },
    });
    const mine = await this.prisma.examAttempt.findMany({
      where: { studentId, assignmentId: { in: ids } },
      select: { ...ATTEMPT_SELECT, assignmentId: true },
    });
    const items: StudentAssignmentItem[] = [];
    for (const r of rows) {
      const status = assignmentStatus(r, now);
      const scored = finals.filter((f) => f.assignmentId === r.id);
      const ranks = competitionRanks(scored.map((f) => num(f.result?.score)));
      const myIndex = scored.findIndex((f) => f.studentId === studentId);
      const attempt = mine.find((m) => m.assignmentId === r.id) ?? null;
      items.push({
        ...(await this.summary(r, now)),
        rankedCount: scored.length,
        provisional: status !== 'CLOSED',
        you: this.line(
          { id: student.id, displayName: student.displayName, avatar: student.avatar },
          attempt,
          myIndex >= 0 ? (ranks[myIndex] as number) : null,
          status,
          { staff: false, studentId },
        ),
      });
    }
    const timeline: RankPoint[] = items
      .filter((i) => i.you.rank !== null && i.you.submittedAt)
      .map((i) => ({
        assignmentId: i.id,
        title: i.title,
        kind: i.kind,
        date: i.you.submittedAt as string,
        rank: i.you.rank as number,
        rankedCount: i.rankedCount,
        percentage: i.you.percentage ?? 0,
        provisional: i.provisional,
      }))
      .sort((a, b) => a.date.localeCompare(b.date));
    return { items, timeline };
  }

  /** The signed-in student starts (or resumes) their attempt. */
  async start(studentId: string, id: string, idempotencyKey: string): Promise<ExamAttemptState> {
    const student = await this.scopes.student(studentId);
    const r = await this.row(id);
    if (r.cancelledAt || !(await this.isFor(r.id, student.id))) throw Errors.notFound('Assignment');
    const status = assignmentStatus(r, new Date());
    if (status === 'UPCOMING') throw Errors.conflict('This test hasn’t opened yet');
    if (status === 'CLOSED') {
      const own = await this.prisma.examAttempt.findFirst({
        where: { assignmentId: id, studentId },
        select: { id: true },
      });
      // An attempt still running at the close finishes (its clock already stops at the close).
      if (!own) throw Errors.conflict('This test has closed');
      return this.attempts.state(studentId, own.id);
    }
    return this.attempts.startAssignment(
      studentId,
      {
        id: r.id,
        title: r.title,
        durationSec: r.durationSec,
        endsAt: r.endsAt,
        template: r.template,
        items: () => this.items(r),
      },
      idempotencyKey,
    );
  }

  // ---------------------------------------------------------------- helpers
  private async row(id: string): Promise<Row> {
    const r = await this.prisma.assignment.findUnique({ where: { id }, include: INCLUDE });
    if (!r) throw Errors.notFound('Assignment');
    return r;
  }

  /** The student's question list: the frozen one (FIXED) or a fresh draw (RANDOM). */
  private async items(r: Row): Promise<AttemptItem[]> {
    if (r.selection === AssignmentSelection.RANDOM) return this.attempts.drawQuestions(r.template);
    const rows = await this.prisma.assignmentQuestion.findMany({
      where: { assignmentId: r.id },
      orderBy: { order: 'asc' },
      include: { questionVersion: { select: { passageId: true } } },
    });
    return rows.map((q) => ({
      sectionId: q.sectionId,
      questionId: q.questionId,
      questionVersionId: q.questionVersionId,
      topicId: q.topicId,
      subjectId: q.subjectId,
      passageId: q.questionVersion.passageId,
      marks: num(q.marks),
      negativeMarks: num(q.negativeMarks),
      optionOrder: q.optionOrder,
    }));
  }

  /** The students it was set for (removed profiles drop out). */
  private eligibleWhere(r: Row): Prisma.StudentProfileWhereInput {
    return { deletedAt: null, assignments: { some: { assignmentId: r.id } } };
  }

  private async isFor(assignmentId: string, studentId: string): Promise<boolean> {
    const n = await this.prisma.assignmentStudent.count({ where: { assignmentId, studentId } });
    return n > 0;
  }

  private async summary(r: Row, now: Date): Promise<AssignmentSummary> {
    const status = assignmentStatus(r, now);
    const [eligible, attempts] = await Promise.all([
      this.prisma.studentProfile.count({ where: this.eligibleWhere(r) }),
      this.prisma.examAttempt.findMany({
        where: { assignmentId: r.id, student: this.eligibleWhere(r) },
        select: { status: true },
      }),
    ]);
    const totals = templateTotals(r.template);
    return {
      id: r.id,
      title: r.title,
      kind: r.kind as AssignmentKind,
      selection: r.selection as AssignmentSelection,
      status,
      startsAt: r.startsAt.toISOString(),
      endsAt: r.endsAt.toISOString(),
      durationMinutes: Math.round(r.durationSec / 60),
      totalQuestions:
        r.selection === AssignmentSelection.FIXED ? r._count.questions : totals.totalQuestions,
      totalMarks: totals.totalMarks,
      scope:
        r.kind === AssignmentKind.MOCK
          ? r.template.title
          : [r.subject?.name, r.chapter?.title, r.topic?.title].filter(Boolean).join(' · '),
      difficulty: (r.difficulty as Difficulty | null) ?? null,
      counts: {
        eligible,
        submitted: attempts.filter((a) => isFinal(a.status)).length,
        absent: status === 'CLOSED' ? Math.max(0, eligible - attempts.length) : 0,
      },
    };
  }

  /** Every eligible student's line: ranked (by score, ties shared), then in progress, then the rest. */
  private async board(r: Row, viewer: Viewer, now: Date): Promise<LeaderboardRow[]> {
    // Attempts whose time ran out are scored before ranking.
    const overdue = await this.prisma.examAttempt.findMany({
      where: { assignmentId: r.id, status: ExamAttemptStatus.IN_PROGRESS, deadlineAt: { lt: now } },
      select: { id: true },
    });
    for (const a of overdue) await this.finalizer.finalize(a.id, 'AUTO');
    const [students, attempts] = await Promise.all([
      this.prisma.studentProfile.findMany({
        where: this.eligibleWhere(r),
        select: { id: true, displayName: true, avatar: true },
        orderBy: { displayName: 'asc' },
      }),
      this.prisma.examAttempt.findMany({ where: { assignmentId: r.id }, select: ATTEMPT_SELECT }),
    ]);
    const byStudent = new Map(attempts.map((a) => [a.studentId, a]));
    const scored = students.filter((s) => {
      const a = byStudent.get(s.id);
      return a && isFinal(a.status) && a.result;
    });
    const ranks = competitionRanks(scored.map((s) => num(byStudent.get(s.id)?.result?.score)));
    const rankOf = new Map(scored.map((s, i) => [s.id, ranks[i] as number]));
    const status = assignmentStatus(r, now);
    const lines = students.map((s) =>
      this.line(s, byStudent.get(s.id) ?? null, rankOf.get(s.id) ?? null, status, viewer),
    );
    const order = { SUBMITTED: 0, IN_PROGRESS: 1, NOT_STARTED: 2, ABSENT: 2 } as const;
    return lines.sort(
      (a, b) =>
        order[a.status] - order[b.status] ||
        (a.rank ?? 0) - (b.rank ?? 0) ||
        a.displayName.localeCompare(b.displayName),
    );
  }

  private line(
    s: { id: string; displayName: string; avatar: string },
    a: AttemptRow | null,
    rank: number | null,
    status: AssignmentSummary['status'],
    viewer: Viewer,
  ): LeaderboardRow {
    const isYou = viewer.studentId === s.id;
    const done = a && isFinal(a.status) && a.result ? a.result : null;
    return {
      rank: done ? rank : null,
      studentId: viewer.staff ? s.id : null,
      displayName: s.displayName,
      avatar: s.avatar,
      status: done
        ? 'SUBMITTED'
        : a && !isFinal(a.status)
          ? 'IN_PROGRESS'
          : status === 'CLOSED'
            ? 'ABSENT'
            : 'NOT_STARTED',
      score: done ? round2(num(done.score)) : null,
      maxScore: done ? round2(num(done.maxScore)) : null,
      percentage: done ? round2(num(done.percentage)) : null,
      timeSpentSec: done ? done.timeSpentSec : null,
      submittedAt: done ? (a?.submittedAt?.toISOString() ?? null) : null,
      attemptId: viewer.staff || isYou ? (a?.id ?? null) : null,
      isYou,
    };
  }
}
