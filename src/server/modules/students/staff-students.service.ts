import { ActivityType } from '@/shared/constants';
import type {
  Paginated,
  StaffActivityItem,
  StaffCalendarMonth,
  StaffParentDto,
  StaffStudentDetail,
  StaffStudentListItem,
} from '@/shared/types';
import type { StaffActivityQuery, StaffStudentListQuery } from '@/shared/validation';
import type { AuditService } from '@/server/audit/audit.service';
import type { UserPrincipal } from '@/server/auth/principal';
import { Prisma, type PrismaService } from '@/server/db/prisma';
import { Errors } from '@/server/http/errors';
import { orderBy, pageArgs, paginated } from '@/server/http/pagination';
import { STUDENT_SUMMARY_INCLUDE, toStudentSummary } from './student-summary';

const PARENTS_INCLUDE = {
  parents: {
    orderBy: { createdAt: 'asc' },
    select: {
      parent: { select: { user: { select: { id: true, name: true, email: true, phone: true } } } },
    },
  },
} as const satisfies Prisma.StudentProfileInclude;

type WithParents = Prisma.StudentProfileGetPayload<{ include: typeof PARENTS_INCLUDE }>;

function parentsOf(s: WithParents): StaffParentDto[] {
  return s.parents.map(({ parent: { user } }) => ({
    userId: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
  }));
}

/** Every date of a YYYY-MM month, in order. */
export function monthDates(month: string): string[] {
  const [y, m] = month.split('-').map(Number) as [number, number];
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return Array.from({ length: days }, (_, i) => `${month}-${String(i + 1).padStart(2, '0')}`);
}

/**
 * Read-only view of every child for staff holding students.view_all (teachers, Super Admins).
 * A deleted child stays visible, marked as deleted, until the erasure job removes its data.
 * Each opened profile is written to the audit log.
 */
