/**
 * Academic reference data for SATGenius: countries, curricula, the single program (Grade level 1,
 * "Digital SAT"), the two subjects (Reading and Writing, Math), chapters (= SAT domains), topics
 * (= skills) and syllabus versions. Idempotent: everything is upserted by natural keys.
 *
 * SAT® is a trademark registered by the College Board, which is not affiliated with, and does not
 * endorse, this product. All content is original.
 */
import type { PrismaClient } from '../../src/server/db/generated/client';
import { SAT_CONTENT } from './sat';

/** Where families prepare for the SAT. Prices default to USD; the label is only for display. */
export const COUNTRIES = [
  {
    code: 'US',
    name: 'United States',
    currency: 'USD',
    defaultLocale: 'en-US',
    gradeLabel: 'Grade',
  },
  { code: 'CA', name: 'Canada', currency: 'CAD', defaultLocale: 'en-CA', gradeLabel: 'Grade' },
  {
    code: 'GB',
    name: 'United Kingdom',
    currency: 'GBP',
    defaultLocale: 'en-GB',
    gradeLabel: 'Year',
  },
  { code: 'IN', name: 'India', currency: 'INR', defaultLocale: 'en-IN', gradeLabel: 'Class' },
  {
    code: 'AE',
    name: 'United Arab Emirates',
    currency: 'AED',
    defaultLocale: 'en-AE',
    gradeLabel: 'Grade',
  },
  { code: 'SG', name: 'Singapore', currency: 'SGD', defaultLocale: 'en-SG', gradeLabel: 'Grade' },
  { code: 'HK', name: 'Hong Kong', currency: 'HKD', defaultLocale: 'en-HK', gradeLabel: 'Grade' },
  { code: 'KR', name: 'South Korea', currency: 'KRW', defaultLocale: 'en-KR', gradeLabel: 'Grade' },
  { code: 'AU', name: 'Australia', currency: 'AUD', defaultLocale: 'en-AU', gradeLabel: 'Year' },
];

/** One curriculum per country: the Digital SAT. */
export const CURRICULA = COUNTRIES.map((c) => ({
  country: c.code,
  code: `${c.code}-DIGITAL-SAT`,
  name: 'Digital SAT',
  description:
    'Skills and domains of the Digital SAT (Reading and Writing, Math). Independent; not affiliated with the College Board.',
}));

/** The study programs (Grade rows). Level 1 is the Digital SAT; see src/shared/copy/grade.ts. */
export const GRADES = [{ level: 1, name: 'Digital SAT' }];
export const SAT_LEVEL = 1;

/** No examination bodies are listed: SATGenius is independent of the College Board. */
export const PROVIDERS: {
  code: string;
  country: string | null;
  name: string;
  website: string | null;
  description: string;
}[] = [];
export const EXAMINATIONS: {
  code: string;
  provider: string;
  subject: string;
  name: string;
  grades: number[];
}[] = [];

export const SUBJECTS = [
  {
    code: 'RW',
    name: 'Reading and Writing',
    icon: 'book',
    color: '#0F6B5C',
    order: 1,
    description: 'Short texts, vocabulary in context, evidence, rhetoric, grammar and punctuation.',
  },
  {
    code: 'MATH',
    name: 'Math',
    icon: 'calculator',
    color: '#FF5A36',
    order: 2,
    description:
      'Algebra, advanced math, problem-solving and data analysis, geometry and trigonometry.',
  },
];

export interface ChapterSeed {
  slug: string;
  title: string;
  description: string;
  topics: { slug: string; title: string; description: string }[];
}
export interface GradeSubjectSeed {
  grade: number;
  subject: string;
  chapters: ChapterSeed[];
}

/** Chapters (domains) and topics (skills) per subject, from the SAT content files. */
export const CURRICULUM: GradeSubjectSeed[] = SAT_CONTENT.map((s) => ({
  grade: SAT_LEVEL,
  subject: s.section,
  chapters: s.domains.map((d) => ({
    slug: d.slug,
    title: d.title,
    description: d.description,
    topics: d.skills.map((k) => ({ slug: k.slug, title: k.title, description: k.description })),
  })),
}));

