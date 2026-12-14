import 'server-only';
import {
  createRemoteJWKSet,
  decodeJwt,
  decodeProtectedHeader,
  jwtVerify,
  SignJWT,
  type JWTPayload,
} from 'jose';
import type { AppConfig } from '../config/app-config';

const STUDENT_ISSUER = 'satprep-api';
const STUDENT_AUDIENCE = 'satprep-student';

export interface SupabaseClaims extends JWTPayload {
  sub: string;
  email?: string;
  role?: string;
  user_metadata?: { name?: string; full_name?: string };
}

export interface StudentClaims extends JWTPayload {
  sub: string;
  /** Parent user id (the parent who opened the session). */
  pid: string;
  typ: 'student';
}

/**
 * Verifies Supabase access tokens (asymmetric via JWKS, or legacy HS256 secret)
 * and issues/verifies short-lived student session tokens.
 */
export class TokenService {
  private readonly jwks;
  private readonly studentKey: Uint8Array;
  private readonly supabaseSecret: Uint8Array | null;

  constructor(private readonly config: AppConfig) {
    this.jwks = createRemoteJWKSet(new URL(`${config.supabaseIssuer}/.well-known/jwks.json`), {
      cooldownDuration: 30_000,
      cacheMaxAge: 10 * 60_000,
    });
    this.studentKey = new TextEncoder().encode(config.env.STUDENT_TOKEN_SECRET);
    this.supabaseSecret = config.env.SUPABASE_JWT_SECRET
      ? new TextEncoder().encode(config.env.SUPABASE_JWT_SECRET)
      : null;
  }

  /** Cheap pre-check so the guard can route the token to the right verifier. */
  isStudentToken(token: string): boolean {
    try {
      const payload = JSON.parse(
        Buffer.from(token.split('.')[1] ?? '', 'base64url').toString(),
      ) as JWTPayload;
      return payload.iss === STUDENT_ISSUER;
    } catch {
      return false;
    }
  }

  private readonly remoteCache = new Map<string, { claims: SupabaseClaims; until: number }>();

  /**
   * Validates a token with Supabase Auth (`GET /auth/v1/user`). Used only when the project signs
   * with the legacy HS256 secret and SUPABASE_JWT_SECRET is not configured. Results are cached for
   * up to 60 s (never beyond the token's own expiry).
   */
  private async verifyViaAuthServer(token: string): Promise<SupabaseClaims> {
    const now = Date.now();
    const hit = this.remoteCache.get(token);
    if (hit && hit.until > now) return hit.claims;
    const res = await fetch(`${this.config.supabaseIssuer}/user`, {
      headers: { apikey: this.config.env.SUPABASE_ANON_KEY, Authorization: `Bearer ${token}` },
      cache: 'no-store',
    });
    if (!res.ok) throw new Error(`Supabase rejected the token (${res.status})`);
    const user = (await res.json()) as { id?: string; email?: string };
    if (!user.id) throw new Error('Supabase returned no user for the token');
    const unverified = decodeJwt(token);
    const exp = typeof unverified.exp === 'number' ? unverified.exp * 1000 : now + 60_000;
    const claims: SupabaseClaims = { ...unverified, sub: user.id, email: user.email ?? undefined };
    if (this.remoteCache.size > 5_000) this.remoteCache.clear();
    this.remoteCache.set(token, { claims, until: Math.min(now + 60_000, exp) });
    return claims;
  }

  async verifySupabase(token: string): Promise<SupabaseClaims> {
    const { alg } = decodeProtectedHeader(token);
    const options = { issuer: this.config.supabaseIssuer, audience: 'authenticated' };
    if (alg === 'HS256') {
      // Projects still signing with the legacy shared secret: verify locally when the secret is
      // configured, otherwise ask Supabase Auth to validate the token (cached briefly).
      if (!this.supabaseSecret) return this.verifyViaAuthServer(token);
      const { payload } = await jwtVerify(token, this.supabaseSecret, {
        ...options,
        algorithms: ['HS256'],
      });
      return payload as SupabaseClaims;
    }
    const { payload } = await jwtVerify(token, this.jwks, {
      ...options,
      algorithms: ['ES256', 'RS256'],
    });
    return payload as SupabaseClaims;
  }

  async signStudent(
    studentId: string,
    parentUserId: string,
  ): Promise<{ token: string; expiresAt: Date }> {
    const ttlSec = this.config.env.STUDENT_TOKEN_TTL_MINUTES * 60;
    const expiresAt = new Date(Date.now() + ttlSec * 1000);
    const token = await new SignJWT({ pid: parentUserId, typ: 'student' })
      .setProtectedHeader({ alg: 'HS256' })
      .setSubject(studentId)
      .setIssuer(STUDENT_ISSUER)
      .setAudience(STUDENT_AUDIENCE)
      .setIssuedAt()
      .setExpirationTime(Math.floor(expiresAt.getTime() / 1000))
      .sign(this.studentKey);
    return { token, expiresAt };
  }

  async verifyStudent(token: string): Promise<StudentClaims> {
    const { payload } = await jwtVerify(token, this.studentKey, {
      issuer: STUDENT_ISSUER,
      audience: STUDENT_AUDIENCE,
      algorithms: ['HS256'],
    });
    if (payload.typ !== 'student' || typeof payload.pid !== 'string')
      throw new Error('Malformed student token');
    return payload as StudentClaims;
  }
}
