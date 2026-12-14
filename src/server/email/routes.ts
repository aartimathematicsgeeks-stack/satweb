import { c } from '@/server/container';
import { AppError } from '@/server/http/errors';
import type { Router } from '@/server/http/router';
import { COLORS, esc, FONT } from './layout';
import type { UnsubscribeKind } from './templates';

const LABEL: Record<UnsubscribeKind, string> = {
  achievements: 'badge emails',
  weekly: 'the weekly summary email',
  leads: 'any more emails from us',
  product: 'emails about plans and new features',
};

function page(status: number, title: string, message: string, settingsLink = true): Response {
  const web = c().email.webUrl;
  const product = c().email.context().productName;
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>${esc(title)} · ${esc(product)}</title></head>
<body style="margin:0;background:${COLORS.page};font-family:${FONT};color:${COLORS.ink};">
<main style="max-width:520px;margin:64px auto;padding:0 16px;">
<div style="background:#fff;border:1px solid ${COLORS.border};border-radius:12px;padding:32px 28px;">
<img src="${esc(web)}/brand/email-logo.png" width="160" height="40" alt="${esc(product)}" style="display:block;margin:0 0 24px;">
<h1 style="margin:0 0 12px;font-size:22px;line-height:30px;">${esc(title)}</h1>
<p style="margin:0 0 20px;font-size:16px;line-height:26px;">${message}</p>
${settingsLink ? `<p style="margin:0;font-size:15px;"><a href="${esc(web)}/parent/settings" style="color:${COLORS.primary};">Email settings</a></p>` : ''}
</div></main></body></html>`;
  return new Response(html, {
    status,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' },
  });
}

/** Public, token-authenticated unsubscribe links from optional emails (badges, weekly summary). */
export function emailRoutes(route: Router) {
  /** Link in the email footer: turns the email type off and shows a confirmation page. */
  route.get('/email/unsubscribe', { auth: 'public' }, async ({ query }) => {
    const token = typeof query.token === 'string' ? query.token : '';
    try {
      const { kind } = await c().email.unsubscribe(token);
      if (kind === 'leads')
        return page(
          200,
          'You’re unsubscribed',
          `We won’t send you any more emails about ${esc(c().email.context().productName)}. If you create an account later, you can choose which emails you get.`,
          false,
        );
      return page(
        200,
        'You’re unsubscribed',
        `We won’t send you ${esc(LABEL[kind])} anymore. Account, security and billing emails still arrive. Changed your mind? You can switch it back on in your email settings.`,
      );
    } catch (e) {
      if (e instanceof AppError && e.status === 400)
        return page(
          400,
          'This link doesn’t work',
          'The unsubscribe link looks incomplete. You can turn emails off in your email settings instead.',
        );
      throw e;
    }
  });

  /** RFC 8058 one-click unsubscribe (mail clients POST `List-Unsubscribe=One-Click`). */
  route.post(
    '/email/unsubscribe',
    {
      auth: 'public',
      raw: true,
      status: 200,
      rateLimit: { key: 'email.unsubscribe', limit: 30, windowSec: 60 },
    },
    async ({ query }) => {
      const token = typeof query.token === 'string' ? query.token : '';
      const { kind } = await c().email.unsubscribe(token);
      return { unsubscribed: kind };
    },
  );
}
