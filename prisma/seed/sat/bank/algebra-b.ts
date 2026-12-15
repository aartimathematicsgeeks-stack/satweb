import type { SatBank } from '../types';

/** Extra algebra items (part b). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'algebra',
  items: {
    'linear-equations-one-variable': [
      {
        id: 'q201',
        difficulty: 'EASY',
        stem: 'What value of $x$ satisfies $2(x - 4) + 3 = 15$?',
        choices: ['10', '8', '13', '6'],
        correct: 0,
        explanation:
          'Distribute: $2x - 8 + 3 = 15$, so $2x - 5 = 15$. Add 5: $2x = 20$. Divide by 2: $x = 10$. Check: $2(6) + 3 = 15$. ✓\n"8" multiplies only $x$ by 2 ($2x - 4 + 3 = 15$). "13" moves the $+3$ to the right side as $+3$ instead of $-3$. "6" is the value of $x - 4$.',
        hint: 'Distribute the 2 to both terms in the parentheses, then combine the constants.',
        traps: {
          1: {
            type: 'CALCULATION',
            why: 'You multiplied only $x$ by 2. The 2 multiplies the $-4$ as well: $2(x - 4) = 2x - 8$.',
          },
          2: {
            type: 'CALCULATION',
            why: 'You added 3 to the right side instead of subtracting it, getting $2x - 8 = 18$. Undo $+3$ by subtracting 3.',
          },
          3: {
            type: 'MISREAD',
            why: '6 is the value of $x - 4$. Add 4 to get $x$.',
          },
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        stem: 'Sam’s age is 4 years more than twice his sister’s age. Sam is 22 years old. How old, in years, is his sister?',
        spr: { value: 9, display: '9' },
        explanation:
          'Let $s$ be the sister’s age: $2s + 4 = 22$. Subtract 4: $2s = 18$. Divide by 2: $s = 9$.\nCheck: $2(9) + 4 = 22$. ✓',
        hint: '"4 more than twice" means double first, then add 4. Undo those steps in reverse order.',
        sprTraps: [
          {
            value: 13,
            type: 'CALCULATION',
            why: 'You added 4 to 22 before halving. Sam is 4 years more than twice her age, so subtract 4 first.',
          },
          {
            value: 11,
            type: 'METHOD',
            why: 'Halving 22 ignores the extra 4 years. Subtract 4, then divide by 2.',
          },
        ],
      },
      {
        id: 'q203',
        difficulty: 'MEDIUM',
        stem: 'If $4x - 7 = 2x + 9$, what is the value of $3x$?',
        choices: ['8', '3', '24', '48'],
        correct: 2,
        explanation:
          'Subtract $2x$: $2x - 7 = 9$. Add 7: $2x = 16$, so $x = 8$ and $3x = 24$.\n"8" is $x$, not $3x$. "3" comes from subtracting 7 instead of adding it ($2x = 2$, so $x = 1$). "48" multiplies $2x = 16$ by 3, which gives $6x$, not $3x$.',
        hint: 'Find $x$ first, then multiply by 3.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '8 is the value of $x$. The question asks for $3x$.',
          },
          1: {
            type: 'CALCULATION',
            why: 'You wrote $2x = 9 - 7$. To undo $-7$, add 7: $2x = 16$.',
          },
          3: {
            type: 'CALCULATION',
            why: 'You multiplied $2x = 16$ by 3, which gives $6x = 48$. Divide by 2 first to get $x$, then multiply by 3.',
          },
        },
      },
      {
        id: 'q204',
        difficulty: 'MEDIUM',
        stem: 'A tank already contains some water when a pump starts filling it at a constant rate. The graph shows the volume $V$, in liters, of water in the tank $t$ minutes after the pump starts, for the first 4 minutes. If the pump continues at the same rate, after how many minutes will the tank contain 500 liters?',
        figure: {
          file: 'linear-equations-one-variable-q204.svg',
          alt: 'Line graph titled Water Tank. Horizontal axis: time in minutes, 0 to 6. Vertical axis: volume in liters, 0 to 300. A line segment runs from the marked point (0, 100) to the marked point (4, 260).',
        },
        choices: ['6', '12.5', '10', '15'],
        correct: 2,
        explanation:
          'The starting volume is 100 liters, and the rate is $\\frac{260 - 100}{4} = 40$ liters per minute, so $V = 100 + 40t$.\nSet $100 + 40t = 500$: $40t = 400$, $t = 10$ minutes.\n"6" is the time needed after the 4-minute mark, $(500 - 260) \\div 40$. "12.5" ignores the 100 liters already in the tank. "15" adds the starting volume instead of subtracting it.',
        hint: 'Find the starting amount and the rate from the graph, then write an equation for 500 liters.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '6 minutes is how long it takes after the 4-minute mark. The question asks for the time since the pump started.',
          },
          1: {
            type: 'METHOD',
            why: 'Dividing 500 by 40 assumes the tank started empty. It already held 100 liters.',
          },
          3: {
            type: 'CALCULATION',
            why: 'You computed $(500 + 100) \\div 40$. The 100 liters is already in the tank, so only 400 more are needed.',
          },
        },
      },
      {
        id: 'q205',
        difficulty: 'MEDIUM',
        stem: 'What is the solution to the equation $0.2(x + 15) = 0.5x - 1.2$?',
        spr: { value: 14, display: '14' },
        explanation:
          'Distribute: $0.2x + 3 = 0.5x - 1.2$. Subtract $0.2x$ and add 1.2: $4.2 = 0.3x$. Divide: $x = 14$.\nCheck: $0.2(29) = 5.8$ and $0.5(14) - 1.2 = 5.8$. ✓\n(You can also multiply everything by 10 first: $2(x + 15) = 5x - 12$.)',
        hint: 'Distribute 0.2 to both terms, or multiply every term by 10 to clear the decimals.',
        sprTraps: [
          {
            value: 54,
            type: 'CALCULATION',
            why: 'You multiplied only $x$ by 0.2 and kept the 15. The 0.2 multiplies the 15 too, giving 3.',
          },
          {
            value: 6,
            type: 'CALCULATION',
            why: 'You moved $-1.2$ without changing its sign, getting $0.3x = 3 - 1.2$. Adding 1.2 to both sides gives $0.3x = 4.2$.',
          },
        ],
      },
      {
        id: 'q206',
        difficulty: 'MEDIUM',
        stem: 'When a number is tripled and then decreased by 8, the result is equal to the number increased by 14. What is the number?',
        choices: ['11', '3', '22', '19'],
        correct: 0,
        explanation:
          'Let $n$ be the number: $3n - 8 = n + 14$. Subtract $n$: $2n - 8 = 14$. Add 8: $2n = 22$, so $n = 11$. Check: $33 - 8 = 25 = 11 + 14$. ✓\n"22" is $2n$. "3" comes from $2n = 14 - 8$. "19" decreases the number by 8 before tripling, $3(n - 8)$.',
        hint: 'Translate the words in order: "tripled" happens first, then "decreased by 8".',
        traps: {
          1: {
            type: 'CALCULATION',
            why: 'You subtracted 8 from 14 instead of adding. From $2n - 8 = 14$, add 8 to both sides.',
          },
          2: {
            type: 'MISREAD',
            why: '22 is $2n$. Divide by 2 to get the number.',
          },
          3: {
            type: 'CONCEPT',
            why: 'You wrote $3(n - 8)$, which decreases before tripling. The number is tripled first: $3n - 8$.',
          },
        },
      },
      {
        id: 'q207',
        difficulty: 'MEDIUM',
        stem: 'In the equation $7x + 2(x - c) = 9x + 10$, $c$ is a constant. For what value of $c$ does the equation have infinitely many solutions?',
        choices: ['5', '$-10$', '$-5$', '10'],
        correct: 2,
        explanation:
          'Simplify the left side: $7x + 2x - 2c = 9x - 2c$. The equation is $9x - 2c = 9x + 10$. The $x$-terms match, so it is true for all $x$ exactly when $-2c = 10$, that is $c = -5$.\nFor any other $c$, the equation has no solution.\n"5" has a sign slip. "$-10$" forgets to multiply $c$ by 2. "10" makes both slips.',
        hint: 'Combine like terms on the left. What must the constants be for the two sides to be identical?',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'With $c = 5$ the left side is $9x - 10$, not $9x + 10$. Solve $-2c = 10$ carefully.',
          },
          1: {
            type: 'CALCULATION',
            why: 'You treated the constant as $-c$ instead of $-2c$. The 2 multiplies the $c$ inside the parentheses.',
          },
          3: {
            type: 'CALCULATION',
            why: 'Two slips: the constant is $-2c$, not $-c$, and it must equal $+10$, so $c$ is negative.',
          },
        },
      },
      {
        id: 'q208',
        difficulty: 'HARD',
        stem: 'A phone plan costs 25 dollars per month, which includes 200 text messages. Each text message beyond 200 costs 0.05 dollar. In one month, the bill was 38.50 dollars. How many text messages were sent that month?',
        choices: ['270', '770', '70', '470'],
        correct: 3,
        explanation:
          'Let $t$ be the total number of texts. Only $t - 200$ are charged: $25 + 0.05(t - 200) = 38.50$.\nSubtract 25: $0.05(t - 200) = 13.50$. Divide by 0.05: $t - 200 = 270$. So $t = 470$.\n"270" is the number of extra texts, not the total. "770" ignores the 25-dollar base and the 200 free texts. "70" subtracts 200 instead of adding it.',
        hint: 'The 0.05 dollar applies only to texts over 200. Write an expression for the number of extra texts.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '270 is the number of texts beyond the 200 included ones. Add the 200 to get the total.',
          },
          1: {
            type: 'METHOD',
            why: 'Dividing 38.50 by 0.05 charges every text and ignores the 25-dollar monthly fee.',
          },
          2: {
            type: 'CALCULATION',
            why: 'From $t - 200 = 270$ you subtracted 200. Undo $-200$ by adding 200.',
          },
        },
      },
      {
        id: 'q209',
        difficulty: 'HARD',
        stem: 'The mean of Ana’s first $n$ test scores is 82. After she scores 97 on her next test, the mean of all her test scores rises to 85. How many tests has Ana taken in all, including the 97?',
        spr: { value: 5, display: '5' },
        explanation:
          'The first $n$ scores add up to $82n$. After the 97, there are $n + 1$ scores with sum $82n + 97$ and mean 85:\n$82n + 97 = 85(n + 1) = 85n + 85$. Subtract $82n$ and 85: $12 = 3n$, so $n = 4$.\nShe has taken $n + 1 = 5$ tests. Check: $\\frac{4(82) + 97}{5} = \\frac{425}{5} = 85$. ✓',
        hint: 'Work with totals, not means: total = mean × number of tests.',
        sprTraps: [
          {
            value: 4,
            type: 'MISREAD',
            why: '4 is $n$, the number of tests before the 97. The question asks for the total, including the new test.',
          },
        ],
      },
    ],
    'linear-functions': [
      {
        id: 'q201',
        difficulty: 'EASY',
        stem: 'The function $f$ is defined by $f(x) = -2x + 9$. For what value of $x$ does $f(x) = 1$?',
        choices: ['7', '$-4$', '4', '5'],
        correct: 2,
        explanation:
          'Set $-2x + 9 = 1$. Subtract 9: $-2x = -8$. Divide by $-2$: $x = 4$. Check: $f(4) = -8 + 9 = 1$. ✓\n"7" is $f(1)$, the output when the input is 1. "$-4$" loses the sign when dividing. "5" adds 1 to 9 instead of subtracting.',
        hint: '$f(x) = 1$ tells you the output. You are looking for the input.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '7 is $f(1)$, which uses 1 as the input. Here 1 is the output, so solve $-2x + 9 = 1$.',
          },
          1: {
            type: 'CALCULATION',
            why: 'From $-2x = -8$, dividing by $-2$ gives a positive 4.',
          },
          3: {
            type: 'CALCULATION',
            why: 'You computed $(9 + 1) \\div 2$. Subtract 9 from both sides: $-2x = 1 - 9 = -8$.',
          },
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        stem: 'The graph of a linear function is shown in the $xy$-plane. What is the slope of the graph?',
        figure: {
          file: 'linear-functions-q202.svg',
          alt: 'A line in the xy-plane, with x from negative 5 to 5 and y from negative 3 to 6. The line falls from left to right through the marked points (negative 3, 4) and (3, 0).',
        },
        choices: ['$-\\frac{3}{2}$', '$\\frac{2}{3}$', '$-\\frac{2}{3}$', '2'],
        correct: 2,
        explanation:
          'Slope $= \\frac{0 - 4}{3 - (-3)} = \\frac{-4}{6} = -\\frac{2}{3}$. The line falls from left to right, so the slope is negative.\n"$-\\frac{3}{2}$" divides run by rise. "$\\frac{2}{3}$" loses the sign. "2" is the $y$-intercept.',
        hint: 'Use the two marked points: change in $y$ divided by change in $x$.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'You put the change in $x$ on top. Slope is rise over run: $\\frac{-4}{6}$.',
          },
          1: {
            type: 'CONCEPT',
            why: 'The line goes down as you move right, so its slope must be negative.',
          },
          3: {
            type: 'MISREAD',
            why: '2 is where the line crosses the $y$-axis. The slope is the rate at which $y$ changes.',
          },
        },
      },
      {
        id: 'q203',
        difficulty: 'MEDIUM',
        stem: 'The function $C(m) = 0.18m + 29$ gives the cost, in dollars, of renting a moving truck for one day and driving it $m$ miles. What is the best interpretation of the statement $C(100) = 47$?',
        choices: [
          'The cost increases by 47 dollars for every 100 miles driven.',
          'For 100 dollars, the truck can be driven 47 miles in one day.',
          'Renting the truck for one day and driving it 100 miles costs 47 dollars in total.',
          'Each mile driven costs 47 dollars for the first 100 miles.',
        ],
        correct: 2,
        explanation:
          'In $C(100) = 47$, the input $m = 100$ is miles and the output is total cost in dollars: $0.18(100) + 29 = 47$. Driving 100 miles in one day costs 47 dollars.\n"The cost increases by 47 dollars for every 100 miles" confuses a total with a rate; 100 miles adds only 18 dollars. "For 100 dollars…47 miles" swaps input and output. "Each mile…costs 47 dollars" misreads the output as a per-mile rate.',
        hint: 'In function notation, the number in parentheses is the input. What does each quantity measure?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '47 is a total cost, including the 29-dollar base fee. Driving 100 more miles adds only $0.18 \\times 100 = 18$ dollars.',
          },
          1: {
            type: 'MISREAD',
            why: 'This swaps input and output. The input 100 is miles and the output 47 is dollars.',
          },
          3: {
            type: 'CONCEPT',
            why: 'The per-mile cost is 0.18 dollar. 47 dollars is the total cost of the whole 100-mile day.',
          },
        },
      },
      {
        id: 'q204',
        difficulty: 'MEDIUM',
        stem: 'The graph shows the battery charge $B$, as a percent of full charge, of a phone $t$ hours after it is unplugged. The charge decreases at a constant rate. Which function models $B$ for the times shown?',
        figure: {
          file: 'linear-functions-q204.svg',
          alt: 'Line graph titled Phone Battery. Horizontal axis: time in use in hours, 0 to 12. Vertical axis: battery charge in percent, 0 to 100. A line falls from the marked point (0, 92) through the marked point (5, 62) to (10, 32).',
        },
        choices: ['$B(t) = 92 - 6t$', '$B(t) = 92 - 30t$', '$B(t) = 62 - 6t$', '$B(t) = 92 + 6t$'],
        correct: 0,
        explanation:
          'At $t = 0$ the charge is 92 percent. From $t = 0$ to $t = 5$ it falls by 30 points, so the rate is $\\frac{-30}{5} = -6$ percent per hour: $B(t) = 92 - 6t$. Check: $B(5) = 62$. ✓\n"$92 - 30t$" uses the 5-hour drop as an hourly rate. "$62 - 6t$" starts at the wrong point. "$92 + 6t$" has the charge increasing.',
        hint: 'Read the starting charge at $t = 0$, then find the change per hour.',
        traps: {
          1: {
            type: 'CALCULATION',
            why: 'The charge drops 30 points over 5 hours, not 1 hour. Divide by 5 for the hourly rate.',
          },
          2: {
            type: 'MISREAD',
            why: '62 is the charge after 5 hours. The constant term should be the charge at $t = 0$.',
          },
          3: {
            type: 'CONCEPT',
            why: 'The graph falls, so the battery loses charge over time. The rate must be negative.',
          },
        },
      },
      {
        id: 'q205',
        difficulty: 'MEDIUM',
        stem: 'The graph of the linear function $g$ has a slope of 4.5, and $g(3) = 14$. What is the value of $g(-1)$?',
        spr: { value: -4, display: '-4' },
        explanation:
          'Going from $x = 3$ to $x = -1$ is a change of $-4$ in $x$, so $g$ changes by $4.5 \\times (-4) = -18$.\n$g(-1) = 14 - 18 = -4$.\n(Or: $14 = 4.5(3) + b$ gives $b = 0.5$, and $g(-1) = -4.5 + 0.5 = -4$.)',
        hint: 'How far is $-1$ from 3? Multiply that change in $x$ by the slope.',
        sprTraps: [
          {
            value: 32,
            type: 'CALCULATION',
            why: 'You moved in the wrong direction. $-1$ is to the left of 3, so with a positive slope the output goes down.',
          },
          {
            value: 9.5,
            type: 'METHOD',
            why: 'You changed $g$ by only one slope step. The input changes by 4 units, so the output changes by $4 \\times 4.5$.',
          },
        ],
      },
      {
        id: 'q206',
        difficulty: 'MEDIUM',
        stem: 'The function $f$ is defined by $f(x) = 3x - 4$. The function $g$ is defined by $g(x) = f(2x + 1)$. Which equation defines $g$?',
        choices: ['$g(x) = 6x - 3$', '$g(x) = 6x - 7$', '$g(x) = 6x - 1$', '$g(x) = 5x - 3$'],
        correct: 2,
        explanation:
          'Replace $x$ in $f$ with $2x + 1$: $g(x) = 3(2x + 1) - 4 = 6x + 3 - 4 = 6x - 1$. Check with $x = 1$: $f(3) = 5$ and $6(1) - 1 = 5$. ✓\n"$6x - 3$" does not multiply the 1 by 3. "$6x - 7$" computes $2f(x) + 1$ instead. "$5x - 3$" adds the two expressions.',
        hint: 'Put the whole expression $2x + 1$ in parentheses wherever $x$ appears in $f$.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'You multiplied only $2x$ by 3. The 3 multiplies the whole input: $3(2x + 1) = 6x + 3$.',
          },
          1: {
            type: 'METHOD',
            why: 'This is $2f(x) + 1$, which puts $f$ inside the other expression. $f(2x + 1)$ puts $2x + 1$ inside $f$.',
          },
          3: {
            type: 'CONCEPT',
            why: 'You added $3x - 4$ and $2x + 1$. Function notation means substitute, not add.',
          },
        },
      },
      {
        id: 'q207',
        difficulty: 'HARD',
        stem: 'At a print shop, the total cost of an order of T-shirts is a linear function of the number of shirts. An order of 20 shirts costs 230 dollars, and an order of 50 shirts costs 470 dollars. A second shop charges 10 dollars per shirt with no other fees. For what number of shirts do the two shops charge the same total?',
        choices: ['35', '7', '47', '23'],
        correct: 0,
        explanation:
          'First shop: rate $= \\frac{470 - 230}{50 - 20} = \\frac{240}{30} = 8$ dollars per shirt. Fixed fee: $230 - 8(20) = 70$. So the cost is $8n + 70$.\nSet equal to the second shop: $8n + 70 = 10n$, so $70 = 2n$ and $n = 35$. Check: $8(35) + 70 = 350 = 10(35)$. ✓\n"7" divides the 70-dollar fee by 10 instead of by the 2-dollar difference in rates. "47" and "23" divide one of the given totals by 10.',
        hint: 'Find the first shop’s per-shirt rate and fixed fee, then set the two cost expressions equal.',
        traps: {
          1: {
            type: 'METHOD',
            why: 'You divided the 70-dollar fee by 10. The second shop gains on the first by only $10 - 8 = 2$ dollars per shirt.',
          },
          2: {
            type: 'METHOD',
            why: '470 ÷ 10 compares one order total with the other shop’s price. You need the shirt count where the two costs match.',
          },
          3: {
            type: 'METHOD',
            why: '230 ÷ 10 uses one data point and ignores the first shop’s fee and rate. Build the first shop’s cost function first.',
          },
        },
      },
      {
        id: 'q208',
        difficulty: 'HARD',
        stem: 'The graph of the linear function $f$ is shown in the $xy$-plane, passing through the points $(-2, 5)$ and $(4, -4)$. What is the $x$-coordinate of the $x$-intercept of the graph of $f$?',
        figure: {
          file: 'linear-functions-q208.svg',
          alt: 'A line in the xy-plane, with x from negative 5 to 6 and y from negative 6 to 7. The line falls through the marked points (negative 2, 5) and (4, negative 4) and crosses the x-axis between x = 1 and x = 2.',
        },
        spr: { value: 1.3333, tolerance: 0.001, display: '4/3' },
        explanation:
          'Slope: $\\frac{-4 - 5}{4 - (-2)} = \\frac{-9}{6} = -\\frac{3}{2}$. Using $(-2, 5)$: $5 = -\\frac{3}{2}(-2) + b = 3 + b$, so $b = 2$ and $f(x) = -\\frac{3}{2}x + 2$.\nSet $f(x) = 0$: $\\frac{3}{2}x = 2$, so $x = \\frac{4}{3}$ (accept 4/3, 1.333 or 1.334).',
        hint: 'The intercept is not on a grid line, so build the equation from the two marked points and set $f(x) = 0$.',
        sprTraps: [
          {
            value: 2,
            type: 'MISREAD',
            why: '2 is the $y$-intercept, where $x = 0$. The $x$-intercept is where $f(x) = 0$.',
          },
          {
            value: -1.3333,
            type: 'CALCULATION',
            why: 'A sign slipped while solving $-\\frac{3}{2}x + 2 = 0$. The graph crosses the $x$-axis to the right of the origin.',
          },
        ],
      },
      {
        id: 'q209',
        difficulty: 'HARD',
        stem: 'The function $f$ is defined by $f(x) = ax + b$, where $a$ and $b$ are constants and $a > 0$. If $f(f(x)) = 9x - 8$ for all values of $x$, what is the value of $f(2)$?',
        choices: ['6', '$-2$', '10', '4'],
        correct: 3,
        explanation:
          '$f(f(x)) = a(ax + b) + b = a^2x + ab + b$. Match with $9x - 8$: $a^2 = 9$, and since $a > 0$, $a = 3$. Then $3b + b = -8$, so $b = -2$.\n$f(x) = 3x - 2$ and $f(2) = 4$. Check: $f(f(x)) = 3(3x - 2) - 2 = 9x - 8$. ✓\n"$-2$" uses $a = -3$ (then $b = 4$), which the condition $a > 0$ rules out. "10" is $f(f(2))$. "6" ignores $b$.',
        hint: 'Write $f(f(x))$ by putting $ax + b$ into $f$, then match coefficients with $9x - 8$.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'You found $a = 3$ but left out $b$. Matching constants gives $ab + b = -8$, so $b = -2$.',
          },
          1: {
            type: 'MISREAD',
            why: 'This comes from $a = -3$ and $b = 4$. That satisfies $f(f(x)) = 9x - 8$, but the problem says $a > 0$.',
          },
          2: {
            type: 'MISREAD',
            why: '10 is $f(f(2)) = 9(2) - 8$. The question asks for $f(2)$.',
          },
        },
      },
    ],
    'linear-equations-two-variables': [
      {
        id: 'q201',
        difficulty: 'EASY',
        stem: 'Which point lies on the graph of $2x - 5y = 10$ in the $xy$-plane?',
        choices: ['$(5, 0)$', '$(0, 2)$', '$(2, 5)$', '$(-5, 0)$'],
        correct: 0,
        explanation:
          'Substitute each point. $(5, 0)$: $2(5) - 5(0) = 10$. ✓\n"$(0, 2)$" gives $-10$, a sign slip (the $y$-intercept is $(0, -2)$). "$(2, 5)$" uses the coefficients as coordinates and gives $-21$. "$(-5, 0)$" gives $-10$.',
        hint: 'Plug each point into the equation and see which one makes it true.',
        traps: {
          1: {
            type: 'CALCULATION',
            why: '$2(0) - 5(2) = -10$, not 10. With $x = 0$, $-5y = 10$ gives $y = -2$.',
          },
          2: {
            type: 'TRAP',
            why: 'The numbers 2 and 5 appear in the equation, but $2(2) - 5(5) = -21$. Coefficients are not coordinates.',
          },
          3: {
            type: 'CALCULATION',
            why: '$2(-5) = -10$, not 10. The $x$-intercept is at positive 5.',
          },
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        stem: 'What is the slope of the graph of $3x - 4y = 7$ in the $xy$-plane?',
        spr: { value: 0.75, tolerance: 0.001, display: '3/4' },
        explanation:
          'Solve for $y$: $-4y = -3x + 7$, so $y = \\frac{3}{4}x - \\frac{7}{4}$. The slope is $\\frac{3}{4}$ (or 0.75).\nShortcut: the slope of $Ax + By = C$ is $-\\frac{A}{B} = -\\frac{3}{-4} = \\frac{3}{4}$.',
        hint: 'Rewrite the equation in the form $y = mx + b$.',
        sprTraps: [
          {
            value: -0.75,
            type: 'CALCULATION',
            why: 'A sign slipped when dividing by $-4$. Both $-3x$ and $-4$ are negative, so the slope is positive.',
          },
          {
            value: 1.3333,
            type: 'CALCULATION',
            why: 'You divided the $y$-coefficient by the $x$-coefficient. The slope is $-\\frac{A}{B}$, which is $\\frac{3}{4}$ here.',
          },
        ],
      },
      {
        id: 'q203',
        difficulty: 'MEDIUM',
        stem: 'Priya works at a bookstore and a library, and each job pays a different fixed hourly wage. The graph shows the combinations of $x$ hours at the bookstore and $y$ hours at the library for which she earns exactly 360 dollars. Which equation represents this relationship?',
        figure: {
          file: 'linear-equations-two-variables-q203.svg',
          alt: 'Graph with hours at bookstore on the horizontal axis, 0 to 32, and hours at library on the vertical axis, 0 to 36. A line segment runs from the marked point (0, 30) to the marked point (24, 0).',
        },
        choices: [
          '$24x + 30y = 360$',
          '$12x + 15y = 360$',
          '$15x + 12y = 360$',
          '$30x + 24y = 360$',
        ],
        correct: 2,
        explanation:
          'The point $(24, 0)$ means 24 bookstore hours earn 360 dollars, so the bookstore pays $\\frac{360}{24} = 15$ dollars per hour. The point $(0, 30)$ gives the library wage: $\\frac{360}{30} = 12$ dollars per hour. So $15x + 12y = 360$.\n"$24x + 30y = 360$" uses the intercepts as wages. "$12x + 15y = 360$" swaps the two wages. "$30x + 24y = 360$" swaps the intercepts and uses them as wages.',
        hint: 'At each intercept, all 360 dollars come from one job. Use that to find each hourly wage.',
        traps: {
          0: {
            type: 'METHOD',
            why: 'The intercepts are numbers of hours, not wages. Divide 360 by each intercept to get the pay per hour.',
          },
          1: {
            type: 'MISREAD',
            why: 'This swaps the wages. With $12x$, 24 bookstore hours would earn only 288 dollars.',
          },
          3: {
            type: 'METHOD',
            why: 'This puts the intercepts in front of the wrong variables and treats hours as wages. Check $(24, 0)$: $720 \\ne 360$.',
          },
        },
      },
      {
        id: 'q204',
        difficulty: 'MEDIUM',
        stem: 'A line in the $xy$-plane passes through the points $(-2, 3)$ and $(4, 6)$. Which equation defines the line?',
        choices: ['$x - 2y = -8$', '$2x - y = -7$', '$x + 2y = 4$', '$x - 2y = 8$'],
        correct: 0,
        explanation:
          'Slope: $\\frac{6 - 3}{4 - (-2)} = \\frac{3}{6} = \\frac{1}{2}$. Then $y = \\frac{1}{2}x + b$ with $3 = -1 + b$, so $b = 4$ and $y = \\frac{1}{2}x + 4$. Multiply by 2: $2y = x + 8$, so $x - 2y = -8$. Check both points: $-2 - 6 = -8$ ✓ and $4 - 12 = -8$ ✓.\n"$2x - y = -7$" has slope 2 (run over rise). "$x + 2y = 4$" has slope $-\\frac{1}{2}$. "$x - 2y = 8$" has the right slope but the wrong sign on the constant.',
        hint: 'You can test the two given points in each equation. The right equation works for both.',
        traps: {
          1: {
            type: 'CALCULATION',
            why: 'This has slope 2, which inverts $\\frac{1}{2}$. It contains $(-2, 3)$ but not $(4, 6)$: $8 - 6 = 2$.',
          },
          2: {
            type: 'CALCULATION',
            why: 'This has slope $-\\frac{1}{2}$, but $y$ increases as $x$ increases. It misses $(4, 6)$: $4 + 12 = 16$.',
          },
          3: {
            type: 'CALCULATION',
            why: 'The slope is right, but the constant has the wrong sign. Check $(-2, 3)$: $-2 - 6 = -8$, not 8.',
          },
        },
      },
      {
        id: 'q205',
        difficulty: 'MEDIUM',
        stem: 'The point $(a, a + 3)$ lies on the graph of $4x - y = 9$ in the $xy$-plane. What is the value of $a$?',
        choices: ['2', '7', '4', '3'],
        correct: 2,
        explanation:
          'Substitute $x = a$ and $y = a + 3$: $4a - (a + 3) = 9$. Then $3a - 3 = 9$, $3a = 12$, $a = 4$. Check: the point is $(4, 7)$ and $16 - 7 = 9$. ✓\n"7" is the $y$-coordinate, $a + 3$. "2" comes from $4a - a + 3 = 9$, which forgets to distribute the minus sign. "3" is the 3 from $a + 3$, not a solution.',
        hint: 'Substitute both coordinates. Keep $a + 3$ in parentheses because it is being subtracted.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'You wrote $4a - a + 3$. The minus sign applies to all of $(a + 3)$, giving $-a - 3$.',
          },
          1: {
            type: 'MISREAD',
            why: '7 is the $y$-coordinate of the point, $a + 3$. The question asks for $a$.',
          },
          3: {
            type: 'TRAP',
            why: 'With $a = 3$ the point is $(3, 6)$, and $12 - 6 = 6$, not 9.',
          },
        },
      },
      {
        id: 'q206',
        difficulty: 'MEDIUM',
        stem: 'In the $xy$-plane, line $\\ell$ has equation $3x + 2y = 18$. Line $m$ is perpendicular to line $\\ell$ and passes through the $x$-intercept of line $\\ell$. What is the $y$-coordinate of the $y$-intercept of line $m$?',
        spr: { value: -4, display: '-4' },
        explanation:
          'The $x$-intercept of $\\ell$: set $y = 0$, $3x = 18$, so $(6, 0)$.\nThe slope of $\\ell$ is $-\\frac{3}{2}$, so the slope of $m$ is $\\frac{2}{3}$.\nLine $m$: $y = \\frac{2}{3}(x - 6) = \\frac{2}{3}x - 4$. The $y$-intercept is $-4$.',
        hint: 'Find the point first, then the perpendicular slope (negative reciprocal), then the intercept.',
        sprTraps: [
          {
            value: 4,
            type: 'CALCULATION',
            why: 'A sign slipped: $\\frac{2}{3}(0 - 6) = -4$. Line $m$ rises to the right through $(6, 0)$, so it crosses the $y$-axis below 0.',
          },
          {
            value: 9,
            type: 'CONCEPT',
            why: 'You used the slope of $\\ell$ itself, $-\\frac{3}{2}$, which gives line $\\ell$ again. A perpendicular line needs the negative reciprocal.',
          },
        ],
      },
      {
        id: 'q207',
        difficulty: 'MEDIUM',
        stem: 'The line shown in the $xy$-plane passes through the points $(-3, 5)$ and $(3, 1)$. Which equation defines the line?',
        figure: {
          file: 'linear-equations-two-variables-q207.svg',
          alt: 'A line in the xy-plane, with x from negative 5 to 6 and y from negative 3 to 7. The line falls from left to right through the marked points (negative 3, 5) and (3, 1).',
        },
        choices: ['$3x + 2y = 9$', '$2x - 3y = -9$', '$2x + 3y = 9$', '$2x + 3y = 3$'],
        correct: 2,
        explanation:
          'Slope: $\\frac{1 - 5}{3 - (-3)} = -\\frac{4}{6} = -\\frac{2}{3}$. Through $(3, 1)$: $y = -\\frac{2}{3}x + 3$. Multiply by 3: $3y = -2x + 9$, so $2x + 3y = 9$. Check: $-6 + 15 = 9$ ✓ and $6 + 3 = 9$ ✓.\n"$3x + 2y = 9$" has slope $-\\frac{3}{2}$. "$2x - 3y = -9$" has slope $+\\frac{2}{3}$. "$2x + 3y = 3$" has the right slope but misses both points.',
        hint: 'Check both marked points in each equation.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'This has slope $-\\frac{3}{2}$. Test $(3, 1)$: $9 + 2 = 11$, not 9.',
          },
          1: {
            type: 'CONCEPT',
            why: 'This line rises (slope $\\frac{2}{3}$), but the graph falls. Test $(3, 1)$: $6 - 3 = 3$, not $-9$.',
          },
          3: {
            type: 'CALCULATION',
            why: 'The slope is right, but the constant is off. $(3, 1)$ gives $2(3) + 3(1) = 9$, so the constant must be 9.',
          },
        },
      },
      {
        id: 'q208',
        difficulty: 'HARD',
        stem: 'In the $xy$-plane, line $k$ passes through the point $(1, 4)$ and is parallel to the graph of $2x + 5y = 7$. What is the $x$-coordinate of the $x$-intercept of line $k$?',
        choices: ['2.6', '3.5', '11', '4.4'],
        correct: 2,
        explanation:
          'The slope of $2x + 5y = 7$ is $-\\frac{2}{5}$, so line $k$ is $y - 4 = -\\frac{2}{5}(x - 1)$.\nSet $y = 0$: $-4 = -\\frac{2}{5}(x - 1)$, so $x - 1 = 10$ and $x = 11$. Check: $k$ is $2x + 5y = 22$, and $(11, 0)$ gives $22$. ✓\n"2.6" uses the slope $-\\frac{5}{2}$. "3.5" is the $x$-intercept of the given line, $2x + 5y = 7$, not of $k$. "4.4" is the $y$-intercept of $k$.',
        hint: 'Parallel means same slope. Write line $k$ in point-slope form, then set $y = 0$.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'You used the slope $-\\frac{5}{2}$. The slope of $Ax + By = C$ is $-\\frac{A}{B} = -\\frac{2}{5}$.',
          },
          1: {
            type: 'MISREAD',
            why: '3.5 is the $x$-intercept of $2x + 5y = 7$. Line $k$ is parallel to it but shifted, so it has a different intercept.',
          },
          3: {
            type: 'MISREAD',
            why: '4.4 is where line $k$ crosses the $y$-axis. The question asks for the $x$-intercept, where $y = 0$.',
          },
        },
      },
      {
        id: 'q209',
        difficulty: 'HARD',
        stem: 'At a school play, adult tickets and child tickets each have a fixed price. The graph shows combinations of $x$ adult tickets and $y$ child tickets that bring in exactly 720 dollars, for $0 \\le x \\le 36$. Two points on the line are marked. If only adult tickets were sold, how many would need to be sold to bring in exactly 720 dollars?',
        figure: {
          file: 'linear-equations-two-variables-q209.svg',
          alt: 'Graph titled Ticket Combinations for 720 Dollars. Horizontal axis: adult tickets, 0 to 36. Vertical axis: child tickets, 0 to 90. A line segment falls from (0, 80) to (36, 20) through the marked points (12, 60) and (30, 30).',
        },
        spr: { value: 48, display: '48' },
        explanation:
          'Slope: $\\frac{30 - 60}{30 - 12} = \\frac{-30}{18} = -\\frac{5}{3}$. Line: $y - 30 = -\\frac{5}{3}(x - 30)$.\nOnly adult tickets means $y = 0$: $-30 = -\\frac{5}{3}(x - 30)$, so $x - 30 = 18$ and $x = 48$.\nCheck with prices: the $y$-intercept is 80, so child tickets cost $\\frac{720}{80} = 9$ dollars; adult tickets cost $\\frac{720}{48} = 15$ dollars; $15(12) + 9(60) = 720$. ✓',
        hint: 'The $x$-intercept is off the graph. Extend the line using its slope from the marked points.',
        sprTraps: [
          {
            value: 80,
            type: 'MISREAD',
            why: '80 is the $y$-intercept: the number of child tickets if no adult tickets are sold. The question asks the reverse.',
          },
          {
            value: 36,
            type: 'TRAP',
            why: '36 is just where the graph stops. At $x = 36$ there are still 20 child tickets, so keep extending the line to $y = 0$.',
          },
        ],
      },
    ],
    'systems-of-linear-equations': [
      {
        id: 'q201',
        difficulty: 'EASY',
        stem: 'If $x = 2y$ and $x + y = 18$, what is the value of $x$?',
        choices: ['12', '6', '9', '36'],
        correct: 0,
        explanation:
          'Substitute $x = 2y$: $2y + y = 18$, so $3y = 18$ and $y = 6$. Then $x = 2(6) = 12$. Check: $12 + 6 = 18$. ✓\n"6" is $y$. "9" splits 18 evenly, ignoring $x = 2y$. "36" doubles 18.',
        hint: 'Replace $x$ with $2y$ in the second equation.',
        traps: {
          1: {
            type: 'MISREAD',
            why: '6 is the value of $y$. Use $x = 2y$ to find $x$.',
          },
          2: {
            type: 'CONCEPT',
            why: '9 + 9 = 18, but then $x$ would equal $y$, not $2y$.',
          },
          3: {
            type: 'METHOD',
            why: 'Doubling 18 uses $x = 2y$ with the sum in place of $y$. Substitute first, then solve.',
          },
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        stem: 'The sum of two numbers is 47, and their difference is 13. What is the larger of the two numbers?',
        spr: { value: 30, display: '30' },
        explanation:
          'Let the numbers be $x$ and $y$ with $x > y$: $x + y = 47$ and $x - y = 13$. Add: $2x = 60$, so $x = 30$ (and $y = 17$).\nCheck: $30 + 17 = 47$ and $30 - 17 = 13$. ✓',
        hint: 'Add the two equations to eliminate the smaller number.',
        sprTraps: [
          {
            value: 17,
            type: 'MISREAD',
            why: '17 is the smaller number. The question asks for the larger one.',
          },
          {
            value: 23.5,
            type: 'METHOD',
            why: '23.5 is half of 47, which would make the numbers equal. Their difference must be 13.',
          },
        ],
      },
      {
        id: 'q203',
        difficulty: 'MEDIUM',
        stem: 'The graph shows the total cost, in dollars, of a membership at Gym A and at Gym B for up to 8 months. Gym A charges a one-time joining fee plus a monthly fee, and Gym B charges only a monthly fee. Which statement is supported by the graph?',
        figure: {
          file: 'systems-of-linear-equations-q203.svg',
          alt: 'Graph titled Gym Membership Costs. Horizontal axis: months, 0 to 8. Vertical axis: total cost in dollars, 0 to 300. Gym A, dashed, goes from (0, 60) to (8, 220). Gym B goes from (0, 0) to (8, 280). The lines cross at the marked point (4, 140).',
        },
        choices: [
          'Gym A costs less than Gym B for memberships shorter than 4 months.',
          'Both gyms charge the same monthly fee.',
          'After 4 months, the total cost is 140 dollars at either gym.',
          'Gym B costs 140 dollars after 6 months.',
        ],
        correct: 2,
        explanation:
          'The lines cross at $(4, 140)$: after 4 months, both totals are 140 dollars. Check with the rules: Gym A is $60 + 20m$ and Gym B is $35m$; at $m = 4$, both equal 140. ✓\n"Gym A costs less…shorter than 4 months" is backward; Gym B’s line is lower before month 4. "Both gyms charge the same monthly fee" is false; the lines have different slopes (20 and 35). "Gym B costs 140 dollars after 6 months" misreads the graph; Gym B costs 210 dollars then.',
        hint: 'The intersection is where the two totals are equal. Which line is lower to the left of it?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'Before month 4, Gym B’s line is below Gym A’s, so Gym B is cheaper. Gym A’s joining fee makes it more expensive at first.',
          },
          1: {
            type: 'CONCEPT',
            why: 'The monthly fee is the slope. The lines are not parallel (20 versus 35 dollars per month), which is why they cross.',
          },
          3: {
            type: 'MISREAD',
            why: 'At 6 months Gym B’s total is 210 dollars. The 140-dollar total happens at 4 months.',
          },
        },
      },
      {
        id: 'q204',
        difficulty: 'MEDIUM',
        stem: 'If $3x + 2y = 19$ and $x - y = 3$, what is the value of $x + y$?',
        choices: ['5', '2', '3', '7'],
        correct: 3,
        explanation:
          'From $x - y = 3$, $x = y + 3$. Substitute: $3(y + 3) + 2y = 19$, so $5y + 9 = 19$, $y = 2$, and $x = 5$. Then $x + y = 7$. Check: $15 + 4 = 19$. ✓\n"5" is $x$ and "2" is $y$; each is only part of the sum. "3" is $x - y$, the value already given.',
        hint: 'Solve the second equation for $x$ and substitute it into the first.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '5 is $x$. The question asks for $x + y$.',
          },
          1: {
            type: 'MISREAD',
            why: '2 is $y$. Add $x$ to get the requested sum.',
          },
          2: {
            type: 'MISREAD',
            why: '3 is $x - y$, which is given. The question asks for the sum, $x + y$.',
          },
        },
      },
      {
        id: 'q205',
        difficulty: 'MEDIUM',
        stem: 'A chemist mixes $x$ milliliters of a 20% acid solution with $y$ milliliters of a 50% acid solution to make 300 milliliters of a 30% acid solution. Which system of equations represents this situation?',
        choices: [
          '$x + y = 300$ and $0.2x + 0.5y = 90$',
          '$x + y = 300$ and $0.2x + 0.5y = 0.3$',
          '$x + y = 90$ and $0.2x + 0.5y = 300$',
          '$x + y = 300$ and $20x + 50y = 30$',
        ],
        correct: 0,
        explanation:
          'Total volume: $x + y = 300$. Amount of pure acid: $0.2x$ from the first solution and $0.5y$ from the second, which must equal 30% of 300, or $0.3(300) = 90$ milliliters: $0.2x + 0.5y = 90$.\n"$0.2x + 0.5y = 0.3$" sets the acid amount equal to a percent, not an amount. "$x + y = 90$" swaps the totals. "$20x + 50y = 30$" multiplies the left side by 100 but not the right side, which would need to be $30(300)$.',
        hint: 'Write one equation for total volume and one for the amount of acid in milliliters.',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'The left side is an amount of acid in milliliters, but 0.3 is a percent. The mix has $0.3 \\times 300 = 90$ mL of acid.',
          },
          2: {
            type: 'MISREAD',
            why: 'This swaps the totals: 300 mL is the total volume, and 90 mL is the amount of acid in it.',
          },
          3: {
            type: 'CALCULATION',
            why: 'Using whole-number percents is fine, but then the right side must be $30 \\times 300 = 9{,}000$, not 30.',
          },
        },
      },
      {
        id: 'q206',
        difficulty: 'MEDIUM',
        stem: 'The solution to the system $2x + 5y = 1$ and $3x - 2y = 30$ is $(x, y)$. What is the value of $x - y$?',
        spr: { value: 11, display: '11' },
        explanation:
          'Eliminate $y$: multiply the first equation by 2 and the second by 5: $4x + 10y = 2$ and $15x - 10y = 150$. Add: $19x = 152$, so $x = 8$.\nSubstitute: $16 + 5y = 1$, so $y = -3$. Then $x - y = 8 - (-3) = 11$.\nCheck: $24 + 6 = 30$. ✓',
        hint: 'Make the $y$-coefficients opposites (10 and $-10$), then add.',
        sprTraps: [
          {
            value: 5,
            type: 'CALCULATION',
            why: '5 is $x + y = 8 + (-3)$. Subtracting a negative adds: $8 - (-3) = 11$.',
          },
          {
            value: 8,
            type: 'MISREAD',
            why: '8 is $x$ alone. Find $y$ and compute $x - y$.',
          },
        ],
      },
      {
        id: 'q207',
        difficulty: 'MEDIUM',
        stem: 'Lines $\\ell$ and $m$ are shown in the $xy$-plane. Line $\\ell$ passes through $(0, 1)$ and $(4, 3)$, and line $m$ passes through $(0, -2)$ and $(4, 1)$. The two lines form a system of linear equations. How many solutions does the system have?',
        figure: {
          file: 'systems-of-linear-equations-q207.svg',
          alt: 'Two lines in the xy-plane, with x from negative 2 to 6 and y from negative 3 to 5. Line l passes through the marked points (0, 1) and (4, 3). Line m, dashed, passes through (0, negative 2) and (4, 1). They do not cross within the window shown.',
        },
        choices: ['Zero', 'Exactly one', 'Exactly two', 'Infinitely many'],
        correct: 1,
        explanation:
          'Slope of $\\ell$: $\\frac{3 - 1}{4} = \\frac{1}{2}$. Slope of $m$: $\\frac{1 - (-2)}{4} = \\frac{3}{4}$. The slopes are different, so the lines are not parallel and must cross exactly once.\nThey meet outside the window: $\\frac{1}{2}x + 1 = \\frac{3}{4}x - 2$ gives $x = 12$, $y = 7$.\n"Zero" assumes that lines that do not meet in the picture never meet. Two different lines cannot meet "Exactly two" times, and "Infinitely many" requires the same line.',
        hint: 'Do not trust the picture alone. Compare the slopes of the two lines.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The lines do not cross in the window shown, but their slopes differ ($\\frac{1}{2}$ and $\\frac{3}{4}$), so they meet farther to the right.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Two different lines can meet at most once. Linear systems never have exactly two solutions.',
          },
          3: {
            type: 'CONCEPT',
            why: 'Infinitely many solutions requires the two equations to describe the same line. These lines have different intercepts and slopes.',
          },
        },
      },
      {
        id: 'q208',
        difficulty: 'HARD',
        stem: 'In the system $y = 3x - 7$ and $y = kx + 2$, $k$ is a constant. The $x$-coordinate of the solution to the system is 3. What is the value of $k$?',
        choices: ['3', '2', '0', '$-3$'],
        correct: 2,
        explanation:
          'At $x = 3$ the first equation gives $y = 3(3) - 7 = 2$, so the solution is $(3, 2)$. It must satisfy the second equation: $2 = 3k + 2$, so $3k = 0$ and $k = 0$. The second line is the horizontal line $y = 2$.\n"3" would make the lines parallel ($y = 3x + 2$ and $y = 3x - 7$), so there would be no solution. "2" is the $y$-coordinate of the solution. "$-3$" comes from a sign slip, $3k = -9$.',
        hint: 'Find the full solution point from the equation that has no unknown constant.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'With $k = 3$ both lines have slope 3 and different intercepts, so they are parallel and never meet.',
          },
          1: {
            type: 'MISREAD',
            why: '2 is the $y$-coordinate of the solution $(3, 2)$. Substitute that point into $y = kx + 2$ to find $k$.',
          },
          3: {
            type: 'CALCULATION',
            why: 'You may have used $y = -7$ or dropped a sign. The solution is $(3, 2)$, and $2 = 3k + 2$ gives $k = 0$.',
          },
        },
      },
      {
        id: 'q209',
        difficulty: 'HARD',
        stem: 'On Saturday a bakery sold 40 croissants and 25 muffins for a total of 185 dollars. On Sunday, at the same prices, it sold 30 croissants and 40 muffins for a total of 194 dollars. What is the total price, in dollars, of one croissant and one muffin?',
        spr: { value: 5.6, tolerance: 0.001, display: '5.6' },
        explanation:
          'Let $c$ and $m$ be the prices: $40c + 25m = 185$ and $30c + 40m = 194$.\nMultiply the first by 3 and the second by 4: $120c + 75m = 555$ and $120c + 160m = 776$. Subtract: $85m = 221$, so $m = 2.6$.\nThen $40c = 185 - 65 = 120$, so $c = 3$. The total is $3 + 2.6 = 5.6$ dollars.\nCheck Sunday: $90 + 104 = 194$. ✓',
        hint: 'Eliminate one variable by making its coefficients match. Then find both prices before adding.',
        sprTraps: [
          {
            value: 3,
            type: 'MISREAD',
            why: '3 dollars is the price of a croissant alone. Add the muffin price.',
          },
          {
            value: 2.6,
            type: 'MISREAD',
            why: '2.6 dollars is the price of a muffin alone. Add the croissant price.',
          },
        ],
      },
    ],
    'linear-inequalities': [
      {
        id: 'q201',
        difficulty: 'EASY',
        stem: 'Which inequality is equivalent to $7 - 4x > 27$?',
        choices: ['$x < -5$', '$x > -5$', '$x > 5$', '$x < -8.5$'],
        correct: 0,
        explanation:
          'Subtract 7: $-4x > 20$. Divide by $-4$ and flip the sign: $x < -5$. Check $x = -6$: $7 + 24 = 31 > 27$. ✓\n"$x > -5$" forgets to flip. "$x > 5$" loses the sign and forgets to flip. "$x < -8.5$" adds 7 instead of subtracting it ($-4x > 34$).',
        hint: 'What must you do to the inequality sign when you divide by a negative number?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'Dividing by $-4$ flips the inequality. Test $x = 0$: $7 > 27$ is false, so $x > -5$ cannot be right.',
          },
          2: {
            type: 'CALCULATION',
            why: '$20 \\div (-4) = -5$, not 5, and the sign must flip. Test $x = 6$: $7 - 24 = -17$, which is not greater than 27.',
          },
          3: {
            type: 'CALCULATION',
            why: 'You added 7 to 27. Undo $+7$ by subtracting: $-4x > 20$.',
          },
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        stem: 'A hiker plans to climb at least 1,200 meters of elevation today. She has already climbed 450 meters and climbs 150 meters each hour. What is the minimum number of additional hours she must climb to reach her goal?',
        spr: { value: 5, display: '5' },
        explanation:
          'Let $h$ be the additional hours: $450 + 150h \\ge 1{,}200$. Subtract 450: $150h \\ge 750$. Divide: $h \\ge 5$. The minimum is 5 hours.',
        hint: 'Count the 450 meters she has already climbed toward the goal.',
        sprTraps: [
          {
            value: 8,
            type: 'METHOD',
            why: 'Dividing 1,200 by 150 ignores the 450 meters already climbed.',
          },
          {
            value: 3,
            type: 'MISREAD',
            why: '3 hours is how long the first 450 meters took. The question asks for the additional time needed.',
          },
        ],
      },
      {
        id: 'q203',
        difficulty: 'MEDIUM',
        stem: 'The shaded region in the $xy$-plane shows the solutions to a system of two linear inequalities. The solid line passes through $(0, 2)$ and $(2, 0)$. The dashed line passes through $(-1, 0)$ and $(0, 1)$. Which system is shown?',
        figure: {
          file: 'linear-inequalities-q203.svg',
          alt: 'Two lines in the xy-plane. A solid line falls through (0, 2) and (2, 0). A dashed line rises through (negative 1, 0) and (0, 1). The shaded region is above the solid line and below the dashed line, to the right of where they cross.',
        },
        choices: [
          '$y \\le -x + 2$ and $y < x + 1$',
          '$y > -x + 2$ and $y \\le x + 1$',
          '$y \\ge -x + 2$ and $y < x + 1$',
          '$y \\ge -x + 2$ and $y > x + 1$',
        ],
        correct: 2,
        explanation:
          'Solid line: $y = -x + 2$, and the shading is above it, with the line included: $y \\ge -x + 2$. Dashed line: $y = x + 1$, and the shading is below it, with the line excluded: $y < x + 1$.\nTest $(3, 1)$, which is shaded: $1 \\ge -1$ ✓ and $1 < 4$ ✓.\n"$y \\le -x + 2$…" shades below the solid line. "$y > -x + 2$ and $y \\le x + 1$" swaps which line is solid. "$y > x + 1$" shades above the dashed line.',
        hint: 'For each line: write its equation, decide above or below, then decide whether it is included (solid) or not (dashed).',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The shading is above the solid line, so the first inequality needs $\\ge$, not $\\le$. Test $(3, 1)$: $1 \\le -1$ is false.',
          },
          1: {
            type: 'CONCEPT',
            why: 'This swaps the boundaries: the solid line should get $\\ge$ (included) and the dashed line should get a strict $<$.',
          },
          3: {
            type: 'CONCEPT',
            why: 'The shading is below the dashed line, so the second inequality needs $<$. Test $(3, 1)$: $1 > 4$ is false.',
          },
        },
      },
      {
        id: 'q204',
        difficulty: 'MEDIUM',
        stem: 'Which of the following describes all solutions to $-5 < 3 - 2x \\le 9$?',
        choices: ['$-4 < x \\le 3$', '$-3 < x \\le 4$', '$-3 \\le x < 4$', '$x < 4$'],
        correct: 2,
        explanation:
          'Subtract 3 from all three parts: $-8 < -2x \\le 6$. Divide all parts by $-2$ and flip both signs: $4 > x \\ge -3$, which is $-3 \\le x < 4$.\nCheck the endpoints: $x = -3$ gives $3 + 6 = 9$ (allowed, $\\le 9$); $x = 4$ gives $-5$ (not allowed, $> -5$ is required).\n"$-4 < x \\le 3$" divides by 2 instead of $-2$. "$-3 < x \\le 4$" flips the numbers but keeps the original symbols. "$x < 4$" drops one side.',
        hint: 'Work on all three parts at once. When you divide by a negative, both inequality signs flip.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'You divided by 2 instead of $-2$. Dividing by a negative changes the signs of the numbers and flips the inequalities.',
          },
          1: {
            type: 'CONCEPT',
            why: 'The endpoints are right but the inclusions are swapped. $x = -3$ gives exactly 9 (allowed) and $x = 4$ gives exactly $-5$ (not allowed).',
          },
          3: {
            type: 'MISREAD',
            why: 'This keeps only one condition. Values such as $x = -10$ give $23$, which is greater than 9.',
          },
        },
      },
      {
        id: 'q205',
        difficulty: 'MEDIUM',
        stem: 'A bakery must make at least 200 pastries for an event. Each croissant takes 3 minutes of oven time and each muffin takes 2 minutes, and the oven is available for at most 480 minutes. If $c$ is the number of croissants and $m$ is the number of muffins, which system of inequalities represents this situation?',
        choices: [
          '$c + m \\ge 200$ and $3c + 2m \\le 480$',
          '$c + m \\le 200$ and $3c + 2m \\ge 480$',
          '$c + m \\ge 200$ and $3c + 2m \\le 8$',
          '$3c + 2m \\ge 200$ and $c + m \\le 480$',
        ],
        correct: 0,
        explanation:
          '"At least 200 pastries": $c + m \\ge 200$. Oven time is 3 minutes per croissant plus 2 per muffin, "at most 480 minutes": $3c + 2m \\le 480$.\n"$c + m \\le 200$ and $3c + 2m \\ge 480$" reverses both directions. "$3c + 2m \\le 8$" compares minutes with hours. "$3c + 2m \\ge 200$ and $c + m \\le 480$" matches the counts with the wrong totals.',
        hint: 'One inequality counts pastries, the other counts minutes. Match each with its limit.',
        traps: {
          1: {
            type: 'MISREAD',
            why: '"At least" means $\\ge$ and "at most" means $\\le$. This reverses both.',
          },
          2: {
            type: 'MISREAD',
            why: 'The oven time $3c + 2m$ is in minutes, so the limit must be in minutes too: 480, not 8.',
          },
          3: {
            type: 'CONCEPT',
            why: 'This pairs pastries with the time limit and minutes with the pastry goal. $c + m$ counts pastries; $3c + 2m$ counts minutes.',
          },
        },
      },
      {
        id: 'q206',
        difficulty: 'MEDIUM',
        stem: 'Gym X charges 40 dollars per month plus 3 dollars per class. Gym Y charges 10 dollars per month plus 8 dollars per class. What is the least whole number of classes in a month for which Gym X costs less than Gym Y?',
        spr: { value: 7, display: '7' },
        explanation:
          'Gym X is cheaper when $40 + 3n < 10 + 8n$. Subtract $3n$ and 10: $30 < 5n$, so $n > 6$. The least whole number greater than 6 is 7.\nCheck: at 6 classes both cost 58 dollars (not less); at 7 classes, X costs 61 and Y costs 66. ✓',
        hint: 'Write each monthly cost, then set up "X is less than Y." Is the boundary value itself allowed?',
        sprTraps: [
          {
            value: 6,
            type: 'CONCEPT',
            why: 'At 6 classes the two gyms cost the same (58 dollars). The question asks when X costs less, so $n$ must be greater than 6.',
          },
          {
            value: 5,
            type: 'CALCULATION',
            why: 'At 5 classes Gym X costs 55 dollars and Gym Y costs 50, so X is not cheaper. Solve $40 + 3n < 10 + 8n$ to get $n > 6$.',
          },
        ],
      },
      {
        id: 'q207',
        difficulty: 'MEDIUM',
        stem: 'A snack maker buys $x$ pounds of almonds at 12 dollars per pound and $y$ pounds of raisins at 8 dollars per pound, and can spend at most 96 dollars. The shaded region, including its boundary, shows all possible purchases. Which of the following purchases is NOT possible?',
        figure: {
          file: 'linear-inequalities-q207.svg',
          alt: 'Graph with almonds in pounds on the horizontal axis, 0 to 10, and raisins in pounds on the vertical axis, 0 to 14. A solid line runs from (0, 12) to (8, 0), and the triangle below it in the first quadrant is shaded.',
        },
        choices: [
          '4 pounds of almonds and 6 pounds of raisins',
          '2 pounds of almonds and 8 pounds of raisins',
          '5 pounds of almonds and 5 pounds of raisins',
          '6 pounds of almonds and 2 pounds of raisins',
        ],
        correct: 2,
        explanation:
          'The region is $12x + 8y \\le 96$ with $x \\ge 0$ and $y \\ge 0$. Test each purchase:\n$(5, 5)$: $60 + 40 = 100 > 96$, so it is NOT possible. ✓\n"4 pounds…6 pounds" costs exactly 96 dollars; it lies on the solid boundary, so it is possible. "2 pounds…8 pounds" and "6 pounds…2 pounds" each cost 88 dollars.',
        hint: 'Compute the cost of each purchase, or check whether each point is in the shaded region.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'This costs exactly 96 dollars, which is on the solid boundary. "At most 96" includes 96, so it is possible.',
          },
          1: {
            type: 'CALCULATION',
            why: '$12(2) + 8(8) = 88$, which is within the budget. This point is inside the shaded region.',
          },
          3: {
            type: 'CALCULATION',
            why: '$12(6) + 8(2) = 88$, which is within the budget, so this purchase is possible.',
          },
        },
      },
      {
        id: 'q208',
        difficulty: 'HARD',
        stem: 'If $3a - 2 > 13$ and $2b + 1 < 9$, which of the following must be true?',
        choices: ['$a + b > 9$', '$a - b > 1$', '$a - b > 9$', '$ab > 20$'],
        correct: 1,
        explanation:
          'Solve each: $3a > 15$, so $a > 5$; and $2b < 8$, so $b < 4$, which means $-b > -4$. Adding $a > 5$ and $-b > -4$ gives $a - b > 1$. ✓\nThe others can fail. "$a + b > 9$": $a = 6$, $b = 0$ gives 6. "$a - b > 9$": $a = 6$, $b = 3$ gives 3. "$ab > 20$": $a = 6$, $b = -1$ gives $-6$.',
        hint: 'Find the range for $a$ and for $b$. Then try extreme values to test each choice.',
        traps: {
          0: {
            type: 'METHOD',
            why: 'You can add inequalities only when they point the same way. $b < 4$ is an upper limit, so $a + b$ has no guaranteed lower limit ($a = 6$, $b = 0$).',
          },
          2: {
            type: 'CALCULATION',
            why: 'You may have used $a > 5$ and $b < -4$. In fact $b < 4$, so $-b > -4$, and $a - b > 5 - 4 = 1$.',
          },
          3: {
            type: 'TRAP',
            why: 'This assumes $a > 5$ and $b > 4$, but $b$ is less than 4 and can even be negative, making $ab$ negative.',
          },
        },
      },
      {
        id: 'q209',
        difficulty: 'HARD',
        stem: 'The point $(x, y)$ is a solution to the system of inequalities $y \\le -2x + 10$ and $y \\ge x + 1$. What is the greatest possible value of $x$?',
        spr: { value: 3, display: '3' },
        explanation:
          'A solution needs $x + 1 \\le y \\le -2x + 10$, which is possible only when $x + 1 \\le -2x + 10$. Then $3x \\le 9$, so $x \\le 3$.\nAt $x = 3$, $y = 4$ works: $4 \\le 4$ and $4 \\ge 4$. ✓ So the greatest value of $x$ is 3, where the two boundary lines meet.',
        hint: 'For a given $x$, $y$ must be squeezed between two values. When does that squeeze still leave room?',
        sprTraps: [
          {
            value: 5,
            type: 'METHOD',
            why: '5 is the $x$-intercept of $y = -2x + 10$. At $x = 5$, $y$ would need to be at most 0 and at least 6, which is impossible.',
          },
          {
            value: 4,
            type: 'MISREAD',
            why: '4 is the $y$-coordinate of the corner $(3, 4)$. The question asks for the greatest $x$-value.',
          },
        ],
      },
    ],
  },
};
