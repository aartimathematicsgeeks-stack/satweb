import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { RoleCode } from '@/shared/constants';
import type {
  AssessmentOptionsDto,
  AssessmentResultDto,
  AssessmentStartResponse,
  LeadEmailPreviewDto,
} from '@/shared/types';
import type { OutgoingEmail } from '@/server/email/email-provider';
import { createTestApp, type TestApp } from './harness';

describe('Free public assessment and leads', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(async () => {
    vi.restoreAllMocks();
    await t.reset();
    // The options are cached per process; start every test fresh.
    (t.c.assessment as unknown as { options: null }).options = null;
  });

  function fakeProvider() {
    const sent: OutgoingEmail[] = [];
    vi.spyOn(t.c.emailProvider, 'send').mockImplementation(async (email) => {
      sent.push(email);
      return { messageId: `fake-${sent.length}` };
    });
    return sent;
  }

  /** Six published questions: correct answer B for each. */
  async function content() {
    const a = await t.factory.academics({ gradeLevel: 5 });
    for (let i = 0; i < 3; i++) {
      await t.factory.publishedQuestion(a.topic.id, { stem: `Topic one question ${i}` });
      await t.factory.publishedQuestion(a.topic2.id, { stem: `Topic two question ${i}` });
    }
    return a;
  }

  /** Every start carries a mobile number unless the test overrides it. */
  const start = (body: Record<string, unknown>) =>
    t.call('POST', '/api/v1/assessment/start', { body: { phone: '+919876543210', ...body } });

  it('requires a mobile number in international form', async () => {
    const a = await content();
    const body = {
      email: 'p@example.test',
      gradeLevel: 5,
      subject: a.subject.code,
      questionCount: 5,
    };
    await t.call('POST', '/api/v1/assessment/start', { body }).expect(400);
    await start({ ...body, phone: '98765 43210' }).expect(400);
    expect(await t.prisma.lead.count()).toBe(0);
  });

  it('lists classes, subjects and question availability', async () => {
    const a = await content();
    const { body } = await t.call('GET', '/api/v1/assessment/options').expect(200);
    const opts = body as AssessmentOptionsDto;
    expect(opts.questionCounts).toEqual([5, 10, 15]);
    expect(opts.subjects.map((s) => s.code)).toContain(a.subject.code);
    expect(opts.available[5]?.[a.subject.code]).toBe(6);
  });

  it('saves the lead first, serves questions without answers, then scores once', async () => {
    const a = await content();
    const sent = fakeProvider();
    const res = await start({
      email: '  Parent@Example.TEST ',
      gradeLevel: 5,
      subject: a.subject.code,
      questionCount: 5,
      marketingOptIn: true,
    }).expect(201);
    const s = res.body as AssessmentStartResponse;
    expect(s.questions).toHaveLength(5);
    expect(JSON.stringify(s.questions)).not.toContain('answerKey');
    expect(JSON.stringify(s.questions)).not.toContain('Multiply numerator');

    const lead = await t.prisma.lead.findUniqueOrThrow({
      where: { email: 'parent@example.test' },
      include: { assessment: true },
    });
    expect(lead).toMatchObject({
      phone: '+919876543210',
      gradeLevel: 5,
      subjectCode: a.subject.code,
      marketingOptIn: true,
    });
    expect(lead.marketingOptInAt).not.toBeNull();
    expect(lead.assessment?.status).toBe('IN_PROGRESS');

    // Three right (B), two wrong.
    const answers = s.questions.map((q, i) => ({
      questionId: q.questionId,
      response: { type: 'SINGLE_CHOICE', optionKey: i < 3 ? 'B' : 'A' },
    }));
    const wrongToken = await t.call('POST', `/api/v1/assessment/${s.assessmentId}/submit`, {
      body: { token: 'x'.repeat(32), answers },
    });
    expect(wrongToken.status).toBe(404);

    const r = await t
      .call('POST', `/api/v1/assessment/${s.assessmentId}/submit`, {
        body: { token: s.token, answers },
      })
      .expect(200);
    const result = r.body as AssessmentResultDto;
    expect(result).toMatchObject({ total: 5, correct: 3, scorePercent: 60, band: 'developing' });
    expect(result.review[0]!.reveal.explanation).toContain('Multiply numerator');

    // Results email: queued for the lead, sent after the request.
    const rows = await t.prisma.emailOutbox.findMany({ where: { leadId: lead.id } });
    expect(rows).toHaveLength(1);
    expect(rows[0]!.template).toBe('lead-results');
    await t.c.emailOutbox.sendDue();
    expect(sent).toHaveLength(1);
    expect(sent[0]!.to).toBe('parent@example.test');
    expect(sent[0]!.subject).toContain('3 out of 5');
    expect(sent[0]!.html).toContain('Here are the Quick Assessment results');

    // Submitting again returns the stored result and sends nothing new.
    const again = await t
      .call('POST', `/api/v1/assessment/${s.assessmentId}/submit`, {
        body: { token: s.token, answers: [] },
      })
      .expect(200);
    expect(again.body.correct).toBe(3);
    expect(await t.prisma.emailOutbox.count()).toBe(1);
  });

  it('allows one assessment per email and none for existing accounts', async () => {
    const a = await content();
    const body = { email: 'once@example.test', gradeLevel: 5, subject: 'MIXED', questionCount: 5 };
    await start(body).expect(201);
    const second = await start({ ...body, email: 'ONCE@example.test', subject: a.subject.code });
    expect(second.status).toBe(409);
    expect(second.body.error.details).toEqual({ reason: 'ASSESSMENT_ALREADY_TAKEN' });
    expect(second.body.error.message).toContain('free account');

    const parent = await t.factory.parent();
    const account = await start({ ...body, email: parent.user.email.toUpperCase() });
    expect(account.status).toBe(409);
    expect(await t.prisma.lead.count({ where: { email: parent.user.email } })).toBe(0);
  });

  it('keeps the lead when there are no questions, and lets them try another subject', async () => {
    const a = await content();
    const empty = await t.prisma.subject.create({ data: { code: 'EMPTY', name: 'Empty' } });
    const body = { email: 'lead@example.test', gradeLevel: 5, questionCount: 10 };
    const res = await start({ ...body, subject: empty.code });
    expect(res.status).toBe(400);
    expect(await t.prisma.lead.count({ where: { email: 'lead@example.test' } })).toBe(1);

    const ok = await start({ ...body, subject: a.subject.code }).expect(201);
    // Fewer questions than asked for when content is thin.
    expect((ok.body as AssessmentStartResponse).questions).toHaveLength(6);
  });

  it('admin: leads need leads.manage; emails go only to opted-in, subscribed leads', async () => {
    const a = await content();
    const sent = fakeProvider();
    for (const [email, optIn] of [
      ['yes1@example.test', true],
      ['yes2@example.test', true],
      ['no@example.test', false],
    ] as const)
      await start({
        email,
        gradeLevel: 5,
        subject: a.subject.code,
        questionCount: 5,
        marketingOptIn: optIn,
      }).expect(201);
    const admin = await t.factory.staff([RoleCode.SUPER_ADMIN]);
    const manager = await t.factory.staff([RoleCode.CONTENT_MANAGER]);

    await t.call('GET', '/api/v1/admin/leads', { token: manager.token }).expect(403);
    const list = await t.call('GET', '/api/v1/admin/leads', { token: admin.token }).expect(200);
    expect(list.body.total).toBe(3);
    const filtered = await t
      .call('GET', '/api/v1/admin/leads', { token: admin.token, query: { optIn: 'yes' } })
      .expect(200);
    expect(filtered.body.total).toBe(2);

    const content_ = { template: 'lead-invite' };
    const recipients = { filter: {} };
    const preview = await t
      .call('POST', '/api/v1/admin/leads/emails/preview', {
        token: admin.token,
        body: { content: content_, recipients },
      })
      .expect(200);
    expect(preview.body as LeadEmailPreviewDto).toMatchObject({
      recipientCount: 2,
      excluded: { notOptedIn: 1, unsubscribed: 0, registered: 0 },
    });

    // One opted-in lead unsubscribes before the campaign is delivered.
    const send = await t
      .call('POST', '/api/v1/admin/leads/emails', {
        token: admin.token,
        body: { content: content_, recipients },
      })
      .expect(201);
    expect(send.body.queued).toBe(2);
    await t.c.emailOutbox.sendDue(); // the send-emails cron delivers campaigns
    const campaignRows = await t.prisma.emailOutbox.findMany({
      where: { template: 'lead-invite' },
      include: { lead: true },
    });
    expect(campaignRows).toHaveLength(2);
    expect(sent.filter((e) => e.subject.includes('prepare for the SAT')).length).toBe(2);
    const first = sent.find((e) => e.subject.includes('prepare for the SAT'))!;
    expect(first.headers?.['List-Unsubscribe']).toContain('/api/v1/email/unsubscribe?token=');

    const url = new URL(/<(https?:[^>]+)>/.exec(first.headers!['List-Unsubscribe']!)![1]!);
    await t.call('GET', `/api/v1/email/unsubscribe${url.search}`).expect(200);
    const unsub = await t.prisma.lead.findUniqueOrThrow({ where: { email: first.to } });
    expect(unsub.unsubscribedAt).not.toBeNull();
    expect(unsub.marketingOptIn).toBe(false);

    const second = await t
      .call('POST', '/api/v1/admin/leads/emails/preview', {
        token: admin.token,
        body: { content: content_, recipients },
      })
      .expect(200);
    expect(second.body.recipientCount).toBe(1);
    expect(second.body.excluded.unsubscribed).toBe(1);

    const campaigns = await t
      .call('GET', '/api/v1/admin/leads/campaigns', { token: admin.token })
      .expect(200);
    expect(campaigns.body[0]).toMatchObject({ recipientCount: 2, sent: 2 });

    // Deleting a lead erases its assessment and emails.
    await t.call('DELETE', `/api/v1/admin/leads/${unsub.id}`, { token: admin.token }).expect(204);
    expect(await t.prisma.leadAssessment.count({ where: { leadId: unsub.id } })).toBe(0);
    expect(await t.prisma.emailOutbox.count({ where: { leadId: unsub.id } })).toBe(0);
  });

  it('admin: offer emails need an active promo code; registered leads are left out', async () => {
    const a = await content();
    const sent = fakeProvider();
    const admin = await t.factory.staff([RoleCode.SUPER_ADMIN]);
    const parent = await t.factory.parent();
    // A lead who later registered with the same address.
    await t.prisma.lead.create({
      data: {
        email: parent.user.email,
        gradeLevel: 5,
        marketingOptIn: true,
        noticeVersion: 'test',
      },
    });
    await start({
      email: 'offer@example.test',
      gradeLevel: 5,
      subject: a.subject.code,
      questionCount: 5,
      marketingOptIn: true,
    }).expect(201);
    const promo = await t.prisma.promoCode.create({
      data: {
        code: 'SCHOOL20',
        discountType: 'PERCENT',
        percentOff: 20,
        duration: 'REPEATING',
        durationMonths: 3,
      },
    });
    const content_ = { template: 'lead-offer', promoCodeId: promo.id };
    const preview = await t
      .call('POST', '/api/v1/admin/leads/emails/preview', {
        token: admin.token,
        body: { content: content_, recipients: { filter: {} } },
      })
      .expect(200);
    expect(preview.body.recipientCount).toBe(1);
    expect(preview.body.excluded.registered).toBe(1);
    expect(preview.body.subject).toBe('20% off SATGenius for the first 3 months');
    expect(preview.body.html).toContain('SCHOOL20');

    await t
      .call('POST', '/api/v1/admin/leads/emails/test', {
        token: admin.token,
        body: { content: content_ },
      })
      .expect(200);
    await t.c.emailOutbox.sendDue();
    expect(sent.at(-1)!.to).toBe(admin.user.email);
    expect(sent.at(-1)!.html).toContain('SCHOOL20');
    expect(sent.at(-1)!.html).toContain('Digital SAT'); // sample details

    // With recipients, the test uses the first lead's real details.
    const real = await t
      .call('POST', '/api/v1/admin/leads/emails/test', {
        token: admin.token,
        body: { content: content_, recipients: { filter: {} } },
      })
      .expect(200);
    expect(real.body.basedOn).toBe('offer@example.test');
    await t.c.emailOutbox.sendDue();
    expect(sent.at(-1)!.html).toContain(`An offer for ${a.grade.name} Mathematics families`);

    await t.prisma.promoCode.update({ where: { id: promo.id }, data: { isActive: false } });
    await t
      .call('POST', '/api/v1/admin/leads/emails', {
        token: admin.token,
        body: { content: content_, recipients: { filter: {} } },
      })
      .expect(400);
  });
});
