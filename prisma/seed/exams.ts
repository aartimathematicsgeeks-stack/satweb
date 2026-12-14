/**
 * Published SAT mock tests (exam templates) for the Digital SAT program:
 *   - Full-length practice tests: Reading and Writing modules 1 and 2 (27 questions each), then Math
 *     modules 1 and 2 (22 each); 98 questions, 134 minutes, one pause for the break.
 *   - Section tests (one section, both modules) and module drills (one module on its real clock).
 *   - A short free diagnostic.
 *
 * Questions are drawn per domain in the test's proportions. Module 1 is a mix of difficulties;
 * module 2 is the harder module (the one a student who did well in module 1 would see).
 * Rules never pin questions, so every attempt draws a fresh paper.
 *
 * Every template is validated with the admin preview's availability logic (ExamPoolService.analyse)
 * and the seed fails loudly if any rule cannot be satisfied.
 * Idempotent and insert-or-update by (title, grade). Attempts keep a frozen copy of their paper, so
 * rewriting a template's structure never changes past results.
 */
import type { Difficulty } from '@/shared/constants';
import { SAT_SECTIONS, SAT_TOTALS, type SatSectionCode } from '@/shared/sat';
import type { PrismaClient } from '../../src/server/db/generated/client';
import type { PausePolicy } from '../../src/server/db/generated/enums';
import type { PrismaService } from '../../src/server/db/prisma';
import {
  ExamPoolService,
  TEMPLATE_STRUCTURE_INCLUDE,
} from '../../src/server/modules/exams/exam-pool.service';
import { SAT_LEVEL } from './academics';

type Tier = 'EASY' | 'MEDIUM' | 'HARD';
type Profile = 'standard' | 'harder';

/** Questions per domain in one module, by section and module number (sums to 27 / 22). */
const MODULE_PLAN: Record<SatSectionCode, Record<1 | 2, Record<string, number>>> = {
  RW: {
    1: {
      'information-and-ideas': 7,
      'craft-and-structure': 7,
      'expression-of-ideas': 6,
      'standard-english-conventions': 7,
    },
    2: {
      'information-and-ideas': 7,
      'craft-and-structure': 8,
      'expression-of-ideas': 5,
      'standard-english-conventions': 7,
    },
  },
  MATH: {
    1: {
      algebra: 8,
      'advanced-math': 7,
      'problem-solving-data-analysis': 4,
      'geometry-and-trigonometry': 3,
    },
    2: {
      algebra: 7,
      'advanced-math': 8,
      'problem-solving-data-analysis': 3,
      'geometry-and-trigonometry': 4,
    },
  },
};

/** Difficulty mix of a module. */
const MIX: Record<Profile, Record<Tier, number>> = {
  standard: { EASY: 0.3, MEDIUM: 0.5, HARD: 0.2 },
  harder: { EASY: 0.1, MEDIUM: 0.4, HARD: 0.5 },
};
const TIERS: Tier[] = ['EASY', 'MEDIUM', 'HARD'];

/** Splits n by the weights (largest remainder), at least one HARD when n ≥ 3. */
function splitByMix(n: number, mix: Record<Tier, number>): Record<Tier, number> {
  const raw = TIERS.map((t) => n * mix[t]);
  const out = raw.map(Math.floor);
  let left = n - out.reduce((a, b) => a + b, 0);
  const order = raw
    .map((v, i) => ({ i, r: v - Math.floor(v) }))
    .sort((a, b) => b.r - a.r || b.i - a.i);
  for (const { i } of order) {
    if (left-- <= 0) break;
    out[i]!++;
  }
  if (n >= 3 && out[2] === 0) {
    out[2] = 1;
    out[out[0]! > out[1]! ? 0 : 1]!--;
  }
  return { EASY: out[0]!, MEDIUM: out[1]!, HARD: out[2]! };
}

interface RuleDraft {
  chapterId: string;
  topicId: null;
  difficulty: Difficulty;
  questionType: null;
  count: number;
  marksPerQuestion: number;
  negativeMarksPerQuestion: number;
}
interface SectionDraft {
  title: string;
  subjectId: string;
  instructions: string | null;
  rules: RuleDraft[];
}
interface TemplateDraft {
  title: string;
  description: string;
  instructions: string;
  durationMinutes: number;
  pausePolicy: PausePolicy;
  maxPauses: number;
  isFree: boolean;
  sections: SectionDraft[];
  questions: number;
}

