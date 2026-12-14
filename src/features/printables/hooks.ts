'use client';

import { useQuery } from '@tanstack/react-query';
import type { ExamPaperQuery, WorksheetQueryInput } from '@/shared/validation';
import { api, studentApi } from '@/lib/api';

/**
 * A printable is regenerated on every request without a seed, so never refetch one
 * underneath the reader (the paper on screen must be the paper that gets printed).
 */
const PAPER_OPTIONS = {
  staleTime: Infinity,
  refetchOnMount: false,
  refetchOnReconnect: false,
  refetchOnWindowFocus: false,
} as const;

export const printableKeys = {
  studentPaper: (templateId: string, q: ExamPaperQuery) =>
    ['student', 'printables', 'paper', templateId, q.seed ?? null] as const,
  studentWorksheet: (q: WorksheetQueryInput | null) =>
    ['student', 'printables', 'worksheet', q] as const,
  childCatalogue: (childId: string) => ['parent', 'children', childId, 'printables'] as const,
  childPaper: (childId: string, templateId: string, q: ExamPaperQuery) =>
    ['parent', 'children', childId, 'printables', 'paper', templateId, q.seed ?? null] as const,
  childWorksheet: (childId: string, q: WorksheetQueryInput | null) =>
    ['parent', 'children', childId, 'printables', 'worksheet', q] as const,
};

export function useStudentExamPaper(templateId: string, q: ExamPaperQuery) {
  return useQuery({
    queryKey: printableKeys.studentPaper(templateId, q),
    queryFn: () => studentApi.exams.paper(templateId, q),
    enabled: !!templateId,
    ...PAPER_OPTIONS,
  });
}

export function useStudentWorksheet(q: WorksheetQueryInput | null) {
  return useQuery({
    queryKey: printableKeys.studentWorksheet(q),
    queryFn: () => studentApi.learn.worksheet(q as WorksheetQueryInput),
    enabled: !!q,
    ...PAPER_OPTIONS,
  });
}

export function useChildPrintables(childId: string) {
  return useQuery({
    queryKey: printableKeys.childCatalogue(childId),
    queryFn: () => api.students.printables(childId),
    enabled: !!childId,
    // The free plan's "worksheets left today" changes after each download: always refetch.
    refetchOnMount: 'always',
  });
}

export function useChildExamPaper(childId: string, templateId: string, q: ExamPaperQuery) {
  return useQuery({
    queryKey: printableKeys.childPaper(childId, templateId, q),
    queryFn: () => api.students.examPaper(childId, templateId, q),
    enabled: !!childId && !!templateId,
    ...PAPER_OPTIONS,
  });
}

export function useChildWorksheet(childId: string, q: WorksheetQueryInput | null) {
  return useQuery({
    queryKey: printableKeys.childWorksheet(childId, q),
    queryFn: () => api.students.worksheet(childId, q as WorksheetQueryInput),
    enabled: !!childId && !!q,
    ...PAPER_OPTIONS,
  });
}
