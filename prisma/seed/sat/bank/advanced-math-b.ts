import type { SatBank } from '../types';

/** Extra advanced-math items (part b). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'advanced-math',
  items: {
    'equivalent-expressions': [
      {
        id: 'q201',
        difficulty: 'EASY',
        stem: 'Which expression is equivalent to $(5x - 2)^2$?',
        choices: ['$25x^2 + 4$', '$25x^2 - 10x + 4$', '$25x^2 - 4$', '$25x^2 - 20x + 4$'],
        correct: 3,
        explanation:
          '$(5x - 2)^2 = (5x - 2)(5x - 2) = 25x^2 - 10x - 10x + 4 = 25x^2 - 20x + 4$.\nYou can also use $(a - b)^2 = a^2 - 2ab + b^2$ with $a = 5x$ and $b = 2$: the middle term is $-2(5x)(2) = -20x$.\n"$25x^2 + 4$" squares each term and skips the middle term. "$25x^2 - 10x + 4$" counts the cross product only once. "$25x^2 - 4$" is the difference of squares $(5x - 2)(5x + 2)$.',
        hint: 'Write the square as a product of two identical binomials and multiply every pair of terms.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'Squaring a binomial is not squaring each term. $(5x - 2)^2$ has the middle term $2(5x)(-2) = -20x$.',
          },
          '1': {
            type: 'CALCULATION',
            why: 'The cross product $-10x$ appears twice when you multiply $(5x - 2)(5x - 2)$, so the middle term is $-20x$.',
          },
          '2': {
            type: 'CONCEPT',
            why: '$25x^2 - 4$ is $(5x - 2)(5x + 2)$. The square $(5x - 2)(5x - 2)$ has a middle term and a positive constant.',
          },
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        stem: 'Which expression is equivalent to $(3x^2)^3$?',
        choices: ['$9x^6$', '$27x^5$', '$27x^6$', '$3x^6$'],
        correct: 2,
        explanation:
          'Raise each factor to the third power: $3^3 = 27$ and $(x^2)^3 = x^{2 \\cdot 3} = x^6$.\nSo $(3x^2)^3 = 27x^6$.\n"$9x^6$" multiplies 3 by 3 instead of cubing it. "$27x^5$" adds the exponents 2 and 3 instead of multiplying. "$3x^6$" forgets to cube the coefficient.',
        hint: 'The exponent 3 applies to every factor inside the parentheses.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: '$3^3 = 3 \\cdot 3 \\cdot 3 = 27$. You computed $3 \\cdot 3$.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'A power of a power multiplies the exponents: $(x^2)^3 = x^6$. Adding them gives $x^5$.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'The 3 is inside the parentheses, so it is cubed too: $3^3 = 27$.',
          },
        },
      },
      {
        id: 'q203',
        difficulty: 'EASY',
        stem: 'The expression $2x(x + 4) - 3(x + 4)$ is equivalent to $(ax + b)(x + 4)$, where $a$ and $b$ are constants. What is the value of $a + b$?',
        spr: {
          value: -1,
          display: '-1',
        },
        explanation:
          'Both terms share the factor $x + 4$. Factor it out: $2x(x + 4) - 3(x + 4) = (2x - 3)(x + 4)$.\nSo $a = 2$ and $b = -3$, and $a + b = 2 + (-3) = -1$.\nAnswering 5 drops the minus sign in front of the 3. Answering $-6$ multiplies $a$ and $b$ instead of adding them.',
        hint: 'Both terms contain the same binomial. What is left after you factor it out?',
        sprTraps: [
          {
            value: 5,
            type: 'CALCULATION',
            why: 'The second term is $-3(x + 4)$, so $b = -3$, not 3.',
          },
          {
            value: -6,
            type: 'MISREAD',
            why: '$-6$ is $ab$. The question asks for $a + b$.',
          },
        ],
      },
      {
        id: 'q204',
        difficulty: 'EASY',
        stem: 'Which of the following is a factor of $2x^2 + 7x + 3$?',
        choices: ['$2x + 3$', '$2x + 1$', '$x + 1$', '$x - 3$'],
        correct: 1,
        explanation:
          'Factor: you need $(2x + p)(x + q)$ with $pq = 3$ and $2q + p = 7$. The pair $p = 1$, $q = 3$ works: $(2x + 1)(x + 3) = 2x^2 + 6x + x + 3 = 2x^2 + 7x + 3$.\nSo $2x + 1$ is a factor.\n"$2x + 3$" and "$x + 1$" come from the other arrangement, $(2x + 3)(x + 1) = 2x^2 + 5x + 3$, which has the wrong middle term. "$x - 3$" has the wrong sign; all terms are positive, so both constants are positive.',
        hint: 'Try the two ways to place 1 and 3 in $(2x + \\_)(x + \\_)$ and check the middle term.',
        traps: {
          '0': {
            type: 'METHOD',
            why: '$(2x + 3)(x + 1) = 2x^2 + 5x + 3$. The middle term must be $7x$, so 3 belongs with $x$, not with $2x$.',
          },
          '2': {
            type: 'METHOD',
            why: 'If $x + 1$ were a factor, the other factor would be $2x + 3$, and their product has middle term $5x$, not $7x$.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'Every term of $2x^2 + 7x + 3$ is positive, so both constants in the factors are positive. $x - 3$ would make a negative term.',
          },
        },
      },
      {
        id: 'q205',
        difficulty: 'MEDIUM',
        stem: 'Which expression is equivalent to $(x^2 + 5x - 3)(x - 2)$?',
        choices: [
          '$x^3 + 3x^2 - 13x + 6$',
          '$x^3 + 3x^2 - 7x + 6$',
          '$x^3 + 7x^2 - 13x + 6$',
          '$x^3 + 3x^2 - 13x - 6$',
        ],
        correct: 0,
        explanation:
          'Multiply each term of the trinomial by $x$, then by $-2$:\n$x(x^2 + 5x - 3) = x^3 + 5x^2 - 3x$ and $-2(x^2 + 5x - 3) = -2x^2 - 10x + 6$.\nAdd: $x^3 + (5 - 2)x^2 + (-3 - 10)x + 6 = x^3 + 3x^2 - 13x + 6$.\n"$x^3 + 3x^2 - 7x + 6$" adds $3x$ instead of $-3x$. "$x^3 + 7x^2 - 13x + 6$" adds $2x^2$ instead of subtracting it. "$x^3 + 3x^2 - 13x - 6$" gets $(-3)(-2)$ wrong.',
        hint: 'Six products in all: each of the three terms times each of the two terms. Keep track of signs.',
        traps: {
          '1': {
            type: 'CALCULATION',
            why: '$x \\cdot (-3) = -3x$, and $-3x - 10x = -13x$. You used $+3x$.',
          },
          '2': {
            type: 'CALCULATION',
            why: '$-2 \\cdot x^2 = -2x^2$, so the $x^2$ coefficient is $5 - 2 = 3$, not $5 + 2$.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'The constant is $(-3)(-2) = +6$. A negative times a negative is positive.',
          },
        },
      },
      {
        id: 'q206',
        difficulty: 'MEDIUM',
        stem: 'For $x > 0$, which expression is equivalent to $(16x^8)^{\\frac{3}{4}}$?',
        choices: ['$12x^6$', '$64x^6$', '$8x^{\\frac{35}{4}}$', '$8x^6$'],
        correct: 3,
        explanation:
          'Apply the exponent to each factor. $16^{\\frac{3}{4}} = \\left(\\sqrt[4]{16}\\right)^3 = 2^3 = 8$.\n$(x^8)^{\\frac{3}{4}} = x^{8 \\cdot \\frac{3}{4}} = x^6$. So the expression is $8x^6$.\n"$12x^6$" multiplies 16 by $\\frac{3}{4}$. "$64x^6$" uses a square root instead of a fourth root: $(\\sqrt{16})^3 = 64$. "$8x^{\\frac{35}{4}}$" adds $\\frac{3}{4}$ to the exponent 8 instead of multiplying.',
        hint: 'A fractional exponent $\\frac{3}{4}$ means a fourth root, then a cube.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'An exponent is not a multiplier: $16^{\\frac{3}{4}}$ is not $16 \\cdot \\frac{3}{4}$. Take the fourth root (2) and cube it.',
          },
          '1': {
            type: 'CALCULATION',
            why: 'The denominator 4 means a fourth root. $\\sqrt[4]{16} = 2$, and $2^3 = 8$. You used $\\sqrt{16} = 4$.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'A power of a power multiplies exponents: $8 \\cdot \\frac{3}{4} = 6$. You added them.',
          },
        },
      },
      {
        id: 'q207',
        difficulty: 'MEDIUM',
        stem: 'The expression $(x + 3)(x - 3)(x^2 + 9)$ is equivalent to $x^4 - c$, where $c$ is a constant. What is the value of $c$?',
        spr: {
          value: 81,
          display: '81',
        },
        explanation:
          'Multiply the first two factors: $(x + 3)(x - 3) = x^2 - 9$.\nThen $(x^2 - 9)(x^2 + 9)$ is another difference of squares: $x^4 - 81$. So $c = 81$.\nAnswering 9 stops after the first product. Answering $-81$ reads the constant term instead of $c$; the expression is $x^4 - c$, so $c$ is positive 81.',
        hint: 'Multiply the first two factors, then look at what you get next to $x^2 + 9$.',
        sprTraps: [
          {
            value: 9,
            type: 'TRAP',
            why: '$(x + 3)(x - 3) = x^2 - 9$ is only the first step. Multiply by $x^2 + 9$ to get $x^4 - 81$.',
          },
          {
            value: -81,
            type: 'MISREAD',
            why: 'The constant term is $-81$, but the form is $x^4 - c$, so $-c = -81$ and $c = 81$.',
          },
          {
            value: 18,
            type: 'CALCULATION',
            why: '$(x^2 - 9)(x^2 + 9)$ has the constant $-9 \\cdot 9 = -81$. You added the 9s.',
          },
        ],
      },
      {
        id: 'q208',
        difficulty: 'MEDIUM',
        stem: 'For $x \\ne 0$ and $x \\ne -4$, which expression is equivalent to $\\frac{3}{x} + \\frac{2}{x + 4}$?',
        choices: [
          '$\\frac{5x + 12}{x(x + 4)}$',
          '$\\frac{5}{2x + 4}$',
          '$\\frac{5x + 4}{x(x + 4)}$',
          '$\\frac{5x + 12}{x^2 + 4}$',
        ],
        correct: 0,
        explanation:
          'The common denominator is $x(x + 4)$. Rewrite: $\\frac{3(x + 4)}{x(x + 4)} + \\frac{2x}{x(x + 4)}$.\nAdd the numerators: $3x + 12 + 2x = 5x + 12$. The sum is $\\frac{5x + 12}{x(x + 4)}$.\n"$\\frac{5}{2x + 4}$" adds the tops and the bottoms separately. "$\\frac{5x + 4}{x(x + 4)}$" writes $3(x + 4)$ as $3x + 4$. "$\\frac{5x + 12}{x^2 + 4}$" multiplies the denominators incorrectly: $x(x + 4) = x^2 + 4x$.',
        hint: 'Find a common denominator, and multiply each numerator by the factor its denominator is missing.',
        traps: {
          '1': {
            type: 'METHOD',
            why: 'You cannot add fractions by adding numerators and adding denominators. You need a common denominator.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'The 3 multiplies both terms of $x + 4$: $3(x + 4) = 3x + 12$, not $3x + 4$.',
          },
          '3': {
            type: 'CALCULATION',
            why: '$x(x + 4) = x^2 + 4x$, not $x^2 + 4$. The $x$ multiplies the 4 as well.',
          },
        },
      },
      {
        id: 'q209',
        difficulty: 'MEDIUM',
        stem: 'Which expression is equivalent to $x^4 - 10x^2 + 9$?',
        choices: [
          '$(x - 1)^2(x - 3)^2$',
          '$(x^2 + 1)(x^2 + 9)$',
          '$(x - 1)(x + 1)(x - 3)(x + 3)$',
          '$(x - 1)(x + 1)(x^2 + 9)$',
        ],
        correct: 2,
        explanation:
          'Treat $x^2$ as a single quantity: $x^4 - 10x^2 + 9 = (x^2 - 1)(x^2 - 9)$, since $1 \\cdot 9 = 9$ and $1 + 9 = 10$.\nEach factor is a difference of squares: $(x - 1)(x + 1)(x - 3)(x + 3)$.\n"$(x - 1)^2(x - 3)^2$" expands to $x^4 - 8x^3 + \\dots$, which has an $x^3$ term. "$(x^2 + 1)(x^2 + 9)$" expands to $x^4 + 10x^2 + 9$: wrong sign in the middle. "$(x - 1)(x + 1)(x^2 + 9)$" expands to $x^4 + 8x^2 - 9$.',
        hint: 'Let $u = x^2$ and factor $u^2 - 10u + 9$ first.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: '$(x - 1)^2(x - 3)^2$ has odd-power terms such as $-8x^3$. Each $x^2 - a$ splits into $(x - \\sqrt{a})(x + \\sqrt{a})$, not a square.',
          },
          '1': {
            type: 'CALCULATION',
            why: '$(x^2 + 1)(x^2 + 9) = x^4 + 10x^2 + 9$. To get $-10x^2$, both constants must be negative: $(x^2 - 1)(x^2 - 9)$.',
          },
          '3': {
            type: 'CALCULATION',
            why: '$(x^2 - 1)(x^2 + 9) = x^4 + 8x^2 - 9$. The second factor must be $x^2 - 9$, which also splits.',
          },
        },
      },
      {
        id: 'q210',
        difficulty: 'MEDIUM',
        stem: 'For $x \\ne 2$, which expression is equivalent to $\\frac{x^3 - 8}{x - 2}$?',
        choices: ['$x^2 - 2x + 4$', '$x^2 + 2x + 4$', '$x^2 + 4$', '$x^2 + 2x - 4$'],
        correct: 1,
        explanation:
          'Divide, or check by multiplying: $(x - 2)(x^2 + 2x + 4) = x^3 + 2x^2 + 4x - 2x^2 - 4x - 8 = x^3 - 8$.\nSo $\\frac{x^3 - 8}{x - 2} = x^2 + 2x + 4$.\n"$x^2 - 2x + 4$" gives $(x - 2)(x^2 - 2x + 4) = x^3 - 4x^2 + 8x - 8$. "$x^2 + 4$" divides term by term ($\\frac{x^3}{x}$ and $\\frac{-8}{-2}$), which is not valid. "$x^2 + 2x - 4$" gives a product with $x$ terms that do not cancel.',
        hint: 'Multiply each choice by $x - 2$ and see which one gives back $x^3 - 8$.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'The middle sign is $+$ for a difference of cubes: $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$.',
          },
          '2': {
            type: 'METHOD',
            why: 'You divided $x^3$ by $x$ and $-8$ by $-2$ separately. A sum or difference in the denominator cannot be split that way.',
          },
          '3': {
            type: 'CALCULATION',
            why: '$(x - 2)(x^2 + 2x - 4) = x^3 - 8x + 8$. The constant in the quotient must be $+4$ so that the $x$ terms cancel.',
          },
        },
      },
      {
        id: 'q211',
        difficulty: 'MEDIUM',
        stem: 'For $x > 0$, the equation $\\left(x^{\\frac{1}{3}}\\right)^a \\cdot x^2 = x^6$ is true, where $a$ is a constant. What is the value of $a$?',
        spr: {
          value: 12,
          display: '12',
        },
        explanation:
          'A power of a power multiplies exponents: $\\left(x^{\\frac{1}{3}}\\right)^a = x^{\\frac{a}{3}}$.\nMultiplying adds exponents: $x^{\\frac{a}{3}} \\cdot x^2 = x^{\\frac{a}{3} + 2}$.\nSet the exponents equal: $\\frac{a}{3} + 2 = 6$, so $\\frac{a}{3} = 4$ and $a = 12$.\nAnswering 4 stops at $\\frac{a}{3}$. Answering $\\frac{11}{3}$ adds $\\frac{1}{3}$ and $a$ instead of multiplying them.',
        hint: 'Write the left side as a single power of $x$, then match exponents.',
        sprTraps: [
          {
            value: 4,
            type: 'MISREAD',
            why: '4 is the value of $\\frac{a}{3}$. Multiply by 3 to get $a$.',
          },
          {
            value: 3.6666666666666665,
            type: 'CONCEPT',
            why: 'Raising $x^{\\frac{1}{3}}$ to the power $a$ multiplies the exponents to give $\\frac{a}{3}$. You added $\\frac{1}{3}$ and $a$.',
          },
        ],
      },
      {
        id: 'q212',
        difficulty: 'MEDIUM',
        stem: 'For $x > 0$, which expression is equivalent to $\\left(x^{\\frac{1}{2}} + x^{-\\frac{1}{2}}\\right)^2$?',
        choices: [
          '$x + x^{-1}$',
          '$x + 1 + x^{-1}$',
          '$x^{\\frac{1}{4}} + 2 + x^{-\\frac{1}{4}}$',
          '$x + 2 + x^{-1}$',
        ],
        correct: 3,
        explanation:
          'Use $(a + b)^2 = a^2 + 2ab + b^2$ with $a = x^{\\frac{1}{2}}$ and $b = x^{-\\frac{1}{2}}$.\n$a^2 = x$, $b^2 = x^{-1}$, and $2ab = 2x^{\\frac{1}{2} - \\frac{1}{2}} = 2x^0 = 2$.\nSo the expression is $x + 2 + x^{-1}$.\n"$x + x^{-1}$" skips the middle term. "$x + 1 + x^{-1}$" forgets the 2 in $2ab$. "$x^{\\frac{1}{4}} + 2 + x^{-\\frac{1}{4}}$" squares the exponents instead of doubling them.',
        hint: 'Square the binomial term by term, and simplify the middle term carefully.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'Squaring a sum gives a middle term $2ab$. Here $2 \\cdot x^{\\frac{1}{2}} \\cdot x^{-\\frac{1}{2}} = 2$.',
          },
          '1': {
            type: 'CALCULATION',
            why: 'The middle term is $2ab$, and $ab = x^0 = 1$, so it is $2$, not 1.',
          },
          '2': {
            type: 'CONCEPT',
            why: '$\\left(x^{\\frac{1}{2}}\\right)^2 = x^{\\frac{1}{2} \\cdot 2} = x$. You squared the exponent instead of multiplying it by 2.',
          },
        },
      },
      {
        id: 'q213',
        difficulty: 'HARD',
        stem: 'The expression $3x^2 + 12x + 7$ can be written in the form $a(x + h)^2 + k$, where $a$, $h$ and $k$ are constants. What is the value of $k$?',
        spr: {
          value: -5,
          display: '-5',
        },
        explanation:
          'Factor 3 from the first two terms: $3(x^2 + 4x) + 7$.\nComplete the square inside: $x^2 + 4x = (x + 2)^2 - 4$.\nSo $3x^2 + 12x + 7 = 3\\left[(x + 2)^2 - 4\\right] + 7 = 3(x + 2)^2 - 12 + 7 = 3(x + 2)^2 - 5$, and $k = -5$.\nAnswering 3 subtracts 4 from 7 and forgets that the $-4$ is multiplied by 3. Answering 19 adds the 12 instead of subtracting it.',
        hint: 'Factor out the leading coefficient before completing the square. What happens to the number you subtract?',
        sprTraps: [
          {
            value: 3,
            type: 'CALCULATION',
            why: 'The $-4$ from completing the square is inside the brackets, so it is multiplied by 3: you subtract 12, not 4.',
          },
          {
            value: 19,
            type: 'CALCULATION',
            why: '$3(x + 2)^2 = 3x^2 + 12x + 12$, which is 12 too much. Subtract 12: $7 - 12 = -5$.',
          },
          {
            value: -29,
            type: 'METHOD',
            why: 'You completed the square without factoring out 3 first. $(x + 6)^2$ does not fit; factor out the 3 so the inside is $x^2 + 4x$.',
          },
        ],
      },
      {
        id: 'q214',
        difficulty: 'HARD',
        stem: 'For $x \\ne 2$ and $x \\ne -2$, which expression is equivalent to $\\frac{x + 1}{x^2 - 4} - \\frac{1}{x - 2}$?',
        choices: [
          '$-\\frac{1}{x^2 - 4}$',
          '$\\frac{1}{x^2 - 4}$',
          '$\\frac{3}{x^2 - 4}$',
          '$\\frac{2x + 3}{x^2 - 4}$',
        ],
        correct: 0,
        explanation:
          'Factor $x^2 - 4 = (x - 2)(x + 2)$. It is the common denominator.\nRewrite the second fraction: $\\frac{1}{x - 2} = \\frac{x + 2}{x^2 - 4}$.\nSubtract: $\\frac{(x + 1) - (x + 2)}{x^2 - 4} = \\frac{-1}{x^2 - 4} = -\\frac{1}{x^2 - 4}$.\n"$\\frac{1}{x^2 - 4}$" subtracts in the wrong order. "$\\frac{3}{x^2 - 4}$" distributes the minus only to $x$, giving $x + 1 - x + 2$. "$\\frac{2x + 3}{x^2 - 4}$" adds the fractions.',
        hint: 'Factor the first denominator. What does the second fraction need to be multiplied by?',
        traps: {
          '1': {
            type: 'CALCULATION',
            why: 'The numerator is $(x + 1) - (x + 2) = -1$. You computed $(x + 2) - (x + 1)$.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'The minus sign applies to the whole numerator $x + 2$: $x + 1 - x - 2 = -1$. You wrote $-x + 2$.',
          },
          '3': {
            type: 'CONCEPT',
            why: '$\\frac{2x + 3}{x^2 - 4}$ is the sum of the two fractions. The expression subtracts the second one.',
          },
        },
      },
      {
        id: 'q215',
        difficulty: 'HARD',
        stem: 'For $x \\ne 0$ and $x \\ne 3$, which expression is equivalent to $\\frac{x}{x - 3} - \\frac{6x - 9}{x^2 - 3x}$?',
        choices: [
          '$\\frac{x^2 - 6x - 9}{x^2 - 3x}$',
          '$\\frac{x - 3}{x}$',
          '$\\frac{9 - 5x}{x^2 - 3x}$',
          '$x - 3$',
        ],
        correct: 1,
        explanation:
          'Factor the second denominator: $x^2 - 3x = x(x - 3)$. Rewrite the first fraction over it: $\\frac{x}{x - 3} = \\frac{x^2}{x(x - 3)}$.\nSubtract: $\\frac{x^2 - (6x - 9)}{x(x - 3)} = \\frac{x^2 - 6x + 9}{x(x - 3)}$.\nThe numerator is a perfect square: $x^2 - 6x + 9 = (x - 3)^2$. Cancel one factor of $x - 3$: $\\frac{x - 3}{x}$.\n"$\\frac{x^2 - 6x - 9}{x^2 - 3x}$" does not distribute the minus to the $-9$. "$\\frac{9 - 5x}{x^2 - 3x}$" subtracts the numerators before giving the fractions a common denominator. "$x - 3$" cancels the $x$ in the denominator as well, which nothing in the numerator allows.',
        hint: 'Get a common denominator, combine, then check whether the new numerator factors.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'Subtracting $6x - 9$ means $-6x + 9$. With $+9$ the numerator becomes $(x - 3)^2$, which simplifies.',
          },
          '2': {
            type: 'METHOD',
            why: 'You subtracted the numerators while the denominators were different. Multiply the first fraction by $\\frac{x}{x}$ first.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'After canceling one $x - 3$, the denominator $x$ remains. Nothing in $(x - 3)^2$ cancels it.',
          },
        },
      },
      {
        id: 'q216',
        difficulty: 'HARD',
        stem: 'For $x > 0$ and $y > 0$, which expression is equivalent to $\\sqrt[3]{54x^5y^3} \\cdot \\sqrt[3]{4xy^{-3}}$?',
        choices: ['$6x^2y^2$', '$216x^6$', '$6x^2$', '$6x^2\\sqrt[3]{2}$'],
        correct: 2,
        explanation:
          'Combine under one cube root: $\\sqrt[3]{54x^5y^3 \\cdot 4xy^{-3}} = \\sqrt[3]{216x^6y^0} = \\sqrt[3]{216x^6}$.\nSince $6^3 = 216$ and $(x^2)^3 = x^6$, the cube root is $6x^2$.\n"$6x^2y^2$" treats $y^{-3}$ as $y^3$, so the $y$ factors do not cancel. "$216x^6$" forgets to take the cube root at the end. "$6x^2\\sqrt[3]{2}$" simplifies the roots separately and treats $\\sqrt[3]{4}$ as 2.',
        hint: 'Multiply the expressions under the radicals first. Do any factors cancel?',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: '$y^3 \\cdot y^{-3} = y^0 = 1$. The $y$ factors cancel; you added the exponents as if both were positive.',
          },
          '1': {
            type: 'TRAP',
            why: '$216x^6$ is what is under the cube root. You still have to take the cube root: $\\sqrt[3]{216x^6} = 6x^2$.',
          },
          '3': {
            type: 'CALCULATION',
            why: '$\\sqrt[3]{4}$ is not 2; $2^3 = 8$. Multiplying under one root gives $\\sqrt[3]{216} = 6$ exactly.',
          },
        },
      },
      {
        id: 'q217',
        difficulty: 'HARD',
        stem: 'For $x \\ne 2$ and $x \\ne -3$, the equation $\\frac{a}{x - 2} + \\frac{b}{x + 3} = \\frac{5x + 5}{x^2 + x - 6}$ is true, where $a$ and $b$ are constants. What is the value of $ab$?',
        spr: {
          value: 6,
          display: '6',
        },
        explanation:
          'Note that $x^2 + x - 6 = (x - 2)(x + 3)$. Combine the left side: $\\frac{a(x + 3) + b(x - 2)}{(x - 2)(x + 3)}$.\nThe numerators must match: $(a + b)x + (3a - 2b) = 5x + 5$. So $a + b = 5$ and $3a - 2b = 5$.\nFrom the first equation, $b = 5 - a$. Then $3a - 2(5 - a) = 5$, so $5a = 15$, $a = 3$ and $b = 2$.\nSo $ab = 6$. Check: $\\frac{3}{x - 2} + \\frac{2}{x + 3} = \\frac{3x + 9 + 2x - 4}{x^2 + x - 6} = \\frac{5x + 5}{x^2 + x - 6}$.\nAnswering 5 gives $a + b$. Treating the constant as $3a + 2b = 5$ leads to $a = -5$, $b = 10$ and $ab = -50$.',
        hint: 'Write the left side as one fraction, then match the coefficient of $x$ and the constant term.',
        sprTraps: [
          {
            value: 5,
            type: 'MISREAD',
            why: '5 is $a + b$, from matching the $x$ terms. You also need the constant terms to find $a$ and $b$ separately.',
          },
          {
            value: -50,
            type: 'CALCULATION',
            why: 'The constant from $b(x - 2)$ is $-2b$, so the second equation is $3a - 2b = 5$, not $3a + 2b = 5$.',
          },
        ],
      },
    ],
    'nonlinear-equations-systems': [
      {
        id: 'q201',
        difficulty: 'EASY',
        stem: 'What are all solutions to $x^2 - 8x = 0$?',
        choices: ['$8$ only', '$-8$ and $0$', '$-2\\sqrt{2}$ and $2\\sqrt{2}$', '$0$ and $8$'],
        correct: 3,
        explanation:
          'Factor out $x$: $x(x - 8) = 0$. A product is 0 when a factor is 0, so $x = 0$ or $x = 8$.\n"$8$ only" divides both sides by $x$, which throws away the solution $x = 0$. "$-8$ and $0$" gets the sign of the second solution wrong. "$-2\\sqrt{2}$ and $2\\sqrt{2}$" solves $x^2 = 8$, ignoring that the 8 multiplies $x$.',
        hint: 'Factor instead of dividing by $x$.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'Dividing both sides by $x$ loses the solution $x = 0$. Check: $0^2 - 8(0) = 0$.',
          },
          '1': {
            type: 'CALCULATION',
            why: '$x - 8 = 0$ gives $x = 8$, not $-8$. Check: $64 + 64 \\ne 0$.',
          },
          '2': {
            type: 'MISREAD',
            why: 'The equation is $x^2 = 8x$, not $x^2 = 8$. Factor $x(x - 8) = 0$.',
          },
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        stem: 'What value of $x$ satisfies $\\sqrt{2x - 1} = 5$?',
        spr: {
          value: 13,
          display: '13',
        },
        explanation:
          'Square both sides: $2x - 1 = 25$.\nThen $2x = 26$ and $x = 13$. Check: $\\sqrt{26 - 1} = \\sqrt{25} = 5$.\nAnswering 3 solves $2x - 1 = 5$ without squaring. Answering 12 subtracts 1 instead of adding it.',
        hint: 'Undo the square root first by squaring both sides.',
        sprTraps: [
          {
            value: 3,
            type: 'METHOD',
            why: 'You need to square both sides to remove the root: $2x - 1 = 25$, not $2x - 1 = 5$.',
          },
          {
            value: 12,
            type: 'CALCULATION',
            why: 'From $2x - 1 = 25$, add 1 to both sides: $2x = 26$, so $x = 13$.',
          },
        ],
      },
      {
        id: 'q203',
        difficulty: 'EASY',
        stem: 'The graphs of $y = f(x)$ and $y = g(x)$ are shown. How many solutions does the system $y = f(x)$ and $y = g(x)$ have?',
        choices: ['Zero', 'Two', 'One', 'Three'],
        correct: 1,
        explanation:
          'Each solution of the system is a point where the two graphs meet.\nThe line crosses the parabola twice: once to the left of the $y$-axis and once to the right of it. So the system has two solutions.\n"Zero" would mean the graphs never meet. "One" would mean the line just touches the parabola. "Three" is impossible for a line and a parabola, which can meet at most twice.',
        hint: 'Count the points the two graphs have in common.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'The graphs do meet. A system has no solution only when the graphs never touch.',
          },
          '2': {
            type: 'MISREAD',
            why: 'The line passes through the parabola, entering and leaving it, so there are two intersection points, not one.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'A line and a parabola can meet at most twice, because substituting gives a quadratic equation.',
          },
        },
        figure: {
          file: 'nonlinear-equations-systems-q203.svg',
          alt: 'An upward parabola y = f(x) with vertex (1, −2) and a dashed line y = g(x) through (0, 4) and (4, 0) with slope −1. The line crosses the parabola at two points, one with x near −1.8 and one with x near 2.8.',
        },
      },
      {
        id: 'q204',
        difficulty: 'EASY',
        stem: 'Which ordered pair $(x, y)$ is a solution to the system below?\n$$y = 2x^2$$\n$$y = 18$$',
        choices: ['$(3, 18)$', '$(9, 18)$', '$(18, 3)$', '$(\\sqrt{18}, 18)$'],
        correct: 0,
        explanation:
          'Substitute $y = 18$: $2x^2 = 18$, so $x^2 = 9$ and $x = 3$ or $x = -3$. The solutions are $(3, 18)$ and $(-3, 18)$.\n"$(9, 18)$" stops at $x^2 = 9$. "$(18, 3)$" switches the coordinates. "$(\\sqrt{18}, 18)$" solves $x^2 = 18$, skipping the division by 2.',
        hint: 'Substitute 18 for $y$ and solve for $x$.',
        traps: {
          '1': {
            type: 'MISREAD',
            why: '9 is the value of $x^2$. Take the square root: $x = \\pm 3$.',
          },
          '2': {
            type: 'MISREAD',
            why: 'The order is $(x, y)$. Here $y = 18$, so 18 must be the second coordinate.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'Divide by 2 before taking the square root: $x^2 = 9$. With $x = \\sqrt{18}$, $2x^2 = 36$, not 18.',
          },
        },
      },
      {
        id: 'q205',
        difficulty: 'MEDIUM',
        stem: 'What are the solutions to $x^2 + 6x + 4 = 0$?',
        choices: [
          '$3 \\pm \\sqrt{5}$',
          '$-3 \\pm \\sqrt{13}$',
          '$-3 \\pm \\sqrt{5}$',
          '$-6 \\pm \\sqrt{5}$',
        ],
        correct: 2,
        explanation:
          'Use the quadratic formula with $a = 1$, $b = 6$, $c = 4$: $x = \\frac{-6 \\pm \\sqrt{36 - 16}}{2} = \\frac{-6 \\pm \\sqrt{20}}{2}$.\nSimplify: $\\sqrt{20} = 2\\sqrt{5}$, so $x = \\frac{-6 \\pm 2\\sqrt{5}}{2} = -3 \\pm \\sqrt{5}$.\n"$3 \\pm \\sqrt{5}$" uses $b$ instead of $-b$. "$-3 \\pm \\sqrt{13}$" adds $4ac$ instead of subtracting it ($\\sqrt{52} = 2\\sqrt{13}$). "$-6 \\pm \\sqrt{5}$" divides only the root by 2.',
        hint: 'Use the quadratic formula, or complete the square: $(x + 3)^2 = ?$',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'The formula starts with $-b = -6$, so the center of the solutions is $-3$, not 3.',
          },
          '1': {
            type: 'CALCULATION',
            why: 'The discriminant is $b^2 - 4ac = 36 - 16 = 20$. Adding gives 52 and $\\sqrt{52} = 2\\sqrt{13}$.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'Both $-6$ and $2\\sqrt{5}$ are divided by 2. You divided only the square root part.',
          },
        },
      },
      {
        id: 'q206',
        difficulty: 'MEDIUM',
        stem: 'In the equation $x^2 + kx + 12 = 0$, $k$ is a constant. If $x = -3$ is one solution of the equation, what is the other solution?',
        spr: {
          value: -4,
          display: '-4',
        },
        explanation:
          'Substitute $x = -3$: $9 - 3k + 12 = 0$, so $3k = 21$ and $k = 7$.\nThe equation is $x^2 + 7x + 12 = 0$, which factors as $(x + 3)(x + 4) = 0$. The other solution is $x = -4$.\n(Faster: the product of the solutions is 12, so the other solution is $\\frac{12}{-3} = -4$.)\nAnswering 4 reads the factor $x + 4$ as the solution. Answering 7 gives $k$.',
        hint: 'Find $k$ first, or use the fact that the product of the two solutions equals the constant term.',
        sprTraps: [
          {
            value: 4,
            type: 'CALCULATION',
            why: 'The factor $x + 4$ is zero when $x = -4$. Check: $16 + 28 + 12 \\ne 0$.',
          },
          {
            value: 7,
            type: 'MISREAD',
            why: '7 is the value of $k$. The question asks for the other solution of the equation.',
          },
          {
            value: -7,
            type: 'MISREAD',
            why: '$-7$ is the sum of the solutions. Subtract the known solution: $-7 - (-3) = -4$.',
          },
        ],
      },
      {
        id: 'q207',
        difficulty: 'MEDIUM',
        stem: 'The graphs of the quadratic function $f$ and the linear function $g$ are shown. What is the sum of the $x$-coordinates of the solutions to the system $y = f(x)$ and $y = g(x)$?',
        choices: ['$-3$', '$3$', '$5$', '$7$'],
        correct: 1,
        explanation:
          'The solutions are the intersection points of the graphs. From the graph, they are $(-1, 1)$ and $(4, 6)$.\nThe sum of the $x$-coordinates is $-1 + 4 = 3$.\n"$7$" adds the $y$-coordinates, $1 + 6$. "$5$" subtracts, $4 - (-1)$. "$-3$" has the wrong sign.',
        hint: 'Find where the two graphs cross, then add only the first coordinates.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'The intersection points are at $x = -1$ and $x = 4$, so the sum is $+3$.',
          },
          '2': {
            type: 'CALCULATION',
            why: '5 is the distance between the $x$-coordinates, $4 - (-1)$. Adding them gives $4 + (-1) = 3$.',
          },
          '3': {
            type: 'MISREAD',
            why: '7 is the sum of the $y$-coordinates, $1 + 6$. The question asks for the $x$-coordinates.',
          },
        },
        figure: {
          file: 'nonlinear-equations-systems-q207.svg',
          alt: 'An upward parabola y = f(x) with vertex (1, −3) and y-intercept (0, −2), and a dashed line y = g(x) with slope 1 and y-intercept (0, 2). They intersect at (−1, 1) and (4, 6).',
        },
      },
      {
        id: 'q208',
        difficulty: 'MEDIUM',
        stem: 'What are all solutions to the equation $\\frac{12}{x} = x - 4$?',
        choices: ['$2$ and $-6$', '$6$ only', '$-2$ and $6$', '$12$ and $16$'],
        correct: 2,
        explanation:
          'Multiply both sides by $x$ (which cannot be 0): $12 = x^2 - 4x$, so $x^2 - 4x - 12 = 0$.\nFactor: $(x - 6)(x + 2) = 0$, so $x = 6$ or $x = -2$.\nCheck: $\\frac{12}{6} = 2 = 6 - 4$ and $\\frac{12}{-2} = -6 = -2 - 4$. Both work.\n"$2$ and $-6$" reverses the signs. "$6$ only" throws out the negative solution, but nothing in the equation forbids $x = -2$. "$12$ and $16$" sets each factor of $x(x - 4) = 12$ equal to 12.',
        hint: 'Clear the fraction, write a quadratic equal to 0, and check each solution.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'The factors are $(x - 6)(x + 2)$, so the solutions are 6 and $-2$. With $x = 2$: $\\frac{12}{2} = 6$ but $2 - 4 = -2$.',
          },
          '1': {
            type: 'TRAP',
            why: 'Negative solutions are allowed. $x = -2$ gives $\\frac{12}{-2} = -6$ and $-2 - 4 = -6$, so it works.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'The zero product rule needs a product equal to 0. From $x(x - 4) = 12$, neither factor has to be 12.',
          },
        },
      },
      {
        id: 'q209',
        difficulty: 'MEDIUM',
        stem: 'What value of $x$ satisfies the equation $9^x = 27^{x - 1}$?',
        choices: ['$-3$', '$1$', '$\\frac{3}{2}$', '$3$'],
        correct: 3,
        explanation:
          'Write both sides as powers of 3: $9^x = 3^{2x}$ and $27^{x - 1} = 3^{3(x - 1)} = 3^{3x - 3}$.\nSet the exponents equal: $2x = 3x - 3$, so $x = 3$. Check: $9^3 = 729$ and $27^2 = 729$.\n"$1$" writes $3(x - 1)$ as $3x - 1$. "$\\frac{3}{2}$" multiplies the bases by the exponents, solving $9x = 27(x - 1)$. "$-3$" makes a sign error when solving $2x = 3x - 3$.',
        hint: 'Rewrite 9 and 27 as powers of the same base.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'From $2x = 3x - 3$, subtract $2x$: $0 = x - 3$, so $x = 3$, not $-3$.',
          },
          '1': {
            type: 'CALCULATION',
            why: '$(3^3)^{x - 1} = 3^{3x - 3}$. The 3 multiplies both terms of $x - 1$; you wrote $3x - 1$.',
          },
          '2': {
            type: 'CONCEPT',
            why: '$9^x$ is not $9x$. Exponential equations are solved by matching exponents of a common base.',
          },
        },
      },
      {
        id: 'q210',
        difficulty: 'MEDIUM',
        stem: 'The system below has a solution $(x, y)$ with $x < 0$.\n$$y = x^2 + 1$$\n$$y - x = 7$$\nWhat is the value of $y$ for this solution?',
        spr: {
          value: 5,
          display: '5',
        },
        explanation:
          'From the second equation, $y = x + 7$. Substitute: $x^2 + 1 = x + 7$, so $x^2 - x - 6 = 0$.\nFactor: $(x - 3)(x + 2) = 0$, so $x = 3$ or $x = -2$. The solution with $x < 0$ has $x = -2$.\nThen $y = -2 + 7 = 5$. Check: $(-2)^2 + 1 = 5$.\nAnswering 10 uses the solution with $x = 3$. Answering $-2$ gives $x$, not $y$.',
        hint: 'Solve the second equation for $y$ and substitute it into the first.',
        sprTraps: [
          {
            value: 10,
            type: 'MISREAD',
            why: '10 is $y$ for the solution $x = 3$. The question asks about the solution with $x < 0$.',
          },
          {
            value: -2,
            type: 'MISREAD',
            why: '$-2$ is the $x$-value of the solution. Find $y = x + 7$.',
          },
        ],
      },
      {
        id: 'q211',
        difficulty: 'MEDIUM',
        stem: 'How many distinct real solutions does the equation $3x^2 - 5x + 4 = 0$ have?',
        choices: ['Zero', 'Exactly one', 'Exactly two', 'Infinitely many'],
        correct: 0,
        explanation:
          'Compute the discriminant: $b^2 - 4ac = (-5)^2 - 4(3)(4) = 25 - 48 = -23$.\nA negative discriminant means the equation has no real solutions.\n"Exactly two" comes from computing $25 + 48$ or from assuming every quadratic has two solutions. "Exactly one" requires a discriminant of 0. "Infinitely many" would need both sides to be identical.',
        hint: 'Find $b^2 - 4ac$ and look at its sign.',
        traps: {
          '1': {
            type: 'CONCEPT',
            why: 'Exactly one real solution happens only when $b^2 - 4ac = 0$. Here it is $-23$.',
          },
          '2': {
            type: 'CALCULATION',
            why: '$4ac = 4(3)(4) = 48$, and $25 - 48$ is negative. A quadratic does not always have two real solutions.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'A quadratic equation that is not an identity has at most two solutions.',
          },
        },
      },
      {
        id: 'q212',
        difficulty: 'HARD',
        stem: 'The ordered pair $(x, y)$ satisfies the system below.\n$$x - y = 4$$\n$$x^2 - y^2 = 36$$\nWhat is the value of $x$?',
        spr: {
          value: 6.5,
          display: '13/2, 6.5',
        },
        explanation:
          'Factor the second equation: $x^2 - y^2 = (x - y)(x + y) = 36$.\nSubstitute $x - y = 4$: $4(x + y) = 36$, so $x + y = 9$.\nAdd the equations $x - y = 4$ and $x + y = 9$: $2x = 13$, so $x = \\frac{13}{2}$ (or 6.5). Then $y = \\frac{5}{2}$.\nAnswering 9 gives $x + y$. Answering $\\frac{5}{2}$ gives $y$. Answering 6 solves $x^2 = 36$ as if $y$ were 0; but then $y = 2$ and $x^2 - y^2 = 32$, not 36.',
        hint: 'Factor $x^2 - y^2$. You already know one of its factors.',
        sprTraps: [
          {
            value: 9,
            type: 'MISREAD',
            why: '9 is $x + y$. Combine it with $x - y = 4$ to find $x$.',
          },
          {
            value: 2.5,
            type: 'MISREAD',
            why: '2.5 is $y$. Add 4 to get $x$, or add the two linear equations.',
          },
          {
            value: 6,
            type: 'METHOD',
            why: 'You solved $x^2 = 36$ and ignored $y$. With $x = 6$, $y = 2$ and $x^2 - y^2 = 32$, not 36. Factor $x^2 - y^2$ instead.',
          },
        ],
      },
      {
        id: 'q213',
        difficulty: 'MEDIUM',
        stem: 'The graph of the quadratic function $y = f(x)$ is shown. If $f(c) = f(0)$ and $c \\ne 0$, what is the value of $c$?',
        choices: ['$-6$', '$3$', '$6$', '$16$'],
        correct: 2,
        explanation:
          'A parabola is symmetric about the vertical line through its vertex. The vertex is $(3, -2)$, so the axis of symmetry is $x = 3$.\nThe point at $x = 0$ is 3 units left of the axis, so the point with the same height is 3 units right of the axis: $x = 3 + 3 = 6$.\nYou can also find $f(x) = 2(x - 3)^2 - 2$ from the points: $f(0) = 16 = f(6)$.\n"$3$" is the axis of symmetry itself. "$-6$" reflects across the $y$-axis instead of across $x = 3$. "$16$" is the value $f(0)$, not an $x$-value.',
        hint: 'Points at the same height on a parabola are the same distance from the axis of symmetry.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'The graph is symmetric about $x = 3$, not about the $y$-axis. Reflecting 0 across $x = 3$ gives 6.',
          },
          '1': {
            type: 'MISREAD',
            why: '$x = 3$ is the axis of symmetry, where $f$ reaches its minimum $-2$. $f(3)$ is not equal to $f(0)$.',
          },
          '3': {
            type: 'MISREAD',
            why: '16 is $f(0)$, the output. The question asks for the input $c$ with the same output.',
          },
        },
        figure: {
          file: 'nonlinear-equations-systems-q213.svg',
          alt: 'An upward-opening parabola y = f(x) with vertex (3, −2), passing through (1, 6) and (5, 6). The y-axis is drawn and the graph rises above y = 16 near x = 0 and x = 6.',
        },
      },
      {
        id: 'q214',
        difficulty: 'HARD',
        stem: 'In the system below, $c$ is a constant.\n$$y = x^2 + c$$\n$$y = 4x - 1$$\nFor which values of $c$ does the system have no real solutions?',
        choices: ['$c < 3$', '$c > 4$', '$c > 5$', '$c > 3$'],
        correct: 3,
        explanation:
          'Substitute: $x^2 + c = 4x - 1$, so $x^2 - 4x + (c + 1) = 0$.\nNo real solutions means the discriminant is negative: $16 - 4(c + 1) < 0$, so $c + 1 > 4$ and $c > 3$.\n"$c < 3$" gives two real solutions (the parabola is low enough to cross the line). "$c > 4$" forgets the $+1$ that comes from moving $-1$ to the left side. "$c > 5$" moves the $-1$ with the wrong sign.',
        hint: 'Write one quadratic equation in $x$. When does a quadratic have no real solutions?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'When $c < 3$ the discriminant is positive, so the line crosses the parabola twice. Raising the parabola (larger $c$) is what separates them.',
          },
          '1': {
            type: 'CALCULATION',
            why: 'Moving $4x - 1$ to the left gives $x^2 - 4x + c + 1$. You dropped the $+1$, so your constant term was just $c$.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'Subtracting $-1$ from both sides adds 1: the constant is $c + 1$, not $c - 1$.',
          },
        },
      },
      {
        id: 'q215',
        difficulty: 'HARD',
        stem: 'What are all solutions to $\\sqrt{2x + 3} - \\sqrt{x + 1} = 1$?',
        choices: ['$3$ only', '$-1$ and $3$', '$-1$ only', '$-3$ and $1$'],
        correct: 1,
        explanation:
          'Isolate one root: $\\sqrt{2x + 3} = 1 + \\sqrt{x + 1}$. Square: $2x + 3 = 1 + 2\\sqrt{x + 1} + x + 1$, so $x + 1 = 2\\sqrt{x + 1}$.\nLet $u = \\sqrt{x + 1}$. Then $u^2 = 2u$, so $u(u - 2) = 0$ and $u = 0$ or $u = 2$. That gives $x = -1$ or $x = 3$.\nCheck both: $x = -1$ gives $\\sqrt{1} - \\sqrt{0} = 1$, and $x = 3$ gives $\\sqrt{9} - \\sqrt{4} = 1$. Both work.\n"$3$ only" divides $u^2 = 2u$ by $u$, which loses $u = 0$. "$-1$ only" comes from squaring $1 + \\sqrt{x + 1}$ as $1 + (x + 1)$, which drops the middle term $2\\sqrt{x + 1}$. "$-3$ and $1$" factors $x^2 - 2x - 3$ with the wrong signs; $x = -3$ is not even in the domain.',
        hint: 'After one squaring, look for a common factor instead of squaring again right away.',
        traps: {
          '0': {
            type: 'METHOD',
            why: 'Dividing $x + 1 = 2\\sqrt{x + 1}$ by $\\sqrt{x + 1}$ assumes it is not 0. It can be: $x = -1$ also works.',
          },
          '2': {
            type: 'CALCULATION',
            why: '$(1 + \\sqrt{x + 1})^2 = 1 + 2\\sqrt{x + 1} + (x + 1)$. Dropping the middle term loses the solution $x = 3$.',
          },
          '3': {
            type: 'CALCULATION',
            why: '$x^2 - 2x - 3 = (x - 3)(x + 1)$, not $(x + 3)(x - 1)$. And $x = -3$ makes $\\sqrt{x + 1}$ undefined.',
          },
        },
      },
      {
        id: 'q216',
        difficulty: 'HARD',
        stem: 'In the equation $(k - 2)x^2 + 4x + 1 = 0$, $k$ is a constant. The equation has exactly one real solution for exactly two values of $k$. What is the sum of these two values of $k$?',
        spr: {
          value: 8,
          display: '8',
        },
        explanation:
          'Case 1: if $k = 2$, the $x^2$ term disappears and the equation is $4x + 1 = 0$. A linear equation like this has exactly one solution, $x = -\\frac{1}{4}$.\nCase 2: if $k \\ne 2$, the equation is quadratic. It has exactly one real solution when the discriminant is 0: $4^2 - 4(k - 2)(1) = 0$, so $16 = 4k - 8$ and $k = 6$.\nThe two values are 2 and 6, and their sum is $8$.\nAnswering 6 misses the case where the equation stops being quadratic. Answering 4 solves $16 - 4(k - 2) = 0$ as $k - 2 = 2$.',
        hint: 'One value comes from the discriminant. For the other, ask what happens if the leading coefficient is 0.',
        sprTraps: [
          {
            value: 6,
            type: 'TRAP',
            why: '$k = 6$ is one value. If $k = 2$, the equation becomes linear, $4x + 1 = 0$, which also has exactly one solution.',
          },
          {
            value: 4,
            type: 'CALCULATION',
            why: '$16 - 4(k - 2) = 0$ gives $k - 2 = 4$, so $k = 6$. Then add the second value, $k = 2$.',
          },
        ],
      },
      {
        id: 'q217',
        difficulty: 'HARD',
        stem: 'In the $xy$-plane, the graphs of $y = x^2 - 4x + c$ and $y = -x^2 + 2x + 1$, where $c$ is a constant, intersect at exactly one point. What is the value of $c$?',
        choices: ['$\\frac{7}{2}$', '$\\frac{9}{2}$', '$\\frac{11}{2}$', '$10$'],
        correct: 2,
        explanation:
          'Set the expressions equal: $x^2 - 4x + c = -x^2 + 2x + 1$, so $2x^2 - 6x + (c - 1) = 0$.\nOne intersection point means the discriminant is 0: $(-6)^2 - 4(2)(c - 1) = 0$, so $36 = 8(c - 1)$, $c - 1 = \\frac{9}{2}$ and $c = \\frac{11}{2}$.\nCheck: $2x^2 - 6x + \\frac{9}{2} = 2\\left(x - \\frac{3}{2}\\right)^2 = 0$ has the single solution $x = \\frac{3}{2}$.\n"$\\frac{9}{2}$" is the value of $c - 1$. "$\\frac{7}{2}$" writes the constant as $c + 1$. "$10$" uses $a = 1$ instead of $a = 2$ in $4ac$.',
        hint: 'Combine the equations into one quadratic. Be careful with the coefficient of $x^2$.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'Moving $+1$ to the left gives $c - 1$, not $c + 1$. With $c + 1$ you get $c = \\frac{7}{2}$.',
          },
          '1': {
            type: 'MISREAD',
            why: '$\\frac{9}{2}$ is $c - 1$. Add 1 to get $c$.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'After combining, the $x^2$ coefficient is $1 + 1 = 2$, so $4ac = 8(c - 1)$. Using 1 gives $c = 10$.',
          },
        },
      },
    ],
    'nonlinear-functions': [
      {
        id: 'q201',
        difficulty: 'EASY',
        stem: 'The graph of the quadratic function $y = f(x)$ is shown. What are the $x$-intercepts of the graph?',
        choices: [
          '$(1, 0)$ and $(-3, 0)$',
          '$(0, -3)$ only',
          '$(1, -4)$ only',
          '$(-1, 0)$ and $(3, 0)$',
        ],
        correct: 3,
        explanation:
          'The $x$-intercepts are the points where the graph crosses the $x$-axis, where $y = 0$.\nThe graph crosses the $x$-axis at $x = -1$ and $x = 3$, so the intercepts are $(-1, 0)$ and $(3, 0)$.\n"$(0, -3)$ only" is the $y$-intercept. "$(1, -4)$ only" is the vertex. "$(1, 0)$ and $(-3, 0)$" reflects the correct points across the $y$-axis.',
        hint: 'Where does the graph meet the horizontal axis?',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'Read the signs from the graph: the left crossing is at $x = -1$ and the right crossing is at $x = 3$.',
          },
          '1': {
            type: 'MISREAD',
            why: '$(0, -3)$ is where the graph crosses the $y$-axis. $x$-intercepts lie on the $x$-axis.',
          },
          '2': {
            type: 'MISREAD',
            why: '$(1, -4)$ is the vertex, the lowest point. It is not on the $x$-axis.',
          },
        },
        figure: {
          file: 'nonlinear-functions-q201.svg',
          alt: 'An upward-opening parabola y = f(x) with vertex (1, −4) and y-intercept (0, −3). It crosses the x-axis at x = −1 and x = 3.',
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        stem: 'A ball is thrown upward from the top of a platform. Its height, in feet, $t$ seconds after it is thrown is $h(t) = -16t^2 + 40t + 6$. What is the best interpretation of $6$ in this context?',
        choices: [
          'The ball reaches a maximum height of 6 feet.',
          'The ball was thrown upward at 6 feet per second.',
          'The ball was thrown from a height of 6 feet.',
          'The ball hits the ground after 6 seconds.',
        ],
        correct: 2,
        explanation:
          'At the moment the ball is thrown, $t = 0$, so $h(0) = -16(0) + 40(0) + 6 = 6$.\nSo 6 is the height of the ball, in feet, at the start: the height of the platform it was thrown from.\nThe maximum height happens at the vertex, $t = \\frac{40}{32} = 1.25$, where $h = 31$. The initial upward speed is 40 feet per second, the coefficient of $t$. The ball hits the ground when $h(t) = 0$, which is not at $t = 6$.',
        hint: 'What is the height when $t = 0$?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'The maximum height is at the vertex, where $h(1.25) = 31$ feet. The constant term is the height at $t = 0$.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'In this kind of model, the coefficient of $t$ (40) is the initial upward speed. The constant is a height.',
          },
          '3': {
            type: 'TRAP',
            why: 'The time the ball lands is found by solving $h(t) = 0$. The constant 6 is measured in feet, not seconds.',
          },
        },
      },
      {
        id: 'q203',
        difficulty: 'EASY',
        stem: 'The function $f$ is defined by $f(x) = x^2 - 5x$. What is the value of $f(-3)$?',
        spr: {
          value: 24,
          display: '24',
        },
        explanation:
          'Substitute $-3$ for $x$: $f(-3) = (-3)^2 - 5(-3) = 9 + 15 = 24$.\nAnswering $-6$ uses $-5(-3) = -15$. Answering 6 squares $-3$ as $-9$.',
        hint: 'Put $-3$ in parentheses everywhere you see $x$.',
        sprTraps: [
          {
            value: -6,
            type: 'CALCULATION',
            why: '$-5 \\cdot (-3) = +15$, because a negative times a negative is positive.',
          },
          {
            value: 6,
            type: 'CALCULATION',
            why: '$(-3)^2 = 9$, not $-9$. The square of a negative number is positive, so $f(-3) = 9 + 15$.',
          },
        ],
      },
      {
        id: 'q204',
        difficulty: 'EASY',
        stem: 'The function $f$ is defined by $f(x) = 2^x + 3$. At what point does the graph of $y = f(x)$ cross the $y$-axis?',
        choices: ['$(0, 4)$', '$(0, 3)$', '$(0, 5)$', '$(0, 2)$'],
        correct: 0,
        explanation:
          'The graph crosses the $y$-axis where $x = 0$: $f(0) = 2^0 + 3 = 1 + 3 = 4$.\nSo the $y$-intercept is $(0, 4)$.\n"$(0, 3)$" treats $2^0$ as 0. "$(0, 5)$" treats $2^0$ as 2. "$(0, 2)$" uses the base instead of evaluating.',
        hint: 'What is any nonzero number raised to the power 0?',
        traps: {
          '1': {
            type: 'CONCEPT',
            why: '$2^0 = 1$, not 0. Any nonzero number to the zero power is 1.',
          },
          '2': {
            type: 'CONCEPT',
            why: '$2^0$ is 1, not 2. You treated the exponent 0 as if it were 1.',
          },
          '3': {
            type: 'MISREAD',
            why: '2 is the base of the exponential. The $y$-intercept is the value $f(0) = 2^0 + 3$.',
          },
        },
      },
      {
        id: 'q205',
        difficulty: 'MEDIUM',
        stem: 'The graph of the quadratic function $y = f(x)$ is shown. Which equation could define $f$?',
        choices: [
          '$f(x) = (x - 3)(x + 1)$',
          '$f(x) = (x + 3)(x - 1)$',
          '$f(x) = (x - 1)^2 - 4$',
          '$f(x) = -(x + 3)(x - 1)$',
        ],
        correct: 1,
        explanation:
          'The $x$-intercepts are $-3$ and 1, so $f(x) = a(x + 3)(x - 1)$. The vertex is $(-1, -4)$: $a(2)(-2) = -4$, so $a = 1$.\nSo $f(x) = (x + 3)(x - 1)$.\n"$f(x) = (x - 3)(x + 1)$" has zeros at 3 and $-1$. "$f(x) = (x - 1)^2 - 4$" has its vertex at $(1, -4)$, not $(-1, -4)$. "$f(x) = -(x + 3)(x - 1)$" opens downward.',
        hint: 'Use the $x$-intercepts to write factors, then check the vertex.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'An intercept at $x = -3$ comes from the factor $x + 3$. The signs of your factors are reversed.',
          },
          '2': {
            type: 'CALCULATION',
            why: '$(x - h)^2 + k$ has its vertex at $(h, k)$. $(x - 1)^2 - 4$ puts the vertex at $x = 1$; the graph shows $x = -1$.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'A negative leading coefficient makes the parabola open downward. The graph opens upward.',
          },
        },
        figure: {
          file: 'nonlinear-functions-q205.svg',
          alt: 'An upward-opening parabola y = f(x) with vertex (−1, −4), crossing the x-axis at (−3, 0) and (1, 0).',
        },
      },
      {
        id: 'q206',
        difficulty: 'MEDIUM',
        passage: '| $t$ | $0$ | $1$ | $2$ |\n| $f(t)$ | $250$ | $200$ | $160$ |',
        stem: 'The table shows three values of the exponential function $f$. What is the value of $f(4)$?',
        spr: {
          value: 102.4,
          display: '102.4',
        },
        explanation:
          'The ratios of consecutive outputs are $\\frac{200}{250} = 0.8$ and $\\frac{160}{200} = 0.8$, so each output is 0.8 times the one before: $f(t) = 250(0.8)^t$.\nThen $f(4) = 250(0.8)^4 = 250(0.4096) = 102.4$.\nAnswering 50 continues the pattern as if it were linear, subtracting 50 each time. Answering 128 gives $f(3)$.',
        hint: 'Find the factor that takes each output to the next one.',
        sprTraps: [
          {
            value: 50,
            type: 'METHOD',
            why: 'The outputs do not drop by the same amount (50, then 40). They drop by the same factor, 0.8.',
          },
          {
            value: 128,
            type: 'MISREAD',
            why: '128 is $f(3)$. Multiply by 0.8 once more to get $f(4)$.',
          },
          {
            value: 80,
            type: 'METHOD',
            why: 'You kept subtracting 40, the last difference. The outputs drop by a constant factor of 0.8, not a constant amount.',
          },
        ],
      },
      {
        id: 'q207',
        difficulty: 'MEDIUM',
        stem: 'The function $f$ is defined by $f(x) = 3(x - 4)^2 + 7$. Which statement about the graph of $y = f(x)$ is true?',
        choices: [
          'It has a maximum value of 7 at $x = 4$.',
          'It has a minimum value of 4 at $x = 7$.',
          'It has a minimum value of 7 at $x = -4$.',
          'It has a minimum value of 7 at $x = 4$.',
        ],
        correct: 3,
        explanation:
          '$f(x) = a(x - h)^2 + k$ has its vertex at $(h, k)$. Here the vertex is $(4, 7)$.\nSince $a = 3 > 0$, the parabola opens upward, so the vertex is the lowest point: the minimum value is 7, at $x = 4$.\n"maximum value of 7" ignores that $a > 0$. "minimum value of 4 at $x = 7$" swaps the coordinates. "at $x = -4$" misreads $x - 4$.',
        hint: 'Find the vertex from the form of the equation, then use the sign of the leading coefficient.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'The coefficient 3 is positive, so the parabola opens upward and has a minimum, not a maximum.',
          },
          '1': {
            type: 'MISREAD',
            why: 'You swapped the vertex coordinates. The vertex is $(4, 7)$: $x = 4$, and the value there is 7.',
          },
          '2': {
            type: 'CALCULATION',
            why: '$(x - 4)^2$ is 0 when $x = +4$. The sign inside the parentheses is the opposite of the vertex coordinate.',
          },
        },
      },
      {
        id: 'q208',
        difficulty: 'MEDIUM',
        stem: 'The graph of the exponential function $y = f(x)$ passes through the two points shown. Which equation could define $f$?',
        choices: ['$f(x) = 6(2)^x$', '$f(x) = 3(2)^x$', '$f(x) = 2(3)^x$', '$f(x) = 3(4)^x$'],
        correct: 1,
        explanation:
          'Write $f(x) = a \\cdot b^x$. From $(1, 6)$ and $(3, 24)$: $ab = 6$ and $ab^3 = 24$.\nDivide: $b^2 = 4$, so $b = 2$. Then $a = \\frac{6}{2} = 3$. So $f(x) = 3(2)^x$.\n"$f(x) = 6(2)^x$" uses the value at $x = 1$ as the starting value; it gives $f(1) = 12$. "$f(x) = 2(3)^x$" gives $f(1) = 6$ but $f(3) = 54$. "$f(x) = 3(4)^x$" uses the factor over two units of $x$ as the factor per unit.',
        hint: 'Divide the two outputs to find the factor over the two-unit gap in $x$.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: '6 is $f(1)$, not $f(0)$. The starting value $a$ is the output at $x = 0$, which is $\\frac{6}{2} = 3$.',
          },
          '2': {
            type: 'TRAP',
            why: '$2(3)^x$ fits $(1, 6)$, but $2(3)^3 = 54$, not 24. Check both points.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'From $x = 1$ to $x = 3$ the output multiplies by 4, but that is over two steps, so $b^2 = 4$ and $b = 2$.',
          },
        },
        figure: {
          file: 'nonlinear-functions-q208.svg',
          alt: 'An increasing exponential curve y = f(x), close to the x-axis on the left, passing through the marked points (1, 6) and (3, 24).',
        },
      },
      {
        id: 'q209',
        difficulty: 'MEDIUM',
        stem: 'The function $f$ is defined by $f(x) = (x - 2)^2 - 9$, and $g(x) = f(x + 3)$. What are the $x$-intercepts of the graph of $y = g(x)$?',
        choices: [
          '$(2, 0)$ and $(8, 0)$',
          '$(-1, 0)$ and $(5, 0)$',
          '$(-4, 0)$ and $(2, 0)$',
          '$(-6, 0)$ and $(0, 0)$',
        ],
        correct: 2,
        explanation:
          'The zeros of $f$: $(x - 2)^2 = 9$, so $x - 2 = \\pm 3$ and $x = 5$ or $x = -1$.\n$g(x) = f(x + 3)$ shifts the graph of $f$ 3 units to the left, so each zero moves left by 3: $5 - 3 = 2$ and $-1 - 3 = -4$.\nCheck: $g(2) = f(5) = 0$ and $g(-4) = f(-1) = 0$.\n"$(2, 0)$ and $(8, 0)$" shifts right instead of left. "$(-1, 0)$ and $(5, 0)$" are the zeros of $f$. "$(-6, 0)$ and $(0, 0)$" shifts the zeros left by 5 instead of 3.',
        hint: 'If $g(a) = 0$, then $f(a + 3) = 0$. So $a + 3$ must be a zero of $f$.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'Replacing $x$ with $x + 3$ shifts the graph left 3, not right. $g(8) = f(11) \\ne 0$.',
          },
          '1': {
            type: 'MISREAD',
            why: 'These are the intercepts of $f$. The graph of $g$ is the graph of $f$ shifted.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'Shift each zero of $f$ left by 3: $-1 \\to -4$ and $5 \\to 2$. Check: $g(0) = f(3) = -8$, not 0.',
          },
        },
      },
      {
        id: 'q210',
        difficulty: 'MEDIUM',
        stem: 'The graph of the quadratic function $y = f(x)$ is shown. For which values of $x$ is $f(x) > 0$?',
        choices: ['$-1 < x < 3$', '$x < -1$ or $x > 3$', '$0 < x < 4$', '$x > 1$'],
        correct: 0,
        explanation:
          '$f(x) > 0$ where the graph is above the $x$-axis.\nThe graph crosses the $x$-axis at $-1$ and 3 and is above the axis between them. So $f(x) > 0$ for $-1 < x < 3$.\n"$x < -1$ or $x > 3$" describes where the graph is below the axis. "$0 < x < 4$" reads the $y$-range from 0 to the maximum 4. "$x > 1$" describes where the graph is decreasing.',
        hint: 'Find where the graph is above the horizontal axis.',
        traps: {
          '1': {
            type: 'CONCEPT',
            why: 'Outside the intercepts this downward parabola is below the $x$-axis, so $f(x) < 0$ there.',
          },
          '2': {
            type: 'MISREAD',
            why: 'The graph takes values between 0 and 4 for $-1 < x < 3$; you used outputs as inputs. The question asks for $x$-values.',
          },
          '3': {
            type: 'MISREAD',
            why: 'For $x > 1$ the graph is going down, and past $x = 3$ it is below the axis. That is not where $f(x) > 0$.',
          },
        },
        figure: {
          file: 'nonlinear-functions-q210.svg',
          alt: 'A downward-opening parabola y = f(x) with vertex (1, 4), crossing the x-axis at (−1, 0) and (3, 0).',
        },
      },
      {
        id: 'q211',
        difficulty: 'MEDIUM',
        stem: 'The number of fruit flies in a jar $d$ days after an experiment begins is modeled by $N(d) = 120 \\cdot 3^{\\frac{d}{4}}$. According to the model, how many fruit flies are in the jar after 8 days?',
        choices: ['$360$', '$720$', '$960$', '$1{,}080$'],
        correct: 3,
        explanation:
          'Substitute $d = 8$: $N(8) = 120 \\cdot 3^{\\frac{8}{4}} = 120 \\cdot 3^2 = 120 \\cdot 9 = 1{,}080$.\nThe population triples every 4 days, so in 8 days it triples twice.\n"$360$" triples only once. "$720$" multiplies the 3 by the exponent 2 instead of raising it to that power. "$960$" multiplies 120 by 8, treating the model as linear in $d$.',
        hint: 'First compute the exponent $\\frac{d}{4}$.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: '360 is the population after one 4-day period. Eight days is two periods, so multiply by 3 twice.',
          },
          '1': {
            type: 'CONCEPT',
            why: '$3^2$ means $3 \\cdot 3 = 9$, not $3 \\cdot 2$.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'The model is exponential, not $120 \\cdot d$. Substitute into the exponent.',
          },
        },
      },
      {
        id: 'q212',
        difficulty: 'HARD',
        stem: 'The function $f$ is defined by $f(x) = x^2 + bx + c$, where $b$ and $c$ are constants. If $f(1) = f(7)$ and the minimum value of $f(x)$ is $-5$, what is the value of $c$?',
        spr: {
          value: 11,
          display: '11',
        },
        explanation:
          'Since $f(1) = f(7)$, the axis of symmetry is halfway between: $x = \\frac{1 + 7}{2} = 4$. So the vertex is $(4, -5)$.\nFor $x^2 + bx + c$, the vertex is at $x = -\\frac{b}{2}$, so $b = -8$.\nThen $f(4) = 16 - 32 + c = -5$, so $c = 11$. (In vertex form, $f(x) = (x - 4)^2 - 5 = x^2 - 8x + 11$.)\nAnswering $-53$ uses $b = 8$. Answering $-21$ solves $16 + c = -5$, dropping the $bx$ term.',
        hint: 'Two inputs with equal outputs are mirror images across the axis of symmetry.',
        sprTraps: [
          {
            value: -53,
            type: 'CALCULATION',
            why: '$-\\frac{b}{2} = 4$ gives $b = -8$, not 8. With $b = 8$ you get $16 + 32 + c = -5$.',
          },
          {
            value: -21,
            type: 'CALCULATION',
            why: 'You left out the $bx$ term: $f(4) = 16 + 4b + c = 16 - 32 + c$.',
          },
          {
            value: 4,
            type: 'MISREAD',
            why: '4 is the $x$-coordinate of the vertex. The question asks for the constant $c$.',
          },
        ],
      },
      {
        id: 'q213',
        difficulty: 'HARD',
        stem: 'The graph of $y = f(x)$, where $f$ is a polynomial function, is shown in the $xy$-plane. Which of the following could be the equation for $f$?',
        choices: [
          '$f(x) = (x - 2)^2(x + 3)$',
          '$f(x) = (x + 2)^2(x - 3)$',
          '$f(x) = (x + 2)(x - 3)$',
          '$f(x) = (x + 2)(x - 3)^2$',
        ],
        correct: 1,
        explanation:
          'The graph touches the $x$-axis at $x = -2$ without crossing it, and crosses it at $x = 3$.\nA zero where the graph only touches comes from a squared factor, so $(x + 2)^2$ is a factor; the crossing at 3 comes from $x - 3$.\nCheck the $y$-intercept: $(0 + 2)^2(0 - 3) = -12$. This matches $(0, -12)$.\n"$f(x) = (x - 2)^2(x + 3)$" has zeros at 2 and $-3$. "$f(x) = (x + 2)(x - 3)$" is a parabola, which would cross at $-2$, not touch. "$f(x) = (x + 2)(x - 3)^2$" squares the wrong factor: it would touch at 3 and has $y$-intercept 18.',
        hint: 'How is the behavior at $x = -2$ different from the behavior at $x = 3$?',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'A zero at $x = -2$ comes from the factor $x + 2$, not $x - 2$. Your signs are reversed.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'Both zeros of this parabola are crossings. The graph only touches the axis at $-2$, which needs a squared factor.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'This squares $x - 3$, so the graph would touch at 3 and cross at $-2$. The graph does the opposite.',
          },
        },
        figure: {
          file: 'nonlinear-functions-q213.svg',
          alt: 'Graph of a cubic y = f(x) rising from the lower left, touching the x-axis at (−2, 0) and turning back down, passing through (0, −12), reaching a low point near y = −18.5, then rising and crossing the x-axis at (3, 0).',
        },
      },
      {
        id: 'q214',
        difficulty: 'HARD',
        stem: 'The number of bacteria in a culture $t$ hours after an experiment starts is given by $f(t) = 500(2)^{\\frac{t}{6}}$. Which of the following is closest to the percent increase in the number of bacteria every 3 hours?',
        choices: ['50%', '100%', '141%', '41%'],
        correct: 3,
        explanation:
          'Over 3 hours, the exponent increases by $\\frac{3}{6} = \\frac{1}{2}$, so the number is multiplied by $2^{\\frac{1}{2}} = \\sqrt{2} \\approx 1.414$.\nA factor of 1.414 is an increase of about $0.414$, or about 41%.\n"50%" assumes half the time gives half the doubling, but growth compounds: two 50% increases would give $1.5^2 = 2.25$, not 2. "100%" is the increase every 6 hours. "141%" confuses the factor 1.41 with the percent increase.',
        hint: 'What factor, applied twice, doubles the amount?',
        traps: {
          '0': {
            type: 'METHOD',
            why: 'Exponential growth compounds, so half the doubling time does not give half the increase. Two 50% increases would multiply by 2.25.',
          },
          '1': {
            type: 'MISREAD',
            why: 'The number doubles (increases 100%) every 6 hours. The question asks about 3 hours.',
          },
          '2': {
            type: 'CONCEPT',
            why: '1.41 is the growth factor. The percent increase is the factor minus 1: about 0.41, or 41%.',
          },
        },
      },
      {
        id: 'q215',
        difficulty: 'HARD',
        stem: 'The graph of the quadratic function $y = f(x)$ is shown. What is the minimum value of $f(x)$?',
        spr: {
          value: -4.5,
          display: '-9/2, -4.5',
        },
        explanation:
          'The zeros are $-4$ and 2, so $f(x) = a(x + 4)(x - 2)$. The $y$-intercept is $-4$: $a(4)(-2) = -4$, so $a = \\frac{1}{2}$.\nThe vertex is halfway between the zeros, at $x = \\frac{-4 + 2}{2} = -1$.\nThe minimum value is $f(-1) = \\frac{1}{2}(3)(-3) = -\\frac{9}{2}$, or $-4.5$.\nAnswering $-4$ reads the $y$-intercept as the minimum; the vertex is not on the $y$-axis. Answering $-9$ uses $a = 1$.',
        hint: 'Write $f$ in factored form from the $x$-intercepts, then use the $y$-intercept to find the leading coefficient.',
        sprTraps: [
          {
            value: -4,
            type: 'MISREAD',
            why: '$-4$ is $f(0)$, the $y$-intercept. The lowest point is at $x = -1$, halfway between the zeros, and it is lower.',
          },
          {
            value: -9,
            type: 'METHOD',
            why: '$(x + 4)(x - 2)$ gives $f(0) = -8$, but the graph shows $-4$. The leading coefficient is $\\frac{1}{2}$.',
          },
          {
            value: -1,
            type: 'MISREAD',
            why: '$-1$ is the $x$-coordinate of the vertex. The minimum value is the $y$-coordinate, $f(-1)$.',
          },
        ],
        figure: {
          file: 'nonlinear-functions-q215.svg',
          alt: 'An upward-opening parabola y = f(x) crossing the x-axis at (−4, 0) and (2, 0) and crossing the y-axis at (0, −4).',
        },
      },
      {
        id: 'q216',
        difficulty: 'HARD',
        stem: 'The functions $f$ and $g$ are defined by $f(x) = 2^x$ and $g(x) = x^2 - 1$. For which values of $x$ is $f(g(x)) = 8$?',
        choices: ['$2$ only', '$3$ only', '$-2$ and $2$', '$-3$ and $3$'],
        correct: 2,
        explanation:
          '$f(g(x)) = 2^{g(x)} = 2^{x^2 - 1}$. Setting this equal to $8 = 2^3$ gives $x^2 - 1 = 3$.\nSo $x^2 = 4$ and $x = 2$ or $x = -2$.\n"$2$ only" forgets the negative square root. "$3$ only" gives the value of $g(x)$, not $x$. "$-3$ and $3$" solves $x^2 = 9$, skipping the $-1$ in $g$.',
        hint: 'Work from the outside: what must $g(x)$ equal for $f(g(x))$ to be 8?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: '$x^2 = 4$ has two solutions. $g(-2) = 4 - 1 = 3$ as well, so $f(g(-2)) = 8$.',
          },
          '1': {
            type: 'MISREAD',
            why: '3 is the value $g(x)$ must take. Solve $x^2 - 1 = 3$ to find $x$.',
          },
          '3': {
            type: 'CALCULATION',
            why: '$g(3) = 9 - 1 = 8$, so $f(g(3)) = 2^8$, not 8. You set $x^2 = 9$ instead of $x^2 - 1 = 3$.',
          },
        },
      },
      {
        id: 'q217',
        difficulty: 'HARD',
        stem: 'The function $f$ is defined by $f(x) = a(x - 2)^2 + k$, where $a$ and $k$ are constants. If $f(0) = 11$ and $f(3) = 2$, what is the value of $f(5)$?',
        spr: {
          value: 26,
          display: '26',
        },
        explanation:
          '$f(0) = a(4) + k = 11$ and $f(3) = a(1) + k = 2$.\nSubtract the equations: $3a = 9$, so $a = 3$ and $k = 2 - 3 = -1$.\nThen $f(5) = 3(3)^2 - 1 = 27 - 1 = 26$.\nAnswering 11 assumes $f(5) = f(0)$, but the axis of symmetry is $x = 2$, so $f(0) = f(4)$, not $f(5)$. Answering 28 uses $k = +1$.',
        hint: 'Write two equations in $a$ and $k$ and eliminate one of them.',
        sprTraps: [
          {
            value: 11,
            type: 'CONCEPT',
            why: 'The graph is symmetric about $x = 2$, so $f(0)$ equals $f(4)$, not $f(5)$.',
          },
          {
            value: 28,
            type: 'CALCULATION',
            why: 'From $a + k = 2$ with $a = 3$, $k = -1$, not 1. Then $f(5) = 27 - 1$.',
          },
          {
            value: 2,
            type: 'CONCEPT',
            why: '$f(3) = 2$, but 3 and 5 are not symmetric about $x = 2$. Find $a$ and $k$ and evaluate.',
          },
        ],
      },
    ],
  },
};
