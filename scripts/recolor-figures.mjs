#!/usr/bin/env node
/**
 * Moves SAT question figures (public/figures/sat/**.svg) onto the Mathematics Geek palette:
 * the old teal/coral/ink values become cyan/amber/gray-900. Safe to re-run.
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MAP = {
  '#10172a': '#111827',
  '#0f6b5c': '#0e7490',
  '#ff5a36': '#d97706',
};
const root = new URL('../public/figures/sat/', import.meta.url).pathname;
const walk = (d) =>
  readdirSync(d).flatMap((n) =>
    statSync(join(d, n)).isDirectory() ? walk(join(d, n)) : [join(d, n)],
  );
let changed = 0;
for (const f of walk(root).filter((f) => f.endsWith('.svg'))) {
  const src = readFileSync(f, 'utf8');
  const out = src.replace(
    /#(10172a|0f6b5c|ff5a36)(?=(?:[0-9a-f]{2})?\b)/gi,
    (m) => MAP[m.toLowerCase()],
  );
  if (out !== src) {
    writeFileSync(f, out);
    changed++;
  }
}
console.log(`recolored ${changed} figure(s)`);