export const SYLLABUS_VERSION = '2026';
export const EFFECTIVE_FROM = new Date('2026-01-01T00:00:00Z');

/** Every curriculum maps to every chapter of both subjects (no examination-specific syllabi). */
export const SYLLABI = CURRICULA.flatMap((c) =>
  SUBJECTS.map((s) => ({ curriculum: c.code, exam: null as string | null, subject: s.code })),
);

export async function seedAcademics(prisma: PrismaClient, log: (s: string) => void) {
  const countries = new Map<string, string>();
  for (const c of COUNTRIES) {
    const row = await prisma.country.upsert({ where: { code: c.code }, update: c, create: c });
    countries.set(c.code, row.id);
  }

  const curricula = new Map<string, string>();
  for (const c of CURRICULA) {
    const countryId = countries.get(c.country)!;
    const data = { name: c.name, description: c.description };
    const row = await prisma.curriculum.upsert({
      where: { countryId_code: { countryId, code: c.code } },
      update: data,
      create: { ...data, countryId, code: c.code },
    });
    curricula.set(c.code, row.id);
  }

  const grades = new Map<number, string>();
  for (const g of GRADES) {
    const row = await prisma.grade.upsert({
      where: { level: g.level },
      update: { name: g.name },
      create: g,
    });
    grades.set(g.level, row.id);
  }

  const subjects = new Map<string, string>();
  for (const s of SUBJECTS) {
    const row = await prisma.subject.upsert({ where: { code: s.code }, update: s, create: s });
    subjects.set(s.code, row.id);
  }

  let chapterCount = 0;
  let topicCount = 0;
  const chapterIndex = new Map<string, string[]>();
  for (const gs of CURRICULUM) {
    const subjectId = subjects.get(gs.subject)!;
    const gradeId = grades.get(gs.grade)!;
    const ids: string[] = [];
    for (const [ci, ch] of gs.chapters.entries()) {
      const chData = {
        title: ch.title,
        description: ch.description,
        order: ci + 1,
        isActive: true,
      };
      const chapter = await prisma.chapter.upsert({
        where: { subjectId_gradeId_slug: { subjectId, gradeId, slug: ch.slug } },
        update: chData,
        create: { ...chData, subjectId, gradeId, slug: ch.slug },
      });
      ids.push(chapter.id);
      chapterCount++;
      for (const [ti, t] of ch.topics.entries()) {
        const tData = { title: t.title, description: t.description, order: ti + 1, isActive: true };
        await prisma.topic.upsert({
          where: { chapterId_slug: { chapterId: chapter.id, slug: t.slug } },
          update: tData,
          create: { ...tData, chapterId: chapter.id, slug: t.slug },
        });
        topicCount++;
      }
    }
    chapterIndex.set(`${gs.grade}:${gs.subject}`, ids);
  }

  let syllabusCount = 0;
  for (const s of SYLLABI) {
    const curriculumId = curricula.get(s.curriculum)!;
    const subjectId = subjects.get(s.subject)!;
    const gradeId = grades.get(SAT_LEVEL)!;
    const chapters = chapterIndex.get(`${SAT_LEVEL}:${s.subject}`) ?? [];
    if (!chapters.length) continue;
    const existing = await prisma.syllabusVersion.findFirst({
      where: { curriculumId, examinationId: null, gradeId, subjectId, version: SYLLABUS_VERSION },
      select: { id: true },
    });
    const sv =
      existing ??
      (await prisma.syllabusVersion.create({
        data: {
          curriculumId,
          examinationId: null,
          gradeId,
          subjectId,
          version: SYLLABUS_VERSION,
          effectiveFrom: EFFECTIVE_FROM,
        },
      }));
    await prisma.syllabusChapter.createMany({
      data: chapters.map((chapterId, order) => ({ syllabusVersionId: sv.id, chapterId, order })),
      skipDuplicates: true,
    });
    syllabusCount++;
  }

  log(
    `academics: ${COUNTRIES.length} countries, ${CURRICULA.length} curricula, ${GRADES.length} program, ` +
      `${SUBJECTS.length} subjects, ${chapterCount} domains, ${topicCount} skills, ${syllabusCount} syllabus versions`,
  );
}
