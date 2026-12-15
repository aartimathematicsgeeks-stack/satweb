import type { SatBank } from '../types';

/** Extra geometry-and-trigonometry items (part d). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'geometry-and-trigonometry',
  items: {
    'area-volume': [
      {
        id: 'q401',
        difficulty: 'EASY',
        stem: 'The figure shows the front of a storage shed: a rectangle that is $10$ feet wide and $6$ feet tall, with a triangle on top. The triangle has a base of $10$ feet and a height of $4$ feet. What is the area of the front of the shed, in square feet?',
        choices: ['$80$', '$100$', '$60$', '$50$'],
        correct: 0,
        explanation:
          'Split the shape into the rectangle and the triangle.\nRectangle: $10 \\cdot 6 = 60$ square feet.\nTriangle: $\\frac{1}{2} \\cdot 10 \\cdot 4 = 20$ square feet.\nTotal: $60 + 20 = 80$ square feet.\n"$100$" leaves out the $\\frac{1}{2}$ in the triangle area, and "$60$" counts only the rectangle.',
        hint: 'Break the shape into two pieces whose areas you know how to find.',
        traps: {
          '1': {
            type: 'CONCEPT',
            why: 'You found the triangle as $10 \\cdot 4 = 40$. The area of a triangle is half of base times height, so it is $20$.',
          },
          '2': {
            type: 'MISREAD',
            why: 'You found only the rectangle, $10 \\cdot 6 = 60$, and left out the triangle on top.',
          },
          '3': {
            type: 'METHOD',
            why: 'You treated the whole front as one triangle with base $10$ and height $10$. The front is a rectangle plus a triangle.',
          },
        },
        figure: {
          file: 'area-volume-q401.svg',
          alt: 'A shed front: a rectangle 10 ft wide and 6 ft tall with a triangle on top. A dashed segment from the top vertex down to the rectangle, perpendicular to it, has length 4 ft.',
        },
      },
      {
        id: 'q402',
        difficulty: 'EASY',
        stem: 'The rectangular box shown is $9$ centimeters long, $5$ centimeters wide and $4$ centimeters tall. What is the total surface area of the box, in square centimeters?',
        spr: {
          value: 202,
          display: '202',
        },
        explanation:
          'A box has three pairs of matching faces.\nFront and back: $9 \\cdot 4 = 36$ each. Top and bottom: $9 \\cdot 5 = 45$ each. Two ends: $5 \\cdot 4 = 20$ each.\nSurface area $= 2(36 + 45 + 20) = 2(101) = 202$ square centimeters.\n$180$ is the volume, $9 \\cdot 5 \\cdot 4$, not the surface area.',
        hint: 'How many faces does a box have, and which ones are the same size?',
        sprTraps: [
          {
            value: 180,
            type: 'MISREAD',
            why: 'You multiplied $9 \\cdot 5 \\cdot 4$, which is the volume. Surface area adds the areas of all six faces.',
          },
          {
            value: 101,
            type: 'METHOD',
            why: 'You added one face of each size, $36 + 45 + 20 = 101$. Each face has a matching face on the opposite side, so double it.',
          },
        ],
        figure: {
          file: 'area-volume-q402.svg',
          alt: 'A rectangular box drawn in 3D with length 9 cm, width (depth) 5 cm and height 4 cm. Hidden edges are dashed.',
        },
      },
      {
        id: 'q403',
        difficulty: 'MEDIUM',
        stem: 'The solid shown is made of a right circular cone and a hemisphere (half of a sphere) that share the same circular face. The radius of that face is $3$, and the height of the cone is $10$. What is the volume of the solid?',
        choices: ['$30\\pi$', '$48\\pi$', '$66\\pi$', '$108\\pi$'],
        correct: 1,
        explanation:
          'Cone: $\\frac{1}{3}\\pi r^2 h = \\frac{1}{3}\\pi(3)^2(10) = 30\\pi$.\nHemisphere: half of $\\frac{4}{3}\\pi r^3$, which is $\\frac{2}{3}\\pi(3)^3 = 18\\pi$.\nTotal: $30\\pi + 18\\pi = 48\\pi$.\n"$66\\pi$" uses a whole sphere, and "$108\\pi$" leaves out the $\\frac{1}{3}$ in the cone formula.',
        hint: 'Find the volume of each piece separately. The top piece is only half of a sphere.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You found the cone, $30\\pi$, but left out the hemisphere on top.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'You added a whole sphere, $36\\pi$. The top is only half a sphere, $18\\pi$.',
          },
          '3': {
            type: 'METHOD',
            why: 'You used $\\pi r^2 h = 90\\pi$ for the cone, which is the cylinder formula. A cone holds one third of that.',
          },
        },
        figure: {
          file: 'area-volume-q403.svg',
          alt: 'A cone pointing down with a hemisphere on top of its circular face. A radius of the shared circle is labeled 3, and a dashed height from the center of the circle to the tip of the cone is labeled 10.',
        },
      },
      {
        id: 'q404',
        difficulty: 'HARD',
        stem: 'Two right circular cylinders are similar. The total surface area of the smaller cylinder is $\\frac{9}{25}$ of the total surface area of the larger cylinder. The volume of the smaller cylinder is $54$ cubic inches. What is the volume of the larger cylinder, in cubic inches?',
        choices: ['$150$', '$90$', '$250$', '$70$'],
        correct: 2,
        explanation:
          'For similar solids, if lengths scale by $k$, areas scale by $k^2$ and volumes by $k^3$.\nThe area ratio, larger to smaller, is $\\frac{25}{9}$, so $k^2 = \\frac{25}{9}$ and $k = \\frac{5}{3}$.\nThe volume ratio is $k^3 = \\frac{125}{27}$.\nLarger volume $= 54 \\cdot \\frac{125}{27} = 2 \\cdot 125 = 250$ cubic inches.\n"$150$" scales the volume by the area ratio, and "$90$" scales it by the length ratio.',
        hint: 'First find the ratio of corresponding lengths from the ratio of areas.',
        traps: {
          '0': {
            type: 'METHOD',
            why: 'You multiplied $54$ by the area ratio $\\frac{25}{9}$. Volumes scale by the cube of the length ratio, not the square.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'You multiplied $54$ by $\\frac{5}{3}$, the length ratio. Volume grows by the cube of that ratio, $\\frac{125}{27}$.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'You added the difference $25 - 9 = 16$ to $54$. Similar solids scale by multiplying, not by adding.',
          },
        },
      },
      {
        id: 'q405',
        difficulty: 'HARD',
        stem: 'A right circular cone with base radius $6$ inches and height $9$ inches is completely filled with water. All of the water is poured into an empty right circular cylinder with base radius $4$ inches, as shown, and none spills. What is the height $h$, in inches, of the water in the cylinder?',
        choices: ['$3$', '$6.75$', '$20.25$', '$27$'],
        correct: 1,
        explanation:
          'Volume of water $=$ volume of the cone $= \\frac{1}{3}\\pi(6)^2(9) = 108\\pi$ cubic inches.\nIn the cylinder, $\\pi(4)^2 h = 108\\pi$, so $16h = 108$ and $h = 6.75$ inches.\n"$20.25$" forgets the $\\frac{1}{3}$ in the cone volume, and "$27$" uses $r$ instead of $r^2$ for the cylinder.',
        hint: 'The volume of the water does not change when it is poured. Set the two volumes equal.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You divided $108\\pi$ by $\\pi(6)^2$, using the radius of the cone. The water sits in the cylinder, whose radius is $4$.',
          },
          '2': {
            type: 'METHOD',
            why: 'You used $\\pi r^2 h = 324\\pi$ for the cone. A cone holds one third of that, $108\\pi$.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You divided $108\\pi$ by $4\\pi$. The base area of the cylinder is $\\pi r^2 = 16\\pi$.',
          },
        },
        figure: {
          file: 'area-volume-q405.svg',
          alt: 'Left: a cone pointing down, full of water, with base radius 6 and height 9. Right: a cylinder with base radius 4, filled with water to a height labeled h.',
        },
      },
    ],
    'lines-angles-triangles': [
      {
        id: 'q401',
        difficulty: 'EASY',
        stem: 'In quadrilateral $ABCD$ shown, angle $A$ measures $85^\\circ$, angle $B$ measures $110^\\circ$, angle $C$ measures $70^\\circ$, and angle $D$ measures $x^\\circ$. What is the value of $x$?',
        choices: ['$110$', '$95$', '$265$', '$275$'],
        correct: 1,
        explanation:
          'The interior angles of any quadrilateral add up to $360^\\circ$.\n$85 + 110 + 70 + x = 360$, so $265 + x = 360$ and $x = 95$.\n"$265$" is the sum of the three given angles, and "$275$" uses $540^\\circ$, the angle sum of a pentagon.',
        hint: 'What do the four interior angles of any quadrilateral add up to?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'You assumed angle $D$ equals the opposite angle $B$, as in a parallelogram. This figure is not a parallelogram; use the $360^\\circ$ sum.',
          },
          '2': {
            type: 'MISREAD',
            why: 'You added the three given angles to get $265$ but did not subtract that sum from $360$.',
          },
          '3': {
            type: 'METHOD',
            why: 'You used $540^\\circ$, the angle sum of a pentagon. The angles of a quadrilateral add up to $360^\\circ$.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q401.svg',
          alt: 'Quadrilateral ABCD with A at bottom left, B at bottom right, C at top right and D at top left. Interior angles: A 85°, B 110°, C 70°, D x°.',
        },
      },
      {
        id: 'q402',
        difficulty: 'MEDIUM',
        stem: 'In the figure, three rays start at point $O$ and divide the full turn around $O$ into three angles that measure $x^\\circ$, $(2x + 15)^\\circ$ and $(3x - 15)^\\circ$. What is the value of $x$?',
        spr: {
          value: 60,
          display: '60',
        },
        explanation:
          'The angles all the way around a point add up to $360^\\circ$.\n$x + (2x + 15) + (3x - 15) = 360$\n$6x = 360$, so $x = 60$.\nCheck: the angles are $60^\\circ$, $135^\\circ$ and $165^\\circ$, and $60 + 135 + 165 = 360$.',
        hint: 'What is the total measure of the angles that fill a complete turn around a point?',
        sprTraps: [
          {
            value: 30,
            type: 'CONCEPT',
            why: 'You set the sum equal to $180$. These angles go all the way around point $O$, so they add up to $360$.',
          },
          {
            value: 165,
            type: 'MISREAD',
            why: 'You found the largest angle, $3x - 15 = 165$. The question asks for $x$.',
          },
        ],
        figure: {
          file: 'lines-angles-triangles-q402.svg',
          alt: 'Three rays from point O. Going around O, the angles between neighboring rays are labeled x°, (2x + 15)° and (3x − 15)°, and together they fill the full turn.',
        },
      },
      {
        id: 'q403',
        difficulty: 'MEDIUM',
        stem: 'In the figure, lines $\\ell$, $m$ and $n$ are parallel, and two transversals cross all three lines. On one transversal, the segment between $\\ell$ and $m$ has length $4$ and the segment between $m$ and $n$ has length $6$. On the other transversal, the corresponding segments have lengths $10$ and $x$. What is the value of $x$?',
        choices: ['$12$', '$\\frac{20}{3}$', '$15$', '$25$'],
        correct: 2,
        explanation:
          'Parallel lines cut any two transversals into proportional segments.\n$\\frac{4}{6} = \\frac{10}{x}$, so $4x = 60$ and $x = 15$.\nCheck: $10$ is $2.5$ times $4$, and $15$ is $2.5$ times $6$.\n"$\\frac{20}{3}$" matches the wrong segments, and "$12$" adds $2$ instead of multiplying.',
        hint: 'Each segment on one transversal matches the segment between the same two lines on the other.',
        traps: {
          '0': {
            type: 'METHOD',
            why: 'You saw that $6$ is $2$ more than $4$ and added $2$ to $10$. The segments are proportional, so multiply by the same factor.',
          },
          '1': {
            type: 'METHOD',
            why: 'You set up $\\frac{4}{6} = \\frac{x}{10}$, matching the wrong segments. The $10$ goes with the $4$, and $x$ goes with the $6$.',
          },
          '3': {
            type: 'MISREAD',
            why: 'You found the whole length of the second transversal from $\\ell$ to $n$, $10 + 15 = 25$. The question asks for $x$ only.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q403.svg',
          alt: 'Three horizontal parallel lines ℓ, m and n, top to bottom. A left transversal has segment 4 between ℓ and m and 6 between m and n. A right transversal has 10 between ℓ and m and x between m and n.',
        },
      },
      {
        id: 'q404',
        difficulty: 'HARD',
        stem: 'In triangle $ABC$ shown, $AB = AC$. Point $D$ lies on $\\overline{BC}$ so that $AD = BD$, and angle $DAC$ measures $39^\\circ$. What is the measure of angle $ABC$, in degrees?',
        choices: ['$39$', '$47$', '$70.5$', '$86$'],
        correct: 1,
        explanation:
          'Let angle $ABC$ measure $b^\\circ$.\nSince $AB = AC$, angle $ACB$ also measures $b^\\circ$, so angle $BAC = (180 - 2b)^\\circ$.\nSince $AD = BD$, triangle $ABD$ is isosceles, so angle $BAD = b^\\circ$.\nAngle $BAC$ is made of angles $BAD$ and $DAC$: $180 - 2b = b + 39$.\n$3b = 141$, so $b = 47$.\nCheck: angle $BAC = 47 + 39 = 86$, and $47 + 47 + 86 = 180$.\n"$86$" is angle $BAC$, not angle $ABC$.',
        hint: 'Call angle $ABC$ $b$. Which other angles in the figure also measure $b$?',
        traps: {
          '0': {
            type: 'TRAP',
            why: 'You assumed angle $ABC$ matches the given $39^\\circ$ angle. Use the two pairs of equal sides to set up an equation.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'You treated triangle $ADC$ as isosceles with $AD = AC$ and found $(180 - 39) \\div 2$. The equal sides are $AD = BD$ and $AB = AC$.',
          },
          '3': {
            type: 'MISREAD',
            why: 'You found angle $BAC = 86^\\circ$. The question asks for angle $ABC$.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q404.svg',
          alt: 'Triangle ABC with A at the top and BC along the bottom. Point D is on BC, a little closer to C. Tick marks show AB = AC and AD = BD. The angle between AD and AC at A is labeled 39°.',
        },
      },
      {
        id: 'q405',
        difficulty: 'HARD',
        stem: 'In triangle $ABC$ shown, $D$ lies on $\\overline{AB}$, $E$ lies on $\\overline{AC}$, and $\\overline{DE}$ is parallel to $\\overline{BC}$. The area of triangle $ADE$ is $18$, the area of quadrilateral $DBCE$ is $32$, and $DE = 6$. What is the length of $\\overline{BC}$?',
        spr: {
          value: 10,
          display: '10',
        },
        explanation:
          'Because $\\overline{DE}$ is parallel to $\\overline{BC}$, triangle $ADE$ is similar to triangle $ABC$.\nThe area of triangle $ABC$ is $18 + 32 = 50$.\nThe ratio of the areas is $\\frac{18}{50} = \\frac{9}{25}$, so the ratio of corresponding lengths is $\\sqrt{\\frac{9}{25}} = \\frac{3}{5}$.\nSo $\\frac{DE}{BC} = \\frac{3}{5}$, and $BC = 6 \\cdot \\frac{5}{3} = 10$.\nComparing $18$ with $32$ instead of with $50$ gives $8$.',
        hint: 'Which two triangles are similar, and what is the area of the larger one?',
        sprTraps: [
          {
            value: 8,
            type: 'METHOD',
            why: 'You compared the area of triangle $ADE$ with the area of $DBCE$. The similar triangles are $ADE$ and $ABC$, whose area is $50$.',
          },
          {
            value: 16.6667,
            type: 'CONCEPT',
            why: 'You used the area ratio $\\frac{50}{18}$ as the length ratio. Lengths scale by the square root of the area ratio.',
          },
        ],
        figure: {
          file: 'lines-angles-triangles-q405.svg',
          alt: 'Triangle ABC with D on AB and E on AC, and segment DE parallel to BC. DE is 6. Triangle ADE is shaded and labeled area 18; the region DBCE below it is shaded in another color and labeled area 32.',
        },
      },
    ],
    'right-triangles-trigonometry': [
      {
        id: 'q401',
        difficulty: 'EASY',
        stem: 'In right triangle $ABC$ shown, angle $C$ is a right angle, $AC = 40$, $BC = 9$ and $AB = 41$. Angle $A$ measures $\\theta$. What is the value of $\\cos\\theta$?',
        choices: ['$\\frac{9}{41}$', '$\\frac{40}{41}$', '$\\frac{9}{40}$', '$\\frac{41}{40}$'],
        correct: 1,
        explanation:
          'Cosine is adjacent over hypotenuse.\nFor angle $A$, the adjacent leg is $AC = 40$ and the hypotenuse is $AB = 41$.\n$\\cos\\theta = \\frac{40}{41}$.\n"$\\frac{9}{41}$" is $\\sin\\theta$, and "$\\frac{9}{40}$" is $\\tan\\theta$.',
        hint: 'Remember SOH-CAH-TOA. Which side touches angle $A$ and is not the hypotenuse?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'You used the opposite leg over the hypotenuse, which is $\\sin\\theta$. Cosine uses the adjacent leg, $40$.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'You used opposite over adjacent, which is $\\tan\\theta$. Cosine is adjacent over hypotenuse.',
          },
          '3': {
            type: 'METHOD',
            why: 'You flipped the fraction. Cosine is adjacent over hypotenuse, so the hypotenuse $41$ goes in the denominator.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q401.svg',
          alt: 'Right triangle ABC with the right angle at C. AC is 40 (horizontal), BC is 9 (vertical) and hypotenuse AB is 41. Angle θ is at vertex A.',
        },
      },
      {
        id: 'q402',
        difficulty: 'EASY',
        stem: 'In rectangle $ABCD$ shown, $AB = 24$ and diagonal $\\overline{AC}$ has length $26$. What is the length of $\\overline{BC}$?',
        choices: ['$2$', '$10$', '$2\\sqrt{313}$', '$50$'],
        correct: 1,
        explanation:
          'Angle $B$ of the rectangle is a right angle, so triangle $ABC$ is a right triangle with hypotenuse $\\overline{AC}$.\n$AB^2 + BC^2 = AC^2$, so $24^2 + BC^2 = 26^2$.\n$BC^2 = 676 - 576 = 100$, so $BC = 10$.\n"$2$" subtracts the lengths instead of their squares, and "$2\\sqrt{313}$" adds the squares.',
        hint: 'The diagonal splits the rectangle into two right triangles. Which side is the hypotenuse?',
        traps: {
          '0': {
            type: 'METHOD',
            why: 'You subtracted $26 - 24$. The Pythagorean theorem works with the squares of the sides: $26^2 - 24^2$.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'You added $24^2 + 26^2$, treating $26$ as a leg. The diagonal is the hypotenuse, so subtract the squares.',
          },
          '3': {
            type: 'MISREAD',
            why: 'You added the two given lengths. $BC$ is a leg of right triangle $ABC$, so use the Pythagorean theorem.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q402.svg',
          alt: 'Rectangle ABCD with A at bottom left, B bottom right, C top right and D top left. AB is 24, the right angle at B is marked, and diagonal AC is 26.',
        },
      },
      {
        id: 'q403',
        difficulty: 'MEDIUM',
        stem: 'In triangle $ABC$ shown, $AB = AC = 10$ and $BC = 16$. Angle $B$ measures $\\theta$. What is the value of $\\tan\\theta$?',
        choices: ['$\\frac{3}{4}$', '$\\frac{4}{3}$', '$\\frac{3}{5}$', '$\\frac{3}{8}$'],
        correct: 0,
        explanation:
          'Draw the altitude from $A$ to $\\overline{BC}$. In an isosceles triangle it meets $\\overline{BC}$ at its midpoint $M$, so $BM = 8$.\nIn right triangle $ABM$: $AM = \\sqrt{10^2 - 8^2} = \\sqrt{36} = 6$.\n$\\tan\\theta = \\frac{AM}{BM} = \\frac{6}{8} = \\frac{3}{4}$.\n"$\\frac{3}{5}$" is $\\sin\\theta$, and "$\\frac{3}{8}$" uses all of $BC$ instead of half of it.',
        hint: 'Drop a perpendicular from $A$ to $\\overline{BC}$ to make a right triangle.',
        traps: {
          '1': {
            type: 'CONCEPT',
            why: 'You used adjacent over opposite, $\\frac{8}{6}$. Tangent is opposite over adjacent, $\\frac{6}{8}$.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'You found $\\frac{6}{10}$, which is $\\sin\\theta$. Tangent is opposite over adjacent.',
          },
          '3': {
            type: 'METHOD',
            why: 'You used all of $BC = 16$ as the adjacent side. The altitude splits $BC$ in half, so the adjacent leg is $8$.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q403.svg',
          alt: 'Isosceles triangle ABC with A at the top. AB and AC are each 10, base BC is 16, and angle θ is at vertex B.',
        },
      },
      {
        id: 'q404',
        difficulty: 'MEDIUM',
        stem: 'In right triangle $ABC$, angle $C$ is a right angle, $\\sin A = 0.28$, and $AB = 50$. What is the perimeter of triangle $ABC$?',
        spr: {
          value: 112,
          display: '112',
        },
        explanation:
          '$\\sin A = \\frac{BC}{AB}$, so $BC = 0.28 \\cdot 50 = 14$.\n$AC = \\sqrt{50^2 - 14^2} = \\sqrt{2{,}500 - 196} = \\sqrt{2{,}304} = 48$.\nPerimeter $= 14 + 48 + 50 = 112$.',
        hint: 'Use the sine to find one leg, then use the Pythagorean theorem for the other leg.',
        sprTraps: [
          {
            value: 62,
            type: 'MISREAD',
            why: 'You added the two legs, $14 + 48$. The perimeter also includes the hypotenuse, $50$.',
          },
          {
            value: 100,
            type: 'METHOD',
            why: 'You found $AC$ as $50 - 14 = 36$. Use the Pythagorean theorem: $AC = \\sqrt{50^2 - 14^2} = 48$.',
          },
        ],
      },
      {
        id: 'q405',
        difficulty: 'HARD',
        stem: 'Building 1 is $40$ meters tall. From point $P$ at the top of Building 1, the angle of depression to the base of Building 2 is $30^\\circ$, and the angle of elevation to the top of Building 2 is $45^\\circ$, as shown. Both buildings stand vertically on level ground. What is the height of Building 2, in meters?',
        choices: ['$40\\sqrt{3}$', '$80$', '$40 + \\frac{40\\sqrt{3}}{3}$', '$40 + 40\\sqrt{3}$'],
        correct: 3,
        explanation:
          'Let $d$ be the horizontal distance between the buildings.\nBelow the dashed horizontal line, $\\tan 30^\\circ = \\frac{40}{d}$, so $d = \\frac{40}{\\tan 30^\\circ} = \\frac{40}{1/\\sqrt{3}} = 40\\sqrt{3}$.\nAbove the dashed line, $\\tan 45^\\circ = 1$, so Building 2 rises $d = 40\\sqrt{3}$ meters above the level of $P$.\nHeight of Building 2 $= 40 + 40\\sqrt{3} \\approx 109.3$ meters.\n"$40\\sqrt{3}$" is only the part above $P$, and "$40 + \\frac{40\\sqrt{3}}{3}$" multiplies by $\\tan 30^\\circ$ instead of dividing.',
        hint: 'Find the horizontal distance between the buildings first, using the angle of depression.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You found the part of Building 2 above the level of $P$, $40\\sqrt{3}$. Add the $40$ meters below that level.',
          },
          '1': {
            type: 'TRAP',
            why: 'You assumed the buildings are $40$ meters apart. The $30^\\circ$ angle makes the distance $40\\sqrt{3}$, not $40$.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'You found the distance as $40 \\tan 30^\\circ$. Since $\\tan 30^\\circ = \\frac{40}{d}$, the distance is $d = \\frac{40}{\\tan 30^\\circ}$.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q405.svg',
          alt: 'Building 1, 40 m tall, on the left; taller Building 2 on the right. From P at the top of Building 1, a dashed horizontal line runs to Building 2. Segments from P go 30° below it to the base of Building 2 and 45° above it to the top.',
        },
      },
    ],
    circles: [
      {
        id: 'q401',
        difficulty: 'EASY',
        stem: 'In the figure, $O$ is the center of a circle with radius $10$, and angle $AOB$ measures $72^\\circ$. Sector $AOB$ is shaded. What is the area of the unshaded part of the circle?',
        choices: ['$16\\pi$', '$20\\pi$', '$80\\pi$', '$100\\pi$'],
        correct: 2,
        explanation:
          'The shaded sector is $\\frac{72}{360} = \\frac{1}{5}$ of the circle, so the unshaded part is $1 - \\frac{1}{5} = \\frac{4}{5}$ of the circle.\nArea of the circle: $\\pi(10)^2 = 100\\pi$.\nUnshaded area $= \\frac{4}{5} \\cdot 100\\pi = 80\\pi$.\n"$20\\pi$" is the shaded sector, "$100\\pi$" is the whole circle, and "$16\\pi$" is the length of the major arc, not an area.',
        hint: 'What fraction of the full $360^\\circ$ is the shaded sector, and what fraction is left?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'You took $\\frac{4}{5}$ of the circumference ($20\\pi$), which is the length of the major arc, not an area. Area uses $\\pi r^2 = 100\\pi$.',
          },
          '1': {
            type: 'MISREAD',
            why: 'You found the area of the shaded sector, $\\frac{1}{5} \\cdot 100\\pi$. The question asks for the unshaded part.',
          },
          '3': {
            type: 'MISREAD',
            why: 'You found the area of the whole circle. Subtract the shaded sector, which is $\\frac{72}{360}$ of it.',
          },
        },
        figure: {
          file: 'circles-q401.svg',
          alt: 'A circle with center O and radius 10. Radii OA and OB form a 72° central angle, and the sector between them is shaded.',
        },
      },
      {
        id: 'q402',
        difficulty: 'MEDIUM',
        stem: 'In the $xy$-plane, the points $(-3, 4)$ and $(5, -2)$ are the endpoints of a diameter of a circle. Which equation represents the circle?',
        choices: [
          '$(x - 1)^2 + (y - 1)^2 = 100$',
          '$(x + 1)^2 + (y + 1)^2 = 25$',
          '$(x - 1)^2 + (y - 1)^2 = 25$',
          '$(x - 1)^2 + (y - 1)^2 = 5$',
        ],
        correct: 2,
        explanation:
          'The center is the midpoint of the diameter: $\\left(\\frac{-3 + 5}{2}, \\frac{4 + (-2)}{2}\\right) = (1, 1)$.\nThe diameter has length $\\sqrt{(5 - (-3))^2 + (-2 - 4)^2} = \\sqrt{64 + 36} = 10$, so $r = 5$ and $r^2 = 25$.\nThe equation is $(x - 1)^2 + (y - 1)^2 = 25$.\nCheck: for $(-3, 4)$, $(-4)^2 + 3^2 = 16 + 9 = 25$.',
        hint: 'The center of the circle is halfway between the endpoints of a diameter.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You squared the diameter, $10$. The right side of the equation is the square of the radius, $5^2 = 25$.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'You flipped the signs. A center of $(1, 1)$ gives $(x - 1)^2 + (y - 1)^2$.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'You put the radius $5$ on the right side. The equation needs the square of the radius, $25$.',
          },
        },
      },
      {
        id: 'q403',
        difficulty: 'MEDIUM',
        stem: 'In the figure, points $A$, $B$ and $C$ lie on the circle with center $O$, and angle $ACB$ measures $28^\\circ$. What is the measure of angle $OAB$, in degrees?',
        spr: {
          value: 62,
          display: '62',
        },
        explanation:
          'Inscribed angle $ACB$ and central angle $AOB$ intercept the same arc $AB$, so angle $AOB = 2 \\cdot 28^\\circ = 56^\\circ$.\nTriangle $AOB$ is isosceles because $OA$ and $OB$ are radii, so angles $OAB$ and $OBA$ are equal.\nAngle $OAB = \\frac{180 - 56}{2} = 62^\\circ$.',
        hint: 'How does central angle $AOB$ compare with inscribed angle $ACB$? Then look at triangle $AOB$.',
        sprTraps: [
          {
            value: 56,
            type: 'MISREAD',
            why: 'You found central angle $AOB = 56^\\circ$. The question asks for angle $OAB$ in isosceles triangle $AOB$.',
          },
          {
            value: 76,
            type: 'METHOD',
            why: 'You used $28^\\circ$ as the angle at $O$, giving $(180 - 28) \\div 2$. The central angle is twice the inscribed angle, $56^\\circ$.',
          },
          {
            value: 83,
            type: 'CONCEPT',
            why: 'You took the central angle as half of $28^\\circ$. A central angle is twice the inscribed angle on the same arc.',
          },
        ],
        figure: {
          file: 'circles-q403.svg',
          alt: 'A circle with center O. Points A and B are near the bottom of the circle and C is at the top. Chords CA, CB and AB are drawn, along with radii OA and OB. Angle ACB is labeled 28°.',
        },
      },
      {
        id: 'q404',
        difficulty: 'MEDIUM',
        stem: 'In the $xy$-plane, a circle has center $(4, -3)$ and is tangent to the $y$-axis. Which equation represents the circle?',
        choices: [
          '$(x - 4)^2 + (y + 3)^2 = 9$',
          '$(x - 4)^2 + (y + 3)^2 = 16$',
          '$(x + 4)^2 + (y - 3)^2 = 16$',
          '$(x - 4)^2 + (y + 3)^2 = 4$',
        ],
        correct: 1,
        explanation:
          'A circle tangent to the $y$-axis touches it at exactly one point, so the radius equals the horizontal distance from the center to the $y$-axis.\nThat distance is $4$, so $r = 4$ and $r^2 = 16$.\nThe equation is $(x - 4)^2 + (y + 3)^2 = 16$.\nCheck: the point of tangency $(0, -3)$ is on it, since $(0 - 4)^2 + 0^2 = 16$.\n"$9$" uses the distance to the $x$-axis instead.',
        hint: 'How far is the center from the $y$-axis?',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You used the distance $3$ from the center to the $x$-axis. Tangent to the $y$-axis means the radius is the horizontal distance, $4$.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'You flipped the signs. Center $(4, -3)$ gives $(x - 4)^2$ and $(y + 3)^2$.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'You put the radius $4$ on the right side. The equation needs the square of the radius, $16$.',
          },
        },
      },
      {
        id: 'q405',
        difficulty: 'HARD',
        stem: 'In the figure, a circle with center $P$ and radius $9$ and a circle with center $Q$ and radius $4$ are tangent to each other. Line $\\ell$ is tangent to the larger circle at $A$ and to the smaller circle at $B$. What is the length of $\\overline{AB}$?',
        choices: ['$5$', '$12$', '$13$', '$\\sqrt{194}$'],
        correct: 1,
        explanation:
          'Because the circles touch, $PQ = 9 + 4 = 13$.\nRadii $\\overline{PA}$ and $\\overline{QB}$ are perpendicular to line $\\ell$, so they are parallel.\nDraw a segment from $Q$ parallel to $\\ell$ to meet $\\overline{PA}$. It has length $AB$, and it meets $\\overline{PA}$ at a point $9 - 4 = 5$ below $P$.\nThis makes a right triangle with hypotenuse $PQ = 13$ and one leg $5$, so $AB = \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12$.\n"$13$" is the distance between the centers, not between the points of tangency.',
        hint: 'Draw a segment from $Q$ parallel to line $\\ell$ to make a right triangle with hypotenuse $\\overline{PQ}$.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You found the difference of the radii, $9 - 4 = 5$. That is one leg of the right triangle; $AB$ is the other leg.',
          },
          '2': {
            type: 'TRAP',
            why: 'You used $PQ = 13$. The centers are farther apart than $A$ and $B$, because radii $PA$ and $QB$ have different lengths.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'You added $13^2 + 5^2$, but $13$ is the hypotenuse. Subtract instead: $AB = \\sqrt{13^2 - 5^2}$.',
          },
        },
        figure: {
          file: 'circles-q405.svg',
          alt: 'Two circles touching each other, both resting on line ℓ. The larger has center P and radius 9 and touches ℓ at A; the smaller has center Q and radius 4 and touches ℓ at B. Radii PA and QB are perpendicular to ℓ. PQ is dashed.',
        },
      },
    ],
  },
};
