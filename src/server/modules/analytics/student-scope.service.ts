import { Errors } from '@/server/http/errors';
import { deletedStudentsVisible } from '@/server/auth/deleted-students';
import { localDate } from '@/server/lib/dates';
import { Prisma, PrismaService } from '@/server/db/prisma';
import { STUDENT_SUMMARY_INCLUDE, type StudentWithSummary } from '../students/student-summary';

export interface ScopeChapter {
  id: string;
  subjectId: string;
  title: string;
  description: string | null;
  order: number;
}
export interface ScopeTopic {
  id: string;
  chapterId: string;
  subjectId: string;
  title: string;
  description: string | null;
  order: number;
}
export interface ScopeSubject {
  id: string;
  code: string;
  name: string;
  description: string | null;
  icon: string;
  color: string;
  order: number;
  isActive: boolean;
}

/** Subjects, chapters and topics someone may study (a student, or a class taught together). */
export interface ContentScope {
  gradeId: string;
  /** Local date (YYYY-MM-DD) the syllabus is resolved for. */
  today: string;
  subjects: ScopeSubject[];
  chapters: ScopeChapter[];
  topics: ScopeTopic[];
  subjectIds: Set<string>;
  chapterIds: Set<string>;
  topicIds: Set<string>;
  /** True when no syllabus maps chapters and the grade fallback is used. */
  fallback: boolean;
}

export interface StudentScope extends ContentScope {
  student: StudentWithSummary;
  /** Student-local date (YYYY-MM-DD). */
  today: string;
}

/** Servable question = has a published version and is not archived (contract with Workstream A). */
export const SERVABLE_QUESTION = {
  publishedVersionId: { not: null },
  archivedAt: null,
} as const satisfies Prisma.QuestionWhereInput;

/** Lessons are served only from a published snapshot and never when archived. */
export const SERVABLE_LESSON = {
  publishedSnapshot: { not: Prisma.DbNull },
  status: { not: 'ARCHIVED' },
  OR: [{ topicId: null }, { topic: { isActive: true } }],
} as const satisfies Prisma.LessonWhereInput;

/**
 * Resolves what a student may study:
 *  chapters of the student's grade that appear in a SyllabusVersion effective today
 *  (effectiveFrom ≤ today < effectiveTo, or open-ended) for the student's curriculum OR any
 *  target examination. When nothing is mapped, all active chapters of the grade.
 *  Only active subjects/chapters/topics are included.
 * A class gets the same rule over its grade and the union of its joined students' curricula and
 * target examinations (a class without students gets the grade fallback).
 */
export class StudentScopeService {
  constructor(private readonly prisma: PrismaService) {}

  async student(studentId: string): Promise<StudentWithSummary> {
    const s = await this.prisma.studentProfile.findFirst({
      where: { id: studentId, ...(deletedStudentsVisible() ? {} : { deletedAt: null }) },
      include: STUDENT_SUMMARY_INCLUDE,
    });
    if (!s) throw Errors.notFound('Student');
    return s;
  }

  async today(studentId: string): Promise<{ today: string; timezone: string }> {
    const s = await this.prisma.studentProfile.findUnique({
      where: { id: studentId },
      select: { timezone: true },
    });
    const timezone = s?.timezone ?? 'UTC';
    return { today: localDate(new Date(), timezone), timezone };
  }

  /** What the child studies now, or in an earlier class (`gradeId`) when looking back. */
  async scope(studentId: string, gradeId?: string): Promise<StudentScope> {
    const student = await this.student(studentId);
    const scope = await this.build({
      gradeId: gradeId ?? student.gradeId,
      curriculumIds: [student.curriculumId],
      examinationIds: student.examinations.map((e) => e.examinationId),
      today: localDate(new Date(), student.timezone),
    });
    return { ...scope, student };
  }

  /** Shared resolution: grade + any of the curricula/examinations; grade fallback when unmapped. */
  private async build(input: {
    gradeId: string;
    curriculumIds: string[];
    examinationIds: string[];
    today: string;
  }): Promise<ContentScope> {
    const { gradeId, today } = input;
    const todayDate = new Date(`${today}T00:00:00Z`);
    const curriculumIds = [...new Set(input.curriculumIds)];
    const examinationIds = [...new Set(input.examinationIds)];

    const activeChapter = {
      gradeId,
      isActive: true,
      subject: { isActive: true },
    } as const;
    const mapped =
      curriculumIds.length || examinationIds.length
        ? await this.prisma.syllabusChapter.findMany({
            where: {
              chapter: activeChapter,
              syllabusVersion: {
                gradeId,
                effectiveFrom: { lte: todayDate },
                AND: [
                  { OR: [{ effectiveTo: null }, { effectiveTo: { gt: todayDate } }] },
                  {
                    OR: [
                      ...(curriculumIds.length ? [{ curriculumId: { in: curriculumIds } }] : []),
                      ...(examinationIds.length ? [{ examinationId: { in: examinationIds } }] : []),
                    ],
                  },
                ],
              },
            },
            select: { chapterId: true },
          })
        : [];
    const fallback = mapped.length === 0;
    const chapters = await this.prisma.chapter.findMany({
      where: fallback
        ? activeChapter
        : { ...activeChapter, id: { in: [...new Set(mapped.map((m) => m.chapterId))] } },
      include: {
        subject: true,
        topics: { where: { isActive: true }, orderBy: [{ order: 'asc' }, { title: 'asc' }] },
      },
      orderBy: [{ order: 'asc' }, { title: 'asc' }],
    });
    const subjectMap = new Map<string, ScopeSubject>();
    for (const c of chapters) subjectMap.set(c.subject.id, c.subject);
    const subjects = [...subjectMap.values()].sort(
      (a, b) => a.order - b.order || a.name.localeCompare(b.name),
    );
    const topics: ScopeTopic[] = chapters.flatMap((c) =>
      c.topics.map((t) => ({
        id: t.id,
        chapterId: c.id,
        subjectId: c.subjectId,
        title: t.title,
        description: t.description,
        order: t.order,
      })),
    );
    return {
      gradeId,
      today,
      subjects,
      chapters: chapters.map((c) => ({
        id: c.id,
        subjectId: c.subjectId,
        title: c.title,
        description: c.description,
        order: c.order,
      })),
      topics,
      subjectIds: new Set(subjects.map((s) => s.id)),
      chapterIds: new Set(chapters.map((c) => c.id)),
      topicIds: new Set(topics.map((t) => t.id)),
      fallback,
    };
  }
}
