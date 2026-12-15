'use client';

import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type { StaffActivityQuery, StaffStudentListQuery } from '@/shared/validation';
import { api } from '@/lib/api';

/** Admin → Students (read-only staff view of every child). */
export const staffStudentKeys = {
  all: ['staff', 'students'] as const,
  list: (q: Partial<StaffStudentListQuery>) => ['staff', 'students', 'list', q] as const,
  detail: (id: string) => ['staff', 'students', id, 'detail'] as const,
  calendar: (id: string, month: string) => ['staff', 'students', id, 'calendar', month] as const,
  activities: (id: string, q: Partial<StaffActivityQuery>) =>
    ['staff', 'students', id, 'activities', q] as const,
};

export function useStaffStudents(query: Partial<StaffStudentListQuery>) {
  return useQuery({
    queryKey: staffStudentKeys.list(query),
    queryFn: () => api.staffStudents.list(query),
    placeholderData: keepPreviousData,
  });
}

export function useStaffStudent(id: string) {
  return useQuery({
    queryKey: staffStudentKeys.detail(id),
    queryFn: () => api.staffStudents.get(id),
  });
}

export function useStaffCalendar(id: string, month: string | null) {
  return useQuery({
    queryKey: staffStudentKeys.calendar(id, month ?? ''),
    queryFn: () => api.staffStudents.calendar(id, month!),
    enabled: !!month,
    placeholderData: keepPreviousData,
  });
}

export function useStaffActivities(id: string, query: Partial<StaffActivityQuery>, enabled = true) {
  return useQuery({
    queryKey: staffStudentKeys.activities(id, query),
    queryFn: () => api.staffStudents.activities(id, query),
    placeholderData: keepPreviousData,
    enabled,
  });
}
