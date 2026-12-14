import type {
  ChapterDto,
  ConceptDto,
  CountryDto,
  CurriculumDto,
  ExaminationDto,
  ExaminationProviderDto,
  GradeDto,
  SubjectDto,
  SyllabusVersionDto,
  TopicDto,
} from '@/shared/types';
import type { Prisma } from '@/server/db/prisma';

type Row<T extends keyof Prisma.TypeMap['model']> =
  Prisma.TypeMap['model'][T]['payload']['scalars'];

export const toCountry = (c: Row<'Country'>): CountryDto => ({
  id: c.id,
  code: c.code,
  name: c.name,
  currency: c.currency,
  defaultLocale: c.defaultLocale,
  gradeLabel: c.gradeLabel,
  isActive: c.isActive,
});

export const toCurriculum = (c: Row<'Curriculum'>): CurriculumDto => ({
  id: c.id,
  countryId: c.countryId,
  code: c.code,
  name: c.name,
  description: c.description,
  isActive: c.isActive,
});

export const toProvider = (p: Row<'ExaminationProvider'>): ExaminationProviderDto => ({
  id: p.id,
  countryId: p.countryId,
  code: p.code,
  name: p.name,
  website: p.website,
  description: p.description,
  isActive: p.isActive,
});

export const EXAMINATION_INCLUDE = {
  provider: { select: { name: true } },
  grades: { select: { gradeId: true, grade: { select: { level: true } } } },
} as const satisfies Prisma.ExaminationInclude;
export type ExaminationRow = Prisma.ExaminationGetPayload<{ include: typeof EXAMINATION_INCLUDE }>;

export const toExamination = (e: ExaminationRow): ExaminationDto => ({
  id: e.id,
  providerId: e.providerId,
  providerName: e.provider.name,
  subjectId: e.subjectId,
  code: e.code,
  name: e.name,
  description: e.description,
  gradeIds: [...e.grades].sort((a, b) => a.grade.level - b.grade.level).map((g) => g.gradeId),
  isActive: e.isActive,
});

export const toGrade = (g: Row<'Grade'>): GradeDto => ({
  id: g.id,
  level: g.level,
  name: g.name,
  isActive: g.isActive,
});

export const toSubject = (s: Row<'Subject'>): SubjectDto => ({
  id: s.id,
  code: s.code,
  name: s.name,
  description: s.description,
  icon: s.icon,
  color: s.color,
  order: s.order,
  isActive: s.isActive,
});

export const SYLLABUS_INCLUDE = {
  chapters: { select: { chapterId: true }, orderBy: { order: 'asc' } },
} as const satisfies Prisma.SyllabusVersionInclude;
export type SyllabusRow = Prisma.SyllabusVersionGetPayload<{ include: typeof SYLLABUS_INCLUDE }>;

export const toSyllabus = (s: SyllabusRow): SyllabusVersionDto => ({
  id: s.id,
  curriculumId: s.curriculumId,
  examinationId: s.examinationId,
  gradeId: s.gradeId,
  subjectId: s.subjectId,
  version: s.version,
  effectiveFrom: s.effectiveFrom.toISOString(),
  effectiveTo: s.effectiveTo?.toISOString() ?? null,
  chapterIds: s.chapters.map((c) => c.chapterId),
});

export const CHAPTER_INCLUDE = {
  _count: { select: { topics: true } },
} as const satisfies Prisma.ChapterInclude;
export type ChapterRow = Prisma.ChapterGetPayload<{ include: typeof CHAPTER_INCLUDE }>;

export const toChapter = (c: ChapterRow): ChapterDto => ({
  id: c.id,
  subjectId: c.subjectId,
  gradeId: c.gradeId,
  title: c.title,
  slug: c.slug,
  description: c.description,
  order: c.order,
  isActive: c.isActive,
  topicCount: c._count.topics,
});

export const toTopic = (t: Row<'Topic'>): TopicDto => ({
  id: t.id,
  chapterId: t.chapterId,
  title: t.title,
  slug: t.slug,
  description: t.description,
  order: t.order,
  isActive: t.isActive,
});

export const toConcept = (c: Row<'Concept'>): ConceptDto => ({
  id: c.id,
  topicId: c.topicId,
  title: c.title,
  summary: c.summary,
  order: c.order,
});
