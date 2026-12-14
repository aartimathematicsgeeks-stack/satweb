import { describe, expect, it } from 'vitest';
import { absoluteUrl, canonicalOrigin } from '../site-url';

describe('canonicalOrigin', () => {
  it('normalizes the production apex host to https://www', () => {
    expect(canonicalOrigin('https://satprep.app')).toBe('https://www.satprep.app');
    expect(canonicalOrigin('http://satprep.app/')).toBe('https://www.satprep.app');
    expect(canonicalOrigin('https://SATPrep.app/some/path')).toBe('https://www.satprep.app');
  });
  it('keeps www and other subdomains, forcing https', () => {
    expect(canonicalOrigin('https://www.satprep.app')).toBe('https://www.satprep.app');
    expect(canonicalOrigin('http://www.satprep.app/')).toBe('https://www.satprep.app');
    expect(canonicalOrigin('https://satprep-git-x.vercel.app')).toBe(
      'https://satprep-git-x.vercel.app',
    );
  });
  it('leaves local development hosts unchanged', () => {
    expect(canonicalOrigin('http://localhost:8081')).toBe('http://localhost:8081');
    expect(canonicalOrigin('http://127.0.0.1:8085/')).toBe('http://127.0.0.1:8085');
    expect(canonicalOrigin('http://app.localhost:3000')).toBe('http://app.localhost:3000');
  });
  it('falls back to the trimmed input when it is not a URL', () => {
    expect(canonicalOrigin('not a url/')).toBe('not a url');
  });
});

describe('absoluteUrl', () => {
  it('joins paths onto the origin', () => {
    const o = 'https://www.satprep.app';
    expect(absoluteUrl('/', o)).toBe('https://www.satprep.app/');
    expect(absoluteUrl('/pricing', o)).toBe('https://www.satprep.app/pricing');
    expect(absoluteUrl('sat/practice-tests', o)).toBe('https://www.satprep.app/sat/practice-tests');
  });
});
