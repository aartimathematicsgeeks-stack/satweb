import { ConsentType, FeatureKey, LEARNING_INTERESTS } from '@/shared/constants';
import type { StudentSummary } from '@/shared/types';
import type { CreateStudentInput, UpdateStudentInput } from '@/shared/validation';
import { AuditService } from '@/server/audit/audit.service';
import type { UserPrincipal } from '@/server/auth/principal';
import { StudentAccessService } from '@/server/auth/student-access.service';
import { Errors } from '@/server/http/errors';
import { PrismaService, type Tx } from '@/server/db/prisma';
import { EmailService } from '@/server/email/email.service';
import { ConsentService } from '../auth/consent.service';
import { DeletionService } from '../auth/deletion.service';
import { EntitlementsService } from '../billing/entitlements.service';
import { STUDENT_SUMMARY_INCLUDE, toStudentSummary } from './student-summary';

/** Day boundaries for streaks use the student's timezone; derived from the country (no extra PII). */
/** Streaks and daily goals use the student's local day. Multi-zone countries use the main zone. */
const COUNTRY_TIMEZONES: Record<string, string> = {
  US: 'America/New_York',
  IN: 'Asia/Kolkata',
  AE: 'Asia/Dubai',
  SA: 'Asia/Riyadh',
  QA: 'Asia/Qatar',
  KW: 'Asia/Kuwait',
  OM: 'Asia/Muscat',
  BH: 'Asia/Bahrain',
  NP: 'Asia/Kathmandu',
  BD: 'Asia/Dhaka',
  LK: 'Asia/Colombo',
  SG: 'Asia/Singapore',
  MY: 'Asia/Kuala_Lumpur',
  ID: 'Asia/Jakarta',
  PH: 'Asia/Manila',
  GB: 'Europe/London',
  CA: 'America/Toronto',
  AU: 'Australia/Sydney',
  NZ: 'Pacific/Auckland',
  ZA: 'Africa/Johannesburg',
  KE: 'Africa/Nairobi',
  NG: 'Africa/Lagos',
  VN: 'Asia/Ho_Chi_Minh',
  TH: 'Asia/Bangkok',
  HK: 'Asia/Hong_Kong',
  JP: 'Asia/Tokyo',
};

type Resolved = Required<
  Pick<CreateStudentInput, 'gradeId' | 'countryId' | 'curriculumId' | 'examinationIds'>
>;

/**
 * Parent-managed child profiles. Children have no credentials or contact details; the only
 * personal data held is a display name (a nickname is encouraged) and learning preferences.
 */
