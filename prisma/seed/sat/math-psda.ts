/**
 * SAT Math: Problem-Solving and Data Analysis. Original practice content written for SATGenius.
 */
import type { SatDomain, SatSkill } from './types';

const RATIOS: SatSkill = {
  slug: 'ratios-rates-proportions-units',
  title: 'Ratios, rates, proportional relationships, and units',
  description:
    'Set up and solve ratios, rates, and proportions, and convert between units (including square units) without losing track of what each number means.',
  lesson: {
    title: 'Ratios, Rates, and Unit Conversions',
    summary:
      'A ratio compares two quantities; a rate is a ratio with units. Write every step with its units and most of these questions solve themselves.',
    objectives: [
      'Set up and solve a proportion from a word problem',
      'Use unit rates to compare and scale quantities',
      'Convert units with conversion factors, including squared units',
      'Find an average rate for a trip made of several parts',
    ],
    minutes: 12,
    intro:
      'Recipes, gas mileage, map scales, phone data plans: ratios and rates are everywhere, and the SAT loves them. These questions are rarely about hard algebra. They are about keeping track of what each number measures. If you write the units next to every number, you can spot a wrong setup before you finish the problem.',
    testTip:
      'Expect several ratio, rate, or unit questions per test, often as quick early questions but also as multi-step hard ones. Before calculating, write the units you want in the answer and check that your setup produces them.',
    concept: {
      heading: 'Proportions and conversion factors',
      paragraphs: [
        'Two quantities are **proportional** when their ratio stays the same. If $a$ is to $b$ as $c$ is to $d$, then $\\frac{a}{b} = \\frac{c}{d}$, and you can cross-multiply: $ad = bc$. Keep the same quantity on top on both sides.',
        'A **unit rate** tells you how much of one quantity per **one** unit of another, such as 28 miles per gallon. Multiply by a unit rate to scale up; divide by it to find how many units you need.',
        'To convert units, multiply by a **conversion factor** equal to 1, such as $\\frac{60 \\text{ min}}{1 \\text{ h}}$. Arrange it so the unit you want to get rid of cancels. For square units, the factor is squared: $1 \\text{ m} = 100 \\text{ cm}$, so $1 \\text{ m}^2 = 10{,}000 \\text{ cm}^2$.',
      ],
      math: '\\text{average speed} = \\frac{\\text{total distance}}{\\text{total time}}',
      list: [
        'Proportion: same type of quantity in the same position on both sides',
        'Unit rate: divide to get the amount per 1 unit',
        'Conversion: multiply by factors so unwanted units cancel',
        'Squared units: square the conversion factor too',
      ],
      tip: 'Average speed is NOT the average of the speeds unless the times are equal. Always find total distance and total time.',
    },
    example: {
      title: 'Converting a rate',
      problem:
        'A garden hose delivers 12 liters of water per minute. How many hours will it take to fill a 2,880-liter tank?',
      steps: [
        'Find the time in minutes: $2{,}880 \\text{ L} \\div 12 \\frac{\\text{L}}{\\text{min}} = 240 \\text{ min}$.',
        'Convert minutes to hours: $240 \\text{ min} \\times \\frac{1 \\text{ h}}{60 \\text{ min}} = 4 \\text{ h}$.',
        'Check the units: liters cancel with liters, minutes cancel with minutes, leaving hours.',
      ],
      answer: '4 hours',
    },
    reveal: {
      prompt:
        'A model car is built at a scale of 1 to 24. The real car is 4.32 meters long. How long is the model, in centimeters?',
      reveal:
        '$4.32 \\text{ m} = 432 \\text{ cm}$, and $432 \\div 24 = 18$. The model is 18 centimeters long.',
    },
    warning:
      'Watch for squared units. A rectangle that is 2 m by 3 m has area $6 \\text{ m}^2$, which is $60{,}000 \\text{ cm}^2$, not $600 \\text{ cm}^2$.',
    recap: [
      'Write units next to every number.',
      'Set up proportions with matching quantities in matching positions.',
      'Use conversion factors so unwanted units cancel; square them for area.',
      'Average speed = total distance divided by total time.',
    ],
    remember:
      'Units are your built-in answer check: if the units come out wrong, the setup is wrong.',
  },
  items: [
    {
      id: 'q01',
      difficulty: 'EASY',
      stem: 'A pancake recipe uses 3 cups of flour for every 2 cups of milk. If a cook uses 12 cups of flour and keeps the same ratio, how many cups of milk are needed?',
      choices: ['6', '8', '11', '18'],
      correct: 1,
      explanation:
        'The ratio of flour to milk is $3:2$. Set up a proportion with flour on top on both sides: $\\frac{3}{2} = \\frac{12}{m}$. Cross-multiply: $3m = 24$, so $m = 8$. Another way: 12 cups of flour is $4$ times 3 cups, so the milk is $4 \\times 2 = 8$ cups.\n\n“18” comes from flipping the ratio ($12 \\times \\frac{3}{2}$). “11” comes from adding the same amount (the flour went up by 9, so the milk was increased by 9), but proportional quantities scale by multiplication, not addition. “6” comes from halving 12, which ignores the 3:2 ratio.',
      hint: 'How many times larger is 12 cups of flour than the 3 cups in the recipe? Scale the milk by the same factor.',
      traps: {
        0: {
          type: 'METHOD',
          why: '6 is half of 12, which ignores the 3 to 2 ratio. 12 cups of flour is 4 times 3, so the milk is $4 \\times 2 = 8$ cups.',
        },
        2: {
          type: 'CONCEPT',
          why: 'You added 9 cups of milk because the flour went up by 9. Proportional amounts scale by multiplying, not by adding.',
        },
        3: {
          type: 'CALCULATION',
          why: 'You flipped the ratio: $12 \\times \\frac{3}{2} = 18$. Milk is the smaller amount, so use $12 \\times \\frac{2}{3}$.',
        },
      },
    },
    {
      id: 'q02',
      difficulty: 'EASY',
      stem: 'A car travels 168 miles using 6 gallons of gasoline. At this rate, how many gallons of gasoline will the car use to travel 252 miles?',
      spr: { value: 9, display: '9' },
      explanation:
        'Find the unit rate: $168 \\div 6 = 28$ miles per gallon. Then divide the new distance by this rate: $252 \\div 28 = 9$ gallons.\n\nCheck with a proportion: $\\frac{168}{6} = \\frac{252}{g}$ gives $168g = 1{,}512$, so $g = 9$.',
      hint: 'First find how many miles the car goes on one gallon.',
      sprTraps: [
        {
          value: 3,
          type: 'MISREAD',
          why: '3 gallons covers only the extra 84 miles. The question asks for the gasoline used for all 252 miles.',
        },
      ],
    },
    {
      id: 'q03',
      difficulty: 'EASY',
      stem: 'A science fair project records a temperature reading every second for 2.5 hours. How many seconds are in 2.5 hours?',
      choices: ['150', '900', '3,600', '9,000'],
      correct: 3,
      explanation:
        'Use two conversion factors: $2.5 \\text{ h} \\times \\frac{60 \\text{ min}}{1 \\text{ h}} \\times \\frac{60 \\text{ s}}{1 \\text{ min}} = 2.5 \\times 3{,}600 = 9{,}000$ seconds.\n\n“150” is the number of **minutes** in 2.5 hours; it stops after one conversion. “900” comes from multiplying 2.5 by 60 and then by 6 instead of 60. “3,600” is the number of seconds in just 1 hour; it never multiplies by 2.5.',
      hint: 'Convert hours to minutes, then minutes to seconds.',
      traps: {
        0: {
          type: 'TRAP',
          why: '150 is the number of minutes in 2.5 hours. Convert once more: $150 \\times 60 = 9{,}000$ seconds.',
        },
        1: {
          type: 'CALCULATION',
          why: 'You multiplied by 60 and then by 6. Each conversion, hours to minutes and minutes to seconds, uses 60.',
        },
        2: {
          type: 'MISREAD',
          why: '3,600 is the number of seconds in one hour. You still need to multiply by 2.5.',
        },
      },
    },
    {
      id: 'q04',
      difficulty: 'MEDIUM',
      stem: 'A swimming pool is filled at a constant rate of 18 liters per minute. How many hours will it take to add 16,200 liters of water to the pool?',
      choices: ['9', '15', '54', '900'],
      correct: 1,
      explanation:
        'Time in minutes: $16{,}200 \\div 18 = 900$ minutes. Convert to hours: $900 \\div 60 = 15$ hours.\n\n“900” is the time in minutes; the question asks for hours. “54” does not survive a check: 54 hours is 3,240 minutes, and at 18 liters per minute that adds 58,320 liters, not 16,200. “9” comes from dividing 900 by 100 instead of by 60.',
      hint: 'Find the number of minutes first, then convert to hours.',
      traps: {
        0: {
          type: 'CALCULATION',
          why: 'You divided 900 minutes by 100 instead of 60. An hour has 60 minutes, so $900 \\div 60 = 15$.',
        },
        2: {
          type: 'METHOD',
          why: '54 does not follow from the rate. Divide the liters by 18 liters per minute to get minutes, then divide by 60 for hours.',
        },
        3: {
          type: 'MISREAD',
          why: '900 is the time in minutes. The question asks for hours: $900 \\div 60 = 15$.',
        },
      },
    },
    {
      id: 'q05',
      difficulty: 'MEDIUM',
      stem: 'On a hiking map, 1.5 centimeters represents 4 kilometers of actual distance. Two campsites are 21 kilometers apart. How far apart, in centimeters, are the campsites on the map?',
      spr: { value: 7.875, tolerance: 0.001, display: '7.875 (or 63/8)' },
      explanation:
        'Set up the proportion with map distance on top: $\\frac{1.5 \\text{ cm}}{4 \\text{ km}} = \\frac{d}{21 \\text{ km}}$.\n\nMultiply both sides by 21: $d = \\frac{1.5 \\times 21}{4} = \\frac{31.5}{4} = 7.875$ centimeters.\n\nA common slip is computing $\\frac{4 \\times 21}{1.5} = 56$, which flips the ratio. Since the map is much smaller than the land, the map distance must be a small number.',
      hint: 'Keep map centimeters on top and real kilometers on the bottom in both ratios.',
      sprTraps: [
        {
          value: 56,
          type: 'METHOD',
          why: 'You flipped the ratio: $\\frac{4 \\times 21}{1.5} = 56$. Map distances are smaller, so keep centimeters on top in both ratios.',
        },
        {
          value: 5.25,
          type: 'CALCULATION',
          why: '$21 \\div 4 = 5.25$ counts the 4-kilometer units. Each unit is 1.5 cm on the map, so multiply by 1.5.',
        },
      ],
    },
    {
      id: 'q06',
      difficulty: 'MEDIUM',
      passage:
        'The cost of bulk trail mix at a store is proportional to its weight.\n| Weight (pounds) | Cost (dollars) |\n| 2 | 9.50 |\n| 6 | 28.50 |\n| 10 | 47.50 |',
      stem: 'Based on the table, what is the cost, in dollars, of 7 pounds of trail mix?',
      choices: ['30.50', '33.00', '33.25', '35.50'],
      correct: 2,
      explanation:
        'Because cost is proportional to weight, find the unit rate: $9.50 \\div 2 = 4.75$ dollars per pound. Check: $4.75 \\times 6 = 28.50$ and $4.75 \\times 10 = 47.50$. So 7 pounds cost $7 \\times 4.75 = 33.25$ dollars.\n\n“30.50” adds 2 dollars per extra pound to 28.50, which is not the rate. “33.00” is a guess between the table values rather than a use of the unit rate. “35.50” adds 7 to 28.50, mixing up pounds and dollars.',
      hint: 'Find the cost of 1 pound and check that it works for every row.',
      traps: {
        0: {
          type: 'METHOD',
          why: 'You added 2 dollars for the extra pound. The rate is $9.50 \\div 2 = 4.75$ dollars per pound.',
        },
        1: {
          type: 'CALCULATION',
          why: '33.00 comes from a rounded or estimated rate. The exact rate is 4.75 dollars per pound, and $7 \\times 4.75 = 33.25$.',
        },
        3: {
          type: 'CONCEPT',
          why: 'You added 7 to 28.50, mixing pounds with dollars. One more pound costs 4.75 dollars, not 7.',
        },
      },
    },
    {
      id: 'q07',
      difficulty: 'HARD',
      stem: "A runner completes the first 6 kilometers of a 10-kilometer race at an average speed of 12 kilometers per hour and the remaining 4 kilometers at an average speed of 5 kilometers per hour. To the nearest tenth, what is the runner's average speed, in kilometers per hour, for the entire race?",
      choices: ['7.7', '8.5', '9.2', '10.0'],
      correct: 0,
      explanation:
        'Average speed is total distance divided by total time.\n\nTime for the first part: $\\frac{6}{12} = 0.5$ hour. Time for the second part: $\\frac{4}{5} = 0.8$ hour. Total time: $1.3$ hours.\n\nAverage speed: $\\frac{10}{1.3} \\approx 7.69$, which rounds to 7.7 kilometers per hour.\n\n“8.5” is the plain average of 12 and 5, which would be right only if the runner spent equal **time** at each speed. “9.2” weights the speeds by distance ($0.6 \\times 12 + 0.4 \\times 5$), but the runner spends more time at the slow speed, so speeds must be weighted by time. “10.0” assumes the race took exactly 1 hour.',
      hint: 'Find how long each part of the race took, then use total distance over total time.',
      traps: {
        1: {
          type: 'METHOD',
          why: '8.5 is the plain average of 12 and 5. The runner spends more time at the slow speed, so use total distance over total time.',
        },
        2: {
          type: 'METHOD',
          why: 'This weights the speeds by distance. Average speed is total distance over total time: $10 \\div 1.3 \\approx 7.7$.',
        },
        3: {
          type: 'TRAP',
          why: '10.0 assumes the race took exactly 1 hour. It actually took $0.5 + 0.8 = 1.3$ hours.',
        },
      },
    },
    {
      id: 'q08',
      difficulty: 'HARD',
      stem: 'A rectangular solar panel measures 1.6 meters by 0.95 meters. Under full sunlight, the panel produces 0.02 watt of power for each square centimeter of its surface. How many watts does the whole panel produce under full sunlight? (1 meter = 100 centimeters)',
      spr: { value: 304, display: '304' },
      explanation:
        'Area in square meters: $1.6 \\times 0.95 = 1.52 \\text{ m}^2$.\n\nSince $1 \\text{ m} = 100 \\text{ cm}$, $1 \\text{ m}^2 = 100 \\times 100 = 10{,}000 \\text{ cm}^2$. So the area is $1.52 \\times 10{,}000 = 15{,}200 \\text{ cm}^2$. (Or convert the sides first: $160 \\text{ cm} \\times 95 \\text{ cm} = 15{,}200 \\text{ cm}^2$.)\n\nPower: $15{,}200 \\times 0.02 = 304$ watts.\n\nThe common error is multiplying $1.52$ by 100 instead of 10,000, which gives only $3.04$ watts.',
      hint: 'Convert the side lengths to centimeters before finding the area, or remember that a square meter is 100 cm by 100 cm.',
      sprTraps: [
        {
          value: 3.04,
          type: 'CONCEPT',
          why: 'A square meter is $100 \\times 100 = 10{,}000$ square centimeters, not 100. Multiplying by 100 gives only 3.04 watts.',
        },
        {
          value: 0.0304,
          type: 'METHOD',
          why: 'You multiplied square meters by a rate per square centimeter. Convert the area to square centimeters first.',
        },
      ],
    },
    {
      id: 'q09',
      difficulty: 'HARD',
      stem: 'In a school robotics club, the ratio of juniors to seniors is $5:3$. After 12 more seniors join the club and no members leave, the ratio of juniors to seniors becomes $5:4$. How many juniors are in the club?',
      choices: ['36', '48', '60', '75'],
      correct: 2,
      explanation:
        'Let the original numbers be $5k$ juniors and $3k$ seniors. After 12 seniors join: $\\frac{5k}{3k + 12} = \\frac{5}{4}$.\n\nCross-multiply: $20k = 15k + 60$, so $5k = 60$ and $k = 12$. The number of juniors is $5k = 60$ (and the seniors go from 36 to 48; check: $60:48 = 5:4$).\n\n“36” is the original number of seniors and “48” is the new number of seniors; both respond to a different question. “75” fails the check: with 75 juniors there would be 45 seniors, then 57 after 12 join, and $75:57$ is not $5:4$.',
      hint: 'Write the original numbers as multiples of one unknown, $5k$ and $3k$, then use the new ratio.',
      traps: {
        0: {
          type: 'MISREAD',
          why: '36 is the original number of seniors. The question asks for juniors, $5k = 60$.',
        },
        1: {
          type: 'MISREAD',
          why: '48 is the number of seniors after 12 join. The question asks for juniors, $5k = 60$.',
        },
        3: {
          type: 'TRAP',
          why: '75 does not fit: 75 juniors means 45 seniors, and adding 12 gives $75:57$, not $5:4$. Test any choice against both ratios.',
        },
      },
    },
  ],
};

