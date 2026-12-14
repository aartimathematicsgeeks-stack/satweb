import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { resetEnvCache } from '@/server/config/env';
import { runCron } from '@/server/cron';

describe('runCron', () => {
  beforeEach(() => {
    vi.stubEnv('DATABASE_URL', 'postgresql://x:y@localhost:5432/db');
    vi.stubEnv('SUPABASE_URL', 'http://127.0.0.1:54321');
    vi.stubEnv('STUDENT_TOKEN_SECRET', 'x'.repeat(40));
    vi.stubEnv('CRON_SECRET', 'cron-secret-value');
    vi.stubEnv('LOG_LEVEL', 'silent');
    resetEnvCache();
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    resetEnvCache();
  });

  const req = (authorization?: string) =>
    new Request('http://localhost/api/cron/job', {
      headers: authorization ? { authorization } : {},
    });

  it('requires the CRON_SECRET bearer token', async () => {
    const run = vi.fn(async () => 1);
    expect((await runCron(req(), 'job', run)).status).toBe(401);
    expect((await runCron(req('Bearer wrong'), 'job', run)).status).toBe(401);
    expect(run).not.toHaveBeenCalled();
    const ok = await runCron(req('Bearer cron-secret-value'), 'job', run);
    expect(ok.status).toBe(200);
    expect(await ok.json()).toMatchObject({ ok: true, job: 'job', result: 1 });
  });

  it('refuses every call when CRON_SECRET is not configured', async () => {
    vi.stubEnv('CRON_SECRET', '');
    resetEnvCache();
    expect((await runCron(req('Bearer '), 'job', async () => 1)).status).toBe(401);
  });
});
