import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type * as T from '@/shared/types';
import type * as V from '@/shared/validation';
import { api } from '@/lib/api';
import { adminKeys } from './keys';

/** Academic resources exposed by the generic admin CRUD endpoints. */
export interface AcademicResources {
  countries: { dto: T.CountryDto; input: V.CountryInput };
  curricula: { dto: T.CurriculumDto; input: V.CurriculumInput };
  providers: { dto: T.ExaminationProviderDto; input: V.ExaminationProviderInput };
  examinations: { dto: T.ExaminationDto; input: V.ExaminationInput };
  grades: { dto: T.GradeDto; input: V.GradeInput };
  subjects: { dto: T.SubjectDto; input: V.SubjectInput };
  syllabusVersions: { dto: T.SyllabusVersionDto; input: V.SyllabusVersionInput };
  chapters: { dto: T.ChapterDto; input: V.ChapterInput };
  topics: { dto: T.TopicDto; input: V.TopicInput };
  concepts: { dto: T.ConceptDto; input: V.ConceptInput };
}
export type AcademicResource = keyof AcademicResources;
export type AcademicQuery = Partial<V.AcademicListQuery>;

function client<R extends AcademicResource>(resource: R) {
  return api.admin[resource] as unknown as {
    list: (q?: AcademicQuery) => Promise<T.Paginated<AcademicResources[R]['dto']>>;
    get: (id: string) => Promise<AcademicResources[R]['dto']>;
    create: (body: AcademicResources[R]['input']) => Promise<AcademicResources[R]['dto']>;
    update: (
      id: string,
      body: Partial<AcademicResources[R]['input']>,
    ) => Promise<AcademicResources[R]['dto']>;
    remove: (id: string) => Promise<void>;
  };
}

/** Paginated list of an academic resource. Pass `enabled: false` until parent filters are chosen. */
export function useAcademicList<R extends AcademicResource>(
  resource: R,
  query: AcademicQuery = {},
  enabled = true,
) {
  return useQuery({
    queryKey: adminKeys.academicList(resource, query),
    queryFn: () => client(resource).list(query),
    enabled,
    placeholderData: keepPreviousData,
    staleTime: 60_000,
  });
}

/** Convenience: all items (up to 100) for pickers and lookups. */
export function useAcademicOptions<R extends AcademicResource>(
  resource: R,
  query: AcademicQuery = {},
  enabled = true,
) {
  const q = useAcademicList(resource, { pageSize: 100, includeInactive: true, ...query }, enabled);
  return { ...q, items: (q.data?.items ?? []) as AcademicResources[R]['dto'][] };
}

export function useAcademicItem<R extends AcademicResource>(
  resource: R,
  id: string | null | undefined,
) {
  return useQuery({
    queryKey: adminKeys.academicItem(resource, id ?? ''),
    queryFn: () => client(resource).get(id as string),
    enabled: !!id,
    staleTime: 60_000,
  });
}

export function useAcademicMutations<R extends AcademicResource>(resource: R) {
  const qc = useQueryClient();
  const invalidate = () =>
    Promise.all([
      qc.invalidateQueries({ queryKey: adminKeys.academic(resource) }),
      qc.invalidateQueries({ queryKey: adminKeys.catalog() }),
    ]);
  const create = useMutation({
    mutationFn: (body: AcademicResources[R]['input']) => client(resource).create(body),
    onSuccess: invalidate,
  });
  const update = useMutation({
    mutationFn: ({ id, body }: { id: string; body: Partial<AcademicResources[R]['input']> }) =>
      client(resource).update(id, body),
    onSuccess: invalidate,
  });
  const remove = useMutation({
    mutationFn: (id: string) => client(resource).remove(id),
    onSuccess: invalidate,
  });
  return { create, update, remove };
}

/** Public catalog (countries, curricula, providers, examinations, grades, subjects). */
export function useCatalog() {
  return useQuery({
    queryKey: adminKeys.catalog(),
    queryFn: () => api.public.catalog(),
    staleTime: 5 * 60_000,
  });
}
