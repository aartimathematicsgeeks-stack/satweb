import { describe, expect, it } from 'vitest';
import { pickPriceCountry } from '../hooks';

const priced = (code: string) => ['IN', 'AE', 'US'].includes(code);

describe('pickPriceCountry', () => {
  it('uses the visitor’s country when it has its own prices', () => {
    expect(pickPriceCountry('AE', priced, 'IN', 'OTHER')).toBe('AE');
    expect(pickPriceCountry('IN', priced, 'IN', 'OTHER')).toBe('IN');
  });

  it('falls back to the default USD prices for a country without prices', () => {
    expect(pickPriceCountry('DE', priced, 'IN', 'OTHER')).toBe('OTHER');
  });

  it('uses the site default when the country is unknown', () => {
    expect(pickPriceCountry(null, priced, 'IN', 'OTHER')).toBe('IN');
    expect(pickPriceCountry(null, () => false, 'IN', 'OTHER')).toBe('OTHER');
  });
});
