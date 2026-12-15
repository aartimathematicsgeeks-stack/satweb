'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { AssignmentListQuery, CreateAssignmentInput } from '@/shared/validation';
import { api, studentApi } from '@/lib/api';
import { timed } from '@/features/exams/hooks';
import { forgetKey, getOrCreateKey } from '@/features/exams/keys';
import { isTransient } from '@/features/student/errors';
import { studentKeys } from '@/features/student/query-keys';

export const assignmentKeys = {
  // The student's own: under 'student' so switching profiles clears them.
  mine: () => [...studentKeys.all, 'assignments'] as const,
  mineOne: (id: string) => [...studentKeys.all, 'assignments', id] as const,
  child: (childId: string) => ['children', childId, 'assignments'] as const,
  childOne: (childId: string, id: string) => ['children', childId, 'assignments', id] as const,
  staff: ['staff', 'assignments'] as const,
  staffList: (q: Partial<AssignmentListQuery>) => ['staff', 'assignments', 'list', q] as const,
  staffOne: (id: string) => ['staff', 'assignments', id] as const,
  staffPaper: (id: string) => ['staff', 'assignments', id, 'paper'] as const,
  options: () => ['staff', 'assignments', 'options'] as const,
  staffStudent: (studentId: string) => ['staff', 'students', studentId, 'assignments'] as const,
};

// ---------------------------------------------------------------- student
export function useMyAssignments() {
  return useQuery({
    queryKey: assignmentKeys.mine(),
    queryFn: () => studentApi.assignments.list(),
  });
}

export function useMyAssignment(id: string) {
  return useQuery({
    queryKey: assignmentKeys.mineOne(id),
    queryFn: () => studentApi.assignments.get(id),
  });
}

/**
 * Starts (or resumes) the student's attempt. The idempotency key survives a refresh mid-request,
 * so a double click never makes two attempts (the server also allows only one per assignment).
 */
export function useStartAssignment(studentId: string | undefined) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (assignmentId: string) => {
      if (!studentId) throw new Error('No learning profile is open.');
      const name = `oa.assignment.startKey.v1.${studentId}.${assignmentId}`;
      const idempotencyKey = getOrCreateKey(name);
      try {
        const state = await studentApi.assignments.start(assignmentId, { idempotencyKey });
        forgetKey(name);
        return timed(state);
      } catch (e) {
        if (!isTransient(e)) forgetKey(name);
        throw e;
      }
    },
    onSuccess: (t) => {
      qc.setQueryData(studentKeys.attempt(t.state.id), t);
      void qc.invalidateQueries({ queryKey: assignmentKeys.mine() });
    },
  });
}

// ---------------------------------------------------------------- parent
export function useChildAssignments(childId: string) {
  return useQuery({
    queryKey: assignmentKeys.child(childId),
    queryFn: () => api.students.assignments(childId),
  });
}

export function useChildAssignment(childId: string, id: string) {
  return useQuery({
    queryKey: assignmentKeys.childOne(childId, id),
    queryFn: () => api.students.assignment(childId, id),
  });
}

// ---------------------------------------------------------------- staff
export function useStaffStudentAssignments(studentId: string) {
  return useQuery({
    queryKey: assignmentKeys.staffStudent(studentId),
    queryFn: () => api.staffStudents.assignments(studentId),
  });
}

export function useTeacherAssignments(q: Partial<AssignmentListQuery>) {
  return useQuery({
    queryKey: assignmentKeys.staffList(q),
    queryFn: () => api.teacherAssignments.list(q),
  });
}

export function useTeacherAssignment(id: string) {
  return useQuery({
    queryKey: assignmentKeys.staffOne(id),
    queryFn: () => api.teacherAssignments.get(id),
  });
}

export function useAssignmentOptions() {
  return useQuery({
    queryKey: assignmentKeys.options(),
    queryFn: () => api.teacherAssignments.options(),
    staleTime: 60_000,
  });
}

export function useAssignmentPaper(id: string) {
  return useQuery({
    queryKey: assignmentKeys.staffPaper(id),
    queryFn: () => api.teacherAssignments.paper(id),
  });
}

export function useCreateAssignment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: CreateAssignmentInput) => api.teacherAssignments.create(body),
    onSuccess: (a) => {
      qc.setQueryData(assignmentKeys.staffOne(a.id), a);
      void qc.invalidateQueries({ queryKey: assignmentKeys.staff });
    },
  });
}

export function useCancelAssignment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.teacherAssignments.cancel(id),
    onSuccess: (a) => {
      qc.setQueryData(assignmentKeys.staffOne(a.id), a);
      void qc.invalidateQueries({ queryKey: assignmentKeys.staff });
    },
  });
}