const PERCENTAGES: SatSkill = {
  slug: 'percentages',
  title: 'Percentages',
  description:
    'Find percents of quantities, percent increase and decrease, original values before a change, and the combined effect of successive percent changes.',
  lesson: {
    title: 'Percentages and Percent Change',
    summary:
      'Turn every percent change into a multiplier. Multipliers make successive changes, reverse problems, and percent-of-percent questions straightforward.',
    objectives: [
      'Find a percent of a number and what percent one number is of another',
      'Compute percent increase and decrease',
      'Use multipliers for successive percent changes',
      'Work backward from a new value to an original value',
    ],
    minutes: 12,
    intro:
      'Sales, tax, grades, population growth, phone battery: percentages show up in every corner of life and on every SAT. The single most powerful idea is the **multiplier**: a 15% increase means multiplying by 1.15, and a 15% decrease means multiplying by 0.85. Once you think in multipliers, even the trickiest percent questions become one line of algebra.',
    testTip:
      'Percent questions appear in both modules, often with a twist: a discount followed by a tax, or a question that gives the sale price and asks for the original. Read carefully to see which value is the starting point.',
    concept: {
      heading: 'Multipliers and percent change',
      paragraphs: [
        '**Percent of:** $p\\%$ of $x$ is $\\frac{p}{100} \\cdot x$. So 35% of 240 is $0.35 \\times 240 = 84$.',
        '**Percent change** compares the change to the **original** value: divide the change by the starting amount, not the ending amount.',
        '**Multipliers:** increasing by $p\\%$ multiplies by $1 + \\frac{p}{100}$; decreasing by $p\\%$ multiplies by $1 - \\frac{p}{100}$. Successive changes multiply: up 20% then down 20% gives $1.2 \\times 0.8 = 0.96$, a 4% overall **decrease**.',
      ],
      math: '\\text{percent change} = \\frac{\\text{new} - \\text{original}}{\\text{original}} \\times 100\\%',
      table: {
        headers: ['Change', 'Multiplier'],
        rows: [
          ['increase 8%', '1.08'],
          ['decrease 8%', '0.92'],
          ['increase 150%', '2.5'],
          ['decrease 30% then increase 30%', '0.7 × 1.3 = 0.91'],
        ],
      },
      tip: 'Percents of percents multiply; they never simply add or subtract.',
    },
    example: {
      title: 'Working backward',
      problem:
        'After a 20% discount, a pair of headphones costs 72 dollars. What was the original price?',
      steps: [
        'A 20% discount leaves 80% of the price, so the multiplier is 0.8.',
        'Original price $\\times 0.8 = 72$.',
        'Original price $= 72 \\div 0.8 = 90$ dollars.',
        'Check: 20% of 90 is 18, and $90 - 18 = 72$. Note that adding 20% of 72 back (to get 86.40) would be wrong.',
      ],
      answer: '90 dollars',
    },
    reveal: {
      prompt:
        "A town's population grows by 10% one year and 10% the next year. What is the total percent increase?",
      reveal: '$1.1 \\times 1.1 = 1.21$, so the population grows by 21%, not 20%.',
    },
    warning:
      'To undo a percent decrease, do not add the same percent back. Divide by the multiplier instead.',
    recap: [
      'Percent of: multiply by the decimal.',
      'Percent change: divide the change by the original value.',
      'Successive changes: multiply the multipliers.',
      'Reverse problems: divide the new value by the multiplier.',
    ],
    remember: 'Think multipliers: up p% is $\\times(1 + p/100)$, down p% is $\\times(1 - p/100)$.',
  },
  items: [
    {
      id: 'q01',
      difficulty: 'EASY',
      stem: 'In a survey of 240 students at a high school, 35% said they walk to school. How many of the surveyed students said they walk to school?',
      choices: ['84', '156', '205', '275'],
      correct: 0,
      explanation:
        '35% of 240 is $0.35 \\times 240 = 84$ students.\n\n“156” is 65% of 240, the students who do **not** walk. “205” subtracts 35 from 240, treating the percent as a count. “275” adds 35 to 240, which also treats 35% as 35 students.',
      hint: 'Write 35% as a decimal and multiply.',
      traps: {
        1: {
          type: 'MISREAD',
          why: '156 is 65% of 240, the students who do not walk. The question asks about those who do.',
        },
        2: {
          type: 'CONCEPT',
          why: 'You subtracted 35 from 240, treating 35% as 35 students. A percent of a total means $0.35 \\times 240$.',
        },
        3: {
          type: 'METHOD',
          why: 'You added 35 to 240. A percent of a total is found by multiplying: $0.35 \\times 240 = 84$.',
        },
      },
    },
    {
      id: 'q02',
      difficulty: 'EASY',
      stem: 'A jacket that originally cost 80 dollars is on sale for 62 dollars. By what percent was the price of the jacket decreased? (Disregard the % sign when entering your answer.)',
      spr: { value: 22.5, tolerance: 0.001, display: '22.5' },
      explanation:
        'The decrease is $80 - 62 = 18$ dollars. Divide by the **original** price: $\\frac{18}{80} = 0.225$, which is 22.5%.\n\nDividing by the sale price instead ($\\frac{18}{62} \\approx 29\\%$) is the most common mistake: percent change always compares to the starting value.',
      hint: 'Percent change uses the original price in the denominator.',
      sprTraps: [
        {
          value: 29.03,
          type: 'METHOD',
          why: 'You divided the 18 dollar drop by the sale price, 62. Percent change always divides by the original price, 80.',
        },
        {
          value: 18,
          type: 'MISREAD',
          why: '18 is the drop in dollars. The question asks for the percent: $\\frac{18}{80} = 22.5\\%$.',
        },
        {
          value: 77.5,
          type: 'MISREAD',
          why: '77.5% is the sale price as a percent of the original. The decrease is $100\\% - 77.5\\% = 22.5\\%$.',
        },
      ],
    },
    {
      id: 'q03',
      difficulty: 'EASY',
      stem: 'A gym had 150 members in January. By June, the number of members had increased by 40%. How many members did the gym have in June?',
      choices: ['60', '154', '190', '210'],
      correct: 3,
      explanation:
        'A 40% increase means multiplying by 1.4: $150 \\times 1.4 = 210$ members. (Or: 40% of 150 is 60, and $150 + 60 = 210$.)\n\n“60” is just the increase, not the new total. “190” adds 40 members instead of 40%. “154” adds only 4 members, which treats 40% as if it were a tiny amount.',
      hint: 'Find 40% of 150, then decide whether the question wants the increase or the new total.',
      traps: {
        0: {
          type: 'MISREAD',
          why: '60 is the increase, 40% of 150. The question asks for the June total: $150 + 60 = 210$.',
        },
        1: {
          type: 'CALCULATION',
          why: '154 adds only 4 members, treating 40% as 4 people. 40% of 150 is $0.4 \\times 150 = 60$.',
        },
        2: {
          type: 'CONCEPT',
          why: '190 adds 40 members instead of 40% of 150. The increase is $0.4 \\times 150 = 60$.',
        },
      },
    },
    {
      id: 'q04',
      difficulty: 'MEDIUM',
      stem: 'A store raises the price of a video game by 25%. A month later, it lowers the new price by 20%. The final price is what percent of the original price?',
      choices: ['80%', '95%', '100%', '105%'],
      correct: 2,
      explanation:
        'Use multipliers. Raising by 25% multiplies by 1.25; lowering by 20% multiplies by 0.80. Combined: $1.25 \\times 0.80 = 1.00$. The final price is 100% of the original.\n\nCheck with a number: an original price of 40 dollars rises to 50 dollars, and 20% of 50 is 10, so the final price is 40 dollars again.\n\n“105%” comes from adding the percents ($+25 - 20 = +5$), but the 20% is taken from a larger price. “80%” applies only the 20% decrease, and “95%” assumes the decrease outweighs the increase; neither combines the two multipliers.',
      hint: 'Turn each change into a multiplier and multiply them.',
      traps: {
        0: {
          type: 'CALCULATION',
          why: '80% applies only the 20% decrease. The 25% increase came first, and $1.25 \\times 0.80 = 1.00$.',
        },
        1: {
          type: 'TRAP',
          why: '95% guesses that the 20% cut outweighs the 25% raise. Multiply the factors instead: $1.25 \\times 0.80 = 1.00$, so the price ends where it started.',
        },
        3: {
          type: 'METHOD',
          why: 'You added $+25 - 20 = +5$. The 20% is taken from the larger raised price, so multiply: $1.25 \\times 0.80 = 1.00$.',
        },
      },
    },
    {
      id: 'q05',
      difficulty: 'MEDIUM',
      stem: 'A high school has 1,200 students. Of these students, 45% play on at least one sports team. Of the students who play on at least one sports team, 30% play soccer. How many students at the school play soccer?',
      spr: { value: 162, display: '162' },
      explanation:
        'First find the students who play a sport: $0.45 \\times 1{,}200 = 540$. Then 30% of those play soccer: $0.30 \\times 540 = 162$.\n\nIn one step: $1{,}200 \\times 0.45 \\times 0.30 = 162$. Taking 30% of all 1,200 students (360) is wrong, because the 30% describes only the sports players.',
      hint: 'The 30% is a percent of the sports players, not of the whole school.',
      sprTraps: [
        {
          value: 360,
          type: 'METHOD',
          why: '360 is 30% of all 1,200 students. The 30% applies only to the 540 sports players.',
        },
        {
          value: 540,
          type: 'TRAP',
          why: '540 is the number who play a sport, the first step. Take 30% of 540 to find the soccer players.',
        },
      ],
    },
    {
      id: 'q06',
      difficulty: 'MEDIUM',
      stem: 'After a 15% discount, the price of a bicycle is 340 dollars. What was the price of the bicycle, in dollars, before the discount?',
      choices: ['289', '355', '391', '400'],
      correct: 3,
      explanation:
        'A 15% discount leaves 85% of the original price: $0.85p = 340$, so $p = 340 \\div 0.85 = 400$ dollars. Check: 15% of 400 is 60, and $400 - 60 = 340$.\n\n“391” adds 15% of 340 back on ($340 \\times 1.15$), but the discount was 15% of the **original** price, not of 340. “289” applies the discount a second time. “355” adds 15 dollars instead of 15%.',
      hint: 'The sale price is what percent of the original price?',
      traps: {
        0: {
          type: 'MISREAD',
          why: '289 takes another 15% off 340. The question asks for the price before the discount, which is higher than 340.',
        },
        1: {
          type: 'CONCEPT',
          why: '355 adds 15 dollars, treating 15% as a dollar amount. The sale price is 85% of the original: $0.85p = 340$.',
        },
        2: {
          type: 'METHOD',
          why: 'This adds 15% of 340. The discount was 15% of the original price, so divide: $340 \\div 0.85 = 400$.',
        },
      },
    },
    {
      id: 'q07',
      difficulty: 'HARD',
      stem: 'The value of $p$ is 40% greater than the value of $q$, and the value of $r$ is 30% less than the value of $p$. The value of $r$ is what percent of the value of $q$?',
      choices: ['70%', '98%', '100%', '110%'],
      correct: 1,
      explanation:
        'Translate each statement into a multiplier: $p = 1.40q$ and $r = 0.70p$. Substitute: $r = 0.70(1.40q) = 0.98q$. So $r$ is 98% of $q$.\n\n“110%” comes from adding the percents ($+40 - 30 = +10$), ignoring that the 30% is taken from the larger value $p$. “100%” assumes the changes roughly cancel. “70%” is $r$ as a percent of $p$, not of $q$.',
      hint: 'Write $p$ in terms of $q$, then write $r$ in terms of $p$, and substitute.',
      traps: {
        0: {
          type: 'MISREAD',
          why: '70% is $r$ as a percent of $p$. The question compares $r$ with $q$: $0.70 \\times 1.40 = 0.98$.',
        },
        2: {
          type: 'TRAP',
          why: 'The changes do not cancel. A 30% drop from a larger value removes more than 40% of $q$: $1.40 \\times 0.70 = 0.98$.',
        },
        3: {
          type: 'METHOD',
          why: 'You added $+40 - 30$. The 30% is taken from the larger value $p$, so multiply the factors instead.',
        },
      },
    },
    {
      id: 'q08',
      difficulty: 'HARD',
      stem: 'The population of a town increased by 8% from 2020 to 2021 and then decreased by $x\\%$ from 2021 to 2022. The population in 2022 was 2.6% greater than the population in 2020. What is the value of $x$?',
      spr: { value: 5, tolerance: 0.001, display: '5' },
      explanation:
        'Let the 2020 population be $P$. Then the 2022 population is $P(1.08)\\left(1 - \\frac{x}{100}\\right)$, and this equals $1.026P$.\n\nDivide by $P$: $1.08\\left(1 - \\frac{x}{100}\\right) = 1.026$, so $1 - \\frac{x}{100} = \\frac{1.026}{1.08} = 0.95$.\n\nTherefore $\\frac{x}{100} = 0.05$ and $x = 5$.\n\nSubtracting percents ($8 - 2.6 = 5.4$) gives a tempting but wrong answer, because the decrease is a percent of the larger 2021 population.',
      hint: 'Write the 2022 population as the 2020 population times two multipliers, and set it equal to the 2020 population times 1.026.',
      sprTraps: [
        {
          value: 5.4,
          type: 'METHOD',
          why: 'You subtracted the percents, $8 - 2.6$. The decrease applies to the larger 2021 population, so use multipliers.',
        },
        {
          value: 95,
          type: 'MISREAD',
          why: '0.95 is the factor kept, so 95% of the 2021 population remains. The decrease is $100 - 95 = 5$ percent.',
        },
      ],
    },
    {
      id: 'q09',
      difficulty: 'HARD',
      stem: 'A chemist has 500 grams of a salt solution that is 12% salt by mass. How many grams of pure water must be added so that the resulting solution is 8% salt by mass?',
      choices: ['125', '200', '250', '750'],
      correct: 2,
      explanation:
        'The amount of salt does not change. Salt: $0.12 \\times 500 = 60$ grams. After adding $w$ grams of water, the total mass is $500 + w$ and salt must be 8% of it: $\\frac{60}{500 + w} = 0.08$.\n\nSo $500 + w = \\frac{60}{0.08} = 750$, and $w = 250$ grams.\n\n“750” is the total mass of the new solution, not the water added. “200” is 40% of 500, which treats the 4-point drop in concentration as if it called for 40% more mass. “125” is too little water; the concentration falls from 12% to 8%, a factor of $\\frac{2}{3}$, so the total mass must grow by a factor of $\\frac{3}{2}$, which requires adding 50% of 500.',
      hint: 'The grams of salt stay the same. What total mass makes those grams of salt equal 8%?',
      traps: {
        0: {
          type: 'CONCEPT',
          why: '125 does not keep the salt fixed. The 60 grams of salt must be 8% of the new total, so the total is 750 grams.',
        },
        1: {
          type: 'METHOD',
          why: '200 treats a 4-point drop as calling for 40% more mass. Keep the 60 grams of salt fixed: $60 \\div 0.08 = 750$ total.',
        },
        3: {
          type: 'MISREAD',
          why: '750 is the total mass of the new solution. Subtract the original 500 grams to find the water added.',
        },
      },
    },
  ],
};

