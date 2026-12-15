/**
 * Advanced Math (digital SAT Math domain). ORIGINAL content written for SATGenius.
 */
import type { SatDomain } from './types';

export const MATH_ADVANCED: SatDomain = {
  slug: 'advanced-math',
  title: 'Advanced Math',
  description:
    'Nonlinear algebra: rewriting expressions, solving quadratic, radical and rational equations, solving nonlinear systems, and reading quadratic and exponential functions.',
  skills: [
    // ------------------------------------------------------------------ equivalent expressions
    {
      slug: 'equivalent-expressions',
      title: 'Equivalent expressions',
      description:
        'Expand, factor and simplify polynomials, rational expressions, exponents and radicals so that two expressions match for every allowed value of the variable.',
      lesson: {
        title: 'Rewriting expressions without changing their value',
        summary:
          'Two expressions are equivalent when they give the same output for every allowed input. This lesson covers the moves that keep value unchanged: expanding, factoring, combining fractions and using exponent rules.',
        objectives: [
          'Expand products and factor common patterns (GCF, trinomials, difference of squares)',
          'Simplify and combine rational expressions, noting excluded values',
          'Use exponent rules with negative and fractional exponents',
          'Match coefficients to find unknown constants in an identity',
        ],
        minutes: 12,
        intro:
          'Many SAT questions ask *Which expression is equivalent to...?* You are not solving for $x$; you are rewriting. The answer choices are often near-misses that differ by one sign or one exponent, so careful, systematic algebra beats guessing.',
        testTip:
          'Expect several equivalent-expression questions per test. A fast backup check: plug a simple number such as $x = 2$ into the original and into each choice. The correct choice gives the same value (avoid values like $0$ or $1$ that can make wrong choices match by accident).',
        concept: {
          heading: 'The core toolkit',
          paragraphs: [
            '**Expanding** uses the distributive property: every term in the first factor multiplies every term in the second. **Factoring** reverses that. Always pull out the greatest common factor first, then look for patterns.',
            '**Rational expressions** behave like fractions: factor numerator and denominator, cancel common *factors* (never terms), and use a common denominator to add or subtract.',
            '**Exponent rules** apply to any real exponents, including fractions: $\\sqrt[n]{x^m} = x^{\\frac{m}{n}}$ and $x^{-n} = \\frac{1}{x^n}$.',
          ],
          math: '(a+b)^2 = a^2 + 2ab + b^2 \\qquad a^2 - b^2 = (a-b)(a+b) \\qquad x^a \\cdot x^b = x^{a+b} \\qquad \\frac{x^a}{x^b} = x^{a-b}',
          table: {
            headers: ['Pattern', 'Example'],
            rows: [
              ['Greatest common factor', '$6x^3 + 9x^2 = 3x^2(2x + 3)$'],
              ['Difference of squares', '$9x^2 - 16 = (3x - 4)(3x + 4)$'],
              ['Perfect square', '$x^2 - 10x + 25 = (x - 5)^2$'],
              ['Trinomial with $a \\ne 1$', '$2x^2 + 7x + 3 = (2x + 1)(x + 3)$'],
              ['Fractional exponent', '$\\sqrt[3]{x^2} = x^{\\frac{2}{3}}$'],
            ],
          },
          tip: 'If an identity holds *for all* $x$, the coefficients of matching powers on both sides must be equal. That turns one equation into several small ones.',
        },
        example: {
          title: 'Combine two rational expressions',
          problem: 'Write $\\frac{2}{x-3} + \\frac{4}{x+1}$ as a single fraction.',
          steps: [
            'The common denominator is $(x-3)(x+1)$.',
            'Rewrite each fraction: $\\frac{2(x+1)}{(x-3)(x+1)} + \\frac{4(x-3)}{(x-3)(x+1)}$.',
            'Add numerators: $2x + 2 + 4x - 12 = 6x - 10$.',
            'Result: $\\frac{6x - 10}{(x-3)(x+1)}$, valid for $x \\ne 3$ and $x \\ne -1$.',
          ],
          answer: '$\\frac{6x-10}{(x-3)(x+1)}$',
        },
        reveal: {
          prompt: 'For $x > 0$, write $\\frac{x^3 \\sqrt{x}}{x^{-1}}$ as a single power of $x$.',
          reveal: '$x^{3 + \\frac{1}{2} - (-1)} = x^{\\frac{9}{2}}$',
        },
        warning:
          'Cancelling terms instead of factors: $\\frac{x + 6}{x + 2}$ is **not** $\\frac{6}{2}$. You can only cancel something that multiplies the whole numerator and the whole denominator.',
        recap: [
          'Expand by distributing every term; factor by pulling out the GCF first.',
          'Cancel only common factors; add fractions with a common denominator.',
          'Exponents add when multiplying, subtract when dividing, multiply when raising a power to a power.',
          'Matching coefficients solves for unknown constants in an identity.',
        ],
        remember:
          'Equivalent means equal for every allowed input, so a quick number substitution is always a valid check.',
      },
      items: [
        {
          id: 'q01',
          difficulty: 'EASY',
          stem: 'Which expression is equivalent to $(3x + 2)(x - 5)$?',
          choices: ['$3x^2 - 13x - 10$', '$3x^2 - 17x - 10$', '$3x^2 + 13x - 10$', '$3x^2 - 10$'],
          correct: 0,
          explanation:
            'Distribute every term: $3x \\cdot x = 3x^2$, $3x \\cdot (-5) = -15x$, $2 \\cdot x = 2x$, $2 \\cdot (-5) = -10$.\nCombine the middle terms: $-15x + 2x = -13x$, so the product is $3x^2 - 13x - 10$.\n"$3x^2 - 17x - 10$" subtracts $2x$ instead of adding it. "$3x^2 + 13x - 10$" has the sign of the middle term reversed. "$3x^2 - 10$" multiplies only first terms and last terms and skips the middle terms entirely.',
          hint: 'Each of the two terms in the first factor must multiply each of the two terms in the second factor: four products in all.',
          traps: {
            1: {
              type: 'CALCULATION',
              why: 'You subtracted $2x$ instead of adding it. The middle terms are $-15x + 2x = -13x$, not $-17x$.',
            },
            2: {
              type: 'CALCULATION',
              why: 'The size of the middle term is right but the sign is not: $-15x + 2x$ is negative, so the middle term is $-13x$.',
            },
            3: {
              type: 'METHOD',
              why: 'You multiplied only the first terms and the last terms. The outer and inner products, $-15x$ and $2x$, are missing.',
            },
          },
        },
        {
          id: 'q02',
          difficulty: 'EASY',
          stem: 'Which expression is equivalent to $4x^2 - 25$?',
          choices: ['$(2x - 5)^2$', '$(4x - 5)(x + 5)$', '$(2x - 5)(2x + 5)$', '$(2x + 5)^2$'],
          correct: 2,
          explanation:
            '$4x^2 = (2x)^2$ and $25 = 5^2$, so this is a difference of squares: $a^2 - b^2 = (a - b)(a + b)$ with $a = 2x$, $b = 5$. That gives $(2x - 5)(2x + 5)$.\nCheck: $(2x-5)(2x+5) = 4x^2 + 10x - 10x - 25 = 4x^2 - 25$.\n"$(2x - 5)^2$" expands to $4x^2 - 20x + 25$, and "$(2x + 5)^2$" expands to $4x^2 + 20x + 25$: both have a middle term and a positive constant. "$(4x - 5)(x + 5)$" expands to $4x^2 + 15x - 25$.',
          hint: 'Both $4x^2$ and $25$ are perfect squares, and they are being subtracted.',
          traps: {
            0: {
              type: 'CONCEPT',
              why: '$(2x - 5)^2$ expands to $4x^2 - 20x + 25$. A difference of squares factors into one minus factor and one plus factor.',
            },
            1: {
              type: 'METHOD',
              why: 'Splitting $4x^2$ as $4x \\cdot x$ does not work here: $(4x - 5)(x + 5)$ expands to $4x^2 + 15x - 25$, which has a middle term.',
            },
            3: {
              type: 'CONCEPT',
              why: '$(2x + 5)^2 = 4x^2 + 20x + 25$. Squaring a binomial always creates a middle term, and the constant comes out positive.',
            },
          },
        },
        {
          id: 'q03',
          difficulty: 'EASY',
          stem: 'For $x \\ne 0$, which expression is equivalent to $\\frac{x^7}{x^3} \\cdot x^2$?',
          choices: ['$x^{4}$', '$x^{6}$', '$x^{9}$', '$x^{12}$'],
          correct: 1,
          explanation:
            'Dividing powers with the same base subtracts exponents: $\\frac{x^7}{x^3} = x^{7-3} = x^4$.\nMultiplying adds exponents: $x^4 \\cdot x^2 = x^{4+2} = x^6$.\n"$x^{4}$" stops after the division and forgets the factor $x^2$. "$x^{12}$" adds all three exponents ($7 + 3 + 2$), ignoring the division. "$x^{9}$" adds $7 + 2$ and ignores the denominator.',
          hint: 'Handle the fraction first: what happens to exponents when you divide powers of the same base?',
          traps: {
            0: {
              type: 'TRAP',
              why: '$x^4$ is the result of the division alone. You still have to multiply by $x^2$.',
            },
            2: {
              type: 'METHOD',
              why: 'You added $7 + 2$ and ignored the $x^3$ in the denominator. Dividing by $x^3$ subtracts 3 from the exponent.',
            },
            3: {
              type: 'CONCEPT',
              why: 'You added all three exponents. Dividing by $x^3$ subtracts 3; only multiplying adds exponents.',
            },
          },
        },
        {
          id: 'q04',
          difficulty: 'EASY',
          stem: 'The expression $(2x + 3)^2$ can be written as $ax^2 + bx + c$, where $a$, $b$ and $c$ are constants. What is the value of $b$?',
          spr: { value: 12, display: '12' },
          explanation:
            '$(2x + 3)^2 = (2x + 3)(2x + 3) = 4x^2 + 6x + 6x + 9 = 4x^2 + 12x + 9$.\nSo $a = 4$, $b = 12$ and $c = 9$.\nA common slip is to write $(2x+3)^2 = 4x^2 + 9$, which drops the middle term and would suggest $b = 0$. The pattern $(p + q)^2 = p^2 + 2pq + q^2$ gives the middle term $2(2x)(3) = 12x$.',
          hint: 'Squaring a sum is not the same as squaring each term. Write it as a product of two identical factors.',
          sprTraps: [
            {
              value: 0,
              type: 'CONCEPT',
              why: 'Squaring a sum does not square each term. $(2x + 3)^2$ has a middle term $2(2x)(3) = 12x$.',
            },
            {
              value: 6,
              type: 'CALCULATION',
              why: 'You counted the cross product $2x \\cdot 3 = 6x$ only once. $(2x + 3)(2x + 3)$ produces it twice, so $b = 12$.',
            },
            {
              value: 4,
              type: 'MISREAD',
              why: '4 is $a$, the coefficient of $x^2$. The question asks for $b$, the coefficient of $x$.',
            },
          ],
        },
        {
          id: 'q05',
          difficulty: 'EASY',
          stem: 'Which expression is equivalent to $6x^3 + 9x^2$?',
          choices: ['$3x(2x^2 + 3)$', '$6x^2(x + 3)$', '$3x^2(2x + 9)$', '$3x^2(2x + 3)$'],
          correct: 3,
          explanation:
            'The greatest common factor of $6x^3$ and $9x^2$ is $3x^2$ (largest number dividing $6$ and $9$ is $3$; smallest power of $x$ is $x^2$).\n$6x^3 \\div 3x^2 = 2x$ and $9x^2 \\div 3x^2 = 3$, so $6x^3 + 9x^2 = 3x^2(2x + 3)$.\n"$3x(2x^2 + 3)$" expands to $6x^3 + 9x$ (the second term has the wrong power). "$6x^2(x + 3)$" expands to $6x^3 + 18x^2$. "$3x^2(2x + 9)$" forgets to divide $9x^2$ by $3$ and expands to $6x^3 + 27x^2$.',
          hint: 'Find the largest number and the largest power of $x$ that divide both terms, then divide each term by it.',
          traps: {
            0: {
              type: 'CALCULATION',
              why: 'Factoring $3x$ out of $9x^2$ leaves $3x$, not 3. As written, this expands to $6x^3 + 9x$.',
            },
            1: {
              type: 'CONCEPT',
              why: '6 does not divide 9, so it is not a common factor. $6x^2(x + 3)$ expands to $6x^3 + 18x^2$.',
            },
            2: {
              type: 'CALCULATION',
              why: 'You pulled out $3x^2$ but left the 9 undivided. $3x^2(2x + 9)$ expands to $6x^3 + 27x^2$.',
            },
          },
        },
        {
          id: 'q06',
          difficulty: 'MEDIUM',
          stem: 'For $x > 0$, which expression is equivalent to $\\frac{\\sqrt{x} \\cdot x^2}{\\sqrt[3]{x}}$?',
          choices: ['$x^{\\frac{5}{2}}$', '$x^{\\frac{17}{6}}$', '$x^{\\frac{13}{6}}$', '$x^{3}$'],
          correct: 2,
          explanation:
            'Write each radical as a power: $\\sqrt{x} = x^{\\frac{1}{2}}$ and $\\sqrt[3]{x} = x^{\\frac{1}{3}}$.\nNumerator: $x^{\\frac{1}{2}} \\cdot x^{2} = x^{\\frac{5}{2}}$.\nDivide: $x^{\\frac{5}{2} - \\frac{1}{3}} = x^{\\frac{15}{6} - \\frac{2}{6}} = x^{\\frac{13}{6}}$.\n"$x^{\\frac{17}{6}}$" adds the cube-root exponent instead of subtracting it. "$x^{\\frac{5}{2}}$" simplifies the numerator correctly but ignores the cube root in the denominator. "$x^{3}$" multiplies the numerator exponents ($\\frac{1}{2} \\cdot 2 = 1$) and then divides by $\\frac{1}{3}$, instead of adding and subtracting exponents.',
          hint: 'Convert both radicals to fractional exponents, then use the add-when-multiplying and subtract-when-dividing rules with a common denominator.',
          traps: {
            0: {
              type: 'TRAP',
              why: '$x^{\\frac{5}{2}}$ is only the numerator. You still have to divide by $\\sqrt[3]{x} = x^{\\frac{1}{3}}$.',
            },
            1: {
              type: 'CALCULATION',
              why: 'You added $\\frac{1}{3}$ instead of subtracting it. Dividing by $x^{\\frac{1}{3}}$ subtracts its exponent: $\\frac{5}{2} - \\frac{1}{3}$.',
            },
            3: {
              type: 'METHOD',
              why: 'You multiplied exponents and then divided by $\\frac{1}{3}$. Multiplying powers adds exponents, and dividing subtracts them.',
            },
          },
        },
        {
          id: 'q07',
          difficulty: 'MEDIUM',
          stem: 'For $x \\ne -2$ and $x \\ne -3$, which expression is equivalent to $\\frac{x^2 - 9}{x^2 + 5x + 6}$?',
          choices: [
            '$\\frac{x - 3}{x + 2}$',
            '$\\frac{x + 3}{x + 2}$',
            '$\\frac{x - 3}{x + 3}$',
            '$\\frac{-9}{5x + 6}$',
          ],
          correct: 0,
          explanation:
            'Factor both parts: $x^2 - 9 = (x - 3)(x + 3)$ and $x^2 + 5x + 6 = (x + 2)(x + 3)$.\nCancel the common factor $(x + 3)$: $\\frac{(x - 3)(x + 3)}{(x + 2)(x + 3)} = \\frac{x - 3}{x + 2}$.\n"$\\frac{-9}{5x + 6}$" cancels the $x^2$ *terms*, which is not allowed because $x^2$ is not a factor of either whole expression. "$\\frac{x + 3}{x + 2}$" cancels the wrong factor from the numerator. "$\\frac{x - 3}{x + 3}$" factors the denominator incorrectly.',
          hint: 'Factor the numerator and the denominator completely before canceling anything.',
          traps: {
            1: {
              type: 'CALCULATION',
              why: 'You canceled $x - 3$ instead of $x + 3$. Only $x + 3$ is a factor of both the numerator and the denominator.',
            },
            2: {
              type: 'CALCULATION',
              why: 'The denominator factors as $(x + 2)(x + 3)$, not $(x + 3)^2$. Expand your factors to check before canceling.',
            },
            3: {
              type: 'CONCEPT',
              why: 'You canceled the $x^2$ terms. Only factors of the whole numerator and denominator can cancel, never separate terms.',
            },
          },
        },
        {
          id: 'q08',
          difficulty: 'MEDIUM',
          stem: 'The equation $(ax + 5)(3x - b) = 12x^2 - 13x - 35$ is true for all values of $x$, where $a$ and $b$ are constants. What is the value of $a + b$?',
          spr: { value: 11, display: '11' },
          explanation:
            'Expand the left side: $(ax + 5)(3x - b) = 3ax^2 - abx + 15x - 5b = 3ax^2 + (15 - ab)x - 5b$.\nMatch coefficients with $12x^2 - 13x - 35$:\n• $x^2$: $3a = 12$, so $a = 4$.\n• constant: $-5b = -35$, so $b = 7$.\n• check the $x$ term: $15 - ab = 15 - 28 = -13$. It matches.\nSo $a + b = 4 + 7 = 11$.',
          hint: 'Expand the left side and set the coefficient of $x^2$ and the constant term equal to those on the right.',
          sprTraps: [
            {
              value: -3,
              type: 'CALCULATION',
              why: 'From $-5b = -35$, $b = 7$. Taking $b = -7$ because of the minus sign in $3x - b$ gives $4 + (-7) = -3$.',
            },
            {
              value: 19,
              type: 'CALCULATION',
              why: 'The $x^2$ coefficient on the left is $3a$, so $3a = 12$ and $a = 4$. Using $a = 12$ gives 19.',
            },
          ],
        },
        {
          id: 'q09',
          difficulty: 'MEDIUM',
          stem: 'For $x \\ne 2$ and $x \\ne -1$, which expression is equivalent to $\\frac{3}{x - 2} + \\frac{5}{x + 1}$?',
          choices: [
            '$\\frac{8}{2x - 1}$',
            '$\\frac{8x - 7}{(x - 2)(x + 1)}$',
            '$\\frac{8x + 13}{(x - 2)(x + 1)}$',
            '$\\frac{8x - 1}{(x - 2)(x + 1)}$',
          ],
          correct: 1,
          explanation:
            'Use the common denominator $(x - 2)(x + 1)$:\n$\\frac{3(x + 1)}{(x - 2)(x + 1)} + \\frac{5(x - 2)}{(x - 2)(x + 1)} = \\frac{3x + 3 + 5x - 10}{(x - 2)(x + 1)} = \\frac{8x - 7}{(x - 2)(x + 1)}$.\n"$\\frac{8}{2x - 1}$" adds numerators and adds denominators, which is never how fractions combine. "$\\frac{8x - 1}{(x - 2)(x + 1)}$" forgets to distribute the $3$ and the $5$ across the parentheses ($3x + 1 + 5x - 2$). "$\\frac{8x + 13}{(x - 2)(x + 1)}$" uses $x + 2$ instead of $x - 2$ when rewriting the second fraction.',
          hint: 'Multiply each numerator by the denominator it is missing, and distribute fully.',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'You added numerators and added denominators. Fractions combine only after you rewrite them over a common denominator.',
            },
            2: {
              type: 'CALCULATION',
              why: 'You expanded $5(x - 2)$ as $5x + 10$. The correct product is $5x - 10$, which makes the numerator $8x - 7$.',
            },
            3: {
              type: 'CALCULATION',
              why: 'You multiplied only the $x$ terms: $3(x + 1)$ became $3x + 1$ and $5(x - 2)$ became $5x - 2$. Distribute to every term.',
            },
          },
        },
        {
          id: 'q10',
          difficulty: 'MEDIUM',
          stem: 'Which expression is equivalent to $(x^2 - 4x + 1) - (2x^2 - x - 6)$?',
          choices: ['$-x^2 - 5x - 5$', '$-x^2 - 3x - 5$', '$3x^2 - 5x - 5$', '$-x^2 - 3x + 7$'],
          correct: 3,
          explanation:
            'Distribute the minus sign to every term in the second parentheses: $x^2 - 4x + 1 - 2x^2 + x + 6$.\nCombine like terms: $x^2 - 2x^2 = -x^2$, $-4x + x = -3x$, $1 + 6 = 7$. The result is $-x^2 - 3x + 7$.\n"$-x^2 - 3x - 5$" changes the sign of $-x$ but not of $-6$. "$-x^2 - 5x - 5$" forgets to change the signs of the last two terms at all. "$3x^2 - 5x - 5$" adds the polynomials instead of subtracting.',
          hint: 'Subtracting a polynomial means changing the sign of every one of its terms.',
          traps: {
            0: {
              type: 'CALCULATION',
              why: 'You changed the sign of $2x^2$ only. The minus also turns $-x$ into $+x$ and $-6$ into $+6$.',
            },
            1: {
              type: 'CALCULATION',
              why: 'You turned $-x$ into $+x$ but left $-6$ as $-6$. The minus sign applies to every term in the second polynomial.',
            },
            2: {
              type: 'METHOD',
              why: 'You added the two polynomials. Subtracting means changing the sign of every term in the second one first.',
            },
          },
        },
        {
          id: 'q11',
          difficulty: 'MEDIUM',
          stem: 'For $x \\ne -3$, which expression is equivalent to $\\frac{2x^2 + 5x - 1}{x + 3}$?',
          choices: [
            '$2x - 1 + \\frac{2}{x + 3}$',
            '$2x - 1 - \\frac{2}{x + 3}$',
            '$2x + 1 + \\frac{2}{x + 3}$',
            '$2x - 1 + \\frac{4}{x + 3}$',
          ],
          correct: 0,
          explanation:
            'Divide: $2x^2 \\div x = 2x$, and $2x(x + 3) = 2x^2 + 6x$. Subtract: $(2x^2 + 5x - 1) - (2x^2 + 6x) = -x - 1$.\nNext, $-x \\div x = -1$, and $-1(x + 3) = -x - 3$. Subtract: $(-x - 1) - (-x - 3) = 2$.\nSo the quotient is $2x - 1$ with remainder $2$: $2x - 1 + \\frac{2}{x + 3}$.\nCheck: $(x + 3)(2x - 1) + 2 = 2x^2 + 5x - 3 + 2 = 2x^2 + 5x - 1$.\n"$2x - 1 - \\frac{2}{x + 3}$" gets the remainder sign wrong (it would need a numerator ending in $-5$). "$2x + 1 + \\frac{2}{x + 3}$" would give $2x^2 + 7x + 5$ on recombining. "$2x - 1 + \\frac{4}{x + 3}$" would give a constant term of $+1$.',
          hint: 'Use long division, or write the numerator as $(x + 3)(\\text{something}) + \\text{remainder}$ and check by expanding.',
          traps: {
            1: {
              type: 'CALCULATION',
              why: 'The last subtraction is $(-x - 1) - (-x - 3) = +2$, not $-2$. With $-2$, recombining gives a constant of $-5$.',
            },
            2: {
              type: 'CALCULATION',
              why: 'The second quotient term is $-1$, since $-x \\div x = -1$. With $+1$, recombining gives $2x^2 + 7x + 5$.',
            },
            3: {
              type: 'CALCULATION',
              why: 'The remainder is 2. With 4, recombining gives $(x + 3)(2x - 1) + 4 = 2x^2 + 5x + 1$, so the constant is off.',
            },
          },
        },
        {
          id: 'q12',
          difficulty: 'HARD',
          stem: 'For nonzero $x$ and $y$ with $x \\ne -y$, which expression is equivalent to $\\frac{x^{-2} - y^{-2}}{x^{-1} + y^{-1}}$?',
          choices: ['$\\frac{x - y}{xy}$', '$x - y$', '$\\frac{1}{x - y}$', '$\\frac{y - x}{xy}$'],
          correct: 3,
          explanation:
            'Rewrite with positive exponents: $\\frac{\\frac{1}{x^2} - \\frac{1}{y^2}}{\\frac{1}{x} + \\frac{1}{y}}$.\nThe numerator is a difference of squares in $\\frac{1}{x}$ and $\\frac{1}{y}$: $\\left(\\frac{1}{x} - \\frac{1}{y}\\right)\\left(\\frac{1}{x} + \\frac{1}{y}\\right)$.\nCancel the factor $\\frac{1}{x} + \\frac{1}{y}$ (nonzero because $x \\ne -y$): the result is $\\frac{1}{x} - \\frac{1}{y} = \\frac{y - x}{xy}$.\nCheck with $x = 1$, $y = 2$: original $= \\frac{1 - \\frac{1}{4}}{1 + \\frac{1}{2}} = \\frac{3/4}{3/2} = \\frac{1}{2}$, and $\\frac{y - x}{xy} = \\frac{1}{2}$.\n"$\\frac{x - y}{xy}$" has the order of subtraction reversed (it gives $-\\frac{1}{2}$ in the check). "$x - y$" and "$\\frac{1}{x - y}$" come from treating a negative exponent as a sign change or from flipping the whole fraction; they give $-1$ in the check.',
          hint: 'Think of $x^{-2} - y^{-2}$ as a difference of two squares whose bases are $x^{-1}$ and $y^{-1}$.',
          traps: {
            0: {
              type: 'CALCULATION',
              why: 'You reversed the subtraction at the end. $\\frac{1}{x} - \\frac{1}{y} = \\frac{y - x}{xy}$, so the numerator is $y - x$.',
            },
            1: {
              type: 'CONCEPT',
              why: 'This treats $x^{-1}$ as if it were $x$. A negative exponent means a reciprocal. Test $x = 1$, $y = 2$: you get $-1$, not $\\frac{1}{2}$.',
            },
            2: {
              type: 'METHOD',
              why: 'Flipping the whole fraction does not handle negative exponents. Rewrite each power as a reciprocal; with $x = 1$, $y = 2$ this gives $-1$.',
            },
          },
        },
        {
          id: 'q13',
          difficulty: 'HARD',
          stem: 'The equation $(x + a)(x^2 - 3x + b) = x^3 + 2x^2 - 14x + c$ is true for all values of $x$, where $a$, $b$ and $c$ are constants. What is the value of $c$?',
          spr: { value: 5, display: '5' },
          explanation:
            'Expand: $(x + a)(x^2 - 3x + b) = x^3 - 3x^2 + bx + ax^2 - 3ax + ab = x^3 + (a - 3)x^2 + (b - 3a)x + ab$.\nMatch coefficients:\n• $x^2$: $a - 3 = 2$, so $a = 5$.\n• $x$: $b - 3a = -14$, so $b - 15 = -14$ and $b = 1$.\n• constant: $c = ab = 5 \\cdot 1 = 5$.\nA frequent error is to match only the constant terms first ($c = ab$) and stop, without finding $a$ and $b$ from the other coefficients.',
          hint: 'Expand the left side and line up the coefficients of $x^2$, then $x$, then the constant.',
          sprTraps: [
            {
              value: 1,
              type: 'MISREAD',
              why: '1 is $b$. The question asks for $c$, which equals the product $ab = 5 \\cdot 1 = 5$.',
            },
          ],
        },
        {
          id: 'q14',
          difficulty: 'HARD',
          stem: 'If $2x - 3y = 5$, what is the value of $\\frac{4^x}{8^y}$?',
          choices: ['$10$', '$25$', '$32$', '$1024$'],
          correct: 2,
          explanation:
            'Write both bases as powers of $2$: $4^x = (2^2)^x = 2^{2x}$ and $8^y = (2^3)^y = 2^{3y}$.\nThen $\\frac{4^x}{8^y} = 2^{2x - 3y} = 2^5 = 32$.\n"$10$" multiplies $2 \\cdot 5$ instead of raising $2$ to the fifth power. "$25$" computes $5^2$. "$1024$" uses base $4$ ($4^5$) without converting $8$ to the same base.',
          hint: 'You do not need $x$ and $y$ separately. Rewrite $4$ and $8$ as powers of the same base.',
          traps: {
            0: {
              type: 'CALCULATION',
              why: 'You multiplied $2 \\cdot 5$. The rules give $2^{2x - 3y} = 2^5$, which is 32.',
            },
            1: {
              type: 'CALCULATION',
              why: '25 is $5^2$, with the base and exponent swapped. The base is 2 and the exponent is $2x - 3y = 5$.',
            },
            3: {
              type: 'METHOD',
              why: 'You used base 4 and got $4^5$. Rewrite both 4 and 8 as powers of 2 before you combine them.',
            },
          },
        },
        {
          id: 'q15',
          difficulty: 'HARD',
          stem: 'For $x \\ne -\\frac{5}{2}$, the expression $\\frac{6x^2 + 7x - 20}{2x + 5}$ is equivalent to $ax + b$, where $a$ and $b$ are constants. What is the value of $ab$?',
          spr: { value: -12, display: '-12' },
          explanation:
            'If $\\frac{6x^2 + 7x - 20}{2x + 5} = ax + b$, then $6x^2 + 7x - 20 = (2x + 5)(ax + b)$.\nCompare: $2a = 6$ gives $a = 3$; $5b = -20$ gives $b = -4$.\nCheck the middle term: $(2x + 5)(3x - 4) = 6x^2 - 8x + 15x - 20 = 6x^2 + 7x - 20$. It matches.\nSo $ab = 3 \\cdot (-4) = -12$.',
          hint: 'Multiply both sides by $2x + 5$ and compare the leading coefficients and the constant terms.',
          sprTraps: [
            {
              value: 12,
              type: 'CALCULATION',
              why: 'From $5b = -20$, $b = -4$. Dropping the negative sign gives $ab = 3 \\cdot 4 = 12$.',
            },
            {
              value: -24,
              type: 'CALCULATION',
              why: 'The $x^2$ terms give $2a = 6$, so $a = 3$. Using $a = 6$ gives $6 \\cdot (-4) = -24$.',
            },
          ],
        },
        {
          id: 'q16',
          difficulty: 'HARD',
          stem: 'For $x \\ne 0$ and $x \\ne 1$, which expression is equivalent to $\\frac{x}{x - 1} - \\frac{1}{x^2 - x}$?',
          choices: ['$\\frac{x - 1}{x}$', '$\\frac{x + 1}{x}$', '$\\frac{1}{x}$', '$x + 1$'],
          correct: 1,
          explanation:
            'Factor the second denominator: $x^2 - x = x(x - 1)$. The common denominator is $x(x - 1)$.\n$\\frac{x \\cdot x}{x(x - 1)} - \\frac{1}{x(x - 1)} = \\frac{x^2 - 1}{x(x - 1)} = \\frac{(x - 1)(x + 1)}{x(x - 1)} = \\frac{x + 1}{x}$.\n"$\\frac{x - 1}{x}$" cancels the wrong factor of $x^2 - 1$. "$\\frac{1}{x}$" subtracts the numerators $x - 1$ without using a common denominator. "$x + 1$" cancels the $x$ in the denominator as well, which is not a factor of the numerator.',
          hint: 'Factor $x^2 - x$ first; the common denominator is hiding in it.',
          traps: {
            0: {
              type: 'CALCULATION',
              why: '$x^2 - 1 = (x - 1)(x + 1)$, and the $x - 1$ cancels with the denominator. What is left on top is $x + 1$, not $x - 1$.',
            },
            2: {
              type: 'METHOD',
              why: 'You subtracted the numerators, $x - 1$, without first rewriting $\\frac{x}{x - 1}$ over the common denominator $x(x - 1)$.',
            },
            3: {
              type: 'CONCEPT',
              why: 'You also canceled the $x$ in the denominator, but $x$ is not a factor of $x^2 - 1$. Only common factors cancel.',
            },
          },
        },
      ],
    },
    // ------------------------------------------------------------------ nonlinear equations & systems
    {
      slug: 'nonlinear-equations-systems',
      title: 'Nonlinear equations and systems',
      description:
        'Solve quadratic, radical and rational equations in one variable, use the discriminant to count solutions, and solve systems where a line meets a parabola or circle.',
      lesson: {
        title: 'Solving equations that are not lines',
        summary:
          'Quadratic, radical and rational equations each have a reliable method, and each has a trap. This lesson shows how to solve them, how to count solutions with the discriminant, and how to solve line-parabola systems.',
        objectives: [
          'Solve quadratics by factoring, square roots or the quadratic formula',
          'Use the discriminant to decide how many real solutions an equation has',
          'Solve radical and rational equations and reject extraneous solutions',
          'Solve a system of a line and a parabola (or circle) by substitution',
        ],
        minutes: 14,
        intro:
          'Once an equation has an $x^2$, a square root or $x$ in a denominator, the one-step balancing you use for lines is not enough. The SAT tests whether you can pick the right method and whether you check your answers, because squaring both sides or clearing denominators can create fake solutions.',
        testTip:
          'When the question asks *how many* solutions, you rarely need to find them: compute the discriminant. When a system asks for intersection points, substitute one equation into the other and you are back to a single quadratic.',
        concept: {
          heading: 'Methods and the discriminant',
          paragraphs: [
            'Put a quadratic in the form $ax^2 + bx + c = 0$. Try factoring first; if it will not factor nicely, use the quadratic formula.',
            'The **discriminant** $D = b^2 - 4ac$ tells you how many real solutions there are without solving.',
            'For **radical equations**, isolate the radical and square both sides. For **rational equations**, multiply by the common denominator. In both cases, plug every answer back in: values that make a denominator $0$ or a square root equal a negative number must be rejected.',
          ],
          math: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
          table: {
            headers: ['Discriminant $b^2 - 4ac$', 'Real solutions', 'Graph of $y = ax^2 + bx + c$'],
            rows: [
              ['positive', 'two', 'crosses the $x$-axis twice'],
              ['zero', 'exactly one', 'touches the $x$-axis at its vertex'],
              ['negative', 'none', 'never meets the $x$-axis'],
            ],
          },
          tip: 'A line and a parabola meet in exactly one point when the quadratic you get after substitution has discriminant $0$. That is how tangency questions are built.',
        },
        example: {
          title: 'A radical equation with a fake solution',
          problem: 'Solve $\\sqrt{x + 10} = x - 2$.',
          steps: [
            'Square both sides: $x + 10 = x^2 - 4x + 4$.',
            'Rearrange: $x^2 - 5x - 6 = 0$, so $(x - 6)(x + 1) = 0$ and $x = 6$ or $x = -1$.',
            'Check $x = 6$: $\\sqrt{16} = 4$ and $6 - 2 = 4$. It works.',
            'Check $x = -1$: $\\sqrt{9} = 3$ but $-1 - 2 = -3$. It fails, so it is extraneous.',
          ],
          answer: '$x = 6$ only',
        },
        reveal: {
          prompt: 'How many real solutions does $3x^2 - 4x + 2 = 0$ have?',
          reveal: '$D = (-4)^2 - 4(3)(2) = 16 - 24 = -8 < 0$, so there are no real solutions.',
        },
        warning:
          'Never divide both sides by an expression containing $x$ (for example dividing $x^2 = 5x$ by $x$). You lose the solution $x = 0$. Move everything to one side and factor instead.',
        recap: [
          'Set the quadratic equal to $0$, then factor or use the quadratic formula.',
          'Discriminant positive, zero, negative means two, one, zero real solutions.',
          'Check every solution of a radical or rational equation in the original.',
          'For a line-parabola system, substitute to get one quadratic.',
        ],
        remember:
          'Squaring and clearing denominators can add fake answers: always check in the original equation.',
      },
      items: [
        {
          id: 'q01',
          difficulty: 'EASY',
          stem: 'What are the solutions to $(x - 4)(2x + 3) = 0$?',
          choices: [
            '$4$ and $-\\frac{3}{2}$',
            '$-4$ and $\\frac{3}{2}$',
            '$4$ and $-3$',
            '$-4$ and $\\frac{2}{3}$',
          ],
          correct: 0,
          explanation:
            'A product is $0$ when one of its factors is $0$.\n$x - 4 = 0$ gives $x = 4$. $2x + 3 = 0$ gives $2x = -3$, so $x = -\\frac{3}{2}$.\n"$-4$ and $\\frac{3}{2}$" flips both signs. "$4$ and $-3$" forgets to divide by the coefficient $2$. "$-4$ and $\\frac{2}{3}$" flips signs and inverts the fraction.',
          hint: 'Set each factor equal to zero separately.',
          traps: {
            1: {
              type: 'CONCEPT',
              why: 'You flipped both signs. $x - 4 = 0$ gives $x = 4$, and $2x + 3 = 0$ gives $x = -\\frac{3}{2}$.',
            },
            2: {
              type: 'CALCULATION',
              why: 'From $2x + 3 = 0$ you get $2x = -3$. You still need to divide by 2, giving $-\\frac{3}{2}$.',
            },
            3: {
              type: 'METHOD',
              why: 'This reads numbers off the factors, flipping signs and inverting the fraction. Set each factor equal to zero and solve.',
            },
          },
        },
        {
          id: 'q02',
          difficulty: 'EASY',
          stem: 'What value of $x$ satisfies $\\sqrt{x + 5} = 4$?',
          spr: { value: 11, display: '11' },
          explanation:
            'Square both sides: $x + 5 = 16$, so $x = 11$.\nCheck: $\\sqrt{11 + 5} = \\sqrt{16} = 4$. It works.\nA common mistake is to subtract $5$ from $4$ to get $-1$, which skips squaring.',
          hint: 'Undo the square root first by squaring both sides.',
          sprTraps: [
            {
              value: -1,
              type: 'METHOD',
              why: 'You subtracted 5 from 4 without undoing the square root. Square both sides first: $x + 5 = 16$.',
            },
            {
              value: 16,
              type: 'MISREAD',
              why: '16 is the value of $x + 5$. Subtract 5 to get $x$.',
            },
          ],
        },
        {
          id: 'q03',
          difficulty: 'EASY',
          stem: 'Which of the following is a solution to $x^2 - 7x + 10 = 0$?',
          choices: ['$-5$', '$-2$', '$5$', '$10$'],
          correct: 2,
          explanation:
            'Factor: we need two numbers that multiply to $10$ and add to $-7$, namely $-2$ and $-5$. So $(x - 2)(x - 5) = 0$ and $x = 2$ or $x = 5$. Only $5$ is listed.\n"$-5$" and "$-2$" are the numbers inside the factors, not the solutions; for example $(-5)^2 - 7(-5) + 10 = 70$. "$10$" is the constant term: $100 - 70 + 10 = 40 \\ne 0$.',
          hint: 'Factor the trinomial, then set each factor equal to zero. Watch the signs.',
          traps: {
            0: {
              type: 'CONCEPT',
              why: '$-5$ is the number inside the factor $(x - 5)$. The solution is the value that makes the factor zero: $x = 5$.',
            },
            1: {
              type: 'CONCEPT',
              why: '$-2$ comes from the factor $(x - 2)$, but it is not a solution: $(-2)^2 - 7(-2) + 10 = 28$, not 0.',
            },
            3: {
              type: 'TRAP',
              why: '10 is the constant term, not a solution. Substituting gives $100 - 70 + 10 = 40$, not 0.',
            },
          },
        },
        {
          id: 'q04',
          difficulty: 'EASY',
          stem: 'How many distinct real solutions does the equation $x^2 + 6x + 9 = 0$ have?',
          choices: ['Zero', 'Exactly one', 'Exactly two', 'Infinitely many'],
          correct: 1,
          explanation:
            '$x^2 + 6x + 9 = (x + 3)^2$, so the equation is $(x + 3)^2 = 0$ and the only solution is $x = -3$.\nThe discriminant confirms this: $6^2 - 4(1)(9) = 36 - 36 = 0$, which means exactly one real solution.\n"Exactly two" counts the repeated factor twice, but $-3$ is a single distinct value. "Zero" would need a negative discriminant. "Infinitely many" only happens when both sides are identical, such as $0 = 0$.',
          hint: 'Compute $b^2 - 4ac$, or look for a perfect-square pattern.',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'A discriminant of 0 means exactly one solution, not zero solutions. Here $36 - 36 = 0$.',
            },
            2: {
              type: 'TRAP',
              why: '$(x + 3)^2$ has two identical factors, but both give $x = -3$. The question counts distinct solutions.',
            },
            3: {
              type: 'CONCEPT',
              why: 'Infinitely many solutions happens only when both sides are identical, like $0 = 0$. This equation holds only at $x = -3$.',
            },
          },
        },
        {
          id: 'q05',
          difficulty: 'EASY',
          stem: 'Which ordered pair $(x, y)$ is a solution to the system below?\n$$y = x^2 - 1$$\n$$y = 8$$',
          choices: ['$(8, 3)$', '$(9, 8)$', '$(\\sqrt{7}, 8)$', '$(-3, 8)$'],
          correct: 3,
          explanation:
            'Substitute $y = 8$: $8 = x^2 - 1$, so $x^2 = 9$ and $x = 3$ or $x = -3$. The solutions are $(3, 8)$ and $(-3, 8)$; only $(-3, 8)$ is listed.\nCheck: $(-3)^2 - 1 = 8$.\n"$(8, 3)$" swaps $x$ and $y$. "$(9, 8)$" uses $x^2 = 9$ but forgets to take the square root. "$(\\sqrt{7}, 8)$" subtracts $1$ instead of adding it.',
          hint: 'Replace $y$ with $8$ in the first equation and solve for $x$. A square has two roots.',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'You swapped the coordinates. With $y = 8$, the point is $(x, 8)$, where $x = 3$ or $x = -3$.',
            },
            1: {
              type: 'TRAP',
              why: '9 is the value of $x^2$, not $x$. Take the square root: $x = 3$ or $x = -3$.',
            },
            2: {
              type: 'CALCULATION',
              why: 'You subtracted 1 instead of adding it. From $8 = x^2 - 1$, $x^2 = 9$, not 7.',
            },
          },
        },
        {
          id: 'q06',
          difficulty: 'MEDIUM',
          stem: 'For what value of $k$ does the equation $x^2 - 10x + k = 0$ have exactly one real solution?',
          choices: ['$5$', '$10$', '$25$', '$100$'],
          correct: 2,
          explanation:
            'Exactly one real solution means the discriminant is $0$: $(-10)^2 - 4(1)(k) = 0$, so $100 - 4k = 0$ and $k = 25$.\nCheck: $x^2 - 10x + 25 = (x - 5)^2$, which has the single solution $x = 5$.\n"$5$" is the solution $x$, not $k$. "$100$" is $b^2$ without dividing by $4a$. "$10$" is just the size of the middle coefficient.',
          hint: 'Which part of the quadratic formula decides how many real solutions there are?',
          traps: {
            0: {
              type: 'MISREAD',
              why: '5 is the repeated solution $x$, not the constant $k$. With $x = 5$ as a double root, $k = 5^2 = 25$.',
            },
            1: {
              type: 'CONCEPT',
              why: '10 is just the size of the middle coefficient. One real solution means the discriminant $100 - 4k$ equals 0.',
            },
            3: {
              type: 'CALCULATION',
              why: '100 is $b^2$. Setting $100 - 4k = 0$ means you still divide by 4: $k = 25$.',
            },
          },
        },
        {
          id: 'q07',
          difficulty: 'MEDIUM',
          stem: 'What are all solutions to $\\frac{x^2}{x - 3} = \\frac{9}{x - 3}$?',
          choices: ['$-3$ only', '$3$ only', '$-3$ and $3$', 'There are no solutions.'],
          correct: 0,
          explanation:
            'Multiply both sides by $x - 3$: $x^2 = 9$, so $x = 3$ or $x = -3$.\nBut $x = 3$ makes the denominator $0$, so it is not allowed in the original equation. Check $x = -3$: $\\frac{9}{-6} = \\frac{9}{-6}$. It works.\n"$-3$ and $3$" forgets to check excluded values. "$3$ only" keeps exactly the value that is undefined. "There are no solutions." overreacts: only one of the two candidates is rejected.',
          hint: 'After clearing the denominator, check each candidate in the original equation. What can a denominator never be?',
          traps: {
            1: {
              type: 'CONCEPT',
              why: '$x = 3$ makes the denominator $x - 3$ equal 0, so the original equation is undefined there. It cannot be a solution.',
            },
            2: {
              type: 'METHOD',
              why: 'Both values solve $x^2 = 9$, but you skipped the check. $x = 3$ makes a denominator 0, so it must be rejected.',
            },
            3: {
              type: 'TRAP',
              why: 'Only $x = 3$ is rejected. $x = -3$ gives $\\frac{9}{-6} = \\frac{9}{-6}$, so it is a valid solution.',
            },
          },
        },
        {
          id: 'q08',
          difficulty: 'MEDIUM',
          stem: 'The system below has two solutions, $(a, b)$ with $a > 0$ and one other.\n$$y = x^2 - 2x - 3$$\n$$y = x + 1$$\nWhat is the value of $b$?',
          choices: ['$-1$', '$0$', '$4$', '$5$'],
          correct: 3,
          explanation:
            'Set the expressions for $y$ equal: $x^2 - 2x - 3 = x + 1$, so $x^2 - 3x - 4 = 0$ and $(x - 4)(x + 1) = 0$.\nSo $x = 4$ or $x = -1$. The solution with $x > 0$ has $a = 4$, and $b = 4 + 1 = 5$.\nCheck in the parabola: $16 - 8 - 3 = 5$.\n"$4$" is $a$, not $b$. "$0$" is the $y$-value of the other intersection point $(-1, 0)$. "$-1$" is the $x$-value of that other point.',
          hint: 'Set the two right-hand sides equal to each other, solve for $x$, then find $y$.',
          traps: {
            0: {
              type: 'MISREAD',
              why: '$-1$ is the $x$-value of the other intersection point, $(-1, 0)$. The question asks for $b$ in the point with $x > 0$.',
            },
            1: {
              type: 'MISREAD',
              why: '0 is the $y$-value of the point $(-1, 0)$. You need the point with $x > 0$, which is $(4, 5)$.',
            },
            2: {
              type: 'TRAP',
              why: '4 is $a$, the $x$-value. Substitute it into $y = x + 1$ to get $b = 5$.',
            },
          },
        },
        {
          id: 'q09',
          difficulty: 'MEDIUM',
          stem: 'What are all solutions to $\\sqrt{2x + 7} = x + 2$?',
          choices: ['$1$ only', '$-3$ only', '$1$ and $-3$', 'There are no real solutions.'],
          correct: 0,
          explanation:
            'Square both sides: $2x + 7 = x^2 + 4x + 4$, so $x^2 + 2x - 3 = 0$ and $(x + 3)(x - 1) = 0$.\nCandidates: $x = 1$ and $x = -3$.\nCheck $x = 1$: $\\sqrt{9} = 3$ and $1 + 2 = 3$. It works.\nCheck $x = -3$: $\\sqrt{1} = 1$ but $-3 + 2 = -1$. A square root is never negative, so $-3$ is extraneous.\n"$1$ and $-3$" skips the check. "$-3$ only" rejects the wrong candidate.',
          hint: 'Squaring can create extra answers. Test each candidate in the original equation, remembering that a square root is never negative.',
          traps: {
            1: {
              type: 'CONCEPT',
              why: 'This keeps the extraneous value and drops the real one. At $x = -3$, $\\sqrt{1} = 1$ but $x + 2 = -1$; at $x = 1$ both sides are 3.',
            },
            2: {
              type: 'METHOD',
              why: 'Both values solve the squared equation, but $x = -3$ gives $1 = -1$ in the original. Check every candidate after squaring.',
            },
            3: {
              type: 'TRAP',
              why: 'Squaring gives candidates 1 and $-3$, and $x = 1$ checks: $\\sqrt{9} = 3 = 1 + 2$. So there is a real solution.',
            },
          },
        },
        {
          id: 'q10',
          difficulty: 'MEDIUM',
          stem: 'What are the solutions to $2x^2 - 4x - 3 = 0$?',
          choices: [
            '$1 \\pm \\sqrt{10}$',
            '$\\frac{2 \\pm \\sqrt{10}}{2}$',
            '$\\frac{4 \\pm \\sqrt{10}}{4}$',
            '$\\frac{-2 \\pm \\sqrt{10}}{2}$',
          ],
          correct: 1,
          explanation:
            'Use the quadratic formula with $a = 2$, $b = -4$, $c = -3$:\n$x = \\frac{4 \\pm \\sqrt{16 + 24}}{4} = \\frac{4 \\pm \\sqrt{40}}{4} = \\frac{4 \\pm 2\\sqrt{10}}{4} = \\frac{2 \\pm \\sqrt{10}}{2}$.\n"$\\frac{4 \\pm \\sqrt{10}}{4}$" simplifies $\\sqrt{40}$ as $\\sqrt{10}$, losing the factor $2$. "$1 \\pm \\sqrt{10}$" divides only the $4$ by $4$, not the radical term. "$\\frac{-2 \\pm \\sqrt{10}}{2}$" uses $b$ instead of $-b$.',
          hint: 'Use the quadratic formula carefully, then simplify $\\sqrt{40}$ and divide every term of the numerator.',
          traps: {
            0: {
              type: 'CALCULATION',
              why: 'You divided the 4 by 4 but $2\\sqrt{10}$ only by 2. Every term of the numerator must be divided by the same 4.',
            },
            2: {
              type: 'CALCULATION',
              why: '$\\sqrt{40} = \\sqrt{4 \\cdot 10} = 2\\sqrt{10}$, not $\\sqrt{10}$. You lost the factor 2.',
            },
            3: {
              type: 'METHOD',
              why: 'The formula starts with $-b$. Here $b = -4$, so $-b = 4$; you used $-4$.',
            },
          },
        },
        {
          id: 'q11',
          difficulty: 'MEDIUM',
          stem: 'The system below has a solution $(x, y)$ with $x > 0$.\n$$x^2 + y^2 = 25$$\n$$y = x + 1$$\nWhat is the value of $xy$?',
          spr: { value: 12, display: '12' },
          explanation:
            'Substitute $y = x + 1$: $x^2 + (x + 1)^2 = 25$, so $2x^2 + 2x + 1 = 25$, $2x^2 + 2x - 24 = 0$ and $x^2 + x - 12 = 0$.\nFactor: $(x + 4)(x - 3) = 0$, so $x = 3$ or $x = -4$. With $x > 0$, $x = 3$ and $y = 4$.\nCheck: $9 + 16 = 25$. So $xy = 3 \\cdot 4 = 12$.\nA common error is expanding $(x + 1)^2$ as $x^2 + 1$, which loses the $2x$ term.',
          hint: 'Substitute the linear equation into the circle equation and expand $(x + 1)^2$ fully.',
          sprTraps: [
            {
              value: 3,
              type: 'MISREAD',
              why: '3 is $x$. The question asks for $xy$, and $y = x + 1 = 4$.',
            },
          ],
        },
        {
          id: 'q12',
          difficulty: 'HARD',
          stem: 'What value of $x$ satisfies $\\sqrt{x + 7} - \\sqrt{x} = 1$?',
          choices: ['$3$', '$9$', '$16$', '$36$'],
          correct: 1,
          explanation:
            'Isolate one radical: $\\sqrt{x + 7} = 1 + \\sqrt{x}$.\nSquare: $x + 7 = 1 + 2\\sqrt{x} + x$, so $6 = 2\\sqrt{x}$, $\\sqrt{x} = 3$ and $x = 9$.\nCheck: $\\sqrt{16} - \\sqrt{9} = 4 - 3 = 1$. It works.\n"$3$" is $\\sqrt{x}$, not $x$. "$36$" forgets the factor $2$ in $2\\sqrt{x}$ ($\\sqrt{x} = 6$). "$16$" is the value of $x + 7$.',
          hint: 'Get one square root alone on one side before squaring; the $x$ terms will cancel.',
          traps: {
            0: { type: 'MISREAD', why: '3 is the value of $\\sqrt{x}$. Square it to get $x = 9$.' },
            2: {
              type: 'TRAP',
              why: '16 is the value of $x + 7$ when $x = 9$. Check: $x = 16$ gives $\\sqrt{23} - 4$, which is not 1.',
            },
            3: {
              type: 'CALCULATION',
              why: 'Squaring $1 + \\sqrt{x}$ gives $1 + 2\\sqrt{x} + x$. Dropping the 2 leads to $\\sqrt{x} = 6$ and $x = 36$.',
            },
          },
        },
        {
          id: 'q13',
          difficulty: 'HARD',
          stem: 'What is the solution to $\\frac{3}{x + 1} + \\frac{2}{x - 1} = \\frac{10}{x^2 - 1}$?',
          spr: { value: 2.2, tolerance: 0.001, display: '11/5' },
          explanation:
            'Note $x^2 - 1 = (x + 1)(x - 1)$, and $x \\ne \\pm 1$. Multiply every term by $(x + 1)(x - 1)$:\n$3(x - 1) + 2(x + 1) = 10$, so $3x - 3 + 2x + 2 = 10$, $5x - 1 = 10$ and $x = \\frac{11}{5}$.\nSince $\\frac{11}{5}$ is not $1$ or $-1$, it is a valid solution. You may enter $11/5$ or $2.2$.\nA common error is to multiply only the right side by the denominator, or to write $3(x + 1)$ instead of $3(x - 1)$.',
          hint: 'Factor $x^2 - 1$ to find the common denominator, then multiply every term by it.',
          sprTraps: [
            {
              value: 1.8,
              type: 'CALCULATION',
              why: 'You multiplied each numerator by its own denominator. $\\frac{3}{x + 1}$ needs the missing factor: $3(x - 1)$, not $3(x + 1)$.',
            },
            {
              value: 2,
              type: 'CALCULATION',
              why: 'You dropped the constants. $3(x - 1) + 2(x + 1) = 5x - 1$, so $5x = 11$, not $5x = 10$.',
            },
          ],
        },
        {
          id: 'q14',
          difficulty: 'HARD',
          stem: 'The equation $x^2 - 6x + c = 0$, where $c$ is a constant, has two real solutions that differ by $4$. What is the value of $c$?',
          choices: ['$-7$', '$8$', '$5$', '$9$'],
          correct: 2,
          explanation:
            'The two solutions are symmetric about the axis $x = \\frac{6}{2} = 3$. If they differ by $4$, each is $2$ away from $3$: the solutions are $1$ and $5$.\nThe product of the solutions equals $c$ (for $x^2 + bx + c$), so $c = 1 \\cdot 5 = 5$. Check: $(x - 1)(x - 5) = x^2 - 6x + 5$.\n"$-7$" places each solution $4$ away from $3$ (solutions $-1$ and $7$), so they would differ by $8$. "$8$" uses solutions $2$ and $4$, which differ by only $2$. "$9$" is the value that gives a single repeated solution.',
          hint: 'The two solutions of $x^2 - 6x + c = 0$ are centered on $x = 3$. How far from $3$ must each be?',
          traps: {
            0: {
              type: 'METHOD',
              why: 'You placed each solution 4 away from 3, giving $-1$ and 7. Those differ by 8; each must be 2 away from 3.',
            },
            1: {
              type: 'CALCULATION',
              why: 'Solutions 2 and 4 multiply to 8 but differ by only 2. With center 3 and a gap of 4, the solutions are 1 and 5.',
            },
            3: {
              type: 'TRAP',
              why: '$c = 9$ gives $(x - 3)^2$, which has one repeated solution. Two solutions that differ by 4 need $c = 5$.',
            },
          },
        },
        {
          id: 'q15',
          difficulty: 'HARD',
          stem: 'If $x > 0$ and $x^4 - 5x^2 - 36 = 0$, what is the value of $x$?',
          choices: ['$2$', '$\\sqrt{5}$', '$9$', '$3$'],
          correct: 3,
          explanation:
            'Treat $x^2$ as a single unknown $u$: $u^2 - 5u - 36 = 0$, so $(u - 9)(u + 4) = 0$ and $u = 9$ or $u = -4$.\n$x^2 = -4$ has no real solution, so $x^2 = 9$ and, with $x > 0$, $x = 3$.\nCheck: $81 - 45 - 36 = 0$.\n"$9$" is $x^2$, not $x$. "$2$" comes from turning $x^2 = -4$ into $x = 2$, which ignores the sign. "$\\sqrt{5}$" ignores the constant term and solves $x^4 = 5x^2$; check: $25 - 25 - 36 \\ne 0$.',
          hint: 'The equation only contains $x^4$ and $x^2$. Try letting $u = x^2$.',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'This takes $x^2 = -4$ and drops the sign. No real number squared is negative, so that case gives no solution.',
            },
            1: {
              type: 'METHOD',
              why: 'This solves $x^4 = 5x^2$ and ignores the $-36$. Check: $25 - 25 - 36 \\ne 0$.',
            },
            2: {
              type: 'MISREAD',
              why: '9 is the value of $x^2$. Take the positive square root to get $x = 3$.',
            },
          },
        },
        {
          id: 'q16',
          difficulty: 'HARD',
          stem: 'In the $xy$-plane, the parabola $y = x^2 + 2x - 8$ and the line $y = 4x + k$, where $k$ is a constant, intersect at exactly one point. What is the value of $k$?',
          spr: { value: -9, display: '-9' },
          explanation:
            'Set the equations equal: $x^2 + 2x - 8 = 4x + k$, so $x^2 - 2x - (8 + k) = 0$.\nExactly one intersection means the discriminant is $0$: $(-2)^2 - 4(1)(-(8 + k)) = 0$, so $4 + 32 + 4k = 0$ and $k = -9$.\nCheck: $x^2 - 2x + 1 = (x - 1)^2 = 0$ gives the single point $x = 1$, $y = -5$, and the line $y = 4x - 9$ also gives $y = -5$ at $x = 1$.',
          hint: 'Substitute to get one quadratic in $x$. What must its discriminant be for there to be exactly one solution?',
          sprTraps: [
            {
              value: -7,
              type: 'CALCULATION',
              why: 'The constant term is $-(8 + k)$, not $8 + k$. Dropping that sign gives $4 - 4(8 + k) = 0$ and $k = -7$.',
            },
            {
              value: 1,
              type: 'MISREAD',
              why: '1 is the $x$-coordinate of the point where they touch. The question asks for the constant $k$.',
            },
          ],
        },
      ],
    },
    // ------------------------------------------------------------------ nonlinear functions
    {
      slug: 'nonlinear-functions',
      title: 'Nonlinear functions',
      description:
        'Read and use quadratic and exponential functions: vertex, intercepts, growth and decay models, function notation and graph transformations.',
      lesson: {
        title: 'Quadratic and exponential functions',
        summary:
          'Quadratics model things that rise and fall; exponentials model things that grow or shrink by a constant percent. This lesson shows how each form reveals key features and how to shift graphs.',
        objectives: [
          'Find the vertex, intercepts and maximum or minimum of a quadratic',
          'Build and interpret exponential growth and decay models',
          'Evaluate and compose functions using function notation',
          'Apply shifts and reflections to graphs',
        ],
        minutes: 14,
        intro:
          "A function is a rule that takes an input and returns one output. On the SAT, nonlinear functions show up in context (a ball's height, a bacteria colony, a car losing value) and in pure algebra. The key skill is knowing which form of the equation shows which feature.",
        testTip:
          'Pick the form that answers the question: vertex form shows the max or min, factored form shows the $x$-intercepts, standard form shows the $y$-intercept. For exponentials, the base tells you the percent change per period.',
        concept: {
          heading: 'Forms, features and models',
          paragraphs: [
            'A quadratic $f(x) = ax^2 + bx + c$ has its vertex at $x = -\\frac{b}{2a}$. If $a > 0$ it opens up (minimum at the vertex); if $a < 0$ it opens down (maximum).',
            'An exponential model $f(t) = a \\cdot b^t$ starts at $a$ when $t = 0$. If $b > 1$, it grows by $(b - 1) \\times 100$ percent per period; if $0 < b < 1$, it decays by $(1 - b) \\times 100$ percent per period.',
            'Transformations: $f(x - h)$ moves the graph right $h$; $f(x) + k$ moves it up $k$; $-f(x)$ reflects it over the $x$-axis.',
          ],
          math: 'f(x) = a(x - h)^2 + k \\quad\\text{(vertex } (h, k)\\text{)} \\qquad f(t) = a(1 + r)^t',
          table: {
            headers: ['Form', 'What you can read directly'],
            rows: [
              ['$f(x) = ax^2 + bx + c$', '$y$-intercept $(0, c)$'],
              ['$f(x) = a(x - h)^2 + k$', 'vertex $(h, k)$, max or min value $k$'],
              [
                '$f(x) = a(x - p)(x - q)$',
                '$x$-intercepts $p$ and $q$; vertex at $x = \\frac{p + q}{2}$',
              ],
              ['$f(t) = a \\cdot b^t$', 'initial value $a$, growth factor $b$'],
            ],
          },
          tip: 'The axis of symmetry is halfway between the two $x$-intercepts. Use it to find the vertex quickly from factored form.',
        },
        example: {
          title: 'Maximum height of a thrown ball',
          problem:
            "A ball's height in feet after $t$ seconds is $h(t) = -16t^2 + 48t + 5$. What is the maximum height?",
          steps: [
            'The parabola opens down ($a = -16 < 0$), so the vertex is a maximum.',
            'Vertex time: $t = -\\frac{b}{2a} = -\\frac{48}{2(-16)} = 1.5$ seconds.',
            'Height then: $h(1.5) = -16(2.25) + 48(1.5) + 5 = -36 + 72 + 5 = 41$.',
          ],
          answer: '$41$ feet, at $t = 1.5$ seconds',
        },
        reveal: {
          prompt:
            'A town of $20{,}000$ people shrinks by 3% each year. Write a model for the population after $t$ years.',
          reveal:
            '$P(t) = 20{,}000(0.97)^t$, since keeping 97% each year means multiplying by $0.97$.',
        },
        warning:
          '$f(x - 3)$ shifts the graph **right** 3, not left. The sign inside the parentheses works opposite to what it looks like.',
        recap: [
          'Vertex at $x = -\\frac{b}{2a}$; plug back in for the max or min value.',
          'Factored form gives $x$-intercepts; standard form gives the $y$-intercept.',
          'Exponential $a \\cdot b^t$: start at $a$, multiply by $b$ each period.',
          'Inside changes move horizontally (opposite sign); outside changes move vertically.',
        ],
        remember:
          'Choose the form of the function that displays the feature the question asks about.',
      },
      items: [
        {
          id: 'q01',
          difficulty: 'EASY',
          stem: 'The function $f$ is defined by $f(x) = 2x^2 - 3x + 1$. What is the value of $f(-2)$?',
          spr: { value: 15, display: '15' },
          explanation:
            'Substitute $x = -2$: $f(-2) = 2(-2)^2 - 3(-2) + 1 = 2(4) + 6 + 1 = 15$.\nCommon slips: computing $-2^2$ as $-4$ (giving $-8 + 6 + 1 = -1$), or treating $-3(-2)$ as $-6$ (giving $3$).',
          hint: 'Put $-2$ in parentheses everywhere you see $x$, and square before multiplying by $2$.',
          sprTraps: [
            {
              value: -1,
              type: 'CALCULATION',
              why: 'You computed $(-2)^2$ as $-4$. In parentheses, $(-2)^2 = 4$, so the first term is $2(4) = 8$.',
            },
            {
              value: 3,
              type: 'CALCULATION',
              why: 'You treated $-3(-2)$ as $-6$. A negative times a negative is positive, so it is $+6$.',
            },
            {
              value: 23,
              type: 'CALCULATION',
              why: 'You squared $2(-2)$ instead of only $-2$. Square first, then multiply: $2(-2)^2 = 2(4) = 8$.',
            },
          ],
        },
        {
          id: 'q02',
          difficulty: 'EASY',
          stem: 'What is the vertex of the graph of $y = (x - 3)^2 + 5$ in the $xy$-plane?',
          choices: ['$(-3, 5)$', '$(3, 5)$', '$(3, -5)$', '$(5, 3)$'],
          correct: 1,
          explanation:
            'Vertex form $y = a(x - h)^2 + k$ has vertex $(h, k)$. Here $h = 3$ and $k = 5$, so the vertex is $(3, 5)$.\nYou can confirm: the smallest value of $(x - 3)^2$ is $0$, at $x = 3$, which makes $y = 5$.\n"$(-3, 5)$" takes the sign inside the parentheses literally. "$(3, -5)$" flips the vertical shift. "$(5, 3)$" swaps the coordinates.',
          hint: 'For what value of $x$ is $(x - 3)^2$ as small as possible?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'In $(x - h)^2$, the vertex is at $x = h$. Here $x - 3 = 0$ when $x = 3$, not $-3$.',
            },
            2: {
              type: 'CALCULATION',
              why: 'The $+5$ outside moves the graph up, so the $y$-value of the vertex is 5, not $-5$.',
            },
            3: {
              type: 'MISREAD',
              why: 'You swapped the coordinates. The vertex is $(h, k)$, with the $x$-value 3 first.',
            },
          },
        },
        {
          id: 'q03',
          difficulty: 'EASY',
          stem: 'A lab culture starts with $500$ bacteria, and the number of bacteria doubles every hour. Which function gives the number of bacteria $P(t)$ after $t$ hours?',
          choices: [
            '$P(t) = 500 + 2t$',
            '$P(t) = 2(500)^t$',
            '$P(t) = 500(2)^t$',
            '$P(t) = 500t^2$',
          ],
          correct: 2,
          explanation:
            'Doubling every hour means multiplying by $2$ once per hour, starting from $500$: $P(t) = 500(2)^t$. Check: $P(0) = 500$, $P(1) = 1000$, $P(2) = 2000$.\n"$P(t) = 500 + 2t$" adds 2 bacteria per hour (linear). "$P(t) = 2(500)^t$" swaps the starting value and the growth factor, giving $P(0) = 2$. "$P(t) = 500t^2$" gives $P(0) = 0$.',
          hint: 'Check each choice at $t = 0$ and $t = 1$.',
          traps: {
            0: {
              type: 'METHOD',
              why: '$500 + 2t$ is linear growth of 2 bacteria per hour. Doubling means multiplying by 2 each hour.',
            },
            1: {
              type: 'CONCEPT',
              why: 'This swaps the starting value and the growth factor. At $t = 0$ it gives 2 bacteria, not 500.',
            },
            3: {
              type: 'METHOD',
              why: '$500t^2$ gives 0 bacteria at $t = 0$. Repeated doubling needs $t$ in the exponent: $500(2)^t$.',
            },
          },
        },
        {
          id: 'q04',
          difficulty: 'EASY',
          stem: 'The value, in dollars, of a used car $t$ years after purchase is modeled by $V(t) = 12{,}000(0.85)^t$. Which statement best describes the meaning of $0.85$ in this model?',
          choices: [
            'The value increases by 85% each year.',
            'The value decreases by 85% each year.',
            'The value decreases by 0.85 dollars each year.',
            'The value decreases by 15% each year.',
          ],
          correct: 3,
          explanation:
            'Multiplying by $0.85$ each year keeps 85% of the value, so 15% is lost each year ($1 - 0.85 = 0.15$).\n"The value decreases by 85% each year." confuses the part kept with the part lost. "The value increases by 85% each year." would need a factor of $1.85$. "The value decreases by 0.85 dollars each year." describes a linear model, not a repeated multiplication.',
          hint: 'If you multiply by $0.85$, what percent of the value remains?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'A factor below 1 makes the value shrink. An 85% increase would need a factor of $1.85$.',
            },
            1: {
              type: 'TRAP',
              why: '0.85 is the part kept each year, not the part lost. The loss is $1 - 0.85 = 0.15$, or 15%.',
            },
            2: {
              type: 'CONCEPT',
              why: 'A fixed dollar drop each year would be a linear model. Here the value is multiplied by 0.85 each year.',
            },
          },
        },
        {
          id: 'q05',
          difficulty: 'EASY',
          stem: 'The graph of $y = (x + 2)(x - 5)$ crosses the $y$-axis at the point $(0, b)$. What is the value of $b$?',
          choices: ['$-10$', '$-5$', '$2$', '$10$'],
          correct: 0,
          explanation:
            'The $y$-axis is where $x = 0$: $y = (0 + 2)(0 - 5) = 2(-5) = -10$.\n"$2$" and "$-5$" come from reading single factors; also $-2$ and $5$ are the $x$-intercepts, not the $y$-intercept. "$10$" drops the negative sign.',
          hint: 'What is the $x$-coordinate of every point on the $y$-axis?',
          traps: {
            1: {
              type: 'TRAP',
              why: '$-5$ is the number in one factor. At $x = 0$ the whole product is $(2)(-5) = -10$.',
            },
            2: {
              type: 'CONCEPT',
              why: '2 comes from one factor alone. The $y$-intercept is the full product at $x = 0$: $2 \\cdot (-5) = -10$.',
            },
            3: {
              type: 'CALCULATION',
              why: 'You dropped the negative sign. $(0 + 2)(0 - 5) = 2 \\cdot (-5) = -10$.',
            },
          },
        },
        {
          id: 'q06',
          difficulty: 'MEDIUM',
          stem: 'The graph of the quadratic function $y = f(x)$ has its vertex at $(2, -3)$. The function $g$ is defined by $g(x) = f(x + 5) - 2$. What is the vertex of the graph of $y = g(x)$?',
          choices: ['$(7, -5)$', '$(-3, -5)$', '$(-3, -1)$', '$(7, -1)$'],
          correct: 1,
          explanation:
            '$f(x + 5)$ shifts the graph $5$ units **left**, so the $x$-coordinate becomes $2 - 5 = -3$.\nSubtracting $2$ outside shifts it $2$ units down: $-3 - 2 = -5$.\nThe new vertex is $(-3, -5)$. Check: $g(-3) = f(2) - 2 = -3 - 2 = -5$.\n"$(7, -5)$" shifts right instead of left. "$(-3, -1)$" shifts up instead of down. "$(7, -1)$" reverses both.',
          hint: 'Ask: what input to $g$ makes the input to $f$ equal to $2$?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: '$f(x + 5)$ shifts the graph left, not right. The input $x = -3$ makes $x + 5 = 2$.',
            },
            2: {
              type: 'CALCULATION',
              why: 'Subtracting 2 outside moves the graph down, so the $y$-value is $-3 - 2 = -5$, not $-3 + 2$.',
            },
            3: {
              type: 'CONCEPT',
              why: 'Both shifts are reversed. $+5$ inside moves the graph left 5, and $-2$ outside moves it down 2.',
            },
          },
        },
        {
          id: 'q07',
          difficulty: 'MEDIUM',
          stem: 'The function $f$ is defined by $f(x) = x^2 - 8x + 7$. What is the minimum value of $f(x)$?',
          spr: { value: -9, display: '-9' },
          explanation:
            'The parabola opens up, so its minimum is at the vertex, $x = -\\frac{-8}{2(1)} = 4$.\n$f(4) = 16 - 32 + 7 = -9$.\nOr complete the square: $f(x) = (x - 4)^2 - 9$, whose smallest value is $-9$.\nA common mistake is to answer $4$, which is where the minimum happens, not the minimum value itself.',
          hint: 'Find the $x$-coordinate of the vertex, then evaluate $f$ there.',
          sprTraps: [
            {
              value: 4,
              type: 'MISREAD',
              why: '4 is where the minimum happens, the $x$-value of the vertex. The minimum value is $f(4) = -9$.',
            },
            {
              value: 55,
              type: 'CALCULATION',
              why: 'The vertex is at $x = -\\frac{-8}{2} = 4$. Using $x = -4$ gives $16 + 32 + 7 = 55$.',
            },
            {
              value: 7,
              type: 'TRAP',
              why: '7 is the $y$-intercept $f(0)$, not the lowest point. The minimum is at the vertex, $x = 4$.',
            },
          ],
        },
        {
          id: 'q08',
          difficulty: 'MEDIUM',
          stem: 'The graph of $y = 2x^2 - 5x - 12$ intersects the $x$-axis at $(a, 0)$ and $(b, 0)$. What is the distance between these two points?',
          choices: ['$\\frac{5}{2}$', '$\\frac{11}{2}$', '$7$', '$12$'],
          correct: 1,
          explanation:
            'Factor: $2x^2 - 5x - 12 = (2x + 3)(x - 4)$. The $x$-intercepts are $x = -\\frac{3}{2}$ and $x = 4$.\nDistance: $4 - \\left(-\\frac{3}{2}\\right) = \\frac{11}{2}$.\n"$\\frac{5}{2}$" adds the intercepts instead of subtracting (that is the sum $\\frac{5}{2}$). "$7$" uses $-3$ instead of $-\\frac{3}{2}$, forgetting to divide by $2$. "$12$" reads the constant term.',
          hint: 'Factor to find both $x$-intercepts; the distance is the larger minus the smaller.',
          traps: {
            0: {
              type: 'METHOD',
              why: '$\\frac{5}{2}$ is the sum of the intercepts, $-\\frac{3}{2} + 4$. The distance is the larger minus the smaller.',
            },
            2: {
              type: 'CALCULATION',
              why: 'From $2x + 3 = 0$, $x = -\\frac{3}{2}$, not $-3$. Using $-3$ gives $4 - (-3) = 7$.',
            },
            3: {
              type: 'TRAP',
              why: '12 is the size of the constant term. It relates to the product of the intercepts, not the distance between them.',
            },
          },
        },
        {
          id: 'q09',
          difficulty: 'MEDIUM',
          passage: '| $t$ | $0$ | $1$ | $2$ | $3$ |\n| $f(t)$ | $80$ | $120$ | $180$ | $270$ |',
          stem: 'The table shows four values of the function $f$. Which equation could define $f$?',
          choices: [
            '$f(t) = 80 + 40t$',
            '$f(t) = 80(0.5)^t$',
            '$f(t) = 1.5(80)^t$',
            '$f(t) = 80(1.5)^t$',
          ],
          correct: 3,
          explanation:
            'The differences are $40, 60, 90$: not constant, so $f$ is not linear. The ratios are $\\frac{120}{80} = \\frac{180}{120} = \\frac{270}{180} = 1.5$: constant, so $f$ is exponential with factor $1.5$ and starting value $80$. So $f(t) = 80(1.5)^t$.\n"$f(t) = 80 + 40t$" fits only the first two points ($f(2)$ would be $160$). "$f(t) = 80(0.5)^t$" decreases. "$f(t) = 1.5(80)^t$" gives $f(0) = 1.5$.',
          hint: 'Check whether consecutive outputs have a common difference or a common ratio.',
          traps: {
            0: {
              type: 'METHOD',
              why: 'This fits only the first step. The differences 40, 60, 90 grow, so the pattern is not linear.',
            },
            1: {
              type: 'CONCEPT',
              why: '0.5 is the growth rate, 50%, not the factor. A factor of 0.5 makes the values shrink; the factor is $1 + 0.5 = 1.5$.',
            },
            2: {
              type: 'CONCEPT',
              why: 'This swaps the starting value and the factor. At $t = 0$ it gives 1.5, not 80.',
            },
          },
        },
        {
          id: 'q10',
          difficulty: 'MEDIUM',
          stem: 'A quantity grows by 4% each month. Its initial amount is $Q_0$. Which expression gives the amount after $y$ years?',
          choices: [
            '$Q_0(1.04)^{12y}$',
            '$Q_0(1.04)^{\\frac{y}{12}}$',
            '$Q_0(1.48)^{y}$',
            '$Q_0(1.04)^{y}$',
          ],
          correct: 0,
          explanation:
            'The growth factor $1.04$ applies once per month. In $y$ years there are $12y$ months, so the amount is $Q_0(1.04)^{12y}$.\n"$Q_0(1.04)^{y}$" applies the monthly growth only once per year. "$Q_0(1.04)^{\\frac{y}{12}}$" divides instead of multiplies. "$Q_0(1.48)^{y}$" adds $12 \\times 4\\% = 48\\%$ per year, but compounding monthly gives $(1.04)^{12} \\approx 1.60$, not $1.48$.',
          hint: 'How many times is the factor $1.04$ applied during $y$ years?',
          traps: {
            1: {
              type: 'CALCULATION',
              why: 'In $y$ years there are $12y$ months, not $\\frac{y}{12}$. You divided where you should multiply.',
            },
            2: {
              type: 'METHOD',
              why: 'This adds $12 \\times 4\\%$. Monthly growth compounds, so the yearly factor is $(1.04)^{12} \\approx 1.60$.',
            },
            3: {
              type: 'MISREAD',
              why: 'This applies the 4% once per year, but the growth happens each month.',
            },
          },
        },
        {
          id: 'q11',
          difficulty: 'MEDIUM',
          stem: 'The functions $f$ and $g$ are defined by $f(x) = 3x - 1$ and $g(x) = x^2 + 2$. What is the value of $f(g(2))$?',
          choices: ['$17$', '$27$', '$11$', '$30$'],
          correct: 0,
          explanation:
            'Work from the inside out: $g(2) = 2^2 + 2 = 6$. Then $f(6) = 3(6) - 1 = 17$.\n"$27$" is $g(f(2))$: $f(2) = 5$ and $g(5) = 27$. That applies the functions in the wrong order. "$11$" adds $f(2) + g(2) = 5 + 6$. "$30$" multiplies $f(2) \\cdot g(2) = 5 \\cdot 6$, but composition means substituting, not multiplying.',
          hint: 'Evaluate the inner function first, then feed its output into the outer function.',
          traps: {
            1: {
              type: 'CONCEPT',
              why: '27 is $g(f(2))$. In $f(g(2))$, apply $g$ first, then put its output into $f$.',
            },
            2: {
              type: 'METHOD',
              why: '11 is $f(2) + g(2)$. Composition feeds the output of $g$ into $f$; it does not add the functions.',
            },
            3: {
              type: 'METHOD',
              why: '30 is $f(2) \\cdot g(2)$. Composition means substituting $g(2) = 6$ into $f$, not multiplying.',
            },
          },
        },
        {
          id: 'q12',
          difficulty: 'HARD',
          stem: 'The function $f$ is defined by $f(x) = -2x^2 + 12x + c$, where $c$ is a constant. The maximum value of $f(x)$ is $11$. What is the value of $c$?',
          spr: { value: -7, display: '-7' },
          explanation:
            'The parabola opens down, so the maximum is at the vertex: $x = -\\frac{12}{2(-2)} = 3$.\n$f(3) = -2(9) + 36 + c = 18 + c$.\nSet the maximum equal to $11$: $18 + c = 11$, so $c = -7$.\nCheck: $f(x) = -2x^2 + 12x - 7 = -2(x - 3)^2 + 11$.',
          hint: 'Find where the maximum occurs (it does not depend on $c$), then write the maximum value in terms of $c$.',
          sprTraps: [
            {
              value: 11,
              type: 'MISREAD',
              why: '11 is the maximum value, not $c$. The maximum is $f(3) = 18 + c$, so $c = 11 - 18$.',
            },
            {
              value: 29,
              type: 'CALCULATION',
              why: 'You added 18 instead of subtracting it. $18 + c = 11$ gives $c = -7$.',
            },
            {
              value: 3,
              type: 'MISREAD',
              why: '3 is the $x$-value of the vertex. Use it to write the maximum, $18 + c = 11$, then solve for $c$.',
            },
          ],
        },
        {
          id: 'q13',
          difficulty: 'HARD',
          stem: 'For the quadratic function $f$, $f(-1) = 0$, $f(5) = 0$ and $f(0) = -10$. What is the value of $f(2)$?',
          choices: ['$-9$', '$-10$', '$18$', '$-18$'],
          correct: 3,
          explanation:
            'Zeros at $-1$ and $5$ mean $f(x) = a(x + 1)(x - 5)$ for some constant $a$.\nUse $f(0) = -10$: $a(1)(-5) = -10$, so $a = 2$.\nThen $f(2) = 2(3)(-3) = -18$.\n"$-9$" assumes $a = 1$. "$18$" loses the negative sign from $(2 - 5)$. "$-10$" assumes the value at $x = 2$ equals the $y$-intercept.',
          hint: 'Write $f$ in factored form with an unknown leading coefficient, then use the $y$-intercept to find it.',
          traps: {
            0: {
              type: 'METHOD',
              why: 'This assumes $f(x) = (x + 1)(x - 5)$ with leading coefficient 1. Use $f(0) = -10$ to find $a = 2$.',
            },
            1: {
              type: 'TRAP',
              why: '$-10$ is the $y$-intercept $f(0)$. To get $f(2)$ you need the full equation $f(x) = 2(x + 1)(x - 5)$.',
            },
            2: {
              type: 'CALCULATION',
              why: '$2 - 5 = -3$, so $f(2) = 2(3)(-3) = -18$. Dropping that sign gives 18.',
            },
          },
        },
        {
          id: 'q14',
          difficulty: 'HARD',
          stem: 'The mass, in grams, of a radioactive sample $t$ days after it is measured is $M(t) = 640\\left(\\frac{1}{2}\\right)^{\\frac{t}{6}}$. After how many days will the mass be $40$ grams?',
          choices: ['$4$', '$16$', '$24$', '$96$'],
          correct: 2,
          explanation:
            'Set $640\\left(\\frac{1}{2}\\right)^{\\frac{t}{6}} = 40$. Divide by $640$: $\\left(\\frac{1}{2}\\right)^{\\frac{t}{6}} = \\frac{1}{16} = \\left(\\frac{1}{2}\\right)^{4}$.\nSo $\\frac{t}{6} = 4$ and $t = 24$. (The sample halves every $6$ days: $640 \\to 320 \\to 160 \\to 80 \\to 40$ in four halvings.)\n"$4$" is the number of half-lives, not days. "$16$" is the ratio $\\frac{640}{40}$. "$96$" multiplies $16 \\times 6$, treating the ratio as the number of halvings.',
          hint: 'How many times must $640$ be halved to reach $40$, and how long is each halving?',
          traps: {
            0: {
              type: 'MISREAD',
              why: '4 is the number of halvings. Each halving takes 6 days, so $t = 4 \\times 6 = 24$.',
            },
            1: {
              type: 'TRAP',
              why: '16 is the ratio $\\frac{640}{40}$. Since $16 = 2^4$, the sample halves 4 times, which takes 24 days.',
            },
            3: {
              type: 'METHOD',
              why: 'You used 16 as the number of halvings. A ratio of 16 means $\\left(\\frac{1}{2}\\right)^{4}$, so there are 4 halvings, not 16.',
            },
          },
        },
        {
          id: 'q15',
          difficulty: 'HARD',
          stem: 'The function $g$ is defined by $g(x) = a \\cdot b^x$, where $a$ and $b$ are positive constants. If $g(1) = 12$ and $g(3) = 108$, what is the value of $g(0)$?',
          spr: { value: 4, display: '4' },
          explanation:
            'Divide the two equations: $\\frac{g(3)}{g(1)} = \\frac{ab^3}{ab} = b^2 = \\frac{108}{12} = 9$, so $b = 3$ (positive).\nThen $ab = 12$ gives $a = 4$, and $g(0) = a \\cdot b^0 = a = 4$.\nA common error is to assume the change from $x = 1$ to $x = 3$ is one step and take $b = 9$, which gives $g(0) = \\frac{12}{9}$.',
          hint: 'Divide $g(3)$ by $g(1)$ so that $a$ cancels.',
          sprTraps: [
            {
              value: 1.3333,
              type: 'METHOD',
              why: 'You treated going from $x = 1$ to $x = 3$ as one step, so $b = 9$. It is two steps: $b^2 = 9$ and $b = 3$.',
            },
            {
              value: 3,
              type: 'MISREAD',
              why: '3 is $b$, the growth factor. The question asks for $g(0) = a$, and $3a = 12$ gives $a = 4$.',
            },
            {
              value: -36,
              type: 'METHOD',
              why: 'This treats $g$ as linear, rising 48 per step. An exponential model multiplies by $b$ each step instead.',
            },
          ],
        },
        {
          id: 'q16',
          difficulty: 'HARD',
          stem: 'The graph of the quadratic function $f$ has $x$-intercepts at $x = 1$ and $x = 7$, and it passes through the point $(3, 10)$. What is the maximum value of $f(x)$?',
          choices: ['$\\frac{5}{4}$', '$9$', '$\\frac{45}{4}$', '$10$'],
          correct: 2,
          explanation:
            'Write $f(x) = a(x - 1)(x - 7)$. Use $(3, 10)$: $a(2)(-4) = 10$, so $a = -\\frac{5}{4}$ (negative, so a maximum exists).\nThe vertex is halfway between the intercepts, at $x = 4$: $f(4) = -\\frac{5}{4}(3)(-3) = \\frac{45}{4}$.\n"$10$" is the given point, but $x = 3$ is not the vertex. "$9$" assumes $a = -1$. "$\\frac{5}{4}$" is the size of the leading coefficient, not the maximum value.',
          hint: 'Use factored form with an unknown $a$; the vertex lies on the axis of symmetry midway between the intercepts.',
          traps: {
            0: {
              type: 'MISREAD',
              why: '$\\frac{5}{4}$ is the size of the leading coefficient $a$. The maximum value is $f(4)$.',
            },
            1: {
              type: 'METHOD',
              why: 'This assumes $a = -1$, so $f(4) = 9$. Use the point $(3, 10)$ to find $a = -\\frac{5}{4}$.',
            },
            3: {
              type: 'TRAP',
              why: '$(3, 10)$ is on the graph, but the vertex is at $x = 4$, midway between 1 and 7, where $f$ is higher.',
            },
          },
        },
      ],
    },
  ],
};
