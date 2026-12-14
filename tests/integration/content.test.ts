import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { RoleCode } from '@/shared/constants';
import type { ImportReport, ReviewQueueItem } from '@/shared/types';
import { createTestApp, type TestApp } from './harness';

const PNG = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  Buffer.from('fake-png-body-for-tests'),
]);

describe('Content: review queue, assets, bulk import', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(() => t.reset());

  describe('assets', () => {
    /** multipart/form-data body (the former supertest `.attach()` / `.field()`). */
    function form(
      files: { field?: string; data: Buffer; name: string; type: string }[],
      fields: Record<string, string> = {},
    ): FormData {
      const fd = new FormData();
      for (const [k, v] of Object.entries(fields)) fd.append(k, v);
      for (const f of files)
        fd.append(f.field ?? 'file', new Blob([new Uint8Array(f.data)], { type: f.type }), f.name);
      return fd;
    }
    const upload = (token: string, rawBody?: FormData) =>
      t.call('POST', '/api/v1/admin/assets', { token, rawBody });

    it('uploads an image, dedupes by sha256 and lists assets', async () => {
      const editor = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
      const first = await upload(
        editor.token,
        form([{ data: PNG, name: 'tri.png', type: 'image/png' }], { alt: 'A triangle' }),
      ).expect(201);
      expect(first.body).toMatchObject({
        mimeType: 'image/png',
        sizeBytes: PNG.length,
        alt: 'A triangle',
      });
      expect(first.body.url).toContain(`.png`);

      const again = await upload(
        editor.token,
        form([{ data: PNG, name: 'copy.png', type: 'image/png' }]),
      ).expect(201);
      expect(again.body.id).toBe(first.body.id);
      expect(await t.prisma.asset.count()).toBe(1);

      const list = await t.call('GET', '/api/v1/admin/assets', { token: editor.token }).expect(200);
      expect(list.body).toMatchObject({ total: 1, page: 1 });
      expect(list.body.items[0].id).toBe(first.body.id);
    });

    it('rejects SVG, disguised files and oversize uploads', async () => {
      const editor = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
      const svg = await upload(
        editor.token,
        form([
          {
            data: Buffer.from(
              '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>',
            ),
            name: 'x.svg',
            type: 'image/svg+xml',
          },
        ]),
      ).expect(400);
      expect(svg.body.error.code).toBe('VALIDATION_FAILED');

      await upload(
        editor.token,
        form([
          { data: Buffer.from('<html>not an image</html>'), name: 'x.png', type: 'image/png' },
        ]),
      ).expect(400);

      const big = Buffer.concat([PNG, Buffer.alloc(5 * 1024 * 1024)]);
      const res = await upload(
        editor.token,
        form([{ data: big, name: 'big.png', type: 'image/png' }]),
      );
      expect(res.status).toBe(400);
      expect(res.body.error.code).toBe('VALIDATION_FAILED');
      expect(res.body.error.message).toBe('Images must be 5 MB or smaller');

      const none = await upload(editor.token).expect(400);
      expect(none.body.error.message).toBe('Attach an image in the "file" field');
      expect(await t.prisma.asset.count()).toBe(0);
    });

    it('rejects unexpected file fields and more than one file (former multer limits)', async () => {
      const editor = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
      const wrongField = await upload(
        editor.token,
        form([{ field: 'image', data: PNG, name: 'a.png', type: 'image/png' }]),
      ).expect(400);
      expect(wrongField.body.error).toMatchObject({
        code: 'VALIDATION_FAILED',
        message: 'Unexpected field',
      });
      const two = await upload(
        editor.token,
        form([
          { data: PNG, name: 'a.png', type: 'image/png' },
          { data: PNG, name: 'b.png', type: 'image/png' },
        ]),
      ).expect(400);
      expect(two.body.error.message).toBe('Too many files');
      expect(await t.prisma.asset.count()).toBe(0);
    });

    it('requires content.write to upload', async () => {
      const reviewer = await t.factory.staff([RoleCode.CONTENT_REVIEWER]);
      const parent = await t.factory.parent();
      await upload(reviewer.token, form([{ data: PNG, name: 'a.png', type: 'image/png' }])).expect(
        403,
      );
      await t.call('GET', '/api/v1/admin/assets', { token: parent.token }).expect(403);
      await t.call('GET', '/api/v1/admin/assets', { token: reviewer.token }).expect(200);
    });
  });

  describe('bulk import', () => {
    const header =
      'externalId,type,chapterSlug,topicSlug,difficulty,stem,optionA,optionB,optionC,optionD,correct,unit,explanation,hint,tags';

    async function setup() {
      const a = await t.factory.academics();
      const editor = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
      const ch = a.chapter.slug;
      const tp = a.topic.slug;
      const csv = [
        header,
        `IMP-1,SINGLE_CHOICE,${ch},${tp},EASY,What is $2+3$?,4,5,6,7,B,,2 plus 3 is 5.,Count on.,addition`,
        `IMP-2,TRUE_FALSE,${ch},${tp},EASY,10 is greater than 7.,,,,,true,,10 comes after 7.,,`,
        `IMP-3,NUMERIC,${ch},${tp},MEDIUM,How many cm in 1 m?,,,,,100,cm,1 m = 100 cm.,,`,
        `IMP-4,SINGLE_CHOICE,${ch},${tp},EASY,Broken: correct key not an option,1,2,,,E,,Nope.,,`,
        `IMP-5,SINGLE_CHOICE,${ch},no-such-topic,EASY,Unknown topic,1,2,,,A,,Nope.,,`,
        `IMP-6,SINGLE_CHOICE,${ch},${tp},EASY,"WHAT IS  $2+3$ ?",4,5,6,7,B,,Same as IMP-1.,,`,
        `IMP-7,WRONGTYPE,${ch},${tp},EASY,Bad type,,,,,x,,Nope.,,`,
      ].join('\n');
      return { a, editor, csv };
    }

    it('dry run validates without writing and reports row errors', async () => {
      const { editor, csv } = await setup();
      const res = await t
        .call('POST', '/api/v1/admin/imports/questions', {
          token: editor.token,
          body: { format: 'csv', fileName: 'batch.csv', content: csv, dryRun: true },
        })
        .expect(200);
      const report = res.body as ImportReport;
      expect(report).toMatchObject({
        importId: null,
        dryRun: true,
        totalRows: 7,
        validRows: 4,
        createdCount: 0,
        duplicateCount: 1,
        duplicateOfImportId: null,
      });
      expect(report.errors.map((e) => e.row).sort()).toEqual([5, 6, 8]);
      expect(report.errors.find((e) => e.row === 5)).toMatchObject({ externalId: 'IMP-4' });
      expect(report.errors.find((e) => e.row === 6)!.errors.join(' ')).toMatch(/no topic/);
      expect(await t.prisma.question.count()).toBe(0);
      expect(await t.prisma.importJob.count()).toBe(0);
    });

    it('imports valid rows as DRAFT/IMPORTED, skips duplicates, and refuses the same file twice', async () => {
      const { a, editor, csv } = await setup();
      // An existing bank question with identical content to IMP-2 → duplicate.
      await t
        .call('POST', '/api/v1/admin/imports/questions', {
          token: editor.token,
          body: {
            format: 'json',
            fileName: 'one.json',
            dryRun: false,
            content: JSON.stringify([
              {
                type: 'TRUE_FALSE',
                topicId: a.topic.id,
                difficulty: 'EASY',
                stem: '10 is greater than 7.',
                answerKey: { type: 'TRUE_FALSE', correct: true },
                explanation: 'Different explanation does not matter.',
              },
            ]),
          },
        })
        .expect(200);
      expect(await t.prisma.question.count()).toBe(1);

      const res = await t
        .call('POST', '/api/v1/admin/imports/questions', {
          token: editor.token,
          body: { format: 'csv', fileName: 'batch.csv', content: csv, dryRun: false },
        })
        .expect(200);
      const report = res.body as ImportReport;
      expect(report.importId).toBeTruthy();
      expect(report).toMatchObject({
        dryRun: false,
        validRows: 4,
        duplicateCount: 2,
        createdCount: 2,
      });
      expect(report.errors).toHaveLength(3);

      const created = await t.prisma.question.findMany({
        where: { externalId: { in: ['IMP-1', 'IMP-3'] } },
      });
      expect(created).toHaveLength(2);
      for (const q of created) {
        expect(q.status).toBe('DRAFT');
        expect(q.source).toBe('IMPORTED');
        expect(q.topicId).toBe(a.topic.id);
        expect(q.publishedVersionId).toBeNull();
        expect(q.createdById).toBe(editor.user.id);
      }
      const numeric = await t.prisma.questionVersion.findFirst({
        where: { question: { externalId: 'IMP-3' } },
      });
      expect(numeric!.answerKey).toEqual({ type: 'NUMERIC', value: 100, tolerance: 0, unit: 'cm' });

      const dup = await t
        .call('POST', '/api/v1/admin/imports/questions', {
          token: editor.token,
          body: { format: 'csv', fileName: 'batch-again.csv', content: csv, dryRun: false },
        })
        .expect(200);
      expect(dup.body).toMatchObject({
        duplicateOfImportId: report.importId,
        createdCount: 0,
        importId: null,
      });
      expect(await t.prisma.question.count()).toBe(3);

      const jobs = await t
        .call('GET', '/api/v1/admin/imports', { token: editor.token })
        .expect(200);
      expect(jobs.body).toHaveLength(2);
      expect(jobs.body[0]).toMatchObject({
        fileName: 'batch.csv',
        format: 'csv',
        status: 'COMPLETED',
        createdCount: 2,
        errorCount: 3,
      });
      expect(jobs.body[0].createdBy.id).toBe(editor.user.id);
    });

    it('rejects files without required columns, bad JSON, and callers without content.write', async () => {
      const { editor } = await setup();
      await t
        .call('POST', '/api/v1/admin/imports/questions', {
          token: editor.token,
          body: { format: 'csv', fileName: 'x.csv', content: 'foo,bar\n1,2', dryRun: true },
        })
        .expect(400);
      await t
        .call('POST', '/api/v1/admin/imports/questions', {
          token: editor.token,
          body: { format: 'json', fileName: 'x.json', content: '{nope', dryRun: true },
        })
        .expect(400);
      const reviewer = await t.factory.staff([RoleCode.CONTENT_REVIEWER]);
      await t
        .call('POST', '/api/v1/admin/imports/questions', {
          token: reviewer.token,
          body: { format: 'json', fileName: 'x.json', content: '[]', dryRun: true },
        })
        .expect(403);
    });
  });

  describe('review queue', () => {
    it('lists questions and lessons awaiting review with submitter and context', async () => {
      const a = await t.factory.academics();
      const editor = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
      const reviewer = await t.factory.staff([RoleCode.CONTENT_REVIEWER]);
      const parent = await t.factory.parent();

      const q = await t
        .call('POST', '/api/v1/admin/questions', {
          token: editor.token,
          body: {
            type: 'TRUE_FALSE',
            topicId: a.topic.id,
            difficulty: 'EASY',
            stem: 'Half of 10 is 5.',
            answerKey: { type: 'TRUE_FALSE', correct: true },
            explanation: '10 ÷ 2 = 5.',
          },
        })
        .expect(201);
      await t
        .call('POST', `/api/v1/admin/questions/${q.body.id}/transition`, {
          token: editor.token,
          body: { to: 'PENDING_REVIEW' },
        })
        .expect(201);

      const lesson = await t
        .call('POST', '/api/v1/admin/lessons', {
          token: editor.token,
          body: { chapterId: a.chapter.id, title: 'Fractions basics' },
        })
        .expect(201);
      await t
        .call('PUT', `/api/v1/admin/lessons/${lesson.body.id}/sections`, {
          token: editor.token,
          body: {
            sections: [
              { kind: 'INTRODUCTION', title: 'Hello', blocks: [{ type: 'paragraph', text: 'Hi' }] },
            ],
          },
        })
        .expect(200);
      await t
        .call('POST', `/api/v1/admin/lessons/${lesson.body.id}/transition`, {
          token: editor.token,
          body: { to: 'PENDING_REVIEW' },
        })
        .expect(201);
      await t
        .call('POST', `/api/v1/admin/lessons/${lesson.body.id}/transition`, {
          token: reviewer.token,
          body: { to: 'APPROVED' },
        })
        .expect(201);

      await t.call('GET', '/api/v1/admin/review-queue', { token: parent.token }).expect(403);
      const res = await t
        .call('GET', '/api/v1/admin/review-queue', { token: reviewer.token })
        .expect(200);
      const items = res.body as ReviewQueueItem[];
      expect(items).toHaveLength(2);
      const qi = items.find((i) => i.entityType === 'QUESTION')!;
      expect(qi).toMatchObject({
        entityId: q.body.id,
        status: 'PENDING_REVIEW',
        title: 'Half of 10 is 5.',
        submittedBy: { id: editor.user.id },
      });
      expect(qi.context).toBe(`${a.grade.name} · Mathematics · Fractions · Equivalent Fractions`);
      const li = items.find((i) => i.entityType === 'LESSON')!;
      expect(li).toMatchObject({
        status: 'APPROVED',
        title: 'Fractions basics',
        submittedBy: { id: reviewer.user.id },
      });
      expect(li.context).toBe(`${a.grade.name} · Mathematics · Fractions`);
      // Oldest submission first.
      expect(items[0]!.entityType).toBe('QUESTION');
    });
  });
});
