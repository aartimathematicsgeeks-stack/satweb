import type {
  ChapterDto,
  ConceptDto,
  CountryDto,
  CurriculumDto,
  ExaminationDto,
  ExaminationProviderDto,
  GradeDto,
  Paginated,
  SubjectDto,
  SyllabusVersionDto,
  TopicDto,
} from '@/shared/types';
import type {
  ChapterInput,
  ConceptInput,
  CountryInput,
  CurriculumInput,
  ExaminationInput,
  ExaminationProviderInput,
  GradeInput,
  SubjectInput,
  SyllabusVersionInput,
  TopicInput,
} from '@/shared/validation';
import { AuditService } from '@/server/audit/audit.service';
import type { UserPrincipal } from '@/server/auth/principal';
import { Errors } from '@/server/http/errors';
import { orderBy, pageArgs, paginated } from '@/server/http/pagination';
import { Prisma, PrismaService, type Tx } from '@/server/db/prisma';
import {
  CHAPTER_INCLUDE,
  EXAMINATION_INCLUDE,
  SYLLABUS_INCLUDE,
  toChapter,
  toConcept,
  toCountry,
  toCurriculum,
  toExamination,
  toGrade,
  toProvider,
  toSubject,
  toSyllabus,
  toTopic,
} from './academics.mappers';
import { CatalogService } from './catalog.service';
import type { AcademicListQueryParsed as Q } from './list-query';

const contains = (q: string) => ({ contains: q, mode: Prisma.QueryMode.insensitive });
const active = (q: Q) => (q.includeInactive ? {} : { isActive: true });
const bad = (path: string, message: string) => Errors.validation(message, [{ path, message }]);

/**
 * Admin CRUD for the academic hierarchy. Reads need `content.read`, writes `academics.manage`
 * (enforced by the controllers). DELETE deactivates models that have `isActive`; models without
 * it are hard-deleted only when nothing references them (else 409). Every write is audited and
 * invalidates the public catalog cache.
 */
