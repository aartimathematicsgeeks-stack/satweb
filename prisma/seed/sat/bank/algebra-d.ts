import type { SatBank } from '../types';

/** Extra algebra items (part d). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'algebra',
  items: {
    'linear-equations-one-variable': [
      {
        id: 'q401',
        difficulty: 'EASY',
        stem: 'What value of $x$ satisfies $\\frac{2x}{3} - 4 = 6$?',
        choices: ['3', '$\\frac{20}{3}$', '15', '30'],
        correct: 2,
        explanation:
          'Add 4 to both sides: $\\frac{2x}{3} = 10$. Multiply both sides by 3: $2x = 30$. Divide by 2: $x = 15$. Check: $\\frac{2(15)}{3} - 4 = 10 - 4 = 6$. ✓\n"3" subtracts 4 from 6 instead of adding it. "$\\frac{20}{3}$" multiplies 10 by $\\frac{2}{3}$ instead of by its reciprocal $\\frac{3}{2}$. "30" is the value of $2x$, not $x$.',
        hint: 'Undo the subtraction first, then undo the fraction by multiplying by its reciprocal.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'You wrote $\\frac{2x}{3} = 6 - 4$. To undo $-4$, add 4 to both sides: $\\frac{2x}{3} = 10$.',
          },
          1: {
            type: 'METHOD',
            why: 'You multiplied 10 by $\\frac{2}{3}$. To isolate $x$ you multiply by the reciprocal, $\\frac{3}{2}$.',
          },
          3: {
            type: 'MISREAD',
            why: '30 is the value of $2x$. You still need to divide by 2 to find $x$.',
          },
        },
      },
      {
        id: 'q402',
        difficulty: 'MEDIUM',
        stem: 'A rope 150 centimeters long is cut into three pieces. The second piece is 12 centimeters longer than the first piece, and the third piece is twice as long as the second piece. What is the length, in centimeters, of the first piece?',
        spr: { value: 28.5, display: '28.5' },
        explanation:
          'Let $x$ be the length of the first piece. The second piece is $x + 12$ and the third is $2(x + 12)$.\nThe lengths add to 150: $x + (x + 12) + 2(x + 12) = 150$, so $4x + 36 = 150$, $4x = 114$, and $x = 28.5$.\nCheck: the pieces are 28.5, 40.5 and 81, and $28.5 + 40.5 + 81 = 150$. ✓',
        hint: 'Write all three lengths in terms of the first piece. The third piece depends on the second, not the first.',
        sprTraps: [
          {
            value: 40.5,
            type: 'MISREAD',
            why: '40.5 centimeters is the second piece. The question asks for the first piece, which is 12 centimeters shorter.',
          },
          {
            value: 34.5,
            type: 'MISREAD',
            why: 'You made the third piece twice the first, $2x$. It is twice the second piece, $2(x + 12)$.',
          },
          {
            value: 81,
            type: 'MISREAD',
            why: '81 centimeters is the third piece. The question asks for the first piece.',
          },
        ],
      },
      {
        id: 'q403',
        difficulty: 'MEDIUM',
        stem: 'What is the solution to the equation $0.6(5 - 2x) = 1.8 - 0.4x$?',
        choices: ['$-1.5$', '0.75', '1.5', '3'],
        correct: 2,
        explanation:
          'Distribute: $3 - 1.2x = 1.8 - 0.4x$. Add $1.2x$ to both sides: $3 = 1.8 + 0.8x$. Subtract 1.8: $1.2 = 0.8x$. Divide: $x = 1.5$.\nCheck: $0.6(5 - 3) = 1.2$ and $1.8 - 0.6 = 1.2$. ✓\n"$-1.5$" is a sign slip. "0.75" multiplies only the 5 by 0.6, giving $3 - 2x$. "3" divides 1.2 by 0.4 without combining the $x$-terms.',
        hint: 'Multiply 0.6 by both terms in the parentheses, then collect the $x$-terms on one side.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'You lost a sign while moving terms. From $1.2 = 0.8x$, $x$ is positive; check that $x = -1.5$ gives 4.8 on the left and 2.4 on the right.',
          },
          1: {
            type: 'CALCULATION',
            why: 'You multiplied only the 5 by 0.6 and kept $-2x$. Distribute to both terms: $0.6(-2x) = -1.2x$.',
          },
          3: {
            type: 'CALCULATION',
            why: 'You divided 1.2 by 0.4. The $x$-terms combine first: $-1.2x$ and $-0.4x$ on opposite sides give $0.8x$.',
          },
        },
      },
      {
        id: 'q404',
        difficulty: 'HARD',
        stem: 'A chemist has 60 liters of a solution that is 15% acid. How many liters of pure acid must she add to this solution to make a solution that is 25% acid?',
        choices: ['4.8', '6', '8', '15'],
        correct: 2,
        explanation:
          'The solution now contains $0.15(60) = 9$ liters of acid. Adding $s$ liters of pure acid gives $9 + s$ liters of acid in $60 + s$ liters of solution.\nSet the new concentration to 25%: $9 + s = 0.25(60 + s)$, so $9 + s = 15 + 0.25s$, $0.75s = 6$, and $s = 8$.\nCheck: $\\frac{17}{68} = 0.25$. ✓\n"6" forgets that the added acid also increases the total volume. "4.8" adds $0.25s$ instead of subtracting it. "15" is the amount of acid in 60 liters at 25%.',
        hint: 'The added acid increases both the amount of acid and the total amount of solution.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'From $9 + s = 15 + 0.25s$, you added $0.25s$ to the left side. Subtract it instead: $0.75s = 6$.',
          },
          1: {
            type: 'CONCEPT',
            why: 'You kept the total at 60 liters, so 25% of 60 is 15 and you needed 6 more. Adding acid makes the solution larger than 60 liters.',
          },
          3: {
            type: 'MISREAD',
            why: '15 liters is how much acid 60 liters would hold at 25%. The question asks how much pure acid to add.',
          },
        },
      },
    ],
    'linear-functions': [
      {
        id: 'q401',
        difficulty: 'EASY',
        stem: 'The graph of the linear function $f$ is shown in the $xy$-plane. For what value of $x$ does $f(x) = -5$?',
        figure: {
          file: 'linear-functions-q401.svg',
          alt: 'The graph of y = f(x) in the xy-plane, with x from negative 2 to 5 and y from negative 6 to 6. The line falls through the marked points (0, 3) and (2, negative 1).',
        },
        choices: ['$-4$', '1', '4', '13'],
        correct: 2,
        explanation:
          'From $(0, 3)$ to $(2, -1)$ the line falls 4 units over 2, so the slope is $-2$ and $f(x) = -2x + 3$.\nSet $-2x + 3 = -5$: $-2x = -8$, so $x = 4$. On the graph, the line passes through $(4, -5)$.\n"13" is $f(-5)$, which puts $-5$ in for $x$. "$-4$" is a sign slip. "1" computes $-5 + 3$ instead of $-5 - 3$.',
        hint: 'Find the equation of the line, then ask: which input gives an output of $-5$?',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'From $-2x = -8$, dividing gives positive 4. Check on the graph: the line is far above $-5$ at $x = -4$.',
          },
          1: {
            type: 'CALCULATION',
            why: 'You wrote $-2x = -5 + 3$. To undo $+3$, subtract 3: $-2x = -8$.',
          },
          3: {
            type: 'CONCEPT',
            why: 'You computed $f(-5)$, using $-5$ as the input. Here $-5$ is the output, and you need the input that produces it.',
          },
        },
      },
      {
        id: 'q402',
        difficulty: 'EASY',
        stem: 'The number of pages Dev still has to read in a novel $d$ days after he starts it is given by $p(d) = 360 - 24d$. How many days after he starts will he have 120 pages left to read?',
        choices: ['5', '10', '15', '20'],
        correct: 1,
        explanation:
          'Set $p(d) = 120$: $360 - 24d = 120$, so $24d = 240$ and $d = 10$. Check: $360 - 240 = 120$. ✓\n"5" is the time to read the last 120 pages. "15" is when he finishes the book ($p = 0$). "20" adds 120 to 360 instead of subtracting.',
        hint: 'The value 120 is the output $p(d)$. Solve for the input $d$.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'You divided 120 by 24, which is how long the last 120 pages take. He must first read 240 pages to get down to 120.',
          },
          2: {
            type: 'MISREAD',
            why: '15 days is when $p(d) = 0$, so the book is finished. You want the day when 120 pages remain.',
          },
          3: {
            type: 'CALCULATION',
            why: 'You computed $(360 + 120) \\div 24$. The pages fall from 360 to 120, a drop of 240.',
          },
        },
      },
      {
        id: 'q403',
        difficulty: 'MEDIUM',
        stem: 'The function $F(C) = 1.8C + 32$ converts a temperature of $C$ degrees Celsius to degrees Fahrenheit. For what value of $C$ is $F(C)$ equal to $C$?',
        spr: { value: -40, display: '-40' },
        explanation:
          'Set the output equal to the input: $1.8C + 32 = C$. Subtract $1.8C$ from both sides: $32 = -0.8C$. Divide by $-0.8$: $C = -40$.\nCheck: $F(-40) = 1.8(-40) + 32 = -72 + 32 = -40$. ✓',
        hint: 'Write an equation that says the output of $F$ is the same number as its input.',
        sprTraps: [
          {
            value: 40,
            type: 'CALCULATION',
            why: 'You dropped the negative sign. $32 \\div (-0.8)$ is negative, and $F(40) = 104$, not 40.',
          },
          {
            value: -17.7778,
            type: 'MISREAD',
            why: 'You solved $F(C) = 0$. The question asks when the Fahrenheit value equals the Celsius value, $F(C) = C$.',
          },
        ],
      },
      {
        id: 'q404',
        difficulty: 'HARD',
        stem: 'The graph of the linear function $f$ is shown in the $xy$-plane, passing through the points $(1, 4)$ and $(5, -2)$. The function $g$ is defined by $g(x) = f(x) + k$, where $k$ is a constant, and the graph of $y = g(x)$ passes through the point $(3, 5)$. What is the $x$-coordinate of the $x$-intercept of the graph of $y = g(x)$?',
        figure: {
          file: 'linear-functions-q404.svg',
          alt: 'The graph of y = f(x) in the xy-plane, with x from negative 1 to 7 and y from negative 4 to 6. The line falls through the marked points (1, 4) and (5, negative 2).',
        },
        choices: ['1', '$\\frac{11}{3}$', '$\\frac{19}{3}$', '$\\frac{23}{3}$'],
        correct: 2,
        explanation:
          'Slope of $f$: $\\frac{-2 - 4}{5 - 1} = -\\frac{3}{2}$. Using $(1, 4)$: $f(x) = -\\frac{3}{2}x + \\frac{11}{2}$.\nThen $f(3) = -\\frac{9}{2} + \\frac{11}{2} = 1$. Since $g(3) = 5$, $1 + k = 5$ and $k = 4$, so $g(x) = -\\frac{3}{2}x + \\frac{19}{2}$.\nSet $g(x) = 0$: $\\frac{3}{2}x = \\frac{19}{2}$, so $x = \\frac{19}{3}$.\nCheck: $g\\left(\\frac{19}{3}\\right) = -\\frac{19}{2} + \\frac{19}{2} = 0$. ✓\n"$\\frac{11}{3}$" is the $x$-intercept of $f$, not $g$. "1" uses $k = -4$, a sign slip. "$\\frac{23}{3}$" moves the intercept of $f$ 4 units right, treating the vertical shift as a horizontal one.',
        hint: 'Find $k$ first by comparing $g(3) = 5$ with $f(3)$. Then set $g(x) = 0$.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'You found $k = -4$. Since $g(3) = f(3) + k$, you need $1 + k = 5$, so $k = 4$ and the line moves up, not down.',
          },
          1: {
            type: 'MISREAD',
            why: '$\\frac{11}{3}$ is where the graph of $f$ crosses the $x$-axis. Adding $k = 4$ moves the line up, so the graph of $g$ crosses farther right.',
          },
          3: {
            type: 'CONCEPT',
            why: 'Adding 4 to $f(x)$ moves the graph up 4 units, not right 4. With slope $-\\frac{3}{2}$, moving up 4 shifts the $x$-intercept right only $\\frac{8}{3}$.',
          },
        },
      },
    ],
    'linear-equations-two-variables': [
      {
        id: 'q401',
        difficulty: 'EASY',
        stem: 'In the $xy$-plane, what is the $y$-intercept of the graph of $y - 5 = 2(x + 3)$?',
        choices: ['$(0, -1)$', '$(0, 1)$', '$(0, 5)$', '$(0, 11)$'],
        correct: 3,
        explanation:
          'Distribute: $y - 5 = 2x + 6$. Add 5 to both sides: $y = 2x + 11$. The $y$-intercept is $(0, 11)$.\nCheck: at $x = 0$, $y - 5 = 6$, so $y = 11$. ✓\n"$(0, 5)$" reads the 5 in the equation as the intercept. "$(0, 1)$" subtracts 5 instead of adding it. "$(0, -1)$" treats $x + 3$ as $x - 3$.',
        hint: 'Put $x = 0$ into the equation and solve for $y$.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'You used $2(x - 3)$. The equation has $x + 3$, so at $x = 0$ the right side is $2(3) = 6$.',
          },
          1: {
            type: 'CALCULATION',
            why: 'You wrote $y = 2x + 6 - 5$. To undo $-5$ on the left, add 5 to both sides: $y = 2x + 11$.',
          },
          2: {
            type: 'CONCEPT',
            why: 'In point-slope form, 5 is the $y$-coordinate of a point at $x = -3$, not at $x = 0$.',
          },
        },
      },
      {
        id: 'q402',
        difficulty: 'MEDIUM',
        stem: 'The line shown in the $xy$-plane passes through the points $(-3, 0)$ and $(0, 2)$. Line $k$ (not shown) is perpendicular to this line and passes through the origin. Which point lies on line $k$?',
        figure: {
          file: 'linear-equations-two-variables-q402.svg',
          alt: 'A line in the xy-plane, with x from negative 5 to 4 and y from negative 3 to 5. The line rises through the marked points (negative 3, 0) and (0, 2).',
        },
        choices: ['$(2, -3)$', '$(3, -2)$', '$(2, 3)$', '$(-3, -2)$'],
        correct: 0,
        explanation:
          'The line shown has slope $\\frac{2 - 0}{0 - (-3)} = \\frac{2}{3}$. A perpendicular line has slope $-\\frac{3}{2}$, the negative reciprocal. Through the origin, line $k$ is $y = -\\frac{3}{2}x$.\nAt $x = 2$, $y = -3$, so $(2, -3)$ is on line $k$.\n"$(3, -2)$" gives slope $-\\frac{2}{3}$, negative but not the reciprocal. "$(2, 3)$" gives slope $\\frac{3}{2}$, the reciprocal without the sign change. "$(-3, -2)$" gives slope $\\frac{2}{3}$, a parallel line.',
        hint: 'A line through the origin and $(a, b)$ has slope $\\frac{b}{a}$. Which slope makes a perpendicular line?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'You changed the sign but did not flip the fraction. The slope through $(3, -2)$ is $-\\frac{2}{3}$; perpendicular needs $-\\frac{3}{2}$.',
          },
          2: {
            type: 'CONCEPT',
            why: 'You flipped the fraction but kept the sign. Perpendicular slopes multiply to $-1$, so the slope must be $-\\frac{3}{2}$.',
          },
          3: {
            type: 'CONCEPT',
            why: 'The slope through the origin and $(-3, -2)$ is $\\frac{2}{3}$, the same as the line shown. That line is parallel, not perpendicular.',
          },
        },
      },
      {
        id: 'q403',
        difficulty: 'HARD',
        stem: 'In the $xy$-plane, the graph of $6x - 4y = c$, where $c$ is a constant, has $x$-intercept $(a, 0)$ and $y$-intercept $(0, b)$. If $a - b = 15$, what is the value of $c$?',
        spr: { value: 36, display: '36' },
        explanation:
          'Set $y = 0$: $6a = c$, so $a = \\frac{c}{6}$. Set $x = 0$: $-4b = c$, so $b = -\\frac{c}{4}$.\nThen $a - b = \\frac{c}{6} + \\frac{c}{4} = \\frac{2c + 3c}{12} = \\frac{5c}{12}$. Set $\\frac{5c}{12} = 15$: $c = 36$.\nCheck: $6x - 4y = 36$ has intercepts $(6, 0)$ and $(0, -9)$, and $6 - (-9) = 15$. ✓',
        hint: 'Find each intercept in terms of $c$. Watch the sign of the $y$-intercept.',
        sprTraps: [
          {
            value: -180,
            type: 'CALCULATION',
            why: 'You took $b = \\frac{c}{4}$. Setting $x = 0$ gives $-4b = c$, so $b = -\\frac{c}{4}$.',
          },
          {
            value: 150,
            type: 'CALCULATION',
            why: 'You added the fractions by adding denominators, $\\frac{c}{10}$. With a common denominator, $\\frac{c}{6} + \\frac{c}{4} = \\frac{5c}{12}$.',
          },
        ],
      },
      {
        id: 'q404',
        difficulty: 'HARD',
        stem: 'A line in the $xy$-plane passes through the point $(-4, 1)$. Its $x$-intercept and $y$-intercept are the same nonzero number. What is the $y$-coordinate of the line’s $y$-intercept?',
        choices: ['$-5$', '$-3$', '3', '5'],
        correct: 1,
        explanation:
          'If both intercepts equal $n$, the line passes through $(n, 0)$ and $(0, n)$. Its slope is $\\frac{n - 0}{0 - n} = -1$, so it has the form $x + y = n$.\nSubstitute $(-4, 1)$: $n = -4 + 1 = -3$. The line $x + y = -3$ has intercepts $(-3, 0)$ and $(0, -3)$. ✓\n"3" is a sign slip. "5" and "$-5$" come from a line of slope 1, $y = x + 5$, whose intercepts are $(0, 5)$ and $(-5, 0)$, which are not equal.',
        hint: 'Draw a line whose intercepts are $(n, 0)$ and $(0, n)$. What must its slope be?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'You used slope 1, giving $y = x + 5$. That line crosses the $x$-axis at $-5$ but the $y$-axis at 5, so the intercepts are not equal.',
          },
          2: {
            type: 'CALCULATION',
            why: 'Substituting $(-4, 1)$ into $x + y = n$ gives $n = -4 + 1 = -3$, a negative number.',
          },
          3: {
            type: 'CONCEPT',
            why: 'You assumed a slope of 1, giving $y = x + 5$. Equal intercepts need slope $-1$; with slope 1 the intercepts are 5 and $-5$.',
          },
        },
      },
    ],
    'systems-of-linear-equations': [
      {
        id: 'q401',
        difficulty: 'EASY',
        stem: 'Lines $\\ell$ and $m$ are shown in the $xy$-plane. Line $\\ell$ passes through $(0, 3)$ and $(1, 5)$, and line $m$ passes through $(0, -1)$ and $(2, 3)$. How many solutions does the system made of the equations of lines $\\ell$ and $m$ have?',
        figure: {
          file: 'systems-of-linear-equations-q401.svg',
          alt: 'Two lines in the xy-plane, x from negative 4 to 4, y from negative 5 to 7. Line l rises through the marked points (0, 3) and (1, 5). Line m, dashed, rises through the marked points (0, negative 1) and (2, 3).',
        },
        choices: ['Zero', 'Exactly one', 'Exactly two', 'Infinitely many'],
        correct: 0,
        explanation:
          'Line $\\ell$ has slope $\\frac{5 - 3}{1 - 0} = 2$ and $y$-intercept 3: $y = 2x + 3$. Line $m$ has slope $\\frac{3 - (-1)}{2 - 0} = 2$ and $y$-intercept $-1$: $y = 2x - 1$.\nSame slope, different $y$-intercepts: the lines are parallel and never meet, so the system has zero solutions.\n"Exactly one" assumes any two lines cross. "Exactly two" is impossible for two distinct lines. "Infinitely many" needs the same line, but the intercepts differ.',
        hint: 'A solution of the system is a point on both lines. Compare the slopes.',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'Two lines cross once only when their slopes differ. Both lines here have slope 2, so they never meet.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Two different lines can meet at most once. Two solutions is never possible for a linear system.',
          },
          3: {
            type: 'CONCEPT',
            why: 'Infinitely many solutions means the two equations describe the same line. These lines have different $y$-intercepts, 3 and $-1$.',
          },
        },
      },
      {
        id: 'q402',
        difficulty: 'MEDIUM',
        stem: 'A museum sold 250 tickets on Tuesday. Student tickets cost 8 dollars each and adult tickets cost 14 dollars each, and ticket sales totaled 2,780 dollars. How many adult tickets did the museum sell on Tuesday?',
        choices: ['120', '125', '130', '160'],
        correct: 2,
        explanation:
          'Let $s$ be student tickets and $a$ adult tickets: $s + a = 250$ and $8s + 14a = 2780$.\nSubstitute $s = 250 - a$: $8(250 - a) + 14a = 2780$, so $2000 + 6a = 2780$, $6a = 780$, and $a = 130$.\nCheck: $s = 120$, and $8(120) + 14(130) = 960 + 1820 = 2780$. ✓\n"120" is the number of student tickets. "125" splits the tickets evenly. "160" divides the 720-dollar excess of an all-adult sale by 8 instead of by the 6-dollar price difference.',
        hint: 'Write one equation for the number of tickets and one for the money.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '120 is the number of student tickets. The question asks for adult tickets, $250 - 120 = 130$.',
          },
          1: {
            type: 'TRAP',
            why: 'You split 250 in half. Then sales would be $125(8) + 125(14) = 2750$ dollars, not 2,780.',
          },
          3: {
            type: 'METHOD',
            why: 'All-adult sales would be 720 dollars too high. Each swap to a student ticket lowers sales by 6 dollars, not 8, so there are 120 student tickets, not 90.',
          },
        },
      },
      {
        id: 'q403',
        difficulty: 'MEDIUM',
        stem: 'If $5x - 3y = 14$ and $2x + y = 10$, what is the value of $7x - 2y$?',
        spr: { value: 24, display: '24' },
        explanation:
          'Add the two equations: $(5x + 2x) + (-3y + y) = 14 + 10$, so $7x - 2y = 24$.\nCheck by solving: from $2x + y = 10$, $y = 10 - 2x$. Then $5x - 3(10 - 2x) = 14$, $11x = 44$, $x = 4$ and $y = 2$. So $7(4) - 2(2) = 24$. ✓',
        hint: 'Look at how $7x - 2y$ relates to the left sides of the two equations.',
        sprTraps: [
          {
            value: 4,
            type: 'MISREAD',
            why: '4 is the value of $x$. The question asks for $7x - 2y$.',
          },
          {
            value: 2,
            type: 'MISREAD',
            why: '2 is the value of $y$. The question asks for $7x - 2y$; adding the equations gives it directly.',
          },
        ],
      },
      {
        id: 'q404',
        difficulty: 'HARD',
        stem: 'If $x + 2y + 3z = 20$ and $3x + 2y + z = 12$, what is the value of $x + y + z$?',
        choices: ['4', '8', '16', '32'],
        correct: 1,
        explanation:
          'Add the two equations: $4x + 4y + 4z = 32$. Divide by 4: $x + y + z = 8$.\nYou cannot find $x$, $y$ and $z$ one by one from two equations, but you do not need to. For example, $x = 0$, $y = 4$, $z = 4$ fits both equations, and $0 + 4 + 4 = 8$.\n"32" is $4(x + y + z)$. "16" divides by 2 instead of 4. "4" subtracts the equations, which gives $z - x = 4$.',
        hint: 'Combine the equations so that $x$, $y$ and $z$ all get the same coefficient.',
        traps: {
          0: {
            type: 'METHOD',
            why: 'You subtracted the equations, which gives $-2x + 2z = 8$, or $z - x = 4$. That is not $x + y + z$; add them instead.',
          },
          2: {
            type: 'CALCULATION',
            why: 'Adding gives $4x + 4y + 4z = 32$. Each coefficient is 4, so divide by 4, not 2.',
          },
          3: {
            type: 'MISREAD',
            why: '32 is the value of $4x + 4y + 4z$. Divide by 4 to get $x + y + z$.',
          },
        },
      },
    ],
    'linear-inequalities': [
      {
        id: 'q401',
        difficulty: 'EASY',
        stem: 'Which of the following values of $x$ is NOT a solution to $2x - 9 < 5$?',
        choices: ['$-7$', '0', '6.9', '7'],
        correct: 3,
        explanation:
          'Add 9 to both sides: $2x < 14$. Divide by 2: $x < 7$. Every number less than 7 is a solution, and 7 itself is not, since $2(7) - 9 = 5$ and $5 < 5$ is false.\n"$-7$", "0" and "6.9" are all less than 7: they give $-23$, $-9$ and $4.8$, each less than 5.',
        hint: 'Solve for $x$, and pay attention to whether the inequality is strict.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'You may have picked the value that looked most extreme. $2(-7) - 9 = -23$, which is less than 5, so $-7$ is a solution.',
          },
          1: {
            type: 'MISREAD',
            why: '$2(0) - 9 = -9$, which is less than 5, so 0 is a solution. The question asks for a value that is NOT a solution.',
          },
          2: {
            type: 'CALCULATION',
            why: '$2(6.9) - 9 = 4.8$, which is less than 5, so 6.9 is a solution. Only values of 7 or more fail.',
          },
        },
      },
      {
        id: 'q402',
        difficulty: 'MEDIUM',
        stem: 'Mei scored 86, 91 and 88 on her first three tests. She wants the mean of her first four test scores to be at least 90. What is the least score she can earn on her fourth test?',
        spr: { value: 95, display: '95' },
        explanation:
          'Let $s$ be the fourth score. The mean must satisfy $\\frac{86 + 91 + 88 + s}{4} \\ge 90$.\nMultiply by 4: $265 + s \\ge 360$, so $s \\ge 95$. The least score is 95.\nCheck: $\\frac{265 + 95}{4} = \\frac{360}{4} = 90$. ✓',
        hint: 'A mean of at least 90 on four tests means the four scores must add to at least what total?',
        sprTraps: [
          {
            value: 90,
            type: 'CONCEPT',
            why: 'A 90 on the fourth test does not raise the mean to 90, because her first three scores average less than 90.',
          },
          {
            value: 360,
            type: 'MISREAD',
            why: '360 is the total the four scores must reach. Subtract the 265 points she already has.',
          },
        ],
      },
      {
        id: 'q403',
        difficulty: 'MEDIUM',
        stem: 'The shaded region in the $xy$-plane shows the solutions to a system of two linear inequalities. The solid line passes through $(0, 4)$ and $(4, 0)$, and the dashed line passes through $(0, -2)$ and $(4, 0)$. Which system of inequalities is shown?',
        figure: {
          file: 'linear-inequalities-q403.svg',
          alt: 'xy-plane, x from negative 4 to 6, y from negative 5 to 7. A solid line falls through (0, 4) and (4, 0). A dashed line rises through (0, negative 2) and (4, 0). The wedge to the left of (4, 0), below the solid line and above the dashed line, is shaded.',
        },
        choices: [
          '$y \\ge -x + 4$ and $y > \\frac{1}{2}x - 2$',
          '$y \\le -x + 4$ and $y < \\frac{1}{2}x - 2$',
          '$y \\le -x + 4$ and $y > \\frac{1}{2}x - 2$',
          '$y \\le -x + 4$ and $y \\ge \\frac{1}{2}x - 2$',
        ],
        correct: 2,
        explanation:
          'The solid line has slope $-1$ and $y$-intercept 4: $y = -x + 4$. The dashed line has slope $\\frac{0 - (-2)}{4 - 0} = \\frac{1}{2}$ and $y$-intercept $-2$: $y = \\frac{1}{2}x - 2$.\nThe shading is below the solid line, which is included, so $y \\le -x + 4$. It is above the dashed line, which is not included, so $y > \\frac{1}{2}x - 2$.\nCheck with $(0, 0)$, which is shaded: $0 \\le 4$ and $0 > -2$. ✓\n"$y \\ge -x + 4$ and $y > \\frac{1}{2}x - 2$" shades above the solid line. "$y \\le -x + 4$ and $y < \\frac{1}{2}x - 2$" shades below the dashed line. "$y \\le -x + 4$ and $y \\ge \\frac{1}{2}x - 2$" includes the dashed line.',
        hint: 'Test a shaded point such as $(0, 0)$ in each system, and remember what a dashed boundary means.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The shading is below the solid line. Test $(0, 0)$: $0 \\ge 4$ is false, so this system leaves out a shaded point.',
          },
          1: {
            type: 'CONCEPT',
            why: 'The shading is above the dashed line. Test $(0, 0)$: $0 < -2$ is false, so this system leaves out a shaded point.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A dashed boundary is not part of the solution set, so its inequality is strict: $>$, not $\\ge$.',
          },
        },
      },
      {
        id: 'q404',
        difficulty: 'HARD',
        stem: 'Ava is buying pens that cost 1.25 dollars each and notebooks that cost 3.50 dollars each. She can spend at most 40 dollars, and she must buy at least as many pens as notebooks. What is the greatest number of notebooks she can buy?',
        choices: ['8', '9', '11', '16'],
        correct: 0,
        explanation:
          'Let $p$ be pens and $n$ notebooks: $1.25p + 3.50n \\le 40$ and $p \\ge n$.\nTo allow the most notebooks, buy as few pens as allowed, $p = n$: $1.25n + 3.50n \\le 40$, so $4.75n \\le 40$ and $n \\le 8.42...$. The number of notebooks is a whole number, so $n = 8$.\nCheck: 8 pens and 8 notebooks cost $10 + 28 = 38$ dollars. With 9 notebooks she needs at least 9 pens: $11.25 + 31.50 = 42.75$ dollars, too much.\n"9" rounds 8.42 up. "11" ignores the pens. "16" is the total number of items, not notebooks.',
        hint: 'For each notebook she buys, she must also buy at least one pen. What does each notebook really cost her?',
        traps: {
          1: {
            type: 'CALCULATION',
            why: 'You rounded 8.42 up. Nine notebooks and nine pens cost 42.75 dollars, more than 40, so round down.',
          },
          2: {
            type: 'MISREAD',
            why: 'You divided 40 by 3.50 and ignored the pens. She must buy at least as many pens as notebooks, which uses up money too.',
          },
          3: {
            type: 'MISREAD',
            why: '16 counts the 8 pens and the 8 notebooks together. The question asks only for the number of notebooks.',
          },
        },
      },
    ],
  },
};
