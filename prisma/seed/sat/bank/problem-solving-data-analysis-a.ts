import type { SatBank } from '../types';

/** Extra problem-solving-data-analysis items (part a). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'problem-solving-data-analysis',
  items: {
    'ratios-rates-proportions-units': [
      {
        id: 'q101',
        difficulty: 'EASY',
        stem: 'A 3D printer uses 14 grams of plastic filament every 25 minutes. At this rate, how many grams of filament does the printer use in 2 hours?',
        choices: ['1.12', '33.6', '67.2', '214.3'],
        correct: 2,
        explanation:
          'Convert the time to minutes first: 2 hours is $2 \\times 60 = 120$ minutes.\n\nThe printer uses 14 grams per 25 minutes, so set up $\\frac{14 \\text{ g}}{25 \\text{ min}} = \\frac{g}{120 \\text{ min}}$. Then $g = \\frac{14 \\times 120}{25} = 67.2$ grams.\n\n“33.6” is the amount for only 1 hour ($14 \\times \\frac{60}{25}$). “1.12” uses 2 instead of 120 minutes, so the hours were never converted. “214.3” flips the rate, computing $\\frac{25}{14} \\times 120$, which has units of minutes squared per gram, not grams.',
        hint: 'Write 2 hours in minutes, then scale the 25-minute amount.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'You used 2 in place of the time in minutes. Two hours is 120 minutes, so scale 14 grams by $\\frac{120}{25}$.',
          },
          1: {
            type: 'MISREAD',
            why: '33.6 grams is the amount used in 1 hour. The question asks about 2 hours, which is twice as much.',
          },
          3: {
            type: 'METHOD',
            why: 'You flipped the rate to 25 minutes per 14 grams. Keep grams on top: $\\frac{14}{25} \\times 120 = 67.2$.',
          },
        },
      },
      {
        id: 'q102',
        difficulty: 'EASY',
        stem: 'The graph shows the distance a cyclist travels at a constant speed. At this speed, how many kilometers does the cyclist travel in 3.5 hours?',
        figure: {
          file: 'ratios-rates-proportions-units-q102.svg',
          alt: 'Line graph of distance in kilometers versus time in hours. A straight line starts at the origin and passes through the labeled point (4, 60). The time axis runs from 0 to 5 and the distance axis from 0 to 80.',
        },
        spr: { value: 52.5, tolerance: 0.001, display: '52.5 (or 105/2)' },
        explanation:
          'The line passes through $(0, 0)$ and $(4, 60)$, so the speed is $\\frac{60 \\text{ km}}{4 \\text{ h}} = 15$ kilometers per hour.\n\nIn 3.5 hours the cyclist travels $15 \\times 3.5 = 52.5$ kilometers.\n\nA common slip is treating 60 as the speed. That gives $60 \\times 3.5 = 210$, which is far more than the graph shows the cyclist covering in 4 hours.',
        hint: 'Use the labeled point to find how many kilometers the cyclist covers in 1 hour.',
        sprTraps: [
          {
            value: 210,
            type: 'MISREAD',
            why: '60 km is the distance after 4 hours, not the speed. The speed is $60 \\div 4 = 15$ km per hour.',
          },
          {
            value: 60,
            type: 'MISREAD',
            why: '60 km is the distance at 4 hours. At 3.5 hours the cyclist has gone a bit less: $15 \\times 3.5$.',
          },
        ],
      },
      {
        id: 'q103',
        difficulty: 'MEDIUM',
        stem: 'A cooking oil has a density of 0.8 gram per milliliter. What is the mass, in kilograms, of 3.5 liters of this oil? (1 liter = 1,000 milliliters and 1 kilogram = 1,000 grams)',
        choices: ['0.28', '2.8', '4.375', '2,800'],
        correct: 1,
        explanation:
          'Convert liters to milliliters: $3.5 \\times 1{,}000 = 3{,}500$ mL.\n\nMass in grams: $3{,}500 \\text{ mL} \\times 0.8 \\frac{\\text{g}}{\\text{mL}} = 2{,}800$ g.\n\nConvert to kilograms: $2{,}800 \\div 1{,}000 = 2.8$ kg.\n\n“2,800” is the mass in grams; the question asks for kilograms. “4.375” divides 3.5 by 0.8, but density times volume gives mass. “0.28” comes from dividing by 10,000 instead of 1,000 in the last step.',
        hint: 'Density tells you the grams in each milliliter. Get the volume into milliliters first.',
        traps: {
          0: {
            type: 'CALCULATION',
            why: 'You moved the decimal point one place too far. 2,800 grams is $2{,}800 \\div 1{,}000 = 2.8$ kilograms.',
          },
          2: {
            type: 'METHOD',
            why: 'You divided volume by density. Mass equals density times volume, so multiply: $3{,}500 \\times 0.8$ grams.',
          },
          3: {
            type: 'MISREAD',
            why: '2,800 is the mass in grams. The question asks for kilograms, so divide by 1,000.',
          },
        },
      },
      {
        id: 'q104',
        difficulty: 'MEDIUM',
        stem: 'A high-speed elevator travels at 54 kilometers per hour. What is this speed in meters per second? (1 kilometer = 1,000 meters)',
        spr: { value: 15, display: '15' },
        explanation:
          'Convert kilometers to meters and hours to seconds:\n\n$$54 \\frac{\\text{km}}{\\text{h}} \\times \\frac{1{,}000 \\text{ m}}{1 \\text{ km}} \\times \\frac{1 \\text{ h}}{3{,}600 \\text{ s}} = \\frac{54{,}000}{3{,}600} = 15 \\text{ m/s}$$\n\nDividing by only 60 gives 900, which is meters per **minute**. Multiplying by 3.6 instead of dividing gives 194.4, which makes the number larger when the unit of time got smaller.',
        hint: 'One hour has $60 \\times 60$ seconds. Set up conversion factors so km and h cancel.',
        sprTraps: [
          {
            value: 900,
            type: 'CALCULATION',
            why: '900 is meters per minute. An hour has 3,600 seconds, so divide 54,000 by 3,600, not by 60.',
          },
          {
            value: 194.4,
            type: 'METHOD',
            why: 'You multiplied by 3.6. Fewer meters pass in a second than in an hour, so the number must shrink: $54 \\div 3.6$.',
          },
        ],
      },
      {
        id: 'q105',
        difficulty: 'MEDIUM',
        stem: 'The graph shows the cost of two kinds of bulk nuts at a market, where the cost of each kind is proportional to its weight. How much more, in dollars, do 12 pounds of cashews cost than 12 pounds of almonds?',
        figure: {
          file: 'ratios-rates-proportions-units-q105.svg',
          alt: 'Graph of cost in dollars versus weight in pounds with two lines through the origin. The solid Almonds line passes through (4, 30). The dashed Cashews line passes through (5, 45).',
        },
        choices: ['1.50', '15', '18', '108'],
        correct: 2,
        explanation:
          'Find each unit price from its labeled point.\n\nAlmonds: $\\frac{30}{4} = 7.50$ dollars per pound. Cashews: $\\frac{45}{5} = 9.00$ dollars per pound.\n\nCashews cost $9.00 - 7.50 = 1.50$ dollars more per pound, so 12 pounds cost $12 \\times 1.50 = 18$ dollars more.\n\n“1.50” is the difference for a single pound. “15” subtracts the labeled costs ($45 - 30$), but those points are for different weights. “108” is the cost of 12 pounds of cashews, not the difference.',
        hint: 'The two labeled points are at different weights. Find each cost per pound first.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '1.50 dollars is the difference for 1 pound. The question asks about 12 pounds of each.',
          },
          1: {
            type: 'METHOD',
            why: 'You subtracted 30 from 45, but those costs are for 4 and 5 pounds. Compare unit prices instead.',
          },
          3: {
            type: 'MISREAD',
            why: '108 dollars is the total cost of 12 pounds of cashews. Subtract the cost of 12 pounds of almonds, 90 dollars.',
          },
        },
      },
      {
        id: 'q106',
        difficulty: 'HARD',
        stem: 'A 1,260-kilogram batch of concrete mix contains cement, sand, and gravel in the ratio $1 : 2.5 : 3.5$ by mass. A worker then adds 60 kilograms of gravel to the batch. In the new batch, what is the ratio of the mass of gravel to the combined mass of cement and sand?',
        choices: ['1:1', '23:6', '23:15', '23:21'],
        correct: 3,
        explanation:
          'The ratio has $1 + 2.5 + 3.5 = 7$ parts, so each part is $1{,}260 \\div 7 = 180$ kg.\n\nCement: 180 kg. Sand: $2.5 \\times 180 = 450$ kg. Gravel: $3.5 \\times 180 = 630$ kg.\n\nAfter adding 60 kg, gravel is 690 kg. Cement and sand together are $180 + 450 = 630$ kg.\n\nRatio: $690 : 630 = 23 : 21$ (divide both by 30).\n\n“1:1” is the ratio before the gravel was added. “23:6” compares gravel with cement only, and “23:15” compares gravel with sand only; the question asks for cement and sand combined.',
        hint: 'Turn the ratio into actual masses using the total of 1,260 kilograms, then make the change.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '1:1 is the ratio before the 60 kg of gravel was added (630 to 630). The gravel is now 690 kg.',
          },
          1: {
            type: 'MISREAD',
            why: '23:6 is 690 to 180, gravel compared with cement only. The question combines cement and sand.',
          },
          2: {
            type: 'MISREAD',
            why: '23:15 is 690 to 450, gravel compared with sand only. Add the 180 kg of cement to the sand.',
          },
        },
      },
      {
        id: 'q107',
        difficulty: 'HARD',
        stem: 'Printer A prints 18 pages per minute, and Printer B prints $\\frac{2}{3}$ as many pages per minute as Printer A. Both printers start a 1,500-page job at the same time. After 20 minutes, Printer A breaks down, and Printer B finishes the job alone. How many minutes in all does it take to print the job?',
        spr: { value: 95, display: '95' },
        explanation:
          'Printer B prints $\\frac{2}{3} \\times 18 = 12$ pages per minute. Together they print $18 + 12 = 30$ pages per minute.\n\nIn the first 20 minutes they print $30 \\times 20 = 600$ pages, leaving $1{,}500 - 600 = 900$ pages.\n\nPrinter B alone needs $900 \\div 12 = 75$ more minutes. Total time: $20 + 75 = 95$ minutes.\n\nStopping at 75 leaves out the first 20 minutes. Getting 50 assumes both printers work the entire time.',
        hint: 'Find how many pages are done in the first 20 minutes, then how long Printer B needs for the rest.',
        sprTraps: [
          {
            value: 75,
            type: 'MISREAD',
            why: '75 minutes is only the time Printer B works alone. Add the first 20 minutes when both were printing.',
          },
          {
            value: 50,
            type: 'TRAP',
            why: '50 minutes assumes both printers run the whole job at 30 pages per minute, but Printer A stops after 20 minutes.',
          },
          {
            value: 70,
            type: 'CALCULATION',
            why: 'You finished the last 900 pages at 18 pages per minute, but Printer A is the one that broke. Printer B prints 12 per minute.',
          },
        ],
      },
    ],
    percentages: [
      {
        id: 'q101',
        difficulty: 'EASY',
        stem: 'A school library has 2,400 books. Of these books, 15% are reference books. How many books in the library are NOT reference books?',
        choices: ['360', '2,040', '2,385', '2,760'],
        correct: 1,
        explanation:
          'If 15% are reference books, then $100\\% - 15\\% = 85\\%$ are not. So $0.85 \\times 2{,}400 = 2{,}040$ books are not reference books.\n\n“360” is the number of reference books ($0.15 \\times 2{,}400$), the opposite group. “2,385” subtracts 15 books instead of 15% of the books. “2,760” adds 15% instead of taking it away.',
        hint: 'What percent of the books are not reference books?',
        traps: {
          0: {
            type: 'MISREAD',
            why: '360 is the number of reference books. The question asks for the books that are NOT reference books.',
          },
          2: {
            type: 'CONCEPT',
            why: 'You subtracted 15 books. The 15 is a percent, so 15% of 2,400 is 360 books.',
          },
          3: {
            type: 'CALCULATION',
            why: 'You added 15% of 2,400 to 2,400. The reference books are part of the 2,400, so subtract.',
          },
        },
      },
      {
        id: 'q102',
        difficulty: 'EASY',
        stem: 'The bar graph shows the number of bicycles a shop sold in each quarter of a year. By what percent did the number of bicycles sold increase from the first quarter (Q1) to the second quarter (Q2)? (Disregard the % sign when entering your answer.)',
        figure: {
          file: 'percentages-q102.svg',
          alt: 'Bar graph titled Bicycles Sold by Quarter. Q1: 80 bicycles. Q2: 100. Q3: 120. Q4: 90. The vertical axis runs from 0 to 140 in steps of 20.',
        },
        spr: { value: 25, display: '25' },
        explanation:
          'Sales rose from 80 to 100, an increase of 20 bicycles.\n\nPercent increase $= \\frac{\\text{change}}{\\text{original}} \\times 100 = \\frac{20}{80} \\times 100 = 25$.\n\nDividing by the new value, $\\frac{20}{100}$, gives 20, which is the wrong base. Entering 20 for the raw change also mixes up bicycles with percent.',
        hint: 'Percent change compares the change with the starting amount.',
        sprTraps: [
          {
            value: 20,
            type: 'METHOD',
            why: 'You divided the change by 100, the new value, or entered the raw change. Percent increase divides by the starting value, 80.',
          },
          {
            value: 125,
            type: 'CONCEPT',
            why: '125% is Q2 as a percent of Q1. The increase is the part above 100%, which is 25%.',
          },
        ],
      },
      {
        id: 'q103',
        difficulty: 'MEDIUM',
        stem: 'A store raises the price of a 50-dollar pair of headphones by 20%. A customer then buys the headphones and pays an 8% sales tax on the new price. What is the total amount, in dollars, the customer pays?',
        choices: ['54.00', '60.00', '64.00', '64.80'],
        correct: 3,
        explanation:
          'After the 20% increase, the price is $50 \\times 1.20 = 60$ dollars. The 8% tax is applied to 60: $60 \\times 1.08 = 64.80$ dollars.\n\n“64.00” adds the percents to get 28% of 50, but the tax is 8% of the new price, not of 50. “60.00” leaves out the tax, and “54.00” leaves out the price increase.',
        hint: 'Apply the changes one at a time. The tax is a percent of the raised price.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '54.00 applies only the 8% tax to 50 dollars. The price was raised by 20% first.',
          },
          1: {
            type: 'MISREAD',
            why: '60.00 is the raised price before tax. The customer also pays 8% tax on top of it.',
          },
          2: {
            type: 'METHOD',
            why: 'You added 20% and 8% to get 28% of 50. The tax is 8% of 60 dollars, so multiply: $50 \\times 1.2 \\times 1.08$.',
          },
        },
      },
      {
        id: 'q104',
        difficulty: 'MEDIUM',
        stem: 'School A has 500 students and School B has 300 students. The segmented bar graph shows the percent of students at each school who usually get to school by bus, by car, or by walking. How many more students at School A than at School B usually ride the bus?',
        figure: {
          file: 'percentages-q104.svg',
          alt: 'Segmented bar graph. School A: Bus 40%, Car 35%, Walk 25%. School B: Bus 50%, Car 20%, Walk 30%. The horizontal axis shows percent from 0% to 100%.',
        },
        choices: ['10', '50', '150', '200'],
        correct: 1,
        explanation:
          'School A bus riders: $0.40 \\times 500 = 200$. School B bus riders: $0.50 \\times 300 = 150$.\n\nDifference: $200 - 150 = 50$ students.\n\n“10” subtracts the percents (50% and 40%), but the schools have different sizes, and School B has the larger percent but the smaller count. “200” and “150” are the bus riders at one school each.',
        hint: "Turn each percent into a number of students using that school's enrollment.",
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'You compared percents, 50 and 40. The schools have different sizes, so turn each percent into a count first.',
          },
          2: {
            type: 'MISREAD',
            why: "150 is the number of bus riders at School B. Subtract it from School A's 200 bus riders.",
          },
          3: {
            type: 'MISREAD',
            why: '200 is the number of bus riders at School A. The question asks how many more than School B.',
          },
        },
      },
      {
        id: 'q105',
        difficulty: 'MEDIUM',
        stem: 'The number $x$ is 150% of the number $y$, and $y$ is 40% of the positive number $z$. The number $x$ is what percent of $z$? (Disregard the % sign when entering your answer.)',
        spr: { value: 60, display: '60' },
        explanation:
          'Write each statement as an equation: $x = 1.5y$ and $y = 0.4z$.\n\nSubstitute: $x = 1.5(0.4z) = 0.6z$. So $x$ is 60% of $z$.\n\nAdding the percents gives 190, but percents of percents multiply. Dividing them gives 375, which compares the two percents rather than chaining them.',
        hint: 'Write $y$ in terms of $z$, then $x$ in terms of $y$.',
        sprTraps: [
          {
            value: 190,
            type: 'METHOD',
            why: 'You added 150 and 40. A percent of a percent multiplies: $1.5 \\times 0.4 = 0.6$.',
          },
          {
            value: 375,
            type: 'METHOD',
            why: 'You divided 150 by 40. Substitute instead: $x = 1.5y = 1.5(0.4z)$.',
          },
        ],
      },
      {
        id: 'q106',
        difficulty: 'HARD',
        stem: 'A store sets the regular price of a lamp by increasing the wholesale cost by 60%. During a sale, the store discounts the regular price by 25%. The sale price of the lamp is 54 dollars. What is the wholesale cost of the lamp, in dollars?',
        choices: ['40.00', '45.00', '72.00', '86.40'],
        correct: 1,
        explanation:
          'Let $w$ be the wholesale cost. Regular price: $1.60w$. Sale price: $0.75(1.60w) = 1.2w$.\n\nSo $1.2w = 54$ and $w = 45$ dollars.\n\nCheck: $45 \\times 1.6 = 72$ and $72 \\times 0.75 = 54$.\n\n“40.00” combines the changes as $+60\\% - 25\\% = +35\\%$ and solves $1.35w = 54$, but successive percents multiply. “72.00” is the regular price. “86.40” multiplies 54 by 1.6, which raises the sale price instead of undoing the changes.',
        hint: 'Write the sale price as a multiple of the wholesale cost, using one multiplier for each change.',
        traps: {
          0: {
            type: 'METHOD',
            why: 'You combined the changes as a 35% increase. Successive changes multiply: $1.6 \\times 0.75 = 1.2$, so $w = 54 \\div 1.2$.',
          },
          2: {
            type: 'MISREAD',
            why: '72 dollars is the regular price before the sale. The question asks for the wholesale cost, before the 60% markup.',
          },
          3: {
            type: 'METHOD',
            why: 'You marked up the sale price. To work backward, divide 54 by both multipliers, 0.75 and 1.6.',
          },
        },
      },
      {
        id: 'q107',
        difficulty: 'HARD',
        stem: 'In a school choir, 40% of the members are juniors. After 6 more juniors join the choir and no members leave, 50% of the members are juniors. How many members did the choir have before the 6 juniors joined?',
        spr: { value: 30, display: '30' },
        explanation:
          'Let $n$ be the original number of members. There were $0.4n$ juniors.\n\nAfter 6 juniors join: $0.4n + 6 = 0.5(n + 6)$.\n\nExpand: $0.4n + 6 = 0.5n + 3$, so $0.1n = 3$ and $n = 30$.\n\nCheck: 12 juniors out of 30 is 40%; then 18 juniors out of 36 is 50%.\n\n36 is the size of the choir after the new juniors join. 12 is the original number of juniors.',
        hint: 'The new juniors change both the number of juniors and the total number of members.',
        sprTraps: [
          {
            value: 36,
            type: 'MISREAD',
            why: '36 is the number of members after the 6 juniors join. The question asks for the number before.',
          },
          {
            value: 12,
            type: 'MISREAD',
            why: '12 is the number of juniors at the start. The question asks for all the members.',
          },
          {
            value: 60,
            type: 'METHOD',
            why: 'You solved $0.4n + 6 = 0.5n$, forgetting that the 6 new juniors also add to the total.',
          },
        ],
      },
    ],
    'one-variable-data': [
      {
        id: 'q101',
        difficulty: 'EASY',
        stem: 'The dot plot shows the number of books each of 15 students read over the summer. What is the median number of books read?',
        figure: {
          file: 'one-variable-data-q101.svg',
          alt: 'Dot plot of number of books read by 15 students. 0 books: 2 dots. 1 book: 5 dots. 2 books: 3 dots. 3 books: 2 dots. 4, 5, and 6 books: 1 dot each.',
        },
        spr: { value: 2, display: '2' },
        explanation:
          'With 15 values, the median is the 8th value in order.\n\nCount the dots from the left: 0 books covers values 1 and 2, 1 book covers values 3 through 7, and 2 books covers values 8 through 10. So the 8th value is 2.\n\nThe median is 2 books.\n\n1 is the mode, the tallest stack, not the middle value. 3 is the middle of the number line from 0 to 6, which ignores how many dots sit at each value.',
        hint: 'Count dots from the left until you reach the 8th one.',
        sprTraps: [
          {
            value: 1,
            type: 'CONCEPT',
            why: '1 book is the mode, the most common value. The median is the 8th of the 15 values in order.',
          },
          {
            value: 3,
            type: 'METHOD',
            why: '3 is the middle of the axis from 0 to 6. The median depends on the dots, so count to the 8th dot.',
          },
        ],
      },
      {
        id: 'q102',
        difficulty: 'EASY',
        stem: 'The histogram shows the commute times of the employees at a company. Each interval includes its left endpoint but not its right endpoint. How many employees have a commute time of at least 30 minutes?',
        figure: {
          file: 'one-variable-data-q102.svg',
          alt: 'Histogram of commute times in minutes. 0 to 10: 4 employees. 10 to 20: 9. 20 to 30: 12. 30 to 40: 7. 40 to 50: 3. Vertical axis from 0 to 14 in steps of 2.',
        },
        choices: ['3', '7', '10', '22'],
        correct: 2,
        explanation:
          'Commute times of at least 30 minutes fall in the intervals 30 to 40 (7 employees) and 40 to 50 (3 employees).\n\nTotal: $7 + 3 = 10$ employees.\n\n“7” counts only the 30 to 40 bar. “3” counts only the last bar. “22” also includes the 20 to 30 bar, but those commutes are less than 30 minutes.',
        hint: 'Which bars contain times of 30 minutes or more? Add their heights.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '3 counts only the 40 to 50 bar. Commutes from 30 to 40 minutes are also at least 30 minutes.',
          },
          1: {
            type: 'MISREAD',
            why: '7 counts only the 30 to 40 bar. Add the 3 employees in the 40 to 50 bar.',
          },
          3: {
            type: 'MISREAD',
            why: 'You included the 20 to 30 bar. Those 12 commutes are under 30 minutes, so leave them out.',
          },
        },
      },
      {
        id: 'q103',
        difficulty: 'MEDIUM',
        stem: 'The box plot summarizes the final exam scores of the students in a course. What is the interquartile range of the scores?',
        figure: {
          file: 'one-variable-data-q103.svg',
          alt: 'Box plot of exam scores on an axis from 40 to 100. Minimum 50, first quartile 65, median 75, third quartile 85, maximum 100.',
        },
        choices: ['10', '20', '25', '50'],
        correct: 1,
        explanation:
          'The interquartile range is the third quartile minus the first quartile, which is the width of the box: $85 - 65 = 20$.\n\n“50” is the range, maximum minus minimum ($100 - 50$). “10” measures only from the median to the third quartile, half of the box. “25” is the median minus the minimum.',
        hint: 'The interquartile range is the length of the box.',
        traps: {
          0: {
            type: 'METHOD',
            why: '10 is the distance from the median to the third quartile, only part of the box. Use $Q_3 - Q_1 = 85 - 65$.',
          },
          2: {
            type: 'METHOD',
            why: '25 is the median minus the minimum. The interquartile range is the length of the box, $85 - 65$.',
          },
          3: {
            type: 'CONCEPT',
            why: '50 is the range, from the minimum to the maximum. The interquartile range uses the quartiles: $85 - 65 = 20$.',
          },
        },
      },
      {
        id: 'q104',
        difficulty: 'MEDIUM',
        stem: 'The dot plots show the quiz scores of 13 students in Class A and 13 students in Class B. Which statement correctly compares the two data sets?',
        figure: {
          file: 'one-variable-data-q104.svg',
          alt: 'Two dot plots of quiz scores. Class A: 5 (1), 6 (3), 7 (5), 8 (3), 9 (1). Class B: 3 (2), 4 (1), 5 (1), 6 (1), 7 (3), 8 (1), 9 (1), 10 (1), 11 (2). Counts in parentheses.',
        },
        choices: [
          'The means are equal, and the standard deviation of Class B is greater.',
          'The means are equal, and the standard deviation of Class A is greater.',
          'The mean of Class B is greater, and the standard deviation of Class B is greater.',
          'The means are equal, and the standard deviations are equal.',
        ],
        correct: 0,
        explanation:
          "**Means.** Class A: $5 + 18 + 35 + 24 + 9 = 91$, and $91 \\div 13 = 7$. Class B: $6 + 4 + 5 + 6 + 21 + 8 + 9 + 10 + 22 = 91$, and $91 \\div 13 = 7$. The means are equal. (Both plots are also balanced around 7.)\n\n**Spread.** Class A's scores are all within 2 points of 7, and most are within 1. Class B's scores reach 4 points away from 7 on both sides. Class B is more spread out, so its standard deviation is greater.\n\nThe statement that Class A has the greater standard deviation may come from its tall stack at 7, but a tall stack at the center means **less** spread. Class B's top score of 11 does not raise its mean, because its low scores of 3 balance it.",
        hint: 'Find the balance point of each plot, then ask which plot has more dots far from it.',
        traps: {
          1: {
            type: 'CONCEPT',
            why: "The tall stack at 7 means Class A's scores bunch near the mean. That is less spread, so a smaller standard deviation.",
          },
          2: {
            type: 'TRAP',
            why: 'Class B has higher top scores, but its low scores balance them. Both totals are 91, so both means are 7.',
          },
          3: {
            type: 'CONCEPT',
            why: "Equal means do not imply equal spread. Class B's scores sit much farther from 7 than Class A's do.",
          },
        },
      },
      {
        id: 'q105',
        difficulty: 'MEDIUM',
        stem: 'The bar graph shows how many siblings each of 20 students in a class has. What is the mean number of siblings for these students?',
        figure: {
          file: 'one-variable-data-q105.svg',
          alt: 'Bar graph of number of students by number of siblings. 0 siblings: 5 students. 1 sibling: 8 students. 2 siblings: 4 students. 3 siblings: 3 students. Vertical axis from 0 to 10 in steps of 2.',
        },
        spr: { value: 1.25, tolerance: 0.001, display: '1.25 (or 5/4)' },
        explanation:
          'Multiply each number of siblings by its number of students and add:\n$$0(5) + 1(8) + 2(4) + 3(3) = 0 + 8 + 8 + 9 = 25$$\n\nDivide by the 20 students: $\\frac{25}{20} = 1.25$.\n\nAveraging the values 0, 1, 2, and 3 gives 1.5, which ignores how many students have each value. Averaging the bar heights gives 5, which is the mean number of students per bar, not siblings per student.',
        hint: 'Each bar tells you how many times its value appears. Find the total number of siblings.',
        sprTraps: [
          {
            value: 1.5,
            type: 'METHOD',
            why: 'You averaged 0, 1, 2, and 3 as if each appeared once. Weight each value by its bar height.',
          },
          {
            value: 5,
            type: 'MISREAD',
            why: '5 is the mean bar height, students per category. The question asks for the mean number of siblings per student.',
          },
          {
            value: 1,
            type: 'CONCEPT',
            why: '1 is the median and the mode. The mean uses every value: total siblings 25 divided by 20 students.',
          },
        ],
      },
      {
        id: 'q106',
        difficulty: 'HARD',
        passage: 'Data set: 3, 41, 44, 45, 47, 48, 50, 52, 53, 55, 58',
        stem: 'The data set shown has 11 values. If the value 3 is removed from the data set, which statement best describes how the mean and the median change?',
        choices: [
          'The median increases by more than the mean increases.',
          'The mean increases, and the median does not change.',
          'Both the mean and the median increase by the same amount.',
          'The mean increases by more than the median increases.',
        ],
        correct: 3,
        explanation:
          '**Median.** With 11 values, the median is the 6th value, 48. With 10 values, it is the mean of the 5th and 6th values of the new list, $\\frac{48 + 50}{2} = 49$. The median increases by 1.\n\n**Mean.** The original sum is 496, so the mean is $\\frac{496}{11} \\approx 45.1$. The new sum is 493, so the new mean is $\\frac{493}{10} = 49.3$. The mean increases by about 4.2.\n\nThe mean increases by more. An extreme value pulls the mean much more than the median, so removing it moves the mean more.\n\n“The mean increases, and the median does not change” overlooks that the list now has an even count; the median becomes the average of two middle values. The other two statements misjudge how strongly the outlier affected each measure.',
        hint: 'An outlier pulls the mean much more than the median. Still, check whether the middle position shifts when the count changes from 11 to 10.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The median uses only middle positions, so it barely moves (48 to 49). The mean was dragged down by 3 and rises about 4.2.',
          },
          1: {
            type: 'TRAP',
            why: 'With 10 values the median averages the 5th and 6th values, 48 and 50, so it rises from 48 to 49.',
          },
          2: {
            type: 'CALCULATION',
            why: 'The mean rises from about 45.1 to 49.3, but the median rises only from 48 to 49. The changes are not equal.',
          },
        },
      },
      {
        id: 'q107',
        difficulty: 'HARD',
        stem: 'Class A has 24 students, and their mean score on a test was 78. The mean score of the students in Class B on the same test was 85. The mean score of all the students in both classes combined was 82. How many students are in Class B?',
        spr: { value: 32, display: '32' },
        explanation:
          'Let $b$ be the number of students in Class B. Total points: $24(78) + 85b = 82(24 + b)$.\n\nSo $1{,}872 + 85b = 1{,}968 + 82b$, which gives $3b = 96$ and $b = 32$.\n\nAnother way: Class A is 4 points below the combined mean and Class B is 3 points above it, so the class sizes are in the ratio $3 : 4$. Then $b = 24 \\times \\frac{4}{3} = 32$.\n\n24 assumes the classes are the same size, but then the combined mean would be 81.5, halfway between. 18 uses the ratio upside down; the combined mean sits closer to the bigger class.',
        hint: 'Write the total points of both classes two ways: as a sum of the class totals and as the combined mean times the number of students.',
        sprTraps: [
          {
            value: 24,
            type: 'TRAP',
            why: 'Equal class sizes would put the combined mean at 81.5, halfway between 78 and 85. It is 82, closer to Class B.',
          },
          {
            value: 18,
            type: 'METHOD',
            why: 'You used the ratio upside down. The combined mean is closer to 85, so Class B must be the larger class.',
          },
        ],
      },
    ],
    'two-variable-data': [
      {
        id: 'q101',
        difficulty: 'EASY',
        stem: 'The scatterplot shows the weekly practice time and the average points scored per game for 10 basketball players, along with a line of best fit. Based on the line of best fit, how many points per game would a player who practices 5 hours per week be predicted to score?',
        figure: {
          file: 'two-variable-data-q101.svg',
          alt: 'Scatterplot of points scored per game versus practice time from 0 to 10 hours per week. The line of best fit passes through (0, 10), (5, 25), and (10, 40). Ten points lie close to the line.',
        },
        choices: ['10', '15', '25', '40'],
        correct: 2,
        explanation:
          'Find 5 on the horizontal axis, go up to the line of best fit, and read across: the line is at 25 points.\n\nYou can also find the equation. The line passes through $(0, 10)$ and $(10, 40)$, so its slope is $\\frac{30}{10} = 3$ and its equation is $y = 3x + 10$. At $x = 5$: $3(5) + 10 = 25$.\n\n“10” is the $y$-intercept, the prediction for 0 hours. “15” is $3 \\times 5$, which leaves out the intercept. “40” is the prediction for 10 hours.',
        hint: 'Go up from 5 on the horizontal axis to the line, not to a nearby data point.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '10 is where the line meets the vertical axis, the prediction for 0 hours. Read the line at 5 hours.',
          },
          1: {
            type: 'CALCULATION',
            why: 'You multiplied the slope by 5 but left out the starting value of 10. The line predicts $3(5) + 10 = 25$.',
          },
          3: {
            type: 'MISREAD',
            why: "40 is the line's value at 10 hours. The question asks about 5 hours.",
          },
        },
      },
      {
        id: 'q102',
        difficulty: 'EASY',
        stem: 'The scatterplot shows the amount of fertilizer given to 10 plants and the growth of each plant over one month, along with a line of best fit. For how many of the plants is the actual growth greater than the growth predicted by the line of best fit?',
        figure: {
          file: 'two-variable-data-q102.svg',
          alt: 'Scatterplot with line of best fit y = 0.5x + 2. Points: (1, 4), (2, 2), (3, 5.5), (4, 2.5), (5, 5.9), (6, 6), (7, 6.7), (8, 4.5), (9, 8.3), (10, 6). Six points lie above the line and four lie below it.',
        },
        choices: ['4', '5', '6', '10'],
        correct: 2,
        explanation:
          "A plant's actual growth is greater than predicted when its point lies **above** the line of best fit.\n\nThe points at 1, 3, 5, 6, 7, and 9 grams lie above the line, and the points at 2, 4, 8, and 10 grams lie below it. So 6 plants grew more than predicted.\n\n“4” counts the points below the line. “5” assumes the line splits the points evenly, which a line of best fit does not have to do. “10” counts every plant.",
        hint: 'A point above the line means the actual value is larger than the predicted value.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '4 is the number of points below the line, where actual growth is less than predicted.',
          },
          1: {
            type: 'TRAP',
            why: 'A line of best fit need not have half the points above it. Count the points above the line directly.',
          },
          3: {
            type: 'MISREAD',
            why: '10 is the number of plants in all. Only the points above the line grew more than predicted.',
          },
        },
      },
      {
        id: 'q103',
        difficulty: 'MEDIUM',
        stem: 'The scatterplot shows the ticket price and the number of tickets sold for 10 concerts at a theater, along with a line of best fit. Which equation best represents the line of best fit, where $y$ is the number of tickets sold, in hundreds, and $x$ is the ticket price, in dollars?',
        figure: {
          file: 'two-variable-data-q103.svg',
          alt: 'Scatterplot of tickets sold, in hundreds, versus ticket price from 0 to 20 dollars, showing a negative association. The line of best fit starts at (0, 60) and passes through (20, 10).',
        },
        choices: ['$y = -2.5x + 60$', '$y = 2.5x + 60$', '$y = -0.4x + 60$', '$y = -2.5x + 10$'],
        correct: 0,
        explanation:
          "The line crosses the vertical axis at 60, so the $y$-intercept is 60.\n\nThe line falls from 60 at $x = 0$ to 10 at $x = 20$, so the slope is $\\frac{10 - 60}{20 - 0} = \\frac{-50}{20} = -2.5$.\n\nThe equation is $y = -2.5x + 60$.\n\n“$y = 2.5x + 60$” has a positive slope, but the line falls. “$y = -0.4x + 60$” uses run over rise. “$y = -2.5x + 10$” uses the line's value at $x = 20$ as the intercept.",
        hint: 'Read the intercept where the line meets the vertical axis. For the slope, divide the change in $y$ by the change in $x$.',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'The line goes down from left to right, so its slope must be negative.',
          },
          2: {
            type: 'METHOD',
            why: 'You divided the change in $x$ by the change in $y$. Slope is rise over run: $\\frac{-50}{20} = -2.5$.',
          },
          3: {
            type: 'MISREAD',
            why: "10 is the line's value at $x = 20$. The $y$-intercept is the value at $x = 0$, which is 60.",
          },
        },
      },
      {
        id: 'q104',
        difficulty: 'MEDIUM',
        stem: 'The scatterplot shows the ages and heights of 10 pine trees, along with a line of best fit. The line passes through the labeled points. What is the slope of the line of best fit?',
        figure: {
          file: 'two-variable-data-q104.svg',
          alt: 'Scatterplot of height in meters versus age in years from 0 to 20. The line of best fit passes through the labeled points (0, 2) and (20, 10). Ten data points lie close to the line.',
        },
        spr: { value: 0.4, tolerance: 0.001, display: '0.4 (or 2/5)' },
        explanation:
          "Use the labeled points $(0, 2)$ and $(20, 10)$:\n$$\\text{slope} = \\frac{10 - 2}{20 - 0} = \\frac{8}{20} = 0.4$$\n\nIn context, the line predicts that each additional year of age adds 0.4 meter of height.\n\n2.5 is the change in $x$ divided by the change in $y$. 2 is the $y$-intercept, and 0.5 divides 10 by 20, which ignores the line's starting value of 2.",
        hint: 'Slope is the change in height divided by the change in age between the two labeled points.',
        sprTraps: [
          {
            value: 2.5,
            type: 'METHOD',
            why: 'You divided the change in age by the change in height. Slope is rise over run: $\\frac{8}{20}$.',
          },
          {
            value: 0.5,
            type: 'CALCULATION',
            why: 'You divided 10 by 20, which assumes the line starts at 0. It starts at 2, so the rise is $10 - 2 = 8$.',
          },
          {
            value: 2,
            type: 'MISREAD',
            why: '2 is the $y$-intercept, the predicted height at age 0. The slope is the rate of change.',
          },
        ],
      },
      {
        id: 'q105',
        difficulty: 'MEDIUM',
        stem: 'The number of members of an online gardening forum is modeled by $M = 250(1.06)^t$, where $t$ is the number of months since the forum started. Which statement is the best interpretation of 1.06 in this context?',
        choices: [
          'The number of members increases by 1.06 each month.',
          'The number of members increases by 1.06% each month.',
          'The forum had 1.06 members when it started.',
          'The number of members increases by 6% each month.',
        ],
        correct: 3,
        explanation:
          'In an exponential model $M = a(b)^t$, the base $b$ is the growth factor for each unit of $t$. Here each month the number of members is multiplied by 1.06.\n\nMultiplying by $1.06 = 1 + 0.06$ means adding 6% of the current amount, so the number of members increases by 6% each month.\n\n“Increases by 1.06 each month” describes adding a constant amount, which is linear growth. “Increases by 1.06% each month” misreads the growth factor as the percent. The starting number of members is 250, the value when $t = 0$.',
        hint: 'What happens to $M$ each time $t$ goes up by 1? Write the base as $1 + r$.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Adding 1.06 each month would be linear growth. In this model, the number is multiplied by 1.06 each month.',
          },
          1: {
            type: 'CONCEPT',
            why: 'The growth factor 1.06 equals $1 + 0.06$, so the rate is 0.06, or 6%, not 1.06%.',
          },
          2: {
            type: 'MISREAD',
            why: 'The starting value is the coefficient, 250, found by setting $t = 0$. The base 1.06 is the monthly growth factor.',
          },
        },
      },
      {
        id: 'q106',
        difficulty: 'HARD',
        passage:
          'The table shows the number of fish, rounded to the nearest whole number, in a pond $t$ years after a study began.\n| $t$ (years) | Number of fish |\n| 0 | 800 |\n| 2 | 648 |\n| 4 | 525 |\n| 6 | 425 |',
        stem: 'Which equation best models the number of fish, $y$, in the pond $t$ years after the study began?',
        choices: ['$y = 800(0.9)^t$', '$y = 800 - 76t$', '$y = 800(0.81)^t$', '$y = 648(0.9)^t$'],
        correct: 0,
        explanation:
          'Check differences and ratios over each 2-year step. Differences: $-152$, $-123$, $-100$. They are not constant, so the model is not linear. Ratios: $\\frac{648}{800} = 0.81$, $\\frac{525}{648} \\approx 0.81$, $\\frac{425}{525} \\approx 0.81$. The number of fish is multiplied by about 0.81 every **2** years, so the model is exponential.\n\nThe yearly factor $b$ satisfies $b^2 = 0.81$, so $b = 0.9$. With a starting value of 800, $y = 800(0.9)^t$. Check: $800(0.9)^4 = 524.88 \\approx 525$.\n\n“$y = 800(0.81)^t$” uses the 2-year factor as a yearly factor; it predicts about 344 fish at $t = 4$. “$y = 800 - 76t$” fits the first two rows but predicts 496 at $t = 4$. “$y = 648(0.9)^t$” uses the value at $t = 2$ as the starting value.',
        hint: 'The $t$-values go up by 2. Find the factor for each 2-year step, then think about the factor for 1 year.',
        traps: {
          1: {
            type: 'TRAP',
            why: 'This line matches the first two rows, but at $t = 4$ it gives 496, not 525. The drops shrink each step, so the model is not linear.',
          },
          2: {
            type: 'METHOD',
            why: '0.81 is the factor for each 2-year step. The yearly factor is the number whose square is 0.81, which is 0.9.',
          },
          3: {
            type: 'MISREAD',
            why: '648 is the number of fish at $t = 2$. The starting value, at $t = 0$, is 800.',
          },
        },
      },
      {
        id: 'q107',
        difficulty: 'HARD',
        stem: 'A line of best fit for a data set predicts a $y$-value of 30 when $x = 4$ and a $y$-value of 18 when $x = 10$. One data point in the set is $(7, 27)$. What is the residual for this data point? (A residual is the actual $y$-value minus the $y$-value predicted by the line of best fit.)',
        spr: { value: 3, display: '3' },
        explanation:
          'Slope of the line: $\\frac{18 - 30}{10 - 4} = \\frac{-12}{6} = -2$.\n\nAt $x = 7$, three units to the right of $x = 4$, the line predicts $30 + 3(-2) = 24$. (The full equation is $y = -2x + 38$.)\n\nResidual: actual minus predicted $= 27 - 24 = 3$.\n\n$-3$ subtracts in the wrong order. 24 is the predicted value, not the residual.',
        hint: "Find the line's predicted value at $x = 7$ first. Since 7 is halfway between 4 and 10, you can also use the midpoint.",
        sprTraps: [
          {
            value: -3,
            type: 'CALCULATION',
            why: 'You subtracted actual from predicted. The residual is actual minus predicted: $27 - 24 = 3$.',
          },
          {
            value: 24,
            type: 'MISREAD',
            why: '24 is the predicted value at $x = 7$. The residual is the actual value minus this prediction.',
          },
        ],
      },
    ],
    probability: [
      {
        id: 'q101',
        difficulty: 'EASY',
        passage:
          'The table shows the lunch choices of 160 students in grades 10 and 11.\n| | Hot lunch | Salad | Packed lunch | Total |\n| Grade 10 | 34 | 18 | 28 | 80 |\n| Grade 11 | 26 | 22 | 32 | 80 |\n| Total | 60 | 40 | 60 | 160 |',
        stem: 'If one of these students is selected at random, what is the probability that the student is in grade 10 and chose a salad?',
        choices: ['$\\frac{9}{80}$', '$\\frac{9}{40}$', '$\\frac{1}{4}$', '$\\frac{9}{20}$'],
        correct: 0,
        explanation:
          'The student is chosen from all 160 students. The number who are in grade 10 **and** chose a salad is 18.\n\nProbability: $\\frac{18}{160} = \\frac{9}{80}$.\n\n“$\\frac{9}{40}$” is $\\frac{18}{80}$, the probability among grade 10 students only. “$\\frac{9}{20}$” is $\\frac{18}{40}$, the probability among salad eaters only. “$\\frac{1}{4}$” is $\\frac{40}{160}$, the probability of choosing a salad in either grade.',
        hint: 'No condition limits the group here, so the denominator is everyone in the table.',
        traps: {
          1: {
            type: 'MISREAD',
            why: '$\\frac{18}{80}$ uses only the grade 10 students as the group. The student is chosen from all 160.',
          },
          2: {
            type: 'MISREAD',
            why: '$\\frac{40}{160}$ counts every salad, in both grades. The student must also be in grade 10.',
          },
          3: {
            type: 'MISREAD',
            why: '$\\frac{18}{40}$ uses only the salad eaters as the group. The student is chosen from all 160 students.',
          },
        },
      },
      {
        id: 'q102',
        difficulty: 'EASY',
        stem: 'The bar graph shows the colors of the 60 cars in a parking lot. If one of these cars is selected at random, what is the probability that it is red?',
        figure: {
          file: 'probability-q102.svg',
          alt: 'Bar graph titled Colors of Cars in a Parking Lot. Red: 15 cars. Blue: 12. White: 21. Black: 9. Silver: 3. Vertical axis from 0 to 24 in steps of 3.',
        },
        spr: { value: 0.25, tolerance: 0.001, display: '0.25 (or 1/4)' },
        explanation:
          'There are 15 red cars out of 60 cars: $\\frac{15}{60} = \\frac{1}{4} = 0.25$.\n\nComparing red cars with cars that are not red gives $\\frac{15}{45} \\approx 0.333$, which is a ratio of two groups, not a probability. Entering 15 gives a count, not a probability.',
        hint: 'Probability = number of red cars divided by the number of cars in all.',
        sprTraps: [
          {
            value: 0.3333,
            type: 'METHOD',
            why: 'You divided by the 45 cars that are not red. A probability divides by all 60 cars.',
          },
          {
            value: 15,
            type: 'MISREAD',
            why: '15 is the number of red cars. Divide by the total, 60, to get a probability.',
          },
        ],
      },
      {
        id: 'q103',
        difficulty: 'MEDIUM',
        passage:
          'A gym surveyed 250 members about how often they exercise. The results are shown in the table.\n| | Daily | Weekly | Rarely | Total |\n| Ages 18 to 34 | 30 | 45 | 25 | 100 |\n| Ages 35 and older | 36 | 54 | 60 | 150 |\n| Total | 66 | 99 | 85 | 250 |',
        stem: 'If a surveyed member who exercises rarely is selected at random, which of the following is closest to the probability that the member is 35 or older?',
        choices: ['0.24', '0.40', '0.60', '0.71'],
        correct: 3,
        explanation:
          'The member is chosen from those who exercise rarely, so the group is the 85 members in the "Rarely" column. Of these, 60 are 35 or older.\n\nProbability: $\\frac{60}{85} \\approx 0.706$, which is closest to 0.71.\n\n“0.40” is $\\frac{60}{150}$, the probability that a member 35 or older exercises rarely; the condition is reversed. “0.24” is $\\frac{60}{250}$, which uses all members. “0.60” is $\\frac{150}{250}$, the share of all members who are 35 or older.',
        hint: 'The phrase "who exercises rarely" tells you which column is the whole group.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '$\\frac{60}{250}$ uses all members as the group. The member is chosen only from the 85 who exercise rarely.',
          },
          1: {
            type: 'CONCEPT',
            why: '$\\frac{60}{150}$ reverses the condition: it is the chance a member 35 or older exercises rarely. Use the Rarely column total.',
          },
          2: {
            type: 'MISREAD',
            why: '$\\frac{150}{250}$ is the share of all members who are 35 or older. The question limits the group to rare exercisers.',
          },
        },
      },
      {
        id: 'q104',
        difficulty: 'MEDIUM',
        stem: 'A spinner is divided into 5 equal sections numbered 1, 2, 3, 4, and 5. The spinner is spun twice, and the results of the spins are independent. What is the probability that both spins land on an even number?',
        choices: ['$\\frac{4}{25}$', '$\\frac{1}{5}$', '$\\frac{2}{5}$', '$\\frac{4}{5}$'],
        correct: 0,
        explanation:
          'Two of the 5 sections (2 and 4) are even, so each spin lands on an even number with probability $\\frac{2}{5}$.\n\nFor independent events, multiply: $\\frac{2}{5} \\times \\frac{2}{5} = \\frac{4}{25}$.\n\n“$\\frac{2}{5}$” is the probability for just one spin. “$\\frac{4}{5}$” adds the two probabilities, but "both" requires multiplying. “$\\frac{1}{5}$” counts 2 even sections out of 10 total sections over two spins, which is not how combined outcomes are counted; there are $5 \\times 5 = 25$ equally likely pairs.',
        hint: 'Find the probability for one spin, then use the rule for two independent events that must both happen.',
        traps: {
          1: {
            type: 'METHOD',
            why: 'Two spins give $5 \\times 5 = 25$ equally likely pairs, not 10 outcomes. Of those pairs, $2 \\times 2 = 4$ are both even.',
          },
          2: {
            type: 'MISREAD',
            why: '$\\frac{2}{5}$ is the chance for a single spin. Both spins must be even, so multiply $\\frac{2}{5} \\times \\frac{2}{5}$.',
          },
          3: {
            type: 'METHOD',
            why: 'You added the probabilities. For two independent events that must both happen, multiply them.',
          },
        },
      },
      {
        id: 'q105',
        difficulty: 'MEDIUM',
        stem: 'In an arcade game, the probability of winning a prize on any play is 0.08. Based on this probability, in 750 plays of the game, how many plays would be expected NOT to win a prize?',
        spr: { value: 690, display: '690' },
        explanation:
          'The probability of not winning is $1 - 0.08 = 0.92$.\n\nExpected number of plays without a prize: $0.92 \\times 750 = 690$.\n\n60 is the expected number of plays that DO win a prize ($0.08 \\times 750$). 742 subtracts 8 plays instead of 8% of the plays.',
        hint: 'Find the probability of the event the question asks about, then multiply by the number of plays.',
        sprTraps: [
          {
            value: 60,
            type: 'MISREAD',
            why: '60 is the expected number of winning plays. The question asks for plays that do NOT win: $750 - 60$.',
          },
          {
            value: 742,
            type: 'CONCEPT',
            why: 'You subtracted 8 plays. The probability 0.08 means 8% of the plays, which is 60 plays.',
          },
        ],
      },
      {
        id: 'q106',
        difficulty: 'HARD',
        stem: 'At a factory, 3% of the items produced are defective. A scanner flags 95% of the defective items and also flags 4% of the items that are not defective. If an item flagged by the scanner is selected at random, which of the following is closest to the probability that the item is defective?',
        choices: ['0.03', '0.07', '0.42', '0.95'],
        correct: 2,
        explanation:
          'Imagine 10,000 items. Defective: 300. Not defective: 9,700.\n\nFlagged and defective: $0.95 \\times 300 = 285$. Flagged but not defective: $0.04 \\times 9{,}700 = 388$.\n\nTotal flagged: $285 + 388 = 673$. Probability a flagged item is defective: $\\frac{285}{673} \\approx 0.42$.\n\n“0.95” is the probability that a defective item is flagged, which reverses the condition. “0.07” is the probability that any item is flagged ($\\frac{673}{10{,}000}$). “0.03” is the defect rate for all items, which ignores the information that the item was flagged.',
        hint: 'Pick a convenient total, such as 10,000 items, and count how many flagged items there are of each kind.',
        traps: {
          0: {
            type: 'TRAP',
            why: '0.03 is the defect rate for all items. Being flagged makes a defect much more likely, so restrict the group to flagged items.',
          },
          1: {
            type: 'MISREAD',
            why: 'About 0.07 is the chance that any item gets flagged. You need the share of flagged items that are defective: $\\frac{285}{673}$.',
          },
          3: {
            type: 'CONCEPT',
            why: '0.95 is the chance a defective item is flagged. The question reverses the condition: of flagged items, how many are defective?',
          },
        },
      },
      {
        id: 'q107',
        difficulty: 'HARD',
        stem: 'A bag contains 10 marbles, and each marble is either red or blue. Two marbles are drawn at random, one after the other, without replacement. The probability that both marbles are red is $\\frac{2}{15}$. How many red marbles are in the bag?',
        spr: { value: 4, display: '4' },
        explanation:
          'If there are $r$ red marbles, the probability that both draws are red is $\\frac{r}{10} \\times \\frac{r - 1}{9} = \\frac{r(r - 1)}{90}$.\n\nSet this equal to $\\frac{2}{15}$: $r(r - 1) = 90 \\times \\frac{2}{15} = 12$. Since $4 \\times 3 = 12$, $r = 4$.\n\nCheck: $\\frac{4}{10} \\times \\frac{3}{9} = \\frac{12}{90} = \\frac{2}{15}$.\n\n6 is the number of blue marbles. Treating the draws as if the first marble were put back leads to $\\frac{r^2}{100} = \\frac{2}{15}$, which has no whole-number solution.',
        hint: 'After one red marble is drawn, how many red marbles and how many marbles in all are left?',
        sprTraps: [
          {
            value: 6,
            type: 'MISREAD',
            why: '6 is the number of blue marbles. The question asks for the red ones: $r(r - 1) = 12$ gives $r = 4$.',
          },
          {
            value: 3,
            type: 'CALCULATION',
            why: '3 is the number of red marbles left after the first draw. Solve $r(r - 1) = 12$ for the starting number, $r = 4$.',
          },
        ],
      },
    ],
    'inference-margin-of-error': [
      {
        id: 'q101',
        difficulty: 'EASY',
        stem: 'A researcher selected a random sample of 120 teenagers in a city and recorded how many hours each spent on a phone on a school day. The sample mean was 3.2 hours, with an associated margin of error of 0.4 hour. Which of the following is the most plausible range for the mean number of hours spent on a phone on a school day by all teenagers in the city?',
        choices: [
          'From 3.2 hours to 3.6 hours',
          'From 2.8 hours to 3.6 hours',
          'From 3.0 hours to 3.4 hours',
          'From 2.4 hours to 4.0 hours',
        ],
        correct: 1,
        explanation:
          'A plausible range is the estimate plus or minus the margin of error: $3.2 - 0.4 = 2.8$ and $3.2 + 0.4 = 3.6$. So the population mean plausibly lies from 2.8 to 3.6 hours.\n\n“From 3.2 hours to 3.6 hours” adds the margin of error but does not subtract it. “From 3.0 hours to 3.4 hours” uses half the margin of error on each side. “From 2.4 hours to 4.0 hours” uses twice the margin of error on each side.',
        hint: 'Go the margin of error below the sample mean and the margin of error above it.',
        traps: {
          0: {
            type: 'METHOD',
            why: 'The margin of error goes both ways. The interval runs from $3.2 - 0.4$ to $3.2 + 0.4$.',
          },
          2: {
            type: 'CALCULATION',
            why: 'You split 0.4 between the two sides. The full margin of error, 0.4, goes on each side of 3.2.',
          },
          3: {
            type: 'CALCULATION',
            why: 'You doubled the margin of error. Go 0.4 below and 0.4 above the sample mean of 3.2.',
          },
        },
      },
      {
        id: 'q102',
        difficulty: 'EASY',
        stem: 'A town has 12,000 households. In a random sample of 250 of these households, 40 have solar panels. Based on the sample, what is the best estimate of the number of households in the town that have solar panels?',
        spr: { value: 1920, display: '1920' },
        explanation:
          'The sample proportion is $\\frac{40}{250} = 0.16$, or 16%.\n\nApply it to the whole town: $0.16 \\times 12{,}000 = 1{,}920$ households.\n\n40 is the count in the sample only. 4,800 treats 40 as a percent, but 40 is a number of households out of 250.',
        hint: 'Find the fraction of the sample with solar panels, then apply that fraction to all 12,000 households.',
        sprTraps: [
          {
            value: 40,
            type: 'MISREAD',
            why: '40 is the count in the sample. Scale it up to the town: $\\frac{40}{250} \\times 12{,}000$.',
          },
          {
            value: 4800,
            type: 'CONCEPT',
            why: 'You used 40% of the town. 40 is a count out of 250 households, which is 16%, not 40%.',
          },
        ],
      },
      {
        id: 'q103',
        difficulty: 'MEDIUM',
        stem: 'A city surveyed a random sample of its residents about three proposals for a new park. The bar graph shows the percent of the sample who support each proposal. Each percent has an associated margin of error of 4 percentage points, shown by the error bars. Which conclusion is best supported by the data?',
        figure: {
          file: 'inference-margin-of-error-q103.svg',
          alt: 'Bar graph titled Support for Three Park Proposals. Proposal A: 46%. Proposal B: 52%. Proposal C: 38%. Each bar has an error bar extending 4 percentage points above and below its value.',
        },
        choices: [
          'A greater percent of all residents support Proposal B than support Proposal A.',
          'A majority of all residents support Proposal B.',
          'A greater percent of all residents support Proposal B than support Proposal C.',
          'Exactly 52% of all residents support Proposal B.',
        ],
        correct: 2,
        explanation:
          "Build each plausible range: A is 42% to 50%, B is 48% to 56%, and C is 34% to 42%.\n\nB's lowest plausible value, 48%, is greater than C's highest plausible value, 42%. The ranges do not overlap, so the data support the conclusion that more residents support B than C.\n\nThe ranges for A and B overlap (48% to 50% is in both), so the data do not show that B is ahead of A. B's range includes values below 50%, so a majority is not established. And a sample estimate never shows an exact population value.",
        hint: 'Write the plausible range for each proposal. A difference is supported only when two ranges do not overlap.',
        traps: {
          0: {
            type: 'TRAP',
            why: "A's range (42% to 50%) overlaps B's (48% to 56%). The true support for A could be higher than for B.",
          },
          1: {
            type: 'TRAP',
            why: "B's plausible range starts at 48%, below 50%. The data do not establish a majority.",
          },
          3: {
            type: 'CONCEPT',
            why: '52% is the sample estimate. With a margin of error of 4 points, the population value is only plausibly between 48% and 56%.',
          },
        },
      },
      {
        id: 'q104',
        difficulty: 'MEDIUM',
        stem: "Two researchers used the same method to estimate the mean number of hours that adults in a county volunteer each month. Researcher 1 used a random sample of 200 adults, and the estimate had a margin of error of 6.9 hours. Researcher 2 used a random sample of 800 adults from the same county. Which of the following is most likely the margin of error for Researcher 2's estimate?",
        choices: ['3.5 hours', '6.9 hours', '10.4 hours', '13.8 hours'],
        correct: 0,
        explanation:
          'With the same method and population, a larger random sample gives a more precise estimate, so the margin of error gets smaller. Of the choices, only 3.5 hours is less than 6.9 hours.\n\n(In fact, the margin of error shrinks with the square root of the sample size. A sample 4 times as large has about $\\frac{1}{\\sqrt{4}} = \\frac{1}{2}$ the margin of error, and $\\frac{6.9}{2} \\approx 3.5$.)\n\n“6.9 hours” assumes the sample size does not matter. “10.4 hours” and “13.8 hours” assume a larger sample makes the estimate less precise.',
        hint: 'Does a larger random sample make an estimate more precise or less precise?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'Sample size matters. A random sample 4 times as large gives a more precise estimate, so a smaller margin of error.',
          },
          2: {
            type: 'CONCEPT',
            why: 'A larger sample gives more information, so the margin of error goes down, not up.',
          },
          3: {
            type: 'CONCEPT',
            why: 'You doubled the margin of error, but larger samples shrink it. Four times the sample roughly halves it.',
          },
        },
      },
      {
        id: 'q105',
        difficulty: 'MEDIUM',
        stem: 'A school district has 8,500 students. In a random sample of students from the district, 22% said they would join a new coding club. The margin of error for this estimate is 3 percentage points. Based on these results, what is the least plausible number of students in the district who would join the club?',
        spr: { value: 1615, display: '1615' },
        explanation:
          'The plausible range for the percent is $22\\% - 3\\% = 19\\%$ to $22\\% + 3\\% = 25\\%$.\n\nThe least plausible number is $0.19 \\times 8{,}500 = 1{,}615$ students.\n\n1,870 uses the estimate, 22%, which is the most likely value but not the least plausible one. 2,125 uses 25%, the greatest plausible percent.',
        hint: 'Subtract the margin of error from the percent first, then apply it to 8,500.',
        sprTraps: [
          {
            value: 1870,
            type: 'MISREAD',
            why: '1,870 uses the point estimate, 22%. The least plausible value uses $22\\% - 3\\% = 19\\%$.',
          },
          {
            value: 2125,
            type: 'MISREAD',
            why: '2,125 uses 25%, the top of the range. The question asks for the least plausible number.',
          },
        ],
      },
      {
        id: 'q106',
        difficulty: 'HARD',
        stem: 'A polling company took a random sample of likely voters in a state in March and found that 54% approved of a new transit law, with a margin of error of 3 percentage points. In June the company took a new random sample of likely voters in the state and found that 49% approved, with a margin of error of 4 percentage points. Which conclusion is best supported by these results?',
        choices: [
          'Approval of the law among likely voters in the state decreased by 5 percentage points from March to June.',
          'Approval of the law among likely voters in the state decreased from March to June.',
          'A majority of likely voters in the state disapproved of the law in June.',
          'The results do not show whether approval of the law among likely voters in the state changed from March to June.',
        ],
        correct: 3,
        explanation:
          'Plausible ranges: March, $54\\% \\pm 3\\%$, or 51% to 57%. June, $49\\% \\pm 4\\%$, or 45% to 53%.\n\nThe ranges overlap from 51% to 53%. It is plausible, for example, that approval was 52% in both months. So the results do not show a change.\n\nThe statements claiming a decrease, whether by exactly 5 points or by any amount, treat the sample percents as exact. In June, plausible approval values go up to 53%, so a majority who disapproved is not established either.',
        hint: "Build each month's plausible range. Is there a single value that fits in both?",
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The 5-point drop is between two estimates, each with its own margin of error. The true values could be equal.',
          },
          1: {
            type: 'TRAP',
            why: 'The sample percent fell, but the ranges 51% to 57% and 45% to 53% overlap. A real decrease is not shown.',
          },
          2: {
            type: 'TRAP',
            why: "June's plausible approval goes up to 53%, so a majority may have approved. Disapproval by a majority is not shown.",
          },
        },
      },
      {
        id: 'q107',
        difficulty: 'HARD',
        stem: 'A book club has 1,500 members. The dot plot shows the number of books read last month by each of 25 members selected at random. Based on the sample, which of the following is the best estimate of the number of members of the club who read more than 4 books last month?',
        figure: {
          file: 'inference-margin-of-error-q107.svg',
          alt: 'Dot plot of books read by 25 sampled members. 0 books: 2 dots. 1: 3. 2: 5. 3: 5. 4: 4. 5: 3. 6: 2. 7: 1.',
        },
        choices: ['6', '360', '600', '1,140'],
        correct: 1,
        explanation:
          '"More than 4" means 5, 6, or 7 books: $3 + 2 + 1 = 6$ of the 25 sampled members.\n\nSample proportion: $\\frac{6}{25} = 0.24$. Estimate for the club: $0.24 \\times 1{,}500 = 360$ members.\n\n“600” includes the 4 members who read exactly 4 books, but "more than 4" does not include 4. “6” is the count in the sample, not the estimate for the club. “1,140” estimates the members who read 4 or fewer books.',
        hint: 'Count the dots for values greater than 4 (not including 4), then scale up from 25 members to 1,500.',
        traps: {
          0: {
            type: 'MISREAD',
            why: '6 is the number of sampled members. Scale up to the club: $\\frac{6}{25} \\times 1{,}500$.',
          },
          2: {
            type: 'MISREAD',
            why: '600 includes the members who read exactly 4 books. "More than 4" starts at 5.',
          },
          3: {
            type: 'MISREAD',
            why: '1,140 estimates the members who read 4 or fewer books, the opposite group.',
          },
        },
      },
    ],
    'evaluating-statistical-claims': [
      {
        id: 'q101',
        difficulty: 'EASY',
        stem: 'A swim coach randomly assigned the 60 swimmers on her team to use one of two warm-up routines, X or Y, before every practice for a month. At the end of the month, the swimmers who used routine X had significantly faster times, on average, than the swimmers who used routine Y. Which conclusion is most appropriate?',
        choices: [
          'Routine X likely caused faster times for swimmers on this team.',
          'Routine X causes faster times for all competitive swimmers.',
          'The study shows only an association, because the coach chose which routines to compare.',
          'No conclusion can be drawn, because the study included only 60 swimmers.',
        ],
        correct: 0,
        explanation:
          'Because the swimmers were **randomly assigned** to the routines, the two groups should be similar in every other way. A significant difference can therefore be attributed to the routine. But the swimmers were all from one team, not a random sample of all swimmers, so the conclusion applies to swimmers on this team.\n\nThe statement about all competitive swimmers generalizes too far. Choosing which treatments to compare does not weaken a causal conclusion; random assignment is what matters. A study with 60 participants can still show a significant difference.',
        hint: 'Random assignment lets you talk about cause. Random selection lets you generalize. Which did the coach use?',
        traps: {
          1: {
            type: 'TRAP',
            why: 'The swimmers came from one team, not a random sample of all swimmers. The causal result applies to this team.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Random assignment to the routines is exactly what allows a cause-and-effect conclusion for these swimmers.',
          },
          3: {
            type: 'TRAP',
            why: 'The difference was statistically significant, so the sample was large enough to show it.',
          },
        },
      },
      {
        id: 'q102',
        difficulty: 'EASY',
        stem: 'To estimate the percent of residents in a town who eat meat at least once a week, a student surveyed 90 people as they left a vegetarian restaurant in the town. Which statement best explains why the results of the survey are unlikely to represent all residents of the town?',
        choices: [
          'The sample of 90 people is too large to be a sample.',
          'The student should have surveyed only people under 30.',
          'People leaving a vegetarian restaurant are less likely than town residents in general to eat meat.',
          'The student did not randomly assign people to eat meat.',
        ],
        correct: 2,
        explanation:
          'A sample represents a population only if it is chosen in a way that does not favor certain answers. Diners at a vegetarian restaurant are much less likely to eat meat than residents overall, so this sample would underestimate the percent who eat meat.\n\nA sample of 90 is not "too large." Limiting the survey to people under 30 would make the sample less representative, not more. Random assignment is used in experiments; this is a survey estimating a percent, so the issue is how the sample was selected.',
        hint: 'Think about who eats at a vegetarian restaurant compared with residents in general.',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'Sample size is not the problem here. Even a large sample is biased if it comes from a vegetarian restaurant.',
          },
          1: {
            type: 'TRAP',
            why: 'Surveying only people under 30 would leave out other residents, making the sample less representative.',
          },
          3: {
            type: 'CONCEPT',
            why: 'Random assignment is for experiments. To estimate a percent, the sample must be selected at random from all residents.',
          },
        },
      },
      {
        id: 'q103',
        difficulty: 'MEDIUM',
        stem: 'A researcher selected 15 city blocks at random from all the blocks in a city. For each block, she recorded the number of street trees and the mean afternoon surface temperature on a summer day. The results are shown in the scatterplot. Which conclusion is most appropriate?',
        figure: {
          file: 'evaluating-statistical-claims-q103.svg',
          alt: 'Scatterplot of temperature in degrees Celsius versus number of street trees on the block, from 0 to 55 trees. Fifteen points fall from about 44 degrees at 4 trees to about 23 degrees at 52 trees, showing a negative linear association.',
        },
        choices: [
          'Planting more trees on a block in the city would cause its temperature to decrease.',
          'In the city, blocks with more street trees tend to have lower afternoon surface temperatures, but the study does not show that the trees cause the lower temperatures.',
          'In the city, blocks with more street trees tend to have higher afternoon surface temperatures.',
          'There is no relationship between the number of street trees and temperature on blocks in the city.',
        ],
        correct: 1,
        explanation:
          'The points fall from left to right, so there is a negative association: blocks with more trees tend to be cooler. Because the blocks were chosen at random from all blocks in the city, this association can be generalized to the city\'s blocks.\n\nHowever, this is an observational study: the researcher did not assign trees to blocks. Other factors, such as being near a park or having less pavement, could affect both the number of trees and the temperature. So a cause-and-effect conclusion is not supported.\n\nThe statement about higher temperatures reads the trend backward, and the points follow a clear pattern, so "no relationship" is wrong.',
        hint: 'Did the researcher control which blocks got trees, or just observe them?',
        traps: {
          0: {
            type: 'CONCEPT',
            why: 'The researcher only observed the blocks. Without random assignment of trees, the study cannot show that trees cause cooling.',
          },
          2: {
            type: 'MISREAD',
            why: 'The points go down from left to right. More trees go with lower temperatures, a negative association.',
          },
          3: {
            type: 'CONCEPT',
            why: 'The points follow a clear downward pattern, so there is a strong relationship.',
          },
        },
      },
      {
        id: 'q104',
        difficulty: 'MEDIUM',
        stem: 'A large company asked for volunteers to test standing desks, and 120 employees volunteered. The company randomly assigned 60 of the volunteers to use standing desks for three months and the other 60 to keep their regular desks. The employees who used standing desks reported significantly less back pain, on average. Which conclusion is best supported?',
        choices: [
          'Standing desks would reduce back pain for office workers throughout the country.',
          'No cause-and-effect conclusion can be drawn, because the employees were volunteers.',
          'The study shows an association between standing desks and back pain, but not a cause-and-effect relationship.',
          'Standing desks likely reduce back pain for employees similar to the volunteers in the study.',
        ],
        correct: 3,
        explanation:
          'Random assignment of the volunteers to the two kinds of desks makes a cause-and-effect conclusion appropriate for the people studied. Because the participants were volunteers rather than a random sample, the result should be applied only to employees similar to the volunteers.\n\nOffice workers throughout the country were not sampled at all. Being volunteers limits who the result applies to, but it does not prevent a causal conclusion for them. With random assignment, the study shows more than an association.',
        hint: 'Separate two questions: Was there random assignment? Was there random selection from a larger population?',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The volunteers came from one company and chose to take part. The result cannot be extended to all office workers.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Volunteering limits who the result applies to, not whether it is causal. Random assignment supports cause and effect.',
          },
          2: {
            type: 'CONCEPT',
            why: 'Random assignment to desks makes this an experiment, so it supports cause and effect for people like the volunteers.',
          },
        },
      },
      {
        id: 'q105',
        difficulty: 'MEDIUM',
        stem: 'A county mailed a survey about a proposed new tax to 2,000 randomly selected households. Of the 240 households that returned the survey, 75% opposed the tax. Which statement best explains why these results might not accurately estimate the percent of all households in the county that oppose the tax?',
        choices: [
          'Households that chose to return the survey may feel more strongly about the tax than households that did not.',
          'The county should have mailed the survey to fewer households.',
          'The households that received the survey were not selected at random.',
          'A result of 75% is too high to be an accurate estimate.',
        ],
        correct: 0,
        explanation:
          'The county started with a random sample, but only 240 of 2,000 households (12%) responded. People who choose to respond to a survey often differ from those who do not, for example by having stronger opinions. This nonresponse can bias the results.\n\nMailing to fewer households would not help. The households **were** selected at random, so that statement is false. And a percent is not wrong just because it is high.',
        hint: 'Most of the selected households did not respond. Who tends to return a survey about a tax?',
        traps: {
          1: {
            type: 'CONCEPT',
            why: 'Fewer surveys would mean even fewer responses. The problem is that most chosen households did not reply.',
          },
          2: {
            type: 'MISREAD',
            why: 'The 2,000 households were chosen at random. The problem arose after that, when only 240 responded.',
          },
          3: {
            type: 'TRAP',
            why: 'A high percent can be accurate. What matters is whether the responders represent all households.',
          },
        },
      },
      {
        id: 'q106',
        difficulty: 'HARD',
        stem: 'A city transit agency selected 400 people at random from everyone who holds a city transit card. It then randomly assigned 200 of them to receive text alerts with real-time bus arrival times and 200 not to receive the alerts. After two months, the group that received the alerts reported significantly shorter average waiting times at bus stops. Which conclusion is most appropriate?',
        choices: [
          'The text alerts likely reduce waiting times for all residents of the city.',
          'The study shows only an association between the alerts and waiting time, because the participants were not volunteers.',
          'The text alerts likely reduce waiting times for people in the city who hold transit cards.',
          'The text alerts likely reduce waiting times only for the 400 people in the study.',
        ],
        correct: 2,
        explanation:
          'The study used both key features:\n\n• **Random selection** from all transit-card holders, so the results can be generalized to that population.\n• **Random assignment** to alerts or no alerts, so the difference can be attributed to the alerts.\n\nSo the alerts likely reduce waiting times for transit-card holders in the city.\n\n“All residents of the city” goes beyond the population sampled; many residents do not hold transit cards. Using non-volunteers does not reduce a study to an association. Limiting the result to the 400 people ignores the random selection, which is what lets the result extend to all card holders.',
        hint: 'Find the population the 400 people were randomly selected from. Then check whether the alerts were randomly assigned.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'Only transit-card holders could be selected. Residents without cards were not part of the population sampled.',
          },
          1: {
            type: 'CONCEPT',
            why: 'Random assignment to alerts makes this an experiment, which supports cause and effect. Volunteering is not required.',
          },
          3: {
            type: 'TRAP',
            why: 'The 400 people were randomly selected from all card holders, so the result can extend to that whole group.',
          },
        },
      },
      {
        id: 'q107',
        difficulty: 'HARD',
        stem: 'An advertisement for Store Y shows the bar graph below, which is based on a large survey of customers of two stores, and states, "Customers at Store Y are twice as likely to be satisfied as customers at Store X." Which statement best evaluates this claim?',
        figure: {
          file: 'evaluating-statistical-claims-q107.svg',
          alt: 'Bar graph titled Customers Who Are Satisfied. The vertical axis has a break and starts at 80 percent, with ticks from 80 to 90. Store X: 84%. Store Y: 88%. The Store Y bar looks about twice as tall as the Store X bar.',
        },
        choices: [
          'The claim is supported, because the bar for Store Y is about twice as tall as the bar for Store X.',
          'The claim is supported, because 88% is greater than 84%.',
          'The claim is not supported, because the survey shows that customers at Store X are more satisfied.',
          'The claim is not supported, because 88% is only 4 percentage points higher than 84%, which is about 5% greater, not twice as great.',
        ],
        correct: 3,
        explanation:
          "The vertical axis starts at 80%, not 0%, so the bars show only the part above 80. The Store Y bar is 8 units above 80 and the Store X bar is 4 units above 80, which makes Y look twice as tall.\n\nThe actual percents are 88% and 84%. Store Y's percent is 4 percentage points higher, and $\\frac{88}{84} \\approx 1.05$, so it is only about 5% greater. That is far from twice as likely.\n\nThe statement relying on bar heights falls for the truncated axis. “88% is greater than 84%” shows Y is higher but not twice as high. Store X's percent is lower, so the statement that X customers are more satisfied reads the graph backward.",
        hint: 'Look at where the vertical axis starts. Compare the actual percents, not the bar heights.',
        traps: {
          0: {
            type: 'TRAP',
            why: 'The axis starts at 80%, so the bars show only the part above 80. The real values are 88% and 84%, nowhere near double.',
          },
          1: {
            type: 'METHOD',
            why: 'Being greater is not being twice as great. $\\frac{88}{84}$ is only about 1.05.',
          },
          2: {
            type: 'MISREAD',
            why: 'Store Y has the higher percent, 88% versus 84%. The claim fails because the gap is small, not because X is higher.',
          },
        },
      },
    ],
  },
};
