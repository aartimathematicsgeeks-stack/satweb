import type { SatBank } from '../types';

/** Extra geometry-and-trigonometry items (part a). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'geometry-and-trigonometry',
  items: {
    'area-volume': [
      {
        id: 'q101',
        difficulty: 'EASY',
        stem: 'In the figure, $D$ lies on $\\overline{AB}$ and $\\overline{CD}$ is perpendicular to $\\overline{AB}$. If $AB = 14$, $AC = 11$ and $CD = 9$, what is the area of triangle $ABC$?',
        choices: ['$126$', '$77$', '$34$', '$63$'],
        correct: 3,
        explanation:
          'The area of a triangle is $\\frac{1}{2}bh$, where $h$ is perpendicular to base $b$.\nBase $AB = 14$ and height $CD = 9$, so area $= \\frac{1}{2}(14)(9) = 63$.\n"$126$" leaves out the $\\frac{1}{2}$. "$77$" uses the slanted side $11$ as the height, and "$34$" just adds lengths.',
        hint: 'Which segment meets the base at a right angle?',
        traps: {
          '0': {
            type: 'METHOD',
            why: 'You multiplied base by height but forgot the factor of $\\frac{1}{2}$. A triangle is half of a $14$ by $9$ rectangle.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'You used the slanted side $AC = 11$ as the height. The height must be perpendicular to the base, which is $CD = 9$.',
          },
          '2': {
            type: 'METHOD',
            why: 'You added the three labeled lengths. Area is found by multiplying base and height, not by adding lengths.',
          },
        },
        figure: {
          file: 'area-volume-q101.svg',
          alt: 'Triangle ABC with base AB of length 14. Point D is on AB, and segment CD is perpendicular to AB with length 9. Side AC has length 11.',
        },
      },
      {
        id: 'q102',
        difficulty: 'EASY',
        stem: 'In the figure, $\\overline{PQ}$ is a diameter of the circle and $PQ = 10$. What is the area of the circle?',
        choices: ['$100\\pi$', '$10\\pi$', '$5\\pi$', '$25\\pi$'],
        correct: 3,
        explanation:
          'The radius is half the diameter: $r = 5$.\nArea $= \\pi r^2 = \\pi (5)^2 = 25\\pi$.\n"$100\\pi$" squares the diameter, "$10\\pi$" is the circumference, and "$5\\pi$" forgets to square.',
        hint: 'Find the radius before using the area formula.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'You used the diameter $10$ as the radius. The radius is half the diameter, $5$.',
          },
          '1': {
            type: 'MISREAD',
            why: 'You found the circumference, $\\pi d = 10\\pi$. Area uses $\\pi r^2$.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'You found the radius, $5$, but did not square it. Area is $\\pi (5)^2$.',
          },
        },
        figure: {
          file: 'area-volume-q102.svg',
          alt: 'A circle with diameter PQ drawn through the center. PQ has length 10.',
        },
      },
      {
        id: 'q103',
        difficulty: 'EASY',
        stem: 'A cube has a volume of $64$ cubic feet. What is the total surface area of the cube, in square feet?',
        choices: ['$16$', '$24$', '$96$', '$384$'],
        correct: 2,
        explanation:
          'The edge length $s$ satisfies $s^3 = 64$, so $s = 4$.\nEach face has area $4^2 = 16$, and there are $6$ faces: $6 \\cdot 16 = 96$ square feet.\n"$16$" is one face, and "$24$" is $6 \\cdot 4$, which forgets to square the edge.',
        hint: 'Find the edge length first, then think about how many faces a cube has.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You found the area of one face, $4^2 = 16$. A cube has six faces.',
          },
          '1': {
            type: 'CALCULATION',
            why: 'You multiplied the edge length by $6$ instead of multiplying the face area by $6$.',
          },
          '3': {
            type: 'METHOD',
            why: 'You multiplied the volume by $6$. Surface area is $6$ times the area of one face, $6 \\cdot 16$.',
          },
        },
      },
      {
        id: 'q104',
        difficulty: 'EASY',
        stem: 'The right triangular prism shown has bases that are right triangles with legs $3$ and $4$. The length of the prism is $10$. What is the volume of the prism?',
        choices: ['$120$', '$132$', '$20$', '$60$'],
        correct: 3,
        explanation:
          'Volume of a prism $=$ (area of base) $\\times$ (length).\nThe base is a right triangle with area $\\frac{1}{2}(3)(4) = 6$.\n$V = 6 \\cdot 10 = 60$.\n"$120$" treats the base as a rectangle, and "$20$" uses the pyramid formula.',
        hint: 'What shape is the base, and what is its area?',
        traps: {
          '0': {
            type: 'METHOD',
            why: 'You multiplied $3 \\cdot 4 \\cdot 10$ like a box. The base is a triangle, so its area is $\\frac{1}{2}(3)(4) = 6$.',
          },
          '1': {
            type: 'MISREAD',
            why: 'You found the surface area, $2(6) + (3 + 4 + 5)(10) = 132$. The question asks for volume.',
          },
          '2': {
            type: 'METHOD',
            why: "You used $\\frac{1}{3}Bh$, the pyramid formula. A prism's volume is the base area times the length.",
          },
        },
        figure: {
          file: 'area-volume-q104.svg',
          alt: 'A right triangular prism. Each triangular base is a right triangle with legs 3 and 4. The distance between the two bases, the length of the prism, is 10.',
        },
      },
      {
        id: 'q105',
        difficulty: 'MEDIUM',
        stem: 'The length of a rectangle is increased by $20\\%$, and the width of the rectangle is decreased by $20\\%$. How does the area of the new rectangle compare with the area of the original rectangle?',
        choices: [
          'It is the same.',
          'It is $20\\%$ less.',
          'It is $4\\%$ greater.',
          'It is $4\\%$ less.',
        ],
        correct: 3,
        explanation:
          'If the original area is $\\ell w$, the new area is $(1.2\\ell)(0.8w) = 0.96\\ell w$.\nSo the new area is $96\\%$ of the original, which is $4\\%$ less.\n"It is the same." assumes a $20\\%$ increase and a $20\\%$ decrease cancel; percent changes multiply instead.',
        hint: 'Write each new dimension as a multiple of the old one and multiply.',
        traps: {
          '0': {
            type: 'TRAP',
            why: 'The $20\\%$ changes do not cancel. They multiply: $1.2 \\times 0.8 = 0.96$, which is less than $1$.',
          },
          '1': {
            type: 'METHOD',
            why: 'You applied only the decrease. Both changes affect the area, so multiply $1.2$ and $0.8$.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'You got the size right but the direction wrong. $1.2 \\times 0.8 = 0.96$ means the area shrinks.',
          },
        },
      },
      {
        id: 'q106',
        difficulty: 'MEDIUM',
        stem: 'The figure shows a regular hexagon with side length $6$, divided into six congruent equilateral triangles. What is the area of the hexagon?',
        choices: ['$9\\sqrt{3}$', '$54\\sqrt{3}$', '$108\\sqrt{3}$', '$108$'],
        correct: 1,
        explanation:
          'Each equilateral triangle with side $6$ has height $3\\sqrt{3}$, so its area is $\\frac{1}{2}(6)(3\\sqrt{3}) = 9\\sqrt{3}$.\nThe hexagon is six such triangles: $6 \\cdot 9\\sqrt{3} = 54\\sqrt{3}$.\n"$9\\sqrt{3}$" is only one triangle, and "$108$" uses the side as the height.',
        hint: 'Find the area of one equilateral triangle, then count the triangles.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You found the area of one equilateral triangle, $9\\sqrt{3}$. The hexagon is made of six of them.',
          },
          '2': {
            type: 'METHOD',
            why: 'You left out the $\\frac{1}{2}$ in the triangle area, so your result is twice too large.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'You used $6$ as the height of each triangle. The height of an equilateral triangle with side $6$ is $3\\sqrt{3}$.',
          },
        },
        figure: {
          file: 'area-volume-q106.svg',
          alt: 'A regular hexagon with side length 6. Dashed segments from the center to each vertex divide it into six congruent equilateral triangles.',
        },
      },
      {
        id: 'q107',
        difficulty: 'MEDIUM',
        stem: 'Triangle $P$ is similar to triangle $Q$. The perimeter of triangle $P$ is $12$ and the perimeter of triangle $Q$ is $18$. If the area of triangle $P$ is $20$, what is the area of triangle $Q$?',
        choices: ['$30$', '$67.5$', '$45$', '$26$'],
        correct: 2,
        explanation:
          'The ratio of corresponding lengths (and perimeters) is $\\frac{18}{12} = 1.5$.\nAreas scale by the square of that ratio: $20 \\cdot 1.5^2 = 20 \\cdot 2.25 = 45$.\n"$30$" scales the area by $1.5$ as if it were a length.',
        hint: 'How does area change when every length is multiplied by the same number?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'You scaled the area by the length ratio $1.5$. Areas scale by the square of the length ratio, $1.5^2 = 2.25$.',
          },
          '1': {
            type: 'METHOD',
            why: 'You cubed the scale factor. Cubing is for volume; area scales by the square.',
          },
          '3': {
            type: 'METHOD',
            why: 'You added the difference in perimeters, $6$, to the area. Similar figures scale by multiplying, not adding.',
          },
        },
      },
      {
        id: 'q108',
        difficulty: 'MEDIUM',
        stem: 'A grain silo is shaped like a right circular cylinder with a hemisphere on top, as shown. The cylinder and the hemisphere each have radius $3$ meters, and the cylinder has height $7$ meters. The volume of the silo is $k\\pi$ cubic meters. What is the value of $k$?',
        spr: {
          value: 81,
          display: '81',
        },
        explanation:
          'Cylinder: $\\pi(3)^2(7) = 63\\pi$.\nHemisphere: $\\frac{1}{2} \\cdot \\frac{4}{3}\\pi(3)^3 = \\frac{1}{2}(36\\pi) = 18\\pi$.\nTotal: $63\\pi + 18\\pi = 81\\pi$, so $k = 81$.\nUsing a whole sphere on top gives $99$.',
        hint: 'Find the two volumes separately. A hemisphere is half of a sphere.',
        sprTraps: [
          {
            value: 99,
            type: 'CONCEPT',
            why: 'You added a whole sphere, $36\\pi$. The top is a hemisphere, half a sphere, so it adds $18\\pi$.',
          },
          {
            value: 63,
            type: 'MISREAD',
            why: 'You found only the cylinder. Add the volume of the hemisphere on top.',
          },
          {
            value: 72,
            type: 'CALCULATION',
            why: 'You took the hemisphere as $9\\pi$. Half of $\\frac{4}{3}\\pi(27) = 36\\pi$ is $18\\pi$.',
          },
        ],
        figure: {
          file: 'area-volume-q108.svg',
          alt: 'A silo made of a cylinder with radius 3 and height 7, with a hemisphere of radius 3 on top.',
        },
      },
      {
        id: 'q109',
        difficulty: 'MEDIUM',
        stem: 'A rectangular prism is changed in three ways: its length is doubled, its width is tripled, and its height is cut in half. The volume of the new prism is how many times the volume of the original prism?',
        choices: ['$4.5$', '$3$', '$6$', '$12$'],
        correct: 1,
        explanation:
          'New volume $= (2\\ell)(3w)(\\frac{1}{2}h) = 3\\ell w h$.\nThe new volume is $3$ times the original.\n"$6$" ignores the halved height, and "$4.5$" adds the factors instead of multiplying them.',
        hint: 'Write the new volume in terms of $\\ell$, $w$ and $h$.',
        traps: {
          '0': {
            type: 'METHOD',
            why: 'You added the scale factors $2 + 3 - 0.5$. Volume multiplies the dimensions, so multiply the factors.',
          },
          '2': {
            type: 'MISREAD',
            why: 'You ignored the height being cut in half. Include all three changes: $2 \\cdot 3 \\cdot \\frac{1}{2}$.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You doubled for the height instead of halving. Cutting in half multiplies the volume by $\\frac{1}{2}$.',
          },
        },
      },
      {
        id: 'q110',
        difficulty: 'HARD',
        stem: 'A right circular cylinder has radius $r$ and height $h$. A right circular cone has radius $2r$ and height $\\frac{h}{2}$. The volume of the cone is what fraction of the volume of the cylinder?',
        choices: ['$\\frac{2}{3}$', '$\\frac{1}{3}$', '$2$', '$\\frac{4}{3}$'],
        correct: 0,
        explanation:
          'Cone: $\\frac{1}{3}\\pi(2r)^2\\left(\\frac{h}{2}\\right) = \\frac{1}{3}\\pi(4r^2)\\left(\\frac{h}{2}\\right) = \\frac{2}{3}\\pi r^2 h$.\nCylinder: $\\pi r^2 h$.\nRatio: $\\frac{\\frac{2}{3}\\pi r^2 h}{\\pi r^2 h} = \\frac{2}{3}$.\n"$\\frac{1}{3}$" applies only when the cone and cylinder share the same radius and height. Doubling the radius multiplies the volume by $4$, and halving the height divides it by $2$.',
        hint: 'Substitute $2r$ and $\\frac{h}{2}$ into the cone formula and simplify.',
        traps: {
          '1': {
            type: 'CONCEPT',
            why: 'You assumed a cone is always one third of a cylinder. That holds only for the same radius and height; here both change.',
          },
          '2': {
            type: 'METHOD',
            why: 'You left out the $\\frac{1}{3}$ from the cone formula: $\\pi(2r)^2 \\cdot \\frac{h}{2} = 2\\pi r^2 h$.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You used height $h$ instead of $\\frac{h}{2}$ for the cone. Halving the height halves the volume.',
          },
        },
      },
      {
        id: 'q111',
        difficulty: 'HARD',
        stem: 'In the figure, a rectangle is inscribed in a semicircle with center $O$ and radius $5$. One side of the rectangle lies on the diameter, and its two upper vertices, including $P$, lie on the arc. The rectangle is $8$ units wide. What is the area of the rectangle?',
        choices: ['$32$', '$40$', '$24$', '$12$'],
        correct: 2,
        explanation:
          'The rectangle is centered at $O$, so $P$ is $4$ units to the right of $O$.\n$OP$ is a radius, so $OP = 5$. The height $h$ satisfies $4^2 + h^2 = 5^2$, giving $h = 3$.\nArea $= 8 \\cdot 3 = 24$.\n"$40$" uses the radius as the height, and "$32$" mixes up the legs of the $3$-$4$-$5$ triangle.',
        hint: 'Draw the radius from $O$ to the corner $P$. What right triangle do you see?',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'You found a height of $4$. With hypotenuse $OP = 5$ and horizontal leg $4$, the height is $\\sqrt{25 - 16} = 3$.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'You used the radius $5$ as the height. Only a point directly above $O$ is $5$ units up; the corners are lower.',
          },
          '3': {
            type: 'MISREAD',
            why: 'You found the area of only the right half of the rectangle, $4 \\cdot 3$.',
          },
        },
        figure: {
          file: 'area-volume-q111.svg',
          alt: 'A semicircle with center O on its diameter and radius 5. A rectangle of width 8 sits on the diameter, centered at O, with its upper corners, including P, on the arc. A dashed radius joins O to P.',
        },
      },
      {
        id: 'q112',
        difficulty: 'HARD',
        stem: 'The radius of a right circular cylinder is increased by $50\\%$, and its height is decreased by $40\\%$. By what percent does the volume of the cylinder change?',
        choices: [
          'It increases by $35\\%$.',
          'It increases by $10\\%$.',
          'It decreases by $10\\%$.',
          'It increases by $125\\%$.',
        ],
        correct: 0,
        explanation:
          '$V = \\pi r^2 h$. The new volume is $\\pi(1.5r)^2(0.6h) = (2.25)(0.6)\\pi r^2 h = 1.35\\pi r^2 h$.\n$1.35$ means the volume is $135\\%$ of the original, an increase of $35\\%$.\n"It decreases by $10\\%$." uses $1.5 \\times 0.6$ without squaring the radius factor.',
        hint: 'Replace $r$ with $1.5r$ and $h$ with $0.6h$ in the volume formula.',
        traps: {
          '1': {
            type: 'METHOD',
            why: 'You subtracted the percents, $50\\% - 40\\%$. Percent changes multiply, and the radius is squared.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'You multiplied $1.5 \\times 0.6 = 0.9$ but forgot that the radius is squared in $\\pi r^2 h$.',
          },
          '3': {
            type: 'MISREAD',
            why: 'You found the change from squaring the radius, $1.5^2 = 2.25$, but forgot the height decrease.',
          },
        },
      },
      {
        id: 'q113',
        difficulty: 'HARD',
        stem: 'In triangle $ABC$ shown, point $D$ lies on $\\overline{BC}$ so that $BD : DC = 2 : 3$, and point $E$ is the midpoint of $\\overline{AD}$. The area of triangle $ABC$ is $60$. What is the area of the shaded triangle $ABE$?',
        choices: ['$24$', '$12$', '$15$', '$18$'],
        correct: 1,
        explanation:
          'Triangles $ABD$ and $ABC$ share the height from $A$, so their areas compare like their bases: $\\frac{BD}{BC} = \\frac{2}{5}$.\nArea of $ABD = \\frac{2}{5}(60) = 24$.\nTriangles $ABE$ and $ABD$ share the height from $B$ to line $AD$, and $AE = \\frac{1}{2}AD$, so area of $ABE = \\frac{1}{2}(24) = 12$.\n"$24$" stops at triangle $ABD$.',
        hint: 'Triangles with the same height have areas in the same ratio as their bases.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You found the area of triangle $ABD$. Triangle $ABE$ is half of it, since $E$ is the midpoint of $AD$.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'You split $ABC$ in half at $D$ as if $D$ were the midpoint. $BD$ is $\\frac{2}{5}$ of $BC$, not $\\frac{1}{2}$.',
          },
          '3': {
            type: 'MISREAD',
            why: 'You used the $3$ parts of $DC$ instead of the $2$ parts of $BD$: half of $\\frac{3}{5}(60)$ is $18$.',
          },
        },
        figure: {
          file: 'area-volume-q113.svg',
          alt: 'Triangle ABC with point D on BC, where BD to DC is 2 to 3. Segment AD is drawn, E is the midpoint of AD, and segment BE is drawn. Triangle ABE is shaded.',
        },
      },
      {
        id: 'q114',
        difficulty: 'HARD',
        stem: 'A rectangular prism has a square base. The height of the prism is $3$ inches more than the length of an edge of the base, and the volume of the prism is $112$ cubic inches. What is the total surface area of the prism, in square inches?',
        spr: {
          value: 144,
          display: '144',
        },
        explanation:
          'Let the base edge be $x$. Then $x^2(x + 3) = 112$.\nTry whole numbers (or graph $y = x^3 + 3x^2$ and $y = 112$): $x = 4$ works, since $16 \\cdot 7 = 112$.\nSurface area $= 2(4^2) + 4(4 \\cdot 7) = 32 + 112 = 144$ square inches.\nCounting only one square face gives $128$.',
        hint: 'Write the volume as an equation in the base edge $x$ and look for a whole-number solution.',
        sprTraps: [
          {
            value: 112,
            type: 'MISREAD',
            why: 'You gave the volume. Once you know the edge is $4$ and the height is $7$, add the areas of all six faces.',
          },
          {
            value: 128,
            type: 'CALCULATION',
            why: 'You counted only one square face. A prism has a square top and bottom: $2(16) + 4(28)$.',
          },
        ],
      },
    ],
    'lines-angles-triangles': [
      {
        id: 'q101',
        difficulty: 'EASY',
        stem: 'In the figure, line $\\ell$ is parallel to line $m$, and both are cut by transversal $t$. What is the value of $x$?',
        choices: ['$72$', '$108$', '$18$', '$144$'],
        correct: 0,
        explanation:
          'The $72^\\circ$ angle and the $x^\\circ$ angle lie between $\\ell$ and $m$ on opposite sides of $t$, so they are alternate interior angles.\nBecause $\\ell \\parallel m$, alternate interior angles are congruent: $x = 72$.\n"$108$" would be correct only for angles on the same side of $t$.',
        hint: 'Are the two marked angles on the same side of the transversal or on opposite sides?',
        traps: {
          '1': {
            type: 'CONCEPT',
            why: 'You treated the angles as supplementary. These two are alternate interior angles, which are equal when the lines are parallel.',
          },
          '2': {
            type: 'METHOD',
            why: 'You subtracted $72$ from $90$. Nothing in the figure is a right angle; use the parallel lines instead.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You doubled $72$. Alternate interior angles are equal, so $x$ is the same as $72$.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q101.svg',
          alt: 'Parallel lines ℓ and m cut by transversal t. Between the lines, the angle at ℓ on the right of t is 72°, and the angle at m on the left of t is x°.',
        },
      },
      {
        id: 'q102',
        difficulty: 'EASY',
        stem: 'In triangle $ABC$ shown, angle $B$ measures $39^\\circ$ and angle $C$ measures $74^\\circ$. The measure of angle $A$ is $x^\\circ$. What is the value of $x$?',
        spr: {
          value: 67,
          display: '67',
        },
        explanation:
          'The angles of a triangle add up to $180^\\circ$.\n$x = 180 - 39 - 74 = 67$.\nAdding the given angles gives $113$, which is not the third angle.',
        hint: 'What do the three angles of any triangle add up to?',
        sprTraps: [
          {
            value: 113,
            type: 'MISREAD',
            why: 'You added the two given angles. Subtract their sum from $180$ to get the third angle.',
          },
          {
            value: 247,
            type: 'CONCEPT',
            why: 'You subtracted from $360$. The angles of a triangle add up to $180^\\circ$, not $360^\\circ$.',
          },
        ],
        figure: {
          file: 'lines-angles-triangles-q102.svg',
          alt: 'Triangle ABC. Angle B is 39°, angle C is 74°, and angle A is x°.',
        },
      },
      {
        id: 'q103',
        difficulty: 'EASY',
        stem: 'In the figure, two lines intersect. One of the angles formed measures $128^\\circ$. What is the value of $x$?',
        choices: ['$52$', '$128$', '$232$', '$38$'],
        correct: 0,
        explanation:
          'The $128^\\circ$ angle and the $x^\\circ$ angle are adjacent and together form a straight line (a linear pair).\nSo $x + 128 = 180$, which gives $x = 52$.\n"$128$" is the measure of the angle vertical to the $128^\\circ$ angle, not the adjacent one.',
        hint: 'Look at which angles together make a straight line.',
        traps: {
          '1': {
            type: 'CONCEPT',
            why: 'You used the vertical angle. The $x^\\circ$ angle is next to the $128^\\circ$ angle, so they form a straight line.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'You subtracted $128$ from $360$. Two adjacent angles on a straight line add to $180^\\circ$.',
          },
          '3': {
            type: 'METHOD',
            why: 'You subtracted $90$ from $128$. Angles that form a straight line add to $180$, not $90$.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q103.svg',
          alt: 'Two lines intersect at a point. One angle is 128°, and the angle next to it, sharing a side, is x°.',
        },
      },
      {
        id: 'q104',
        difficulty: 'EASY',
        stem: 'In triangle $PQR$ shown, $PQ = PR$ and angle $P$ measures $40^\\circ$. What is the value of $x$?',
        choices: ['$40$', '$140$', '$70$', '$100$'],
        correct: 2,
        explanation:
          'Since $PQ = PR$, the angles opposite those sides, angles $R$ and $Q$, are equal.\n$40 + x + x = 180$, so $2x = 140$ and $x = 70$.\n"$140$" is the total of both base angles, not one of them.',
        hint: 'Which angles of an isosceles triangle are equal?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'You assumed all three angles are equal. Only the two base angles, opposite the equal sides, are equal.',
          },
          '1': {
            type: 'MISREAD',
            why: 'You found the sum of the two base angles, $180 - 40$. Split it evenly between angles $Q$ and $R$.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You subtracted $40$ twice from $180$. Only one angle measures $40^\\circ$; the other two are equal base angles.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q104.svg',
          alt: 'Triangle PQR with PQ and PR marked equal. Angle P is 40°, and angle Q is x°.',
        },
      },
      {
        id: 'q105',
        difficulty: 'EASY',
        stem: 'What is the sum of the measures of the interior angles of a hexagon, in degrees?',
        choices: ['$1{,}080$', '$720$', '$360$', '$900$'],
        correct: 1,
        explanation:
          'Diagonals from one vertex split an $n$-sided polygon into $n - 2$ triangles.\nA hexagon has $6$ sides, so it splits into $4$ triangles: $4 \\cdot 180 = 720$.\n"$1{,}080$" uses $6 \\cdot 180$ and counts two triangles too many.',
        hint: 'How many triangles do you get by drawing every diagonal from one vertex?',
        traps: {
          '0': {
            type: 'METHOD',
            why: 'You multiplied $6 \\cdot 180$. The formula is $(n - 2) \\cdot 180$, because a hexagon splits into $4$ triangles.',
          },
          '2': {
            type: 'CONCEPT',
            why: '$360^\\circ$ is the sum of the exterior angles of any polygon, or the interior sum of a quadrilateral.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You used $n - 1$ instead of $n - 2$: $5 \\cdot 180 = 900$. That is the sum for a heptagon.',
          },
        },
      },
      {
        id: 'q106',
        difficulty: 'EASY',
        stem: 'In the figure, $B$, $C$ and $D$ lie on a line. Angle $B$ measures $45^\\circ$, angle $BAC$ measures $62^\\circ$, and angle $ACD$ measures $x^\\circ$. What is the value of $x$?',
        choices: ['$107$', '$73$', '$17$', '$135$'],
        correct: 0,
        explanation:
          'An exterior angle of a triangle equals the sum of the two interior angles that are not next to it.\n$x = 45 + 62 = 107$.\nCheck: angle $ACB = 180 - 107 = 73$, and $45 + 62 + 73 = 180$.\n"$73$" is the interior angle at $C$, not angle $ACD$.',
        hint: 'Angle $ACD$ is outside the triangle. Which two angles of the triangle are not next to it?',
        traps: {
          '1': {
            type: 'MISREAD',
            why: 'You found angle $ACB$, the interior angle at $C$. Angle $ACD$ is the exterior angle next to it.',
          },
          '2': {
            type: 'METHOD',
            why: 'You subtracted the two angles. An exterior angle equals the sum of the two remote interior angles.',
          },
          '3': {
            type: 'METHOD',
            why: 'You took $180 - 45$, using only one remote angle. Both remote interior angles add to the exterior angle.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q106.svg',
          alt: 'Triangle ABC with side BC extended past C to D. Angle B is 45°, angle BAC is 62°, and exterior angle ACD is x°.',
        },
      },
      {
        id: 'q107',
        difficulty: 'EASY',
        stem: 'In the figure, angle $ABC$ is a right angle and ray $BD$ lies inside it. Angle $ABD$ measures $(2x)^\\circ$ and angle $DBC$ measures $(x + 15)^\\circ$. What is the value of $x$?',
        choices: ['$55$', '$25$', '$50$', '$75$'],
        correct: 1,
        explanation:
          'The two angles together make the right angle: $2x + (x + 15) = 90$.\n$3x + 15 = 90$, so $3x = 75$ and $x = 25$.\n"$50$" is the measure of angle $ABD$, and "$55$" comes from using $180$ instead of $90$.',
        hint: 'The small square tells you the size of the whole angle.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'You set the angles equal to $180$. Angle $ABC$ is a right angle, so the two parts add to $90$.',
          },
          '2': {
            type: 'MISREAD',
            why: 'You found the measure of angle $ABD$, $2x = 50$. The question asks for $x$.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You subtracted $15$ from $90$ but did not divide by $3$. Solve $3x = 75$.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q107.svg',
          alt: 'Angle ABC is a right angle. Ray BD is inside it. Angle ABD is (2x)° and angle DBC is (x + 15)°.',
        },
      },
      {
        id: 'q108',
        difficulty: 'EASY',
        stem: 'In the figure, triangle $ABC$ is similar to triangle $DEF$, with $A$, $B$ and $C$ corresponding to $D$, $E$ and $F$. If $AB = 4$, $AC = 6$ and $DE = 10$, what is the length of $\\overline{DF}$?',
        choices: ['$12$', '$2.4$', '$25$', '$15$'],
        correct: 3,
        explanation:
          'The scale factor from triangle $ABC$ to triangle $DEF$ is $\\frac{DE}{AB} = \\frac{10}{4} = 2.5$.\n$DF$ corresponds to $AC$, so $DF = 2.5 \\cdot 6 = 15$.\n"$12$" adds $6$ to $6$, but similar triangles are related by multiplication.',
        hint: 'Find the scale factor from one pair of corresponding sides.',
        traps: {
          '0': {
            type: 'METHOD',
            why: 'You added $6$, the difference $10 - 4$, to $6$. Similar figures scale by multiplying, not by adding.',
          },
          '1': {
            type: 'CALCULATION',
            why: 'You flipped the ratio, multiplying $6$ by $\\frac{4}{10}$. The larger triangle has the longer sides.',
          },
          '2': {
            type: 'METHOD',
            why: 'You scaled $DE = 10$ instead of $AC = 6$. $DF$ corresponds to $AC$, so multiply $6$ by $2.5$.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q108.svg',
          alt: 'Two similar triangles. Triangle ABC has AB = 4 and AC = 6. Triangle DEF has DE = 10, and DF is unknown.',
        },
      },
      {
        id: 'q109',
        difficulty: 'EASY',
        stem: 'Two sides of a triangle have lengths $5$ and $9$. Which of the following could be the length of the third side?',
        choices: ['$7$', '$3$', '$4$', '$14$'],
        correct: 0,
        explanation:
          'By the triangle inequality, the third side $s$ must satisfy $9 - 5 < s < 9 + 5$, so $4 < s < 14$.\nOnly $7$ is strictly between $4$ and $14$.\n"$4$" and "$14$" are the boundary values; at those lengths the triangle collapses into a segment.',
        hint: 'The sum of any two sides must be greater than the third side.',
        traps: {
          '1': {
            type: 'CONCEPT',
            why: 'A side of $3$ is too short: $5 + 3 = 8$, which is less than $9$, so the sides cannot meet.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'With $4$, the two shorter sides add to exactly $9$, so they would lie flat. The sum must be greater than $9$.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'With $14$, the sides $5$ and $9$ add to exactly $14$, which makes a flat segment, not a triangle.',
          },
        },
      },
      {
        id: 'q110',
        difficulty: 'EASY',
        stem: 'In the figure, line $\\ell$ is parallel to line $m$, and transversal $t$ crosses both. The angle above $\\ell$ on the right of $t$ measures $95^\\circ$, and the corresponding angle above $m$ measures $(x + 20)^\\circ$. What is the value of $x$?',
        spr: {
          value: 75,
          display: '75',
        },
        explanation:
          'The two angles are in the same position at each intersection, so they are corresponding angles.\nCorresponding angles formed by parallel lines are equal: $x + 20 = 95$, so $x = 75$.\nTreating them as supplementary gives $65$.',
        hint: 'Compare the positions of the two marked angles at their intersections.',
        sprTraps: [
          {
            value: 95,
            type: 'MISREAD',
            why: 'You gave the measure of the angle. The question asks for $x$, where $x + 20 = 95$.',
          },
          {
            value: 65,
            type: 'CONCEPT',
            why: 'You made the angles supplementary. Corresponding angles are equal, not supplementary.',
          },
          {
            value: 115,
            type: 'CALCULATION',
            why: 'You added $20$ instead of subtracting it. Solve $x + 20 = 95$.',
          },
        ],
        figure: {
          file: 'lines-angles-triangles-q110.svg',
          alt: 'Parallel lines ℓ and m cut by transversal t. At ℓ, the angle above the line to the right of t is 95°. At m, the angle in the same position is (x + 20)°.',
        },
      },
      {
        id: 'q111',
        difficulty: 'MEDIUM',
        stem: 'In the figure, $\\overline{AB}$ is parallel to $\\overline{CD}$, and segments $\\overline{AD}$ and $\\overline{BC}$ intersect at $E$. If $AB = 8$, $AE = 6$ and $ED = 9$, what is the length of $\\overline{CD}$?',
        choices: ['$12$', '$\\frac{16}{3}$', '$11$', '$9$'],
        correct: 0,
        explanation:
          'Because $\\overline{AB} \\parallel \\overline{CD}$, alternate interior angles are equal ($\\angle BAE = \\angle CDE$), and the vertical angles at $E$ are equal. So triangle $ABE$ is similar to triangle $DCE$.\n$\\overline{AE}$ corresponds to $\\overline{DE}$, and $\\overline{AB}$ corresponds to $\\overline{DC}$: $\\frac{CD}{AB} = \\frac{DE}{AE} = \\frac{9}{6} = 1.5$.\n$CD = 1.5 \\cdot 8 = 12$.\n"$\\frac{16}{3}$" uses the ratio upside down.',
        hint: 'Find two triangles that share the angle at $E$. Why are they similar?',
        traps: {
          '1': {
            type: 'CALCULATION',
            why: 'You used the ratio $\\frac{6}{9}$ instead of $\\frac{9}{6}$. $\\overline{ED}$ is longer than $\\overline{AE}$, so $\\overline{CD}$ is longer than $\\overline{AB}$.',
          },
          '2': {
            type: 'METHOD',
            why: 'You added $3$, the difference $9 - 6$, to $8$. Similar triangles scale by a factor, not by adding.',
          },
          '3': {
            type: 'TRAP',
            why: 'You assumed $CD = ED$. Nothing makes triangle $CED$ isosceles; use the similar triangles.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q111.svg',
          alt: 'Segments AB and CD are parallel, with AB on top. Segments AD and BC cross at E. AB = 8, AE = 6, ED = 9, and CD is unknown.',
        },
      },
      {
        id: 'q112',
        difficulty: 'HARD',
        stem: 'The sum of the interior angles of a convex polygon is $4$ times the sum of its exterior angles (one exterior angle at each vertex). How many sides does the polygon have?',
        choices: ['$8$', '$6$', '$4$', '$10$'],
        correct: 3,
        explanation:
          'The exterior angles of any convex polygon add to $360^\\circ$, so the interior angles add to $4 \\cdot 360 = 1{,}440^\\circ$.\n$(n - 2) \\cdot 180 = 1{,}440$, so $n - 2 = 8$ and $n = 10$.\n"$8$" is $n - 2$, the number of triangles, not the number of sides.',
        hint: 'What is the sum of the exterior angles of every convex polygon?',
        traps: {
          '0': {
            type: 'METHOD',
            why: 'You used $180n$ for the interior sum, or stopped at $n - 2 = 8$. Solve $(n - 2) \\cdot 180 = 1{,}440$ all the way.',
          },
          '1': {
            type: 'CALCULATION',
            why: 'You subtracted $2$ instead of adding it. From $n - 2 = 8$, you get $n = 10$.',
          },
          '2': {
            type: 'MISREAD',
            why: 'You gave the ratio $4$. The question asks for the number of sides.',
          },
        },
      },
      {
        id: 'q113',
        difficulty: 'MEDIUM',
        stem: 'A triangle has side lengths $6$, $9$ and $12$. A second triangle is similar to the first, and its longest side has length $20$. What is the perimeter of the second triangle?',
        choices: ['$27$', '$75$', '$51$', '$45$'],
        correct: 3,
        explanation:
          'The longest sides correspond, so the scale factor is $\\frac{20}{12} = \\frac{5}{3}$.\nThe sides of the second triangle are $10$, $15$ and $20$, so the perimeter is $45$.\nEquivalently, $27 \\cdot \\frac{5}{3} = 45$.\n"$75$" squares the scale factor, which is correct for area, not perimeter.',
        hint: 'Which side of the first triangle corresponds to the side of length $20$?',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You found the perimeter of the first triangle. Scale it by $\\frac{20}{12}$ to get the second.',
          },
          '1': {
            type: 'METHOD',
            why: 'You multiplied by the square of the scale factor. Perimeter is a length, so it scales by $\\frac{5}{3}$ itself.',
          },
          '2': {
            type: 'METHOD',
            why: 'You added $8$ to every side because $20 - 12 = 8$. Similar triangles scale by multiplying.',
          },
        },
      },
      {
        id: 'q114',
        difficulty: 'MEDIUM',
        stem: 'The figure shows a regular octagon. What is the value of $x$, the measure of one interior angle, in degrees?',
        spr: {
          value: 135,
          display: '135',
        },
        explanation:
          'The interior angles of an octagon add to $(8 - 2) \\cdot 180 = 1{,}080^\\circ$.\nA regular octagon has $8$ equal angles: $\\frac{1{,}080}{8} = 135$.\nAlternatively, each exterior angle is $\\frac{360}{8} = 45^\\circ$, so each interior angle is $180 - 45 = 135^\\circ$.',
        hint: 'Find the total of the interior angles first, or start from the exterior angles.',
        sprTraps: [
          {
            value: 1080,
            type: 'MISREAD',
            why: 'You found the sum of all eight interior angles. Divide by $8$ to get one angle.',
          },
          {
            value: 45,
            type: 'MISREAD',
            why: 'You found the exterior angle, $\\frac{360}{8}$. The interior angle is $180 - 45$.',
          },
          {
            value: 157.5,
            type: 'METHOD',
            why: 'You used $(8 - 1) \\cdot 180 = 1{,}260$ for the angle sum, then divided by 8. The formula is $(n - 2) \\cdot 180$.',
          },
        ],
        figure: {
          file: 'lines-angles-triangles-q114.svg',
          alt: 'A regular octagon with one interior angle labeled x°.',
        },
      },
    ],
    'right-triangles-trigonometry': [
      {
        id: 'q101',
        difficulty: 'EASY',
        stem: 'In right triangle $ABC$ shown, the right angle is at $C$, $AC = 8$ and $BC = 15$. What is the length of $\\overline{AB}$?',
        choices: ['$23$', '$17$', '$\\sqrt{161}$', '$289$'],
        correct: 1,
        explanation:
          '$\\overline{AB}$ is the hypotenuse, so $AB^2 = 8^2 + 15^2 = 64 + 225 = 289$.\n$AB = \\sqrt{289} = 17$.\n"$23$" adds the legs, and "$289$" is $AB^2$, not $AB$.',
        hint: 'Which side is across from the right angle?',
        traps: {
          '0': {
            type: 'METHOD',
            why: 'You added the legs. The Pythagorean theorem adds the squares of the legs: $8^2 + 15^2$.',
          },
          '2': {
            type: 'METHOD',
            why: 'You subtracted the squares, $15^2 - 8^2$. Subtract only when you know the hypotenuse and want a leg.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You found $AB^2 = 289$ but did not take the square root.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q101.svg',
          alt: 'Right triangle ABC with the right angle at C. Leg AC is 8 and leg BC is 15.',
        },
      },
      {
        id: 'q102',
        difficulty: 'EASY',
        stem: 'In right triangle $ABC$ shown, angle $C$ is a right angle, angle $B$ measures $30^\\circ$, and $AC = 5$. What is the length of $\\overline{AB}$?',
        spr: {
          value: 10,
          display: '10',
        },
        explanation:
          'In a $30^\\circ$-$60^\\circ$-$90^\\circ$ triangle, the hypotenuse is twice the side opposite the $30^\\circ$ angle.\n$AC = 5$ is opposite the $30^\\circ$ angle at $B$, so $AB = 2 \\cdot 5 = 10$.\n$5\\sqrt{3} \\approx 8.66$ is the other leg, $BC$.',
        hint: 'Which side is opposite the $30^\\circ$ angle?',
        sprTraps: [
          {
            value: 8.66,
            type: 'CONCEPT',
            why: '$5\\sqrt{3}$ is the longer leg $BC$. The hypotenuse is twice the shortest side.',
          },
          {
            value: 2.5,
            type: 'CONCEPT',
            why: 'You halved $5$. The side opposite $30^\\circ$ is half the hypotenuse, so the hypotenuse is double it.',
          },
        ],
        figure: {
          file: 'right-triangles-trigonometry-q102.svg',
          alt: 'Right triangle ABC with the right angle at C. Angle B is 30 degrees and leg AC is 5.',
        },
      },
      {
        id: 'q103',
        difficulty: 'EASY',
        stem: 'In the right triangle shown, what is the value of $\\sin\\theta$?',
        choices: ['$\\frac{40}{41}$', '$\\frac{9}{41}$', '$\\frac{9}{40}$', '$\\frac{41}{9}$'],
        correct: 1,
        explanation:
          'The side opposite $\\theta$ is $9$, and the hypotenuse is $41$.\n$\\sin\\theta = \\frac{\\text{opposite}}{\\text{hypotenuse}} = \\frac{9}{41}$.\n"$\\frac{40}{41}$" is the cosine, and "$\\frac{9}{40}$" is the tangent.',
        hint: 'Which side is across from the angle marked $\\theta$?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: '$\\frac{40}{41}$ is $\\cos\\theta$, adjacent over hypotenuse. Sine uses the side opposite $\\theta$.',
          },
          '2': {
            type: 'METHOD',
            why: '$\\frac{9}{40}$ is $\\tan\\theta$, opposite over adjacent. Sine divides by the hypotenuse.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You flipped the ratio. Sine is opposite over hypotenuse, so it is less than $1$.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q103.svg',
          alt: 'A right triangle with legs 9 and 40 and hypotenuse 41. Angle θ is at the vertex where the leg of length 40 meets the hypotenuse, so the side opposite θ is 9.',
        },
      },
      {
        id: 'q104',
        difficulty: 'EASY',
        stem: 'In right triangle $ABC$ shown, angle $C$ is a right angle, angle $B$ measures $45^\\circ$, and $AC = 7$. What is the length of $\\overline{AB}$?',
        choices: ['$14$', '$7\\sqrt{3}$', '$7\\sqrt{2}$', '$\\frac{7\\sqrt{2}}{2}$'],
        correct: 2,
        explanation:
          'Angle $A = 180^\\circ - 90^\\circ - 45^\\circ = 45^\\circ$, so the triangle is isosceles with $BC = AC = 7$.\n$AB = \\sqrt{7^2 + 7^2} = 7\\sqrt{2}$.\n"$14$" uses the $30^\\circ$-$60^\\circ$-$90^\\circ$ rule, and "$\\frac{7\\sqrt{2}}{2}$" divides instead of multiplying.',
        hint: 'What is the measure of angle $A$? What does that tell you about $BC$?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'You doubled the leg, which is the rule for the side opposite $30^\\circ$. In a $45^\\circ$-$45^\\circ$-$90^\\circ$ triangle, multiply a leg by $\\sqrt{2}$.',
          },
          '1': {
            type: 'CONCEPT',
            why: '$\\sqrt{3}$ belongs to $30^\\circ$-$60^\\circ$-$90^\\circ$ triangles. With two $45^\\circ$ angles, the hypotenuse is leg $\\times \\sqrt{2}$.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You divided by $\\sqrt{2}$. That finds a leg from the hypotenuse; here you know a leg and want the hypotenuse.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q104.svg',
          alt: 'Right triangle ABC with the right angle at C. Angle B is 45 degrees and leg AC is 7.',
        },
      },
      {
        id: 'q105',
        difficulty: 'MEDIUM',
        stem: 'In the $xy$-plane shown, point $P$ lies on the circle of radius $1$ centered at the origin $O$. Segment $\\overline{OP}$ makes an angle of $\\frac{2\\pi}{3}$ radians, measured counterclockwise from the positive $x$-axis. What is the $x$-coordinate of $P$?',
        spr: {
          value: -0.5,
          display: '-1/2',
        },
        explanation:
          'On the unit circle, the point at angle $\\theta$ is $(\\cos\\theta, \\sin\\theta)$.\n$\\frac{2\\pi}{3}$ radians is $120^\\circ$, which is $60^\\circ$ short of the negative $x$-axis. So $\\cos\\frac{2\\pi}{3} = -\\cos 60^\\circ = -\\frac{1}{2}$.\n$P$ is in the second quadrant, so its $x$-coordinate must be negative. Entering $\\frac{1}{2}$ misses the sign.',
        hint: 'Which quadrant is $P$ in? What sign must its $x$-coordinate have?',
        sprTraps: [
          {
            value: 0.5,
            type: 'CALCULATION',
            why: 'You found the right size but the wrong sign. $P$ is left of the $y$-axis, so its $x$-coordinate is negative.',
          },
          {
            value: 0.866,
            type: 'MISREAD',
            why: '$\\frac{\\sqrt{3}}{2} \\approx 0.866$ is the $y$-coordinate, $\\sin\\frac{2\\pi}{3}$. The $x$-coordinate is the cosine.',
          },
        ],
        figure: {
          file: 'right-triangles-trigonometry-q105.svg',
          alt: 'A circle of radius 1 centered at the origin O. Point P is on the circle in the second quadrant, and an arc marks the angle 2π/3 from the positive x-axis to segment OP.',
        },
      },
      {
        id: 'q106',
        difficulty: 'HARD',
        stem: 'In right triangle $ABC$, angle $C$ is a right angle and $\\tan A = \\frac{3}{4}$. The perimeter of the triangle is $60$. What is the area of the triangle?',
        spr: {
          value: 150,
          display: '150',
        },
        explanation:
          '$\\tan A = \\frac{BC}{AC} = \\frac{3}{4}$, so $BC = 3k$ and $AC = 4k$ for some $k > 0$, and $AB = \\sqrt{(3k)^2 + (4k)^2} = 5k$.\nPerimeter: $3k + 4k + 5k = 12k = 60$, so $k = 5$.\nThe legs are $15$ and $20$, so the area is $\\frac{1}{2}(15)(20) = 150$.\nForgetting the $\\frac{1}{2}$ gives $300$.',
        hint: 'A tangent of $\\frac{3}{4}$ says the legs are $3k$ and $4k$. What is the hypotenuse?',
        sprTraps: [
          {
            value: 300,
            type: 'CALCULATION',
            why: "You multiplied the legs $15 \\cdot 20$ but forgot that a triangle's area is half of that.",
          },
          {
            value: 6,
            type: 'MISREAD',
            why: 'You used legs $3$ and $4$ directly. Those only give the ratio; the perimeter $60$ tells you to scale them by $5$.',
          },
        ],
      },
      {
        id: 'q107',
        difficulty: 'MEDIUM',
        stem: 'From the top of a lighthouse $60$ meters tall, the angle of depression to a boat on the water is $30^\\circ$, as shown. What is the horizontal distance from the base of the lighthouse to the boat, in meters?',
        choices: ['$20\\sqrt{3}$', '$120$', '$60\\sqrt{3}$', '$30$'],
        correct: 2,
        explanation:
          'The angle of depression equals the angle of elevation from the boat, so the angle at the boat is $30^\\circ$.\nThe height $60$ is opposite that $30^\\circ$ angle, so it is the short leg of a $30^\\circ$-$60^\\circ$-$90^\\circ$ triangle.\nThe distance along the water is the long leg: $60\\sqrt{3}$ meters (about $104$ meters).\n"$120$" is the hypotenuse, and "$20\\sqrt{3}$" puts the $30^\\circ$ angle at the top of the lighthouse.',
        hint: 'The angle of depression from the top equals the angle of elevation from the boat.',
        traps: {
          '0': {
            type: 'METHOD',
            why: 'You used $60 \\tan 30^\\circ$. The angle at the boat is $30^\\circ$, and the $60$ m side is opposite it, so distance $= \\frac{60}{\\tan 30^\\circ}$.',
          },
          '1': {
            type: 'MISREAD',
            why: '$120$ is the line of sight from the top of the lighthouse to the boat. The question asks for the distance along the water.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'You halved $60$, as if $60$ were the hypotenuse. The height $60$ is the short leg, opposite $30^\\circ$, so the distance is $60\\sqrt{3}$.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q107.svg',
          alt: 'A lighthouse 60 m tall stands on the shore. From its top, a line of sight goes down to a boat at a 30 degree angle of depression below the horizontal.',
        },
      },
      {
        id: 'q108',
        difficulty: 'EASY',
        stem: 'In triangle $PQR$ shown, angle $Q$ is a right angle, $PQ = 20$, $QR = 21$ and $PR = 29$. What is the value of $\\cos R$?',
        choices: ['$\\frac{20}{29}$', '$\\frac{21}{20}$', '$\\frac{21}{29}$', '$\\frac{20}{21}$'],
        correct: 2,
        explanation:
          'The side adjacent to angle $R$ (other than the hypotenuse) is $QR = 21$. The hypotenuse is $PR = 29$.\n$\\cos R = \\frac{21}{29}$.\n"$\\frac{20}{29}$" is $\\sin R$, and "$\\frac{20}{21}$" is $\\tan R$.',
        hint: 'Find the leg that touches vertex $R$.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: '$\\frac{20}{29}$ is $\\sin R$, because $PQ$ is opposite angle $R$. Cosine uses the adjacent side, $QR$.',
          },
          '1': {
            type: 'METHOD',
            why: 'You put the adjacent side over the opposite side. Cosine divides by the hypotenuse, $29$.',
          },
          '3': {
            type: 'METHOD',
            why: '$\\frac{20}{21}$ is $\\tan R$. Cosine is adjacent over hypotenuse.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q108.svg',
          alt: 'Right triangle PQR with the right angle at Q. PQ is 20, QR is 21, and hypotenuse PR is 29.',
        },
      },
      {
        id: 'q109',
        difficulty: 'MEDIUM',
        stem: 'In triangle $XYZ$ shown, angle $Y$ is a right angle, $XZ = 30$ and $\\sin X = 0.4$. What is the length of $\\overline{YZ}$?',
        choices: ['$75$', '$12$', '$18$', '$6\\sqrt{21}$'],
        correct: 1,
        explanation:
          '$\\overline{YZ}$ is opposite angle $X$, and $\\overline{XZ}$ is the hypotenuse.\n$\\sin X = \\frac{YZ}{XZ}$, so $YZ = 30 \\cdot 0.4 = 12$.\n"$75$" divides instead of multiplying, and "$6\\sqrt{21}$" is the other leg.',
        hint: 'Write $\\sin X$ as a ratio of two sides of this triangle.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'You divided $30$ by $0.4$. Since $\\sin X = \\frac{YZ}{XZ}$, multiply: $YZ = 30 \\cdot 0.4$.',
          },
          '2': {
            type: 'METHOD',
            why: 'You subtracted $12$ from $30$. Side lengths in a right triangle are related by squares, and $YZ$ is just $30 \\sin X$.',
          },
          '3': {
            type: 'MISREAD',
            why: '$6\\sqrt{21}$ is $XY$, the side adjacent to angle $X$. $\\overline{YZ}$ is the side opposite $X$.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q109.svg',
          alt: 'Right triangle XYZ with the right angle at Y. Hypotenuse XZ is 30.',
        },
      },
      {
        id: 'q110',
        difficulty: 'MEDIUM',
        stem: 'A loading ramp makes an angle $\\theta$ with the level ground, as shown, where $\\cos\\theta = 0.96$. The ramp covers a horizontal distance of $24$ feet. What is the length $\\ell$ of the ramp, in feet?',
        choices: ['$23.04$', '$7$', '$25$', '$24$'],
        correct: 2,
        explanation:
          'The horizontal distance is adjacent to $\\theta$, and the ramp is the hypotenuse: $\\cos\\theta = \\frac{24}{\\ell}$.\n$\\ell = \\frac{24}{0.96} = 25$ feet.\n"$23.04$" multiplies instead of dividing, which would make the hypotenuse shorter than a leg.',
        hint: 'Write $\\cos\\theta$ as a ratio involving $\\ell$, then solve.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'You multiplied $24 \\cdot 0.96$. Since $\\cos\\theta = \\frac{24}{\\ell}$, divide: $\\ell = \\frac{24}{0.96}$.',
          },
          '1': {
            type: 'MISREAD',
            why: "$7$ feet is the vertical rise of the ramp. The question asks for the ramp's length.",
          },
          '3': {
            type: 'CONCEPT',
            why: 'The ramp is the hypotenuse, so it is longer than the horizontal leg of $24$ feet.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q110.svg',
          alt: 'A right triangle showing a ramp of length ℓ, a horizontal ground distance of 24 ft, and a vertical rise. The ramp makes angle θ with the ground.',
        },
      },
      {
        id: 'q111',
        difficulty: 'HARD',
        stem: 'The rectangular box shown has a base that is $8$ centimeters by $6$ centimeters and a height of $h$ centimeters. The dashed diagonal, from a bottom corner through the inside of the box to the opposite top corner, has length $26$ centimeters. What is the value of $h$?',
        spr: {
          value: 24,
          display: '24',
        },
        explanation:
          'The diagonal of the base is $\\sqrt{8^2 + 6^2} = 10$.\nThat base diagonal, the height $h$ and the box diagonal form a right triangle: $10^2 + h^2 = 26^2$.\n$h^2 = 676 - 100 = 576$, so $h = 24$.\nSubtracting lengths, $26 - 10$, gives $16$, which is not how right triangles work.',
        hint: 'The box diagonal is the hypotenuse of a right triangle whose legs are a base diagonal and the height.',
        sprTraps: [
          {
            value: 16,
            type: 'METHOD',
            why: 'You subtracted $26 - 10$. Use squares: $h^2 = 26^2 - 10^2$.',
          },
          {
            value: 576,
            type: 'CALCULATION',
            why: 'You found $h^2 = 576$. Take the square root to get $h$.',
          },
        ],
        figure: {
          file: 'right-triangles-trigonometry-q111.svg',
          alt: 'A rectangular box with base 8 cm by 6 cm and height h. A dashed diagonal of length 26 cm runs through the inside from a bottom corner to the opposite top corner.',
        },
      },
      {
        id: 'q112',
        difficulty: 'EASY',
        stem: 'Which of the following is equal to $\\frac{3\\pi}{2}$ radians?',
        choices: ['$270^\\circ$', '$135^\\circ$', '$540^\\circ$', '$4.71^\\circ$'],
        correct: 0,
        explanation:
          '$\\pi$ radians $= 180^\\circ$, so $\\frac{3\\pi}{2}$ radians $= \\frac{3}{2} \\cdot 180^\\circ = 270^\\circ$.\n"$540^\\circ$" treats $\\pi$ as $360^\\circ$, and "$4.71^\\circ$" just writes the radian value with a degree sign.',
        hint: 'Replace $\\pi$ with $180^\\circ$.',
        traps: {
          '1': {
            type: 'CONCEPT',
            why: 'You used $\\pi$ radians $= 90^\\circ$. A half turn, $\\pi$ radians, is $180^\\circ$.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'You used $\\pi$ radians $= 360^\\circ$. A full turn is $2\\pi$ radians, so $\\pi$ radians is $180^\\circ$.',
          },
          '3': {
            type: 'MISREAD',
            why: '$4.71$ is the radian measure as a decimal, not a number of degrees.',
          },
        },
      },
      {
        id: 'q113',
        difficulty: 'MEDIUM',
        stem: 'In rectangle $ABCD$ shown, $BC = 7$ and diagonal $\\overline{AC}$ makes a $30^\\circ$ angle with side $\\overline{DC}$. What is the length of $\\overline{DC}$?',
        choices: ['$14$', '$\\frac{7\\sqrt{3}}{3}$', '$7\\sqrt{3}$', '$7\\sqrt{2}$'],
        correct: 2,
        explanation:
          'In right triangle $ADC$, $AD = BC = 7$ is opposite the $30^\\circ$ angle at $C$, so it is the short leg.\nThe long leg is $DC = 7\\sqrt{3}$, and the hypotenuse is $AC = 14$.\n"$14$" is the diagonal, and "$\\frac{7\\sqrt{3}}{3}$" divides by $\\sqrt{3}$.',
        hint: 'Which side of triangle $ADC$ is opposite the $30^\\circ$ angle?',
        traps: {
          '0': {
            type: 'MISREAD',
            why: '$14$ is the diagonal $AC$, the hypotenuse. $\\overline{DC}$ is the longer leg.',
          },
          '1': {
            type: 'CALCULATION',
            why: 'You divided by $\\sqrt{3}$ instead of multiplying. $\\overline{DC}$ is next to the $30^\\circ$ angle, so it is the longer leg.',
          },
          '3': {
            type: 'CONCEPT',
            why: '$\\sqrt{2}$ applies to $45^\\circ$ angles. Triangle $ADC$ has angles $30^\\circ$, $60^\\circ$ and $90^\\circ$.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q113.svg',
          alt: 'Rectangle ABCD with BC = 7. Diagonal AC makes a 30 degree angle with side DC at vertex C.',
        },
      },
      {
        id: 'q114',
        difficulty: 'HARD',
        stem: 'In the $xy$-plane shown, angle $\\theta$ is in standard position, and its terminal side passes through the point $(-5, 12)$. What is the value of $\\sin(\\theta + \\pi)$?',
        choices: ['$\\frac{12}{13}$', '$-\\frac{5}{13}$', '$\\frac{5}{13}$', '$-\\frac{12}{13}$'],
        correct: 3,
        explanation:
          'The distance from the origin to $(-5, 12)$ is $\\sqrt{25 + 144} = 13$, so $\\sin\\theta = \\frac{12}{13}$.\nAdding $\\pi$ rotates the terminal side $180^\\circ$ to pass through $(5, -12)$, so $\\sin(\\theta + \\pi) = -\\sin\\theta = -\\frac{12}{13}$.\n"$\\frac{12}{13}$" forgets that a half turn flips the sign.',
        hint: 'Where does the terminal side point after you rotate it a half turn?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: '$\\frac{12}{13}$ is $\\sin\\theta$. Adding $\\pi$ turns the angle halfway around, which changes the sign of the sine.',
          },
          '1': {
            type: 'MISREAD',
            why: '$-\\frac{5}{13}$ is $\\cos\\theta$. The question asks for a sine, which comes from the $y$-coordinate.',
          },
          '2': {
            type: 'CALCULATION',
            why: '$\\frac{5}{13}$ is $\\cos(\\theta + \\pi)$, the negated $x$-coordinate ratio. Sine uses the $y$-coordinate, $12$.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q114.svg',
          alt: 'In the xy-plane, a ray from the origin passes through the point (−5, 12) in the second quadrant. An arc marks angle θ from the positive x-axis to the ray.',
        },
      },
    ],
    circles: [
      {
        id: 'q101',
        difficulty: 'MEDIUM',
        stem: 'In the figure, $O$ is the center of a circle with radius $10$. Chord $AB$ is $6$ units from $O$: segment $OM$ is perpendicular to $\\overline{AB}$ at $M$, and $OM = 6$. What is the length of chord $AB$?',
        spr: {
          value: 16,
          display: '16',
        },
        explanation:
          'A perpendicular from the center to a chord bisects the chord, so $AM = MB$.\nIn right triangle $OMB$: $MB = \\sqrt{10^2 - 6^2} = \\sqrt{64} = 8$.\n$AB = 2 \\cdot 8 = 16$.\nStopping at $MB$ gives $8$.',
        hint: 'Look at right triangle $OMB$. How is $MB$ related to $AB$?',
        sprTraps: [
          {
            value: 8,
            type: 'MISREAD',
            why: 'You found $MB$, half of the chord. The perpendicular from the center bisects $AB$, so double it.',
          },
          {
            value: 23.32,
            type: 'CALCULATION',
            why: 'You added the squares, $\\sqrt{100 + 36}$. The radius $10$ is the hypotenuse, so subtract: $\\sqrt{100 - 36}$.',
          },
          {
            value: 4,
            type: 'METHOD',
            why: 'You subtracted the lengths, $10 - 6$. Use the Pythagorean theorem in triangle $OMB$.',
          },
        ],
        figure: {
          file: 'circles-q101.svg',
          alt: 'A circle with center O and radius 10, with radius OB drawn. Chord AB has midpoint M, and segment OM is perpendicular to AB with length 6.',
        },
      },
      {
        id: 'q102',
        difficulty: 'MEDIUM',
        stem: 'In the $xy$-plane, the graph of $x^2 + y^2 + 6x - 10y + 18 = 0$ is a circle. What are the center and radius of the circle?',
        choices: [
          'Center $(3, -5)$, radius $4$',
          'Center $(-3, 5)$, radius $16$',
          'Center $(-3, 5)$, radius $4$',
          'Center $(-3, 5)$, radius $\\sqrt{52}$',
        ],
        correct: 2,
        explanation:
          'Group and complete the square: $(x^2 + 6x + 9) + (y^2 - 10y + 25) = -18 + 9 + 25$.\nSo $(x + 3)^2 + (y - 5)^2 = 16$.\nThe center is $(-3, 5)$ and the radius is $\\sqrt{16} = 4$.\n"Center $(-3, 5)$, radius $\\sqrt{52}$" adds $18$ instead of subtracting it.',
        hint: 'Complete the square in $x$ and in $y$, and remember to add the same amounts to both sides.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'You took the center coordinates from $+6x$ and $-10y$ directly. $(x + 3)^2$ means $h = -3$, and $(y - 5)^2$ means $k = 5$.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'After completing the square, the right side is $r^2 = 16$. The radius is $\\sqrt{16} = 4$.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You added $18$ to the right side. Move it across with the opposite sign: $9 + 25 - 18 = 16$.',
          },
        },
      },
      {
        id: 'q103',
        difficulty: 'MEDIUM',
        stem: 'In the figure, $\\overline{PA}$ and $\\overline{PB}$ are tangent to the circle with center $O$ at points $A$ and $B$. Angle $APB$ measures $50^\\circ$. What is the measure of minor arc $AB$ (shown in bold)?',
        choices: ['$50^\\circ$', '$130^\\circ$', '$100^\\circ$', '$65^\\circ$'],
        correct: 1,
        explanation:
          'Each radius is perpendicular to its tangent, so angles $OAP$ and $OBP$ are $90^\\circ$.\nThe angles of quadrilateral $OAPB$ add to $360^\\circ$: angle $AOB = 360^\\circ - 90^\\circ - 90^\\circ - 50^\\circ = 130^\\circ$.\nA minor arc has the same measure as its central angle, so arc $AB = 130^\\circ$.\n"$100^\\circ$" treats angle $P$ like an inscribed angle.',
        hint: 'Draw your attention to quadrilateral $OAPB$. What are its angles at $A$ and $B$?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'The arc is not equal to angle $APB$. The arc equals the central angle $AOB$, which you get from quadrilateral $OAPB$.',
          },
          '2': {
            type: 'METHOD',
            why: 'You doubled angle $P$ as if it were an inscribed angle. Its vertex is outside the circle, so that rule does not apply.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You found $130^\\circ$ and then halved it. The arc equals the central angle $AOB$ itself.',
          },
        },
        figure: {
          file: 'circles-q103.svg',
          alt: 'A circle with center O. Segments PA and PB are tangent to the circle at A and B, with radii OA and OB perpendicular to them. Angle APB measures 50 degrees. Minor arc AB is shown in bold.',
        },
      },
      {
        id: 'q104',
        difficulty: 'EASY',
        stem: 'Points $A$, $B$ and $C$ lie on the circle shown with center $O$. The minor arc $AC$ measures $110^\\circ$. What is the measure of inscribed angle $ABC$?',
        choices: ['$110^\\circ$', '$220^\\circ$', '$125^\\circ$', '$55^\\circ$'],
        correct: 3,
        explanation:
          'An inscribed angle measures half of the arc it intercepts.\nAngle $ABC$ intercepts arc $AC$, so its measure is $\\frac{1}{2}(110^\\circ) = 55^\\circ$.\n"$110^\\circ$" would be the central angle $AOC$, whose vertex is at the center.',
        hint: 'Where is the vertex of angle $ABC$: at the center or on the circle?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'You treated angle $ABC$ like a central angle. Its vertex is on the circle, so it is half the intercepted arc.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'You doubled the arc. An inscribed angle is half its arc, not twice it.',
          },
          '2': {
            type: 'METHOD',
            why: 'You subtracted half the arc from $180^\\circ$. The inscribed angle itself is half the arc: $55^\\circ$.',
          },
        },
        figure: {
          file: 'circles-q104.svg',
          alt: 'Points A, B and C on a circle with center O. Chords BA and BC form angle ABC. The minor arc AC, which does not contain B, measures 110 degrees.',
        },
      },
      {
        id: 'q105',
        difficulty: 'HARD',
        stem: 'In the figure, chords $\\overline{AC}$ and $\\overline{BD}$ of the circle intersect at point $E$. Arc $AB$ measures $84^\\circ$ and arc $CD$ measures $130^\\circ$, as shown in bold. What is the measure, in degrees, of angle $BEC$?',
        spr: {
          value: 73,
          display: '73',
        },
        explanation:
          'When two chords intersect inside a circle, each angle formed is half the sum of the arcs intercepted by that angle and its vertical angle.\nAngle $AEB$ and its vertical angle $CED$ intercept arcs $AB$ and $CD$: angle $AEB = \\frac{1}{2}(84^\\circ + 130^\\circ) = 107^\\circ$.\nAngle $BEC$ forms a straight line with angle $AEB$, so angle $BEC = 180^\\circ - 107^\\circ = 73^\\circ$.\n(Check: arcs $BC$ and $DA$ total $360^\\circ - 84^\\circ - 130^\\circ = 146^\\circ$, and half of that is $73^\\circ$.)\nStopping at angle $AEB$ gives $107$.',
        hint: 'First find the angle at $E$ that opens toward arc $AB$. How is angle $BEC$ related to it?',
        sprTraps: [
          {
            value: 107,
            type: 'MISREAD',
            why: 'You found angle $AEB$, which opens toward arc $AB$. Angle $BEC$ is its supplement.',
          },
          {
            value: 23,
            type: 'METHOD',
            why: 'You took half the difference of the arcs. That rule is for angles whose vertex is outside the circle.',
          },
          {
            value: 214,
            type: 'METHOD',
            why: 'You added the arcs without halving. An angle formed by two chords is half the sum of the intercepted arcs.',
          },
        ],
        figure: {
          file: 'circles-q105.svg',
          alt: 'Points A, B, C and D in order around a circle. Chords AC and BD cross at E. Arc AB measures 84 degrees and arc CD measures 130 degrees.',
        },
      },
      {
        id: 'q106',
        difficulty: 'HARD',
        stem: 'In the $xy$-plane, a circle has equation $(x - 1)^2 + y^2 = 25$. For which values of $k$ does the point $(k, 3)$ lie in the interior of the circle?',
        choices: ['$-3 < k < 5$', '$-4 < k < 4$', '$-5 < k < 3$', '$-4 < k < 6$'],
        correct: 0,
        explanation:
          'The point is inside when $(k - 1)^2 + 3^2 < 25$.\nSo $(k - 1)^2 < 16$, which means $-4 < k - 1 < 4$.\nAdd $1$: $-3 < k < 5$.\n"$-4 < k < 6$" ignores the $y$-coordinate $3$.',
        hint: 'Substitute $(k, 3)$ into the left side and require it to be less than $25$.',
        traps: {
          '1': {
            type: 'CALCULATION',
            why: 'You solved $(k - 1)^2 < 16$ as if the center were at $x = 0$. Shift by $1$: $-4 < k - 1 < 4$.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'You shifted the wrong way. From $-4 < k - 1 < 4$, add $1$ to every part.',
          },
          '3': {
            type: 'MISREAD',
            why: 'You left out the $y$-coordinate. With $y = 3$, $(k - 1)^2 + 9 < 25$, so $(k - 1)^2 < 16$, not $25$.',
          },
        },
      },
      {
        id: 'q107',
        difficulty: 'MEDIUM',
        stem: 'In the $xy$-plane, a circle has equation $(x - 2)^2 + (y + 3)^2 = 20$. Which of the following points lies in the interior of the circle?',
        choices: ['$(5, -1)$', '$(6, -1)$', '$(-1, 1)$', '$(-3, 2)$'],
        correct: 0,
        explanation:
          'A point is inside the circle when $(x - 2)^2 + (y + 3)^2 < 20$.\n$(5, -1)$: $3^2 + 2^2 = 13 < 20$. Inside.\n$(6, -1)$: $16 + 4 = 20$, on the circle. $(-1, 1)$: $9 + 16 = 25$, outside. $(-3, 2)$: $25 + 25 = 50$, outside.',
        hint: "Compare each point's value of $(x - 2)^2 + (y + 3)^2$ with $20$.",
        traps: {
          '1': {
            type: 'TRAP',
            why: 'This point gives exactly $16 + 4 = 20$, so it lies on the circle, not inside it.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'This point gives $9 + 16 = 25$, which is more than $20$, so it is outside. Check the arithmetic for each point.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You used center $(-2, 3)$. With the correct center $(2, -3)$, this point gives $25 + 25 = 50 > 20$.',
          },
        },
      },
      {
        id: 'q108',
        difficulty: 'EASY',
        stem: 'In the figure, $O$ is the center of the circle and $OA = 11$. What is the circumference of the circle?',
        choices: ['$22\\pi$', '$11\\pi$', '$121\\pi$', '$44\\pi$'],
        correct: 0,
        explanation:
          '$OA$ is a radius, so $r = 11$.\nCircumference $= 2\\pi r = 2\\pi(11) = 22\\pi$.\n"$121\\pi$" is the area of the circle.',
        hint: 'Is $OA$ a radius or a diameter? Which formula measures the distance around?',
        traps: {
          '1': {
            type: 'METHOD',
            why: 'You used $\\pi r$. Circumference is $2\\pi r$ (or $\\pi d$), and the diameter is $22$.',
          },
          '2': {
            type: 'MISREAD',
            why: 'You found the area, $\\pi r^2$. Circumference is the distance around: $2\\pi r$.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You used the diameter in $2\\pi r$, doubling twice. Use $2\\pi(11)$ or $\\pi(22)$.',
          },
        },
        figure: {
          file: 'circles-q108.svg',
          alt: 'A circle with center O and radius OA of length 11.',
        },
      },
      {
        id: 'q109',
        difficulty: 'HARD',
        stem: 'Equilateral triangle $ABC$ is inscribed in a circle with center $O$ and radius $6$, as shown. What is the area of triangle $ABC$?',
        choices: ['$9\\sqrt{3}$', '$36\\sqrt{3}$', '$27\\sqrt{3}$', '$54\\sqrt{3}$'],
        correct: 2,
        explanation:
          'The center of an equilateral triangle divides each median in the ratio $2 : 1$, so the radius $6$ is $\\frac{2}{3}$ of the height: the height is $9$.\nIn a $30^\\circ$-$60^\\circ$-$90^\\circ$ triangle, a height of $9$ gives a side of $\\frac{9}{\\sqrt{3}} \\cdot 2 = 6\\sqrt{3}$.\nArea $= \\frac{1}{2}(6\\sqrt{3})(9) = 27\\sqrt{3}$.\n"$9\\sqrt{3}$" uses the radius as the side.',
        hint: 'The center is two thirds of the way down each altitude of an equilateral triangle.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'You used the radius $6$ as the side length. The side of the inscribed triangle is $6\\sqrt{3}$, longer than the radius.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'You used the diameter $12$ as the side length. The side is $6\\sqrt{3} \\approx 10.4$, shorter than the diameter.',
          },
          '3': {
            type: 'METHOD',
            why: 'You multiplied base times height, $6\\sqrt{3} \\cdot 9$, but forgot the $\\frac{1}{2}$ in the triangle area, doubling it.',
          },
        },
        figure: {
          file: 'circles-q109.svg',
          alt: 'Equilateral triangle ABC with all three vertices on a circle with center O. Radius OC has length 6.',
        },
      },
      {
        id: 'q110',
        difficulty: 'HARD',
        stem: 'In the $xy$-plane, a circle passes through the three points shown: $(0, 0)$, $(10, 0)$ and $(0, 24)$. What is the radius of the circle?',
        spr: {
          value: 13,
          display: '13',
        },
        explanation:
          'The segments from $(0, 0)$ to $(10, 0)$ and from $(0, 0)$ to $(0, 24)$ are perpendicular, so the inscribed angle at the origin is $90^\\circ$.\nAn inscribed right angle intercepts a semicircle, so the segment from $(10, 0)$ to $(0, 24)$ is a diameter.\nIts length is $\\sqrt{10^2 + 24^2} = \\sqrt{676} = 26$, so the radius is $13$.\n(The center is the midpoint, $(5, 12)$, and it is $13$ from each point.)\nStopping at the diameter gives $26$.',
        hint: 'The angle at the origin is a right angle. What does that tell you about the opposite segment?',
        sprTraps: [
          {
            value: 26,
            type: 'MISREAD',
            why: 'You found the diameter, the distance from $(10, 0)$ to $(0, 24)$. The radius is half of it.',
          },
          {
            value: 17,
            type: 'METHOD',
            why: 'You averaged $10$ and $24$. The diameter is the hypotenuse $\\sqrt{10^2 + 24^2}$, not a sum of legs.',
          },
          {
            value: 12,
            type: 'MISREAD',
            why: 'You gave the $y$-coordinate of the center, $(5, 12)$. The radius is its distance to a point on the circle.',
          },
        ],
        figure: {
          file: 'circles-q110.svg',
          alt: 'Three points in the xy-plane: (0, 0), (10, 0) on the x-axis, and (0, 24) on the y-axis.',
        },
      },
      {
        id: 'q111',
        difficulty: 'HARD',
        stem: 'In the figure, $O$ is the center of a circle with radius $9$, and chord $\\overline{AB}$ also has length $9$. What is the length of minor arc $AB$ (shown in bold)?',
        choices: ['$6\\pi$', '$3\\pi$', '$\\frac{\\pi}{3}$', '$9$'],
        correct: 1,
        explanation:
          '$OA = OB = 9$ (radii) and $AB = 9$, so triangle $AOB$ is equilateral and angle $AOB = 60^\\circ$.\nArc length $= \\frac{60}{360} \\cdot 2\\pi(9) = \\frac{1}{6}(18\\pi) = 3\\pi$ (about $9.42$, a bit longer than the chord).\n"$\\frac{\\pi}{3}$" is the angle, not the arc length, and "$9$" is the chord.',
        hint: 'What kind of triangle is $AOB$?',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'You used a $120^\\circ$ central angle. Triangle $AOB$ has three sides of $9$, so it is equilateral and angle $AOB$ is $60^\\circ$.',
          },
          '2': {
            type: 'MISREAD',
            why: 'You found the central angle in radians, $\\frac{\\pi}{3}$. Multiply by the radius to get the arc length.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'You gave the chord length. An arc is curved, so it is longer than the straight chord joining its ends.',
          },
        },
        figure: {
          file: 'circles-q111.svg',
          alt: 'A circle with center O and radius 9. Radii OA and OB are drawn, and chord AB also has length 9. Minor arc AB is shown in bold.',
        },
      },
      {
        id: 'q112',
        difficulty: 'EASY',
        stem: 'In the $xy$-plane, which of the following points lies on the circle $x^2 + y^2 = 25$?',
        choices: ['$(5, 5)$', '$(1, 4)$', '$(0, 25)$', '$(3, -4)$'],
        correct: 3,
        explanation:
          'A point lies on the circle exactly when its coordinates make $x^2 + y^2 = 25$ true.\n$(3, -4)$: $9 + 16 = 25$. It lies on the circle.\n$(5, 5)$ gives $50$, $(1, 4)$ gives $17$, and $(0, 25)$ gives $625$.',
        hint: 'Substitute each point into the equation.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'Each coordinate is $5$, but the distance from the origin is $\\sqrt{25 + 25} \\approx 7.1$, which is more than the radius $5$.',
          },
          '1': {
            type: 'CALCULATION',
            why: 'You added the coordinates, $1 + 4 = 5$. Substitute and square: $1^2 + 4^2 = 17$, not $25$.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'The radius is $\\sqrt{25} = 5$, not $25$. The point $(0, 25)$ is $25$ units from the origin.',
          },
        },
      },
      {
        id: 'q113',
        difficulty: 'MEDIUM',
        stem: 'In the figure, $O$ is the center of a circle with radius $9$, and the arc shown in bold has length $15$. What is the measure of central angle $\\theta$, in radians?',
        choices: ['$\\frac{3}{5}$', '$\\frac{5}{3}$', '$\\frac{5\\pi}{3}$', '$\\frac{5}{6}$'],
        correct: 1,
        explanation:
          'For an angle in radians, $s = r\\theta$, so $\\theta = \\frac{s}{r}$.\n$\\theta = \\frac{15}{9} = \\frac{5}{3}$ radians (about $95.5^\\circ$).\n"$\\frac{5\\pi}{3}$" would be $300^\\circ$, far larger than the angle shown.',
        hint: 'An angle of $1$ radian cuts off an arc as long as the radius.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'You divided the radius by the arc length. Radian measure is arc length divided by radius, $\\frac{15}{9}$.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'You attached $\\pi$ to the answer. $\\theta = \\frac{s}{r}$ is already in radians; $\\frac{15}{9}$ has no $\\pi$ in it.',
          },
          '3': {
            type: 'METHOD',
            why: 'You divided by the diameter $18$. Radian measure is $\\frac{s}{r}$, using the radius.',
          },
        },
        figure: {
          file: 'circles-q113.svg',
          alt: 'A circle with center O and radius 9. Radii form central angle theta, and the intercepted arc, shown in bold, has length 15.',
        },
      },
      {
        id: 'q114',
        difficulty: 'HARD',
        stem: 'In the figure, $O$ is the center of a circle with radius $15$, and minor arc $AB$ (shown in bold) has length $5\\pi$. What is the length of chord $\\overline{AB}$?',
        choices: ['$15$', '$5\\pi$', '$15\\sqrt{3}$', '$7.5$'],
        correct: 0,
        explanation:
          'The circumference is $2\\pi(15) = 30\\pi$, so the arc is $\\frac{5\\pi}{30\\pi} = \\frac{1}{6}$ of the circle and angle $AOB = 60^\\circ$.\nTriangle $AOB$ has $OA = OB = 15$ and a $60^\\circ$ angle between them, so it is equilateral.\nSo $AB = 15$.\n"$15\\sqrt{3}$" comes from a $120^\\circ$ angle, which uses the wrong circumference.',
        hint: 'Find the central angle first. What kind of triangle do the two radii and the chord form?',
        traps: {
          '1': {
            type: 'MISREAD',
            why: 'You gave the arc length. The chord is the straight segment from $A$ to $B$, which is shorter than the arc.',
          },
          '2': {
            type: 'METHOD',
            why: 'You used $\\pi r$ as the circumference and got a $120^\\circ$ angle. With $2\\pi r = 30\\pi$, the angle is $60^\\circ$.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You halved the chord. Triangle $AOB$ is equilateral, so $AB$ equals the radius, $15$.',
          },
        },
        figure: {
          file: 'circles-q114.svg',
          alt: 'A circle with center O and radius 15. Radii OA and OB are drawn, chord AB is drawn, and minor arc AB, shown in bold, has length 5π.',
        },
      },
    ],
  },
};
