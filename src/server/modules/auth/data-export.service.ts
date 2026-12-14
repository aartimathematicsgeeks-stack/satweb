import { AuditService } from '@/server/audit/audit.service';
import type { UserPrincipal } from '@/server/auth/principal';
import { Errors } from '@/server/http/errors';
import { num, PrismaService } from '@/server/db/prisma';
import { STUDENT_SUMMARY_INCLUDE, toStudentSummary } from '../students/student-summary';

/**
 * Right of access (DPDP Act 2023 / GDPR Art. 15): a machine-readable export of everything
 * held about the parent account and its children's learning profiles.
 */
export class DataExportService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  async export(principal: UserPrincipal): Promise<Record<string, unknown>> {
    const user = await this.prisma.user.findUnique({
      where: { id: principal.userId },
      include: {
        country: { select: { code: true, name: true } },
        roles: { include: { role: { select: { code: true } } } },
        parentProfile: true,
        consents: { orderBy: { createdAt: 'asc' } },
        subscriptions: {
          include: { plan: { select: { code: true, name: true } } },
          orderBy: { createdAt: 'asc' },
        },
        payments: { orderBy: { createdAt: 'asc' } },
        notifications: { orderBy: { createdAt: 'asc' } },
        deletionRequests: { orderBy: { createdAt: 'asc' } },
      },
    });
    if (!user) throw Errors.notFound('Account');

    const studentIds = user.parentProfile
      ? (
          await this.prisma.parentStudentRelationship.findMany({
            where: { parentProfileId: user.parentProfile.id, student: { deletedAt: null } },
            select: { studentProfileId: true },
          })
        ).map((l) => l.studentProfileId)
      : [];

    const children = [];
    for (const id of studentIds) children.push(await this.exportStudent(id));

    await this.audit.record(principal, {
      action: 'account.export',
      entityType: 'USER',
      entityId: user.id,
      metadata: { children: studentIds.length },
    });

    return {
      exportedAt: new Date().toISOString(),
      format: 'satprep-export/v1',
      account: {
        id: user.id,
        email: user.email,
        name: user.name,
        status: user.status,
        country: user.country,
        roles: user.roles.map((r) => r.role.code),
        createdAt: user.createdAt.toISOString(),
        lastSeenAt: user.lastSeenAt?.toISOString() ?? null,
      },
      parentProfile: user.parentProfile
        ? { id: user.parentProfile.id, preferredLanguage: user.parentProfile.preferredLanguage }
        : null,
      consents: user.consents.map((c) => ({
        type: c.type,
        granted: c.granted,
        version: c.version,
        ipAddress: c.ipAddress,
        userAgent: c.userAgent,
        recordedAt: c.createdAt.toISOString(),
      })),
      subscriptions: user.subscriptions.map((s) => ({
        plan: s.plan,
        status: s.status,
        provider: s.provider,
        interval: s.interval,
        currentPeriodEnd: s.currentPeriodEnd?.toISOString() ?? null,
        createdAt: s.createdAt.toISOString(),
      })),
      payments: user.payments.map((p) => ({
        amountMinor: p.amountMinor,
        currency: p.currency,
        status: p.status,
        createdAt: p.createdAt.toISOString(),
      })),
      notifications: user.notifications.map((n) => ({
        type: n.type,
        title: n.title,
        body: n.body,
        createdAt: n.createdAt.toISOString(),
        readAt: n.readAt?.toISOString() ?? null,
      })),
      deletionRequests: user.deletionRequests.map((d) => ({
        status: d.status,
        scheduledFor: d.scheduledFor.toISOString(),
        studentId: d.studentId,
      })),
      children,
    };
  }

  private async exportStudent(studentId: string): Promise<Record<string, unknown>> {
    const s = await this.prisma.studentProfile.findUniqueOrThrow({
      where: { id: studentId },
      include: {
        ...STUDENT_SUMMARY_INCLUDE,
        progress: { include: { grade: { select: { name: true } } } },
        topicProgress: { include: { topic: { select: { title: true } } } },
        lessonProgress: { include: { lesson: { select: { title: true } } } },
        achievements: { include: { achievement: { select: { code: true, name: true } } } },
      },
    });
    const [attempts, practiceSessions, examAttempts, activities] = await Promise.all([
      this.prisma.questionAttempt.findMany({ where: { studentId }, orderBy: { createdAt: 'asc' } }),
      this.prisma.practiceSession.findMany({ where: { studentId }, orderBy: { startedAt: 'asc' } }),
      this.prisma.examAttempt.findMany({
        where: { studentId },
        include: { template: { select: { title: true } }, result: true },
        orderBy: { startedAt: 'asc' },
      }),
      this.prisma.learningActivity.findMany({
        where: { studentId },
        orderBy: { occurredAt: 'asc' },
      }),
    ]);
    return {
      profile: { ...toStudentSummary(s), timezone: s.timezone },
      // One summary per class the child has learnt in.
      progressSummary: s.progress.map((p) => ({
        class: p.grade.name,
        totalXp: p.totalXp,
        level: p.level,
        currentStreak: p.currentStreak,
        longestStreak: p.longestStreak,
        questionsAttempted: p.questionsAttempted,
        questionsCorrect: p.questionsCorrect,
        lessonsCompleted: p.lessonsCompleted,
        examsCompleted: p.examsCompleted,
        learningSeconds: p.learningSeconds,
      })),
      topicProgress: s.topicProgress.map((t) => ({
        topic: t.topic.title,
        attempted: t.attempted,
        correct: t.correct,
        mastery: num(t.mastery),
        lastPracticedAt: t.lastPracticedAt?.toISOString() ?? null,
      })),
      lessonProgress: s.lessonProgress.map((l) => ({
        lesson: l.lesson.title,
        status: l.status,
        completedSections: l.completedSectionIds.length,
        timeSpentSec: l.timeSpentSec,
        completedAt: l.completedAt?.toISOString() ?? null,
      })),
      achievements: s.achievements.map((a) => ({
        ...a.achievement,
        earnedAt: a.earnedAt.toISOString(),
      })),
      questionAttempts: attempts.map((a) => ({
        questionId: a.questionId,
        questionVersionId: a.questionVersionId,
        sessionId: a.sessionId,
        response: a.response,
        isCorrect: a.isCorrect,
        scoreFraction: num(a.scoreFraction),
        timeTakenMs: a.timeTakenMs,
        hintUsed: a.hintUsed,
        answeredAt: a.createdAt.toISOString(),
      })),
      practiceSessions: practiceSessions.map((ps) => ({
        id: ps.id,
        mode: ps.mode,
        status: ps.status,
        title: ps.title,
        questionCount: ps.questionCount,
        correctCount: ps.correctCount,
        startedAt: ps.startedAt.toISOString(),
        completedAt: ps.completedAt?.toISOString() ?? null,
      })),
      examAttempts: examAttempts.map((e) => ({
        id: e.id,
        title: e.template.title,
        status: e.status,
        startedAt: e.startedAt.toISOString(),
        submittedAt: e.submittedAt?.toISOString() ?? null,
        result: e.result
          ? {
              score: num(e.result.score),
              maxScore: num(e.result.maxScore),
              percentage: num(e.result.percentage),
            }
          : null,
      })),
      activities: activities.map((a) => ({
        type: a.type,
        title: a.title,
        durationSec: a.durationSec,
        xp: a.xp,
        occurredAt: a.occurredAt.toISOString(),
      })),
    };
  }
}
