import { randomUUID } from 'node:crypto';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { CURRENT_CONSENT_VERSION, RoleCode } from '@/shared/constants';
import { createTestApp, supabaseToken, type TestApp } from './harness';

describe('Account, onboarding, consents, student sessions', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(() => t.reset());

  const onboarding = (countryCode: string) => ({
    name: 'Priya Sharma',
    countryCode,
    consentVersion: CURRENT_CONSENT_VERSION,
    acceptTerms: true,
    acceptPrivacy: true,
    acceptChildDataProcessing: true,
    productEmails: true,
  });

  it('GET /public/config is public and exposes brand, flags and supabase config', async () => {
    const res = await t.call('GET', '/api/v1/public/config').expect(200);
    expect(res.body.brand.productName).toBe('SATGenius');
    expect(res.body.features['ai.tutor']).toBe(true);
    expect(res.body.supabase).toEqual({ url: process.env.SUPABASE_URL, anonKey: 'test-anon' });
  });

  it('GET /public/geo returns the visitor country from the CDN header, never cached', async () => {
    const ae = await t
      .call('GET', '/api/v1/public/geo', { headers: { 'x-vercel-ip-country': 'ae' } })
      .expect(200);
    expect(ae.body).toEqual({ countryCode: 'AE' });
    expect(ae.headers.get('cache-control')).toBe('no-store');
    const none = await t.call('GET', '/api/v1/public/geo').expect(200);
    expect(none.body).toEqual({ countryCode: null });
    const junk = await t
      .call('GET', '/api/v1/public/geo', { headers: { 'x-vercel-ip-country': 'XX1' } })
      .expect(200);
    expect(junk.body).toEqual({ countryCode: null });
  });

  it('onboards a new Supabase user idempotently and records consents with evidence', async () => {
    const a = await t.factory.academics();
    const id = randomUUID();
    const token = await supabaseToken(id, 'Priya@Example.test');

    const before = await t.call('GET', '/api/v1/me', { token }).expect(200);
    expect(before.body.onboardingRequired).toBe(true);
    expect(before.body.parent).toBeNull();

    const res = await t
      .call('POST', '/api/v1/account/parent-onboarding', {
        token,
        headers: { 'user-agent': 'vitest-agent' },
        body: onboarding(a.country.code),
      })
      .expect(200);
    expect(res.body.onboardingRequired).toBe(false);
    expect(res.body.consentRenewalRequired).toBe(false);
    expect(res.body.user).toMatchObject({
      id,
      email: 'priya@example.test',
      roles: ['PARENT'],
      countryCode: a.country.code,
    });
    expect(res.body.user.permissions).toEqual(['students.manage_own']);
    expect(res.body.parent).toMatchObject({ preferredLanguage: 'en', studentCount: 0 });

    // Idempotent: second call adds nothing.
    await t
      .call('POST', '/api/v1/account/parent-onboarding', {
        token,
        body: onboarding(a.country.code),
      })
      .expect(200);
    const consents = await t.prisma.consentRecord.findMany({ where: { userId: id } });
    expect(consents.map((c) => c.type).sort()).toEqual([
      'CHILD_DATA_PROCESSING',
      'PRIVACY',
      'PRODUCT_EMAILS',
      'TERMS',
    ]);
    expect(
      consents.every(
        (c) =>
          c.version === CURRENT_CONSENT_VERSION && c.userAgent === 'vitest-agent' && c.ipAddress,
      ),
    ).toBe(true);
    expect(await t.prisma.userRole.count({ where: { userId: id } })).toBe(1);
    expect(
      await t.prisma.auditLog.count({
        where: { action: 'account.parent_onboarded', entityId: id },
      }),
    ).toBe(1);
  });

  it('saves an optional mobile number at onboarding, and lets the parent change or remove it', async () => {
    const a = await t.factory.academics();
    const id = randomUUID();
    const token = await supabaseToken(id, 'mobile@example.test');
    const onboard = (body: object) =>
      t.call('POST', '/api/v1/account/parent-onboarding', { token, body });

    await onboard({ ...onboarding(a.country.code), phone: '98765 43210' }).expect(400);
    const res = await onboard({ ...onboarding(a.country.code), phone: '+919876543210' }).expect(
      200,
    );
    expect(res.body.user.phone).toBe('+919876543210');
    // Re-running onboarding without a number keeps the saved one.
    await onboard(onboarding(a.country.code)).expect(200);
    expect((await t.prisma.user.findUniqueOrThrow({ where: { id } })).phone).toBe('+919876543210');

    const changed = await t
      .call('PATCH', '/api/v1/me', { token, body: { phone: '+447700900123' } })
      .expect(200);
    expect(changed.body.user.phone).toBe('+447700900123');
    await t.call('PATCH', '/api/v1/me', { token, body: { phone: '12' } }).expect(400);
    const removed = await t
      .call('PATCH', '/api/v1/me', { token, body: { phone: null } })
      .expect(200);
    expect(removed.body.user.phone).toBeNull();
  });

  it('rejects onboarding with an unknown country or a stale consent version', async () => {
    const token = await supabaseToken(randomUUID(), 'x@example.test');
    await t
      .call('POST', '/api/v1/account/parent-onboarding', { token, body: onboarding('ZZ') })
      .expect(400);
    const a = await t.factory.academics();
    const res = await t
      .call('POST', '/api/v1/account/parent-onboarding', {
        token,
        body: { ...onboarding(a.country.code), consentVersion: '2020-01-01' },
      })
      .expect(400);
    expect(res.body.error.code).toBe('VALIDATION_FAILED');
  });

  it('validates bodies with field-level details', async () => {
    const token = await supabaseToken(randomUUID(), 'y@example.test');
    const res = await t
      .call('POST', '/api/v1/account/parent-onboarding', { token, body: { name: '' } })
      .expect(400);
    expect(res.body.error).toMatchObject({
      code: 'VALIDATION_FAILED',
      message: 'Some fields are invalid',
    });
    expect(res.body.error.details).toEqual(
      expect.arrayContaining([expect.objectContaining({ path: 'countryCode' })]),
    );
  });

  it('rate-limits onboarding (10 per minute per IP)', async () => {
    const token = await supabaseToken(randomUUID(), 'z@example.test');
    const headers = { 'x-forwarded-for': '203.0.113.7' };
    for (let i = 0; i < 10; i++)
      await t
        .call('POST', '/api/v1/account/parent-onboarding', { token, headers, body: {} })
        .expect(400);
    const res = await t
      .call('POST', '/api/v1/account/parent-onboarding', { token, headers, body: {} })
      .expect(429);
    expect(res.body.error.code).toBe('RATE_LIMITED');
    expect(res.headers.get('retry-after')).toBeTruthy();
  });

  it('staff without a parent profile do not need onboarding', async () => {
    const staff = await t.factory.staff([RoleCode.CONTENT_MANAGER]);
    const res = await t.call('GET', '/api/v1/me', { token: staff.token }).expect(200);
    expect(res.body.onboardingRequired).toBe(false);
    expect(res.body.user.permissions).toContain('content.write');
  });

  it('PATCH /me updates the name and preferred language', async () => {
    const p = await t.factory.parent();
    const res = await t
      .call('PATCH', '/api/v1/me', {
        token: p.token,
        body: { name: 'New Name', preferredLanguage: 'hi' },
      })
      .expect(200);
    expect(res.body.user.name).toBe('New Name');
    expect(res.body.parent.preferredLanguage).toBe('hi');
  });

  it('flags consent renewal and renews it', async () => {
    const p = await t.factory.parent();
    await t.prisma.consentRecord.updateMany({
      where: { userId: p.user.id },
      data: { version: '2025-01-01' },
    });
    const me = await t.call('GET', '/api/v1/me', { token: p.token }).expect(200);
    expect(me.body.consentRenewalRequired).toBe(true);
    const renewed = await t
      .call('POST', '/api/v1/account/consents/renew', { token: p.token })
      .expect(200);
    expect(renewed.body.consentRenewalRequired).toBe(false);
  });

  it('consents are append-only; revoking AI_FEATURES disables the AI tutor for all children', async () => {
    const p = await t.factory.parent();
    const a = await t.factory.academics();
    const { student } = await t.factory.student(p.user.parentProfile!.id, p.user.id, a);
    await t.prisma.studentProfile.update({
      where: { id: student.id },
      data: { aiTutorEnabled: true },
    });

    const granted = await t
      .call('POST', '/api/v1/account/consents', {
        token: p.token,
        body: { type: 'AI_FEATURES', granted: true },
      })
      .expect(200);
    expect(granted.body.find((c: { type: string }) => c.type === 'AI_FEATURES').granted).toBe(true);

    const revoked = await t
      .call('POST', '/api/v1/account/consents', {
        token: p.token,
        body: { type: 'AI_FEATURES', granted: false },
      })
      .expect(200);
    expect(revoked.body.find((c: { type: string }) => c.type === 'AI_FEATURES').granted).toBe(
      false,
    );
    expect(
      await t.prisma.consentRecord.count({ where: { userId: p.user.id, type: 'AI_FEATURES' } }),
    ).toBe(2);
    expect(
      (await t.prisma.studentProfile.findUniqueOrThrow({ where: { id: student.id } }))
        .aiTutorEnabled,
    ).toBe(false);

    const list = await t.call('GET', '/api/v1/account/consents', { token: p.token }).expect(200);
    expect(list.body.map((c: { type: string }) => c.type)).toEqual([
      'TERMS',
      'PRIVACY',
      'CHILD_DATA_PROCESSING',
      'AI_FEATURES',
    ]);

    // Required consents cannot be withdrawn piecemeal.
    await t
      .call('POST', '/api/v1/account/consents', {
        token: p.token,
        body: { type: 'TERMS', granted: false },
      })
      .expect(400);
  });

  it('student sessions: parent can open own child only (404 otherwise), staff 403', async () => {
    const a = await t.factory.academics();
    const p1 = await t.factory.parent();
    const p2 = await t.factory.parent();
    const { student } = await t.factory.student(p1.user.parentProfile!.id, p1.user.id, a);
    const session = (token: string) =>
      t.call('POST', '/api/v1/auth/student-session', { token, body: { studentId: student.id } });

    const ok = await session(p1.token).expect(200);
    expect(ok.body.student.id).toBe(student.id);
    expect(typeof ok.body.accessToken).toBe('string');
    expect(new Date(ok.body.expiresAt).getTime()).toBeGreaterThan(Date.now());
    expect(
      await t.prisma.auditLog.count({
        where: { action: 'student.session_started', entityId: student.id },
      }),
    ).toBe(1);

    const other = await session(p2.token).expect(404);
    expect(other.body.error.code).toBe('NOT_FOUND');

    const staff = await t.factory.staff([RoleCode.SUPER_ADMIN]);
    await session(staff.token).expect(403);

    // A student token cannot mint new sessions.
    await session(ok.body.accessToken).expect(403);
  });

  it('exports the account and children data', async () => {
    const a = await t.factory.academics();
    const p = await t.factory.parent();
    await t.factory.student(p.user.parentProfile!.id, p.user.id, a);
    const res = await t.call('GET', '/api/v1/account/export', { token: p.token }).expect(200);
    expect(res.body.account.email).toBe(p.user.email);
    expect(res.body.consents).toHaveLength(3);
    expect(res.body.children).toHaveLength(1);
    expect(res.body.children[0].profile.displayName).toMatch(/^Kid/);
    expect(Array.isArray(res.body.children[0].questionAttempts)).toBe(true);
  });

  it('account deletion: soft-deletes children at once and hard-deletes after the grace period', async () => {
    const a = await t.factory.academics();
    const p = await t.factory.parent();
    const { student, token: studentToken } = await t.factory.student(
      p.user.parentProfile!.id,
      p.user.id,
      a,
    );
    const requestDeletion = (body: object) =>
      t.call('POST', '/api/v1/account/deletion', { token: p.token, body });

    await requestDeletion({ confirm: 'NOPE' }).expect(400);
    const res = await requestDeletion({ confirm: 'DELETE', reason: 'Testing' }).expect(200);
    const scheduled = new Date(res.body.scheduledFor).getTime();
    expect(scheduled).toBeGreaterThan(Date.now() + 29 * 86_400_000);

    expect((await t.prisma.user.findUniqueOrThrow({ where: { id: p.user.id } })).status).toBe(
      'PENDING_DELETION',
    );
    expect(
      (await t.prisma.studentProfile.findUniqueOrThrow({ where: { id: student.id } })).deletedAt,
    ).not.toBeNull();
    // The child's session stops working immediately.
    await t.call('GET', '/api/v1/students', { token: studentToken }).expect(401);

    // Idempotent.
    const again = await requestDeletion({ confirm: 'DELETE' }).expect(200);
    expect(again.body.scheduledFor).toBe(res.body.scheduledFor);

    const deletion = t.c.deletion;
    expect(await deletion.processDue()).toBe(0);
    expect(await deletion.processDue(new Date(scheduled + 1000))).toBe(1);
    expect(await t.prisma.user.findUnique({ where: { id: p.user.id } })).toBeNull();
    expect(await t.prisma.studentProfile.findUnique({ where: { id: student.id } })).toBeNull();
    expect(await t.prisma.consentRecord.count({ where: { userId: p.user.id } })).toBe(0);
    expect(
      await t.prisma.auditLog.count({ where: { action: 'account.erased', entityId: p.user.id } }),
    ).toBe(1);
  });
});
