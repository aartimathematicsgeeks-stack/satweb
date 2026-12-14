import type { CatalogResponse } from '@/shared/types';
import { PrismaService } from '@/server/db/prisma';
import {
  EXAMINATION_INCLUDE,
  toCountry,
  toCurriculum,
  toExamination,
  toGrade,
  toProvider,
  toSubject,
} from './academics.mappers';

const TTL_MS = 60_000;

/**
 * Public academic catalog (active items only) used by onboarding and marketing pages.
 * Cached in memory for a minute; admin writes invalidate the cache on this instance.
 */
export class CatalogService {
  private cache: { at: number; value: CatalogResponse } | null = null;

  constructor(private readonly prisma: PrismaService) {}

  invalidate() {
    this.cache = null;
  }

  async get(): Promise<CatalogResponse> {
    if (this.cache && Date.now() - this.cache.at < TTL_MS) return this.cache.value;
    const [countries, curricula, providers, examinations, grades, subjects] = await Promise.all([
      this.prisma.country.findMany({ where: { isActive: true }, orderBy: { name: 'asc' } }),
      this.prisma.curriculum.findMany({
        where: { isActive: true, country: { isActive: true } },
        orderBy: { name: 'asc' },
      }),
      this.prisma.examinationProvider.findMany({
        where: { isActive: true },
        orderBy: { name: 'asc' },
      }),
      this.prisma.examination.findMany({
        where: { isActive: true, provider: { isActive: true } },
        include: EXAMINATION_INCLUDE,
        orderBy: { name: 'asc' },
      }),
      this.prisma.grade.findMany({ where: { isActive: true }, orderBy: { level: 'asc' } }),
      this.prisma.subject.findMany({
        where: { isActive: true },
        orderBy: [{ order: 'asc' }, { name: 'asc' }],
      }),
    ]);
    const value: CatalogResponse = {
      countries: countries.map(toCountry),
      curricula: curricula.map(toCurriculum),
      providers: providers.map(toProvider),
      examinations: examinations.map(toExamination),
      grades: grades.map(toGrade),
      subjects: subjects.map(toSubject),
    };
    this.cache = { at: Date.now(), value };
    return value;
  }
}