const ONE_VAR: SatSkill = {
  slug: 'one-variable-data',
  title: 'One-variable data: distributions and measures of center and spread',
  description:
    'Compute and compare mean, median, mode, range, and standard deviation, read frequency tables, and predict how changes to data affect each measure.',
  lesson: {
    title: 'Center and Spread of Data',
    summary:
      'Mean and median describe the center of a data set; range and standard deviation describe how spread out it is. Many SAT questions ask how these change, not just what they equal.',
    objectives: [
      'Compute mean, median, and range, including from a frequency table',
      'Explain how outliers affect the mean and the median',
      'Compare standard deviations without calculating them',
      'Use the total (mean times count) to solve missing-value problems',
    ],
    minutes: 13,
    intro:
      'Test scores, game stats, daily temperatures: a list of numbers becomes useful when you can summarize it. The SAT checks whether you can find the center of a data set, measure its spread, and reason about how those numbers react when data changes. You will almost never have to compute a standard deviation by hand, but you do need to know what it means.',
    testTip:
      'Frequency tables are a favorite. Before finding a median, write the total count and locate the middle position with cumulative counts. For standard deviation, look at how far the values sit from the mean.',
    concept: {
      heading: 'Measures of center and spread',
      paragraphs: [
        'The **mean** is the sum divided by the count. The **median** is the middle value of the ordered data (the mean of the two middle values when the count is even). The **range** is maximum minus minimum.',
        'The **standard deviation** measures the typical distance of values from the mean. Data bunched near the mean has a small standard deviation; data piled at the extremes has a large one.',
        'An **outlier** pulls the mean toward it but barely moves the median. Changing the largest value only changes the mean and range; the median stays put as long as the order of the middle values is unchanged.',
        'If every value is multiplied by $a$ and then $b$ is added, the mean becomes $a \\cdot \\text{mean} + b$, but the standard deviation becomes $|a| \\cdot \\text{SD}$: adding a constant shifts the data without spreading it.',
      ],
      math: '\\text{mean} = \\frac{\\text{sum of values}}{\\text{number of values}} \\quad\\Longrightarrow\\quad \\text{sum} = \\text{mean} \\times n',
      table: {
        headers: ['Value', 'Frequency', 'Cumulative count'],
        rows: [
          ['1', '3', '3'],
          ['2', '5', '8'],
          ['3', '4', '12'],
          ['4', '1', '13'],
        ],
      },
      tip: 'In a frequency table with 13 values, the median is the 7th value. The cumulative count shows the 7th value is 2.',
    },
    example: {
      title: 'A missing value',
      problem:
        'The mean of five quiz scores is 82. Four of the scores are 75, 90, 80, and 88. What is the fifth score?',
      steps: [
        'Total of all five scores: $5 \\times 82 = 410$.',
        'Sum of the known four: $75 + 90 + 80 + 88 = 333$.',
        'Fifth score: $410 - 333 = 77$.',
      ],
      answer: '77',
    },
    reveal: {
      prompt:
        'Data set P is 10, 10, 10, 10 and data set Q is 4, 8, 12, 16. Which has the larger standard deviation?',
      reveal:
        "Q. Every value in P equals its mean, so P's standard deviation is 0. The values in Q are spread out from their mean of 10.",
    },
    warning:
      'In a frequency table, the median is NOT the middle row of the table. Count through the frequencies to find the middle data value.',
    recap: [
      'Mean = sum ÷ count; use sum = mean × count for missing values.',
      'Median = middle value; it resists outliers.',
      'Range = max − min; standard deviation = typical distance from the mean.',
      'Adding a constant shifts the mean but does not change the spread.',
    ],
    remember: 'Outliers drag the mean, not the median.',
  },
  items: [
    {
      id: 'q01',
      difficulty: 'EASY',
      stem: "A student's scores on five history tests were 72, 85, 90, 78, and 95. What is the mean of the student's scores?",
      choices: ['78', '84', '85', '90'],
      correct: 1,
      explanation:
        'Sum: $72 + 85 + 90 + 78 + 95 = 420$. Mean: $420 \\div 5 = 84$.\n\n“85” is the median (the middle of 72, 78, 85, 90, 95), not the mean. “90” and “78” are just individual scores from the list.',
      hint: 'Add the scores and divide by how many there are.',
      traps: {
        0: {
          type: 'TRAP',
          why: '78 is one of the scores, not the mean. Add all five and divide: $420 \\div 5 = 84$.',
        },
        2: {
          type: 'MISREAD',
          why: '85 is the median, the middle score in order. The mean is the sum divided by 5.',
        },
        3: {
          type: 'CONCEPT',
          why: '90 is a single score. The mean balances all five scores: $420 \\div 5 = 84$.',
        },
      },
    },
    {
      id: 'q02',
      difficulty: 'EASY',
      stem: 'The daily high temperatures, in degrees Celsius, in a mountain town over six days were 14, 9, 22, 17, 9, and 30. What is the range of these temperatures?',
      choices: ['9', '13', '21', '30'],
      correct: 2,
      explanation:
        'Range = maximum − minimum = $30 - 9 = 21$ degrees Celsius.\n\n“9” is the minimum (and the mode). “30” is the maximum. “13” is the difference between 22 and 9, which ignores the largest value, 30.',
      hint: 'Find the largest and smallest values.',
      traps: {
        0: {
          type: 'CONCEPT',
          why: '9 is the minimum. The range measures spread: largest minus smallest, $30 - 9 = 21$.',
        },
        1: {
          type: 'CALCULATION',
          why: '$22 - 9 = 13$ misses the largest value, 30. The range is $30 - 9$.',
        },
        3: { type: 'MISREAD', why: '30 is the maximum. Subtract the minimum to get the range.' },
      },
    },
    {
      id: 'q03',
      difficulty: 'EASY',
      stem: 'The mean of six numbers is 15. Five of the numbers are 10, 12, 18, 20, and 14. What is the sixth number?',
      spr: { value: 16, display: '16' },
      explanation:
        'The sum of all six numbers is $6 \\times 15 = 90$. The five known numbers add to $10 + 12 + 18 + 20 + 14 = 74$. The sixth number is $90 - 74 = 16$.',
      hint: 'Use the mean to find the total of all six numbers.',
      sprTraps: [
        {
          value: 14.8,
          type: 'METHOD',
          why: '14.8 is the mean of the five known numbers. Use the total instead: the six numbers must add to $6 \\times 15 = 90$.',
        },
        {
          value: 15,
          type: 'TRAP',
          why: 'The sixth number need not equal the mean. It must bring the total to 90, and the other five add to 74.',
        },
      ],
    },
    {
      id: 'q04',
      difficulty: 'MEDIUM',
      passage:
        'A teacher asked 20 students how many pets they have. The results are shown in the table.\n| Number of pets | Number of students |\n| 0 | 6 |\n| 1 | 4 |\n| 2 | 5 |\n| 3 | 3 |\n| 4 | 2 |',
      stem: 'What is the median number of pets for these 20 students?',
      spr: { value: 1.5, tolerance: 0.001, display: '1.5 (or 3/2)' },
      explanation:
        'With 20 values, the median is the mean of the 10th and 11th values in order.\n\nCumulative counts: 0 pets covers students 1 to 6; 1 pet covers students 7 to 10; 2 pets covers students 11 to 15.\n\nSo the 10th value is 1 and the 11th value is 2. Median $= \\frac{1 + 2}{2} = 1.5$.\n\nThe middle row of the table (2 pets) is not the median, and neither is the mode (0 pets).',
      hint: 'Find which data values sit in positions 10 and 11 by adding the frequencies in order.',
      sprTraps: [
        {
          value: 2,
          type: 'METHOD',
          why: '2 pets is the middle row of the table, not the middle student. Count to the 10th and 11th values instead.',
        },
        {
          value: 0,
          type: 'MISREAD',
          why: '0 pets is the mode, the most common value. The median is the middle value, here the mean of the 10th and 11th.',
        },
      ],
    },
    {
      id: 'q05',
      difficulty: 'MEDIUM',
      stem: 'A data set lists the number of minutes each of 9 students spent on a homework assignment. The largest value, 48, was recorded incorrectly; the correct value is 84. When 48 is replaced by 84, which statement about the data set is true?',
      choices: [
        'The mean increases and the median does not change.',
        'The mean and the median both increase.',
        'The median increases and the mean does not change.',
        'Neither the mean nor the median changes.',
      ],
      correct: 0,
      explanation:
        'Replacing 48 with 84 increases the sum by 36, so the mean increases by $\\frac{36}{9} = 4$ minutes.\n\nThe value 48 was already the largest, and 84 is also the largest, so the ordered list keeps the same middle (5th) value. The median does not change.\n\n“The mean and the median both increase” is tempting, but the median depends only on the middle position, which is unaffected. “The median increases and the mean does not change” has it backward: the mean uses every value. “Neither the mean nor the median changes” ignores the larger sum.',
      hint: 'Which measure uses every value, and which depends only on the middle position?',
      traps: {
        1: {
          type: 'TRAP',
          why: 'The mean does increase, but the median is the 5th value in order. Making the largest value even larger leaves it alone.',
        },
        2: {
          type: 'CONCEPT',
          why: 'This reverses the two. The mean uses every value, so it rises by $36 \\div 9 = 4$; the median does not move.',
        },
        3: {
          type: 'CONCEPT',
          why: 'The sum rises by 36, so the mean must rise. Only the median stays the same.',
        },
      },
    },
    {
      id: 'q06',
      difficulty: 'MEDIUM',
      passage: 'Data set X: 4, 5, 5, 5, 6\nData set Y: 1, 3, 5, 7, 9',
      stem: 'Which statement correctly compares data sets X and Y?',
      choices: [
        'The mean of X is greater than the mean of Y.',
        'The median of Y is greater than the median of X.',
        'The standard deviation of X is greater than the standard deviation of Y.',
        'The standard deviation of Y is greater than the standard deviation of X.',
      ],
      correct: 3,
      explanation:
        'Both sets have mean 5 ($25 \\div 5$) and median 5, so the statements about the mean and median are false.\n\nIn X, every value is within 1 of the mean. In Y, values are as far as 4 from the mean. Y is more spread out, so its standard deviation is greater. (In fact, the standard deviations are about 0.63 for X and 2.83 for Y.)\n\n“The standard deviation of X is greater than the standard deviation of Y” reverses the comparison; X has three values sitting exactly at the mean.',
      hint: 'Compare how far the values in each set are from 5.',
      traps: {
        0: {
          type: 'CALCULATION',
          why: 'Both sets add to 25, so both means are $25 \\div 5 = 5$. Neither mean is greater.',
        },
        1: {
          type: 'CALCULATION',
          why: 'Both medians are 5, the middle value of each ordered list. Neither is greater.',
        },
        2: {
          type: 'CONCEPT',
          why: 'Standard deviation measures spread. X has three values exactly at 5, while Y reaches 4 away, so Y is more spread out.',
        },
      },
    },
    {
      id: 'q07',
      difficulty: 'HARD',
      stem: 'The mean of a list of 20 numbers is 64. When two numbers, 90 and $x$, are removed from the list, the mean of the remaining 18 numbers is 62. What is the value of $x$?',
      choices: ['66', '74', '82', '90'],
      correct: 1,
      explanation:
        'Original sum: $20 \\times 64 = 1{,}280$. Remaining sum: $18 \\times 62 = 1{,}116$. The two removed numbers add to $1{,}280 - 1{,}116 = 164$, so $90 + x = 164$ and $x = 74$.\n\n“66” comes from reasoning that the mean fell by 2 and so $x$ is just 2 above 64, which ignores how the sum works. “90” assumes both removed numbers are equal. “82” is the mean of the two removed numbers ($164 \\div 2$), not $x$.',
      hint: 'Convert each mean to a total by multiplying by the number of values.',
      traps: {
        0: {
          type: 'METHOD',
          why: 'A removed value does not shift the mean one for one. Work with sums: $1{,}280 - 1{,}116 = 164$, then $x = 164 - 90$.',
        },
        2: {
          type: 'MISREAD',
          why: '82 is the mean of the two removed numbers, $164 \\div 2$. The question asks for $x$, which is $164 - 90$.',
        },
        3: {
          type: 'TRAP',
          why: '90 assumes both removed numbers are equal. Their sum is 164, so $x = 164 - 90 = 74$.',
        },
      },
    },
    {
      id: 'q08',
      difficulty: 'HARD',
      passage:
        'Two coffee shops recorded the rating, from 1 to 5, given by each of 15 customers. The table shows how many customers gave each rating.\n| Rating | Shop A | Shop B |\n| 1 | 2 | 6 |\n| 2 | 3 | 2 |\n| 3 | 5 | 2 |\n| 4 | 3 | 2 |\n| 5 | 2 | 3 |',
      stem: 'Which statement correctly compares the ratings at the two shops?',
      choices: [
        'The median rating at Shop A is greater than at Shop B, and the standard deviation at Shop A is greater than at Shop B.',
        'The median ratings are equal, and the standard deviation at Shop A is less than at Shop B.',
        'The median rating at Shop A is greater than at Shop B, and the standard deviation at Shop A is less than at Shop B.',
        'The median rating at Shop A is less than at Shop B, and the standard deviation at Shop A is less than at Shop B.',
      ],
      correct: 2,
      explanation:
        "**Medians.** Each shop has 15 ratings, so the median is the 8th value. Shop A cumulative counts: 2, 5, 10, so the 8th value is 3. Shop B cumulative counts: 6, 8, so the 8th value is 2. Shop A's median (3) is greater than Shop B's (2).\n\n**Spread.** Shop A's ratings cluster around the middle rating of 3, with few extremes. Shop B's ratings pile up at the extremes (6 ones and 3 fives). Both have range 4, but Shop B's values are typically farther from their mean, so Shop B has the larger standard deviation (about 1.58 versus about 1.21 for Shop A).\n\nThe statement saying Shop A has the greater standard deviation ignores that Shop A's data bunches in the center. The statement saying the medians are equal uses the middle **row** of the table (rating 3) for both shops instead of counting to the 8th value. The statement saying Shop A's median is less reverses the median comparison.",
      hint: 'For the median, count to the 8th rating at each shop. For spread, ask which shop has more ratings far from the center.',
      traps: {
        0: {
          type: 'TRAP',
          why: 'The median part is right, but Shop A clusters at 3 while Shop B piles up at 1 and 5, so Shop B has the larger standard deviation.',
        },
        1: {
          type: 'METHOD',
          why: 'You used the middle row of the table for both shops. Count to the 8th rating: Shop A gives 3 and Shop B gives 2.',
        },
        3: {
          type: 'CALCULATION',
          why: 'Shop B reaches its 8th rating at 2 (cumulative 6, 8), and Shop A at 3. Shop A has the greater median, not the lesser.',
        },
      },
    },
    {
      id: 'q09',
      difficulty: 'HARD',
      stem: 'A data set has a mean of 12 and a standard deviation of 2.5. Each value in the data set is multiplied by 3, and then 5 is added to each result. What are the mean and standard deviation of the new data set?',
      choices: [
        'Mean 36, standard deviation 7.5',
        'Mean 41, standard deviation 12.5',
        'Mean 41, standard deviation 2.5',
        'Mean 41, standard deviation 7.5',
      ],
      correct: 3,
      explanation:
        'Multiplying every value by 3 multiplies the mean by 3 and also stretches every distance from the mean by 3, so the mean becomes 36 and the standard deviation becomes $3 \\times 2.5 = 7.5$.\n\nAdding 5 to every value shifts the whole data set up by 5. The mean becomes $36 + 5 = 41$, but distances between values (and from the mean) do not change, so the standard deviation stays 7.5.\n\n“Mean 41, standard deviation 12.5” wrongly adds 5 to the standard deviation too. “Mean 41, standard deviation 2.5” forgets that multiplying spreads the data out. “Mean 36, standard deviation 7.5” forgets to add 5 to the mean.',
      hint: 'Think about what each step does to the distances between values.',
      traps: {
        0: {
          type: 'CALCULATION',
          why: 'You multiplied but forgot to add 5 to the mean. Adding 5 to every value shifts the mean to $36 + 5 = 41$.',
        },
        1: {
          type: 'CONCEPT',
          why: 'Adding 5 shifts every value equally, so distances do not change. Only the multiplication changes the standard deviation.',
        },
        2: {
          type: 'CONCEPT',
          why: 'Multiplying by 3 stretches every distance from the mean by 3, so the standard deviation becomes $3 \\times 2.5 = 7.5$.',
        },
      },
    },
  ],
};

