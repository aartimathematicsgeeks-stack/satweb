import { describe, expect, it } from 'vitest';
import { knowledgeCheckExtras } from '@/server/modules/learn/domain/knowledge-check';
import type { Difficulty } from '@/shared/constants';

const D: Difficulty[] = ['EASY', 'MEDIUM', 'HARD', 'CHALLENGE'];
const pool = (n: number) =>
  Array.from({ length: n }, (_, i) => ({
    id: `q${String(i).padStart(2, '0')}`,
    difficulty: D[i % 4]!,
  }));

describe('knowledgeCheckExtras', () => {
  it('tops the authored questions up to the total, without repeats', () => {
    const extras = knowledgeCheckExtras(['q00'], pool(40), 15);
    expect(extras).toHaveLength(14);
    expect(new Set(extras).size).toBe(14);
    expect(extras).not.toContain('q00');
  });

  it('ramps from easy to hard and covers every difficulty', () => {
    const p = pool(40);
    const diff = (id: string) => p.find((q) => q.id === id)!.difficulty;
    const seen = knowledgeCheckExtras([], p, 15).map(diff);
    expect(seen[0]).toBe('EASY');
    expect(seen.at(-1)).toBe('CHALLENGE');
    expect(new Set(seen).size).toBe(4);
    const ranks = seen.map((d) => D.indexOf(d));
    expect(ranks).toEqual([...ranks].sort((a, b) => a - b));
  });

  it('is deterministic and uses everything when the pool is small', () => {
    expect(knowledgeCheckExtras(['q00'], pool(40))).toEqual(
      knowledgeCheckExtras(['q00'], pool(40)),
    );
    expect(knowledgeCheckExtras(['q00'], pool(6))).toHaveLength(5);
    expect(knowledgeCheckExtras(['a', 'b'], pool(30), 2)).toEqual([]);
  });
});
