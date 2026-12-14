import type { z } from 'zod';
import { Permission } from '@/shared/constants';
import {
  chapterInputSchema,
  conceptInputSchema,
  countryInputSchema,
  curriculumInputSchema,
  examinationInputSchema,
  examinationProviderInputSchema,
  gradeInputSchema,
  subjectInputSchema,
  syllabusVersionInputSchema,
  topicInputSchema,
} from '@/shared/validation';
import type { UserPrincipal } from '@/server/auth/principal';
import { c } from '@/server/container';
import type { Router } from '@/server/http/router';
import { patchOf } from '@/server/http/validation';
import type { AcademicsAdminService } from './academics-admin.service';
import { academicListQuery, type AcademicListQueryParsed } from './list-query';

/** The five admin operations every academic resource exposes. */
interface CrudHandlers<S extends z.ZodObject> {
  list(svc: AcademicsAdminService, q: AcademicListQueryParsed): Promise<unknown>;
  get(svc: AcademicsAdminService, id: string): Promise<unknown>;
  create(svc: AcademicsAdminService, p: UserPrincipal, input: z.output<S>): Promise<unknown>;
  update(
    svc: AcademicsAdminService,
    p: UserPrincipal,
    id: string,
    input: Partial<z.output<S>>,
  ): Promise<unknown>;
  remove(svc: AcademicsAdminService, p: UserPrincipal, id: string): Promise<void>;
}

/**
 * `GET|POST /admin/<resource>`, `GET|PATCH|DELETE /admin/<resource>/:id`.
 * Reads need `content.read`, writes `academics.manage`. DELETE answers 204.
 */
function crud<S extends z.ZodObject>(
  route: Router,
  resource: string,
  schema: S,
  h: CrudHandlers<S>,
) {
  const base = `/admin/${resource}`;
  const read = { auth: 'user', permissions: [Permission.CONTENT_READ] } as const;
  const write = { auth: 'user', permissions: [Permission.ACADEMICS_MANAGE] } as const;

  route.get(base, { ...read, query: academicListQuery }, ({ query }) =>
    h.list(c().academicsAdmin, query),
  );
  route.get(`${base}/:id`, { ...read, params: { id: 'uuid' } }, ({ params }) =>
    h.get(c().academicsAdmin, params.id),
  );
  route.post(base, { ...write, body: schema }, ({ principal, body }) =>
    // `body` is z.output<S>; TS cannot resolve the conditional body type for a generic S.
    h.create(c().academicsAdmin, principal, body as z.output<S>),
  );
  route.patch(
    `${base}/:id`,
    { ...write, params: { id: 'uuid' }, body: patchOf(schema) },
    ({ principal, params, body }) => h.update(c().academicsAdmin, principal, params.id, body),
  );
  route.delete(
    `${base}/:id`,
    { ...write, params: { id: 'uuid' }, status: 204 },
    ({ principal, params }) => h.remove(c().academicsAdmin, principal, params.id),
  );
}

/** Academic hierarchy: public catalog + admin CRUD. */
export function academicsRoutes(route: Router) {
  /** Active countries, curricula, providers, examinations, grades and subjects. */
  route.get('/academics/catalog', { auth: 'public' }, () => c().catalog.get());

  crud(route, 'countries', countryInputSchema, {
    list: (s, q) => s.listCountries(q),
    get: (s, id) => s.getCountry(id),
    create: (s, p, b) => s.createCountry(p, b),
    update: (s, p, id, b) => s.updateCountry(p, id, b),
    remove: (s, p, id) => s.removeCountry(p, id),
  });
  crud(route, 'curricula', curriculumInputSchema, {
    list: (s, q) => s.listCurricula(q),
    get: (s, id) => s.getCurriculum(id),
    create: (s, p, b) => s.createCurriculum(p, b),
    update: (s, p, id, b) => s.updateCurriculum(p, id, b),
    remove: (s, p, id) => s.removeCurriculum(p, id),
  });
  crud(route, 'examination-providers', examinationProviderInputSchema, {
    list: (s, q) => s.listProviders(q),
    get: (s, id) => s.getProvider(id),
    create: (s, p, b) => s.createProvider(p, b),
    update: (s, p, id, b) => s.updateProvider(p, id, b),
    remove: (s, p, id) => s.removeProvider(p, id),
  });
  crud(route, 'examinations', examinationInputSchema, {
    list: (s, q) => s.listExaminations(q),
    get: (s, id) => s.getExamination(id),
    create: (s, p, b) => s.createExamination(p, b),
    update: (s, p, id, b) => s.updateExamination(p, id, b),
    remove: (s, p, id) => s.removeExamination(p, id),
  });
  crud(route, 'grades', gradeInputSchema, {
    list: (s, q) => s.listGrades(q),
    get: (s, id) => s.getGrade(id),
    create: (s, p, b) => s.createGrade(p, b),
    update: (s, p, id, b) => s.updateGrade(p, id, b),
    remove: (s, p, id) => s.removeGrade(p, id),
  });
  crud(route, 'subjects', subjectInputSchema, {
    list: (s, q) => s.listSubjects(q),
    get: (s, id) => s.getSubject(id),
    create: (s, p, b) => s.createSubject(p, b),
    update: (s, p, id, b) => s.updateSubject(p, id, b),
    remove: (s, p, id) => s.removeSubject(p, id),
  });
  crud(route, 'syllabus-versions', syllabusVersionInputSchema, {
    list: (s, q) => s.listSyllabi(q),
    get: (s, id) => s.getSyllabus(id),
    create: (s, p, b) => s.createSyllabus(p, b),
    update: (s, p, id, b) => s.updateSyllabus(p, id, b),
    remove: (s, p, id) => s.removeSyllabus(p, id),
  });
  crud(route, 'chapters', chapterInputSchema, {
    list: (s, q) => s.listChapters(q),
    get: (s, id) => s.getChapter(id),
    create: (s, p, b) => s.createChapter(p, b),
    update: (s, p, id, b) => s.updateChapter(p, id, b),
    remove: (s, p, id) => s.removeChapter(p, id),
  });
  crud(route, 'topics', topicInputSchema, {
    list: (s, q) => s.listTopics(q),
    get: (s, id) => s.getTopic(id),
    create: (s, p, b) => s.createTopic(p, b),
    update: (s, p, id, b) => s.updateTopic(p, id, b),
    remove: (s, p, id) => s.removeTopic(p, id),
  });
  crud(route, 'concepts', conceptInputSchema, {
    list: (s, q) => s.listConcepts(q),
    get: (s, id) => s.getConcept(id),
    create: (s, p, b) => s.createConcept(p, b),
    update: (s, p, id, b) => s.updateConcept(p, id, b),
    remove: (s, p, id) => s.removeConcept(p, id),
  });
}
