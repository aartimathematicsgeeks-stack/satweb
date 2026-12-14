/**
 * Bulk question import (CSV or JSON).
 *
 * ============================================================================
 * CSV FORMAT  (UTF-8, comma-separated, first line = header; column order is free,
 *              unknown columns are ignored; fields containing commas/quotes/newlines
 *              must be double-quoted as usual)
 * ----------------------------------------------------------------------------
 *  externalId        optional  Your own id (max 100 chars), echoed in error reports.
 *  type              required  SINGLE_CHOICE | MULTIPLE_SELECT | TRUE_FALSE | FILL_BLANK | NUMERIC | MATCH
 *  format            optional  TEXT (default) | IMAGE | DIAGRAM
 *  topicId           optional  Topic UUID. Either topicId OR chapterSlug + topicSlug is required.
 *  chapterSlug       optional  Chapter slug, e.g. "fractions" (must be unambiguous across grades/subjects).
 *  topicSlug         optional  Topic slug within that chapter, e.g. "equivalent-fractions".
 *  difficulty        required  EASY | MEDIUM | HARD | CHALLENGE
 *  stem              required  Question text. Inline LaTeX with $...$.
 *  optionA..optionF  depends   Option labels; the column letter is the option key.
 *                              SINGLE_CHOICE / MULTIPLE_SELECT: ≥ 2 options.
 *                              TRUE_FALSE / FILL_BLANK / NUMERIC: leave empty.
 *                              MATCH: prefix with the side, "L: Sun" (left) or "R: Star" (right);
 *                                     at least 2 left and 2 right options.
 *  correct           required  Type-specific answer:
 *                                SINGLE_CHOICE    B
 *                                MULTIPLE_SELECT  A|C              (keys separated by "|")
 *                                TRUE_FALSE       true | false     (also yes/no, t/f, 1/0)
 *                                FILL_BLANK       sun;the sun|7    (blanks separated by "|",
 *                                                                   accepted alternatives by ";")
 *                                NUMERIC          42  or  3.5±0.1  (tolerance after "±" or "+-")
 *                                MATCH            A=D|B=E          (left key = right key)
 *  unit              optional  NUMERIC only, e.g. "cm".
 *  explanation       required  Shown after answering.
 *  hint              optional
 *  marks             optional  Number, default 1.
 *  expectedTimeSec   optional  Integer 5–3600, default 60.
 *  learningObjective optional
 *  tags              optional  Separated by "|", e.g. "linear-equations|hard".
 *  examinationIds    optional  Examination UUIDs separated by "|".
 *  sourceReference   optional  Free-text provenance note.
 *
 * Rows are numbered like a spreadsheet: the header is row 1, the first data row is row 2.
 * A sample file lives at prisma/seed/samples/questions-import-sample.csv.
 *
 * JSON FORMAT: an array of `importedQuestionSchema` records (or `{ "questions": [...] }`);
 * rows are numbered from 1.
 *
 * SEMANTICS
 *  - Every row is validated (schema + checkQuestionConsistency + references); errors are
 *    reported per row and never abort the other rows.
 *  - Questions whose contentHash already exists (in the bank or earlier in the same file)
 *    are skipped and counted in `duplicateCount`.
 *  - A file whose SHA-256 matches a previous completed import is not imported again
 *    (`duplicateOfImportId` is set, nothing is created).
 *  - `dryRun: true` validates only and writes nothing (no ImportJob row).
 *  - A real run creates all valid, non-duplicate rows in ONE transaction as DRAFT questions
 *    with source IMPORTED (they still go through review before publishing) and records an
 *    ImportJob with the error report.
 * ============================================================================
 */
import { ContentStatus, QuestionSource } from '@/shared/constants';
import type { ImportJobDto, ImportReport, ImportRowError } from '@/shared/types';
import {
  checkQuestionConsistency,
  importedQuestionSchema,
  type ImportedQuestion,
  type QuestionImportInput,
} from '@/shared/validation';
import { createHash } from 'node:crypto';
import Papa from 'papaparse';
import { AuditService } from '@/server/audit/audit.service';
import type { UserPrincipal } from '@/server/auth/principal';
import { AppError, Errors } from '@/server/http/errors';
import { Prisma, PrismaService, type Tx } from '@/server/db/prisma';
import {
  assertQuestionRefs,
  contentHashOf,
  createQuestionRecord,
} from '../../questions/domain/question-writer';
import { CSV_REQUIRED_COLUMNS, mapCsvRow } from './csv-mapping';

