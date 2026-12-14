import { describe, expect, it } from 'vitest';
import { renderMathMarkup } from '../math-markup';

describe('renderMathMarkup', () => {
  it('renders a bare number as plain text with a true minus, like its plain siblings', () => {
    expect(renderMathMarkup('$-21$')).toBe('\u221221');
    expect(renderMathMarkup('$3.5$')).toBe('3.5');
    expect(renderMathMarkup('b is $-21$, not 21')).toBe('b is \u221221, not 21');
    // Anything beyond a number is still math.
    expect(renderMathMarkup('$-x$')).toContain('katex');
    expect(renderMathMarkup('$$-21$$')).toContain('katex');
  });

  it('emits MathML with the TeX so fractions read in order, and hides the visual HTML', () => {
    const html = renderMathMarkup('Which is larger: $\\frac{3}{4}$?');
    expect(html).toContain('<math');
    expect(html).toMatch(/<mfrac><mn>3<\/mn><mn>4<\/mn><\/mfrac>/);
    expect(html).toContain('<annotation encoding="application/x-tex">\\frac{3}{4}</annotation>');
    expect(html).toContain('class="katex-html" aria-hidden="true"');
  });
});
