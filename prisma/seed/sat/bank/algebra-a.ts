import type { SatBank } from '../types';

/** Extra algebra items (part a). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'algebra',
  items: {
    'linear-equations-one-variable': [
      {
        id: 'q101',
        difficulty: 'EASY',
        stem: 'If $\\frac{x}{4} + 3 = 10$, what is the value of $x$?',
        choices: ['28', '52', '7', '1.75'],
        correct: 0,
        explanation:
          'Subtract 3 from both sides: $\\frac{x}{4} = 7$. Multiply both sides by 4: $x = 28$. Check: $\\frac{28}{4} + 3 = 7 + 3 = 10$. ✓\n"7" is the value of $\\frac{x}{4}$, one step short. "52" comes from adding 3 instead of subtracting it ($\\frac{x}{4} = 13$). "1.75" divides 7 by 4 instead of multiplying.',
        hint: 'Undo the $+3$ first. Then ask: what number divided by 4 gives what is left?',
        traps: {
          1: {
            type: 'CALCULATION',
            why: 'You added 3 to 10 instead of subtracting it, so you got $\\frac{x}{4} = 13$. Undo $+3$ by subtracting 3.',
          },
          2: {
            type: 'MISREAD',
            why: '7 is the value of $\\frac{x}{4}$. One more step: multiply by 4 to get $x$.',
          },
          3: {
            type: 'CALCULATION',
            why: 'You divided 7 by 4. To undo division by 4, multiply by 4.',
          },
        },
      },
      {
        id: 'q102',
        difficulty: 'EASY',
        stem: 'A print shop charges a 15-dollar setup fee plus 0.40 dollar for each flyer it prints. A customer’s total charge for one order was 83 dollars. How many flyers were printed?',
        spr: { value: 170, display: '170' },
        explanation:
          'Let $n$ be the number of flyers: $15 + 0.40n = 83$. Subtract 15: $0.40n = 68$. Divide by 0.40: $n = 170$.\nCheck: $15 + 0.40(170) = 15 + 68 = 83$. ✓\nDividing 83 by 0.40 (getting 207.5) forgets that the setup fee is part of the 83 dollars.',
        hint: 'The setup fee is charged once. Remove it from the total before you think about the price per flyer.',
        sprTraps: [
          {
            value: 207.5,
            type: 'METHOD',
            why: 'Dividing 83 by 0.40 treats the whole charge as flyer cost. Subtract the 15-dollar setup fee first.',
          },
          {
            value: 245,
            type: 'CALCULATION',
            why: 'You added the fee to the total, $(83 + 15) \\div 0.40$. The fee is already inside the 83 dollars, so subtract it.',
          },
        ],
      },
      {
        id: 'q103',
        difficulty: 'EASY',
        stem: 'What value of $x$ is the solution to $9 - 2x = 3x - 16$?',
        choices: ['$-\\frac{7}{5}$', '5', '25', '$-5$'],
        correct: 1,
        explanation:
          'Add $2x$ to both sides: $9 = 5x - 16$. Add 16 to both sides: $25 = 5x$. Divide by 5: $x = 5$. Check: $9 - 10 = -1$ and $15 - 16 = -1$. ✓\n"25" is the value of $5x$ (or what you get if $-2x$ moves across without changing sign). "$-\\frac{7}{5}$" comes from subtracting 16 instead of adding it. "$-5$" drops the sign while dividing.',
        hint: 'Collect the $x$-terms on the side where they stay positive, and remember that moving a term across the equals sign changes its sign.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'You wrote $5x = 9 - 16$. To move $-16$ to the other side you add 16, giving $5x = 25$.',
          },
          2: {
            type: 'MISREAD',
            why: '25 is the value of $5x$. Divide by 5 to finish solving for $x$.',
          },
          3: {
            type: 'CALCULATION',
            why: 'A sign slipped at the last step. If $-5x = -25$, then $x$ is positive, since a negative divided by a negative is positive.',
          },
        },
      },
      {
        id: 'q104',
        difficulty: 'MEDIUM',
        stem: 'The graph shows the total cost $C$, in dollars, of renting a paddleboard for $h$ hours, for $0 \\le h \\le 4$. The cost is a fixed fee plus a constant charge per hour. If the same pricing continues for longer rentals, for how many hours can a customer rent a paddleboard for a total cost of 135 dollars?',
        figure: {
          file: 'linear-equations-one-variable-q104.svg',
          alt: 'Line graph titled Paddleboard Rental. Horizontal axis: rental time in hours, 0 to 5. Vertical axis: total cost in dollars, 0 to 70. A line segment runs from the point (0, 18) to the point (4, 54).',
        },
        choices: ['10', '15', '13', '17'],
        correct: 2,
        explanation:
          'The fixed fee is the cost at $h = 0$: 18 dollars. The hourly charge is the slope: $\\frac{54 - 18}{4 - 0} = 9$ dollars per hour. So $C = 18 + 9h$.\nSet $18 + 9h = 135$: $9h = 117$, so $h = 13$.\n"15" divides 135 by 9 and forgets the fee. "17" adds the fee instead of subtracting it. "10" uses $\\frac{54}{4} = 13.5$ as the hourly rate, which counts the fee as if it were charged by the hour.',
        hint: 'Read the fee from where the line starts, and find the hourly charge from how much the cost rises between the two marked points.',
        traps: {
          0: {
            type: 'METHOD',
            why: 'You used $54 \\div 4 = 13.5$ as the hourly rate. That spreads the 18-dollar fee over the hours. The rate is the rise from 18 to 54 over 4 hours.',
          },
          1: {
            type: 'METHOD',
            why: 'Dividing 135 by 9 ignores the 18-dollar fixed fee. Subtract the fee before dividing by the hourly rate.',
          },
          3: {
            type: 'CALCULATION',
            why: 'You added the fee: $(135 + 18) \\div 9$. The fee is part of the 135 dollars, so subtract it.',
          },
        },
      },
      {
        id: 'q105',
        difficulty: 'MEDIUM',
        stem: 'If $3(2x - 5) = 4x + 9$, what is the value of $x - 2$?',
        choices: ['$-5$', '5', '12', '10'],
        correct: 3,
        explanation:
          'Distribute: $6x - 15 = 4x + 9$. Subtract $4x$: $2x - 15 = 9$. Add 15: $2x = 24$, so $x = 12$. Then $x - 2 = 10$.\n"12" is $x$, not $x - 2$. "5" comes from distributing the 3 only to $2x$ ($6x - 5 = 4x + 9$ gives $x = 7$). "$-5$" comes from subtracting 15 instead of adding it ($2x = -6$).',
        hint: 'Solve for $x$ first, then answer the question that was actually asked.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'From $2x - 15 = 9$ you subtracted 15, getting $2x = -6$. Undo $-15$ by adding 15.',
          },
          1: {
            type: 'CALCULATION',
            why: 'You multiplied only $2x$ by 3 and wrote $6x - 5$. The 3 multiplies the $-5$ too, giving $6x - 15$.',
          },
          2: {
            type: 'MISREAD',
            why: '12 is the value of $x$. The question asks for $x - 2$.',
          },
        },
      },
      {
        id: 'q106',
        difficulty: 'MEDIUM',
        stem: 'What is the solution to the equation $\\frac{x + 3}{5} - \\frac{x - 1}{3} = 1$?',
        spr: { value: -0.5, tolerance: 0.001, display: '-1/2' },
        explanation:
          'Multiply every term by 15: $3(x + 3) - 5(x - 1) = 15$. Distribute carefully, including the minus sign: $3x + 9 - 5x + 5 = 15$. Combine: $-2x + 14 = 15$, so $-2x = 1$ and $x = -\\frac{1}{2}$ (or $-0.5$).\nCheck: $\\frac{2.5}{5} - \\frac{-1.5}{3} = 0.5 + 0.5 = 1$. ✓',
        hint: 'Clear the fractions with 15, and treat each numerator as a group in parentheses. The minus sign in front of the second fraction applies to its whole numerator.',
        sprTraps: [
          {
            value: -5.5,
            type: 'CALCULATION',
            why: 'You wrote $-5x - 5$ instead of $-5x + 5$. The minus sign multiplies both terms of $(x - 1)$, so $-5(x - 1) = -5x + 5$.',
          },
          {
            value: 6.5,
            type: 'CALCULATION',
            why: 'You multiplied the fractions by 15 but left the right side as 1. Every term, including the 1, must be multiplied by 15.',
          },
        ],
      },
      {
        id: 'q107',
        difficulty: 'MEDIUM',
        stem: 'Which of the following equations has no solution?',
        choices: [
          '$3(x + 2) = 3x + 6$',
          '$3(x + 2) = 2x + 6$',
          '$3(x + 2) = -3x + 6$',
          '$3(x + 2) = 3x + 2$',
        ],
        correct: 3,
        explanation:
          'Each left side is $3x + 6$. An equation has no solution when the $x$-terms match but the constants do not.\n$3x + 6 = 3x + 2$ leads to $6 = 2$, which is never true: no solution. ✓\n"$3(x + 2) = 3x + 6$" is true for every $x$ (infinitely many solutions). "$3(x + 2) = 2x + 6$" and "$3(x + 2) = -3x + 6$" have different $x$-coefficients, so each has exactly one solution, $x = 0$.',
        hint: 'Expand the left side. Then compare the coefficient of $x$ and the constant on each side.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Both sides are exactly $3x + 6$, so every value of $x$ works. That is infinitely many solutions, not none.',
          },
          1: {
            type: 'CONCEPT',
            why: 'The $x$-coefficients 3 and 2 differ, so the equation has exactly one solution ($x = 0$).',
          },
          2: {
            type: 'TRAP',
            why: 'The 3s look alike, but $3x$ and $-3x$ are different coefficients. The equation has one solution, $x = 0$.',
          },
        },
      },
      {
        id: 'q108',
        difficulty: 'HARD',
        stem: 'Mira drove from her home to a lake at an average speed of 60 kilometers per hour and returned home along the same road at an average speed of 40 kilometers per hour. The round trip took 5 hours of driving in total. How many kilometers is it from Mira’s home to the lake?',
        choices: ['125', '120', '250', '240'],
        correct: 1,
        explanation:
          'Let $d$ be the one-way distance. Time going is $\\frac{d}{60}$ and time returning is $\\frac{d}{40}$, so $\\frac{d}{60} + \\frac{d}{40} = 5$.\nMultiply by 120: $2d + 3d = 600$, so $5d = 600$ and $d = 120$.\nCheck: $2 + 3 = 5$ hours. ✓\n"125" averages the two speeds (50 km/h) and splits the 5 hours evenly, but Mira spends more time at the slower speed. "240" is the round-trip distance. "250" is 50 km/h times 5 hours, which uses the wrong average speed and gives a round trip.',
        hint: 'Write the time for each leg as distance divided by speed, and set the sum equal to 5.',
        traps: {
          0: {
            type: 'METHOD',
            why: 'Averaging 60 and 40 to get 50 km/h assumes equal time at each speed. Mira drives longer at 40 km/h, so use time = distance ÷ speed for each leg.',
          },
          2: {
            type: 'METHOD',
            why: 'You multiplied an average speed of 50 by 5 hours. That simple average is wrong here, and the product would be a round trip, not one way.',
          },
          3: {
            type: 'MISREAD',
            why: '240 kilometers is the whole round trip. The question asks for the one-way distance from home to the lake.',
          },
        },
      },
      {
        id: 'q109',
        difficulty: 'HARD',
        stem: 'In the equation $\\frac{3}{4}(8x - a) = 2(3x + 5) - 1$, $a$ is a constant. For what value of $a$ does the equation have infinitely many solutions?',
        spr: { value: -12, display: '-12' },
        explanation:
          'Expand both sides. Left: $\\frac{3}{4}(8x) - \\frac{3}{4}a = 6x - \\frac{3a}{4}$. Right: $6x + 10 - 1 = 6x + 9$.\nThe $x$-terms already match, so the equation has infinitely many solutions exactly when the constants match: $-\\frac{3a}{4} = 9$. Multiply by $-\\frac{4}{3}$: $a = -12$.\nCheck: $\\frac{3}{4}(8x + 12) = 6x + 9$. ✓',
        hint: 'Infinitely many solutions means the two sides become the same expression. After expanding, which part still depends on $a$?',
        sprTraps: [
          {
            value: 12,
            type: 'CALCULATION',
            why: 'A sign slipped. The left constant is $-\\frac{3a}{4}$, and it must equal $+9$, so $a$ must be negative.',
          },
          {
            value: -9,
            type: 'CALCULATION',
            why: 'You did not multiply $a$ by $\\frac{3}{4}$. The fraction multiplies both terms inside the parentheses, so the constant is $-\\frac{3a}{4}$.',
          },
        ],
      },
      {
        id: 'q110',
        difficulty: 'HARD',
        stem: 'In the equation $5(x - k) = 2x + 3k$, $k$ is a nonzero constant. What is the value of $\\frac{x}{k}$?',
        choices: ['$\\frac{8}{7}$', '$\\frac{3}{8}$', '$\\frac{8}{3}$', '$-\\frac{2}{3}$'],
        correct: 2,
        explanation:
          'Distribute: $5x - 5k = 2x + 3k$. Subtract $2x$ and add $5k$: $3x = 8k$. Divide both sides by $3k$: $\\frac{x}{k} = \\frac{8}{3}$.\nCheck with $k = 3$: $x = 8$, and $5(5) = 25 = 16 + 9$. ✓\n"$-\\frac{2}{3}$" comes from moving $-5k$ across without changing its sign ($3x = 3k - 5k$). "$\\frac{8}{7}$" adds $2x$ instead of subtracting it. "$\\frac{3}{8}$" is $\\frac{k}{x}$, the reciprocal.',
        hint: 'Treat $k$ like a number. Get all the $x$-terms on one side and all the $k$-terms on the other.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'You added $2x$ to the left side ($7x$) instead of subtracting it. Moving $2x$ across the equals sign gives $5x - 2x = 3x$.',
          },
          1: {
            type: 'MISREAD',
            why: 'From $3x = 8k$ you found $\\frac{k}{x}$. The question asks for $\\frac{x}{k}$, the reciprocal.',
          },
          3: {
            type: 'CALCULATION',
            why: 'You moved $-5k$ across without changing its sign, getting $3x = 3k - 5k$. Adding $5k$ to both sides gives $3x = 3k + 5k = 8k$.',
          },
        },
      },
    ],
    'linear-functions': [
      {
        id: 'q101',
        difficulty: 'EASY',
        stem: 'The graph of the linear function $f$ is shown in the $xy$-plane. Which equation defines $f$?',
        figure: {
          file: 'linear-functions-q101.svg',
          alt: 'A line in the xy-plane, with both axes from negative 5 to 5. The line rises from left to right and passes through the marked points (0, negative 3) and (2, 1).',
        },
        choices: [
          '$f(x) = 2x - 3$',
          '$f(x) = -3x + 2$',
          '$f(x) = \\frac{1}{2}x - 3$',
          '$f(x) = 2x + 3$',
        ],
        correct: 0,
        explanation:
          'The $y$-intercept is $-3$ (the point $(0, -3)$). The slope is $\\frac{1 - (-3)}{2 - 0} = \\frac{4}{2} = 2$. So $f(x) = 2x - 3$.\n"$f(x) = \\frac{1}{2}x - 3$" uses run over rise. "$f(x) = 2x + 3$" has the wrong sign on the intercept. "$f(x) = -3x + 2$" swaps the roles of the slope and the intercept.',
        hint: 'Where does the line cross the $y$-axis? How much does $y$ go up when $x$ goes from 0 to 2?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'This puts the intercept, $-3$, in the slope position and the slope in the intercept position. In $mx + b$, $b$ is where the line crosses the $y$-axis.',
          },
          2: {
            type: 'CALCULATION',
            why: 'You divided the change in $x$ by the change in $y$. Slope is rise over run: $\\frac{4}{2} = 2$.',
          },
          3: {
            type: 'MISREAD',
            why: 'The line crosses the $y$-axis below the origin, at $(0, -3)$, so the constant term is $-3$, not $+3$.',
          },
        },
      },
      {
        id: 'q102',
        difficulty: 'EASY',
        stem: 'The function $h$ is defined by $h(x) = 7 - 3x$. What is the value of $h(-2)$?',
        choices: ['1', '13', '$-8$', '$-13$'],
        correct: 1,
        explanation:
          'Substitute $-2$ for $x$: $h(-2) = 7 - 3(-2) = 7 + 6 = 13$.\n"1" treats $-3(-2)$ as $-6$. "$-8$" subtracts first, $(7 - 3)(-2)$, ignoring the order of operations. "$-13$" makes every sign negative.',
        hint: 'Put $-2$ in parentheses wherever $x$ appears. What is $-3$ times $-2$?',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'A negative times a negative is positive: $-3(-2) = +6$, so the result is $7 + 6$, not $7 - 6$.',
          },
          2: {
            type: 'CALCULATION',
            why: 'You computed $(7 - 3)(-2)$. Multiplication comes before subtraction, so find $3(-2)$ first.',
          },
          3: {
            type: 'CALCULATION',
            why: 'You got the size right but the sign wrong. $7 - 3(-2) = 7 + 6$, which is positive.',
          },
        },
      },
      {
        id: 'q103',
        difficulty: 'EASY',
        stem: 'The height, in centimeters, of a sunflower seedling $t$ weeks after it was measured is given by $p(t) = 45 + 2.5t$. What is the height of the seedling, in centimeters, 8 weeks after it was measured?',
        spr: { value: 65, display: '65' },
        explanation:
          'Substitute $t = 8$: $p(8) = 45 + 2.5(8) = 45 + 20 = 65$ centimeters.\nA common slip is adding first, $(45 + 2.5)(8) = 380$, which ignores the order of operations.',
        hint: 'Replace $t$ with 8 and do the multiplication before the addition.',
        sprTraps: [
          {
            value: 380,
            type: 'CALCULATION',
            why: 'You added 45 and 2.5 before multiplying by 8. Only the 2.5 is multiplied by the number of weeks.',
          },
          {
            value: 20,
            type: 'MISREAD',
            why: '20 centimeters is how much the seedling grew in 8 weeks. Add the starting height of 45 to get its height.',
          },
        ],
      },
      {
        id: 'q104',
        difficulty: 'MEDIUM',
        stem: 'The graph shows the balance $V$, in dollars, remaining on a transit card after $n$ rides. What is the best interpretation of the slope of the graph in this context?',
        figure: {
          file: 'linear-functions-q104.svg',
          alt: 'Line graph titled Transit Card Balance. Horizontal axis: number of rides, 0 to 26. Vertical axis: balance in dollars, 0 to 70. A line falls from (0, 60) through the marked point (10, 35) to (24, 0).',
        },
        choices: [
          'Each ride reduces the balance by 25 dollars.',
          'The card started with a balance of 60 dollars.',
          'Each ride reduces the balance by 2.50 dollars.',
          'After 10 rides, the balance is 35 dollars.',
        ],
        correct: 2,
        explanation:
          'Slope $= \\frac{35 - 60}{10 - 0} = \\frac{-25}{10} = -2.5$. The balance drops 2.50 dollars for each additional ride.\n"Each ride reduces the balance by 25 dollars" uses the total drop over 10 rides. "The card started with a balance of 60 dollars" describes the $V$-intercept. "After 10 rides, the balance is 35 dollars" is a true point on the graph, but it is not a rate.',
        hint: 'Slope is a rate: change in balance per one ride.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'The balance drops 25 dollars over 10 rides, not per ride. Divide by the 10 rides to get the change for one ride.',
          },
          1: {
            type: 'CONCEPT',
            why: 'This is true, but it describes the intercept (the value when $n = 0$), not the slope.',
          },
          3: {
            type: 'TRAP',
            why: 'This is a true fact read from one point, but slope describes how the balance changes per ride, not a single value.',
          },
        },
      },
      {
        id: 'q105',
        difficulty: 'MEDIUM',
        stem: 'For the linear function $f$, $f(-1) = 8$ and $f(3) = -4$. Which equation defines $f$?',
        choices: [
          '$f(x) = 3x + 11$',
          '$f(x) = -3x + 11$',
          '$f(x) = -\\frac{1}{3}x + \\frac{23}{3}$',
          '$f(x) = -3x + 5$',
        ],
        correct: 3,
        explanation:
          'Slope: $\\frac{-4 - 8}{3 - (-1)} = \\frac{-12}{4} = -3$. Use $(-1, 8)$: $8 = -3(-1) + b = 3 + b$, so $b = 5$. Thus $f(x) = -3x + 5$. Check: $f(3) = -9 + 5 = -4$. ✓\n"$f(x) = -3x + 11$" comes from treating the point as $(1, 8)$, a sign slip with $x = -1$. "$f(x) = 3x + 11$" also drops the negative slope. "$f(x) = -\\frac{1}{3}x + \\frac{23}{3}$" uses the change in $x$ over the change in $y$.',
        hint: 'Find the slope from the two points, then use either point to find the $y$-intercept. Watch the sign of $-1$.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'The output falls from 8 to $-4$ as $x$ increases, so the slope must be negative. Check: this rule gives $f(3) = 20$, not $-4$.',
          },
          1: {
            type: 'CALCULATION',
            why: 'You solved $8 = -3(1) + b$. The input is $-1$, so $-3(-1) = +3$ and $b = 5$.',
          },
          2: {
            type: 'CALCULATION',
            why: 'You divided the change in $x$ by the change in $y$. Slope is change in output over change in input: $\\frac{-12}{4}$.',
          },
        },
      },
      {
        id: 'q106',
        difficulty: 'MEDIUM',
        passage: '| $x$ | $-2$ | 1 | 4 | 7 |\n| $g(x)$ | 17 | 11 | 5 | $-1$ |',
        stem: 'The table shows four values of the linear function $g$. For what value of $x$ is $g(x) = 0$?',
        spr: { value: 6.5, tolerance: 0.001, display: '6.5' },
        explanation:
          'Each time $x$ increases by 3, $g(x)$ decreases by 6, so the slope is $\\frac{-6}{3} = -2$. Using $(1, 11)$: $11 = -2(1) + b$, so $b = 13$ and $g(x) = -2x + 13$.\nSet $-2x + 13 = 0$: $x = \\frac{13}{2} = 6.5$ (also accept 13/2). This fits the table: $g(7) = -1$ is just past the zero.',
        hint: 'Find the rule for $g$ first. The zero must lie between two of the table’s $x$-values where the output changes sign.',
        sprTraps: [
          {
            value: 13,
            type: 'MISREAD',
            why: '13 is $g(0)$, the $y$-intercept. The question asks for the input that makes the output 0.',
          },
          {
            value: -6.5,
            type: 'CALCULATION',
            why: 'A sign slipped when solving $-2x + 13 = 0$. Adding $2x$ gives $2x = 13$, so $x$ is positive.',
          },
        ],
      },
      {
        id: 'q107',
        difficulty: 'MEDIUM',
        stem: 'The function $f$ is defined by $f(x) = 4x + k$, where $k$ is a constant. If $f(k) = 30$, what is the value of $f(2)$?',
        choices: ['6', '8', '14', '38'],
        correct: 2,
        explanation:
          'Substitute $x = k$: $f(k) = 4k + k = 5k = 30$, so $k = 6$. Then $f(x) = 4x + 6$ and $f(2) = 8 + 6 = 14$.\n"6" is the value of $k$, not $f(2)$. "8" is only $4(2)$ and leaves out $k$. "38" treats 30 as the constant, $4(2) + 30$.',
        hint: 'Replace every $x$ with $k$ in $f(x) = 4x + k$. How many $k$’s do you get?',
        traps: {
          0: {
            type: 'MISREAD',
            why: '6 is the value of $k$. You still need to evaluate $f(2) = 4(2) + 6$.',
          },
          1: {
            type: 'CALCULATION',
            why: 'You found $4(2) = 8$ but left out the constant $k$. Add $k = 6$.',
          },
          3: {
            type: 'CONCEPT',
            why: '30 is the output $f(k)$, not the constant $k$. Solve $4k + k = 30$ to find $k$ first.',
          },
        },
      },
      {
        id: 'q108',
        difficulty: 'HARD',
        stem: 'For the linear function $f$, $f(4) = 3 \\cdot f(1)$ and $f(2) = 10$. What is the value of $f(0)$?',
        choices: ['0', '2', '4', '6'],
        correct: 1,
        explanation:
          'Write $f(x) = mx + b$. Then $f(4) = 4m + b$ and $f(1) = m + b$. The condition gives $4m + b = 3m + 3b$, so $m = 2b$.\nAlso $f(2) = 2m + b = 10$. Substitute $m = 2b$: $4b + b = 10$, so $b = 2$ and $m = 4$.\nThus $f(0) = b = 2$. Check: $f(4) = 18$ and $3f(1) = 3(6) = 18$. ✓\n"4" is the slope. "6" is $f(1)$. "0" assumes $f$ is proportional (graph through the origin), which would force $f(4) = 4f(1)$, not $3f(1)$.',
        hint: 'Write $f(x) = mx + b$ and turn each fact into an equation in $m$ and $b$.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'If $f(0) = 0$, then $f(4)$ would be 4 times $f(1)$, not 3 times. The 3 tells you the graph does not pass through the origin.',
          },
          2: {
            type: 'MISREAD',
            why: '4 is the slope $m$. The question asks for $f(0)$, which is the intercept $b$.',
          },
          3: {
            type: 'MISREAD',
            why: '6 is $f(1) = m + b$. The question asks for $f(0)$.',
          },
        },
      },
      {
        id: 'q109',
        difficulty: 'HARD',
        stem: 'An oven was turned on at time $t = 0$ and heats at a constant rate. The graph shows the oven’s temperature $T$, in degrees Fahrenheit, from $t = 2$ to $t = 8$ minutes. If the oven keeps heating at the same rate, how many minutes after it was turned on will its temperature reach 400 degrees Fahrenheit?',
        figure: {
          file: 'linear-functions-q109.svg',
          alt: 'Line graph titled Oven Temperature. Horizontal axis: time in minutes, 0 to 10. Vertical axis: temperature in degrees Fahrenheit, 0 to 350. A line segment from t = 2 to t = 8 passes through the marked points (2, 125) and (6, 225).',
        },
        spr: { value: 13, display: '13' },
        explanation:
          'Rate: $\\frac{225 - 125}{6 - 2} = \\frac{100}{4} = 25$ degrees per minute. Starting temperature: $125 - 25(2) = 75$, so $T = 75 + 25t$.\nSet $75 + 25t = 400$: $25t = 325$, so $t = 13$ minutes.\nCheck by counting from the graph: from 125 at $t = 2$, the oven needs $400 - 125 = 275$ more degrees, which takes 11 more minutes, so $t = 2 + 11 = 13$. ✓',
        hint: 'The graph starts at $t = 2$, not at $t = 0$. Find the rate first, then work out the temperature when the oven was turned on.',
        sprTraps: [
          {
            value: 11,
            type: 'MISREAD',
            why: '11 minutes is the time after $t = 2$. The question asks for the time since the oven was turned on, so add the first 2 minutes.',
          },
          {
            value: 16,
            type: 'METHOD',
            why: 'Dividing 400 by 25 assumes the oven started at 0 degrees. It started at 75 degrees, so it needs only 325 more.',
          },
        ],
      },
      {
        id: 'q110',
        difficulty: 'HARD',
        stem: 'For the linear function $h$, $h(x + 4) = h(x) - 10$ for all values of $x$. The graph of $y = h(x)$ in the $xy$-plane crosses the $x$-axis at $x = 6$. What is the value of $h(0)$?',
        choices: ['$-15$', '15', '30', '60'],
        correct: 1,
        explanation:
          'Increasing $x$ by 4 decreases $h(x)$ by 10, so the slope is $\\frac{-10}{4} = -2.5$. The $x$-intercept tells you $h(6) = 0$.\nGoing from $x = 6$ back to $x = 0$ is a change of $-6$ in $x$, so $h$ changes by $(-6)(-2.5) = 15$: $h(0) = 0 + 15 = 15$.\nCheck: $h(x) = -2.5x + 15$ gives $h(6) = 0$ and $h(x + 4) = h(x) - 10$. ✓\n"$-15$" moves in the wrong direction along a falling line. "30" uses $-5$ as the slope. "60" uses $-10$ as the slope, ignoring the 4-unit step.',
        hint: 'The statement $h(x + 4) = h(x) - 10$ describes a change in output over a change in input. What is that rate per 1 unit?',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'The line falls as $x$ increases, so to the left of $x = 6$ it is above the $x$-axis. $h(0)$ must be positive.',
          },
          2: {
            type: 'CALCULATION',
            why: 'You used a slope of $-5$. The change of $-10$ happens over 4 units of $x$, so the slope is $-10 \\div 4 = -2.5$.',
          },
          3: {
            type: 'CONCEPT',
            why: 'You treated $-10$ as the slope. That is the change over 4 units of $x$, not 1 unit.',
          },
        },
      },
    ],
    'linear-equations-two-variables': [
      {
        id: 'q101',
        difficulty: 'EASY',
        stem: 'In the $xy$-plane, what is the $x$-intercept of the graph of $5x - 2y = 30$?',
        choices: ['$(0, -15)$', '$(-6, 0)$', '$(6, 0)$', '$(15, 0)$'],
        correct: 2,
        explanation:
          'At the $x$-intercept, $y = 0$. Then $5x = 30$, so $x = 6$, and the intercept is $(6, 0)$.\n"$(0, -15)$" is the $y$-intercept (set $x = 0$). "$(-6, 0)$" has a sign slip. "$(15, 0)$" divides 30 by the $y$-coefficient, 2, instead of the $x$-coefficient.',
        hint: 'Every point on the $x$-axis has the same $y$-coordinate. Which one?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'This is the $y$-intercept, found by setting $x = 0$. The $x$-intercept comes from setting $y = 0$.',
          },
          1: {
            type: 'CALCULATION',
            why: 'With $y = 0$ the equation is $5x = 30$, so $x$ is positive. The $-2y$ term disappears and does not change the sign.',
          },
          3: {
            type: 'CALCULATION',
            why: 'You divided 30 by 2, the coefficient of $y$. With $y = 0$, divide by the coefficient of $x$, which is 5.',
          },
        },
      },
      {
        id: 'q102',
        difficulty: 'EASY',
        stem: 'The line shown in the $xy$-plane is the graph of which equation?',
        figure: {
          file: 'linear-equations-two-variables-q102.svg',
          alt: 'A line in the xy-plane with x from negative 2 to 8 and y from negative 3 to 7. The line falls from left to right through the marked points (0, 4) and (6, 0).',
        },
        choices: ['$3x + 2y = 12$', '$2x + 3y = 12$', '$2x - 3y = 12$', '$4x + 6y = 12$'],
        correct: 1,
        explanation:
          'The line passes through $(0, 4)$ and $(6, 0)$. Test $2x + 3y = 12$: $2(0) + 3(4) = 12$ ✓ and $2(6) + 3(0) = 12$ ✓.\n"$3x + 2y = 12$" has intercepts $(4, 0)$ and $(0, 6)$, the reverse. "$2x - 3y = 12$" crosses the $y$-axis at $-4$. "$4x + 6y = 12$" uses the intercepts as coefficients, which gives intercepts $(3, 0)$ and $(0, 2)$.',
        hint: 'Check both marked points in each equation. A correct equation must work for both.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'This gives $x$-intercept 4 and $y$-intercept 6, the reverse of the graph. Plug in $(6, 0)$: $18 \\ne 12$.',
          },
          2: {
            type: 'CALCULATION',
            why: 'With $x = 0$ this gives $y = -4$, but the graph crosses the $y$-axis at positive 4.',
          },
          3: {
            type: 'METHOD',
            why: 'Putting the intercepts 4 and 6 in front of $x$ and $y$ does not produce those intercepts. Check $(6, 0)$: $24 \\ne 12$.',
          },
        },
      },
      {
        id: 'q103',
        difficulty: 'EASY',
        stem: 'Jordan spent exactly 36 dollars on $x$ notebooks that cost 3 dollars each and $y$ pens that cost 1.50 dollars each, so $3x + 1.5y = 36$. If Jordan bought 7 notebooks, how many pens did he buy?',
        spr: { value: 10, display: '10' },
        explanation:
          'Substitute $x = 7$: $3(7) + 1.5y = 36$, so $21 + 1.5y = 36$. Subtract 21: $1.5y = 15$. Divide by 1.5: $y = 10$ pens.',
        hint: 'Substitute the number of notebooks, then solve the one-variable equation for $y$.',
        sprTraps: [
          {
            value: 24,
            type: 'METHOD',
            why: 'Dividing 36 by 1.50 spends all the money on pens. The 7 notebooks already used 21 dollars.',
          },
          {
            value: 5,
            type: 'CALCULATION',
            why: 'You divided the remaining 15 dollars by 3, the notebook price. Pens cost 1.50 dollars each.',
          },
        ],
      },
      {
        id: 'q104',
        difficulty: 'MEDIUM',
        stem: 'A line in the $xy$-plane has slope $-\\frac{2}{3}$ and passes through the point $(3, -1)$. Which equation defines the line?',
        choices: ['$2x + 3y = -9$', '$3x + 2y = 7$', '$2x - 3y = 9$', '$2x + 3y = 3$'],
        correct: 3,
        explanation:
          'Point-slope form: $y + 1 = -\\frac{2}{3}(x - 3) = -\\frac{2}{3}x + 2$, so $y = -\\frac{2}{3}x + 1$. Multiply by 3: $3y = -2x + 3$, or $2x + 3y = 3$. Check: $2(3) + 3(-1) = 3$. ✓\n"$3x + 2y = 7$" has slope $-\\frac{3}{2}$, the reciprocal. "$2x - 3y = 9$" has slope $+\\frac{2}{3}$. "$2x + 3y = -9$" has the right slope but comes from subtracting instead of adding when finding the intercept; it misses $(3, -1)$.',
        hint: 'The slope of $Ax + By = C$ is $-\\frac{A}{B}$. Find the equations with the right slope, then test the point.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'The slope is right, but the point fails: $2(3) + 3(-1) = 3$, not $-9$. Recheck the intercept: $-1 + 2 = 1$.',
          },
          1: {
            type: 'CONCEPT',
            why: 'This line passes through $(3, -1)$, but its slope is $-\\frac{3}{2}$. Slope in standard form is $-\\frac{A}{B}$.',
          },
          2: {
            type: 'CALCULATION',
            why: 'This contains $(3, -1)$, but its slope is $+\\frac{2}{3}$. The slope of $2x - 3y = 9$ is $-\\frac{2}{-3}$, which is positive.',
          },
        },
      },
      {
        id: 'q105',
        difficulty: 'MEDIUM',
        stem: 'In the $xy$-plane, line $\\ell$ is parallel to the graph of $6x - 2y = 5$ and passes through the point $(2, 1)$. What is the $y$-coordinate of the $y$-intercept of line $\\ell$?',
        choices: ['$-5$', '7', '$-11$', '$\\frac{5}{3}$'],
        correct: 0,
        explanation:
          'Solve $6x - 2y = 5$ for $y$: $y = 3x - \\frac{5}{2}$, so the slope is 3. Line $\\ell$ has slope 3: $1 = 3(2) + b$, so $b = -5$.\n"7" uses slope $-3$ (a sign slip when solving for $y$). "$-11$" uses 6 as the slope. "$\\frac{5}{3}$" uses the perpendicular slope $-\\frac{1}{3}$.',
        hint: 'Parallel lines have equal slopes. Rewrite $6x - 2y = 5$ in slope-intercept form first.',
        traps: {
          1: {
            type: 'CALCULATION',
            why: 'You got a slope of $-3$. From $-2y = -6x + 5$, dividing by $-2$ gives $y = 3x - 2.5$, so the slope is $+3$.',
          },
          2: {
            type: 'CONCEPT',
            why: 'You used 6, the coefficient of $x$, as the slope. The slope of $Ax + By = C$ is $-\\frac{A}{B} = 3$.',
          },
          3: {
            type: 'CONCEPT',
            why: 'You used the slope $-\\frac{1}{3}$, which is for a perpendicular line. Parallel lines have the same slope.',
          },
        },
      },
      {
        id: 'q106',
        difficulty: 'MEDIUM',
        stem: 'In the $xy$-plane, a line with slope $-3$ passes through the points $(k, 4)$ and $(5, k)$, where $k$ is a constant. What is the value of $k$?',
        spr: { value: 5.5, tolerance: 0.001, display: '5.5' },
        explanation:
          'Slope $= \\frac{k - 4}{5 - k} = -3$. Multiply: $k - 4 = -3(5 - k) = -15 + 3k$. Then $11 = 2k$, so $k = 5.5$ (also accept 11/2).\nCheck: points $(5.5, 4)$ and $(5, 5.5)$ give $\\frac{1.5}{-0.5} = -3$. ✓',
        hint: 'Use the slope formula with the $y$-values on top and the $x$-values on the bottom, in the same order.',
        sprTraps: [
          {
            value: 4.75,
            type: 'CALCULATION',
            why: 'You mixed the order of the points, putting $4 - k$ on top but $5 - k$ on the bottom. Subtract both coordinates in the same order.',
          },
          {
            value: -5.5,
            type: 'CALCULATION',
            why: 'A sign slipped at the last step. From $k - 3k = -15 + 4$ you get $-2k = -11$, and dividing by $-2$ makes $k$ positive.',
          },
        ],
      },
      {
        id: 'q107',
        difficulty: 'MEDIUM',
        stem: 'A coach spent exactly 240 dollars on $x$ basketballs and $y$ soccer balls. Each basketball costs the same amount, and each soccer ball costs the same amount. The graph shows all possible combinations. What is the price, in dollars, of one soccer ball?',
        figure: {
          file: 'linear-equations-two-variables-q107.svg',
          alt: 'Graph with basketballs on the horizontal axis, 0 to 14, and soccer balls on the vertical axis, 0 to 18. A line segment runs from the marked point (0, 16) down to the marked point (12, 0).',
        },
        choices: ['20', '16', '12', '15'],
        correct: 3,
        explanation:
          'The point $(0, 16)$ means 0 basketballs and 16 soccer balls cost 240 dollars, so one soccer ball costs $\\frac{240}{16} = 15$ dollars. (The point $(12, 0)$ gives a basketball price of $\\frac{240}{12} = 20$ dollars.)\n"20" is the price of a basketball. "16" is the number of soccer balls at the intercept, not a price. "12" is the number of basketballs at the other intercept.',
        hint: 'At the $y$-intercept, all 240 dollars are spent on one kind of ball. Which kind?',
        traps: {
          0: {
            type: 'MISREAD',
            why: '20 dollars is the price of a basketball, from $(12, 0)$. The soccer-ball price comes from the point where $x = 0$.',
          },
          1: {
            type: 'MISREAD',
            why: '16 is how many soccer balls 240 dollars buys, not the price of one. Divide 240 by 16.',
          },
          2: {
            type: 'MISREAD',
            why: '12 is the number of basketballs at the $x$-intercept. It is a count, not a price.',
          },
        },
      },
      {
        id: 'q108',
        difficulty: 'HARD',
        stem: 'In the $xy$-plane, the graph of $4x + ky = 24$, where $k$ is a positive constant, has an $x$-intercept whose $x$-coordinate is 3 times the $y$-coordinate of its $y$-intercept. What is the value of $k$?',
        choices: ['$\\frac{4}{3}$', '12', '$-12$', '18'],
        correct: 1,
        explanation:
          '$x$-intercept: set $y = 0$, so $4x = 24$ and $x = 6$. $y$-intercept: set $x = 0$, so $y = \\frac{24}{k}$.\nThe condition is $6 = 3 \\cdot \\frac{24}{k}$, so $6k = 72$ and $k = 12$. Check: the intercepts are $(6, 0)$ and $(0, 2)$, and $6 = 3(2)$. ✓\n"$\\frac{4}{3}$" reverses the relationship (makes the $y$-intercept 3 times the $x$-intercept). "18" is the $y$-intercept in that reversed setup. "$-12$" gives a $y$-intercept of $-2$, and $3(-2) = -6$, not 6 (and $k$ must be positive anyway).',
        hint: 'Find each intercept in terms of $k$. Then translate "is 3 times" into an equation, keeping track of which is bigger.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'You made the $y$-intercept 3 times the $x$-intercept ($\\frac{24}{k} = 18$). The $x$-intercept is the larger one.',
          },
          2: {
            type: 'CALCULATION',
            why: 'A sign slip: $-12$ gives a $y$-intercept of $-2$, and $3(-2) = -6$, not 6. Also, the problem says $k$ is positive.',
          },
          3: {
            type: 'MISREAD',
            why: '18 would be the $y$-intercept if it were 3 times the $x$-intercept. The question asks for $k$, and the relationship is the other way.',
          },
        },
      },
      {
        id: 'q109',
        difficulty: 'HARD',
        stem: 'In the $xy$-plane, the graph of $ax + 6y = b$, where $a$ and $b$ are constants, is parallel to the line through $(1, 5)$ and $(4, -1)$. The graph of $ax + 6y = b$ passes through the point $(2, -1)$. What is the value of $b$?',
        spr: { value: 18, display: '18' },
        explanation:
          'The line through $(1, 5)$ and $(4, -1)$ has slope $\\frac{-1 - 5}{4 - 1} = -2$.\nThe slope of $ax + 6y = b$ is $-\\frac{a}{6}$. Set $-\\frac{a}{6} = -2$: $a = 12$.\nSubstitute $(2, -1)$: $b = 12(2) + 6(-1) = 24 - 6 = 18$.',
        hint: 'Find the slope you need, then write the slope of $ax + 6y = b$ in terms of $a$. Use the point last.',
        sprTraps: [
          {
            value: 12,
            type: 'MISREAD',
            why: '12 is the value of $a$. Substitute the point $(2, -1)$ to find $b$.',
          },
          {
            value: -30,
            type: 'CALCULATION',
            why: 'You used $a = -12$. The slope of $ax + 6y = b$ is $-\\frac{a}{6}$, so a slope of $-2$ needs $a = +12$.',
          },
        ],
      },
      {
        id: 'q110',
        difficulty: 'HARD',
        stem: 'A farmer spends exactly 1,800 dollars on $x$ bags of feed that cost 45 dollars each and $y$ bales of hay that cost 12 dollars each, so $45x + 12y = 1{,}800$. When this equation is graphed in the $xy$-plane with $y$ on the vertical axis, what is the best interpretation of the slope of the line?',
        choices: [
          'Each additional bag of feed means the farmer can buy 3.75 fewer bales of hay.',
          'Each additional bale of hay means the farmer can buy 3.75 fewer bags of feed.',
          'Each additional bag of feed means the farmer can buy about 0.27 fewer bales of hay.',
          'If the farmer buys no feed, the farmer can buy 150 bales of hay.',
        ],
        correct: 0,
        explanation:
          'Solve for $y$: $12y = -45x + 1{,}800$, so $y = -3.75x + 150$. The slope $-3.75$ is the change in $y$ (bales) for each 1-unit increase in $x$ (bags). One more 45-dollar bag uses money that would buy $\\frac{45}{12} = 3.75$ bales.\n"Each additional bale of hay means…3.75 fewer bags" reverses the variables. "about 0.27 fewer bales" uses $\\frac{12}{45}$, the reciprocal. "150 bales of hay" is the $y$-intercept, not the slope.',
        hint: 'Write $y$ in terms of $x$. Slope means change in the vertical variable for each 1-unit increase in the horizontal variable.',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'This swaps the roles. Slope tells how $y$ (bales) changes when $x$ (bags) increases by 1, not the other way around.',
          },
          2: {
            type: 'CALCULATION',
            why: '0.27 is $\\frac{12}{45}$, the reciprocal. One bag costs 45 dollars, which equals the cost of $\\frac{45}{12}$ bales.',
          },
          3: {
            type: 'CONCEPT',
            why: 'This is true, but it describes the $y$-intercept, $(0, 150)$, not the slope.',
          },
        },
      },
    ],
    'systems-of-linear-equations': [
      {
        id: 'q101',
        difficulty: 'EASY',
        stem: 'If $y = 3x - 2$ and $y = x + 6$, what is the value of $y$?',
        choices: ['4', '10', '8', '6'],
        correct: 1,
        explanation:
          'Set the expressions equal: $3x - 2 = x + 6$. Then $2x = 8$, so $x = 4$. Substitute: $y = 4 + 6 = 10$. Check: $3(4) - 2 = 10$. ✓\n"4" is $x$, not $y$. "8" comes from $2x = 4$ (subtracting 2 instead of adding it), giving $x = 2$ and $y = 8$. "6" is the $y$-intercept of the second line.',
        hint: 'Both expressions equal $y$, so they equal each other. Solve for $x$, then find $y$.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '4 is the value of $x$. Substitute it into either equation to find $y$.',
          },
          2: {
            type: 'CALCULATION',
            why: 'From $3x - 2 = x + 6$ you got $2x = 4$. Adding 2 to both sides gives $2x = 8$.',
          },
          3: {
            type: 'MISREAD',
            why: '6 is where the line $y = x + 6$ crosses the $y$-axis, not where the two lines meet.',
          },
        },
      },
      {
        id: 'q102',
        difficulty: 'EASY',
        stem: 'The graphs of the two equations in a system of linear equations are shown. What is the solution $(x, y)$ to the system?',
        figure: {
          file: 'systems-of-linear-equations-q102.svg',
          alt: 'Two lines in the xy-plane. Line l passes through (0, negative 1) and (1, 1). Line m, dashed, passes through (0, 5) and (5, 0). The lines cross at one marked grid point.',
        },
        choices: ['$(3, 2)$', '$(0, 5)$', '$(0, -1)$', '$(2, 3)$'],
        correct: 3,
        explanation:
          'The solution is the intersection point of the lines, which is $(2, 3)$. Check with equations: line $\\ell$ is $y = 2x - 1$ and line $m$ is $y = -x + 5$; at $x = 2$ both give $y = 3$. ✓\n"$(3, 2)$" swaps the coordinates. "$(0, 5)$" and "$(0, -1)$" are the $y$-intercepts of the two lines, each on only one line.',
        hint: 'A solution must satisfy both equations, so it must lie on both lines.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'You swapped the coordinates. The point is 2 units right and 3 units up, so $x = 2$ and $y = 3$.',
          },
          1: {
            type: 'CONCEPT',
            why: '$(0, 5)$ is on line $m$ only. A solution of the system must lie on both lines.',
          },
          2: {
            type: 'CONCEPT',
            why: '$(0, -1)$ is the $y$-intercept of line $\\ell$, but it is not on line $m$.',
          },
        },
      },
      {
        id: 'q103',
        difficulty: 'EASY',
        stem: 'A jar contains 36 coins, all nickels (worth 5 cents each) and dimes (worth 10 cents each). The total value of the coins is 295 cents. How many dimes are in the jar?',
        spr: { value: 23, display: '23' },
        explanation:
          'Let $n$ be nickels and $d$ be dimes: $n + d = 36$ and $5n + 10d = 295$.\nSubstitute $n = 36 - d$: $5(36 - d) + 10d = 295$, so $180 + 5d = 295$, $5d = 115$, and $d = 23$. Then $n = 13$. Check: $65 + 230 = 295$. ✓',
        hint: 'Write one equation for the number of coins and one for their value.',
        sprTraps: [
          {
            value: 13,
            type: 'MISREAD',
            why: '13 is the number of nickels. The question asks for dimes: $36 - 13$.',
          },
          {
            value: 29.5,
            type: 'METHOD',
            why: 'Dividing 295 by 10 assumes every coin is a dime. Use both equations: the count and the value.',
          },
        ],
      },
      {
        id: 'q104',
        difficulty: 'MEDIUM',
        stem: 'The solution to the system $4x + 3y = 5$ and $2x - 3y = 13$ is $(x, y)$. What is the value of $y$?',
        choices: ['$-\\frac{7}{3}$', '3', '$\\frac{7}{3}$', '$\\frac{17}{3}$'],
        correct: 0,
        explanation:
          'Add the equations to eliminate $y$: $6x = 18$, so $x = 3$. Substitute into $4x + 3y = 5$: $12 + 3y = 5$, so $3y = -7$ and $y = -\\frac{7}{3}$. Check in the second equation: $6 - 3(-\\frac{7}{3}) = 6 + 7 = 13$. ✓\n"3" is $x$. "$\\frac{7}{3}$" loses the negative sign. "$\\frac{17}{3}$" adds 12 to 5 instead of subtracting.',
        hint: 'The $y$-terms are $+3y$ and $-3y$. What happens if you add the equations?',
        traps: {
          1: {
            type: 'MISREAD',
            why: '3 is the value of $x$. Substitute it back to find $y$.',
          },
          2: {
            type: 'CALCULATION',
            why: 'From $12 + 3y = 5$, $3y = 5 - 12 = -7$. The value of $y$ is negative.',
          },
          3: {
            type: 'CALCULATION',
            why: 'You wrote $3y = 5 + 12$. To move the 12 you subtract it: $3y = 5 - 12$.',
          },
        },
      },
      {
        id: 'q105',
        difficulty: 'MEDIUM',
        stem: 'A hiker walked a 26-kilometer trail. She walked part of the trail at 4 kilometers per hour and the rest at 5 kilometers per hour. The whole hike took 6 hours. For how many hours did she walk at 4 kilometers per hour?',
        choices: ['16', '4', '10', '2'],
        correct: 1,
        explanation:
          'Let $a$ and $b$ be the distances at 4 and 5 km/h: $a + b = 26$ and $\\frac{a}{4} + \\frac{b}{5} = 6$. Multiply the second by 20: $5a + 4b = 120$. Substitute $b = 26 - a$: $5a + 104 - 4a = 120$, so $a = 16$ km and $b = 10$ km.\nTime at 4 km/h: $\\frac{16}{4} = 4$ hours (and $\\frac{10}{5} = 2$ hours at 5 km/h; $4 + 2 = 6$ ✓).\n"16" is the distance at 4 km/h, not the time. "10" is the distance at 5 km/h. "2" is the time at 5 km/h.',
        hint: 'You can let your variables be distances or times. Whichever you choose, check that the final answer is a time at the slower pace.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '16 kilometers is the distance she walked at 4 km/h. The question asks for hours, so divide by 4.',
          },
          2: {
            type: 'MISREAD',
            why: '10 is the distance in kilometers at 5 km/h, not a time at 4 km/h.',
          },
          3: {
            type: 'MISREAD',
            why: '2 hours is the time at 5 km/h. The question asks about the 4 km/h part.',
          },
        },
      },
      {
        id: 'q106',
        difficulty: 'MEDIUM',
        stem: 'The graphs of lines $\\ell$ and $m$ are shown in the $xy$-plane. Line $\\ell$ passes through $(0, 6)$ and $(4, 0)$, and line $m$ passes through $(0, -2)$ and $(2, 2)$. What is the $x$-coordinate of the point where the lines intersect?',
        figure: {
          file: 'systems-of-linear-equations-q106.svg',
          alt: 'Two lines in the xy-plane. Line l falls through the marked points (0, 6) and (4, 0). Line m, dashed, rises through the marked points (0, negative 2) and (2, 2). The lines cross between x = 2 and x = 3.',
        },
        spr: { value: 2.2857, tolerance: 0.001, display: '16/7' },
        explanation:
          'Line $\\ell$: slope $\\frac{0 - 6}{4 - 0} = -\\frac{3}{2}$, so $y = -\\frac{3}{2}x + 6$, or $3x + 2y = 12$.\nLine $m$: slope $\\frac{2 - (-2)}{2 - 0} = 2$, so $y = 2x - 2$.\nSubstitute: $3x + 2(2x - 2) = 12$, so $7x - 4 = 12$, $7x = 16$, and $x = \\frac{16}{7}$ (about 2.286; accept 16/7, 2.285 or 2.286).\nThe intersection is not at a grid point, so you cannot just read it from the graph.',
        hint: 'Write an equation for each line from its two marked points, then solve the system.',
        sprTraps: [
          {
            value: 2,
            type: 'METHOD',
            why: 'Reading the graph gives only an estimate. The lines cross a little to the right of $x = 2$, so solve the equations for the exact value.',
          },
          {
            value: 1.1429,
            type: 'CALCULATION',
            why: 'You used $+2$ as the intercept of line $m$. It crosses the $y$-axis at $(0, -2)$, so $m$ is $y = 2x - 2$.',
          },
        ],
      },
      {
        id: 'q107',
        difficulty: 'MEDIUM',
        stem: 'A system of two linear equations has no solution. One of the equations is $y = \\frac{2}{3}x + 4$. Which of the following could be the other equation?',
        choices: ['$2x - 3y = -12$', '$3x - 2y = 12$', '$2x - 3y = 12$', '$2x + 3y = 12$'],
        correct: 2,
        explanation:
          'No solution means parallel lines with different intercepts. Solve $2x - 3y = 12$ for $y$: $y = \\frac{2}{3}x - 4$. Same slope $\\frac{2}{3}$, different intercept: no solution. ✓\n"$2x - 3y = -12$" becomes $y = \\frac{2}{3}x + 4$, the same line (infinitely many solutions). "$3x - 2y = 12$" has slope $\\frac{3}{2}$ and "$2x + 3y = 12$" has slope $-\\frac{2}{3}$; each crosses the given line once.',
        hint: 'Rewrite each choice in the form $y = mx + b$. You need the same slope and a different intercept.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'This is the same line as $y = \\frac{2}{3}x + 4$, so every point works: infinitely many solutions, not none.',
          },
          1: {
            type: 'CALCULATION',
            why: 'The slope of $3x - 2y = 12$ is $\\frac{3}{2}$, not $\\frac{2}{3}$. Different slopes means exactly one solution.',
          },
          3: {
            type: 'CALCULATION',
            why: 'The slope of $2x + 3y = 12$ is $-\\frac{2}{3}$. The sign differs, so the lines intersect once.',
          },
        },
      },
      {
        id: 'q108',
        difficulty: 'HARD',
        stem: 'A boat travels 36 kilometers downstream in 2 hours. The return trip of 36 kilometers upstream takes 3 hours. The boat’s speed in still water and the speed of the current are both constant. What is the speed of the current, in kilometers per hour?',
        choices: ['15', '6', '3', '12'],
        correct: 2,
        explanation:
          'Downstream speed $= \\frac{36}{2} = 18$ km/h and upstream speed $= \\frac{36}{3} = 12$ km/h. With boat speed $b$ and current $c$: $b + c = 18$ and $b - c = 12$.\nSubtract: $2c = 6$, so $c = 3$ km/h (and $b = 15$ km/h).\n"15" is the boat’s speed in still water. "6" is the difference between the two speeds, which is twice the current. "12" is the upstream speed.',
        hint: 'Going downstream the current adds to the boat’s speed; going upstream it subtracts.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '15 km/h is the boat’s speed in still water. The question asks for the current.',
          },
          1: {
            type: 'CALCULATION',
            why: '$18 - 12 = 6$ equals $(b + c) - (b - c) = 2c$. Divide by 2 to get the current.',
          },
          3: {
            type: 'MISREAD',
            why: '12 km/h is the upstream speed, $b - c$, not the speed of the current.',
          },
        },
      },
      {
        id: 'q109',
        difficulty: 'HARD',
        stem: 'In the system $2x + 3y = 12$ and $ax + 9y = 30$, $a$ is a constant. The system has exactly one solution $(x, y)$, and in that solution $x = y$. What is the value of $a$?',
        spr: { value: 3.5, tolerance: 0.001, display: '3.5' },
        explanation:
          'Because $x = y$, the first equation gives $2x + 3x = 12$, so $x = y = \\frac{12}{5} = 2.4$.\nThat point must satisfy the second equation: $a(2.4) + 9(2.4) = 30$, so $2.4a + 21.6 = 30$, $2.4a = 8.4$, and $a = 3.5$ (also accept 7/2).\nWith $a = 3.5$ the slopes differ ($-\\frac{2}{3}$ and $-\\frac{3.5}{9}$), so the solution is unique. ✓',
        hint: 'Use $x = y$ in the equation that has no unknown constant first.',
        sprTraps: [
          {
            value: 12.5,
            type: 'CALCULATION',
            why: 'You solved $2.4a = 30$ and left out the $9y$ term. With $y = 2.4$, the $9y$ term is 21.6.',
          },
          {
            value: 6,
            type: 'CONCEPT',
            why: '$a = 6$ makes the second line parallel to the first ($6x + 9y = 30$ vs $6x + 9y = 36$), so there would be no solution.',
          },
        ],
      },
      {
        id: 'q110',
        difficulty: 'HARD',
        stem: 'In the system $4x - 6y = 9$ and $ky = 2x + 3$, $k$ is a constant. For what value of $k$ does the system have no solution?',
        choices: ['$\\frac{2}{3}$', '$-3$', '$-6$', '3'],
        correct: 3,
        explanation:
          'Rewrite the second equation as $-2x + ky = 3$. Multiply it by $-2$: $4x - 2ky = -6$. For the system to have no solution, the left sides must match while the right sides differ: $-2k = -6$, so $k = 3$. Then $4x - 6y = 9$ and $4x - 6y = -6$ cannot both be true. ✓\nIn slope form: the first line has slope $\\frac{2}{3}$, and $ky = 2x + 3$ has slope $\\frac{2}{k}$; equal slopes need $k = 3$.\n"$-3$" is a sign slip. "$\\frac{2}{3}$" is the common slope, not $k$. "$-6$" copies the $y$-coefficient without lining the equations up.',
        hint: 'Write both equations in the same form, either $y = mx + b$ or $Ax + By = C$, before comparing them.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '$\\frac{2}{3}$ is the slope both lines need. The question asks for $k$, and the slope of the second line is $\\frac{2}{k}$.',
          },
          1: {
            type: 'CALCULATION',
            why: 'A sign slipped while rearranging. In $ky = 2x + 3$ the slope is $\\frac{2}{k}$, which equals $\\frac{2}{3}$ when $k$ is positive 3.',
          },
          2: {
            type: 'METHOD',
            why: 'Matching $k$ with $-6$ ignores that the equations are written in different forms. Rewrite the second as $-2x + ky = 3$ first.',
          },
        },
      },
    ],
    'linear-inequalities': [
      {
        id: 'q101',
        difficulty: 'EASY',
        stem: 'Which of the following values of $x$ satisfies $5 - x \\ge 2x - 7$?',
        choices: ['4', '5', '6', '8'],
        correct: 0,
        explanation:
          'Add $x$ and 7 to both sides: $12 \\ge 3x$. Divide by 3: $x \\le 4$. Only "4" satisfies this, and because the inequality includes equality, 4 itself works: $5 - 4 = 1$ and $2(4) - 7 = 1$. ✓\n"5", "6" and "8" all satisfy $x \\ge 4$, the reversed inequality.',
        hint: 'Solve for $x$ first, or plug each choice into both sides and compare.',
        traps: {
          1: {
            type: 'CALCULATION',
            why: 'With $x = 5$: left side 0, right side 3, and $0 \\ge 3$ is false. You may have flipped the sign when it was not needed.',
          },
          2: {
            type: 'CALCULATION',
            why: 'With $x = 6$: $-1 \\ge 5$ is false. The solution is $x \\le 4$, so values above 4 fail.',
          },
          3: {
            type: 'CALCULATION',
            why: 'With $x = 8$: $-3 \\ge 9$ is false. Solving gives $x \\le 4$, not $x \\ge 4$.',
          },
        },
      },
      {
        id: 'q102',
        difficulty: 'EASY',
        stem: 'A rideshare driver has already earned 270 dollars this week and earns 18 dollars for each additional trip. The driver wants to earn at least 900 dollars this week. Which inequality represents the number of additional trips $t$ that meet this goal?',
        choices: [
          '$270 + 18t \\le 900$',
          '$270 + 18t \\ge 900$',
          '$18 + 270t \\ge 900$',
          '$18t \\ge 900 + 270$',
        ],
        correct: 1,
        explanation:
          'Total earnings are the 270 dollars already earned plus 18 dollars per trip: $270 + 18t$. "At least 900" means $\\ge 900$: $270 + 18t \\ge 900$.\n"$270 + 18t \\le 900$" means at most 900. "$18 + 270t \\ge 900$" swaps the fixed amount and the rate. "$18t \\ge 900 + 270$" adds the amount already earned to the goal instead of counting it toward the goal.',
        hint: '"At least" means the total can equal the goal or be more.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '$\\le$ means "at most." The driver wants 900 dollars or more, which is $\\ge$.',
          },
          2: {
            type: 'CONCEPT',
            why: 'This multiplies the amount already earned by the number of trips. The 18 dollars per trip is what grows with $t$.',
          },
          3: {
            type: 'CONCEPT',
            why: 'The 270 dollars already earned counts toward the goal, so it reduces what is still needed. It should be added to $18t$, not to 900.',
          },
        },
      },
      {
        id: 'q103',
        difficulty: 'EASY',
        stem: 'Lena has 40 dollars. She buys one book for 13.50 dollars and wants to spend the rest on markers that cost 2.25 dollars each. What is the greatest number of markers she can buy?',
        spr: { value: 11, display: '11' },
        explanation:
          'Let $m$ be the number of markers: $13.50 + 2.25m \\le 40$. Subtract 13.50: $2.25m \\le 26.50$. Divide: $m \\le 11.78$ (about). Markers come in whole numbers, so the greatest is 11.\nCheck: $13.50 + 2.25(11) = 38.25 \\le 40$, but 12 markers would cost $13.50 + 27 = 40.50$, which is too much.',
        hint: 'Set up "cost is at most 40." When you get a decimal, decide whether to round up or down.',
        sprTraps: [
          {
            value: 12,
            type: 'METHOD',
            why: 'Rounding 11.78 up to 12 goes over budget: 12 markers plus the book cost 40.50 dollars. With "at most," round down.',
          },
          {
            value: 17,
            type: 'METHOD',
            why: 'Dividing 40 by 2.25 forgets that the book already used 13.50 dollars of her money.',
          },
        ],
      },
      {
        id: 'q104',
        difficulty: 'MEDIUM',
        stem: 'The shaded region, including the line, shows the solutions to an inequality in the $xy$-plane. Which inequality is shown?',
        figure: {
          file: 'linear-inequalities-q104.svg',
          alt: 'A solid line in the xy-plane through the marked points (0, 3) and (6, 0). The region below the line is shaded, and the line itself is solid.',
        },
        choices: [
          '$y \\ge -\\frac{1}{2}x + 3$',
          '$y < -\\frac{1}{2}x + 3$',
          '$y \\le -2x + 3$',
          '$y \\le -\\frac{1}{2}x + 3$',
        ],
        correct: 3,
        explanation:
          'Boundary: slope $\\frac{0 - 3}{6 - 0} = -\\frac{1}{2}$ and $y$-intercept 3, so $y = -\\frac{1}{2}x + 3$. The line is solid (points on it count), and the shading is below, so $y \\le -\\frac{1}{2}x + 3$. Test $(0, 0)$: $0 \\le 3$ is true and $(0, 0)$ is shaded. ✓\n"$y \\ge$" shades above. "$y <$" would need a dashed line. "$y \\le -2x + 3$" uses run over rise for the slope.',
        hint: 'Find the boundary equation from the marked points. Then decide: above or below, and solid or dashed?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '$\\ge$ means points above the line. The shading is below, which matches $\\le$.',
          },
          1: {
            type: 'CONCEPT',
            why: 'A strict inequality ($<$) uses a dashed boundary. The line here is solid, so the boundary points are included.',
          },
          2: {
            type: 'CALCULATION',
            why: 'The slope is $-\\frac{1}{2}$: $y$ drops 3 while $x$ goes 6 to the right. $-2$ would be run over rise.',
          },
        },
      },
      {
        id: 'q105',
        difficulty: 'MEDIUM',
        stem: 'Which inequality describes all solutions of $-3(2 - x) < 4x + 2$?',
        choices: ['$x > -8$', '$x < -8$', '$x > -\\frac{8}{7}$', '$x < 8$'],
        correct: 0,
        explanation:
          'Distribute: $-6 + 3x < 4x + 2$. Subtract $3x$ and 2 from both sides: $-8 < x$, which is $x > -8$. Check $x = 0$: $-6 < 2$ is true. ✓\n"$x < -8$" comes from solving $-x < 8$ without flipping when dividing by $-1$. "$x > -\\frac{8}{7}$" comes from distributing as $-6 - 3x$. "$x < 8$" makes two sign errors.',
        hint: 'Watch the sign of $-3 \\cdot (-x)$. Then try to keep the $x$-term positive.',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'If you reached $-x < 8$, dividing by $-1$ flips the sign: $x > -8$. Test $x = 0$: it satisfies the original but not $x < -8$.',
          },
          2: {
            type: 'CALCULATION',
            why: 'You wrote $-3(2 - x) = -6 - 3x$. But $-3 \\cdot (-x) = +3x$.',
          },
          3: {
            type: 'CALCULATION',
            why: 'Test $x = -10$: it satisfies $x < 8$, but the original gives $-36 < -38$, which is false. Two signs slipped.',
          },
        },
      },
      {
        id: 'q106',
        difficulty: 'MEDIUM',
        stem: 'What is the greatest integer $x$ that satisfies $\\frac{2}{3}x - 5 < \\frac{x}{4} + 1$?',
        spr: { value: 14, display: '14' },
        explanation:
          'Multiply every term by 12: $8x - 60 < 3x + 12$. Subtract $3x$ and add 60: $5x < 72$, so $x < 14.4$. The greatest integer less than 14.4 is 14.\nCheck: $x = 14$ gives $4.33 < 4.5$ (true), and $x = 15$ gives $5 < 4.75$ (false). ✓',
        hint: 'Clear the fractions, solve, and then find the largest whole number that still fits.',
        sprTraps: [
          {
            value: 15,
            type: 'METHOD',
            why: 'Rounding 14.4 up to 15 breaks the inequality: $x$ must be less than 14.4, and 15 is not.',
          },
          {
            value: 14.4,
            type: 'MISREAD',
            why: '14.4 is the boundary value, which is not an integer and is not included because the inequality is strict. Find the greatest integer below it.',
          },
        ],
      },
      {
        id: 'q107',
        difficulty: 'MEDIUM',
        stem: 'Which point $(x, y)$ is a solution to the system of inequalities $y \\ge 2x - 1$ and $x + y < 4$?',
        choices: ['$(2, 1)$', '$(1, 3)$', '$(0, 3)$', '$(-1, 6)$'],
        correct: 2,
        explanation:
          'Test each point in both inequalities.\n$(0, 3)$: $3 \\ge -1$ ✓ and $0 + 3 = 3 < 4$ ✓. This is the solution.\n"$(2, 1)$": $1 \\ge 3$ fails. "$(1, 3)$": $3 \\ge 1$ works, but $1 + 3 = 4$ and $4 < 4$ fails because the inequality is strict. "$(-1, 6)$": $6 \\ge -3$ works, but $5 < 4$ fails.',
        hint: 'A solution of a system must pass every inequality. Be careful with strict inequalities at the boundary.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'This passes $x + y < 4$, but $1 \\ge 2(2) - 1 = 3$ is false. Check every inequality.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Here $x + y = 4$ exactly. The inequality is $< 4$, so points on the boundary line are not solutions.',
          },
          3: {
            type: 'CALCULATION',
            why: 'This passes the first inequality, but $-1 + 6 = 5$, and $5 < 4$ is false.',
          },
        },
      },
      {
        id: 'q108',
        difficulty: 'HARD',
        stem: 'Organizers of a banquet pay 1,200 dollars to rent a hall plus 35 dollars per guest for food. Each guest pays 60 dollars for a ticket. The organizers want a profit (ticket revenue minus total costs) of at least 2,000 dollars. What is the least number of guests that meets this goal?',
        choices: ['32', '54', '92', '128'],
        correct: 3,
        explanation:
          'Profit with $g$ guests: $60g - (1{,}200 + 35g) = 25g - 1{,}200$. Require $25g - 1{,}200 \\ge 2{,}000$: $25g \\ge 3{,}200$, so $g \\ge 128$. The least number is 128.\nCheck: $60(128) = 7{,}680$ and costs are $1{,}200 + 4{,}480 = 5{,}680$; profit is exactly 2,000. ✓\n"54" divides 3,200 by the ticket price and ignores the food cost. "92" divides 3,200 by the food cost. "32" subtracts the rent from the goal instead of adding it.',
        hint: 'Each guest adds 60 dollars of revenue but also 35 dollars of cost. What is the net gain per guest?',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'You used $25g \\ge 2{,}000 - 1{,}200$. The rent is a cost, so it must be covered in addition to the 2,000-dollar profit.',
          },
          1: {
            type: 'METHOD',
            why: 'Dividing 3,200 by 60 ignores the 35 dollars of food each guest costs. Each guest adds only 25 dollars of profit.',
          },
          2: {
            type: 'METHOD',
            why: 'You divided 3,200 by 35, the food cost. Profit per guest is the ticket price minus the food cost.',
          },
        },
      },
      {
        id: 'q109',
        difficulty: 'HARD',
        stem: 'The shaded region in the $xy$-plane shows the solutions to a system of two linear inequalities. The dashed boundary line passes through $(0, 8)$ and $(8, 0)$, and the solid boundary line passes through $(2, 0)$ and $(6, 2)$. For how many integer values of $k$ is the point $(4, k)$ a solution to the system?',
        figure: {
          file: 'linear-inequalities-q109.svg',
          alt: 'Two boundary lines in the xy-plane. A dashed line falls through (0, 8) and (8, 0). A solid line rises through (2, 0) and (6, 2). The shaded region lies below the dashed line and above the solid line, to the left of where they meet at (6, 2).',
        },
        spr: { value: 3, display: '3' },
        explanation:
          'Dashed line: $y = -x + 8$, and the region is below it, so $y < -x + 8$ (dashed means strict).\nSolid line: slope $\\frac{2 - 0}{6 - 2} = \\frac{1}{2}$ through $(2, 0)$, so $y = \\frac{1}{2}x - 1$; the region is above it, so $y \\ge \\frac{1}{2}x - 1$.\nAt $x = 4$: $k < 4$ and $k \\ge 1$. The integers are 1, 2 and 3, so there are 3 values.',
        hint: 'Write each boundary as an equation, decide which side is shaded and whether the boundary is included, then plug in $x = 4$.',
        sprTraps: [
          {
            value: 4,
            type: 'CONCEPT',
            why: 'You counted $k = 4$, which lies on the dashed line. Dashed boundaries are not part of the solution set.',
          },
          {
            value: 2,
            type: 'CONCEPT',
            why: 'You left out $k = 1$, which lies on the solid line. A solid boundary is included, so $(4, 1)$ is a solution.',
          },
        ],
      },
      {
        id: 'q110',
        difficulty: 'HARD',
        stem: 'In the inequality $2x + c > 5x - 4$, $c$ is a constant. If $x = 3$ is a solution of the inequality but $x = 4$ is not, which of the following describes all possible values of $c$?',
        choices: ['$5 \\le c < 8$', '$5 < c \\le 8$', '$9 < c \\le 12$', '$c > 5$'],
        correct: 1,
        explanation:
          'Solve for $x$: $c + 4 > 3x$, so $x < \\frac{c + 4}{3}$.\n$x = 3$ is a solution: $3 < \\frac{c + 4}{3}$, so $9 < c + 4$ and $c > 5$.\n$x = 4$ is not a solution: $4 \\ge \\frac{c + 4}{3}$, so $12 \\ge c + 4$ and $c \\le 8$.\nTogether: $5 < c \\le 8$. Check $c = 8$: $x < 4$, so 3 works and 4 does not. ✓ Check $c = 5$: $x < 3$, so 3 fails.\n"$5 \\le c < 8$" puts the equal sign on the wrong ends. "$9 < c \\le 12$" is the range of $c + 4$, not $c$. "$c > 5$" uses only the first condition.',
        hint: 'Plug in each value directly: $x = 3$ must make the inequality true, and $x = 4$ must make it false. Be careful at the endpoints.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'Check the endpoints: with $c = 5$, $x = 3$ gives $11 > 11$, which is false, and with $c = 8$, $x = 4$ gives $16 > 16$, also false, so 8 is allowed.',
          },
          2: {
            type: 'CALCULATION',
            why: 'This is the range of $c + 4$. Subtract 4 to get the range of $c$.',
          },
          3: {
            type: 'MISREAD',
            why: 'This makes $x = 3$ a solution, but large values of $c$ (like 10) would make $x = 4$ a solution too.',
          },
        },
      },
    ],
  },
};
