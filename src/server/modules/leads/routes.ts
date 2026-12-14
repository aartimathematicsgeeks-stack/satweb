import { Permission } from '@/shared/constants';
import {
  assessmentStartSchema,
  assessmentSubmitSchema,
  leadEmailSendSchema,
  leadEmailTestSchema,
  leadFilterSchema,
  leadListQuerySchema,
} from '@/shared/validation';
import { c } from '@/server/container';
import type { Router } from '@/server/http/router';
import { requestCountry } from '@/server/http/geo';

const leadsManage = { auth: 'user', permissions: [Permission.LEADS_MANAGE] } as const;

/** Free SAT diagnostic (lead capture) and Admin → Leads. */
export function leadsRoutes(route: Router) {
  // ---------------------------------------------------------------- free SAT diagnostic
  /** Levels, sections and question availability for the diagnostic form. */
  route.get('/assessment/options', { auth: 'public' }, ({ req }) =>
    c().assessment.getOptions(requestCountry(req)),
  );

  /** Saves the lead, then serves the questions (one assessment per email address). */
  route.post(
    '/assessment/start',
    {
      auth: 'public',
      body: assessmentStartSchema,
      rateLimit: { key: 'assessment.start', limit: 10, windowSec: 3600 },
    },
    ({ body, ip, userAgent, req }) =>
      c().assessment.start(body, { ip, userAgent, countryCode: requestCountry(req) }),
  );

  /** Scores the answers (token from /start) and emails the results. */
  route.post(
    '/assessment/:id/submit',
    {
      auth: 'public',
      params: { id: { notFound: 'Assessment' } },
      body: assessmentSubmitSchema,
      status: 200,
      rateLimit: { key: 'assessment.submit', limit: 30, windowSec: 600 },
    },
    ({ params, body }) => c().assessment.submit(params.id, body),
  );

  // ---------------------------------------------------------------- admin
  route.get('/admin/leads', { ...leadsManage, query: leadListQuerySchema }, ({ query }) =>
    c().leadsAdmin.list(query),
  );

  route.get('/admin/leads/stats', leadsManage, () => c().leadsAdmin.stats());

  /** CSV of the leads matching the filter. */
  route.get(
    '/admin/leads/export',
    { ...leadsManage, query: leadFilterSchema },
    ({ principal, query }) => c().leadsAdmin.exportCsv(principal, query),
  );

  route.get('/admin/leads/campaigns', leadsManage, () => c().leadsAdmin.campaigns());

  /** Rendered email for the first recipient plus recipient counts. Sends nothing. */
  route.post(
    '/admin/leads/emails/preview',
    { ...leadsManage, body: leadEmailSendSchema, status: 200 },
    ({ body }) => c().leadsAdmin.preview(body.content, body.recipients),
  );

  /** Sends the email to the signed-in admin with sample facts. */
  route.post(
    '/admin/leads/emails/test',
    { ...leadsManage, body: leadEmailTestSchema, status: 200 },
    ({ principal, body }) => c().leadsAdmin.sendTest(principal, body.content, body.recipients),
  );

  /** Queues the email for every eligible recipient. */
  route.post(
    '/admin/leads/emails',
    {
      ...leadsManage,
      body: leadEmailSendSchema,
      rateLimit: { key: 'leads.email', limit: 10, windowSec: 600 },
    },
    ({ principal, body }) => c().leadsAdmin.send(principal, body),
  );

  route.get('/admin/leads/:id', { ...leadsManage, params: { id: 'uuid' } }, ({ params }) =>
    c().leadsAdmin.detail(params.id),
  );

  route.delete(
    '/admin/leads/:id',
    { ...leadsManage, params: { id: 'uuid' }, status: 204 },
    async ({ principal, params }) => {
      await c().leadsAdmin.remove(principal, params.id);
    },
  );
}