export class AcademicsAdminService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
    private readonly catalog: CatalogService,
  ) {}

  private async written(
    principal: UserPrincipal,
    entity: string,
    op: string,
    id: string,
    metadata?: object,
  ) {
    this.catalog.invalidate();
    await this.audit.record(principal, {
      action: `academics.${entity.toLowerCase()}.${op}`,
      entityType: entity,
      entityId: id,
      metadata: metadata as Record<string, unknown> | undefined,
    });
  }

  // ---------------------------------------------------------------- countries
  async listCountries(q: Q): Promise<Paginated<CountryDto>> {
    const where: Prisma.CountryWhereInput = {
      ...active(q),
      ...(q.q ? { OR: [{ name: contains(q.q) }, { code: contains(q.q) }] } : {}),
    };
    const [rows, total] = await Promise.all([
      this.prisma.country.findMany({
        where,
        orderBy: [
          orderBy(q.sort, ['name', 'code', 'createdAt'] as const, { name: 'asc' }),
          { id: 'asc' },
        ],
        ...pageArgs(q),
      }),
      this.prisma.country.count({ where }),
    ]);
    return paginated(rows.map(toCountry), total, q);
  }
  async getCountry(id: string) {
    const r = await this.prisma.country.findUnique({ where: { id } });
    if (!r) throw Errors.notFound('Country');
    return toCountry(r);
  }
  async createCountry(p: UserPrincipal, input: CountryInput) {
    const r = await this.prisma.country.create({ data: input });
    await this.written(p, 'COUNTRY', 'create', r.id, { code: r.code });
    return toCountry(r);
  }
  async updateCountry(p: UserPrincipal, id: string, input: Partial<CountryInput>) {
    await this.getCountry(id);
    const r = await this.prisma.country.update({ where: { id }, data: input });
    await this.written(p, 'COUNTRY', 'update', id, { fields: Object.keys(input) });
    return toCountry(r);
  }
  async removeCountry(p: UserPrincipal, id: string) {
    await this.getCountry(id);
    await this.prisma.country.update({ where: { id }, data: { isActive: false } });
    await this.written(p, 'COUNTRY', 'deactivate', id);
  }

  // ---------------------------------------------------------------- curricula
  async listCurricula(q: Q): Promise<Paginated<CurriculumDto>> {
    const where: Prisma.CurriculumWhereInput = {
      ...active(q),
      countryId: q.countryId,
      ...(q.q ? { OR: [{ name: contains(q.q) }, { code: contains(q.q) }] } : {}),
    };
    const [rows, total] = await Promise.all([
      this.prisma.curriculum.findMany({
        where,
        orderBy: [
          orderBy(q.sort, ['name', 'code', 'createdAt'] as const, { name: 'asc' }),
          { id: 'asc' },
        ],
        ...pageArgs(q),
      }),
      this.prisma.curriculum.count({ where }),
    ]);
    return paginated(rows.map(toCurriculum), total, q);
  }
  async getCurriculum(id: string) {
    const r = await this.prisma.curriculum.findUnique({ where: { id } });
    if (!r) throw Errors.notFound('Curriculum');
    return toCurriculum(r);
  }
  async createCurriculum(p: UserPrincipal, input: CurriculumInput) {
    await this.assertCountry(input.countryId);
    const r = await this.prisma.curriculum.create({ data: input });
    await this.written(p, 'CURRICULUM', 'create', r.id, { code: r.code });
    return toCurriculum(r);
  }
  async updateCurriculum(p: UserPrincipal, id: string, input: Partial<CurriculumInput>) {
    await this.getCurriculum(id);
    if (input.countryId) await this.assertCountry(input.countryId);
    const r = await this.prisma.curriculum.update({ where: { id }, data: input });
    await this.written(p, 'CURRICULUM', 'update', id, { fields: Object.keys(input) });
    return toCurriculum(r);
  }
  async removeCurriculum(p: UserPrincipal, id: string) {
    await this.getCurriculum(id);
    await this.prisma.curriculum.update({ where: { id }, data: { isActive: false } });
    await this.written(p, 'CURRICULUM', 'deactivate', id);
  }

  // ---------------------------------------------------------------- providers
  async listProviders(q: Q): Promise<Paginated<ExaminationProviderDto>> {
    const where: Prisma.ExaminationProviderWhereInput = {
      ...active(q),
      countryId: q.countryId,
      ...(q.q ? { OR: [{ name: contains(q.q) }, { code: contains(q.q) }] } : {}),
    };
    const [rows, total] = await Promise.all([
      this.prisma.examinationProvider.findMany({
        where,
        orderBy: [
          orderBy(q.sort, ['name', 'code', 'createdAt'] as const, { name: 'asc' }),
          { id: 'asc' },
        ],
        ...pageArgs(q),
      }),
      this.prisma.examinationProvider.count({ where }),
    ]);
    return paginated(rows.map(toProvider), total, q);
  }
  async getProvider(id: string) {
    const r = await this.prisma.examinationProvider.findUnique({ where: { id } });
    if (!r) throw Errors.notFound('Examination provider');
    return toProvider(r);
  }
  async createProvider(p: UserPrincipal, input: ExaminationProviderInput) {
    if (input.countryId) await this.assertCountry(input.countryId);
    const r = await this.prisma.examinationProvider.create({ data: input });
    await this.written(p, 'EXAMINATION_PROVIDER', 'create', r.id, { code: r.code });
    return toProvider(r);
  }
  async updateProvider(p: UserPrincipal, id: string, input: Partial<ExaminationProviderInput>) {
    await this.getProvider(id);
    if (input.countryId) await this.assertCountry(input.countryId);
    const r = await this.prisma.examinationProvider.update({ where: { id }, data: input });
    await this.written(p, 'EXAMINATION_PROVIDER', 'update', id, { fields: Object.keys(input) });
    return toProvider(r);
  }
  async removeProvider(p: UserPrincipal, id: string) {
    await this.getProvider(id);
    await this.prisma.examinationProvider.update({ where: { id }, data: { isActive: false } });
    await this.written(p, 'EXAMINATION_PROVIDER', 'deactivate', id);
  }

  // ---------------------------------------------------------------- examinations
  async listExaminations(q: Q): Promise<Paginated<ExaminationDto>> {
    const where: Prisma.ExaminationWhereInput = {
      ...active(q),
      providerId: q.providerId,
      subjectId: q.subjectId,
      ...(q.gradeId ? { grades: { some: { gradeId: q.gradeId } } } : {}),
      ...(q.countryId
        ? { provider: { OR: [{ countryId: q.countryId }, { countryId: null }] } }
        : {}),
      ...(q.q ? { OR: [{ name: contains(q.q) }, { code: contains(q.q) }] } : {}),
    };
    const [rows, total] = await Promise.all([
      this.prisma.examination.findMany({
        where,
        include: EXAMINATION_INCLUDE,
        orderBy: [
          orderBy(q.sort, ['name', 'code', 'createdAt'] as const, { name: 'asc' }),
          { id: 'asc' },
        ],
        ...pageArgs(q),
      }),
      this.prisma.examination.count({ where }),
    ]);
    return paginated(rows.map(toExamination), total, q);
  }
  async getExamination(id: string) {
    const r = await this.prisma.examination.findUnique({
      where: { id },
      include: EXAMINATION_INCLUDE,
    });
    if (!r) throw Errors.notFound('Examination');
    return toExamination(r);
  }
  async createExamination(p: UserPrincipal, input: ExaminationInput) {
    const id = await this.prisma.$transaction(async (tx) => {
      await this.assertExaminationRefs(tx, input);
      const { gradeIds, ...data } = input;
      const r = await tx.examination.create({
        data: {
          ...data,
          grades: { create: [...new Set(gradeIds)].map((gradeId) => ({ gradeId })) },
        },
      });
      return r.id;
    });
    await this.written(p, 'EXAMINATION', 'create', id, { code: input.code });
    return this.getExamination(id);
  }
  async updateExamination(p: UserPrincipal, id: string, input: Partial<ExaminationInput>) {
    await this.getExamination(id);
    await this.prisma.$transaction(async (tx) => {
      await this.assertExaminationRefs(tx, input);
      const { gradeIds, ...data } = input;
      if (gradeIds) {
        await tx.examinationGrade.deleteMany({ where: { examinationId: id } });
        await tx.examinationGrade.createMany({
          data: [...new Set(gradeIds)].map((gradeId) => ({ examinationId: id, gradeId })),
        });
      }
      await tx.examination.update({ where: { id }, data });
    });
    await this.written(p, 'EXAMINATION', 'update', id, { fields: Object.keys(input) });
    return this.getExamination(id);
  }
  async removeExamination(p: UserPrincipal, id: string) {
    await this.getExamination(id);
    await this.prisma.examination.update({ where: { id }, data: { isActive: false } });
    await this.written(p, 'EXAMINATION', 'deactivate', id);
  }

  // ---------------------------------------------------------------- grades
  async listGrades(q: Q): Promise<Paginated<GradeDto>> {
    const where: Prisma.GradeWhereInput = { ...active(q), ...(q.q ? { name: contains(q.q) } : {}) };
    const [rows, total] = await Promise.all([
      this.prisma.grade.findMany({
        where,
        orderBy: [
          orderBy(q.sort, ['level', 'name', 'createdAt'] as const, { level: 'asc' }),
          { id: 'asc' },
        ],
        ...pageArgs(q),
      }),
      this.prisma.grade.count({ where }),
    ]);
    return paginated(rows.map(toGrade), total, q);
  }
  async getGrade(id: string) {
    const r = await this.prisma.grade.findUnique({ where: { id } });
    if (!r) throw Errors.notFound('Grade');
    return toGrade(r);
  }
  async createGrade(p: UserPrincipal, input: GradeInput) {
    const r = await this.prisma.grade.create({ data: input });
    await this.written(p, 'GRADE', 'create', r.id, { level: r.level });
    return toGrade(r);
  }
  async updateGrade(p: UserPrincipal, id: string, input: Partial<GradeInput>) {
    await this.getGrade(id);
    const r = await this.prisma.grade.update({ where: { id }, data: input });
    await this.written(p, 'GRADE', 'update', id, { fields: Object.keys(input) });
    return toGrade(r);
  }
  async removeGrade(p: UserPrincipal, id: string) {
    await this.getGrade(id);
    await this.prisma.grade.update({ where: { id }, data: { isActive: false } });
    await this.written(p, 'GRADE', 'deactivate', id);
  }

  // ---------------------------------------------------------------- subjects
  async listSubjects(q: Q): Promise<Paginated<SubjectDto>> {
    const where: Prisma.SubjectWhereInput = {
      ...active(q),
      ...(q.q ? { OR: [{ name: contains(q.q) }, { code: contains(q.q) }] } : {}),
    };
    const [rows, total] = await Promise.all([
      this.prisma.subject.findMany({
        where,
        orderBy: [
          orderBy(q.sort, ['order', 'name', 'code', 'createdAt'] as const, { order: 'asc' }),
          { name: 'asc' },
        ],
        ...pageArgs(q),
      }),
      this.prisma.subject.count({ where }),
    ]);
    return paginated(rows.map(toSubject), total, q);
  }
  async getSubject(id: string) {
    const r = await this.prisma.subject.findUnique({ where: { id } });
    if (!r) throw Errors.notFound('Subject');
    return toSubject(r);
  }
  async createSubject(p: UserPrincipal, input: SubjectInput) {
    const r = await this.prisma.subject.create({ data: input });
    await this.written(p, 'SUBJECT', 'create', r.id, { code: r.code });
    return toSubject(r);
  }
  async updateSubject(p: UserPrincipal, id: string, input: Partial<SubjectInput>) {
    await this.getSubject(id);
    const r = await this.prisma.subject.update({ where: { id }, data: input });
    await this.written(p, 'SUBJECT', 'update', id, { fields: Object.keys(input) });
    return toSubject(r);
  }
  async removeSubject(p: UserPrincipal, id: string) {
    await this.getSubject(id);
    await this.prisma.subject.update({ where: { id }, data: { isActive: false } });
    await this.written(p, 'SUBJECT', 'deactivate', id);
  }

  // ---------------------------------------------------------------- syllabus versions
  async listSyllabi(q: Q): Promise<Paginated<SyllabusVersionDto>> {
    const where: Prisma.SyllabusVersionWhereInput = {
      curriculumId: q.curriculumId,
      gradeId: q.gradeId,
      subjectId: q.subjectId,
      ...(q.countryId ? { curriculum: { countryId: q.countryId } } : {}),
      ...(q.chapterId ? { chapters: { some: { chapterId: q.chapterId } } } : {}),
      ...(q.q ? { version: contains(q.q) } : {}),
    };
    const [rows, total] = await Promise.all([
      this.prisma.syllabusVersion.findMany({
        where,
        include: SYLLABUS_INCLUDE,
        orderBy: [
          orderBy(q.sort, ['version', 'effectiveFrom', 'createdAt'] as const, {
            effectiveFrom: 'desc',
          }),
          { id: 'asc' },
        ],
        ...pageArgs(q),
      }),
      this.prisma.syllabusVersion.count({ where }),
    ]);
    return paginated(rows.map(toSyllabus), total, q);
  }
  async getSyllabus(id: string) {
    const r = await this.prisma.syllabusVersion.findUnique({
      where: { id },
      include: SYLLABUS_INCLUDE,
    });
    if (!r) throw Errors.notFound('Syllabus version');
    return toSyllabus(r);
  }
  async createSyllabus(p: UserPrincipal, input: SyllabusVersionInput) {
    const id = await this.prisma.$transaction(async (tx) => {
      await this.assertSyllabusRefs(tx, input);
      const { chapterIds, ...data } = input;
      const dup = await tx.syllabusVersion.findFirst({
        where: {
          curriculumId: data.curriculumId,
          examinationId: data.examinationId ?? null,
          gradeId: data.gradeId,
          subjectId: data.subjectId,
          version: data.version,
        },
      });
      if (dup) throw Errors.conflict('This syllabus version already exists');
      const r = await tx.syllabusVersion.create({
        data: {
          ...data,
          examinationId: data.examinationId ?? null,
          chapters: {
            create: [...new Set(chapterIds)].map((chapterId, order) => ({ chapterId, order })),
          },
        },
      });
      return r.id;
    });
    await this.written(p, 'SYLLABUS_VERSION', 'create', id, { version: input.version });
    return this.getSyllabus(id);
  }
  async updateSyllabus(p: UserPrincipal, id: string, input: Partial<SyllabusVersionInput>) {
    const existing = await this.prisma.syllabusVersion.findUnique({ where: { id } });
    if (!existing) throw Errors.notFound('Syllabus version');
    await this.prisma.$transaction(async (tx) => {
      const merged = {
        curriculumId: input.curriculumId ?? existing.curriculumId,
        examinationId:
          input.examinationId !== undefined ? input.examinationId : existing.examinationId,
        gradeId: input.gradeId ?? existing.gradeId,
        subjectId: input.subjectId ?? existing.subjectId,
        chapterIds: input.chapterIds ?? [],
      };
      await this.assertSyllabusRefs(tx, merged);
      const { chapterIds, ...data } = input;
      if (chapterIds) {
        await tx.syllabusChapter.deleteMany({ where: { syllabusVersionId: id } });
        await tx.syllabusChapter.createMany({
          data: [...new Set(chapterIds)].map((chapterId, order) => ({
            syllabusVersionId: id,
            chapterId,
            order,
          })),
        });
      }
      await tx.syllabusVersion.update({ where: { id }, data });
    });
    await this.written(p, 'SYLLABUS_VERSION', 'update', id, { fields: Object.keys(input) });
    return this.getSyllabus(id);
  }
  /** Syllabus versions are only referenced by their own chapter mappings, so they can be deleted. */
  async removeSyllabus(p: UserPrincipal, id: string) {
    await this.getSyllabus(id);
    await this.prisma.syllabusVersion.delete({ where: { id } });
    await this.written(p, 'SYLLABUS_VERSION', 'delete', id);
  }

  // ---------------------------------------------------------------- chapters
  async listChapters(q: Q): Promise<Paginated<ChapterDto>> {
    const where: Prisma.ChapterWhereInput = {
      ...active(q),
      subjectId: q.subjectId,
      gradeId: q.gradeId,
      ...(q.curriculumId
        ? { syllabi: { some: { syllabusVersion: { curriculumId: q.curriculumId } } } }
        : {}),
      ...(q.q ? { OR: [{ title: contains(q.q) }, { slug: contains(q.q) }] } : {}),
    };
    const [rows, total] = await Promise.all([
      this.prisma.chapter.findMany({
        where,
        include: CHAPTER_INCLUDE,
        orderBy: [
          orderBy(q.sort, ['order', 'title', 'createdAt'] as const, { order: 'asc' }),
          { title: 'asc' },
        ],
        ...pageArgs(q),
      }),
      this.prisma.chapter.count({ where }),
    ]);
    return paginated(rows.map(toChapter), total, q);
  }
  async getChapter(id: string) {
    const r = await this.prisma.chapter.findUnique({ where: { id }, include: CHAPTER_INCLUDE });
    if (!r) throw Errors.notFound('Chapter');
    return toChapter(r);
  }
  async createChapter(p: UserPrincipal, input: ChapterInput) {
    await this.assertSubjectGrade(input.subjectId, input.gradeId);
    const r = await this.prisma.chapter.create({ data: input, include: CHAPTER_INCLUDE });
    await this.written(p, 'CHAPTER', 'create', r.id, { slug: r.slug });
    return toChapter(r);
  }
  async updateChapter(p: UserPrincipal, id: string, input: Partial<ChapterInput>) {
    await this.getChapter(id);
    await this.assertSubjectGrade(input.subjectId, input.gradeId);
    const r = await this.prisma.chapter.update({
      where: { id },
      data: input,
      include: CHAPTER_INCLUDE,
    });
    await this.written(p, 'CHAPTER', 'update', id, { fields: Object.keys(input) });
    return toChapter(r);
  }
  async removeChapter(p: UserPrincipal, id: string) {
    await this.getChapter(id);
    await this.prisma.chapter.update({ where: { id }, data: { isActive: false } });
    await this.written(p, 'CHAPTER', 'deactivate', id);
  }

  // ---------------------------------------------------------------- topics
  async listTopics(q: Q): Promise<Paginated<TopicDto>> {
    const where: Prisma.TopicWhereInput = {
      ...active(q),
      chapterId: q.chapterId,
      ...(q.subjectId || q.gradeId
        ? { chapter: { subjectId: q.subjectId, gradeId: q.gradeId } }
        : {}),
      ...(q.q ? { OR: [{ title: contains(q.q) }, { slug: contains(q.q) }] } : {}),
    };
    const [rows, total] = await Promise.all([
      this.prisma.topic.findMany({
        where,
        orderBy: [
          orderBy(q.sort, ['order', 'title', 'createdAt'] as const, { order: 'asc' }),
          { title: 'asc' },
        ],
        ...pageArgs(q),
      }),
      this.prisma.topic.count({ where }),
    ]);
    return paginated(rows.map(toTopic), total, q);
  }
  async getTopic(id: string) {
    const r = await this.prisma.topic.findUnique({ where: { id } });
    if (!r) throw Errors.notFound('Topic');
    return toTopic(r);
  }
  async createTopic(p: UserPrincipal, input: TopicInput) {
    await this.assertChapter(input.chapterId);
    const r = await this.prisma.topic.create({ data: input });
    await this.written(p, 'TOPIC', 'create', r.id, { slug: r.slug });
    return toTopic(r);
  }
  async updateTopic(p: UserPrincipal, id: string, input: Partial<TopicInput>) {
    await this.getTopic(id);
    if (input.chapterId) await this.assertChapter(input.chapterId);
    const r = await this.prisma.topic.update({ where: { id }, data: input });
    await this.written(p, 'TOPIC', 'update', id, { fields: Object.keys(input) });
    return toTopic(r);
  }
  async removeTopic(p: UserPrincipal, id: string) {
    await this.getTopic(id);
    await this.prisma.topic.update({ where: { id }, data: { isActive: false } });
    await this.written(p, 'TOPIC', 'deactivate', id);
  }

  // ---------------------------------------------------------------- concepts
  async listConcepts(q: Q): Promise<Paginated<ConceptDto>> {
    const where: Prisma.ConceptWhereInput = {
      topicId: q.topicId,
      ...(q.chapterId ? { topic: { chapterId: q.chapterId } } : {}),
      ...(q.q ? { title: contains(q.q) } : {}),
    };
    const [rows, total] = await Promise.all([
      this.prisma.concept.findMany({
        where,
        orderBy: [
          orderBy(q.sort, ['order', 'title', 'createdAt'] as const, { order: 'asc' }),
          { title: 'asc' },
        ],
        ...pageArgs(q),
      }),
      this.prisma.concept.count({ where }),
    ]);
    return paginated(rows.map(toConcept), total, q);
  }
  async getConcept(id: string) {
    const r = await this.prisma.concept.findUnique({ where: { id } });
    if (!r) throw Errors.notFound('Concept');
    return toConcept(r);
  }
  async createConcept(p: UserPrincipal, input: ConceptInput) {
    await this.assertTopic(input.topicId);
    const r = await this.prisma.concept.create({ data: input });
    await this.written(p, 'CONCEPT', 'create', r.id);
    return toConcept(r);
  }
  async updateConcept(p: UserPrincipal, id: string, input: Partial<ConceptInput>) {
    await this.getConcept(id);
    if (input.topicId) await this.assertTopic(input.topicId);
    const r = await this.prisma.concept.update({ where: { id }, data: input });
    await this.written(p, 'CONCEPT', 'update', id, { fields: Object.keys(input) });
    return toConcept(r);
  }
  /** Concepts have no active flag: hard delete only when no question references them. */
  async removeConcept(p: UserPrincipal, id: string) {
    await this.getConcept(id);
    const used = await this.prisma.question.count({ where: { conceptId: id } });
    if (used)
      throw Errors.conflict(`This concept is used by ${used} question(s) and cannot be deleted`, {
        used,
      });
    await this.prisma.concept.delete({ where: { id } });
    await this.written(p, 'CONCEPT', 'delete', id);
  }

  // ---------------------------------------------------------------- reference checks
  private async assertCountry(id: string, db: Tx = this.prisma) {
    if (!(await db.country.findUnique({ where: { id }, select: { id: true } })))
      throw bad('countryId', 'Unknown country');
  }
  private async assertChapter(id: string) {
    if (!(await this.prisma.chapter.findUnique({ where: { id }, select: { id: true } })))
      throw bad('chapterId', 'Unknown chapter');
  }
  private async assertTopic(id: string) {
    if (!(await this.prisma.topic.findUnique({ where: { id }, select: { id: true } })))
      throw bad('topicId', 'Unknown topic');
  }
  private async assertSubjectGrade(subjectId?: string, gradeId?: string, db: Tx = this.prisma) {
    if (
      subjectId &&
      !(await db.subject.findUnique({ where: { id: subjectId }, select: { id: true } }))
    )
      throw bad('subjectId', 'Unknown subject');
    if (gradeId && !(await db.grade.findUnique({ where: { id: gradeId }, select: { id: true } })))
      throw bad('gradeId', 'Unknown grade');
  }
  private async assertExaminationRefs(tx: Tx, input: Partial<ExaminationInput>) {
    if (
      input.providerId &&
      !(await tx.examinationProvider.findUnique({ where: { id: input.providerId } }))
    )
      throw bad('providerId', 'Unknown examination provider');
    await this.assertSubjectGrade(input.subjectId ?? undefined, undefined, tx);
    const gradeIds = [...new Set(input.gradeIds ?? [])];
    if (
      gradeIds.length &&
      (await tx.grade.count({ where: { id: { in: gradeIds } } })) !== gradeIds.length
    )
      throw bad('gradeIds', 'Unknown grade');
  }
  private async assertSyllabusRefs(
    tx: Tx,
    input: Pick<SyllabusVersionInput, 'curriculumId' | 'gradeId' | 'subjectId' | 'chapterIds'> & {
      examinationId?: string | null;
    },
  ) {
    if (!(await tx.curriculum.findUnique({ where: { id: input.curriculumId } })))
      throw bad('curriculumId', 'Unknown curriculum');
    if (
      input.examinationId &&
      !(await tx.examination.findUnique({ where: { id: input.examinationId } }))
    )
      throw bad('examinationId', 'Unknown examination');
    await this.assertSubjectGrade(input.subjectId, input.gradeId, tx);
    const chapterIds = [...new Set(input.chapterIds)];
    if (chapterIds.length) {
      const chapters = await tx.chapter.findMany({
        where: { id: { in: chapterIds } },
        select: { gradeId: true, subjectId: true },
      });
      if (chapters.length !== chapterIds.length) throw bad('chapterIds', 'Unknown chapter');
      if (chapters.some((c) => c.gradeId !== input.gradeId || c.subjectId !== input.subjectId))
        throw bad('chapterIds', 'Every chapter must belong to the syllabus grade and subject');
    }
  }
}
