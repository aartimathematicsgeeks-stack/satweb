import { describe, expect, it } from 'vitest';
import { allowedRuleGradeLevels } from '@/server/modules/exams/exam-pool.service';

describe('allowedRuleGradeLevels', () => {
  it('lets chapter/topic rules use the template grade and the previous one only', () => {
    expect(allowedRuleGradeLevels(5)).toEqual([5, 4]);
    expect(allowedRuleGradeLevels(3)).toEqual([3, 2]);
    expect(allowedRuleGradeLevels(1)).toEqual([1]);
  });
});