const TWO_VAR: SatSkill = {
  slug: 'two-variable-data',
  title: 'Two-variable data: models and scatterplots',
  description:
    'Use lines of best fit to make predictions, interpret slope and intercept in context, compute residuals, and distinguish linear from exponential patterns.',
  lesson: {
    title: 'Scatterplots, Lines of Best Fit, and Models',
    summary:
      'A line of best fit turns a cloud of points into an equation you can use for predictions. Know what the slope and intercept mean in context, and recognize when growth is exponential instead.',
    objectives: [
      'Use a line of best fit to predict values',
      'Interpret slope and y-intercept in context',
      'Compute and interpret residuals',
      'Decide whether a table shows linear or exponential change',
    ],
    minutes: 13,
    intro:
      'When two quantities are measured together, like hours of practice and free-throw percentage, a scatterplot shows how they move together. A line of best fit summarizes the trend in an equation such as $y = 2.4x + 15$. On the SAT you will plug into these models, interpret their numbers in words, and decide whether a linear or exponential model fits better.',
    testTip:
      'Interpretation questions are very common: for $y = mx + b$, the slope is the predicted change in $y$ for each increase of 1 in $x$, and $b$ is the predicted $y$ when $x = 0$. Answer choices often swap these or forget the word predicted or estimated.',
    concept: {
      heading: 'Linear and exponential models',
      paragraphs: [
        'A **linear** model $y = mx + b$ changes by the same **amount** ($m$) for each step of 1 in $x$. Equal steps in $x$ give equal **differences** in $y$.',
        'An **exponential** model $y = a(b)^x$ changes by the same **factor** ($b$) for each step of 1. Equal steps in $x$ give equal **ratios** in $y$. If $b = 1 + r$ the quantity grows by $r \\times 100\\%$ per step; if $b = 1 - r$ it decays by $r \\times 100\\%$ per step.',
        'A **residual** is actual minus predicted. A positive residual means the point lies above the line; a negative residual means it lies below.',
      ],
      math: '\\text{residual} = y_{\\text{actual}} - y_{\\text{predicted}}',
      table: {
        headers: ['x', 'Linear: y = 50 + 10x', 'Exponential: y = 50(1.2)^x'],
        rows: [
          ['0', '50', '50'],
          ['1', '60', '60'],
          ['2', '70', '72'],
          ['3', '80', '86.4'],
        ],
      },
      tip: 'Check differences for linear, ratios for exponential. Exponential growth always overtakes linear growth eventually.',
    },
    example: {
      title: 'Prediction and residual',
      problem:
        'A line of best fit for the data is $y = 3.5x + 20$, where $y$ is the predicted test score and $x$ is hours studied. A student who studied 8 hours scored 52. What is the residual for this student?',
      steps: [
        'Predicted score: $3.5(8) + 20 = 48$.',
        'Residual: actual − predicted $= 52 - 48 = 4$.',
        'The student scored 4 points higher than the model predicts, so the point is above the line.',
      ],
      answer: '4',
    },
    reveal: {
      prompt:
        'In the model $C = 0.15m + 40$, $C$ is the estimated monthly cost, in dollars, of a phone plan and $m$ is minutes of calls. What does 40 mean?',
      reveal:
        'It is the estimated monthly cost when no minutes are used: a base fee of 40 dollars.',
    },
    warning:
      'A line of best fit gives estimates, not exact values. Interpretation choices that drop words like predicted, estimated, or on average are often wrong.',
    recap: [
      'Slope: predicted change in $y$ per 1-unit increase in $x$.',
      'Intercept: predicted $y$ when $x = 0$.',
      'Residual = actual − predicted.',
      'Constant differences mean linear; constant ratios mean exponential.',
    ],
    remember: 'Linear adds the same amount; exponential multiplies by the same factor.',
  },
  items: [
    {
      id: 'q01',
      difficulty: 'EASY',
      stem: "A biology class measured the height of a bean plant every week. The line of best fit for the data is $y = 2.4x + 15$, where $y$ is the plant's height, in centimeters, and $x$ is the number of weeks since the measurements began. What height does the line of best fit predict for the plant at 10 weeks?",
      choices: ['17.4', '25', '39', '174'],
      correct: 2,
      explanation:
        'Substitute $x = 10$: $y = 2.4(10) + 15 = 24 + 15 = 39$ centimeters.\n\n“17.4” adds 2.4 and 15 without multiplying by 10. “25” adds 10 and 15. “174” multiplies $(2.4 + 15)$ by 10.',
      hint: 'Substitute the number of weeks for $x$.',
      traps: {
        0: {
          type: 'CALCULATION',
          why: 'You added 2.4 and 15 without multiplying 2.4 by the 10 weeks.',
        },
        1: {
          type: 'METHOD',
          why: '25 adds 10 and 15 and leaves out the slope. The slope 2.4 multiplies $x$: $2.4(10) + 15$.',
        },
        3: {
          type: 'CALCULATION',
          why: 'You multiplied $(2.4 + 15)$ by 10. Only the slope multiplies $x$; the 15 is added once.',
        },
      },
    },
    {
      id: 'q02',
      difficulty: 'EASY',
      stem: 'The equation $y = -3.2x + 85$ models the time $y$, in minutes, it takes a student to complete a jigsaw puzzle after $x$ practice sessions. Which statement is the best interpretation of $-3.2$ in this context?',
      choices: [
        'For each additional practice session, the predicted completion time decreases by 3.2 minutes.',
        'Before any practice, the predicted completion time is 3.2 minutes.',
        'Each practice session lasts 3.2 minutes.',
        'For each decrease of 1 minute in completion time, the number of practice sessions increases by 3.2.',
      ],
      correct: 0,
      explanation:
        'In $y = mx + b$, the slope $m$ is the change in $y$ for each increase of 1 in $x$. Here $m = -3.2$, so each additional practice session is associated with a predicted completion time that is 3.2 minutes shorter.\n\n“Before any practice, the predicted completion time is 3.2 minutes” describes the $y$-intercept, which is 85, not 3.2. “Each practice session lasts 3.2 minutes” invents a meaning the model does not have. The last statement reverses the roles of $x$ and $y$.',
      hint: 'The slope tells how $y$ changes when $x$ goes up by 1.',
      traps: {
        1: {
          type: 'CONCEPT',
          why: 'Before any practice means $x = 0$, which gives 85 minutes. $-3.2$ is the slope, not the starting time.',
        },
        2: {
          type: 'TRAP',
          why: 'Nothing in the model gives the length of a session. The slope tells how the time changes per session.',
        },
        3: {
          type: 'MISREAD',
          why: 'This reverses $x$ and $y$. The slope is the change in completion time for each additional session.',
        },
      },
    },
    {
      id: 'q03',
      difficulty: 'EASY',
      stem: 'A line of best fit for a scatterplot passes through the points $(2, 11)$ and $(8, 29)$. What is the slope of the line of best fit?',
      spr: { value: 3, display: '3' },
      explanation:
        'Slope $= \\frac{\\text{change in } y}{\\text{change in } x} = \\frac{29 - 11}{8 - 2} = \\frac{18}{6} = 3$.',
      hint: 'Divide the change in $y$ by the change in $x$.',
      sprTraps: [
        {
          value: 0.3333,
          type: 'CALCULATION',
          why: 'You divided the change in $x$ by the change in $y$. Slope is rise over run: $\\frac{18}{6} = 3$.',
        },
        {
          value: 18,
          type: 'MISREAD',
          why: '18 is the change in $y$ only. Divide it by the change in $x$, 6.',
        },
      ],
    },
    {
      id: 'q04',
      difficulty: 'MEDIUM',
      stem: 'For a set of used cars of the same model, the line of best fit $V = -1{,}150t + 21{,}400$ estimates the value $V$, in dollars, of a car that is $t$ years old. What is the best interpretation of 21,400 in this context?',
      choices: [
        'The estimated decrease in value, in dollars, each year',
        'The estimated value, in dollars, of the oldest car in the data set',
        "The estimated number of years before a car's value reaches 0 dollars",
        'The estimated value, in dollars, of a car of this model when it is new',
      ],
      correct: 3,
      explanation:
        "21,400 is the $V$-intercept: when $t = 0$, $V = 21{,}400$. A car that is 0 years old is new, so 21,400 is the estimated value, in dollars, of a new car.\n\n“The estimated decrease in value, in dollars, each year” describes the slope, 1,150. “The estimated value of the oldest car in the data set” would require substituting that car's age. “The estimated number of years before a car's value reaches 0 dollars” would be found by solving $V = 0$ (about 18.6 years), not by reading the constant.",
      hint: 'What is $V$ when $t = 0$, and what does $t = 0$ mean for a car?',
      traps: {
        0: {
          type: 'CONCEPT',
          why: 'The yearly decrease is the slope, 1,150. 21,400 is the value when $t = 0$.',
        },
        1: {
          type: 'TRAP',
          why: 'The oldest car has the largest $t$, not $t = 0$. 21,400 is the estimate at $t = 0$, a new car.',
        },
        2: {
          type: 'MISREAD',
          why: 'Years until the value hits 0 come from solving $V = 0$, about 18.6 years. The constant is the starting value.',
        },
      },
    },
    {
      id: 'q05',
      difficulty: 'MEDIUM',
      passage:
        'A scientist recorded the number of bacteria in a sample at the start of each hour.\n| Hour, $x$ | 0 | 1 | 2 | 3 | 4 |\n| Bacteria, $y$ | 200 | 240 | 288 | 345.6 | 414.72 |',
      stem: 'Which equation best models the data in the table?',
      choices: ['$y = 200 + 40x$', '$y = 200(0.2)^x$', '$y = 240(1.2)^x$', '$y = 200(1.2)^x$'],
      correct: 3,
      explanation:
        'Check differences: $240 - 200 = 40$, $288 - 240 = 48$, $345.6 - 288 = 57.6$. The differences grow, so the change is not linear.\n\nCheck ratios: $\\frac{240}{200} = 1.2$, $\\frac{288}{240} = 1.2$, $\\frac{345.6}{288} = 1.2$, $\\frac{414.72}{345.6} = 1.2$. The ratio is constant, so the model is exponential with starting value 200 (at $x = 0$) and growth factor 1.2: $y = 200(1.2)^x$.\n\n“$y = 200 + 40x$” fits only the first two points. “$y = 200(0.2)^x$” uses the growth rate 0.2 instead of the factor 1.2, which would make the count shrink. “$y = 240(1.2)^x$” uses the value at $x = 1$ as the starting value.',
      hint: 'Look at the ratio of consecutive $y$-values.',
      traps: {
        0: {
          type: 'METHOD',
          why: 'This fits only the first two points. The differences 40, 48, 57.6 grow, so the data are exponential.',
        },
        1: {
          type: 'CONCEPT',
          why: '0.2 is the growth rate. The factor is $1 + 0.2 = 1.2$; a factor of 0.2 would make the count shrink.',
        },
        2: {
          type: 'MISREAD',
          why: '240 is the value at $x = 1$. The starting value is $y$ at $x = 0$, which is 200.',
        },
      },
    },
    {
      id: 'q06',
      difficulty: 'MEDIUM',
      stem: 'The line of best fit for a data set is $y = 1.5x + 4$. One data point in the set is $(6, 15.2)$. What is the residual for this data point? (The residual is the actual $y$-value minus the $y$-value predicted by the line.)',
      spr: { value: 2.2, tolerance: 0.001, display: '2.2' },
      explanation:
        'Predicted value at $x = 6$: $1.5(6) + 4 = 9 + 4 = 13$.\n\nResidual: actual − predicted $= 15.2 - 13 = 2.2$. The point lies 2.2 units above the line.\n\nComputing predicted − actual gives $-2.2$, which has the wrong sign.',
      hint: 'Find the predicted $y$ at $x = 6$ first.',
      sprTraps: [
        {
          value: -2.2,
          type: 'CALCULATION',
          why: 'You computed predicted minus actual. The residual is actual minus predicted: $15.2 - 13 = 2.2$.',
        },
        {
          value: 13,
          type: 'MISREAD',
          why: '13 is the predicted value at $x = 6$. The residual is the gap between the actual value and this prediction.',
        },
      ],
    },
    {
      id: 'q07',
      difficulty: 'HARD',
      stem: 'The number of frogs in a wetland is modeled by $P = 5{,}400(0.81)^{t/2}$, where $t$ is the number of years since 2018. According to the model, by what percent does the number of frogs decrease each year?',
      choices: ['9.5%', '10%', '19%', '81%'],
      correct: 1,
      explanation:
        'Rewrite the model with an annual factor: $(0.81)^{t/2} = \\left((0.81)^{1/2}\\right)^t = (0.9)^t$. So $P = 5{,}400(0.9)^t$, and each year the population is multiplied by 0.9, which is a decrease of $1 - 0.9 = 0.10$, or 10% per year.\n\n“19%” is the decrease every **2 years** ($1 - 0.81$). “9.5%” halves 19%, but percent changes compound, so they cannot be split evenly. “81%” is the percent that **remains** after 2 years, not a decrease.',
      hint: 'What single factor, applied twice, gives 0.81?',
      traps: {
        0: {
          type: 'METHOD',
          why: 'You halved 19%. Percent changes compound, so find the yearly factor as $\\sqrt{0.81} = 0.9$.',
        },
        2: {
          type: 'MISREAD',
          why: '19% is the decrease every 2 years, since the exponent is $\\frac{t}{2}$. Per year, the factor is $\\sqrt{0.81} = 0.9$.',
        },
        3: {
          type: 'CONCEPT',
          why: '81% is the part that remains after 2 years, not the decrease.',
        },
      },
    },
    {
      id: 'q08',
      difficulty: 'HARD',
      stem: 'A line of best fit for a data set has a $y$-intercept of 14.5 and predicts a $y$-value of 32.5 when $x = 12$. One data point in the set has an $x$-value of 20 and a residual of $-3$. What is the $y$-value of this data point? (A residual is the actual value minus the predicted value.)',
      choices: ['38.5', '41.5', '44.5', '47.5'],
      correct: 1,
      explanation:
        'Slope: $\\frac{32.5 - 14.5}{12 - 0} = \\frac{18}{12} = 1.5$, so the line is $y = 1.5x + 14.5$.\n\nPredicted value at $x = 20$: $1.5(20) + 14.5 = 44.5$.\n\nResidual $= \\text{actual} - \\text{predicted}$, so $-3 = \\text{actual} - 44.5$ and the actual value is $41.5$.\n\n“44.5” is the predicted value, not the actual one. “47.5” adds 3 instead of subtracting (it treats the residual as predicted − actual). “38.5” subtracts 3 twice or uses a wrong slope.',
      hint: 'Find the equation of the line, then use residual = actual − predicted.',
      traps: {
        0: {
          type: 'CALCULATION',
          why: '38.5 is 6 below the predicted 44.5, as if the residual were applied twice. Actual $= 44.5 + (-3) = 41.5$.',
        },
        2: {
          type: 'TRAP',
          why: '44.5 is the predicted value at $x = 20$. Apply the residual to get the actual value.',
        },
        3: {
          type: 'CONCEPT',
          why: 'You added 3, treating the residual as predicted minus actual. Here actual $=$ predicted $+$ residual.',
        },
      },
    },
    {
      id: 'q09',
      difficulty: 'HARD',
      stem: 'Two savings accounts each start with 1,000 dollars. The value of Account L after $t$ years is $L(t) = 1{,}000 + 60t$, and the value of Account E after $t$ years is $E(t) = 1{,}000(1.05)^t$. What is the smallest whole number of years $t$ for which the value of Account E is greater than the value of Account L?',
      choices: ['7', '8', '9', '10'],
      correct: 2,
      explanation:
        'Account L grows by a constant 60 dollars per year; Account E grows by 5% per year, which starts at only 50 dollars but keeps increasing. Compare values near the crossover:\n\n| $t$ | $L(t)$ | $E(t)$ |\n| 7 | 1,420 | about 1,407.10 |\n| 8 | 1,480 | about 1,477.46 |\n| 9 | 1,540 | about 1,551.33 |\n\nAt $t = 8$, E is still slightly less than L. At $t = 9$, E exceeds L for the first time. So $t = 9$.\n\n“8” is tempting because the values are very close at 8 years, but $1{,}477.46 < 1{,}480$. “10” is the first year when E clearly exceeds L by a wide margin, but not the first year it exceeds L. “7” ignores that exponential growth starts slower here (50 dollars in the first year versus 60).',
      hint: 'Evaluate both functions for several whole-number values of $t$ near where they might cross.',
      traps: {
        0: {
          type: 'CONCEPT',
          why: 'Exponential growth starts slower here: 5% of 1,000 is 50 dollars, less than 60. At $t = 7$, E is about 1,407 and L is 1,420.',
        },
        1: {
          type: 'CALCULATION',
          why: 'At $t = 8$, E is about 1,477.46, just under 1,480. Compute carefully: E first exceeds L at $t = 9$.',
        },
        3: {
          type: 'MISREAD',
          why: 'E is ahead at $t = 10$, but the question asks for the smallest such year, which is 9.',
        },
      },
    },
  ],
};

