import {
  button,
  clean,
  esc,
  heading,
  layout,
  p,
  signoff,
  textLayout,
  type EmailContext,
  type RenderedEmail,
} from '../layout';

/** "testimonial-request": an admin asks a parent to write a short testimonial. */
export interface TestimonialRequestData {
  /** The parent's name on the account (null → "Hi there,"). Only the first word is used. */
  parentName: string | null;
  /** /testimonial/<token>. */
  url: string;
}

export function testimonialRequestEmail(
  data: TestimonialRequestData,
  ctx: EmailContext,
): RenderedEmail {
  const first = data.parentName ? clean(data.parentName).split(/\s+/)[0] : '';
  const greeting = first ? `Hi ${first},` : 'Hi there,';
  const subject = `Would you share a few words about ${ctx.productName}?`;
  const thanks = `Thank you for using ${ctx.productName} with your family. We’re a small team, and hearing how it’s going for your student helps us decide what to improve next.`;
  const ask = `Would you write a few lines about your experience? It takes about two minutes. With your permission, we’ll show it on our website so other parents can see whether ${ctx.productName} could work for their teen.`;
  const control =
    'You choose the name that appears, for example your first name and city. Nothing is published unless you agree on the form.';
  const honest =
    'If something isn’t working for you, we’d rather hear that too. Just reply to this email and it comes straight to us.';

  const html = layout({
    title: subject,
    preheader: 'Two minutes, in your own words. You choose the name we show.',
    ctx,
    body: [
      heading(esc(greeting)),
      p(esc(thanks)),
      p(esc(ask)),
      button(data.url, 'Share your experience'),
      p(esc(control)),
      p(esc(honest)),
      signoff(ctx),
    ].join('\n'),
  });
  const text = textLayout({
    ctx,
    lines: [
      greeting,
      '',
      thanks,
      '',
      ask,
      '',
      `Share your experience: ${data.url}`,
      '',
      control,
      '',
      honest,
    ],
  });
  return { subject, html, text };
}
