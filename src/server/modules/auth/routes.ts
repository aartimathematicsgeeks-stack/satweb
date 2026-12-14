import {
  accountDeletionSchema,
  consentUpdateSchema,
  parentOnboardingSchema,
  studentSessionSchema,
  updateMeSchema,
} from '@/shared/validation';
import { c } from '@/server/container';
import { requestCountry } from '@/server/http/geo';
import type { Router } from '@/server/http/router';

/** Public config, account (/me), onboarding, consents, export, deletion, student sessions. */
export function authRoutes(route: Router) {
  route.get('/public/config', { auth: 'public' }, () => c().account.publicConfig());
  /** The visitor's country (from the CDN), used to show local prices. Never cached. */
  route.get('/public/geo', { auth: 'public' }, ({ req }) => ({
    countryCode: requestCountry(req),
  }));

  route.get('/me', { auth: 'allowUnprovisioned' }, ({ principal }) => c().account.me(principal));

  route.patch('/me', { auth: 'user', body: updateMeSchema }, ({ principal, body }) =>
    c().account.updateMe(principal, body),
  );

  route.post(
    '/account/parent-onboarding',
    {
      auth: 'allowUnprovisioned',
      body: parentOnboardingSchema,
      status: 200,
      rateLimit: { key: 'account.parent-onboarding', limit: 10, windowSec: 60 },
    },
    ({ principal, body, ip, userAgent }) =>
      c().account.onboardParent(principal, body, { ip, userAgent }),
  );

  route.get('/account/consents', { auth: 'parent' }, ({ principal }) =>
    c().consents.list(principal.userId),
  );

  route.post(
    '/account/consents',
    { auth: 'parent', body: consentUpdateSchema, status: 200 },
    ({ principal, body, ip, userAgent }) => c().consents.update(principal, body, { ip, userAgent }),
  );

  route.post(
    '/account/consents/renew',
    { auth: 'parent', status: 200 },
    async ({ principal, ip, userAgent }) => {
      await c().consents.renew(principal, { ip, userAgent });
      return c().account.me(principal);
    },
  );

  route.get(
    '/account/export',
    { auth: 'user', rateLimit: { key: 'account.export', limit: 5, windowSec: 60 } },
    ({ principal }) => c().dataExport.export(principal),
  );

  route.post(
    '/account/deletion',
    {
      auth: 'user',
      body: accountDeletionSchema,
      status: 200,
      rateLimit: { key: 'account.deletion', limit: 5, windowSec: 60 },
    },
    ({ principal, body }) => c().deletion.requestAccountDeletion(principal, body),
  );

  route.post(
    '/auth/student-session',
    {
      auth: 'parent',
      body: studentSessionSchema,
      status: 200,
      rateLimit: { key: 'auth.student-session', limit: 20, windowSec: 60 },
    },
    ({ principal, body, ip }) => c().studentSessions.start(principal, body.studentId, ip),
  );
}