const PROBABILITY: SatSkill = {
  slug: 'probability',
  title: 'Probability and conditional probability',
  description:
    'Find probabilities from counts and two-way tables, compute conditional probabilities by restricting to a group, and use probabilities to predict expected counts.',
  lesson: {
    title: 'Probability and Two-Way Tables',
    summary:
      'Probability is favorable outcomes over total outcomes. Conditional probability just changes what counts as the total: the group named after the word given or among.',
    objectives: [
      'Compute simple probabilities from counts',
      'Read two-way tables and find joint and marginal probabilities',
      'Compute conditional probabilities by choosing the correct denominator',
      'Use a probability to estimate an expected count',
    ],
    minutes: 12,
    intro:
      'Will it rain? What are the chances a randomly chosen student takes the bus? SAT probability questions are mostly about counting carefully, especially in two-way tables. The hard part is almost never the arithmetic; it is choosing the right total to divide by.',
    testTip:
      "In conditional probability questions, underline the condition (the phrase after given, if, or among). That group's total is your denominator.",
    concept: {
      heading: 'Choosing the right denominator',
      paragraphs: [
        'For equally likely outcomes, $P(\\text{event}) = \\frac{\\text{number of favorable outcomes}}{\\text{total number of outcomes}}$.',
        'A **two-way table** sorts people or things by two categories at once. To find a **conditional probability** such as P(senior given owns a car), restrict to the row or column of the condition (car owners) and ask what fraction of that group are seniors.',
        'If an event has probability $p$, then in $n$ trials you expect about $p \\cdot n$ occurrences. For **independent** events, multiply probabilities: $P(A \\text{ and } B) = P(A) \\cdot P(B)$.',
      ],
      math: 'P(A \\mid B) = \\frac{\\text{number in both } A \\text{ and } B}{\\text{number in } B}',
      table: {
        headers: ['', 'Owns a car', 'No car', 'Total'],
        rows: [
          ['Junior', '6', '54', '60'],
          ['Senior', '24', '36', '60'],
          ['Total', '30', '90', '120'],
        ],
      },
      tip: 'P(senior given owns a car) = 24/30 = 0.8, but P(owns a car given senior) = 24/60 = 0.4. Same numerator, different denominators.',
    },
    example: {
      title: 'Conditional probability from a table',
      problem:
        'Using the table above, a student who does not own a car is chosen at random. What is the probability that the student is a junior?',
      steps: [
        'The condition is does not own a car, so the denominator is the No car total: 90.',
        'Juniors with no car: 54.',
        'Probability: $\\frac{54}{90} = \\frac{3}{5} = 0.6$.',
      ],
      answer: '$\\frac{3}{5}$',
    },
    reveal: {
      prompt:
        'A factory finds that 2% of its phone cases have a scratch. About how many scratched cases should it expect in a batch of 1,500?',
      reveal: '$0.02 \\times 1{,}500 = 30$ scratched cases.',
    },
    warning:
      'P(A given B) and P(B given A) are usually different. Swapping them is the most common wrong answer on the SAT.',
    recap: [
      'Probability = favorable ÷ total.',
      "Conditional: the condition's group is the new total.",
      'Expected count = probability × number of trials.',
      'Independent events: multiply probabilities.',
    ],
    remember: 'Given means: shrink the world to that group first.',
  },
  items: [
    {
      id: 'q01',
      difficulty: 'EASY',
      stem: 'A bag contains 5 red marbles, 7 blue marbles, and 8 green marbles. One marble is chosen at random. What is the probability that the marble is blue?',
      choices: ['$\\frac{7}{20}$', '$\\frac{7}{13}$', '$\\frac{1}{3}$', '$\\frac{13}{20}$'],
      correct: 0,
      explanation:
        'There are $5 + 7 + 8 = 20$ marbles, and 7 are blue, so the probability is $\\frac{7}{20}$.\n\n“$\\frac{7}{13}$” divides by the number of marbles that are not blue. “$\\frac{1}{3}$” assumes each color is equally likely, ignoring the counts. “$\\frac{13}{20}$” is the probability of **not** choosing blue.',
      hint: 'Divide the number of blue marbles by the total number of marbles.',
      traps: {
        1: {
          type: 'METHOD',
          why: 'You divided by the 13 marbles that are not blue. The denominator is the total, 20.',
        },
        2: {
          type: 'CONCEPT',
          why: 'The three colors are not equally likely because their counts differ. Use $\\frac{7}{20}$.',
        },
        3: { type: 'MISREAD', why: '$\\frac{13}{20}$ is the probability of not choosing blue.' },
      },
    },
    {
      id: 'q02',
      difficulty: 'EASY',
      passage:
        'A survey asked 100 students whether they prefer cats or dogs.\n| | Prefers cats | Prefers dogs | Total |\n| Grade 9 | 18 | 32 | 50 |\n| Grade 10 | 27 | 23 | 50 |\n| Total | 45 | 55 | 100 |',
      stem: 'If one of the surveyed students is selected at random, what is the probability that the student prefers dogs?',
      choices: ['0.32', '0.45', '0.55', '0.64'],
      correct: 2,
      explanation:
        '55 of the 100 students prefer dogs, so the probability is $\\frac{55}{100} = 0.55$.\n\n“0.45” is the probability of preferring cats. “0.32” uses only the 32 grade 9 dog lovers out of 100. “0.64” is $\\frac{32}{50}$, the probability that a grade 9 student prefers dogs, which is a conditional probability the question does not ask for.',
      hint: 'The student is chosen from all 100 students; use the total row.',
      traps: {
        0: {
          type: 'MISREAD',
          why: '0.32 uses only the grade 9 students who prefer dogs. All 55 dog lovers count.',
        },
        1: {
          type: 'MISREAD',
          why: '0.45 is the probability of preferring cats, from the other column of the total row.',
        },
        3: {
          type: 'TRAP',
          why: '0.64 is $\\frac{32}{50}$, the probability among grade 9 students only. The student is chosen from all 100.',
        },
      },
    },
    {
      id: 'q03',
      difficulty: 'EASY',
      stem: 'A fair six-sided die with faces numbered 1 through 6 is rolled once. What is the probability that the number rolled is greater than 4?',
      spr: { value: 0.3333, tolerance: 0.001, display: '1/3' },
      explanation:
        'The outcomes greater than 4 are 5 and 6: two outcomes out of six equally likely outcomes. The probability is $\\frac{2}{6} = \\frac{1}{3}$ (entered as 1/3 or .3333).\n\nCounting 4 as greater than 4 would give $\\frac{3}{6}$, which is incorrect.',
      hint: 'List the outcomes that are strictly greater than 4.',
      sprTraps: [
        {
          value: 0.5,
          type: 'MISREAD',
          why: 'Greater than 4 does not include 4. Only 5 and 6 count, so the probability is $\\frac{2}{6}$.',
        },
        {
          value: 2,
          type: 'MISREAD',
          why: '2 is the number of favorable outcomes. Divide by the 6 possible outcomes to get a probability.',
        },
      ],
    },
    {
      id: 'q04',
      difficulty: 'MEDIUM',
      passage:
        'A city surveyed 200 residents about whether they use its transit app daily.\n| | Uses app daily | Does not use app daily | Total |\n| Under 30 | 64 | 16 | 80 |\n| 30 or older | 48 | 72 | 120 |\n| Total | 112 | 88 | 200 |',
      stem: 'If a surveyed resident who uses the app daily is selected at random, what is the probability that the resident is under 30?',
      choices: ['$\\frac{8}{25}$', '$\\frac{2}{5}$', '$\\frac{4}{5}$', '$\\frac{4}{7}$'],
      correct: 3,
      explanation:
        'The condition is uses the app daily, so the denominator is the 112 daily users. Of these, 64 are under 30: $\\frac{64}{112} = \\frac{4}{7}$.\n\n“$\\frac{4}{5}$” is $\\frac{64}{80}$, the probability that an under-30 resident uses the app daily; it reverses the condition. “$\\frac{8}{25}$” is $\\frac{64}{200}$, which divides by everyone surveyed. “$\\frac{2}{5}$” is $\\frac{80}{200}$, the fraction of all residents who are under 30.',
      hint: "Which group is the resident selected from? Use that group's total as the denominator.",
      traps: {
        0: {
          type: 'METHOD',
          why: '$\\frac{64}{200}$ divides by everyone surveyed. The resident is chosen from the 112 daily users.',
        },
        1: {
          type: 'MISREAD',
          why: '$\\frac{80}{200}$ is the fraction of all residents under 30. It ignores the condition that the resident uses the app daily.',
        },
        2: {
          type: 'TRAP',
          why: '$\\frac{64}{80}$ reverses the condition: it is the chance an under-30 resident uses the app daily.',
        },
      },
    },
    {
      id: 'q05',
      difficulty: 'MEDIUM',
      stem: 'On any given school day, the probability that a certain bus arrives late is 0.2, and whether it is late on one day does not affect any other day. What is the probability that the bus is on time on both Monday and Tuesday?',
      spr: { value: 0.64, tolerance: 0.001, display: '0.64 (or 16/25)' },
      explanation:
        'The probability the bus is on time on a given day is $1 - 0.2 = 0.8$. Because the days are independent, multiply: $0.8 \\times 0.8 = 0.64$.\n\nAnswering $0.6$ (subtracting $0.2$ twice from 1) or $0.04$ (the probability of being late both days) are common mistakes.',
      hint: 'First find the probability of being on time on one day.',
      sprTraps: [
        {
          value: 0.6,
          type: 'METHOD',
          why: 'You subtracted 0.2 twice. Independent events multiply: $0.8 \\times 0.8 = 0.64$.',
        },
        {
          value: 0.04,
          type: 'MISREAD',
          why: '0.04 is the chance the bus is late both days. The question asks for on time both days.',
        },
        {
          value: 0.8,
          type: 'TRAP',
          why: '0.8 is the chance of being on time on one day. Multiply by 0.8 again for the second day.',
        },
      ],
    },
    {
      id: 'q06',
      difficulty: 'MEDIUM',
      stem: 'A quality inspector finds that, on average, 3 out of every 250 light bulbs produced at a factory are defective. Based on this rate, how many defective bulbs would be expected in a shipment of 4,000 bulbs?',
      choices: ['12', '48', '75', '120'],
      correct: 1,
      explanation:
        'The probability that a bulb is defective is $\\frac{3}{250} = 0.012$. Expected number: $0.012 \\times 4{,}000 = 48$ bulbs.\n\n“12” is $\\frac{3}{250} \\times 1{,}000$, a calculation for only 1,000 bulbs. “120” uses $\\frac{3}{100}$ instead of $\\frac{3}{250}$. “75” does not use the rate of 3 defects per 250 bulbs; scaling that rate to 4,000 bulbs gives 48.',
      hint: 'Find the fraction of bulbs that are defective, then multiply by 4,000.',
      traps: {
        0: {
          type: 'CALCULATION',
          why: '12 is the expected number in 1,000 bulbs. The shipment has 4,000, so multiply $\\frac{3}{250}$ by 4,000.',
        },
        2: {
          type: 'METHOD',
          why: '75 does not come from the defect rate. Multiply the fraction defective by the shipment: $\\frac{3}{250} \\times 4{,}000 = 48$.',
        },
        3: {
          type: 'CALCULATION',
          why: '120 uses 3 out of 100 instead of 3 out of 250. $\\frac{3}{250} = 0.012$, not 0.03.',
        },
      },
    },
    {
      id: 'q07',
      difficulty: 'HARD',
      stem: 'Of the 300 students at a school, 40% are in the band. Of the band students, 25% also play a school sport. Of the students not in the band, 60% play a school sport. If a student who plays a school sport is selected at random, what is the probability that the student is in the band?',
      choices: ['$\\frac{1}{10}$', '$\\frac{5}{23}$', '$\\frac{1}{4}$', '$\\frac{23}{50}$'],
      correct: 1,
      explanation:
        'Build the counts.\n\nBand: $0.40 \\times 300 = 120$ students. Band and sport: $0.25 \\times 120 = 30$.\n\nNot band: $300 - 120 = 180$. Not band and sport: $0.60 \\times 180 = 108$.\n\nTotal sport players: $30 + 108 = 138$.\n\nGiven the student plays a sport: $P = \\frac{30}{138} = \\frac{5}{23} \\approx 0.217$.\n\n“$\\frac{1}{4}$” is the probability that a band student plays a sport, which reverses the condition. “$\\frac{1}{10}$” is $\\frac{30}{300}$, the probability that a student from the whole school is in band and plays a sport. “$\\frac{23}{50}$” is $\\frac{138}{300}$, the probability that a randomly chosen student plays a sport.',
      hint: 'Turn every percent into a count, then restrict to the students who play a sport.',
      traps: {
        0: {
          type: 'METHOD',
          why: '$\\frac{30}{300}$ uses the whole school as the denominator. Given the student plays a sport, divide by the 138 players.',
        },
        2: {
          type: 'TRAP',
          why: '$\\frac{1}{4}$ is the chance a band student plays a sport. The question reverses that: band among sport players.',
        },
        3: {
          type: 'MISREAD',
          why: '$\\frac{138}{300}$ is the chance a random student plays a sport. You need the band share of those 138.',
        },
      },
    },
    {
      id: 'q08',
      difficulty: 'HARD',
      stem: 'A bag contains only red chips and blue chips, and 12 of the chips are red. If 6 blue chips are added to the bag, the probability of randomly selecting a red chip becomes $\\frac{2}{5}$. How many blue chips were in the bag before the 6 blue chips were added?',
      spr: { value: 12, display: '12' },
      explanation:
        'Let $b$ be the original number of blue chips. After adding 6, there are $12 + b + 6 = b + 18$ chips, and 12 are red:\n\n$\\frac{12}{b + 18} = \\frac{2}{5}$.\n\nCross-multiply: $60 = 2b + 36$, so $2b = 24$ and $b = 12$.\n\nCheck: after adding, there are 12 red and 18 blue chips, and $\\frac{12}{30} = \\frac{2}{5}$. A common slip is to answer 18, the number of blue chips **after** the addition.',
      hint: 'Write the new total number of chips in terms of the original number of blue chips.',
      sprTraps: [
        {
          value: 18,
          type: 'MISREAD',
          why: '18 is the number of blue chips after 6 were added. The question asks how many there were before.',
        },
        {
          value: 24,
          type: 'CALCULATION',
          why: 'The total must include the 12 red chips. $\\frac{12}{b + 6} = \\frac{2}{5}$ leaves them out; use $\\frac{12}{b + 18}$.',
        },
      ],
    },
    {
      id: 'q09',
      difficulty: 'HARD',
      passage:
        'A teacher recorded whether each of 100 students attended an optional review session and whether the student passed the unit test.\n| | Passed | Failed | Total |\n| Attended review | 42 | 8 | 50 |\n| Did not attend | 33 | 17 | 50 |\n| Total | 75 | 25 | 100 |',
      stem: 'The probability that a randomly selected student who failed did not attend the review is how many times the probability that a randomly selected student who attended the review failed?',
      choices: ['0.68', '2.125', '4.25', '8.5'],
      correct: 2,
      explanation:
        'First probability: given the student failed (25 students), 17 did not attend: $\\frac{17}{25} = 0.68$.\n\nSecond probability: given the student attended (50 students), 8 failed: $\\frac{8}{50} = 0.16$.\n\nRatio: $\\frac{0.68}{0.16} = 4.25$.\n\n“0.68” is only the first probability. “2.125” is $\\frac{17}{8}$, which compares counts and ignores that the two groups have different totals (25 and 50). “8.5” divides 0.68 by $\\frac{8}{100}$, using all 100 students as the denominator for the second probability instead of the 50 who attended.',
      hint: 'Each probability has its own condition. Identify the group (and its total) for each one before dividing.',
      traps: {
        0: {
          type: 'TRAP',
          why: '0.68 is the first probability alone. Divide it by the second, $\\frac{8}{50} = 0.16$.',
        },
        1: {
          type: 'METHOD',
          why: '$\\frac{17}{8}$ compares counts. The groups have different totals, 25 and 50, so compare probabilities instead.',
        },
        3: {
          type: 'MISREAD',
          why: 'You used all 100 students for the second probability. Given the student attended, divide by 50: $\\frac{8}{50} = 0.16$.',
        },
      },
    },
  ],
};

