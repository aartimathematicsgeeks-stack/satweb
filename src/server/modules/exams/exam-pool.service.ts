import { DIFFICULTIES, type Difficulty } from '@/shared/constants';
import { num, Prisma, PrismaService } from '@/server/db/prisma';
import { SERVABLE_QUESTION } from '../analytics/student-scope.service';
import {
  isPassageRule,
  passageGroups,
  selectExamQuestions,
  type Candidate,
  type RuleSpec,
} from './domain/exam-selection';
import { seededRng } from './domain/random';

export const TEMPLATE_STRUCTURE_INCLUDE = {
  examination: { select: { id: true, code: true, name: true } },
  grade: { select: { id: true, level: true } },
  sections: {
    orderBy: { order: 'asc' },
    include: {
      subject: { select: { id: true, name: true } },
      rules: { orderBy: { order: 'asc' } },
    },
  },
} as const satisfies Prisma.ExamTemplateInclude;

export type TemplateWithStructure = Prisma.ExamTemplateGetPayload<{
  include: typeof TEMPLATE_STRUCTURE_INCLUDE;
}>;
type Rule = TemplateWithStructure['sections'][number]['rules'][number];
type Section = TemplateWithStructure['sections'][number];

const CANDIDATE_SELECT = {
  id: true,
  topicId: true,
  publishedVersionId: true,
  publishedVersion: {
    select: {
      difficulty: true,
      type: true,
      passageId: true,
      passageOrder: true,
      options: { select: { key: true }, orderBy: { order: 'asc' } },
    },
  },
  topic: { select: { chapter: { select: { subjectId: true } } } },
} as const satisfies Prisma.QuestionSelect;

/** Grades a chapter/topic rule may target: the template's grade and the one before it. */
export function allowedRuleGradeLevels(templateLevel: number): number[] {
  return templateLevel > 1 ? [templateLevel, templateLevel - 1] : [templateLevel];
}

/**
 * A HARD rule (e.g. a harder second module) also draws CHALLENGE questions and prefers them (see
 * RuleSpec.prefer), so those sections get harder as the CHALLENGE tier grows.
 */
export function ruleDifficulties(d: Difficulty): Difficulty[] {
  return d === 'HARD' ? ['HARD', 'CHALLENGE'] : [d];
}

/** A rule that draws whole passage sets (never a pinned-question rule). */
export const rulePassageSets = (r: Rule) =>
  !r.questionId && r.passageSets && r.questionsPerPassage
    ? { passageSets: r.passageSets, questionsPerPassage: r.questionsPerPassage }
    : null;

export function ruleSpecs(t: TemplateWithStructure): RuleSpec[] {
  return t.sections.flatMap((s) =>
    s.rules.map((r) => {
      const sets = rulePassageSets(r);
      return {
        ruleId: r.id,
        sectionId: s.id,
        order: r.order,
        questionId: r.questionId,
        count: r.questionId ? 1 : sets ? sets.passageSets * sets.questionsPerPassage : r.count,
        marks: num(r.marksPerQuestion),
        negativeMarks: num(r.negativeMarksPerQuestion),
        prefer: r.difficulty === 'HARD' && !sets ? ('CHALLENGE' as const) : null,
        passageSets: sets?.passageSets ?? null,
        questionsPerPassage: sets?.questionsPerPassage ?? null,
      };
    }),
  );
}

export function describeRule(
  r: Rule,
  s: Section,
  names: { chapters: Map<string, string>; topics: Map<string, string> },
): string {
  if (r.questionId) return `Pinned question ${r.questionId.slice(0, 8)}…`;
  const sets = rulePassageSets(r);
  const parts = sets
    ? [
        `${sets.passageSets} passage${sets.passageSets === 1 ? '' : 's'} × ${sets.questionsPerPassage} question${sets.questionsPerPassage === 1 ? '' : 's'}`,
      ]
    : [`${r.count} question${r.count === 1 ? '' : 's'}`];
  if (r.difficulty) parts.push(r.difficulty.toLowerCase());
  if (r.questionType) parts.push(r.questionType.toLowerCase().replace('_', ' '));
  if (r.topicId) parts.push(`from topic "${names.topics.get(r.topicId) ?? r.topicId}"`);
  else if (r.chapterId)
    parts.push(`from chapter "${names.chapters.get(r.chapterId) ?? r.chapterId}"`);
  else if (s.subject) parts.push(`from any ${s.subject.name} chapter`);
  else parts.push('from any chapter of the grade');
  return parts.join(' ');
}

/** Resolves candidate questions for each rule of a template (servable questions only). */
export class ExamPoolService {
  constructor(private readonly prisma: PrismaService) {}

