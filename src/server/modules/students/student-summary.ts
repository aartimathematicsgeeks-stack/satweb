import type { AvatarKey, PracticeLevel } from '@/shared/constants';
import type { StudentSummary } from '@/shared/types';
import type { Prisma } from '@/server/db/prisma';

/** Prisma include producing everything toStudentSummary() needs. */
export const STUDENT_SUMMARY_INCLUDE = {
  grade: { select: { id: true, level: true, name: true } },
  country: { select: { id: true, code: true, name: true, gradeLabel: true } },
  curriculum: { select: { id: true, name: true } },
  examinations: { include: { examination: { select: { id: true, code: true, name: true } } } },
} as const satisfies Prisma.StudentProfileInclude;

export type StudentWithSummary = Prisma.StudentProfileGetPayload<{
  include: typeof STUDENT_SUMMARY_INCLUDE;
}>;

export function toStudentSummary(s: StudentWithSummary): StudentSummary {
  return {
    id: s.id,
    displayName: s.displayName,
    avatar: s.avatar as AvatarKey,
    grade: s.grade,
    country: s.country,
    curriculum: s.curriculum,
    examinations: s.examinations.map((e) => e.examination),
    interests: s.interests,
    dailyGoalMinutes: s.dailyGoalMinutes,
    aiTutorEnabled: s.aiTutorEnabled,
    lessonVideosEnabled: s.lessonVideosEnabled,
    practiceLevel: s.practiceLevel as PracticeLevel,
    createdAt: s.createdAt.toISOString(),
    targetScore: s.targetScore,
    testDate: s.testDate ? s.testDate.toISOString().slice(0, 10) : null,
  };
}