interface Ctx {
  subjects: Record<SatSectionCode, string>;
  /** chapter id by domain slug */
  chapters: Map<string, string>;
}

const MODULE_INSTRUCTIONS: Record<SatSectionCode, string> = {
  RW: 'Each question has one short text (or a pair of texts) and one question. Choose the best answer.',
  MATH: 'For multiple-choice questions, choose the best answer. For student-produced responses, type your answer; fractions like 3/4 and decimals are both accepted. A calculator is allowed.',
};

function moduleSection(
  ctx: Ctx,
  section: SatSectionCode,
  moduleNo: 1 | 2,
  profile: Profile,
  title?: string,
): SectionDraft {
  const rules: RuleDraft[] = [];
  for (const [domain, n] of Object.entries(MODULE_PLAN[section][moduleNo])) {
    const chapterId = ctx.chapters.get(domain);
    if (!chapterId) throw new Error(`exams: domain ${domain} is not seeded`);
    const split = splitByMix(n, MIX[profile]);
    for (const t of TIERS)
      if (split[t] > 0)
        rules.push({
          chapterId,
          topicId: null,
          difficulty: t,
          questionType: null,
          count: split[t],
          marksPerQuestion: 1,
          negativeMarksPerQuestion: 0,
        });
  }
  return {
    title: title ?? `${SAT_SECTIONS[section].name}: Module ${moduleNo}`,
    subjectId: ctx.subjects[section],
    instructions: MODULE_INSTRUCTIONS[section],
    rules,
  };
}

const count = (sections: SectionDraft[]) =>
  sections.reduce((n, s) => n + s.rules.reduce((m, r) => m + r.count, 0), 0);