  async pools(t: TemplateWithStructure): Promise<Map<string, Candidate[]>> {
    const out = new Map<string, Candidate[]>();
    for (const s of t.sections) {
      for (const r of s.rules) {
        const where: Prisma.QuestionWhereInput = r.questionId
          ? { ...SERVABLE_QUESTION, id: r.questionId }
          : {
              ...SERVABLE_QUESTION,
              topic: {
                isActive: true,
                ...(r.topicId ? { id: r.topicId } : {}),
                chapter: {
                  // Rules without a chapter/topic draw from the template's grade (and the section's
                  // subject). A chapter/topic rule may also target the previous grade, which models
                  // papers that mix in the previous level's material (e.g. a 60% / 40% split).
                  ...(r.chapterId || r.topicId
                    ? { grade: { level: { in: allowedRuleGradeLevels(t.grade.level) } } }
                    : { gradeId: t.gradeId }),
                  isActive: true,
                  subject: { isActive: true },
                  ...(r.chapterId ? { id: r.chapterId } : {}),
                  ...(s.subjectId ? { subjectId: s.subjectId } : {}),
                },
              },
              // Passage questions are drawn only as whole sets (passage-set rules); ordinary rules
              // never take them, so a set is never split across rules.
              publishedVersion: {
                passageId: rulePassageSets(r) ? { not: null } : null,
                ...(r.difficulty ? { difficulty: { in: ruleDifficulties(r.difficulty) } } : {}),
                ...(r.questionType ? { type: r.questionType } : {}),
              },
            };
        const rows = await this.prisma.question.findMany({ where, select: CANDIDATE_SELECT });
        out.set(
          r.id,
          rows.flatMap((q) =>
            q.publishedVersionId && q.publishedVersion
              ? [
                  {
                    questionId: q.id,
                    versionId: q.publishedVersionId,
                    topicId: q.topicId,
                    subjectId: q.topic.chapter.subjectId,
                    difficulty: q.publishedVersion.difficulty,
                    type: q.publishedVersion.type,
                    optionKeys: q.publishedVersion.options.map((o) => o.key),
                    passageId: q.publishedVersion.passageId,
                    passageOrder: q.publishedVersion.passageOrder,
                  },
                ]
              : [],
          ),
        );
      }
    }
    return out;
  }

  /**
   * Feasibility report for admins: per-rule raw availability, whether a full question set can be
   * generated right now (respecting no-duplicates), and the difficulty mix of the candidate pool.
   */
  async analyse(t: TemplateWithStructure) {
    const pools = await this.pools(t);
    const specs = ruleSpecs(t);
    const pinnedIds = new Set(specs.flatMap((s) => (s.questionId ? [s.questionId] : [])));
    // Passages of pinned questions are taken by those rules; passage rules can't draw them.
    const pinnedPassages = new Set(
      specs.flatMap((s) =>
        s.questionId
          ? (pools.get(s.ruleId) ?? []).flatMap((c) =>
              c.questionId === s.questionId && c.passageId ? [c.passageId] : [],
            )
          : [],
      ),
    );
    const perRule = new Map<string, number>();
    /** Passage-set rules: passages with at least questionsPerPassage questions available. */
    const perRulePassages = new Map<string, number>();
    for (const s of specs) {
      const pool = pools.get(s.ruleId) ?? [];
      // Pinned questions are reserved for their own rule, so they don't count for random rules.
      const free = s.questionId ? pool : pool.filter((c) => !pinnedIds.has(c.questionId));
      if (isPassageRule(s)) {
        // Only whole sets count: K questions from each passage that has at least K.
        const k = s.questionsPerPassage as number;
        const groups = passageGroups(
          free.filter((c) => !c.passageId || !pinnedPassages.has(c.passageId)),
          k,
        );
        perRulePassages.set(s.ruleId, groups.length);
        perRule.set(s.ruleId, groups.length * k);
      } else perRule.set(s.ruleId, free.length);
    }
    // The trial run reports overlap between rules too, e.g. two passage-set rules that need more
    // distinct passages together than the pool has (a passage is drawn at most once per paper).
    const trial = selectExamQuestions(specs, pools, seededRng(t.id));
    const distribution = Object.fromEntries(DIFFICULTIES.map((d) => [d, 0])) as Record<
      Difficulty,
      number
    >;
    const seen = new Set<string>();
    for (const pool of pools.values())
      for (const c of pool)
        if (!seen.has(c.questionId)) {
          seen.add(c.questionId);
          distribution[c.difficulty]++;
        }
    return { pools, specs, perRule, perRulePassages, shortages: trial.shortages, distribution };
  }
}
