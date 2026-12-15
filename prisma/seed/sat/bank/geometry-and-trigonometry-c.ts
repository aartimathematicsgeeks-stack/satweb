import type { SatBank } from '../types';

/** Extra geometry-and-trigonometry items (part c). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'geometry-and-trigonometry',
  items: {
    'area-volume': [
      {
        id: 'q301',
        difficulty: 'EASY',
        stem: 'In parallelogram $ABCD$ shown, $AB = 12$, $AD = 7$, and the perpendicular distance between $\\overline{AB}$ and $\\overline{DC}$ is $5$. What is the area of the parallelogram?',
        choices: ['$84$', '$30$', '$38$', '$60$'],
        correct: 3,
        explanation:
          'Area of a parallelogram $=$ base $\\times$ perpendicular height.\nBase $AB = 12$ and height $5$, so area $= 12 \\cdot 5 = 60$.\n"$84$" multiplies by the slanted side $7$, "$30$" wrongly halves, and "$38$" is the perimeter.',
        hint: 'The height of a parallelogram is not the length of a slanted side.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'You multiplied the base by the slanted side $7$. The height of a parallelogram must be perpendicular to the base.',
          },
          '1': {
            type: 'METHOD',
            why: 'You used the triangle formula. A parallelogram is base times height with no $\\frac{1}{2}$.',
          },
          '2': {
            type: 'MISREAD',
            why: 'You found the perimeter, $2(12 + 7) = 38$. The question asks for area.',
          },
        },
        figure: {
          file: 'area-volume-q301.svg',
          alt: 'Parallelogram ABCD with base AB of length 12 and slanted side AD of length 7. A dashed segment from D perpendicular to AB has length 5.',
        },
      },
      {
        id: 'q302',
        difficulty: 'EASY',
        stem: 'The figure shows the floor plan of a room. All angles are right angles, and the side lengths are in meters. What is the area of the floor, in square meters?',
        choices: ['$68$', '$80$', '$36$', '$92$'],
        correct: 0,
        explanation:
          'Think of the floor as a $10$ by $8$ rectangle with a $4$ by $3$ corner removed.\nArea $= 10 \\cdot 8 - 4 \\cdot 3 = 80 - 12 = 68$ square meters.\nCheck another way: split it into a $6$ by $8$ part and a $4$ by $5$ part, $48 + 20 = 68$.\n"$80$" forgets the missing corner, and "$36$" is the perimeter.',
        hint: 'Fill in the missing corner to make a rectangle, then take that corner away.',
        traps: {
          '1': {
            type: 'MISREAD',
            why: 'You found the area of the full $10$ by $8$ rectangle but did not remove the missing $4$ by $3$ corner.',
          },
          '2': {
            type: 'MISREAD',
            why: 'You added the side lengths, which gives the perimeter, $36$. The question asks for area.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You added the missing $4$ by $3$ corner instead of subtracting it: $80 + 12 = 92$.',
          },
        },
        figure: {
          file: 'area-volume-q302.svg',
          alt: 'An L-shaped floor plan with all right angles. Going around: top 6, down 3, right 4, down 5, bottom 10, left side 8. Lengths in meters.',
        },
      },
      {
        id: 'q303',
        difficulty: 'EASY',
        stem: 'A square garden has a perimeter of $36$ meters. What is the area of the garden, in square meters?',
        choices: ['$9$', '$81$', '$144$', '$1{,}296$'],
        correct: 1,
        explanation:
          'A square has $4$ equal sides, so each side is $36 \\div 4 = 9$ meters.\nArea $= 9^2 = 81$ square meters.\n"$9$" is the side length, and "$1{,}296$" squares the whole perimeter.',
        hint: 'Find the length of one side first.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You found the side length, $36 \\div 4 = 9$, but stopped before squaring it.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'You divided the perimeter by $3$ and got a side of $12$. A square has $4$ sides, so each side is $36 \\div 4 = 9$.',
          },
          '3': {
            type: 'METHOD',
            why: 'You squared the perimeter. Square the side length, not the perimeter.',
          },
        },
      },
      {
        id: 'q304',
        difficulty: 'MEDIUM',
        stem: 'In the figure, $ABCD$ is a square with side length $10$. The arc from $A$ to $C$ is a quarter of a circle with center $D$. The area of the shaded region, inside the square but outside the quarter circle, is $100 - k\\pi$. What is the value of $k$?',
        spr: {
          value: 25,
          display: '25',
        },
        explanation:
          'The quarter circle has center $D$ and radius $DA = 10$.\nIts area is $\\frac{1}{4}\\pi(10)^2 = 25\\pi$.\nShaded area $=$ square $-$ quarter circle $= 100 - 25\\pi$, so $k = 25$.\nUsing the whole circle gives $100$, and using a semicircle gives $50$.',
        hint: 'Which fraction of a full circle is the curved region, and what is its radius?',
        sprTraps: [
          {
            value: 100,
            type: 'CONCEPT',
            why: 'You subtracted the area of a full circle of radius $10$. Only a quarter of that circle is inside the square.',
          },
          {
            value: 50,
            type: 'MISREAD',
            why: 'You took half the circle. The arc from $A$ to $C$ with center $D$ is a quarter circle.',
          },
          {
            value: 6.25,
            type: 'CALCULATION',
            why: 'You used a radius of $5$, half the side, so $k = \\frac{25}{4}$. The radius is the full side $DA = 10$.',
          },
        ],
        figure: {
          file: 'area-volume-q304.svg',
          alt: 'Square ABCD with side 10. A quarter-circle arc with center D runs from A to C. The shaded region is inside the square above the arc, near vertex B.',
        },
      },
      {
        id: 'q305',
        difficulty: 'MEDIUM',
        stem: 'A right circular cylinder has a volume of $180\\pi$ cubic centimeters and a height of $5$ centimeters. What is the diameter of the base of the cylinder, in centimeters?',
        choices: ['$6$', '$36$', '$18$', '$12$'],
        correct: 3,
        explanation:
          '$\\pi r^2 (5) = 180\\pi$, so $r^2 = 36$ and $r = 6$.\nThe diameter is $2r = 12$ centimeters.\n"$6$" is the radius, and "$36$" is $r^2$.',
        hint: 'Solve for the radius first, then check what the question asks for.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You found the radius, $6$. The question asks for the diameter, which is twice the radius.',
          },
          '1': {
            type: 'CALCULATION',
            why: 'You found $r^2 = 36$ and stopped. Take the square root to get $r$, then double it.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'You divided $180$ by $5$ and halved, skipping the square root. $r^2 = 36$, so $r = 6$.',
          },
        },
      },
      {
        id: 'q306',
        difficulty: 'MEDIUM',
        stem: 'The right pyramid shown has a square base with side length $10$ and a height of $12$. What is the volume of the pyramid?',
        choices: ['$400$', '$1{,}200$', '$360$', '$40$'],
        correct: 0,
        explanation:
          'Volume of a pyramid $= \\frac{1}{3}Bh$, where $B$ is the area of the base.\n$B = 10^2 = 100$, so $V = \\frac{1}{3}(100)(12) = 400$.\n"$1{,}200$" leaves out the $\\frac{1}{3}$, and "$360$" is the surface area.',
        hint: 'Use the area of the square base, not just its side.',
        traps: {
          '1': {
            type: 'METHOD',
            why: 'You multiplied the base area by the height without the $\\frac{1}{3}$. That is the volume of a prism.',
          },
          '2': {
            type: 'MISREAD',
            why: 'You found the total surface area using slant height $13$. The question asks for volume.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You used the side length $10$ instead of the base area $10^2 = 100$.',
          },
        },
        figure: {
          file: 'area-volume-q306.svg',
          alt: 'A right pyramid with a square base of side 10. A dashed segment from the apex to the center of the base shows the height, 12.',
        },
      },
      {
        id: 'q307',
        difficulty: 'MEDIUM',
        stem: 'A circle is inscribed in a square, as shown, so that the circle touches each side of the square exactly once. The area of the square is $64$. What is the area of the circle?',
        choices: ['$64\\pi$', '$16\\pi$', '$32\\pi$', '$8\\pi$'],
        correct: 1,
        explanation:
          'The side of the square is $\\sqrt{64} = 8$.\nThe inscribed circle\'s diameter equals the side, so its radius is $4$.\nArea $= \\pi(4)^2 = 16\\pi$.\n"$64\\pi$" uses the side as the radius, and "$8\\pi$" is the circumference.',
        hint: 'How does the diameter of the circle compare with a side of the square?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: "You used the side length $8$ as the radius. The circle's diameter equals the side, so the radius is $4$.",
          },
          '2': {
            type: 'CONCEPT',
            why: "Radius $4\\sqrt{2}$ belongs to the circle drawn through the square's corners. This circle fits inside the square.",
          },
          '3': {
            type: 'MISREAD',
            why: 'You found the circumference, $2\\pi(4) = 8\\pi$. The question asks for area.',
          },
        },
        figure: {
          file: 'area-volume-q307.svg',
          alt: 'A circle inscribed in a square. The circle touches the midpoint of each side of the square.',
        },
      },
      {
        id: 'q308',
        difficulty: 'MEDIUM',
        stem: 'In the $xy$-plane shown, a triangle has vertices at $(-2, 1)$, $(6, 1)$ and $(3, 7)$. What is the area of the triangle?',
        choices: ['$48$', '$28$', '$56$', '$24$'],
        correct: 3,
        explanation:
          'Two vertices share $y = 1$, so the base is horizontal with length $6 - (-2) = 8$.\nThe height is the vertical distance from $(3, 7)$ to the line $y = 1$: $7 - 1 = 6$.\nArea $= \\frac{1}{2}(8)(6) = 24$.\n"$28$" measures the height from the $x$-axis instead of from the base.',
        hint: 'Which two vertices form a horizontal base?',
        traps: {
          '0': {
            type: 'METHOD',
            why: 'You multiplied the base $8$ by the height $6$ but did not take half.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'You used the $y$-coordinate $7$ as the height. The base sits on $y = 1$, so the height is $7 - 1 = 6$.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'You used a height of $7$ and also forgot the $\\frac{1}{2}$.',
          },
        },
        figure: {
          file: 'area-volume-q308.svg',
          alt: 'A triangle in the xy-plane with vertices at (−2, 1), (6, 1) and (3, 7).',
        },
      },
      {
        id: 'q309',
        difficulty: 'MEDIUM',
        stem: 'The figure shows two circles with the same center. The radius of the larger circle is $7$ and the radius of the smaller circle is $4$. What is the area of the shaded ring between the circles?',
        choices: ['$9\\pi$', '$6\\pi$', '$33\\pi$', '$65\\pi$'],
        correct: 2,
        explanation:
          'Ring area $=$ larger circle $-$ smaller circle.\n$\\pi(7)^2 - \\pi(4)^2 = 49\\pi - 16\\pi = 33\\pi$.\n"$9\\pi$" squares $7 - 4$, which is not the same as $7^2 - 4^2$.',
        hint: 'Find both circle areas first.',
        traps: {
          '0': {
            type: 'METHOD',
            why: 'You squared the difference of the radii, $(7 - 4)^2$. Subtract the areas instead: $49\\pi - 16\\pi$.',
          },
          '1': {
            type: 'METHOD',
            why: 'You subtracted the circumferences, $14\\pi - 8\\pi$. The ring is a region, so subtract areas.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You added the two areas. The ring is what is left of the big circle after removing the small one.',
          },
        },
        figure: {
          file: 'area-volume-q309.svg',
          alt: 'Two circles with the same center. The larger circle has radius 7 and the smaller circle has radius 4. The ring between them is shaded.',
        },
      },
      {
        id: 'q310',
        difficulty: 'HARD',
        stem: 'A right circular cylindrical glass with an inside radius of $4$ centimeters is partly filled with water. Three solid metal balls, each a sphere with radius $2$ centimeters, are dropped into the glass and sink completely below the water, and no water spills. By how many centimeters does the water level rise?',
        spr: {
          value: 2,
          display: '2',
        },
        explanation:
          'The water rises by the volume of the three balls spread over the circular base.\nOne ball: $\\frac{4}{3}\\pi(2)^3 = \\frac{32}{3}\\pi$. Three balls: $32\\pi$ cubic centimeters.\nBase area of the glass: $\\pi(4)^2 = 16\\pi$.\nRise $= \\frac{32\\pi}{16\\pi} = 2$ centimeters.\nCounting only one ball gives $\\frac{2}{3}$.',
        hint: 'The volume of the balls equals the volume of the water "slab" that rises above the old level.',
        sprTraps: [
          {
            value: 0.6667,
            type: 'MISREAD',
            why: 'You used the volume of only one ball. Three balls go into the glass, so the displaced volume is $32\\pi$.',
          },
          {
            value: 1.5,
            type: 'METHOD',
            why: "You used $\\pi r^3$ for each ball. A sphere's volume is $\\frac{4}{3}\\pi r^3$.",
          },
          {
            value: 8,
            type: 'CONCEPT',
            why: 'You divided by the radius $4$ instead of the base area $16\\pi$. The rise is volume divided by base area.',
          },
        ],
        figure: {
          file: 'area-volume-q310.svg',
          alt: 'A cylindrical glass with inside radius 4 centimeters, partly filled with water, with three equal metal balls submerged in the water.',
        },
      },
      {
        id: 'q311',
        difficulty: 'HARD',
        stem: 'Three faces of a rectangular box that share a common vertex have areas $24$, $30$ and $20$ square centimeters. What is the volume of the box, in cubic centimeters?',
        spr: {
          value: 120,
          display: '120',
        },
        explanation:
          'Let the dimensions be $\\ell$, $w$ and $h$, with $\\ell w = 24$, $\\ell h = 30$ and $wh = 20$.\nMultiply the three equations: $(\\ell w h)^2 = 24 \\cdot 30 \\cdot 20 = 14{,}400$.\nSo $\\ell w h = \\sqrt{14{,}400} = 120$.\n(The dimensions are $6$, $4$ and $5$: $6 \\cdot 4 = 24$, $6 \\cdot 5 = 30$, $4 \\cdot 5 = 20$.)\nForgetting the square root gives $14{,}400$.',
        hint: 'What do you get when you multiply the three face areas together?',
        sprTraps: [
          {
            value: 14400,
            type: 'CALCULATION',
            why: 'The product of the face areas is $(\\ell wh)^2$. Take the square root to get the volume.',
          },
          {
            value: 148,
            type: 'MISREAD',
            why: 'You found the surface area, $2(24 + 30 + 20)$. The question asks for volume.',
          },
          {
            value: 74,
            type: 'METHOD',
            why: 'You added the face areas. Volume is the product $\\ell wh$, not a sum of areas.',
          },
        ],
      },
      {
        id: 'q312',
        difficulty: 'HARD',
        stem: 'A solid metal sphere with radius $9$ centimeters is melted down, and all of the metal is used to cast solid right circular cones. Each cone has a base radius of $3$ centimeters and a height of $4$ centimeters. How many cones are made?',
        spr: {
          value: 81,
          display: '81',
        },
        explanation:
          'Sphere: $\\frac{4}{3}\\pi(9)^3 = \\frac{4}{3}\\pi(729) = 972\\pi$.\nOne cone: $\\frac{1}{3}\\pi(3)^2(4) = 12\\pi$.\nNumber of cones: $\\frac{972\\pi}{12\\pi} = 81$.\nLeaving the $\\frac{1}{3}$ out of the cone formula gives $27$.',
        hint: 'Find the volume of the sphere and of one cone, then divide.',
        sprTraps: [
          {
            value: 27,
            type: 'METHOD',
            why: 'You used $\\pi r^2 h = 36\\pi$ for each cone. A cone is $\\frac{1}{3}$ of that, $12\\pi$.',
          },
          {
            value: 60.75,
            type: 'METHOD',
            why: 'You used $\\pi r^3$ for the sphere and left out the $\\frac{4}{3}$.',
          },
        ],
      },
      {
        id: 'q313',
        difficulty: 'HARD',
        stem: 'Triangle $ABC$ shown has side lengths $AB = 13$, $BC = 14$ and $CA = 15$. What is the area of the triangle?',
        choices: ['$84$', '$91$', '$105$', '$168$'],
        correct: 0,
        explanation:
          'Drop the altitude from $A$ to $\\overline{BC}$, meeting it at $D$. Let $BD = x$, so $DC = 14 - x$ and the altitude is $h$.\n$x^2 + h^2 = 13^2$ and $(14 - x)^2 + h^2 = 15^2$. Subtracting: $196 - 28x = 56$, so $x = 5$.\nThen $h = \\sqrt{169 - 25} = 12$.\nArea $= \\frac{1}{2}(14)(12) = 84$.\n"$91$" and "$105$" treat two sides as if they met at a right angle, which they do not.',
        hint: 'Draw the altitude to the side of length $14$ and write two Pythagorean equations.',
        traps: {
          '1': {
            type: 'CONCEPT',
            why: 'You used $\\frac{1}{2}(13)(14)$ as if $AB$ were perpendicular to $BC$. The triangle has no right angle.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'You used $\\frac{1}{2}(14)(15)$ as if two sides were perpendicular. You need the altitude to a side.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You found the height $12$ correctly but forgot the $\\frac{1}{2}$: $14 \\cdot 12 = 168$.',
          },
        },
        figure: {
          file: 'area-volume-q313.svg',
          alt: 'Triangle ABC with AB = 13, BC = 14 and CA = 15. Side BC is the base.',
        },
      },
    ],
    'lines-angles-triangles': [
      {
        id: 'q301',
        difficulty: 'HARD',
        stem: 'In the figure, line $\\ell$ is parallel to line $m$. Point $C$ is on $\\ell$, points $A$ and $B$ are on $m$, and $AB = AC$. The angle between line $\\ell$ and $\\overline{CA}$ measures $52^\\circ$, as shown. What is the value of $x$, the measure of angle $ACB$?',
        choices: ['$76$', '$52$', '$128$', '$64$'],
        correct: 3,
        explanation:
          'Since $\\ell \\parallel m$, the $52^\\circ$ angle and angle $CAB$ are alternate interior angles, so angle $CAB = 52^\\circ$.\n$AB = AC$, so the angles opposite those sides, angle $ACB$ and angle $ABC$, are equal.\n$52 + 2x = 180$, so $x = 64$.\n"$76$" comes from treating $CA = CB$, which would make the base angles $52^\\circ$ each; the tick marks show $AB = AC$ instead.',
        hint: 'Which side lengths are equal, and which angles are opposite them?',
        traps: {
          '0': {
            type: 'TRAP',
            why: 'You treated $C$ as the vertex angle. Since $AB = AC$, the equal angles are at $B$ and $C$, not at $A$ and $B$.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'You assumed angle $ACB$ equals the $52^\\circ$ angle. That angle equals angle $CAB$ by alternate interior angles.',
          },
          '2': {
            type: 'METHOD',
            why: 'You took $180 - 52$, which is the sum of the two equal base angles. Split it between angles $B$ and $C$.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q301.svg',
          alt: 'Parallel lines ℓ and m. C is on ℓ; A and B are on m. AB and AC are marked equal. The angle between ℓ (to the left of C) and CA is 52°. Angle ACB is x°.',
        },
      },
      {
        id: 'q302',
        difficulty: 'HARD',
        stem: 'In triangle $ABC$ shown, $AB = AC$. Point $D$ lies on $\\overline{AC}$ so that $AD = BD = BC$. What is the measure of angle $BAC$, in degrees?',
        spr: {
          value: 36,
          display: '36',
        },
        explanation:
          'Let angle $BAC = a$. Since $AD = BD$, triangle $ABD$ is isosceles, so angle $ABD = a$.\nAngle $BDC$ is an exterior angle of triangle $ABD$, so angle $BDC = a + a = 2a$.\nSince $BD = BC$, triangle $BDC$ is isosceles, so angle $BCD = $ angle $BDC = 2a$.\nSince $AB = AC$, angle $ABC = $ angle $ACB = 2a$.\nIn triangle $ABC$: $a + 2a + 2a = 180$, so $a = 36$.\n$72$ is the measure of each base angle, not angle $BAC$.',
        hint: 'Call angle $BAC$ $a$ and express every other angle in terms of $a$, one isosceles triangle at a time.',
        sprTraps: [
          {
            value: 72,
            type: 'MISREAD',
            why: 'You found angle $ABC$ or angle $ACB$, which each measure $2a = 72$. The question asks for angle $BAC$.',
          },
          {
            value: 60,
            type: 'TRAP',
            why: 'Three equal segments suggest an equilateral triangle, but no triangle here has three equal sides.',
          },
          {
            value: 45,
            type: 'CALCULATION',
            why: 'You wrote the angle sum as $a + a + 2a = 180$. Both base angles of triangle $ABC$ equal $2a$.',
          },
        ],
        figure: {
          file: 'lines-angles-triangles-q302.svg',
          alt: 'Triangle ABC. Point D is on AC, and segment BD is drawn. AD, BD and BC are marked equal to one another.',
        },
      },
      {
        id: 'q303',
        difficulty: 'HARD',
        stem: 'In the figure, line $\\ell$ is parallel to line $m$, and transversal $t$ meets $\\ell$ at $P$ and $m$ at $Q$. The interior angle at $P$ on the right side of $t$ measures $126^\\circ$. Ray $PR$ bisects that angle, and ray $QR$ bisects the interior angle at $Q$ on the same side of $t$. What is the measure of angle $PRQ$, in degrees?',
        choices: ['$63$', '$90$', '$117$', '$54$'],
        correct: 1,
        explanation:
          'Same-side interior angles add to $180^\\circ$, so the interior angle at $Q$ is $180 - 126 = 54^\\circ$.\nThe bisectors cut these into $63^\\circ$ and $27^\\circ$: angle $RPQ = 63^\\circ$ and angle $RQP = 27^\\circ$.\nIn triangle $PRQ$: angle $PRQ = 180 - 63 - 27 = 90^\\circ$.\n(This is always $90^\\circ$: half of $180^\\circ$ is used up by the two bisected angles.)\n"$63$" is angle $RPQ$, not angle $PRQ$.',
        hint: 'First find the interior angle at $Q$. Then look at triangle $PRQ$.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You found half of $126$, which is angle $RPQ$. Angle $PRQ$ is the third angle of triangle $PRQ$.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'You took $180 - 63$, ignoring angle $RQP$. Subtract both base angles: $180 - 63 - 27$.',
          },
          '3': {
            type: 'MISREAD',
            why: 'You found the interior angle at $Q$, $180 - 126$. Its bisector makes a $27^\\circ$ angle with $t$.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q303.svg',
          alt: 'Parallel lines ℓ and m cut by transversal t at P on ℓ and Q on m. The interior angle at P right of t is 126°. Its bisector from P and the bisector of the interior angle at Q on the same side meet at R.',
        },
      },
      {
        id: 'q304',
        difficulty: 'HARD',
        stem: 'The side lengths of the triangle shown are $x$, $x + 3$ and $2x - 1$. Which of the following describes all possible values of $x$?',
        choices: ['$x > \\frac{1}{2}$', '$x > 0$', '$x > 2$', '$\\frac{1}{2} < x < 2$'],
        correct: 2,
        explanation:
          'Check all three triangle inequalities:\n$x + (x + 3) > 2x - 1$ gives $3 > -1$, always true.\n$x + (2x - 1) > x + 3$ gives $2x > 4$, so $x > 2$.\n$(x + 3) + (2x - 1) > x$ gives $2x > -2$, true for positive $x$.\nAll sides are positive when $x > \\frac{1}{2}$, and $x > 2$ is the strictest condition, so $x > 2$.\n"$x > \\frac{1}{2}$" only makes the sides positive; for example, $x = 1$ gives sides $1$, $4$ and $1$, which cannot form a triangle.',
        hint: 'Write all three triangle inequalities. Which one gives the tightest restriction?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'Making every side positive is not enough. Each pair of sides must also add to more than the third side.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'If $0 < x \\le \\frac{1}{2}$, the side $2x - 1$ is zero or negative. All sides must be positive, and more conditions apply.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You reversed the inequality. $x + (2x - 1) > x + 3$ gives $2x > 4$, so $x > 2$.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q304.svg',
          alt: 'A triangle with side lengths x, x + 3 and 2x − 1.',
        },
      },
      {
        id: 'q305',
        difficulty: 'HARD',
        stem: 'The figure shows a five-pointed star $ACEBD$ drawn with five straight segments. The angles at four of its points, $A$, $B$, $C$ and $D$, measure $30^\\circ$, $40^\\circ$, $35^\\circ$ and $38^\\circ$, respectively. The angle at point $E$ measures $x^\\circ$. What is the value of $x$?',
        spr: {
          value: 37,
          display: '37',
        },
        explanation:
          'The five point angles of any such star add up to $180^\\circ$.\nWhy: let $\\overline{AC}$ and $\\overline{AD}$ cross $\\overline{EB}$ at $X$ and $Y$. In triangle $XCE$, the angle at $X$ next to $A$ is an exterior angle, so angle $AXY = C + E$. Likewise, from triangle $YDB$, angle $AYX = D + B$. Triangle $AXY$ then gives $A + (C + E) + (D + B) = 180$.\n$x = 180 - (30 + 40 + 35 + 38) = 180 - 143 = 37$.\nUsing $540$ (the angle sum of a pentagon) gives $397$, which is impossible for one angle.',
        hint: "Pick one point of the star and the triangle it forms with the segment opposite it. Use exterior angles to express that triangle's other angles.",
        sprTraps: [
          {
            value: 397,
            type: 'METHOD',
            why: 'You used $540^\\circ$, the angle sum of a pentagon. The point angles of a star add to only $180^\\circ$.',
          },
          {
            value: 217,
            type: 'METHOD',
            why: 'You assumed the point angles add to $360^\\circ$. Exterior angle reasoning shows they add to $180^\\circ$.',
          },
          {
            value: 143,
            type: 'MISREAD',
            why: 'You added the four given angles. Subtract that sum from the total of all five point angles.',
          },
        ],
        figure: {
          file: 'lines-angles-triangles-q305.svg',
          alt: 'A five-pointed star with points A, B, C, D and E. The angles at the points are 30° at A, 40° at B, 35° at C, 38° at D, and x° at E.',
        },
      },
      {
        id: 'q306',
        difficulty: 'HARD',
        stem: 'In triangle $ABC$ shown, $\\overline{AD}$ is perpendicular to $\\overline{BC}$ and $\\overline{CE}$ is perpendicular to $\\overline{AB}$. If $AB = 12$, $BC = 15$ and $AD = 8$, what is the length of $\\overline{CE}$?',
        choices: ['$6.4$', '$22.5$', '$10$', '$8$'],
        correct: 2,
        explanation:
          'The area of a triangle is the same no matter which side is used as the base.\nUsing base $BC$: area $= \\frac{1}{2}(15)(8) = 60$.\nUsing base $AB$: $\\frac{1}{2}(12)(CE) = 60$, so $CE = 10$.\n"$6.4$" pairs altitude $AD$ with base $AB$, which is not its base.',
        hint: 'Compute the area of the triangle two different ways.',
        traps: {
          '0': {
            type: 'METHOD',
            why: 'You paired each altitude with the wrong base: $\\frac{12 \\cdot 8}{15}$. Altitude $AD$ goes with base $BC$, and $CE$ goes with $AB$.',
          },
          '1': {
            type: 'CALCULATION',
            why: 'You computed $\\frac{15 \\cdot 12}{8}$. The area is $\\frac{1}{2}(15)(8)$, and that must equal $\\frac{1}{2}(12)(CE)$.',
          },
          '3': {
            type: 'TRAP',
            why: 'Different altitudes of a triangle are generally different lengths. A shorter base needs a longer altitude for the same area.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q306.svg',
          alt: 'Triangle ABC. AD is perpendicular to BC with D on BC, and CE is perpendicular to AB with E on AB. AB = 12, BC = 15, AD = 8.',
        },
      },
      {
        id: 'q307',
        difficulty: 'HARD',
        stem: 'Polygons $A$ and $B$ are both regular. Each interior angle of polygon $A$ measures $120^\\circ$, and each exterior angle of polygon $A$ is $3$ times as large as each exterior angle of polygon $B$. How many sides does polygon $B$ have?',
        spr: {
          value: 18,
          display: '18',
        },
        explanation:
          'Each exterior angle of $A$ is $180 - 120 = 60^\\circ$, so polygon $A$ has $\\frac{360}{60} = 6$ sides.\nEach exterior angle of $B$ is $\\frac{60}{3} = 20^\\circ$.\nPolygon $B$ has $\\frac{360}{20} = 18$ sides.\nDividing the number of sides of $A$ by $3$ gives $2$, which is not a polygon; a smaller exterior angle means more sides.',
        hint: 'Work with exterior angles: they add to $360^\\circ$ in any convex polygon.',
        sprTraps: [
          {
            value: 6,
            type: 'MISREAD',
            why: 'You found the number of sides of polygon $A$. Polygon $B$ has exterior angles one third as large.',
          },
          {
            value: 2,
            type: 'CONCEPT',
            why: 'You divided $6$ sides by $3$. Smaller exterior angles mean more sides, so polygon $B$ has $3 \\cdot 6$ sides.',
          },
          {
            value: 9,
            type: 'METHOD',
            why: 'You used $\\frac{180}{20}$. The exterior angles of a polygon add to $360^\\circ$, not $180^\\circ$.',
          },
        ],
      },
      {
        id: 'q308',
        difficulty: 'HARD',
        stem: 'In the figure, line $\\ell$ is parallel to line $m$. Point $P$ is on $\\ell$, and points $Q$ and $R$ are on $m$. At $P$, the three angles along line $\\ell$ measure $(x + 40)^\\circ$, $(x + 15)^\\circ$ and $(2x + 5)^\\circ$, as shown. What is the measure of angle $PRQ$, in degrees?',
        choices: ['$70$', '$65$', '$45$', '$30$'],
        correct: 1,
        explanation:
          'The three angles at $P$ form a straight angle: $(x + 40) + (x + 15) + (2x + 5) = 180$, so $4x + 60 = 180$ and $x = 30$.\nThe angles at $P$ are $70^\\circ$, $45^\\circ$ and $65^\\circ$.\nAngle $PRQ$ and the $(2x + 5)^\\circ$ angle are alternate interior angles for parallel lines $\\ell$ and $m$ cut by $\\overline{PR}$, so angle $PRQ = 65^\\circ$.\nCheck: $70 + 45 + 65 = 180$ in triangle $PQR$. "$70$" is angle $PQR$, not angle $PRQ$.',
        hint: 'The three angles at $P$ lie along a straight line. Then look for alternate interior angles.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You found the angle $x + 40 = 70$, which equals angle $PQR$. Angle $PRQ$ matches the angle on the other side.',
          },
          '2': {
            type: 'MISREAD',
            why: 'You found angle $QPR$, $x + 15$. The question asks for the angle at $R$.',
          },
          '3': {
            type: 'MISREAD',
            why: 'You found $x = 30$ and stopped. Use $x$ to find the angle at $R$.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q308.svg',
          alt: 'Parallel lines ℓ and m. P is on ℓ; Q and R are on m, forming triangle PQR. Along ℓ at P, the angles are (x + 40)° next to PQ, (x + 15)° between PQ and PR, and (2x + 5)° next to PR.',
        },
      },
      {
        id: 'q309',
        difficulty: 'HARD',
        stem: 'In trapezoid $ABCD$ shown, $\\overline{AB}$ is parallel to $\\overline{DC}$, $AB = 15$ and $DC = 6$. Diagonals $\\overline{AC}$ and $\\overline{BD}$ intersect at $E$. If $AC = 14$, what is the length of $\\overline{AE}$?',
        choices: ['$4$', '$10$', '$7$', '$5.6$'],
        correct: 1,
        explanation:
          'Since $\\overline{AB} \\parallel \\overline{DC}$, triangles $ABE$ and $CDE$ are similar (alternate interior angles and vertical angles at $E$).\nSo $\\frac{AE}{CE} = \\frac{AB}{CD} = \\frac{15}{6} = \\frac{5}{2}$.\n$AC$ is split in the ratio $5 : 2$, so $AE = \\frac{5}{7}(14) = 10$ and $CE = 4$.\n"$4$" is $CE$, and "$7$" assumes the diagonals bisect each other.',
        hint: 'Find two similar triangles that meet at $E$.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You found $CE$, the shorter piece. $\\overline{AE}$ is next to the longer base, so it is the longer piece.',
          },
          '2': {
            type: 'TRAP',
            why: 'The diagonals of a trapezoid do not bisect each other unless the bases are equal, as in a parallelogram.',
          },
          '3': {
            type: 'METHOD',
            why: 'You scaled $14$ by $\\frac{6}{15}$. The pieces of $AC$ are in the ratio $15 : 6$, so $AE$ is $\\frac{15}{21}$ of $14$.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q309.svg',
          alt: 'Trapezoid ABCD with AB parallel to DC; AB = 15 on the bottom and DC = 6 on top. Diagonals AC and BD cross at E.',
        },
      },
      {
        id: 'q310',
        difficulty: 'HARD',
        stem: 'In triangle $ABC$ shown, angle $B$ measures $64^\\circ$ and angle $C$ measures $40^\\circ$. Segment $\\overline{AD}$ bisects angle $BAC$, and $\\overline{AE}$ is perpendicular to $\\overline{BC}$, with $D$ and $E$ on $\\overline{BC}$. What is the measure of angle $DAE$, in degrees?',
        choices: ['$38$', '$26$', '$24$', '$12$'],
        correct: 3,
        explanation:
          'Angle $A = 180 - 64 - 40 = 76^\\circ$, so the bisector gives angle $BAD = 38^\\circ$.\nIn right triangle $ABE$, angle $BAE = 90 - 64 = 26^\\circ$.\nAngle $DAE = $ angle $BAD - $ angle $BAE = 38 - 26 = 12^\\circ$.\n"$38$" is all of angle $BAD$, and "$26$" is angle $BAE$.',
        hint: 'Find angle $BAD$ and angle $BAE$ separately. How do they overlap?',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You found angle $BAD$, half of angle $A$. Angle $DAE$ is only the part between the bisector and the altitude.',
          },
          '1': {
            type: 'MISREAD',
            why: 'You found angle $BAE = 90 - 64$. Subtract it from angle $BAD$ to get angle $DAE$.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'You subtracted the base angles, $64 - 40$, without halving. Angle $DAE = \\frac{1}{2}(64 - 40)$.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q310.svg',
          alt: 'Triangle ABC with angle B = 64° and angle C = 40°. AD bisects angle A, and AE is perpendicular to BC. On BC, E lies between B and D.',
        },
      },
      {
        id: 'q311',
        difficulty: 'MEDIUM',
        stem: 'The interior angles of the pentagon shown measure $108^\\circ$, $122^\\circ$, $104^\\circ$, $x^\\circ$ and $(x + 30)^\\circ$. What is the value of $x$?',
        choices: ['$178$', '$103$', '$118$', '$88$'],
        correct: 3,
        explanation:
          'The interior angles of a pentagon add to $(5 - 2) \\cdot 180 = 540^\\circ$.\n$108 + 122 + 104 + x + (x + 30) = 540$, so $2x + 364 = 540$.\n$2x = 176$, so $x = 88$.\n"$178$" uses the hexagon sum $720$, and "$118$" is the angle $x + 30$.',
        hint: 'How many triangles can a pentagon be split into?',
        traps: {
          '0': {
            type: 'METHOD',
            why: "You used $720^\\circ$, the angle sum of a hexagon. A pentagon's angles add to $(5 - 2) \\cdot 180 = 540^\\circ$.",
          },
          '1': {
            type: 'CALCULATION',
            why: 'You dropped the $30$ from $x + 30$. Include it: $2x + 364 = 540$.',
          },
          '2': {
            type: 'MISREAD',
            why: 'You found the angle $x + 30$. The question asks for $x$.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q311.svg',
          alt: 'A pentagon with interior angles 108°, 122°, 104°, x°, and (x + 30)°.',
        },
      },
      {
        id: 'q312',
        difficulty: 'HARD',
        stem: 'In right triangle $ABC$ shown, the right angle is at $C$, $AC = 6$ and $BC = 12$. A square has one vertex at $C$, two sides along the legs, and its fourth vertex $P$ on $\\overline{AB}$. What is the side length of the square?',
        choices: ['$4$', '$6$', '$3$', '$9$'],
        correct: 0,
        explanation:
          'Let the side be $s$. The small triangle above the square, with legs $6 - s$ (vertical) and $s$ (horizontal), is similar to triangle $ABC$.\nSo $\\frac{6 - s}{s} = \\frac{6}{12}$, which gives $12(6 - s) = 6s$, $72 = 18s$, and $s = 4$.\nCheck: the point $(4, 4)$ lies on the line from $(0, 6)$ to $(12, 0)$, since $6 - \\frac{1}{2}(4) = 4$.\n"$6$" and "$3$" come from putting $P$ at the midpoint of $\\overline{AB}$, which gives a $6$ by $3$ rectangle, not a square.',
        hint: 'Look at the small triangle between the square and vertex $A$. Which triangle is it similar to?',
        traps: {
          '1': {
            type: 'TRAP',
            why: 'You assumed $P$ is the midpoint of $\\overline{AB}$, making the square $6$ wide. But then it would be only $3$ tall, so it would not be a square.',
          },
          '2': {
            type: 'TRAP',
            why: 'You assumed $P$ is the midpoint, making the square $3$ tall. But then it would be $6$ wide, not a square.',
          },
          '3': {
            type: 'METHOD',
            why: 'You averaged the legs. The side must satisfy a proportion from similar triangles, not an average.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q312.svg',
          alt: 'Right triangle ABC with the right angle at C, AC = 6 and BC = 12. A shaded square has a corner at C, sides along CA and CB, and its opposite corner P on AB.',
        },
      },
      {
        id: 'q313',
        difficulty: 'MEDIUM',
        stem: 'In the figure, each side of triangle $ABC$ is extended to form an exterior angle at each vertex. The exterior angle at $A$ measures $110^\\circ$ and the exterior angle at $B$ measures $135^\\circ$. What is the value of $x$, the measure of the exterior angle at $C$?',
        choices: ['$65$', '$70$', '$115$', '$245$'],
        correct: 2,
        explanation:
          'Taking one exterior angle at each vertex, the exterior angles of any triangle add up to $360^\\circ$.\n$x = 360 - 110 - 135 = 115$.\nCheck with interior angles: $A = 70$, $B = 45$, so $C = 65$ and its exterior angle is $180 - 65 = 115$.\n"$65$" is the interior angle at $C$.',
        hint: 'Find the interior angles first, or use the sum of exterior angles.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You found the interior angle at $C$. The question asks for the exterior angle, $180 - 65$.',
          },
          '1': {
            type: 'MISREAD',
            why: 'You found the interior angle at $A$, $180 - 110$. The marked angle $x$ is at vertex $C$.',
          },
          '3': {
            type: 'METHOD',
            why: 'You added the two given exterior angles. One exterior angle at each vertex adds to $360$, so subtract from $360$.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q313.svg',
          alt: 'Triangle ABC with each side extended. The exterior angle at A is 110°, the exterior angle at B is 135°, and the exterior angle at C is x°.',
        },
      },
    ],
    'right-triangles-trigonometry': [
      {
        id: 'q301',
        difficulty: 'HARD',
        stem: 'From point $P$ on level ground, the angle of elevation to the top $T$ of a vertical tower is $30^\\circ$. A surveyor walks $40$ meters straight toward the tower to point $Q$, where the angle of elevation to $T$ is $60^\\circ$, as shown. What is the height of the tower, in meters, to the nearest hundredth?',
        spr: {
          value: 34.64101615137754,
          tolerance: 0.01,
          display: '34.64',
        },
        explanation:
          'Let the height be $h$ and the base of the tower be $B$. In right triangle $QBT$, $QB = \\frac{h}{\\tan 60^\\circ} = \\frac{h}{\\sqrt{3}}$. In right triangle $PBT$, $PB = \\frac{h}{\\tan 30^\\circ} = h\\sqrt{3}$.\n$PB - QB = 40$: $h\\sqrt{3} - \\frac{h}{\\sqrt{3}} = \\frac{2h}{\\sqrt{3}} = 40$, so $h = 20\\sqrt{3} \\approx 34.64$.\nShortcut: angle $PTQ = 60^\\circ - 30^\\circ = 30^\\circ$, so triangle $PQT$ is isosceles with $QT = PQ = 40$, and $h = 40 \\sin 60^\\circ = 20\\sqrt{3}$.\nGiving $40$ answers for $QT$, the line of sight from $Q$, not the height.',
        hint: 'Write the horizontal distance from each point to the tower in terms of the height $h$.',
        sprTraps: [
          {
            value: 40,
            type: 'MISREAD',
            why: '$40$ is $QT$, the distance from $Q$ to the top of the tower. The height is the vertical leg, $40 \\sin 60^\\circ$.',
          },
          {
            value: 20,
            type: 'METHOD',
            why: 'You used $40 \\sin 30^\\circ$. From $Q$, the angle of elevation is $60^\\circ$, so $h = 40 \\sin 60^\\circ$.',
          },
          {
            value: 69.28,
            type: 'CALCULATION',
            why: 'You multiplied $40$ by $\\sqrt{3}$. Solving $\\frac{2h}{\\sqrt{3}} = 40$ gives $h = 20\\sqrt{3}$.',
          },
        ],
        figure: {
          file: 'right-triangles-trigonometry-q301.svg',
          alt: 'Tower BT stands on level ground. Points P and Q are on the ground on the same side, with PQ = 40 m. The angle of elevation to T is 30 degrees from P and 60 degrees from Q.',
        },
      },
      {
        id: 'q302',
        difficulty: 'HARD',
        stem: 'In triangle $ABC$ shown, angle $ACB$ is a right angle, $AC = 15$ and $BC = 20$. Segment $\\overline{CD}$ is perpendicular to $\\overline{AB}$. What is the value of $\\cos(\\angle BCD)$?',
        choices: ['$\\frac{4}{5}$', '$\\frac{3}{4}$', '$\\frac{4}{3}$', '$\\frac{3}{5}$'],
        correct: 3,
        explanation:
          '$AB = \\sqrt{15^2 + 20^2} = 25$.\nIn right triangle $BCD$, angle $BCD = 90^\\circ - \\angle B$. In triangle $ABC$, $\\angle A = 90^\\circ - \\angle B$ too, so $\\angle BCD = \\angle A$.\n$\\cos(\\angle BCD) = \\cos A = \\frac{AC}{AB} = \\frac{15}{25} = \\frac{3}{5}$.\nCheck with lengths: $CD = \\frac{15 \\cdot 20}{25} = 12$ and $BC = 20$, so $\\cos(\\angle BCD) = \\frac{CD}{BC} = \\frac{12}{20} = \\frac{3}{5}$.\n"$\\frac{4}{5}$" assumes angle $BCD$ equals angle $B$.',
        hint: 'Angle $BCD$ and angle $B$ are the acute angles of right triangle $BCD$. Which angle of triangle $ABC$ has the same measure as angle $BCD$?',
        traps: {
          '0': {
            type: 'TRAP',
            why: '$\\frac{4}{5}$ is $\\cos B$. Angle $BCD$ is not equal to angle $B$; it is the complement of $B$, which is angle $A$.',
          },
          '1': {
            type: 'METHOD',
            why: '$\\frac{3}{4}$ is the ratio of the two legs, $\\frac{15}{20}$, which is a tangent, not a cosine.',
          },
          '2': {
            type: 'CONCEPT',
            why: '$\\frac{4}{3}$ is $\\tan A$. A cosine of an acute angle is a leg over a hypotenuse, so it is less than $1$.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q302.svg',
          alt: 'Right triangle ABC with the right angle at C, AC = 15 and BC = 20. Segment CD is drawn from C perpendicular to hypotenuse AB, meeting it at D.',
        },
      },
      {
        id: 'q303',
        difficulty: 'HARD',
        stem: 'A $25$-foot ladder leans against a vertical wall with its foot $7$ feet from the base of the wall on level ground. The top of the ladder slides $4$ feet down the wall, as shown by the dashed ladder. How many feet does the foot of the ladder move away from the wall?',
        choices: ['$8$', '$4$', '$15$', '$20$'],
        correct: 0,
        explanation:
          'At first the top is $\\sqrt{25^2 - 7^2} = \\sqrt{576} = 24$ feet up the wall.\nAfter sliding, it is $24 - 4 = 20$ feet up, so the foot is $\\sqrt{25^2 - 20^2} = \\sqrt{225} = 15$ feet from the wall.\nThe foot moves $15 - 7 = 8$ feet.\n"$4$" assumes both ends move the same distance, and "$15$" is the new distance, not the change.',
        hint: 'Use the Pythagorean theorem twice: once before the slide and once after.',
        traps: {
          '1': {
            type: 'CONCEPT',
            why: "The ladder does not slide the same amount at both ends. Its length stays $25$, so recompute the foot's distance.",
          },
          '2': {
            type: 'MISREAD',
            why: '$15$ feet is the new distance from the wall. The question asks how far the foot moved: $15 - 7$.',
          },
          '3': {
            type: 'MISREAD',
            why: '$20$ feet is the new height of the top of the ladder, not the distance the foot moved.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q303.svg',
          alt: 'A 25-foot ladder against a wall, foot 7 ft from the wall and top 24 ft high. A dashed second position shows the top 4 ft lower and the foot farther from the wall.',
        },
      },
      {
        id: 'q304',
        difficulty: 'MEDIUM',
        stem: 'For an acute angle $\\theta$, $\\sin\\theta = \\frac{2\\sqrt{6}}{7}$. What is the value of $\\tan\\theta$?',
        choices: [
          '$\\frac{5\\sqrt{6}}{12}$',
          '$\\frac{2\\sqrt{6}}{5}$',
          '$\\frac{5}{7}$',
          '$\\frac{7}{5}$',
        ],
        correct: 1,
        explanation:
          'Draw a right triangle with opposite side $2\\sqrt{6}$ and hypotenuse $7$.\nAdjacent side: $\\sqrt{7^2 - (2\\sqrt{6})^2} = \\sqrt{49 - 24} = 5$.\n$\\tan\\theta = \\frac{2\\sqrt{6}}{5}$.\n"$\\frac{5}{7}$" is the cosine, and "$\\frac{5\\sqrt{6}}{12}$" is the reciprocal of the tangent.',
        hint: 'Sketch a right triangle that matches the sine, then find the missing side.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'You found $\\frac{\\text{adjacent}}{\\text{opposite}}$, which is $\\frac{1}{\\tan\\theta}$. Tangent is opposite over adjacent.',
          },
          '2': {
            type: 'MISREAD',
            why: '$\\frac{5}{7}$ is $\\cos\\theta$. You need one more step: $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$.',
          },
          '3': {
            type: 'METHOD',
            why: '$\\frac{7}{5}$ is hypotenuse over adjacent. Tangent compares the two legs, opposite over adjacent.',
          },
        },
      },
      {
        id: 'q305',
        difficulty: 'MEDIUM',
        stem: 'The rectangular box shown is $12$ inches long, $4$ inches wide and $3$ inches tall. What is the length of the diagonal $\\overline{PQ}$, which goes through the inside of the box from one corner to the opposite corner?',
        choices: ['$13$', '$19$', '$5$', '$\\sqrt{153}$'],
        correct: 0,
        explanation:
          'First find the diagonal of the bottom face: $\\sqrt{12^2 + 4^2} = \\sqrt{160}$.\nThat diagonal and the height $3$ are legs of a right triangle with hypotenuse $\\overline{PQ}$: $PQ = \\sqrt{160 + 9} = \\sqrt{169} = 13$.\nIn one step: $PQ = \\sqrt{12^2 + 4^2 + 3^2} = 13$.\n"$5$" is only a face diagonal, and "$19$" adds the lengths.',
        hint: 'Find a diagonal of one face first, then use it as a leg of a second right triangle.',
        traps: {
          '1': {
            type: 'METHOD',
            why: 'You added the three dimensions. Distances combine through squares: $\\sqrt{12^2 + 4^2 + 3^2}$.',
          },
          '2': {
            type: 'MISREAD',
            why: '$5$ is the diagonal of the $4$ by $3$ end face. $\\overline{PQ}$ also runs the full length of $12$.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You used only two dimensions, $12$ and $3$. The space diagonal uses all three: $12^2 + 4^2 + 3^2$.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q305.svg',
          alt: 'A rectangular box 12 long, 4 wide and 3 tall. A dashed diagonal PQ runs through the inside of the box from a bottom front corner P to the opposite top back corner Q.',
        },
      },
      {
        id: 'q306',
        difficulty: 'EASY',
        stem: 'In right triangle $ABC$ shown, the right angle is at $C$, $BC = 20$ and $AB = 29$. What is the value of $x$, the length of $\\overline{AC}$?',
        spr: {
          value: 21,
          display: '21',
        },
        explanation:
          '$\\overline{AB}$ is the hypotenuse, so $x^2 + 20^2 = 29^2$.\n$x^2 = 841 - 400 = 441$, so $x = 21$.\nSubtracting the lengths gives $9$, and stopping before the square root gives $441$.',
        hint: 'The side of length $29$ is across from the right angle.',
        sprTraps: [
          {
            value: 9,
            type: 'METHOD',
            why: 'You subtracted the lengths, $29 - 20$. Subtract the squares: $29^2 - 20^2 = 441$.',
          },
          {
            value: 441,
            type: 'CALCULATION',
            why: 'You found $x^2 = 441$ but did not take the square root.',
          },
          {
            value: 35.23,
            type: 'METHOD',
            why: 'You added the squares as if $29$ were a leg. The longest side, $29$, is the hypotenuse.',
          },
        ],
        figure: {
          file: 'right-triangles-trigonometry-q306.svg',
          alt: 'Right triangle ABC with the right angle at C. Leg BC is 20, hypotenuse AB is 29, and leg AC is labeled x.',
        },
      },
      {
        id: 'q307',
        difficulty: 'MEDIUM',
        stem: 'An angle measures $40^\\circ$. Its measure in radians is $k\\pi$. What is the value of $k$?',
        spr: {
          value: 0.2222222222222222,
          tolerance: 0.0002,
          display: '2/9',
        },
        explanation:
          'Multiply by $\\frac{\\pi}{180^\\circ}$: $40^\\circ \\cdot \\frac{\\pi}{180^\\circ} = \\frac{40}{180}\\pi = \\frac{2}{9}\\pi$.\nSo $k = \\frac{2}{9}$ (about $0.2222$).\nEntering $0.698$ gives the full radian measure $\\frac{2\\pi}{9}$, but $k$ is the number multiplied by $\\pi$.',
        hint: 'How many degrees are in $\\pi$ radians?',
        sprTraps: [
          {
            value: 4.5,
            type: 'CALCULATION',
            why: 'You divided $180$ by $40$. To convert, multiply $40$ by $\\frac{\\pi}{180}$, so $k = \\frac{40}{180}$.',
          },
          {
            value: 0.698,
            type: 'MISREAD',
            why: '$0.698$ is the radian measure $\\frac{2\\pi}{9}$ itself. The question asks for $k$, the coefficient of $\\pi$.',
          },
          {
            value: 0.1111,
            type: 'METHOD',
            why: 'You used $360^\\circ$ for $\\pi$ radians. $\\pi$ radians is a half turn, $180^\\circ$.',
          },
        ],
      },
      {
        id: 'q308',
        difficulty: 'EASY',
        stem: 'The figure shows an equilateral triangle with side length $10$ and a dashed altitude of length $h$. What is the value of $h$?',
        choices: ['$5\\sqrt{3}$', '$10\\sqrt{3}$', '$5$', '$5\\sqrt{2}$'],
        correct: 0,
        explanation:
          'The altitude cuts the base in half, making a right triangle with hypotenuse $10$ and short leg $5$.\n$h = \\sqrt{10^2 - 5^2} = \\sqrt{75} = 5\\sqrt{3}$.\n"$10\\sqrt{3}$" multiplies the wrong side by $\\sqrt{3}$.',
        hint: 'The altitude splits the base into two equal parts. Look at one of the right triangles formed.',
        traps: {
          '1': {
            type: 'CALCULATION',
            why: 'You multiplied the whole side by $\\sqrt{3}$. The altitude is the long leg of a triangle whose short leg is $5$.',
          },
          '2': {
            type: 'CONCEPT',
            why: '$5$ is half the base, the short leg. The altitude is longer: $\\sqrt{10^2 - 5^2}$.',
          },
          '3': {
            type: 'CONCEPT',
            why: '$\\sqrt{2}$ goes with $45^\\circ$ angles. The altitude splits the triangle into $30^\\circ$-$60^\\circ$-$90^\\circ$ triangles.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q308.svg',
          alt: 'An equilateral triangle with all sides 10. A dashed altitude of length h is drawn from the top vertex perpendicular to the base, meeting it at its midpoint.',
        },
      },
      {
        id: 'q309',
        difficulty: 'EASY',
        stem: 'The legs of a right triangle have lengths $12$ and $35$. What is the length of the hypotenuse?',
        choices: ['$47$', '$37$', '$\\sqrt{1{,}081}$', '$1{,}369$'],
        correct: 1,
        explanation:
          '$c^2 = 12^2 + 35^2 = 144 + 1{,}225 = 1{,}369$.\n$c = \\sqrt{1{,}369} = 37$.\n"$1{,}369$" is $c^2$, and "$47$" adds the legs.',
        hint: 'Square both legs before you combine them.',
        traps: {
          '0': {
            type: 'METHOD',
            why: 'You added the legs. The Pythagorean theorem adds their squares: $12^2 + 35^2$.',
          },
          '2': {
            type: 'METHOD',
            why: 'You subtracted the squares, $35^2 - 12^2$. Add them when you are finding the hypotenuse.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You found $c^2 = 1{,}369$ and stopped. Take the square root.',
          },
        },
      },
      {
        id: 'q310',
        difficulty: 'MEDIUM',
        stem: 'In triangle $ABC$ shown, angle $C$ is a right angle, $AC = 16$ and $AB = 20$. What is the value of $\\sin B$?',
        choices: ['$\\frac{4}{5}$', '$\\frac{3}{5}$', '$\\frac{5}{4}$', '$\\frac{3}{4}$'],
        correct: 0,
        explanation:
          'From angle $B$, the opposite side is $AC = 16$ and the hypotenuse is $AB = 20$.\n$\\sin B = \\frac{16}{20} = \\frac{4}{5}$. (You do not even need $BC = 12$.)\n"$\\frac{3}{5}$" uses $BC$, the side adjacent to $B$.',
        hint: 'Which side is opposite angle $B$?',
        traps: {
          '1': {
            type: 'CONCEPT',
            why: '$\\frac{3}{5}$ is $\\sin A$ (or $\\cos B$). From angle $B$, the opposite side is $AC = 16$.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'You flipped the ratio. Sine is opposite over hypotenuse, and a sine is never greater than $1$.',
          },
          '3': {
            type: 'METHOD',
            why: '$\\frac{3}{4}$ is $\\frac{BC}{AC}$, a ratio of legs. Sine divides by the hypotenuse.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q310.svg',
          alt: 'Right triangle ABC with the right angle at C. Leg AC is 16 and hypotenuse AB is 20.',
        },
      },
      {
        id: 'q311',
        difficulty: 'HARD',
        stem: 'In triangle $ABC$ shown, angle $A$ measures $60^\\circ$, angle $B$ measures $45^\\circ$, and $AC = 8$. Segment $\\overline{CD}$ is the altitude from $C$ to $\\overline{AB}$. What is the length of $\\overline{AB}$?',
        choices: ['$4 + 4\\sqrt{6}$', '$8 + 4\\sqrt{3}$', '$4 + 4\\sqrt{3}$', '$8\\sqrt{3}$'],
        correct: 2,
        explanation:
          'In right triangle $ADC$: $AD = 8\\cos 60^\\circ = 4$ and $CD = 8\\sin 60^\\circ = 4\\sqrt{3}$.\nIn right triangle $BDC$, angle $B$ is $45^\\circ$, so $DB = CD = 4\\sqrt{3}$.\n$AB = AD + DB = 4 + 4\\sqrt{3}$ (about $10.93$).\n"$4 + 4\\sqrt{6}$" uses $BC$ instead of $DB$.',
        hint: 'The altitude splits the triangle into a $30^\\circ$-$60^\\circ$-$90^\\circ$ triangle and a $45^\\circ$-$45^\\circ$-$90^\\circ$ triangle.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'You treated $DB$ as $CD\\sqrt{2}$, which is the hypotenuse $BC$. In the $45^\\circ$ triangle, the legs $DB$ and $CD$ are equal.',
          },
          '1': {
            type: 'MISREAD',
            why: 'You used $AC = 8$ in place of $AD$. $AD$ is the short leg of a $30^\\circ$-$60^\\circ$-$90^\\circ$ triangle, $8 \\cos 60^\\circ = 4$.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You took $AD$ to be $4\\sqrt{3}$ as well. $AD$ is the side next to the $60^\\circ$ angle, so $AD = 4$, not $4\\sqrt{3}$.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q311.svg',
          alt: 'Triangle ABC with angle A = 60 degrees, angle B = 45 degrees and AC = 8. A dashed altitude CD meets AB at D at a right angle, with D between A and B.',
        },
      },
      {
        id: 'q312',
        difficulty: 'HARD',
        stem: 'In triangle $ABC$, angle $C$ is a right angle, $\\tan B = 2.4$, and $AB = 39$. What is the length of $\\overline{AC}$?',
        spr: {
          value: 36,
          display: '36',
        },
        explanation:
          '$\\tan B = \\frac{AC}{BC} = 2.4 = \\frac{12}{5}$, so $AC = 12k$ and $BC = 5k$ for some $k > 0$.\nThen $AB = \\sqrt{(12k)^2 + (5k)^2} = 13k = 39$, so $k = 3$.\n$AC = 12 \\cdot 3 = 36$ (and $BC = 15$).\nGiving $15$ finds $BC$, the side adjacent to $B$.',
        hint: 'Write $2.4$ as a fraction. Which Pythagorean triple has legs in that ratio?',
        sprTraps: [
          {
            value: 15,
            type: 'MISREAD',
            why: '$15$ is $BC$, the side adjacent to angle $B$. $\\overline{AC}$ is opposite $B$, the $12$ part of the ratio.',
          },
          {
            value: 93.6,
            type: 'METHOD',
            why: 'You multiplied $39 \\cdot 2.4$. Tangent compares the two legs, not a leg with the hypotenuse $39$.',
          },
        ],
      },
      {
        id: 'q313',
        difficulty: 'MEDIUM',
        stem: 'In the right triangle shown, $\\sin\\theta = \\frac{8}{17}$ and the side opposite angle $\\theta$ has length $24$. What is the length $c$ of the hypotenuse?',
        choices: ['$45$', '$17$', '$3$', '$51$'],
        correct: 3,
        explanation:
          '$\\sin\\theta = \\frac{24}{c} = \\frac{8}{17}$.\nCross-multiply: $8c = 24 \\cdot 17 = 408$, so $c = 51$.\n(The triangle is an $8$-$15$-$17$ triangle scaled by $3$: sides $24$, $45$, $51$.)\n"$17$" forgets to scale up the model triangle.',
        hint: 'Set the sine ratio from the figure equal to $\\frac{8}{17}$.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: '$45$ is the leg adjacent to $\\theta$. The hypotenuse is $c$, the longest side.',
          },
          '1': {
            type: 'CONCEPT',
            why: '$17$ is the hypotenuse of the $8$-$15$-$17$ model triangle. This triangle is $3$ times as large because $24 = 3 \\cdot 8$.',
          },
          '2': {
            type: 'MISREAD',
            why: '$3$ is the scale factor from the $8$-$15$-$17$ triangle. Multiply $17$ by it to get the hypotenuse.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q313.svg',
          alt: 'A right triangle with acute angle θ. The leg opposite θ is 24 and the hypotenuse is labeled c.',
        },
      },
    ],
    circles: [
      {
        id: 'q301',
        difficulty: 'HARD',
        stem: 'In the figure, $\\overline{CD}$ is a diameter of the circle with center $O$, and chord $\\overline{AB}$ is perpendicular to $\\overline{CD}$ at point $E$. If $AB = 16$ and $CE = 4$, what is the radius of the circle?',
        choices: ['$20$', '$4\\sqrt{5}$', '$10$', '$16$'],
        correct: 2,
        explanation:
          'A diameter perpendicular to a chord bisects it, so $AE = EB = 8$.\nLet the radius be $r$. Then $OE = r - 4$, and in right triangle $OEB$: $(r - 4)^2 + 8^2 = r^2$.\n$r^2 - 8r + 16 + 64 = r^2$, so $8r = 80$ and $r = 10$.\nCheck: $OE = 6$, and $6^2 + 8^2 = 10^2$.\n"$4\\sqrt{5}$" treats $4$ as the distance from the center to the chord.',
        hint: 'Call the radius $r$. How far is $E$ from the center, in terms of $r$?',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You found the length of diameter $CD$, $4 + 16 = 20$. The radius is half of it.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'You used $CE = 4$ as the distance from $O$ to the chord. $E$ is $4$ from $C$, not from $O$; $OE = r - 4$.',
          },
          '3': {
            type: 'MISREAD',
            why: 'You found $ED = 16$. That is only part of the diameter; add $CE$ and halve.',
          },
        },
        figure: {
          file: 'circles-q301.svg',
          alt: 'A circle with center O. Vertical diameter CD meets horizontal chord AB at E at a right angle, with E between C and O. CE is 4. AB has length 16.',
        },
      },
      {
        id: 'q302',
        difficulty: 'EASY',
        stem: 'In the $xy$-plane, a circle has equation $(x + 4)^2 + (y - 1)^2 = 36$. What is the diameter of the circle?',
        spr: {
          value: 12,
          display: '12',
        },
        explanation:
          'The standard form is $(x - h)^2 + (y - k)^2 = r^2$, so $r^2 = 36$ and $r = 6$.\nThe diameter is $2r = 12$.\n"$6$" is the radius, and "$36$" is $r^2$, not the radius or diameter.',
        hint: 'The number on the right side of the equation is not the radius itself.',
        sprTraps: [
          {
            value: 6,
            type: 'MISREAD',
            why: 'You found the radius. The question asks for the diameter, which is twice the radius.',
          },
          {
            value: 36,
            type: 'CONCEPT',
            why: 'The right side of the equation is $r^2$. Take the square root to get $r = 6$, then double it.',
          },
          {
            value: 72,
            type: 'CONCEPT',
            why: 'You doubled $36$, but $36$ is $r^2$. The radius is $\\sqrt{36} = 6$, so the diameter is $12$.',
          },
        ],
      },
      {
        id: 'q303',
        difficulty: 'MEDIUM',
        stem: 'In the figure, $O$ is the center of a circle with radius $9$, and minor arc $AB$ has length $6\\pi$. What is the measure of central angle $\\theta$, in degrees?',
        spr: {
          value: 120,
          display: '120',
        },
        explanation:
          'The circumference is $2\\pi(9) = 18\\pi$.\nThe arc is $\\frac{6\\pi}{18\\pi} = \\frac{1}{3}$ of the circle.\nSo $\\theta = \\frac{1}{3}(360^\\circ) = 120^\\circ$.\nUsing $\\pi r = 9\\pi$ as the circumference gives $240$, and $\\frac{6\\pi}{9} \\approx 2.09$ is the angle in radians, not degrees.',
        hint: 'What fraction of the whole circumference is the arc?',
        sprTraps: [
          {
            value: 240,
            type: 'METHOD',
            why: 'You used $9\\pi$ as the circumference. The circumference is $2\\pi r = 18\\pi$.',
          },
          {
            value: 2.0944,
            type: 'MISREAD',
            why: 'You found $\\theta = \\frac{s}{r}$ in radians, about $2.09$. The question asks for degrees.',
          },
          {
            value: 60,
            type: 'CALCULATION',
            why: 'You found the fraction $\\frac{1}{3}$ but took it of $180^\\circ$. A full circle is $360^\\circ$.',
          },
        ],
        figure: {
          file: 'circles-q303.svg',
          alt: 'A circle with center O and radius 9. Radii OA and OB form central angle theta. Minor arc AB, shown in bold, has length 6π.',
        },
      },
      {
        id: 'q304',
        difficulty: 'MEDIUM',
        stem: 'In the $xy$-plane, a circle has center $(3, 1)$ and passes through the point $(-2, 13)$. Which equation represents the circle?',
        choices: [
          '$(x + 3)^2 + (y + 1)^2 = 169$',
          '$(x - 3)^2 + (y - 1)^2 = 13$',
          '$(x - 3)^2 + (y - 1)^2 = 169$',
          '$(x + 2)^2 + (y - 13)^2 = 169$',
        ],
        correct: 2,
        explanation:
          'The radius is the distance from $(3, 1)$ to $(-2, 13)$: $\\sqrt{(-5)^2 + 12^2} = \\sqrt{169} = 13$.\nSo $r^2 = 169$ and the equation is $(x - 3)^2 + (y - 1)^2 = 169$.\n"$(x - 3)^2 + (y - 1)^2 = 13$" uses $r$ instead of $r^2$.',
        hint: 'You do not need the radius itself. What does $(x - h)^2 + (y - k)^2$ equal at a point on the circle?',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'You flipped the signs of the center. A center at $(3, 1)$ gives $(x - 3)^2$ and $(y - 1)^2$.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'The radius is $13$, but the right side of the equation is $r^2 = 169$.',
          },
          '3': {
            type: 'MISREAD',
            why: 'You used the point on the circle as the center. The center is $(3, 1)$; $(-2, 13)$ is only a point on the circle.',
          },
        },
      },
      {
        id: 'q305',
        difficulty: 'MEDIUM',
        stem: 'Quadrilateral $ABCD$ is inscribed in the circle shown. Angle $A$ measures $(2x + 10)^\\circ$ and angle $C$ measures $(3x - 5)^\\circ$. What is the measure of angle $A$?',
        choices: ['$80^\\circ$', '$35^\\circ$', '$100^\\circ$', '$40^\\circ$'],
        correct: 0,
        explanation:
          'Opposite angles of a quadrilateral inscribed in a circle add to $180^\\circ$.\n$(2x + 10) + (3x - 5) = 180$, so $5x + 5 = 180$ and $x = 35$.\nAngle $A = 2(35) + 10 = 80^\\circ$.\n"$40^\\circ$" comes from setting the two angles equal, which is not true here.',
        hint: 'Angles $A$ and $C$ are opposite each other. Each intercepts the arc the other does not.',
        traps: {
          '1': {
            type: 'MISREAD',
            why: 'You found $x = 35$ and stopped. Substitute it into $2x + 10$ to get the angle.',
          },
          '2': {
            type: 'MISREAD',
            why: 'You found angle $C$, $3(35) - 5 = 100^\\circ$. The question asks for angle $A$.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'You set the angles equal. Opposite angles of an inscribed quadrilateral are supplementary, not equal.',
          },
        },
        figure: {
          file: 'circles-q305.svg',
          alt: 'Quadrilateral ABCD with all four vertices on a circle. Angle A, at vertex A, measures (2x + 10) degrees, and the opposite angle C measures (3x − 5) degrees.',
        },
      },
      {
        id: 'q306',
        difficulty: 'EASY',
        stem: 'In the figure, line $PQ$ is tangent to the circle with center $O$ at point $P$, and angle $POQ$ measures $62^\\circ$. What is the measure of angle $PQO$?',
        choices: ['$62^\\circ$', '$118^\\circ$', '$90^\\circ$', '$28^\\circ$'],
        correct: 3,
        explanation:
          'A tangent line is perpendicular to the radius at the point of tangency, so angle $OPQ = 90^\\circ$.\nIn triangle $OPQ$: angle $PQO = 180^\\circ - 90^\\circ - 62^\\circ = 28^\\circ$.\n"$118^\\circ$" forgets the right angle at $P$.',
        hint: 'What angle does a radius make with a tangent line at the point where they meet?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'Angles $POQ$ and $PQO$ are not equal. The triangle has a right angle at $P$, so they add to $90^\\circ$.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'You subtracted $62^\\circ$ from $180^\\circ$ and forgot the right angle at $P$, which uses another $90^\\circ$.',
          },
          '2': {
            type: 'MISREAD',
            why: 'The right angle is at $P$, where the radius meets the tangent. Angle $PQO$ is at $Q$.',
          },
        },
        figure: {
          file: 'circles-q306.svg',
          alt: 'A circle with center O. Line PQ is tangent to the circle at P, with a right angle marked at P between radius OP and the line. Segment OQ is drawn, and angle POQ measures 62 degrees.',
        },
      },
      {
        id: 'q307',
        difficulty: 'MEDIUM',
        stem: 'In the circle shown with center $O$, chord $AB$ has length $24$, and the perpendicular distance from $O$ to $\\overline{AB}$ is $5$. What is the circumference of the circle?',
        choices: ['$13\\pi$', '$169\\pi$', '$24\\pi$', '$26\\pi$'],
        correct: 3,
        explanation:
          'The perpendicular from $O$ bisects the chord, so each half is $12$.\nA radius to $A$ or $B$ is the hypotenuse of a right triangle with legs $12$ and $5$: $r = \\sqrt{144 + 25} = 13$.\nCircumference $= 2\\pi(13) = 26\\pi$.\n"$24\\pi$" assumes the chord is a diameter.',
        hint: 'Draw a radius to one end of the chord. What right triangle do you see?',
        traps: {
          '0': {
            type: 'METHOD',
            why: 'You found the radius $13$ but used $\\pi r$. Circumference is $2\\pi r = 26\\pi$.',
          },
          '1': {
            type: 'MISREAD',
            why: 'You found the area, $\\pi(13)^2$. The question asks for the circumference.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'You treated chord $AB$ as a diameter. It does not pass through $O$, so it is shorter than the diameter.',
          },
        },
        figure: {
          file: 'circles-q307.svg',
          alt: 'A circle with center O. Chord AB has length 24. A dashed segment from O meets AB at a right angle and has length 5.',
        },
      },
      {
        id: 'q308',
        difficulty: 'MEDIUM',
        stem: 'In the figure, $O$ is the center of the circle, and angle $AOC$ measures $140^\\circ$. Point $B$ lies on the major arc $AC$. What is the measure of angle $ABC$?',
        choices: ['$140^\\circ$', '$70^\\circ$', '$110^\\circ$', '$40^\\circ$'],
        correct: 1,
        explanation:
          'Angle $ABC$ intercepts minor arc $AC$, which has the same measure as central angle $AOC$: $140^\\circ$.\nAn inscribed angle is half its intercepted arc: $\\frac{1}{2}(140^\\circ) = 70^\\circ$.\n"$110^\\circ$" would be correct only if $B$ were on the minor arc, where the intercepted arc is $220^\\circ$.',
        hint: 'Which arc does angle $ABC$ open onto, and how does that compare with angle $AOC$?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'An inscribed angle is not equal to the central angle on the same arc. It is half as large.',
          },
          '2': {
            type: 'CONCEPT',
            why: '$110^\\circ$ is the inscribed angle for a point on the minor arc. $B$ is on the major arc, so angle $ABC$ intercepts the $140^\\circ$ arc.',
          },
          '3': {
            type: 'METHOD',
            why: 'You subtracted $140^\\circ$ from $180^\\circ$, as if the angles were supplementary. Use the inscribed angle rule.',
          },
        },
        figure: {
          file: 'circles-q308.svg',
          alt: 'A circle with center O. Radii OA and OC form a central angle of 140 degrees. Point B is on the major arc, and chords BA and BC form angle ABC.',
        },
      },
      {
        id: 'q309',
        difficulty: 'MEDIUM',
        stem: 'In the $xy$-plane shown, the line $y = 2x - 5$ intersects the circle $x^2 + y^2 = 25$ at the points $(0, -5)$ and $(a, b)$. What is the value of $a + b$?',
        spr: {
          value: 7,
          display: '7',
        },
        explanation:
          'Substitute $y = 2x - 5$ into the circle: $x^2 + (2x - 5)^2 = 25$.\n$x^2 + 4x^2 - 20x + 25 = 25$, so $5x^2 - 20x = 0$ and $5x(x - 4) = 0$.\n$x = 0$ gives $(0, -5)$; $x = 4$ gives $y = 2(4) - 5 = 3$. So $(a, b) = (4, 3)$ and $a + b = 7$.\nGiving only $a = 4$ is a common slip.',
        hint: 'Substitute the line into the circle equation and solve for $x$.',
        sprTraps: [
          {
            value: 4,
            type: 'MISREAD',
            why: 'You found $a = 4$. The question asks for $a + b$; find $b$ from the line.',
          },
          {
            value: 3,
            type: 'MISREAD',
            why: 'You found $b = 3$. The question asks for $a + b$, the sum of both coordinates.',
          },
          {
            value: -1,
            type: 'MISREAD',
            why: 'You added $a = 4$ to the $y$-coordinate of the other point, $-5$. Find $b$ from the line: $b = 2(4) - 5 = 3$.',
          },
        ],
        figure: {
          file: 'circles-q309.svg',
          alt: 'The circle x² + y² = 25, centered at the origin with radius 5, and the line y = 2x − 5 crossing it at (0, −5) and at a second point (a, b) in the first quadrant.',
        },
      },
      {
        id: 'q310',
        difficulty: 'EASY',
        stem: 'In the figure, $\\overline{AB}$ is a diameter of the circle with center $O$, and point $C$ lies on the circle. Angle $CAB$ measures $34^\\circ$. What is the measure of angle $ABC$?',
        choices: ['$34^\\circ$', '$146^\\circ$', '$56^\\circ$', '$90^\\circ$'],
        correct: 2,
        explanation:
          'An angle inscribed in a semicircle is a right angle, so angle $ACB = 90^\\circ$.\nAngle $ABC = 180^\\circ - 90^\\circ - 34^\\circ = 56^\\circ$.\n"$90^\\circ$" is angle $ACB$, at the vertex on the circle.',
        hint: 'What do you know about an angle whose sides pass through the ends of a diameter?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'Triangle $ABC$ is not isosceles at $A$ and $B$. The angles at $A$ and $B$ add to $90^\\circ$, so they are equal only at $45^\\circ$.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'You subtracted only $34^\\circ$ from $180^\\circ$. Angle $C$ also uses $90^\\circ$ of the triangle.',
          },
          '3': {
            type: 'MISREAD',
            why: 'Angle $ACB$ is the right angle, because it is inscribed in a semicircle. The question asks for angle $ABC$.',
          },
        },
        figure: {
          file: 'circles-q310.svg',
          alt: 'A circle with center O. AB is a diameter through O, and C is a point on the circle. Triangle ABC is drawn, and angle CAB measures 34 degrees.',
        },
      },
      {
        id: 'q311',
        difficulty: 'HARD',
        stem: 'In the figure, $\\overline{PA}$ and $\\overline{PB}$ are tangent to the circle with center $O$ at $A$ and $B$. The radius of the circle is $8$ and $OP = 17$. What is the area of the shaded quadrilateral $OAPB$?',
        choices: ['$60$', '$136$', '$240$', '$120$'],
        correct: 3,
        explanation:
          'A radius meets a tangent at a right angle, so triangle $OAP$ has a right angle at $A$.\n$PA = \\sqrt{17^2 - 8^2} = \\sqrt{225} = 15$.\nArea of triangle $OAP = \\frac{1}{2}(8)(15) = 60$, and triangle $OBP$ is congruent to it.\nArea of $OAPB = 2(60) = 120$.\n"$60$" counts only one of the two triangles.',
        hint: 'Split the quadrilateral along $\\overline{OP}$ into two right triangles.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You found the area of only triangle $OAP$. The quadrilateral is made of two congruent right triangles.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'You multiplied $8 \\cdot 17$. $OP$ is a diagonal of the kite, not a side perpendicular to the radius; you need the tangent length $15$.',
          },
          '2': {
            type: 'METHOD',
            why: 'You multiplied the two legs, $8 \\cdot 15$, for each triangle without the $\\frac{1}{2}$.',
          },
        },
        figure: {
          file: 'circles-q311.svg',
          alt: 'A circle with center O and radius 8. Tangent segments PA and PB touch the circle at A and B, with right angles at A and B. OP is 17. Quadrilateral OAPB is shaded.',
        },
      },
      {
        id: 'q312',
        difficulty: 'HARD',
        stem: 'In the $xy$-plane, which of the following equations represents a circle that is tangent to both the $x$-axis and the $y$-axis?',
        choices: [
          '$x^2 + y^2 - 8x + 8y + 16 = 0$',
          '$x^2 + y^2 - 8x + 8y = 0$',
          '$x^2 + y^2 - 8x + 4y + 16 = 0$',
          '$x^2 + y^2 - 16x + 16y + 16 = 0$',
        ],
        correct: 0,
        explanation:
          'A circle is tangent to both axes when its radius equals $|h|$ and $|k|$, the distances from its center to the axes.\n$x^2 + y^2 - 8x + 8y + 16 = 0$ becomes $(x - 4)^2 + (y + 4)^2 = 16 + 16 - 16 = 16$: center $(4, -4)$, radius $4$. It touches both axes.\n$x^2 + y^2 - 8x + 8y = 0$ has radius $\\sqrt{32}$; $x^2 + y^2 - 8x + 4y + 16 = 0$ has center $(4, -2)$ and radius $2$, touching only the $x$-axis; $x^2 + y^2 - 16x + 16y + 16 = 0$ has center $(8, -8)$ and radius $\\sqrt{112}$.',
        hint: 'Complete the square for each choice and compare the radius with the distances from the center to the axes.',
        traps: {
          '1': {
            type: 'TRAP',
            why: 'This circle has center $(4, -4)$ but radius $\\sqrt{32}$, and it passes through the origin. It crosses both axes instead of touching them.',
          },
          '2': {
            type: 'TRAP',
            why: 'This circle has center $(4, -2)$ and radius $2$, so it touches the $x$-axis, but it is $4$ units from the $y$-axis.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'The center is $(8, -8)$, but the constant $16$ changes the radius: $r^2 = 64 + 64 - 16 = 112$, so $r \\ne 8$ and the circle crosses both axes.',
          },
        },
      },
      {
        id: 'q313',
        difficulty: 'MEDIUM',
        stem: 'In the figure, $\\overline{AB}$ is a diameter of the circle with center $O$, and $C$ is on the circle. If $AC = 9$ and $BC = 12$, what is the radius of the circle?',
        spr: {
          value: 7.5,
          display: '7.5',
        },
        explanation:
          'Angle $ACB$ is inscribed in a semicircle, so it is a right angle.\nBy the Pythagorean theorem, $AB = \\sqrt{9^2 + 12^2} = \\sqrt{225} = 15$.\n$AB$ is a diameter, so the radius is $\\frac{15}{2} = 7.5$.\nStopping at the diameter gives $15$.',
        hint: 'What kind of angle is inscribed in a semicircle?',
        sprTraps: [
          {
            value: 15,
            type: 'MISREAD',
            why: 'You found the diameter $AB$. The radius is half of it.',
          },
          {
            value: 10.5,
            type: 'METHOD',
            why: 'You took half of $9 + 12$. $AB$ is the hypotenuse of a right triangle, $\\sqrt{9^2 + 12^2} = 15$.',
          },
        ],
        figure: {
          file: 'circles-q313.svg',
          alt: 'A circle with center O. AB is a diameter, and C is on the circle with a right angle marked at C. AC is 9 and BC is 12.',
        },
      },
    ],
  },
};
