import type { SatBank } from '../types';

/** Extra geometry-and-trigonometry items (part b). Keys are skill slugs of the domain. */
export const BANK: SatBank = {
  domain: 'geometry-and-trigonometry',
  items: {
    'area-volume': [
      {
        id: 'q201',
        difficulty: 'EASY',
        stem: 'The rectangular prism shown has length $7$ centimeters, width $4$ centimeters and height $9$ centimeters. What is the volume of the prism, in cubic centimeters?',
        spr: {
          value: 252,
          display: '252',
        },
        explanation:
          'The volume of a rectangular prism is length times width times height.\n$V = 7 \\cdot 4 \\cdot 9 = 252$ cubic centimeters.\nAdding the dimensions gives $20$, and the surface area is $254$; neither is the volume.',
        hint: 'Multiply all three dimensions together.',
        sprTraps: [
          {
            value: 20,
            type: 'METHOD',
            why: 'You added the three dimensions. Volume multiplies them: $7 \\cdot 4 \\cdot 9$.',
          },
          {
            value: 254,
            type: 'MISREAD',
            why: 'You found the surface area, $2(28 + 63 + 36) = 254$. The question asks for volume.',
          },
          {
            value: 28,
            type: 'METHOD',
            why: 'You found the area of the base, $7 \\cdot 4$, but did not multiply by the height of $9$.',
          },
        ],
        figure: {
          file: 'area-volume-q201.svg',
          alt: 'A rectangular prism with length 7 centimeters, width 4 centimeters, and height 9 centimeters.',
        },
      },
      {
        id: 'q202',
        difficulty: 'EASY',
        stem: 'The right circular cylinder shown has base radius $4$ and height $6$. The volume of the cylinder is $k\\pi$ cubic units. What is the value of $k$?',
        spr: {
          value: 96,
          display: '96',
        },
        explanation:
          'Volume of a cylinder $= \\pi r^2 h$.\n$V = \\pi (4)^2 (6) = 96\\pi$, so $k = 96$.\nUsing $2\\pi r h$ gives the lateral area, $48\\pi$, and forgetting to square the radius gives $24\\pi$.',
        hint: 'The base is a circle. Multiply its area by the height.',
        sprTraps: [
          {
            value: 48,
            type: 'METHOD',
            why: 'You used $2\\pi rh$, which is the area of the curved side, not the volume.',
          },
          {
            value: 24,
            type: 'CALCULATION',
            why: 'You forgot to square the radius: $\\pi(4)(6) = 24\\pi$. Use $r^2 = 16$.',
          },
          {
            value: 32,
            type: 'METHOD',
            why: 'You used the cone formula, $\\frac{1}{3}\\pi r^2 h$. A cylinder has no $\\frac{1}{3}$.',
          },
        ],
        figure: {
          file: 'area-volume-q202.svg',
          alt: 'A right circular cylinder with base radius 4 and height 6.',
        },
      },
      {
        id: 'q203',
        difficulty: 'EASY',
        stem: 'A sphere has a radius of $5$ inches. What is the volume of the sphere, in cubic inches?',
        choices: ['$\\frac{500}{3}\\pi$', '$100\\pi$', '$125\\pi$', '$\\frac{20}{3}\\pi$'],
        correct: 0,
        explanation:
          'Volume of a sphere $= \\frac{4}{3}\\pi r^3$.\n$V = \\frac{4}{3}\\pi(5)^3 = \\frac{4}{3}\\pi(125) = \\frac{500}{3}\\pi$.\n"$100\\pi$" is the surface area, and "$125\\pi$" leaves out the $\\frac{4}{3}$.',
        hint: 'The volume formula for a sphere uses the cube of the radius.',
        traps: {
          '1': {
            type: 'METHOD',
            why: 'You found the surface area, $4\\pi r^2 = 100\\pi$. Volume uses $\\frac{4}{3}\\pi r^3$.',
          },
          '2': {
            type: 'METHOD',
            why: 'You used $\\pi r^3$ and left out the $\\frac{4}{3}$ in the sphere formula.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You did not cube the radius: $\\frac{4}{3}\\pi(5) = \\frac{20}{3}\\pi$. Use $5^3 = 125$.',
          },
        },
      },
      {
        id: 'q204',
        difficulty: 'MEDIUM',
        stem: 'The right circular cone shown has a base radius of $5$ and a height of $12$. What is the volume of the cone?',
        choices: ['$300\\pi$', '$100\\pi$', '$65\\pi$', '$20\\pi$'],
        correct: 1,
        explanation:
          'Volume of a cone $= \\frac{1}{3}\\pi r^2 h$.\n$V = \\frac{1}{3}\\pi(25)(12) = 100\\pi$.\n"$300\\pi$" leaves out the $\\frac{1}{3}$, "$65\\pi$" is the curved surface area, and "$20\\pi$" forgets to square $5$.',
        hint: 'A cone is one third of the cylinder with the same base and height.',
        traps: {
          '0': {
            type: 'METHOD',
            why: 'You used $\\pi r^2 h$, the cylinder formula. A cone holds one third as much: $\\frac{1}{3}\\pi r^2 h$.',
          },
          '2': {
            type: 'MISREAD',
            why: 'You found the lateral surface area $\\pi r \\ell$ with slant height $13$. The question asks for volume.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You did not square the radius: $\\frac{1}{3}\\pi(5)(12) = 20\\pi$. Use $r^2 = 25$.',
          },
        },
        figure: {
          file: 'area-volume-q204.svg',
          alt: 'A right circular cone with base radius 5 and height 12, drawn from the apex straight down to the center of the base.',
        },
      },
      {
        id: 'q205',
        difficulty: 'MEDIUM',
        stem: 'In trapezoid $ABCD$ shown, $\\overline{DC}$ is parallel to $\\overline{AB}$, $AB = 22$, and $AD = DC = BC = 10$. What is the area of the trapezoid?',
        choices: ['$160$', '$128$', '$96$', '$256$'],
        correct: 1,
        explanation:
          'Drop perpendiculars from $D$ and $C$ to $\\overline{AB}$. Since the trapezoid is isosceles, each overhang is $\\frac{22 - 10}{2} = 6$.\nEach leg is the hypotenuse of a right triangle with leg $6$: height $= \\sqrt{10^2 - 6^2} = 8$.\nArea $= \\frac{1}{2}(10 + 22)(8) = 128$.\n"$160$" uses the slanted leg $10$ as the height, and "$256$" forgets the $\\frac{1}{2}$.',
        hint: 'Draw the heights from the top corners to form two right triangles.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'You used the leg $AD = 10$ as the height. The legs are slanted; the height is the perpendicular distance, $8$.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'You took $6$ as the height. $6$ is the horizontal overhang; the height is $\\sqrt{10^2 - 6^2} = 8$.',
          },
          '3': {
            type: 'METHOD',
            why: 'You added the bases and multiplied by the height but forgot to divide by $2$.',
          },
        },
        figure: {
          file: 'area-volume-q205.svg',
          alt: 'Trapezoid ABCD with AB parallel to DC. AB is 22, DC is 10, and legs AD and BC are each 10, marked congruent.',
        },
      },
      {
        id: 'q206',
        difficulty: 'MEDIUM',
        stem: 'An aquarium shaped like a rectangular prism is $60$ centimeters long, $30$ centimeters wide and $40$ centimeters tall. It contains water to a depth of $25$ centimeters. How many more liters of water are needed to fill the aquarium completely? ($1$ liter $= 1{,}000$ cubic centimeters)',
        choices: ['$27$', '$45$', '$72$', '$2.7$'],
        correct: 0,
        explanation:
          'The empty part is $40 - 25 = 15$ centimeters deep.\nIts volume is $60 \\cdot 30 \\cdot 15 = 27{,}000$ cubic centimeters.\n$27{,}000 \\div 1{,}000 = 27$ liters.\n"$45$" is the water already in the tank, and "$72$" is the whole tank.',
        hint: 'How deep is the empty part of the tank?',
        traps: {
          '1': {
            type: 'MISREAD',
            why: 'You found the volume of water already in the tank, $60 \\cdot 30 \\cdot 25$. The question asks how much more is needed.',
          },
          '2': {
            type: 'MISREAD',
            why: 'You found the capacity of the whole tank. Subtract the water that is already there.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You divided by $10{,}000$ instead of $1{,}000$ when converting cubic centimeters to liters.',
          },
        },
        figure: {
          file: 'area-volume-q206.svg',
          alt: 'A rectangular aquarium 60 cm long, 30 cm wide and 40 cm tall, with water to a depth of 25 cm.',
        },
      },
      {
        id: 'q207',
        difficulty: 'MEDIUM',
        stem: 'A right circular cone and a right circular cylinder have bases with the same radius $r$, and they have equal volumes. The cone has a height of $18$ inches. What is the height $h$ of the cylinder, in inches?',
        choices: ['$6$', '$54$', '$18$', '$9$'],
        correct: 0,
        explanation:
          'Set the volumes equal: $\\frac{1}{3}\\pi r^2 (18) = \\pi r^2 h$.\nDivide both sides by $\\pi r^2$: $h = \\frac{18}{3} = 6$ inches.\n"$54$" multiplies by $3$ instead of dividing, and "$18$" ignores the $\\frac{1}{3}$.',
        hint: 'Write both volume formulas and set them equal.',
        traps: {
          '1': {
            type: 'CONCEPT',
            why: 'You multiplied by $3$ instead of dividing. With the same base, the cylinder needs less height to hold the same volume.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'Equal volumes do not mean equal heights here. A cone with the same base holds only one third as much per unit of height.',
          },
          '3': {
            type: 'METHOD',
            why: 'You used a factor of $\\frac{1}{2}$. The cone formula has a factor of $\\frac{1}{3}$.',
          },
        },
        figure: {
          file: 'area-volume-q207.svg',
          alt: 'A cone with height 18 and base radius r, and a cylinder with base radius r and height h.',
        },
      },
      {
        id: 'q208',
        difficulty: 'HARD',
        stem: 'A rectangle has a perimeter of $46$ centimeters, and each of its diagonals has length $17$ centimeters. What is the area of the rectangle, in square centimeters?',
        spr: {
          value: 120,
          display: '120',
        },
        explanation:
          'Let the sides be $\\ell$ and $w$. Then $\\ell + w = 23$ and, by the Pythagorean theorem, $\\ell^2 + w^2 = 289$.\nSquare the first equation: $\\ell^2 + 2\\ell w + w^2 = 529$.\nSubtract: $2\\ell w = 529 - 289 = 240$, so $\\ell w = 120$.\n(The sides are $15$ and $8$: $15 + 8 = 23$ and $15^2 + 8^2 = 289$.)\nStopping at $2\\ell w$ gives $240$.',
        hint: 'Write one equation from the perimeter and one from the diagonal. What does $(\\ell + w)^2$ contain?',
        sprTraps: [
          {
            value: 240,
            type: 'CALCULATION',
            why: 'You found $2\\ell w = 240$ and forgot to divide by $2$.',
          },
          {
            value: 60,
            type: 'CALCULATION',
            why: 'You divided by $4$ at the end. $2\\ell w = 240$ gives $\\ell w = 120$.',
          },
          {
            value: 391,
            type: 'METHOD',
            why: 'You multiplied the half perimeter by the diagonal, $23 \\cdot 17$. The diagonal is not a side of the rectangle.',
          },
        ],
      },
      {
        id: 'q209',
        difficulty: 'MEDIUM',
        stem: 'The right circular cone shown has a base radius of $6$ inches and a volume of $96\\pi$ cubic inches. What is the slant height $\\ell$ of the cone, in inches?',
        spr: {
          value: 10,
          display: '10',
        },
        explanation:
          'Use the volume to find the height: $\\frac{1}{3}\\pi(6)^2 h = 96\\pi$, so $12h = 96$ and $h = 8$.\nThe radius, height and slant height form a right triangle: $\\ell = \\sqrt{6^2 + 8^2} = 10$ inches.\nStopping at the height gives $8$.',
        hint: 'First find the height. Then look for a right triangle inside the cone.',
        sprTraps: [
          {
            value: 8,
            type: 'MISREAD',
            why: 'You found the height of the cone. The slant height is the hypotenuse of the triangle with legs $6$ and $8$.',
          },
          {
            value: 14,
            type: 'CALCULATION',
            why: 'You added the legs $6 + 8$. The slant height is $\\sqrt{6^2 + 8^2}$.',
          },
        ],
        figure: {
          file: 'area-volume-q209.svg',
          alt: 'A right circular cone with base radius 6. The slant height, from the apex to the edge of the base, is labeled ℓ.',
        },
      },
      {
        id: 'q210',
        difficulty: 'HARD',
        stem: 'A sphere is inscribed in a cube, as shown, so that the sphere touches all six faces of the cube. The volume of the cube is $216$ cubic inches. What is the volume of the space inside the cube but outside the sphere, in cubic inches?',
        choices: ['$216 - 288\\pi$', '$216 - 27\\pi$', '$216 - 36\\pi$', '$36\\pi$'],
        correct: 2,
        explanation:
          'The cube\'s edge is $\\sqrt[3]{216} = 6$, so the sphere\'s diameter is $6$ and its radius is $3$.\nSphere volume $= \\frac{4}{3}\\pi(3)^3 = 36\\pi$.\nSpace outside the sphere $= 216 - 36\\pi$ cubic inches.\n"$216 - 288\\pi$" uses radius $6$ (and is negative, which is impossible), and "$36\\pi$" is only the sphere.',
        hint: 'How is the diameter of the sphere related to the edge of the cube?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: "You used the edge length $6$ as the radius. The sphere's diameter equals the edge, so the radius is $3$.",
          },
          '1': {
            type: 'METHOD',
            why: 'You used $\\pi r^3$ for the sphere and left out the $\\frac{4}{3}$.',
          },
          '3': {
            type: 'MISREAD',
            why: 'You found the volume of the sphere. The question asks for the space between the sphere and the cube.',
          },
        },
        figure: {
          file: 'area-volume-q210.svg',
          alt: 'A sphere inside a cube, touching all six faces of the cube.',
        },
      },
      {
        id: 'q211',
        difficulty: 'HARD',
        stem: 'A right circular cone has base radius $6$ and height $12$. The cone is cut by a plane parallel to its base, $8$ units above the base, and the small cone on top is removed, as shown. What is the volume of the remaining solid?',
        choices: ['$96\\pi$', '$\\frac{416}{3}\\pi$', '$128\\pi$', '$\\frac{256}{3}\\pi$'],
        correct: 1,
        explanation:
          'Full cone: $\\frac{1}{3}\\pi(6)^2(12) = 144\\pi$.\nThe removed cone has height $12 - 8 = 4$, which is $\\frac{1}{3}$ of the full height, so its radius is $\\frac{1}{3}(6) = 2$.\nRemoved cone: $\\frac{1}{3}\\pi(2)^2(4) = \\frac{16}{3}\\pi$.\nRemaining: $144\\pi - \\frac{16}{3}\\pi = \\frac{432 - 16}{3}\\pi = \\frac{416}{3}\\pi$.\n"$96\\pi$" removes one third of the volume, but a cone scaled by $\\frac{1}{3}$ has $\\left(\\frac{1}{3}\\right)^3 = \\frac{1}{27}$ of the volume. "$128\\pi$" leaves the $\\frac{1}{3}$ out of the small cone\'s volume.',
        hint: 'The removed top is a smaller cone similar to the original. Find its radius from the ratio of heights.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'You removed one third of the volume because the top is one third of the height. Volume scales by $(\\frac{1}{3})^3 = \\frac{1}{27}$, so only $\\frac{16}{3}\\pi$ is removed.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'You subtracted $\\pi(2)^2(4) = 16\\pi$ for the small cone, leaving out the $\\frac{1}{3}$. The small cone holds $\\frac{16}{3}\\pi$.',
          },
          '3': {
            type: 'METHOD',
            why: 'You subtracted the circle areas and multiplied by $\\frac{1}{3}$ of the height $8$. The solid is not a cone or prism.',
          },
        },
        figure: {
          file: 'area-volume-q211.svg',
          alt: 'A cone of base radius 6 and height 12. A cut parallel to the base, 8 units above the base, removes a small cone from the top; the dashed top cone is removed.',
        },
      },
      {
        id: 'q212',
        difficulty: 'HARD',
        stem: 'The figure shows a square with side length $8$. At each corner of the square, a quarter circle with radius $4$ is drawn with its center at that corner. What is the area of the shaded region inside the square but outside all four quarter circles?',
        choices: ['$64 - 4\\pi$', '$16\\pi$', '$64 - 16\\pi$', '$64 - 8\\pi$'],
        correct: 2,
        explanation:
          'Four quarter circles of radius $4$ have the same total area as one full circle: $\\pi(4)^2 = 16\\pi$.\nSquare area: $8^2 = 64$.\nShaded area $= 64 - 16\\pi$ (about $13.7$).\n"$64 - 4\\pi$" removes only one quarter circle.',
        hint: 'Four quarter circles of the same radius fit together into what shape?',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You subtracted only one quarter circle. There are four, which together make one full circle of radius $4$.',
          },
          '1': {
            type: 'MISREAD',
            why: 'You found the total area of the four quarter circles. The shaded region is what is left of the square.',
          },
          '3': {
            type: 'METHOD',
            why: 'You subtracted the circumference $2\\pi(4) = 8\\pi$. You need the area of the circle, $\\pi(4)^2$.',
          },
        },
        figure: {
          file: 'area-volume-q212.svg',
          alt: 'A square with side 8. At each of the four corners is a quarter circle of radius 4 centered at that corner. The shaded region is the part of the square outside the four quarter circles.',
        },
      },
      {
        id: 'q213',
        difficulty: 'HARD',
        stem: 'A rectangular sheet of cardboard is $20$ inches by $14$ inches. A square with side $3$ inches is cut from each corner, and the sides are folded up along the dashed lines to make an open box. What is the volume of the box, in cubic inches?',
        choices: ['$840$', '$561$', '$336$', '$112$'],
        correct: 2,
        explanation:
          'Cutting a $3$-inch square from both ends of each side leaves a base of $(20 - 6)$ by $(14 - 6)$, which is $14$ by $8$.\nThe folded-up flaps make the height $3$.\n$V = 14 \\cdot 8 \\cdot 3 = 336$ cubic inches.\n"$561$" subtracts only one $3$ from each dimension, and "$112$" is just the base area.',
        hint: 'After the corners are removed and the flaps fold up, what are the length and width of the bottom?',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You multiplied the original sheet dimensions by $3$. Cutting the corners shortens each dimension of the base.',
          },
          '1': {
            type: 'CALCULATION',
            why: 'You subtracted $3$ once from each side. A square is cut at both ends, so subtract $2 \\cdot 3 = 6$.',
          },
          '3': {
            type: 'MISREAD',
            why: 'You found the area of the base, $14 \\cdot 8$. Multiply by the height of $3$ to get volume.',
          },
        },
        figure: {
          file: 'area-volume-q213.svg',
          alt: 'A 20 by 14 rectangle of cardboard with a 3 by 3 square cut from each corner. Dashed fold lines connect the cuts.',
        },
      },
    ],
    'lines-angles-triangles': [
      {
        id: 'q201',
        difficulty: 'MEDIUM',
        stem: 'In the figure, line $\\ell$ is parallel to line $m$. Two alternate interior angles formed by transversal $t$ measure $(3x - 12)^\\circ$ and $(2x + 23)^\\circ$. What is the measure, in degrees, of the angle labeled $(3x - 12)^\\circ$?',
        choices: ['$35$', '$87$', '$70$', '$93$'],
        correct: 3,
        explanation:
          'Alternate interior angles are equal when the lines are parallel: $3x - 12 = 2x + 23$.\nSo $x = 35$, and the angle measures $3(35) - 12 = 93^\\circ$.\nCheck: $2(35) + 23 = 93$ as well.\n"$35$" is the value of $x$, not the angle.',
        hint: 'Set the two expressions equal, then answer the question that is actually asked.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You found $x = 35$ and stopped. Substitute it back: $3(35) - 12 = 93$.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'You found the supplement of the angle. Alternate interior angles are equal, and the angle itself is $93^\\circ$.',
          },
          '2': {
            type: 'MISREAD',
            why: 'You gave $2x = 70$. Evaluate the whole expression $3x - 12$ at $x = 35$.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q201.svg',
          alt: 'Parallel lines ℓ and m cut by transversal t. Between the lines, the angle at ℓ left of t is (3x − 12)°, and the angle at m right of t is (2x + 23)°.',
        },
      },
      {
        id: 'q202',
        difficulty: 'MEDIUM',
        stem: 'In the figure, $\\overline{BC}$ is extended to point $D$. Angle $ABC$ measures $(2x + 10)^\\circ$, angle $BAC$ measures $(x + 30)^\\circ$, and angle $ACD$ measures $(5x)^\\circ$. What is the value of $x$?',
        spr: {
          value: 20,
          display: '20',
        },
        explanation:
          'Angle $ACD$ is an exterior angle of triangle $ABC$, so it equals the sum of the two remote interior angles.\n$5x = (2x + 10) + (x + 30) = 3x + 40$, so $2x = 40$ and $x = 20$.\nAdding all three expressions and setting the sum to $180$ gives $17.5$, but angle $ACD$ is not inside the triangle.',
        hint: 'Angle $ACD$ is outside the triangle. How is it related to angles $A$ and $B$?',
        sprTraps: [
          {
            value: 17.5,
            type: 'CONCEPT',
            why: "You added all three angles and set the sum to $180$. Angle $ACD$ is an exterior angle, not one of the triangle's angles.",
          },
          {
            value: 100,
            type: 'MISREAD',
            why: 'You found the measure of angle $ACD$, $5(20) = 100$. The question asks for $x$.',
          },
          {
            value: 40,
            type: 'CALCULATION',
            why: 'You reached $2x = 40$ and stopped. Divide both sides by $2$ to get $x = 20$.',
          },
        ],
        figure: {
          file: 'lines-angles-triangles-q202.svg',
          alt: 'Triangle ABC with BC extended past C to D. Angle B is (2x + 10)°, angle A is (x + 30)°, and exterior angle ACD is (5x)°.',
        },
      },
      {
        id: 'q203',
        difficulty: 'MEDIUM',
        stem: 'In triangle $ABC$ shown, $D$ is the midpoint of $\\overline{AB}$ and $E$ is the midpoint of $\\overline{AC}$. If $DE = 3x - 4$ and $BC = 4x + 2$, what is the length of $\\overline{BC}$?',
        choices: ['$11$', '$22$', '$5$', '$26$'],
        correct: 1,
        explanation:
          'A segment joining the midpoints of two sides of a triangle is half the length of the third side, so $BC = 2 \\cdot DE$.\n$4x + 2 = 2(3x - 4) = 6x - 8$, so $10 = 2x$ and $x = 5$.\n$BC = 4(5) + 2 = 22$ (and $DE = 11$, half of it).\n"$11$" is $DE$, the midsegment, not $BC$.',
        hint: 'How does a segment joining two midpoints compare with the third side?',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You found $DE = 11$. The question asks for $BC$, which is twice as long.',
          },
          '2': {
            type: 'MISREAD',
            why: 'You found $x = 5$ and stopped. Substitute it into $4x + 2$.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You solved $2x = 10$ as $x = 6$. From $6x - 8 = 4x + 2$, you get $2x = 10$, so $x = 5$.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q203.svg',
          alt: 'Triangle ABC with D the midpoint of AB and E the midpoint of AC. Segment DE has length 3x − 4, and BC has length 4x + 2.',
        },
      },
      {
        id: 'q204',
        difficulty: 'MEDIUM',
        stem: 'Each interior angle of a regular polygon is $5$ times as large as each of its exterior angles. How many sides does the polygon have?',
        choices: ['$30$', '$12$', '$150$', '$10$'],
        correct: 1,
        explanation:
          'At each vertex, an interior angle and its exterior angle form a straight line: $e + 5e = 180$, so $e = 30$.\nThe exterior angles of any convex polygon add up to $360^\\circ$, so the polygon has $\\frac{360}{30} = 12$ sides.\nCheck: each interior angle is $150^\\circ$, and $150 = 5 \\cdot 30$.\n"$30$" is the exterior angle, and "$10$" comes from $5e = 180$.',
        hint: 'At one vertex, how are the interior angle and the exterior angle related?',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You found the exterior angle, $30^\\circ$. The number of sides is $360$ divided by the exterior angle.',
          },
          '2': {
            type: 'MISREAD',
            why: 'You found the interior angle, $150^\\circ$. Use the exterior angle to count sides.',
          },
          '3': {
            type: 'METHOD',
            why: 'You set $5e = 180$ and got $e = 36$. An interior and an exterior angle together make $180$: $e + 5e = 180$.',
          },
        },
      },
      {
        id: 'q205',
        difficulty: 'MEDIUM',
        stem: 'In triangle $ABC$ shown, $AB = AC$. Angle $A$ measures $(3x)^\\circ$ and angle $B$ measures $(2x + 6)^\\circ$. What is the measure of angle $C$, in degrees?',
        choices: ['$72$', '$24$', '$54$', '$126$'],
        correct: 2,
        explanation:
          'Since $AB = AC$, the base angles $B$ and $C$ are equal, so angle $C$ also measures $(2x + 6)^\\circ$.\n$3x + 2(2x + 6) = 180$, so $7x + 12 = 180$ and $x = 24$.\nAngle $C = 2(24) + 6 = 54^\\circ$.\n"$72$" is angle $A$, and "$24$" is $x$.',
        hint: 'Which angle has the same measure as angle $B$?',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You found angle $A$, $3(24) = 72$. Angle $C$ is a base angle, equal to angle $B$.',
          },
          '1': {
            type: 'MISREAD',
            why: 'You found $x = 24$ and stopped. Substitute it to get the angle.',
          },
          '3': {
            type: 'MISREAD',
            why: 'You found the exterior angle at $C$, $180 - 54$. The question asks for the interior angle.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q205.svg',
          alt: 'Triangle ABC with AB and AC marked equal. Angle A is (3x)° and angle B is (2x + 6)°.',
        },
      },
      {
        id: 'q206',
        difficulty: 'MEDIUM',
        stem: 'In triangle $JKL$ shown, the angles at $K$, $J$ and $L$ measure $x^\\circ$, $(2x)^\\circ$ and $(x + 40)^\\circ$, respectively. What is the measure, in degrees, of the largest angle of the triangle?',
        spr: {
          value: 75,
          display: '75',
        },
        explanation:
          '$x + 2x + (x + 40) = 180$, so $4x = 140$ and $x = 35$.\nThe angles are $35^\\circ$, $70^\\circ$ and $75^\\circ$.\nThe largest is $x + 40 = 75$. It is tempting to assume $2x$ is largest, but $70 < 75$.',
        hint: 'Find $x$ first, then evaluate all three angles before deciding which is largest.',
        sprTraps: [
          {
            value: 70,
            type: 'TRAP',
            why: 'You assumed $2x$ is the largest angle. With $x = 35$, $2x = 70$ but $x + 40 = 75$.',
          },
          {
            value: 35,
            type: 'MISREAD',
            why: 'You found $x$. Evaluate each angle and choose the largest.',
          },
          {
            value: 80,
            type: 'CALCULATION',
            why: 'You solved $4x + 40 = 180$ as $x = 40$. Subtract first: $4x = 140$, so $x = 35$.',
          },
        ],
        figure: {
          file: 'lines-angles-triangles-q206.svg',
          alt: 'Triangle JKL. Angle K is x°, angle J is (2x)°, and angle L is (x + 40)°.',
        },
      },
      {
        id: 'q207',
        difficulty: 'MEDIUM',
        stem: 'In the figure, line $\\ell$ is parallel to line $m$. Point $P$ is on $\\ell$, point $Q$ is on $m$, and point $Z$ lies between the lines. The angle between $\\ell$ and $\\overline{PZ}$ is $40^\\circ$, and the angle between $m$ and $\\overline{QZ}$ is $65^\\circ$, as shown. What is the value of $x$?',
        choices: ['$105$', '$75$', '$25$', '$115$'],
        correct: 0,
        explanation:
          'Draw a line through $Z$ parallel to $\\ell$ and $m$. It splits angle $Z$ into two parts.\nThe upper part is an alternate interior angle with the $40^\\circ$ angle, so it is $40^\\circ$. The lower part is an alternate interior angle with the $65^\\circ$ angle, so it is $65^\\circ$.\n$x = 40 + 65 = 105$.\n"$75$" is the supplement of $105$, and "$25$" subtracts instead of adding.',
        hint: 'Draw a third line through $Z$ parallel to $\\ell$ and $m$.',
        traps: {
          '1': {
            type: 'CONCEPT',
            why: 'You took $180 - 105$. Angle $PZQ$ opens toward the left and is the sum of the two marked angles.',
          },
          '2': {
            type: 'METHOD',
            why: 'You subtracted $40$ from $65$. The angle at $Z$ is made of two pieces that add.',
          },
          '3': {
            type: 'MISREAD',
            why: 'You used only the $65^\\circ$ angle and took its supplement. The angle at $Z$ depends on both marked angles.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q207.svg',
          alt: 'Parallel lines ℓ and m with P on ℓ and Q on m. Segments PZ and ZQ meet at Z between the lines. Angle between ℓ and PZ is 40°, angle between m and QZ is 65°, and angle PZQ is x°.',
        },
      },
      {
        id: 'q208',
        difficulty: 'MEDIUM',
        stem: 'A triangle has sides of lengths $6$, $11$ and $s$, where $s$ is an integer. How many different values of $s$ are possible?',
        choices: ['$10$', '$11$', '$12$', '$13$'],
        correct: 1,
        explanation:
          'By the triangle inequality, $11 - 6 < s < 11 + 6$, so $5 < s < 17$.\nThe integers that work are $6, 7, \\ldots, 16$, which is $16 - 6 + 1 = 11$ values.\n"$10$" forgets to count one endpoint, and "$13$" wrongly includes $5$ and $17$.',
        hint: 'Find the range of possible lengths, then count carefully.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'You computed $16 - 6 = 10$. Counting whole numbers from $6$ to $16$ includes both ends, which gives $11$.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'You let $s$ equal $5$ or $17$ at one end. At those values the sides lie flat, so they do not form a triangle.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'You included both $5$ and $17$. The inequalities are strict: $5 < s < 17$.',
          },
        },
      },
      {
        id: 'q209',
        difficulty: 'MEDIUM',
        stem: "At the same time of day, a vertical pole $6$ feet tall casts a shadow $4$ feet long, and a vertical tree casts a shadow $18$ feet long. The sun's rays make the same angle with the ground in both cases, so the two triangles shown are similar. What is the height $h$ of the tree, in feet?",
        spr: {
          value: 27,
          display: '27',
        },
        explanation:
          'The triangles are similar, so the ratio of height to shadow is the same: $\\frac{6}{4} = \\frac{h}{18}$.\n$h = 18 \\cdot \\frac{6}{4} = 27$ feet.\nFlipping the ratio gives $12$.',
        hint: 'Set up a proportion that compares height to shadow length for both objects.',
        sprTraps: [
          {
            value: 12,
            type: 'CALCULATION',
            why: 'You used $\\frac{4}{6}$ instead of $\\frac{6}{4}$. The pole is taller than its shadow, so the tree is too.',
          },
          {
            value: 20,
            type: 'METHOD',
            why: "You added $2$, the pole's height minus its shadow. Similar triangles scale by multiplying.",
          },
        ],
        figure: {
          file: 'lines-angles-triangles-q209.svg',
          alt: 'Two right triangles. A pole 6 feet tall casts a 4-foot shadow. A tree of height h casts an 18-foot shadow.',
        },
      },
      {
        id: 'q210',
        difficulty: 'MEDIUM',
        stem: 'In the figure, ray $BD$ bisects angle $ABC$. Angle $ABD$ measures $(3x + 5)^\\circ$ and angle $DBC$ measures $(5x - 17)^\\circ$. What is the measure of angle $ABC$, in degrees?',
        choices: ['$38$', '$11$', '$76$', '$104$'],
        correct: 2,
        explanation:
          'A bisector splits an angle into two equal angles: $3x + 5 = 5x - 17$, so $22 = 2x$ and $x = 11$.\nEach half measures $3(11) + 5 = 38^\\circ$.\nAngle $ABC = 2(38) = 76^\\circ$.\n"$38$" is only half of angle $ABC$.',
        hint: 'What does "bisects" tell you about the two smaller angles?',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You found the measure of angle $ABD$. Angle $ABC$ is made of both halves.',
          },
          '1': {
            type: 'MISREAD',
            why: 'You found $x = 11$. Substitute and add both angles to get angle $ABC$.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'You found the supplement of $76$. Nothing here forms a straight line.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q210.svg',
          alt: 'Angle ABC with ray BD between BA and BC. Angle ABD is (3x + 5)° and angle DBC is (5x − 17)°.',
        },
      },
      {
        id: 'q211',
        difficulty: 'HARD',
        stem: 'In the figure, points $B$, $C$ and $D$ lie on a line. $AB = AC = CD$, and angle $BAC$ measures $44^\\circ$. What is the measure of angle $BAD$, in degrees?',
        spr: {
          value: 78,
          display: '78',
        },
        explanation:
          'Triangle $ABC$ is isosceles with $AB = AC$, so angle $ACB = \\frac{180 - 44}{2} = 68^\\circ$.\nAngle $ACD = 180 - 68 = 112^\\circ$ (a straight line at $C$).\nTriangle $ACD$ is isosceles with $CA = CD$, so angle $CAD = \\frac{180 - 112}{2} = 34^\\circ$.\nAngle $BAD = 44 + 34 = 78^\\circ$.\nStopping at angle $CAD$ gives $34$.',
        hint: 'There are two isosceles triangles. Find the angles at $C$ first.',
        sprTraps: [
          {
            value: 34,
            type: 'MISREAD',
            why: 'You found angle $CAD$. Angle $BAD$ also includes angle $BAC$, so add $44$.',
          },
          {
            value: 68,
            type: 'MISREAD',
            why: 'You found angle $ACB$. Keep going: use it to find the angles of triangle $ACD$.',
          },
          {
            value: 112,
            type: 'MISREAD',
            why: 'You found angle $ACD$, the angle at $C$ in triangle $ACD$. The question asks for an angle at $A$.',
          },
        ],
        figure: {
          file: 'lines-angles-triangles-q211.svg',
          alt: 'Points B, C and D on a line. Triangle ABC has AB = AC, and segment AD is drawn. AB, AC and CD are marked equal. Angle BAC is 44°.',
        },
      },
      {
        id: 'q212',
        difficulty: 'MEDIUM',
        stem: 'In the figure, three lines intersect at one point. Three adjacent angles on one side of the horizontal line measure $x^\\circ$, $(2x)^\\circ$ and $(3x)^\\circ$. The angle marked $y^\\circ$ is vertical to the $(2x)^\\circ$ angle. What is the value of $y$?',
        choices: ['$30$', '$120$', '$60$', '$90$'],
        correct: 2,
        explanation:
          'The three angles above the horizontal line together form a straight angle: $x + 2x + 3x = 180$, so $x = 30$.\nThe $y^\\circ$ angle and the $(2x)^\\circ$ angle are vertical angles, so $y = 2x = 60$.\n"$30$" is $x$, and "$90$" is the $(3x)^\\circ$ angle.',
        hint: 'The three marked angles on one side of a line form a straight angle.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You found $x = 30$. The angle $y$ is vertical to the $(2x)^\\circ$ angle, so $y = 2x$.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'You took $180 - 60$. Vertical angles are equal, not supplementary.',
          },
          '3': {
            type: 'MISREAD',
            why: 'You used the $(3x)^\\circ$ angle. The $y^\\circ$ angle is opposite the $(2x)^\\circ$ angle.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q212.svg',
          alt: 'Three lines meet at a point. Above the horizontal line, adjacent angles x°, (2x)° and (3x)° fill the straight angle. Below, the angle y° is vertical to the (2x)° angle.',
        },
      },
      {
        id: 'q213',
        difficulty: 'HARD',
        stem: 'In triangle $ABC$ shown, angle $A$ measures $(2x + 10)^\\circ$, angle $B$ measures $(3x - 20)^\\circ$ and angle $C$ measures $(x + 40)^\\circ$. Which side of the triangle is the longest?',
        choices: [
          '$\\overline{AB}$',
          '$\\overline{BC}$',
          '$\\overline{AC}$',
          'All three sides have the same length.',
        ],
        correct: 0,
        explanation:
          '$(2x + 10) + (3x - 20) + (x + 40) = 180$, so $6x + 30 = 180$ and $x = 25$.\nThe angles are $A = 60^\\circ$, $B = 55^\\circ$ and $C = 65^\\circ$.\nThe longest side is opposite the largest angle. Angle $C$ is largest, and the side opposite $C$ is $\\overline{AB}$.\n"$\\overline{AC}$" is opposite angle $B$, which is actually the smallest angle.',
        hint: 'Find each angle, then remember which side is opposite each angle.',
        traps: {
          '1': {
            type: 'CONCEPT',
            why: 'You chose the side opposite angle $A$, which is $60^\\circ$. The longest side is opposite the largest angle, $C = 65^\\circ$.',
          },
          '2': {
            type: 'TRAP',
            why: 'Angle $B$ has the largest coefficient, $3x$, but at $x = 25$ it measures only $55^\\circ$, the smallest angle.',
          },
          '3': {
            type: 'TRAP',
            why: 'One angle is $60^\\circ$, but an equilateral triangle needs all three angles to be $60^\\circ$. Here they are $60$, $55$ and $65$.',
          },
        },
        figure: {
          file: 'lines-angles-triangles-q213.svg',
          alt: 'Triangle ABC with angle A = (2x + 10)°, angle B = (3x − 20)° and angle C = (x + 40)°.',
        },
      },
    ],
    'right-triangles-trigonometry': [
      {
        id: 'q201',
        difficulty: 'MEDIUM',
        stem: 'In triangle $ABC$ shown, angle $C$ is a right angle, $AC = 7$, $BC = 24$ and $AB = 25$. What is the value of $\\tan A$?',
        choices: ['$\\frac{7}{24}$', '$\\frac{24}{25}$', '$\\frac{7}{25}$', '$\\frac{24}{7}$'],
        correct: 3,
        explanation:
          'From angle $A$, the opposite side is $BC = 24$ and the adjacent side is $AC = 7$.\n$\\tan A = \\frac{\\text{opposite}}{\\text{adjacent}} = \\frac{24}{7}$.\n"$\\frac{7}{24}$" is the tangent of the other acute angle, $B$.',
        hint: 'Stand at vertex $A$. Which leg is across from you, and which leg touches you?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: '$\\frac{7}{24}$ is $\\tan B$. For angle $A$, the opposite side is $BC = 24$ and the adjacent side is $AC = 7$.',
          },
          '1': {
            type: 'METHOD',
            why: '$\\frac{24}{25}$ is $\\sin A$ (opposite over hypotenuse). Tangent is opposite over adjacent.',
          },
          '2': {
            type: 'CONCEPT',
            why: '$\\frac{7}{25}$ is $\\cos A$. Tangent uses the two legs, opposite over adjacent.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q201.svg',
          alt: 'Right triangle ABC with the right angle at C. AC is 7, BC is 24 and hypotenuse AB is 25.',
        },
      },
      {
        id: 'q202',
        difficulty: 'MEDIUM',
        stem: 'An angle has a measure of $\\frac{7\\pi}{12}$ radians. What is the measure of the angle in degrees?',
        choices: ['$210^\\circ$', '$75^\\circ$', '$1.83^\\circ$', '$105^\\circ$'],
        correct: 3,
        explanation:
          'Multiply by $\\frac{180^\\circ}{\\pi}$: $\\frac{7\\pi}{12} \\cdot \\frac{180^\\circ}{\\pi} = 7 \\cdot 15^\\circ = 105^\\circ$.\n"$210^\\circ$" treats $\\pi$ radians as $360^\\circ$, and "$1.83^\\circ$" relabels the radian value as degrees.',
        hint: '$\\pi$ radians is the same as $180^\\circ$.',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'You used $2\\pi$ radians $= 180^\\circ$. A half turn, $\\pi$ radians, is $180^\\circ$, so multiply by $\\frac{180}{\\pi}$.',
          },
          '1': {
            type: 'CALCULATION',
            why: 'You found $180^\\circ - 105^\\circ$. Multiply $\\frac{7\\pi}{12}$ by $\\frac{180^\\circ}{\\pi}$ and stop there.',
          },
          '2': {
            type: 'MISREAD',
            why: '$1.83$ is the radian measure written as a decimal. Converting to degrees means multiplying by $\\frac{180}{\\pi}$.',
          },
        },
      },
      {
        id: 'q203',
        difficulty: 'EASY',
        stem: 'In a right triangle, the two acute angles measure $x^\\circ$ and $y^\\circ$. If $\\cos(x^\\circ) = 0.36$, what is the value of $\\sin(y^\\circ)$?',
        choices: ['$0.64$', '$0.8$', '$0.36$', '$0.6$'],
        correct: 2,
        explanation:
          'The acute angles of a right triangle add to $90^\\circ$, so $y = 90 - x$.\nThe side adjacent to $x^\\circ$ is the side opposite $y^\\circ$, so $\\sin(y^\\circ) = \\cos(x^\\circ) = 0.36$.\n"$0.8$" is $\\sqrt{1 - 0.36}$, which treats $0.36$ as $\\cos^2$; it is not the sine of either angle.',
        hint: 'How are $x$ and $y$ related, and how does that connect sine and cosine?',
        traps: {
          '0': {
            type: 'METHOD',
            why: 'You subtracted from $1$, as if $\\sin y + \\cos x = 1$. The angles are complementary, so $\\sin y = \\cos x$.',
          },
          '1': {
            type: 'METHOD',
            why: 'You computed $\\sqrt{1 - 0.36}$, as if $0.36$ were $\\cos^2 x$. The angles are complementary, so $\\sin y = \\cos x = 0.36$ exactly.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You took the square root of $0.36$. Since $x + y = 90$, $\\sin(y^\\circ)$ equals $\\cos(x^\\circ)$ exactly.',
          },
        },
      },
      {
        id: 'q204',
        difficulty: 'MEDIUM',
        stem: 'A kite is flying at the end of a straight, taut string that is $80$ meters long. The string is held at ground level and makes a $30^\\circ$ angle with the level ground, as shown. What is the height $h$ of the kite above the ground, in meters?',
        spr: {
          value: 40,
          display: '40',
        },
        explanation:
          'The string is the hypotenuse, and $h$ is the side opposite the $30^\\circ$ angle.\n$h = 80 \\sin 30^\\circ = 80 \\cdot \\frac{1}{2} = 40$ meters.\n$80 \\cos 30^\\circ = 40\\sqrt{3} \\approx 69.28$ is the horizontal distance, not the height.',
        hint: 'Which trigonometric ratio links the hypotenuse with the side opposite the angle?',
        sprTraps: [
          {
            value: 69.28,
            type: 'METHOD',
            why: 'You used cosine, which gives the horizontal distance. The height is opposite the $30^\\circ$ angle, so use sine.',
          },
          {
            value: 160,
            type: 'CALCULATION',
            why: 'You doubled $80$. The side opposite $30^\\circ$ is half the hypotenuse, not twice it.',
          },
        ],
        figure: {
          file: 'right-triangles-trigonometry-q204.svg',
          alt: 'A kite string of length 80 m goes from the ground up to the kite at a 30 degree angle with the ground. A vertical dashed segment of height h drops from the kite to the ground.',
        },
      },
      {
        id: 'q205',
        difficulty: 'HARD',
        stem: 'In the $xy$-plane shown, point $P\\left(-\\frac{1}{2}, -\\frac{\\sqrt{3}}{2}\\right)$ lies on the circle of radius $1$ centered at the origin. Angle $\\theta$ is measured counterclockwise from the positive $x$-axis to $\\overline{OP}$, and $0 \\le \\theta < 2\\pi$. What is the value of $\\theta$?',
        choices: [
          '$\\frac{4\\pi}{3}$',
          '$\\frac{7\\pi}{6}$',
          '$\\frac{5\\pi}{3}$',
          '$\\frac{2\\pi}{3}$',
        ],
        correct: 0,
        explanation:
          '$\\cos\\theta = -\\frac{1}{2}$ and $\\sin\\theta = -\\frac{\\sqrt{3}}{2}$, so $P$ is in the third quadrant.\nThe reference angle has cosine $\\frac{1}{2}$, so it is $\\frac{\\pi}{3}$ ($60^\\circ$).\nIn the third quadrant, $\\theta = \\pi + \\frac{\\pi}{3} = \\frac{4\\pi}{3}$.\n"$\\frac{7\\pi}{6}$" is also in the third quadrant but uses a $30^\\circ$ reference angle, which would make the $x$-coordinate $-\\frac{\\sqrt{3}}{2}$.',
        hint: 'Find the quadrant from the signs, then find the reference angle from the size of the coordinates.',
        traps: {
          '1': {
            type: 'CONCEPT',
            why: '$\\frac{7\\pi}{6}$ gives $\\left(-\\frac{\\sqrt{3}}{2}, -\\frac{1}{2}\\right)$; you swapped which coordinate is $\\frac{1}{2}$.',
          },
          '2': {
            type: 'CALCULATION',
            why: '$\\frac{5\\pi}{3}$ is in the fourth quadrant, where $x$ is positive. $P$ has a negative $x$-coordinate.',
          },
          '3': {
            type: 'CALCULATION',
            why: '$\\frac{2\\pi}{3}$ has the right $x$-coordinate but a positive $y$-coordinate. $P$ is below the $x$-axis.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q205.svg',
          alt: 'A circle of radius 1 centered at the origin. Point P at (−1/2, −√3/2) is on the circle in the third quadrant, and angle θ is marked counterclockwise from the positive x-axis to OP.',
        },
      },
      {
        id: 'q206',
        difficulty: 'MEDIUM',
        stem: 'In right triangle $ABC$ shown, angle $C$ is a right angle, angle $B$ measures $30^\\circ$, and $BC = 9$. What is the length of hypotenuse $\\overline{AB}$?',
        choices: ['$18$', '$6\\sqrt{3}$', '$3\\sqrt{3}$', '$9\\sqrt{2}$'],
        correct: 1,
        explanation:
          '$BC$ is adjacent to the $30^\\circ$ angle, so it is the long leg: $BC = AC\\sqrt{3}$.\n$AC = \\frac{9}{\\sqrt{3}} = 3\\sqrt{3}$, and $AB = 2 \\cdot AC = 6\\sqrt{3}$.\nCheck: $\\cos 30^\\circ = \\frac{9}{6\\sqrt{3}} = \\frac{\\sqrt{3}}{2}$.\n"$18$" doubles the wrong leg.',
        hint: 'Is $BC$ opposite the $30^\\circ$ angle or the $60^\\circ$ angle?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'You doubled $BC$. Only the side opposite $30^\\circ$ doubles to give the hypotenuse; $BC$ is opposite $60^\\circ$.',
          },
          '2': {
            type: 'MISREAD',
            why: '$3\\sqrt{3}$ is the short leg $AC$. The hypotenuse is twice that.',
          },
          '3': {
            type: 'CONCEPT',
            why: '$\\sqrt{2}$ belongs to $45^\\circ$-$45^\\circ$-$90^\\circ$ triangles. This triangle has a $30^\\circ$ angle.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q206.svg',
          alt: 'Right triangle ABC with the right angle at C. Angle B is 30 degrees and leg BC is 9.',
        },
      },
      {
        id: 'q207',
        difficulty: 'HARD',
        stem: 'In right triangle $ABC$, angle $C$ is a right angle and $\\sin A = k$, where $0 < k < 1$. Which expression is equal to $\\tan B$?',
        choices: [
          '$\\frac{\\sqrt{1 - k^2}}{k}$',
          '$\\frac{k}{\\sqrt{1 - k^2}}$',
          '$\\sqrt{1 - k^2}$',
          '$\\frac{1}{k}$',
        ],
        correct: 0,
        explanation:
          'Let $AB = 1$. Then $BC = \\sin A = k$, and $AC = \\sqrt{1 - k^2}$.\nFrom angle $B$, the opposite side is $AC$ and the adjacent side is $BC$.\n$\\tan B = \\frac{AC}{BC} = \\frac{\\sqrt{1 - k^2}}{k}$.\nCheck with $k = 0.6$ (a $3$-$4$-$5$ triangle): $\\tan B = \\frac{0.8}{0.6} = \\frac{4}{3}$.\n"$\\frac{k}{\\sqrt{1 - k^2}}$" is $\\tan A$, the reciprocal of $\\tan B$.',
        hint: 'Choose a hypotenuse of $1$ and label all three sides in terms of $k$.',
        traps: {
          '1': {
            type: 'MISREAD',
            why: '$\\frac{k}{\\sqrt{1 - k^2}}$ is $\\tan A$. From angle $B$, the opposite and adjacent legs switch roles.',
          },
          '2': {
            type: 'MISREAD',
            why: '$\\sqrt{1 - k^2}$ is $\\cos A$, which equals $\\sin B$. You still need to divide by $\\cos B = k$.',
          },
          '3': {
            type: 'METHOD',
            why: '$\\frac{1}{k}$ is hypotenuse over a leg. Tangent is a ratio of the two legs.',
          },
        },
      },
      {
        id: 'q208',
        difficulty: 'HARD',
        stem: 'In the figure, angle $C$ is a right angle, point $D$ lies on $\\overline{BC}$, $AC = 12$, angle $ADC$ measures $45^\\circ$, and angle $ABC$ measures $30^\\circ$. What is the length of $\\overline{BD}$, to the nearest hundredth?',
        spr: {
          value: 8.784609690826528,
          tolerance: 0.01,
          display: '8.78',
        },
        explanation:
          'In right triangle $ADC$, the $45^\\circ$ angle makes it isosceles, so $DC = AC = 12$.\nIn right triangle $ABC$, $\\tan 30^\\circ = \\frac{AC}{BC}$, so $BC = \\frac{12}{\\tan 30^\\circ} = 12\\sqrt{3} \\approx 20.78$.\n$BD = BC - DC = 12\\sqrt{3} - 12 \\approx 8.78$.\nGiving $20.78$ answers for all of $\\overline{BC}$.',
        hint: 'Find $DC$ and $BC$ separately, each from its own right triangle.',
        sprTraps: [
          {
            value: 20.78,
            type: 'MISREAD',
            why: '$20.78$ is the whole length $BC$. Subtract $DC = 12$ to get $BD$.',
          },
          {
            value: 12,
            type: 'MISREAD',
            why: '$12$ is $DC$, from the $45^\\circ$ triangle. $BD$ is the rest of $\\overline{BC}$.',
          },
          {
            value: 5.07,
            type: 'METHOD',
            why: 'You used $BC = 12\\tan 30^\\circ \\approx 6.93$ and found $12 - 6.93$. The $30^\\circ$ angle is at $B$, so $BC = \\frac{12}{\\tan 30^\\circ}$.',
          },
        ],
        figure: {
          file: 'right-triangles-trigonometry-q208.svg',
          alt: 'Right triangle ABC with the right angle at C and AC = 12. Point D is on BC between B and C. Angle ADC is 45 degrees and angle ABC is 30 degrees.',
        },
      },
      {
        id: 'q209',
        difficulty: 'HARD',
        stem: 'In isosceles triangle $ABC$ shown, $AB = AC$, $BC = 18$, and angles $B$ and $C$ each measure $30^\\circ$. What is the area of triangle $ABC$?',
        choices: ['$54\\sqrt{3}$', '$81\\sqrt{3}$', '$27$', '$27\\sqrt{3}$'],
        correct: 3,
        explanation:
          'The altitude from $A$ bisects $\\overline{BC}$, giving two $30^\\circ$-$60^\\circ$-$90^\\circ$ triangles with long leg $9$.\nThe height is the short leg: $h = \\frac{9}{\\sqrt{3}} = 3\\sqrt{3}$.\nArea $= \\frac{1}{2}(18)(3\\sqrt{3}) = 27\\sqrt{3}$.\n"$81\\sqrt{3}$" multiplies $9$ by $\\sqrt{3}$, which would make the base angles $60^\\circ$.',
        hint: 'Draw the altitude from $A$. Which leg of each small right triangle is $9$?',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'You found the height $3\\sqrt{3}$ but forgot the $\\frac{1}{2}$ in the area formula.',
          },
          '1': {
            type: 'CONCEPT',
            why: 'You used height $9\\sqrt{3}$, treating $9$ as the short leg. The $9$ is adjacent to $30^\\circ$, so it is the long leg.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'You used $3$ as the height. The height is $\\frac{9}{\\sqrt{3}} = 3\\sqrt{3}$.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q209.svg',
          alt: 'Isosceles triangle ABC with AB = AC marked congruent. Base BC is 18, and base angles B and C are each 30 degrees.',
        },
      },
      {
        id: 'q210',
        difficulty: 'HARD',
        stem: 'If $\\cos\\theta = \\frac{5}{13}$ and $\\frac{3\\pi}{2} < \\theta < 2\\pi$, what is the value of $\\tan\\theta$?',
        choices: ['$-\\frac{12}{5}$', '$\\frac{12}{5}$', '$-\\frac{5}{12}$', '$-\\frac{12}{13}$'],
        correct: 0,
        explanation:
          '$\\sin^2\\theta = 1 - \\left(\\frac{5}{13}\\right)^2 = \\frac{144}{169}$, so $\\sin\\theta = \\pm\\frac{12}{13}$.\nFor $\\frac{3\\pi}{2} < \\theta < 2\\pi$ (the fourth quadrant), $\\sin\\theta < 0$, so $\\sin\\theta = -\\frac{12}{13}$.\n$\\tan\\theta = \\frac{-12/13}{5/13} = -\\frac{12}{5}$.\n"$\\frac{12}{5}$" has the right size but ignores the quadrant.',
        hint: 'Which quadrant is $\\theta$ in, and what sign does sine have there?',
        traps: {
          '1': {
            type: 'CONCEPT',
            why: 'You ignored the quadrant. Between $\\frac{3\\pi}{2}$ and $2\\pi$, sine is negative and cosine is positive, so tangent is negative.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'You divided cosine by sine. $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$.',
          },
          '3': {
            type: 'MISREAD',
            why: '$-\\frac{12}{13}$ is $\\sin\\theta$. Divide it by $\\cos\\theta = \\frac{5}{13}$ to get the tangent.',
          },
        },
      },
      {
        id: 'q211',
        difficulty: 'MEDIUM',
        stem: 'A wheelchair ramp rises a vertical distance of $2$ feet and makes an angle $\\theta$ with the level ground, as shown, where $\\sin\\theta = \\frac{1}{12}$. What is the length $\\ell$ of the ramp, in feet?',
        choices: ['$2\\sqrt{143}$', '$24$', '$\\frac{1}{6}$', '$14$'],
        correct: 1,
        explanation:
          'The rise of $2$ feet is opposite $\\theta$, and the ramp is the hypotenuse: $\\sin\\theta = \\frac{2}{\\ell}$.\n$\\frac{2}{\\ell} = \\frac{1}{12}$, so $\\ell = 24$ feet.\n"$2\\sqrt{143}$" is the horizontal run, $\\sqrt{24^2 - 2^2}$.',
        hint: 'Which side is opposite $\\theta$, and which side is the hypotenuse?',
        traps: {
          '0': {
            type: 'MISREAD',
            why: '$2\\sqrt{143}$ is the horizontal distance covered by the ramp. The ramp itself is the hypotenuse.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'You multiplied $2 \\cdot \\frac{1}{12}$. Since $\\sin\\theta = \\frac{2}{\\ell}$, solve $\\frac{2}{\\ell} = \\frac{1}{12}$ to get $\\ell = 24$.',
          },
          '3': {
            type: 'METHOD',
            why: 'You added $2$ and $12$. Set up the ratio $\\frac{2}{\\ell} = \\frac{1}{12}$ instead.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q211.svg',
          alt: 'A right triangle showing a ramp of length ℓ that rises 2 ft vertically. The ramp makes angle θ with the level ground.',
        },
      },
      {
        id: 'q212',
        difficulty: 'MEDIUM',
        stem: 'In the $xy$-plane shown, point $P$ lies on the circle of radius $1$ centered at the origin $O$, and angle $\\frac{\\pi}{6}$ is measured counterclockwise from the positive $x$-axis to $\\overline{OP}$. What are the coordinates of $P$?',
        choices: [
          '$\\left(\\frac{1}{2}, \\frac{\\sqrt{3}}{2}\\right)$',
          '$\\left(\\frac{\\sqrt{3}}{2}, \\frac{1}{2}\\right)$',
          '$\\left(\\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{2}}{2}\\right)$',
          '$\\left(\\frac{\\sqrt{3}}{2}, -\\frac{1}{2}\\right)$',
        ],
        correct: 1,
        explanation:
          '$\\frac{\\pi}{6}$ radians $= 30^\\circ$. The point on the unit circle is $(\\cos 30^\\circ, \\sin 30^\\circ)$.\n$\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$ and $\\sin 30^\\circ = \\frac{1}{2}$, so $P = \\left(\\frac{\\sqrt{3}}{2}, \\frac{1}{2}\\right)$.\n"$\\left(\\frac{1}{2}, \\frac{\\sqrt{3}}{2}\\right)$" is the point at $60^\\circ$.',
        hint: 'Convert $\\frac{\\pi}{6}$ to degrees. Is $P$ closer to the $x$-axis or the $y$-axis?',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'You swapped the coordinates. That point is at $\\frac{\\pi}{3}$. At $\\frac{\\pi}{6}$ ($30^\\circ$), $P$ is closer to the $x$-axis, so $x > y$.',
          },
          '2': {
            type: 'CONCEPT',
            why: '$\\left(\\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{2}}{2}\\right)$ is at $\\frac{\\pi}{4}$ ($45^\\circ$). $\\frac{\\pi}{6}$ is $30^\\circ$.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'That point is below the $x$-axis, at $-\\frac{\\pi}{6}$. Counterclockwise from the positive $x$-axis goes up into the first quadrant.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q212.svg',
          alt: 'A circle of radius 1 centered at the origin O. Point P is on the circle in the first quadrant, and an arc marks the angle π/6 from the positive x-axis to segment OP.',
        },
      },
      {
        id: 'q213',
        difficulty: 'HARD',
        stem: 'In the figure, angle $C$ is a right angle and point $D$ lies on $\\overline{BC}$. Angle $ABC$ measures $30^\\circ$, angle $ADC$ measures $60^\\circ$, and $BD = 10$. What is the length of $\\overline{AC}$?',
        choices: ['$10\\sqrt{3}$', '$5$', '$15$', '$5\\sqrt{3}$'],
        correct: 3,
        explanation:
          'Angle $ADB = 180^\\circ - 60^\\circ = 120^\\circ$, so in triangle $ABD$, angle $BAD = 180^\\circ - 120^\\circ - 30^\\circ = 30^\\circ$.\nTriangle $ABD$ has two $30^\\circ$ angles, so it is isosceles: $AD = BD = 10$.\nIn right triangle $ADC$, $AC = AD \\sin 60^\\circ = 10 \\cdot \\frac{\\sqrt{3}}{2} = 5\\sqrt{3}$.\nCheck: $DC = 5$, so $BC = 15$ and $\\tan B = \\frac{5\\sqrt{3}}{15} = \\frac{\\sqrt{3}}{3} = \\tan 30^\\circ$.\n"$10\\sqrt{3}$" treats $BD$ as a leg of triangle $ADC$.',
        hint: 'Find angle $BAD$. What kind of triangle is $ABD$?',
        traps: {
          '0': {
            type: 'CONCEPT',
            why: 'You used $AC = BD \\tan 60^\\circ$, as if the right angle were at $D$. $BD$ is not a leg of the triangle containing the $60^\\circ$ angle.',
          },
          '1': {
            type: 'MISREAD',
            why: '$5$ is $DC$, the side next to the $60^\\circ$ angle. $\\overline{AC}$ is opposite the $60^\\circ$ angle.',
          },
          '2': {
            type: 'MISREAD',
            why: '$15$ is $BC = BD + DC$. The question asks for the vertical leg $\\overline{AC}$.',
          },
        },
        figure: {
          file: 'right-triangles-trigonometry-q213.svg',
          alt: 'Right triangle ABC with the right angle at C. Point D is on BC between B and C, with BD = 10. Segment AD is drawn. Angle ABC is 30 degrees and angle ADC is 60 degrees.',
        },
      },
    ],
    circles: [
      {
        id: 'q201',
        difficulty: 'EASY',
        stem: 'In the figure, $O$ is the center of the circle, $OA = 8$, and angle $AOB$ is a right angle. What is the length of the minor arc $AB$ (shown in bold)?',
        choices: ['$16\\pi$', '$4\\pi$', '$8\\pi$', '$2\\pi$'],
        correct: 1,
        explanation:
          'Arc length $= \\frac{\\text{central angle}}{360^\\circ} \\times 2\\pi r$.\n$\\frac{90}{360} \\times 2\\pi(8) = \\frac{1}{4}(16\\pi) = 4\\pi$.\n"$16\\pi$" is the whole circumference, and "$8\\pi$" is a semicircle.',
        hint: 'What fraction of the whole circle does a $90^\\circ$ arc make up?',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You found the full circumference, $2\\pi(8) = 16\\pi$ (or the sector area). The arc is only $\\frac{90}{360}$ of the circumference.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'You took half of the circumference. A $90^\\circ$ arc is one quarter of the circle, not one half.',
          },
          '3': {
            type: 'METHOD',
            why: 'You used $\\pi r$ instead of $2\\pi r$ for the circumference before taking one quarter.',
          },
        },
        figure: {
          file: 'circles-q201.svg',
          alt: 'A circle with center O. Radii OA and OB have length 8 and form a right angle at O. The minor arc AB is shown in bold.',
        },
      },
      {
        id: 'q202',
        difficulty: 'HARD',
        stem: 'In the $xy$-plane, the graph of $x^2 + y^2 - 10x + 4y + c = 0$, where $c$ is a constant, is a circle that is tangent to the $x$-axis. What is the value of $c$?',
        spr: {
          value: 25,
          display: '25',
        },
        explanation:
          'Complete the square: $(x - 5)^2 + (y + 2)^2 = 25 + 4 - c = 29 - c$.\nThe center is $(5, -2)$. A circle tangent to the $x$-axis touches it at exactly one point, so its radius equals the distance from the center to the $x$-axis, $|-2| = 2$.\nSo $r^2 = 4$: $29 - c = 4$, and $c = 25$.\nUsing the distance to the $y$-axis, $5$, gives $c = 4$.',
        hint: 'Find the center first. How far is the center from the $x$-axis?',
        sprTraps: [
          {
            value: 4,
            type: 'MISREAD',
            why: 'You made the radius $5$, which makes the circle tangent to the $y$-axis. Tangent to the $x$-axis means $r = |-2| = 2$.',
          },
          {
            value: 27,
            type: 'CONCEPT',
            why: 'You set $r^2 = 2$. The radius is $2$, so $r^2 = 4$ and $29 - c = 4$.',
          },
          {
            value: 33,
            type: 'CALCULATION',
            why: 'You wrote $r^2 = c - 29$, a sign slip. Moving $c$ to the right side gives $29 - c$.',
          },
        ],
      },
      {
        id: 'q203',
        difficulty: 'HARD',
        stem: 'In the $xy$-plane shown, the circle $(x + 1)^2 + (y - 2)^2 = 13$ passes through the point $(1, 5)$. Line $\\ell$ is tangent to the circle at $(1, 5)$. What is the $y$-intercept of line $\\ell$?',
        choices: ['$\\frac{17}{3}$', '$\\frac{13}{3}$', '$\\frac{7}{2}$', '$\\frac{4}{3}$'],
        correct: 0,
        explanation:
          'The center is $(-1, 2)$. The radius to $(1, 5)$ has slope $\\frac{5 - 2}{1 - (-1)} = \\frac{3}{2}$.\nA tangent is perpendicular to the radius, so line $\\ell$ has slope $-\\frac{2}{3}$.\n$y - 5 = -\\frac{2}{3}(x - 1)$. At $x = 0$: $y = 5 + \\frac{2}{3} = \\frac{17}{3}$.\n"$\\frac{7}{2}$" is the intercept of the radius line, and "$\\frac{13}{3}$" uses slope $\\frac{2}{3}$ without the negative sign.',
        hint: 'The tangent line is perpendicular to the radius drawn to the point of tangency.',
        traps: {
          '1': {
            type: 'CALCULATION',
            why: 'You used slope $\\frac{2}{3}$. The negative reciprocal of $\\frac{3}{2}$ is $-\\frac{2}{3}$, which changes the intercept.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'You found the line through the center and $(1, 5)$, with slope $\\frac{3}{2}$. That is the radius line, not the tangent.',
          },
          '3': {
            type: 'MISREAD',
            why: 'You used the correct slope but passed the line through the center $(-1, 2)$. The tangent passes through $(1, 5)$.',
          },
        },
        figure: {
          file: 'circles-q203.svg',
          alt: 'The circle (x + 1)² + (y − 2)² = 13 with center (−1, 2), and line ℓ tangent to the circle at the point (1, 5), sloping downward to the right.',
        },
      },
      {
        id: 'q204',
        difficulty: 'HARD',
        stem: 'The figure shows sector $AOB$ of a circle with center $O$ and radius $r$. The central angle measures $1.5$ radians, and the perimeter of the sector (the two radii plus arc $AB$) is $28$. What is the area of the sector?',
        choices: ['$96$', '$48$', '$8$', '$\\frac{784}{3}$'],
        correct: 1,
        explanation:
          'Arc length $= r\\theta = 1.5r$, so the perimeter is $r + r + 1.5r = 3.5r = 28$, giving $r = 8$.\nSector area $= \\frac{1}{2}r^2\\theta = \\frac{1}{2}(64)(1.5) = 48$.\n"$\\frac{784}{3}$" forgets that the perimeter includes the two radii, and "$96$" drops the $\\frac{1}{2}$.',
        hint: 'The perimeter of a sector has three parts. Write each in terms of $r$.',
        traps: {
          '0': {
            type: 'METHOD',
            why: 'You used $r^2\\theta$ for the sector area. The radian formula is $\\frac{1}{2}r^2\\theta$.',
          },
          '2': {
            type: 'MISREAD',
            why: 'You found the radius, $8$. The question asks for the area of the sector.',
          },
          '3': {
            type: 'CONCEPT',
            why: 'You set the arc alone equal to $28$. The perimeter of a sector also includes the two radii: $2r + 1.5r = 28$.',
          },
        },
        figure: {
          file: 'circles-q204.svg',
          alt: 'Sector AOB with center O, two radii of length r, and a central angle of 1.5 radians.',
        },
      },
      {
        id: 'q205',
        difficulty: 'EASY',
        stem: 'In the $xy$-plane, a circle has center $(-2, 5)$ and radius $3$. Which equation represents this circle?',
        choices: [
          '$(x - 2)^2 + (y + 5)^2 = 9$',
          '$(x + 2)^2 + (y - 5)^2 = 9$',
          '$(x + 2)^2 + (y - 5)^2 = 3$',
          '$(x - 2)^2 + (y + 5)^2 = 3$',
        ],
        correct: 1,
        explanation:
          'A circle with center $(h, k)$ and radius $r$ has equation $(x - h)^2 + (y - k)^2 = r^2$.\nWith $h = -2$, $k = 5$ and $r = 3$: $(x - (-2))^2 + (y - 5)^2 = 3^2$, which is $(x + 2)^2 + (y - 5)^2 = 9$.\n"$(x + 2)^2 + (y - 5)^2 = 3$" forgets to square the radius.',
        hint: 'Write $(x - h)^2 + (y - k)^2 = r^2$ and substitute carefully, watching the signs.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'You kept the signs of the center. In $(x - h)^2$, a center at $h = -2$ gives $(x + 2)^2$.',
          },
          '2': {
            type: 'CONCEPT',
            why: 'The right side must be $r^2$, not $r$. With radius $3$ it is $9$.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'This has two mistakes: the signs of the center are flipped and the right side should be $r^2 = 9$.',
          },
        },
      },
      {
        id: 'q206',
        difficulty: 'MEDIUM',
        stem: 'In the figure, a shaded sector of a circle with center $O$ and radius $10$ has an area of $15\\pi$. The central angle of the sector measures $k\\pi$ radians. What is the value of $k$?',
        spr: {
          value: 0.3,
          display: '3/10',
        },
        explanation:
          'With $\\theta$ in radians, sector area $= \\frac{1}{2}r^2\\theta$.\n$\\frac{1}{2}(10)^2\\theta = 15\\pi$, so $50\\theta = 15\\pi$ and $\\theta = \\frac{3}{10}\\pi$.\nSo $k = \\frac{3}{10}$, or $0.3$.\nLeaving out the $\\frac{1}{2}$ gives $0.15$, and $54$ is the angle in degrees.',
        hint: 'Use the sector area formula for an angle measured in radians.',
        sprTraps: [
          {
            value: 0.15,
            type: 'METHOD',
            why: 'You used $r^2\\theta$ for the area. The radian formula is $\\frac{1}{2}r^2\\theta$.',
          },
          {
            value: 54,
            type: 'MISREAD',
            why: 'You gave the angle in degrees. The question writes the angle as $k\\pi$ radians, so $k = 0.3$.',
          },
          {
            value: 0.6,
            type: 'CALCULATION',
            why: 'You doubled instead of halving. $\\frac{1}{2}(100)\\theta = 15\\pi$ gives $\\theta = 0.3\\pi$.',
          },
        ],
        figure: {
          file: 'circles-q206.svg',
          alt: 'A circle with center O and radius 10. A shaded sector has central angle theta.',
        },
      },
      {
        id: 'q207',
        difficulty: 'HARD',
        stem: 'In the $xy$-plane, the line $y = 2x + b$, where $b$ is a positive constant, is tangent to the circle $x^2 + y^2 = 20$, as shown. What is the value of $b$?',
        spr: {
          value: 10,
          display: '10',
        },
        explanation:
          'Substitute the line into the circle: $x^2 + (2x + b)^2 = 20$, so $5x^2 + 4bx + b^2 - 20 = 0$.\nA tangent line meets the circle at exactly one point, so the discriminant is $0$: $(4b)^2 - 4(5)(b^2 - 20) = 0$.\n$16b^2 - 20b^2 + 400 = 0$, so $b^2 = 100$ and $b = 10$ (since $b > 0$).\nCheck: $5x^2 + 40x + 80 = 0$ gives $x = -4$, $y = 2$, and $(-4)^2 + 2^2 = 20$.\nSetting $b$ equal to the radius $\\sqrt{20} \\approx 4.47$ is a common trap: the intercept is not the distance to the line.',
        hint: 'How many solutions does the system have when a line is tangent to a circle?',
        sprTraps: [
          {
            value: 4.472,
            type: 'CONCEPT',
            why: 'You set $b$ equal to the radius $\\sqrt{20}$. The $y$-intercept is not the perpendicular distance from the center to a slanted line.',
          },
          {
            value: 20,
            type: 'CONCEPT',
            why: 'You set $b$ equal to $r^2 = 20$. Use the discriminant of $5x^2 + 4bx + b^2 - 20 = 0$ instead.',
          },
          {
            value: 100,
            type: 'MISREAD',
            why: 'You found $b^2 = 100$. Take the positive square root: $b = 10$.',
          },
        ],
        figure: {
          file: 'circles-q207.svg',
          alt: 'The circle x² + y² = 20, centered at the origin, and the line y = 2x + b touching the circle at exactly one point, (−4, 2), in the second quadrant.',
        },
      },
      {
        id: 'q208',
        difficulty: 'HARD',
        stem: 'Circle $P$ has radius $8$ and circle $Q$ has radius $3$. An arc of circle $P$ has the same length as the circumference of circle $Q$. What is the measure, in radians, of the central angle of circle $P$ that intercepts this arc?',
        choices: ['$\\frac{3\\pi}{4}$', '$\\frac{3\\pi}{8}$', '$135$', '$\\frac{4\\pi}{3}$'],
        correct: 0,
        explanation:
          'The arc length is the circumference of circle $Q$: $s = 2\\pi(3) = 6\\pi$.\nOn circle $P$, $\\theta = \\frac{s}{r} = \\frac{6\\pi}{8} = \\frac{3\\pi}{4}$ radians.\n"$135$" is the same angle in degrees, and "$\\frac{3\\pi}{8}$" uses $\\pi r$ for the circumference.',
        hint: 'Find the arc length first, then use the relationship between arc length, radius and radian measure.',
        traps: {
          '1': {
            type: 'METHOD',
            why: 'You used $\\pi r = 3\\pi$ for the circumference of circle $Q$. It is $2\\pi(3) = 6\\pi$.',
          },
          '2': {
            type: 'MISREAD',
            why: 'You converted to degrees. $\\frac{3\\pi}{4}$ radians is $135^\\circ$, but the question asks for radians.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You divided $8$ by $6$ instead of $6$ by $8$. Use $\\theta = \\frac{s}{r} = \\frac{6\\pi}{8} = \\frac{3\\pi}{4}$.',
          },
        },
      },
      {
        id: 'q209',
        difficulty: 'EASY',
        stem: 'In the figure, $O$ is the center of the circle, $OA = 6$, and angle $AOB$ measures $60^\\circ$. What is the area of the shaded sector $AOB$?',
        choices: ['$2\\pi$', '$6\\pi$', '$36\\pi$', '$12\\pi$'],
        correct: 1,
        explanation:
          'Sector area $= \\frac{\\text{central angle}}{360^\\circ} \\times \\pi r^2$.\n$\\frac{60}{360} \\times \\pi(6)^2 = \\frac{1}{6}(36\\pi) = 6\\pi$.\n"$2\\pi$" is the arc length, and "$36\\pi$" is the whole circle.',
        hint: 'What fraction of the full circle is the sector?',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You found the arc length, $\\frac{60}{360}(2\\pi \\cdot 6) = 2\\pi$. The sector is a region, so use the area.',
          },
          '2': {
            type: 'MISREAD',
            why: 'You found the area of the whole circle. The sector is only $\\frac{60}{360} = \\frac{1}{6}$ of it.',
          },
          '3': {
            type: 'METHOD',
            why: 'You used $2\\pi r^2$ in place of $\\pi r^2$, which doubles the area.',
          },
        },
        figure: {
          file: 'circles-q209.svg',
          alt: 'A circle with center O and radius 6. Radii OA and OB form a 60 degree angle at O, and sector AOB is shaded.',
        },
      },
      {
        id: 'q210',
        difficulty: 'MEDIUM',
        stem: 'A bicycle wheel has a radius of $14$ inches. The wheel rolls along a straight path without slipping and makes exactly $3$ complete revolutions. How far, in inches, does the wheel travel?',
        choices: ['$42\\pi$', '$28\\pi$', '$588\\pi$', '$84\\pi$'],
        correct: 3,
        explanation:
          'In one revolution the wheel rolls a distance equal to its circumference: $2\\pi(14) = 28\\pi$ inches.\nThree revolutions: $3 \\cdot 28\\pi = 84\\pi$ inches.\n"$588\\pi$" uses area, which does not measure distance.',
        hint: 'How far does a wheel roll in one full turn?',
        traps: {
          '0': {
            type: 'METHOD',
            why: 'You used $\\pi r$ for one revolution. One revolution covers the circumference, $2\\pi r = 28\\pi$.',
          },
          '1': {
            type: 'MISREAD',
            why: 'You found the distance for one revolution. The wheel turns $3$ times.',
          },
          '2': {
            type: 'METHOD',
            why: 'You used the area, $\\pi r^2 = 196\\pi$, times $3$. Distance rolled depends on the circumference.',
          },
        },
      },
      {
        id: 'q211',
        difficulty: 'MEDIUM',
        stem: 'In the figure, $\\overline{PA}$ and $\\overline{PB}$ are tangent to the circle with center $O$ at points $A$ and $B$. If $PA = 2x + 3$ and $PB = 5x - 9$, what is the length of $\\overline{PA}$?',
        choices: ['$4$', '$22$', '$11$', '$7$'],
        correct: 2,
        explanation:
          'Two tangent segments drawn to a circle from the same outside point are congruent, so $2x + 3 = 5x - 9$.\nThen $12 = 3x$ and $x = 4$.\n$PA = 2(4) + 3 = 11$. (Check: $PB = 5(4) - 9 = 11$.)\n"$4$" is the value of $x$, not the length.',
        hint: 'What is true about two tangent segments drawn from the same point?',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You found $x = 4$ but stopped. Substitute it to get $PA = 2(4) + 3$.',
          },
          '1': {
            type: 'MISREAD',
            why: 'You added $PA$ and $PB$. The question asks for the length of one tangent segment.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You found $x = 4$ but computed $4 + 3$, dropping the coefficient $2$. Substitute carefully: $PA = 2(4) + 3 = 11$.',
          },
        },
        figure: {
          file: 'circles-q211.svg',
          alt: 'A circle with center O. Segments PA and PB are tangent to the circle at A and B. PA has length 2x + 3 and PB has length 5x − 9.',
        },
      },
      {
        id: 'q212',
        difficulty: 'MEDIUM',
        stem: 'In the $xy$-plane, a circle has center $(0, -6)$ and radius $5$. Which of the following is an equation of the circle?',
        choices: [
          '$x^2 + y^2 - 12y + 11 = 0$',
          '$x^2 + y^2 + 12y - 11 = 0$',
          '$x^2 + y^2 + 12y + 61 = 0$',
          '$x^2 + y^2 + 12y + 11 = 0$',
        ],
        correct: 3,
        explanation:
          'Standard form: $x^2 + (y + 6)^2 = 25$.\nExpand: $x^2 + y^2 + 12y + 36 = 25$.\nSubtract $25$: $x^2 + y^2 + 12y + 11 = 0$.\n"$x^2 + y^2 - 12y + 11 = 0$" has center $(0, 6)$ instead.',
        hint: 'Write the equation in standard form first, then expand and move everything to one side.',
        traps: {
          '0': {
            type: 'CALCULATION',
            why: 'You expanded $(y - 6)^2$. A center at $y = -6$ gives $(y + 6)^2 = y^2 + 12y + 36$.',
          },
          '1': {
            type: 'CALCULATION',
            why: 'You got the sign of the constant wrong. $36 - 25 = 11$, so the constant term is $+11$.',
          },
          '2': {
            type: 'CALCULATION',
            why: 'You added $25$ to $36$. Move $25$ to the left side by subtracting: $36 - 25 = 11$.',
          },
        },
      },
      {
        id: 'q213',
        difficulty: 'EASY',
        stem: 'A circle has radius $12$. A central angle of the circle measures $\\frac{\\pi}{3}$ radians. What is the length of the arc intercepted by this angle?',
        choices: ['$24\\pi$', '$720$', '$4\\pi$', '$\\frac{\\pi}{36}$'],
        correct: 2,
        explanation:
          'When $\\theta$ is in radians, arc length $s = r\\theta$.\n$s = 12 \\cdot \\frac{\\pi}{3} = 4\\pi$.\nCheck in degrees: $\\frac{\\pi}{3}$ radians is $60^\\circ$, and $\\frac{60}{360}(24\\pi) = 4\\pi$.\n"$24\\pi$" is the area of the sector.',
        hint: 'With the angle in radians, arc length has a very short formula.',
        traps: {
          '0': {
            type: 'MISREAD',
            why: 'You found the sector area, $\\frac{1}{2}r^2\\theta = 24\\pi$. Arc length is $r\\theta$.',
          },
          '1': {
            type: 'METHOD',
            why: 'You multiplied $60$ degrees by the radius. The formula $s = r\\theta$ needs $\\theta$ in radians.',
          },
          '3': {
            type: 'CALCULATION',
            why: 'You divided the angle by the radius. Arc length is the product, $s = r\\theta$.',
          },
        },
      },
    ],
  },
};
