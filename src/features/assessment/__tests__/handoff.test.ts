import { describe, expect, it } from 'vitest';
import { assessmentRegisterPath } from '@/shared/assessment-handoff';
import {
  captureHandoff,
  clearHandoff,
  handoffFromResult,
  handoffFromUrl,
  handoffGradeLevel,
  HANDOFF_MAX_AGE_MS,
  loadHandoff,
  markGradeUsed,
  saveHandoff,
} from '../handoff';

function memory() {
  const store = new Map<string, string>();
  return {
    store,
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
    removeItem: (k: string) => void store.delete(k),
  };
}

const topic = (title: string) => ({ title, subjectName: 'Mathematics', total: 2, correct: 1 });

describe('assessment hand-off', () => {
  it('builds the sign-up link: class and subject in the query, topics in the fragment', () => {
    expect(assessmentRegisterPath({ gradeLevel: 5, subjectCode: 'MATH' })).toBe(
      '/register/parent?from=assessment&grade=5&subject=MATH',
    );
    expect(
      assessmentRegisterPath({ gradeLevel: 5, subjectCode: null, focus: ['Time & Clocks'] }),
    ).toBe('/register/parent?from=assessment&grade=5#focus=Time+%26+Clocks');
    // Junk is dropped rather than passed along.
    expect(assessmentRegisterPath({ gradeLevel: 99, subjectCode: 'a b' })).toBe(
      '/register/parent?from=assessment',
    );
  });

  it('round-trips through the link, ignoring links that are not a hand-off', () => {
    const path = assessmentRegisterPath({
      gradeLevel: 4,
      subjectCode: 'SCI',
      focus: ['Plants', 'Plants', 'Magnets', 'Light', 'Sound'],
    });
    const url = new URL(path, 'https://example.test');
    expect(handoffFromUrl(url.search, url.hash, 1)).toEqual({
      gradeLevel: 4,
      subjectCode: 'SCI',
      focus: ['Plants', 'Magnets', 'Light'],
      gradeUsed: false,
      savedAt: 1,
    });
    expect(handoffFromUrl('?promo=X', '', 1)).toBeNull();
  });

  it('saves from the results, pre-selects the class once, expires and clears', () => {
    const s = memory();
    const now = Date.now();
    const h = handoffFromResult(
      { gradeLevel: 6, subjectCode: null, focus: [topic('Fractions'), topic('Decimals')] },
      now,
    );
    saveHandoff(s, h);
    expect(loadHandoff(s, now)).toEqual(h);
    expect(handoffGradeLevel(loadHandoff(s, now))).toBe(6);

    markGradeUsed(s);
    const used = loadHandoff(s, now);
    expect(handoffGradeLevel(used)).toBeNull();
    expect(used?.focus).toEqual(['Fractions', 'Decimals']); // the note stays until dismissed

    // Opening the same link again doesn't bring the class back.
    captureHandoff(s, { ...h, savedAt: now + 1 });
    expect(loadHandoff(s, now)?.gradeUsed).toBe(true);

    expect(loadHandoff(s, now + HANDOFF_MAX_AGE_MS + 1)).toBeNull();
    clearHandoff(s);
    expect(loadHandoff(s, now)).toBeNull();
  });

  it('survives broken storage', () => {
    const broken = {
      getItem: () => {
        throw new Error('denied');
      },
      setItem: () => {
        throw new Error('denied');
      },
      removeItem: () => {
        throw new Error('denied');
      },
    };
    expect(loadHandoff(broken)).toBeNull();
    expect(() => saveHandoff(broken, handoffFromUrl('?from=assessment', '')!)).not.toThrow();
    expect(() => clearHandoff(broken)).not.toThrow();
    const s = memory();
    s.store.set('satprep.assessment-handoff', '{not json');
    expect(loadHandoff(s)).toBeNull();
  });
});
