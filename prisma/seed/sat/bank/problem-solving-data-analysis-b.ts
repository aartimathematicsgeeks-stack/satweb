import type { SatBank } from '../types';

/** Extra problem-solving-data-analysis items (part b). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'problem-solving-data-analysis',
  items: {
    'ratios-rates-proportions-units': [
      {
        id: 'q201',
        difficulty: 'EASY',
        stem: 'A model of a sports car is built to a scale of 1 to 24, meaning each length on the model is $\\frac{1}{24}$ of the matching length on the real car. The real car is 4.32 meters long. How long, in centimeters, is the model? (1 meter = 100 centimeters)',
        choices: ['0.18', '18', '103.68', '180'],
        correct: 1,
        explanation:
          'Convert the real length to centimeters: $4.32 \\times 100 = 432$ cm.\n\nThe model is $\\frac{1}{24}$ as long: $432 \\div 24 = 18$ cm.\n\n“0.18” is the model length in meters ($4.32 \\div 24$); the question asks for centimeters. “103.68” multiplies by 24, which would make the model bigger than the car. “180” is off by a factor of 10 in the unit conversion.',
        hint: 'A model is smaller than the real object. Convert to centimeters, then divide by the scale factor.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '0.18 is the model length in meters. Convert to centimeters by multiplying by 100.',
          },
          2: {
            type: 'METHOD',
            why: 'You multiplied by 24, which would make the model larger than the car. A 1 to 24 model is smaller, so divide.',
          },
          3: {
            type: 'CALCULATION',
            why: 'You converted meters to centimeters with a factor of 1,000. One meter is 100 centimeters, so the car is 432 cm.',
          },
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        stem: 'The bar graph shows the number of trees of each type in a park. What is the ratio of the number of maple trees to the number of pine trees?',
        figure: {
          file: 'ratios-rates-proportions-units-q202.svg',
          alt: 'Bar graph titled Trees in Lakeview Park. Oak has 24 trees, Maple has 32, Pine has 16, and Birch has 28. The vertical axis runs from 0 to 40 in steps of 4.',
        },
        choices: ['1:2', '3:2', '8:7', '2:1'],
        correct: 3,
        explanation:
          'From the graph, there are 32 maple trees and 16 pine trees. The ratio of maple to pine is $32 : 16$, which simplifies to $2 : 1$.\n\n“1:2” reverses the order and gives pine to maple. “8:7” compares maple with birch ($32 : 28$). “3:2” compares oak with pine ($24 : 16$).',
        hint: 'Read the two bars named in the question, and keep them in the order the question lists them.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '1:2 is pine to maple. The question lists maple first, so the ratio is $32 : 16 = 2 : 1$.',
          },
          1: {
            type: 'MISREAD',
            why: '3:2 is $24 : 16$, which uses the oak bar instead of the maple bar.',
          },
          2: {
            type: 'MISREAD',
            why: '8:7 is $32 : 28$, which uses the birch bar instead of the pine bar.',
          },
        },
      },
      {
        id: 'q203',
        difficulty: 'MEDIUM',
        stem: 'A 1.5-liter bottle of sparkling water costs 2.85 dollars. At the same price per milliliter, what would 250 milliliters of the water cost, in dollars? (1 liter = 1,000 milliliters)',
        spr: { value: 0.475, tolerance: 0.0005, display: '0.475 (or 19/40)' },
        explanation:
          'The bottle holds $1.5 \\times 1{,}000 = 1{,}500$ mL. The price per milliliter is $\\frac{2.85}{1{,}500} = 0.0019$ dollar.\n\nFor 250 mL: $250 \\times 0.0019 = 0.475$ dollar.\n\nYou can also notice that 250 mL is $\\frac{1}{6}$ of 1,500 mL, and $\\frac{2.85}{6} = 0.475$.\n\n1.9 is the price per liter, and 0.0019 is the price per milliliter; neither is the price of 250 mL.',
        hint: 'What fraction of the bottle is 250 milliliters?',
        sprTraps: [
          {
            value: 1.9,
            type: 'MISREAD',
            why: '1.9 dollars is the price of 1 liter. The question asks about 250 mL, which is a quarter of a liter.',
          },
          {
            value: 0.0019,
            type: 'MISREAD',
            why: '0.0019 dollar is the price of a single milliliter. Multiply by 250 to get the price of 250 mL.',
          },
        ],
      },
      {
        id: 'q204',
        difficulty: 'MEDIUM',
        stem: 'Before a trip, a traveler exchanged 400 US dollars for euros at a rate of 1 US dollar = 0.92 euro. During the trip she spent 250 euros. After the trip she exchanged the remaining euros back to US dollars at a rate of 1 euro = 1.05 US dollars. How many US dollars did she receive?',
        choices: ['112.38', '123.90', '128.26', '157.50'],
        correct: 1,
        explanation:
          'Euros received: $400 \\times 0.92 = 368$ euros. After spending 250 euros, she has $368 - 250 = 118$ euros.\n\nExchanging back: $118 \\times 1.05 = 123.90$ US dollars.\n\n“157.50” subtracts 250 euros from 400 dollars as if the currencies were the same. “112.38” divides 118 by 1.05, but each euro is worth more than a dollar here, so the dollar amount must be larger. “128.26” divides by the first rate, 0.92, instead of using the return rate.',
        hint: 'Keep track of the currency at every step. Spend euros only after you have converted to euros.',
        traps: {
          0: {
            type: 'METHOD',
            why: 'You divided by 1.05. Since 1 euro buys 1.05 dollars, multiply: $118 \\times 1.05$.',
          },
          2: {
            type: 'METHOD',
            why: 'You reversed the first exchange rate ($118 \\div 0.92$). The return trip uses its own rate, 1.05 dollars per euro.',
          },
          3: {
            type: 'CONCEPT',
            why: 'You subtracted 250 euros from 400 dollars. Convert the dollars to euros first, since she spent euros.',
          },
        },
      },
      {
        id: 'q205',
        difficulty: 'MEDIUM',
        stem: 'The graph shows the volume of water in a tank as it drains at a constant rate for the first 20 minutes. If the tank keeps draining at this rate, how many minutes after it starts draining will the tank be empty?',
        figure: {
          file: 'ratios-rates-proportions-units-q205.svg',
          alt: 'Graph of volume in liters versus time in minutes from 0 to 20. A straight decreasing line passes through the labeled points (0, 480) and (10, 360) and reaches 240 liters at 20 minutes.',
        },
        choices: ['12', '30', '40', '48'],
        correct: 2,
        explanation:
          'From the labeled points, the volume drops from 480 to 360 liters in 10 minutes, so the tank drains at $\\frac{120}{10} = 12$ liters per minute.\n\nStarting from 480 liters, it is empty after $480 \\div 12 = 40$ minutes.\n\n“30” is $360 \\div 12$, the time it takes to drain from the 10-minute mark, not from the start. “12” is the rate, not a time. “48” divides 480 by 10 minutes, which mixes up the volume and the time interval.',
        hint: 'Find how many liters drain each minute, then how long the full starting volume lasts.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '12 is the drain rate in liters per minute. The question asks for the time to empty the tank.',
          },
          1: {
            type: 'MISREAD',
            why: '30 minutes is how long the 360 liters left at minute 10 last. Measured from the start, add those first 10 minutes.',
          },
          3: {
            type: 'METHOD',
            why: '48 is $480 \\div 10$, which does not use the rate. The tank loses 120 liters every 10 minutes, or 12 liters per minute.',
          },
        },
      },
      {
        id: 'q206',
        difficulty: 'HARD',
        stem: 'A farmer spreads fertilizer at a rate of 2.5 kilograms per 100 square meters. The field is a rectangle that measures 0.3 kilometer by 120 meters. Fertilizer is sold only in full 20-kilogram bags. What is the least number of bags the farmer must buy to fertilize the entire field? (1 kilometer = 1,000 meters)',
        spr: { value: 45, display: '45' },
        explanation:
          'Convert the length: $0.3 \\text{ km} = 300$ m. Area: $300 \\times 120 = 36{,}000 \\text{ m}^2$.\n\nThe field has $36{,}000 \\div 100 = 360$ blocks of 100 square meters, so it needs $360 \\times 2.5 = 900$ kg of fertilizer.\n\nBags: $900 \\div 20 = 45$ bags exactly.\n\n900 is the fertilizer in kilograms, not the number of bags. If 0.3 km is converted to 30 m, the area is 10 times too small and you get 4.5 bags.',
        hint: 'Get both sides in meters, then count how many 100-square-meter sections the field has.',
        sprTraps: [
          {
            value: 900,
            type: 'MISREAD',
            why: '900 is the kilograms of fertilizer needed. Each bag holds 20 kg, so divide by 20.',
          },
          {
            value: 4.5,
            type: 'CALCULATION',
            why: 'You converted 0.3 km to 30 m. A kilometer is 1,000 meters, so 0.3 km is 300 m.',
          },
          {
            value: 360,
            type: 'MISREAD',
            why: '360 is the number of 100-square-meter sections. Each section needs 2.5 kg, and each bag holds 20 kg.',
          },
        ],
      },
      {
        id: 'q207',
        difficulty: 'HARD',
        stem: 'At a summer camp, the ratio of boys to girls was $7 : 5$. Then 18 boys left the camp and 6 girls arrived, and no one else arrived or left. After these changes, the number of boys equaled the number of girls. How many campers were at the camp before the changes?',
        choices: ['72', '84', '132', '144'],
        correct: 3,
        explanation:
          'Let the original numbers be $7k$ boys and $5k$ girls. After the changes: $7k - 18 = 5k + 6$.\n\nSo $2k = 24$ and $k = 12$. Originally there were $7(12) = 84$ boys and $5(12) = 60$ girls, for a total of $144$ campers.\n\nCheck: $84 - 18 = 66$ boys and $60 + 6 = 66$ girls.\n\n“84” is the original number of boys only. “132” is the total after the changes ($66 + 66$). “72” comes from writing $5k - 6$ for the girls, as though 6 girls left instead of arrived.',
        hint: 'Write the original numbers as $7k$ and $5k$, apply the changes, and set them equal.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'You subtracted the 6 girls, which gives $7k - 18 = 5k - 6$ and $k = 6$. The girls arrived, so use $5k + 6$.',
          },
          1: {
            type: 'MISREAD',
            why: '84 is the original number of boys. Add the 60 girls to get the original total.',
          },
          2: {
            type: 'MISREAD',
            why: '132 is the number of campers after the changes. The question asks how many were there before.',
          },
        },
      },
    ],
    percentages: [
      {
        id: 'q201',
        difficulty: 'EASY',
        stem: 'What is 0.6% of 2,500?',
        choices: ['15', '150', '1,500', '15,000'],
        correct: 0,
        explanation:
          'Write 0.6% as a decimal by dividing by 100: $0.6\\% = 0.006$.\n\nThen $0.006 \\times 2{,}500 = 15$.\n\n“150” is 6% of 2,500, and “1,500” is 60% of 2,500: both move the decimal point the wrong number of places. “15,000” multiplies 2,500 by 6.',
        hint: 'A percent means "per hundred." Write 0.6% as a decimal before you multiply.',
        traps: {
          1: {
            type: 'CALCULATION',
            why: '150 is 6% of 2,500. To write 0.6% as a decimal, divide 0.6 by 100 to get 0.006.',
          },
          2: {
            type: 'CALCULATION',
            why: '1,500 is 60% of 2,500. You treated 0.6% as 0.6 instead of 0.006.',
          },
          3: {
            type: 'CONCEPT',
            why: 'You multiplied by 6. A percent is a number out of 100, so 0.6% is far less than 1 whole.',
          },
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        stem: 'Each student at a school voted for one of four new mascots. The bar graph shows the results. What percent of the votes were for the Wolves?',
        figure: {
          file: 'percentages-q202.svg',
          alt: 'Bar graph titled Votes for New School Mascot. Hawks: 45 votes. Bears: 30. Wolves: 60. Foxes: 15. The vertical axis runs from 0 to 70 in steps of 10.',
        },
        choices: ['25%', '30%', '40%', '60%'],
        correct: 2,
        explanation:
          'Total votes: $45 + 30 + 60 + 15 = 150$. Wolves received 60 votes.\n\nPercent: $\\frac{60}{150} \\times 100 = 40\\%$.\n\n“60%” reads the number of votes as a percent; that would be true only if there were 100 votes. “25%” assumes each of the four mascots gets an equal share. “30%” is the number of votes for the Bears.',
        hint: 'Find the total number of votes first.',
        traps: {
          0: {
            type: 'TRAP',
            why: '25% would be right only if all four mascots got equal votes. Divide 60 by the total of 150 votes.',
          },
          1: {
            type: 'MISREAD',
            why: '30 is the number of votes for the Bears. Find the Wolves bar and divide by the total.',
          },
          3: {
            type: 'CONCEPT',
            why: '60 is the number of votes, not a percent. With 150 votes in all, 60 votes is $\\frac{60}{150} = 40\\%$.',
          },
        },
      },
      {
        id: 'q203',
        difficulty: 'MEDIUM',
        stem: 'The number of subscribers to a podcast decreased by 12% from May to June. In June the podcast had 6,160 subscribers. How many subscribers did it have in May?',
        choices: ['5,420.8', '6,172', '6,899.2', '7,000'],
        correct: 3,
        explanation:
          'A 12% decrease leaves 88% of the May number $m$: $0.88m = 6{,}160$.\n\nSo $m = 6{,}160 \\div 0.88 = 7{,}000$.\n\nCheck: 12% of 7,000 is 840, and $7{,}000 - 840 = 6{,}160$.\n\n“6,899.2” adds 12% of 6,160 back, but the 12% was a percent of the May number, not the June number. “5,420.8” takes another 12% off. “6,172” adds 12 subscribers instead of 12%.',
        hint: 'The June number is 88% of the May number. Set up an equation.',
        traps: {
          0: {
            type: 'METHOD',
            why: 'You decreased 6,160 by 12% again. Work backward instead: the June count is 88% of May, so divide by 0.88.',
          },
          1: {
            type: 'CONCEPT',
            why: 'You added 12 subscribers. The decrease was 12 percent of the May number.',
          },
          2: {
            type: 'METHOD',
            why: 'You added 12% of 6,160. The 12% is a percent of the May number, so solve $0.88m = 6{,}160$.',
          },
        },
      },
      {
        id: 'q204',
        difficulty: 'MEDIUM',
        stem: 'The line graph shows the number of visitors to a science museum each year from 2019 to 2024. What is the percent increase in the number of visitors from 2021 to 2024? (Disregard the % sign when entering your answer.)',
        figure: {
          file: 'percentages-q204.svg',
          alt: 'Line graph titled Annual Visitors to a Science Museum, in thousands. 2019: 36. 2020: 40. 2021: 25. 2022: 30. 2023: 38. 2024: 45. The vertical axis runs from 0 to 50 in steps of 5.',
        },
        spr: { value: 80, display: '80' },
        explanation:
          'From the graph, the museum had 25 thousand visitors in 2021 and 45 thousand in 2024. The increase is 20 thousand.\n\nPercent increase $= \\frac{20}{25} \\times 100 = 80$.\n\nDividing by 45 (the later value) gives about 44.4. Entering 180 gives 2024 as a percent of 2021, not the increase.',
        hint: 'Percent increase divides the change by the earlier value.',
        sprTraps: [
          {
            value: 44.44,
            type: 'METHOD',
            why: 'You divided the change by 45, the 2024 value. Percent increase uses the starting value, 25.',
          },
          {
            value: 180,
            type: 'CONCEPT',
            why: '180% is the 2024 count as a percent of the 2021 count. The increase is the part above 100%.',
          },
          {
            value: 20,
            type: 'MISREAD',
            why: '20 thousand is the change in visitors, not the percent change. Divide it by the 2021 value.',
          },
        ],
      },
      {
        id: 'q205',
        difficulty: 'MEDIUM',
        stem: 'At a farmers market, the number of apples sold on Saturday was 25% greater than the number sold on Sunday. The number of apples sold on Sunday was what percent less than the number sold on Saturday?',
        choices: ['20%', '25%', '75%', '80%'],
        correct: 0,
        explanation:
          'Suppose 100 apples were sold on Sunday. Then Saturday sales were 125.\n\nSunday is $125 - 100 = 25$ fewer than Saturday. As a percent of Saturday: $\\frac{25}{125} = 0.20 = 20\\%$ less.\n\n“25%” assumes the percent is the same in both directions, but the base changes from Sunday to Saturday. “80%” is Sunday as a percent of Saturday, not the percent less. “75%” subtracts 25% from 100%.',
        hint: 'Try numbers: if Sunday sales were 100, what were Saturday sales? Compare the difference with Saturday.',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'A percent change depends on its base. "25% more than Sunday" uses Sunday as the base; "less than Saturday" uses Saturday.',
          },
          2: {
            type: 'METHOD',
            why: 'You subtracted 25 from 100. Try numbers: Saturday 125, Sunday 100, so Sunday is $\\frac{25}{125} = 20\\%$ less.',
          },
          3: {
            type: 'MISREAD',
            why: '80% is Sunday sales as a percent of Saturday sales. The question asks how much less, which is $100\\% - 80\\%$.',
          },
        },
      },
      {
        id: 'q206',
        difficulty: 'HARD',
        stem: 'The value of a collectible coin increased by 20% in one year and then by 25% the next year. By what percent would the value have to decrease in the third year to return to its value at the start of the first year?',
        choices: ['$33\\frac{1}{3}\\%$', '$45\\%$', '$50\\%$', '$66\\frac{2}{3}\\%$'],
        correct: 0,
        explanation:
          'Let the starting value be 1. After two years: $1 \\times 1.20 \\times 1.25 = 1.5$.\n\nTo return to 1, the value must lose $0.5$ out of $1.5$: $\\frac{0.5}{1.5} = \\frac{1}{3} = 33\\frac{1}{3}\\%$.\n\n“45%” adds the two increases, but successive percents multiply. “50%” is the total increase, measured from the original value; the decrease is measured from the larger value of 1.5. “$66\\frac{2}{3}\\%$” is the value that remains ($\\frac{1}{1.5}$), not the decrease.',
        hint: 'Start with a value of 1 (or 100). Find the value after two years, then ask what fraction of it must be lost.',
        traps: {
          1: {
            type: 'METHOD',
            why: 'You added 20% and 25%. Successive increases multiply: $1.2 \\times 1.25 = 1.5$.',
          },
          2: {
            type: 'CONCEPT',
            why: 'The value grew by 50% of the original, but the decrease is a percent of 1.5, the new value: $\\frac{0.5}{1.5}$.',
          },
          3: {
            type: 'MISREAD',
            why: '$66\\frac{2}{3}\\%$ is the part of the value that must remain. The decrease is the rest, $33\\frac{1}{3}\\%$.',
          },
        },
      },
      {
        id: 'q207',
        difficulty: 'HARD',
        stem: 'A 40-liter batch of fruit punch is 15% juice. A cook drains some of the punch and replaces it with the same volume of pure juice, so the batch is still 40 liters. After this change, the punch is 32% juice. How many liters of punch did the cook drain?',
        spr: { value: 8, display: '8' },
        explanation:
          'Let $x$ be the liters drained. The juice that remains is $0.15(40 - x)$, and the cook adds $x$ liters of pure juice.\n\nThe new batch has $0.32 \\times 40 = 12.8$ liters of juice:\n$$0.15(40 - x) + x = 12.8$$\n$$6 + 0.85x = 12.8$$\nso $0.85x = 6.8$ and $x = 8$.\n\nGetting 6.8 forgets that the drained punch took some juice with it. Getting 10 adds juice without draining, which would make the batch larger than 40 liters.',
        hint: 'Track the liters of juice: what is left after draining, plus what is added.',
        sprTraps: [
          {
            value: 6.8,
            type: 'METHOD',
            why: 'You assumed the drained punch had no juice in it. It was 15% juice, so the juice left is $0.15(40 - x)$.',
          },
          {
            value: 10,
            type: 'MISREAD',
            why: '10 liters is what you would add if nothing were drained. Here the cook drains first, and the batch stays at 40 liters.',
          },
        ],
      },
    ],
    'one-variable-data': [
      {
        id: 'q201',
        difficulty: 'MEDIUM',
        stem: 'The histogram shows the ages of the 25 volunteers at a music festival. Each interval includes its left endpoint but not its right endpoint. Which interval contains the median age of the volunteers?',
        figure: {
          file: 'one-variable-data-q201.svg',
          alt: 'Histogram of ages in years. 10 to 20: 2 volunteers. 20 to 30: 10. 30 to 40: 5. 40 to 50: 4. 50 to 60: 2. 60 to 70: 2. Vertical axis from 0 to 12 in steps of 2.',
        },
        choices: ['20 to 30', '30 to 40', '40 to 50', '50 to 60'],
        correct: 1,
        explanation:
          'With 25 values, the median is the 13th value in order.\n\nRunning totals: 10 to 20 holds values 1 and 2; 20 to 30 holds values 3 through 12; 30 to 40 holds values 13 through 17. So the 13th value is in the interval 30 to 40.\n\n“20 to 30” has the tallest bar, which shows where the mode is, not the median. “40 to 50” is the middle of the horizontal axis (10 to 70), but the median depends on the counts, not the axis.',
        hint: 'Add the bar heights from the left until you pass the 13th volunteer.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The tallest bar marks the most common interval. Only 12 volunteers are younger than 30, so the 13th is in 30 to 40.',
          },
          2: {
            type: 'METHOD',
            why: '40 is the middle of the axis from 10 to 70. The median is the 13th volunteer, which you find by adding bar heights.',
          },
          3: {
            type: 'CALCULATION',
            why: 'Running totals reach 17 by the end of the 30 to 40 bar, so the 13th volunteer is already counted there.',
          },
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        stem: 'The mean of the four numbers 12, 15, $x$, and 21 is 17. What is the value of $x$?',
        spr: { value: 20, display: '20' },
        explanation:
          'If the mean of 4 numbers is 17, their sum is $4 \\times 17 = 68$.\n\nSo $12 + 15 + x + 21 = 68$, which gives $48 + x = 68$ and $x = 20$.\n\nAnswering 17 assumes the missing number must equal the mean. Getting 32 leaves out one of the known numbers when subtracting.',
        hint: 'Turn the mean into a total first.',
        sprTraps: [
          {
            value: 17,
            type: 'CONCEPT',
            why: 'The missing number need not equal the mean. The four numbers must add to $4 \\times 17 = 68$.',
          },
          {
            value: 32,
            type: 'CALCULATION',
            why: 'You subtracted only 15 and 21 from 68. Subtract all three known numbers: $68 - 48 = 20$.',
          },
        ],
      },
      {
        id: 'q203',
        difficulty: 'MEDIUM',
        stem: 'The dot plot shows the number of hours of sleep that 16 students got on a school night. Which statement about the data is true?',
        figure: {
          file: 'one-variable-data-q203.svg',
          alt: 'Dot plot of hours of sleep for 16 students. 6 hours: 2 dots. 7 hours: 6 dots. 8 hours: 5 dots. 9 hours: 2 dots. 12 hours: 1 dot. No dots at 5, 10, or 11.',
        },
        choices: [
          'The mean is greater than the median.',
          'The median is greater than the mean.',
          'The mean and the median are equal.',
          'The mean and the median are both equal to the mode.',
        ],
        correct: 0,
        explanation:
          '**Median.** With 16 values, the median is the mean of the 8th and 9th values. Counting from the left: 6 hours covers values 1 and 2, and 7 hours covers values 3 through 8, so the 8th value is 7. The 9th value is 8. The median is 7.5.\n\n**Mean.** Total hours: $6(2) + 7(6) + 8(5) + 9(2) + 12(1) = 12 + 42 + 40 + 18 + 12 = 124$. Mean: $\\frac{124}{16} = 7.75$.\n\nSince $7.75 > 7.5$, the mean is greater. The single value at 12 pulls the mean up but does not move the median.\n\nThe mode is 7, so it equals neither the mean nor the median.',
        hint: 'Find the 8th and 9th values for the median. Then think about what the one student with 12 hours does to the mean.',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'The value at 12 is far above the rest, which pulls the mean up. The mean is 7.75 and the median is 7.5.',
          },
          2: {
            type: 'CALCULATION',
            why: 'The total is 124 hours, so the mean is $124 \\div 16 = 7.75$. The median is $\\frac{7 + 8}{2} = 7.5$.',
          },
          3: {
            type: 'MISREAD',
            why: 'The mode is 7, the tallest stack. The median is 7.5 and the mean is 7.75, so neither equals the mode.',
          },
        },
      },
      {
        id: 'q204',
        difficulty: 'MEDIUM',
        stem: 'The bar graph shows the number of goals a soccer team scored in each of its 20 games last season. What was the mean number of goals the team scored per game?',
        figure: {
          file: 'one-variable-data-q204.svg',
          alt: 'Bar graph of number of games by goals scored. 0 goals: 3 games. 1 goal: 5 games. 2 goals: 6 games. 3 goals: 4 games. 4 goals: 2 games. Vertical axis from 0 to 7.',
        },
        spr: { value: 1.85, tolerance: 0.001, display: '1.85 (or 37/20)' },
        explanation:
          'Total goals: $0(3) + 1(5) + 2(6) + 3(4) + 4(2) = 0 + 5 + 12 + 12 + 8 = 37$.\n\nMean: $\\frac{37}{20} = 1.85$ goals per game.\n\n2 is the median (the 10th and 11th games both had 2 goals) and also the mode. 4 is the mean bar height, which is games per category, not goals per game.',
        hint: 'Multiply each number of goals by how many games had that many, then divide by the number of games.',
        sprTraps: [
          {
            value: 2,
            type: 'CONCEPT',
            why: '2 goals is the median and the mode. The mean uses the total: 37 goals divided by 20 games.',
          },
          {
            value: 4,
            type: 'MISREAD',
            why: '4 is the mean bar height ($20 \\div 5$), games per category. The question asks for goals per game.',
          },
        ],
      },
      {
        id: 'q205',
        difficulty: 'HARD',
        stem: 'Each of the following data sets has 6 values and a mean of 30. Which data set has the greatest standard deviation?',
        choices: [
          '0, 30, 30, 30, 30, 60',
          '10, 20, 30, 30, 40, 50',
          '10, 10, 10, 50, 50, 50',
          '25, 25, 30, 30, 35, 35',
        ],
        correct: 2,
        explanation:
          'Standard deviation measures how far the values typically are from the mean, 30.\n\nIn “10, 10, 10, 50, 50, 50”, **every** value is 20 away from the mean, so the typical distance is 20.\n\nIn “0, 30, 30, 30, 30, 60”, two values are 30 away but four values are exactly at the mean, so the typical distance is smaller. (Its standard deviation is about 17.3, compared with 20.)\n\n“10, 20, 30, 30, 40, 50” has values at distances 20, 10, 0, 0, 10, 20, and “25, 25, 30, 30, 35, 35” has every value within 5 of the mean.\n\n“0, 30, 30, 30, 30, 60” is the trap: it has the greatest **range** (60), but range depends only on the two extremes.',
        hint: 'Compare how far all six values are from 30, not just the smallest and largest.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'This set has the largest range, but four of its values sit exactly at the mean. Every value in the other set is 20 away.',
          },
          1: {
            type: 'METHOD',
            why: 'Its values are 0, 10, or 20 from the mean. In the set of 10s and 50s, every value is 20 from the mean.',
          },
          3: {
            type: 'CONCEPT',
            why: 'Every value here is within 5 of the mean, which makes this the least spread out set, not the most.',
          },
        },
      },
      {
        id: 'q206',
        difficulty: 'HARD',
        stem: 'The box plots summarize the delivery times, in minutes, of the orders from two stores last month. Which statement must be true?',
        figure: {
          file: 'one-variable-data-q206.svg',
          alt: 'Two box plots of delivery time in minutes. Store A: minimum 20, first quartile 30, median 40, third quartile 45, maximum 60. Store B: minimum 15, first quartile 25, median 30, third quartile 40, maximum 70.',
        },
        choices: [
          "The range of Store B's delivery times is greater than the range of Store A's delivery times.",
          "The interquartile range of Store A's delivery times is greater than that of Store B's.",
          'The mean delivery time for Store A is greater than the mean delivery time for Store B.',
          "More of Store A's orders than Store B's orders took longer than 40 minutes.",
        ],
        correct: 0,
        explanation:
          "Range: Store A is $60 - 20 = 40$ minutes and Store B is $70 - 15 = 55$ minutes. Store B's range is greater, so this statement must be true.\n\nThe interquartile ranges are equal: $45 - 30 = 15$ and $40 - 25 = 15$.\n\nA box plot does not show the mean, so you cannot be sure which mean is greater. Store B's long upper whisker means a few very long deliveries could raise its mean.\n\nA box plot shows percents of the data, not counts, and the stores may have had very different numbers of orders. So you cannot conclude that more of Store A's orders took longer than 40 minutes.",
        hint: 'A box plot shows the five-number summary only. Which statement can be checked using just those numbers?',
        traps: {
          1: {
            type: 'CALCULATION',
            why: 'Both boxes are 15 minutes wide ($45 - 30$ and $40 - 25$). The interquartile ranges are equal.',
          },
          2: {
            type: 'TRAP',
            why: "A box plot does not show the mean. Store A has the higher median, but Store B's long whisker could pull its mean up.",
          },
          3: {
            type: 'TRAP',
            why: 'Box plots show percents of each data set, not counts. Without the number of orders at each store, you cannot compare counts.',
          },
        },
      },
      {
        id: 'q207',
        difficulty: 'HARD',
        stem: 'A list of 7 different positive integers has a mean of 12 and a median of 10. The smallest integer in the list is 4. What is the greatest possible value of the largest integer in the list?',
        spr: { value: 36, display: '36' },
        explanation:
          'The sum of the 7 integers is $7 \\times 12 = 84$. In order, the list is 4, $a$, $b$, 10, $c$, $d$, $L$, where the median 10 is the 4th value.\n\nTo make $L$ as large as possible, make the others as small as possible while keeping them different: $a = 5$, $b = 6$, $c = 11$, $d = 12$.\n\nThen $L = 84 - (4 + 5 + 6 + 10 + 11 + 12) = 84 - 48 = 36$.\n\nIf you ignore the word "different," you might use 4, 4, 4, 10, 10, 10 and get 42. Making only the values below the median small, and not $c$ and $d$, gives a smaller maximum.',
        hint: 'To maximize one value with a fixed total, make every other value as small as the conditions allow.',
        sprTraps: [
          {
            value: 42,
            type: 'MISREAD',
            why: 'You repeated values like 4 and 10. The integers must all be different, so the smallest choices are 5, 6, 11, and 12.',
          },
          {
            value: 74,
            type: 'METHOD',
            why: 'You subtracted only the median from the total. The other five values also count toward the sum of 84.',
          },
        ],
      },
    ],
    'two-variable-data': [
      {
        id: 'q201',
        difficulty: 'EASY',
        stem: 'The line graph shows the number of downloads of a phone app during each of the first 6 months of a year. Between which two consecutive months did the number of downloads increase the most?',
        figure: {
          file: 'two-variable-data-q201.svg',
          alt: 'Line graph of monthly downloads in thousands for months 1 through 6. Month 1: 12. Month 2: 15. Month 3: 21. Month 4: 24. Month 5: 22. Month 6: 30. Vertical axis from 0 to 35 in steps of 5.',
        },
        choices: [
          'Month 1 to month 2',
          'Month 2 to month 3',
          'Month 4 to month 5',
          'Month 5 to month 6',
        ],
        correct: 3,
        explanation:
          'Find each change: month 1 to 2: $15 - 12 = 3$; month 2 to 3: $21 - 15 = 6$; month 3 to 4: $3$; month 4 to 5: $22 - 24 = -2$; month 5 to 6: $30 - 22 = 8$.\n\nThe greatest increase, 8 thousand downloads, is from month 5 to month 6. On the graph, that is the steepest upward segment.\n\n“Month 2 to month 3” is the second greatest increase. “Month 4 to month 5” is a decrease. “Month 1 to month 2” is one of the smallest increases.',
        hint: 'Look for the steepest segment that goes up.',
        traps: {
          0: {
            type: 'MISREAD',
            why: 'Downloads rose by only 3 thousand from month 1 to 2. The steepest rise is from month 5 to 6, 8 thousand.',
          },
          1: {
            type: 'CALCULATION',
            why: 'This rise is 6 thousand, the second largest. From month 5 to month 6, downloads rose by 8 thousand.',
          },
          2: {
            type: 'MISREAD',
            why: 'From month 4 to month 5 the line goes down, from 24 to 22. That is a decrease, not an increase.',
          },
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        stem: 'A café owner models the number of iced drinks sold per day, $y$, using the equation $y = 4.2x + 31$, where $x$ is the high temperature that day, in degrees Celsius, and $0 \\le x \\le 35$. What is the best interpretation of 31 in this context?',
        choices: [
          'The predicted number of iced drinks sold on a day with a high temperature of 0 degrees Celsius',
          'The predicted increase in the number of iced drinks sold for each increase of 1 degree Celsius',
          'The greatest number of iced drinks sold on any day',
          'The predicted high temperature on a day when no iced drinks are sold',
        ],
        correct: 0,
        explanation:
          "In $y = 4.2x + 31$, the constant 31 is the value of $y$ when $x = 0$. So the model predicts 31 iced drinks sold on a day with a high of 0 degrees Celsius.\n\nThe increase per degree is the slope, 4.2. The model says nothing about the greatest number sold on any day. A day with no iced drinks sold would need $y = 0$, which is outside the model's domain.",
        hint: 'What is $y$ when $x = 0$?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'The change per degree is the slope, 4.2. The constant 31 is the value of $y$ when $x$ is 0.',
          },
          2: {
            type: 'TRAP',
            why: 'The model predicts values; it does not record the most drinks sold. 31 is the predicted value when $x = 0$.',
          },
          3: {
            type: 'CONCEPT',
            why: 'This swaps the roles of the variables. 31 is a number of drinks ($y$), found when the temperature $x$ is 0.',
          },
        },
      },
      {
        id: 'q203',
        difficulty: 'MEDIUM',
        stem: 'The scatterplot shows the number of bacteria, in thousands, in a culture measured each hour for 10 hours. Which statement best describes the relationship between time and the number of bacteria?',
        figure: {
          file: 'two-variable-data-q203.svg',
          alt: 'Scatterplot of bacteria in thousands versus time in hours. Points: (1, 3), (2, 4.2), (3, 5.5), (4, 7.4), (5, 10.5), (6, 13.8), (7, 19.6), (8, 26.5), (9, 37.2), (10, 51). The points rise more steeply as time increases.',
        },
        choices: [
          'There is a positive linear association.',
          'There is a negative linear association.',
          'There is a positive association that is better modeled by an exponential function than by a linear function.',
          'There is no association between time and the number of bacteria.',
        ],
        correct: 2,
        explanation:
          'As time increases, the number of bacteria increases, so the association is positive.\n\nThe increases are not constant: from hour 1 to 2 the count rises by about 1.2 thousand, but from hour 9 to 10 it rises by about 14 thousand. The points curve upward. Each hour, the count is multiplied by roughly 1.4 ($\\frac{4.2}{3} = 1.4$, $\\frac{51}{37.2} \\approx 1.37$), which is the pattern of exponential growth.\n\n“A positive linear association” is tempting because the points do rise, but a straight line cannot follow the bend. The association is clearly not negative, and there is a strong pattern, so “no association” is wrong.',
        hint: 'Compare the size of the hourly increases at the start and at the end.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The association is positive, but the points curve upward. The hourly increases grow from about 1 to about 14 thousand.',
          },
          1: {
            type: 'CONCEPT',
            why: 'The count goes up as time goes up, which is a positive association, not a negative one.',
          },
          3: {
            type: 'CONCEPT',
            why: 'The points follow a clear upward pattern, so there is a strong association.',
          },
        },
      },
      {
        id: 'q204',
        difficulty: 'MEDIUM',
        stem: 'The scatterplot shows the study time and quiz score for 10 students, along with the line of best fit $y = 2x + 5$. What is the residual for the data point labeled $P$? (A residual is the actual $y$-value minus the $y$-value predicted by the line.)',
        figure: {
          file: 'two-variable-data-q204.svg',
          alt: 'Scatterplot of quiz score versus study time from 0 to 10 hours with the line y = 2x + 5. The point labeled P is at (7, 23). The other points lie close to the line.',
        },
        spr: { value: 4, display: '4' },
        explanation:
          'Point $P$ is at $(7, 23)$, so the actual score is 23.\n\nThe line predicts $2(7) + 5 = 19$.\n\nResidual: $23 - 19 = 4$. The positive residual matches the fact that $P$ lies above the line.\n\n$-4$ subtracts in the wrong order. 19 is the predicted score, not the residual.',
        hint: 'Find the score the line predicts at the same $x$-value as $P$.',
        sprTraps: [
          {
            value: -4,
            type: 'CALCULATION',
            why: 'You subtracted actual from predicted. $P$ is above the line, so its residual is positive: $23 - 19 = 4$.',
          },
          {
            value: 19,
            type: 'MISREAD',
            why: '19 is the score the line predicts at 7 hours. The residual is $23 - 19$.',
          },
        ],
      },
      {
        id: 'q205',
        difficulty: 'MEDIUM',
        stem: 'A botanist found lines of best fit for the heights of two kinds of seedlings. For Kind A, $h = 12 + 3w$, and for Kind B, $h = 4 + 5w$, where $h$ is the predicted height, in centimeters, $w$ weeks after planting. For what value of $w$ do the two lines predict the same height?',
        choices: ['0.25', '4', '8', '24'],
        correct: 1,
        explanation:
          'Set the predictions equal: $12 + 3w = 4 + 5w$. Then $8 = 2w$, so $w = 4$.\n\nCheck: both give $h = 24$ at $w = 4$.\n\n“24” is the predicted height at that time, not the number of weeks. “8” is the difference in starting heights; you still have to divide by the difference in growth rates, 2. “0.25” is $\\frac{2}{8}$, the division done upside down.',
        hint: 'Set the two expressions for $h$ equal to each other.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'You divided 2 by 8. From $8 = 2w$, divide 8 by 2 to get $w = 4$.',
          },
          2: {
            type: 'METHOD',
            why: '8 is the gap in starting heights. Kind B closes that gap by 2 cm per week, so it takes $8 \\div 2 = 4$ weeks.',
          },
          3: {
            type: 'MISREAD',
            why: '24 cm is the height both lines predict. The question asks for the number of weeks, $w$.',
          },
        },
      },
      {
        id: 'q206',
        difficulty: 'HARD',
        stem: 'The scatterplot shows the hours worked and the earnings of 11 people at a fundraiser, along with a line of best fit that passes through the labeled points. Based on the line of best fit, for how many hours of work would the predicted earnings be 50 dollars?',
        figure: {
          file: 'two-variable-data-q206.svg',
          alt: 'Scatterplot of earnings in dollars versus hours worked from 0 to 12. The line of best fit passes through the labeled points (2, 14) and (10, 34). Eleven data points lie close to the line.',
        },
        choices: ['14.4', '16.0', '16.4', '20.0'],
        correct: 2,
        explanation:
          'Slope: $\\frac{34 - 14}{10 - 2} = \\frac{20}{8} = 2.5$ dollars per hour.\n\nIntercept: $14 = 2.5(2) + b$, so $b = 9$. The line is $y = 2.5x + 9$.\n\nSet $y = 50$: $2.5x + 9 = 50$, so $2.5x = 41$ and $x = 16.4$ hours.\n\n“20.0” is $50 \\div 2.5$, which ignores the intercept. “16.0” uses an intercept of 10, perhaps from estimating where the line meets the axis instead of computing it. “14.4” is $(50 - 14) \\div 2.5$, which treats the point $(2, 14)$ as if it were on the vertical axis.',
        hint: 'Find the slope and intercept from the two labeled points, then solve for $x$ when $y = 50$.',
        traps: {
          0: {
            type: 'METHOD',
            why: 'You used 14 as the intercept, but $(2, 14)$ is at $x = 2$. The intercept is $14 - 2(2.5) = 9$.',
          },
          1: {
            type: 'CALCULATION',
            why: 'You used an intercept of 10. From $(2, 14)$ and a slope of 2.5, the intercept is $14 - 5 = 9$.',
          },
          3: {
            type: 'METHOD',
            why: 'You divided 50 by the slope and left out the intercept. Solve $2.5x + 9 = 50$.',
          },
        },
      },
      {
        id: 'q207',
        difficulty: 'HARD',
        stem: 'The number of visitors to a new website, in thousands, $x$ weeks after it launched is modeled by the function $f(x) = a(b)^x$, where $a$ and $b$ are positive constants. The model gives $f(1) = 24$ and $f(3) = 54$. What is the value of $a$?',
        spr: { value: 16, display: '16' },
        explanation:
          'Divide the two equations: $\\frac{f(3)}{f(1)} = \\frac{ab^3}{ab} = b^2 = \\frac{54}{24} = 2.25$. Since $b > 0$, $b = 1.5$.\n\nThen $f(1) = ab = 24$, so $a = \\frac{24}{1.5} = 16$.\n\nCheck: $16(1.5)^3 = 16(3.375) = 54$.\n\n24 is $f(1)$, not the value at $x = 0$. 9 assumes a linear pattern: 24 to 54 over two weeks is 15 per week, and $24 - 15 = 9$. Exponential models change by a constant factor, not a constant amount. 10.67 uses $b = 2.25$, the factor for two weeks.',
        hint: 'Divide $f(3)$ by $f(1)$ to eliminate $a$.',
        sprTraps: [
          {
            value: 24,
            type: 'MISREAD',
            why: '24 is the value at $x = 1$. The constant $a$ is the value at $x = 0$, so divide 24 by the growth factor 1.5.',
          },
          {
            value: 9,
            type: 'METHOD',
            why: 'You assumed a constant increase of 15 per week, which is linear. This model multiplies by the same factor each week.',
          },
          {
            value: 10.67,
            type: 'CALCULATION',
            why: 'You took $b = 2.25$, the factor for two weeks. The weekly factor is $\\sqrt{2.25} = 1.5$.',
          },
        ],
      },
    ],
    probability: [
      {
        id: 'q201',
        difficulty: 'EASY',
        stem: 'Each of the 80 students in an after-school program belongs to exactly one of four clubs. The bar graph shows the number of students in each club. If one of these students is selected at random, what is the probability that the student belongs to the Chess club or the Drama club?',
        figure: {
          file: 'probability-q201.svg',
          alt: 'Bar graph titled Club Membership. Art: 18 students. Band: 30. Chess: 12. Drama: 20. Vertical axis from 0 to 35 in steps of 5.',
        },
        choices: ['0.15', '0.25', '0.40', '0.60'],
        correct: 2,
        explanation:
          'Chess and Drama together have $12 + 20 = 32$ students, out of 80.\n\nProbability: $\\frac{32}{80} = 0.40$.\n\n“0.15” is the probability for Chess alone ($\\frac{12}{80}$) and “0.25” is for Drama alone ($\\frac{20}{80}$). “0.60” is the probability of Art or Band, the other two clubs.',
        hint: 'Since no student is in two clubs, add the two club counts.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '0.15 is $\\frac{12}{80}$, the probability for Chess alone. Add the 20 Drama students too.',
          },
          1: {
            type: 'MISREAD',
            why: '0.25 is $\\frac{20}{80}$, the probability for Drama alone. Add the 12 Chess students too.',
          },
          3: {
            type: 'MISREAD',
            why: '0.60 is the probability of Art or Band, $\\frac{48}{80}$. The question asks about Chess or Drama.',
          },
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        stem: 'A fair coin is flipped and a fair six-sided die with faces numbered 1 through 6 is rolled. What is the probability that the coin lands heads up and the die shows a 6?',
        choices: ['$\\frac{1}{12}$', '$\\frac{1}{8}$', '$\\frac{1}{6}$', '$\\frac{2}{3}$'],
        correct: 0,
        explanation:
          'The coin and the die are independent, so multiply: $\\frac{1}{2} \\times \\frac{1}{6} = \\frac{1}{12}$.\n\nYou can also list outcomes: there are $2 \\times 6 = 12$ equally likely pairs, and only (heads, 6) works.\n\n“$\\frac{2}{3}$” adds the probabilities. “$\\frac{1}{8}$” treats the $2 + 6 = 8$ faces as the outcomes. “$\\frac{1}{6}$” ignores the coin.',
        hint: 'How many equally likely (coin, die) pairs are there?',
        traps: {
          1: {
            type: 'METHOD',
            why: 'You added 2 coin sides and 6 die faces. The pairs number $2 \\times 6 = 12$, and only one works.',
          },
          2: {
            type: 'MISREAD',
            why: '$\\frac{1}{6}$ is the chance of rolling a 6. The coin must also land heads, which halves it.',
          },
          3: {
            type: 'METHOD',
            why: 'You added $\\frac{1}{2}$ and $\\frac{1}{6}$. Both events must happen, so multiply.',
          },
        },
      },
      {
        id: 'q203',
        difficulty: 'MEDIUM',
        passage:
          'A museum recorded whether each of 200 visitors was a member and whether the visitor used an audio guide.\n| | Used audio guide | Did not use audio guide | Total |\n| Member | 24 | 56 | 80 |\n| Not a member | 66 | 54 | 120 |\n| Total | 90 | 110 | 200 |',
        stem: 'If a visitor who did not use an audio guide is selected at random, what is the probability that the visitor is a member? (Express your answer as a fraction or a decimal.)',
        spr: { value: 0.50909, tolerance: 0.0006, display: '28/55 (or 0.5091)' },
        explanation:
          'The visitor is chosen from those who did not use an audio guide: 110 visitors. Of these, 56 are members.\n\nProbability: $\\frac{56}{110} = \\frac{28}{55} \\approx 0.5091$.\n\n0.7 is $\\frac{56}{80}$, the probability that a member did not use a guide, which reverses the condition. 0.28 is $\\frac{56}{200}$, which uses all visitors.',
        hint: 'Which row or column total matches the group described after "If a visitor who..."?',
        sprTraps: [
          {
            value: 0.7,
            type: 'CONCEPT',
            why: '$\\frac{56}{80}$ is the chance a member skipped the guide. The group here is visitors who skipped the guide: 110 people.',
          },
          {
            value: 0.28,
            type: 'MISREAD',
            why: '$\\frac{56}{200}$ divides by all visitors. The visitor is chosen only from the 110 who did not use a guide.',
          },
        ],
      },
      {
        id: 'q204',
        difficulty: 'HARD',
        stem: 'A school surveyed all 200 of its grade 9 students and all 300 of its grade 10 students about whether they prefer remote or in-person learning. Every student chose one option. The segmented bar graph shows the results as percents of each grade. If one of the students who prefers remote learning is selected at random, what is the probability that the student is in grade 9?',
        figure: {
          file: 'probability-q204.svg',
          alt: 'Segmented bar graph titled Preferred Learning Option. Grade 9: 30% remote, 70% in person. Grade 10: 40% remote, 60% in person. The horizontal axis shows percent from 0% to 100%.',
        },
        choices: ['$\\frac{3}{10}$', '$\\frac{1}{3}$', '$\\frac{3}{7}$', '$\\frac{1}{2}$'],
        correct: 1,
        explanation:
          'Convert the percents to counts. Grade 9 remote: $0.30 \\times 200 = 60$. Grade 10 remote: $0.40 \\times 300 = 120$.\n\nThere are $60 + 120 = 180$ students who prefer remote learning, and 60 of them are in grade 9.\n\nProbability: $\\frac{60}{180} = \\frac{1}{3}$.\n\n“$\\frac{3}{7}$” treats the percents as if they were counts, $\\frac{30}{30 + 40}$, which ignores that grade 10 is larger. “$\\frac{3}{10}$” is the probability that a grade 9 student prefers remote learning, which reverses the condition. “$\\frac{1}{2}$” assumes the two grades contribute equally.',
        hint: 'The graph shows percents of different-sized grades. Turn each percent into a number of students first.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '30% is the chance that a grade 9 student prefers remote. You need the chance that a remote student is in grade 9: $\\frac{60}{180}$.',
          },
          2: {
            type: 'METHOD',
            why: 'You used 30 and 40 as counts. The grades have 200 and 300 students, so there are 60 and 120 remote students.',
          },
          3: {
            type: 'TRAP',
            why: 'The two grades do not contribute equally. Grade 10 has 120 remote students and grade 9 has only 60.',
          },
        },
      },
      {
        id: 'q205',
        difficulty: 'HARD',
        stem: 'Each phone that comes off an assembly line has a 0.1 probability of having a scratch, independent of every other phone. If 3 phones are selected at random, what is the probability that at least one of them has a scratch?',
        choices: ['0.271', '0.300', '0.729', '0.900'],
        correct: 0,
        explanation:
          'Use the complement. The probability that a phone has no scratch is $1 - 0.1 = 0.9$. The probability that none of the 3 phones has a scratch is $0.9^3 = 0.729$.\n\nSo the probability that at least one has a scratch is $1 - 0.729 = 0.271$.\n\n“0.300” adds 0.1 three times, which double counts the cases where two or more phones have scratches. “0.729” is the probability of no scratches. “0.900” is the probability that a single phone has no scratch.',
        hint: '"At least one" is the opposite of "none."',
        traps: {
          1: {
            type: 'METHOD',
            why: 'Adding 0.1 three times double counts the outcomes where more than one phone is scratched. Use $1 - 0.9^3$.',
          },
          2: {
            type: 'MISREAD',
            why: '0.729 is the chance that none of the 3 phones has a scratch. Subtract it from 1.',
          },
          3: {
            type: 'MISREAD',
            why: '0.9 is the chance that one phone has no scratch. The question is about 3 phones and at least one scratch.',
          },
        },
      },
      {
        id: 'q206',
        difficulty: 'HARD',
        passage:
          'In a survey, people in two age groups were asked whether they had attended a live concert in the past year.\n| | Yes | No |\n| Group A | $x$ | 52 |\n| Group B | 42 | 78 |',
        stem: 'If a person from Group A is selected at random, the probability that the person answered "Yes" is 0.35. If a person who answered "Yes" is selected at random, what is the probability that the person is from Group A?',
        spr: { value: 0.4, tolerance: 0.001, display: '0.4 (or 2/5)' },
        explanation:
          'First find $x$. In Group A, $\\frac{x}{x + 52} = 0.35$, so $x = 0.35x + 18.2$. Then $0.65x = 18.2$ and $x = 28$.\n\nCheck: $\\frac{28}{80} = 0.35$.\n\nNow the group is everyone who answered "Yes": $28 + 42 = 70$ people. Of these, 28 are from Group A.\n\nProbability: $\\frac{28}{70} = 0.4$.\n\n0.35 is the given probability, with the condition the other way around. 28 is the count, not a probability.',
        hint: 'Use the first probability to find $x$. Then change the group to everyone who answered "Yes."',
        sprTraps: [
          {
            value: 0.35,
            type: 'CONCEPT',
            why: '0.35 is the chance a Group A person said yes. The question asks the reverse: of the 70 yes answers, what share came from Group A?',
          },
          {
            value: 28,
            type: 'MISREAD',
            why: '28 is the value of $x$, a count. The question asks for a probability: $\\frac{28}{70}$.',
          },
          {
            value: 0.14,
            type: 'METHOD',
            why: 'You divided 28 by all 200 people. The person is chosen only from the 70 who answered yes.',
          },
        ],
      },
    ],
    'inference-margin-of-error': [
      {
        id: 'q201',
        difficulty: 'EASY',
        stem: 'An online bookstore selected a random sample of 300 of its customers and asked how many e-books they bought last year. To which population can the results of the survey most appropriately be generalized?',
        choices: [
          'All customers of the online bookstore',
          'All people who buy e-books',
          'Only the 300 customers in the sample',
          'All people who shop online',
        ],
        correct: 0,
        explanation:
          "Results from a random sample can be generalized to the population the sample was drawn from. The sample was chosen at random from the bookstore's customers, so the results apply to all customers of the online bookstore.\n\n“All people who buy e-books” and “All people who shop online” are larger groups that the sample was not drawn from; many of those people never shop at this store. “Only the 300 customers in the sample” is too narrow: the reason for random sampling is to learn about the whole population.",
        hint: 'Ask what group the 300 people were randomly chosen from.',
        traps: {
          1: {
            type: 'TRAP',
            why: "The sample came only from this store's customers. E-book buyers who shop elsewhere had no chance to be chosen.",
          },
          2: {
            type: 'CONCEPT',
            why: 'A random sample lets you generalize beyond the people surveyed, to the population it was drawn from.',
          },
          3: {
            type: 'TRAP',
            why: 'Most online shoppers are not customers of this store. Generalize only to the group that was sampled.',
          },
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        stem: 'A high school has 1,200 students. A random sample of 80 students was asked to name their favorite school lunch, and the results are shown in the bar graph. Based on the sample, what is the best estimate of the number of students at the school whose favorite lunch is tacos?',
        figure: {
          file: 'inference-margin-of-error-q202.svg',
          alt: 'Bar graph titled Favorite Lunch of 80 Sampled Students. Pizza: 30 students. Tacos: 18. Pasta: 20. Salad: 12. Vertical axis from 0 to 35 in steps of 5.',
        },
        choices: ['18', '270', '300', '450'],
        correct: 1,
        explanation:
          'In the sample, 18 of 80 students chose tacos: $\\frac{18}{80} = 0.225$.\n\nEstimate for the school: $0.225 \\times 1{,}200 = 270$ students.\n\n“18” is the sample count. “300” assumes each of the four lunches is equally popular ($1{,}200 \\div 4$). “450” is the estimate for pizza, the tallest bar.',
        hint: 'Find the fraction of the sample that chose tacos, then apply it to 1,200 students.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '18 is the number in the sample of 80. Scale up to the school: $\\frac{18}{80} \\times 1{,}200$.',
          },
          2: {
            type: 'TRAP',
            why: '300 assumes all four lunches are equally popular. The sample shows tacos were chosen by $\\frac{18}{80}$ of students.',
          },
          3: {
            type: 'MISREAD',
            why: '450 is the estimate for pizza, from the 30 students in the tallest bar. Use the tacos bar, 18.',
          },
        },
      },
      {
        id: 'q203',
        difficulty: 'MEDIUM',
        stem: 'A random sample of 150 bags of rice from a large shipment had a mean weight of 2.04 kilograms. The margin of error for the estimate of the mean weight is 0.03 kilogram. Which statement is the most appropriate interpretation of these results?',
        choices: [
          'Every bag of rice in the shipment weighs between 2.01 and 2.07 kilograms.',
          'The mean weight of the bags in the shipment is exactly 2.04 kilograms.',
          'Most of the bags in the sample weigh between 2.01 and 2.07 kilograms.',
          'It is plausible that the mean weight of all the bags in the shipment is between 2.01 and 2.07 kilograms.',
        ],
        correct: 3,
        explanation:
          'The margin of error describes how precisely the sample mean estimates the **population mean**. The plausible range for the mean weight of all bags is $2.04 \\pm 0.03$, or 2.01 to 2.07 kilograms.\n\nThe statements about every bag in the shipment or most bags in the sample describe **individual** bags; individual weights can vary far more than the mean does. The statement that the mean is exactly 2.04 ignores the margin of error.',
        hint: 'A margin of error is about the population mean, not about individual bags.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The margin of error describes the mean, not single bags. Individual bags can weigh much more or less.',
          },
          1: {
            type: 'CONCEPT',
            why: "2.04 kg is the sample mean. The shipment's mean is only plausibly within 0.03 kg of it, not exactly equal.",
          },
          2: {
            type: 'CONCEPT',
            why: "This describes individual bags in the sample. The interval 2.01 to 2.07 is a range for the shipment's mean.",
          },
        },
      },
      {
        id: 'q204',
        difficulty: 'MEDIUM',
        stem: 'A grocery chain selected a random sample of its 2,000 online orders from one day. The mean amount spent per order in the sample was 18.40 dollars, with a margin of error of 1.25 dollars. Based on these results, what is the greatest plausible value, in dollars, for the total amount spent on all 2,000 orders that day?',
        spr: { value: 39300, display: '39300' },
        explanation:
          'The plausible range for the mean amount per order is $18.40 \\pm 1.25$, or 17.15 to 19.65 dollars.\n\nThe greatest plausible total is $19.65 \\times 2{,}000 = 39{,}300$ dollars.\n\n36,800 uses the sample mean, which gives the best estimate, not the greatest plausible value. 34,300 uses the lowest plausible mean.',
        hint: 'Find the greatest plausible mean first, then multiply by the number of orders.',
        sprTraps: [
          {
            value: 36800,
            type: 'MISREAD',
            why: '36,800 uses the sample mean, the best single estimate. The greatest plausible mean is $18.40 + 1.25 = 19.65$.',
          },
          {
            value: 34300,
            type: 'MISREAD',
            why: '34,300 uses $18.40 - 1.25$, the least plausible mean. The question asks for the greatest.',
          },
          {
            value: 2500,
            type: 'METHOD',
            why: 'You multiplied only the margin of error by 2,000. Add it to the mean first, then multiply.',
          },
        ],
      },
      {
        id: 'q205',
        difficulty: 'HARD',
        stem: "A city council wants to estimate the percent of adult residents who support a new bike lane. Survey 1 selected 500 adult residents at random from the city's voter list, which includes nearly all adult residents, and asked each one. Survey 2 posted the question on the website of a local cycling club, and 2,000 adult residents of the city chose to answer. Which statement best compares the two surveys?",
        choices: [
          'Survey 2 will give a better estimate, because its sample is four times as large as the sample in Survey 1.',
          'Both surveys will give equally good estimates, because both include only adult residents of the city.',
          "Survey 1 will give a better estimate, because its participants were selected at random, while Survey 2's participants chose themselves and likely favor cycling.",
          'Neither survey can give a useful estimate, because neither asked every adult resident of the city.',
        ],
        correct: 2,
        explanation:
          "A random sample from the population gives every resident a chance to be included, so it tends to represent the population. Survey 1 does this.\n\nSurvey 2 is a voluntary response sample on a cycling club's site. The people who answer are likely to be cyclists, who probably support bike lanes more than other residents do. A larger sample cannot fix this bias; it only produces a more precise estimate of the wrong value.\n\nIncluding only city residents does not make a sample representative. And a survey does not need to ask everyone: a well-chosen random sample gives a useful estimate with a margin of error.",
        hint: 'Which survey gave every adult resident a chance of being included?',
        traps: {
          0: {
            type: 'TRAP',
            why: "A large sample does not fix bias. Readers of a cycling club's site likely favor bike lanes more than residents overall.",
          },
          1: {
            type: 'CONCEPT',
            why: "Being residents is not enough. Survey 2's volunteers came from a cycling site and likely do not represent all residents.",
          },
          3: {
            type: 'CONCEPT',
            why: 'You do not need everyone. A random sample gives a useful estimate of the population, with a margin of error.',
          },
        },
      },
      {
        id: 'q206',
        difficulty: 'HARD',
        stem: 'A forest has 24,000 ash trees. Based on a random sample of the trees, a forester estimates the percent of ash trees that are infested with beetles and reports a margin of error. Using the sample percent and the margin of error, the forester concludes that the number of infested ash trees in the forest is plausibly between 3,120 and 4,560. What was the sample percent of infested trees? (Disregard the % sign when entering your answer.)',
        spr: { value: 16, display: '16' },
        explanation:
          'The plausible range is centered on the estimate. The middle of 3,120 and 4,560 is $\\frac{3{,}120 + 4{,}560}{2} = 3{,}840$ trees.\n\nAs a percent of the forest: $\\frac{3{,}840}{24{,}000} = 0.16$, or 16%.\n\n(The endpoints are $\\frac{3{,}120}{24{,}000} = 13\\%$ and $\\frac{4{,}560}{24{,}000} = 19\\%$, so the margin of error is 3 percentage points.)\n\n3 is the margin of error, and 13 and 19 are the ends of the plausible range, not the sample percent.',
        hint: 'The sample estimate is in the middle of the plausible range.',
        sprTraps: [
          {
            value: 3,
            type: 'MISREAD',
            why: '3 percentage points is the margin of error, half the width of the range. The sample percent is the center.',
          },
          {
            value: 13,
            type: 'MISREAD',
            why: '13% is the low end of the range, $\\frac{3{,}120}{24{,}000}$. The estimate is the center of the range.',
          },
          {
            value: 19,
            type: 'MISREAD',
            why: '19% is the high end of the range, $\\frac{4{,}560}{24{,}000}$. The estimate is the center of the range.',
          },
        ],
      },
    ],
    'evaluating-statistical-claims': [
      {
        id: 'q201',
        difficulty: 'EASY',
        stem: 'A school board wants to know what the parents of its 2,000 students think about a proposal to start the school day later. Which method of choosing parents to survey is most likely to produce results that represent the opinions of all parents of the students?',
        choices: [
          'Survey the parents who attend the next school board meeting.',
          "Post the survey on the school's website and use every response received.",
          'Survey the parents of the students on the varsity soccer team.',
          'Survey 150 parents selected at random from a list of all parents of the students.',
        ],
        correct: 3,
        explanation:
          'Choosing parents at random from a list of all parents gives every parent the same chance of being selected, so the sample is likely to represent all parents.\n\nParents who attend a board meeting or respond to a website survey chose to take part; they may care more about the issue than typical parents. Soccer parents may have particular concerns, such as practice times, and they are only a small, specific group.',
        hint: 'Which method gives every parent the same chance of being chosen?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Parents at a board meeting chose to attend and may feel strongly about the issue. They likely differ from typical parents.',
          },
          1: {
            type: 'TRAP',
            why: 'A website survey gets only parents who choose to respond, which often overrepresents strong opinions.',
          },
          2: {
            type: 'TRAP',
            why: 'Soccer parents are one specific group, and later school days could affect practice times. Other parents had no chance to be chosen.',
          },
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        stem: 'A student surveyed 50 people at a skate park in her town and asked each to name a favorite sport. The bar graph shows the results. The student concluded that most residents of her town prefer skating to the other sports listed. Why is this conclusion not supported?',
        figure: {
          file: 'evaluating-statistical-claims-q202.svg',
          alt: 'Bar graph titled Favorite Sport of 50 People Surveyed. Skating: 28 people. Soccer: 9. Basketball: 8. Swimming: 5. Vertical axis from 0 to 30 in steps of 5.',
        },
        choices: [
          'Fewer than half of the people surveyed chose skating.',
          'People at a skate park are more likely to prefer skating than residents of the town in general.',
          'The bar graph does not show percents.',
          'The survey should have listed more sports.',
        ],
        correct: 1,
        explanation:
          'The people surveyed were all at a skate park, so they are far more likely than typical residents to prefer skating. The sample is biased, and its results cannot be generalized to the town.\n\nIn fact, 28 of 50 people (56%) chose skating, which is more than half, so that statement is false. A graph of counts can easily be converted to percents, so that is not the problem. Listing more sports would not fix the way the people were chosen.',
        hint: 'Focus on where the people were surveyed.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: '28 out of 50 is 56%, which is more than half. The real problem is where the sample came from.',
          },
          2: {
            type: 'TRAP',
            why: 'Counts out of 50 are easy to turn into percents. The problem is that skate park visitors are not typical residents.',
          },
          3: {
            type: 'TRAP',
            why: 'More sports would not fix the sample. People at a skate park will still favor skating more than the town does.',
          },
        },
      },
      {
        id: 'q203',
        difficulty: 'MEDIUM',
        stem: 'Researchers selected 5,000 adults at random from a national health database. They found that adults who reported drinking green tea every day had lower blood pressure, on average, than adults who did not. Which conclusion is most appropriate?',
        choices: [
          'Among adults in the database, drinking green tea daily is associated with lower blood pressure, but the study does not show that green tea lowers blood pressure.',
          'Drinking green tea every day lowers blood pressure in adults.',
          'Drinking green tea every day lowers blood pressure, but only for the 5,000 adults in the study.',
          'No conclusion can be drawn about adults in the database, because the study did not include all of them.',
        ],
        correct: 0,
        explanation:
          'The adults were selected at random from the database, so an association found in the sample can be generalized to adults in the database.\n\nThe researchers did not assign anyone to drink tea; people chose for themselves. Daily tea drinkers might differ in other ways, such as diet or exercise, that affect blood pressure. So the study shows an association, not cause and effect.\n\nBoth statements saying green tea lowers blood pressure claim causation, which an observational study cannot show. A random sample does not need to include everyone in order to support conclusions about the population.',
        hint: 'Did the researchers assign people to drink tea, or did they record what people already did?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'This is observational: people chose whether to drink tea. Other habits could explain the lower blood pressure.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Limiting the group does not fix the problem. Without random assignment, the study cannot show that tea causes anything.',
          },
          3: {
            type: 'CONCEPT',
            why: 'A random sample lets you generalize to the population it came from without surveying everyone.',
          },
        },
      },
      {
        id: 'q204',
        difficulty: 'MEDIUM',
        stem: 'In an experiment, 300 volunteers with seasonal allergies were randomly assigned to two groups of 150. One group took a new allergy medicine and the other took a placebo. After two weeks, 36 people in the placebo group and 21 people in the medicine group still had severe symptoms. The percent of the medicine group with severe symptoms was how many percentage points lower than the percent of the placebo group with severe symptoms?',
        spr: { value: 10, display: '10' },
        explanation:
          'Placebo group: $\\frac{36}{150} = 0.24 = 24\\%$. Medicine group: $\\frac{21}{150} = 0.14 = 14\\%$.\n\nDifference: $24 - 14 = 10$ percentage points.\n\n15 is the difference in the number of people, not in percent. About 41.7 is the percent decrease relative to the placebo group ($\\frac{15}{36}$), which answers a different question than "how many percentage points."',
        hint: "Convert each group's count to a percent of 150, then subtract.",
        sprTraps: [
          {
            value: 15,
            type: 'MISREAD',
            why: '15 is the difference in the number of people. Convert each count to a percent of 150 first.',
          },
          {
            value: 41.67,
            type: 'CONCEPT',
            why: '41.7 is the relative decrease, $\\frac{15}{36}$. Percentage points are the plain difference of the two percents: $24 - 14$.',
          },
        ],
      },
      {
        id: 'q205',
        difficulty: 'HARD',
        stem: 'A city collected data on all of its 60 neighborhoods. Neighborhoods with more coffee shops tended to have higher median home prices. A city council member concluded, "If we encourage more coffee shops to open in a neighborhood, home prices there will rise." Which statement best evaluates this conclusion?',
        choices: [
          'The conclusion is supported, because data were collected on every neighborhood in the city, not just a sample.',
          'The conclusion is supported, because the association between coffee shops and home prices is positive.',
          "The conclusion is not supported, because the data are observational, and another factor, such as residents' incomes, could be related to both the number of coffee shops and home prices.",
          'The conclusion is not supported, because 60 neighborhoods is too few to show any association.',
        ],
        correct: 2,
        explanation:
          "The council member's claim is about cause and effect: adding coffee shops would **cause** prices to rise. The data only show that the two go together. The city did not assign coffee shops to neighborhoods, so other factors could explain the pattern. For example, wealthier neighborhoods may attract more coffee shops and also have more expensive homes.\n\nHaving data on every neighborhood removes sampling error but not confounding, so it still does not show cause. A positive association, however strong, is not evidence of causation in an observational study. And the data did show an association; 60 neighborhoods is enough to see one.",
        hint: 'The claim predicts what would happen if the city changed something. What kind of study is needed for that?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Having every neighborhood removes sampling error, but the data are still observational. They cannot show cause.',
          },
          1: {
            type: 'CONCEPT',
            why: 'A positive association does not show causation. Wealthier areas might attract coffee shops and also have pricier homes.',
          },
          3: {
            type: 'TRAP',
            why: 'The data did show a clear association. The problem is that association alone does not support a causal claim.',
          },
        },
      },
      {
        id: 'q206',
        difficulty: 'HARD',
        stem: "A retail chain has 400 stores. An analyst selected 15 of the stores at random and recorded each store's monthly advertising spending and monthly sales. The scatterplot shows the data and a line of best fit. Which conclusion is most appropriate?",
        figure: {
          file: 'evaluating-statistical-claims-q206.svg',
          alt: 'Scatterplot of monthly sales versus monthly advertising, both in thousands of dollars, for 15 stores. Advertising ranges from 2 to 16. Points rise from about 33 to about 86, close to an increasing line of best fit.',
        },
        choices: [
          'If any store in the chain increased its advertising spending, its sales would increase.',
          'Among all 400 stores in the chain, stores that spend more on advertising tend to have higher sales.',
          'Only the 15 stores in the sample show a positive association between advertising spending and sales.',
          'Every store in the chain that spends more on advertising than another store has higher sales than that store.',
        ],
        correct: 1,
        explanation:
          "The points show a positive association. Because the 15 stores were selected **at random** from all 400 stores, this association can be generalized to the whole chain: stores that spend more on advertising tend to have higher sales.\n\nThe statement about increasing a store's advertising claims cause and effect, but the analyst only observed the stores; maybe larger stores both advertise more and sell more. Limiting the result to the 15 stores ignores the random selection. The statement about every store is too strong: even in the sample, some stores that spend more have lower sales than stores that spend less (for example, the stores at 14 and 15 thousand dollars).",
        hint: 'Random selection supports generalizing. What would be needed to support a cause-and-effect claim?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'No one assigned advertising budgets, so the study cannot show cause. Bigger stores may both advertise more and sell more.',
          },
          2: {
            type: 'TRAP',
            why: 'The 15 stores were chosen at random from all 400, so the association can be generalized to the whole chain.',
          },
          3: {
            type: 'TRAP',
            why: '"Tend to" is not "always." The store spending 15 thousand dollars has lower sales than the one spending 14 thousand.',
          },
        },
      },
    ],
  },
};
