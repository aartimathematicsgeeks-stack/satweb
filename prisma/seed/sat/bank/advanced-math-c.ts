import type { SatBank } from '../types';

/** Extra advanced-math items (part c). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'advanced-math',
  items: {
    'equivalent-expressions': [
      {
        id: 'q301',
        difficulty: 'EASY',
        stem: 'Which expression is equivalent to $7x - 2(3x - 4)$?',
        choices: ['$x + 8$', '$x - 8$', '$x - 4$', '$13x - 8$'],
        correct: 0,
        explanation:
          'Distribute $-2$: $-2(3x - 4) = -6x + 8$.\nCombine: $7x - 6x + 8 = x + 8$.\n"$x - 8$" multiplies $-2$ by $-4$ and gets $-8$. "$x - 4$" applies the $-2$ only to $3x$. "$13x - 8$" adds $6x$ instead of subtracting it and also gets the constant sign wrong.',
        hint: 'Multiply both terms inside the parentheses by $-2$, paying attention to signs.',
        traps: {
          '1': {
            type: 'CALCULATION',
            why: '$(-2)(-4) = +8$. Two negatives make a positive.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'The $-2$ multiplies the $-4$ as well, giving $+8$. You left the $-4$ unchanged.',
          },
          '3': {
            type: 'CALCULATION',
            why: '$7x - 6x = x$. You added the $x$ terms and treated $-2 \\cdot (-4)$ as $-8$.',
          },
        },
      },
      {
        id: 'q302',
        difficulty: 'EASY',
        stem: 'Which expression is equivalent to $x^2 - 81$?',
        choices: ['$(x - 9)^2$', '$(x - 81)(x + 1)$', '$(x + 9)^2$', '$(x - 9)(x + 9)$'],
        correct: 3,
        explanation:
          '$x^2 - 81$ is a difference of squares, $x^2 - 9^2$, so it factors as $(x - 9)(x + 9)$.\nCheck: $x^2 + 9x - 9x - 81 = x^2 - 81$.\n"$(x - 9)^2$" and "$(x + 9)^2$" each produce a middle term and $+81$. "$(x - 81)(x + 1)$" expands to $x^2 - 80x - 81$.',
        hint: 'Is 81 a perfect square?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: '$(x - 9)^2 = x^2 - 18x + 81$. A difference of squares needs one minus factor and one plus factor.',
          },
          '1': {
            type: 'METHOD',
            why: '$(x - 81)(x + 1)$ has the right constant, but its middle term is $-80x$. There is no $x$ term in $x^2 - 81$.',
          },
          '2': {
            type: 'CONCEPT',
            why: '$(x + 9)^2 = x^2 + 18x + 81$. The constant would be positive and there would be a middle term.',
          },
        },
      },
      {
        id: 'q303',
        difficulty: 'EASY',
        stem: 'The expression $4x^2 + 20x + 25$ is equivalent to $(ax + b)^2$, where $a$ and $b$ are positive constants. What is the value of $a + b$?',
        spr: {
          value: 7,
          display: '7',
        },
        explanation:
          'The first term is $4x^2 = (2x)^2$ and the last is $25 = 5^2$, so try $(2x + 5)^2$.\nCheck the middle term: $2(2x)(5) = 20x$. It matches, so $a = 2$ and $b = 5$, and $a + b = 7$.\nAnswering 29 adds the coefficients 4 and 25 without taking square roots. Answering 10 gives $ab$.',
        hint: 'Which expressions squared give $4x^2$ and $25$?',
        sprTraps: [
          {
            value: 29,
            type: 'METHOD',
            why: '$a$ and $b$ are the square roots of 4 and 25, because $(ax + b)^2 = a^2x^2 + 2abx + b^2$.',
          },
          {
            value: 10,
            type: 'MISREAD',
            why: '10 is $ab = 2 \\cdot 5$. The question asks for $a + b$.',
          },
        ],
      },
      {
        id: 'q304',
        difficulty: 'EASY',
        stem: 'For $x \\ne 0$, which expression is equivalent to $\\frac{x^{-3}}{x^{2}}$?',
        choices: ['$\\frac{1}{x}$', '$x^5$', '$\\frac{1}{x^5}$', '$\\frac{1}{x^6}$'],
        correct: 2,
        explanation:
          'Dividing powers of the same base subtracts exponents: $x^{-3 - 2} = x^{-5}$.\nA negative exponent means a reciprocal: $x^{-5} = \\frac{1}{x^5}$.\n"$\\frac{1}{x}$" adds the exponents ($-3 + 2 = -1$). "$x^5$" drops the negative sign. "$\\frac{1}{x^6}$" multiplies the exponents.',
        hint: 'Subtract the exponent in the denominator from the exponent in the numerator.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'Division subtracts exponents: $-3 - 2 = -5$. Adding them gives $-1$.',
          },
          '1': {
            type: 'CALCULATION',
            why: '$-3 - 2 = -5$, so the result is $x^{-5}$, which is $\\frac{1}{x^5}$, not $x^5$.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'Multiplying exponents is the rule for a power of a power. For a quotient, subtract them.',
          },
        },
      },
      {
        id: 'q305',
        difficulty: 'MEDIUM',
        stem: 'For $x \\ne 1$ and $x \\ne -2$, which expression is equivalent to $\\frac{x + 2}{x - 1} \\cdot \\frac{x^2 - 1}{x^2 + 4x + 4}$?',
        choices: [
          '$\\frac{x - 1}{x + 2}$',
          '$\\frac{x + 1}{x + 2}$',
          '$x + 1$',
          '$\\frac{x + 2}{x + 1}$',
        ],
        correct: 1,
        explanation:
          'Factor: $x^2 - 1 = (x - 1)(x + 1)$ and $x^2 + 4x + 4 = (x + 2)^2$.\nThe product is $\\frac{(x + 2)(x - 1)(x + 1)}{(x - 1)(x + 2)(x + 2)}$. Cancel $x - 1$ and one factor of $x + 2$: $\\frac{x + 1}{x + 2}$.\n"$\\frac{x - 1}{x + 2}$" cancels $x + 1$ instead of $x - 1$. "$x + 1$" cancels both factors of $x + 2$ in the denominator, though only one appears in the numerator. "$\\frac{x + 2}{x + 1}$" is the reciprocal of the answer.',
        hint: 'Factor every numerator and denominator before canceling.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'The $x - 1$ in the first denominator cancels with the $x - 1$ from $x^2 - 1$, leaving $x + 1$ on top.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'The denominator has $(x + 2)^2$, two factors, but the numerator has only one $x + 2$. One remains in the denominator.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You flipped the result. After canceling, $x + 1$ is in the numerator and $x + 2$ is in the denominator.',
          },
        },
      },
      {
        id: 'q306',
        difficulty: 'MEDIUM',
        stem: 'The expression $(3x - 1)(2x + 5) - 6x^2$ is equivalent to $ax + b$, where $a$ and $b$ are constants. What is the value of $ab$?',
        spr: {
          value: -65,
          display: '-65',
        },
        explanation:
          'Expand: $(3x - 1)(2x + 5) = 6x^2 + 15x - 2x - 5 = 6x^2 + 13x - 5$.\nSubtract $6x^2$: $13x - 5$. So $a = 13$, $b = -5$ and $ab = -65$.\nAnswering $-85$ uses $15x + 2x = 17x$. Answering 65 loses the sign of $b$.',
        hint: 'Expand the product first. The $x^2$ terms will cancel.',
        sprTraps: [
          {
            value: -85,
            type: 'CALCULATION',
            why: '$-1 \\cdot 2x = -2x$, so the $x$ coefficient is $15 - 2 = 13$, not 17.',
          },
          {
            value: 65,
            type: 'CALCULATION',
            why: '$b = (-1)(5) = -5$, so $ab = 13 \\cdot (-5) = -65$.',
          },
          {
            value: 8,
            type: 'MISREAD',
            why: '8 is $a + b$. The question asks for the product $ab$.',
          },
        ],
      },
      {
        id: 'q307',
        difficulty: 'MEDIUM',
        stem: 'For $x > 0$, which expression is equivalent to $x^{\\frac{2}{3}} \\cdot x^{\\frac{1}{6}}$?',
        choices: ['$\\sqrt[6]{x^5}$', '$\\sqrt[5]{x^6}$', '$\\sqrt[9]{x}$', '$\\sqrt[9]{x^3}$'],
        correct: 0,
        explanation:
          'Multiplying powers of the same base adds exponents: $\\frac{2}{3} + \\frac{1}{6} = \\frac{4}{6} + \\frac{1}{6} = \\frac{5}{6}$.\n$x^{\\frac{5}{6}} = \\sqrt[6]{x^5}$: the denominator is the index of the root.\n"$\\sqrt[5]{x^6}$" flips the fraction. "$\\sqrt[9]{x}$" multiplies the exponents to get $\\frac{1}{9}$. "$\\sqrt[9]{x^3}$" adds numerators and denominators separately, $\\frac{2 + 1}{3 + 6}$.',
        hint: 'Add the exponents with a common denominator, then convert to a radical.',
        traps: {
          '1': {
            type: 'CONCEPT',
            why: 'In $x^{\\frac{m}{n}} = \\sqrt[n]{x^m}$ the denominator is the root index. $x^{\\frac{5}{6}}$ is a sixth root.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'When you multiply powers, you add exponents. Multiplying $\\frac{2}{3} \\cdot \\frac{1}{6}$ is the rule for a power of a power.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'Fractions are added with a common denominator: $\\frac{4}{6} + \\frac{1}{6} = \\frac{5}{6}$, not $\\frac{3}{9}$.',
          },
        },
      },
      {
        id: 'q308',
        difficulty: 'MEDIUM',
        stem: 'Which expression is equivalent to $(x - 3)(x + 3) - (x - 3)^2$?',
        choices: ['$-18$', '$-6x$', '$6x - 18$', '$6x$'],
        correct: 2,
        explanation:
          '$(x - 3)(x + 3) = x^2 - 9$ and $(x - 3)^2 = x^2 - 6x + 9$.\nSubtract: $x^2 - 9 - x^2 + 6x - 9 = 6x - 18$.\n"$-18$" writes $(x - 3)^2$ as $x^2 + 9$, losing the middle term. "$-6x$" subtracts only the $x^2$ and keeps the signs of $-6x + 9$. "$6x$" subtracts the 9 with the wrong sign.',
        hint: 'Expand each product separately, then subtract the entire second result.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: '$(x - 3)^2$ is $x^2 - 6x + 9$, not $x^2 + 9$. The middle term $-6x$ becomes $+6x$ after subtracting.',
          },
          '1': {
            type: 'CALCULATION',
            why: 'Subtracting $x^2 - 6x + 9$ changes every sign: $-x^2 + 6x - 9$. You changed only the first one.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'Subtracting $+9$ gives $-9$, and $-9 - 9 = -18$. The constants do not cancel.',
          },
        },
      },
      {
        id: 'q309',
        difficulty: 'MEDIUM',
        stem: 'The equation $(3x + 2)(x - k) = 3x^2 + bx - 10$ is true for all values of $x$, where $b$ and $k$ are constants. What is the value of $b$?',
        spr: {
          value: -13,
          display: '-13',
        },
        explanation:
          'Expand: $(3x + 2)(x - k) = 3x^2 - 3kx + 2x - 2k = 3x^2 + (2 - 3k)x - 2k$.\nMatch constants: $-2k = -10$, so $k = 5$.\nThen $b = 2 - 3(5) = -13$.\nAnswering $-17$ uses $-3k - 2$. Answering 5 gives $k$, not $b$.',
        hint: 'Use the constant terms to find $k$ first.',
        sprTraps: [
          {
            value: -17,
            type: 'CALCULATION',
            why: 'The $x$ terms are $-3kx$ and $+2x$, so $b = 2 - 3k = -13$. You subtracted the 2.',
          },
          {
            value: 5,
            type: 'MISREAD',
            why: '5 is $k$. Use it to find the $x$ coefficient $b = 2 - 3k$.',
          },
          {
            value: 13,
            type: 'CALCULATION',
            why: '$b = 2 - 15 = -13$. The sign is negative because $-3kx$ is larger than $2x$.',
          },
        ],
      },
      {
        id: 'q310',
        difficulty: 'HARD',
        stem: 'For real numbers $x$ and $y$, $(x + y)^2 = 50$ and $xy = 7$. What is the value of $(x - y)^2$?',
        choices: ['$22$', '$36$', '$43$', '$64$'],
        correct: 0,
        explanation:
          'Expand both squares: $(x + y)^2 = x^2 + 2xy + y^2$ and $(x - y)^2 = x^2 - 2xy + y^2$.\nThey differ by $4xy$: $(x - y)^2 = (x + y)^2 - 4xy = 50 - 28 = 22$.\n"$36$" subtracts $2xy$ once, which gives $x^2 + y^2$. "$43$" subtracts $xy$ once. "$64$" adds $2xy$ instead of subtracting.',
        hint: 'Write both $(x + y)^2$ and $(x - y)^2$ in expanded form and compare them.',
        traps: {
          '1': {
            type: 'TRAP',
            why: '$50 - 14 = 36$ is $x^2 + y^2$. To reach $(x - y)^2$ you subtract another $2xy$.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'The two squares differ by $4xy$, not $xy$: $+2xy$ in one and $-2xy$ in the other.',
          },
          '3': {
            type: 'CALCULATION',
            why: '$(x - y)^2$ has $-2xy$, so it is smaller than $(x + y)^2$. You added 14.',
          },
        },
      },
      {
        id: 'q311',
        difficulty: 'HARD',
        stem: 'If $2^{3x} = 5$, what is the value of $8^{x + 1}$?',
        spr: {
          value: 40,
          display: '40',
        },
        explanation:
          'Write 8 as $2^3$: $8^{x + 1} = 8^x \\cdot 8^1 = (2^3)^x \\cdot 8 = 2^{3x} \\cdot 8$.\nSubstitute $2^{3x} = 5$: $8^{x + 1} = 5 \\cdot 8 = 40$.\nAnswering 6 adds 1 to 5, treating the $+1$ in the exponent as adding 1 to the value. Answering 13 adds 8 instead of multiplying. Answering 10 rewrites $8^{x + 1}$ as $2^{3x + 1}$.',
        hint: 'Notice that $8^x$ and $2^{3x}$ are the same thing.',
        sprTraps: [
          {
            value: 6,
            type: 'CONCEPT',
            why: 'Adding 1 to the exponent multiplies by the base: $8^{x + 1} = 8^x \\cdot 8$. It does not add 1.',
          },
          {
            value: 13,
            type: 'CONCEPT',
            why: '$8^{x + 1} = 8^x \\cdot 8^1$, a product. Exponents add when powers multiply, not when values add.',
          },
          {
            value: 10,
            type: 'CALCULATION',
            why: '$8^{x + 1} = 2^{3(x + 1)} = 2^{3x + 3}$, not $2^{3x + 1}$. The 3 multiplies the 1 too, so multiply 5 by $2^3 = 8$, not by 2.',
          },
        ],
      },
      {
        id: 'q312',
        difficulty: 'HARD',
        stem: 'The equation $x^3 + ax^2 + bx - 12 = (x - 2)(x^2 + 5x + c)$ is true for all values of $x$, where $a$, $b$ and $c$ are constants. What is the value of $b$?',
        choices: ['$-16$', '$-4$', '$6$', '$16$'],
        correct: 1,
        explanation:
          'Expand the right side: $x^3 + 5x^2 + cx - 2x^2 - 10x - 2c = x^3 + 3x^2 + (c - 10)x - 2c$.\nMatch constants: $-2c = -12$, so $c = 6$. Then $b = c - 10 = -4$ (and $a = 3$).\n"$6$" is the value of $c$. "$16$" uses $c + 10$, treating $-2 \\cdot 5x$ as $+10x$. "$-16$" uses $-c - 10$.',
        hint: 'Find $c$ from the constant terms, then collect the $x$ terms.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'The $x$ terms are $cx$ (from $x \\cdot c$) and $-10x$. With $c = 6$ that is $6 - 10 = -4$.',
          },
          '2': {
            type: 'MISREAD',
            why: '6 is $c$. The question asks for $b$, the coefficient of $x$ on the left.',
          },
          '3': {
            type: 'CALCULATION',
            why: '$-2 \\cdot 5x = -10x$, so the $x$ coefficient is $c - 10$, not $c + 10$.',
          },
        },
      },
      {
        id: 'q313',
        difficulty: 'HARD',
        stem: 'Which expression is equivalent to $\\left(\\frac{1}{27}\\right)^{-\\frac{x}{3}}$?',
        choices: ['$3^{-x}$', '$3^{x}$', '$9^{x}$', '$27^{-\\frac{x}{3}}$'],
        correct: 1,
        explanation:
          'Write $\\frac{1}{27}$ as a power of 3: $\\frac{1}{27} = 3^{-3}$.\nThen $\\left(3^{-3}\\right)^{-\\frac{x}{3}} = 3^{(-3)\\left(-\\frac{x}{3}\\right)} = 3^{x}$.\n"$3^{-x}$" loses one of the two negative signs. "$9^{x}$" divides the base 27 by 3. "$27^{-\\frac{x}{3}}$" drops the reciprocal; it equals $3^{-x}$.',
        hint: 'Rewrite the base as 3 to some power. Count the negative signs.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'There are two negatives: $3^{-3}$ and the exponent $-\\frac{x}{3}$. Their product is positive.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'The exponent cannot be split into the base like that. $\\frac{1}{27} = 3^{-3}$, and $(-3)\\left(-\\frac{x}{3}\\right) = x$.',
          },
          '3': {
            type: 'CONCEPT',
            why: '$\\frac{1}{27}$ is not 27. Flipping the base changes the sign of the exponent: $27^{-\\frac{x}{3}} = 3^{-x}$.',
          },
        },
      },
      {
        id: 'q314',
        difficulty: 'HARD',
        stem: 'For $x \\ne 0$ and $x \\ne -2$, which expression is equivalent to $\\frac{1 - \\frac{4}{x^2}}{1 + \\frac{2}{x}}$?',
        choices: ['$\\frac{x + 2}{x}$', '$x - 2$', '$\\frac{x - 2}{x^2}$', '$\\frac{x - 2}{x}$'],
        correct: 3,
        explanation:
          'Write each part as one fraction: $1 - \\frac{4}{x^2} = \\frac{x^2 - 4}{x^2}$ and $1 + \\frac{2}{x} = \\frac{x + 2}{x}$.\nDivide by multiplying by the reciprocal: $\\frac{(x - 2)(x + 2)}{x^2} \\cdot \\frac{x}{x + 2} = \\frac{x - 2}{x}$.\n"$\\frac{x + 2}{x}$" cancels the wrong factor of $x^2 - 4$. "$x - 2$" cancels all of $x^2$ against the single $x$. "$\\frac{x - 2}{x^2}$" forgets to multiply by the $x$ from the reciprocal.',
        hint: 'Multiply the top and bottom of the big fraction by $x^2$.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: '$x^2 - 4 = (x - 2)(x + 2)$, and $x + 2$ cancels with the denominator. What is left is $x - 2$, not $x + 2$.',
          },
          '1': {
            type: 'CALCULATION',
            why: '$\\frac{x}{x^2} = \\frac{1}{x}$, so one factor of $x$ stays in the denominator.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'Dividing by $\\frac{x + 2}{x}$ means multiplying by $\\frac{x}{x + 2}$. That $x$ cancels one of the two in $x^2$.',
          },
        },
      },
      {
        id: 'q315',
        difficulty: 'HARD',
        stem: 'If $3^a = 4$ and $3^b = 7$, what is the value of $3^{2a + b}$?',
        spr: {
          value: 112,
          display: '112',
        },
        explanation:
          'Use exponent rules: $3^{2a + b} = 3^{2a} \\cdot 3^b = (3^a)^2 \\cdot 3^b$.\nSubstitute: $4^2 \\cdot 7 = 16 \\cdot 7 = 112$.\nAnswering 15 computes $2(4) + 7$, treating the exponent rules as if they acted on the values directly. Answering 56 uses $2 \\cdot 4$ instead of $4^2$.',
        hint: 'Split $3^{2a + b}$ into a product of powers you know.',
        sprTraps: [
          {
            value: 15,
            type: 'CONCEPT',
            why: 'Adding exponents corresponds to multiplying powers: $3^{2a + b} = 3^{2a} \\cdot 3^b$, not $2 \\cdot 3^a + 3^b$.',
          },
          {
            value: 56,
            type: 'CALCULATION',
            why: '$3^{2a} = (3^a)^2 = 4^2 = 16$, not $2 \\cdot 4 = 8$.',
          },
          {
            value: 23,
            type: 'CONCEPT',
            why: 'You computed $4^2 + 7$. A sum of exponents gives a product of powers: $16 \\cdot 7$.',
          },
        ],
      },
      {
        id: 'q316',
        difficulty: 'HARD',
        stem: 'Which expression is equivalent to $4x^4 - 37x^2 + 9$?',
        choices: [
          '$(2x - 3)(2x + 3)(x - 1)(x + 1)$',
          '$(2x - 1)^2(x - 3)^2$',
          '$(4x^2 + 1)(x^2 + 9)$',
          '$(2x - 1)(2x + 1)(x - 3)(x + 3)$',
        ],
        correct: 3,
        explanation:
          'Let $u = x^2$: $4u^2 - 37u + 9$. You need two numbers with product $4 \\cdot 9 = 36$ and sum $-37$: $-36$ and $-1$.\nSo $4u^2 - 36u - u + 9 = 4u(u - 9) - (u - 9) = (4u - 1)(u - 9) = (4x^2 - 1)(x^2 - 9)$.\nEach factor is a difference of squares: $(2x - 1)(2x + 1)(x - 3)(x + 3)$.\n"$(2x - 3)(2x + 3)(x - 1)(x + 1)$" pairs the constants the other way; it equals $4x^4 - 13x^2 + 9$. "$(2x - 1)^2(x - 3)^2$" has odd-power terms. "$(4x^2 + 1)(x^2 + 9)$" gives $+37x^2$.',
        hint: 'Treat $x^2$ as a single variable and factor the quadratic you get.',
        traps: {
          '0': {
            type: 'METHOD',
            why: '$(4x^2 - 9)(x^2 - 1)$ has middle term $-4x^2 - 9x^2 = -13x^2$. You need $-37x^2$.',
          },
          '1': {
            type: 'CONCEPT',
            why: '$(2x - 1)^2(x - 3)^2$ produces $x^3$ and $x$ terms. A difference of squares splits into a minus and a plus factor.',
          },
          '2': {
            type: 'CALCULATION',
            why: '$(4x^2 + 1)(x^2 + 9) = 4x^4 + 37x^2 + 9$. The middle term must be negative, so both constants are negative.',
          },
        },
      },
    ],
    'nonlinear-equations-systems': [
      {
        id: 'q301',
        difficulty: 'EASY',
        stem: 'What are the solutions to $(2x - 5)(x + 4) = 0$?',
        choices: [
          '$-\\frac{5}{2}$ and $4$',
          '$5$ and $-4$',
          '$\\frac{2}{5}$ and $-4$',
          '$\\frac{5}{2}$ and $-4$',
        ],
        correct: 3,
        explanation:
          'A product is 0 when one of its factors is 0.\n$2x - 5 = 0$ gives $x = \\frac{5}{2}$, and $x + 4 = 0$ gives $x = -4$.\n"$-\\frac{5}{2}$ and $4$" flips both signs. "$5$ and $-4$" forgets to divide by 2. "$\\frac{2}{5}$ and $-4$" divides 2 by 5 instead of 5 by 2.',
        hint: 'Set each factor equal to 0 and solve.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: '$x + 4 = 0$ means $x = -4$, and $2x - 5 = 0$ means $x = +\\frac{5}{2}$. Your signs are reversed.',
          },
          '1': {
            type: 'CALCULATION',
            why: 'From $2x - 5 = 0$, $2x = 5$, so $x = \\frac{5}{2}$. You stopped before dividing by 2.',
          },
          '2': {
            type: 'CALCULATION',
            why: '$2x = 5$ gives $x = \\frac{5}{2}$. You divided the wrong way.',
          },
        },
      },
      {
        id: 'q302',
        difficulty: 'EASY',
        stem: 'What is the positive solution to $x^2 - 2x - 35 = 0$?',
        spr: {
          value: 7,
          display: '7',
        },
        explanation:
          'Find two numbers with product $-35$ and sum $-2$: $-7$ and $5$. So $(x - 7)(x + 5) = 0$.\nThe solutions are $x = 7$ and $x = -5$. The positive one is $7$.\nAnswering 5 reads the factor $x + 5$ as the solution $x = 5$.',
        hint: 'Factor the quadratic, then set each factor equal to 0.',
        sprTraps: [
          {
            value: 5,
            type: 'CALCULATION',
            why: 'The factor $x + 5$ gives $x = -5$, which is negative. Check: $25 - 10 - 35 \\ne 0$.',
          },
          {
            value: 35,
            type: 'MISREAD',
            why: '35 is the size of the constant term. Factor to find the actual solutions.',
          },
        ],
      },
      {
        id: 'q303',
        difficulty: 'EASY',
        stem: 'The graphs of $y = x^2 - 4x + 3$ and $y = 3$ are shown. What are the $x$-coordinates of the solutions to the system of these two equations?',
        choices: ['$1$ and $3$', '$2$ only', '$0$ and $4$', '$3$ only'],
        correct: 2,
        explanation:
          'The solutions are the intersection points. The line $y = 3$ meets the parabola at $(0, 3)$ and $(4, 3)$.\nAlgebraically: $x^2 - 4x + 3 = 3$ gives $x^2 - 4x = 0$, so $x(x - 4) = 0$ and $x = 0$ or $x = 4$.\n"$1$ and $3$" are the $x$-intercepts of the parabola, where $y = 0$. "$2$ only" is the vertex. "$3$ only" confuses the $y$-value of the line with an $x$-value.',
        hint: 'Where does the horizontal line cross the parabola?',
        traps: {
          '0': {
            type: 'MISREAD',
            why: '1 and 3 are where the parabola crosses the $x$-axis ($y = 0$). The line is at $y = 3$.',
          },
          '1': {
            type: 'MISREAD',
            why: '$x = 2$ is the vertex of the parabola, where $y = -1$. The line $y = 3$ does not pass through it.',
          },
          '3': {
            type: 'MISREAD',
            why: '3 is the $y$-value of the line. The question asks for the $x$-coordinates of the intersection points.',
          },
        },
        figure: {
          file: 'nonlinear-equations-systems-q303.svg',
          alt: 'An upward parabola y = x² − 4x + 3 with vertex (2, −1) and x-intercepts 1 and 3, and a dashed horizontal line y = 3. They meet at (0, 3) and (4, 3).',
        },
      },
      {
        id: 'q304',
        difficulty: 'EASY',
        stem: 'What value of $x$ satisfies $3^{2x} = 81$?',
        choices: ['$2$', '$4$', '$13.5$', '$27$'],
        correct: 0,
        explanation:
          'Write 81 as a power of 3: $81 = 3^4$. Then $3^{2x} = 3^4$, so $2x = 4$ and $x = 2$.\n"$4$" is the value of $2x$. "$27$" divides 81 by 3. "$13.5$" treats $3^{2x}$ as $3 \\cdot 2x = 6x$.',
        hint: 'Write 81 as a power of 3.',
        traps: {
          '1': {
            type: 'MISREAD',
            why: '4 is the exponent $2x$. Divide by 2 to find $x$.',
          },
          '2': {
            type: 'CONCEPT',
            why: '$3^{2x}$ is a power, not $3 \\cdot 2x$. Solving $6x = 81$ is the wrong equation.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'Dividing 81 by the base 3 does not solve an exponential equation. Match exponents: $3^{2x} = 3^4$.',
          },
        },
      },
      {
        id: 'q305',
        difficulty: 'EASY',
        stem: 'The graphs of the linear function $f$ and the exponential function $g$ are shown. Which ordered pair $(x, y)$ is a solution to the system $y = f(x)$ and $y = g(x)$?',
        choices: ['$(2, 4)$', '$(0, 1)$', '$(0, 2)$', '$(4, 2)$'],
        correct: 0,
        explanation:
          'A solution of the system lies on both graphs. The graphs cross at $(2, 4)$ (and at a second point with $x$ near $-1.7$).\nCheck: $f(x) = x + 2$ gives $f(2) = 4$, and $g(x) = 2^x$ gives $g(2) = 4$.\n"$(0, 1)$" is on $g$ only. "$(0, 2)$" is on $f$ only. "$(4, 2)$" switches the coordinates of the intersection.',
        hint: 'Look for a point where the two graphs meet.',
        traps: {
          '1': {
            type: 'MISREAD',
            why: '$(0, 1)$ is the $y$-intercept of the exponential graph. The line is at height 2 there.',
          },
          '2': {
            type: 'MISREAD',
            why: '$(0, 2)$ is the $y$-intercept of the line. The exponential graph is at height 1 there.',
          },
          '3': {
            type: 'MISREAD',
            why: 'Ordered pairs list $x$ first. The intersection is at $x = 2$, $y = 4$.',
          },
        },
        figure: {
          file: 'nonlinear-equations-systems-q305.svg',
          alt: 'A dashed line y = f(x) with slope 1 and y-intercept (0, 2), and an increasing exponential curve y = g(x) through (0, 1), (1, 2) and (2, 4). They cross at (2, 4) and at a point with x near −1.7.',
        },
      },
      {
        id: 'q306',
        difficulty: 'MEDIUM',
        stem: 'The system below has two solutions, $(x_1, y_1)$ and $(x_2, y_2)$.\n$$y = x^2 - 5$$\n$$y = 4x$$\nWhat is the value of $y_1 y_2$?',
        choices: ['$-80$', '$-5$', '$16$', '$20$'],
        correct: 0,
        explanation:
          'Set $x^2 - 5 = 4x$: $x^2 - 4x - 5 = 0$, so $(x - 5)(x + 1) = 0$ and $x = 5$ or $x = -1$.\nThen $y = 4x$ gives $y = 20$ and $y = -4$. The product is $20 \\cdot (-4) = -80$.\n"$-5$" is the product of the $x$-values. "$16$" is the sum of the $y$-values. "$20$" is just one $y$-value.',
        hint: 'Find both $x$-values, then use the simpler equation to find each $y$.',
        traps: {
          '1': {
            type: 'MISREAD',
            why: '$-5$ is $x_1 x_2$, the product of the $x$-values. Convert each to $y$ with $y = 4x$ first.',
          },
          '2': {
            type: 'MISREAD',
            why: '16 is $20 + (-4)$, the sum of the $y$-values. The question asks for the product.',
          },
          '3': {
            type: 'MISREAD',
            why: '20 is the $y$-value of one solution. Multiply it by the other $y$-value, $-4$.',
          },
        },
      },
      {
        id: 'q307',
        difficulty: 'MEDIUM',
        stem: 'The graph of the quadratic function $y = f(x)$ and the line $y = 3$ are shown. What is the sum of the solutions to $f(x) = 3$?',
        spr: {
          value: 4,
          display: '4',
        },
        explanation:
          'The solutions to $f(x) = 3$ are the $x$-coordinates of the points where the graph meets $y = 3$: $x = -2$ and $x = 6$.\nTheir sum is $-2 + 6 = 4$.\nShortcut: the two points are mirror images across the axis of symmetry $x = 2$, so their sum is $2 \\cdot 2 = 4$.\nAnswering 8 subtracts instead of adds. Answering 6 uses only one solution.',
        hint: 'Read the $x$-coordinates of the two points where the parabola reaches height 3.',
        sprTraps: [
          {
            value: 8,
            type: 'CALCULATION',
            why: '8 is the distance $6 - (-2)$. The sum is $6 + (-2) = 4$.',
          },
          {
            value: 6,
            type: 'MISREAD',
            why: '6 is only one of the solutions. The parabola also reaches $y = 3$ at $x = -2$.',
          },
          {
            value: 2,
            type: 'MISREAD',
            why: '2 is the $x$-coordinate of the vertex, halfway between the solutions. Their sum is twice that.',
          },
        ],
        figure: {
          file: 'nonlinear-equations-systems-q307.svg',
          alt: 'An upward parabola y = f(x) with vertex (2, −5) and a dashed horizontal line y = 3. The parabola meets the line at (−2, 3) and (6, 3).',
        },
      },
      {
        id: 'q308',
        difficulty: 'MEDIUM',
        stem: 'What are all solutions to $\\frac{x}{x + 2} - \\frac{1}{x - 2} = \\frac{8}{x^2 - 4}$?',
        choices: ['$-2$ and $5$', '$5$ only', '$-2$ only', '$2$ and $-5$'],
        correct: 1,
        explanation:
          'Multiply every term by $x^2 - 4 = (x + 2)(x - 2)$: $x(x - 2) - (x + 2) = 8$.\nSimplify: $x^2 - 3x - 10 = 0$, so $(x - 5)(x + 2) = 0$ and $x = 5$ or $x = -2$.\n$x = -2$ makes the denominators $x + 2$ and $x^2 - 4$ equal 0, so it is not allowed. The only solution is $x = 5$.\n"$-2$ and $5$" forgets to check the excluded values. "$-2$ only" keeps the excluded value and drops the valid one. "$2$ and $-5$" factors with the wrong signs.',
        hint: 'Clear the denominators, solve, and then check which values make a denominator 0.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: '$x = -2$ makes $x + 2 = 0$, so the original fractions are undefined there. It is extraneous.',
          },
          '2': {
            type: 'TRAP',
            why: '$-2$ is exactly the value that must be rejected. $x = 5$ works: $\\frac{5}{7} - \\frac{1}{3} = \\frac{8}{21}$.',
          },
          '3': {
            type: 'CALCULATION',
            why: '$x^2 - 3x - 10 = (x - 5)(x + 2)$, so the candidates are 5 and $-2$, not 2 and $-5$.',
          },
        },
      },
      {
        id: 'q309',
        difficulty: 'MEDIUM',
        stem: 'The solutions to $x^2 - 10x + c = 0$, where $c$ is a constant, are $5 + \\sqrt{3}$ and $5 - \\sqrt{3}$. What is the value of $c$?',
        choices: ['$3$', '$22$', '$25$', '$28$'],
        correct: 1,
        explanation:
          'For $x^2 + bx + c = 0$, the product of the solutions is $c$.\n$(5 + \\sqrt{3})(5 - \\sqrt{3}) = 25 - 3 = 22$, so $c = 22$.\nCheck with completing the square: $(x - 5)^2 = 3$ gives $x^2 - 10x + 25 - 3 = x^2 - 10x + 22$.\n"$28$" adds 3 instead of subtracting. "$3$" is the number under the root. "$25$" is $5^2$ alone.',
        hint: 'Multiply the two solutions, or work backward from $(x - 5)^2 = 3$.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: '3 comes from $(\\sqrt{3})^2$, but $c$ is the whole product of the solutions, $25 - 3$.',
          },
          '2': {
            type: 'CALCULATION',
            why: '$c = 25$ gives $(x - 5)^2 = 0$ with a single solution. The $\\pm\\sqrt{3}$ means 3 must be subtracted.',
          },
          '3': {
            type: 'CALCULATION',
            why: '$(5 + \\sqrt{3})(5 - \\sqrt{3}) = 25 - (\\sqrt{3})^2 = 25 - 3$. The cross terms cancel and 3 is subtracted.',
          },
        },
      },
      {
        id: 'q310',
        difficulty: 'MEDIUM',
        stem: 'For $x > 0$, what value of $x$ satisfies $x^{\\frac{3}{2}} = 27$?',
        spr: {
          value: 9,
          display: '9',
        },
        explanation:
          'Raise both sides to the power $\\frac{2}{3}$, which undoes the exponent $\\frac{3}{2}$: $x = 27^{\\frac{2}{3}}$.\n$27^{\\frac{2}{3}} = \\left(\\sqrt[3]{27}\\right)^2 = 3^2 = 9$. Check: $9^{\\frac{3}{2}} = (\\sqrt{9})^3 = 27$.\nAnswering 18 multiplies 27 by $\\frac{2}{3}$. Answering 3 takes the cube root but forgets to square.',
        hint: 'What power undoes the exponent $\\frac{3}{2}$?',
        sprTraps: [
          {
            value: 18,
            type: 'CONCEPT',
            why: 'To undo an exponent you raise to the reciprocal power. $27^{\\frac{2}{3}}$ is not $27 \\cdot \\frac{2}{3}$.',
          },
          {
            value: 3,
            type: 'CALCULATION',
            why: '$\\sqrt[3]{27} = 3$ is only part of $27^{\\frac{2}{3}}$. You still need to square it.',
          },
        ],
      },
      {
        id: 'q311',
        difficulty: 'HARD',
        stem: 'In the $xy$-plane, the line $y = mx$, where $m$ is a positive constant, intersects the parabola $y = x^2 + 9$ at exactly one point. What is that point?',
        choices: ['$(6, 45)$', '$(-3, 18)$', '$(3, 18)$', '$(3, 9)$'],
        correct: 2,
        explanation:
          'Set $x^2 + 9 = mx$: $x^2 - mx + 9 = 0$. Exactly one intersection means the discriminant is 0: $m^2 - 36 = 0$, so $m = 6$ (positive).\nThen $x^2 - 6x + 9 = (x - 3)^2 = 0$, so $x = 3$, and $y = 6(3) = 18$. The point is $(3, 18)$.\n"$(6, 45)$" uses $m = 6$ as the $x$-coordinate. "$(-3, 18)$" is where the line $y = -6x$ touches the parabola, but $m$ must be positive. "$(3, 9)$" stops at the constant 9 instead of evaluating $y$.',
        hint: 'Write the equation for the intersection and require the discriminant to be 0.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: '6 is the slope $m$, not the $x$-coordinate. The tangent point solves $(x - 3)^2 = 0$.',
          },
          '1': {
            type: 'TRAP',
            why: '$(-3, 18)$ is where $y = -6x$ touches the parabola. The slope must be positive, so $m = 6$ and $x = 3$.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'At $x = 3$, $y = 3^2 + 9 = 18$, not 9.',
          },
        },
      },
      {
        id: 'q312',
        difficulty: 'HARD',
        stem: 'The equation $x^2 - kx + 24 = 0$, where $k$ is a constant, has two integer solutions. What is the greatest possible value of $k$?',
        spr: {
          value: 25,
          display: '25',
        },
        explanation:
          'If the solutions are $p$ and $q$, then $(x - p)(x - q) = x^2 - (p + q)x + pq$, so $pq = 24$ and $k = p + q$.\nInteger pairs with product 24: $(1, 24)$, $(2, 12)$, $(3, 8)$, $(4, 6)$ and their negatives. The sums are 25, 14, 11, 10 (or their negatives).\nThe greatest possible value is $k = 1 + 24 = 25$.\nAnswering 10 picks the pair $4$ and $6$, which gives the least positive sum. Answering 24 confuses $k$ with the product.',
        hint: 'Write the quadratic in factored form. How are $k$ and 24 related to the two solutions?',
        sprTraps: [
          {
            value: 10,
            type: 'TRAP',
            why: '4 and 6 give $k = 10$, the smallest positive value. The pair 1 and 24 gives a larger sum.',
          },
          {
            value: 24,
            type: 'CONCEPT',
            why: '24 is the product of the solutions. $k$ is their sum, $p + q$.',
          },
          {
            value: 14,
            type: 'TRAP',
            why: '2 and 12 give 14, but 1 and 24 also multiply to 24 and give a greater sum.',
          },
        ],
      },
      {
        id: 'q313',
        difficulty: 'HARD',
        stem: 'The graph of the quadratic function $y = f(x)$ is shown. For which values of the constant $k$ does the system $y = f(x)$ and $y = x + k$ have no real solutions?',
        choices: ['$k > -\\frac{9}{4}$', '$k > \\frac{9}{4}$', '$k < -1$', '$k < -\\frac{9}{4}$'],
        correct: 3,
        explanation:
          'The parabola has $x$-intercepts 0 and 2 and passes through $(3, 3)$, so $f(x) = ax(x - 2)$ with $3a = 3$: $f(x) = x^2 - 2x$.\nSet $x^2 - 2x = x + k$: $x^2 - 3x - k = 0$. No real solutions means the discriminant is negative: $9 + 4k < 0$, so $k < -\\frac{9}{4}$.\n"$k > -\\frac{9}{4}$" gives two intersections. "$k > \\frac{9}{4}$" drops the sign of $-k$ in the discriminant. "$k < -1$" uses the vertex height; a line with slope 1 is not tangent at the vertex.',
        hint: 'Find the equation of $f$ from the graph, then think about the discriminant of the combined equation.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'For larger $k$ the line is higher and cuts through the parabola twice. No solution happens when the line is low enough.',
          },
          '1': {
            type: 'CALCULATION',
            why: 'The discriminant of $x^2 - 3x - k$ is $9 - 4(1)(-k) = 9 + 4k$. You used $9 - 4k$.',
          },
          '2': {
            type: 'CONCEPT',
            why: '$-1$ is the minimum of $f$. Only a horizontal line is tangent at the vertex; this line has slope 1.',
          },
        },
        figure: {
          file: 'nonlinear-equations-systems-q313.svg',
          alt: 'An upward parabola y = f(x) with vertex (1, −1), crossing the x-axis at (0, 0) and (2, 0), and passing through (3, 3).',
        },
      },
      {
        id: 'q314',
        difficulty: 'HARD',
        stem: 'What are all solutions to $|x - 3| = 2x + 6$?',
        choices: ['$-1$ only', '$-9$ and $-1$', '$-9$ only', '$1$ only'],
        correct: 0,
        explanation:
          'Case 1: $x - 3 = 2x + 6$ gives $x = -9$. Check: $|-12| = 12$, but $2(-9) + 6 = -12$. Since an absolute value cannot equal a negative number, $-9$ fails.\nCase 2: $x - 3 = -(2x + 6)$ gives $3x = -3$, so $x = -1$. Check: $|-4| = 4$ and $2(-1) + 6 = 4$. It works.\nSo the only solution is $x = -1$.\n"$-9$ and $-1$" skips the check. "$-9$ only" keeps the extraneous value and drops the real one. "$1$ only" makes a sign error in Case 2.',
        hint: 'Solve both cases, then check each answer. The right side must not be negative.',
        traps: {
          '1': {
            type: 'CONCEPT',
            why: '$x = -9$ makes the right side $-12$, but $|x - 3|$ can never be negative. Always check absolute value solutions.',
          },
          '2': {
            type: 'TRAP',
            why: '$x = -9$ is the candidate that fails. $x = -1$ gives $|-4| = 4 = 2(-1) + 6$, so it works.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'From $x - 3 = -2x - 6$, add $2x$ and 3: $3x = -3$, so $x = -1$. Check: $|1 - 3| = 2 \\ne 8$.',
          },
        },
      },
      {
        id: 'q315',
        difficulty: 'HARD',
        stem: 'The ordered pair $(x, y)$ satisfies the system below.\n$$4^x = 8^{y + 1}$$\n$$x - y = 4$$\nWhat is the value of $y$?',
        choices: ['$-5$', '$5$', '$7$', '$9$'],
        correct: 1,
        explanation:
          'Write both bases as powers of 2: $4^x = 2^{2x}$ and $8^{y + 1} = 2^{3(y + 1)} = 2^{3y + 3}$. So $2x = 3y + 3$.\nSubstitute $x = y + 4$: $2(y + 4) = 3y + 3$, so $2y + 8 = 3y + 3$ and $y = 5$. Then $x = 9$.\nCheck: $4^9 = 2^{18}$ and $8^6 = 2^{18}$.\n"$7$" writes $3(y + 1)$ as $3y + 1$. "$9$" is the value of $x$. "$-5$" makes a sign error when solving $2y + 8 = 3y + 3$.',
        hint: 'Rewrite the first equation as an equation about exponents of 2.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'From $2y + 8 = 3y + 3$, subtract $2y$ and 3: $5 = y$. The result is positive.',
          },
          '2': {
            type: 'CALCULATION',
            why: '$(2^3)^{y + 1} = 2^{3y + 3}$. The 3 multiplies both terms; you wrote $3y + 1$.',
          },
          '3': {
            type: 'MISREAD',
            why: '9 is the value of $x$. The question asks for $y = x - 4$.',
          },
        },
      },
      {
        id: 'q316',
        difficulty: 'HARD',
        stem: 'What is the sum of all solutions to the equation $\\sqrt{3x + 1} + 3 = x$?',
        spr: {
          value: 8,
          display: '8',
        },
        explanation:
          'Isolate the root: $\\sqrt{3x + 1} = x - 3$. Square: $3x + 1 = x^2 - 6x + 9$, so $x^2 - 9x + 8 = 0$ and $(x - 1)(x - 8) = 0$.\nCheck $x = 8$: $\\sqrt{25} + 3 = 8$. It works.\nCheck $x = 1$: $\\sqrt{4} + 3 = 5 \\ne 1$. It is extraneous.\nThe only solution is 8, so the sum is $8$. Answering 9 adds both candidates without checking.',
        hint: 'Isolate the square root before squaring, and check every candidate in the original equation.',
        sprTraps: [
          {
            value: 9,
            type: 'CONCEPT',
            why: 'Squaring created the extra candidate $x = 1$, which gives $5 \\ne 1$. Only 8 is a solution.',
          },
          {
            value: 1,
            type: 'CALCULATION',
            why: '$x = 1$ fails: $\\sqrt{4} + 3 = 5$, not 1. The valid solution is 8.',
          },
        ],
      },
      {
        id: 'q317',
        difficulty: 'MEDIUM',
        stem: 'The graphs of a parabola and a line are shown in the $xy$-plane. The parabola has vertex $(0, 4)$, and the two graphs intersect at $(-1, 3)$ and $(2, 0)$. Which system of equations is represented by the graphs?',
        choices: [
          '$y = x^2 - 4$ and $y = -x + 2$',
          '$y = -x^2 + 4$ and $y = -x + 2$',
          '$y = -x^2 + 4$ and $y = x + 2$',
          '$y = -(x - 2)^2$ and $y = -x + 2$',
        ],
        correct: 1,
        explanation:
          'The parabola opens downward with vertex $(0, 4)$, so $y = ax^2 + 4$ with $a < 0$. The point $(2, 0)$ gives $4a + 4 = 0$, so $a = -1$: $y = -x^2 + 4$.\nThe line passes through $(-1, 3)$ and $(2, 0)$: slope $\\frac{0 - 3}{2 - (-1)} = -1$, and $y = -x + 2$.\nCheck: $-(-1)^2 + 4 = 3$ and $-(-1) + 2 = 3$.\n"$y = x^2 - 4$" opens upward with vertex $(0, -4)$. "$y = x + 2$" has the wrong slope; it misses $(2, 0)$. "$y = -(x - 2)^2$" has its vertex at $(2, 0)$.',
        hint: 'Use the vertex to write the parabola, and the two intersection points to write the line.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: '$y = x^2 - 4$ opens upward and has vertex $(0, -4)$. The parabola shown opens downward from $(0, 4)$.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'The line falls from $(-1, 3)$ to $(2, 0)$, so its slope is $-1$. $y = x + 2$ gives $y = 4$ at $x = 2$.',
          },
          '3': {
            type: 'MISREAD',
            why: '$(2, 0)$ is an intersection point, not the vertex. $y = -(x - 2)^2$ has its highest point at $(2, 0)$.',
          },
        },
        figure: {
          file: 'nonlinear-equations-systems-q317.svg',
          alt: 'A downward parabola with vertex (0, 4) and x-intercepts (−2, 0) and (2, 0), and a dashed line with slope −1 through (0, 2). They intersect at (−1, 3) and (2, 0).',
        },
      },
    ],
    'nonlinear-functions': [
      {
        id: 'q301',
        difficulty: 'EASY',
        stem: 'Which equation has a graph in the $xy$-plane that is a parabola opening downward with vertex $(3, 1)$?',
        choices: [
          '$y = -(x - 3)^2 + 1$',
          '$y = (x - 3)^2 + 1$',
          '$y = -(x + 3)^2 + 1$',
          '$y = -(x - 1)^2 + 3$',
        ],
        correct: 0,
        explanation:
          '$y = a(x - h)^2 + k$ has vertex $(h, k)$ and opens downward when $a < 0$.\nWith $h = 3$, $k = 1$ and $a = -1$: $y = -(x - 3)^2 + 1$.\n"$y = (x - 3)^2 + 1$" opens upward. "$y = -(x + 3)^2 + 1$" has vertex $(-3, 1)$. "$y = -(x - 1)^2 + 3$" swaps the coordinates.',
        hint: 'Match the vertex form $y = a(x - h)^2 + k$. Which sign of $a$ makes it open downward?',
        traps: {
          '1': {
            type: 'CONCEPT',
            why: 'A positive leading coefficient makes the parabola open upward. Downward needs a negative sign in front.',
          },
          '2': {
            type: 'CALCULATION',
            why: '$(x + 3)^2$ is 0 at $x = -3$, so the vertex would be $(-3, 1)$.',
          },
          '3': {
            type: 'MISREAD',
            why: 'This has vertex $(1, 3)$. The number inside the parentheses gives the $x$-coordinate.',
          },
        },
      },
      {
        id: 'q302',
        difficulty: 'EASY',
        stem: 'The graph of the quadratic function $y = f(x)$ is shown. What is the value of $f(4)$?',
        spr: {
          value: 3,
          display: '3',
        },
        explanation:
          '$f(4)$ is the $y$-value of the graph at $x = 4$. The graph passes through $(4, 3)$, so $f(4) = 3$.\n(The vertex is $(2, -1)$ and the graph passes through $(1, 0)$ and $(3, 0)$; in fact $f(x) = (x - 2)^2 - 1$, so $f(4) = 4 - 1 = 3$.)\nAnswering $-1$ gives the minimum value, the height at $x = 2$.',
        hint: 'Find $x = 4$ on the horizontal axis and go straight up to the graph.',
        sprTraps: [
          {
            value: -1,
            type: 'MISREAD',
            why: '$-1$ is the minimum, $f(2)$. Move to $x = 4$ and read the height there.',
          },
          {
            value: 0,
            type: 'MISREAD',
            why: 'The graph is at height 0 when $x = 1$ or $x = 3$. At $x = 4$ it is higher.',
          },
        ],
        figure: {
          file: 'nonlinear-functions-q302.svg',
          alt: 'An upward parabola y = f(x) with vertex (2, −1), crossing the x-axis at (1, 0) and (3, 0), and passing through (0, 3) and (4, 3).',
        },
      },
      {
        id: 'q303',
        difficulty: 'EASY',
        stem: 'The amount of a medication in a patient’s bloodstream, in milligrams, $t$ hours after a dose is $A(t) = 300(0.92)^t$. By what percent does the amount decrease each hour?',
        choices: ['92%', '0.92%', '8%', '0.08%'],
        correct: 2,
        explanation:
          'The factor 0.92 means 92% of the amount remains each hour.\nThe amount lost is $100\\% - 92\\% = 8\\%$ per hour.\n"92%" is the percent that remains, not the percent lost. "0.92%" and "0.08%" use the decimals as percents without converting.',
        hint: 'If 92% remains after each hour, what percent is gone?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: '0.92 means 92% of the medication remains each hour. The decrease is the part that is lost: 8%.',
          },
          '1': {
            type: 'CALCULATION',
            why: '0.92 as a percent is 92%, not 0.92%. And it describes what remains, not what is lost.',
          },
          '3': {
            type: 'CALCULATION',
            why: '$1 - 0.92 = 0.08$, which is 8%, not 0.08%. Multiply a decimal by 100 to get a percent.',
          },
        },
      },
      {
        id: 'q304',
        difficulty: 'EASY',
        stem: 'The graph of the polynomial function $y = f(x)$ is shown. How many distinct real zeros does $f$ have?',
        choices: ['$0$', '$1$', '$2$', '$3$'],
        correct: 2,
        explanation:
          'A zero is an $x$-value where $f(x) = 0$, a point where the graph meets the $x$-axis.\nThe graph crosses the $x$-axis at $x = -2$ and touches it at $x = 1$. That is 2 distinct zeros.\n"$3$" counts the zero at 1 twice because the graph turns there. "$1$" counts only the crossing. "$0$" ignores the touching point and the crossing.',
        hint: 'Count every point where the graph meets the $x$-axis, whether it crosses or only touches.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'The graph meets the $x$-axis at $(-2, 0)$ and at $(1, 0)$, so $f$ has zeros.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'Touching the $x$-axis at $x = 1$ still makes $f(1) = 0$. That counts as a zero.',
          },
          '3': {
            type: 'TRAP',
            why: 'The zero at $x = 1$ is a repeated zero, but it is still one distinct value. Distinct zeros: $-2$ and 1.',
          },
        },
        figure: {
          file: 'nonlinear-functions-q304.svg',
          alt: 'Graph of a cubic y = f(x) rising from the lower left, crossing the x-axis at (−2, 0), passing through (0, 2), and touching the x-axis at (1, 0) before rising to the right.',
        },
      },
      {
        id: 'q305',
        difficulty: 'EASY',
        stem: 'The function $g$ is defined by $g(x) = x^2 - 3$. Which expression is equivalent to $g(x + 1)$?',
        choices: ['$x^2 - 2$', '$x^2 + 2x - 2$', '$x^2 + 1 - 3$', '$x^2 + 2x - 3$'],
        correct: 1,
        explanation:
          'Replace $x$ with $x + 1$: $g(x + 1) = (x + 1)^2 - 3$.\nExpand: $x^2 + 2x + 1 - 3 = x^2 + 2x - 2$.\n"$x^2 - 2$" adds 1 to the output, computing $g(x) + 1$. "$x^2 + 1 - 3$" squares each term of $x + 1$ separately. "$x^2 + 2x - 3$" forgets the $+1$ from the square.',
        hint: 'Put $x + 1$ in parentheses wherever $x$ appears in $g$.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: '$x^2 - 2$ is $g(x) + 1$. $g(x + 1)$ changes the input, so you square $x + 1$.',
          },
          '2': {
            type: 'CONCEPT',
            why: '$(x + 1)^2 \\ne x^2 + 1$. The square has a middle term $2x$.',
          },
          '3': {
            type: 'CALCULATION',
            why: '$(x + 1)^2 = x^2 + 2x + 1$. You dropped the 1, so the constant should be $1 - 3 = -2$.',
          },
        },
      },
      {
        id: 'q306',
        difficulty: 'MEDIUM',
        stem: 'The graph of the quadratic function $y = f(x)$ is shown in the $xy$-plane. Which of the following defines $f$?',
        choices: [
          '$f(x) = (x + 3)^2 + 2$',
          '$f(x) = \\frac{1}{2}(x - 3)^2 + 2$',
          '$f(x) = 2(x + 3)^2 + 2$',
          '$f(x) = \\frac{1}{2}(x + 3)^2 + 2$',
        ],
        correct: 3,
        explanation:
          'The vertex is $(-3, 2)$, so $f(x) = a(x + 3)^2 + 2$.\nUse the point $(-1, 4)$: $a(2)^2 + 2 = 4$, so $4a = 2$ and $a = \\frac{1}{2}$.\n"$f(x) = (x + 3)^2 + 2$" gives $f(-1) = 6$. "$f(x) = 2(x + 3)^2 + 2$" gives $f(-1) = 10$. "$f(x) = \\frac{1}{2}(x - 3)^2 + 2$" has its vertex at $(3, 2)$.',
        hint: 'Write vertex form, then use another point on the graph to find $a$.',
        traps: {
          '0': {
            type: 'TRAP',
            why: 'The vertex is right, but with $a = 1$ the graph would pass through $(-1, 6)$. The graph passes through $(-1, 4)$.',
          },
          '1': {
            type: 'CALCULATION',
            why: '$(x - 3)^2$ puts the vertex at $x = 3$. The vertex is at $x = -3$, so the factor is $(x + 3)^2$.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'From $4a = 2$, $a = \\frac{1}{2}$, not 2. With $a = 2$, $f(-1) = 10$.',
          },
        },
        figure: {
          file: 'nonlinear-functions-q306.svg',
          alt: 'An upward parabola y = f(x) with vertex (−3, 2), passing through (−5, 4) and (−1, 4).',
        },
      },
      {
        id: 'q307',
        difficulty: 'MEDIUM',
        stem: 'A small rocket is launched from a hill. Its height above the ground, in meters, $t$ seconds after launch is $h(t) = -5t^2 + 30t + 35$. How many seconds after launch does the rocket reach its maximum height?',
        spr: {
          value: 3,
          display: '3',
        },
        explanation:
          'The maximum of $h(t) = at^2 + bt + c$ with $a < 0$ is at the vertex, $t = -\\frac{b}{2a} = -\\frac{30}{2(-5)} = 3$.\nSo the rocket is highest 3 seconds after launch. (Its height then is $h(3) = 80$ meters.)\nAnswering 80 gives the maximum height instead of the time. Answering 7 gives the time the rocket reaches the ground, when $h(t) = 0$.',
        hint: 'The highest point of a parabola is its vertex. What is the $t$-coordinate of the vertex?',
        sprTraps: [
          {
            value: 80,
            type: 'MISREAD',
            why: '80 meters is the maximum height, $h(3)$. The question asks when it happens.',
          },
          {
            value: 7,
            type: 'MISREAD',
            why: 'At $t = 7$, $h(t) = 0$: the rocket hits the ground. The vertex is halfway between the zeros $t = -1$ and $t = 7$, at $t = 3$.',
          },
          {
            value: 6,
            type: 'METHOD',
            why: 'You used $-\\frac{b}{a}$. The vertex formula is $-\\frac{b}{2a} = \\frac{30}{10} = 3$.',
          },
        ],
      },
      {
        id: 'q308',
        difficulty: 'MEDIUM',
        stem: 'The function $f$ satisfies $f(0) = 40$ and $f(x + 1) = 1.5f(x)$ for all values of $x$. What is the value of $f(3)$?',
        choices: ['$90$', '$100$', '$135$', '$180$'],
        correct: 2,
        explanation:
          'Each increase of 1 in $x$ multiplies the output by 1.5.\n$f(1) = 60$, $f(2) = 90$, $f(3) = 135$. Equivalently, $f(x) = 40(1.5)^x$ and $f(3) = 40(3.375) = 135$.\n"$100$" adds 20 each time, treating the change as linear. "$180$" multiplies 40 by $1.5 \\cdot 3$. "$90$" is $f(2)$.',
        hint: 'Apply the rule one step at a time: find $f(1)$, then $f(2)$, then $f(3)$.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: '90 is $f(2)$. Apply the rule once more to get $f(3)$.',
          },
          '1': {
            type: 'METHOD',
            why: 'The rule multiplies by 1.5 each step; it does not add the same amount. $f(2) = 90$, not 80.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'Three steps multiply by $1.5^3 = 3.375$, not by $1.5 \\cdot 3 = 4.5$.',
          },
        },
      },
      {
        id: 'q309',
        difficulty: 'MEDIUM',
        stem: 'The graphs of the quadratic functions $f$ and $g$ are shown. The graph of $g$ is a translation of the graph of $f$. Which equation defines $g$ in terms of $f$?',
        choices: [
          '$g(x) = f(x + 3) - 3$',
          '$g(x) = f(x - 3) - 3$',
          '$g(x) = f(x - 3) + 3$',
          '$g(x) = f(x + 3) + 3$',
        ],
        correct: 1,
        explanation:
          'The vertex of $f$ is $(-1, 1)$ and the vertex of $g$ is $(2, -2)$. So $g$ is $f$ moved 3 units right and 3 units down.\nMoving right 3 replaces $x$ with $x - 3$, and moving down 3 subtracts 3: $g(x) = f(x - 3) - 3$.\n"$f(x + 3) - 3$" moves left. "$f(x - 3) + 3$" moves up. "$f(x + 3) + 3$" moves left and up.',
        hint: 'Compare the two vertices. How far right or left, and how far up or down, did the graph move?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: '$f(x + 3)$ shifts the graph 3 units left. The vertex moved from $x = -1$ to $x = 2$, which is to the right.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'The vertex moved from height 1 to height $-2$, which is down 3. Adding 3 would move it up.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'This moves the graph left and up. The vertex of $g$ is to the right of and below the vertex of $f$.',
          },
        },
        figure: {
          file: 'nonlinear-functions-q309.svg',
          alt: 'Two parabolas of the same shape opening upward: y = f(x) with vertex (−1, 1), and a dashed y = g(x) with vertex (2, −2).',
        },
      },
      {
        id: 'q310',
        difficulty: 'MEDIUM',
        stem: 'The function $f$ is defined by $f(x) = x^2 - 6x + k$, where $k$ is a constant. The graph of $y = f(x)$ has exactly one $x$-intercept. What is the value of $k$?',
        choices: ['$-9$', '$3$', '$9$', '$36$'],
        correct: 2,
        explanation:
          'Exactly one $x$-intercept means the vertex is on the $x$-axis, so the discriminant is 0: $(-6)^2 - 4(1)(k) = 0$, so $k = 9$.\nCheck: $x^2 - 6x + 9 = (x - 3)^2$ touches the $x$-axis only at $x = 3$.\n"$36$" sets $k = b^2$ without the factor 4. "$3$" is the $x$-intercept, not $k$. "$-9$" makes a sign error.',
        hint: 'When does a parabola touch the $x$-axis exactly once?',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: '$36 - 4k = 0$ gives $k = +9$. With $k = -9$, the discriminant is 72 and there are two intercepts.',
          },
          '1': {
            type: 'MISREAD',
            why: '3 is where the graph touches the $x$-axis. The question asks for the constant $k$.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'The discriminant is $36 - 4k$. Setting it to 0 gives $k = 9$, not 36.',
          },
        },
      },
      {
        id: 'q311',
        difficulty: 'HARD',
        stem: 'The graph of $y = ax^2 + bx + c$, where $a$, $b$ and $c$ are constants, is shown. What is the value of $b$?',
        spr: {
          value: 12,
          display: '12',
        },
        explanation:
          'The vertex is $(3, 8)$, so $y = a(x - 3)^2 + 8$. The point $(1, 0)$ gives $4a + 8 = 0$, so $a = -2$.\nExpand: $-2(x^2 - 6x + 9) + 8 = -2x^2 + 12x - 10$. So $b = 12$.\n(Check with the vertex formula: $-\\frac{b}{2a} = -\\frac{12}{-4} = 3$.)\nAnswering $-12$ loses the sign when distributing $-2$. Answering 6 uses $a = -1$.',
        hint: 'Use the vertex and one intercept to find $a$, then expand.',
        sprTraps: [
          {
            value: -12,
            type: 'CALCULATION',
            why: '$-2 \\cdot (-6x) = +12x$. Distributing a negative over a negative term gives a positive term.',
          },
          {
            value: 6,
            type: 'METHOD',
            why: 'With $a = -1$ the parabola through $(1, 0)$ would have vertex height 4, not 8. Find $a$ from $4a + 8 = 0$.',
          },
          {
            value: -10,
            type: 'MISREAD',
            why: '$-10$ is $c$, the constant term. The question asks for $b$, the coefficient of $x$.',
          },
        ],
        figure: {
          file: 'nonlinear-functions-q311.svg',
          alt: 'A downward parabola with vertex (3, 8), crossing the x-axis at (1, 0) and (5, 0).',
        },
      },
      {
        id: 'q312',
        difficulty: 'HARD',
        stem: 'The function $f$ is defined by $f(x) = 2^x$, and $g(x) = f(x + 3)$. For all $x$, $g(x) = k \\cdot f(x)$, where $k$ is a constant. What is the value of $k$?',
        choices: ['$2$', '$3$', '$6$', '$8$'],
        correct: 3,
        explanation:
          '$g(x) = f(x + 3) = 2^{x + 3} = 2^x \\cdot 2^3 = 8 \\cdot 2^x = 8f(x)$.\nSo $k = 8$: shifting an exponential graph left by 3 multiplies every output by $2^3$.\n"$3$" assumes a horizontal shift by 3 means multiplying by 3. "$6$" multiplies the base by the shift. "$2$" is just the base.',
        hint: 'Use the rule $b^{m + n} = b^m \\cdot b^n$.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: '2 is the factor for a shift of 1. A shift of 3 multiplies by 2 three times.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'Adding 3 to the exponent multiplies by $2^3$, not by 3.',
          },
          '2': {
            type: 'CALCULATION',
            why: '$2^3 = 2 \\cdot 2 \\cdot 2 = 8$, not $2 \\cdot 3$.',
          },
        },
      },
      {
        id: 'q313',
        difficulty: 'HARD',
        stem: 'A bacteria colony grows exponentially. There are 1,500 bacteria 2 hours after an experiment begins and 6,000 bacteria 6 hours after it begins. How many bacteria were there when the experiment began?',
        choices: ['$375$', '$750$', '$1{,}500$', '$3{,}000$'],
        correct: 1,
        explanation:
          'From hour 2 to hour 6 (4 hours), the count is multiplied by $\\frac{6000}{1500} = 4$.\nEach 2-hour period multiplies it by a factor $r$ with $r^2 = 4$, so $r = 2$ every 2 hours.\nGoing back 2 hours from 1,500: $\\frac{1500}{2} = 750$.\n"$375$" uses the 4-hour factor 4 for a 2-hour step. "$1{,}500$" is the count at hour 2, not at the start. "$3{,}000$" multiplies by 2 instead of dividing when going back in time.',
        hint: 'Find the growth factor for 2 hours. Then work backward 2 hours from 1,500.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'The factor 4 covers 4 hours. For 2 hours the factor is $\\sqrt{4} = 2$, so divide 1,500 by 2.',
          },
          '2': {
            type: 'MISREAD',
            why: '1,500 is the count 2 hours after the start. The colony was smaller at time 0.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'Going back in time undoes growth, so divide by 2. Multiplying gives the count at hour 4.',
          },
        },
      },
      {
        id: 'q314',
        difficulty: 'HARD',
        stem: 'The value of a machine, in dollars, $t$ years after it was bought is $V(t) = 24{,}000(0.8)^{\\frac{t}{2}}$. Which statement is true?',
        choices: [
          'The value decreases by 20% every year.',
          'The value decreases by 10% every year.',
          'The value decreases by 40% every 2 years.',
          'The value decreases by 20% every 2 years.',
        ],
        correct: 3,
        explanation:
          'When $t$ increases by 2, the exponent $\\frac{t}{2}$ increases by 1, so the value is multiplied by 0.8 once.\nMultiplying by 0.8 is a decrease of 20%. So the value decreases by 20% every 2 years.\n"20% every year" ignores the $\\frac{t}{2}$. "10% every year" splits the 20% evenly, but $(0.9)^2 = 0.81 \\ne 0.8$. "40% every 2 years" doubles the 20%.',
        hint: 'How much must $t$ increase for the exponent $\\frac{t}{2}$ to increase by 1?',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'The exponent is $\\frac{t}{2}$, not $t$. After 1 year the value is multiplied by $0.8^{\\frac{1}{2}} \\approx 0.894$.',
          },
          '1': {
            type: 'METHOD',
            why: 'Percent decreases compound. Two 10% decreases give $(0.9)^2 = 0.81$, a 19% decrease, not 20%.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'Every 2 years the value is multiplied by 0.8 once, a 20% decrease. You doubled the percent.',
          },
        },
      },
      {
        id: 'q315',
        difficulty: 'HARD',
        stem: 'The functions $f$ and $g$ are defined by $f(x) = (x - 3)^2 + k$ and $g(x) = -(x - 3)^2 + 10$, where $k$ is a constant. In the $xy$-plane, the graphs of $y = f(x)$ and $y = g(x)$ intersect at exactly one point. What is the value of $k$?',
        spr: {
          value: 10,
          display: '10',
        },
        explanation:
          'Set $f(x) = g(x)$: $(x - 3)^2 + k = -(x - 3)^2 + 10$, so $2(x - 3)^2 = 10 - k$.\nThe left side is 0 at $x = 3$ and positive everywhere else. The equation has exactly one solution only when the right side is 0: $10 - k = 0$, so $k = 10$.\nThen both parabolas have vertex $(3, 10)$: one opens up and one opens down, and they touch only there.\nAnswering 5 divides 10 by 2 too early. Answering 0 makes the vertices $(3, 0)$ and $(3, 10)$, which gives two intersection points.',
        hint: 'Both graphs have the same axis of symmetry. Where must their vertices be for them to touch only once?',
        sprTraps: [
          {
            value: 5,
            type: 'CALCULATION',
            why: 'From $2(x - 3)^2 = 10 - k$, one solution needs $10 - k = 0$. Dividing by 2 does not change that $k = 10$.',
          },
          {
            value: 0,
            type: 'TRAP',
            why: 'With $k = 0$, $2(x - 3)^2 = 10$ has two solutions, $x = 3 \\pm \\sqrt{5}$. The graphs cross twice.',
          },
        ],
      },
      {
        id: 'q316',
        difficulty: 'HARD',
        stem: 'The graph of $y = f(x)$ is shown. The function $g$ is defined by $g(x) = -f(x) + 1$. What is the maximum value of $g(x)$?',
        choices: ['$-2$', '$-1$', '$2$', '$3$'],
        correct: 3,
        explanation:
          'The minimum value of $f(x)$ is $-2$, at the vertex $(-1, -2)$.\nMultiplying by $-1$ turns the minimum into a maximum: the greatest value of $-f(x)$ is $2$. Adding 1 gives a maximum of $g(x) = 3$, at $x = -1$.\n"$-1$" is the $x$-coordinate of the vertex. "$2$" forgets to add 1. "$-2$" is the minimum of $f$, not the maximum of $g$.',
        hint: 'Reflecting a graph across the $x$-axis turns its lowest point into a highest point.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: '$-2$ is the minimum of $f$. In $g$ the graph is flipped and raised, so its maximum is $-(-2) + 1$.',
          },
          '1': {
            type: 'MISREAD',
            why: '$-1$ is where the maximum occurs, the $x$-value. The maximum value is $g(-1) = -(-2) + 1 = 3$.',
          },
          '2': {
            type: 'CALCULATION',
            why: '$-f(-1) = 2$, but $g$ also adds 1. The maximum is $2 + 1 = 3$.',
          },
        },
        figure: {
          file: 'nonlinear-functions-q316.svg',
          alt: 'A V-shaped graph y = f(x) with its lowest point at (−1, −2), crossing the x-axis at (−3, 0) and (1, 0). Each side has slope 1 or −1.',
        },
      },
      {
        id: 'q317',
        difficulty: 'HARD',
        stem: 'The graph of the polynomial function $y = p(x)$ is shown, where $p(x) = a(x + 3)(x - 1)(x - 2)$ and $a$ is a constant. What is the value of $p(4)$?',
        spr: {
          value: 21,
          display: '21',
        },
        explanation:
          'The graph passes through $(0, 3)$, so $p(0) = a(3)(-1)(-2) = 6a = 3$, and $a = \\frac{1}{2}$.\nThen $p(4) = \\frac{1}{2}(7)(3)(2) = 21$.\nAnswering 42 uses $a = 1$. Answering 84 solves $6a = 3$ as $a = 2$.',
        hint: 'Use the $y$-intercept to find $a$.',
        sprTraps: [
          {
            value: 42,
            type: 'METHOD',
            why: 'With $a = 1$, $p(0)$ would be 6. The graph shows $p(0) = 3$, so $a = \\frac{1}{2}$.',
          },
          {
            value: 84,
            type: 'CALCULATION',
            why: '$6a = 3$ gives $a = \\frac{3}{6} = \\frac{1}{2}$, not 2.',
          },
        ],
        figure: {
          file: 'nonlinear-functions-q317.svg',
          alt: 'Graph of a cubic y = p(x) rising from the lower left, crossing the x-axis at (−3, 0), peaking near (−1.5, 6.6), passing through (0, 3), crossing at (1, 0), dipping slightly below the axis, and crossing at (2, 0).',
        },
      },
    ],
  },
};