export const MAX_IMPORT_ROWS = 2000;

interface RawRow {
  row: number;
  externalId?: string;
  record?: unknown;
  errors: string[];
}

interface ValidRow {
  row: number;
  question: ImportedQuestion & { topicId: string };
  hash: string;
}

export class QuestionImportService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  async import(principal: UserPrincipal, input: QuestionImportInput): Promise<ImportReport> {
    const fileHash = createHash('sha256').update(input.content).digest('hex');
    const raw =
      input.format === 'csv' ? this.parseCsv(input.content) : this.parseJson(input.content);
    if (raw.length > MAX_IMPORT_ROWS)
      throw Errors.validation(`A single import may contain at most ${MAX_IMPORT_ROWS} questions`);

    const base: Omit<ImportReport, 'validRows' | 'createdCount' | 'duplicateCount' | 'errors'> = {
      importId: null,
      dryRun: input.dryRun,
      fileName: input.fileName,
      totalRows: raw.length,
      duplicateOfImportId: null,
    };

    const previous = await this.prisma.importJob.findFirst({
      where: { fileHash, status: 'COMPLETED' },
      orderBy: { createdAt: 'asc' },
      select: { id: true },
    });
    if (previous) {
      return {
        ...base,
        validRows: 0,
        createdCount: 0,
        duplicateCount: 0,
        errors: [],
        duplicateOfImportId: previous.id,
      };
    }

    const errors: ImportRowError[] = [];
    const valid: ValidRow[] = [];
    const topicCache = new Map<string, string | Error>();
    for (const r of raw) {
      const problems = [...r.errors];
      let question: ValidRow['question'] | undefined;
      if (!problems.length) {
        const parsed = importedQuestionSchema.safeParse(r.record);
        if (!parsed.success) {
          problems.push(
            ...parsed.error.issues.map((i) => `${i.path.join('.') || 'row'}: ${i.message}`),
          );
        } else {
          problems.push(...checkQuestionConsistency(parsed.data));
          const topic = await this.resolveTopic(parsed.data, topicCache);
          if (topic instanceof Error) problems.push(topic.message);
          else if (!problems.length) {
            question = { ...parsed.data, topicId: topic };
            try {
              await assertQuestionRefs(this.prisma, question);
            } catch (e) {
              if (!(e instanceof AppError)) throw e;
              problems.push(e.message);
            }
          }
        }
      }
      if (problems.length || !question) {
        errors.push({
          row: r.row,
          ...(r.externalId ? { externalId: r.externalId } : {}),
          errors: problems,
        });
        continue;
      }
      valid.push({ row: r.row, question, hash: contentHashOf(question) });
    }

    // Duplicates: against the bank and earlier rows of this file.
    const existing = valid.length
      ? await this.prisma.question.findMany({
          where: { contentHash: { in: [...new Set(valid.map((v) => v.hash))] } },
          select: { contentHash: true },
        })
      : [];
    const seen = new Set(existing.map((e) => e.contentHash));
    const toCreate: ValidRow[] = [];
    let duplicateCount = 0;
    for (const v of valid) {
      if (seen.has(v.hash)) duplicateCount++;
      else {
        seen.add(v.hash);
        toCreate.push(v);
      }
    }

    const report: ImportReport = {
      ...base,
      validRows: valid.length,
      createdCount: 0,
      duplicateCount,
      errors,
    };
    if (input.dryRun) return report;

