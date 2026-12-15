/** Queries and mutations for workflow-managed content: questions, lessons, mock tests, review queue. */
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
} from '@tanstack/react-query';
import type { ContentEntityType } from '@/shared/constants';
import type * as V from '@/shared/validation';
import { api } from '@/lib/api';
import { adminKeys } from './keys';

function invalidateContentLists(qc: QueryClient) {
  return Promise.all([
    qc.invalidateQueries({ queryKey: adminKeys.reviewQueue() }),
    qc.invalidateQueries({ queryKey: adminKeys.stats() }),
  ]);
}

// ---------------------------------------------------------------------------- dashboard & review
export function useAdminStats(enabled = true) {
  return useQuery({ queryKey: adminKeys.stats(), queryFn: () => api.admin.stats(), enabled });
}

export function useReviewQueue(enabled = true) {
  return useQuery({
    queryKey: adminKeys.reviewQueue(),
    queryFn: () => api.admin.reviewQueue(),
    enabled,
  });
}

/** Transition any content entity (used by the review queue's inline actions). */
export function useEntityTransition() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      entityType,
      id,
      body,
    }: {
      entityType: ContentEntityType;
      id: string;
      body: V.ContentTransitionInput;
    }): Promise<{ id: string; status: string }> => {
      if (entityType === 'QUESTION') return api.admin.questions.transition(id, body);
      if (entityType === 'LESSON') return api.admin.lessons.transition(id, body);
      return api.admin.examTemplates.transition(id, body);
    },
    onSuccess: (_d, { entityType, id }) => {
      const scope =
        entityType === 'QUESTION'
          ? adminKeys.questions()
          : entityType === 'LESSON'
            ? adminKeys.lessons()
            : adminKeys.examTemplates();
      void qc.invalidateQueries({ queryKey: scope });
      void qc.invalidateQueries({ queryKey: [...scope, 'item', id] });
      return invalidateContentLists(qc);
    },
  });
}

// ---------------------------------------------------------------------------- questions
export function useQuestionList(query: Partial<V.QuestionListQuery>, enabled = true) {
  return useQuery({
    queryKey: adminKeys.questionList(query),
    queryFn: () => api.admin.questions.list(query),
    placeholderData: keepPreviousData,
    enabled,
  });
}
export function useQuestion(id: string | undefined) {
  return useQuery({
    queryKey: adminKeys.question(id ?? ''),
    queryFn: () => api.admin.questions.get(id as string),
    enabled: !!id,
  });
}
export function usePassage(id: string | null | undefined) {
  return useQuery({
    queryKey: adminKeys.passage(id ?? ''),
    queryFn: () => api.admin.passages.get(id as string),
    enabled: !!id,
  });
}
export function useCreatePassage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: V.PassageInput) => api.admin.passages.create(body),
    onSuccess: (d) => qc.setQueryData(adminKeys.passage(d.id), d),
  });
}
export function useQuestionVersions(id: string | undefined, enabled = true) {
  return useQuery({
    queryKey: adminKeys.questionVersions(id ?? ''),
    queryFn: () => api.admin.questions.versions(id as string),
    enabled: !!id && enabled,
  });
}
export function useQuestionReviews(id: string | undefined) {
  return useQuery({
    queryKey: adminKeys.questionReviews(id ?? ''),
    queryFn: () => api.admin.questions.reviews(id as string),
    enabled: !!id,
  });
}
export function useQuestionPreview(id: string | undefined, enabled: boolean) {
  return useQuery({
    queryKey: adminKeys.questionPreview(id ?? ''),
    queryFn: () => api.admin.questions.preview(id as string),
    enabled: !!id && enabled,
    staleTime: 0,
  });
}
export function useQuestionMutations() {
  const qc = useQueryClient();
  const refresh = async (id: string) => {
    await Promise.all([
      qc.invalidateQueries({ queryKey: adminKeys.questions() }),
      invalidateContentLists(qc),
    ]);
    return id;
  };
  const create = useMutation({
    mutationFn: (body: V.CreateQuestionInput) => api.admin.questions.create(body),
    onSuccess: (d) => {
      qc.setQueryData(adminKeys.question(d.id), d);
      return refresh(d.id);
    },
  });
  const update = useMutation({
    mutationFn: ({ id, body }: { id: string; body: V.UpdateQuestionInput }) =>
      api.admin.questions.update(id, body),
    onSuccess: (d) => {
      qc.setQueryData(adminKeys.question(d.id), d);
      return refresh(d.id);
    },
  });
  const transition = useMutation({
    mutationFn: ({ id, body }: { id: string; body: V.ContentTransitionInput }) =>
      api.admin.questions.transition(id, body),
    onSuccess: (d) => {
      qc.setQueryData(adminKeys.question(d.id), d);
      return refresh(d.id);
    },
  });
  return { create, update, transition };
}

