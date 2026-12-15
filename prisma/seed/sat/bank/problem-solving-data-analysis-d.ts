import type { SatBank } from '../types';

/** Extra problem-solving-data-analysis items (part d). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'problem-solving-data-analysis',
  items: {
    'ratios-rates-proportions-units': [
      {
        id: 'q401',
        difficulty: 'EASY',
        stem: 'An office printer prints 42 pages every 3 minutes. At this rate, how many pages does the printer print in 20 minutes?',
        choices: ['14', '59', '280', '840'],
        correct: 2,
        explanation:
          'Find the rate per minute: $42 \\div 3 = 14$ pages per minute.\n\nIn 20 minutes: $14 \\times 20 = 280$ pages.\n\n“14” is the number of pages in 1 minute. “840” is $42 \\times 20$, which treats 42 pages as the amount for 1 minute instead of 3. “59” adds 17 pages for the 17 extra minutes, but a rate grows by multiplying, not by adding.',
        hint: 'How many pages does the printer print in 1 minute?',
        traps: {
          0: {
            type: 'MISREAD',
            why: '14 is the number of pages per minute. The question asks about 20 minutes, so multiply by 20.',
          },
          1: {
            type: 'CONCEPT',
            why: 'You added 17 pages for 17 more minutes. A constant rate scales by multiplying: 20 minutes is 14 pages times 20.',
          },
          3: {
            type: 'METHOD',
            why: 'You multiplied 42 by 20, as if 42 pages took 1 minute. They take 3 minutes, so divide by 3 first.',
          },
        },
      },
      {
        id: 'q402',
        difficulty: 'EASY',
        stem: 'A hose fills a 150-liter tank in 4 minutes at a constant rate. What is this rate, in liters per second?',
        spr: { value: 0.625, tolerance: 0.001, display: '0.625 (or 5/8)' },
        explanation:
          'Four minutes is $4 \\times 60 = 240$ seconds.\n\nRate: $\\frac{150}{240} = 0.625$ liter per second.\n\nGetting 37.5 gives the rate in liters per minute. Getting 1.6 divides seconds by liters, which is seconds per liter.',
        hint: 'Change the time to seconds before you divide.',
        sprTraps: [
          {
            value: 37.5,
            type: 'MISREAD',
            why: '37.5 is liters per minute ($150 \\div 4$). Convert 4 minutes to 240 seconds first.',
          },
          {
            value: 1.6,
            type: 'METHOD',
            why: 'You divided 240 by 150, which gives seconds per liter. Liters per second is liters divided by seconds.',
          },
        ],
      },
      {
        id: 'q403',
        difficulty: 'MEDIUM',
        stem: 'A car’s fuel economy is 16 kilometers per liter. What is this fuel economy in miles per gallon? (Use 1 mile = 1.6 kilometers and 1 gallon = 3.8 liters.)',
        choices: ['2.6', '38', '60.8', '97.3'],
        correct: 1,
        explanation:
          'Change kilometers to miles and liters to gallons, setting up each factor so the old unit cancels:\n\n$$16 \\frac{\\text{km}}{\\text{L}} \\times \\frac{1 \\text{ mile}}{1.6 \\text{ km}} \\times \\frac{3.8 \\text{ L}}{1 \\text{ gallon}} = 10 \\times 3.8 = 38 \\text{ miles per gallon}$$\n\n“60.8” is $16 \\times 3.8$, which changes liters to gallons but leaves the distance in kilometers. “2.6” divides by 3.8 instead of multiplying: a gallon holds more fuel than a liter, so the car goes farther on it. “97.3” multiplies by 1.6 instead of dividing: a mile is longer than a kilometer, so there are fewer miles than kilometers.',
        hint: 'First find how many miles the car goes on 1 liter. Then ask: does the car go farther on 1 gallon or on 1 liter?',
        traps: {
          0: {
            type: 'METHOD',
            why: 'You divided by 3.8. One gallon is 3.8 liters, so the car goes 3.8 times as far on a gallon: multiply by 3.8.',
          },
          2: {
            type: 'CALCULATION',
            why: '60.8 is kilometers per gallon. You still need to change kilometers to miles by dividing by 1.6.',
          },
          3: {
            type: 'METHOD',
            why: 'You multiplied by 1.6. A mile is longer than a kilometer, so the number of miles is smaller: divide by 1.6.',
          },
        },
      },
      {
        id: 'q404',
        difficulty: 'MEDIUM',
        stem: 'An architect builds a model of an office tower at a scale of 1 : 250, so each length on the model is $\\frac{1}{250}$ of the actual length. The model is 48 centimeters tall. What is the actual height of the tower, in meters? (1 meter = 100 centimeters)',
        spr: { value: 120, display: '120' },
        explanation:
          'The actual height is 250 times the model height: $48 \\times 250 = 12{,}000$ centimeters.\n\nIn meters: $12{,}000 \\div 100 = 120$ meters.\n\nGetting 12,000 stops at centimeters. Getting 12 divides by 1,000, which converts to meters as if 1 meter were 1,000 centimeters.',
        hint: 'Find the actual height in centimeters first, then convert.',
        sprTraps: [
          {
            value: 12000,
            type: 'MISREAD',
            why: '12,000 is the height in centimeters. The question asks for meters, so divide by 100.',
          },
          {
            value: 12,
            type: 'CALCULATION',
            why: 'You divided 12,000 by 1,000. There are 100 centimeters in a meter, not 1,000.',
          },
          {
            value: 0.192,
            type: 'METHOD',
            why: 'You divided 48 by 250. The real tower is larger than the model, so multiply by 250.',
          },
        ],
      },
      {
        id: 'q405',
        difficulty: 'HARD',
        stem: 'In a bag of marbles, the ratio of red marbles to blue marbles is 5 : 3. After 12 blue marbles are added to the bag and no other changes are made, the ratio of red marbles to blue marbles is 5 : 4. How many red marbles are in the bag?',
        choices: ['36', '48', '60', '96'],
        correct: 2,
        explanation:
          'Let the bag start with $5k$ red and $3k$ blue marbles. After 12 blue marbles are added:\n\n$$\\frac{5k}{3k + 12} = \\frac{5}{4}$$\n\nCross-multiply: $20k = 15k + 60$, so $5k = 60$ and $k = 12$.\n\nThe bag has $5k = 60$ red marbles. Check: there were 36 blue marbles, and after adding 12 there are 48, and $60 : 48 = 5 : 4$.\n\n“36” is the starting number of blue marbles, “48” is the final number of blue marbles, and “96” is the starting total.',
        hint: 'Write the starting amounts as $5k$ red and $3k$ blue, then use the new ratio to find $k$.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '36 is the number of blue marbles at the start, $3k$. The question asks for the red marbles, $5k$.',
          },
          1: {
            type: 'MISREAD',
            why: '48 is the number of blue marbles after 12 are added. The question asks for the number of red marbles.',
          },
          3: {
            type: 'MISREAD',
            why: '96 is the total number of marbles at the start, $8k$. Only the red marbles are asked for.',
          },
        },
      },
    ],
    percentages: [
      {
        id: 'q401',
        difficulty: 'HARD',
        stem: 'A store raised the price of a jacket by 25%. Later, the store lowered the new price by $p\\%$. The final price was 10% less than the original price. What is the value of $p$?',
        spr: { value: 28, display: '28' },
        explanation:
          'Let the original price be 1. After the increase the price is 1.25. The final price is $1 - 0.10 = 0.90$.\n\nSo $1.25\\left(1 - \\frac{p}{100}\\right) = 0.90$, which gives $1 - \\frac{p}{100} = \\frac{0.90}{1.25} = 0.72$.\n\nThen $\\frac{p}{100} = 0.28$, so $p = 28$.\n\nGetting 35 adds the two percents, and getting 15 subtracts them. Both ignore that the decrease is a percent of the higher price, 1.25, not of the original.',
        hint: 'Use multipliers: a 25% increase multiplies by 1.25. What multiplier turns 1.25 into 0.90?',
        sprTraps: [
          {
            value: 35,
            type: 'METHOD',
            why: 'You added 25 and 10. The decrease is taken from the raised price, so use multipliers: $1.25 \\times m = 0.90$.',
          },
          {
            value: 15,
            type: 'METHOD',
            why: 'Percents applied one after another do not simply add or subtract. Solve $1.25(1 - \\frac{p}{100}) = 0.90$.',
          },
          {
            value: 72,
            type: 'MISREAD',
            why: '0.72 is the multiplier for the decrease, meaning 72% of the price remains. The price fell by $100 - 72$ percent.',
          },
        ],
      },
    ],
    'one-variable-data': [
      {
        id: 'q401',
        difficulty: 'EASY',
        stem: 'The dot plot shows the number of hours each of 15 volunteers worked at a food bank last week. What is the median number of hours worked?',
        figure: {
          file: 'one-variable-data-q401.svg',
          alt: 'Dot plot of number of hours worked, from 1 to 8, by 15 volunteers. 1 hour: 1 dot. 2 hours: 2 dots. 3 hours: 4 dots. 4 hours: 3 dots. 5 hours: 2 dots. 6 hours: 2 dots. 7 hours: 0 dots. 8 hours: 1 dot.',
        },
        choices: ['3', '4', '4.5', '8'],
        correct: 1,
        explanation:
          'With 15 values, the median is the 8th value in order.\n\nCount the dots from the left: 1 volunteer worked 1 hour (1 so far), 2 worked 2 hours (3 so far), 4 worked 3 hours (7 so far), and 3 worked 4 hours (10 so far). The 8th value is 4, so the median is 4 hours.\n\n“3” is the mode, the tallest stack. “4.5” is halfway between the least and greatest values, 1 and 8. “8” is the position of the median in the list, not its value.',
        hint: 'With 15 volunteers, which position in the ordered list is the middle one? Count the dots from the left until you reach it.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: '3 hours has the most dots, so it is the mode. The median is the middle value when all 15 are in order.',
          },
          2: {
            type: 'METHOD',
            why: '4.5 is halfway between 1 and 8, the smallest and largest values. The median depends on the middle data value.',
          },
          3: {
            type: 'MISREAD',
            why: 'The median is the 8th value in order, but 8 is its position. Count dots to see that the 8th value is 4 hours.',
          },
        },
      },
      {
        id: 'q402',
        difficulty: 'MEDIUM',
        passage:
          'Daily rainfall, in millimeters, at a weather station over 9 days:\n12, 14, 15, 15, 16, 18, 19, 20, 52',
        stem: 'The value 52 is removed from the data set. Which statement describes how the mean and the median of the data change?',
        choices: [
          'The mean decreases, and the median does not change.',
          'Both the mean and the median decrease, and the median decreases by more.',
          'Both the mean and the median decrease, and the mean decreases by more.',
          'The mean decreases, and the median increases.',
        ],
        correct: 2,
        explanation:
          'Before: the sum is 181, so the mean is $\\frac{181}{9} \\approx 20.11$. The median is the 5th of 9 values, 16.\n\nAfter: the sum is 129, so the mean is $\\frac{129}{8} = 16.125$. With 8 values, the median is the mean of the 4th and 5th values, $\\frac{15 + 16}{2} = 15.5$.\n\nThe mean drops by about 4, and the median drops by 0.5. Both decrease, and the mean decreases by more.\n\n“The mean decreases, and the median does not change” is a common belief about outliers, but removing a value changes which values are in the middle.',
        hint: 'Recompute both. With 8 values left, the median is the average of two middle values.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The median resists outliers, but removing a value changes the count. With 8 values, the median is $\\frac{15 + 16}{2}$, not 16.',
          },
          1: {
            type: 'CALCULATION',
            why: 'The median only falls from 16 to 15.5, while the mean falls from about 20.1 to about 16.1. The mean drops more.',
          },
          3: {
            type: 'CALCULATION',
            why: 'The new middle values are 15 and 16, so the median is 15.5, less than 16. It goes down, not up.',
          },
        },
      },
      {
        id: 'q403',
        difficulty: 'HARD',
        passage: '| Value | 1 | 2 | 3 | 4 | 5 |\n| Frequency | 4 | 6 | $k$ | 5 | 3 |',
        stem: 'The frequency table summarizes a data set, where $k$ is a positive integer. The median of the data set is 3. What is the least possible value of $k$?',
        spr: { value: 3, display: '3' },
        explanation:
          'Apart from the 3s, there are $4 + 6 = 10$ values less than 3 and $5 + 3 = 8$ values greater than 3, so the data set has $18 + k$ values.\n\nTry the smallest values of $k$:\n$k = 1$: 19 values. The median is the 10th value, which is 2.\n$k = 2$: 20 values. The median is the mean of the 10th and 11th values, $\\frac{2 + 3}{2} = 2.5$.\n$k = 3$: 21 values. The median is the 11th value, which is 3.\n\nSo the least possible value of $k$ is 3.\n\nGetting 2 forgets that with an even number of values the median is the mean of the two middle values. Getting 1 assumes a single 3 lands in the middle, but with 19 values the middle is the 10th value, still a 2.',
        hint: 'Ten values are less than 3. How many values must the data set have so that the middle value, or both middle values, is a 3?',
        sprTraps: [
          {
            value: 2,
            type: 'CALCULATION',
            why: 'With $k = 2$ there are 20 values, so the median is the mean of the 10th and 11th values: $\\frac{2 + 3}{2} = 2.5$, not 3.',
          },
          {
            value: 1,
            type: 'METHOD',
            why: 'With $k = 1$ there are 19 values and the median is the 10th one. Ten values are less than 3, so the median is 2.',
          },
        ],
      },
    ],
    'two-variable-data': [
      {
        id: 'q401',
        difficulty: 'EASY',
        stem: 'The scatterplot shows the time each of 11 students spent studying and the student’s test score. A line of best fit is also shown. Based on the line of best fit, what is the predicted test score for a student who studies for 6 hours?',
        figure: {
          file: 'two-variable-data-q401.svg',
          alt: 'Scatterplot of test score (0 to 100) versus hours studied (0 to 10) with 11 points rising from (1, 52) to (10, 98). Line of best fit through (0, 50), (6, 80), and (10, 100).',
        },
        choices: ['30', '56', '80', '85'],
        correct: 2,
        explanation:
          'Find 6 on the horizontal axis, go up to the line of best fit, and read across: the line passes through $(6, 80)$. The predicted score is 80.\n\nThe line starts at 50 and rises 5 points per hour, so $50 + 5(6) = 80$ agrees.\n\n“85” is the prediction for 7 hours. “30” is only the rise over 6 hours, $5 \\times 6$, without the starting value of 50. “56” adds 6 to 50 instead of 6 times the slope.',
        hint: 'Start at 6 hours on the horizontal axis and move straight up until you meet the line.',
        traps: {
          0: {
            type: 'METHOD',
            why: '30 is the rise of the line over 6 hours. The line starts at 50, so add that starting value.',
          },
          1: {
            type: 'CALCULATION',
            why: 'You added 6 to 50. The line rises 5 points for each hour, so 6 hours adds 30 points.',
          },
          3: {
            type: 'MISREAD',
            why: '85 is where the line is at 7 hours. Read the line directly above 6 on the horizontal axis.',
          },
        },
      },
      {
        id: 'q402',
        difficulty: 'EASY',
        stem: 'A data set gives the age $x$, in years, and the selling price $y$, in dollars, of used bicycles at a shop. The line of best fit for the data is $y = -35x + 420$. Which statement is the best interpretation of $-35$ in this context?',
        choices: [
          'For each additional year of age, the predicted selling price of a bicycle increases by 35 dollars.',
          'For each additional year of age, the predicted selling price of a bicycle decreases by 35 dollars.',
          'The predicted selling price of a new bicycle (age 0) is 35 dollars.',
          'For each 35 years of age, the predicted selling price of a bicycle decreases by 1 dollar.',
        ],
        correct: 1,
        explanation:
          'In $y = -35x + 420$, the slope $-35$ is the change in predicted $y$ for each increase of 1 in $x$. When age goes up by 1 year, the predicted price goes down by 35 dollars.\n\n“The predicted selling price of a new bicycle (age 0) is 35 dollars” describes the $y$-intercept, which is 420, not 35. The statement with “increases” ignores the negative sign. The statement about 35 years swaps the roles of $x$ and $y$.',
        hint: 'The number multiplying $x$ is the slope. What does a slope tell you about $y$ when $x$ goes up by 1?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The slope is negative, so the predicted price goes down as age goes up.',
          },
          2: {
            type: 'CONCEPT',
            why: 'The price at age 0 is the $y$-intercept, 420. The number multiplying $x$ is a rate of change.',
          },
          3: {
            type: 'METHOD',
            why: 'You swapped the variables. The slope is dollars per year: 1 more year, 35 fewer dollars.',
          },
        },
      },
      {
        id: 'q403',
        difficulty: 'MEDIUM',
        stem: 'The scatterplot shows the outdoor temperature and the number of hot drinks sold at a kiosk on 12 days. Which equation best models the data, where $y$ is the number of hot drinks sold and $x$ is the outdoor temperature, in degrees Celsius?',
        figure: {
          file: 'two-variable-data-q403.svg',
          alt: 'Scatterplot of hot drinks sold (0 to 70) versus temperature (0 to 20 °C). 12 points fall steadily: (2, 57), (3, 51), (5, 48), (6, 43), (8, 43), (9, 37), (11, 31), (12, 32), (14, 26), (15, 22), (17, 19), (18, 14).',
        },
        choices: ['$y = 2.5x + 60$', '$y = -2.5x + 60$', '$y = -2.5x + 30$', '$y = -0.4x + 60$'],
        correct: 1,
        explanation:
          'The points fall from left to right, so the slope is negative. Extending the trend back to $x = 0$ gives a value near 60, so the $y$-intercept is about 60.\n\nFrom about 55 drinks near 2 °C to about 15 drinks near 18 °C, the drop is about 40 drinks over 16 degrees, a slope of about $\\frac{-40}{16} = -2.5$. So $y = -2.5x + 60$ fits best.\n\n“$y = 2.5x + 60$” has a positive slope. “$y = -2.5x + 30$” would put every prediction 30 drinks too low. “$y = -0.4x + 60$” falls only 8 drinks over 20 degrees, far less than the data.',
        hint: 'Decide whether the slope is positive or negative, then estimate where the trend would cross the vertical axis.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Sales go down as temperature goes up, a negative association. A positive slope would make the line rise.',
          },
          2: {
            type: 'MISREAD',
            why: 'The slope is right, but at $x = 2$ this line predicts 25 drinks, while the data show about 57. The intercept is near 60.',
          },
          3: {
            type: 'CALCULATION',
            why: 'This line drops only 0.4 drink per degree. The data drop about 40 drinks over 16 degrees, about 2.5 per degree.',
          },
        },
      },
      {
        id: 'q404',
        difficulty: 'MEDIUM',
        passage:
          '| Week, $w$ | 0 | 1 | 2 | 3 | 4 |\n| Number of subscribers, $y$ | 160 | 240 | 360 | 540 | 810 |',
        stem: 'The table shows the number of subscribers to a new online newsletter at the end of each of several weeks. If the number of subscribers continues to change in the same way, how many subscribers will the newsletter have at the end of week 5?',
        choices: ['1,080', '1,200', '1,215', '1,620'],
        correct: 2,
        explanation:
          'The differences between consecutive values are 80, 120, 180, and 270, so the change is not linear. The ratios are all the same: $\\frac{240}{160} = \\frac{360}{240} = \\frac{540}{360} = \\frac{810}{540} = 1.5$. The number of subscribers is multiplied by 1.5 each week, so the data fit $y = 160(1.5)^w$.\n\nAt the end of week 5: $810 \\times 1.5 = 1{,}215$, which matches $160(1.5)^5 = 1{,}215$.\n\n“1,080” adds the last difference, 270, again, treating the growth as linear. “1,200” is $160(1.5)(5)$, which multiplies by 5 instead of raising 1.5 to the 5th power. “1,620” doubles 810 instead of multiplying by 1.5.',
        hint: 'Check the differences between values and then the ratios. Which one stays the same from week to week?',
        traps: {
          0: {
            type: 'METHOD',
            why: 'You added 270 again, as if the change were linear. The differences grow each week, but the ratio stays 1.5.',
          },
          1: {
            type: 'CALCULATION',
            why: 'You computed $160(1.5)(5)$. In an exponential model the factor 1.5 is raised to the power 5: $160(1.5)^5$.',
          },
          3: {
            type: 'CALCULATION',
            why: 'You doubled 810. Each week the count is multiplied by 1.5, for example $\\frac{360}{240} = 1.5$, not by 2.',
          },
        },
      },
      {
        id: 'q405',
        difficulty: 'HARD',
        stem: 'For a group of stores, the line of best fit $y = 2.4x + 18$ models a store’s monthly sales $y$, in thousands of dollars, based on its monthly advertising spending $x$, in thousands of dollars. One store spent 15 thousand dollars on advertising and had actual sales of 63 thousand dollars. The store’s actual sales were what percent greater than the sales predicted by the line of best fit?',
        spr: { value: 16.667, tolerance: 0.01, display: '16.67 (or 50/3)' },
        explanation:
          'Predicted sales: $2.4(15) + 18 = 36 + 18 = 54$ thousand dollars.\n\nThe actual sales exceed this by $63 - 54 = 9$ thousand dollars.\n\nAs a percent of the predicted value: $\\frac{9}{54} \\times 100 = \\frac{50}{3} \\approx 16.67$ percent.\n\nGetting 14.29 divides by the actual sales, 63, instead of the predicted sales. Getting 9 gives the difference in thousands of dollars, not a percent.',
        hint: 'Find the predicted sales first. "Greater than the predicted sales" means the predicted value is the base of the percent.',
        sprTraps: [
          {
            value: 14.29,
            type: 'METHOD',
            why: 'You divided 9 by 63. “Greater than the predicted sales” makes the predicted value, 54, the base.',
          },
          {
            value: 9,
            type: 'MISREAD',
            why: '9 is the difference in thousands of dollars. Divide it by the predicted 54 and multiply by 100 to get a percent.',
          },
        ],
      },
    ],
    probability: [
      {
        id: 'q401',
        difficulty: 'MEDIUM',
        passage:
          '| Grade | Band | Sports | Neither | Total |\n| Grade 10 | 14 | 26 | 20 | 60 |\n| Grade 11 | 18 | 34 | 28 | 80 |\n| Total | 32 | 60 | 48 | 140 |',
        stem: 'The table shows the after-school activity chosen by each of 140 students. Each student chose exactly one option. If one of the students who chose sports is selected at random, what is the probability that the student is in grade 11?',
        choices: ['$\\frac{17}{70}$', '$\\frac{17}{40}$', '$\\frac{4}{7}$', '$\\frac{17}{30}$'],
        correct: 3,
        explanation:
          'The student is chosen from those who chose sports, so the sample space is the Sports column, 60 students. Of these, 34 are in grade 11.\n\n$$P = \\frac{34}{60} = \\frac{17}{30}$$\n\n“$\\frac{17}{70}$” is $\\frac{34}{140}$, which divides by all students. “$\\frac{17}{40}$” is $\\frac{34}{80}$, the probability that a grade 11 student chose sports. “$\\frac{4}{7}$” is $\\frac{80}{140}$, the probability that any student is in grade 11.',
        hint: 'The student comes only from the group that chose sports. How many students are in that group?',
        traps: {
          0: {
            type: 'METHOD',
            why: 'You divided by all 140 students. The student is chosen only from the 60 who chose sports.',
          },
          1: {
            type: 'MISREAD',
            why: '$\\frac{34}{80}$ is the chance that a grade 11 student chose sports. The question picks from sports students, so divide by 60.',
          },
          2: {
            type: 'MISREAD',
            why: '$\\frac{80}{140}$ is the chance that any student is in grade 11. It ignores the condition that the student chose sports.',
          },
        },
      },
    ],
    'inference-margin-of-error': [
      {
        id: 'q401',
        difficulty: 'EASY',
        stem: 'A random sample of 250 adult residents of a county was asked whether they favor extending the hours of the county’s bus service. Of those sampled, 46% said they favor it. The margin of error for this estimate is 3 percentage points. Which conclusion is best supported?',
        choices: [
          'Exactly 46% of all adult residents of the county favor extending the bus hours.',
          'Between 43% and 49% of the 250 sampled residents favor extending the bus hours.',
          'It is plausible that more than 50% of all adult residents of the county favor extending the bus hours.',
          'It is plausible that between 43% and 49% of all adult residents of the county favor extending the bus hours.',
        ],
        correct: 3,
        explanation:
          'A margin of error describes how far the sample result may be from the value for the whole population. Here the plausible range for all adult residents is $46\\% \\pm 3\\%$, from 43% to 49%.\n\n“Exactly 46% of all adult residents” treats the estimate as certain. The statement about the 250 sampled residents is wrong because exactly 46% of the sample favors the change; the range is about the population. More than 50% lies outside the interval from 43% to 49%, so it is not plausible.',
        hint: 'A margin of error gives a range of plausible values for the whole population, not for the sample.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'A sample gives an estimate, not the exact population value. The margin of error shows how far off it might be.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Exactly 46% of the sample favors the change. The 43% to 49% range is about all adult residents of the county.',
          },
          2: {
            type: 'CONCEPT',
            why: 'The highest plausible value is $46 + 3 = 49$ percent, which is below 50%, so more than 50% is outside the plausible range.',
          },
        },
      },
      {
        id: 'q402',
        difficulty: 'MEDIUM',
        stem: 'A town has 1,200 households. A random sample of 50 of these households was asked how many vehicles each household owns. The bar graph shows the results. Based on the sample, which is the best estimate of the number of households in the town that own at least 3 vehicles?',
        figure: {
          file: 'inference-margin-of-error-q402.svg',
          alt: 'Bar graph of number of households by number of vehicles for a sample of 50 households. 0 vehicles: 4. 1 vehicle: 15. 2 vehicles: 19. 3 vehicles: 8. 4 vehicles: 4.',
        },
        choices: ['12', '96', '192', '288'],
        correct: 3,
        explanation:
          'In the sample, $8 + 4 = 12$ of the 50 households own at least 3 vehicles, which is $\\frac{12}{50} = 24\\%$.\n\nApply this to the whole town: $0.24 \\times 1{,}200 = 288$ households.\n\n“12” is the count in the sample, not the town. “192” uses only the households with exactly 3 vehicles, and “96” uses only those with 4.',
        hint: 'Which bars count as "at least 3"? Find that fraction of the sample, then apply it to 1,200.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '12 is the number of households in the sample of 50. Scale it up to the 1,200 households in the town.',
          },
          1: {
            type: 'MISREAD',
            why: 'You used only the 4 households with 4 vehicles. At least 3 also includes the 8 with exactly 3.',
          },
          2: {
            type: 'MISREAD',
            why: 'You used only the 8 households with exactly 3 vehicles. At least 3 also includes the 4 households with 4.',
          },
        },
      },
      {
        id: 'q403',
        difficulty: 'HARD',
        stem: 'A researcher selected a random sample of 150 adults in a city and estimated that adults in the city sleep a mean of 6.8 hours per night, with a margin of error of 0.6 hour. The researcher plans a new random sample from the same city and wants the margin of error to be about 0.2 hour. Assuming the standard deviation of the data stays about the same, about how many adults should be in the new sample?',
        choices: ['50', '150', '450', '1,350'],
        correct: 3,
        explanation:
          'For a sample mean, the margin of error is proportional to $\\frac{1}{\\sqrt{n}}$. The researcher wants the margin of error to be $\\frac{0.2}{0.6} = \\frac{1}{3}$ as large, so $\\sqrt{n}$ must be 3 times as large, and $n$ must be $3^2 = 9$ times as large:\n\n$$150 \\times 9 = 1{,}350 \\text{ adults}$$\n\n“450” triples the sample, as if the margin of error shrank in direct proportion to the sample size. “150” assumes the sample size does not affect the margin of error. “50” has the relationship backward: smaller samples give larger margins of error.',
        hint: 'The margin of error shrinks as the sample grows, but not in direct proportion. How does the margin of error depend on $n$?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'A smaller sample gives a larger margin of error, not a smaller one. To shrink the margin of error, the sample must grow.',
          },
          1: {
            type: 'CONCEPT',
            why: 'With the same sample size, you expect about the same margin of error, 0.6 hour. A larger sample is needed.',
          },
          2: {
            type: 'METHOD',
            why: 'The margin of error depends on $\\frac{1}{\\sqrt{n}}$, not $\\frac{1}{n}$. To cut it to one third, multiply $n$ by $3^2 = 9$.',
          },
        },
      },
    ],
    'evaluating-statistical-claims': [
      {
        id: 'q401',
        difficulty: 'MEDIUM',
        stem: 'A city recorded data for every day of one summer. On days when stores in the city sold more electric fans, more people visited the city’s public beaches. A store owner concluded that buying a fan makes people more likely to go to the beach. Which statement best evaluates the store owner’s conclusion?',
        choices: [
          'The conclusion is supported, because fan sales and beach visits went up on the same days.',
          'The conclusion is not supported, because hot weather could lead to both more fan sales and more beach visits.',
          'The conclusion is not supported, because the data show that going to the beach makes people more likely to buy fans.',
          'The conclusion is supported, because the city recorded data for every day of the summer, not for a sample of days.',
        ],
        correct: 1,
        explanation:
          'The city only recorded what happened; nobody was assigned to buy a fan. The data show an association: fan sales and beach visits rise and fall together. An association alone does not show that one causes the other. A third factor, hot weather, is a likely explanation: on hot days more people buy fans and more people go to the beach.\n\n“The conclusion is supported, because fan sales and beach visits went up on the same days” treats an association as cause and effect. The statement that going to the beach makes people buy fans makes the same mistake in the other direction. Recording every day of the summer removes sampling error, but it does not rule out a third factor.',
        hint: 'Is there something that could make both numbers go up on the same days?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Rising together shows an association, not cause and effect. Something else, such as hot weather, could drive both.',
          },
          2: {
            type: 'CONCEPT',
            why: 'You reversed the direction of the claim, but these observational data cannot show cause and effect in either direction.',
          },
          3: {
            type: 'TRAP',
            why: 'Data for every day remove sampling error, but they do not rule out a third factor, such as hot weather, that drives both.',
          },
        },
      },
      {
        id: 'q402',
        difficulty: 'HARD',
        stem: 'The bar graph shows the number of units sold in March at two stores. Note that the vertical axis starts at 400. A manager claims that the graph shows Store B sold about seven times as many units as Store A. Which statement best evaluates the claim?',
        figure: {
          file: 'evaluating-statistical-claims-q402.svg',
          alt: 'Bar graph titled Units Sold in March. The vertical axis is broken and runs from 400 to 560 in steps of 20. Store A: 420 units. Store B: 540 units. The bar for Store B looks about seven times as tall as the bar for Store A.',
        },
        choices: [
          'The claim is supported, because the bar for Store B is about seven times as tall as the bar for Store A.',
          'The claim is not supported, because Store B sold about 22% more units than Store A.',
          'The claim is not supported, because Store B sold about 29% more units than Store A.',
          'The claim cannot be evaluated, because the graph does not give the number of units each store sold.',
        ],
        correct: 2,
        explanation:
          'Read the values from the axis: Store A sold 420 units and Store B sold 540 units. The bars look seven times as different because they start at 400, so they show only $420 - 400 = 20$ and $540 - 400 = 140$.\n\nCompare the real values: Store B sold $540 - 420 = 120$ more units, and $\\frac{120}{420} \\approx 0.286$, so about 29% more, not seven times as many.\n\n“About 22% more” divides 120 by 540, using Store B as the base. The graph does label the axis, so the claim can be evaluated.',
        hint: 'Read the actual values from the axis. Then compare those values, not the bar heights.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The axis starts at 400, so the bars show only the part above 400. Compare 420 and 540, not the bar heights.',
          },
          1: {
            type: 'CALCULATION',
            why: 'You divided 120 by 540. "More than Store A" makes Store A the base: $\\frac{120}{420} \\approx 29\\%$.',
          },
          3: {
            type: 'MISREAD',
            why: 'The vertical axis is labeled, and the bars show 420 and 540 units, so you can compare the stores.',
          },
        },
      },
    ],
  },
};
