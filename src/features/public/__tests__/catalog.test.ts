import { describe, expect, it } from 'vitest';
import type { CatalogResponse, CountryDto } from '@/shared/types';
import { activeCatalog, countryByCode } from '../catalog';

const country = (code: string, name: string, isActive = true): CountryDto => ({
  id: code,
  code,
  name,
  currency: 'USD',
  defaultLocale: 'en-US',
  gradeLabel: 'Grade',
  isActive,
});

const catalog: CatalogResponse = {
  countries: [country('US', 'United States'), country('CA', 'Canada'), country('XX', 'Old', false)],
  curricula: [],
  providers: [],
  examinations: [],
  grades: [
    { id: 'g2', level: 2, name: 'Retired', isActive: false },
    { id: 'g1', level: 1, name: 'Digital SAT', isActive: true },
  ],
  subjects: [
    {
      id: 'm',
      code: 'MATH',
      name: 'Math',
      description: null,
      icon: '',
      color: '',
      order: 2,
      isActive: true,
    },
    {
      id: 'r',
      code: 'RW',
      name: 'Reading and Writing',
      description: null,
      icon: '',
      color: '',
      order: 1,
      isActive: true,
    },
  ],
};

describe('catalog helpers', () => {
  it('keeps active entries only, sorted for display', () => {
    const c = activeCatalog(catalog);
    expect(c.countries.map((x) => x.code)).toEqual(['CA', 'US']);
    expect(c.grades.map((g) => g.name)).toEqual(['Digital SAT']);
    expect(c.subjects.map((s) => s.code)).toEqual(['RW', 'MATH']);
  });

  it('finds a country by code, ignoring case', () => {
    expect(countryByCode(catalog.countries, 'us')?.name).toBe('United States');
    expect(countryByCode(catalog.countries, null)).toBeUndefined();
    expect(countryByCode(catalog.countries, 'ZZ')).toBeUndefined();
  });
});
