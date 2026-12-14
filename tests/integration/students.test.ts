import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { CURRENT_CONSENT_VERSION, RoleCode } from '@/shared/constants';
import { createTestApp, type TestApp } from './harness';

describe('Students CRUD', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(() => t.reset());

  async function setup() {
    const a = await t.factory.academics();
    const provider = await t.prisma.examinationProvider.create({
      data: { code: `P-${a.country.code}`, name: 'Provider', countryId: a.country.id },
    });
    const exam = await t.prisma.examination.create({
      data: {
        providerId: provider.id,
        code: 'EX1',
        name: 'Exam One',
        grades: { create: [{ gradeId: a.grade.id }] },
      },
    });
    const p = await t.factory.parent();
    const body = {
      displayName: 'Asha',
      avatar: 'owl',
      gradeId: a.grade.id,
      countryId: a.country.id,
      curriculumId: a.curriculum.id,
      examinationIds: [exam.id],
      interests: ['stem', 'medicine'],
      dailyGoalMinutes: 25,
    };
    return { a, p, exam, body };
  }

  it('creates, lists, gets, updates (partially) and deletes a child', async () => {
    const { p, exam, body } = await setup();
    const token = p.token;
    const created = await t.call('POST', '/api/v1/students', { token, body }).expect(201);
    expect(created.body).toMatchObject({
      displayName: 'Asha',
      avatar: 'owl',
      examinations: [{ id: exam.id, code: 'EX1', name: 'Exam One' }],
      interests: ['stem', 'medicine'],
      dailyGoalMinutes: 25,
      aiTutorEnabled: false,
    });
    const id = created.body.id as string;

    const list = await t.call('GET', '/api/v1/students', { token }).expect(200);
    expect(list.body).toHaveLength(1);
    await t.call('GET', `/api/v1/students/${id}`, { token }).expect(200);

    // PATCH only touches the fields sent (no defaults re-applied).
    const patched = await t
      .call('PATCH', `/api/v1/students/${id}`, { token, body: { displayName: 'Ash' } })
      .expect(200);
    expect(patched.body).toMatchObject({
      displayName: 'Ash',
      dailyGoalMinutes: 25,
      interests: ['stem', 'medicine'],
    });
    expect(patched.body.examinations).toHaveLength(1);

    const removed = await t.call('DELETE', `/api/v1/students/${id}`, { token }).expect(204);
    expect(removed.body).toBeUndefined();
    await t.call('GET', `/api/v1/students/${id}`, { token }).expect(404);
    expect((await t.call('GET', '/api/v1/students', { token }).expect(200)).body).toHaveLength(0);
    const req = await t.prisma.dataDeletionRequest.findFirstOrThrow({ where: { studentId: id } });
    expect(req.status).toBe('PENDING');
    expect(
      await t.prisma.auditLog.count({ where: { action: 'student.delete', entityId: id } }),
    ).toBe(1);
  });

  it('rejects malformed ids like ParseUUIDPipe (400)', async () => {
    const p = await t.factory.parent();
    const res = await t.call('GET', '/api/v1/students/not-a-uuid', { token: p.token }).expect(400);
    expect(res.body.error).toMatchObject({
      code: 'VALIDATION_FAILED',
      message: 'Validation failed (uuid is expected)',
    });
  });

  it('enforces the plan student limit (free tier: 1)', async () => {
    const { p, body } = await setup();
    await t.call('POST', '/api/v1/students', { token: p.token, body }).expect(201);
    const res = await t
      .call('POST', '/api/v1/students', { token: p.token, body: { ...body, displayName: 'Ravi' } })
      .expect(402);
    expect(res.body.error.code).toBe('ENTITLEMENT_REQUIRED');
  });

  it('isolates parents from each other and from staff', async () => {
    const { p, body } = await setup();
    const created = await t.call('POST', '/api/v1/students', { token: p.token, body }).expect(201);
    const other = await t.factory.parent();
    const id = created.body.id as string;
    const token = other.token;
    await t.call('GET', `/api/v1/students/${id}`, { token }).expect(404);
    await t
      .call('PATCH', `/api/v1/students/${id}`, { token, body: { displayName: 'Hack' } })
      .expect(404);
    await t.call('DELETE', `/api/v1/students/${id}`, { token }).expect(404);
    expect((await t.call('GET', '/api/v1/students', { token }).expect(200)).body).toHaveLength(0);
    const admin = await t.factory.staff([RoleCode.SUPER_ADMIN]);
    await t.call('GET', '/api/v1/students', { token: admin.token }).expect(403);
  });

  it('validates academics, interests and AI consent', async () => {
    const { p, body } = await setup();
    const token = p.token;
    const otherCountry = await t.prisma.country.create({
      data: { code: 'QQ', name: 'Elsewhere', currency: 'USD', defaultLocale: 'en-US' },
    });
    const mismatch = await t
      .call('POST', '/api/v1/students', { token, body: { ...body, countryId: otherCountry.id } })
      .expect(400);
    expect(JSON.stringify(mismatch.body.error.details)).toContain('curriculum');

    await t
      .call('POST', '/api/v1/students', { token, body: { ...body, interests: ['my school: DPS'] } })
      .expect(400);

    const ai = await t
      .call('POST', '/api/v1/students', { token, body: { ...body, aiTutorEnabled: true } })
      .expect(400);
    expect(ai.body.error.message).toMatch(/consent/i);

    await t.prisma.consentRecord.create({
      data: {
        userId: p.user.id,
        type: 'AI_FEATURES',
        granted: true,
        version: CURRENT_CONSENT_VERSION,
      },
    });
    const ok = await t
      .call('POST', '/api/v1/students', { token, body: { ...body, aiTutorEnabled: true } })
      .expect(201);
    expect(ok.body.aiTutorEnabled).toBe(true);
  });
});
