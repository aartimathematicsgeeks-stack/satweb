/** Immutable array helpers used by the editors (options, sections, blocks, rules). */

export function moveItem<T>(arr: readonly T[], from: number, to: number): T[] {
  if (from === to || from < 0 || from >= arr.length) return [...arr];
  const target = Math.max(0, Math.min(arr.length - 1, to));
  const next = [...arr];
  const [item] = next.splice(from, 1);
  next.splice(target, 0, item as T);
  return next;
}

export function insertAt<T>(arr: readonly T[], index: number, item: T): T[] {
  const i = Math.max(0, Math.min(arr.length, index));
  return [...arr.slice(0, i), item, ...arr.slice(i)];
}

export function removeAt<T>(arr: readonly T[], index: number): T[] {
  return arr.filter((_, i) => i !== index);
}

export function replaceAt<T>(arr: readonly T[], index: number, item: T): T[] {
  return arr.map((x, i) => (i === index ? item : x));
}

/** Pagination window used by DataTable. */
export function paginationInfo(page: number, pageSize: number, total: number) {
  const pageCount = Math.max(1, Math.ceil(total / Math.max(1, pageSize)));
  const current = Math.max(1, Math.min(page, pageCount));
  const from = total === 0 ? 0 : (current - 1) * pageSize + 1;
  const to = Math.min(total, current * pageSize);
  return { page: current, pageCount, from, to, hasPrev: current > 1, hasNext: current < pageCount };
}

/** Compact page list with ellipses, e.g. [1, '…', 4, 5, 6, '…', 20]. */
export function pageWindow(page: number, pageCount: number, radius = 1): (number | '…')[] {
  const pages = new Set<number>([1, pageCount]);
  for (let p = page - radius; p <= page + radius; p++) if (p >= 1 && p <= pageCount) pages.add(p);
  const sorted = [...pages].sort((a, b) => a - b);
  const out: (number | '…')[] = [];
  sorted.forEach((p, i) => {
    const prev = sorted[i - 1];
    if (prev !== undefined && p - prev > 1) out.push('…');
    out.push(p);
  });
  return out;
}
