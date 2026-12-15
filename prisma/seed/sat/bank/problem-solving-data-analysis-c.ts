import type { SatBank } from '../types';

/** Extra problem-solving-data-analysis items (part c). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'problem-solving-data-analysis',
  items: {
    'ratios-rates-proportions-units': [
      {
        id: 'q301',
        difficulty: 'EASY',
        stem: 'A leaky faucet drips 0.4 milliliter of water every 3 seconds. At this rate, how many milliliters of water does the faucet drip in 1 hour?',
        spr: { value: 480, display: '480' },
        explanation:
          'One hour is $60 \\times 60 = 3{,}600$ seconds, which contains $3{,}600 \\div 3 = 1{,}200$ intervals of 3 seconds.\n\nWater dripped: $1{,}200 \\times 0.4 = 480$ mL.\n\nGetting 1,440 treats the rate as 0.4 mL every second. Getting 8 finds the amount for only 1 minute.',
        hint: 'How many 3-second intervals are in one hour?',
        sprTraps: [
          {
            value: 1440,
            type: 'MISREAD',
            why: 'You used 0.4 mL per second. The faucet drips 0.4 mL every 3 seconds, so divide 3,600 by 3 first.',
          },
          {
            value: 8,
            type: 'MISREAD',
            why: '8 mL is the amount in 1 minute. An hour has 60 minutes.',
          },
        ],
      },
      {
        id: 'q302',
        difficulty: 'EASY',
        stem: 'The graph shows the total cost of buying different numbers of tickets to a concert, where every ticket has the same price. What is the price, in dollars, of one ticket?',
        figure: {
          file: 'ratios-rates-proportions-units-q302.svg',
          alt: 'Graph of total cost in dollars versus number of tickets with three labeled points: (2, 24), (5, 60), and (8, 96).',
        },
        choices: ['$\\frac{1}{12}$', '12', '24', '36'],
        correct: 1,
        explanation:
          'Divide any total cost by its number of tickets: $\\frac{24}{2} = 12$, $\\frac{60}{5} = 12$, and $\\frac{96}{8} = 12$. Each ticket costs 12 dollars.\n\n“24” is the cost of 2 tickets. “36” is $60 - 24$, the cost of 3 more tickets, not 1. “$\\frac{1}{12}$” is the number of tickets per dollar, the rate flipped.',
        hint: 'Divide the cost by the number of tickets for any labeled point.',
        traps: {
          0: {
            type: 'METHOD',
            why: '$\\frac{1}{12}$ is tickets per dollar. Price per ticket is dollars divided by tickets: $24 \\div 2 = 12$.',
          },
          2: {
            type: 'MISREAD',
            why: '24 dollars is the cost of 2 tickets. Divide by 2 to get the price of one.',
          },
          3: {
            type: 'METHOD',
            why: '36 is $60 - 24$, the cost of going from 2 to 5 tickets, which is 3 tickets. Divide by 3 to get 12.',
          },
        },
      },
      {
        id: 'q303',
        difficulty: 'MEDIUM',
        stem: 'On a map, 1 inch represents 2.5 miles. A rectangular nature preserve is shown on the map as a rectangle that is 3 inches long and 2 inches wide. What is the actual area of the preserve, in square miles?',
        choices: ['2.4', '6', '15', '37.5'],
        correct: 3,
        explanation:
          'Convert each side to miles first: $3 \\times 2.5 = 7.5$ miles and $2 \\times 2.5 = 5$ miles.\n\nArea: $7.5 \\times 5 = 37.5$ square miles.\n\n“15” multiplies the map area of 6 square inches by 2.5, but an area scales by the square of the length factor, $2.5^2 = 6.25$. “6” is the area on the map, in square inches. “2.4” divides by 2.5 instead of multiplying.',
        hint: 'Convert the length and the width to miles before you multiply.',
        traps: {
          0: {
            type: 'METHOD',
            why: 'You divided by 2.5. Each map inch stands for 2.5 real miles, so real lengths are larger: multiply.',
          },
          1: {
            type: 'MISREAD',
            why: '6 is the area of the rectangle on the map, in square inches. Convert both sides to miles first.',
          },
          2: {
            type: 'CONCEPT',
            why: 'You scaled the area by 2.5. Both length and width are scaled, so area is scaled by $2.5 \\times 2.5$.',
          },
        },
      },
      {
        id: 'q304',
        difficulty: 'MEDIUM',
        stem: 'A car uses fuel at a rate of 8.5 liters per 100 kilometers. The car starts a trip with 52 liters of fuel in its tank. How many kilometers can the car travel before only 18 liters of fuel remain in the tank?',
        spr: { value: 400, display: '400' },
        explanation:
          'The car may use $52 - 18 = 34$ liters.\n\nEach liter takes the car $\\frac{100}{8.5}$ km, so 34 liters take it $34 \\times \\frac{100}{8.5} = \\frac{3{,}400}{8.5} = 400$ km.\n\nMultiplying $34 \\times 8.5 = 289$ uses the rate upside down. Using all 52 liters gives about 611.8 km, which ignores the 18 liters that must remain.',
        hint: 'First find how many liters the car can use. Then ask how many 100-kilometer stretches that fuel covers.',
        sprTraps: [
          {
            value: 289,
            type: 'METHOD',
            why: 'You multiplied 34 by 8.5. The rate is liters per 100 km, so divide liters by 8.5 and multiply by 100.',
          },
          {
            value: 4,
            type: 'CALCULATION',
            why: '$34 \\div 8.5 = 4$ is the number of 100-km stretches. Multiply by 100 to get kilometers.',
          },
        ],
      },
      {
        id: 'q305',
        difficulty: 'HARD',
        stem: 'A phone downloads data at a constant rate of 25 megabits per second. How many minutes will it take the phone to download a 1.8-gigabyte video? (1 gigabyte = 8,000 megabits)',
        choices: ['0.16', '1.2', '9.6', '576'],
        correct: 2,
        explanation:
          'Convert the file size to megabits: $1.8 \\times 8{,}000 = 14{,}400$ megabits.\n\nTime in seconds: $14{,}400 \\div 25 = 576$ seconds. In minutes: $576 \\div 60 = 9.6$ minutes.\n\n“576” is the time in seconds. “0.16” is the time in hours. “1.2” comes from treating 1.8 gigabytes as 1,800 megabits, skipping the 8 bits in each byte.',
        hint: 'The rate is in megabits but the file is in gigabytes. Use the given conversion before dividing.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '0.16 is the time in hours ($576 \\div 3{,}600$). The question asks for minutes.',
          },
          1: {
            type: 'CALCULATION',
            why: 'You used 1,800 megabits. One gigabyte is 8,000 megabits, so the file is 14,400 megabits.',
          },
          3: {
            type: 'MISREAD',
            why: '576 is the number of seconds. Divide by 60 to convert to minutes.',
          },
        },
      },
      {
        id: 'q306',
        difficulty: 'HARD',
        stem: 'Solution A contains acid and water in a ratio of $1 : 4$ by volume. Solution B contains acid and water in a ratio of $2 : 3$ by volume. A chemist mixes 300 milliliters of Solution A with $x$ milliliters of Solution B to make a mixture whose ratio of acid to water is $1 : 3$. What is the value of $x$?',
        spr: { value: 100, display: '100' },
        explanation:
          'Solution A is $\\frac{1}{5}$ acid, so 300 mL has 60 mL acid and 240 mL water.\n\nSolution B is $\\frac{2}{5}$ acid, so $x$ mL has $0.4x$ mL acid and $0.6x$ mL water.\n\nSet the new ratio: $\\frac{60 + 0.4x}{240 + 0.6x} = \\frac{1}{3}$, so $180 + 1.2x = 240 + 0.6x$. Then $0.6x = 60$ and $x = 100$.\n\nCheck: acid $60 + 40 = 100$ mL and water $240 + 60 = 300$ mL, a $1 : 3$ ratio.\n\nA common error is reading $2 : 3$ as "2 parts acid out of 3," which makes B two-thirds acid.',
        hint: 'Find the acid and water in each solution separately, then set acid over water equal to $\\frac{1}{3}$.',
        sprTraps: [
          {
            value: 300,
            type: 'TRAP',
            why: 'Equal amounts would give 180 acid to 420 water, which is $3 : 7$, not $1 : 3$. Set up the ratio with $x$.',
          },
          {
            value: 36,
            type: 'CONCEPT',
            why: 'You read $2 : 3$ as two-thirds acid. A part-to-part ratio of $2 : 3$ means 2 out of 5 parts are acid.',
          },
        ],
      },
    ],
    percentages: [
      {
        id: 'q301',
        difficulty: 'EASY',
        stem: 'A shirt is priced at 32 dollars. A sales tax of 6.5% is added to the price. What is the total cost of the shirt, in dollars, including tax?',
        spr: { value: 34.08, tolerance: 0.001, display: '34.08' },
        explanation:
          'The tax is $0.065 \\times 32 = 2.08$ dollars, so the total is $32 + 2.08 = 34.08$ dollars.\n\nIn one step: $32 \\times 1.065 = 34.08$.\n\n2.08 is the tax alone. 38.5 adds 6.5 dollars instead of 6.5%.',
        hint: 'Find 6.5% of the price, then add it on, or multiply by 1.065.',
        sprTraps: [
          {
            value: 2.08,
            type: 'MISREAD',
            why: '2.08 dollars is just the tax. The total cost adds the tax to the 32-dollar price.',
          },
          {
            value: 38.5,
            type: 'CONCEPT',
            why: 'You added 6.5 dollars. The tax is 6.5% of 32 dollars, which is 2.08 dollars.',
          },
        ],
      },
      {
        id: 'q302',
        difficulty: 'EASY',
        stem: 'The bar graph shows the number of members in three school clubs in 2023 and in 2024. By what percent did the membership of the Chess club increase from 2023 to 2024?',
        figure: {
          file: 'percentages-q302.svg',
          alt: 'Grouped bar graph titled Club Membership. Chess: 20 members in 2023, 25 in 2024. Robotics: 32 in 2023, 36 in 2024. Drama: 24 in 2023, 18 in 2024. Axis from 0 to 40 in steps of 5.',
        },
        choices: ['5%', '20%', '25%', '125%'],
        correct: 2,
        explanation:
          'Chess club membership went from 20 to 25, an increase of 5 members.\n\nPercent increase: $\\frac{5}{20} \\times 100 = 25\\%$.\n\n“5%” uses the change in members as the percent. “20%” divides the change by the 2024 value, 25. “125%” is the 2024 membership as a percent of the 2023 membership, not the increase.',
        hint: 'Divide the change in membership by the 2023 membership.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '5 is the number of new members, not a percent. Divide it by the original 20 members.',
          },
          1: {
            type: 'METHOD',
            why: 'You divided by 25, the 2024 value. Percent increase uses the earlier value, 20, as the base.',
          },
          3: {
            type: 'CONCEPT',
            why: '125% means the 2024 count is 125% of the 2023 count. The increase is $125\\% - 100\\% = 25\\%$.',
          },
        },
      },
      {
        id: 'q303',
        difficulty: 'MEDIUM',
        stem: "In a city poll, the percent of residents who approve of the mayor's job performance rose from 40% in March to 46% in April. Which statement correctly describes this change?",
        choices: [
          'The approval rating increased by 6 percentage points, which is a 15% increase.',
          'The approval rating increased by 6%, which is 6 percentage points.',
          'The approval rating increased by 6 percentage points, which is about a 13% increase.',
          'The approval rating increased by 15 percentage points, which is a 6% increase.',
        ],
        correct: 0,
        explanation:
          'The difference between the two percents is $46 - 40 = 6$ **percentage points**.\n\nThe **percent increase** compares that change with the starting value: $\\frac{6}{40} = 0.15$, or 15%.\n\nThe statement saying it increased by 6% treats percentage points and percent as the same thing. The statement with "about a 13% increase" divides by 46, the April value. The last statement swaps the two numbers.',
        hint: 'Percentage points measure the difference between two percents. Percent change divides that difference by the starting value.',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'A rise of 6 percentage points is not a 6% increase. The relative increase is $\\frac{6}{40} = 15\\%$.',
          },
          2: {
            type: 'METHOD',
            why: 'You divided by 46, the April value. Percent increase uses the March value, 40, as the base.',
          },
          3: {
            type: 'CONCEPT',
            why: 'This swaps the two measures. The difference, 6, is in percentage points; the relative change, 15, is the percent.',
          },
        },
      },
      {
        id: 'q304',
        difficulty: 'MEDIUM',
        stem: "A science museum had 1,200 visitors on Saturday. Of these visitors, 65% were adults and the rest were children. Of the adults, 15% bought a planetarium ticket. Of the children, 5% bought a planetarium ticket. How many of Saturday's visitors bought a planetarium ticket?",
        spr: { value: 138, display: '138' },
        explanation:
          'Adults: $0.65 \\times 1{,}200 = 780$. Children: $1{,}200 - 780 = 420$.\n\nAdult tickets: $0.15 \\times 780 = 117$. Child tickets: $0.05 \\times 420 = 21$.\n\nTotal: $117 + 21 = 138$.\n\nAdding the percents to get 20% of 1,200 gives 240, but each percent applies to a different group. Stopping at 117 counts only the adults.',
        hint: 'Find the number of adults and of children first. Each ticket percent applies to its own group.',
        sprTraps: [
          {
            value: 240,
            type: 'METHOD',
            why: 'You added 15% and 5% and took 20% of all 1,200. Each percent applies only to its own group.',
          },
          {
            value: 117,
            type: 'MISREAD',
            why: '117 counts only the adults who bought tickets. Add the 21 children who did too.',
          },
        ],
      },
      {
        id: 'q305',
        difficulty: 'HARD',
        stem: 'The line graph shows the price of a collectible card at the end of each of 5 weeks. Between which two consecutive weeks was the percent change in the price the greatest in absolute value?',
        figure: {
          file: 'percentages-q305.svg',
          alt: 'Line graph titled Weekly Price of a Collectible Card, in dollars. Week 1: 20. Week 2: 25. Week 3: 33. Week 4: 42. Week 5: 36. Each point is labeled with its value.',
        },
        choices: ['Week 1 to week 2', 'Week 2 to week 3', 'Week 3 to week 4', 'Week 4 to week 5'],
        correct: 1,
        explanation:
          'Divide each change by the starting price for that week:\n\n• Week 1 to 2: $\\frac{5}{20} = 25\\%$\n• Week 2 to 3: $\\frac{8}{25} = 32\\%$\n• Week 3 to 4: $\\frac{9}{33} \\approx 27.3\\%$\n• Week 4 to 5: $\\frac{-6}{42} \\approx -14.3\\%$\n\nThe greatest is 32%, from week 2 to week 3.\n\n“Week 3 to week 4” has the greatest change in **dollars** (9), but it starts from a larger price, so its percent change is smaller. “Week 4 to week 5” is the only decrease, and its size is just 14.3%. “Week 1 to week 2” has the smallest starting price, but its change is only 5 dollars.',
        hint: 'The steepest segment shows the biggest dollar change, which is not always the biggest percent change.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'This week starts from the lowest price, but the change is only 5 dollars: 25%. Week 2 to 3 gives $\\frac{8}{25} = 32\\%$.',
          },
          2: {
            type: 'CONCEPT',
            why: 'This is the steepest segment, the biggest dollar change. As a percent, $\\frac{9}{33} \\approx 27\\%$ is less than $\\frac{8}{25} = 32\\%$.',
          },
          3: {
            type: 'TRAP',
            why: 'This drop stands out as the only decrease, but $\\frac{6}{42} \\approx 14\\%$ is the smallest change in absolute value.',
          },
        },
      },
      {
        id: 'q306',
        difficulty: 'HARD',
        stem: "A company's revenue in 2022 was 25% greater than its revenue in 2021. Its revenue in 2023 was 12% less than its revenue in 2022. The company's revenue in 2023 was 330,000 dollars. What was the company's revenue, in dollars, in 2021?",
        spr: { value: 300000, display: '300000' },
        explanation:
          'Let $R$ be the 2021 revenue. Then 2022 revenue is $1.25R$ and 2023 revenue is $0.88(1.25R) = 1.1R$.\n\nSo $1.1R = 330{,}000$ and $R = 300{,}000$ dollars.\n\nCheck: $300{,}000 \\times 1.25 = 375{,}000$, and $375{,}000 \\times 0.88 = 330{,}000$.\n\nUndoing the 12% decrease by multiplying by 1.12 gives 295,680; a decrease is undone by dividing by 0.88. Combining the changes into a single 13% increase gives about 292,035.',
        hint: 'Write the 2023 revenue as the 2021 revenue times two multipliers.',
        sprTraps: [
          {
            value: 295680,
            type: 'METHOD',
            why: 'You undid the 12% decrease by multiplying by 1.12. To reverse a decrease, divide by 0.88.',
          },
          {
            value: 292035.4,
            type: 'METHOD',
            why: 'You treated the changes as one 13% increase. Successive percents multiply: $1.25 \\times 0.88 = 1.1$.',
          },
        ],
      },
    ],
    'one-variable-data': [
      {
        id: 'q301',
        difficulty: 'EASY',
        stem: 'The box plot summarizes the lengths, in inches, of the fish caught at a lake during a fishing contest. What is the median length of the fish?',
        figure: {
          file: 'one-variable-data-q301.svg',
          alt: 'Box plot of fish lengths in inches on an axis from 6 to 28. Minimum 8, first quartile 12, median 16, third quartile 20, maximum 26.',
        },
        choices: ['12', '16', '17', '20'],
        correct: 1,
        explanation:
          'In a box plot, the line inside the box marks the median. Here it is at 16 inches.\n\n“12” and “20” are the first and third quartiles, the ends of the box. “17” is halfway between the minimum and maximum, $\\frac{8 + 26}{2}$, which is the midrange, not the median.',
        hint: 'Look for the line drawn inside the box.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '12 is the first quartile, the left edge of the box. The median is the line inside the box.',
          },
          2: {
            type: 'METHOD',
            why: '17 is halfway between the minimum and the maximum. The median is marked by the line inside the box.',
          },
          3: {
            type: 'MISREAD',
            why: '20 is the third quartile, the right edge of the box. The median is the line inside the box.',
          },
        },
      },
      {
        id: 'q302',
        difficulty: 'EASY',
        stem: 'What is the median of the data set 3, 8, 11, 5, 14, 9?',
        spr: { value: 8.5, tolerance: 0.001, display: '8.5 (or 17/2)' },
        explanation:
          'Put the values in order: 3, 5, 8, 9, 11, 14.\n\nThere are 6 values, so the median is the mean of the 3rd and 4th values: $\\frac{8 + 9}{2} = 8.5$.\n\nTaking the middle two values in the order given, 11 and 5, gives 8, which happens to be close but uses the wrong values. The mean of the data is $\\frac{50}{6} \\approx 8.33$, not the median.',
        hint: 'Order the values first. With an even number of values, average the middle two.',
        sprTraps: [
          {
            value: 8,
            type: 'METHOD',
            why: 'You averaged 11 and 5, the middle values of the unsorted list. Sort first: the middle values are 8 and 9.',
          },
          {
            value: 8.33,
            type: 'CONCEPT',
            why: '8.33 is the mean, $50 \\div 6$. The median is the middle of the ordered list.',
          },
        ],
      },
      {
        id: 'q303',
        difficulty: 'MEDIUM',
        stem: 'Each of 16 customers rated Product P and each of 16 other customers rated Product Q on a scale from 1 to 5. The bar graph shows the results. Which statement correctly compares the ratings?',
        figure: {
          file: 'one-variable-data-q303.svg',
          alt: 'Grouped bar graph of number of customers by rating. Product P: rating 1: 1, rating 2: 3, rating 3: 8, rating 4: 3, rating 5: 1. Product Q: rating 1: 6, rating 2: 2, rating 3: 0, rating 4: 2, rating 5: 6.',
        },
        choices: [
          'The mean rating of Product Q is greater, and the standard deviations are equal.',
          'The mean ratings are equal, and the standard deviation of Product P is greater.',
          'The mean rating of Product P is greater, and the standard deviation of Product Q is greater.',
          'The mean ratings are equal, and the standard deviation of Product Q is greater.',
        ],
        correct: 3,
        explanation:
          "**Means.** Product P: $1 + 6 + 24 + 12 + 5 = 48$, so its mean is $\\frac{48}{16} = 3$. Product Q: $6 + 4 + 0 + 8 + 30 = 48$, so its mean is also 3. Both distributions are symmetric about 3.\n\n**Spread.** Half of Product P's ratings are exactly 3, right at the mean. Product Q has no ratings of 3; 12 of its 16 ratings are at 1 or 5, as far from the mean as possible. Product Q's ratings are more spread out, so its standard deviation is greater.\n\nThe statement that P has the greater standard deviation confuses a tall center bar with spread. Q's many 5s are balanced by its many 1s, so its mean is not greater.",
        hint: 'Both graphs are symmetric. Ask which product has more ratings far from the center.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'Q has six 5s but also six 1s, so its ratings balance at 3. Both means are 3, and the spreads are very different.',
          },
          1: {
            type: 'CONCEPT',
            why: "P's tall bar at 3 means most ratings sit at the mean: little spread. Q's ratings pile up at 1 and 5, far from the mean.",
          },
          2: {
            type: 'CALCULATION',
            why: 'Both totals are 48 over 16 ratings, so both means are 3. Only the standard deviation part is right.',
          },
        },
      },
      {
        id: 'q304',
        difficulty: 'HARD',
        stem: 'A data set consists of 5 positive integers. The mean of the data set is 7, the median is 8, and the only mode is 9. What is the greatest possible value of the smallest integer in the data set?',
        spr: { value: 4, display: '4' },
        explanation:
          'The sum is $5 \\times 7 = 35$. In order, the list is $a$, $b$, 8, $d$, $e$.\n\nFor 9 to be the only mode, 9 must appear at least twice. The two values above the median are $d$ and $e$, so $d = e = 9$. (If 9 appeared only once, there would be no single mode, or another value would be the mode.)\n\nThen $a + b = 35 - 8 - 9 - 9 = 9$, with $a \\le b \\le 8$. Also $a$ and $b$ cannot be equal, and $b$ cannot be 8, or there would be a second value appearing twice, tying 9 as a mode.\n\nThe options with $a < b < 8$ and $a + b = 9$ are $(2, 7)$, $(3, 6)$, and $(4, 5)$. The greatest possible smallest value is 4.\n\n4.5 comes from splitting 9 evenly, but the values must be integers and must not repeat. 1 comes from the pair $(1, 8)$, which makes 8 a second mode.',
        hint: 'Decide where the two 9s must go first. Then find what the two smallest values must add to.',
        sprTraps: [
          {
            value: 4.5,
            type: 'METHOD',
            why: 'Splitting 9 evenly gives 4.5 and 4.5, but the values must be integers, and a repeated value would tie 9 as a mode.',
          },
          {
            value: 1,
            type: 'CONCEPT',
            why: 'The pair 1 and 8 makes 8 appear twice, tying 9 as a mode. Then 9 would not be the only mode.',
          },
        ],
      },
      {
        id: 'q305',
        difficulty: 'MEDIUM',
        passage:
          'The table shows the number of times each member of a book club attended a meeting last month.\n| Meetings attended | Number of members |\n| 1 | 4 |\n| 2 | 6 |\n| 3 | $k$ |\n| 4 | 5 |',
        stem: 'The mean number of meetings attended per member is 2.5. What is the value of $k$?',
        spr: { value: 3, display: '3' },
        explanation:
          'There are $4 + 6 + k + 5 = 15 + k$ members. The total number of meetings attended is $1(4) + 2(6) + 3k + 4(5) = 36 + 3k$.\n\nSet the mean equal to 2.5: $\\frac{36 + 3k}{15 + k} = 2.5$.\n\nMultiply: $36 + 3k = 37.5 + 2.5k$, so $0.5k = 1.5$ and $k = 3$.\n\nCheck: 18 members attended 45 meetings in all, and $45 \\div 18 = 2.5$.\n\nForgetting that $k$ also adds to the number of members leads to $\\frac{36 + 3k}{15} = 2.5$, which gives a value of $k$ that is not a whole number.',
        hint: 'Both the total number of meetings and the number of members depend on $k$.',
        sprTraps: [
          {
            value: 0.5,
            type: 'METHOD',
            why: 'You divided by 15 members only. The $k$ members who attended 3 meetings also count in the total.',
          },
          {
            value: 5,
            type: 'TRAP',
            why: 'With $k = 5$ there are 20 members and 51 meetings, a mean of 2.55. Solve the equation instead of guessing a symmetric table.',
          },
        ],
      },
      {
        id: 'q306',
        difficulty: 'HARD',
        stem: 'The dot plot shows the number of pets owned by each of 12 members of a club. If the data point at 9 is removed, which of the following statistics will change?\n\nI. The mean\nII. The median\nIII. The range',
        figure: {
          file: 'one-variable-data-q306.svg',
          alt: 'Dot plot of number of pets for 12 club members, on an axis from 0 to 10. 0 pets: 1 dot. 1 pet: 2 dots. 2 pets: 4 dots. 3 pets: 3 dots. 4 pets: 1 dot. 9 pets: 1 dot.',
        },
        choices: ['I only', 'I and III only', 'II and III only', 'I, II, and III'],
        correct: 1,
        explanation:
          '**Mean.** The total is $0 + 2 + 8 + 9 + 4 + 9 = 32$, so the mean is $\\frac{32}{12} \\approx 2.67$. Without the 9, it is $\\frac{23}{11} \\approx 2.09$. The mean changes.\n\n**Median.** With 12 values, the median is the mean of the 6th and 7th values. Counting: 0 covers value 1, 1 covers values 2 and 3, and 2 covers values 4 through 7. So the median is 2. With 11 values, the median is the 6th value, which is still 2. The median does not change.\n\n**Range.** It goes from $9 - 0 = 9$ to $4 - 0 = 4$. The range changes.\n\nSo only I and III change. The choices that include II assume that removing a value always moves the median, but the middle of this list is a stack of four 2s.',
        hint: 'Find the middle position with 12 values and with 11 values. Do they land in the same stack?',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'The range also changes: it uses the largest value, which drops from 9 to 4.',
          },
          2: {
            type: 'CONCEPT',
            why: 'The median stays 2, because the 6th and 7th values (and then the 6th of 11) all lie in the stack of 2s. The mean does change.',
          },
          3: {
            type: 'CONCEPT',
            why: 'The median does not change: it is 2 with 12 values and still 2 with 11 values.',
          },
        },
      },
    ],
    'two-variable-data': [
      {
        id: 'q301',
        difficulty: 'EASY',
        stem: 'The scatterplot shows the age and fuel efficiency of 12 cars. Which statement best describes the association between the age of a car and its fuel efficiency?',
        figure: {
          file: 'two-variable-data-q301.svg',
          alt: 'Scatterplot of fuel efficiency in miles per gallon versus age of car from 0 to 20 years. Twelve points fall from about 38 miles per gallon at 2 years to about 9 miles per gallon at 18 years, roughly along a straight line.',
        },
        choices: [
          'As age increases, fuel efficiency tends to decrease, in a roughly linear pattern.',
          'As age increases, fuel efficiency tends to increase, in a roughly linear pattern.',
          'As age increases, fuel efficiency tends to increase, in a curved pattern.',
          'There is no association between age and fuel efficiency.',
        ],
        correct: 0,
        explanation:
          'Reading from left to right, the points go down: older cars in this sample tend to have lower fuel efficiency. That is a negative association. The points cluster around a straight line rather than a curve, so the pattern is roughly linear.\n\nThe two statements saying efficiency increases read the direction backward. The points follow a clear downward trend, so “no association” is also wrong.',
        hint: 'As you move right along the age axis, do the points tend to go up or down?',
        traps: {
          1: {
            type: 'MISREAD',
            why: 'The points go down from left to right. Older cars tend to have lower fuel efficiency, a negative association.',
          },
          2: {
            type: 'MISREAD',
            why: 'The points fall from left to right and follow a roughly straight path, so the trend is neither increasing nor curved.',
          },
          3: {
            type: 'CONCEPT',
            why: 'The points follow a clear downward trend. No association would look like a shapeless cloud.',
          },
        },
      },
      {
        id: 'q302',
        difficulty: 'EASY',
        stem: 'The graph shows the value of a machine, in thousands of dollars, over time. The value decreases by the same amount each year. By how many thousand dollars does the value of the machine decrease each year?',
        figure: {
          file: 'two-variable-data-q302.svg',
          alt: 'Graph of value in thousands of dollars versus time in years from 0 to 12. A straight line falls from 48 at year 0 to 0 at year 12, passing through (3, 36), (6, 24), and (9, 12), which are marked with dots.',
        },
        spr: { value: 4, display: '4' },
        explanation:
          'The value falls from 48 thousand dollars to 0 over 12 years: $\\frac{48 - 0}{12} = 4$ thousand dollars per year.\n\nCheck with marked points: from year 3 to year 6 the value drops from 36 to 24, which is 12 thousand dollars in 3 years, or 4 per year.\n\n48 is the starting value. 12 is the drop over each 3-year step shown by the marked points, not over one year.',
        hint: 'Divide the total drop in value by the number of years.',
        sprTraps: [
          {
            value: 12,
            type: 'MISREAD',
            why: '12 thousand dollars is the drop over 3 years, between marked points. Divide by 3 for one year.',
          },
          {
            value: 48,
            type: 'MISREAD',
            why: '48 thousand dollars is the starting value. The yearly decrease is $48 \\div 12$.',
          },
          {
            value: 0.25,
            type: 'METHOD',
            why: 'You divided years by value. The yearly decrease is value lost divided by years: $48 \\div 12$.',
          },
        ],
      },
      {
        id: 'q303',
        difficulty: 'MEDIUM',
        stem: 'The scatterplot shows the age and trunk diameter of 11 oak trees, along with a line of best fit that passes through the labeled points. Which statement is the best interpretation of the slope of the line of best fit?',
        figure: {
          file: 'two-variable-data-q303.svg',
          alt: 'Scatterplot of trunk diameter in centimeters versus age in years from 0 to 40. The line of best fit passes through the labeled points (0, 4) and (40, 24). Eleven data points lie close to the line.',
        },
        choices: [
          'For each additional year of age, the predicted trunk diameter increases by 0.5 centimeter.',
          'For each additional year of age, the predicted trunk diameter increases by 2 centimeters.',
          'For each additional centimeter of trunk diameter, the predicted age increases by 0.5 year.',
          'The predicted trunk diameter of a tree that is 0 years old is 0.5 centimeter.',
        ],
        correct: 0,
        explanation:
          'Slope: $\\frac{24 - 4}{40 - 0} = \\frac{20}{40} = 0.5$. The units are centimeters of diameter per year of age.\n\nSo for each additional year of age, the line predicts the diameter increases by 0.5 centimeter.\n\n“Increases by 2 centimeters” uses $\\frac{40}{20}$, run over rise. The statement about age increasing per centimeter swaps the roles of the variables. The predicted diameter at age 0 is the $y$-intercept, 4 centimeters, not the slope.',
        hint: 'Compute rise over run from the labeled points, and attach the units of $y$ per unit of $x$.',
        traps: {
          1: {
            type: 'METHOD',
            why: 'You divided the change in age by the change in diameter. Slope is $\\frac{20 \\text{ cm}}{40 \\text{ years}} = 0.5$ cm per year.',
          },
          2: {
            type: 'CONCEPT',
            why: 'This swaps the variables. Diameter is on the vertical axis, so the slope is the change in diameter per year.',
          },
          3: {
            type: 'CONCEPT',
            why: 'The value at age 0 is the $y$-intercept, 4 cm. The slope is a rate, not a starting value.',
          },
        },
      },
      {
        id: 'q304',
        difficulty: 'MEDIUM',
        stem: 'Each choice gives the $y$-values for $x = 0, 1, 2,$ and $3$ in a table. For which table is the relationship between $x$ and $y$ exponential?',
        choices: [
          '$y$: 5, 10, 15, 20',
          '$y$: 1, 2, 4, 7',
          '$y$: 20, 15, 10, 5',
          '$y$: 4, 6, 9, 13.5',
        ],
        correct: 3,
        explanation:
          'In an exponential relationship, each $y$-value is the previous one times the same factor.\n\nFor “4, 6, 9, 13.5”: $\\frac{6}{4} = 1.5$, $\\frac{9}{6} = 1.5$, $\\frac{13.5}{9} = 1.5$. The factor is always 1.5, so this is exponential: $y = 4(1.5)^x$.\n\n“5, 10, 15, 20” starts by doubling, but then it adds 5 each time, so it is linear. “1, 2, 4, 7” also starts by doubling, but $\\frac{7}{4}$ is not 2; its differences 1, 2, 3 grow by 1. “20, 15, 10, 5” subtracts 5 each time, so it is linear.',
        hint: 'Divide each $y$-value by the one before it. An exponential table has a constant ratio.',
        traps: {
          0: {
            type: 'TRAP',
            why: '5 to 10 looks like doubling, but then 10 to 15 is not. The table adds 5 each time, which is linear.',
          },
          1: {
            type: 'TRAP',
            why: '1, 2, 4 looks like doubling, but the next value is 7, not 8. The ratio is not constant.',
          },
          2: {
            type: 'CONCEPT',
            why: 'This table subtracts 5 each time, a constant difference. That is a linear relationship.',
          },
        },
      },
      {
        id: 'q305',
        difficulty: 'HARD',
        stem: "Two groups of students practiced typing for 10 weeks. The scatterplot shows each student's typing speed and number of weeks of practice, with a separate line of best fit for each group. The line for Group 1 passes through $(0, 20)$ and $(10, 60)$, and the line for Group 2 passes through $(0, 35)$ and $(10, 55)$. Which statement is true?",
        figure: {
          file: 'two-variable-data-q305.svg',
          alt: 'Scatterplot of typing speed versus weeks of practice for two groups. Group 1 (circles) has a solid line from (0, 20) to (10, 60). Group 2 (squares) has a dashed line from (0, 35) to (10, 55). The lines cross between 7 and 8 weeks.',
        },
        choices: [
          'The line for Group 2 has the greater slope, and the lines predict the same typing speed at 7.5 weeks of practice.',
          'The line for Group 1 has the greater slope, and the lines predict the same typing speed at 5 weeks of practice.',
          'The line for Group 1 has the greater slope, so it predicts a greater typing speed than the line for Group 2 for every number of weeks shown.',
          'The line for Group 1 has the greater slope, and the lines predict the same typing speed at 7.5 weeks of practice.',
        ],
        correct: 3,
        explanation:
          "Group 1: slope $\\frac{60 - 20}{10} = 4$, line $y = 4x + 20$. Group 2: slope $\\frac{55 - 35}{10} = 2$, line $y = 2x + 35$. Group 1 has the greater slope.\n\nThe lines meet where $4x + 20 = 2x + 35$, so $2x = 15$ and $x = 7.5$ weeks (both predict 50 words per minute).\n\nThe statement with 5 weeks is wrong: at $x = 5$, Group 1's line gives 40 and Group 2's gives 45. The claim that Group 1 is predicted faster for every number of weeks ignores that Group 2 starts higher; Group 2 is predicted faster before 7.5 weeks. The first statement has the slopes backward: Group 2's line starts higher but rises more slowly.",
        hint: 'Write an equation for each line. A greater slope means faster improvement, not a higher value everywhere.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: "Group 2's line starts higher, but it rises only 20 over 10 weeks. Group 1's rises 40, so Group 1 has the greater slope.",
          },
          1: {
            type: 'CALCULATION',
            why: 'At 5 weeks the lines give 40 and 45, not equal. Solving $4x + 20 = 2x + 35$ gives $x = 7.5$.',
          },
          2: {
            type: 'TRAP',
            why: "A greater slope does not mean greater values everywhere. Before 7.5 weeks, Group 2's line is higher because it starts at 35.",
          },
        },
      },
      {
        id: 'q306',
        difficulty: 'HARD',
        stem: 'A biologist models the number of birds in a colony using the exponential model $P(t) = 1{,}200(1.15)^t$, where $t$ is the number of years since 2020. A second biologist uses a linear model that gives the same number of birds as the exponential model when $t = 0$ and when $t = 2$. What number of birds does the linear model predict for $t = 5$?',
        spr: { value: 2167.5, tolerance: 0.05, display: '2167.5 (or 4335/2)' },
        explanation:
          'Exponential values: $P(0) = 1{,}200$ and $P(2) = 1{,}200(1.15)^2 = 1{,}200(1.3225) = 1{,}587$.\n\nThe linear model passes through $(0, 1{,}200)$ and $(2, 1{,}587)$, so its slope is $\\frac{1{,}587 - 1{,}200}{2} = 193.5$ birds per year. Its equation is $L(t) = 1{,}200 + 193.5t$.\n\nAt $t = 5$: $L(5) = 1{,}200 + 193.5(5) = 1{,}200 + 967.5 = 2{,}167.5$.\n\nThe exponential model gives about 2,413.6 at $t = 5$, which answers for the wrong model. Using 15% of 1,200, or 180 birds, as the yearly increase gives 2,100, but the linear model must match the exponential model at $t = 2$, not grow by 180 per year.',
        hint: 'Find the exponential value at $t = 2$. Then build the line through the two matching points.',
        sprTraps: [
          {
            value: 2413.6,
            type: 'MISREAD',
            why: "About 2,413.6 is the exponential model's value at $t = 5$. The question asks for the linear model.",
          },
          {
            value: 2100,
            type: 'METHOD',
            why: 'You added 15% of 1,200 each year. The line must pass through $(2, 1{,}587)$, so its slope is 193.5, not 180.',
          },
        ],
      },
    ],
    probability: [
      {
        id: 'q301',
        difficulty: 'EASY',
        stem: 'A jar contains 12 red beads, 8 white beads, and 20 green beads. If one bead is chosen at random, what is the probability that it is NOT green?',
        spr: { value: 0.5, tolerance: 0.001, display: '0.5 (or 1/2)' },
        explanation:
          'There are $12 + 8 + 20 = 40$ beads, and $12 + 8 = 20$ of them are not green.\n\nProbability: $\\frac{20}{40} = 0.5$.\n\n0.3 is the probability of red only, and 0.2 is the probability of white only. Beads that are not green include both colors.',
        hint: 'Count the beads that are red or white, then divide by the total.',
        sprTraps: [
          {
            value: 0.3,
            type: 'MISREAD',
            why: '0.3 is $\\frac{12}{40}$, the chance of red only. White beads are also not green.',
          },
          {
            value: 0.2,
            type: 'MISREAD',
            why: '0.2 is $\\frac{8}{40}$, the chance of white only. Red beads are also not green.',
          },
        ],
      },
      {
        id: 'q302',
        difficulty: 'MEDIUM',
        stem: 'The bar graph shows the number of cars owned by each of 50 households on a street. If one of these households is selected at random, what is the probability that it owns at least 2 cars?',
        figure: {
          file: 'probability-q302.svg',
          alt: 'Bar graph titled Cars per Household. 0 cars: 6 households. 1 car: 22. 2 cars: 15. 3 cars: 7. Vertical axis from 0 to 25 in steps of 5.',
        },
        choices: ['0.14', '0.30', '0.44', '0.56'],
        correct: 2,
        explanation:
          '"At least 2 cars" means 2 cars or 3 cars: $15 + 7 = 22$ households.\n\nProbability: $\\frac{22}{50} = 0.44$.\n\n“0.30” counts only the households with exactly 2 cars. “0.14” counts only those with 3 cars. “0.56” is the probability of fewer than 2 cars ($\\frac{6 + 22}{50}$), the opposite event. Note that the 1-car bar also has a height of 22, which makes it easy to read the wrong bar.',
        hint: '"At least 2" includes 2 and every value above 2.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '0.14 counts only the 7 households with 3 cars. Households with exactly 2 cars also have at least 2.',
          },
          1: {
            type: 'MISREAD',
            why: '0.30 counts only households with exactly 2 cars. "At least 2" also includes the 7 with 3 cars.',
          },
          3: {
            type: 'MISREAD',
            why: '0.56 is the chance of fewer than 2 cars, $\\frac{6 + 22}{50}$. You want 2 or 3 cars.',
          },
        },
      },
      {
        id: 'q303',
        difficulty: 'MEDIUM',
        passage:
          'A bakery recorded the size and flavor of 200 cakes it sold.\n| | Chocolate | Vanilla | Lemon | Total |\n| Small | 40 | 35 | 25 | 100 |\n| Large | 60 | 25 | 15 | 100 |\n| Total | 100 | 60 | 40 | 200 |',
        stem: 'If one of the lemon cakes is selected at random, what is the probability that it is large?',
        choices: ['0.075', '0.15', '0.375', '0.625'],
        correct: 2,
        explanation:
          'The cake is chosen from the 40 lemon cakes. Of these, 15 are large.\n\nProbability: $\\frac{15}{40} = 0.375$.\n\n“0.15” is $\\frac{15}{100}$, the probability that a large cake is lemon; the condition is reversed. “0.075” is $\\frac{15}{200}$, which uses all cakes. “0.625” is $\\frac{25}{40}$, the probability that a lemon cake is small.',
        hint: 'The group you choose from is the lemon cakes. Use that column total as the denominator.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '$\\frac{15}{200}$ uses all cakes. The cake is chosen only from the 40 lemon cakes.',
          },
          1: {
            type: 'CONCEPT',
            why: '$\\frac{15}{100}$ is the chance that a large cake is lemon. Here the group is lemon cakes: $\\frac{15}{40}$.',
          },
          3: {
            type: 'MISREAD',
            why: '$\\frac{25}{40}$ is the chance that a lemon cake is small. The question asks for large.',
          },
        },
      },
      {
        id: 'q304',
        difficulty: 'HARD',
        stem: 'The bar graph shows how many students in two driving classes passed and failed a driving test. One student is selected at random from all the students who passed, and, separately, one student is selected at random from all the students who failed. What is the probability that both selected students are from Class A?',
        figure: {
          file: 'probability-q304.svg',
          alt: 'Grouped bar graph titled Results on a Driving Test. Class A: 24 passed, 6 failed. Class B: 18 passed, 12 failed. Vertical axis from 0 to 30 in steps of 5.',
        },
        choices: ['$\\frac{1}{25}$', '$\\frac{4}{25}$', '$\\frac{4}{21}$', '$\\frac{1}{2}$'],
        correct: 2,
        explanation:
          'Students who passed: $24 + 18 = 42$, of whom 24 are in Class A. So $P(\\text{Class A} \\mid \\text{passed}) = \\frac{24}{42} = \\frac{4}{7}$.\n\nStudents who failed: $6 + 12 = 18$, of whom 6 are in Class A. So $P(\\text{Class A} \\mid \\text{failed}) = \\frac{6}{18} = \\frac{1}{3}$.\n\nThe selections are independent, so multiply: $\\frac{4}{7} \\times \\frac{1}{3} = \\frac{4}{21}$.\n\n“$\\frac{4}{25}$” multiplies $\\frac{24}{30}$ and $\\frac{6}{30}$, the pass and fail rates **within** Class A; the conditions are reversed. “$\\frac{1}{25}$” uses all 60 students as the group for both selections. “$\\frac{1}{2}$” is just the share of all students who are in Class A.',
        hint: 'Each selection has its own group: first the students who passed, then the students who failed.',
        traps: {
          0: {
            type: 'METHOD',
            why: 'You divided by all 60 students both times. Each student is picked from a smaller group: 42 who passed, 18 who failed.',
          },
          1: {
            type: 'CONCEPT',
            why: '$\\frac{24}{30}$ and $\\frac{6}{30}$ are rates within Class A. You need the share of passers in Class A, $\\frac{24}{42}$, and of failers, $\\frac{6}{18}$.',
          },
          3: {
            type: 'TRAP',
            why: '$\\frac{1}{2}$ is the share of all students in Class A. Both picks must be from Class A, and each comes from a different group.',
          },
        },
      },
      {
        id: 'q305',
        difficulty: 'HARD',
        stem: 'A bag contains only red marbles and yellow marbles. The probability of randomly selecting a red marble from the bag is $\\frac{3}{8}$. After 4 red marbles are removed from the bag, the probability of randomly selecting a red marble is $\\frac{1}{4}$. How many marbles were in the bag before the red marbles were removed?',
        spr: { value: 24, display: '24' },
        explanation:
          'Let $n$ be the original number of marbles. Then there were $\\frac{3}{8}n$ red marbles.\n\nAfter 4 red marbles are removed: $\\frac{\\frac{3}{8}n - 4}{n - 4} = \\frac{1}{4}$.\n\nCross-multiply: $\\frac{3}{2}n - 16 = n - 4$, so $\\frac{1}{2}n = 12$ and $n = 24$.\n\nCheck: 9 red out of 24 is $\\frac{3}{8}$; after removing 4, 5 red out of 20 is $\\frac{1}{4}$.\n\n20 is the number of marbles after the removal, and 9 is the original number of red marbles.',
        hint: 'Removing red marbles changes both the number of red marbles and the total.',
        sprTraps: [
          {
            value: 20,
            type: 'MISREAD',
            why: '20 is the number of marbles after the 4 red ones are removed. The question asks for the number before.',
          },
          {
            value: 9,
            type: 'MISREAD',
            why: '9 is the original number of red marbles. The question asks for all the marbles in the bag.',
          },
          {
            value: 32,
            type: 'METHOD',
            why: 'You kept the total at $n$ after removing marbles, solving $\\frac{3}{8}n - 4 = \\frac{1}{4}n$. The total also drops by 4.',
          },
        ],
      },
      {
        id: 'q306',
        difficulty: 'EASY',
        stem: 'The probability that a randomly selected battery from a shipment is defective is 0.035. What is the probability that a randomly selected battery from the shipment is NOT defective?',
        choices: ['0.035', '0.065', '0.65', '0.965'],
        correct: 3,
        explanation:
          'A battery is either defective or not, so the two probabilities add to 1: $1 - 0.035 = 0.965$.\n\n“0.065” subtracts 0.035 from 0.1 instead of 1, and “0.65” subtracts 0.35 instead of 0.035. “0.035” is the probability of the event itself, not its complement.',
        hint: 'The probability of an event and the probability of its complement add to 1.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '0.035 is the chance a battery IS defective. The question asks for NOT defective: $1 - 0.035$.',
          },
          1: {
            type: 'CALCULATION',
            why: 'You subtracted 0.035 from 0.1 instead of from 1. Line up the decimals: $1.000 - 0.035 = 0.965$.',
          },
          2: {
            type: 'CALCULATION',
            why: 'You used 0.35 instead of 0.035. Line up the decimals: $1.000 - 0.035 = 0.965$.',
          },
        },
      },
    ],
    'inference-margin-of-error': [
      {
        id: 'q301',
        difficulty: 'EASY',
        stem: 'A principal wants to estimate the mean number of hours per week that students at her school spend on homework. Which sampling method is most likely to produce a sample that represents all students at the school?',
        choices: [
          'Survey the students who are in the school library after classes end',
          "Survey the members of the school's honor society",
          'Survey all the students in one physics class',
          'Survey 100 students selected at random from a list of all students at the school',
        ],
        correct: 3,
        explanation:
          'A sample represents a population best when every member of the population has an equal chance of being chosen. Selecting students at random from a list of all students does this.\n\nStudents in the library after classes and honor society members probably spend more time on homework than typical students, so those samples are biased. One physics class includes only students taking that course, often from just one or two grades.',
        hint: 'Which method gives every student at the school the same chance of being chosen?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Students who stay in the library after class likely study more than average, so this sample would overestimate.',
          },
          1: {
            type: 'TRAP',
            why: 'Honor society members are likely to spend more time on homework than typical students, which biases the estimate.',
          },
          2: {
            type: 'TRAP',
            why: 'One class is a convenience sample: only physics students, often from one or two grades. Most students had no chance to be chosen.',
          },
        },
      },
      {
        id: 'q302',
        difficulty: 'MEDIUM',
        stem: 'An orchard selected a random sample of 40 apples from its harvest and weighed each one. The histogram shows the results. Each interval includes its left endpoint but not its right endpoint. Based on the sample, which of the following is the best estimate of the percent of all apples in the harvest that weigh at least 200 grams?',
        figure: {
          file: 'inference-margin-of-error-q302.svg',
          alt: 'Histogram titled Weights of 40 Sampled Apples. 160 to 180 grams: 8 apples. 180 to 200: 14. 200 to 220: 12. 220 to 240: 6. Vertical axis from 0 to 16 in steps of 2.',
        },
        choices: ['15%', '18%', '30%', '45%'],
        correct: 3,
        explanation:
          'Apples weighing at least 200 grams are in the intervals 200 to 220 (12 apples) and 220 to 240 (6 apples): $12 + 6 = 18$ apples.\n\nPercent of the sample: $\\frac{18}{40} = 0.45 = 45\\%$. Since the sample is random, 45% is the best estimate for the whole harvest.\n\n“18%” uses the count as a percent, but the sample has 40 apples, not 100. “30%” counts only the 200 to 220 bar, and “15%” counts only the 220 to 240 bar.',
        hint: 'Add the bars for 200 grams and above, then divide by the 40 apples in the sample.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '15% is $\\frac{6}{40}$, only the 220 to 240 bar. Apples from 200 to 220 grams also weigh at least 200 grams.',
          },
          1: {
            type: 'CONCEPT',
            why: '18 is the number of apples, not a percent. Out of 40 apples, 18 is $\\frac{18}{40} = 45\\%$.',
          },
          2: {
            type: 'MISREAD',
            why: '30% is $\\frac{12}{40}$, only the 200 to 220 bar. Add the 6 apples from 220 to 240 grams.',
          },
        },
      },
      {
        id: 'q303',
        difficulty: 'MEDIUM',
        stem: 'A random sample of runners who finished a city marathon had a mean age of 41 years. Based on the sample, the mean age of all runners who finished the marathon is estimated to be 41 years, with a margin of error of 3 years. Which of the following is NOT a plausible value for the mean age of all runners who finished the marathon?',
        choices: ['37.5 years', '38.5 years', '40 years', '43.8 years'],
        correct: 0,
        explanation:
          'The plausible values for the population mean run from $41 - 3 = 38$ to $41 + 3 = 44$ years.\n\n37.5 years is below 38, so it is not plausible.\n\n“38.5 years,” “40 years,” and “43.8 years” are all between 38 and 44, so each is plausible. 43.8 may look far from 41, but it is still within 3 years of the estimate.',
        hint: 'Find the plausible range, then look for the value that falls outside it.',
        traps: {
          1: {
            type: 'CALCULATION',
            why: '38.5 is inside the range 38 to 44. Only a value below 38 or above 44 is not plausible.',
          },
          2: {
            type: 'CONCEPT',
            why: '40 is within 3 years of the estimate, 41, so it is plausible. A value need not equal 41 to be plausible.',
          },
          3: {
            type: 'TRAP',
            why: '43.8 is near the top of the range, but the upper limit is $41 + 3 = 44$, so 43.8 is still plausible.',
          },
        },
      },
      {
        id: 'q304',
        difficulty: 'HARD',
        stem: 'A manufacturer claims that the mean length of the bolts it produces is 5.00 centimeters. An inspector measured a random sample of 100 bolts from the production line. The sample mean length was 5.02 centimeters, and the estimate had a margin of error of 0.03 centimeter. Which conclusion is best supported by these results?',
        choices: [
          'The claim is false, because the sample mean of 5.02 centimeters is not equal to 5.00 centimeters.',
          'The results are consistent with the claim, because 5.00 centimeters is a plausible value for the mean length of all the bolts.',
          'The results prove that the mean length of all the bolts is exactly 5.00 centimeters.',
          'The results are consistent with the claim only if every bolt in the sample is between 4.99 and 5.05 centimeters long.',
        ],
        correct: 1,
        explanation:
          'The plausible range for the mean length of all bolts is $5.02 \\pm 0.03$, or 4.99 to 5.05 centimeters. The claimed value, 5.00, is inside this range, so the data do not contradict the claim.\n\nThe first statement treats the sample mean as exact; a sample mean usually differs a little from the population mean. Being consistent with the claim does not prove it, since many other values, like 5.04, are also plausible. The interval is about the **mean**, not about the length of each bolt, so individual bolts may be outside 4.99 to 5.05.',
        hint: 'Build the plausible range for the population mean, then check where the claimed value falls.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Sample means vary from sample to sample. The difference of 0.02 is within the margin of error, so 5.00 is plausible.',
          },
          2: {
            type: 'TRAP',
            why: 'Consistent is not proven. Other values, like 5.04, are just as plausible, so the exact mean is not determined.',
          },
          3: {
            type: 'CONCEPT',
            why: 'The margin of error is about the mean length, not about each bolt. Individual bolts can fall outside 4.99 to 5.05.',
          },
        },
      },
      {
        id: 'q305',
        difficulty: 'HARD',
        stem: 'Researchers took a random sample of commuters in each of three regions and estimated the mean one-way commute time in each region. The graph shows each estimate as a dot, with a bar showing the plausible range given by its margin of error. Region 1: 42 minutes with a margin of error of 5 minutes. Region 2: 50 minutes with a margin of error of 4 minutes. Region 3: 58 minutes with a margin of error of 3 minutes. For which pairs of regions do the results support the conclusion that the mean commute times of all commuters in the two regions are different?',
        figure: {
          file: 'inference-margin-of-error-q305.svg',
          alt: 'Interval plot of estimated mean commute times. Region 1: estimate 42, range 37 to 47. Region 2: estimate 50, range 46 to 54. Region 3: estimate 58, range 55 to 61. Axis from 30 to 65 minutes.',
        },
        choices: [
          'Region 1 and Region 3 only',
          'Region 1 and Region 2 only',
          'Region 1 and Region 3, and Region 2 and Region 3, only',
          'All three pairs of regions',
        ],
        correct: 2,
        explanation:
          "Plausible ranges: Region 1, 37 to 47; Region 2, 46 to 54; Region 3, 55 to 61.\n\n• Regions 1 and 2: the ranges overlap from 46 to 47, so a common mean is plausible. A difference is not supported.\n• Regions 1 and 3: 47 is below 55, so the ranges do not overlap. A difference is supported.\n• Regions 2 and 3: 54 is below 55, so the ranges do not overlap. A difference is supported.\n\nSo the pairs are Region 1 with Region 3 and Region 2 with Region 3.\n\n“Region 1 and Region 3 only” misses that Region 2's range ends at 54, just below Region 3's start at 55. “All three pairs” compares only the estimates, which are 8 minutes apart in each pair, but the margins of error differ.",
        hint: 'Compare the ranges, not the estimates. Check each pair for overlap.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: "Region 2's range ends at $50 + 4 = 54$ and Region 3's starts at $58 - 3 = 55$. They do not overlap either.",
          },
          1: {
            type: 'METHOD',
            why: 'Regions 1 and 2 are the one pair that does overlap (46 to 47). Their means could be equal.',
          },
          3: {
            type: 'TRAP',
            why: 'Each pair of estimates is 8 minutes apart, but Regions 1 and 2 have the widest ranges, which overlap from 46 to 47.',
          },
        },
      },
      {
        id: 'q306',
        difficulty: 'HARD',
        stem: "A city has 42,000 adult residents. In a random sample of 600 adult residents, 138 said they use the city's bike-share program. The estimate of the percent of all adult residents who use the program has a margin of error of 3.5 percentage points. Based on these results, what is the least plausible number of adult residents of the city who use the bike-share program?",
        spr: { value: 8190, display: '8190' },
        explanation:
          'Sample percent: $\\frac{138}{600} = 0.23 = 23\\%$.\n\nPlausible range: $23\\% - 3.5\\% = 19.5\\%$ to $23\\% + 3.5\\% = 26.5\\%$.\n\nLeast plausible number: $0.195 \\times 42{,}000 = 8{,}190$ residents.\n\n9,660 uses the point estimate, 23%. 11,130 uses 26.5%, the greatest plausible percent.',
        hint: 'Turn 138 out of 600 into a percent, subtract the margin of error, then apply the result to 42,000.',
        sprTraps: [
          {
            value: 9660,
            type: 'MISREAD',
            why: '9,660 uses 23%, the point estimate. The least plausible value uses $23\\% - 3.5\\% = 19.5\\%$.',
          },
          {
            value: 11130,
            type: 'MISREAD',
            why: '11,130 uses 26.5%, the top of the range. The question asks for the least plausible number.',
          },
          {
            value: 134.5,
            type: 'METHOD',
            why: 'You subtracted the margin of error from the sample count. The 3.5 is percentage points, not people.',
          },
        ],
      },
    ],
    'evaluating-statistical-claims': [
      {
        id: 'q301',
        difficulty: 'EASY',
        stem: 'In an experiment on a new plant food, a researcher used a random process to decide which of 80 bean plants would receive the plant food and which would receive only water. What is the main reason for assigning the plants at random?',
        choices: [
          'To make sure the results can be generalized to all bean plants',
          'To make the two groups similar, so that a difference in growth can be attributed to the plant food',
          'To make sure that every plant grows by the same amount',
          'To increase the number of plants in the experiment',
        ],
        correct: 1,
        explanation:
          'Random assignment spreads other differences among the plants, such as size, health, or seed quality, evenly between the two groups. Then, if the groups grow differently, the plant food is the most likely explanation.\n\nGeneralizing to all bean plants would require a random **sample** of bean plants, which is a different idea. Random assignment does not make plants grow equally, and it does not change how many plants are in the study.',
        hint: 'Random assignment is about comparing the groups fairly, not about who is in the study.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Generalizing needs random selection from a population. Random assignment is what supports cause and effect.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Plants will still grow by different amounts. Random assignment balances those differences between the groups.',
          },
          3: {
            type: 'CONCEPT',
            why: 'Random assignment divides the 80 plants into groups; it does not change how many plants there are.',
          },
        },
      },
      {
        id: 'q302',
        difficulty: 'MEDIUM',
        stem: 'The line graph shows the percent of households in two cities that recycled, based on annual surveys from 2018 to 2024. Which claim is best supported by the graph?',
        figure: {
          file: 'evaluating-statistical-claims-q302.svg',
          alt: 'Line graph of percent of households that recycle, 2018 to 2024. City A (solid line): 30, 34, 38, 42, 46, 50, 54. City B (dashed line): 45, 46, 48, 49, 51, 52, 54. The lines meet at 54 in 2024.',
        },
        choices: [
          'From 2018 to 2024, the percent of households that recycled increased by more percentage points in City A than in City B.',
          'The percent of households that recycled was higher in City B than in City A in every year shown.',
          'The percent of households that recycled in City A doubled from 2018 to 2024.',
          'In 2024, the same number of households recycled in City A as in City B.',
        ],
        correct: 0,
        explanation:
          'City A rose from 30% to 54%, an increase of 24 percentage points. City B rose from 45% to 54%, an increase of 9 percentage points. City A increased by more.\n\nIn 2024 both cities were at 54%, so City B was not higher in every year. City A went from 30% to 54%, which is less than double (double would be 60%). The graph shows percents, and the cities may have different numbers of households, so equal percents do not mean equal numbers of households.',
        hint: "Find each city's change from 2018 to 2024. Be careful with claims about counts when the graph shows percents.",
        traps: {
          1: {
            type: 'MISREAD',
            why: 'In 2024 both lines reach 54%. City B was higher in every year except the last one.',
          },
          2: {
            type: 'CALCULATION',
            why: 'Doubling 30% gives 60%. City A reached only 54%, an increase of 80%, not 100%.',
          },
          3: {
            type: 'TRAP',
            why: 'The graph shows percents. Equal percents mean equal numbers only if the cities have the same number of households.',
          },
        },
      },
      {
        id: 'q303',
        difficulty: 'HARD',
        stem: 'A town selected 1,200 registered voters at random and asked, "Do you agree that the town should stop wasting money on its outdated public library?" Of the 1,050 voters who responded, 68% answered "yes." A council member concluded that about 68% of the town\'s registered voters want to stop funding the library. Which statement best explains why this conclusion may not be valid?',
        choices: [
          "The sample is too small, because 1,200 is only a small fraction of the town's voters.",
          'The results apply only to the 1,050 voters who responded.',
          'The large size of the sample ensures that the estimate is accurate.',
          'The wording of the question may have encouraged "yes" answers, so the results may overstate support for ending library funding.',
        ],
        correct: 3,
        explanation:
          'The question calls library spending "wasting money" and the library "outdated." A leading question like this pushes people toward one answer, so the 68% may be higher than the true level of support. Random selection and a high response rate (1,050 of 1,200) cannot fix a biased question.\n\nA random sample of 1,200 is plenty large, and its size does not depend on being a large fraction of the population. With a random sample and high response, the results can be generalized beyond the people who responded. A large sample does not protect against a biased question, so the statement that it ensures accuracy is wrong.',
        hint: 'The sampling looks fine. Read the survey question itself closely.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'A random sample of 1,200 is large enough. What matters is how the sample was chosen and how the question was asked.',
          },
          1: {
            type: 'CONCEPT',
            why: 'The voters were randomly selected and 87.5% responded, so the results could generalize, if the question were neutral.',
          },
          2: {
            type: 'TRAP',
            why: 'Sample size cannot fix a biased question. Words like "wasting" and "outdated" push people toward "yes."',
          },
        },
      },
      {
        id: 'q304',
        difficulty: 'HARD',
        stem: 'District Z has 50 fourth-grade classrooms. All 50 were randomly assigned to use either a new reading program or the current reading program for one school year, with 25 classrooms in each group. At the end of the year, the classrooms that used the new program had significantly higher mean reading scores. Which conclusion is most appropriate?',
        choices: [
          'The new program would cause higher reading scores in fourth-grade classrooms across the country.',
          'The study shows only an association, because the classrooms were not randomly selected from a larger population.',
          'The new program likely caused higher reading scores for fourth-grade classrooms in District Z.',
          'The new program would cause higher reading scores for every grade level in District Z.',
        ],
        correct: 2,
        explanation:
          'The classrooms were **randomly assigned** to the programs, so the difference in scores can be attributed to the program. The study included every fourth-grade classroom in District Z, so the conclusion applies to that group.\n\nClassrooms in other districts were not studied, and neither were other grade levels, so those statements go too far. The lack of random **selection** limits whom the result applies to, but random **assignment** still supports a cause-and-effect conclusion for the classrooms studied.',
        hint: 'Random assignment tells you whether the program caused the difference. Then ask which classrooms the study covered.',
        traps: {
          0: {
            type: 'TRAP',
            why: "Only District Z's classrooms were studied. Other districts may differ in students, teachers, or resources.",
          },
          1: {
            type: 'CONCEPT',
            why: 'Random selection affects generalizing, not causation. Random assignment to programs supports a causal conclusion.',
          },
          3: {
            type: 'TRAP',
            why: "Only fourth-grade classrooms were studied. The program's effect on other grade levels is unknown.",
          },
        },
      },
      {
        id: 'q305',
        difficulty: 'HARD',
        stem: 'A sleep researcher placed an ad seeking adults with trouble sleeping, and 200 adults responded. The researcher randomly assigned 100 of them to do a nightly breathing exercise and the other 100 not to. After one month, each participant reported whether their sleep had improved. The segmented bar graph shows the results, and the difference between the groups was statistically significant. Which conclusion is most appropriate?',
        figure: {
          file: 'evaluating-statistical-claims-q305.svg',
          alt: 'Segmented bar graph titled Results of a Sleep Study. Exercises group: 64% improved sleep, 36% did not improve. No exercises group: 41% improved sleep, 59% did not improve.',
        },
        choices: [
          'The breathing exercise likely improves sleep for adults with trouble sleeping who are similar to those who responded to the ad.',
          'The breathing exercise would improve sleep for 64% of all adults.',
          'The study shows only an association, because the participants were not a random sample.',
          'The breathing exercise improves sleep for every adult who does it.',
        ],
        correct: 0,
        explanation:
          'Random assignment to the exercise or no exercise means the significant difference (64% versus 41% improved) can be attributed to the exercise. Because participants responded to an ad rather than being randomly selected, the conclusion should be limited to people similar to the participants.\n\n“64% of all adults” extends the result to a population that was not sampled; the participants all had trouble sleeping and chose to respond. Not being a random sample limits generalization but does not reduce an experiment to an association. And 36% of the exercise group did not improve, so the exercise does not work for everyone.',
        hint: 'The participants were not randomly selected, but they were randomly assigned. What does each fact allow you to say?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'Participants were volunteers with sleep trouble, not a random sample of all adults. The 64% applies only to this group.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Random assignment makes this an experiment, so cause and effect is supported for people like the volunteers.',
          },
          3: {
            type: 'TRAP',
            why: '36% of the exercise group did not improve. The exercise raised the rate of improvement; it did not help everyone.',
          },
        },
      },
      {
        id: 'q306',
        difficulty: 'MEDIUM',
        stem: 'A cereal company surveyed members of its customer rewards program online, and 72% of the members who responded said they prefer the company\'s cereal to all other brands. An advertisement then claimed, "72% of shoppers prefer our cereal." Why is this claim not supported by the survey?',
        choices: [
          'The company should have asked the question in person instead of online.',
          'The survey did not have enough respondents to calculate a percent.',
          'A preference of 72% is too high to be believable.',
          "Members of the company's rewards program are likely to favor its cereal more than shoppers in general.",
        ],
        correct: 3,
        explanation:
          "People who join a company's rewards program usually already buy and like its products. The sample was drawn only from this group, so it overrepresents fans of the cereal, and the 72% cannot be applied to all shoppers.\n\nThe survey method (online or in person) is not the key issue here, and the question gives no reason to think there were too few respondents. A high percent is not a problem by itself; the problem is who was surveyed.",
        hint: 'Who was eligible to answer the survey, and how might they differ from shoppers in general?',
        traps: {
          0: {
            type: 'TRAP',
            why: "Changing to in-person questions would not fix the sample. It would still include only the company's rewards members.",
          },
          1: {
            type: 'TRAP',
            why: 'Nothing suggests there were too few responses. Even many responses from loyal customers would not represent all shoppers.',
          },
          2: {
            type: 'TRAP',
            why: "A high percent can be accurate. The issue is that only the company's loyal customers were asked.",
          },
        },
      },
    ],
  },
};