export class StaffStudentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  async list(q: StaffStudentListQuery): Promise<Paginated<StaffStudentListItem>> {
    const term = q.q?.trim();
    const where: Prisma.StudentProfileWhereInput = {
      ...(q.status === 'active'
        ? { deletedAt: null }
        : q.status === 'deleted'
          ? { deletedAt: { not: null } }
          : {}),
      ...(term
        ? {
            OR: [
              { displayName: { contains: term, mode: Prisma.QueryMode.insensitive } },
              {
                parents: {
                  some: {
                    parent: {
                      user: {
                        OR: [
                          { email: { contains: term, mode: Prisma.QueryMode.insensitive } },
                          { name: { contains: term, mode: Prisma.QueryMode.insensitive } },
                        ],
                      },
                    },
                  },
                },
              },
            ],
          }
        : {}),
    };
    const [rows, total] = await Promise.all([
      this.prisma.studentProfile.findMany({
        where,
        include: {
          ...PARENTS_INCLUDE,
          grade: STUDENT_SUMMARY_INCLUDE.grade,
          country: STUDENT_SUMMARY_INCLUDE.country,
          progress: {
            select: { lastActiveDate: true, totalXp: true, questionsAttempted: true },
          },
        },
        orderBy: [
          orderBy(q.sort, ['createdAt', 'displayName'] as const, { createdAt: 'desc' }),
          { id: 'asc' },
        ],
        ...pageArgs(q),
      }),
      this.prisma.studentProfile.count({ where }),
    ]);
    const erasure = await this.erasureDates(rows.filter((r) => r.deletedAt));
    return paginated(
      rows.map((s) => {
        const last = s.progress
          .map((p) => p.lastActiveDate)
          .filter((d): d is string => !!d)
          .sort()
          .at(-1);
        return {
          id: s.id,
          displayName: s.displayName,
          avatar: s.avatar,
          grade: s.grade,
          country: s.country,
          parents: parentsOf(s),
          createdAt: s.createdAt.toISOString(),
          lastActiveDate: last ?? null,
          totalXp: s.progress.reduce((n, p) => n + p.totalXp, 0),
          questionsAttempted: s.progress.reduce((n, p) => n + p.questionsAttempted, 0),
          deletedAt: s.deletedAt?.toISOString() ?? null,
          erasesAt: erasure.get(s.id)?.toISOString() ?? null,
        };
      }),
      total,
      q,
    );
  }

  /** Throws 404 unless the child exists (deleted children count until they are erased). */
  async assertExists(id: string): Promise<void> {
    const found = await this.prisma.studentProfile.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!found) throw Errors.notFound('Student');
  }

  async detail(principal: UserPrincipal, id: string): Promise<StaffStudentDetail> {
    const s = await this.prisma.studentProfile.findUnique({
      where: { id },
      include: { ...STUDENT_SUMMARY_INCLUDE, ...PARENTS_INCLUDE },
    });
    if (!s) throw Errors.notFound('Student');
    const [range, erasure] = await Promise.all([
      this.prisma.learningActivity.aggregate({
        where: { studentId: id },
        _min: { date: true },
        _max: { date: true },
      }),
      s.deletedAt ? this.erasureDates([s]) : Promise.resolve(new Map<string, Date>()),
    ]);
    await this.audit.record(principal, {
      action: 'student.staff_view',
      entityType: 'STUDENT',
      entityId: id,
    });
    return {
      student: toStudentSummary(s),
      parents: parentsOf(s),
      timezone: s.timezone,
      deletedAt: s.deletedAt?.toISOString() ?? null,
      erasesAt: erasure.get(id)?.toISOString() ?? null,
      firstActiveDate: range._min.date,
      lastActiveDate: range._max.date,
    };
  }

  /** One point per day of the month, across all of the child's classes. */
  async calendar(id: string, month: string): Promise<StaffCalendarMonth> {
    const s = await this.prisma.studentProfile.findUnique({
      where: { id },
      select: { dailyGoalMinutes: true },
    });
    if (!s) throw Errors.notFound('Student');
    const dates = monthDates(month);
    const range = { gte: dates[0]!, lte: dates.at(-1)! };
    const [acts, lessons, perf] = await Promise.all([
      this.prisma.learningActivity.groupBy({
        by: ['date'],
        where: { studentId: id, date: range },
        _sum: { durationSec: true, xp: true },
        _count: { _all: true },
      }),
      this.prisma.learningActivity.groupBy({
        by: ['date'],
        where: { studentId: id, date: range, type: ActivityType.LESSON_COMPLETED },
        _count: { _all: true },
      }),
      this.prisma.topicPerformance.groupBy({
        by: ['date'],
        where: { studentId: id, date: range },
        _sum: { attempted: true, correct: true },
      }),
    ]);
    const byAct = new Map(acts.map((a) => [a.date, a]));
    const byLesson = new Map(lessons.map((l) => [l.date, l._count._all]));
    const byPerf = new Map(perf.map((p) => [p.date, p._sum]));
    return {
      month,
      dailyGoalMinutes: s.dailyGoalMinutes,
      days: dates.map((date) => {
        const a = byAct.get(date);
        const p = byPerf.get(date);
        return {
          date,
          minutes: Math.round((a?._sum.durationSec ?? 0) / 60),
          questionsAttempted: p?.attempted ?? 0,
          questionsCorrect: p?.correct ?? 0,
          lessonsCompleted: byLesson.get(date) ?? 0,
          xp: a?._sum.xp ?? 0,
          activities: a?._count._all ?? 0,
        };
      }),
    };
  }

  /** The raw activity log, newest first: every lesson step, answer, session, test and badge. */
  async activities(id: string, q: StaffActivityQuery): Promise<Paginated<StaffActivityItem>> {
    await this.assertExists(id);
    const where: Prisma.LearningActivityWhereInput = {
      studentId: id,
      ...(q.date ? { date: q.date } : {}),
      ...(q.type ? { type: q.type } : {}),
    };
    const [rows, total] = await Promise.all([
      this.prisma.learningActivity.findMany({
        where,
        orderBy: [{ occurredAt: 'desc' }, { id: 'desc' }],
        ...pageArgs(q),
      }),
      this.prisma.learningActivity.count({ where }),
    ]);
    return paginated(
      rows.map((r) => ({
        id: r.id,
        type: r.type,
        title: r.title,
        detail: r.detail,
        occurredAt: r.occurredAt.toISOString(),
        durationSec: r.durationSec,
        date: r.date,
        xp: r.xp,
      })),
      total,
      q,
    );
  }

  /**
   * When each deleted child will be erased: its own deletion request, or its parent's account
   * deletion request, whichever comes first.
   */
  private async erasureDates(students: WithParents[]): Promise<Map<string, Date>> {
    const out = new Map<string, Date>();
    if (!students.length) return out;
    const parentIds = students.flatMap((s) => s.parents.map((p) => p.parent.user.id));
    const requests = await this.prisma.dataDeletionRequest.findMany({
      where: {
        status: 'PENDING',
        OR: [
          { studentId: { in: students.map((s) => s.id) } },
          { studentId: null, userId: { in: parentIds } },
        ],
      },
      select: { studentId: true, userId: true, scheduledFor: true },
    });
    for (const s of students) {
      const parents = new Set(s.parents.map((p) => p.parent.user.id));
      const dates = requests
        .filter((r) => r.studentId === s.id || (!r.studentId && parents.has(r.userId)))
        .map((r) => r.scheduledFor.getTime());
      if (dates.length) out.set(s.id, new Date(Math.min(...dates)));
    }
    return out;
  }
}
