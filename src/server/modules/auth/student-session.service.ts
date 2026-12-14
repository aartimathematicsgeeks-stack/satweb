import type { StudentSessionResponse } from '@/shared/types';
import { AuditService } from '@/server/audit/audit.service';
import type { UserPrincipal } from '@/server/auth/principal';
import { StudentAccessService } from '@/server/auth/student-access.service';
import { TokenService } from '@/server/auth/token.service';
import { PrismaService } from '@/server/db/prisma';
import { STUDENT_SUMMARY_INCLUDE, toStudentSummary } from '../students/student-summary';

/** A parent "opens" a child profile: issues a short-lived, student-scoped token. */
export class StudentSessionService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly access: StudentAccessService,
    private readonly tokens: TokenService,
    private readonly audit: AuditService,
  ) {}

  async start(
    principal: UserPrincipal,
    studentId: string,
    ip?: string,
  ): Promise<StudentSessionResponse> {
    // 404 for children that are not this parent's (never reveal other profiles exist).
    await this.access.assertAccess(principal, studentId);
    const student = await this.prisma.studentProfile.findUniqueOrThrow({
      where: { id: studentId },
      include: STUDENT_SUMMARY_INCLUDE,
    });
    const { token, expiresAt } = await this.tokens.signStudent(student.id, principal.userId);
    await this.audit.record(principal, {
      action: 'student.session_started',
      entityType: 'STUDENT',
      entityId: student.id,
      metadata: { expiresAt: expiresAt.toISOString() },
      ipAddress: ip,
    });
    return {
      accessToken: token,
      expiresAt: expiresAt.toISOString(),
      student: toStudentSummary(student),
    };
  }
}
