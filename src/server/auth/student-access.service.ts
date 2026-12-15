import type { PrismaService } from '../db/prisma';
import { Errors } from '../http/errors';
import type { Principal } from './principal';

/**
 * Central ownership check for every endpoint that touches a student's data.
 * - A student principal may only access itself.
 * - A parent may only access children linked through ParentStudentRelationship.
 * - Everyone else (including staff) is denied here. Teachers read children through the separate,
 *   read-only /admin/students routes (students.view_all), which are audited.
 * Failures are reported as 404 so the existence of other students is never revealed.
 */
export class StudentAccessService {
  constructor(private readonly prisma: PrismaService) {}

  async assertAccess(principal: Principal, studentId: string): Promise<void> {
    if (principal.type === 'STUDENT') {
      if (principal.studentId !== studentId) throw Errors.notFound('Student');
      return;
    }
    if (!principal.parentProfileId) throw Errors.notFound('Student');
    const link = await this.prisma.parentStudentRelationship.findFirst({
      where: {
        parentProfileId: principal.parentProfileId,
        studentProfileId: studentId,
        student: { deletedAt: null },
      },
      select: { studentProfileId: true },
    });
    if (!link) throw Errors.notFound('Student');
  }

  /** Returns the parent user ids linked to a student (for notifications/entitlements). */
  async parentUserIds(studentId: string): Promise<string[]> {
    const links = await this.prisma.parentStudentRelationship.findMany({
      where: { studentProfileId: studentId },
      select: { parent: { select: { userId: true } } },
    });
    return links.map((l) => l.parent.userId);
  }
}
