import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { RoleCode } from '@/shared/constants';
import { createTestApp, type CallOptions, type TestApp } from './harness';

describe('Academics admin CRUD + public catalog', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(() => t.reset());

  it('enforces permissions: parent 403, reviewer read-only, manager full', async () => {
    const parent = await t.factory.parent();
    const reviewer = await t.factory.staff([RoleCode.CONTENT_REVIEWER]);
    const manager = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
    const country = {
      code: 'in',
      name: 'India',
      currency: 'inr',
      defaultLocale: 'en-IN',
      gradeLabel: 'Class',
    };
    const url = '/api/v1/admin/countries';

    await t.call('GET', url, { token: parent.token }).expect(403);
    await t.call('POST', url, { token: parent.token, body: country }).expect(403);
    await t.call('GET', url, { token: reviewer.token }).expect(200);
    await t.call('POST', url, { token: reviewer.token, body: country }).expect(403);

    const created = await t.call('POST', url, { token: manager.token, body: country }).expect(201);
    expect(created.body).toMatchObject({ code: 'IN', currency: 'INR', isActive: true });
    // Unique violation (Prisma P2002) → 409 CONFLICT.
    const dup = await t.call('POST', url, { token: manager.token, body: country }).expect(409);
    expect(dup.body.error).toMatchObject({
      code: 'CONFLICT',
      message: 'A record with these details already exists',
    });
    expect(await t.prisma.auditLog.count({ where: { action: 'academics.country.create' } })).toBe(
      1,
    );
  });

  it('full hierarchy CRUD, filters, search, partial PATCH, deactivate and guarded delete', async () => {
    const m = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
    const api = (p: string) => `/api/v1/admin/${p}`;
    const as = (o: Omit<CallOptions, 'token'> = {}): CallOptions => ({ ...o, token: m.token });

    const country = (
      await t
        .call(
          'POST',
          api('countries'),
          as({
            body: { code: 'US', name: 'United States', currency: 'USD', defaultLocale: 'en-US' },
          }),
        )
        .expect(201)
    ).body;
    const curriculum = (
      await t
        .call(
          'POST',
          api('curricula'),
          as({ body: { countryId: country.id, code: 'US-CCSS', name: 'Common Core-aligned' } }),
        )
        .expect(201)
    ).body;
    const provider = (
      await t
        .call(
          'POST',
          api('examination-providers'),
          as({ body: { code: 'INTL', name: 'International', countryId: null } }),
        )
        .expect(201)
    ).body;
    const grade = (
      await t.call('POST', api('grades'), as({ body: { level: 4, name: 'Grade 4' } })).expect(201)
    ).body;
    const subject = (
      await t
        .call(
          'POST',
          api('subjects'),
          as({ body: { code: 'MATH', name: 'Mathematics', icon: 'calculator', color: '#4F6BED' } }),
        )
        .expect(201)
    ).body;
    const exam = (
      await t
        .call(
          'POST',
          api('examinations'),
          as({
            body: {
              providerId: provider.id,
              subjectId: subject.id,
              code: 'IMC',
              name: 'Math Challenge',
              gradeIds: [grade.id],
            },
          }),
        )
        .expect(201)
    ).body;
    expect(exam).toMatchObject({ providerName: 'International', gradeIds: [grade.id] });
    const chapter = (
      await t
        .call(
          'POST',
          api('chapters'),
          as({
            body: {
              subjectId: subject.id,
              gradeId: grade.id,
              title: 'Fractions',
              slug: 'fractions',
            },
          }),
        )
        .expect(201)
    ).body;
    expect(chapter.topicCount).toBe(0);
    const topic = (
      await t
        .call(
          'POST',
          api('topics'),
          as({
            body: { chapterId: chapter.id, title: 'Equivalent fractions', slug: 'equivalent' },
          }),
        )
        .expect(201)
    ).body;
    const concept = (
      await t
        .call(
          'POST',
          api('concepts'),
          as({ body: { topicId: topic.id, title: 'Scaling numerator and denominator' } }),
        )
        .expect(201)
    ).body;
    const syllabus = (
      await t
        .call(
          'POST',
          api('syllabus-versions'),
          as({
            body: {
              curriculumId: curriculum.id,
              gradeId: grade.id,
              subjectId: subject.id,
              version: '2026',
              effectiveFrom: '2026-04-01',
              chapterIds: [chapter.id],
            },
          }),
        )
        .expect(201)
    ).body;
    expect(syllabus.chapterIds).toEqual([chapter.id]);

    expect(
      (await t.call('GET', `${api('chapters')}/${chapter.id}`, as()).expect(200)).body.topicCount,
    ).toBe(1);

    // Chapters from another grade/subject cannot be put in a syllabus.
    const g5 = (
      await t.call('POST', api('grades'), as({ body: { level: 5, name: 'Grade 5' } })).expect(201)
    ).body;
    const ch5 = (
      await t
        .call(
          'POST',
          api('chapters'),
          as({
            body: { subjectId: subject.id, gradeId: g5.id, title: 'Decimals', slug: 'decimals' },
          }),
        )
        .expect(201)
    ).body;
    await t
      .call(
        'PATCH',
        `${api('syllabus-versions')}/${syllabus.id}`,
        as({ body: { chapterIds: [ch5.id] } }),
      )
      .expect(400);

    // Filters + search + pagination.
    const filtered = await t
      .call('GET', api('chapters'), as({ query: { gradeId: g5.id } }))
      .expect(200);
    expect(filtered.body).toMatchObject({ total: 1, page: 1, pageSize: 20 });
    expect(filtered.body.items[0].slug).toBe('decimals');
    const searched = await t
      .call('GET', api('chapters'), as({ query: { q: 'fract' } }))
      .expect(200);
    expect(searched.body.items.map((c: { slug: string }) => c.slug)).toEqual(['fractions']);
    const sorted = await t
      .call('GET', api('chapters'), as({ query: { sort: 'title:desc' } }))
      .expect(200);
    expect(sorted.body.items.map((c: { title: string }) => c.title)).toEqual([
      'Fractions',
      'Decimals',
    ]);

    // PATCH changes only what is sent.
    const patched = (
      await t
        .call('PATCH', `${api('subjects')}/${subject.id}`, as({ body: { name: 'Maths' } }))
        .expect(200)
    ).body;
    expect(patched).toMatchObject({ name: 'Maths', icon: 'calculator', isActive: true });

    // DELETE deactivates; inactive rows are hidden unless includeInactive=true.
    await t.call('DELETE', `${api('topics')}/${topic.id}`, as()).expect(204);
    expect((await t.call('GET', api('topics'), as()).expect(200)).body.total).toBe(0);
    expect(
      (await t.call('GET', api('topics'), as({ query: { includeInactive: 'false' } })).expect(200))
        .body.total,
    ).toBe(0);
    expect(
      (await t.call('GET', api('topics'), as({ query: { includeInactive: 'true' } })).expect(200))
        .body.total,
    ).toBe(1);

    // Concepts are hard-deleted only when unreferenced.
    const q = await t.factory.publishedQuestion(topic.id);
    await t.prisma.question.update({
      where: { id: q.question.id },
      data: { conceptId: concept.id },
    });
    const conflict = await t.call('DELETE', `${api('concepts')}/${concept.id}`, as()).expect(409);
    expect(conflict.body.error.code).toBe('CONFLICT');
    await t.prisma.question.update({ where: { id: q.question.id }, data: { conceptId: null } });
    await t.call('DELETE', `${api('concepts')}/${concept.id}`, as()).expect(204);
    await t.call('GET', `${api('concepts')}/${concept.id}`, as()).expect(404);

    await t.call('DELETE', `${api('syllabus-versions')}/${syllabus.id}`, as()).expect(204);
    await t
      .call(
        'POST',
        api('curricula'),
        as({
          body: { countryId: '00000000-0000-4000-8000-000000000000', code: 'X1', name: 'Nope' },
        }),
      )
      .expect(400);

    // Query validation errors carry field details.
    const badQuery = await t
      .call('GET', api('chapters'), as({ query: { pageSize: 'lots' } }))
      .expect(400);
    expect(badQuery.body.error.code).toBe('VALIDATION_FAILED');
  });

  it('public catalog returns active items only and refreshes after admin writes', async () => {
    const a = await t.factory.academics();
    const m = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
    const res = await t.call('GET', '/api/v1/academics/catalog').expect(200);
    expect(res.body.countries.map((c: { id: string }) => c.id)).toEqual([a.country.id]);
    expect(res.body.curricula).toHaveLength(1);
    expect(res.body.grades.map((g: { level: number }) => g.level)).toEqual([5]);
    expect(res.body.subjects).toHaveLength(1);

    await t
      .call('DELETE', `/api/v1/admin/subjects/${a.subject.id}`, { token: m.token })
      .expect(204);
    const after = await t.call('GET', '/api/v1/academics/catalog').expect(200);
    expect(after.body.subjects).toHaveLength(0);
  });
});
