/**
 * Structural checks for SAT seed content. Run: `npx tsx prisma/seed/sat/validate.ts`
 * (every domain merged with its question banks, plus the figures). Exits non-zero on any problem.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import type { SatDomain, SatItem, SatLesson } from './types';

const HERE = dirname(fileURLToPath(import.meta.url));
export const FIGURES_DIR = resolve(HERE, '../../../public/figures/sat');

/** A figure must be a self-contained, script-free SVG with a viewBox. */
export function checkFigure(domain: string, file: string): string[] {
  const p: string[] = [];
  if (!/^[a-z0-9-]+\.svg$/.test(file)) return [`figure ${file}: name must be kebab-case .svg`];
  const path = join(FIGURES_DIR, domain, file);
  if (!existsSync(path)) return [`figure ${file}: missing public/figures/sat/${domain}/${file}`];
  const svg = readFileSync(path, 'utf8');
  if (!/^\s*(<\?xml[^>]*>\s*)?<svg[\s>]/.test(svg)) p.push(`figure ${file}: not an <svg> file`);
  if (!/viewBox="/.test(svg)) p.push(`figure ${file}: needs a viewBox`);
  if (/<script|on[a-z]+=|xlink:href="(?!#)|href="(?!#)|<foreignObject|<image/i.test(svg))
    p.push(`figure ${file}: scripts, event handlers, external links and images are not allowed`);
  if (svg.length > 60_000) p.push(`figure ${file}: larger than 60 KB`);
  return p;
}

export function checkItem(where: string, it: SatItem, rw: boolean, domain?: string): string[] {
  const p: string[] = [];
  const err = (m: string) => p.push(`${where}:${it.id}: ${m}`);
  if (!/^q\d{2,3}$/.test(it.id)) err('id must look like q01');
  if (!['EASY', 'MEDIUM', 'HARD'].includes(it.difficulty)) err('bad difficulty');
  if (!it.stem?.trim()) err('empty stem');
  if (!it.explanation?.trim() || it.explanation.length < 40) err('explanation too short');
  if (!it.hint?.trim()) err('empty hint');
  const stemLen = (it.passage?.length ?? 0) + it.stem.length;
  if (stemLen > 4800) err(`passage + stem too long (${stemLen})`);
  if (it.explanation.length > 4900) err('explanation too long');
  if (it.hint.length > 990) err('hint too long');
  if (it.choices) {
    if (it.choices.length !== 4) err('needs exactly 4 choices');
    if (new Set(it.choices.map((c) => c.trim().toLowerCase())).size !== 4) err('duplicate choices');
    if (it.choices.some((c) => !c.trim())) err('empty choice');
    if (it.choices.some((c) => /^\(?[A-D][).:]\s/.test(c)))
      err('choices must not start with a letter label');
    if (it.choices.some((c) => c.length > 990)) err('choice too long');
    if (it.correct === undefined || ![0, 1, 2, 3].includes(it.correct))
      err('missing correct index');
    if (it.spr) err('item has both choices and spr');
  } else if (it.spr) {
    if (rw) err('Reading and Writing items must be multiple choice');
    if (!Number.isFinite(it.spr.value)) err('spr.value must be a finite number');
    if (!it.spr.display?.trim()) err('spr.display missing');
  } else err('item needs choices or spr');
  if (rw && !it.passage?.trim()) err('Reading and Writing items need a passage');
  // No em dashes in feedback text; question text may use them only where dash punctuation
  // is what the item tests (Standard English Conventions).
  const DASH = /\u2014/;
  const feedback = [
    it.explanation,
    it.hint,
    ...Object.values(it.traps ?? {}).map((t) => t?.why ?? ''),
    ...(it.sprTraps ?? []).map((t) => t.why),
  ];
  if (feedback.some((t) => DASH.test(t)))
    err('explanation, hint and trap notes must not use em dashes');
  if (
    domain !== 'standard-english-conventions' &&
    [it.passage ?? '', it.stem, ...(it.choices ?? [])].some((t) => DASH.test(t))
  )
    err(
      'question text must not use em dashes (only Conventions items may test dash punctuation)',
    );
  if (it.figure) {
    if (!domain) err('figure: domain unknown');
    else for (const m of checkFigure(domain, it.figure.file)) err(m);
    const alt = it.figure.alt?.trim() ?? '';
    if (alt.length < 20 || alt.length > 300) err('figure.alt must be 20–300 characters');
  }
  const TRAP_TYPES = ['CONCEPT', 'METHOD', 'CALCULATION', 'MISREAD', 'TRAP'];
  const checkTrap = (label: string, t: { type: string; why: string } | undefined) => {
    if (!t) return err(`${label}: missing trap`);
    if (!TRAP_TYPES.includes(t.type)) err(`${label}: bad trap type ${t.type}`);
    const why = t.why?.trim() ?? '';
    if (why.length < 20 || why.length > 220) err(`${label}: trap.why must be 20–220 characters`);
    if (/\b(choice|option|answer)\s+\(?[A-D]\)?(?![a-z])/i.test(why))
      err(`${label}: trap refers to a letter`);
    if ((why.replace(/\\\$/g, '').match(/\$/g) ?? []).length % 2)
      err(`${label}: unbalanced $ in trap`);
  };
  if (it.choices && it.correct !== undefined) {
    const traps = it.traps ?? {};
    for (const i of [0, 1, 2, 3] as const) {
      if (i === it.correct) {
        if (traps[i]) err('trap given for the correct choice');
      } else checkTrap(`traps[${i}]`, traps[i]);
    }
  }
  if (it.sprTraps) {
    if (!it.spr) err('sprTraps on a multiple-choice item');
    if (it.sprTraps.length > 3) err('at most 3 sprTraps');
    for (const [i, t] of it.sprTraps.entries()) {
      checkTrap(`sprTraps[${i}]`, t);
      if (!Number.isFinite(t.value)) err(`sprTraps[${i}]: value must be a number`);
      if (it.spr && Math.abs(t.value - it.spr.value) <= (it.spr.tolerance ?? 1e-9))
        err(`sprTraps[${i}]: value equals the correct answer`);
    }
  }
  if (/\b(choice|option|answer)\s+\(?[A-D]\)?(?![a-z])/i.test(it.explanation))
    err('explanation refers to a choice by letter');
  for (const [name, text] of Object.entries({
    passage: it.passage ?? '',
    stem: it.stem,
    explanation: it.explanation,
    hint: it.hint,
    ...(it.choices ? Object.fromEntries(it.choices.map((c, i) => [`choice${i}`, c])) : {}),
  })) {
    const dollars = (text.replace(/\\\$/g, '').match(/\$/g) ?? []).length;
    if (dollars % 2) err(`${name}: unbalanced $ (write money without $ or as \\$ inside math)`);
  }
  return p;
}

function checkLesson(where: string, l: SatLesson): string[] {
  const p: string[] = [];
  const err = (m: string) => p.push(`${where}: lesson: ${m}`);
  if (!l?.title?.trim()) return [`${where}: lesson missing`];
  if (l.objectives.length < 2 || l.objectives.length > 6) err('2–6 objectives');
  if (!l.concept?.paragraphs?.length) err('concept paragraphs missing');
  if (!l.example?.steps?.length) err('example steps missing');
  if (!l.recap?.length) err('recap missing');
  if (l.minutes < 3 || l.minutes > 40) err('minutes out of range');
  for (const s of [l.intro, l.testTip, l.remember, l.concept.tip, l.reveal.prompt, l.reveal.reveal])
    if (!s?.trim()) err('empty text field');
  return p;
}

export function checkDomain(d: SatDomain, rw: boolean): string[] {
  const p: string[] = [];
  if (!/^[a-z0-9-]+$/.test(d.slug)) p.push(`${d.slug}: bad slug`);
  const skillSlugs = new Set<string>();
  for (const s of d.skills) {
    const where = `${d.slug}/${s.slug}`;
    if (skillSlugs.has(s.slug)) p.push(`${where}: duplicate skill slug`);
    skillSlugs.add(s.slug);
    if (!/^[a-z0-9-]+$/.test(s.slug)) p.push(`${where}: bad slug`);
    p.push(...checkLesson(where, s.lesson));
    const ids = new Set<string>();
    const stems = new Set<string>();
    for (const it of s.items) {
      if (ids.has(it.id)) p.push(`${where}:${it.id}: duplicate id`);
      ids.add(it.id);
      const key = `${it.passage ?? ''}|${it.stem}`.trim().toLowerCase();
      if (stems.has(key)) p.push(`${where}:${it.id}: duplicate question`);
      stems.add(key);
      p.push(...checkItem(where, it, rw, d.slug));
    }
    const by = (x: string) => s.items.filter((i) => i.difficulty === x).length;
    if (s.items.length < 8) p.push(`${where}: only ${s.items.length} items (need ≥ 8)`);
    if (!by('EASY') || !by('MEDIUM') || !by('HARD'))
      p.push(`${where}: needs at least one EASY, MEDIUM and HARD item`);
  }
  return p;
}

async function main() {
  // Validates everything the seed loads: each domain file merged with its question banks.
  const { SAT_CONTENT } = await import(pathToFileURL(join(HERE, 'index.ts')).href);
  let problems: string[] = [];
  let total = 0;
  let figures = 0;
  for (const { section, domains } of SAT_CONTENT as { section: string; domains: SatDomain[] }[])
    for (const d of domains) {
      const rw = section === 'RW';
      const all = d.skills.flatMap((s) => s.items);
      const spr = all.filter((i) => i.spr).length;
      const figs = all.filter((i) => i.figure).length;
      total += all.length;
      figures += figs;
      const per = d.skills.map((s) => `${s.slug} ${s.items.length}`).join(', ');
      console.log(
        `${section} · ${d.title}: ${all.length} items${rw ? '' : ` (${spr} SPR)`}, ${figs} figures [${per}]`,
      );
      problems = problems.concat(checkDomain(d, rw));
    }
  // Figures nobody uses are a sign of a typo in a file name.
  const used = new Set(
    (SAT_CONTENT as { domains: SatDomain[] }[]).flatMap((c) =>
      c.domains.flatMap((d) =>
        d.skills.flatMap((s) =>
          s.items.filter((i) => i.figure).map((i) => `${d.slug}/${i.figure!.file}`),
        ),
      ),
    ),
  );
  if (existsSync(FIGURES_DIR))
    for (const dir of readdirSync(FIGURES_DIR))
      for (const f of readdirSync(join(FIGURES_DIR, dir)))
        if (f.endsWith('.svg') && !used.has(`${dir}/${f}`))
          problems.push(`unused figure public/figures/sat/${dir}/${f}`);
  console.log(`total: ${total} items, ${figures} figures`);
  if (problems.length) {
    console.error(`\n${problems.length} problem(s):\n${problems.join('\n')}`);
    process.exit(1);
  }
  console.log('OK');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) void main();
