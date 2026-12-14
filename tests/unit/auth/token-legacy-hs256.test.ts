import { SignJWT } from 'jose';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { TokenService } from '@/server/auth/token.service';
import { AppConfig } from '@/server/config/app-config';
import { loadEnv } from '@/server/config/env';

function config(jwtSecret: string) {
  const env = loadEnv({
    DATABASE_URL: 'postgresql://x:y@localhost:5432/db',
    SUPABASE_URL: 'https://proj.supabase.co',
    SUPABASE_ANON_KEY: 'sb_publishable_test',
    SUPABASE_JWT_SECRET: jwtSecret,
    STUDENT_TOKEN_SECRET: 's'.repeat(40),
    LOG_LEVEL: 'silent',
  } as unknown as NodeJS.ProcessEnv);
  return new AppConfig(env);
}

async function legacyToken(sub: string) {
  return new SignJWT({ email: 'parent@example.com', role: 'authenticated' })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(sub)
    .setIssuer('https://proj.supabase.co/auth/v1')
    .setAudience('authenticated')
    .setIssuedAt()
    .setExpirationTime('1h')
    .sign(new TextEncoder().encode('legacy-project-secret-not-known-to-the-app-xx'));
}

afterEach(() => vi.unstubAllGlobals());

describe('TokenService — legacy HS256 projects without SUPABASE_JWT_SECRET', () => {
  it('validates the token with Supabase Auth and caches the result', async () => {
    const fetchMock = vi.fn(
      async () =>
        new Response(JSON.stringify({ id: 'user-1', email: 'parent@example.com' }), {
          status: 200,
        }),
    );
    vi.stubGlobal('fetch', fetchMock);
    const tokens = new TokenService(config(''));
    const token = await legacyToken('user-1');

    const claims = await tokens.verifySupabase(token);
    expect(claims.sub).toBe('user-1');
    expect(claims.email).toBe('parent@example.com');
    expect(fetchMock).toHaveBeenCalledWith(
      'https://proj.supabase.co/auth/v1/user',
      expect.objectContaining({
        headers: { apikey: 'sb_publishable_test', Authorization: `Bearer ${token}` },
      }),
    );
    await tokens.verifySupabase(token);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('rejects tokens Supabase does not accept', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response('{"msg":"invalid JWT"}', { status: 401 })),
    );
    const tokens = new TokenService(config(''));
    await expect(tokens.verifySupabase(await legacyToken('user-2'))).rejects.toThrow(/rejected/);
  });
});