function drafts(ctx: Ctx): TemplateDraft[] {
  const rw = SAT_SECTIONS.RW;
  const math = SAT_SECTIONS.MATH;
  const full = (n: number, isFree: boolean): TemplateDraft => {
    const sections = [
      moduleSection(ctx, 'RW', 1, 'standard'),
      moduleSection(ctx, 'RW', 2, 'harder'),
      moduleSection(ctx, 'MATH', 1, 'standard'),
      moduleSection(ctx, 'MATH', 2, 'harder'),
    ];
    return {
      title: `SAT Practice Test ${n}`,
      description:
        'A full-length practice test in the Digital SAT format: Reading and Writing (2 modules), then Math (2 modules). Module 2 of each section is the harder module. You get an estimated score range at the end.',
      instructions: `${SAT_TOTALS.questions} questions in ${SAT_TOTALS.minutes} minutes. Take it in one sitting if you can. You may pause once, for the ${SAT_TOTALS.breakMinutes}-minute break between Reading and Writing and Math.`,
      durationMinutes: SAT_TOTALS.minutes,
      pausePolicy: 'ALLOW_PAUSE',
      maxPauses: 1,
      isFree,
      sections,
      questions: count(sections),
    };
  };
  const sectionTest = (code: SatSectionCode): TemplateDraft => {
    const s = SAT_SECTIONS[code];
    const sections = [
      moduleSection(ctx, code, 1, 'standard'),
      moduleSection(ctx, code, 2, 'harder'),
    ];
    return {
      title: `${s.name} section test`,
      description: `Both ${s.name} modules on the real clock, without the other section. Ends with an estimated ${s.name} score range.`,
      instructions: `${s.modules * s.questionsPerModule} questions in ${s.modules * s.minutesPerModule} minutes.`,
      durationMinutes: s.modules * s.minutesPerModule,
      pausePolicy: 'NONE',
      maxPauses: 0,
      isFree: false,
      sections,
      questions: count(sections),
    };
  };
  const drill = (code: SatSectionCode, profile: Profile): TemplateDraft => {
    const s = SAT_SECTIONS[code];
    const sections = [
      moduleSection(
        ctx,
        code,
        profile === 'standard' ? 1 : 2,
        profile,
        `${s.name}: ${profile === 'standard' ? 'mixed' : 'harder'} module`,
      ),
    ];
    return {
      title: `${s.name} module drill${profile === 'harder' ? ': harder' : ''}`,
      description:
        profile === 'standard'
          ? `One ${s.name} module with a mix of difficulties, timed exactly like the real module.`
          : `One harder ${s.name} module, like the second module a strong first module unlocks. Timed exactly like the real module.`,
      instructions: `${s.questionsPerModule} questions in ${s.minutesPerModule} minutes.`,
      durationMinutes: s.minutesPerModule,
      pausePolicy: 'NONE',
      maxPauses: 0,
      isFree: false,
      sections,
      questions: count(sections),
    };
  };
  const diagnostic = (): TemplateDraft => {
    const pick = (code: SatSectionCode, plan: Record<string, number>): SectionDraft => {
      const rules: RuleDraft[] = [];
      for (const [domain, n] of Object.entries(plan)) {
        const split = splitByMix(n, { EASY: 0.25, MEDIUM: 0.5, HARD: 0.25 });
        for (const t of TIERS)
          if (split[t] > 0)
            rules.push({
              chapterId: ctx.chapters.get(domain)!,
              topicId: null,
              difficulty: t,
              questionType: null,
              count: split[t],
              marksPerQuestion: 1,
              negativeMarksPerQuestion: 0,
            });
      }
      return {
        title: `${SAT_SECTIONS[code].name} check`,
        subjectId: ctx.subjects[code],
        instructions: MODULE_INSTRUCTIONS[code],
        rules,
      };
    };
    const sections = [
      pick('RW', {
        'information-and-ideas': 3,
        'craft-and-structure': 3,
        'expression-of-ideas': 3,
        'standard-english-conventions': 3,
      }),
      pick('MATH', {
        algebra: 3,
        'advanced-math': 3,
        'problem-solving-data-analysis': 2,
        'geometry-and-trigonometry': 2,
      }),
    ];
    return {
      title: 'SAT Diagnostic',
      description:
        'A short, free check across all eight domains. It shows a first score estimate and which skills to start with.',
      instructions: `${count(sections)} questions in 30 minutes. Answer what you can; there is no penalty for guessing.`,
      durationMinutes: 30,
      pausePolicy: 'ALLOW_PAUSE',
      maxPauses: 2,
      isFree: true,
      sections,
      questions: count(sections),
    };
  };
  void rw;
  void math;
  return [
    diagnostic(),
    full(1, true),
    full(2, false),
    full(3, false),
    sectionTest('RW'),
    sectionTest('MATH'),
    drill('RW', 'standard'),
    drill('RW', 'harder'),
    drill('MATH', 'standard'),
    drill('MATH', 'harder'),
  ];
}

// ---------------------------------------------------------------------------------- persistence
function loadStored(prisma: PrismaClient, title: string, gradeId: string) {
  return prisma.examTemplate.findFirst({
    where: { title, gradeId },
    include: {
      sections: { orderBy: { order: 'asc' }, include: { rules: { orderBy: { order: 'asc' } } } },
    },
  });
}
type StoredTemplate = NonNullable<Awaited<ReturnType<typeof loadStored>>>;

function sameStructure(t: StoredTemplate, sections: SectionDraft[]): boolean {
  if (t.sections.length !== sections.length) return false;
  return t.sections.every((s, i) => {
    const d = sections[i]!;
    if (
      s.title !== d.title ||
      s.subjectId !== d.subjectId ||
      s.instructions !== d.instructions ||
      s.rules.length !== d.rules.length
    )
      return false;
    return s.rules.every((r, j) => {
      const x = d.rules[j]!;
      return (
        r.chapterId === x.chapterId &&
        r.topicId === null &&
        r.questionId === null &&
        r.difficulty === x.difficulty &&
        r.questionType === null &&
        r.count === x.count &&
        Number(r.marksPerQuestion) === x.marksPerQuestion &&
        Number(r.negativeMarksPerQuestion) === x.negativeMarksPerQuestion
      );
    });
  });
}

