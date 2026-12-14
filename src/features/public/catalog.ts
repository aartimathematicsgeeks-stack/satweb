/**
 * Pure helpers over the public academic catalog (no React, no I/O), shared by the
 * server-rendered marketing pages, registration and the parent billing area.
 */
import type { CatalogResponse, CountryDto } from '@/shared/types';

/** Active entries only, sorted for display. */
export function activeCatalog(c: CatalogResponse): CatalogResponse {
  return {
    countries: c.countries.filter((x) => x.isActive).sort((a, b) => a.name.localeCompare(b.name)),
    curricula: c.curricula.filter((x) => x.isActive).sort((a, b) => a.name.localeCompare(b.name)),
    providers: c.providers.filter((x) => x.isActive).sort((a, b) => a.name.localeCompare(b.name)),
    examinations: c.examinations
      .filter((x) => x.isActive)
      .sort((a, b) => a.name.localeCompare(b.name)),
    grades: c.grades.filter((x) => x.isActive).sort((a, b) => a.level - b.level),
    subjects: c.subjects.filter((x) => x.isActive).sort((a, b) => a.order - b.order),
  };
}

export function countryByCode(
  countries: CountryDto[],
  code: string | null | undefined,
): CountryDto | undefined {
  if (!code) return undefined;
  return countries.find((c) => c.code.toUpperCase() === code.toUpperCase());
}
