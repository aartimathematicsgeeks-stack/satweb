import 'server-only';
import { ErrorCode, RoleCode, UserStatus, type Permission } from '@/shared/constants';
import type { PrismaService } from '../db/prisma';
import { AppError, Errors } from '../http/errors';
import { createLogger } from '../lib/logger';
import type { PermissionService } from './permission.service';
import type { Principal, StudentPrincipal, UserPrincipal } from './principal';
import type { TokenService } from './token.service';

const log = createLogger('Auth');

/** Short, non-sensitive cause code for a failed token check (jose codes, Prisma codes, or a class). */
export function authFailureReason(e: unknown): string {
  if (e && typeof e === 'object') {
    const { code, claim } = e as { code?: unknown; claim?: unknown };
    if (typeof code === 'string') return typeof claim === 'string' ? `${code}:${claim}` : code;
    if (e instanceof TypeError) {
      // Runtime failures (fetch failed / Invalid URL): include the message with any URL redacted.
      const cause = (e as { cause?: { code?: unknown } }).cause?.code;
      return `TypeError:${e.message.replace(/[a-z][a-z0-9+.-]*:\/\/\S*/gi, '<url>').slice(0, 80)}${typeof cause === 'string' ? `:${cause}` : ''}`;
    }
    if (e instanceof Error) return e.name;
  }
  return 'UNKNOWN';
}

/**
 * Who may call a route (replaces the Nest decorators):
 * - `public`             — @Public(): no token needed; a valid token is still parsed (principal optional).
 * - `user`               — default: any provisioned, active parent/staff user (students → 403).
 * - `allowUnprovisioned` — @AllowUnprovisioned(): like `user`, but Supabase users without a DB row pass.
 * - `parent`             — @ParentOnly(): a user with a parent profile and the PARENT role.
 * - `student`            — @StudentOnly(): a student session token.
 * - `parentOrStudent`    — @ParentOrStudent(): either of the two above.
 */
export type AuthMode =
  'public' | 'user' | 'allowUnprovisioned' | 'parent' | 'student' | 'parentOrStudent';

export interface AuthRequirements {
  auth: AuthMode;
  /** Requires ALL listed permissions (staff routes). Only USER principals can hold permissions. */
  permissions?: readonly Permission[];
}

/**
 * Port of the global Nest AuthGuard. Authenticates every request and enforces audience/permission
 * requirements. Authorization is always server-side; hidden UI is never relied upon.
 */
export class Authenticator {
  constructor(
    private readonly tokens: TokenService,
    private readonly prisma: PrismaService,
    private readonly permissions: PermissionService,
  ) {}

  /** Bearer token from an `Authorization` header value, or null. */
  extractToken(header: string | null): string | null {
    if (!header) return null;
    const [scheme, value] = header.split(' ');
    return scheme?.toLowerCase() === 'bearer' && value ? value : null;
  }

  /**
   * Resolves and authorizes the principal for a request. Returns undefined only for `public`
   * routes called without a (valid) token. Throws AppError (401/403) otherwise.
   */
  async authorize(
    authorization: string | null,
    req: AuthRequirements,
  ): Promise<Principal | undefined> {
    const isPublic = req.auth === 'public';
    let principal: Principal | undefined;
    const token = this.extractToken(authorization);
    if (token) {
      try {
        principal = await this.authenticate(token);
      } catch (e) {
        if (!isPublic) {
          if (e instanceof AppError) throw e;
          // Keep the cause visible: token problems and infrastructure failures (JWKS fetch,
          // database) otherwise all look like an expired session.
          const reason = authFailureReason(e);
          log.warn(`Authentication failed (${reason}): ${e instanceof Error ? e.message : e}`);
          throw new AppError(
            401,
            ErrorCode.UNAUTHENTICATED,
            'Your session has expired. Please sign in again.',
            { reason },
          );
        }
      }
    }
    if (isPublic) return principal;
    if (!principal) throw Errors.unauthenticated();

    if (principal.type === 'USER') {
      if (principal.status === UserStatus.SUSPENDED || principal.status === UserStatus.DELETED)
        throw Errors.forbidden('This account is not active');
      if (!principal.provisioned && req.auth !== 'allowUnprovisioned')
        throw Errors.onboardingRequired();
    }

    this.checkAudience(req.auth, principal);

    const required = req.permissions;
    if (required?.length) {
      if (principal.type !== 'USER' || !required.every((p) => principal.permissions.has(p)))
        throw Errors.forbidden();
    }

    // The former @CurrentUser()/@CurrentStudent() param decorators.
    if ((req.auth === 'user' || req.auth === 'allowUnprovisioned') && principal.type !== 'USER')
      throw Errors.forbidden();
    return principal;
  }

  private checkAudience(auth: AuthMode, p: Principal) {
    if (auth !== 'parent' && auth !== 'student' && auth !== 'parentOrStudent') return;
    const isParent =
      p.type === 'USER' && p.parentProfileId !== null && p.roles.includes(RoleCode.PARENT);
    const ok =
      (auth === 'parent' && isParent) ||
      (auth === 'student' && p.type === 'STUDENT') ||
      (auth === 'parentOrStudent' && (isParent || p.type === 'STUDENT'));
    if (!ok) {
      if (auth === 'parent' && p.type === 'USER' && p.parentProfileId === null)
        throw Errors.onboardingRequired();
      throw Errors.forbidden();
    }
  }

  private async authenticate(token: string): Promise<Principal> {
    if (this.tokens.isStudentToken(token)) return this.authenticateStudent(token);
    const claims = await this.tokens.verifySupabase(token);
    const user = await this.prisma.user.findUnique({
      where: { id: claims.sub },
      include: { roles: { include: { role: true } }, parentProfile: { select: { id: true } } },
    });
    if (!user) {
      const principal: UserPrincipal = {
        type: 'USER',
        userId: claims.sub,
        email: (claims.email ?? '').toLowerCase(),
        roles: [],
        permissions: new Set(),
        status: UserStatus.ACTIVE,
        parentProfileId: null,
        provisioned: false,
      };
      return principal;
    }
    const roles = user.roles.map((r) => r.role.code as RoleCode);
    return {
      type: 'USER',
      userId: user.id,
      email: user.email,
      roles,
      permissions: await this.permissions.permissionsFor(roles),
      status: user.status as UserStatus,
      parentProfileId: user.parentProfile?.id ?? null,
      provisioned: true,
    };
  }

  private async authenticateStudent(token: string): Promise<StudentPrincipal> {
    const claims = await this.tokens.verifyStudent(token);
    // Re-check on every request: the profile may have been deleted or the parent suspended.
    const link = await this.prisma.parentStudentRelationship.findFirst({
      where: {
        studentProfileId: claims.sub,
        student: { deletedAt: null },
        parent: { userId: claims.pid, user: { status: UserStatus.ACTIVE } },
      },
      select: { studentProfileId: true },
    });
    if (!link) throw Errors.unauthenticated('This learning profile is no longer available');
    return {
      type: 'STUDENT',
      studentId: claims.sub,
      parentUserId: claims.pid,
    };
  }
}