    const status = valid.length === 0 && errors.length > 0 ? 'FAILED' : 'COMPLETED';
    const job = await this.prisma.$transaction(
      async (tx: Tx) => {
        for (const v of toCreate) {
          await createQuestionRecord(
            tx,
            { ...v.question, source: QuestionSource.IMPORTED },
            {
              createdById: principal.userId,
              status: ContentStatus.DRAFT,
              externalId: v.question.externalId ?? null,
            },
          );
        }
        const created = await tx.importJob.create({
          data: {
            kind: 'QUESTIONS',
            format: input.format,
            fileName: input.fileName,
            fileHash,
            status,
            totalRows: raw.length,
            createdCount: toCreate.length,
            errorCount: errors.length,
            errorReport: { errors, duplicateCount } as unknown as Prisma.InputJsonValue,
            createdById: principal.userId,
          },
        });
        await this.audit.record(
          principal,
          {
            action: 'question.import',
            entityType: 'IMPORT_JOB',
            entityId: created.id,
            metadata: {
              fileName: input.fileName,
              totalRows: raw.length,
              created: toCreate.length,
              errors: errors.length,
              duplicates: duplicateCount,
            },
          },
          tx,
        );
        return created;
      },
      { timeout: 120_000, maxWait: 10_000 },
    );
    return { ...report, importId: job.id, createdCount: toCreate.length };
  }

  async list(): Promise<ImportJobDto[]> {
    const rows = await this.prisma.importJob.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100,
      include: { createdBy: { select: { id: true, name: true } } },
    });
    return rows.map((j) => ({
      id: j.id,
      fileName: j.fileName,
      format: j.format === 'json' ? 'json' : 'csv',
      status: j.status,
      totalRows: j.totalRows,
      createdCount: j.createdCount,
      errorCount: j.errorCount,
      createdAt: j.createdAt.toISOString(),
      createdBy: j.createdBy ? { id: j.createdBy.id, name: j.createdBy.name } : null,
    }));
  }

  // ------------------------------------------------------------------ parsing
  private parseCsv(content: string): RawRow[] {
    const parsed = Papa.parse<Record<string, string>>(content.replace(/^\uFEFF/, ''), {
      header: true,
      skipEmptyLines: 'greedy',
      transformHeader: (h) => h.trim(),
    });
    const fields = parsed.meta.fields ?? [];
    const missing = CSV_REQUIRED_COLUMNS.filter((c) => !fields.includes(c));
    if (missing.length)
      throw Errors.validation(`The CSV header is missing required columns: ${missing.join(', ')}`);
    const parseErrors = new Map<number, string[]>();
    for (const e of parsed.errors) {
      if (e.row === undefined || e.row === null) continue;
      const list = parseErrors.get(e.row) ?? [];
      list.push(`CSV: ${e.message}`);
      parseErrors.set(e.row, list);
    }
    return parsed.data.map((row, i) => {
      const externalId = row.externalId?.trim() || undefined;
      const mapped = mapCsvRow(row);
      const errors = [...(parseErrors.get(i) ?? []), ...mapped.errors];
      return { row: i + 2, externalId, record: mapped.record, errors };
    });
  }

  private parseJson(content: string): RawRow[] {
    let data: unknown;
    try {
      data = JSON.parse(content);
    } catch {
      throw Errors.validation('The file is not valid JSON');
    }
    const list = Array.isArray(data) ? data : (data as { questions?: unknown } | null)?.questions;
    if (!Array.isArray(list))
      throw Errors.validation('JSON imports must be an array or { "questions": [...] }');
    return list.map((record: unknown, i) => {
      const ext = (record as { externalId?: unknown } | null)?.externalId;
      return {
        row: i + 1,
        externalId: typeof ext === 'string' ? ext : undefined,
        record,
        errors: record && typeof record === 'object' ? [] : ['row: must be an object'],
      };
    });
  }

  /** topicId wins; otherwise chapterSlug + topicSlug must identify exactly one topic. */
  private async resolveTopic(
    q: ImportedQuestion,
    cache: Map<string, string | Error>,
  ): Promise<string | Error> {
    if (q.topicId) return q.topicId;
    if (!q.chapterSlug || !q.topicSlug)
      return new Error('topic: provide topicId or chapterSlug + topicSlug');
    const key = `${q.chapterSlug}/${q.topicSlug}`;
    const cached = cache.get(key);
    if (cached) return cached;
    const topics = await this.prisma.topic.findMany({
      where: { slug: q.topicSlug, chapter: { slug: q.chapterSlug } },
      select: { id: true },
      take: 2,
    });
    const result =
      topics.length === 1
        ? topics[0]!.id
        : new Error(
            topics.length === 0
              ? `topic: no topic "${q.topicSlug}" in chapter "${q.chapterSlug}"`
              : `topic: "${key}" is ambiguous (several grades/subjects use it); use topicId`,
          );
    cache.set(key, result);
    return result;
  }
}