// ---------------------------------------------------------------------------- lessons
export function useLessonList(query: Partial<V.LessonListQuery>) {
  return useQuery({
    queryKey: adminKeys.lessonList(query),
    queryFn: () => api.admin.lessons.list(query),
    placeholderData: keepPreviousData,
  });
}
export function useLesson(id: string | undefined) {
  return useQuery({
    queryKey: adminKeys.lesson(id ?? ''),
    queryFn: () => api.admin.lessons.get(id as string),
    enabled: !!id,
  });
}
export function useLessonReviews(id: string | undefined) {
  return useQuery({
    queryKey: adminKeys.lessonReviews(id ?? ''),
    queryFn: () => api.admin.lessons.reviews(id as string),
    enabled: !!id,
  });
}
export function useLessonPreview(id: string | undefined, enabled: boolean) {
  return useQuery({
    queryKey: adminKeys.lessonPreview(id ?? ''),
    queryFn: () => api.admin.lessons.preview(id as string),
    enabled: !!id && enabled,
    staleTime: 0,
  });
}
export function useLessonMutations() {
  const qc = useQueryClient();
  const after = async (id: string) => {
    await Promise.all([
      qc.invalidateQueries({ queryKey: adminKeys.lessons() }),
      invalidateContentLists(qc),
    ]);
    return id;
  };
  const create = useMutation({
    mutationFn: (body: V.LessonInput) => api.admin.lessons.create(body),
    onSuccess: (d) => {
      qc.setQueryData(adminKeys.lesson(d.id), d);
      return after(d.id);
    },
  });
  const update = useMutation({
    mutationFn: ({ id, body }: { id: string; body: Partial<V.LessonInput> }) =>
      api.admin.lessons.update(id, body),
    onSuccess: (d) => {
      qc.setQueryData(adminKeys.lesson(d.id), d);
      return after(d.id);
    },
  });
  const replaceSections = useMutation({
    mutationFn: ({ id, body }: { id: string; body: V.LessonSectionsInput }) =>
      api.admin.lessons.replaceSections(id, body),
    onSuccess: (d) => {
      qc.setQueryData(adminKeys.lesson(d.id), d);
      return after(d.id);
    },
  });
  const transition = useMutation({
    mutationFn: ({ id, body }: { id: string; body: V.ContentTransitionInput }) =>
      api.admin.lessons.transition(id, body),
    onSuccess: (d) => {
      qc.setQueryData(adminKeys.lesson(d.id), d);
      return after(d.id);
    },
  });
  const remove = useMutation({
    mutationFn: (id: string) => api.admin.lessons.remove(id),
    onSuccess: (_d, id) => {
      qc.removeQueries({ queryKey: adminKeys.lesson(id) });
      return after(id);
    },
  });
  return { create, update, replaceSections, transition, remove };
}

// ---------------------------------------------------------------------------- exam templates
export function useExamTemplateList(
  query: Partial<V.PaginationQuery> & { status?: string; gradeId?: string },
) {
  return useQuery({
    queryKey: adminKeys.examTemplateList(query),
    queryFn: () => api.admin.examTemplates.list(query),
    placeholderData: keepPreviousData,
  });
}
export function useExamTemplate(id: string | undefined) {
  return useQuery({
    queryKey: adminKeys.examTemplate(id ?? ''),
    queryFn: () => api.admin.examTemplates.get(id as string),
    enabled: !!id,
  });
}
export function useExamTemplatePreview(id: string | undefined) {
  return useQuery({
    queryKey: adminKeys.examTemplatePreview(id ?? ''),
    queryFn: () => api.admin.examTemplates.preview(id as string),
    enabled: !!id,
    staleTime: 0,
  });
}
export function useExamTemplateMutations() {
  const qc = useQueryClient();
  const after = async (id: string) => {
    await Promise.all([
      qc.invalidateQueries({ queryKey: adminKeys.examTemplates() }),
      invalidateContentLists(qc),
    ]);
    return id;
  };
  const create = useMutation({
    mutationFn: (body: V.ExamTemplateInput) => api.admin.examTemplates.create(body),
    onSuccess: (d) => {
      qc.setQueryData(adminKeys.examTemplate(d.id), d);
      return after(d.id);
    },
  });
  const update = useMutation({
    mutationFn: ({ id, body }: { id: string; body: Partial<V.ExamTemplateInput> }) =>
      api.admin.examTemplates.update(id, body),
    onSuccess: (d) => {
      qc.setQueryData(adminKeys.examTemplate(d.id), d);
      return after(d.id);
    },
  });
  const replaceStructure = useMutation({
    mutationFn: ({ id, body }: { id: string; body: V.ExamStructureInput }) =>
      api.admin.examTemplates.replaceStructure(id, body),
    onSuccess: (d) => {
      qc.setQueryData(adminKeys.examTemplate(d.id), d);
      return after(d.id);
    },
  });
  const transition = useMutation({
    mutationFn: ({ id, body }: { id: string; body: V.ContentTransitionInput }) =>
      api.admin.examTemplates.transition(id, body),
    onSuccess: (d) => {
      qc.setQueryData(adminKeys.examTemplate(d.id), d);
      return after(d.id);
    },
  });
  const remove = useMutation({
    mutationFn: (id: string) => api.admin.examTemplates.remove(id),
    onSuccess: (_d, id) => {
      qc.removeQueries({ queryKey: adminKeys.examTemplate(id) });
      return after(id);
    },
  });
  return { create, update, replaceStructure, transition, remove };
}
