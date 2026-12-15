'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { ApiClient } from '@/shared/api-client';
import { api } from '@/lib/api';

type StudentReads = ReturnType<ApiClient['studentReads']>;

/**
 * Where a child's reports come from. Parents read their own children (/students); staff with
 * students.view_all read any child (/admin/students) through the same screens, read-only.
 */
export interface StudentScope {
  reads: StudentReads;
  /** Staff view: no parent actions (edit, open learning profile, practice level). */
  staff: boolean;
  /** Link to a child's page in this area. */
  childHref: (id: string) => string;
}

// `reads` is a getter so the API client is only touched when a report is fetched.
const PARENT_SCOPE: StudentScope = {
  get reads() {
    return api.students;
  },
  staff: false,
  childHref: (id) => `/parent/children/${id}`,
};

export const STAFF_SCOPE: StudentScope = {
  get reads() {
    return api.staffStudents;
  },
  staff: true,
  childHref: (id) => `/admin/students/${id}`,
};

const Ctx = createContext<StudentScope>(PARENT_SCOPE);

export function StudentScopeProvider({
  scope,
  children,
}: {
  scope: StudentScope;
  children: ReactNode;
}) {
  return <Ctx.Provider value={scope}>{children}</Ctx.Provider>;
}

export function useStudentScope(): StudentScope {
  return useContext(Ctx);
}
