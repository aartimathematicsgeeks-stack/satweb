'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { AnswerRevealDto, LessonDetailDto } from '@/shared/types';
import type { QuestionResponse } from '@/shared/validation';
import { studentApi } from '@/lib/api';
import { studentKeys } from '@/features/student/query-keys';

export function useDashboard() {
  return useQuery({
    queryKey: studentKeys.dashboard(),
    queryFn: () => studentApi.learn.dashboard(),
  });
}

export function useSubjects() {
  return useQuery({ queryKey: studentKeys.subjects(), queryFn: () => studentApi.learn.subjects() });
}

export function useChapters(subjectId: string) {
  return useQuery({
    queryKey: studentKeys.chapters(subjectId),
    queryFn: () => studentApi.learn.chapters(subjectId),
    enabled: !!subjectId,
  });
}

export function useChapter(chapterId: string) {
  return useQuery({
    queryKey: studentKeys.chapter(chapterId),
    queryFn: () => studentApi.learn.chapter(chapterId),
    enabled: !!chapterId,
  });
}

export function useLesson(lessonId: string) {
  // The player keeps its own step state; don't refetch underneath it.
  return useQuery({
    queryKey: studentKeys.lesson(lessonId),
    queryFn: () => studentApi.learn.lesson(lessonId),
    enabled: !!lessonId,
    staleTime: Infinity,
  });
}

/** Records a completed section. Updates the cached lesson progress and refreshes summaries. */
export function useCompleteSection(lessonId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (v: { sectionId: string; timeSpentSec: number }) =>
      studentApi.learn.completeSection(lessonId, v),
    onSuccess: (res) => {
      qc.setQueryData<LessonDetailDto>(studentKeys.lesson(lessonId), (old) =>
        old
          ? {
              ...old,
              progress: { completedSectionIds: res.completedSectionIds, status: res.status },
            }
          : old,
      );
      void qc.invalidateQueries({ queryKey: studentKeys.dashboard() });
      void qc.invalidateQueries({ queryKey: studentKeys.progress() });
      void qc.invalidateQueries({ queryKey: studentKeys.achievements() });
      void qc.invalidateQueries({
        queryKey: studentKeys.learn(),
        predicate: (q) => q.queryKey[2] !== 'lesson',
      });
    },
  });
}

/** Server-checked knowledge check used by `LessonBlocks`. */
export function knowledgeChecker(lessonId: string) {
  return (questionId: string, response: QuestionResponse): Promise<AnswerRevealDto> =>
    studentApi.learn.checkKnowledge(lessonId, { questionId, response });
}
