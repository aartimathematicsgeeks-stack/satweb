/**
 * Checks one question bank file on its own, before it is registered in prisma/seed/sat/bank/index.ts:
 * the same item and figure checks as `npm run content:validate`, plus "every skill exists" and
 * "no id collides with an item already in that skill".
 *   npx tsx scripts/check-sat-bank.mts prisma/seed/sat/bank/algebra-d.ts
 */
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { SAT_CONTENT } from '../prisma/seed/sat/index';
import { checkFigure, checkItem } from '../prisma/seed/sat/validate';
import type { SatBank } from '../prisma/seed/sat/types';

const file = process.argv[2];
if (!file) throw new Error('Pass a bank file path');
const { BANK } = (await import(pathToFileURL(resolve(file)).href)) as { BANK: SatBank };
const problems: string[] = [];
const section = SAT_CONTENT.find((s) => s.domains.some((d) => d.slug === BANK.domain));
const domain = section?.domains.find((d) => d.slug === BANK.domain);
if (!section || !domain) throw new Error(`Unknown domain ${BANK.domain}`);
const rw = section.section === 'RW';
let n = 0;
for (const [slug, items] of Object.entries(BANK.items)) {
  const skill = domain.skills.find((s) => s.slug === slug);
  if (!skill) {
    problems.push(`unknown skill ${slug}`);
    continue;
  }
  // SAT_CONTENT already includes this file if it is registered; compare against the others.
  const taken = new Set(skill.items.filter((i) => !items.includes(i)).map((i) => i.id));
  const mine = new Set<string>();
  for (const it of items) {
    n++;
    if (taken.has(it.id)) problems.push(`${slug}:${it.id}: id already used in this skill`);
    if (mine.has(it.id)) problems.push(`${slug}:${it.id}: id repeated in this file`);
    mine.add(it.id);
    problems.push(...checkItem(`${BANK.domain}/${slug}`, it, rw, BANK.domain));
    if (it.figure) problems.push(...checkFigure(BANK.domain, it.figure.file));
  }
}
if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`${problems.length} problem(s) in ${n} items`);
  process.exit(1);
}
console.log(`OK: ${n} items in ${file}`);
