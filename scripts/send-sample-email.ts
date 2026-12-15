/**
 * Sends one sample of an outreach email to an address through Resend (RESEND_API_KEY must be set).
 *   RESEND_API_KEY=… npx tsx --conditions=react-server scripts/send-sample-email.ts you@example.com [parent-pitch|testimonial-request|gift-received|gift-receipt|checkout-reminder|assignment-set]
 * Uses sample data and writes nothing to the database. Pictures load from PUBLIC_WEB_URL/email/
 * (public/email/, deployed with the site), exactly like real sends.
 */
import { randomUUID } from 'node:crypto';
import { DEFAULT_BRAND } from '@/shared/constants';
import { giftCardImageUrl, giftCardKey } from '@/server/email/gift-card-image';
import { renderEmail } from '@/server/email/templates';

async function main() {
  const to = process.argv[2];
  const template = process.argv[3] ?? 'parent-pitch';
  // Optional details: --name "Parent name" --from "Buyer name" --plan, --months, --theme
  const arg = (name: string) => {
    const i = process.argv.indexOf(`--${name}`);
    return i > 0 ? (process.argv[i + 1] ?? null) : null;
  };
  const key = process.env.RESEND_API_KEY;
  if (!to || !key) {
    console.error(
      'Usage: RESEND_API_KEY=… tsx scripts/send-sample-email.ts <to> [parent-pitch|testimonial-request|gift-received|gift-receipt|checkout-reminder|assignment-set]',
    );
    process.exit(1);
  }
  const webUrl = (process.env.PUBLIC_WEB_URL ?? 'https://sat.mathematicsgeek.com').replace(
    /\/+$/,
    '',
  );
  const base = {
    webUrl,
    supportEmail: DEFAULT_BRAND.supportEmail,
    productName: DEFAULT_BRAND.productName,
    companyName: DEFAULT_BRAND.companyName,
  };
  // Gift card picture, signed with the target site's key (EMAIL_SIGNING_SECRET or
  // STUDENT_TOKEN_SECRET in the environment); without one the email draws the card with tables.
  const signing = process.env.EMAIL_SIGNING_SECRET ?? process.env.STUDENT_TOKEN_SECRET;
  const cardUrl = (to: string, from: string) =>
    signing
      ? giftCardImageUrl(
          webUrl,
          {
            theme: (arg('theme') ?? 'medal') as 'medal',
            planName: arg('plan') ?? 'Premium',
            months: Number(arg('months') ?? 12),
            to,
            from,
          },
          giftCardKey({ EMAIL_SIGNING_SECRET: signing, STUDENT_TOKEN_SECRET: signing }),
        )
      : undefined;
  const email =
    template === 'parent-pitch'
      ? renderEmail(
          'parent-pitch',
          { parentName: arg('name'), premiumPerMonth: '$24.99' },
          { ...base, audience: 'prospect-parent' },
        )
      : template === 'testimonial-request'
        ? renderEmail(
            'testimonial-request',
            // A sample link: it opens the "link isn't valid" page (no request behind it).
            { parentName: arg('name'), url: `${webUrl}/testimonial/sample-link` },
            { ...base, audience: 'parent' },
          )
        : template === 'gift-received'
          ? renderEmail(
              'gift-received',
              // A sample code: the claim link opens the "gift not found" page.
              {
                planName: arg('plan') ?? 'Premium',
                months: Number(arg('months') ?? 12),
                theme: arg('theme') ?? 'medal',
                purchaserName: arg('from') ?? 'Laura Chen',
                recipientName: arg('name') ?? 'Dana',
                message: 'Good luck on test day. You’ve got this.',
                cardUrl: cardUrl(arg('name') ?? 'Dana', arg('from') ?? 'Laura Chen'),
                code: 'SAMP-LE23-GIFT-CDDE',
                url: `${webUrl}/gift/redeem/SAMP-LE23-GIFT-CDDE`,
                claimBy: new Date(Date.now() + 365 * 86_400_000).toISOString(),
              },
              { ...base, audience: 'gift-recipient' },
            )
          : template === 'gift-receipt'
            ? renderEmail(
                'gift-receipt',
                // Sample links: they open the "not found" pages (no gift behind them).
                {
                  planName: arg('plan') ?? 'Premium',
                  months: Number(arg('months') ?? 12),
                  theme: arg('theme') ?? 'medal',
                  purchaserName: arg('from') ?? 'Laura Chen',
                  recipientName: arg('name') ?? 'Dana',
                  message: 'Good luck on test day. You’ve got this.',
                  cardUrl: cardUrl(arg('name') ?? 'Dana', arg('from') ?? 'Laura Chen'),
                  recipientEmail: 'dana@example.com',
                  amountMinor: 14320,
                  discountMinor: 3580,
                  promoCode: 'GIFT20',
                  currency: 'USD',
                  deliverAt: null,
                  orderUrl: `${webUrl}/gift/order/sample-order-link-000000`,
                  claimUrl: `${webUrl}/gift/redeem/SAMP-LE23-GIFT-CDDE`,
                  claimBy: new Date(Date.now() + 365 * 86_400_000).toISOString(),
                },
                { ...base, audience: 'gift-buyer' },
              )
            : template === 'checkout-reminder'
              ? renderEmail(
                  'checkout-reminder',
                  // Sample terms: EXAM25 (25% off) on the US Family yearly price ($249).
                  // The link opens billing with the code applied (a real send would use a
                  // personal /pay link that opens checkout directly).
                  {
                    parentName: arg('name'),
                    planName: 'Family',
                    interval: 'YEAR',
                    maxStudents: 3,
                    features: [
                      'Up to 3 students, each with their own study profile',
                      'Unlimited practice and printable worksheets',
                      'Full-length timed SAT mock tests, with a review of every answer',
                      'AI tutor: step-by-step help, only when you switch it on',
                      'Detailed progress reports, skill by skill',
                    ],
                    currency: 'USD',
                    priceMinor: 24900,
                    discountMinor: 6225,
                    promoCode: 'EXAM25',
                    percentOff: 25,
                    offerName: 'Test Season Sprint',
                    promoEndsAt: '2027-01-01T04:59:00.000Z',
                    payUrl: `${webUrl}/parent/billing?promo=EXAM25`,
                  },
                  { ...base, audience: 'parent' },
                )
              : template === 'assignment-set'
                ? renderEmail(
                    'assignment-set',
                    // A sample assignment id: the link opens the "not found" page.
                    {
                      parentName: arg('name'),
                      children: [{ id: '00000000-0000-7000-8000-000000000000', name: 'Maya' }],
                      assignmentId: '00000000-0000-7000-8000-000000000001',
                      title: 'Algebra quick check',
                      kind: 'PRACTICE',
                      scope: 'Math · Algebra',
                      totalQuestions: 20,
                      durationMinutes: 30,
                      startsAt: new Date().toISOString(),
                      endsAt: new Date(Date.now() + 7 * 86_400_000).toISOString(),
                      timezone: arg('tz') ?? 'Asia/Kolkata',
                      setBy: arg('teacher'),
                    },
                    { ...base, audience: 'parent' },
                  )
                : null;
  if (!email) throw new Error(`No sample data for ${template}`);

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${key}`,
      'content-type': 'application/json',
      'idempotency-key': randomUUID(),
    },
    body: JSON.stringify({
      // --from overrides the sender (e.g. onboarding@resend.dev before the domain is verified).
      from: `${DEFAULT_BRAND.productName} <${arg('from-address') ?? DEFAULT_BRAND.supportEmail}>`,
      reply_to: DEFAULT_BRAND.supportEmail,
      to: [to],
      subject: email.subject,
      html: email.html,
      text: email.text,
    }),
  });
  const body = await res.text();
  if (!res.ok) throw new Error(`Resend ${res.status}: ${body}`);
  console.log('sent', template, body);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