const INFERENCE: SatSkill = {
  slug: 'inference-margin-of-error',
  title: 'Inference from sample statistics and margin of error',
  description:
    'Use a random sample to estimate a population value, interpret a margin of error as a range of plausible values, and know what affects the margin of error.',
  lesson: {
    title: 'Samples, Estimates, and Margin of Error',
    summary:
      'A random sample lets you estimate a value for a whole population. The margin of error turns that estimate into a range of plausible values.',
    objectives: [
      'Use a sample proportion or mean to estimate a population total',
      'Build and interpret the interval estimate ± margin of error',
      "Identify which population a sample's results apply to",
      'Explain how sample size affects the margin of error',
    ],
    minutes: 11,
    intro:
      'Pollsters cannot ask every voter, and scientists cannot test every fish in a lake. Instead they study a **random sample** and use it to estimate a value for the whole **population**. Because a sample is only part of the population, the estimate comes with a **margin of error**. The SAT tests whether you can use and interpret these estimates without claiming more than the data supports.',
    testTip:
      'These questions are usually about wording. The correct choice says something is plausible for the population the sample came from. Wrong choices claim certainty, describe individuals instead of the mean, or extend the result to a different population.',
    concept: {
      heading: 'From sample to population',
      paragraphs: [
        'If a random sample of 200 students shows 30% take the bus, the best estimate for the whole school is also 30%. To estimate a count, multiply: $0.30 \\times (\\text{school size})$.',
        'With a margin of error $m$, the plausible values for the population value are $\\text{estimate} - m$ to $\\text{estimate} + m$. Values outside this interval are not plausible; values inside are all plausible, so you cannot single one out.',
        'A margin of error is about the population **mean or proportion**, not about individual members. Larger random samples give **smaller** margins of error; more variable data gives larger ones.',
        "Results apply only to the population that was sampled. A random sample of one school's students says nothing reliable about students at other schools.",
      ],
      math: '\\text{plausible interval} = \\text{sample estimate} \\pm \\text{margin of error}',
      tip: 'If the interval contains a value, you cannot rule that value out. If it does not, the value is not plausible.',
    },
    example: {
      title: 'Interpreting a poll',
      problem:
        "A random sample of 600 voters in a county found that 47% support a new park, with a margin of error of 4%. Can we conclude that less than half of the county's voters support the park?",
      steps: [
        'Interval: $47\\% - 4\\% = 43\\%$ to $47\\% + 4\\% = 51\\%$.',
        'The interval includes values above 50%, such as 50.5%.',
        'So it is plausible that more than half support the park; we cannot conclude that less than half do.',
      ],
      answer: 'No. Plausible values range from 43% to 51%, which includes values above 50%.',
    },
    reveal: {
      prompt:
        'A random sample of 50 trees in a forest has a mean height of 18 meters with a margin of error of 1.5 meters. Does this mean every tree is between 16.5 and 19.5 meters tall?',
      reveal:
        'No. The interval is about the **mean** height of all trees in the forest. Individual trees can be much shorter or taller.',
    },
    warning:
      'Do not apply the interval to individual members, and do not generalize to a population that was not sampled.',
    recap: [
      'Sample proportion × population size estimates a count.',
      'Estimate ± margin of error gives the plausible values.',
      'The interval describes the population mean or proportion, not individuals.',
      'Bigger random samples shrink the margin of error.',
    ],
    remember: 'Plausible, not proven: the population value is likely somewhere in the interval.',
  },
  items: [
    {
      id: 'q01',
      difficulty: 'EASY',
      stem: 'A random sample of 400 voters in a city found that 58% support building a new library. The margin of error for this estimate is 4 percentage points. Which of the following is the most plausible range for the percent of all voters in the city who support building the library?',
      choices: [
        'Between 50% and 58%',
        'Between 54% and 62%',
        'Between 56% and 60%',
        'Between 58% and 62%',
      ],
      correct: 1,
      explanation:
        'The plausible range is the estimate plus or minus the margin of error: $58\\% - 4\\% = 54\\%$ to $58\\% + 4\\% = 62\\%$.\n\n“Between 58% and 62%” only adds the margin of error. “Between 56% and 60%” uses half the margin of error on each side. “Between 50% and 58%” subtracts twice the margin and does not extend above the estimate.',
      hint: 'Go the margin of error below and above the sample percent.',
      traps: {
        0: {
          type: 'CALCULATION',
          why: 'You went 8 points below 58% and none above. The range is 4 points on each side: 54% to 62%.',
        },
        2: {
          type: 'METHOD',
          why: 'This uses only 2 points on each side. The full margin of error, 4 points, goes both above and below 58%.',
        },
        3: {
          type: 'CONCEPT',
          why: 'You only added the margin of error. It goes both ways, so the range starts 4 points below 58% as well.',
        },
      },
    },
    {
      id: 'q02',
      difficulty: 'EASY',
      stem: 'A town has 6,000 households. In a random sample of 150 households in the town, 18% have a dog. Based on the sample, which of the following is the best estimate of the number of households in the town that have a dog?',
      choices: ['18', '27', '1,080', '4,920'],
      correct: 2,
      explanation:
        'Because the sample was random, apply the sample percent to the whole town: $0.18 \\times 6{,}000 = 1{,}080$ households.\n\n“27” is $0.18 \\times 150$, the number of sampled households with a dog. “18” is the percent, not a count. “4,920” is the estimated number of households **without** a dog.',
      hint: "Apply the sample's percent to the total number of households in the town.",
      traps: {
        0: {
          type: 'CONCEPT',
          why: '18 is the sample percent, not a number of households. Apply it to the town: $0.18 \\times 6{,}000$.',
        },
        1: {
          type: 'TRAP',
          why: '27 is the number of households with a dog in the sample of 150. Apply 18% to all 6,000 households.',
        },
        3: { type: 'MISREAD', why: '4,920 is the estimate of households without a dog.' },
      },
    },
    {
      id: 'q03',
      difficulty: 'EASY',
      stem: 'A school newspaper plans to estimate the percent of students at the school who read the paper. Which change to its survey would most likely decrease the margin of error of its estimate?',
      choices: [
        'Increasing the number of randomly selected students from 60 to 240',
        'Surveying only students who volunteer to answer',
        'Surveying only the students on the newspaper staff',
        'Decreasing the number of randomly selected students from 60 to 30',
      ],
      correct: 0,
      explanation:
        'For random samples, a larger sample size gives a smaller margin of error, because larger samples tend to vary less from the true population value. Increasing from 60 to 240 randomly selected students is the change that decreases the margin of error.\n\n“Decreasing the number of randomly selected students from 60 to 30” would increase the margin of error. Surveying volunteers or newspaper staff makes the sample non-random and biased; that problem cannot be fixed by a margin of error at all.',
      hint: 'What happens to the precision of an estimate as you collect more random data?',
      traps: {
        1: {
          type: 'CONCEPT',
          why: 'Volunteers make the sample biased, not more precise. The margin of error shrinks with a larger random sample.',
        },
        2: {
          type: 'CONCEPT',
          why: 'Newspaper staff all read the paper, so this biases the estimate. It does not make a random sample larger.',
        },
        3: {
          type: 'TRAP',
          why: 'The word decreasing echoes the question, but a smaller sample makes the margin of error larger, not smaller.',
        },
      },
    },
    {
      id: 'q04',
      difficulty: 'MEDIUM',
      stem: 'An animal shelter network randomly selected 80 of the dogs in its care and weighed them. The mean weight of the dogs in the sample was 22.4 kilograms, with an associated margin of error of 1.6 kilograms. Which statement is the most appropriate conclusion?',
      choices: [
        'Every dog in the shelter network weighs between 20.8 and 24.0 kilograms.',
        'Most dogs in the shelter network weigh between 20.8 and 24.0 kilograms.',
        'The mean weight of all dogs in the country is plausibly between 20.8 and 24.0 kilograms.',
        'The mean weight of all dogs in the shelter network is plausibly between 20.8 and 24.0 kilograms.',
      ],
      correct: 3,
      explanation:
        'The interval is $22.4 \\pm 1.6$, or 20.8 to 24.0 kilograms. A margin of error describes plausible values for the **mean** of the population that was sampled, which is the dogs in the shelter network.\n\n“Every dog…” and “Most dogs…” describe individual dogs; the interval says nothing about how many dogs fall in it. “The mean weight of all dogs in the country…” generalizes beyond the population that was sampled.',
      hint: 'Does a margin of error describe individuals or a mean? And which population was sampled?',
      traps: {
        0: {
          type: 'CONCEPT',
          why: 'A margin of error describes the mean, not individual dogs. Many dogs can weigh far outside 20.8 to 24.0 kilograms.',
        },
        1: {
          type: 'TRAP',
          why: 'Sounds cautious, but the interval still says nothing about how many individual dogs fall in it. It describes the mean.',
        },
        2: {
          type: 'TRAP',
          why: 'The sample came from the shelter network only, so the result cannot be extended to all dogs in the country.',
        },
      },
    },
    {
      id: 'q05',
      difficulty: 'MEDIUM',
      stem: 'To check quality, a phone manufacturer randomly selected 250 phones from a production run of 9,500 phones and found that 6 of the selected phones were defective. Based on this sample, how many phones in the entire production run would be expected to be defective?',
      spr: { value: 228, display: '228' },
      explanation:
        'The sample defect rate is $\\frac{6}{250} = 0.024$, or 2.4%. Apply it to the whole run: $0.024 \\times 9{,}500 = 228$ phones.',
      hint: 'Find the fraction of sampled phones that were defective.',
      sprTraps: [
        {
          value: 2.4,
          type: 'MISREAD',
          why: '2.4 is the defect rate as a percent. Apply it to the run: $0.024 \\times 9{,}500 = 228$ phones.',
        },
        {
          value: 38,
          type: 'TRAP',
          why: '38 is the number of groups of 250 in 9,500. Each group is expected to have 6 defective phones, so multiply by 6.',
        },
      ],
    },
    {
      id: 'q06',
      difficulty: 'MEDIUM',
      stem: "A researcher selected a random sample of 500 cardholders of a city's public library and asked how many books they read last month. The researcher wants to generalize the results. To which population can the results most appropriately be generalized?",
      choices: [
        'All residents of the city',
        'All people who read books in the country',
        "All cardholders of the city's public library",
        'Only the 500 cardholders who were surveyed',
      ],
      correct: 2,
      explanation:
        "The sample was drawn at random from the city's library cardholders, so the results generalize to that population: all cardholders of the city's public library.\n\n“All residents of the city” includes many people who are not cardholders; they had no chance of being selected and may read less. “All people who read books in the country” goes far beyond the sampled group. “Only the 500 cardholders who were surveyed” is too narrow: the purpose of random sampling is to allow generalization to the whole sampled population.",
      hint: 'Who had a chance of being selected?',
      traps: {
        0: {
          type: 'TRAP',
          why: 'Only cardholders could be chosen. Residents without cards had no chance of selection and may read less.',
        },
        1: {
          type: 'TRAP',
          why: 'Cardholders of one city library cannot represent all readers across the country.',
        },
        3: {
          type: 'CONCEPT',
          why: 'Random sampling is what lets results extend beyond the people surveyed, to all cardholders.',
        },
      },
    },
    {
      id: 'q07',
      difficulty: 'HARD',
      stem: 'A random sample of likely voters in a state found that 51% plan to vote for Candidate R, with a margin of error of 3.5 percentage points. Which statement is best supported by these results?',
      choices: [
        'Candidate R will receive more than half of the votes in the state.',
        'Candidate R will receive exactly 51% of the votes in the state.',
        "Fewer than half of the state's likely voters plan to vote for Candidate R.",
        "It is not possible to conclude whether more than half of the state's likely voters plan to vote for Candidate R.",
      ],
      correct: 3,
      explanation:
        'The plausible range is $51\\% \\pm 3.5\\%$, or 47.5% to 54.5%. This range contains values below 50% and values above 50%, so neither "more than half" nor "fewer than half" can be concluded.\n\n“Candidate R will receive more than half of the votes in the state” treats the sample estimate as certain. “Candidate R will receive exactly 51%…” ignores the margin of error entirely. “Fewer than half…” is also only plausible, not established; it is no more supported than the opposite claim.',
      hint: 'Build the interval, then check which side of 50% it lies on.',
      traps: {
        0: {
          type: 'TRAP',
          why: '51% is only an estimate. The plausible range, 47.5% to 54.5%, includes values below 50%.',
        },
        1: {
          type: 'CONCEPT',
          why: 'This ignores the margin of error. The true percent is plausibly anywhere from 47.5% to 54.5%.',
        },
        2: {
          type: 'TRAP',
          why: 'Values below 50% are plausible, but so are values above 50%. The data do not establish either side.',
        },
      },
    },
    {
      id: 'q08',
      difficulty: 'HARD',
      stem: 'Researchers took a random sample of students at each of two high schools and asked how many hours they slept on a school night. At School A, the sample mean was 6.8 hours with a margin of error of 0.5 hour. At School B, the sample mean was 7.5 hours with a margin of error of 0.4 hour. Which conclusion is best supported?',
      choices: [
        'It is plausible that the mean nightly sleep for all students is the same at the two schools.',
        'The mean nightly sleep for all students at School B is greater than at School A.',
        'Every student at School B sleeps more than every student at School A.',
        'The mean nightly sleep for all students at School A is greater than at School B.',
      ],
      correct: 0,
      explanation:
        "Plausible intervals: School A, $6.8 \\pm 0.5$, from 6.3 to 7.3 hours; School B, $7.5 \\pm 0.4$, from 7.1 to 7.9 hours. The intervals overlap from 7.1 to 7.3 hours, so a value such as 7.2 hours is plausible for both schools. It is therefore plausible that the two population means are equal.\n\n“The mean nightly sleep for all students at School B is greater…” is tempting because School B's sample mean is larger, but the overlap means this cannot be concluded. “Every student at School B sleeps more…” confuses means with individuals. “…School A is greater…” contradicts the sample means and is not supported.",
      hint: 'Write the plausible interval for each school and check whether they share any values.',
      traps: {
        1: {
          type: 'TRAP',
          why: 'School B has the larger sample mean, but the intervals 6.3 to 7.3 and 7.1 to 7.9 overlap, so equal means remain plausible.',
        },
        2: {
          type: 'CONCEPT',
          why: 'Means describe groups, not every individual. Some students at School A likely sleep more than some at School B.',
        },
        3: {
          type: 'MISREAD',
          why: 'School A has the lower sample mean, 6.8 versus 7.5, so nothing supports School A being greater.',
        },
      },
    },
    {
      id: 'q09',
      difficulty: 'HARD',
      stem: 'A town has 15,000 residents. In a random sample of 320 residents, 72 said they ride a bicycle to work. The estimated percent of all residents who ride a bicycle to work has a margin of error of 4 percentage points. Based on these results, what is the greatest plausible number of residents of the town who ride a bicycle to work?',
      spr: { value: 3975, display: '3975' },
      explanation:
        'Sample percent: $\\frac{72}{320} = 0.225 = 22.5\\%$.\n\nThe greatest plausible percent is $22.5\\% + 4\\% = 26.5\\%$.\n\nGreatest plausible number: $0.265 \\times 15{,}000 = 3{,}975$ residents.\n\nAdding 4 residents instead of 4 percentage points, or adding 4% of the estimate ($22.5\\% \\times 1.04$), are common errors.',
      hint: 'Find the sample percent, add the margin of error in percentage points, and then apply the result to the town.',
      sprTraps: [
        {
          value: 3375,
          type: 'TRAP',
          why: '3,375 uses the sample estimate, 22.5%. The greatest plausible percent adds the margin: 26.5%.',
        },
        {
          value: 2775,
          type: 'MISREAD',
          why: '2,775 uses $22.5\\% - 4\\% = 18.5\\%$, the least plausible percent. The question asks for the greatest.',
        },
        {
          value: 3510,
          type: 'METHOD',
          why: 'You multiplied 22.5% by 1.04. The margin is 4 percentage points, so add: $22.5\\% + 4\\% = 26.5\\%$.',
        },
      ],
    },
  ],
};

