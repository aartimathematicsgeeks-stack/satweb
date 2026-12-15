import type { SatBank } from '../types';

/** Extra advanced-math items (part d). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'advanced-math',
  items: {
    'equivalent-expressions': [
      {
        id: 'q401',
        difficulty: 'EASY',
        stem: 'Which expression is equivalent to $(4x - 3)(x + 2)$?',
        choices: ['$4x^2 - 6$', '$4x^2 + 5x - 6$', '$4x^2 + 11x - 6$', '$4x^2 - 5x - 6$'],
        correct: 1,
        explanation:
          'Multiply every term of the first factor by every term of the second: $4x \\cdot x = 4x^2$, $4x \\cdot 2 = 8x$, $-3 \\cdot x = -3x$ and $-3 \\cdot 2 = -6$.\nCombine the middle terms: $8x - 3x = 5x$, so the product is $4x^2 + 5x - 6$.\n"$4x^2 - 6$" multiplies only the first terms and the last terms. "$4x^2 + 11x - 6$" adds $3x$ instead of subtracting it. "$4x^2 - 5x - 6$" swaps the signs of the two middle terms.',
        hint: 'There are four products to find. Then combine the two $x$ terms.',
        traps: {
          '0': {
            type: 'METHOD',
            why: 'You multiplied first terms and last terms only. The outer and inner products, $8x$ and $-3x$, are missing.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'The inner product is $-3 \\cdot x = -3x$, so the middle term is $8x - 3x = 5x$, not $8x + 3x$.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You got the signs of the middle terms backward. $4x \\cdot 2 = +8x$ and $-3 \\cdot x = -3x$, which gives $+5x$.',
          },
        },
      },
      {
        id: 'q402',
        difficulty: 'EASY',
        stem: 'Which of the following is a factor of $x^2 + 2x - 24$?',
        choices: ['$x - 6$', '$x + 4$', '$x - 4$', '$x + 8$'],
        correct: 2,
        explanation:
          'Look for two numbers whose product is $-24$ and whose sum is $2$: they are $6$ and $-4$.\nSo $x^2 + 2x - 24 = (x + 6)(x - 4)$, and $x - 4$ is a factor.\n"$x - 6$" and "$x + 4$" have the signs reversed: $(x - 6)(x + 4) = x^2 - 2x - 24$. "$x + 8$" would pair with $x - 3$, giving $x^2 + 5x - 24$.',
        hint: 'Find two numbers that multiply to $-24$ and add to $2$.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: '$(x - 6)(x + 4)$ has middle term $-2x$. You need the positive number to be the larger one so the sum is $+2$.',
          },
          '1': {
            type: 'CALCULATION',
            why: '$x + 4$ goes with $x - 6$, and that product has middle term $-2x$, not $+2x$. The signs are reversed.',
          },
          '3': {
            type: 'METHOD',
            why: '$8 \\cdot (-3) = -24$, but $8 + (-3) = 5$, not 2. The pair must match both the product and the sum.',
          },
        },
      },
      {
        id: 'q403',
        difficulty: 'MEDIUM',
        stem: 'The expression $(2x + 5)(x - 3) - (x - 4)^2$ is equivalent to $x^2 + bx + c$, where $b$ and $c$ are constants. What is the value of $b$?',
        spr: {
          value: 7,
          display: '7',
        },
        explanation:
          'Expand the product: $(2x + 5)(x - 3) = 2x^2 - 6x + 5x - 15 = 2x^2 - x - 15$.\nExpand the square: $(x - 4)^2 = x^2 - 8x + 16$.\nSubtract the whole square: $2x^2 - x - 15 - x^2 + 8x - 16 = x^2 + 7x - 31$.\nSo $b = 7$.\nAnswering $-1$ writes $(x - 4)^2$ as $x^2 + 16$. Answering $-9$ forgets to change the sign of $-8x$ when subtracting.',
        hint: 'Expand both parts first, then put the entire square in parentheses before subtracting.',
        sprTraps: [
          {
            value: -1,
            type: 'CONCEPT',
            why: '$(x - 4)^2$ is not $x^2 + 16$. It has a middle term, $-8x$, which becomes $+8x$ after subtracting.',
          },
          {
            value: -9,
            type: 'CALCULATION',
            why: 'Subtracting $x^2 - 8x + 16$ changes every sign, so $-8x$ becomes $+8x$. You kept it as $-8x$.',
          },
          {
            value: -31,
            type: 'MISREAD',
            why: '$-31$ is the constant $c$. The question asks for $b$, the coefficient of $x$.',
          },
        ],
      },
      {
        id: 'q404',
        difficulty: 'MEDIUM',
        stem: 'For $x > 0$, which expression is equivalent to $\\sqrt[3]{x^2} \\cdot \\sqrt{x^3}$?',
        choices: ['$x$', '$x^{\\frac{6}{13}}$', '$\\sqrt[6]{x^5}$', '$x^{\\frac{13}{6}}$'],
        correct: 3,
        explanation:
          'Rewrite each radical as a power: $\\sqrt[3]{x^2} = x^{\\frac{2}{3}}$ and $\\sqrt{x^3} = x^{\\frac{3}{2}}$.\nMultiplying powers of the same base adds exponents: $\\frac{2}{3} + \\frac{3}{2} = \\frac{4}{6} + \\frac{9}{6} = \\frac{13}{6}$.\nSo the product is $x^{\\frac{13}{6}}$.\n"$x$" multiplies the exponents. "$x^{\\frac{6}{13}}$" flips the fraction. "$\\sqrt[6]{x^5}$" adds the powers $2 + 3$ but multiplies the root indexes $3 \\cdot 2$.',
        hint: 'Write each radical as $x$ raised to a fraction. What do you do with exponents when you multiply powers?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: '$\\frac{2}{3} \\cdot \\frac{3}{2} = 1$, but multiplying exponents is the rule for a power of a power. For a product, add them.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'In $x^{\\frac{m}{n}} = \\sqrt[n]{x^m}$ the power goes on top and the root index on the bottom. You flipped $\\frac{13}{6}$.',
          },
          '2': {
            type: 'METHOD',
            why: 'You combined the powers and the root indexes separately. Convert to fractional exponents and add $\\frac{2}{3} + \\frac{3}{2}$.',
          },
        },
      },
      {
        id: 'q405',
        difficulty: 'MEDIUM',
        stem: 'Which expression is equivalent to $x^3 - 2x^2 - 9x + 18$?',
        choices: [
          '$(x - 2)(x^2 + 9)$',
          '$(x + 2)(x - 3)(x + 3)$',
          '$(x - 2)(x - 3)(x + 3)$',
          '$(x - 2)(x - 3)^2$',
        ],
        correct: 2,
        explanation:
          'Group the terms in pairs: $x^2(x - 2) - 9(x - 2)$.\nFactor out $x - 2$: $(x - 2)(x^2 - 9)$.\n$x^2 - 9$ is a difference of squares, so the expression is $(x - 2)(x - 3)(x + 3)$.\n"$(x - 2)(x^2 + 9)$" pulls out $+9$ instead of $-9$ from the second pair. "$(x + 2)(x - 3)(x + 3)$" has the wrong sign on the common factor. "$(x - 2)(x - 3)^2$" factors $x^2 - 9$ as a perfect square.',
        hint: 'Group the first two terms and the last two terms, and look for a common binomial factor.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'To get $-9x + 18$ you must factor out $-9$: $-9(x - 2)$. Pulling out $+9$ gives $9x - 18$, the wrong signs.',
          },
          '1': {
            type: 'CALCULATION',
            why: '$x^3 - 2x^2 = x^2(x - 2)$, so the common factor is $x - 2$. With $x + 2$ the product starts $x^3 + 2x^2$.',
          },
          '3': {
            type: 'CONCEPT',
            why: '$(x - 3)^2 = x^2 - 6x + 9$. The difference of squares $x^2 - 9$ factors as $(x - 3)(x + 3)$.',
          },
        },
      },
      {
        id: 'q406',
        difficulty: 'HARD',
        stem: 'For $x \\ne \\frac{2}{3}$, the expression $\\frac{6x^2 + 11x - 4}{3x - 2}$ is equivalent to $ax + b + \\frac{r}{3x - 2}$, where $a$, $b$ and $r$ are constants. What is the value of $r$?',
        spr: {
          value: 6,
          display: '6',
        },
        explanation:
          'Divide $6x^2 + 11x - 4$ by $3x - 2$.\nFirst term: $\\frac{6x^2}{3x} = 2x$. Then $2x(3x - 2) = 6x^2 - 4x$, and subtracting leaves $15x - 4$.\nNext term: $\\frac{15x}{3x} = 5$. Then $5(3x - 2) = 15x - 10$, and subtracting leaves $-4 - (-10) = 6$.\nSo the expression is $2x + 5 + \\frac{6}{3x - 2}$ and $r = 6$.\nCheck: $(2x + 5)(3x - 2) + 6 = 6x^2 + 11x - 10 + 6 = 6x^2 + 11x - 4$.\nAnswering 5 gives $b$. Answering $-14$ subtracts $+10$ instead of $-10$.',
        hint: 'Use long division, or write $6x^2 + 11x - 4 = (ax + b)(3x - 2) + r$ and match coefficients.',
        sprTraps: [
          {
            value: 5,
            type: 'MISREAD',
            why: '5 is $b$, the constant in the quotient $2x + 5$. The question asks for $r$, the remainder.',
          },
          {
            value: -14,
            type: 'CALCULATION',
            why: '$5(3x - 2) = 15x - 10$, so the last subtraction is $-4 - (-10) = 6$. You subtracted $+10$.',
          },
        ],
      },
      {
        id: 'q407',
        difficulty: 'HARD',
        stem: 'Which expression is equivalent to $\\frac{4^{x + 1} \\cdot 2^{x}}{8^{x - 1}}$ for all values of $x$?',
        choices: ['$2^{6x - 1}$', '$8$', '$16$', '$32$'],
        correct: 3,
        explanation:
          'Write every power with base 2: $4^{x + 1} = 2^{2x + 2}$ and $8^{x - 1} = 2^{3x - 3}$.\nThe numerator is $2^{2x + 2} \\cdot 2^{x} = 2^{3x + 2}$.\nDivide by subtracting exponents: $2^{(3x + 2) - (3x - 3)} = 2^{5} = 32$.\nThe $x$ terms cancel, so the expression equals 32 for every $x$.\n"$2^{6x - 1}$" adds the exponent of the denominator instead of subtracting it. "$8$" writes $8^{x - 1}$ as $2^{3x - 1}$. "$16$" writes $4^{x + 1}$ as $2^{2x + 1}$.',
        hint: 'Rewrite 4 and 8 as powers of 2, and multiply each whole exponent by the new power.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'Dividing powers subtracts exponents. You added $3x - 3$ to $3x + 2$ instead of subtracting it.',
          },
          '1': {
            type: 'CALCULATION',
            why: '$8^{x - 1} = (2^3)^{x - 1} = 2^{3x - 3}$. The 3 multiplies both terms of $x - 1$, not just $x$.',
          },
          '2': {
            type: 'CALCULATION',
            why: '$4^{x + 1} = (2^2)^{x + 1} = 2^{2x + 2}$. The 2 multiplies the $+1$ as well.',
          },
        },
      },
    ],
    'nonlinear-equations-systems': [
      {
        id: 'q401',
        difficulty: 'EASY',
        stem: 'What are the solutions to $x^2 = 5x + 14$?',
        choices: [
          '$x = 7$ and $x = -2$',
          '$x = -7$ and $x = 2$',
          '$x = 14$ and $x = -1$',
          '$x = 0$ and $x = 5$',
        ],
        correct: 0,
        explanation:
          'Move every term to one side: $x^2 - 5x - 14 = 0$.\nFind two numbers with product $-14$ and sum $-5$: $-7$ and $2$. So $(x - 7)(x + 2) = 0$.\nThen $x = 7$ or $x = -2$. Check: $49 = 35 + 14$ and $4 = -10 + 14$.\n"$x = -7$ and $x = 2$" takes the numbers from the factors without changing their signs. "$x = 14$ and $x = -1$" uses a factor pair of $-14$ whose sum is 13. "$x = 0$ and $x = 5$" ignores the 14.',
        hint: 'Set the equation equal to zero before you factor.',
        traps: {
          '1': {
            type: 'CALCULATION',
            why: 'The factors are $x - 7$ and $x + 2$. Setting each to zero gives $x = 7$ and $x = -2$, the opposite signs of the numbers in the factors.',
          },
          '2': {
            type: 'METHOD',
            why: '$14 \\cdot (-1) = -14$, but the two numbers must also add to $-5$. Here $14 + (-1) = 13$.',
          },
          '3': {
            type: 'MISREAD',
            why: 'You solved $x^2 = 5x$ and dropped the $+14$. Test $x = 5$: $25 \\ne 25 + 14$.',
          },
        },
      },
      {
        id: 'q402',
        difficulty: 'EASY',
        stem: 'The graphs of $y = -x^2 + 2x + 3$ and $y = -x + 3$ are shown. Which ordered pair $(x, y)$ is a solution to the system of these two equations?',
        choices: ['$(1, 4)$', '$(-1, 0)$', '$(3, 0)$', '$(4, -1)$'],
        correct: 2,
        explanation:
          'A solution to the system is a point on both graphs, so it is an intersection point. The graphs cross at $(0, 3)$ and $(3, 0)$.\nCheck $(3, 0)$: $-9 + 6 + 3 = 0$ and $-3 + 3 = 0$. Both equations hold.\n"$(1, 4)$" is the vertex of the parabola, which is not on the line. "$(-1, 0)$" is an $x$-intercept of the parabola only. "$(4, -1)$" is on the line, but the parabola gives $-5$ at $x = 4$.',
        hint: 'Which points lie on both graphs at once?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: '$(1, 4)$ is the vertex of the parabola. The line gives $y = -1 + 3 = 2$ at $x = 1$, so the point is not on the line.',
          },
          '1': {
            type: 'TRAP',
            why: '$(-1, 0)$ is where the parabola meets the $x$-axis. The line passes through $(-1, 4)$, not $(-1, 0)$.',
          },
          '3': {
            type: 'TRAP',
            why: '$(4, -1)$ is on the line only. The parabola gives $-16 + 8 + 3 = -5$ at $x = 4$.',
          },
        },
        figure: {
          file: 'nonlinear-equations-systems-q402.svg',
          alt: 'A downward parabola y = −x² + 2x + 3 with vertex (1, 4) and x-intercepts −1 and 3, and a dashed line y = −x + 3. The two graphs cross at the marked points (0, 3) and (3, 0).',
        },
      },
      {
        id: 'q403',
        difficulty: 'MEDIUM',
        stem: 'What value of $x$ satisfies the equation $x - \\sqrt{2x + 9} = 3$?',
        spr: {
          value: 8,
          display: '8',
        },
        explanation:
          'Isolate the radical: $\\sqrt{2x + 9} = x - 3$.\nSquare both sides: $2x + 9 = x^2 - 6x + 9$, so $x^2 - 8x = 0$ and $x(x - 8) = 0$.\nThe candidates are $x = 0$ and $x = 8$. Check each in the original equation.\n$x = 8$: $8 - \\sqrt{25} = 3$. It works.\n$x = 0$: $0 - \\sqrt{9} = -3 \\ne 3$. It is extraneous, because $x - 3$ would be negative while a square root is never negative.\nSo $x = 8$.',
        hint: 'Get the square root alone before squaring, and check every answer in the original equation.',
        sprTraps: [
          {
            value: 0,
            type: 'CONCEPT',
            why: '$x = 0$ comes from squaring, but $0 - \\sqrt{9} = -3$, not 3. Squaring can create extraneous solutions.',
          },
          {
            value: 2,
            type: 'CALCULATION',
            why: '$(x - 3)^2$ is $x^2 - 6x + 9$, not $x^2 + 9$. Leaving out $-6x$ gives $x^2 - 2x = 0$.',
          },
        ],
      },
      {
        id: 'q404',
        difficulty: 'MEDIUM',
        stem: 'What are all solutions to the equation $2^{x^2} = 8 \\cdot 2^{2x}$?',
        choices: [
          '$x = 0$ and $x = 4$',
          '$x = -1$ and $x = 3$',
          '$x = 1$ and $x = -3$',
          '$x = 3$ only',
        ],
        correct: 1,
        explanation:
          'Write 8 as $2^3$: $8 \\cdot 2^{2x} = 2^{3} \\cdot 2^{2x} = 2^{2x + 3}$.\nWith equal bases, the exponents are equal: $x^2 = 2x + 3$, so $x^2 - 2x - 3 = 0$ and $(x - 3)(x + 1) = 0$.\nBoth $x = 3$ and $x = -1$ work: $2^9 = 8 \\cdot 2^6$ and $2^1 = 8 \\cdot 2^{-2}$.\n"$x = 0$ and $x = 4$" treats $8 \\cdot 2^{2x}$ as $16^x$. "$x = 1$ and $x = -3$" has the signs of the solutions reversed. "$x = 3$ only" drops a valid negative solution.',
        hint: 'Write the right side as a single power of 2, then set the exponents equal.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: '$8 \\cdot 2^{2x}$ is not $(8 \\cdot 2)^x$ or $16^x$. The 8 adds 3 to the exponent: $2^{2x + 3}$.',
          },
          '2': {
            type: 'CALCULATION',
            why: '$x^2 - 2x - 3 = (x - 3)(x + 1)$, so the solutions are 3 and $-1$. You reversed the signs.',
          },
          '3': {
            type: 'TRAP',
            why: 'A negative exponent is allowed. $x = -1$ gives $2^1 = 2$ and $8 \\cdot 2^{-2} = 2$, so it is a solution too.',
          },
        },
      },
      {
        id: 'q405',
        difficulty: 'MEDIUM',
        stem: 'The graph of the quadratic function $y = f(x)$ is shown. Which of the following equations has exactly one real solution?',
        choices: ['$f(x) = 0$', '$f(x) = -5$', '$f(x) = -4$', '$f(x) = 5$'],
        correct: 2,
        explanation:
          'The solutions of $f(x) = k$ are the $x$-coordinates where the horizontal line $y = k$ meets the graph.\nThe parabola opens upward with vertex $(2, -4)$. A horizontal line meets it exactly once only at the height of the vertex, $y = -4$. So $f(x) = -4$ has the single solution $x = 2$.\n"$f(x) = 0$" has two solutions, $x = 0$ and $x = 4$. "$f(x) = 5$" also has two, $x = -1$ and $x = 5$. "$f(x) = -5$" has none, because the graph never goes below $-4$.',
        hint: 'Picture a horizontal line at each height. Where does it touch the parabola only once?',
        traps: {
          '0': {
            type: 'TRAP',
            why: 'The line $y = 0$ crosses the parabola at $x = 0$ and $x = 4$. That is two solutions.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'The lowest point of the graph is $y = -4$, so the line $y = -5$ never meets it. That equation has no solutions.',
          },
          '3': {
            type: 'TRAP',
            why: 'The line $y = 5$ crosses both sides of the parabola, at $x = -1$ and $x = 5$. That is two solutions.',
          },
        },
        figure: {
          file: 'nonlinear-equations-systems-q405.svg',
          alt: 'An upward parabola y = f(x) with its vertex marked at (2, −4). It crosses the x-axis at x = 0 and x = 4 and passes through (−1, 5) and (5, 5).',
        },
      },
      {
        id: 'q406',
        difficulty: 'HARD',
        stem: 'What are all solutions to the equation $\\frac{x + 2}{x - 3} - \\frac{4}{x} = \\frac{15}{x^2 - 3x}$?',
        choices: [
          '$x = -1$ and $x = 3$',
          '$x = -1$ only',
          '$x = 1$ and $x = -3$',
          'There is no solution.',
        ],
        correct: 1,
        explanation:
          'The denominators are $x - 3$, $x$ and $x^2 - 3x = x(x - 3)$, so $x \\ne 0$ and $x \\ne 3$.\nMultiply both sides by $x(x - 3)$: $x(x + 2) - 4(x - 3) = 15$.\nSimplify: $x^2 + 2x - 4x + 12 = 15$, so $x^2 - 2x - 3 = 0$ and $(x - 3)(x + 1) = 0$.\n$x = 3$ makes a denominator zero, so it is extraneous. $x = -1$ works: $\\frac{1}{-4} + 4 = \\frac{15}{4}$ and $\\frac{15}{1 + 3} = \\frac{15}{4}$.\nSo the only solution is $x = -1$.\n"$x = -1$ and $x = 3$" keeps the excluded value. "$x = 1$ and $x = -3$" reverses the signs. "There is no solution." rejects $-1$ along with 3.',
        hint: 'Multiply by the least common denominator, solve, and then test each answer against the values that make a denominator zero.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: '$x = 3$ makes $x - 3$ and $x^2 - 3x$ zero, so the original equation is undefined there. It is extraneous.',
          },
          '2': {
            type: 'CALCULATION',
            why: '$x^2 - 2x - 3 = (x - 3)(x + 1)$, giving 3 and $-1$. You reversed both signs, and neither 1 nor $-3$ checks.',
          },
          '3': {
            type: 'TRAP',
            why: 'Only $x = 3$ is excluded. $x = -1$ makes both sides equal $\\frac{15}{4}$, so the equation does have a solution.',
          },
        },
      },
      {
        id: 'q407',
        difficulty: 'HARD',
        stem: 'In the $xy$-plane, the graphs of $y = 2^{x + 1}$ and $y = 4^{x} - 8$ intersect at the point $(a, b)$. What is the value of $b$?',
        spr: {
          value: 8,
          display: '8',
        },
        explanation:
          'Set the expressions equal: $2^{x + 1} = 4^{x} - 8$.\nLet $u = 2^x$. Then $2^{x + 1} = 2u$ and $4^x = (2^x)^2 = u^2$, so $2u = u^2 - 8$.\nRearrange: $u^2 - 2u - 8 = 0$, so $(u - 4)(u + 2) = 0$ and $u = 4$ or $u = -2$.\n$2^x$ is always positive, so $u = -2$ is impossible. Then $2^x = 4$ gives $a = 2$.\nFinally $b = 2^{2 + 1} = 8$. Check: $4^2 - 8 = 8$.\nAnswering 2 gives $a$. Answering 4 gives the value of $2^x$, not $y$.',
        hint: 'Substitute $u = 2^x$. How can you write $4^x$ in terms of $u$?',
        sprTraps: [
          {
            value: 2,
            type: 'MISREAD',
            why: '2 is $a$, the $x$-coordinate. Substitute it back: $b = 2^{2 + 1} = 8$.',
          },
          {
            value: 4,
            type: 'MISREAD',
            why: '4 is $u = 2^x$, not $y$. The first equation is $y = 2^{x + 1} = 2u$, which is 8.',
          },
        ],
      },
    ],
    'nonlinear-functions': [
      {
        id: 'q401',
        difficulty: 'EASY',
        stem: 'The function $f$ is defined by $f(x) = 3 \\cdot 2^x - 1$. What is the value of $f(3)$?',
        choices: ['$17$', '$23$', '$25$', '$215$'],
        correct: 1,
        explanation:
          'Substitute $x = 3$: $f(3) = 3 \\cdot 2^3 - 1$.\nEvaluate the power first: $2^3 = 8$. Then $3 \\cdot 8 - 1 = 24 - 1 = 23$.\n"$215$" multiplies $3 \\cdot 2$ before raising to the power. "$17$" computes $2^3$ as $2 \\cdot 3$. "$25$" adds 1 instead of subtracting it.',
        hint: 'Follow the order of operations: exponent, then multiplication, then subtraction.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: '$2^3$ means $2 \\cdot 2 \\cdot 2 = 8$, not $2 \\cdot 3 = 6$.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'The function subtracts 1: $24 - 1 = 23$. You added 1.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'The exponent applies only to the 2. Computing $(3 \\cdot 2)^3 - 1 = 215$ ignores the order of operations.',
          },
        },
      },
      {
        id: 'q402',
        difficulty: 'EASY',
        stem: 'The graph of the exponential function $y = f(x)$ is shown. Which equation could define $f$?',
        choices: ['$f(x) = 8(2)^x$', '$f(x) = 8 - 4x$', '$f(x) = 8(0.5)^x$', '$f(x) = 0.5(8)^x$'],
        correct: 2,
        explanation:
          'The graph passes through $(0, 8)$, so the initial value is 8.\nFrom $x = 0$ to $x = 1$ the value goes from 8 to 4, and from $x = 1$ to $x = 2$ it goes from 4 to 2. Each step multiplies by $0.5$.\nSo $f(x) = 8(0.5)^x$. Check: $8(0.5)^2 = 2$.\n"$f(x) = 8(2)^x$" would grow, giving 16 at $x = 1$. "$f(x) = 8 - 4x$" fits the first two points but gives 0 at $x = 2$. "$f(x) = 0.5(8)^x$" gives $0.5$ at $x = 0$.',
        hint: 'Read the $y$-intercept, then find what each step to the right multiplies the value by.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'The graph falls, so the base is less than 1. A base of 2 would double the value at each step, giving 16 at $x = 1$.',
          },
          '1': {
            type: 'METHOD',
            why: 'A line through $(0, 8)$ and $(1, 4)$ gives 0 at $x = 2$, but the graph shows 2. The value halves each step; it does not drop by 4.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'In $a \\cdot b^x$, $a$ is the value at $x = 0$. Here $0.5(8)^0 = 0.5$, not 8. You swapped $a$ and $b$.',
          },
        },
        figure: {
          file: 'nonlinear-functions-q402.svg',
          alt: 'A decreasing exponential curve y = f(x) that passes through the marked points (0, 8), (1, 4) and (2, 2). It is 16 at x = −1 and approaches the x-axis as x increases.',
        },
      },
      {
        id: 'q403',
        difficulty: 'MEDIUM',
        stem: 'The functions $f$ and $g$ are defined by $f(x) = x^2 + 1$ and $g(x) = x - 3$. For which values of $x$ is $f(g(x)) = 10$?',
        choices: [
          '$x = -3$ and $x = 3$',
          '$x = -6$ and $x = 0$',
          '$x = -2\\sqrt{3}$ and $x = 2\\sqrt{3}$',
          '$x = 0$ and $x = 6$',
        ],
        correct: 3,
        explanation:
          '$f(g(x))$ means put $g(x)$ into $f$: $f(g(x)) = (x - 3)^2 + 1$.\nSet it equal to 10: $(x - 3)^2 = 9$, so $x - 3 = 3$ or $x - 3 = -3$.\nThen $x = 6$ or $x = 0$. Check: $g(6) = 3$ and $f(3) = 10$; $g(0) = -3$ and $f(-3) = 10$.\n"$x = -3$ and $x = 3$" solves $f(x) = 10$ and skips $g$. "$x = -6$ and $x = 0$" uses $x + 3$ in place of $x - 3$. "$x = -2\\sqrt{3}$ and $x = 2\\sqrt{3}$" solves $g(f(x)) = 10$, the composition in the other order.',
        hint: 'Write $f(g(x))$ as a single expression in $x$ first.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You solved $f(x) = 10$. Those are the values of $g(x)$; you still need $x - 3 = \\pm 3$.',
          },
          '1': {
            type: 'CALCULATION',
            why: 'You used $(x + 3)^2$. With $g(x) = x - 3$, the equation is $(x - 3)^2 = 9$, giving 0 and 6.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'You found $g(f(x)) = x^2 - 2$. In $f(g(x))$, apply $g$ first and then $f$.',
          },
        },
      },
      {
        id: 'q404',
        difficulty: 'MEDIUM',
        stem: 'The graph of the quadratic function $y = f(x)$ is shown. The function $g$ is defined by $g(x) = f(x) + 9$. What are the $x$-intercepts of the graph of $y = g(x)$?',
        choices: [
          '$x = -1$ and $x = 5$',
          '$x = 2$ only',
          '$x = 8$ and $x = 14$',
          'The graph of $y = g(x)$ has no $x$-intercepts.',
        ],
        correct: 1,
        explanation:
          'Adding 9 to $f(x)$ shifts the graph up 9 units. The vertex $(2, -9)$ moves to $(2, 0)$.\nThe parabola opens upward, so its lowest point now sits on the $x$-axis and it touches the axis only there.\nAlgebra check: from the intercepts, $f(x) = (x + 1)(x - 5) = x^2 - 4x - 5$ (the $y$-intercept $-5$ agrees). Then $g(x) = x^2 - 4x + 4 = (x - 2)^2$, which is zero only at $x = 2$.\n"$x = -1$ and $x = 5$" are the intercepts of $f$, before the shift. "$x = 8$ and $x = 14$" shifts right instead of up. The graph of $g$ does touch the axis, so it does have an intercept.',
        hint: 'Adding a number outside the function moves the graph vertically. Where does the vertex end up?',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'These are the $x$-intercepts of $f$. Shifting up 9 units moves every point, so $g(-1) = 9$, not 0.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'Adding 9 outside the function moves the graph up, not right. A shift right would be $f(x - 9)$.',
          },
          '3': {
            type: 'TRAP',
            why: 'The vertex is exactly 9 below the axis, so a shift of 9 puts it on the axis. The graph touches the $x$-axis at $x = 2$.',
          },
        },
        figure: {
          file: 'nonlinear-functions-q404.svg',
          alt: 'An upward parabola y = f(x) with marked points: x-intercepts (−1, 0) and (5, 0), y-intercept (0, −5), and vertex (2, −9).',
        },
      },
      {
        id: 'q405',
        difficulty: 'HARD',
        stem: 'The value, in dollars, of a collectible $t$ years after it was bought is modeled by $V(t) = 1{,}200(1.5)^{\\frac{t}{4}}$. According to the model, how many years after it was bought is the value 2,700 dollars?',
        spr: {
          value: 8,
          display: '8',
        },
        explanation:
          'Set $V(t) = 2{,}700$: $1{,}200(1.5)^{\\frac{t}{4}} = 2{,}700$.\nDivide by 1,200: $(1.5)^{\\frac{t}{4}} = 2.25$.\nSince $1.5^2 = 2.25$, the exponents match: $\\frac{t}{4} = 2$, so $t = 8$.\nCheck: $1{,}200(1.5)^2 = 1{,}200 \\cdot 2.25 = 2{,}700$.\nAnswering 2 stops at $\\frac{t}{4}$. Answering 0.5 divides 2 by 4 instead of multiplying.',
        hint: 'Isolate the power first. Then ask: 1.5 to what power is $\\frac{2{,}700}{1{,}200}$?',
        sprTraps: [
          {
            value: 2,
            type: 'MISREAD',
            why: '2 is the exponent $\\frac{t}{4}$. Multiply by 4 to find $t$.',
          },
          {
            value: 0.5,
            type: 'CALCULATION',
            why: 'From $\\frac{t}{4} = 2$, multiply both sides by 4. Dividing 2 by 4 undoes the equation the wrong way.',
          },
          {
            value: 2.25,
            type: 'MISREAD',
            why: '2.25 is the growth factor $\\frac{2{,}700}{1{,}200}$, not a number of years. Write it as a power of 1.5.',
          },
        ],
      },
      {
        id: 'q406',
        difficulty: 'HARD',
        stem: 'The function $f$ is defined by $f(x) = x^2 - 8x + c$, where $c$ is a constant. In the $xy$-plane, the vertex of the graph of $y = f(x)$ lies on the line $y = 2x$. What is the value of $c$?',
        choices: ['$-56$', '$-8$', '$8$', '$24$'],
        correct: 3,
        explanation:
          'The vertex has $x$-coordinate $-\\frac{b}{2a} = \\frac{8}{2} = 4$.\nIts $y$-coordinate is $f(4) = 16 - 32 + c = c - 16$.\nOn the line $y = 2x$, the point with $x = 4$ has $y = 8$. So $c - 16 = 8$ and $c = 24$.\nCheck: $f(x) = x^2 - 8x + 24 = (x - 4)^2 + 8$, with vertex $(4, 8)$, and $8 = 2 \\cdot 4$.\n"$-8$" uses $c + 16$ as the vertex height. "$8$" treats $c$ itself as the vertex height. "$-56$" uses $x = -4$ for the vertex.',
        hint: 'Find the vertex in terms of $c$, then use the fact that its $y$-coordinate is twice its $x$-coordinate.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'The vertex $x$-coordinate is $-\\frac{-8}{2} = 4$, not $-4$. The sign of $b$ flips in $-\\frac{b}{2a}$.',
          },
          '1': {
            type: 'CALCULATION',
            why: 'Completing the square subtracts 16: $(x - 4)^2 + c - 16$. You added 16, so the vertex height came out as $c + 16$.',
          },
          '2': {
            type: 'CONCEPT',
            why: '$c$ is the $y$-intercept, $f(0)$. The vertex is at $x = 4$, so its height is $f(4) = c - 16$.',
          },
        },
      },
    ],
  },
};
