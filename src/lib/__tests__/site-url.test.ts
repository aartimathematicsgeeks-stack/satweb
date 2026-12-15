import { describe, expect, it } from 'vitest';
import { absoluteUrl, canonicalOrigin } from '../site-url';

describe('canonicalOrigin', () => {
  it('normalizes the production apex host to https://www', () => {
    expect(canonicalOrigin('https://example.com')).toBe('https://www.example.com');
    expect(canonicalOrigin('http://example.com/')).toBe('https://www.example.com');
    expect(canonicalOrigin('https://Example.com/some/path')).toBe('https://www.example.com');
  });
  it('keeps www and other subdomains, forcing https', () => {
    expect(canonicalOrigin('https://www.example.com')).toBe('https://www.example.com');
    expect(canonicalOrigin('http://www.example.com/')).toBe('https://www.example.com');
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
    const o = 'https://www.example.com';
    expect(absoluteUrl('/', o)).toBe('https://www.example.com/');
    expect(absoluteUrl('/pricing', o)).toBe('https://www.example.com/pricing');
    expect(absoluteUrl('sat/practice-tests', o)).toBe('https://www.example.com/sat/practice-tests');
  });
});
