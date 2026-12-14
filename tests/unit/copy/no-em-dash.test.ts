/**
 * Guard: no em dash in anything a user can read. Scans the user-facing source folders for the
 * character outside comments (code comments are not shown to users). Write a comma, colon,
 * full stop or parentheses instead; `removeEmDashes` in src/shared/copy/dashes.ts shows how.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = join(__dirname, '../../..');
const DIRS = [
  'src/app',
  'src/components',
  'src/features',
  'src/server/email',
  'src/shared',
  'supabase/templates',
  'prisma/seed',
];
const EXTENSIONS = /\.(tsx?|mts|html|css|json)$/;
const EM_DASH = '—';
/**
 * SAT Standard English Conventions items test dash punctuation itself (a dash pair around an
 * interrupter, a dash before a list), so their question text may contain the character. Their
 * explanations, hints and trap notes still avoid it (prisma/seed/sat/validate.ts checks that).
 */
const DASH_IS_CONTENT =
  /prisma\/seed\/sat\/(bank\/standard-english-conventions-[a-z]|rw-conventions)\.ts$/;

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === '__tests__' ? [] : files(path);
    return EXTENSIONS.test(name) && !/\.test\.tsx?$/.test(name) ? [path] : [];
  });
}

/** Source text without comments (block, JSX, line and HTML comments). */
function withoutComments(source: string): string {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/(^|[^:\\])\/\/.*$/gm, '$1');
}

describe('user-facing copy', () => {
  it('contains no em dashes', () => {
    const offenders: string[] = [];
    for (const file of DIRS.flatMap((d) => files(join(ROOT, d)))) {
      if (DASH_IS_CONTENT.test(relative(ROOT, file))) continue;
      for (const line of withoutComments(readFileSync(file, 'utf8')).split('\n'))
        if (line.includes(EM_DASH)) offenders.push(`${relative(ROOT, file)}: ${line.trim()}`);
    }
    expect(offenders).toEqual([]);
  });
});
