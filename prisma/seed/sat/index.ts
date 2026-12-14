/** All SAT seed content, in test order: Reading and Writing domains, then Math domains. */
import { MATH_ADVANCED } from './math-advanced';
import { MATH_ALGEBRA } from './math-algebra';
import { MATH_GEOMETRY } from './math-geometry';
import { MATH_PSDA } from './math-psda';
import { RW_CONVENTIONS } from './rw-conventions';
import { RW_CRAFT_STRUCTURE } from './rw-craft-structure';
import { RW_EXPRESSION_IDEAS } from './rw-expression-ideas';
import { RW_INFORMATION_IDEAS } from './rw-information-ideas';
import { SAT_BANKS } from './bank';
import type { SatBank, SatDomain, SatSectionCode } from './types';

/** A domain with its bank items appended to each skill (banks may only add to existing skills). */
export function withBanks(d: SatDomain, banks: SatBank[]): SatDomain {
  const extra = banks.filter((b) => b.domain === d.slug);
  for (const b of extra)
    for (const slug of Object.keys(b.items))
      if (!d.skills.some((s) => s.slug === slug))
        throw new Error(`bank for ${d.slug}: unknown skill ${slug}`);
  return {
    ...d,
    skills: d.skills.map((s) => ({
      ...s,
      items: [...s.items, ...extra.flatMap((b) => b.items[s.slug] ?? [])],
    })),
  };
}

const merged = (d: SatDomain) => withBanks(d, SAT_BANKS);

export const SAT_CONTENT: { section: SatSectionCode; domains: SatDomain[] }[] = [
  {
    section: 'RW',
    domains: [RW_INFORMATION_IDEAS, RW_CRAFT_STRUCTURE, RW_EXPRESSION_IDEAS, RW_CONVENTIONS].map(
      merged,
    ),
  },
  { section: 'MATH', domains: [MATH_ALGEBRA, MATH_ADVANCED, MATH_PSDA, MATH_GEOMETRY].map(merged) },
];
