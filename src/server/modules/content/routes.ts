import { Permission } from '@/shared/constants';
import { paginationQuerySchema, questionImportSchema } from '@/shared/validation';
import { c } from '@/server/container';
import type { Router } from '@/server/http/router';
import { readImageUpload } from './assets/upload';

/** Content workflow: review queue, assets (image uploads), bulk question import. */
export function contentRoutes(route: Router) {
  // ---------------------------------------------------------------- review queue
  /** Questions, lessons and exam templates awaiting review or publication. */
  route.get('/admin/review-queue', { auth: 'user', permissions: [Permission.CONTENT_READ] }, () =>
    c().reviewQueue.queue(),
  );

  // ---------------------------------------------------------------- assets
  /** multipart/form-data: `file` (PNG/JPEG/WebP/GIF, ≤ 5 MB) and optional `alt`. */
  route.post(
    '/admin/assets',
    { auth: 'user', permissions: [Permission.CONTENT_WRITE], raw: true },
    async ({ principal, req }) => {
      const { file, body } = await readImageUpload(req);
      return c().assets.upload(principal, file, body.alt);
    },
  );
  route.get(
    '/admin/assets',
    { auth: 'user', permissions: [Permission.CONTENT_READ], query: paginationQuerySchema },
    ({ query }) => c().assets.list(query),
  );

  // ---------------------------------------------------------------- imports
  /** Validates (dryRun) or imports a CSV/JSON question file. See QuestionImportService for the format. */
  route.post(
    '/admin/imports/questions',
    {
      auth: 'user',
      permissions: [Permission.CONTENT_WRITE],
      body: questionImportSchema,
      rateLimit: { key: 'content.import-questions', limit: 20, windowSec: 60 },
      status: 200,
    },
    ({ principal, body }) => c().questionImport.import(principal, body),
  );
  route.get('/admin/imports', { auth: 'user', permissions: [Permission.CONTENT_READ] }, () =>
    c().questionImport.list(),
  );
}
