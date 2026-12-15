import type { SatDomain } from './types';

/**
 * Math: Algebra. Original SATGenius practice content in the style of the digital SAT.
 */
export const MATH_ALGEBRA: SatDomain = {
  slug: 'algebra',
  title: 'Algebra',
  description:
    'Linear equations, linear functions, systems of linear equations and linear inequalities, in pure form and in real-world contexts.',
  skills: [
    // ---------------------------------------------------------------------------------------------
    {
      slug: 'linear-equations-one-variable',
      title: 'Linear equations in one variable',
      description:
        'Solve linear equations in one variable, decide how many solutions an equation has, and build equations from word problems.',
      lesson: {
        title: 'Solving linear equations in one variable',
        summary:
          'Undo operations in reverse order to isolate the variable, and recognize equations with no solution or infinitely many solutions.',
        objectives: [
          'Solve linear equations with parentheses, fractions and variables on both sides',
          'Decide whether an equation has one, zero or infinitely many solutions',
          'Translate a real-world situation into a linear equation',
          'Find the value of an expression without solving for the variable first',
        ],
        minutes: 10,
        intro:
          'A linear equation in one variable is an equation like $3x - 7 = 11$, where the variable appears only to the first power. These are the warm-up questions of the SAT Math module, but they also hide inside harder problems: almost every algebra question ends with "solve this linear equation".',
        testTip:
          'Expect several of these per test. Read the last line of the question carefully: the SAT often asks for $2x$, $x + 5$ or another expression instead of $x$ itself.',
        concept: {
          heading: 'Keep the equation balanced',
          paragraphs: [
            'Whatever you do to one side, do to the other. Clear parentheses (distribute), clear fractions (multiply both sides by the least common denominator), collect the variable terms on one side and the constants on the other, then divide by the coefficient.',
            'After simplifying, every linear equation looks like $ax = b$. If $a \\ne 0$ there is exactly one solution. If $a = 0$, the equation is either always true ($0 = 0$, infinitely many solutions) or never true (like $0 = 2$, no solution).',
          ],
          math: 'ax + b = cx + d \\;\\Rightarrow\\; (a - c)x = d - b',
          table: {
            headers: ['After simplifying', 'Number of solutions'],
            rows: [
              ['$x = $ a number', 'Exactly one'],
              ['$0 = 0$ (same coefficients, same constants)', 'Infinitely many'],
              ['$0 = $ nonzero (same coefficients, different constants)', 'None'],
            ],
          },
          tip: 'Plug-in check: substitute your answer back into the ORIGINAL equation. On Desmos, type each side as $y = \\ldots$ and read the x-coordinate of the intersection.',
        },
        example: {
          title: 'Fractions on both sides',
          problem: 'Solve $\\frac{x + 1}{2} = \\frac{2x - 3}{5}$.',
          steps: [
            'Multiply both sides by 10, the least common denominator: $5(x + 1) = 2(2x - 3)$.',
            'Distribute: $5x + 5 = 4x - 6$.',
            'Subtract $4x$ from both sides: $x + 5 = -6$.',
            'Subtract 5: $x = -11$.',
            'Check: $\\frac{-10}{2} = -5$ and $\\frac{-25}{5} = -5$. ✓',
          ],
          answer: '$x = -11$',
        },
        reveal: {
          prompt: 'How many solutions does $2(x + 4) = 2x + 8$ have?',
          reveal:
            'Distributing gives $2x + 8 = 2x + 8$, which is true for every $x$: **infinitely many** solutions.',
        },
        warning:
          'When you distribute a negative, the sign changes on EVERY term: $-3(x - 4) = -3x + 12$, not $-3x - 12$.',
        recap: [
          'Distribute, clear fractions, collect like terms, divide.',
          'Same $x$-coefficient on both sides means zero or infinitely many solutions.',
          'Answer the question that is asked, which may be an expression, not $x$.',
        ],
        remember:
          'Simplify to $ax = b$: $a \\ne 0$ gives one solution; $a = 0$ gives none or infinitely many.',
      },
      items: [
        {
          id: 'q01',
          difficulty: 'EASY',
          stem: 'If $3x - 7 = 11$, what is the value of $x$?',
          choices: ['$\\frac{4}{3}$', '6', '18', '$\\frac{11}{3}$'],
          correct: 1,
          explanation:
            'Add 7 to both sides: $3x = 18$. Divide by 3: $x = 6$. Check: $3(6) - 7 = 11$. ✓\n"$\\frac{4}{3}$" comes from subtracting 7 instead of adding it. "18" is the value of $3x$, not $x$. "$\\frac{11}{3}$" ignores the $-7$ entirely.',
          hint: 'Undo the subtraction first, then undo the multiplication.',
          traps: {
            0: {
              type: 'CALCULATION',
              why: 'You subtracted 7 instead of adding it, giving $3x = 4$. To undo $-7$, add 7 to both sides.',
            },
            2: {
              type: 'MISREAD',
              why: '18 is the value of $3x$. The question asks for $x$, so divide by 3.',
            },
            3: {
              type: 'CONCEPT',
              why: 'This ignores the $-7$ and divides 11 by 3. Undo the subtraction first, then the multiplication.',
            },
          },
        },
        {
          id: 'q02',
          difficulty: 'EASY',
          stem: 'What value of $x$ satisfies $5(x + 2) = 35$?',
          choices: ['5', '6.6', '7', '9'],
          correct: 0,
          explanation:
            'Divide both sides by 5: $x + 2 = 7$, so $x = 5$. (Or distribute: $5x + 10 = 35$, $5x = 25$, $x = 5$.)\n"6.6" comes from distributing only to $x$: $5x + 2 = 35$. "7" is the value of $x + 2$. "9" comes from adding 2 instead of subtracting it.',
          hint: 'You can divide both sides by 5 before doing anything else.',
          traps: {
            1: {
              type: 'CALCULATION',
              why: 'You multiplied only $x$ by 5, writing $5x + 2 = 35$. The 5 multiplies the 2 as well: $5x + 10 = 35$.',
            },
            2: {
              type: 'MISREAD',
              why: '7 is the value of $x + 2$. One more step: subtract 2 to get $x$.',
            },
            3: {
              type: 'CALCULATION',
              why: 'From $x + 2 = 7$ you added 2 instead of subtracting it. Undo $+2$ by subtracting 2.',
            },
          },
        },
        {
          id: 'q03',
          difficulty: 'EASY',
          stem: 'A plumber charges a 45-dollar call-out fee plus 30 dollars for each hour of work. A customer’s total bill was 150 dollars. For how many hours did the plumber work?',
          spr: { value: 3.5, tolerance: 0.001, display: '3.5' },
          explanation:
            'Let $h$ be the number of hours. Then $45 + 30h = 150$. Subtract 45: $30h = 105$. Divide by 30: $h = 3.5$.\nA common slip is dividing 150 by 30 to get 5, which forgets the fixed fee.',
          hint: 'The fee is paid once; only the hourly part depends on the number of hours.',
          sprTraps: [
            {
              value: 5,
              type: 'METHOD',
              why: 'Dividing 150 by 30 treats the whole bill as hourly pay. Take off the 45-dollar fee first, then divide by 30.',
            },
            {
              value: 6.5,
              type: 'CALCULATION',
              why: 'You added the fee to the bill: $(150 + 45) \\div 30$. The fee is part of the 150, so subtract it.',
            },
          ],
        },
        {
          id: 'q04',
          difficulty: 'EASY',
          stem: 'A climbing gym charges a one-time sign-up fee of 25 dollars and 18 dollars per month. Which equation can be used to find $m$, the number of months for which the total cost is 205 dollars?',
          choices: ['$25m + 18 = 205$', '$18m - 25 = 205$', '$43m = 205$', '$18m + 25 = 205$'],
          correct: 3,
          explanation:
            'The monthly charge is multiplied by the number of months, $18m$, and the one-time fee is added once: $18m + 25 = 205$.\n"$25m + 18 = 205$" swaps the roles of the fee and the monthly charge. "$18m - 25 = 205$" subtracts the fee instead of adding it. "$43m = 205$" charges the sign-up fee every month.',
          hint: 'Which amount is paid every month, and which is paid only once?',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'This swaps the two amounts: it charges 25 dollars per month and 18 once. The monthly charge is the one multiplied by $m$.',
            },
            1: {
              type: 'CONCEPT',
              why: 'A sign-up fee adds to the cost, so it should be $+25$, not $-25$.',
            },
            2: {
              type: 'METHOD',
              why: 'Adding $18 + 25$ and multiplying by $m$ charges the one-time fee every month. Only the 18 grows with $m$.',
            },
          },
        },
        {
          id: 'q05',
          difficulty: 'MEDIUM',
          stem: 'What is the solution to the equation $\\frac{2x - 1}{3} = \\frac{x + 4}{2}$?',
          choices: ['$-14$', '14', '5', '10'],
          correct: 1,
          explanation:
            'Multiply both sides by 6: $2(2x - 1) = 3(x + 4)$, so $4x - 2 = 3x + 12$. Subtract $3x$ and add 2: $x = 14$. Check: $\\frac{27}{3} = 9$ and $\\frac{18}{2} = 9$. ✓\n"5" comes from cross-multiplying without distributing ($4x - 1 = 3x + 4$). "$-14$" comes from a sign slip when collecting terms (ending with $-x = 14$). "10" comes from subtracting 2 instead of adding it ($x = 12 - 2$).',
          hint: 'Clear both denominators at once by multiplying by their least common multiple.',
          traps: {
            0: {
              type: 'CALCULATION',
              why: 'A sign slipped while moving terms, for example ending with $-x = 14$ and not dividing by $-1$. Solving $4x - 2 = 3x + 12$ carefully gives a positive $x$.',
            },
            2: {
              type: 'CALCULATION',
              why: 'You multiplied only the $x$-terms, writing $4x - 1 = 3x + 4$. Multiply each whole numerator: $2(2x - 1)$ and $3(x + 4)$.',
            },
            3: {
              type: 'CALCULATION',
              why: 'From $x - 2 = 12$ you subtracted 2 instead of adding it. Undo $-2$ by adding 2 to both sides.',
            },
          },
        },
        {
          id: 'q06',
          difficulty: 'MEDIUM',
          stem: 'How many solutions does the equation $4(x - 3) + 2x = 6x - 10$ have?',
          choices: ['Zero', 'Exactly one', 'Exactly two', 'Infinitely many'],
          correct: 0,
          explanation:
            'Simplify the left side: $4x - 12 + 2x = 6x - 12$. The equation becomes $6x - 12 = 6x - 10$. Subtracting $6x$ gives $-12 = -10$, which is never true, so there are zero solutions.\n"Infinitely many" is tempting because the $x$-terms match, but the constants do not. "Exactly one" would need different $x$-coefficients. A linear equation can never have "Exactly two" solutions.',
          hint: 'Simplify the left side completely, then compare it with the right side term by term.',
          traps: {
            1: {
              type: 'CONCEPT',
              why: 'A linear equation usually has one solution, but here the $x$-terms cancel and leave $-12 = -10$, which is never true.',
            },
            2: {
              type: 'CONCEPT',
              why: 'A linear equation can have zero, one or infinitely many solutions, never exactly two.',
            },
            3: {
              type: 'TRAP',
              why: 'Both sides have $6x$, which looks like an identity, but the constants are $-12$ and $-10$. Same $x$-terms with different constants means no solution.',
            },
          },
        },
        {
          id: 'q07',
          difficulty: 'MEDIUM',
          stem: 'If $\\frac{3}{4}x - \\frac{1}{2} = \\frac{2}{3}x + 1$, what is the value of $x$?',
          spr: { value: 18, tolerance: 0.001, display: '18' },
          explanation:
            'Multiply every term by 12: $9x - 6 = 8x + 12$. Subtract $8x$: $x - 6 = 12$. Add 6: $x = 18$.\nCheck: $\\frac{3}{4}(18) - \\frac{1}{2} = 13.5 - 0.5 = 13$ and $\\frac{2}{3}(18) + 1 = 12 + 1 = 13$. ✓',
          hint: 'Multiply every term (including the constants) by the least common denominator of 4, 2 and 3.',
          sprTraps: [
            {
              value: 1.5,
              type: 'CALCULATION',
              why: 'You multiplied only the $x$-terms by 12 and left $-\\frac{1}{2}$ and $1$ as they were. Every term, constants included, must be multiplied.',
            },
            {
              value: 6,
              type: 'CALCULATION',
              why: 'From $x - 6 = 12$ you subtracted 6 instead of adding it. Undo $-6$ by adding 6.',
            },
          ],
        },
        {
          id: 'q08',
          difficulty: 'MEDIUM',
          stem: 'If $7x + 5 = 19$, what is the value of $21x + 10$?',
          choices: ['14', '42', '52', '57'],
          correct: 2,
          explanation:
            'From $7x + 5 = 19$, $7x = 14$. Then $21x = 3(7x) = 42$, so $21x + 10 = 52$.\n"57" multiplies the whole equation by 3 ($21x + 15 = 57$) but then forgets that the question asks for $21x + 10$, not $21x + 15$. "42" is only $21x$. "14" is $7x$.',
          hint: 'How is $21x$ related to $7x$? You do not need to find $x$ itself.',
          traps: {
            0: {
              type: 'MISREAD',
              why: '14 is the value of $7x$. The question asks for $21x + 10$.',
            },
            1: {
              type: 'MISREAD',
              why: '42 is $21x$. You still need to add 10 to answer the question.',
            },
            3: {
              type: 'TRAP',
              why: 'Tripling the equation gives $21x + 15 = 57$, but the question asks for $21x + 10$, which is 5 less.',
            },
          },
        },
        {
          id: 'q09',
          difficulty: 'MEDIUM',
          stem: 'Leo has 380 dollars and spends 22 dollars each week. Ana has 120 dollars and saves an additional 30 dollars each week. After how many weeks will Leo and Ana have the same amount of money?',
          choices: ['5', '$32.5$', '52', '260'],
          correct: 0,
          explanation:
            'After $w$ weeks Leo has $380 - 22w$ and Ana has $120 + 30w$. Set them equal: $380 - 22w = 120 + 30w$. Then $260 = 52w$, so $w = 5$. Check: $380 - 110 = 270$ and $120 + 150 = 270$. ✓\n"$32.5$" treats Leo’s money as increasing ($380 + 22w = 120 + 30w$). "52" is the weekly change in the gap, not the number of weeks. "260" is the starting gap in dollars.',
          hint: 'Write an expression for each person’s money after $w$ weeks. Is Leo’s amount going up or down?',
          traps: {
            1: {
              type: 'CONCEPT',
              why: 'Leo spends money, so his amount goes down: $380 - 22w$. Writing $380 + 22w$ makes both people gain money.',
            },
            2: {
              type: 'TRAP',
              why: '52 is how much the gap between them shrinks each week. Divide the 260-dollar gap by 52 to get the number of weeks.',
            },
            3: {
              type: 'MISREAD',
              why: '260 is the starting difference in dollars, not a number of weeks.',
            },
          },
        },
        {
          id: 'q10',
          difficulty: 'HARD',
          stem: 'In the equation $k(x - 2) = 3x + 8$, $k$ is a constant. If the equation has no solution, what is the value of $k$?',
          choices: ['$-4$', '$-3$', '0', '3'],
          correct: 3,
          explanation:
            'Distribute: $kx - 2k = 3x + 8$. A linear equation has no solution when the $x$-coefficients are equal but the constants are different. So $k = 3$, which gives $3x - 6 = 3x + 8$, i.e. $-6 = 8$: never true. ✓\n"$-4$" makes the constants equal ($-2k = 8$), but then $-4x + 8 = 3x + 8$ has exactly one solution, $x = 0$. "$-3$" is a sign error. "0" gives $0 = 3x + 8$, which has the solution $x = -\\frac{8}{3}$.',
          hint: 'After distributing, what has to be true about the coefficients of $x$ on each side for the $x$-terms to cancel?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'This makes the constants equal ($-2k = 8$), but then $-4x + 8 = 3x + 8$ has exactly one solution, $x = 0$. No solution needs equal $x$-coefficients.',
            },
            1: {
              type: 'CALCULATION',
              why: 'A sign slip: matching $kx$ with $3x$ gives $k = 3$, not $-3$. With $k = -3$ the coefficients differ, so there is one solution.',
            },
            2: {
              type: 'CONCEPT',
              why: 'With $k = 0$ the left side is 0, and $0 = 3x + 8$ still has the solution $x = -\\frac{8}{3}$.',
            },
          },
        },
        {
          id: 'q11',
          difficulty: 'HARD',
          stem: 'In the equation $a(3x - 4) + 2 = 12x + b$, $a$ and $b$ are constants. If the equation has infinitely many solutions, what is the value of $b$?',
          spr: { value: -14, tolerance: 0.001, display: '-14' },
          explanation:
            'Distribute: $3ax - 4a + 2 = 12x + b$. For infinitely many solutions both sides must be identical. Matching $x$-coefficients: $3a = 12$, so $a = 4$. Matching constants: $b = -4a + 2 = -16 + 2 = -14$.\nA common mistake is to stop at $a = 4$ or to forget the $+2$ and answer $-16$.',
          hint: 'Infinitely many solutions means the two sides are the same expression. Match the $x$-terms first, then the constants.',
          sprTraps: [
            {
              value: -16,
              type: 'CALCULATION',
              why: 'You matched $b$ with $-4a$ and forgot the $+2$ on the left side: $b = -16 + 2 = -14$.',
            },
            {
              value: 4,
              type: 'MISREAD',
              why: '4 is the value of $a$. The question asks for $b$, which comes from matching the constants.',
            },
          ],
        },
        {
          id: 'q12',
          difficulty: 'HARD',
          stem: 'A jacket is on sale for 20% off its original price. A customer also uses a coupon that takes 6 dollars off the sale price, and then 8% sales tax is added to that amount. The customer pays 45.36 dollars in total. What was the original price of the jacket?',
          choices: ['42 dollars', '58.50 dollars', '60 dollars', '64.20 dollars'],
          correct: 2,
          explanation:
            'Let $p$ be the original price. Sale price: $0.8p$. After the coupon: $0.8p - 6$. After tax: $1.08(0.8p - 6) = 45.36$.\nDivide by 1.08: $0.8p - 6 = 42$. Add 6: $0.8p = 48$. Divide by 0.8: $p = 60$.\n"42 dollars" is the amount before tax, after the discount and coupon. "58.50 dollars" applies the coupon before the discount ($0.8(p - 6) = 42$). "64.20 dollars" ignores the tax and adds 6 to the total paid: $(45.36 + 6) \\div 0.8$.',
          hint: 'Write the price after each step as an expression in $p$, then undo the steps in reverse order.',
          traps: {
            0: {
              type: 'TRAP',
              why: '42 is the price after the discount and coupon but before tax. Keep undoing steps until you reach the original price.',
            },
            1: {
              type: 'METHOD',
              why: 'You took the coupon off before the 20% discount: $0.8(p - 6) = 42$. The discount comes first, then the coupon.',
            },
            3: {
              type: 'METHOD',
              why: 'This skips the tax step: $(45.36 + 6) \\div 0.8$. Divide by 1.08 first to remove the tax.',
            },
          },
        },
      ],
    },
    // ---------------------------------------------------------------------------------------------
    {
      slug: 'linear-functions',
      title: 'Linear functions',
      description:
        'Evaluate and build linear functions from tables, points and contexts, and interpret slope and intercepts.',
      lesson: {
        title: 'Linear functions: rate of change and starting value',
        summary:
          'A linear function changes by the same amount for every 1-unit step in the input. Its slope is the rate and its intercept is the starting value.',
        objectives: [
          'Write a linear function from two points, a table or a description',
          'Evaluate $f(x)$ and solve $f(x) = k$',
          'Interpret slope and intercepts in a real-world context',
        ],
        minutes: 12,
        intro:
          'A linear function has the form $f(x) = mx + b$. On the SAT you will see them as formulas, tables and stories: a phone plan, a draining tank, a car losing value. The key skill is knowing what $m$ and $b$ *mean*.',
        testTip:
          'Interpretation questions ("What does 225 represent?") are common. Always attach units: slope is "output units per input unit".',
        concept: {
          heading: 'Slope and intercept',
          paragraphs: [
            'The slope $m$ is the change in output for each increase of 1 in the input. From two points, $m = \\frac{y_2 - y_1}{x_2 - x_1}$.',
            'The intercept $b = f(0)$ is the output when the input is 0: often a starting amount, a fixed fee or an initial value.',
          ],
          math: 'f(x) = mx + b, \\qquad m = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}',
          list: [
            'Slope positive: output increases. Slope negative: output decreases.',
            'In a table with equal steps in $x$, divide the change in $y$ by the change in $x$, not just the step in $y$.',
            'The solution of $f(x) = 0$ is the $x$-intercept, e.g. a break-even point.',
          ],
          tip: 'Desmos: type the table of points, then $y_1 \\sim mx_1 + b$ to get the exact line. Or simply plug each answer choice into the given points.',
        },
        example: {
          title: 'Building a function from two points',
          problem: 'A linear function has $f(2) = 9$ and $f(5) = 18$. Find $f(x)$.',
          steps: [
            'Slope: $m = \\frac{18 - 9}{5 - 2} = \\frac{9}{3} = 3$.',
            'Use $f(2) = 9$: $9 = 3(2) + b$, so $b = 3$.',
            'So $f(x) = 3x + 3$. Check: $f(5) = 15 + 3 = 18$. ✓',
          ],
          answer: '$f(x) = 3x + 3$',
        },
        reveal: {
          prompt:
            'A pool is filled using $V(t) = 400 + 25t$ gallons after $t$ minutes. What does 25 mean?',
          reveal:
            'The pool gains **25 gallons per minute**. The 400 is the amount of water at $t = 0$.',
        },
        warning:
          'In a table where $x$ goes up by 2 each row, the change in $y$ per row is NOT the slope. Divide by the change in $x$.',
        recap: [
          'Slope = change in output ÷ change in input, with units.',
          'Intercept = value when input is 0.',
          'Check any candidate function against at least two given points.',
        ],
        remember: 'Slope is a rate ("per"), intercept is a starting value ("at 0").',
      },
      items: [
        {
          id: 'q01',
          difficulty: 'EASY',
          stem: 'The function $f$ is defined by $f(x) = 4x - 9$. What is the value of $f(3)$?',
          choices: ['$-5$', '3', '12', '21'],
          correct: 1,
          explanation:
            'Substitute $x = 3$: $f(3) = 4(3) - 9 = 12 - 9 = 3$.\n"21" adds 9 instead of subtracting it. "12" stops at $4(3)$. "$-5$" evaluates $f(1)$ instead of $f(3)$.',
          hint: 'Replace every $x$ with 3.',
          traps: {
            0: { type: 'MISREAD', why: '$-5$ is $f(1) = 4 - 9$. Substitute 3 for $x$, not 1.' },
            2: { type: 'CALCULATION', why: '12 is only $4(3)$. You still need to subtract 9.' },
            3: {
              type: 'CALCULATION',
              why: 'You added 9 instead of subtracting it: $12 + 9 = 21$.',
            },
          },
        },
        {
          id: 'q02',
          difficulty: 'EASY',
          stem: 'A line passes through the points $(2, 5)$ and $(6, 17)$. What is the slope of the line?',
          choices: ['$-3$', '$\\frac{1}{3}$', '3', '12'],
          correct: 2,
          explanation:
            'Slope $= \\frac{17 - 5}{6 - 2} = \\frac{12}{4} = 3$.\n"$\\frac{1}{3}$" divides the change in $x$ by the change in $y$ (upside down). "$-3$" mixes the order of subtraction between numerator and denominator. "12" is only the change in $y$.',
          hint: 'Slope is rise over run: change in $y$ divided by change in $x$.',
          traps: {
            0: {
              type: 'CALCULATION',
              why: 'You subtracted in opposite orders on top and bottom, such as $\\frac{17 - 5}{2 - 6}$. Use the same point first in both.',
            },
            1: {
              type: 'CONCEPT',
              why: 'This is run over rise, $\\frac{4}{12}$. Slope is the change in $y$ divided by the change in $x$.',
            },
            3: {
              type: 'METHOD',
              why: '12 is the change in $y$ alone. Divide it by the change in $x$, which is 4.',
            },
          },
        },
        {
          id: 'q03',
          difficulty: 'EASY',
          stem: 'The fare, in dollars, for a taxi ride of $m$ miles is given by $f(m) = 2.5m + 4$. If a ride costs 19 dollars, how many miles long was the ride?',
          spr: { value: 6, tolerance: 0.001, display: '6' },
          explanation:
            'Solve $2.5m + 4 = 19$. Subtract 4: $2.5m = 15$. Divide by 2.5: $m = 6$.\nNote the question gives the output (19) and asks for the input, so you solve $f(m) = 19$ rather than computing $f(19)$.',
          hint: 'You are told the value of $f(m)$, not the value of $m$.',
          sprTraps: [
            {
              value: 51.5,
              type: 'MISREAD',
              why: 'You computed $f(19)$. The 19 dollars is the output, so solve $f(m) = 19$ instead.',
            },
            {
              value: 9.2,
              type: 'CALCULATION',
              why: 'You added 4 to 19 instead of subtracting it: $23 \\div 2.5$. Subtract the 4 first.',
            },
            {
              value: 7.6,
              type: 'METHOD',
              why: 'Dividing 19 by 2.5 ignores the fixed 4 dollars. Subtract 4 before dividing.',
            },
          ],
        },
        {
          id: 'q04',
          difficulty: 'EASY',
          stem: 'A candle is 30 centimeters tall when it is lit, and it burns down at a constant rate of 1.5 centimeters per hour. Which function gives the height $h(t)$, in centimeters, of the candle $t$ hours after it is lit?',
          choices: [
            '$h(t) = 1.5t - 30$',
            '$h(t) = 30 + 1.5t$',
            '$h(t) = 30t - 1.5$',
            '$h(t) = 30 - 1.5t$',
          ],
          correct: 3,
          explanation:
            'The height starts at 30 (the value at $t = 0$) and decreases by 1.5 each hour, so $h(t) = 30 - 1.5t$.\n"$h(t) = 30 + 1.5t$" makes the candle grow. "$h(t) = 30t - 1.5$" swaps the starting height and the rate. "$h(t) = 1.5t - 30$" gives a height of $-30$ at the start.',
          hint: 'What is the height at $t = 0$? Does the height go up or down as time passes?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'At $t = 0$ this gives $-30$, and it grows over time. The height starts at 30 and goes down.',
            },
            1: {
              type: 'MISREAD',
              why: 'The candle burns down, so the height decreases. $+1.5t$ would make the candle grow.',
            },
            2: {
              type: 'CONCEPT',
              why: 'This swaps the roles: the rate, 1.5, is what multiplies $t$, and the start, 30, is the constant.',
            },
          },
        },
        {
          id: 'q05',
          difficulty: 'MEDIUM',
          passage: '| $x$ | 1 | 3 | 5 | 7 |\n| $f(x)$ | 7 | 13 | 19 | 25 |',
          stem: 'The table shows some values of the linear function $f$. Which equation defines $f$?',
          choices: ['$f(x) = 3x + 4$', '$f(x) = 6x + 1$', '$f(x) = 3x + 7$', '$f(x) = 4x + 3$'],
          correct: 0,
          explanation:
            'When $x$ increases by 2, $f(x)$ increases by 6, so the slope is $\\frac{6}{2} = 3$. Using $(1, 7)$: $7 = 3(1) + b$, so $b = 4$. Thus $f(x) = 3x + 4$. Check: $f(7) = 21 + 4 = 25$. ✓\n"$f(x) = 6x + 1$" uses the change per row (6) as the slope; it matches $(1, 7)$ but gives $f(3) = 19$. "$f(x) = 3x + 7$" uses the first table value as the intercept, but 7 is $f(1)$, not $f(0)$. "$f(x) = 4x + 3$" also works only for $x = 1$.',
          hint: 'The $x$-values go up by 2, not by 1. Test your answer on at least two columns.',
          traps: {
            1: {
              type: 'METHOD',
              why: '6 is the change per row, but $x$ goes up by 2 each row. The slope is $\\frac{6}{2} = 3$.',
            },
            2: {
              type: 'CONCEPT',
              why: '7 is $f(1)$, not $f(0)$. The intercept is the value at $x = 0$.',
            },
            3: {
              type: 'TRAP',
              why: 'This fits the first column, $(1, 7)$, but gives $f(3) = 15$, not 13. Always check a second point.',
            },
          },
        },
        {
          id: 'q06',
          difficulty: 'MEDIUM',
          stem: 'The value $V$, in dollars, of an electric scooter $t$ years after it was bought is modeled by $V(t) = 1800 - 225t$. What is the best interpretation of 225 in this context?',
          choices: [
            'The value of the scooter when it was bought, in dollars',
            'The decrease in the value of the scooter each year, in dollars',
            'The number of years until the scooter is worth nothing',
            'The value of the scooter after one year, in dollars',
          ],
          correct: 1,
          explanation:
            '225 is the coefficient of $t$, so it is the rate of change: each year, the value drops by 225 dollars.\n"The value of the scooter when it was bought" is $V(0) = 1800$. "The number of years until the scooter is worth nothing" is $1800 \\div 225 = 8$. "The value of the scooter after one year" is $V(1) = 1575$.',
          hint: 'Which number is multiplied by $t$? What happens to $V$ when $t$ increases by 1?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'The value when bought is $V(0) = 1800$, the constant term. 225 multiplies $t$, so it is a rate.',
            },
            2: {
              type: 'TRAP',
              why: 'The scooter is worth nothing after $1800 \\div 225 = 8$ years. That uses 225, but 225 itself is the yearly drop.',
            },
            3: {
              type: 'TRAP',
              why: 'The value after one year is $1800 - 225 = 1575$. 225 is how much the value falls each year.',
            },
          },
        },
        {
          id: 'q07',
          difficulty: 'MEDIUM',
          stem: 'For the linear function $f$, $f(2) = 11$ and $f(6) = -1$. What is the value of $f(0)$?',
          spr: { value: 17, tolerance: 0.001, display: '17' },
          explanation:
            'Slope: $\\frac{-1 - 11}{6 - 2} = \\frac{-12}{4} = -3$. Going from $x = 2$ back to $x = 0$ is a change of $-2$, so $f$ changes by $(-3)(-2) = +6$: $f(0) = 11 + 6 = 17$.\nCheck with the equation $f(x) = -3x + 17$: $f(6) = -18 + 17 = -1$. ✓',
          hint: 'Find the slope first, then step from a known point back to $x = 0$.',
          sprTraps: [
            {
              value: 5,
              type: 'CALCULATION',
              why: 'You stepped from $x = 2$ to $x = 0$ in the wrong direction: going left with slope $-3$ raises $f$ by 6, so add 6.',
            },
            {
              value: 14,
              type: 'CALCULATION',
              why: 'You moved only one unit left. From $x = 2$ to $x = 0$ is two units, so the change is $2 \\times 3 = 6$.',
            },
          ],
        },
        {
          id: 'q08',
          difficulty: 'MEDIUM',
          stem: 'The function $g$ is defined by $g(x) = ax + 5$, where $a$ is a constant. If $g(4) = -7$, what is the value of $g(-2)$?',
          choices: ['$-3$', '$-1$', '5', '11'],
          correct: 3,
          explanation:
            'From $g(4) = -7$: $4a + 5 = -7$, so $4a = -12$ and $a = -3$. Then $g(-2) = -3(-2) + 5 = 6 + 5 = 11$.\n"$-3$" is the value of $a$, not $g(-2)$. "$-1$" comes from $-3 \\cdot 2 + 5$, dropping the negative sign on the input. "5" is $g(0)$.',
          hint: 'Use the given point to find $a$ first.',
          traps: {
            0: { type: 'MISREAD', why: '$-3$ is the value of $a$. Use it to compute $g(-2)$.' },
            1: {
              type: 'CALCULATION',
              why: 'You dropped the sign of the input: $-3 \\cdot 2 + 5$. With $x = -2$, $-3(-2) = 6$.',
            },
            2: {
              type: 'CONCEPT',
              why: '5 is $g(0)$, the intercept. You need the value at $x = -2$, which depends on $a$.',
            },
          },
        },
        {
          id: 'q09',
          difficulty: 'MEDIUM',
          stem: 'A water tank holds 1,200 liters and is drained at a constant rate. After 15 minutes, the tank holds 870 liters. Which function gives the number of liters $W(t)$ in the tank $t$ minutes after draining begins?',
          choices: [
            '$W(t) = 1200 - 58t$',
            '$W(t) = 870 - 22t$',
            '$W(t) = 1200 - 22t$',
            '$W(t) = 1200 + 22t$',
          ],
          correct: 2,
          explanation:
            'In 15 minutes the tank loses $1200 - 870 = 330$ liters, so the rate is $330 \\div 15 = 22$ liters per minute. It starts at 1,200, so $W(t) = 1200 - 22t$. Check: $W(15) = 1200 - 330 = 870$. ✓\n"$W(t) = 1200 - 58t$" uses $870 \\div 15 = 58$, the remaining amount instead of the amount drained. "$W(t) = 870 - 22t$" uses the 15-minute amount as the starting value. "$W(t) = 1200 + 22t$" has the tank filling.',
          hint: 'How many liters left the tank in those 15 minutes?',
          traps: {
            0: {
              type: 'METHOD',
              why: '$870 \\div 15 = 58$ uses the water left, not the water drained. The tank lost $1200 - 870 = 330$ liters.',
            },
            1: {
              type: 'CONCEPT',
              why: '870 is the amount after 15 minutes. The starting value, at $t = 0$, is 1,200.',
            },
            3: {
              type: 'MISREAD',
              why: 'The tank is being drained, so the amount goes down. $+22t$ would mean it is filling.',
            },
          },
        },
        {
          id: 'q10',
          difficulty: 'HARD',
          stem: 'For the linear function $f$, $f(x + 3) = f(x) + 12$ for all values of $x$, and $f(1) = 5$. What is the value of $f(10)$?',
          choices: ['40', '41', '113', '125'],
          correct: 1,
          explanation:
            'An increase of 3 in $x$ raises $f$ by 12, so the slope is $\\frac{12}{3} = 4$. From $x = 1$ to $x = 10$ is an increase of 9, so $f(10) = 5 + 4(9) = 41$. (Equivalently $f(x) = 4x + 1$.)\n"113" treats 12 as the change per 1 unit: $5 + 12 \\cdot 9$. "40" is $4 \\cdot 10$, forgetting the intercept. "125" is $12 \\cdot 10 + 5$.',
          hint: 'The equation tells you how much $f$ changes when $x$ goes up by 3. What does that make the slope?',
          traps: {
            0: {
              type: 'CALCULATION',
              why: '$4 \\cdot 10 = 40$ uses $f(x) = 4x$ and drops the intercept. Since $f(1) = 5$, the function is $4x + 1$.',
            },
            2: {
              type: 'CONCEPT',
              why: 'You used 12 as the change per 1 unit. The 12 is the change over 3 units, so the slope is 4.',
            },
            3: {
              type: 'METHOD',
              why: '$12 \\cdot 10 + 5$ treats 12 as the slope and 5 as the intercept. Neither is right: 5 is $f(1)$, and 12 is the change over 3 units.',
            },
          },
        },
        {
          id: 'q11',
          difficulty: 'HARD',
          stem: 'For the linear function $k$, $k(5) - k(1) = 18$ and $k(0) = -4$. What is the value of $k(3)$?',
          spr: { value: 9.5, tolerance: 0.001, display: '19/2' },
          explanation:
            'An increase of 4 in the input raises $k$ by 18, so the slope is $\\frac{18}{4} = 4.5$. With intercept $-4$, $k(x) = 4.5x - 4$, so $k(3) = 13.5 - 4 = 9.5$, or $\\frac{19}{2}$.\nA frequent error is using 18 as the slope, which gives 50.',
          hint: '$k(5) - k(1)$ is the change in output over what change in input?',
          sprTraps: [
            {
              value: 50,
              type: 'CONCEPT',
              why: 'You used 18 as the slope. 18 is the change over 4 units of input, so the slope is $\\frac{18}{4} = 4.5$.',
            },
            {
              value: 13.5,
              type: 'CALCULATION',
              why: '$4.5 \\cdot 3 = 13.5$ forgets the intercept. Add $k(0) = -4$.',
            },
            {
              value: 17.5,
              type: 'CALCULATION',
              why: 'You added 4 instead of subtracting it. The intercept is $k(0) = -4$.',
            },
          ],
        },
        {
          id: 'q12',
          difficulty: 'HARD',
          stem: 'A bakery’s daily profit $P$, in dollars, from selling $n$ loaves of bread is modeled by $P(n) = an - c$, where $a$ and $c$ are positive constants. Selling 50 loaves gives a profit of 150 dollars, and selling 80 loaves gives a profit of 600 dollars. How many loaves must the bakery sell in a day to break even, that is, to make a profit of 0 dollars?',
          choices: ['40', '10', '15', '600'],
          correct: 0,
          explanation:
            'Slope: $a = \\frac{600 - 150}{80 - 50} = \\frac{450}{30} = 15$ dollars per loaf. From $15(50) - c = 150$: $c = 600$. Break even: $15n - 600 = 0$, so $n = 40$.\n"10" is $150 \\div 15$, the number of loaves *beyond* break-even needed to earn 150 dollars. "15" is the profit per loaf, $a$. "600" is the fixed daily cost, $c$.',
          hint: 'Find $a$ from the two data points, then find $c$, then solve $P(n) = 0$.',
          traps: {
            1: {
              type: 'CONCEPT',
              why: '$150 \\div 15 = 10$ is how many loaves past break-even earn 150 dollars. Break-even is where $P(n) = 0$.',
            },
            2: {
              type: 'MISREAD',
              why: '15 is $a$, the profit per extra loaf. The question asks for a number of loaves.',
            },
            3: {
              type: 'TRAP',
              why: '600 is the fixed cost $c$, and it is also the profit at 80 loaves. Neither is the break-even number of loaves.',
            },
          },
        },
      ],
    },
    // ---------------------------------------------------------------------------------------------
    {
      slug: 'linear-equations-two-variables',
      title: 'Linear equations in two variables',
      description:
        'Work with lines in the forms $y = mx + b$ and $Ax + By = C$: slopes, intercepts, parallel and perpendicular lines, and contexts with two quantities.',
      lesson: {
        title: 'Lines and two-variable equations',
        summary:
          'An equation like $Ax + By = C$ describes every combination of two quantities that works, and its graph is a line.',
        objectives: [
          'Convert between standard form and slope-intercept form',
          'Write the equation of a line from two points or a point and a slope',
          'Use slopes of parallel and perpendicular lines',
          'Interpret intercepts and coefficients in a context',
        ],
        minutes: 12,
        intro:
          'Two-variable linear equations describe trade-offs: tickets of two types, two ingredients on a budget. Every solution $(x, y)$ is a point on a line, and the SAT tests both the algebra and the meaning.',
        testTip:
          'Know the shortcut: the slope of $Ax + By = C$ is $-\\frac{A}{B}$. It saves time on parallel/perpendicular questions.',
        concept: {
          heading: 'Forms of a line',
          paragraphs: [
            'Slope-intercept form $y = mx + b$ shows the slope $m$ and $y$-intercept $b$. Point-slope form $y - y_1 = m(x - x_1)$ is fastest when you know a point and the slope.',
            'Standard form $Ax + By = C$ is natural in contexts like "price × quantity + price × quantity = total". Its intercepts are easy: set $x = 0$ to get $y = \\frac{C}{B}$, set $y = 0$ to get $x = \\frac{C}{A}$.',
            'Parallel lines have equal slopes. Perpendicular lines have slopes whose product is $-1$ (negative reciprocals).',
          ],
          math: 'Ax + By = C \\;\\Rightarrow\\; y = -\\frac{A}{B}x + \\frac{C}{B}',
          tip: 'Desmos: type the equation exactly as given (standard form works) and click the intercepts. To test a point, just substitute it.',
        },
        example: {
          title: 'A line through two points',
          problem: 'Find the equation of the line through $(1, 4)$ and $(3, -2)$.',
          steps: [
            'Slope: $m = \\frac{-2 - 4}{3 - 1} = \\frac{-6}{2} = -3$.',
            'Point-slope with $(1, 4)$: $y - 4 = -3(x - 1)$.',
            'Simplify: $y = -3x + 3 + 4 = -3x + 7$.',
            'Check $(3, -2)$: $-9 + 7 = -2$. ✓',
          ],
          answer: '$y = -3x + 7$',
        },
        reveal: {
          prompt: 'What is the slope of a line perpendicular to $y = -\\frac{4}{5}x + 2$?',
          reveal: 'Flip and change sign: $\\frac{5}{4}$.',
        },
        warning:
          'In point-slope form, the sign inside the parentheses is the opposite of the coordinate: the point $(-2, 7)$ gives $y - 7 = m(x + 2)$.',
        recap: [
          'Slope of $Ax + By = C$ is $-\\frac{A}{B}$.',
          'Parallel: same slope. Perpendicular: negative reciprocal slopes.',
          'An intercept means one of the two quantities is zero.',
        ],
        remember:
          'Every point on the line is a solution, and every solution is a point on the line.',
      },
      items: [
        {
          id: 'q01',
          difficulty: 'EASY',
          stem: 'What is the slope of the line with equation $2x + 5y = 20$?',
          choices: ['$-\\frac{2}{5}$', '$\\frac{2}{5}$', '$-\\frac{5}{2}$', '4'],
          correct: 0,
          explanation:
            'Solve for $y$: $5y = -2x + 20$, so $y = -\\frac{2}{5}x + 4$. The slope is $-\\frac{2}{5}$.\n"$\\frac{2}{5}$" drops the negative sign when moving $2x$ across. "$-\\frac{5}{2}$" flips the fraction. "4" is the $y$-intercept.',
          hint: 'Rewrite the equation in the form $y = mx + b$.',
          traps: {
            1: {
              type: 'CALCULATION',
              why: 'Moving $2x$ to the other side makes it $-2x$, so the slope is negative.',
            },
            2: {
              type: 'METHOD',
              why: 'This flips the fraction. The slope of $Ax + By = C$ is $-\\frac{A}{B}$, not $-\\frac{B}{A}$.',
            },
            3: { type: 'MISREAD', why: '4 is the $y$-intercept. The question asks for the slope.' },
          },
        },
        {
          id: 'q02',
          difficulty: 'EASY',
          stem: 'Which point lies on the line $y = 3x - 4$?',
          choices: ['$(0, 4)$', '$(1, -7)$', '$(2, 2)$', '$(3, 9)$'],
          correct: 2,
          explanation:
            'Substitute $x = 2$: $y = 3(2) - 4 = 2$, so $(2, 2)$ is on the line.\n"$(0, 4)$" has the wrong sign on the intercept (the line gives $-4$). "$(1, -7)$" gives $3 - 4 = -1$, not $-7$. "$(3, 9)$" gives $9 - 4 = 5$, not 9.',
          hint: 'Plug each $x$-value into the equation and compare with the $y$-value.',
          traps: {
            0: {
              type: 'CALCULATION',
              why: 'At $x = 0$, $y = -4$, not 4. Check the sign of the constant.',
            },
            1: {
              type: 'CALCULATION',
              why: 'At $x = 1$, $y = 3 - 4 = -1$. Getting $-7$ means a sign slip, as in $-3 - 4$.',
            },
            3: {
              type: 'CALCULATION',
              why: 'This point fits $y = 3x$ and ignores the $-4$. At $x = 3$, $y = 5$.',
            },
          },
        },
        {
          id: 'q03',
          difficulty: 'EASY',
          stem: 'In the $xy$-plane, what is the $y$-coordinate of the $y$-intercept of the line $4x - 2y = 10$?',
          spr: { value: -5, tolerance: 0.001, display: '-5' },
          explanation:
            'At the $y$-intercept, $x = 0$: $-2y = 10$, so $y = -5$.\nA common slip is answering 5 (dropping the negative) or 2.5 (the $x$-intercept, found by setting $y = 0$).',
          hint: 'Which coordinate is 0 at a $y$-intercept?',
          sprTraps: [
            {
              value: 5,
              type: 'CALCULATION',
              why: 'From $-2y = 10$, divide by $-2$: $y = -5$. Dropping the sign gives 5.',
            },
            {
              value: 2.5,
              type: 'MISREAD',
              why: '2.5 is the $x$-intercept, found by setting $y = 0$. For the $y$-intercept, set $x = 0$.',
            },
          ],
        },
        {
          id: 'q04',
          difficulty: 'EASY',
          stem: 'A theater sells adult tickets for 12 dollars each and child tickets for 7 dollars each. One evening, ticket sales totaled 410 dollars. If $a$ is the number of adult tickets and $c$ is the number of child tickets sold, which equation represents this situation?',
          choices: [
            '$7a + 12c = 410$',
            '$12a + 7c = 410$',
            '$19(a + c) = 410$',
            '$12a - 7c = 410$',
          ],
          correct: 1,
          explanation:
            'Money from adults is $12a$ and money from children is $7c$; together they make 410: $12a + 7c = 410$.\n"$7a + 12c = 410$" swaps the prices. "$19(a + c) = 410$" charges every person both prices. "$12a - 7c = 410$" subtracts the child revenue.',
          hint: 'Price times number sold gives the money from each kind of ticket.',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'This swaps the prices: adult tickets cost 12 dollars, so $a$ goes with 12.',
            },
            2: {
              type: 'METHOD',
              why: '$19(a + c)$ charges every person both prices. Each group pays its own price.',
            },
            3: {
              type: 'CONCEPT',
              why: 'Both kinds of tickets bring in money, so the revenues add. Subtracting $7c$ makes no sense here.',
            },
          },
        },
        {
          id: 'q05',
          difficulty: 'MEDIUM',
          stem: 'A line in the $xy$-plane passes through the points $(-2, 7)$ and $(4, -5)$. Which equation defines the line?',
          choices: ['$y = -2x + 11$', '$y = 2x + 11$', '$y = -\\frac{1}{2}x + 6$', '$y = -2x + 3$'],
          correct: 3,
          explanation:
            'Slope: $\\frac{-5 - 7}{4 - (-2)} = \\frac{-12}{6} = -2$. Using $(-2, 7)$: $7 = -2(-2) + b = 4 + b$, so $b = 3$. The line is $y = -2x + 3$. Check $(4, -5)$: $-8 + 3 = -5$. ✓\n"$y = -2x + 11$" comes from writing $y - 7 = -2(x - 2)$, using the wrong sign for the point. "$y = 2x + 11$" and "$y = -\\frac{1}{2}x + 6$" both pass through $(-2, 7)$ but not through $(4, -5)$: they have the wrong slope.',
          hint: 'A correct equation must work for BOTH points. Test the second point too.',
          traps: {
            0: {
              type: 'CALCULATION',
              why: 'You wrote $y - 7 = -2(x - 2)$, but the point has $x = -2$, so it should be $x + 2$.',
            },
            1: {
              type: 'CALCULATION',
              why: 'This line passes through $(-2, 7)$ but the slope sign is wrong. $y$ falls from 7 to $-5$ as $x$ rises, so the slope is negative.',
            },
            2: {
              type: 'CONCEPT',
              why: 'This uses run over rise, $-\\frac{6}{12}$. Slope is change in $y$ over change in $x$: $\\frac{-12}{6} = -2$.',
            },
          },
        },
        {
          id: 'q06',
          difficulty: 'MEDIUM',
          stem: 'Line $\\ell$ is perpendicular to the line $y = \\frac{2}{3}x + 1$ and passes through the point $(4, 1)$. What is the $y$-coordinate of the $y$-intercept of line $\\ell$?',
          spr: { value: 7, tolerance: 0.001, display: '7' },
          explanation:
            'The perpendicular slope is the negative reciprocal of $\\frac{2}{3}$, which is $-\\frac{3}{2}$. Then $1 = -\\frac{3}{2}(4) + b = -6 + b$, so $b = 7$.\nUsing the slope $\\frac{3}{2}$ (forgetting the sign) gives $-5$; using the parallel slope $\\frac{2}{3}$ gives $-\\frac{5}{3}$.',
          hint: 'Perpendicular slopes are negative reciprocals. Then use the point to find $b$.',
          sprTraps: [
            {
              value: -5,
              type: 'CALCULATION',
              why: 'You flipped the fraction to $\\frac{3}{2}$ but did not change the sign. A perpendicular slope is the negative reciprocal, $-\\frac{3}{2}$.',
            },
            {
              value: -5 / 3,
              type: 'CONCEPT',
              why: 'You used the same slope, $\\frac{2}{3}$, which gives a parallel line. Perpendicular slopes are negative reciprocals.',
            },
          ],
        },
        {
          id: 'q07',
          difficulty: 'MEDIUM',
          stem: 'A caterer buys $x$ pounds of chicken at 5 dollars per pound and $y$ pounds of rice at 2 dollars per pound, spending exactly 140 dollars, so $5x + 2y = 140$. What is the best interpretation of the $x$-intercept of the graph of this equation in the $xy$-plane?',
          choices: [
            'If the caterer buys no rice, she can buy 28 pounds of chicken.',
            'If the caterer buys no chicken, she can buy 70 pounds of rice.',
            'Chicken costs 28 dollars per pound.',
            'The caterer buys 28 pounds of chicken and 70 pounds of rice.',
          ],
          correct: 0,
          explanation:
            'At the $x$-intercept, $y = 0$ (no rice). Then $5x = 140$, so $x = 28$ pounds of chicken.\n"If the caterer buys no chicken, she can buy 70 pounds of rice" describes the $y$-intercept, $(0, 70)$. "Chicken costs 28 dollars per pound" confuses an amount with a price (chicken costs 5 dollars per pound). "28 pounds of chicken and 70 pounds of rice" would cost $140 + 140 = 280$ dollars, so it is not even a solution.',
          hint: 'On the $x$-intercept, what is the value of $y$, and what does $y$ count here?',
          traps: {
            1: {
              type: 'MISREAD',
              why: 'No chicken means $x = 0$, which is the $y$-intercept. The question asks about the $x$-intercept.',
            },
            2: {
              type: 'CONCEPT',
              why: '28 is an amount in pounds, not a price. Chicken costs 5 dollars per pound.',
            },
            3: {
              type: 'TRAP',
              why: 'This mixes the two intercepts into one purchase. That would cost 280 dollars, so it is not even on the line.',
            },
          },
        },
        {
          id: 'q08',
          difficulty: 'MEDIUM',
          stem: 'Which of the following equations represents a line that is parallel to the line $3x - 4y = 8$?',
          choices: ['$4x - 3y = 5$', '$3x + 4y = 8$', '$6x - 8y = 1$', '$4x + 3y = 2$'],
          correct: 2,
          explanation:
            'The slope of $3x - 4y = 8$ is $-\\frac{3}{-4} = \\frac{3}{4}$. For $6x - 8y = 1$ the slope is $-\\frac{6}{-8} = \\frac{3}{4}$, the same, and the lines are different, so they are parallel.\n"$4x - 3y = 5$" has slope $\\frac{4}{3}$ (coefficients swapped). "$3x + 4y = 8$" has slope $-\\frac{3}{4}$. "$4x + 3y = 2$" has slope $-\\frac{4}{3}$, which makes it perpendicular, not parallel.',
          hint: 'Find the slope of each line using $-\\frac{A}{B}$ and compare.',
          traps: {
            0: {
              type: 'METHOD',
              why: 'Swapping the coefficients flips the slope to $\\frac{4}{3}$. Parallel lines need the same slope, $\\frac{3}{4}$.',
            },
            1: {
              type: 'TRAP',
              why: 'This looks closest to the original, but changing $-4y$ to $+4y$ makes the slope $-\\frac{3}{4}$.',
            },
            3: {
              type: 'CONCEPT',
              why: 'Slope $-\\frac{4}{3}$ is the negative reciprocal of $\\frac{3}{4}$, so this line is perpendicular, not parallel.',
            },
          },
        },
        {
          id: 'q09',
          difficulty: 'MEDIUM',
          stem: 'A line with slope $2.5$ passes through the points $(3, k)$ and $(7, 13)$. What is the value of $k$?',
          choices: ['$-3$', '3', '8', '23'],
          correct: 1,
          explanation:
            'Moving from $x = 3$ to $x = 7$ is a run of 4, so the rise is $2.5 \\times 4 = 10$. Since $y$ increases by 10, $k = 13 - 10 = 3$. Check: $\\frac{13 - 3}{7 - 3} = \\frac{10}{4} = 2.5$. ✓\n"23" adds the rise instead of subtracting it (it would need a negative slope). "$-3$" is a sign error. "8" uses a rise of 5, a run of 2.',
          hint: 'Set up $\\frac{13 - k}{7 - 3} = 2.5$.',
          traps: {
            0: {
              type: 'CALCULATION',
              why: 'You subtracted in the wrong order, $10 - 13$. The rise is 10, so $k = 13 - 10 = 3$.',
            },
            2: {
              type: 'CALCULATION',
              why: 'You used a rise of 5, as if the run were 2. From $x = 3$ to $x = 7$ the run is 4, so the rise is 10.',
            },
            3: {
              type: 'CONCEPT',
              why: 'With a positive slope, $y$ is smaller at the smaller $x$. You added the rise instead of subtracting it.',
            },
          },
        },
        {
          id: 'q10',
          difficulty: 'HARD',
          stem: 'In the $xy$-plane, the line $ax + 3y = 12$, where $a$ is a constant, is perpendicular to the line $2x - 5y = 7$. What is the value of $a$?',
          choices: ['$-\\frac{15}{2}$', '$-\\frac{6}{5}$', '$\\frac{6}{5}$', '$\\frac{15}{2}$'],
          correct: 3,
          explanation:
            'The slope of $2x - 5y = 7$ is $\\frac{2}{5}$. A perpendicular line needs slope $-\\frac{5}{2}$. The slope of $ax + 3y = 12$ is $-\\frac{a}{3}$, so $-\\frac{a}{3} = -\\frac{5}{2}$, giving $a = \\frac{15}{2}$.\n"$-\\frac{6}{5}$" makes the lines parallel ($-\\frac{a}{3} = \\frac{2}{5}$). "$-\\frac{15}{2}$" and "$\\frac{6}{5}$" come from sign errors in the slope formula $-\\frac{A}{B}$.',
          hint: 'Write both slopes in terms of the coefficients. What must their product be?',
          traps: {
            0: {
              type: 'CALCULATION',
              why: 'You set $-\\frac{a}{3} = \\frac{5}{2}$, a sign slip. The perpendicular slope is $-\\frac{5}{2}$.',
            },
            1: {
              type: 'CONCEPT',
              why: 'This makes the slopes equal, so the lines are parallel. Perpendicular slopes multiply to $-1$.',
            },
            2: {
              type: 'CALCULATION',
              why: 'This sets the slopes equal (parallel) and also drops the minus sign in $-\\frac{a}{3}$. Perpendicular needs $-\\frac{a}{3} = -\\frac{5}{2}$.',
            },
          },
        },
        {
          id: 'q11',
          difficulty: 'HARD',
          stem: 'A school club sells car-wash passes for 8 dollars each and hoodies for 15 dollars each. The equation $8s + 15h = 1200$ represents the combinations of $s$ passes and $h$ hoodies that bring in exactly 1,200 dollars. If the club sells 8 more hoodies than in one such combination, how many fewer car-wash passes must it sell to still bring in exactly 1,200 dollars?',
          choices: ['8', '15', '120', '$\\frac{8}{15}$'],
          correct: 1,
          explanation:
            'Eight more hoodies bring in $15 \\times 8 = 120$ extra dollars. To keep the total at 1,200, passes must bring in 120 dollars less: $120 \\div 8 = 15$ fewer passes.\n(Equivalently, the slope of $s$ in terms of $h$ is $-\\frac{15}{8}$, and $8 \\times \\frac{15}{8} = 15$.)\n"120" is the extra money in dollars, not a number of passes. "8" assumes one pass for one hoodie. "$\\frac{8}{15}$" uses the reciprocal rate.',
          hint: 'How much extra money do 8 more hoodies bring in? How many passes is that worth?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'Swapping one pass for one hoodie ignores the prices. Each hoodie is worth $\\frac{15}{8}$ passes.',
            },
            2: {
              type: 'MISREAD',
              why: '120 is the extra money in dollars. Divide by 8 dollars per pass to get the number of passes.',
            },
            3: {
              type: 'METHOD',
              why: '$\\frac{8}{15}$ uses the rate upside down. Eight hoodies bring in 120 dollars, which equals 15 passes.',
            },
          },
        },
        {
          id: 'q12',
          difficulty: 'HARD',
          stem: 'In the $xy$-plane, the line $kx - 4y = 10$, where $k$ is a constant, has a slope of $\\frac{3}{2}$. The point $(6, c)$ lies on this line. What is the value of $c$?',
          spr: { value: 6.5, tolerance: 0.001, display: '13/2' },
          explanation:
            'The slope of $kx - 4y = 10$ is $-\\frac{k}{-4} = \\frac{k}{4}$. Setting $\\frac{k}{4} = \\frac{3}{2}$ gives $k = 6$. Substitute $(6, c)$ into $6x - 4y = 10$: $36 - 4c = 10$, so $4c = 26$ and $c = \\frac{13}{2} = 6.5$.\nUsing $k = -6$ (a sign slip in the slope) leads to $c = -11.5$.',
          hint: 'Find $k$ from the slope first, then substitute the point.',
          sprTraps: [
            {
              value: -11.5,
              type: 'CALCULATION',
              why: 'A sign slip in the slope gave $k = -6$. The slope of $kx - 4y = 10$ is $\\frac{k}{4}$, so $k = 6$.',
            },
            {
              value: 6,
              type: 'MISREAD',
              why: '6 is the value of $k$. Substitute $(6, c)$ into the equation to find $c$.',
            },
          ],
        },
      ],
    },
    // ---------------------------------------------------------------------------------------------
    {
      slug: 'systems-of-linear-equations',
      title: 'Systems of two linear equations in two variables',
      description:
        'Solve systems by substitution and elimination, model situations with systems, and decide when a system has no solution or infinitely many.',
      lesson: {
        title: 'Systems of linear equations',
        summary:
          'A system asks for the point that satisfies two equations at once: the intersection of two lines.',
        objectives: [
          'Solve systems by substitution and by elimination',
          'Write a system from a word problem with two unknowns',
          'Determine when a system has no solution or infinitely many solutions',
        ],
        minutes: 14,
        intro:
          'Two unknowns need two facts. Systems show up on the SAT as pure equations, as word problems (two kinds of tickets, two solutions mixed together) and as parameter questions about the number of solutions.',
        testTip:
          'Before solving, look at what is asked. If the question wants $x + y$ or $3x + 4y$, adding or subtracting the equations may give it directly.',
        concept: {
          heading: 'Two methods, three outcomes',
          paragraphs: [
            '**Substitution:** solve one equation for a variable and plug it into the other. Best when a variable is already isolated, like $y = 2x + 1$.',
            '**Elimination:** multiply equations so one variable has opposite coefficients, then add. Best when both equations are in $Ax + By = C$ form.',
            'Two lines can cross once (one solution), be parallel (no solution: same slope, different intercept) or be the same line (infinitely many: one equation is a multiple of the other).',
          ],
          math: '\\begin{cases} a_1x + b_1y = c_1 \\\\ a_2x + b_2y = c_2 \\end{cases} \\quad \\text{no solution if } \\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\ne \\frac{c_1}{c_2}',
          tip: 'Desmos: enter both equations and click the intersection point. If the lines never meet, there is no solution; if only one line shows, they coincide.',
        },
        example: {
          title: 'Elimination',
          problem: 'Solve $3x + 2y = 16$ and $x - 2y = 0$.',
          steps: [
            'The $y$-coefficients are already opposites. Add the equations: $4x = 16$, so $x = 4$.',
            'Substitute into $x - 2y = 0$: $4 - 2y = 0$, so $y = 2$.',
            'Check in the first equation: $12 + 4 = 16$. ✓',
          ],
          answer: '$(4, 2)$',
        },
        reveal: {
          prompt: 'How many solutions does the system $y = 4x + 1$, $8x - 2y = 3$ have?',
          reveal:
            'The second line is $y = 4x - 1.5$: same slope 4, different intercept, so the lines are parallel and there is **no solution**.',
        },
        warning:
          'Many wrong choices are the value of the OTHER variable. Underline what the question asks for before you start.',
        recap: [
          'Substitution when a variable is isolated, elimination otherwise.',
          'Same slope + different intercept = no solution; same line = infinitely many.',
          'Word problems: one equation counts items, the other counts value.',
        ],
        remember: 'A solution to a system is a point that lies on both lines.',
      },
      items: [
        {
          id: 'q01',
          difficulty: 'EASY',
          stem: 'If $x + y = 10$ and $x - y = 4$, what is the value of $x$?',
          choices: ['3', '6', '7', '14'],
          correct: 2,
          explanation:
            'Add the equations: $2x = 14$, so $x = 7$. (Then $y = 3$.)\n"3" is the value of $y$. "14" is $2x$. "6" is the difference $10 - 4$.',
          hint: 'What happens to $y$ if you add the two equations?',
          traps: {
            0: { type: 'MISREAD', why: '3 is the value of $y$. The question asks for $x$.' },
            1: {
              type: 'METHOD',
              why: 'Subtracting the totals, $10 - 4$, gives $2y = 6$, not $x$. Add the equations to remove $y$.',
            },
            3: { type: 'CALCULATION', why: '14 is $2x$. Divide by 2 to get $x$.' },
          },
        },
        {
          id: 'q02',
          difficulty: 'EASY',
          stem: 'What is the solution $(x, y)$ to the system $y = 2x + 1$ and $3x + y = 16$?',
          choices: ['$(3, 7)$', '$(7, 3)$', '$(3, 5)$', '$(5, 11)$'],
          correct: 0,
          explanation:
            'Substitute $y = 2x + 1$ into the second equation: $3x + 2x + 1 = 16$, so $5x = 15$ and $x = 3$. Then $y = 2(3) + 1 = 7$.\n"$(7, 3)$" reverses the coordinates; it fails $y = 2x + 1$. "$(3, 5)$" has the right $x$ but uses $y = 2x - 1$. "$(5, 11)$" satisfies the first equation but gives $15 + 11 = 26$ in the second.',
          hint: 'The first equation already tells you what $y$ equals. Substitute it.',
          traps: {
            1: {
              type: 'MISREAD',
              why: 'The coordinates are reversed. $(x, y)$ lists $x$ first, and $(7, 3)$ fails $y = 2x + 1$.',
            },
            2: { type: 'CALCULATION', why: '$x = 3$ is right, but $y = 2(3) + 1 = 7$, not 5.' },
            3: {
              type: 'TRAP',
              why: 'This point satisfies $y = 2x + 1$ but not $3x + y = 16$. A solution must work in both equations.',
            },
          },
        },
        {
          id: 'q03',
          difficulty: 'EASY',
          stem: 'If $2x + 3y = 13$ and $2x - y = 1$, what is the value of $y$?',
          spr: { value: 3, tolerance: 0.001, display: '3' },
          explanation:
            'Subtract the second equation from the first: $(2x + 3y) - (2x - y) = 13 - 1$, so $4y = 12$ and $y = 3$. (Then $x = 2$.)\nA common slip is getting $2y = 12$ by forgetting that subtracting $-y$ adds $y$.',
          hint: 'Both equations contain $2x$. How can you make it disappear?',
          sprTraps: [
            {
              value: 6,
              type: 'CALCULATION',
              why: 'Subtracting $-y$ adds $y$: $3y - (-y) = 4y$. Getting $2y = 12$ drops that sign.',
            },
            { value: 2, type: 'MISREAD', why: '2 is the value of $x$. The question asks for $y$.' },
          ],
        },
        {
          id: 'q04',
          difficulty: 'EASY',
          stem: 'A café sells muffins for 3 dollars each and bagels for 2 dollars each. On Monday it sold 50 of these items for a total of 128 dollars. Which system can be used to find $m$, the number of muffins sold, and $b$, the number of bagels sold?',
          choices: [
            '$m + b = 128$ and $3m + 2b = 50$',
            '$m + b = 50$ and $2m + 3b = 128$',
            '$3m + b = 50$ and $m + 2b = 128$',
            '$m + b = 50$ and $3m + 2b = 128$',
          ],
          correct: 3,
          explanation:
            'The number of items gives $m + b = 50$. The money gives $3m + 2b = 128$.\n"$m + b = 128$ and $3m + 2b = 50$" swaps the totals. "$m + b = 50$ and $2m + 3b = 128$" swaps the prices. "$3m + b = 50$ and $m + 2b = 128$" mixes prices into the count equation.',
          hint: 'One equation counts items; the other counts dollars.',
          traps: {
            0: {
              type: 'MISREAD',
              why: 'This swaps the totals: 50 is the number of items and 128 is the money.',
            },
            1: {
              type: 'MISREAD',
              why: 'This swaps the prices. Muffins cost 3 dollars, so $m$ goes with 3.',
            },
            2: {
              type: 'CONCEPT',
              why: 'The count equation should just add items, $m + b = 50$. Prices belong only in the money equation.',
            },
          },
        },
        {
          id: 'q05',
          difficulty: 'MEDIUM',
          stem: 'The solution to the system $5x - 2y = 16$ and $3x + 4y = 20$ is $(x, y)$. What is the value of $x + y$?',
          spr: { value: 6, tolerance: 0.001, display: '6' },
          explanation:
            'Multiply the first equation by 2: $10x - 4y = 32$. Add it to $3x + 4y = 20$: $13x = 52$, so $x = 4$. Then $3(4) + 4y = 20$ gives $y = 2$. So $x + y = 6$.\nCheck: $20 - 4 = 16$ ✓ and $12 + 8 = 20$ ✓.',
          hint: 'Multiply one equation so the $y$-terms are opposites, then add.',
          sprTraps: [
            {
              value: 4,
              type: 'MISREAD',
              why: '4 is the value of $x$. The question asks for $x + y$.',
            },
            {
              value: 2,
              type: 'MISREAD',
              why: '2 is the value of $y$. Add $x$ to answer the question.',
            },
          ],
        },
        {
          id: 'q06',
          difficulty: 'MEDIUM',
          stem: 'How many solutions does the system $6x - 9y = 12$ and $2x - 3y = 4$ have?',
          choices: ['Zero', 'Exactly one', 'Exactly two', 'Infinitely many'],
          correct: 3,
          explanation:
            'Divide the first equation by 3: $2x - 3y = 4$. It is the same equation as the second, so both describe the same line and every point on it is a solution: infinitely many.\n"Zero" would require the same left side with a different constant. "Exactly one" would require different slopes. Two lines can never meet in "Exactly two" points.',
          hint: 'Is one equation a multiple of the other?',
          traps: {
            0: {
              type: 'TRAP',
              why: 'The constants 12 and 4 look different, but the whole first equation is 3 times the second, so the lines are the same.',
            },
            1: {
              type: 'CONCEPT',
              why: 'Exactly one solution needs different slopes. Both equations have slope $\\frac{2}{3}$ and the same intercept.',
            },
            2: {
              type: 'CONCEPT',
              why: 'Two lines meet in zero, one or infinitely many points, never exactly two.',
            },
          },
        },
        {
          id: 'q07',
          difficulty: 'MEDIUM',
          stem: 'A concert venue sold 420 tickets. Floor tickets cost 45 dollars each and balcony tickets cost 30 dollars each. Ticket revenue was 15,300 dollars. How many floor tickets were sold?',
          choices: ['140', '180', '240', '280'],
          correct: 1,
          explanation:
            'Let $f$ be floor and $b$ balcony tickets: $f + b = 420$ and $45f + 30b = 15300$. Substitute $b = 420 - f$: $45f + 12600 - 30f = 15300$, so $15f = 2700$ and $f = 180$. Then $b = 240$.\nCheck: $45(180) + 30(240) = 8100 + 7200 = 15300$. ✓\n"240" is the number of balcony tickets. "140" and "280" do not give the right revenue: for example, 140 floor and 280 balcony give $6300 + 8400 = 14700$ dollars.',
          hint: 'Write one equation for the number of tickets and one for the money.',
          traps: {
            0: {
              type: 'METHOD',
              why: 'This splits the 420 tickets 1 to 2 without using the revenue. 140 floor tickets give only 14,700 dollars.',
            },
            2: {
              type: 'MISREAD',
              why: '240 is the number of balcony tickets. The question asks for floor tickets.',
            },
            3: {
              type: 'TRAP',
              why: '280 floor and 140 balcony tickets bring in 16,800 dollars, not 15,300. Check the revenue equation.',
            },
          },
        },
        {
          id: 'q08',
          difficulty: 'MEDIUM',
          stem: 'In the $xy$-plane, the lines $y = -x + 7$ and $y = 2x - 5$ intersect at the point $(a, b)$. What is the value of $ab$?',
          choices: ['3', '12', '4', '7'],
          correct: 1,
          explanation:
            'Set the expressions equal: $-x + 7 = 2x - 5$, so $12 = 3x$ and $x = 4$. Then $y = -4 + 7 = 3$. So $a = 4$, $b = 3$ and $ab = 12$.\n"4" and "3" are the individual coordinates, not their product. "7" is their sum.',
          hint: 'At the intersection both $y$-values are equal.',
          traps: {
            0: {
              type: 'MISREAD',
              why: '3 is $b$, the $y$-coordinate. The question asks for the product $ab$.',
            },
            2: { type: 'MISREAD', why: '4 is $a$, the $x$-coordinate. Multiply it by $b$.' },
            3: { type: 'MISREAD', why: '7 is $a + b$. The question asks for $ab$, the product.' },
          },
        },
        {
          id: 'q09',
          difficulty: 'MEDIUM',
          stem: 'A lab technician mixes a 10% saline solution with a 30% saline solution to make 40 liters of a 25% saline solution. How many liters of the 30% solution are used?',
          spr: { value: 30, tolerance: 0.001, display: '30' },
          explanation:
            'Let $x$ be liters of 10% solution and $y$ liters of 30%. Volume: $x + y = 40$. Salt: $0.10x + 0.30y = 0.25(40) = 10$. Substitute $x = 40 - y$: $4 - 0.1y + 0.3y = 10$, so $0.2y = 6$ and $y = 30$.\nA frequent error is answering 10, the amount of the 10% solution, or 10 liters of salt.',
          hint: 'Track two things: total liters of liquid and total liters of salt.',
          sprTraps: [
            {
              value: 10,
              type: 'MISREAD',
              why: '10 liters is the amount of 10% solution (and also the liters of salt). The question asks for the 30% solution.',
            },
            {
              value: 20,
              type: 'METHOD',
              why: 'Equal amounts of 10% and 30% make a 20% mix, not 25%. Set up equations for volume and salt.',
            },
          ],
        },
        {
          id: 'q10',
          difficulty: 'HARD',
          stem: 'In the system $3x - 2y = 7$ and $kx - 6y = 1$, $k$ is a constant. For what value of $k$ does the system have no solution?',
          choices: ['$-9$', '9', '3', '$\\frac{1}{3}$'],
          correct: 1,
          explanation:
            'No solution means parallel lines: proportional $x$- and $y$-coefficients but not proportional constants. The $y$-coefficients are $-2$ and $-6$, a ratio of 3, so $k = 3 \\times 3 = 9$. Then the first equation times 3 is $9x - 6y = 21$, while the second is $9x - 6y = 1$: contradictory, so no solution. ✓\n"3" gives different slopes ($\\frac{3}{2}$ versus $\\frac{1}{2}$), so the lines cross once. "$-9$" is a sign error. "$\\frac{1}{3}$" uses the ratio upside down.',
          hint: 'Parallel lines have the same slope. Write the slope of each line in terms of its coefficients.',
          traps: {
            0: {
              type: 'CALCULATION',
              why: 'A sign slip: the ratio of $-6$ to $-2$ is $+3$, so $k = 3 \\times 3 = 9$.',
            },
            2: {
              type: 'METHOD',
              why: 'Keeping the same $x$-coefficient gives slopes $\\frac{3}{2}$ and $\\frac{1}{2}$, so the lines cross once. Scale both coefficients by 3.',
            },
            3: {
              type: 'CALCULATION',
              why: 'This uses the ratio upside down. The second equation is 3 times the first on the left, not $\\frac{1}{3}$.',
            },
          },
        },
        {
          id: 'q11',
          difficulty: 'HARD',
          stem: 'In the system $ax + 4y = 10$ and $6x + 8y = b$, $a$ and $b$ are constants. If the system has infinitely many solutions, what is the value of $a + b$?',
          choices: ['8', '13', '23', '26'],
          correct: 2,
          explanation:
            'Infinitely many solutions means the equations describe the same line, so one is a multiple of the other. The $y$-coefficients go from 4 to 8 (factor 2), so the second equation must be exactly twice the first: $2a = 6$ and $2(10) = b$. Thus $a = 3$, $b = 20$ and $a + b = 23$.\n"13" uses $b = 10$, forgetting to double the constant. "26" uses $a = 6$, forgetting to scale the $x$-coefficient. "8" halves the constant instead of doubling it ($a = 3$, $b = 5$).',
          hint: 'What number turns the first equation’s $4y$ into $8y$? Apply the same factor to every term.',
          traps: {
            0: {
              type: 'METHOD',
              why: 'You halved the constant instead of doubling it ($a = 3$, $b = 5$). The second equation is 2 times the first.',
            },
            1: {
              type: 'CALCULATION',
              why: '$a = 3$ is right, but $b$ must also be doubled: $b = 20$, not 10.',
            },
            3: {
              type: 'CALCULATION',
              why: '$b = 20$ is right, but $a$ must be half of 6, so $a = 3$, not 6.',
            },
          },
        },
        {
          id: 'q12',
          difficulty: 'HARD',
          stem: 'In the system $y = 2x + c$ and $y = -x + 9$, $c$ is a constant. The solution $(x, y)$ of the system satisfies $x = y$. What is the value of $c$?',
          choices: ['$-\\frac{9}{2}$', '$\\frac{9}{2}$', '$-9$', '3'],
          correct: 0,
          explanation:
            'Since $x = y$, the second equation gives $x = -x + 9$, so $x = \\frac{9}{2}$ and $y = \\frac{9}{2}$. Substitute into the first: $\\frac{9}{2} = 2 \\cdot \\frac{9}{2} + c = 9 + c$, so $c = -\\frac{9}{2}$.\n"$\\frac{9}{2}$" is the common value of $x$ and $y$, not $c$. "$-9$" comes from forgetting that $x = y = \\frac{9}{2}$ and using $x = 9$. "3" comes from setting $2x + c = -x + 9$ with $x = 2$.',
          hint: 'Use the condition $x = y$ in the equation that has no unknown constant first.',
          traps: {
            1: {
              type: 'MISREAD',
              why: '$\\frac{9}{2}$ is the common value of $x$ and $y$. Substitute it into $y = 2x + c$ to find $c$.',
            },
            2: {
              type: 'CALCULATION',
              why: 'You used $x = 9$. From $x = -x + 9$, $2x = 9$, so $x = \\frac{9}{2}$.',
            },
            3: {
              type: 'CONCEPT',
              why: 'This comes from guessing a point such as $x = 2$ instead of using $x = y$. The condition $x = y$ forces $x = \\frac{9}{2}$.',
            },
          },
        },
      ],
    },
    // ---------------------------------------------------------------------------------------------
    {
      slug: 'linear-inequalities',
      title: 'Linear inequalities in one or two variables',
      description:
        'Solve and interpret linear inequalities and systems of inequalities, including budget and capacity problems.',
      lesson: {
        title: 'Linear inequalities',
        summary:
          'Inequalities describe ranges of values instead of a single answer, and are solved like equations with one extra rule.',
        objectives: [
          'Solve one-variable inequalities, including compound inequalities',
          'Translate "at least", "at most", "more than" and "fewer than" into symbols',
          'Test whether a point satisfies a system of two-variable inequalities',
          'Round correctly in context (whole items, minimum or maximum)',
        ],
        minutes: 12,
        intro:
          'Budgets, weight limits, minimum scores: real life is full of inequalities. The SAT asks you to solve them, build them from words, and check which points fall in a shaded region.',
        testTip:
          'For "which point is a solution" questions, do not graph. Plug the point into every inequality; one failure rules it out.',
        concept: {
          heading: 'Solve like an equation, with one twist',
          paragraphs: [
            'Add, subtract, multiply and divide as usual. But when you multiply or divide both sides by a **negative** number, flip the inequality sign.',
            '"At least" means $\\ge$, "at most" means $\\le$, "more than" means $>$, "fewer than" means $<$.',
            'For two variables, $y > mx + b$ is the region above the line (dashed boundary); $y \\le mx + b$ is the region below, including the line (solid boundary).',
          ],
          math: '-2x < 6 \\;\\Rightarrow\\; x > -3',
          list: [
            'Strict ($<$, $>$): boundary points are NOT solutions.',
            'Inclusive ($\\le$, $\\ge$): boundary points ARE solutions.',
            'If you need a whole number, round in the direction the inequality allows: "at most" rounds down, "at least" rounds up.',
          ],
          tip: 'Desmos graphs inequalities directly: type $y > 2x - 3$ and see the shaded region. A point is a solution if it lies in the overlap of all regions.',
        },
        example: {
          title: 'A budget problem',
          problem:
            'A student has 60 dollars to spend on a 14-dollar ticket and snacks that cost 4 dollars each. What is the greatest number of snacks she can buy?',
          steps: [
            'Let $s$ be the number of snacks: $14 + 4s \\le 60$.',
            'Subtract 14: $4s \\le 46$.',
            'Divide by 4: $s \\le 11.5$.',
            'Snacks come in whole numbers and $s$ must be at most 11.5, so the greatest is 11.',
          ],
          answer: '11 snacks',
        },
        reveal: {
          prompt: 'Solve $5 - 3x \\ge 20$.',
          reveal: '$-3x \\ge 15$, then divide by $-3$ and flip: $x \\le -5$.',
        },
        warning:
          'Forgetting to flip the sign after dividing by a negative is the single most common inequality mistake. Plug in a test value to check the direction.',
        recap: [
          'Flip the sign when multiplying or dividing by a negative.',
          'Translate the words carefully: at least $\\ge$, at most $\\le$.',
          'Test points in every inequality of a system.',
        ],
        remember: 'Negative multiplier = flip the sign. Always test a value.',
      },
      items: [
        {
          id: 'q01',
          difficulty: 'EASY',
          stem: 'Which inequality is equivalent to $4x - 3 > 9$?',
          choices: ['$x > 3$', '$x < 3$', '$x > \\frac{3}{2}$', '$x > 12$'],
          correct: 0,
          explanation:
            'Add 3: $4x > 12$. Divide by 4 (positive, so no flip): $x > 3$.\n"$x < 3$" flips the sign without a reason. "$x > \\frac{3}{2}$" subtracts 3 instead of adding it. "$x > 12$" stops before dividing by 4.',
          hint: 'Solve it exactly like an equation. Did you divide by a negative number?',
          traps: {
            1: {
              type: 'CONCEPT',
              why: 'You flipped the sign, but you only divided by a positive 4. Flip only for negatives.',
            },
            2: {
              type: 'CALCULATION',
              why: 'You subtracted 3 instead of adding it: $4x > 6$. Undo $-3$ by adding 3.',
            },
            3: {
              type: 'CALCULATION',
              why: '$4x > 12$ is right, but you stopped before dividing by 4.',
            },
          },
        },
        {
          id: 'q02',
          difficulty: 'EASY',
          stem: 'Which inequality describes all solutions of $-2x + 5 \\le 11$?',
          choices: ['$x \\le -3$', '$x \\ge -3$', '$x \\ge 3$', '$x \\le 8$'],
          correct: 1,
          explanation:
            'Subtract 5: $-2x \\le 6$. Divide by $-2$ and flip the sign: $x \\ge -3$. Test $x = 0$: $5 \\le 11$ ✓, and 0 is indeed $\\ge -3$.\n"$x \\le -3$" forgets to flip the sign. "$x \\ge 3$" loses the negative when dividing. "$x \\le 8$" adds 5 instead of subtracting it ($-2x \\le 16$), then divides by 2 and drops both the negative and the flip.',
          hint: 'What must you do to the inequality sign when you divide by a negative number?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'Dividing by $-2$ flips the inequality. Without the flip you get $x \\le -3$.',
            },
            2: {
              type: 'CALCULATION',
              why: '$6 \\div (-2) = -3$, not 3. You flipped the sign correctly but lost the negative.',
            },
            3: {
              type: 'CALCULATION',
              why: 'Adding 5 gives $-2x \\le 16$, and dropping the negative leads to $x \\le 8$. Subtract 5 first: $-2x \\le 6$, then divide by $-2$ and flip.',
            },
          },
        },
        {
          id: 'q03',
          difficulty: 'EASY',
          stem: 'A delivery van can carry at most 1,500 kilograms. The driver weighs 80 kilograms, and each box weighs 35 kilograms. What is the greatest number of boxes the van can carry with the driver on board?',
          spr: { value: 40, tolerance: 0.001, display: '40' },
          explanation:
            'Let $b$ be the number of boxes: $80 + 35b \\le 1500$. Then $35b \\le 1420$, so $b \\le 40.57\\ldots$. Boxes are whole, and 41 boxes would weigh $80 + 1435 = 1515$ kg (too much), so the greatest number is 40.\nRounding up to 41, or ignoring the driver ($1500 \\div 35 \\approx 42.9$, giving 42), are the usual mistakes.',
          hint: 'Include the driver’s weight, then round in the direction the limit allows.',
          sprTraps: [
            {
              value: 41,
              type: 'METHOD',
              why: '$b \\le 40.57$ means 41 boxes is too many: they weigh 1,515 kg with the driver. For "at most", round down.',
            },
            {
              value: 42,
              type: 'MISREAD',
              why: '$1500 \\div 35$ leaves out the driver. Subtract his 80 kg from the limit first.',
            },
          ],
        },
        {
          id: 'q04',
          difficulty: 'EASY',
          stem: 'Which of the following values of $x$ satisfies $3x + 2 < 2x - 4$?',
          choices: ['$-6$', '0', '$-7$', '6'],
          correct: 2,
          explanation:
            'Subtract $2x$ and 2 from both sides: $x < -6$. Of the choices, only $-7$ is less than $-6$. Check: $3(-7) + 2 = -19$ and $2(-7) - 4 = -18$, and $-19 < -18$. ✓\n"$-6$" is the boundary; it gives $-16 < -16$, which is false because the inequality is strict. "0" and "6" are on the wrong side of $-6$.',
          hint: 'Solve for $x$, then pay attention to whether the boundary itself is included.',
          traps: {
            0: {
              type: 'TRAP',
              why: '$-6$ is the boundary. At $x = -6$ both sides equal $-16$, and $-16 < -16$ is false because the inequality is strict.',
            },
            1: {
              type: 'CONCEPT',
              why: 'You may have flipped to $x > -6$, but you only subtracted, so there is no flip. At 0, $2 < -4$ is false.',
            },
            3: {
              type: 'CALCULATION',
              why: 'A sign slip turns the boundary $-6$ into 6. At $x = 6$, $20 < 8$ is false.',
            },
          },
        },
        {
          id: 'q05',
          difficulty: 'MEDIUM',
          stem: 'Phone plan A costs 30 dollars per month plus 0.10 dollar per minute of calls. Plan B costs 18 dollars per month plus 0.25 dollar per minute. Which inequality gives all numbers of minutes $m$ for which plan A costs less than plan B in a month?',
          choices: ['$m < 80$', '$m > 120$', '$m < 120$', '$m > 80$'],
          correct: 3,
          explanation:
            'Plan A is cheaper when $30 + 0.10m < 18 + 0.25m$. Subtract $0.10m$ and 18: $12 < 0.15m$, so $m > 80$. Check: at 100 minutes, A costs 40 dollars and B costs 43 dollars. ✓\n"$m < 80$" describes when plan B is cheaper. "$m > 120$" and "$m < 120$" divide the 12-dollar difference by 0.10 instead of by the difference in rates, 0.15.',
          hint: 'Plan A has a higher fixed fee but a lower rate. Write cost of A < cost of B.',
          traps: {
            0: {
              type: 'MISREAD',
              why: '$m < 80$ is when plan B costs less. Plan A has the lower rate, so it wins for long call times.',
            },
            1: {
              type: 'METHOD',
              why: '$12 \\div 0.10 = 120$ uses only the rate of plan A. Divide the fee gap by the difference in rates, 0.15.',
            },
            2: {
              type: 'METHOD',
              why: 'This divides by 0.10 instead of 0.15 and also points the wrong way. Plan A is cheaper for more minutes, not fewer.',
            },
          },
        },
        {
          id: 'q06',
          difficulty: 'MEDIUM',
          stem: 'Which point $(x, y)$ is a solution to the system of inequalities $y > 2x - 3$ and $y \\le -x + 6$?',
          choices: ['$(4, 1)$', '$(0, 7)$', '$(1, 2)$', '$(3, 3)$'],
          correct: 2,
          explanation:
            'Test $(1, 2)$: $2 > 2(1) - 3 = -1$ ✓ and $2 \\le -1 + 6 = 5$ ✓. It satisfies both.\n"$(4, 1)$" fails the first: $1 > 5$ is false. "$(0, 7)$" fails the second: $7 \\le 6$ is false. "$(3, 3)$" lies on the boundary of the first inequality: $3 > 3$ is false because the inequality is strict.',
          hint: 'Substitute each point into BOTH inequalities.',
          traps: {
            0: {
              type: 'METHOD',
              why: '$(4, 1)$ satisfies $y \\le -x + 6$ but fails $y > 2x - 3$, since $1 > 5$ is false. Check both inequalities.',
            },
            1: {
              type: 'METHOD',
              why: '$(0, 7)$ satisfies $y > 2x - 3$ but fails $y \\le -x + 6$, since $7 \\le 6$ is false. Check both inequalities.',
            },
            3: {
              type: 'TRAP',
              why: '$(3, 3)$ lies on the line $y = 2x - 3$. The inequality is strict, so $3 > 3$ is false.',
            },
          },
        },
        {
          id: 'q07',
          difficulty: 'MEDIUM',
          stem: 'Ravi earns 14 dollars per hour tutoring and 9 dollars per hour working at a bike shop. This month he has already worked 20 hours at the bike shop, and he wants to earn at least 500 dollars in total. What is the minimum whole number of hours he must tutor this month?',
          spr: { value: 23, tolerance: 0.001, display: '23' },
          explanation:
            'Bike shop earnings: $9 \\times 20 = 180$ dollars. Let $t$ be tutoring hours: $14t + 180 \\ge 500$. Then $14t \\ge 320$ and $t \\ge 22.86\\ldots$. Since he needs at least 500 dollars, round up: 23 hours. Check: $14(22) + 180 = 488$ (too little), $14(23) + 180 = 502$. ✓',
          hint: 'For "at least", round up to the next whole number.',
          sprTraps: [
            {
              value: 22,
              type: 'METHOD',
              why: '$t \\ge 22.86$ means 22 hours earns only 488 dollars. For "at least", round up.',
            },
            {
              value: 36,
              type: 'MISREAD',
              why: '$500 \\div 14$ ignores the 180 dollars already earned at the bike shop. Subtract it first.',
            },
          ],
        },
        {
          id: 'q08',
          difficulty: 'MEDIUM',
          stem: 'How many integers $x$ satisfy $-3 \\le 2x + 5 < 11$?',
          choices: ['6', '5', '8', '7'],
          correct: 3,
          explanation:
            'Subtract 5 from all three parts: $-8 \\le 2x < 6$. Divide by 2: $-4 \\le x < 3$. The integers are $-4, -3, -2, -1, 0, 1, 2$: that is 7.\n"6" leaves out $-4$, even though $\\le$ includes it. "8" includes 3, even though $<$ excludes it. "5" excludes both ends.',
          hint: 'Do the same operation to all three parts, then check which endpoints are included.',
          traps: {
            0: {
              type: 'METHOD',
              why: '$3 - (-4) = 6$ counts the gap between the endpoints, not the integers. List them: $-4$ through 2 is 7 integers.',
            },
            1: {
              type: 'CONCEPT',
              why: 'This leaves out both endpoints. $-4$ is included because of $\\le$; only 3 is excluded.',
            },
            2: {
              type: 'CONCEPT',
              why: 'This counts 3 too. The inequality $x < 3$ is strict, so 3 is not a solution.',
            },
          },
        },
        {
          id: 'q09',
          difficulty: 'MEDIUM',
          stem: 'A caterer is planning a dinner for at most 120 guests. Each guest gets either a chicken meal, which costs 18 dollars, or a vegetarian meal, which costs 15 dollars. The total cost of the meals can be at most 2,000 dollars. If $c$ is the number of chicken meals and $v$ the number of vegetarian meals, which system represents these conditions?',
          choices: [
            '$c + v \\le 120$ and $18c + 15v \\le 2000$',
            '$c + v \\ge 120$ and $18c + 15v \\le 2000$',
            '$c + v \\le 2000$ and $18c + 15v \\le 120$',
            '$c + v \\le 120$ and $15c + 18v \\le 2000$',
          ],
          correct: 0,
          explanation:
            '"At most 120 guests" gives $c + v \\le 120$. The cost is $18c + 15v$, and "at most 2,000 dollars" gives $18c + 15v \\le 2000$.\n"$c + v \\ge 120$" means at least 120 guests. "$c + v \\le 2000$ and $18c + 15v \\le 120$" swaps the two limits. "$15c + 18v \\le 2000$" swaps the meal prices.',
          hint: 'One inequality counts people; the other counts dollars. "At most" is which symbol?',
          traps: {
            1: {
              type: 'CONCEPT',
              why: '"At most" means no more than, so use $\\le$. $c + v \\ge 120$ means at least 120 guests.',
            },
            2: {
              type: 'MISREAD',
              why: 'This swaps the limits: 120 is the number of guests and 2,000 is the dollar budget.',
            },
            3: {
              type: 'MISREAD',
              why: 'This swaps the prices. Chicken costs 18 dollars, so $c$ goes with 18.',
            },
          },
        },
        {
          id: 'q10',
          difficulty: 'HARD',
          stem: 'In the inequality $ax + 6 > 2(x + 3)$, $a$ is a constant. The inequality is true for every positive value of $x$. Which of the following describes all possible values of $a$?',
          choices: ['$a \\ge 2$', '$a > 2$', '$a < 2$', '$a > 0$'],
          correct: 1,
          explanation:
            'Distribute and simplify: $ax + 6 > 2x + 6$, so $ax - 2x > 0$, i.e. $(a - 2)x > 0$. For a positive $x$, this product is positive only when $a - 2 > 0$, so $a > 2$.\n"$a \\ge 2$" includes $a = 2$, which gives $0 > 0$: false. "$a < 2$" makes the product negative. "$a > 0$" allows values like $a = 1$, which gives $-x > 0$: false for positive $x$.',
          hint: 'Collect the $x$-terms on one side and factor out $x$. When is that product positive?',
          traps: {
            0: {
              type: 'TRAP',
              why: '$a = 2$ gives $0 > 0$, which is false. The inequality is strict, so 2 is not allowed.',
            },
            2: {
              type: 'CALCULATION',
              why: '$(a - 2)x > 0$ with positive $x$ needs $a - 2 > 0$. A sign slip gives $a < 2$, which makes the product negative.',
            },
            3: {
              type: 'CONCEPT',
              why: '$a > 0$ allows $a = 1$, which gives $-x > 0$: false for positive $x$. The key quantity is $a - 2$.',
            },
          },
        },
        {
          id: 'q11',
          difficulty: 'HARD',
          stem: 'In the inequality $5 - 3(x - k) \\ge 2x + 1$, $k$ is a constant. The solution set of the inequality is $x \\le 4$. What is the value of $k$?',
          spr: { value: 16 / 3, tolerance: 0.001, display: '16/3' },
          explanation:
            'Distribute: $5 - 3x + 3k \\ge 2x + 1$. Move the $x$-terms right and constants left: $4 + 3k \\ge 5x$, so $x \\le \\frac{4 + 3k}{5}$. This must equal $x \\le 4$: $\\frac{4 + 3k}{5} = 4$, so $4 + 3k = 20$ and $k = \\frac{16}{3}$ (about 5.333).\nForgetting to distribute the $-3$ to $-k$ (writing $-3k$) leads to $k = -\\frac{16}{3}$.',
          hint: 'Solve for $x$ in terms of $k$, then match the boundary to 4.',
          sprTraps: [
            {
              value: -16 / 3,
              type: 'CALCULATION',
              why: 'You distributed $-3$ as $-3k$ instead of $+3k$. A negative times a negative is positive.',
            },
            {
              value: 16,
              type: 'CALCULATION',
              why: 'You multiplied only $x$ by $-3$ and left $k$ alone. Distribute to both terms: $-3(x - k) = -3x + 3k$.',
            },
          ],
        },
        {
          id: 'q12',
          difficulty: 'HARD',
          stem: 'The point $(3, 5)$ is a solution to the system of inequalities $y < 2x + c$ and $y > -x + 1$, where $c$ is a constant. Which of the following could be the value of $c$?',
          choices: ['$-3$', '$-2$', '$-1$', '0'],
          correct: 3,
          explanation:
            'The second inequality holds: $5 > -3 + 1 = -2$ ✓. The first requires $5 < 2(3) + c = 6 + c$, so $c > -1$. Only 0 is greater than $-1$: check $5 < 6$ ✓.\n"$-1$" is the boundary: it gives $5 < 5$, which is false because the inequality is strict. "$-2$" and "$-3$" give $5 < 4$ and $5 < 3$, both false.',
          hint: 'Substitute the point into the inequality that contains $c$, and watch for strict versus inclusive signs.',
          traps: {
            0: {
              type: 'CALCULATION',
              why: '$c = -3$ gives $5 < 3$, which is false. Solving $5 < 6 + c$ gives $c > -1$; a reversed sign leads here.',
            },
            1: {
              type: 'CALCULATION',
              why: '$c = -2$ gives $5 < 4$, which is false. You need $c > -1$; reversing the inequality leads here.',
            },
            2: {
              type: 'TRAP',
              why: '$c = -1$ is the boundary. It gives $5 < 5$, which is false because the inequality is strict.',
            },
          },
        },
      ],
    },
  ],
};
