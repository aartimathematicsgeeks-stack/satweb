import { useCallback } from 'react';
import type { Permission } from '@/shared/constants';
import { useSession } from '@/store/session';

/** Returns a `can(permission)` checker for the signed-in staff user (UI hints only; the API enforces). */
export function useCan() {
  const permissions = useSession((s) => s.me?.user.permissions);
  return useCallback((p: Permission) => !!permissions?.includes(p), [permissions]);
}
