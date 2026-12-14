import type { SatBank } from '../types';

/** Extra algebra items (part c). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'algebra',
  items: {
    'linear-equations-one-variable': [
      {
        id: 'q301',
        difficulty: 'EASY',
        stem: 'What is the solution to $5x + 12 = 2x - 3$?',
        choices: ['$-3$', '$-5$', '3', '5'],
        correct: 1,
        explanation:
          'Subtract $2x$ from both sides: $3x + 12 = -3$. Subtract 12: $3x = -15$. Divide by 3: $x = -5$. Check: $5(-5) + 12 = -13$ and $2(-5) - 3 = -13$. ✓\n"5" drops the negative sign. "3" comes from adding 12 to $-3$ instead of subtracting ($3x = 9$). "$-3$" divides $-15$ by 5 instead of by 3.',
        hint: 'Collect the $x$-terms on one side and the numbers on the other. Watch the signs.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'You divided $-15$ by 5, the original coefficient. After combining, the coefficient of $x$ is $5 - 2 = 3$.',
          },
          2: {
            type: 'CALCULATION',
            why: 'You wrote $3x = -3 + 12$. To move $+12$ across, subtract it: $3x = -3 - 12 = -15$.',
          },
          3: {
            type: 'CALCULATION',
            why: 'A negative divided by a positive is negative: $-15 \\div 3 = -5$. Check: $x = 5$ gives $37$ on the left and $7$ on the right.',
          },
        },
      },
      {
        id: 'q302',
        difficulty: 'EASY',
        stem: 'The graphs of $y = 3x - 4$ and $y = 5$ are shown in the $xy$-plane. What is the solution to the equation $3x - 4 = 5$?',
        figure: {
          file: 'linear-equations-one-variable-q302.svg',
          alt: 'The line y = 3x minus 4 rises through (0, negative 4). A dashed horizontal line y = 5 crosses it at the marked point (3, 5).',
        },
        choices: ['5', '11', '$\\frac{1}{3}$', '3'],
        correct: 3,
        explanation:
          'The solution to $3x - 4 = 5$ is the $x$-coordinate of the point where the two graphs meet, $(3, 5)$, so $x = 3$. Algebra agrees: $3x = 9$, $x = 3$.\n"5" is the $y$-coordinate of the intersection. "11" substitutes 5 for $x$: $3(5) - 4$. "$\\frac{1}{3}$" subtracts 4 instead of adding it.',
        hint: 'The equation asks: for which $x$ does the line reach height 5?',
        traps: {
          0: {
            type: 'MISREAD',
            why: '5 is the $y$-value where the graphs meet. The solution of the equation is the $x$-value of that point.',
          },
          1: {
            type: 'CONCEPT',
            why: 'You put 5 in for $x$ and computed $3(5) - 4$. In the equation, 5 is the output, not the input.',
          },
          2: {
            type: 'CALCULATION',
            why: 'You wrote $3x = 5 - 4$. To undo $-4$, add 4: $3x = 9$.',
          },
        },
      },
      {
        id: 'q303',
        difficulty: 'MEDIUM',
        stem: 'What value of $x$ satisfies $\\frac{x + 2}{3} = \\frac{2x - 1}{5}$?',
        choices: ['$\\frac{11}{7}$', '3', '$-13$', '13'],
        correct: 3,
        explanation:
          'Cross-multiply: $5(x + 2) = 3(2x - 1)$, so $5x + 10 = 6x - 3$. Subtract $5x$ and add 3: $13 = x$. Check: $\\frac{15}{3} = 5$ and $\\frac{25}{5} = 5$. ✓\n"$\\frac{11}{7}$" multiplies each numerator by its own denominator, $3(x + 2) = 5(2x - 1)$. "3" multiplies only the $x$-terms ($5x + 2 = 6x - 1$). "$-13$" is a sign slip at the end.',
        hint: 'When you cross-multiply, each numerator is multiplied by the other fraction’s denominator.',
        traps: {
          0: {
            type: 'METHOD',
            why: 'You multiplied each numerator by its own denominator. Cross-multiplying pairs $x + 2$ with 5 and $2x - 1$ with 3.',
          },
          1: {
            type: 'CALCULATION',
            why: 'You did not distribute: $5(x + 2) = 5x + 10$, not $5x + 2$, and $3(2x - 1) = 6x - 3$.',
          },
          2: {
            type: 'CALCULATION',
            why: 'From $5x + 10 = 6x - 3$, subtracting $5x$ and adding 3 gives $13 = x$, which is positive.',
          },
        },
      },
      {
        id: 'q304',
        difficulty: 'MEDIUM',
        stem: 'The length of a rectangle is 7 centimeters more than twice its width. The perimeter of the rectangle is 86 centimeters. What is the width of the rectangle, in centimeters?',
        spr: { value: 12, display: '12' },
        explanation:
          'Let $w$ be the width. The length is $2w + 7$. Perimeter: $2(w + 2w + 7) = 86$, so $6w + 14 = 86$, $6w = 72$, and $w = 12$.\nCheck: length $= 31$, and $2(12 + 31) = 86$. ✓',
        hint: 'Perimeter counts each side twice: $2(\\text{length} + \\text{width})$.',
        sprTraps: [
          {
            value: 31,
            type: 'MISREAD',
            why: '31 centimeters is the length. The question asks for the width.',
          },
          {
            value: 26.3333,
            type: 'CONCEPT',
            why: 'You set length + width equal to 86. That is half the perimeter; the perimeter adds both pairs of sides.',
          },
        ],
      },
      {
        id: 'q305',
        difficulty: 'MEDIUM',
        stem: 'A cyclist rides straight home at a constant speed. The graph shows her distance $d$, in kilometers, from home $t$ hours after she starts, for the first 2 hours. At this rate, how many hours after she starts will she be 18 kilometers from home?',
        figure: {
          file: 'linear-equations-one-variable-q305.svg',
          alt: 'Line graph titled Cyclist Returning Home. Horizontal axis: time in hours, 0 to 5. Vertical axis: distance from home in kilometers, 0 to 60. A segment falls from the marked point (0, 48) to the marked point (2, 24).',
        },
        choices: ['2.5', '1.5', '4', '5.5'],
        correct: 0,
        explanation:
          'She starts 48 km from home and the distance drops $\\frac{48 - 24}{2} = 12$ km each hour: $d = 48 - 12t$.\nSet $48 - 12t = 18$: $12t = 30$, so $t = 2.5$ hours.\n"1.5" divides 18 by 12, which is how long the last 18 km takes. "4" is when she arrives home ($d = 0$). "5.5" adds 18 to 48 instead of subtracting.',
        hint: 'The distance is decreasing. How many kilometers must she cover to go from 48 to 18?',
        traps: {
          1: {
            type: 'MISREAD',
            why: '1.5 hours is the time to ride the final 18 km. The question asks when she is 18 km away, so she must first cover 30 km.',
          },
          2: {
            type: 'MISREAD',
            why: '4 hours is when the distance reaches 0, meaning she is home. You want the time when 18 km remain.',
          },
          3: {
            type: 'CALCULATION',
            why: 'You computed $(48 + 18) \\div 12$. The distance falls from 48 to 18, a change of 30 km.',
          },
        },
      },
      {
        id: 'q306',
        difficulty: 'HARD',
        stem: 'In the equation $a(x + 3) - 2x = 5x + b$, $a$ and $b$ are constants. If the equation has infinitely many solutions, what is the value of $b$?',
        choices: ['7', '15', '$-21$', '21'],
        correct: 3,
        explanation:
          'Expand the left side: $ax + 3a - 2x = (a - 2)x + 3a$. For infinitely many solutions the two sides must be identical.\n$x$-terms: $a - 2 = 5$, so $a = 7$. Constants: $b = 3a = 21$.\nCheck: $7(x + 3) - 2x = 5x + 21$. ✓\n"7" is $a$. "15" uses $a = 5$, forgetting the $-2x$. "$-21$" is a sign slip.',
        hint: 'Combine the $x$-terms on the left before matching coefficients.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '7 is the value of $a$. The constant on the left is $3a$, which must equal $b$.',
          },
          1: {
            type: 'CALCULATION',
            why: 'You matched $a$ with 5 and forgot the $-2x$. The $x$-coefficient on the left is $a - 2$.',
          },
          2: {
            type: 'CALCULATION',
            why: 'The left constant is $+3a = +21$, so $b$ is positive.',
          },
        },
      },
      {
        id: 'q307',
        difficulty: 'HARD',
        stem: 'A store sets its regular price for a lamp by raising the wholesale cost by 40%. During a sale, the regular price is reduced by 15%. The sale price of the lamp is 59.50 dollars. What is the wholesale cost of the lamp?',
        choices: ['47.60 dollars', '70.00 dollars', '50.00 dollars', '42.50 dollars'],
        correct: 2,
        explanation:
          'Let $w$ be the wholesale cost. Regular price: $1.40w$. Sale price: $0.85(1.40w) = 1.19w$.\nSet $1.19w = 59.50$: $w = 50$. Check: $1.4(50) = 70$, and $0.85(70) = 59.50$. ✓\n"47.60 dollars" treats the changes as a single 25% increase, $59.50 \\div 1.25$. "70.00 dollars" is the regular price. "42.50 dollars" undoes only the 40% markup.',
        hint: 'Percent changes multiply. Write the sale price as a multiple of the wholesale cost.',
        traps: {
          0: {
            type: 'METHOD',
            why: 'A 40% increase followed by a 15% decrease is not a 25% increase. The combined factor is $1.40 \\times 0.85 = 1.19$.',
          },
          1: {
            type: 'MISREAD',
            why: '70 dollars is the regular price before the sale. Undo the 40% markup too to get the wholesale cost.',
          },
          3: {
            type: 'METHOD',
            why: 'You divided 59.50 by 1.40 and skipped the 15% sale discount. Undo both changes: divide by $0.85$ and by $1.40$.',
          },
        },
      },
      {
        id: 'q308',
        difficulty: 'HARD',
        stem: 'Candle A is 36 centimeters tall and burns down 2.5 centimeters per hour. Candle B is 24 centimeters tall and burns down 1.3 centimeters per hour. Both candles are lit at the same time. What will be the height, in centimeters, of each candle when the two candles are the same height?',
        spr: { value: 11, tolerance: 0.001, display: '11' },
        explanation:
          'After $t$ hours, A is $36 - 2.5t$ and B is $24 - 1.3t$. Set them equal: $36 - 2.5t = 24 - 1.3t$, so $12 = 1.2t$ and $t = 10$ hours.\nHeight: $36 - 2.5(10) = 11$ cm (and $24 - 13 = 11$ ✓).',
        hint: 'Find when the heights are equal first, then substitute that time into either expression.',
        sprTraps: [
          {
            value: 10,
            type: 'MISREAD',
            why: '10 is the number of hours until the heights match. The question asks for the height at that moment.',
          },
          {
            value: 12,
            type: 'MISREAD',
            why: '12 cm is the starting difference in height, not the common height.',
          },
        ],
      },
      {
        id: 'q309',
        difficulty: 'HARD',
        stem: 'In the equations below, $k$ and $m$ are constants. The equation $2(3x - k) = 6x - 8$ has infinitely many solutions, and the equation $mx + 1 = 5x + k$ has no solution. What is the value of $m + k$?',
        choices: ['1', '9', '13', '5'],
        correct: 1,
        explanation:
          'First equation: $6x - 2k = 6x - 8$ for all $x$ requires $-2k = -8$, so $k = 4$.\nSecond equation: $mx + 1 = 5x + 4$. No solution means equal $x$-coefficients with different constants: $m = 5$ (and $1 \\ne 4$ ✓).\nSo $m + k = 9$.\n"1" uses $k = -4$. "13" uses $k = 8$ (forgetting to multiply $k$ by 2). "5" is $m$ alone.',
        hint: 'Find $k$ from the first equation, then use it in the second.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'A sign slipped: $-2k = -8$ gives $k = +4$, not $-4$.',
          },
          2: {
            type: 'CALCULATION',
            why: 'You treated the constant as $-k$ instead of $-2k$. The 2 multiplies $k$ too, so $k = 4$.',
          },
          3: {
            type: 'MISREAD',
            why: '5 is the value of $m$. The question asks for $m + k$.',
          },
        },
      },
    ],
    'linear-functions': [
      {
        id: 'q301',
        difficulty: 'EASY',
        stem: 'The function $f$ is defined by $f(x) = 5x - 2$. If $f(a) = 18$, what is the value of $a$?',
        choices: ['88', '4', '3.2', '20'],
        correct: 1,
        explanation:
          'Set $5a - 2 = 18$. Add 2: $5a = 20$. Divide by 5: $a = 4$. Check: $f(4) = 18$. ✓\n"88" is $f(18)$, which uses 18 as the input. "3.2" subtracts 2 instead of adding it. "20" is $5a$.',
        hint: '18 is the output. Which input gives it?',
        traps: {
          0: {
            type: 'MISREAD',
            why: '88 is $f(18)$. Here 18 is the output, so solve $5a - 2 = 18$.',
          },
          2: {
            type: 'CALCULATION',
            why: 'You subtracted 2 from 18. To undo $-2$, add 2: $5a = 20$.',
          },
          3: {
            type: 'MISREAD',
            why: '20 is the value of $5a$. Divide by 5 to get $a$.',
          },
        },
      },
      {
        id: 'q302',
        difficulty: 'EASY',
        stem: 'The graph of the linear function $f$ is shown, passing through $(0, -1)$ and $(2, 2)$. What is the value of $f(4)$?',
        figure: {
          file: 'linear-functions-q302.svg',
          alt: 'A line in the xy-plane, with x from negative 2 to 6 and y from negative 3 to 7. It rises through the marked points (0, negative 1) and (2, 2).',
        },
        choices: ['4', '3', '$-1$', '5'],
        correct: 3,
        explanation:
          'The line rises 3 for every 2 to the right (slope $\\frac{3}{2}$). From $(2, 2)$, moving 2 more to the right gives $(4, 5)$, so $f(4) = 5$. Equation check: $f(x) = \\frac{3}{2}x - 1$, $f(4) = 6 - 1 = 5$. ✓\n"4" is the input, not the output. "3" uses a slope of 1. "$-1$" is $f(0)$.',
        hint: 'Find how much the line rises for each step of 2 to the right, and keep going to $x = 4$.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '4 is the input $x$. $f(4)$ is the $y$-value of the line at $x = 4$.',
          },
          1: {
            type: 'CALCULATION',
            why: 'You used a slope of 1. The line rises 3 units for every 2 units to the right.',
          },
          2: {
            type: 'MISREAD',
            why: '$-1$ is $f(0)$, the $y$-intercept, not $f(4)$.',
          },
        },
      },
      {
        id: 'q303',
        difficulty: 'MEDIUM',
        passage: '| Months, $m$ | 2 | 5 |\n| Total cost, $C(m)$ (dollars) | 110 | 215 |',
        stem: 'A climbing gym’s total cost $C(m)$ for $m$ months is a linear function. The table shows two values. Which equation defines $C$?',
        choices: ['$C(m) = 35m + 40$', '$C(m) = 55m$', '$C(m) = 43m$', '$C(m) = 35m + 110$'],
        correct: 0,
        explanation:
          'Rate: $\\frac{215 - 110}{5 - 2} = \\frac{105}{3} = 35$ dollars per month. Then $110 = 35(2) + b$, so $b = 40$: $C(m) = 35m + 40$. Check: $35(5) + 40 = 215$. ✓\n"$55m$" divides 110 by 2 and "$43m$" divides 215 by 5; each assumes no fixed fee and fits only one point. "$35m + 110$" uses a table value as the starting fee.',
        hint: 'A linear function has a constant rate. Find it from the two rows, then find the fixed part.',
        traps: {
          1: {
            type: 'METHOD',
            why: '$110 \\div 2$ assumes the cost is proportional. Check the other point: $55(5) = 275$, not 215.',
          },
          2: {
            type: 'METHOD',
            why: '$215 \\div 5$ assumes there is no fixed fee. Check: $43(2) = 86$, not 110.',
          },
          3: {
            type: 'MISREAD',
            why: '110 is the cost after 2 months, not the starting fee. At $m = 2$ this rule gives 180, not 110.',
          },
        },
      },
      {
        id: 'q304',
        difficulty: 'MEDIUM',
        stem: 'For the linear function $f$, $f(0) = 7$ and $f(4) = 19$. What is the value of $f(10)$?',
        spr: { value: 37, display: '37' },
        explanation:
          'Slope: $\\frac{19 - 7}{4 - 0} = 3$. So $f(x) = 3x + 7$ and $f(10) = 30 + 7 = 37$.',
        hint: 'Find how much $f$ increases per 1 unit of $x$, and remember the starting value.',
        sprTraps: [
          {
            value: 47.5,
            type: 'METHOD',
            why: 'Scaling $f(4) = 19$ by $\\frac{10}{4}$ assumes $f$ is proportional. Because $f(0) = 7$, it is not.',
          },
          {
            value: 30,
            type: 'CALCULATION',
            why: '30 is $3 \\times 10$, the increase from $x = 0$. Add the starting value $f(0) = 7$.',
          },
        ],
      },
      {
        id: 'q305',
        difficulty: 'MEDIUM',
        stem: 'During a snowstorm, the depth of snow on the ground increased at a constant rate. The graph shows the depth $D$, in inches, $t$ hours after measuring began. What is the best interpretation of the $D$-intercept of the graph?',
        figure: {
          file: 'linear-functions-q305.svg',
          alt: 'Line graph titled Snow Depth During a Storm. Horizontal axis: hours since measuring began, 0 to 8. Vertical axis: snow depth in inches, 0 to 24. A line rises from the marked point (0, 6) through the marked point (4, 14) to (8, 22).',
        },
        choices: [
          'Snow fell at a rate of 6 inches per hour.',
          'Snow fell at a rate of 2 inches per hour.',
          'After 4 hours, the snow was 14 inches deep.',
          'There were 6 inches of snow on the ground when measuring began.',
        ],
        correct: 3,
        explanation:
          'The $D$-intercept is $(0, 6)$: at $t = 0$, when measuring began, the depth was 6 inches.\n"Snow fell at a rate of 6 inches per hour" treats the intercept as a rate. "2 inches per hour" is true (the slope), but it describes the slope, not the intercept. "After 4 hours…14 inches" is a true point, but it is not the intercept.',
        hint: 'An intercept on the vertical axis is the value of $D$ when $t = 0$.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '6 is a depth at one moment, not a rate. The rate is the slope: $\\frac{14 - 6}{4} = 2$ inches per hour.',
          },
          1: {
            type: 'TRAP',
            why: 'This is true, but it interprets the slope. The question asks about the $D$-intercept.',
          },
          2: {
            type: 'TRAP',
            why: 'This is a true point on the graph, but the intercept is where $t = 0$, not $t = 4$.',
          },
        },
      },
      {
        id: 'q306',
        difficulty: 'HARD',
        stem: 'The function $f$ is defined by $f(x) = (k - 2)x + k$, where $k$ is a constant. The graph of $y = f(x)$ in the $xy$-plane passes through the point $(3, 10)$. What is the value of $f(5)$?',
        choices: ['8', '24', '10', '14'],
        correct: 3,
        explanation:
          'Substitute $(3, 10)$: $(k - 2)(3) + k = 10$, so $3k - 6 + k = 10$, $4k = 16$, and $k = 4$.\nThen $f(x) = 2x + 4$, and $f(5) = 14$.\n"24" uses $k = 4$ as the slope instead of $k - 2$. "8" comes from $3k - 2 + k = 10$ (not distributing the 3), which gives $k = 3$ and $f(x) = x + 3$. "10" is $f(3)$.',
        hint: 'Use the point to find $k$. Then be careful: the slope is $k - 2$, not $k$.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'You wrote $3k - 2$ instead of $3(k - 2) = 3k - 6$, which leads to the wrong $k$.',
          },
          1: {
            type: 'MISREAD',
            why: 'You found $k = 4$ but used it as the slope. The slope is $k - 2 = 2$.',
          },
          2: {
            type: 'MISREAD',
            why: '10 is $f(3)$, from the given point. The question asks for $f(5)$.',
          },
        },
      },
      {
        id: 'q307',
        difficulty: 'HARD',
        stem: 'The value $V$, in dollars, of a machine $t$ years after it was purchased is modeled by $V(t) = 24{,}000 - 1{,}500t$. This can be rewritten as $V(t) = 1{,}500(16 - t)$. What is the best interpretation of 16 in this context?',
        choices: [
          'The machine loses 16 percent of its value each year.',
          'The machine’s value is predicted to reach 0 dollars 16 years after purchase.',
          'The machine’s value after 16 years is 1,500 dollars.',
          'The machine loses 16 thousand dollars of value each year.',
        ],
        correct: 1,
        explanation:
          'In $V(t) = 1{,}500(16 - t)$, the value is 0 exactly when $16 - t = 0$, that is, when $t = 16$. So 16 is the number of years until the model predicts a value of 0. (Check: $24{,}000 \\div 1{,}500 = 16$.)\n"16 percent…each year" confuses the model with a percent change; the loss is a constant 1,500 dollars. "1,500 dollars after 16 years" is false: $V(16) = 0$. "16 thousand dollars…each year" confuses 16 with the yearly loss.',
        hint: 'Set the factor $(16 - t)$ equal to 0. What does $t$ equal, and what is $V$ then?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The machine loses a constant 1,500 dollars each year, not a percent. The 16 is a number of years.',
          },
          2: {
            type: 'CALCULATION',
            why: 'At $t = 16$, $V = 1{,}500(0) = 0$, not 1,500. The 1,500 is the yearly drop.',
          },
          3: {
            type: 'MISREAD',
            why: 'The yearly loss is 1,500 dollars, the slope. 16 is how many such losses use up the 24,000 dollars.',
          },
        },
      },
      {
        id: 'q308',
        difficulty: 'HARD',
        stem: 'The graph of the linear function $f$ is shown, passing through the points $(-2, 7)$ and $(4, -2)$. The function $h$ is defined by $h(x) = 2f(x) - 3$. What is the value of $h(0)$?',
        figure: {
          file: 'linear-functions-q308.svg',
          alt: 'A line in the xy-plane, with x from negative 4 to 6 and y from negative 4 to 9. The line falls through the marked points (negative 2, 7) and (4, negative 2).',
        },
        spr: { value: 5, display: '5' },
        explanation:
          'Slope of $f$: $\\frac{-2 - 7}{4 - (-2)} = -\\frac{9}{6} = -\\frac{3}{2}$. From $(-2, 7)$, moving 2 to the right to $x = 0$ changes $y$ by $-3$, so $f(0) = 4$.\nThen $h(0) = 2(4) - 3 = 5$.',
        hint: 'Find $f(0)$ first, then apply the rule for $h$.',
        sprTraps: [
          {
            value: 4,
            type: 'MISREAD',
            why: '4 is $f(0)$. The question asks for $h(0) = 2f(0) - 3$.',
          },
          {
            value: 8,
            type: 'CALCULATION',
            why: 'You doubled $f(0)$ but did not subtract 3.',
          },
        ],
      },
      {
        id: 'q309',
        difficulty: 'HARD',
        stem: 'The function $f$ is defined by $f(x) = ax + b$, where $a$ and $b$ are constants. If $f(1) + f(2) + f(3) = 30$ and $f(4) = 16$, what is the value of $a$?',
        choices: ['3', '4', '6', '10'],
        correct: 0,
        explanation:
          '$f(1) + f(2) + f(3) = (a + b) + (2a + b) + (3a + b) = 6a + 3b = 30$, so $2a + b = 10$. Also $f(4) = 4a + b = 16$.\nSubtract: $2a = 6$, so $a = 3$ (and $b = 4$). Check: $7 + 10 + 13 = 30$ and $f(4) = 16$. ✓\n"4" is $b$. "6" is $2a$. "10" is $f(2)$, the middle term (the average of the three values).',
        hint: 'Write each value in terms of $a$ and $b$ and add them up.',
        traps: {
          1: {
            type: 'MISREAD',
            why: '4 is the value of $b$, the $y$-intercept. The question asks for the slope $a$.',
          },
          2: {
            type: 'CALCULATION',
            why: '6 is $2a$ from subtracting $2a + b = 10$ from $4a + b = 16$. Divide by 2.',
          },
          3: {
            type: 'MISREAD',
            why: '10 is $f(2)$, the average of the three values. It is not the slope.',
          },
        },
      },
    ],
    'linear-equations-two-variables': [
      {
        id: 'q301',
        difficulty: 'EASY',
        stem: 'A line in the $xy$-plane has slope 3 and passes through the point $(0, -5)$. Which point also lies on the line?',
        choices: ['$(2, 1)$', '$(1, -8)$', '$(-5, 0)$', '$(3, 14)$'],
        correct: 0,
        explanation:
          'The line is $y = 3x - 5$. For $(2, 1)$: $3(2) - 5 = 1$. ✓\n"$(1, -8)$" uses slope $-3$. "$(-5, 0)$" swaps the coordinates of the intercept. "$(3, 14)$" uses $+5$ as the intercept.',
        hint: 'Write the equation $y = mx + b$ and test each point.',
        traps: {
          1: {
            type: 'CALCULATION',
            why: 'This uses slope $-3$: $-3(1) - 5 = -8$. With slope 3, $x = 1$ gives $y = -2$.',
          },
          2: {
            type: 'MISREAD',
            why: 'This swaps the coordinates of $(0, -5)$. The line crosses the $y$-axis at $-5$, not the $x$-axis.',
          },
          3: {
            type: 'CALCULATION',
            why: 'This uses $y = 3x + 5$. The intercept is $-5$, so $x = 3$ gives $y = 4$.',
          },
        },
      },
      {
        id: 'q302',
        difficulty: 'EASY',
        stem: 'A gardener spends exactly 100 dollars on $x$ bags of soil at 4 dollars each and $y$ plants at 7 dollars each, so $4x + 7y = 100$. If the gardener buys 8 plants, how many bags of soil does the gardener buy?',
        spr: { value: 11, display: '11' },
        explanation:
          'Substitute $y = 8$: $4x + 56 = 100$. Subtract 56: $4x = 44$. Divide by 4: $x = 11$.',
        hint: 'Find how much the plants cost first.',
        sprTraps: [
          {
            value: 25,
            type: 'METHOD',
            why: 'Dividing 100 by 4 spends all the money on soil. The 8 plants already cost 56 dollars.',
          },
          {
            value: 23,
            type: 'CALCULATION',
            why: 'You subtracted 8 instead of $7 \\times 8 = 56$. Each plant costs 7 dollars.',
          },
        ],
      },
      {
        id: 'q303',
        difficulty: 'MEDIUM',
        stem: 'The line shown in the $xy$-plane passes through the points $(-4, -1)$ and $(2, 2)$. Which equation defines the line?',
        figure: {
          file: 'linear-equations-two-variables-q303.svg',
          alt: 'A line in the xy-plane, with x from negative 5 to 4 and y from negative 3 to 5. The line rises through the marked points (negative 4, negative 1) and (2, 2).',
        },
        choices: [
          '$y = \\frac{1}{2}x + 1$',
          '$y = 2x + 1$',
          '$y = \\frac{1}{2}x - 1$',
          '$y = -\\frac{1}{2}x + 1$',
        ],
        correct: 0,
        explanation:
          'Slope: $\\frac{2 - (-1)}{2 - (-4)} = \\frac{3}{6} = \\frac{1}{2}$. Then $2 = \\frac{1}{2}(2) + b$, so $b = 1$: $y = \\frac{1}{2}x + 1$. Check $(-4, -1)$: $-2 + 1 = -1$. ✓\n"$y = 2x + 1$" inverts the slope. "$y = \\frac{1}{2}x - 1$" has the wrong intercept sign. "$y = -\\frac{1}{2}x + 1$" has a negative slope, but the line rises.',
        hint: 'Compute the slope from the two points, then use one point to find the intercept.',
        traps: {
          1: {
            type: 'CALCULATION',
            why: 'You divided the change in $x$ (6) by the change in $y$ (3). Slope is rise over run.',
          },
          2: {
            type: 'CALCULATION',
            why: 'Check $(2, 2)$: $\\frac{1}{2}(2) - 1 = 0$, not 2. The intercept is $+1$.',
          },
          3: {
            type: 'CONCEPT',
            why: 'The line rises from left to right, so its slope is positive.',
          },
        },
      },
      {
        id: 'q304',
        difficulty: 'MEDIUM',
        stem: 'The graph of which of the following equations in the $xy$-plane has no $x$-intercept?',
        choices: ['$x = 3$', '$y = 3$', '$y = 3x$', '$3x + y = 3$'],
        correct: 1,
        explanation:
          'An $x$-intercept is a point where $y = 0$. For $y = 3$, $y$ is always 3 and never 0, so the horizontal line never meets the $x$-axis.\n"$x = 3$" is a vertical line that crosses the $x$-axis at $(3, 0)$. "$y = 3x$" passes through the origin, which is its $x$-intercept. "$3x + y = 3$" crosses at $(1, 0)$.',
        hint: 'Set $y = 0$ in each equation. Which one becomes impossible?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '$x = 3$ is a vertical line. It crosses the $x$-axis at $(3, 0)$; it is the $y$-axis it never meets.',
          },
          2: {
            type: 'CONCEPT',
            why: '$y = 3x$ passes through $(0, 0)$, which is on the $x$-axis, so it does have an $x$-intercept.',
          },
          3: {
            type: 'CALCULATION',
            why: 'Setting $y = 0$ gives $3x = 3$, so $(1, 0)$ is the $x$-intercept.',
          },
        },
      },
      {
        id: 'q305',
        difficulty: 'MEDIUM',
        stem: 'In the $xy$-plane, a line passes through the points $(2, 7)$ and $(6, k)$ and is perpendicular to the graph of $y = -2x + 1$. What is the value of $k$?',
        spr: { value: 9, display: '9' },
        explanation:
          'The given line has slope $-2$, so a perpendicular line has slope $\\frac{1}{2}$.\nFrom $x = 2$ to $x = 6$ is a run of 4, so the rise is $\\frac{1}{2}(4) = 2$: $k = 7 + 2 = 9$.',
        hint: 'Perpendicular slopes are negative reciprocals. Then use rise = slope × run.',
        sprTraps: [
          {
            value: -1,
            type: 'CONCEPT',
            why: 'You used slope $-2$, which makes the line parallel, not perpendicular. Use the negative reciprocal, $\\frac{1}{2}$.',
          },
          {
            value: 15,
            type: 'CALCULATION',
            why: 'You used slope 2, flipping only the sign. A perpendicular slope also takes the reciprocal: $\\frac{1}{2}$.',
          },
        ],
      },
      {
        id: 'q306',
        difficulty: 'HARD',
        stem: 'The graph shows the amount of gas $g$, in gallons, left in a car’s tank after the car is driven $d$ miles on a highway, where gas is used at a constant rate. Which equation relates $d$ and $g$?',
        figure: {
          file: 'linear-equations-two-variables-q306.svg',
          alt: 'Line graph titled Fuel Remaining. Horizontal axis: miles driven, 0 to 300. Vertical axis: gas in tank in gallons, 0 to 16. A line falls from the marked point (0, 14) through the marked point (210, 8).',
        },
        choices: ['$d + 35g = 490$', '$35d + g = 14$', '$d - 35g = -490$', '$d + 35g = 14$'],
        correct: 0,
        explanation:
          'Slope: $\\frac{8 - 14}{210 - 0} = -\\frac{6}{210} = -\\frac{1}{35}$ gallon per mile (the car goes 35 miles per gallon). So $g = 14 - \\frac{d}{35}$. Multiply by 35: $35g = 490 - d$, or $d + 35g = 490$. Check $(210, 8)$: $210 + 280 = 490$. ✓\n"$35d + g = 14$" puts the 35 on the wrong variable (it would use 35 gallons per mile). "$d - 35g = -490$" makes the gas increase. "$d + 35g = 14$" forgets to multiply 14 by 35.',
        hint: 'Find the slope in gallons per mile, write $g$ in terms of $d$, then clear the fraction.',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'This says the car uses 35 gallons per mile. Check $(210, 8)$: $7{,}350 + 8 \\ne 14$.',
          },
          2: {
            type: 'CALCULATION',
            why: 'This gives $g = \\frac{d}{35} + 14$, so the gas would increase as the car is driven. The slope must be negative.',
          },
          3: {
            type: 'CALCULATION',
            why: 'When you multiplied $g = 14 - \\frac{d}{35}$ by 35, every term must be multiplied, including 14.',
          },
        },
      },
      {
        id: 'q307',
        difficulty: 'HARD',
        stem: 'A line in the $xy$-plane has $x$-intercept $(a, 0)$ and $y$-intercept $(0, b)$, where $a$ and $b$ are nonzero constants. The slope of the line is $\\frac{3}{4}$, and $a + b = 2$. What is the value of $b$?',
        choices: ['8', '$-6$', '$\\frac{6}{7}$', '6'],
        correct: 1,
        explanation:
          'Slope through $(a, 0)$ and $(0, b)$: $\\frac{b - 0}{0 - a} = -\\frac{b}{a} = \\frac{3}{4}$, so $b = -\\frac{3}{4}a$.\nThen $a - \\frac{3}{4}a = 2$, so $\\frac{1}{4}a = 2$, $a = 8$, and $b = -6$. Check: from $(8, 0)$ to $(0, -6)$, slope $= \\frac{-6}{-8} = \\frac{3}{4}$. ✓\n"8" is $a$. "$\\frac{6}{7}$" uses slope $= \\frac{b}{a}$, missing the negative sign. "6" drops the sign of $b$.',
        hint: 'Write the slope using the two intercept points. Keep track of the order of subtraction.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '8 is $a$, the $x$-intercept. The question asks for $b$.',
          },
          2: {
            type: 'CALCULATION',
            why: 'You wrote the slope as $\\frac{b}{a}$. Going from $(a, 0)$ to $(0, b)$, the run is $-a$, so the slope is $-\\frac{b}{a}$.',
          },
          3: {
            type: 'CALCULATION',
            why: 'With $b = 6$ and $a = 8$, the sum is 14, not 2. A positive slope with a positive $x$-intercept needs a negative $y$-intercept.',
          },
        },
      },
      {
        id: 'q308',
        difficulty: 'HARD',
        stem: 'In the $xy$-plane, the graph of $ax + by = 12$, where $a$ and $b$ are constants, passes through the points $(2, 3)$ and $(-4, 6)$. What is the value of $a + b$?',
        spr: { value: 4.5, tolerance: 0.001, display: '4.5' },
        explanation:
          'Substitute each point: $2a + 3b = 12$ and $-4a + 6b = 12$.\nMultiply the first by 2: $4a + 6b = 24$. Add to the second: $12b = 36$, so $b = 3$. Then $2a + 9 = 12$, so $a = 1.5$.\n$a + b = 4.5$ (also accept 9/2). Check $(-4, 6)$: $-6 + 18 = 12$. ✓',
        hint: 'Each point gives you an equation in $a$ and $b$. Solve that system.',
        sprTraps: [
          {
            value: 3,
            type: 'MISREAD',
            why: '3 is $b$. Add $a = 1.5$ to get $a + b$.',
          },
          {
            value: 1.5,
            type: 'MISREAD',
            why: '1.5 is $a$. Add $b = 3$ to get $a + b$.',
          },
        ],
      },
      {
        id: 'q309',
        difficulty: 'HARD',
        stem: 'The line shown in the $xy$-plane passes through $(-2, 5)$ and $(4, 1)$. The line is translated up 2 units. Which equation defines the translated line?',
        figure: {
          file: 'linear-equations-two-variables-q309.svg',
          alt: 'A line in the xy-plane, with x from negative 4 to 6 and y from negative 3 to 7. The line falls from left to right through the marked points (negative 2, 5) and (4, 1).',
        },
        choices: ['$2x + 3y = 13$', '$2x + 3y = 17$', '$2x + 3y = 9$', '$3x + 2y = 15$'],
        correct: 1,
        explanation:
          'Slope: $\\frac{1 - 5}{4 - (-2)} = -\\frac{2}{3}$. Through $(4, 1)$: $y = -\\frac{2}{3}x + \\frac{11}{3}$, or $2x + 3y = 11$.\nMoving up 2 units adds 2 to every $y$-value: the points $(-2, 7)$ and $(4, 3)$ are on the new line. $2(4) + 3(3) = 17$, so the new line is $2x + 3y = 17$.\n"$2x + 3y = 13$" adds 2 to the constant, which moves the line up only $\\frac{2}{3}$ unit. "$2x + 3y = 9$" moves it down. "$3x + 2y = 15$" has the wrong slope.',
        hint: 'Shift the two marked points up 2 and find the equation through the new points. Adding 2 to the constant is not the same as moving up 2.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Adding 2 to the constant of $2x + 3y = 11$ shifts the line up only $\\frac{2}{3}$ unit. Moving up 2 changes $y$ to $y - 2$: $2x + 3(y - 2) = 11$.',
          },
          2: {
            type: 'CONCEPT',
            why: 'This line is below the original. Check the shifted point $(4, 3)$: $8 + 9 = 17$, not 9.',
          },
          3: {
            type: 'CALCULATION',
            why: 'This has slope $-\\frac{3}{2}$, but translating a line does not change its slope of $-\\frac{2}{3}$.',
          },
        },
      },
    ],
    'systems-of-linear-equations': [
      {
        id: 'q301',
        difficulty: 'EASY',
        stem: 'What is the solution $(x, y)$ to the system $2x + y = 11$ and $x - y = 1$?',
        choices: ['$(4, 3)$', '$(3, 4)$', '$(5, 1)$', '$(4, -3)$'],
        correct: 0,
        explanation:
          'Add the equations: $3x = 12$, so $x = 4$. Then $4 - y = 1$, so $y = 3$. Check: $8 + 3 = 11$. ✓\n"$(3, 4)$" swaps the coordinates. "$(5, 1)$" satisfies the first equation only. "$(4, -3)$" has a sign slip in $y$.',
        hint: 'Adding the equations makes $y$ cancel.',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'You swapped $x$ and $y$. Check the second equation: $3 - 4 = -1$, not 1.',
          },
          2: {
            type: 'CONCEPT',
            why: '$(5, 1)$ works in $2x + y = 11$, but $5 - 1 = 4$, not 1. A solution must satisfy both equations.',
          },
          3: {
            type: 'CALCULATION',
            why: 'From $4 - y = 1$, $y = 3$, not $-3$. Check: $4 - (-3) = 7$.',
          },
        },
      },
      {
        id: 'q302',
        difficulty: 'EASY',
        stem: 'At a café, a coffee costs 1.50 dollars more than a bagel. Two coffees and three bagels cost a total of 15.50 dollars. What is the price, in dollars, of one coffee?',
        spr: { value: 4, display: '4' },
        explanation:
          'Let $b$ be the bagel price and $c = b + 1.5$ the coffee price. Then $2(b + 1.5) + 3b = 15.5$, so $5b + 3 = 15.5$, $5b = 12.5$, and $b = 2.5$. A coffee costs $2.5 + 1.5 = 4$ dollars.\nCheck: $2(4) + 3(2.5) = 8 + 7.5 = 15.5$. ✓',
        hint: 'Write the coffee price in terms of the bagel price, then substitute.',
        sprTraps: [
          {
            value: 2.5,
            type: 'MISREAD',
            why: '2.50 dollars is the price of a bagel. A coffee costs 1.50 dollars more.',
          },
          {
            value: 3.1,
            type: 'METHOD',
            why: 'Dividing 15.50 by 5 items assumes all items cost the same. Coffees cost more than bagels.',
          },
        ],
      },
      {
        id: 'q303',
        difficulty: 'MEDIUM',
        stem: 'Lines $\\ell$ and $m$ are shown in the $xy$-plane. Line $\\ell$ passes through $(0, 4)$ and $(4, 0)$. Line $m$ passes through $(0, -2)$ and $(2, 4)$. If $(x, y)$ is the intersection point of the two lines, what is the value of $x + y$?',
        figure: {
          file: 'systems-of-linear-equations-q303.svg',
          alt: 'Two lines in the xy-plane. Line l falls through the marked points (0, 4) and (4, 0). Line m, dashed, rises through the marked points (0, negative 2) and (2, 4). They cross between x = 1 and x = 2.',
        },
        choices: ['1.5', '2.5', '3', '4'],
        correct: 3,
        explanation:
          'Line $\\ell$: $x + y = 4$. Every point on $\\ell$, including the intersection, has $x + y = 4$.\nYou can confirm: line $m$ has slope $\\frac{4 - (-2)}{2} = 3$, so $y = 3x - 2$. Then $x + 3x - 2 = 4$ gives $x = 1.5$, $y = 2.5$, and $x + y = 4$. ✓\n"1.5" is $x$ and "2.5" is $y$. "3" is the slope of $m$.',
        hint: 'Write the equation of line $\\ell$. Do you notice anything about $x + y$ for its points?',
        traps: {
          0: {
            type: 'MISREAD',
            why: '1.5 is the $x$-coordinate. The question asks for $x + y$.',
          },
          1: {
            type: 'MISREAD',
            why: '2.5 is the $y$-coordinate. Add the $x$-coordinate to get $x + y$.',
          },
          2: {
            type: 'MISREAD',
            why: '3 is the slope of line $m$, not a coordinate of the intersection.',
          },
        },
      },
      {
        id: 'q304',
        difficulty: 'MEDIUM',
        stem: 'Which of the following systems of equations has exactly one solution?',
        choices: [
          '$y = 2x + 1$ and $4x - 2y = -2$',
          '$y = 2x + 1$ and $y = 2x - 1$',
          '$2x - y = 3$ and $6x - 3y = 9$',
          '$y = 2x + 1$ and $y = -2x + 1$',
        ],
        correct: 3,
        explanation:
          'Exactly one solution means different slopes. $y = 2x + 1$ has slope 2 and $y = -2x + 1$ has slope $-2$, so they meet once, at $(0, 1)$. ✓\n"$y = 2x + 1$ and $4x - 2y = -2$": the second is $y = 2x + 1$, the same line (infinitely many). "$y = 2x - 1$" is parallel to $y = 2x + 1$ (no solution). "$6x - 3y = 9$" is 3 times $2x - y = 3$ (infinitely many).',
        hint: 'Put each equation in slope-intercept form and compare slopes.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'Solve $4x - 2y = -2$ for $y$: $y = 2x + 1$. This is the same line, so there are infinitely many solutions.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Same slope, different intercepts: these lines are parallel and never meet.',
          },
          2: {
            type: 'CONCEPT',
            why: 'The second equation is the first multiplied by 3, so the two equations describe one line.',
          },
        },
      },
      {
        id: 'q305',
        difficulty: 'MEDIUM',
        stem: 'A bike shop charges a fixed price per hour for a bike and a fixed price per helmet. Renting a bike for 4 hours with 2 helmets costs 54 dollars. Renting a bike for 6 hours with 1 helmet costs 69 dollars. What is the price, in dollars, of one helmet?',
        spr: { value: 6, display: '6' },
        explanation:
          'Let $h$ be the hourly price and $m$ the helmet price: $4h + 2m = 54$ and $6h + m = 69$.\nFrom the second, $m = 69 - 6h$. Substitute: $4h + 138 - 12h = 54$, so $-8h = -84$ and $h = 10.5$. Then $m = 69 - 63 = 6$.\nCheck: $42 + 12 = 54$. ✓',
        hint: 'Solve the second equation for the helmet price and substitute it into the first.',
        sprTraps: [
          {
            value: 10.5,
            type: 'MISREAD',
            why: '10.50 dollars is the hourly bike price. The question asks for the helmet price.',
          },
          {
            value: 15,
            type: 'METHOD',
            why: 'Subtracting the totals, $69 - 54$, does not isolate one item: the two rentals differ in both hours and helmets.',
          },
        ],
      },
      {
        id: 'q306',
        difficulty: 'HARD',
        stem: 'Two candles are lit at the same time and burn at constant rates. The graph shows their heights for the first 3 hours. If both continue to burn at the same rates, what will the height of each candle be, in centimeters, when the two candles are the same height?',
        figure: {
          file: 'systems-of-linear-equations-q306.svg',
          alt: 'Graph titled Candle Heights. Horizontal axis: time burning in hours, 0 to 6. Vertical axis: height in centimeters, 0 to 28. Candle A: segment from (0, 24) to (3, 15). Candle B, dashed: segment from (0, 18) to (3, 13.5).',
        },
        choices: ['4', '12', '6', '13.5'],
        correct: 1,
        explanation:
          'Candle A: starts at 24 and drops $\\frac{24 - 15}{3} = 3$ cm per hour: $24 - 3t$.\nCandle B: starts at 18 and drops $\\frac{18 - 13.5}{3} = 1.5$ cm per hour: $18 - 1.5t$.\nSet equal: $24 - 3t = 18 - 1.5t$, so $6 = 1.5t$ and $t = 4$. Height: $24 - 12 = 12$ cm (and $18 - 6 = 12$ ✓).\n"4" is the time in hours, not the height. "6" is the starting difference. "13.5" is Candle B’s height at 3 hours, the last value shown.',
        hint: 'The graphs meet beyond the part shown. Write a rule for each candle and extend them.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '4 is the number of hours until the heights match. The question asks for the height then.',
          },
          2: {
            type: 'MISREAD',
            why: '6 cm is the gap between the candles at the start. The gap closes by 1.5 cm each hour.',
          },
          3: {
            type: 'TRAP',
            why: '13.5 cm is where Candle B’s segment ends at 3 hours. At that time Candle A is still taller (15 cm).',
          },
        },
      },
      {
        id: 'q307',
        difficulty: 'HARD',
        stem: 'In the system $3x - y = 7$ and $6x + ky = c$, $k$ and $c$ are constants. If the system has no solution, which of the following must be true?',
        choices: [
          '$k = -2$ and $c = 14$',
          '$k = -2$ and $c \\ne 14$',
          '$k = 2$ and $c \\ne 14$',
          '$k \\ne -2$',
        ],
        correct: 1,
        explanation:
          'Multiply the first equation by 2: $6x - 2y = 14$. The system has no solution when the left sides match but the right sides differ: $k = -2$ and $c \\ne 14$.\n"$k = -2$ and $c = 14$" makes the equations identical (infinitely many solutions). "$k = 2$" has a sign slip; it gives different slopes and exactly one solution. "$k \\ne -2$" guarantees different slopes, so exactly one solution.',
        hint: 'Scale the first equation so its $x$-coefficient matches $6x$. Then compare the rest.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'With $c = 14$ the second equation is exactly twice the first: the same line, so infinitely many solutions.',
          },
          2: {
            type: 'CALCULATION',
            why: 'Doubling $-y$ gives $-2y$, so $k$ must be $-2$. With $k = 2$ the slopes differ and the lines cross once.',
          },
          3: {
            type: 'CONCEPT',
            why: 'If $k \\ne -2$, the slopes differ, which gives exactly one solution, the opposite of what is needed.',
          },
        },
      },
      {
        id: 'q308',
        difficulty: 'HARD',
        stem: 'If $3x + 4y = 23$ and $4x + 3y = 26$, what is the value of $x - y$?',
        spr: { value: 3, display: '3' },
        explanation:
          'Subtract the first equation from the second: $(4x - 3x) + (3y - 4y) = 26 - 23$, so $x - y = 3$.\n(Solving fully: adding gives $7x + 7y = 49$, so $x + y = 7$; with $x - y = 3$, $x = 5$ and $y = 2$. Check: $15 + 8 = 23$ ✓.)',
        hint: 'Look at what happens when you subtract one equation from the other.',
        sprTraps: [
          {
            value: -3,
            type: 'CALCULATION',
            why: 'Subtracting the second equation from the first gives $y - x = -3$, which is the negative of $x - y$.',
          },
          {
            value: 7,
            type: 'MISREAD',
            why: '7 is $x + y$, found by adding the equations. The question asks for $x - y$.',
          },
        ],
      },
      {
        id: 'q309',
        difficulty: 'HARD',
        stem: 'At a school store, 3 pens and 2 notebooks cost 7.40 dollars, and 5 pens and 4 notebooks cost 13.40 dollars. What is the total cost, in dollars, of 2 pens and 1 notebook?',
        choices: ['3.00', '4.40', '6.00', '4.60'],
        correct: 1,
        explanation:
          'Let $p$ and $n$ be the prices: $3p + 2n = 7.40$ and $5p + 4n = 13.40$.\nSubtract the first from the second: $2p + 2n = 6.00$, so $p + n = 3.00$. Then $2p + n = (3p + 2n) - (p + n) = 7.40 - 3.00 = 4.40$.\n(Directly: $p = 1.40$ and $n = 1.60$, so $2(1.40) + 1.60 = 4.40$. ✓)\n"3.00" is one pen plus one notebook. "6.00" is two of each. "4.60" swaps the two prices.',
        hint: 'Subtracting the equations gives a useful combination. You may not need each price separately.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '3.00 dollars is the cost of 1 pen and 1 notebook. The question asks for 2 pens and 1 notebook.',
          },
          2: {
            type: 'MISREAD',
            why: '6.00 dollars is $13.40 - 7.40$, the cost of 2 pens and 2 notebooks.',
          },
          3: {
            type: 'CALCULATION',
            why: 'You swapped the prices: a pen is 1.40 dollars and a notebook is 1.60 dollars, so $2(1.40) + 1.60 = 4.40$.',
          },
        },
      },
    ],
    'linear-inequalities': [
      {
        id: 'q301',
        difficulty: 'EASY',
        stem: 'When 7 is subtracted from a number $x$, the result is at most 12. Which inequality represents this situation?',
        choices: ['$x - 7 \\le 12$', '$x - 7 \\ge 12$', '$7 - x \\le 12$', '$x - 7 < 12$'],
        correct: 0,
        explanation:
          '"7 is subtracted from $x$" is $x - 7$. "At most 12" means less than or equal to 12: $x - 7 \\le 12$.\n"$\\ge$" means at least. "$7 - x$" subtracts in the wrong order. "$<$" leaves out 12 itself.',
        hint: '"At most" allows the value to equal 12.',
        traps: {
          1: {
            type: 'MISREAD',
            why: '$\\ge$ means "at least." "At most" means the result cannot be more than 12: $\\le$.',
          },
          2: {
            type: 'MISREAD',
            why: '"7 is subtracted from $x$" means start with $x$ and take away 7: $x - 7$.',
          },
          3: {
            type: 'CONCEPT',
            why: '"At most 12" includes 12, so use $\\le$, not the strict $<$.',
          },
        },
      },
      {
        id: 'q302',
        difficulty: 'EASY',
        stem: 'What is the greatest value of $x$ that satisfies $-3x + 8 \\ge -10$?',
        spr: { value: 6, display: '6' },
        explanation:
          'Subtract 8: $-3x \\ge -18$. Divide by $-3$ and flip the sign: $x \\le 6$. The greatest value is 6.\nCheck: $-18 + 8 = -10 \\ge -10$. ✓',
        hint: 'Remember what happens to the inequality sign when you divide by a negative.',
        sprTraps: [
          {
            value: -6,
            type: 'CALCULATION',
            why: '$-18 \\div (-3) = +6$. A negative divided by a negative is positive.',
          },
          {
            value: 0.6667,
            type: 'CALCULATION',
            why: 'You added 8 to $-10$ instead of subtracting, getting $-3x \\ge -2$. Subtract 8 from both sides.',
          },
        ],
      },
      {
        id: 'q303',
        difficulty: 'MEDIUM',
        stem: 'The shaded region in the $xy$-plane shows the solutions to the system $y < 3x - 2$ and $y \\ge -1$. Which point is a solution to the system?',
        figure: {
          file: 'linear-inequalities-q303.svg',
          alt: 'A dashed line rises through (0, negative 2) and (2, 4). A solid horizontal line is at y = negative 1. The shaded region is below and to the right of the dashed line and on or above the solid line.',
        },
        choices: ['$(0, 0)$', '$(1, 1)$', '$(3, -2)$', '$(2, -1)$'],
        correct: 3,
        explanation:
          'Test each point in both inequalities.\n$(2, -1)$: $-1 < 3(2) - 2 = 4$ ✓ and $-1 \\ge -1$ ✓ (on the solid line, which is included). This is a solution.\n"$(0, 0)$": $0 < -2$ fails. "$(1, 1)$": $1 < 1$ fails; the point is on the dashed line, which is not included. "$(3, -2)$": $-2 \\ge -1$ fails.',
        hint: 'Check both inequalities. Points on a solid boundary count; points on a dashed boundary do not.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: '$(0, 0)$ is above the dashed line: $0 < -2$ is false.',
          },
          1: {
            type: 'CONCEPT',
            why: '$(1, 1)$ lies exactly on the dashed line ($3 - 2 = 1$), and $1 < 1$ is false. Dashed boundaries are excluded.',
          },
          2: {
            type: 'CALCULATION',
            why: 'This passes $y < 3x - 2$, but $-2$ is below the solid line $y = -1$, so $-2 \\ge -1$ is false.',
          },
        },
      },
      {
        id: 'q304',
        difficulty: 'MEDIUM',
        stem: 'A plumber charges a 65-dollar visit fee plus 40 dollars per hour of work. A customer wants the total charge to be at least 245 dollars and at most 325 dollars. Which inequality gives all possible numbers of hours $h$ of work?',
        choices: [
          '$6.125 \\le h \\le 8.125$',
          '$7.75 \\le h \\le 9.75$',
          '$4.5 \\le h \\le 8.125$',
          '$4.5 \\le h \\le 6.5$',
        ],
        correct: 3,
        explanation:
          'The total is $65 + 40h$, so $245 \\le 65 + 40h \\le 325$. Subtract 65: $180 \\le 40h \\le 260$. Divide by 40: $4.5 \\le h \\le 6.5$.\n"$6.125 \\le h \\le 8.125$" ignores the visit fee. "$7.75 \\le h \\le 9.75$" adds the fee instead of subtracting it. "$4.5 \\le h \\le 8.125$" subtracts the fee from only one side.',
        hint: 'Write the compound inequality and do the same operation to all three parts.',
        traps: {
          0: {
            type: 'METHOD',
            why: 'Dividing 245 and 325 by 40 treats the whole charge as hourly pay. Subtract the 65-dollar fee first.',
          },
          1: {
            type: 'CALCULATION',
            why: 'You added 65 to both bounds. The fee is part of the total, so subtract it.',
          },
          2: {
            type: 'CALCULATION',
            why: 'You subtracted the fee on the left side only. Every part of a compound inequality gets the same operation.',
          },
        },
      },
      {
        id: 'q305',
        difficulty: 'MEDIUM',
        stem: 'The sum of three consecutive integers is at most 100. What is the greatest possible value of the largest of the three integers?',
        spr: { value: 34, display: '34' },
        explanation:
          'Let the integers be $n$, $n + 1$ and $n + 2$: $3n + 3 \\le 100$, so $3n \\le 97$ and $n \\le 32.33$. The greatest integer $n$ is 32, so the largest integer is $32 + 2 = 34$.\nCheck: $32 + 33 + 34 = 99 \\le 100$, while $33 + 34 + 35 = 102$ is too big. ✓',
        hint: 'Name the smallest integer $n$. When you find its greatest value, remember the question asks for the largest integer.',
        sprTraps: [
          {
            value: 32,
            type: 'MISREAD',
            why: '32 is the smallest of the three integers. The largest is 2 more.',
          },
          {
            value: 33,
            type: 'METHOD',
            why: '$100 \\div 3 \\approx 33.3$ gives the middle value, not the largest. Write the sum as $3n + 3$ and solve.',
          },
        ],
      },
      {
        id: 'q306',
        difficulty: 'HARD',
        stem: 'Kai babysits for 15 dollars per hour and tutors for 25 dollars per hour. This month he can work at most 20 hours in total and wants to earn at least 400 dollars. The shaded region shows the possible combinations of $x$ hours babysitting and $y$ hours tutoring. Which combination meets both conditions?',
        figure: {
          file: 'linear-inequalities-q306.svg',
          alt: 'Graph of hours babysitting (x, 0 to 30) and hours tutoring (y, 0 to 24). Line x + y = 20 runs from (0, 20) to (20, 0). Line 15x + 25y = 400 runs from (0, 16) to (26 and 2 thirds, 0). The shaded triangle has corners (0, 16), (0, 20) and (10, 10).',
        },
        choices: [
          '12 hours babysitting and 8 hours tutoring',
          '5 hours babysitting and 15 hours tutoring',
          '2 hours babysitting and 14 hours tutoring',
          '15 hours babysitting and 10 hours tutoring',
        ],
        correct: 1,
        explanation:
          'The conditions are $x + y \\le 20$ and $15x + 25y \\ge 400$.\n$(5, 15)$: $5 + 15 = 20 \\le 20$ ✓ and $75 + 375 = 450 \\ge 400$ ✓.\n"12…and 8" earns $180 + 160 = 340$. "2…and 14" earns $30 + 350 = 380$. "15…and 10" earns $475$ but takes 25 hours, more than 20.',
        hint: 'Test each choice in both inequalities: total hours and total earnings.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'This uses 20 hours, which is allowed, but it earns only $180 + 160 = 340$ dollars, less than 400.',
          },
          2: {
            type: 'CALCULATION',
            why: 'This uses only 16 hours, but earns $30 + 350 = 380$ dollars, short of the 400-dollar goal.',
          },
          3: {
            type: 'TRAP',
            why: 'This earns enough (475 dollars), but $15 + 10 = 25$ hours is more than the 20 hours he can work.',
          },
        },
      },
      {
        id: 'q307',
        difficulty: 'HARD',
        stem: 'In the system of inequalities $y > 2x + b$ and $y < -x + 5$, $b$ is a constant. The point $(0, 3)$ is a solution to the system, but the point $(1, 3)$ is not. Which of the following could be the value of $b$?',
        choices: ['3', '$-1$', '0', '2'],
        correct: 3,
        explanation:
          '$(0, 3)$ is a solution: $3 > b$ and $3 < 5$, so $b < 3$.\n$(1, 3)$ is not a solution. It satisfies $3 < -1 + 5 = 4$, so it must fail the first inequality: $3 > 2 + b$ is false, meaning $b \\ge 1$.\nSo $1 \\le b < 3$, and only 2 works.\n"3" fails because $3 > 3$ is false, so $(0, 3)$ would not be a solution. "$-1$" and "0" make $(1, 3)$ a solution.',
        hint: 'Check which inequality $(1, 3)$ must fail. The other one it passes no matter what $b$ is.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'With $b = 3$, the point $(0, 3)$ gives $3 > 3$, which is false. The inequality is strict.',
          },
          1: {
            type: 'CALCULATION',
            why: 'With $b = -1$, $(1, 3)$ gives $3 > 1$ and $3 < 4$, so it would be a solution. It must not be.',
          },
          2: {
            type: 'CALCULATION',
            why: 'With $b = 0$, $(1, 3)$ gives $3 > 2$ and $3 < 4$, so it would be a solution.',
          },
        },
      },
      {
        id: 'q308',
        difficulty: 'HARD',
        stem: 'Phone plan A costs 50 dollars per month with unlimited minutes. Phone plan B costs 20 dollars per month, which includes 100 minutes, plus 0.15 dollar for each minute over 100. What is the greatest number of minutes a customer can use in a month so that plan B costs no more than plan A?',
        spr: { value: 300, display: '300' },
        explanation:
          'For $m > 100$ minutes, plan B costs $20 + 0.15(m - 100)$. Require $20 + 0.15(m - 100) \\le 50$.\nSubtract 20: $0.15(m - 100) \\le 30$. Divide: $m - 100 \\le 200$. So $m \\le 300$.\nCheck: at 300 minutes, plan B costs $20 + 0.15(200) = 50$ dollars, equal to plan A. ✓',
        hint: 'Only minutes beyond 100 are charged. Write an expression for the extra minutes.',
        sprTraps: [
          {
            value: 200,
            type: 'MISREAD',
            why: '200 is the number of minutes beyond the 100 included ones. Add the 100 included minutes.',
          },
          {
            value: 333,
            type: 'METHOD',
            why: 'Dividing 50 by 0.15 ignores the 20-dollar base charge and the 100 included minutes.',
          },
        ],
      },
      {
        id: 'q309',
        difficulty: 'HARD',
        stem: 'Which of the following systems of inequalities has no solution?',
        choices: [
          '$y > 2x + 1$ and $y < 2x + 3$',
          '$y \\ge 2x + 3$ and $y \\le -2x + 3$',
          '$y < 2x + 3$ and $y < 2x + 1$',
          '$y > 2x + 3$ and $y < 2x + 1$',
        ],
        correct: 3,
        explanation:
          'The boundaries $y = 2x + 3$ and $y = 2x + 1$ are parallel, with $y = 2x + 3$ always 2 units higher. "$y > 2x + 3$ and $y < 2x + 1$" asks for points above the higher line and below the lower line at the same time, which is impossible.\n"$y > 2x + 1$ and $y < 2x + 3$" is the strip between the lines (for example $(0, 2)$). "$y \\ge 2x + 3$ and $y \\le -2x + 3$" includes $(0, 3)$. "$y < 2x + 3$ and $y < 2x + 1$" is everything below the lower line, such as $(0, 0)$.',
        hint: 'Sketch the boundary lines, or find one point that works for each system. The system with no solution has no such point.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Above the lower line and below the higher line is the strip between them. $(0, 2)$ is a solution.',
          },
          1: {
            type: 'CALCULATION',
            why: 'The lines cross at $(0, 3)$, and that point satisfies both inequalities because they include equality.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Two "less than" conditions overlap below the lower line. $(0, 0)$ satisfies both.',
          },
        },
      },
    ],
  },
};
