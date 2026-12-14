import { describe, expect, it } from 'vitest';
import type { PlanDto } from '@/shared/types';
import {
  bestSaving,
  findPrice,
  formatMoney,
  monthlyEquivalent,
  pickCurrency,
  sortPlans,
  yearlySavingPercent,
} from '../format';

const plan = (over: Partial<PlanDto>): PlanDto => ({
  id: 'p',
  code: 'p',
  name: 'P',
  description: '',
  featureKeys: [],
  maxStudents: 1,
  audience: 'PARENT',
  isFree: false,
  prices: [],
  highlighted: false,
  isActive: true,
  ...over,
});
const premium = plan({
  id: 'premium',
  code: 'premium',
  prices: [
    { id: '1', currency: 'USD', amountMinor: 2999, interval: 'MONTH' },
    { id: '2', currency: 'USD', amountMinor: 28799, interval: 'YEAR' },
    { id: '3', currency: 'EUR', amountMinor: 2799, interval: 'MONTH' },
  ],
});
const free = plan({ id: 'free', code: 'free', isFree: true });

describe('billing format helpers', () => {
  it('formats minor units', () => {
    expect(formatMoney(2900, 'USD')).toBe('$29');
    expect(formatMoney(999, 'USD')).toBe('$9.99');
    expect(formatMoney(2799, 'EUR')).toBe('€27.99');
  });
  it('picks a currency and finds prices', () => {
    expect(pickCurrency([premium], 'eur')).toBe('EUR');
    expect(pickCurrency([premium], 'GBP')).toBe('EUR');
    expect(pickCurrency([free], 'USD')).toBeNull();
    expect(findPrice(premium, 'YEAR', 'EUR')).toBeNull();
  });
  it('computes yearly savings only when both prices exist', () => {
    expect(yearlySavingPercent(premium, 'USD')).toBe(19);
    expect(yearlySavingPercent(premium, 'EUR')).toBeNull();
    expect(bestSaving([free, premium], 'USD')).toBe(19);
    expect(monthlyEquivalent(premium, 'USD')).toBe('$24/month');
  });
  it('orders free plans first', () => {
    expect(sortPlans([premium, free], 'USD').map((p) => p.code)).toEqual(['free', 'premium']);
  });
});
