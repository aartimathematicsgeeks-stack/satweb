/**
 * Pure option filtering for the student profile form: curricula follow the country, and target
 * examinations follow the provider's country (or international providers) and the program.
 */
import type {
  CatalogResponse,
  CountryDto,
  CurriculumDto,
  ExaminationDto,
  GradeDto,
  StudentSummary,
} from '@/shared/types';
import type { AvatarKey, PracticeLevel } from '@/shared/constants';
import { gradeName } from '@/shared/copy/grade';

export const DAILY_GOAL_OPTIONS = [10, 15, 20, 30, 45] as const;

export function curriculaFor(
  catalog: CatalogResponse,
  countryId: string | null | undefined,
): CurriculumDto[] {
  if (!countryId) return [];
  return catalog.curricula.filter((c) => c.countryId === countryId);
}

export function examinationsFor(
  catalog: CatalogResponse,
  countryId: string | null | undefined,
  gradeId: string | null | undefined,
): ExaminationDto[] {
  if (!countryId || !gradeId) return [];
  const providerIds = new Set(
    catalog.providers
      .filter((p) => p.countryId === null || p.countryId === countryId)
      .map((p) => p.id),
  );
  return catalog.examinations.filter(
    (e) =>
      providerIds.has(e.providerId) && (e.gradeIds.length === 0 || e.gradeIds.includes(gradeId)),
  );
}

export function gradeOptionLabel(grade: GradeDto, country: CountryDto | undefined): string {
  return gradeName(grade.level, country?.gradeLabel);
}

/** Keeps dependent selections valid after the country or program changes. */
export function pruneSelections(
  catalog: CatalogResponse,
  values: { countryId: string; gradeId: string; curriculumId: string; examinationIds: string[] },
): { curriculumId: string; examinationIds: string[] } {
  const curricula = curriculaFor(catalog, values.countryId);
  let curriculumId = curricula.some((c) => c.id === values.curriculumId) ? values.curriculumId : '';
  if (!curriculumId && curricula.length === 1) curriculumId = curricula[0]!.id;
  const allowed = new Set(
    examinationsFor(catalog, values.countryId, values.gradeId).map((e) => e.id),
  );
  return { curriculumId, examinationIds: values.examinationIds.filter((id) => allowed.has(id)) };
}

export interface ChildFormDefaults {
  displayName: string;
  avatar: AvatarKey;
  countryId: string;
  curriculumId: string;
  gradeId: string;
  examinationIds: string[];
  interests: string[];
  dailyGoalMinutes: number;
  aiTutorEnabled: boolean;
  lessonVideosEnabled: boolean;
  practiceLevel: PracticeLevel;
  targetScore: number | null;
  testDate: string | null;
}

/** Form defaults: from an existing student, or sensible blanks (parent's country preselected). */
export function childFormDefaults(
  catalog: CatalogResponse,
  student?: StudentSummary | null,
  parentCountryCode?: string | null,
): ChildFormDefaults {
  if (student) {
    return {
      displayName: student.displayName,
      avatar: student.avatar,
      countryId: student.country.id,
      curriculumId: student.curriculum.id,
      gradeId: student.grade.id,
      examinationIds: student.examinations.map((e) => e.id),
      interests: student.interests,
      dailyGoalMinutes: student.dailyGoalMinutes,
      aiTutorEnabled: student.aiTutorEnabled,
      lessonVideosEnabled: student.lessonVideosEnabled,
      practiceLevel: student.practiceLevel,
      targetScore: student.targetScore,
      testDate: student.testDate,
    };
  }
  const country = parentCountryCode
    ? catalog.countries.find((c) => c.code.toUpperCase() === parentCountryCode.toUpperCase())
    : catalog.countries.length === 1
      ? catalog.countries[0]
      : undefined;
  const curricula = curriculaFor(catalog, country?.id);
  return {
    displayName: '',
    avatar: 'fox',
    countryId: country?.id ?? '',
    curriculumId: curricula.length === 1 ? curricula[0]!.id : '',
    // A single program (the Digital SAT) is preselected.
    gradeId: catalog.grades.length === 1 ? catalog.grades[0]!.id : '',
    examinationIds: [],
    interests: [],
    dailyGoalMinutes: 20,
    aiTutorEnabled: false,
    lessonVideosEnabled: true,
    practiceLevel: 'STANDARD',
    targetScore: null,
    testDate: null,
  };
}
