import type { Permission, RoleCode, UserStatus } from '@/shared/constants';

/** A parent or staff member authenticated through Supabase. */
export interface UserPrincipal {
  type: 'USER';
  userId: string;
  email: string;
  roles: RoleCode[];
  permissions: ReadonlySet<Permission>;
  status: UserStatus;
  /** Null until parent onboarding (profile + consents) is complete. */
  parentProfileId: string | null;
  /** False when the Supabase user has no row in our users table yet. */
  provisioned: boolean;
}

/** A student using a session a parent opened on their device (POST /auth/student-session). */
export interface StudentPrincipal {
  type: 'STUDENT';
  studentId: string;
  parentUserId: string;
}

export type Principal = UserPrincipal | StudentPrincipal;

export function isUser(p: Principal | undefined): p is UserPrincipal {
  return p?.type === 'USER';
}
export function isStudent(p: Principal | undefined): p is StudentPrincipal {
  return p?.type === 'STUDENT';
}
