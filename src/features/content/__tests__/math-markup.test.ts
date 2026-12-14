import { describe, expect, it } from 'vitest';
import { renderMathMarkup } from '../math-markup';

describe('renderMathMarkup', () => {
  it('emits MathML with the TeX so fractions read in order, and hides the visual HTML', () => {
    const html = renderMathMarkup('Which is larger: $\\frac{3}{4}$?');
    expect(html).toContain('<math');
    expect(html).toMatch(/<mfrac><mn>3<\/mn><mn>4<\/mn><\/mfrac>/);
    expect(html).toContain('<annotation encoding="application/x-tex">\\frac{3}{4}</annotation>');
    expect(html).toContain('class="katex-html" aria-hidden="true"');
  });
});
