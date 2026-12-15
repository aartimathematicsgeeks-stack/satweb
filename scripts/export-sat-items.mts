/**
 * Exports every SAT item (domain files + banks) to JSON with its source file, for review tooling.
 *   npx tsx scripts/export-sat-items.mts <out.json>
 */
import { readdirSync, writeFileSync } from 'node:fs';
const out = process.argv[2] ?? 'sat-items.json';
const rows: Record<string, unknown>[] = [];
const base = [
  'rw-information-ideas',
  'rw-craft-structure',
  'rw-expression-ideas',
  'rw-conventions',
  'math-algebra',
  'math-advanced',
  'math-psda',
  'math-geometry',
];
for (const f of base) {
  const m = await import(`../prisma/seed/sat/${f}.ts`);
  const d = Object.values(m)[0] as { slug: string; skills: { slug: string; items: object[] }[] };
  for (const s of d.skills)
    for (const it of s.items)
      rows.push({ file: `prisma/seed/sat/${f}.ts`, domain: d.slug, skill: s.slug, ...it });
}
for (const f of readdirSync('prisma/seed/sat/bank').filter(
  (x) => x.endsWith('.ts') && x !== 'index.ts',
)) {
  const { BANK } = await import(`../prisma/seed/sat/bank/${f}`);
  for (const [skill, items] of Object.entries(BANK.items as Record<string, object[]>))
    for (const it of items)
      rows.push({ file: `prisma/seed/sat/bank/${f}`, domain: BANK.domain, skill, ...it });
}
writeFileSync(out, JSON.stringify(rows, null, 1));
const by: Record<string, number> = {};
for (const r of rows) by[r.file as string] = (by[r.file as string] ?? 0) + 1;
console.log('total', rows.length);
for (const [k, v] of Object.entries(by)) console.log(String(v).padStart(4), k);
