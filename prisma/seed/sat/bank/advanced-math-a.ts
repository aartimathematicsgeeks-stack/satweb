import type { SatBank } from '../types';

/** Extra advanced-math items (part a). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'advanced-math',
  items: {
    'equivalent-expressions': [
      {
        id: 'q101',
        difficulty: 'EASY',
        stem: 'Which expression is equivalent to $3(x^2 - 4x + 2) - 2(x^2 + x - 5)$?',
        choices: ['$x^2 - 11x + 1$', '$x^2 - 14x + 16$', '$x^2 - 14x - 4$', '$5x^2 - 10x - 4$'],
        correct: 1,
        explanation:
          'Distribute each factor: $3(x^2 - 4x + 2) = 3x^2 - 12x + 6$ and $-2(x^2 + x - 5) = -2x^2 - 2x + 10$.\nCombine like terms: $(3x^2 - 2x^2) + (-12x - 2x) + (6 + 10) = x^2 - 14x + 16$.\n"$x^2 - 11x + 1$" applies the $-2$ only to $x^2$ and leaves $+x - 5$ unchanged. "$x^2 - 14x - 4$" treats $-2 \\cdot (-5)$ as $-10$. "$5x^2 - 10x - 4$" adds the second expression instead of subtracting it.',
        hint: 'The $-2$ multiplies every term inside the second parentheses, including the constant.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'You multiplied only $x^2$ by $-2$. The $-2$ must also multiply $x$ and $-5$, giving $-2x + 10$.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'A negative times a negative is positive: $-2 \\cdot (-5) = +10$, so the constant is $6 + 10 = 16$.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'You added the two expressions. The minus sign in front of the 2 means you subtract the second expression.',
          },
        },
      },
      {
        id: 'q102',
        difficulty: 'EASY',
        stem: 'Which expression is equivalent to $x^2 - 3x - 28$?',
        choices: ['$(x + 7)(x - 4)$', '$(x - 14)(x + 2)$', '$(x - 7)(x + 4)$', '$(x - 7)(x - 4)$'],
        correct: 2,
        explanation:
          'Look for two numbers whose product is $-28$ and whose sum is $-3$: $-7$ and $4$ work, since $(-7)(4) = -28$ and $-7 + 4 = -3$.\nSo $x^2 - 3x - 28 = (x - 7)(x + 4)$. Check: $x^2 + 4x - 7x - 28 = x^2 - 3x - 28$.\n"$(x + 7)(x - 4)$" expands to $x^2 + 3x - 28$: right numbers, wrong signs. "$(x - 14)(x + 2)$" has the right product but its middle term is $-12x$. "$(x - 7)(x - 4)$" expands to $x^2 - 11x + 28$.',
        hint: 'Find two numbers that multiply to the constant term and add to the coefficient of $x$.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'The signs are switched. $(x + 7)(x - 4)$ expands to $x^2 + 3x - 28$, so its middle term is $+3x$, not $-3x$.',
          },
          '1': {
            type: 'METHOD',
            why: '$-14$ and $2$ multiply to $-28$, but they add to $-12$. Both the product and the sum have to match.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'Two negative factors give a positive constant: $(x - 7)(x - 4)$ ends in $+28$. You need one positive and one negative number.',
          },
        },
      },
      {
        id: 'q103',
        difficulty: 'MEDIUM',
        stem: 'The expression $(x + 7)^2 - (x - 7)^2$ is equivalent to $kx$, where $k$ is a constant. What is the value of $k$?',
        spr: {
          value: 28,
          display: '28',
        },
        explanation:
          'Expand each square: $(x + 7)^2 = x^2 + 14x + 49$ and $(x - 7)^2 = x^2 - 14x + 49$.\nSubtract: $(x^2 + 14x + 49) - (x^2 - 14x + 49) = 14x + 14x = 28x$, so $k = 28$.\nIf you write $(x + 7)^2$ as $x^2 + 49$, everything cancels and you get $0$, but each square has a middle term. If you subtract only one of the middle terms, you get $14$.',
        hint: 'Each square has a middle term. Write both out fully before subtracting.',
        sprTraps: [
          {
            value: 0,
            type: 'CONCEPT',
            why: 'Squaring a sum does not square each term. $(x + 7)^2$ has the middle term $14x$, and those middle terms do not cancel.',
          },
          {
            value: 14,
            type: 'CALCULATION',
            why: 'Subtracting $-14x$ adds $14x$. The result is $14x - (-14x) = 28x$, not $14x$.',
          },
        ],
      },
      {
        id: 'q104',
        difficulty: 'EASY',
        stem: 'For $x > 0$, which expression is equivalent to $\\sqrt[4]{x^3}$?',
        choices: ['$x^{\\frac{4}{3}}$', '$x^{12}$', '$x^{-1}$', '$x^{\\frac{3}{4}}$'],
        correct: 3,
        explanation:
          'A root is a fractional exponent: $\\sqrt[n]{x^m} = x^{\\frac{m}{n}}$. The power inside goes on top and the index of the root goes on the bottom.\nSo $\\sqrt[4]{x^3} = x^{\\frac{3}{4}}$.\n"$x^{\\frac{4}{3}}$" puts the index on top. "$x^{12}$" multiplies $3$ and $4$, and "$x^{-1}$" subtracts them; neither is how roots work.',
        hint: 'Which number in $\\sqrt[4]{x^3}$ tells you the power, and which tells you the root?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'You flipped the fraction. The power of $x$ (3) is the numerator and the index of the root (4) is the denominator.',
          },
          '1': {
            type: 'METHOD',
            why: 'Multiplying 3 and 4 is the rule for a power of a power. A fourth root divides the exponent by 4.',
          },
          '2': {
            type: 'METHOD',
            why: 'You subtracted the index from the power. The exponent is the quotient $\\frac{3}{4}$, not the difference.',
          },
        },
      },
      {
        id: 'q105',
        difficulty: 'EASY',
        stem: 'Which expression is equivalent to $12x^4 - 8x^3 + 4x^2$?',
        choices: [
          '$4x^2(3x^2 - 2x + 1)$',
          '$4x^2(3x^2 - 2x)$',
          '$4x^2(3x^2 + 2x + 1)$',
          '$4x^2(8x^2 - 4x)$',
        ],
        correct: 0,
        explanation:
          'The greatest common factor is $4x^2$. Divide each term by it: $12x^4 \\div 4x^2 = 3x^2$, $-8x^3 \\div 4x^2 = -2x$ and $4x^2 \\div 4x^2 = 1$.\nSo the expression equals $4x^2(3x^2 - 2x + 1)$.\n"$4x^2(3x^2 - 2x)$" drops the last term, but $4x^2 \\div 4x^2$ is $1$, not $0$. "$4x^2(3x^2 + 2x + 1)$" loses the minus sign. "$4x^2(8x^2 - 4x)$" subtracts 4 from each coefficient instead of dividing.',
        hint: 'Divide every term, including the last one, by the common factor.',
        traps: {
          '1': {
            type: 'CALCULATION',
            why: 'When a term equals the factor you pull out, 1 is left behind. Expanding $4x^2(3x^2 - 2x)$ gives only two terms.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'The sign of the middle term must stay: $-8x^3 \\div 4x^2 = -2x$.',
          },
          '3': {
            type: 'METHOD',
            why: 'Factoring divides each term by the common factor. You subtracted 4 from the coefficients instead.',
          },
        },
      },
      {
        id: 'q106',
        difficulty: 'MEDIUM',
        stem: 'For $x \\ne 4$ and $x \\ne -2$, which expression is equivalent to $\\frac{x^2 - 16}{x^2 - 2x - 8}$?',
        choices: [
          '$\\frac{8}{x + 4}$',
          '$\\frac{x - 4}{x + 2}$',
          '$\\frac{x + 4}{x - 2}$',
          '$\\frac{x + 4}{x + 2}$',
        ],
        correct: 3,
        explanation:
          'Factor the numerator as a difference of squares: $x^2 - 16 = (x - 4)(x + 4)$.\nFactor the denominator: $x^2 - 2x - 8 = (x - 4)(x + 2)$.\nCancel the common factor $x - 4$ (allowed because $x \\ne 4$): $\\frac{x + 4}{x + 2}$.\n"$\\frac{8}{x + 4}$" comes from canceling the $x^2$ terms, which is not allowed because they are terms, not factors. "$\\frac{x - 4}{x + 2}$" factors $x^2 - 16$ as $(x - 4)^2$. "$\\frac{x + 4}{x - 2}$" factors the denominator as $(x - 4)(x - 2)$, which has the wrong sign in the second factor.',
        hint: 'Factor the top and the bottom completely, then look for a factor they share.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'You canceled $x^2$ from the top and bottom. Only common factors cancel, not terms that are added or subtracted.',
          },
          '1': {
            type: 'CONCEPT',
            why: '$x^2 - 16$ is a difference of squares, $(x - 4)(x + 4)$, not $(x - 4)^2$, which would expand to $x^2 - 8x + 16$.',
          },
          '2': {
            type: 'CALCULATION',
            why: '$(x - 4)(x - 2)$ expands to $x^2 - 6x + 8$. The denominator is $x^2 - 2x - 8 = (x - 4)(x + 2)$.',
          },
        },
      },
      {
        id: 'q107',
        difficulty: 'MEDIUM',
        stem: 'For $x \\ne -3$ and $x \\ne 1$, which expression is equivalent to $\\frac{2}{x + 3} - \\frac{1}{x - 1}$?',
        choices: [
          '$\\frac{x - 5}{(x + 3)(x - 1)}$',
          '$\\frac{x + 1}{(x + 3)(x - 1)}$',
          '$\\frac{3x + 1}{(x + 3)(x - 1)}$',
          '$\\frac{1}{2x + 2}$',
        ],
        correct: 0,
        explanation:
          'Use the common denominator $(x + 3)(x - 1)$.\n$\\frac{2(x - 1)}{(x + 3)(x - 1)} - \\frac{x + 3}{(x + 3)(x - 1)} = \\frac{2x - 2 - x - 3}{(x + 3)(x - 1)} = \\frac{x - 5}{(x + 3)(x - 1)}$.\n"$\\frac{x + 1}{(x + 3)(x - 1)}$" subtracts only the $x$ of $x + 3$ and adds the 3. "$\\frac{3x + 1}{(x + 3)(x - 1)}$" adds the fractions. "$\\frac{1}{2x + 2}$" subtracts the numerators and adds the denominators, which is not how fractions combine.',
        hint: 'Rewrite both fractions over $(x + 3)(x - 1)$. Put the second numerator in parentheses before subtracting.',
        traps: {
          '1': {
            type: 'CALCULATION',
            why: 'The minus sign applies to all of $x + 3$: $2x - 2 - (x + 3) = x - 5$. You turned $-3$ into $+3$.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'This is the sum of the two fractions. The expression subtracts the second fraction.',
          },
          '3': {
            type: 'METHOD',
            why: 'Fractions are not combined by subtracting tops and adding bottoms. You need a common denominator first.',
          },
        },
      },
      {
        id: 'q108',
        difficulty: 'MEDIUM',
        stem: 'For nonzero $x$ and $y$, which expression is equivalent to $\\frac{(2x^3y^{-2})^3}{4x^2y}$?',
        choices: [
          '$\\frac{2x^7}{y^5}$',
          '$\\frac{2x^4}{y^7}$',
          '$\\frac{2x^7}{y^7}$',
          '$\\frac{3x^7}{2y^7}$',
        ],
        correct: 2,
        explanation:
          'Raise each factor to the third power: $(2x^3y^{-2})^3 = 2^3 x^{9} y^{-6} = 8x^9y^{-6}$.\nDivide: $\\frac{8}{4} = 2$, $\\frac{x^9}{x^2} = x^7$ and $\\frac{y^{-6}}{y} = y^{-7}$. So the expression is $2x^7y^{-7} = \\frac{2x^7}{y^7}$.\n"$\\frac{2x^7}{y^5}$" computes $-6 - 1$ as $-5$. "$\\frac{2x^4}{y^7}$" adds $3 + 3$ instead of multiplying $3 \\cdot 3$ for the power of $x$. "$\\frac{3x^7}{2y^7}$" multiplies the 2 by 3 instead of cubing it, so the coefficient becomes $\\frac{6}{4}$.',
        hint: 'A power of a power multiplies exponents. Dividing powers of the same base subtracts exponents.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'Dividing $y^{-6}$ by $y^1$ subtracts: $-6 - 1 = -7$. You got $-5$, which would come from adding 1.',
          },
          '1': {
            type: 'CONCEPT',
            why: '$(x^3)^3 = x^9$, because a power of a power multiplies exponents. You added them and got $x^6$.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'The coefficient is cubed too: $2^3 = 8$, and $\\frac{8}{4} = 2$. You multiplied 2 by 3 and got $\\frac{6}{4} = \\frac{3}{2}$.',
          },
        },
      },
      {
        id: 'q109',
        difficulty: 'MEDIUM',
        stem: 'Which expression is equivalent to $x^2 + 10x + 31$?',
        choices: ['$(x + 5)^2 - 6$', '$(x + 5)^2 + 6$', '$(x + 5)^2 + 31$', '$(x + 10)^2 - 69$'],
        correct: 1,
        explanation:
          'Complete the square. Half of 10 is 5, and $(x + 5)^2 = x^2 + 10x + 25$.\nSo $x^2 + 10x + 31 = (x^2 + 10x + 25) + 6 = (x + 5)^2 + 6$.\n"$(x + 5)^2 - 6$" computes $25 - 31$ instead of $31 - 25$. "$(x + 5)^2 + 31$" forgets that the square already contains $25$. "$(x + 10)^2 - 69$" uses the whole coefficient 10 instead of half of it; it is equivalent to $x^2 + 20x + 31$.',
        hint: 'What constant does $(x + 5)^2$ produce when you expand it? How far is 31 from that?',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: '$(x + 5)^2$ contributes 25, and you need 31 in total, so you add $31 - 25 = 6$. The sign is reversed.',
          },
          '2': {
            type: 'CONCEPT',
            why: '$(x + 5)^2$ already contains $+25$. Adding 31 more gives a constant of 56, not 31.',
          },
          '3': {
            type: 'METHOD',
            why: 'To complete the square you halve the coefficient of $x$. $(x + 10)^2$ has a middle term of $20x$.',
          },
        },
      },
      {
        id: 'q110',
        difficulty: 'MEDIUM',
        stem: 'The equation $(2x - 3)(x^2 + kx + 4) = 2x^3 + 7x^2 - 7x - 12$ is true for all values of $x$, where $k$ is a constant. What is the value of $k$?',
        spr: {
          value: 5,
          display: '5',
        },
        explanation:
          'Expand the left side: $2x \\cdot x^2 + 2x \\cdot kx + 2x \\cdot 4 - 3x^2 - 3kx - 12 = 2x^3 + (2k - 3)x^2 + (8 - 3k)x - 12$.\nMatch the $x^2$ coefficients: $2k - 3 = 7$, so $k = 5$.\nCheck with the $x$ coefficient: $8 - 3(5) = -7$. It matches.\nSetting $k$ equal to 7 matches coefficients before expanding. Writing $2k + 3 = 7$ gives 2, which drops the minus sign on $-3x^2$.',
        hint: 'Expand the left side and collect the $x^2$ terms. Two products contribute to them.',
        sprTraps: [
          {
            value: 7,
            type: 'METHOD',
            why: 'The $x^2$ coefficient on the left is not $k$. Both $2x \\cdot kx$ and $-3 \\cdot x^2$ contribute, so it is $2k - 3$.',
          },
          {
            value: 2,
            type: 'CALCULATION',
            why: 'The product $-3 \\cdot x^2$ is $-3x^2$, so the coefficient is $2k - 3$, not $2k + 3$.',
          },
        ],
      },
      {
        id: 'q111',
        difficulty: 'MEDIUM',
        stem: 'For $x > 0$, which expression is equivalent to $\\sqrt{50x^3}$?',
        choices: ['$25x\\sqrt{2x}$', '$5x\\sqrt{2x}$', '$5x\\sqrt{2}$', '$2x\\sqrt{5x}$'],
        correct: 1,
        explanation:
          'Split off the perfect squares: $50x^3 = 25 \\cdot x^2 \\cdot 2x$.\nSo $\\sqrt{50x^3} = \\sqrt{25}\\cdot\\sqrt{x^2}\\cdot\\sqrt{2x} = 5x\\sqrt{2x}$.\n"$25x\\sqrt{2x}$" takes 25 out of the root without taking its square root. "$5x\\sqrt{2}$" loses the leftover factor $x$ ($x^3 = x^2 \\cdot x$). "$2x\\sqrt{5x}$" pulls out the wrong factor of 50.',
        hint: 'Write $50x^3$ as a perfect square times what is left over.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'A factor leaves the square root as its square root: $\\sqrt{25} = 5$, not 25.',
          },
          '2': {
            type: 'CALCULATION',
            why: '$x^3 = x^2 \\cdot x$. Only $x^2$ comes out as $x$; one factor of $x$ stays under the root.',
          },
          '3': {
            type: 'METHOD',
            why: 'The perfect square inside 50 is 25, not 4. Squaring $2x\\sqrt{5x}$ gives $20x^3$.',
          },
        },
      },
      {
        id: 'q112',
        difficulty: 'HARD',
        stem: 'For $x \\ne 0$, $x \\ne \\frac{1}{2}$ and $x \\ne -\\frac{1}{2}$, which expression is equivalent to $\\frac{x^{-1} - 2}{x^{-2} - 4}$?',
        choices: [
          '$\\frac{1}{1 + 2x}$',
          '$\\frac{x}{1 - 2x}$',
          '$\\frac{x^2}{1 + 2x}$',
          '$\\frac{x}{1 + 2x}$',
        ],
        correct: 3,
        explanation:
          'Rewrite with positive exponents: $\\frac{\\frac{1}{x} - 2}{\\frac{1}{x^2} - 4} = \\frac{\\frac{1 - 2x}{x}}{\\frac{1 - 4x^2}{x^2}}$.\nMultiply by the reciprocal: $\\frac{1 - 2x}{x} \\cdot \\frac{x^2}{1 - 4x^2}$.\nFactor $1 - 4x^2 = (1 - 2x)(1 + 2x)$, cancel $1 - 2x$, and cancel one factor of $x$: the result is $\\frac{x}{1 + 2x}$.\nA faster view: the bottom is a difference of squares, $(x^{-1})^2 - 2^2 = (x^{-1} - 2)(x^{-1} + 2)$, so the expression is $\\frac{1}{x^{-1} + 2} = \\frac{x}{1 + 2x}$.\n"$\\frac{1}{1 + 2x}$" loses the factor $x$ left over from $\\frac{x^2}{x}$. "$\\frac{x}{1 - 2x}$" cancels the wrong factor of $1 - 4x^2$. "$\\frac{x^2}{1 + 2x}$" multiplies by $x^2$ but forgets to divide by the $x$ in the first denominator.',
        hint: 'Notice that $x^{-2} - 4$ is a difference of squares in terms of $x^{-1}$.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: '$\\frac{x^2}{x}$ leaves one factor of $x$ in the numerator. You canceled both.',
          },
          '1': {
            type: 'CALCULATION',
            why: '$1 - 4x^2 = (1 - 2x)(1 + 2x)$. The factor $1 - 2x$ cancels with the numerator, so $1 + 2x$ is what remains.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'The numerator $\\frac{1 - 2x}{x}$ still has $x$ in its denominator, so only one factor of $x^2$ survives.',
          },
        },
      },
      {
        id: 'q113',
        difficulty: 'HARD',
        stem: 'The equation $(ax + 3)(bx + 5) = 6x^2 + cx + 15$ is true for all values of $x$, where $a$, $b$ and $c$ are constants and $a + b = 5$. What is the greatest possible value of $c$?',
        spr: {
          value: 21,
          display: '21',
        },
        explanation:
          'Expand: $(ax + 3)(bx + 5) = abx^2 + (5a + 3b)x + 15$. So $ab = 6$ and $c = 5a + 3b$.\nWith $a + b = 5$ and $ab = 6$, $a$ and $b$ are the solutions of $t^2 - 5t + 6 = 0$, which are 2 and 3.\nIf $a = 2$ and $b = 3$: $c = 5(2) + 3(3) = 19$. If $a = 3$ and $b = 2$: $c = 5(3) + 3(2) = 21$.\nThe greatest possible value is $21$. Stopping at the first pairing you try gives 19, and $8$ comes from adding the constants $3 + 5$ instead of forming the cross products.',
        hint: 'First find which pairs $(a, b)$ are possible. Does the order matter for $c$?',
        sprTraps: [
          {
            value: 19,
            type: 'TRAP',
            why: '19 is a possible value of $c$, from $a = 2$ and $b = 3$. Swapping them gives $c = 21$, which is greater.',
          },
          {
            value: 8,
            type: 'METHOD',
            why: 'The $x$ coefficient comes from the cross products $5 \\cdot ax + 3 \\cdot bx$, not from adding the constants 3 and 5.',
          },
        ],
      },
      {
        id: 'q114',
        difficulty: 'HARD',
        stem: 'Which expression is equivalent to $\\frac{9^{x + 1}}{3^{x - 2}}$?',
        choices: ['$3^{x}$', '$27$', '$3^{x + 4}$', '$3^{3x}$'],
        correct: 2,
        explanation:
          'Write 9 as a power of 3: $9^{x + 1} = (3^2)^{x + 1} = 3^{2x + 2}$.\nDivide by subtracting exponents: $3^{(2x + 2) - (x - 2)} = 3^{2x + 2 - x + 2} = 3^{x + 4}$.\n"$3^{x}$" subtracts $x - 2$ as $x + 2$, losing the double negative. "$27$" subtracts the exponents while the bases are still 9 and 3, which is not allowed. "$3^{3x}$" adds the exponents instead of subtracting.',
        hint: 'Exponent rules only combine powers with the same base. Rewrite 9 first.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'Subtracting $x - 2$ means $-x + 2$. You wrote $-x - 2$, which cancels the $+2$ you needed.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'You subtracted exponents of different bases (9 and 3). Rewrite $9 = 3^2$ before combining.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'Dividing powers subtracts exponents. You added $2x + 2$ and $x - 2$.',
          },
        },
      },
      {
        id: 'q115',
        difficulty: 'HARD',
        stem: 'The polynomial $p(x) = 2x^3 - 5x^2 + kx - 6$, where $k$ is a constant, has $x - 2$ as a factor. What is the remainder when $p(x)$ is divided by $x + 1$?',
        choices: ['$-18$', '$-8$', '$-4$', '$5$'],
        correct: 0,
        explanation:
          'Since $x - 2$ is a factor, $p(2) = 0$: $2(8) - 5(4) + 2k - 6 = 0$, so $2k - 10 = 0$ and $k = 5$.\nThe remainder when dividing by $x + 1$ is $p(-1)$: $2(-1) - 5(1) + 5(-1) - 6 = -2 - 5 - 5 - 6 = -18$.\n"$-4$" is $p(1)$; dividing by $x + 1$ means evaluating at $x = -1$. "$-8$" uses $k = -5$ from a sign slip. "$5$" is the value of $k$, not the remainder.',
        hint: 'A factor $x - a$ means $p(a) = 0$. The remainder after dividing by $x - a$ is $p(a)$.',
        traps: {
          '1': {
            type: 'CALCULATION',
            why: 'From $2k - 10 = 0$, $k$ is $+5$. Using $k = -5$ changes the $kx$ term and gives $-8$.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'Dividing by $x + 1$ means you evaluate at $x = -1$, not at $x = 1$. $p(1) = -4$.',
          },
          '3': {
            type: 'MISREAD',
            why: '5 is the value of $k$. The question asks for the remainder after dividing by $x + 1$, which is $p(-1)$.',
          },
        },
      },
      {
        id: 'q116',
        difficulty: 'MEDIUM',
        stem: 'For $x \\ne -2$, which expression is equivalent to $\\frac{4x + 7}{x + 2}$?',
        choices: [
          '$4 - \\frac{1}{x + 2}$',
          '$4 + \\frac{1}{x + 2}$',
          '$4 + \\frac{15}{x + 2}$',
          '$4x + \\frac{7}{2}$',
        ],
        correct: 0,
        explanation:
          'Write the numerator in terms of $x + 2$: $4x + 7 = 4(x + 2) - 8 + 7 = 4(x + 2) - 1$.\nSo $\\frac{4x + 7}{x + 2} = \\frac{4(x + 2)}{x + 2} - \\frac{1}{x + 2} = 4 - \\frac{1}{x + 2}$.\n"$4 + \\frac{1}{x + 2}$" gets the remainder sign wrong: $7 - 8 = -1$. "$4 + \\frac{15}{x + 2}$" adds 8 instead of subtracting it. "$4x + \\frac{7}{2}$" divides the numerator by $x$ and by 2 separately, which is not allowed.',
        hint: 'How many groups of $x + 2$ fit in $4x + 7$, and what is left over?',
        traps: {
          '1': {
            type: 'CALCULATION',
            why: '$4(x + 2) = 4x + 8$, which is 1 more than $4x + 7$. The leftover is $-1$, not $+1$.',
          },
          '2': {
            type: 'CALCULATION',
            why: '$4x + 7 = 4(x + 2) - 1$. You added 8 to 7 instead of subtracting it.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'You can split a fraction over its numerator, never over its denominator. $\\frac{4x + 7}{x + 2}$ is not $\\frac{4x}{x} + \\frac{7}{2}$.',
          },
        },
      },
      {
        id: 'q117',
        difficulty: 'HARD',
        stem: 'If $x + \\frac{1}{x} = 5$, what is the value of $x^2 + \\frac{1}{x^2}$?',
        spr: {
          value: 23,
          display: '23',
        },
        explanation:
          'Square both sides: $\\left(x + \\frac{1}{x}\\right)^2 = 25$.\nExpand: $x^2 + 2 \\cdot x \\cdot \\frac{1}{x} + \\frac{1}{x^2} = x^2 + 2 + \\frac{1}{x^2}$.\nSo $x^2 + \\frac{1}{x^2} + 2 = 25$ and $x^2 + \\frac{1}{x^2} = 23$.\nAnswering 25 squares each term separately and drops the middle term. Answering 27 adds 2 instead of subtracting it.',
        hint: 'Square both sides of the given equation. What does the middle term of the square simplify to?',
        sprTraps: [
          {
            value: 25,
            type: 'CONCEPT',
            why: '$\\left(x + \\frac{1}{x}\\right)^2$ is not $x^2 + \\frac{1}{x^2}$. The middle term $2 \\cdot x \\cdot \\frac{1}{x} = 2$ must be removed.',
          },
          {
            value: 27,
            type: 'CALCULATION',
            why: 'The square equals $x^2 + \\frac{1}{x^2} + 2$, so you subtract 2 from 25, not add it.',
          },
        ],
      },
    ],
    'nonlinear-equations-systems': [
      {
        id: 'q101',
        difficulty: 'EASY',
        stem: 'What are the solutions to $3(x - 2)^2 = 48$?',
        choices: ['$6$ only', '$-2$ and $6$', '$-6$ and $2$', '$-14$ and $18$'],
        correct: 1,
        explanation:
          'Divide both sides by 3: $(x - 2)^2 = 16$.\nTake the square root, keeping both signs: $x - 2 = 4$ or $x - 2 = -4$, so $x = 6$ or $x = -2$.\n"$6$ only" forgets the negative square root. "$-6$ and $2$" solves $x + 2 = \\pm 4$. "$-14$ and $18$" skips the square root and treats $x - 2$ as $\\pm 16$.',
        hint: 'Isolate the squared expression, then remember that a square root has two signs.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: '$(-4)^2 = 16$ too, so $x - 2 = -4$ is also possible. That gives a second solution.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'You solved $x + 2 = \\pm 4$. The equation has $x - 2$, so you add 2 to each of $4$ and $-4$.',
          },
          '3': {
            type: 'METHOD',
            why: 'After dividing by 3, $(x - 2)^2 = 16$. You still have to take the square root: $x - 2 = \\pm 4$, not $\\pm 16$.',
          },
        },
      },
      {
        id: 'q102',
        difficulty: 'EASY',
        stem: 'What value of $x$ satisfies $2^{x + 3} = 64$?',
        spr: {
          value: 3,
          display: '3',
        },
        explanation:
          'Write 64 as a power of 2: $64 = 2^6$.\nThen $2^{x + 3} = 2^6$, so the exponents are equal: $x + 3 = 6$ and $x = 3$.\nAnswering 6 gives the exponent $x + 3$, not $x$. Answering 29 treats $2^{x + 3}$ as $2(x + 3)$.',
        hint: 'Rewrite 64 as a power of 2.',
        sprTraps: [
          {
            value: 6,
            type: 'MISREAD',
            why: '6 is the value of $x + 3$. Subtract 3 to get $x$.',
          },
          {
            value: 29,
            type: 'CONCEPT',
            why: '$2^{x + 3}$ is a power, not a product. You solved $2(x + 3) = 64$.',
          },
        ],
      },
      {
        id: 'q103',
        difficulty: 'EASY',
        stem: 'The graphs of the quadratic function $f$ and the linear function $g$ are shown. Which ordered pair $(x, y)$ is a solution to the system $y = f(x)$ and $y = g(x)$?',
        choices: ['$(0, 3)$', '$(1, 4)$', '$(-1, 0)$', '$(3, 0)$'],
        correct: 3,
        explanation:
          'A solution to the system is a point on both graphs, so it is an intersection point. The graphs cross at $(3, 0)$ and at $(-2, -5)$.\nOf the choices, only $(3, 0)$ is an intersection point.\n"$(0, 3)$" is the $y$-intercept of the parabola, which is not on the line. "$(1, 4)$" is the vertex of the parabola. "$(-1, 0)$" is an $x$-intercept of the parabola only; the line is at $y = -4$ there.',
        hint: 'Which points lie on both graphs at once?',
        traps: {
          '0': {
            type: 'MISREAD',
            why: '$(0, 3)$ is where the parabola crosses the $y$-axis. The line crosses the $y$-axis at $(0, -3)$, so it is not on both graphs.',
          },
          '1': {
            type: 'TRAP',
            why: '$(1, 4)$ is the vertex of the parabola, but the line does not pass through it.',
          },
          '2': {
            type: 'MISREAD',
            why: '$(-1, 0)$ is on the parabola only. A solution of the system must lie on the line too.',
          },
        },
        figure: {
          file: 'nonlinear-equations-systems-q103.svg',
          alt: 'A downward parabola y = f(x) with vertex (1, 4), y-intercept (0, 3), and x-intercepts (−1, 0) and (3, 0). A dashed line y = g(x) passes through (0, −3) and (3, 0). The graphs meet at (3, 0) and (−2, −5).',
        },
      },
      {
        id: 'q104',
        difficulty: 'EASY',
        stem: 'Which of the following is a solution to $x^2 + 4x = 21$?',
        choices: ['$-3$', '$3$', '$7$', '$21$'],
        correct: 1,
        explanation:
          'Move everything to one side: $x^2 + 4x - 21 = 0$.\nFactor: $(x + 7)(x - 3) = 0$, so $x = -7$ or $x = 3$. Of the choices, only 3 is a solution. Check: $9 + 12 = 21$.\n"$7$" reads the factor $x + 7$ as the solution $x = 7$; it is $-7$. "$-3$" has the sign of the other root flipped. "$21$" comes from setting $x = 21$ in $x(x + 4) = 21$ as if one factor had to equal 21.',
        hint: 'Set the equation equal to zero before factoring.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'The factor $x - 3$ is zero when $x = +3$. Check: $(-3)^2 + 4(-3) = -3$, not 21.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'The factor $x + 7$ gives $x = -7$, not 7. Check: $49 + 28 = 77$.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'The zero product rule works only when the product is 0. When $x(x + 4) = 21$, neither factor has to equal 21.',
          },
        },
      },
      {
        id: 'q105',
        difficulty: 'MEDIUM',
        stem: 'What are all solutions to $\\sqrt{3x + 10} = x + 2$?',
        choices: ['$-3$ only', '$-3$ and $2$', '$2$ only', '$2$ and $3$'],
        correct: 2,
        explanation:
          'Square both sides: $3x + 10 = x^2 + 4x + 4$, so $x^2 + x - 6 = 0$ and $(x + 3)(x - 2) = 0$. The candidates are $x = -3$ and $x = 2$.\nCheck each in the original equation. $x = 2$: $\\sqrt{16} = 4$ and $2 + 2 = 4$. It works.\n$x = -3$: $\\sqrt{1} = 1$ but $-3 + 2 = -1$. A square root is never negative, so $-3$ is extraneous.\n"$-3$ and $2$" skips the check. "$2$ and $3$" factors $x^2 + x - 6$ with the wrong signs.',
        hint: 'Squaring both sides can create solutions that do not work in the original equation.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: '$x = -3$ makes the right side $-1$, but the square root is 1. It is the candidate that fails, not the one that works.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'Squaring can add extraneous solutions. $x = -3$ gives $\\sqrt{1} = 1$ on the left and $-1$ on the right.',
          },
          '3': {
            type: 'CALCULATION',
            why: '$x^2 + x - 6$ factors as $(x + 3)(x - 2)$, so the candidates are $-3$ and 2. And $x = 3$ gives $\\sqrt{19} \\ne 5$.',
          },
        },
      },
      {
        id: 'q106',
        difficulty: 'MEDIUM',
        stem: 'The system below has exactly one solution, $(a, b)$.\n$$y = x^2 - 6x + 11$$\n$$y = 2x - 5$$\nWhat is the value of $a + b$?',
        spr: {
          value: 7,
          display: '7',
        },
        explanation:
          'Set the expressions for $y$ equal: $x^2 - 6x + 11 = 2x - 5$, so $x^2 - 8x + 16 = 0$.\nThis is $(x - 4)^2 = 0$, so $x = 4$. Then $y = 2(4) - 5 = 3$.\nSo $a = 4$, $b = 3$, and $a + b = 7$.\nAnswering 4 or 3 gives just one coordinate.',
        hint: 'Substitute one expression for $y$ into the other and solve the quadratic.',
        sprTraps: [
          {
            value: 4,
            type: 'MISREAD',
            why: '4 is $a$, the $x$-coordinate. The question asks for $a + b$, so you also need $b = 2(4) - 5 = 3$.',
          },
          {
            value: 3,
            type: 'MISREAD',
            why: '3 is $b$, the $y$-coordinate. Add the $x$-coordinate $a = 4$.',
          },
        ],
      },
      {
        id: 'q107',
        difficulty: 'MEDIUM',
        stem: 'The graph of the polynomial function $y = f(x)$ is shown. The equation $f(x) = k$, where $k$ is a constant, has exactly one real solution. Which of the following could be the value of $k$?',
        choices: ['$-1$', '$0$', '$3$', '$5$'],
        correct: 3,
        explanation:
          'The solutions of $f(x) = k$ are the $x$-values where the horizontal line $y = k$ meets the graph.\nThe graph has a peak a little above $y = 4$ (between $x = -1$ and $x = 0$) and a low point a little below $y = -2$ (between $x = 2$ and $x = 3$). Any horizontal line between those heights crosses the graph three times.\nThe line $y = 5$ is above the peak, so it meets the graph only once, on the far right. So $k = 5$ works.\n$y = 3$, $y = 0$ and $y = -1$ all lie between the low point and the peak, so each meets the graph three times. In particular, $k = 0$ gives the three zeros $-2$, 1 and 3.',
        hint: 'Draw horizontal lines at each height and count how many times each one meets the graph.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: '$y = -1$ is above the low point (about $-2$), so the line crosses the graph three times.',
          },
          '1': {
            type: 'CONCEPT',
            why: '$f(x) = 0$ asks for the zeros, and the graph crosses the $x$-axis three times.',
          },
          '2': {
            type: 'MISREAD',
            why: '$y = 3$ is below the peak of the graph, so it meets the graph three times, including at the $y$-intercept $(0, 3)$.',
          },
        },
        figure: {
          file: 'nonlinear-equations-systems-q107.svg',
          alt: 'Graph of a cubic y = f(x) rising from the lower left, crossing the x-axis at −2, 1 and 3, with y-intercept (0, 3). It peaks near (−0.8, 4.1), dips to a low near (2.1, −2.0), then rises to the upper right.',
        },
      },
      {
        id: 'q108',
        difficulty: 'MEDIUM',
        stem: 'For which of the following values of $c$ does the equation $2x^2 - 8x + c = 0$ have no real solutions?',
        choices: ['$-8$', '$0$', '$8$', '$9$'],
        correct: 3,
        explanation:
          'A quadratic $ax^2 + bx + c = 0$ has no real solutions when its discriminant $b^2 - 4ac$ is negative.\nHere the discriminant is $(-8)^2 - 4(2)(c) = 64 - 8c$. This is negative when $8c > 64$, so $c > 8$.\nOf the choices, only $c = 9$ works: $64 - 72 = -8 < 0$.\n"$8$" makes the discriminant exactly 0, which gives one real solution. "$-8$" flips the inequality. "$0$" gives $2x^2 - 8x = 0$, which has the solutions 0 and 4.',
        hint: 'Write the discriminant in terms of $c$ and decide when it is negative.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'The discriminant is $64 - 8c$. With $c = -8$ it is $128$, which is positive, so there are two solutions.',
          },
          '1': {
            type: 'CONCEPT',
            why: '$2x^2 - 8x = 0$ factors as $2x(x - 4) = 0$, so it has the two solutions 0 and 4.',
          },
          '2': {
            type: 'TRAP',
            why: 'With $c = 8$ the discriminant is $64 - 64 = 0$, which means exactly one real solution, $x = 2$, not zero solutions.',
          },
        },
      },
      {
        id: 'q109',
        difficulty: 'MEDIUM',
        stem: 'How many solutions does the equation $\\frac{x}{x - 2} + 3 = \\frac{2}{x - 2}$ have?',
        choices: [
          'There is no solution.',
          'Exactly one solution, $x = 2$',
          'Exactly one solution, $x = 1$',
          'Exactly one solution, $x = -1$',
        ],
        correct: 0,
        explanation:
          'Multiply every term by $x - 2$ (which cannot be 0): $x + 3(x - 2) = 2$.\nSimplify: $4x - 6 = 2$, so $x = 2$.\nBut $x = 2$ makes the denominators 0, so it is not allowed. The equation has no solution.\n"Exactly one solution, $x = 2$" forgets to check the restriction. "Exactly one solution, $x = 1$" multiplies only the $x$ in $3(x - 2)$ and gets $4x - 2 = 2$. "Exactly one solution, $x = -1$" never multiplies the 3 by $x - 2$.',
        hint: 'After you clear the denominators, check your result in the original equation.',
        traps: {
          '1': {
            type: 'CONCEPT',
            why: '$x = 2$ makes both denominators 0, so it cannot be a solution of the original equation.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'Multiplying 3 by $x - 2$ gives $3x - 6$, not $3x - 2$. The algebra then leads to $x = 2$.',
          },
          '3': {
            type: 'METHOD',
            why: 'Every term must be multiplied by $x - 2$, including the 3. You solved $x + 3 = 2$.',
          },
        },
      },
      {
        id: 'q110',
        difficulty: 'MEDIUM',
        stem: 'What is the product of the positive solutions to the equation $x^4 - 13x^2 + 36 = 0$?',
        spr: {
          value: 6,
          display: '6',
        },
        explanation:
          'Treat it as a quadratic in $x^2$: $(x^2 - 4)(x^2 - 9) = 0$, because $4 \\cdot 9 = 36$ and $4 + 9 = 13$.\nSo $x^2 = 4$ or $x^2 = 9$, which gives $x = \\pm 2$ or $x = \\pm 3$.\nThe positive solutions are 2 and 3, and their product is $6$.\nAnswering 36 multiplies the values of $x^2$ (or all four solutions). Answering 13 adds the values of $x^2$.',
        hint: 'Let $u = x^2$. What quadratic in $u$ do you get?',
        sprTraps: [
          {
            value: 36,
            type: 'MISREAD',
            why: '36 is the product of the two values of $x^2$ (4 and 9). The question asks about $x$, so take square roots first.',
          },
          {
            value: 13,
            type: 'MISREAD',
            why: '13 is $4 + 9$, the sum of the values of $x^2$. Find the positive values of $x$ and multiply them.',
          },
          {
            value: 5,
            type: 'MISREAD',
            why: '5 is the sum $2 + 3$. The question asks for the product of the positive solutions.',
          },
        ],
      },
      {
        id: 'q111',
        difficulty: 'MEDIUM',
        stem: 'What is the sum of the solutions to $|2x - 5| = 9$?',
        choices: ['$-2$', '$5$', '$7$', '$9$'],
        correct: 1,
        explanation:
          'An absolute value equals 9 when the inside is 9 or $-9$.\n$2x - 5 = 9$ gives $x = 7$. $2x - 5 = -9$ gives $2x = -4$, so $x = -2$.\nThe sum is $7 + (-2) = 5$.\n"$7$" and "$-2$" are each just one of the solutions. "$9$" solves the second case as $2x + 5 = 9$, which gives $x = 2$ and a sum of 9.',
        hint: 'Write two equations, one for each possible value of $2x - 5$.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: '$-2$ is one of the solutions. The question asks for the sum of both solutions.',
          },
          '2': {
            type: 'CONCEPT',
            why: '7 is only one solution. The inside can also equal $-9$, which gives the second solution $x = -2$.',
          },
          '3': {
            type: 'METHOD',
            why: 'The second case is $2x - 5 = -9$, not $2x + 5 = 9$. Changing the sign of 5 gives $x = 2$ and the sum 9.',
          },
        },
      },
      {
        id: 'q112',
        difficulty: 'HARD',
        stem: 'The graph of the quadratic function $y = f(x)$ is shown. In the $xy$-plane, the line $y = 2x + k$, where $k$ is a constant, intersects the graph of $y = f(x)$ at exactly one point. What is the value of $k$?',
        spr: {
          value: 8,
          display: '8',
        },
        explanation:
          'The vertex is $(-1, 5)$, so $f(x) = a(x + 1)^2 + 5$. The point $(1, 1)$ gives $4a + 5 = 1$, so $a = -1$ and $f(x) = -(x + 1)^2 + 5 = -x^2 - 2x + 4$.\nSet $-x^2 - 2x + 4 = 2x + k$, which rearranges to $x^2 + 4x + (k - 4) = 0$.\nExactly one intersection means the discriminant is 0: $16 - 4(k - 4) = 0$, so $k - 4 = 4$ and $k = 8$.\nCheck: $x^2 + 4x + 4 = (x + 2)^2 = 0$ gives the single point $(-2, 4)$.\nAnswering 4 sets $k - 4 = 0$ instead of using the discriminant. Answering 5 uses the height of the vertex, but a line with slope 2 does not touch the parabola at its vertex.',
        hint: 'Find the equation of $f$ from the vertex and one other point. Then think about the discriminant.',
        sprTraps: [
          {
            value: 4,
            type: 'METHOD',
            why: 'Exactly one intersection means the discriminant $16 - 4(k - 4)$ is 0, not that the constant term $k - 4$ is 0.',
          },
          {
            value: 5,
            type: 'CONCEPT',
            why: '5 is the maximum of $f$. Only a horizontal line touches a parabola at its vertex; this line has slope 2.',
          },
        ],
        figure: {
          file: 'nonlinear-equations-systems-q112.svg',
          alt: 'A downward-opening parabola y = f(x) with vertex (−1, 5), passing through (1, 1) and (−3, 1). It crosses the y-axis at (0, 4).',
        },
      },
      {
        id: 'q113',
        difficulty: 'HARD',
        stem: 'In the system below, $b$ is a positive constant.\n$$y = x^2 + bx + 7$$\n$$y = 3x - 2$$\nThe system has exactly one real solution. What is the value of $b$?',
        spr: {
          value: 9,
          display: '9',
        },
        explanation:
          'Substitute: $x^2 + bx + 7 = 3x - 2$, so $x^2 + (b - 3)x + 9 = 0$.\nExactly one solution means the discriminant is 0: $(b - 3)^2 - 4(1)(9) = 0$, so $(b - 3)^2 = 36$.\nThen $b - 3 = 6$ or $b - 3 = -6$, so $b = 9$ or $b = -3$. Because $b$ is positive, $b = 9$.\nAnswering 6 gives the value of $b - 3$. Answering $-3$ ignores the condition that $b$ is positive.',
        hint: 'Combine the equations into one quadratic in standard form. When does a quadratic have exactly one solution?',
        sprTraps: [
          {
            value: 6,
            type: 'MISREAD',
            why: '6 is the value of $b - 3$. Add 3 to get $b$.',
          },
          {
            value: -3,
            type: 'MISREAD',
            why: '$b = -3$ also makes the discriminant 0, but the question says $b$ is positive.',
          },
          {
            value: 3,
            type: 'METHOD',
            why: 'Setting $b - 3 = 0$ removes the $x$ term but leaves $x^2 + 9 = 0$, which has no real solution.',
          },
        ],
      },
      {
        id: 'q114',
        difficulty: 'HARD',
        stem: 'The ordered pair $(x, y)$ is a solution to the system below.\n$$xy = 12$$\n$$x + y = 7$$\nWhat is the value of $x^2 + y^2$?',
        choices: ['$25$', '$37$', '$49$', '$73$'],
        correct: 0,
        explanation:
          'Square the second equation: $(x + y)^2 = 49$, so $x^2 + 2xy + y^2 = 49$.\nSubstitute $xy = 12$: $x^2 + 24 + y^2 = 49$, so $x^2 + y^2 = 25$.\nCheck: the solutions are $(3, 4)$ and $(4, 3)$, and $9 + 16 = 25$.\n"$49$" forgets the $2xy$ term when squaring. "$37$" subtracts $xy$ only once. "$73$" adds $2xy$ instead of subtracting it.',
        hint: 'What do you get when you square $x + y$? Which part of that do you already know?',
        traps: {
          '1': {
            type: 'CALCULATION',
            why: '$(x + y)^2$ contains $2xy = 24$, not $xy = 12$. Subtract 24 from 49.',
          },
          '2': {
            type: 'CONCEPT',
            why: '$(x + y)^2 \\ne x^2 + y^2$. Squaring a sum produces the middle term $2xy$.',
          },
          '3': {
            type: 'CALCULATION',
            why: '$x^2 + y^2 = (x + y)^2 - 2xy$. You added the 24 instead of subtracting it.',
          },
        },
      },
      {
        id: 'q115',
        difficulty: 'HARD',
        stem: 'In the equation $\\frac{ax}{x - 4} = \\frac{12}{x - 4} + 2$, $a$ is a constant. For which values of $a$ does the equation have no solution?',
        choices: ['$2$ and $3$ only', '$2$ only', '$3$ only', '$4$ only'],
        correct: 0,
        explanation:
          'Multiply both sides by $x - 4$ (with $x \\ne 4$): $ax = 12 + 2(x - 4) = 2x + 4$, so $(a - 2)x = 4$.\nCase 1: if $a = 2$, the equation becomes $0 = 4$, which is never true. No solution.\nCase 2: if $a \\ne 2$, then $x = \\frac{4}{a - 2}$. This fails only if it equals the excluded value 4: $\\frac{4}{a - 2} = 4$ gives $a = 3$. With $a = 3$ the only candidate is $x = 4$, which is not allowed. No solution.\nFor every other value of $a$ there is exactly one solution, so the answer is $2$ and $3$ only.\n"$2$ only" misses the extraneous case. "$3$ only" misses the case where the $x$ terms cancel. "$4$ only" confuses the excluded value of $x$ with a value of $a$.',
        hint: 'There are two ways a linear equation in $x$ can end up with no solution here: no $x$ at all, or a solution that is not allowed.',
        traps: {
          '1': {
            type: 'TRAP',
            why: '$a = 2$ works, but it is not the only value. When $a = 3$, the only candidate is $x = 4$, which makes the denominators 0.',
          },
          '2': {
            type: 'TRAP',
            why: '$a = 3$ works, but so does $a = 2$: then $(a - 2)x = 4$ becomes $0 = 4$, which is never true.',
          },
          '3': {
            type: 'CONCEPT',
            why: '4 is the value $x$ cannot take. With $a = 4$, $2x = 4$ gives $x = 2$, which is a valid solution.',
          },
        },
      },
      {
        id: 'q116',
        difficulty: 'HARD',
        stem: 'The system below has two solutions, $(a, b)$ and $(c, d)$.\n$$y = 2x^2 - 3x - 4$$\n$$y = x^2 + x + 1$$\nWhat is the value of $b + d$?',
        choices: ['$4$', '$26$', '$31$', '$32$'],
        correct: 3,
        explanation:
          'Set the right sides equal: $2x^2 - 3x - 4 = x^2 + x + 1$, so $x^2 - 4x - 5 = 0$ and $(x - 5)(x + 1) = 0$.\nThe $x$-values are 5 and $-1$. Find $y$ with the simpler equation: $y = 25 + 5 + 1 = 31$ and $y = 1 - 1 + 1 = 1$.\nSo $b + d = 31 + 1 = 32$.\n"$4$" is the sum of the $x$-values. "$31$" is only one of the $y$-values. "$26$" substitutes $x = 1$ instead of $x = -1$ for the second solution, giving $y = -5$ from the first equation.',
        hint: 'The question asks about $y$-values. Find both $x$-values first, then substitute.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: '4 is the sum of the $x$-coordinates, $5 + (-1)$. The question asks for the sum of the $y$-coordinates.',
          },
          '1': {
            type: 'CALCULATION',
            why: 'The second solution has $x = -1$, not $x = 1$. At $x = -1$ both equations give $y = 1$.',
          },
          '2': {
            type: 'MISREAD',
            why: '31 is the $y$-value of only one solution. Add the $y$-value of the other one, which is 1.',
          },
        },
      },
      {
        id: 'q117',
        difficulty: 'HARD',
        stem: 'The solutions to $3x^2 - 7x - 2 = 0$ are $p$ and $q$. What is the value of $\\frac{1}{p} + \\frac{1}{q}$?',
        choices: ['$-\\frac{7}{2}$', '$-\\frac{2}{7}$', '$\\frac{7}{3}$', '$\\frac{7}{2}$'],
        correct: 0,
        explanation:
          'Combine the fractions: $\\frac{1}{p} + \\frac{1}{q} = \\frac{p + q}{pq}$.\nFor $ax^2 + bx + c = 0$, the sum of the solutions is $-\\frac{b}{a} = \\frac{7}{3}$ and the product is $\\frac{c}{a} = -\\frac{2}{3}$.\nSo $\\frac{p + q}{pq} = \\frac{7}{3} \\div \\left(-\\frac{2}{3}\\right) = -\\frac{7}{2}$.\n"$\\frac{7}{2}$" drops the negative sign of the product. "$-\\frac{2}{7}$" divides the product by the sum. "$\\frac{7}{3}$" is just $p + q$.',
        hint: 'Write $\\frac{1}{p} + \\frac{1}{q}$ as a single fraction. You do not need to find $p$ and $q$ themselves.',
        traps: {
          '1': {
            type: 'METHOD',
            why: '$\\frac{1}{p} + \\frac{1}{q} = \\frac{p + q}{pq}$, the sum over the product. You divided the product by the sum.',
          },
          '2': {
            type: 'MISREAD',
            why: '$\\frac{7}{3}$ is $p + q$. You still need to divide by $pq = -\\frac{2}{3}$.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'The product of the solutions is $\\frac{c}{a} = -\\frac{2}{3}$, which is negative, so the result is negative.',
          },
        },
      },
    ],
    'nonlinear-functions': [
      {
        id: 'q101',
        difficulty: 'EASY',
        stem: 'The graph of the quadratic function $y = f(x)$ is shown. What is the maximum value of $f(x)$?',
        choices: ['$-2$', '$6$', '$4$', 'There is no maximum value.'],
        correct: 1,
        explanation:
          'The graph opens downward, so its highest point is the vertex, $(-2, 6)$.\nThe maximum value of $f(x)$ is the $y$-coordinate of the vertex: $6$.\n"$-2$" is the $x$-value where the maximum occurs, not the maximum itself. "$4$" is the $y$-intercept, $f(0)$. "There is no maximum value." would be true for a parabola that opens upward; this one opens downward, so it has a highest point.',
        hint: 'The value of $f(x)$ is a height on the graph. Where is the graph highest?',
        traps: {
          '0': {
            type: 'MISREAD',
            why: '$-2$ is the $x$-coordinate of the vertex: where the maximum happens. The maximum value is the height there.',
          },
          '2': {
            type: 'MISREAD',
            why: '4 is $f(0)$, the $y$-intercept. The graph rises higher than that, to its vertex.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'The graph keeps going down forever, so it has no minimum. But it opens downward, so it does have a highest point.',
          },
        },
        figure: {
          file: 'nonlinear-functions-q101.svg',
          alt: 'A downward-opening parabola y = f(x) with vertex (−2, 6), passing through (0, 4).',
        },
      },
      {
        id: 'q102',
        difficulty: 'EASY',
        stem: 'The population of a town $t$ years after 2015 is modeled by $P(t) = 18{,}400(1.025)^t$. Which statement best describes the meaning of $1.025$ in this model?',
        choices: [
          'The population increases by 2.5% each year.',
          'The population increases by 25% each year.',
          'The population increases by 1.025% each year.',
          'The population increases by 1,025 people each year.',
        ],
        correct: 0,
        explanation:
          'In $P(t) = a(1 + r)^t$, the base $1 + r$ is the growth factor and $r$ is the yearly percent increase.\nHere $1.025 = 1 + 0.025$, so each year the population is multiplied by 1.025: an increase of $0.025 = 2.5\\%$ per year.\n"25%" misplaces the decimal. "1.025%" reads the whole factor as a percent. "1,025 people" treats a multiplying factor as a fixed amount added each year.',
        hint: 'Write $1.025$ as $1 + r$. What does $r$ represent as a percent?',
        traps: {
          '1': {
            type: 'CALCULATION',
            why: '$0.025$ as a percent is $2.5\\%$. A 25% increase would use the factor 1.25.',
          },
          '2': {
            type: 'CONCEPT',
            why: '1.025 is the growth factor, not the rate. The rate is $1.025 - 1 = 0.025$, which is 2.5%.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'An exponential model multiplies by the same factor each year. It does not add a fixed number of people.',
          },
        },
      },
      {
        id: 'q103',
        difficulty: 'EASY',
        stem: 'The function $g$ is defined by $g(x) = 5(2)^x$. What is the value of $g(3)$?',
        spr: {
          value: 40,
          display: '40',
        },
        explanation:
          'Substitute 3 for $x$: $g(3) = 5(2)^3 = 5 \\cdot 8 = 40$.\nThe exponent applies only to the 2, so you cube 2 and then multiply by 5. Computing $10^3 = 1000$ multiplies first, and $5 \\cdot 2 \\cdot 3 = 30$ treats the exponent as a factor.',
        hint: 'Apply the exponent before you multiply.',
        sprTraps: [
          {
            value: 1000,
            type: 'CONCEPT',
            why: 'Exponents come before multiplication: only the 2 is cubed. You computed $(5 \\cdot 2)^3$.',
          },
          {
            value: 30,
            type: 'CONCEPT',
            why: '$2^3$ means $2 \\cdot 2 \\cdot 2 = 8$, not $2 \\cdot 3$.',
          },
        ],
      },
      {
        id: 'q104',
        difficulty: 'EASY',
        stem: 'The graph of $y = f(x)$ is shown. Which equation could define $f$?',
        choices: ['$f(x) = 8(2)^x$', '$f(x) = 0.5(8)^x$', '$f(x) = 8 - 4x$', '$f(x) = 8(0.5)^x$'],
        correct: 3,
        explanation:
          'The $y$-intercept is 8, and each time $x$ increases by 1, the $y$-value is cut in half: $8, 4, 2, 1$. That is exponential decay with starting value 8 and factor $0.5$.\nSo $f(x) = 8(0.5)^x$. Check: $f(2) = 8(0.25) = 2$.\n"$f(x) = 8(2)^x$" would double the values. "$f(x) = 0.5(8)^x$" swaps the starting value and the factor, so $f(0) = 0.5$. "$f(x) = 8 - 4x$" fits the first two points but gives $f(2) = 0$, not 2.',
        hint: 'Compare consecutive $y$-values. Is there a common difference or a common ratio?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'A factor of 2 makes the values grow. The graph falls, and each value is half the one before.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'This swaps the roles of the numbers. At $x = 0$ it gives 0.5, but the graph starts at 8.',
          },
          '2': {
            type: 'METHOD',
            why: 'A line through $(0, 8)$ and $(1, 4)$ would reach 0 at $x = 2$. The graph is at 2 there, so it is not linear.',
          },
        },
        figure: {
          file: 'nonlinear-functions-q104.svg',
          alt: 'A decreasing curve y = f(x) that approaches the x-axis as x increases. It passes through the points (0, 8), (1, 4), (2, 2) and (3, 1).',
        },
      },
      {
        id: 'q105',
        difficulty: 'MEDIUM',
        stem: 'The function $f$ is defined by $f(x) = 2(x + 1)(x - 5)$. For what value of $x$ does $f(x)$ reach its minimum?',
        choices: ['$-18$', '$-2$', '$2$', '$5$'],
        correct: 2,
        explanation:
          'The graph is a parabola that opens upward (the leading coefficient 2 is positive), with zeros at $x = -1$ and $x = 5$.\nThe vertex lies halfway between the zeros: $x = \\frac{-1 + 5}{2} = 2$. That is where the minimum occurs.\n"$-18$" is the minimum value, $f(2) = 2(3)(-3)$, not the $x$-value. "$-2$" averages $1$ and $-5$, reading the zeros from the factors with the wrong signs. "$5$" is a zero of $f$.',
        hint: 'A parabola is symmetric. Where is the vertex relative to the two zeros?',
        traps: {
          '0': {
            type: 'MISREAD',
            why: '$-18$ is the minimum value of $f(x)$. The question asks for the $x$-value where the minimum happens.',
          },
          '1': {
            type: 'CALCULATION',
            why: 'The zeros are where the factors equal 0: $x = -1$ and $x = 5$. Their average is 2, not $-2$.',
          },
          '3': {
            type: 'CONCEPT',
            why: '$f(5) = 0$, but the parabola goes below 0 between its zeros, so 5 is not where the minimum is.',
          },
        },
      },
      {
        id: 'q106',
        difficulty: 'MEDIUM',
        stem: 'The graph of the polynomial function $y = f(x)$ is shown. Which equation could define $f$?',
        choices: [
          '$f(x) = (x - 3)(x + 1)(x + 4)$',
          '$f(x) = -(x + 3)(x - 1)(x - 4)$',
          '$f(x) = (x + 3)(x - 1)(x - 4)$',
          '$f(x) = (x + 3)(x - 1)$',
        ],
        correct: 2,
        explanation:
          'The graph crosses the $x$-axis at $-3$, 1 and 4, so $x + 3$, $x - 1$ and $x - 4$ are factors.\nCheck the $y$-intercept: $(0 + 3)(0 - 1)(0 - 4) = 12$, which matches $(0, 12)$. The graph also rises on the right, which fits a positive leading coefficient.\n"$f(x) = (x - 3)(x + 1)(x + 4)$" has zeros at 3, $-1$ and $-4$. "$f(x) = -(x + 3)(x - 1)(x - 4)$" has the right zeros but falls on the right and has $y$-intercept $-12$. "$f(x) = (x + 3)(x - 1)$" is missing the zero at 4.',
        hint: 'Each $x$-intercept $(r, 0)$ gives a factor $x - r$. Then check the $y$-intercept.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'A zero at $x = -3$ gives the factor $x + 3$, not $x - 3$. Your signs are reversed.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'The negative sign makes $f(0) = -12$ and makes the graph fall on the right. The graph shows $(0, 12)$ and rises on the right.',
          },
          '3': {
            type: 'TRAP',
            why: 'This parabola has only the zeros $-3$ and 1. The graph also crosses the $x$-axis at 4.',
          },
        },
        figure: {
          file: 'nonlinear-functions-q106.svg',
          alt: 'Graph of a cubic y = f(x) that rises from the lower left, crosses the x-axis at (−3, 0), reaches a peak near y = 21, passes through (0, 12), crosses at (1, 0), dips near y = −13, and crosses at (4, 0) rising to the right.',
        },
      },
      {
        id: 'q107',
        difficulty: 'MEDIUM',
        stem: 'The function $f$ is defined by $f(x) = x^2 + bx + 10$, where $b$ is a constant. The vertex of the graph of $y = f(x)$ has $x$-coordinate $3$. What is the value of $f(5)$?',
        spr: {
          value: 5,
          display: '5',
        },
        explanation:
          'The vertex of $y = x^2 + bx + c$ is at $x = -\\frac{b}{2}$. So $-\\frac{b}{2} = 3$ and $b = -6$.\nThen $f(x) = x^2 - 6x + 10$ and $f(5) = 25 - 30 + 10 = 5$.\nAnswering 65 uses $b = 6$, losing the negative sign. Answering 1 gives $f(3)$, the value at the vertex.',
        hint: 'Use the formula for the $x$-coordinate of a parabola’s vertex to find $b$ first.',
        sprTraps: [
          {
            value: 65,
            type: 'CALCULATION',
            why: 'From $-\\frac{b}{2} = 3$, $b = -6$, not 6. With $b = 6$ the vertex would be at $x = -3$.',
          },
          {
            value: 1,
            type: 'MISREAD',
            why: '1 is $f(3)$, the value at the vertex. The question asks for $f(5)$.',
          },
          {
            value: -6,
            type: 'MISREAD',
            why: '$-6$ is the value of $b$. Use it to write $f$, then evaluate $f(5)$.',
          },
        ],
      },
      {
        id: 'q108',
        difficulty: 'MEDIUM',
        stem: 'The functions $f$ and $g$ are defined by $f(x) = x^2 - 1$ and $g(x) = 2x + 3$. Which expression is equivalent to $g(f(x))$?',
        choices: ['$4x^2 + 12x + 8$', '$2x^2 + 2$', '$2x^2 + 1$', '$2x^3 + 3x^2 - 2x - 3$'],
        correct: 2,
        explanation:
          '$g(f(x))$ means you put $f(x)$ into $g$: $g(f(x)) = 2(x^2 - 1) + 3$.\nDistribute and combine: $2x^2 - 2 + 3 = 2x^2 + 1$.\n"$4x^2 + 12x + 8$" is $f(g(x)) = (2x + 3)^2 - 1$, the composition in the other order. "$2x^2 + 2$" multiplies only $x^2$ by 2. "$2x^3 + 3x^2 - 2x - 3$" is the product $f(x) \\cdot g(x)$.',
        hint: 'Work from the inside out: the inner function is $f$.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'This is $f(g(x))$. In $g(f(x))$, $f$ is applied first and its output goes into $g$.',
          },
          '1': {
            type: 'CALCULATION',
            why: 'The 2 multiplies all of $x^2 - 1$, giving $2x^2 - 2$. Then add 3 to get $2x^2 + 1$.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'You multiplied $f(x)$ by $g(x)$. Composition substitutes one function into the other.',
          },
        },
      },
      {
        id: 'q109',
        difficulty: 'MEDIUM',
        stem: 'The graph of $y = g(x)$ is shown. Which equation could define $g$?',
        choices: [
          '$g(x) = |x - 2| - 3$',
          '$g(x) = |x + 2| - 3$',
          '$g(x) = |x - 3| - 2$',
          '$g(x) = |x - 2| + 3$',
        ],
        correct: 0,
        explanation:
          'The graph is a V shape with its vertex at $(2, -3)$. The function $y = |x - h| + k$ has its vertex at $(h, k)$.\nSo $h = 2$ and $k = -3$: $g(x) = |x - 2| - 3$. Check $(5, 0)$: $|3| - 3 = 0$. Check $(-1, 0)$: $|-3| - 3 = 0$.\n"$g(x) = |x + 2| - 3$" has its vertex at $(-2, -3)$. "$g(x) = |x - 3| - 2$" swaps the coordinates. "$g(x) = |x - 2| + 3$" has its vertex above the $x$-axis and never reaches $y = 0$.',
        hint: 'Find the vertex of the V, then match it to $y = |x - h| + k$.',
        traps: {
          '1': {
            type: 'CALCULATION',
            why: '$|x + 2|$ shifts the graph left 2, putting the vertex at $x = -2$. The vertex is at $x = 2$, so the inside is $x - 2$.',
          },
          '2': {
            type: 'MISREAD',
            why: 'You swapped the coordinates of the vertex. The horizontal shift is 2 and the vertical shift is $-3$.',
          },
          '3': {
            type: 'CALCULATION',
            why: '$+3$ moves the vertex up to $(2, 3)$. The vertex is below the $x$-axis, so the constant is $-3$.',
          },
        },
        figure: {
          file: 'nonlinear-functions-q109.svg',
          alt: 'A V-shaped graph y = g(x) with its lowest point at (2, −3). It crosses the x-axis at (−1, 0) and (5, 0), and each side has slope 1 or −1.',
        },
      },
      {
        id: 'q110',
        difficulty: 'MEDIUM',
        stem: 'The amount of money in an account $t$ years after it was opened is $A(t) = 500(1.21)^t$ dollars. Which of the following is equivalent to $A(t)$ and shows the factor by which the amount grows every half year?',
        choices: [
          '$500(1.1)^{\\frac{t}{2}}$',
          '$500(1.1)^{2t}$',
          '$500(1.105)^{2t}$',
          '$500(1.21)^{2t}$',
        ],
        correct: 1,
        explanation:
          'There are $2t$ half years in $t$ years. If the half-year factor is $h$, then $h^2 = 1.21$, so $h = 1.1$.\nSo $A(t) = 500(1.1)^{2t}$. Check: $(1.1)^{2t} = \\left((1.1)^2\\right)^t = (1.21)^t$.\n"$500(1.1)^{\\frac{t}{2}}$" uses $\\frac{t}{2}$, which counts periods of 2 years, not half years. "$500(1.105)^{2t}$" halves the 21% rate, but $(1.105)^2 \\approx 1.221$, not 1.21. "$500(1.21)^{2t}$" grows twice as fast as $A(t)$.',
        hint: 'If the amount is multiplied by the same factor in each half year, what must that factor be squared?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: '$(1.1)^{\\frac{t}{2}}$ equals $(1.21)^{\\frac{t}{4}}$, not $(1.21)^t$. There are $2t$ half years in $t$ years, not $\\frac{t}{2}$.',
          },
          '2': {
            type: 'METHOD',
            why: 'Growth compounds, so you cannot halve the percent: $(1.105)^2 \\approx 1.221$, which is more than 1.21.',
          },
          '3': {
            type: 'CONCEPT',
            why: '$(1.21)^{2t} = (1.4641)^t$. Changing the exponent without changing the base changes the function.',
          },
        },
      },
      {
        id: 'q111',
        difficulty: 'MEDIUM',
        stem: 'The graph of $y = f(x)$, where $f(x) = a \\cdot b^x$ and $a$ and $b$ are positive constants, passes through the points shown. What is the value of $f(4)$?',
        choices: ['$21$', '$24$', '$48$', '$768$'],
        correct: 2,
        explanation:
          'At $x = 0$, $f(0) = a = 3$.\nAt $x = 2$, $3b^2 = 12$, so $b^2 = 4$ and $b = 2$ (since $b > 0$). So $f(x) = 3(2)^x$.\n$f(4) = 3(2)^4 = 3 \\cdot 16 = 48$.\n"$21$" continues the line through the two points instead of the curve. "$24$" is $f(3)$. "$768$" uses $b = 4$, the factor over two units of $x$, as the factor per unit.',
        hint: 'Use the $y$-intercept to find $a$, then use the second point to find $b$.',
        traps: {
          '0': {
            type: 'METHOD',
            why: 'The function is exponential, not linear. The values multiply by the same factor; they do not increase by the same amount.',
          },
          '1': {
            type: 'MISREAD',
            why: '24 is $f(3) = 3(2)^3$. The question asks for $f(4)$.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'From $(0, 3)$ to $(2, 12)$ the value multiplies by 4 over two units of $x$, so $b^2 = 4$ and $b = 2$, not 4.',
          },
        },
        figure: {
          file: 'nonlinear-functions-q111.svg',
          alt: 'An increasing exponential curve y = f(x), close to the x-axis on the left, passing through the marked points (0, 3) and (2, 12).',
        },
      },
      {
        id: 'q112',
        difficulty: 'HARD',
        stem: 'The number of active users of an old app decreases by 19% every 2 years. There were $U_0$ active users when tracking began. Which expression gives the number of active users $t$ years after tracking began?',
        choices: [
          '$U_0(0.81)^{2t}$',
          '$U_0(0.905)^t$',
          '$U_0(0.19)^{\\frac{t}{2}}$',
          '$U_0(0.9)^t$',
        ],
        correct: 3,
        explanation:
          'Every 2 years the number is multiplied by $1 - 0.19 = 0.81$. After $t$ years there have been $\\frac{t}{2}$ two-year periods, so the number is $U_0(0.81)^{\\frac{t}{2}}$.\nThat is not a choice, so rewrite it: $(0.81)^{\\frac{t}{2}} = \\left((0.81)^{\\frac{1}{2}}\\right)^t = (0.9)^t$. The answer is $U_0(0.9)^t$.\n"$U_0(0.81)^{2t}$" counts $2t$ periods instead of $\\frac{t}{2}$. "$U_0(0.905)^t$" splits the 19% into two equal 9.5% losses, but $(0.905)^2 \\approx 0.819$. "$U_0(0.19)^{\\frac{t}{2}}$" uses the percent lost instead of the percent kept.',
        hint: 'Write the model with the 2-year factor first. Then ask what single-year factor, squared, gives that 2-year factor.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'In $t$ years there are $\\frac{t}{2}$ two-year periods, not $2t$. This model loses users four times too fast.',
          },
          '1': {
            type: 'METHOD',
            why: 'Percent changes compound, so you cannot split 19% into two 9.5% steps: $(0.905)^2 \\approx 0.819$, not 0.81.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'Losing 19% leaves 81%, so the factor is 0.81. A factor of 0.19 means losing 81% each period.',
          },
        },
      },
      {
        id: 'q113',
        difficulty: 'HARD',
        stem: 'The function $f$ is defined by $f(x) = (x - 3)^2 + k$, where $k$ is a constant, and $f(5) = 1$. The graph of $y = f(x)$ crosses the $x$-axis at two points. What is the distance between these two points?',
        choices: ['$\\sqrt{3}$', '$6$', '$2\\sqrt{3}$', '$2$'],
        correct: 2,
        explanation:
          'Use $f(5) = 1$: $(5 - 3)^2 + k = 1$, so $4 + k = 1$ and $k = -3$.\nSet $f(x) = 0$: $(x - 3)^2 = 3$, so $x = 3 + \\sqrt{3}$ or $x = 3 - \\sqrt{3}$.\nThe distance between them is $(3 + \\sqrt{3}) - (3 - \\sqrt{3}) = 2\\sqrt{3}$.\n"$\\sqrt{3}$" is the distance from the axis of symmetry to one intercept, half the answer. "$6$" adds the two $x$-intercepts instead of subtracting them. "$2$" is the distance from $x = 3$ to $x = 5$, which uses the given point instead of the intercepts.',
        hint: 'Find $k$ first. Then solve $f(x) = 0$ and subtract the two solutions.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: '$\\sqrt{3}$ is how far each intercept is from the axis $x = 3$. The intercepts are on opposite sides, so the distance is twice that.',
          },
          '1': {
            type: 'METHOD',
            why: '6 is the sum of the two $x$-intercepts. A distance is a difference: $(3 + \\sqrt{3}) - (3 - \\sqrt{3})$.',
          },
          '3': {
            type: 'MISREAD',
            why: '2 is the horizontal distance from the vertex to the given point $(5, 1)$. The question asks about the $x$-intercepts.',
          },
        },
      },
      {
        id: 'q114',
        difficulty: 'HARD',
        stem: 'The function $f$ is defined by $f(x) = ax^2 + 4x + c$, where $a$ and $c$ are constants. The maximum value of $f(x)$ is $5$, and it occurs at $x = 2$. What is the value of $f(-1)$?',
        choices: ['$-4$', '$-1$', '$1$', '$4$'],
        correct: 0,
        explanation:
          'The vertex of $y = ax^2 + bx + c$ is at $x = -\\frac{b}{2a}$. Here $-\\frac{4}{2a} = 2$, so $a = -1$.\nThe maximum is $f(2) = -1(4) + 4(2) + c = 4 + c = 5$, so $c = 1$. Thus $f(x) = -x^2 + 4x + 1$.\n$f(-1) = -1 - 4 + 1 = -4$.\n"$-1$" comes from using $-\\frac{b}{a}$ for the vertex, which gives $a = -2$ and $c = 5$. "$4$" is $f(1)$, which loses the sign of $x$. "$1$" is the value of $c$.',
        hint: 'Use the vertex formula to find $a$, then use the maximum value to find $c$.',
        traps: {
          '1': {
            type: 'METHOD',
            why: 'The vertex is at $x = -\\frac{b}{2a}$, not $-\\frac{b}{a}$. Leaving out the 2 gives $a = -2$ and the wrong function.',
          },
          '2': {
            type: 'MISREAD',
            why: '1 is the value of $c$. You still need to evaluate $f(-1) = -(-1)^2 + 4(-1) + 1$.',
          },
          '3': {
            type: 'CALCULATION',
            why: '4 is $f(1)$. With $x = -1$ the middle term is $4(-1) = -4$, and $-(-1)^2 = -1$.',
          },
        },
      },
      {
        id: 'q115',
        difficulty: 'HARD',
        stem: 'The graph of the quadratic function $y = f(x)$ is shown. The function $h$ is defined by $h(x) = f(x - 1) + 3$. What is the value of $h(0)$?',
        spr: {
          value: 9,
          display: '9',
        },
        explanation:
          'The vertex is $(2, -3)$ and the graph passes through $(0, 1)$, so $f(x) = a(x - 2)^2 - 3$ with $4a - 3 = 1$, which gives $a = 1$. So $f(x) = (x - 2)^2 - 3$.\n$h(0) = f(0 - 1) + 3 = f(-1) + 3$.\n$f(-1) = (-3)^2 - 3 = 6$, so $h(0) = 6 + 3 = 9$.\nAnswering 1 evaluates $f(1) + 3$, using $x + 1$ instead of $x - 1$. Answering 3 subtracts 3 instead of adding it.',
        hint: 'Write $h(0)$ in terms of a value of $f$. Then find that value of $f$ from its equation.',
        sprTraps: [
          {
            value: 1,
            type: 'CALCULATION',
            why: '$h(0) = f(0 - 1) + 3 = f(-1) + 3$. You evaluated $f(1)$ instead of $f(-1)$.',
          },
          {
            value: 3,
            type: 'CALCULATION',
            why: 'You found $f(-1) = 6$ but then subtracted 3. The definition of $h$ adds 3.',
          },
          {
            value: 6,
            type: 'MISREAD',
            why: '6 is $f(-1)$. The function $h$ adds 3 to that.',
          },
        ],
        figure: {
          file: 'nonlinear-functions-q115.svg',
          alt: 'An upward-opening parabola y = f(x) with vertex (2, −3), passing through (0, 1) and (4, 1).',
        },
      },
      {
        id: 'q116',
        difficulty: 'HARD',
        stem: 'The function $f$ is defined by $f(x) = (x - p)(x - q)$, where $p$ and $q$ are constants. The vertex of the graph of $y = f(x)$ in the $xy$-plane is $(4, -9)$. What is the value of $pq$?',
        spr: {
          value: 7,
          display: '7',
        },
        explanation:
          'Expand: $f(x) = x^2 - (p + q)x + pq$.\nThe vertex is at $x = \\frac{p + q}{2} = 4$, so $p + q = 8$ and $f(x) = x^2 - 8x + pq$.\nThe vertex height is $f(4) = 16 - 32 + pq = -9$, so $pq = 7$. (Indeed $p$ and $q$ are 1 and 7.)\nAnswering $-9$ confuses $pq$, which is $f(0)$, with the minimum value. Answering $-25$ drops the $-32$ and solves $16 + pq = -9$.',
        hint: 'The vertex lies halfway between the zeros $p$ and $q$. What is $f(0)$ in terms of $p$ and $q$?',
        sprTraps: [
          {
            value: -9,
            type: 'CONCEPT',
            why: '$pq$ is $f(0)$, the $y$-intercept, not the minimum value. You still have to use $f(4) = -9$ to find it.',
          },
          {
            value: -25,
            type: 'CALCULATION',
            why: '$f(4) = 16 - 8(4) + pq$. You dropped the $-32$; solving $16 - 32 + pq = -9$ gives $pq = 7$.',
          },
          {
            value: 8,
            type: 'MISREAD',
            why: '8 is $p + q$, from the axis of symmetry. The question asks for the product $pq$.',
          },
        ],
      },
      {
        id: 'q117',
        difficulty: 'HARD',
        stem: 'The function $f$ is defined by $f(x) = (x^2 - 9)(x + k)$, where $k$ is a constant. The graph of $y = f(x)$ crosses the $y$-axis at $(0, 18)$. What is the product of all the zeros of $f$?',
        choices: ['$-18$', '$-2$', '$9$', '$18$'],
        correct: 0,
        explanation:
          'Use the $y$-intercept: $f(0) = (0 - 9)(0 + k) = -9k = 18$, so $k = -2$.\nThen $f(x) = (x^2 - 9)(x - 2) = (x - 3)(x + 3)(x - 2)$, and the zeros are 3, $-3$ and 2.\nTheir product is $3 \\cdot (-3) \\cdot 2 = -18$.\n"$18$" assumes the product of the zeros equals the $y$-intercept, but for a cubic with leading coefficient 1 they have opposite signs. "$-2$" is the value of $k$. "$9$" uses only the zeros 3 and $-3$ and drops the negative sign.',
        hint: 'Find $k$ from $f(0)$. Then list every zero, including both from $x^2 - 9$.',
        traps: {
          '1': {
            type: 'MISREAD',
            why: '$-2$ is the value of $k$. The zero from $x + k$ is $x = 2$, and there are two more zeros, 3 and $-3$.',
          },
          '2': {
            type: 'CALCULATION',
            why: '$x^2 - 9$ gives two zeros, 3 and $-3$, whose product is $-9$. Then include the third zero, 2.',
          },
          '3': {
            type: 'TRAP',
            why: '18 is $f(0)$. For $(x - a)(x - b)(x - c)$, $f(0) = -abc$, so the product of the zeros is $-18$.',
          },
        },
      },
    ],
  },
};
