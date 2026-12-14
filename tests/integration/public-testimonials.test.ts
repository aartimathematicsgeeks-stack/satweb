import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createTestApp, type TestApp } from './harness';

describe('GET /public/testimonials', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.close());
  beforeEach(() => t.reset());

  it('lists only published testimonials with a body, without private fields', async () => {
    await t.prisma.testimonial.createMany({
      data: [
        {
          status: 'PUBLISHED',
          authorName: 'Priya',
          body: 'Calm, short sessions.',
          rating: 5,
          sourceNote: 'private: WhatsApp 12 Nov',
          publishedAt: new Date(),
        },
        { status: 'PUBLISHED', authorName: 'Empty', body: '   ', publishedAt: new Date() },
        { status: 'SUBMITTED', authorName: 'Draft', body: 'Not yet approved.' },
      ],
    });
    const res = await t.call('GET', '/api/v1/public/testimonials').expect(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0]).toMatchObject({ authorName: 'Priya', body: 'Calm, short sessions.' });
    expect(JSON.stringify(res.body)).not.toContain('private');
  });
});