const CLAIMS: SatSkill = {
  slug: 'evaluating-statistical-claims',
  title: 'Evaluating statistical claims: observational studies and experiments',
  description:
    'Decide what a study can support: random sampling allows generalization to a population, random assignment allows cause-and-effect conclusions, and neither fixes a biased design.',
  lesson: {
    title: 'What Can a Study Really Prove?',
    summary:
      'Two questions decide what a study can conclude: How were subjects selected (random sampling)? How were treatments given (random assignment)?',
    objectives: [
      'Distinguish observational studies from experiments',
      'Use random sampling to decide which population results apply to',
      'Use random assignment to decide whether cause and effect can be concluded',
      'Recognize biased samples and confounding variables',
    ],
    minutes: 10,
    intro:
      'Headlines love claims like "Teens who eat breakfast get better grades." But does breakfast **cause** better grades, and do the results apply to all teens? The SAT gives you a short description of a study and asks which conclusion is justified. You do not need to calculate anything: you need to check two features of the design.',
    testTip:
      'Make a quick checklist for every study question: Random sample? Then generalize to the sampled population. Random assignment? Then conclude cause and effect. Missing one? Drop that kind of conclusion.',
    concept: {
      heading: 'The two keys: random sampling and random assignment',
      paragraphs: [
        '**Random sampling** (choosing subjects at random from a population) allows the results to be generalized to that population, and only that population.',
        '**Random assignment** (using chance to decide which subjects get which treatment) makes the groups similar in every other way, so a difference in outcomes can be attributed to the treatment. That allows a **cause-and-effect** conclusion. A study with random assignment is an **experiment**.',
        'An **observational study** only observes what people already do. It can show an **association**, but other differences between the groups (confounding variables) could explain the result.',
        'A sample of volunteers, or one taken from a convenient but unusual place, is **biased**: it may not represent the population.',
      ],
      table: {
        headers: ['', 'Random assignment', 'No random assignment'],
        rows: [
          [
            'Random sample',
            'Cause and effect, generalize to population',
            'Association only, generalize to population',
          ],
          [
            'No random sample',
            'Cause and effect for subjects like those studied',
            'Association only, for the subjects studied',
          ],
        ],
      },
      tip: 'Random sampling answers "to whom?"; random assignment answers "does it cause?"',
    },
    example: {
      title: 'Reading a study design',
      problem:
        'A researcher asked 200 volunteers at a running club to try either a new sports drink or water, assigning the drinks at random. The sports-drink group ran farther on average. What can be concluded?',
      steps: [
        'Random assignment? Yes, so a cause-and-effect conclusion is reasonable.',
        'Random sample? No, the subjects were volunteers from one running club.',
        'Conclusion: the drink likely causes longer runs for people similar to these volunteers, but the results cannot be generalized to all adults.',
      ],
      answer: "Causal conclusion, limited to people like the study's volunteers.",
    },
    reveal: {
      prompt:
        'A random sample of 1,000 adults in a state shows that those who own pets report lower stress. Can we conclude that owning a pet lowers stress?',
      reveal:
        'No. The study is observational (no one was assigned to own a pet). It shows an association among adults in the state, but not cause and effect.',
    },
    warning:
      'Large sample size does not fix bias or prove causation. A huge voluntary online poll is still biased.',
    recap: [
      'Random sampling: generalize to the sampled population.',
      'Random assignment: conclude cause and effect.',
      'Observational study: association only.',
      'Volunteers and convenience samples are biased.',
    ],
    remember: 'Sampling decides who; assignment decides why.',
  },
  items: [
    {
      id: 'q01',
      difficulty: 'EASY',
      stem: 'A gardener randomly assigned 120 tomato plants of the same variety to two groups. One group received a new fertilizer and the other did not. At the end of the season, the plants that received the fertilizer had produced significantly more tomatoes on average. Which conclusion is most appropriate?',
      choices: [
        'The fertilizer causes increased tomato production for all types of plants.',
        'There is an association between the fertilizer and tomato production, but no cause-and-effect conclusion can be drawn.',
        'The fertilizer is likely to cause increased tomato production for plants like those in the study.',
        'The fertilizer had no effect, because only 120 plants were used.',
      ],
      correct: 2,
      explanation:
        'The plants were randomly assigned to the treatments, so this is an experiment, and a cause-and-effect conclusion is reasonable for plants like those studied (this variety of tomato).\n\n“…for all types of plants” overgeneralizes: only one variety of tomato was tested. “…no cause-and-effect conclusion can be drawn” would be correct for an observational study, but random assignment allows a causal conclusion here. “…had no effect, because only 120 plants were used” is not supported; 120 plants is a reasonable size and the difference was significant.',
      hint: 'Were the treatments assigned at random? What kind of plants were studied?',
      traps: {
        0: {
          type: 'TRAP',
          why: 'Only one tomato variety was tested, so the result cannot be extended to all types of plants.',
        },
        1: {
          type: 'CONCEPT',
          why: 'The plants were randomly assigned to groups, so this is an experiment and a cause-and-effect conclusion is reasonable.',
        },
        3: {
          type: 'TRAP',
          why: 'The difference was significant, and 120 plants is a reasonable sample. Nothing supports a claim of no effect.',
        },
      },
    },
    {
      id: 'q02',
      difficulty: 'EASY',
      stem: "To estimate how many hours per week adults in a town exercise, a student surveyed 150 people as they left the town's largest gym. Which statement best explains why the results are unlikely to represent all adults in the town?",
      choices: [
        'People leaving a gym probably exercise more than typical adults in the town.',
        'A sample of 150 people is too large to analyze accurately.',
        'The survey should have been given only to people who do not exercise.',
        'The survey asked about exercise instead of diet.',
      ],
      correct: 0,
      explanation:
        'The sample was taken at a gym, so it over-represents people who exercise. This sampling bias means the results likely overestimate exercise for the whole town.\n\n“A sample of 150 people is too large…” is wrong; larger samples are generally better. “…only to people who do not exercise” would create a different bias. “…asked about exercise instead of diet” is irrelevant to whether the sample represents the town.',
      hint: 'Think about who was likely to be standing outside a gym.',
      traps: {
        1: {
          type: 'CONCEPT',
          why: 'Larger samples are generally better. The problem is who was sampled, not how many.',
        },
        2: {
          type: 'TRAP',
          why: 'Surveying only people who do not exercise creates the opposite bias. The goal is a sample of all adults.',
        },
        3: {
          type: 'TRAP',
          why: 'The topic of the survey is off point. The question is whether the people surveyed represent the town.',
        },
      },
    },
    {
      id: 'q03',
      difficulty: 'EASY',
      stem: 'A researcher collected data on 2,000 randomly selected high school students in a state and found that students who regularly eat breakfast tend to have higher grades than students who do not. Which conclusion is most appropriate?',
      choices: [
        'Eating breakfast causes higher grades among high school students in the state.',
        'Among high school students in the state, eating breakfast regularly is associated with higher grades.',
        'Eating breakfast regularly causes higher grades among all students in the country.',
        'There is no relationship between eating breakfast and grades.',
      ],
      correct: 1,
      explanation:
        'The students were randomly selected, so the results can be generalized to high school students in the state. But students were not assigned to eat breakfast; the researcher only observed them. An observational study shows an association, not cause and effect. Other factors (for example, sleep or family routines) might explain both.\n\nBoth statements using the word causes claim more than an observational study can show, and the one about the whole country also generalizes beyond the state. “There is no relationship…” contradicts the data.',
      hint: 'Did the researcher decide who ate breakfast?',
      traps: {
        0: {
          type: 'CONCEPT',
          why: 'The researcher only observed who ate breakfast. Without random assignment, the study shows association, not cause.',
        },
        2: {
          type: 'TRAP',
          why: 'This claims cause and also extends the result to the whole country, beyond the state that was sampled.',
        },
        3: {
          type: 'MISREAD',
          why: 'The data showed that breakfast eaters tend to have higher grades, so there is a relationship.',
        },
      },
    },
    {
      id: 'q04',
      difficulty: 'MEDIUM',
      stem: 'A researcher selected 300 adults at random from all adults in a city. She then randomly assigned 150 of them to use a meditation app for 8 weeks and the other 150 not to use it. The app group showed a significantly greater decrease in reported stress. Which conclusion is best supported?',
      choices: [
        'The app reduces stress for all adults in the country.',
        'The app is associated with reduced stress, but it cannot be said to cause it.',
        'The app reduces stress only for the 150 adults who used it.',
        'The app is likely to reduce stress for adults in the city.',
      ],
      correct: 3,
      explanation:
        "The design has both features. Random sampling from the city's adults allows generalization to adults in the city. Random assignment to app or no app allows a cause-and-effect conclusion. So the app is likely to reduce stress for adults in the city.\n\n“…for all adults in the country” generalizes beyond the population sampled. “…associated with…but it cannot be said to cause it” ignores the random assignment. “…only for the 150 adults who used it” is too narrow, since random sampling allows generalization to the city.",
      hint: 'Check both features: how subjects were chosen and how treatments were given.',
      traps: {
        0: {
          type: 'TRAP',
          why: 'The sample came from adults in one city, so the result cannot be extended to the whole country.',
        },
        1: {
          type: 'CONCEPT',
          why: 'The treatment was randomly assigned, which supports a cause-and-effect conclusion.',
        },
        2: {
          type: 'CONCEPT',
          why: 'Random sampling from the city lets the result extend beyond the 150 app users to adults in the city.',
        },
      },
    },
    {
      id: 'q05',
      difficulty: 'MEDIUM',
      stem: 'A university placed an ad asking for volunteers for a sleep study. Of the 80 students who volunteered, 40 were randomly assigned to use blue-light-blocking glasses each evening, and the other 40 were not. The glasses group fell asleep faster on average, and the difference was statistically significant. Which statement is most appropriate?',
      choices: [
        'Blue-light-blocking glasses cause faster sleep for all university students.',
        'Blue-light-blocking glasses likely cause faster sleep for students similar to these volunteers, but the results may not generalize to all students.',
        'Since the subjects were volunteers, no conclusion about cause and effect is possible.',
        'The results show only an association, because the study was observational.',
      ],
      correct: 1,
      explanation:
        'Random assignment allows a causal conclusion about the glasses for the subjects in the study. But the subjects were volunteers, not a random sample, so the results cannot be confidently generalized to all university students.\n\n“…cause faster sleep for all university students” overgeneralizes from volunteers. “Since the subjects were volunteers, no conclusion about cause and effect is possible” confuses the two ideas: volunteering limits generalization, not causation. “…the study was observational” is false; the researchers assigned the treatment, so it was an experiment.',
      hint: 'Random assignment and random sampling each support a different kind of conclusion. Which one is present here?',
      traps: {
        0: {
          type: 'TRAP',
          why: 'The subjects were volunteers, not a random sample, so the result may not extend to all university students.',
        },
        2: {
          type: 'CONCEPT',
          why: 'Volunteering limits whom the results apply to, not causation. Random assignment still supports cause and effect.',
        },
        3: {
          type: 'MISREAD',
          why: 'The researchers assigned the glasses, so this was an experiment, not an observational study.',
        },
      },
    },
    {
      id: 'q06',
      difficulty: 'MEDIUM',
      stem: 'A city randomly selected 600 households and recorded whether each had installed solar panels and its monthly electricity bill. Households with solar panels had lower average bills. A city official claims that installing solar panels lowers electricity bills for households in the city. Why is this claim not fully supported by the study?',
      choices: [
        'The sample size is too small to say anything about the city.',
        'The households were not randomly selected, so the results do not apply to the city.',
        'The households were not randomly assigned to install solar panels, so other differences between the groups could explain the lower bills.',
        'Electricity bills cannot be measured accurately.',
      ],
      correct: 2,
      explanation:
        'The study is observational: households chose for themselves whether to install panels. Households that install panels might, for example, also have newer, more efficient homes or be more careful about energy use. Without random assignment, these confounding variables could explain the difference, so the causal claim is not fully supported.\n\n“The households were not randomly selected…” is false; they were randomly selected, which is why the association does apply to the city. “The sample size is too small…” is not the issue; 600 random households is substantial. “Electricity bills cannot be measured accurately” is unsupported.',
      hint: "The official's claim uses the word lowers. What kind of design is needed for that?",
      traps: {
        0: {
          type: 'CONCEPT',
          why: '600 randomly chosen households is a substantial sample. The weakness is the lack of random assignment.',
        },
        1: {
          type: 'MISREAD',
          why: 'The households were randomly selected. The flaw is that they chose for themselves whether to install panels.',
        },
        3: {
          type: 'TRAP',
          why: 'Nothing suggests the bills were measured badly. The real gap is that panels were not randomly assigned.',
        },
      },
    },
    {
      id: 'q07',
      difficulty: 'HARD',
      stem: "A school district wants to determine whether a new online math tutoring program causes higher scores on the district's end-of-year math exam for its 8th graders. Which study design would best allow the district to reach this conclusion for all of its 8th graders?",
      choices: [
        'Offer the program to all 8th graders, then compare exam scores of students who chose to use it with those who did not.',
        "Select 400 8th graders at random from the district, give all of them the program, and compare their scores with last year's 8th graders.",
        "Ask for 400 8th-grade volunteers and randomly assign half of them to use the program; compare the two groups' exam scores.",
        "Select 400 8th graders at random from the district and randomly assign half of them to use the program; compare the two groups' exam scores.",
      ],
      correct: 3,
      explanation:
        "To conclude cause and effect, the program must be randomly assigned. To generalize to all 8th graders in the district, the subjects must be a random sample of them. Only the design that randomly selects 400 8th graders and then randomly assigns half of them to the program has both features.\n\nLetting students choose whether to use the program is observational: motivated students may both choose it and score higher. Comparing with last year's students has no randomly assigned control group, and the two years may differ in teachers or exams. Using volunteers with random assignment supports a causal conclusion, but only for students like the volunteers, not all 8th graders.",
      hint: 'The district wants two things: a causal conclusion and results that apply to all its 8th graders.',
      traps: {
        0: {
          type: 'CONCEPT',
          why: 'Letting students choose makes the study observational. Motivated students may both choose the program and score higher.',
        },
        1: {
          type: 'METHOD',
          why: 'Comparing with last year has no randomly assigned control group, and teachers or exams may differ between years.',
        },
        2: {
          type: 'TRAP',
          why: 'Random assignment supports cause, but volunteers may differ from other 8th graders, so the result may not apply to all.',
        },
      },
    },
    {
      id: 'q08',
      difficulty: 'HARD',
      stem: 'A state education agency selected a random sample of 1,000 students from all public high school students in the state. Students in the sample who took at least one online course had higher graduation rates than those who did not. Which conclusion is most appropriate?',
      choices: [
        'Among public high school students in the state, taking at least one online course is associated with a higher graduation rate.',
        'Taking an online course causes public high school students in the state to be more likely to graduate.',
        'Among all high school students in the state, including private school students, taking an online course causes a higher graduation rate.',
        'Among public middle school and high school students in the state, taking at least one online course is associated with a higher graduation rate.',
      ],
      correct: 0,
      explanation:
        'The sample was random from public high school students in the state, so results generalize to that population. Students chose whether to take an online course, so the study is observational and supports only an association.\n\n“Taking an online course causes…” claims causation without random assignment; for example, students with more time or motivation may be the ones who take online courses. The statement about private school students both claims causation and extends the result to students who were not sampled. The statement including middle school students extends the result to a population that was not sampled.',
      hint: 'Check two things: whom the sample represents and whether the course was assigned.',
      traps: {
        1: {
          type: 'CONCEPT',
          why: 'Students chose whether to take an online course, so the study is observational and shows association only.',
        },
        2: {
          type: 'TRAP',
          why: 'This claims cause and extends the result to private school students, who were not sampled.',
        },
        3: {
          type: 'TRAP',
          why: 'Middle school students were not sampled, so the association cannot be extended to them.',
        },
      },
    },
    {
      id: 'q09',
      difficulty: 'HARD',
      stem: 'A researcher selected 40 schools at random from all public high schools in Country X. At each selected school, the 11th-grade students were randomly assigned either to attend a sleep-education program or not. After one semester, the students in the program reported sleeping significantly more on average than those not in the program. Which conclusion is most appropriate?',
      choices: [
        'The program likely causes an increase in sleep for all high school students in Country X, in every grade and in both public and private schools.',
        'The program likely causes an increase in sleep for 11th graders at public high schools in Country X.',
        'The program is associated with more sleep, but cause and effect cannot be determined because the students were not randomly selected.',
        'The program likely causes an increase in sleep only for 11th graders at the 40 selected schools.',
      ],
      correct: 1,
      explanation:
        'Random assignment of students to the program supports a cause-and-effect conclusion. The schools were a random sample of public high schools in Country X, and the subjects were 11th graders at those schools, so the results generalize to 11th graders at public high schools in Country X.\n\nThe choice about all high school students in every grade and in private schools generalizes to students who could not have been in the study. The choice saying cause and effect cannot be determined confuses random sampling with random assignment; causation depends on random assignment, which was used. The choice limited to the 40 selected schools ignores that the schools were chosen at random from all public high schools, which allows generalization.',
      hint: 'Identify exactly who could have been selected for the study, and whether the treatment was assigned by chance.',
      traps: {
        0: {
          type: 'TRAP',
          why: 'Only 11th graders at public schools could be in the study, so other grades and private schools are not covered.',
        },
        2: {
          type: 'CONCEPT',
          why: 'Cause and effect depends on random assignment, which was used. Random selection affects generalization, not causation.',
        },
        3: {
          type: 'CONCEPT',
          why: 'The 40 schools were chosen at random from all public high schools, so the result extends beyond them.',
        },
      },
    },
  ],
};

export const MATH_PSDA: SatDomain = {
  slug: 'problem-solving-data-analysis',
  title: 'Problem-Solving and Data Analysis',
  description:
    'Ratios, rates, percentages, units, data distributions, scatterplot models, probability, and drawing sound conclusions from samples and studies.',
  skills: [RATIOS, PERCENTAGES, ONE_VAR, TWO_VAR, PROBABILITY, INFERENCE, CLAIMS],
};