async function upsertTemplate(
  prisma: PrismaClient,
  gradeId: string,
  d: TemplateDraft,
): Promise<'created' | 'updated' | 'unchanged'> {
  const settings = {
    description: d.description,
    instructions: d.instructions,
    examinationId: null,
    durationSec: d.durationMinutes * 60,
    pausePolicy: d.pausePolicy,
    maxPauses: d.maxPauses,
    shuffleQuestions: false,
    shuffleOptions: false,
    maxAttempts: null,
    isFree: d.isFree,
    status: 'PUBLISHED' as const,
  };
  const existing = await loadStored(prisma, d.title, gradeId);
  const settingsSame =
    existing !== null &&
    (Object.keys(settings) as (keyof typeof settings)[]).every((k) => existing[k] === settings[k]);
  const structureSame = existing !== null && sameStructure(existing, d.sections);
  if (existing && settingsSame && structureSame) return 'unchanged';
  await prisma.$transaction(async (tx) => {
    const t = existing
      ? await tx.examTemplate.update({
          where: { id: existing.id },
          data: {
            ...settings,
            ...(structureSame ? {} : { version: { increment: 1 }, publishedAt: new Date() }),
          },
        })
      : await tx.examTemplate.create({
          data: { ...settings, title: d.title, gradeId, version: 1, publishedAt: new Date() },
        });
    if (structureSame) return;
    await tx.examTemplateSection.deleteMany({ where: { templateId: t.id } });
    for (const [order, s] of d.sections.entries())
      await tx.examTemplateSection.create({
        data: {
          templateId: t.id,
          title: s.title,
          subjectId: s.subjectId,
          instructions: s.instructions,
          order,
          rules: { create: s.rules.map((r, i) => ({ ...r, order: i })) },
        },
      });
  });
  return existing ? 'updated' : 'created';
}

/** Checks a stored template with the admin preview's availability logic; throws on a shortage. */
async function verifyTemplate(
  prisma: PrismaClient,
  pool: ExamPoolService,
  gradeId: string,
  d: TemplateDraft,
): Promise<string> {
  const t = await prisma.examTemplate.findFirstOrThrow({
    where: { title: d.title, gradeId },
    include: TEMPLATE_STRUCTURE_INCLUDE,
  });
  const analysis = await pool.analyse(t);
  const problems: string[] = [];
  let minSlack = Infinity;
  for (const s of t.sections)
    for (const r of s.rules) {
      const available = analysis.perRule.get(r.id) ?? 0;
      minSlack = Math.min(minSlack, available - r.count);
      if (available < r.count)
        problems.push(`"${s.title}" rule ${r.order + 1}: ${available} available for ${r.count}`);
    }
  if (analysis.shortages.length)
    problems.push(`trial selection reported ${analysis.shortages.length} shortage(s)`);
  if (problems.length)
    throw new Error(`Exam template "${d.title}" is not satisfiable:\n  - ${problems.join('\n  - ')}`);
  return `${d.title}: ${d.questions} Q / ${d.durationMinutes} min${d.isFree ? ' (free)' : ''}, ${t.sections.length} section(s), min spare ${minSlack}`;
}

export async function seedExams(prisma: PrismaClient, log: (s: string) => void) {
  const grade = await prisma.grade.findUnique({ where: { level: SAT_LEVEL } });
  const subjectRows = await prisma.subject.findMany({
    where: { code: { in: ['RW', 'MATH'] } },
    select: { id: true, code: true },
  });
  if (!grade || subjectRows.length < 2) {
    log('exams: skipped (academics not seeded yet)');
    return;
  }
  const servable = await prisma.question.count({
    where: { publishedVersionId: { not: null }, archivedAt: null },
  });
  if (!servable) {
    log('exams: skipped (no published questions yet)');
    return;
  }
  const chapters = await prisma.chapter.findMany({
    where: { gradeId: grade.id },
    select: { id: true, slug: true },
  });
  const ctx: Ctx = {
    subjects: Object.fromEntries(subjectRows.map((s) => [s.code, s.id])) as Record<
      SatSectionCode,
      string
    >,
    chapters: new Map(chapters.map((c) => [c.slug, c.id])),
  };
  const pool = new ExamPoolService(prisma as unknown as PrismaService);
  const outcomes = new Map<string, number>();
  const report: string[] = [];
  for (const d of drafts(ctx)) {
    const outcome = await upsertTemplate(prisma, grade.id, d);
    outcomes.set(outcome, (outcomes.get(outcome) ?? 0) + 1);
    report.push(await verifyTemplate(prisma, pool, grade.id, d));
  }
  log(`exam templates: ${[...outcomes].map(([k, v]) => `${v} ${k}`).join(', ')}`);
  for (const line of report) log(`  ${line}`);
}