export class StudentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly access: StudentAccessService,
    private readonly entitlements: EntitlementsService,
    private readonly consents: ConsentService,
    private readonly deletion: DeletionService,
    private readonly audit: AuditService,
    private readonly email: EmailService,
  ) {}

  async list(principal: UserPrincipal): Promise<StudentSummary[]> {
    const rows = await this.prisma.studentProfile.findMany({
      where: { deletedAt: null, parents: { some: { parentProfileId: this.parentId(principal) } } },
      include: STUDENT_SUMMARY_INCLUDE,
      orderBy: { createdAt: 'asc' },
    });
    return rows.map(toStudentSummary);
  }

  async get(principal: UserPrincipal, id: string): Promise<StudentSummary> {
    await this.access.assertAccess(principal, id);
    return toStudentSummary(
      await this.prisma.studentProfile.findUniqueOrThrow({
        where: { id },
        include: STUDENT_SUMMARY_INCLUDE,
      }),
    );
  }

  async create(principal: UserPrincipal, input: CreateStudentInput): Promise<StudentSummary> {
    const id = await this.prisma.$transaction((tx) => this.createInTx(tx, principal, input));
    return this.get(principal, id);
  }

  /** Creates a child profile inside the caller's transaction, within the plan's child limit. */
  async createInTx(tx: Tx, principal: UserPrincipal, input: CreateStudentInput): Promise<string> {
    const parentProfileId = this.parentId(principal);
    this.assertInterests(input.interests);
    if (input.aiTutorEnabled) await this.assertAiConsent(principal);
    const count = await tx.studentProfile.count({
      where: { deletedAt: null, parents: { some: { parentProfileId } } },
    });
    const max = await this.entitlements.maxStudents(principal.userId);
    if (count >= max) throw Errors.entitlementRequired(FeatureKey.MULTI_CHILD);
    const timezone = await this.assertAcademics(tx, input);
    const student = await tx.studentProfile.create({
      data: {
        displayName: input.displayName,
        avatar: input.avatar,
        gradeId: input.gradeId,
        countryId: input.countryId,
        curriculumId: input.curriculumId,
        interests: [...new Set(input.interests)],
        dailyGoalMinutes: input.dailyGoalMinutes,
        aiTutorEnabled: input.aiTutorEnabled,
        lessonVideosEnabled: input.lessonVideosEnabled,
        practiceLevel: input.practiceLevel,
        timezone,
        parents: { create: { parentProfileId } },
        examinations: {
          create: [...new Set(input.examinationIds)].map((examinationId) => ({ examinationId })),
        },
      },
    });
    await this.audit.record(
      principal,
      { action: 'student.create', entityType: 'STUDENT', entityId: student.id },
      tx,
    );
    await this.email.childAdded(tx, principal.userId, student.id);
    return student.id;
  }

  async update(
    principal: UserPrincipal,
    id: string,
    input: UpdateStudentInput,
  ): Promise<StudentSummary> {
    await this.access.assertAccess(principal, id);
    if (input.interests) this.assertInterests(input.interests);
    if (input.aiTutorEnabled === true) await this.assertAiConsent(principal);
    await this.prisma.$transaction(async (tx) => {
      const current = await tx.studentProfile.findUniqueOrThrow({
        where: { id },
        include: { examinations: { select: { examinationId: true } } },
      });
      const academicsChanged =
        input.gradeId !== undefined ||
        input.countryId !== undefined ||
        input.curriculumId !== undefined ||
        input.examinationIds !== undefined;
      let timezone: string | undefined;
      if (academicsChanged) {
        timezone = await this.assertAcademics(tx, {
          gradeId: input.gradeId ?? current.gradeId,
          countryId: input.countryId ?? current.countryId,
          curriculumId: input.curriculumId ?? current.curriculumId,
          examinationIds: input.examinationIds ?? current.examinations.map((e) => e.examinationId),
        });
      }
      if (input.examinationIds) {
        await tx.studentExamination.deleteMany({ where: { studentId: id } });
        await tx.studentExamination.createMany({
          data: [...new Set(input.examinationIds)].map((examinationId) => ({
            studentId: id,
            examinationId,
          })),
        });
      }
      await tx.studentProfile.update({
        where: { id },
        data: {
          displayName: input.displayName,
          avatar: input.avatar,
          gradeId: input.gradeId,
          countryId: input.countryId,
          curriculumId: input.curriculumId,
          interests: input.interests ? [...new Set(input.interests)] : undefined,
          dailyGoalMinutes: input.dailyGoalMinutes,
          aiTutorEnabled: input.aiTutorEnabled,
          lessonVideosEnabled: input.lessonVideosEnabled,
          practiceLevel: input.practiceLevel,
          practiceLevelSetAt:
            input.practiceLevel !== undefined && input.practiceLevel !== current.practiceLevel
              ? new Date()
              : undefined,
          timezone: input.countryId !== undefined ? timezone : undefined,
        },
      });
      await this.audit.record(
        principal,
        {
          action: 'student.update',
          entityType: 'STUDENT',
          entityId: id,
          metadata: { fields: Object.keys(input) },
        },
        tx,
      );
    });
    return this.get(principal, id);
  }

  /** Soft-deletes immediately (the child disappears everywhere) and schedules permanent erasure. */
  async remove(principal: UserPrincipal, id: string): Promise<void> {
    await this.access.assertAccess(principal, id);
    await this.prisma.$transaction(async (tx) => {
      await tx.studentProfile.update({
        where: { id },
        data: { deletedAt: new Date(), aiTutorEnabled: false },
      });
      const scheduledFor = await this.deletion.scheduleStudentDeletion(tx, principal.userId, id);
      await this.audit.record(
        principal,
        {
          action: 'student.delete',
          entityType: 'STUDENT',
          entityId: id,
          metadata: { scheduledFor: scheduledFor.toISOString() },
        },
        tx,
      );
      await this.email.childRemoved(tx, principal.userId, id, scheduledFor);
    });
  }

  // ------------------------------------------------------------------ helpers
  private parentId(principal: UserPrincipal): string {
    if (!principal.parentProfileId) throw Errors.onboardingRequired();
    return principal.parentProfileId;
  }

  private assertInterests(interests: string[]) {
    const allowed = new Set<string>(LEARNING_INTERESTS);
    const bad = interests.filter((i) => !allowed.has(i));
    if (bad.length)
      throw Errors.validation('Choose interests from the list provided', [
        { path: 'interests', message: `Unknown interest(s): ${bad.join(', ')}` },
      ]);
  }

  private async assertAiConsent(principal: UserPrincipal) {
    if (!(await this.consents.isGranted(principal.userId, ConsentType.AI_FEATURES)))
      throw Errors.validation(
        'To turn on the AI tutor, first give consent to AI features in your privacy settings.',
        [{ path: 'aiTutorEnabled', message: 'AI features consent is required' }],
      );
  }

  /** Validates grade/country/curriculum/examinations and returns the timezone for the country. */
  private async assertAcademics(tx: Tx, input: Resolved): Promise<string> {
    // Sequential: queries on one interactive transaction must not run concurrently.
    const grade = await tx.grade.findUnique({ where: { id: input.gradeId } });
    const country = await tx.country.findUnique({ where: { id: input.countryId } });
    const curriculum = await tx.curriculum.findUnique({ where: { id: input.curriculumId } });
    const problems: { path: string; message: string }[] = [];
    if (!grade?.isActive) problems.push({ path: 'gradeId', message: 'Unknown grade' });
    if (!country?.isActive) problems.push({ path: 'countryId', message: 'Unknown country' });
    if (!curriculum?.isActive)
      problems.push({ path: 'curriculumId', message: 'Unknown curriculum' });
    else if (country && curriculum.countryId !== country.id)
      problems.push({
        path: 'curriculumId',
        message: 'This curriculum is not offered in the selected country',
      });

    const examIds = [...new Set(input.examinationIds)];
    if (examIds.length) {
      const exams = await tx.examination.findMany({
        where: { id: { in: examIds } },
        include: {
          provider: { select: { countryId: true, isActive: true } },
          grades: { select: { gradeId: true } },
        },
      });
      for (const id of examIds) {
        const e = exams.find((x) => x.id === id);
        if (!e || !e.isActive || !e.provider.isActive)
          problems.push({ path: 'examinationIds', message: `Unknown examination ${id}` });
        else if (e.provider.countryId && country && e.provider.countryId !== country.id)
          problems.push({
            path: 'examinationIds',
            message: `${e.name} is not available in the selected country`,
          });
        else if (e.grades.length && grade && !e.grades.some((g) => g.gradeId === grade.id))
          problems.push({
            path: 'examinationIds',
            message: `${e.name} is not offered for the selected grade`,
          });
      }
    }
    if (problems.length) throw Errors.validation('Some fields are invalid', problems);
    return COUNTRY_TIMEZONES[country!.code] ?? 'UTC';
  }
}
