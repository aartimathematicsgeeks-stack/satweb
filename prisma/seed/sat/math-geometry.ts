/**
 * Geometry and Trigonometry (digital SAT Math domain). ORIGINAL content written for SATGenius.
 * No figures: every diagram is described in words.
 */
import type { SatDomain } from './types';

export const MATH_GEOMETRY: SatDomain = {
  slug: 'geometry-and-trigonometry',
  title: 'Geometry and Trigonometry',
  description:
    'Area and volume, angle and triangle relationships, right-triangle trigonometry, and circles in the plane and in the coordinate plane.',
  skills: [
    // ------------------------------------------------------------------ area & volume
    {
      slug: 'area-volume',
      title: 'Area and volume',
      description:
        'Find areas of plane figures and volumes and surface areas of solids, including composite figures and the effect of scaling.',
      lesson: {
        title: 'Area and volume without memorizing everything',
        summary:
          'The SAT gives you a reference sheet of formulas, so the real skill is choosing the right formula, finding missing dimensions and handling composite shapes and scale changes.',
        objectives: [
          'Apply area formulas for triangles, trapezoids and circles',
          'Find volumes of prisms, cylinders, cones and spheres',
          'Work backward from a given area or volume to a missing length',
          'Use scale factors: lengths scale by $k$, areas by $k^2$, volumes by $k^3$',
        ],
        minutes: 11,
        intro:
          'Area measures flat space (square units); volume measures space inside a solid (cubic units). On the digital SAT, the formulas are one click away on the reference sheet, so questions focus on reasoning: a missing height, a shape cut out of another, or a container filled with water.',
        testTip:
          'Before computing, write down which formula you need and which dimension is missing. Many hard questions are two-step: use one given quantity (like a surface area) to find a length, then use the length to find what is asked.',
        concept: {
          heading: 'Key formulas',
          paragraphs: [
            'For any prism or cylinder, volume is (area of base) $\\times$ (height). Cones and pyramids hold exactly one third as much as the prism or cylinder with the same base and height.',
            'Composite figures: add areas of pieces that are joined, subtract areas of pieces that are removed.',
            'If every length of a figure is multiplied by $k$, area is multiplied by $k^2$ and volume by $k^3$.',
          ],
          math: 'V_{\\text{cylinder}} = \\pi r^2 h \\qquad V_{\\text{cone}} = \\tfrac{1}{3}\\pi r^2 h \\qquad V_{\\text{sphere}} = \\tfrac{4}{3}\\pi r^3 \\qquad S_{\\text{sphere}} = 4\\pi r^2',
          table: {
            headers: ['Shape', 'Area or volume'],
            rows: [
              ['Triangle', '$\\frac{1}{2}bh$'],
              ['Trapezoid', '$\\frac{1}{2}(b_1 + b_2)h$'],
              ['Circle', '$\\pi r^2$'],
              ['Rectangular prism', '$\\ell w h$'],
              ['Pyramid', '$\\frac{1}{3}\\ell w h$'],
            ],
          },
          tip: 'The height of a cone or pyramid is the perpendicular height, not the slant height. If you are given the slant height, use the Pythagorean theorem first.',
        },
        example: {
          title: 'Working backward from volume',
          problem:
            'A cylinder has volume $72\\pi$ cubic inches and height $8$ inches. What is its radius?',
          steps: [
            'Write the formula: $\\pi r^2 h = 72\\pi$.',
            'Substitute $h = 8$: $8\\pi r^2 = 72\\pi$.',
            'Divide by $8\\pi$: $r^2 = 9$, so $r = 3$.',
          ],
          answer: '$3$ inches',
        },
        reveal: {
          prompt:
            'Two similar cones have heights $4$ and $12$. The smaller has volume $10$. What is the volume of the larger?',
          reveal:
            'The scale factor is $3$, so volume scales by $3^3 = 27$: the larger has volume $270$.',
        },
        warning:
          'Diameter versus radius: many problems give the diameter. Halve it before using $\\pi r^2$ or $\\pi r^2 h$.',
        recap: [
          'Prism or cylinder: base area times height. Cone or pyramid: one third of that.',
          'Use slant heights only after converting to perpendicular height.',
          'Scale factor $k$: areas times $k^2$, volumes times $k^3$.',
          'Composite shapes: add or subtract simple pieces.',
        ],
        remember: 'Find the missing dimension first; the final formula is usually the easy part.',
      },
      items: [
        {
          id: 'q01',
          difficulty: 'EASY',
          stem: 'A rectangular box has length $6$ centimeters, width $4$ centimeters and height $5$ centimeters. What is the volume of the box, in cubic centimeters?',
          spr: { value: 120, display: '120' },
          explanation:
            'Volume of a rectangular prism $= \\ell w h = 6 \\cdot 4 \\cdot 5 = 120$ cubic centimeters.\nAdding the dimensions ($15$) or computing a single face area ($24$) are common slips.',
          hint: 'Multiply the three dimensions.',
          sprTraps: [
            {
              value: 15,
              type: 'METHOD',
              why: 'Adding the dimensions does not give volume. Multiply them: $6 \\cdot 4 \\cdot 5$.',
            },
            {
              value: 24,
              type: 'METHOD',
              why: '$6 \\cdot 4 = 24$ is the area of one face. Multiply by the height, 5, to get the volume.',
            },
            {
              value: 148,
              type: 'MISREAD',
              why: '148 is the surface area, the total area of the six faces. Volume is length times width times height.',
            },
          ],
        },
        {
          id: 'q02',
          difficulty: 'EASY',
          stem: 'A circle has radius $7$. What is the area of the circle?',
          choices: ['$14\\pi$', '$49\\pi$', '$7\\pi$', '$98\\pi$'],
          correct: 1,
          explanation:
            'Area $= \\pi r^2 = \\pi(7)^2 = 49\\pi$.\n"$14\\pi$" is the circumference ($2\\pi r$). "$98\\pi$" doubles the area. "$7\\pi$" forgets to square the radius.',
          hint: 'Use $A = \\pi r^2$, and remember to square the radius.',
          traps: {
            0: {
              type: 'METHOD',
              why: '$14\\pi$ is the circumference, $2\\pi r$. Area uses $\\pi r^2$.',
            },
            2: {
              type: 'CALCULATION',
              why: '$7\\pi$ forgets to square the radius. Area is $\\pi(7)^2 = 49\\pi$.',
            },
            3: {
              type: 'METHOD',
              why: '$98\\pi$ is $2\\pi r^2$, mixing the 2 from the circumference formula into the area formula.',
            },
          },
        },
        {
          id: 'q03',
          difficulty: 'EASY',
          stem: 'A trapezoid has parallel sides of lengths $8$ and $14$, and the perpendicular distance between them is $5$. What is the area of the trapezoid?',
          choices: ['$55$', '$110$', '$27.5$', '$560$'],
          correct: 0,
          explanation:
            'Area $= \\frac{1}{2}(b_1 + b_2)h = \\frac{1}{2}(8 + 14)(5) = \\frac{1}{2}(22)(5) = 55$.\n"$110$" forgets the factor $\\frac{1}{2}$. "$27.5$" halves twice. "$560$" multiplies all three numbers $8 \\cdot 14 \\cdot 5$.',
          hint: 'Average the two parallel sides, then multiply by the height.',
          traps: {
            1: {
              type: 'CALCULATION',
              why: '110 is $(8 + 14)(5)$ without the factor $\\frac{1}{2}$. The trapezoid formula averages the two bases.',
            },
            2: {
              type: 'CALCULATION',
              why: '27.5 halves twice. Average the bases once: $\\frac{8 + 14}{2} = 11$, then multiply by 5.',
            },
            3: {
              type: 'METHOD',
              why: 'Multiplying all three numbers is not an area formula. Use $\\frac{1}{2}(b_1 + b_2)h$.',
            },
          },
        },
        {
          id: 'q04',
          difficulty: 'MEDIUM',
          stem: 'A right circular cylinder has radius $3$ and height $10$. Its volume is $k\\pi$. What is the value of $k$?',
          spr: { value: 90, display: '90' },
          explanation:
            '$V = \\pi r^2 h = \\pi (3)^2 (10) = 90\\pi$, so $k = 90$.\nUsing $2\\pi r h$ (the lateral surface area) gives $60$, and forgetting to square $r$ gives $30$.',
          hint: 'The base is a circle; multiply its area by the height.',
          sprTraps: [
            {
              value: 60,
              type: 'METHOD',
              why: '$2\\pi r h = 60\\pi$ is the lateral surface area. Volume is $\\pi r^2 h$.',
            },
            {
              value: 30,
              type: 'CALCULATION',
              why: 'You forgot to square the radius: $\\pi(3)(10) = 30\\pi$. Use $r^2 = 9$.',
            },
          ],
        },
        {
          id: 'q05',
          difficulty: 'MEDIUM',
          stem: 'The total surface area of a cube is $150$ square inches. What is the volume of the cube, in cubic inches?',
          choices: ['$25$', '$150$', '$625$', '$125$'],
          correct: 3,
          explanation:
            'A cube has $6$ congruent square faces, so each face has area $\\frac{150}{6} = 25$ and each edge is $\\sqrt{25} = 5$.\nVolume $= 5^3 = 125$.\n"$25$" is the area of one face. "$150$" repeats the surface area. "$625$" squares the face area ($25^2$) instead of cubing the edge.',
          hint: 'First find the area of one face, then the edge length.',
          traps: {
            0: {
              type: 'MISREAD',
              why: '25 is the area of one face. Take its square root to get the edge, 5, then cube the edge.',
            },
            1: {
              type: 'CONCEPT',
              why: '150 is the surface area, measured in square inches. Volume is a different quantity, $s^3$.',
            },
            2: {
              type: 'METHOD',
              why: '$25^2$ squares the face area. The volume is the edge cubed, $5^3$.',
            },
          },
        },
        {
          id: 'q06',
          difficulty: 'MEDIUM',
          stem: 'Two rectangular prisms are similar. The ratio of the length of an edge of the smaller prism to the length of the corresponding edge of the larger prism is $2 : 3$. The smaller prism has volume $48$ cubic units. What is the volume of the larger prism?',
          choices: ['$32$', '$72$', '$108$', '$162$'],
          correct: 3,
          explanation:
            'Volumes of similar solids scale by the cube of the length ratio: $\\left(\\frac{3}{2}\\right)^3 = \\frac{27}{8}$.\nLarger volume $= 48 \\cdot \\frac{27}{8} = 162$.\n"$72$" scales by $\\frac{3}{2}$ (the length ratio). "$108$" scales by $\\frac{9}{4}$ (the area ratio). "$32$" scales in the wrong direction (by $\\frac{2}{3}$), but the larger prism must have the larger volume.',
          hint: 'If lengths are multiplied by $k$, what are volumes multiplied by?',
          traps: {
            0: {
              type: 'CALCULATION',
              why: 'You scaled by $\\frac{2}{3}$, in the wrong direction. The larger prism must have the larger volume.',
            },
            1: {
              type: 'METHOD',
              why: '$\\frac{3}{2}$ is the length ratio. Volumes scale by the cube of it, $\\frac{27}{8}$.',
            },
            2: {
              type: 'METHOD',
              why: '$\\frac{9}{4}$ is the area ratio. Volumes scale by the cube of the length ratio, $\\frac{27}{8}$.',
            },
          },
        },
        {
          id: 'q07',
          difficulty: 'MEDIUM',
          stem: 'A right circular cone has base radius $6$ and slant height $10$ (the distance from the tip of the cone to a point on the edge of its base). What is the volume of the cone?',
          choices: ['$96\\pi$', '$120\\pi$', '$288\\pi$', '$360\\pi$'],
          correct: 0,
          explanation:
            'The height, radius and slant height form a right triangle: $h^2 + 6^2 = 10^2$, so $h = 8$.\n$V = \\frac{1}{3}\\pi r^2 h = \\frac{1}{3}\\pi (36)(8) = 96\\pi$.\n"$120\\pi$" uses the slant height $10$ as the height. "$288\\pi$" forgets the $\\frac{1}{3}$. "$360\\pi$" makes both mistakes.',
          hint: 'The volume formula needs the perpendicular height. Find it with the Pythagorean theorem.',
          traps: {
            1: {
              type: 'CONCEPT',
              why: 'The slant height, 10, is not the height. The height is the vertical leg: $h^2 + 6^2 = 10^2$, so $h = 8$.',
            },
            2: {
              type: 'METHOD',
              why: '$288\\pi$ is $\\pi r^2 h$, the volume of a cylinder. A cone has $\\frac{1}{3}$ of that.',
            },
            3: {
              type: 'CONCEPT',
              why: 'This uses the slant height as the height and also drops the $\\frac{1}{3}$ of the cone formula.',
            },
          },
        },
        {
          id: 'q08',
          difficulty: 'HARD',
          stem: 'A sphere has volume $288\\pi$ cubic centimeters. The surface area of the sphere is $k\\pi$ square centimeters. What is the value of $k$?',
          spr: { value: 144, display: '144' },
          explanation:
            '$\\frac{4}{3}\\pi r^3 = 288\\pi$, so $r^3 = 288 \\cdot \\frac{3}{4} = 216$ and $r = 6$.\nSurface area $= 4\\pi r^2 = 4\\pi(36) = 144\\pi$, so $k = 144$.\nA common slip is to compute $r^3 = 288 \\cdot \\frac{4}{3}$, which does not give a perfect cube.',
          hint: 'Use the volume to find the radius, then use the surface area formula.',
          sprTraps: [
            {
              value: 36,
              type: 'METHOD',
              why: '$\\pi r^2 = 36\\pi$ is the area of a flat circle. The surface area of a sphere is $4\\pi r^2$.',
            },
            {
              value: 6,
              type: 'MISREAD',
              why: '6 is the radius. The question asks for $k$ in the surface area $k\\pi$.',
            },
          ],
        },
        {
          id: 'q09',
          difficulty: 'HARD',
          stem: 'A rectangular tank has a base that is $50$ centimeters long and $40$ centimeters wide. It contains water to a depth of $30$ centimeters. A solid metal cube with edge length $20$ centimeters is placed in the tank and is completely under water, and no water overflows. What is the new depth of the water, in centimeters?',
          choices: ['$32$', '$38$', '$34$', '$50$'],
          correct: 2,
          explanation:
            'The cube pushes aside its own volume of water: $20^3 = 8000$ cubic centimeters.\nThat volume spreads over the tank\'s base area $50 \\cdot 40 = 2000$ square centimeters, raising the water by $\\frac{8000}{2000} = 4$ centimeters.\nNew depth: $30 + 4 = 34$ centimeters. (The cube, $20$ cm tall, is fully covered by $34$ cm of water, as stated.)\n"$50$" adds the cube\'s edge length to the depth. "$38$" adds $8$, using $\\frac{8000}{1000}$ as if the base were $1000$ square centimeters. "$32$" adds only $2$, dividing by twice the base area.',
          hint: 'The rise in water level times the base area equals the volume of the cube.',
          traps: {
            0: {
              type: 'CALCULATION',
              why: 'A rise of 2 cm means dividing 8,000 by 4,000. Divide the cube volume by the base area, $50 \\cdot 40 = 2000$.',
            },
            1: {
              type: 'CALCULATION',
              why: 'A rise of 8 cm would need a base of only 1,000 square cm. The base is $50 \\cdot 40 = 2000$.',
            },
            3: {
              type: 'CONCEPT',
              why: 'The cube is 20 cm tall, but its volume spreads over the whole base, so the water rises much less than 20 cm.',
            },
          },
        },
        {
          id: 'q10',
          difficulty: 'HARD',
          stem: 'A square is inscribed in a circle of radius $5$, so all four vertices of the square lie on the circle. What is the area of the region inside the circle but outside the square?',
          choices: ['$25\\pi - 25$', '$25\\pi - 100$', '$10\\pi - 50$', '$25\\pi - 50$'],
          correct: 3,
          explanation:
            'The diagonal of the inscribed square is a diameter of the circle: $10$.\nA square with diagonal $d$ has side $\\frac{d}{\\sqrt{2}}$ and area $\\frac{d^2}{2} = \\frac{100}{2} = 50$.\nCircle area: $25\\pi$. Region: $25\\pi - 50$.\n"$25\\pi - 100$" treats the side of the square as $10$ (the diameter). "$25\\pi - 25$" uses the radius as the side. "$10\\pi - 50$" uses the circumference instead of the area.',
          hint: "Which segment of the square has the same length as the circle's diameter?",
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'The radius runs from the center to a vertex, so it is half the diagonal, not the side of the square.',
            },
            1: {
              type: 'TRAP',
              why: 'The square spans the circle, but the diameter is its diagonal, not its side. Side $\\frac{10}{\\sqrt{2}}$ gives area 50.',
            },
            2: {
              type: 'METHOD',
              why: '$10\\pi$ is the circumference. You need the area of the circle, $\\pi r^2 = 25\\pi$.',
            },
          },
        },
      ],
    },
    // ------------------------------------------------------------------ lines, angles, triangles
    {
      slug: 'lines-angles-triangles',
      title: 'Lines, angles, and triangles',
      description:
        'Use angle relationships from intersecting and parallel lines, the triangle angle sum, isosceles triangles and similar triangles.',
      lesson: {
        title: 'Angle chasing and similar triangles',
        summary:
          'Most angle questions are solved by chaining a few facts: straight lines make $180^\\circ$, triangles make $180^\\circ$, and parallel lines copy angles. Similar triangles turn shape into proportion.',
        objectives: [
          'Use vertical, supplementary, corresponding and alternate interior angles',
          'Apply the triangle angle sum and exterior angle theorem',
          'Use isosceles triangle properties',
          'Set up proportions for similar triangles, matching corresponding sides',
        ],
        minutes: 12,
        intro:
          'No figure? No problem: sketch one. These questions reward careful labeling. Draw the lines, mark every angle you know, and look for a triangle or a straight line that connects what you know to what you want.',
        testTip:
          'When you see a segment drawn parallel to one side of a triangle, or two triangles sharing an angle, think *similar triangles*. Write the correspondence (which vertex matches which) before writing the proportion.',
        concept: {
          heading: 'The angle facts you need',
          paragraphs: [
            'Vertical angles are equal. Angles that form a straight line add to $180^\\circ$.',
            'When a transversal crosses two parallel lines, corresponding angles and alternate interior angles are equal, and same-side interior angles add to $180^\\circ$.',
            'In any triangle the angles add to $180^\\circ$, and an exterior angle equals the sum of the two remote interior angles. In an isosceles triangle the angles opposite the equal sides are equal.',
            'Triangles are similar if two pairs of angles are equal (AA). Then all corresponding sides share one ratio.',
          ],
          math: '\\triangle ABC \\sim \\triangle DEF \\;\\Rightarrow\\; \\frac{AB}{DE} = \\frac{BC}{EF} = \\frac{AC}{DF}',
          table: {
            headers: ['Relationship', 'Rule'],
            rows: [
              ['Vertical angles', 'equal'],
              ['Linear pair', 'sum $180^\\circ$'],
              ['Corresponding / alternate interior (parallel lines)', 'equal'],
              ['Same-side interior (parallel lines)', 'sum $180^\\circ$'],
              ['Exterior angle of a triangle', 'sum of the two remote interior angles'],
            ],
          },
          tip: 'In a similarity statement, order matters: $\\triangle ABC \\sim \\triangle DEF$ means $A \\leftrightarrow D$, $B \\leftrightarrow E$, $C \\leftrightarrow F$.',
        },
        example: {
          title: 'A parallel segment inside a triangle',
          problem:
            'In triangle $PQR$, point $S$ is on $PQ$ and point $T$ is on $PR$ with $ST \\parallel QR$. If $PS = 6$, $SQ = 3$ and $QR = 12$, find $ST$.',
          steps: [
            'Because $ST \\parallel QR$, angle $PST$ equals angle $PQR$ (corresponding angles), and both triangles share angle $P$. So $\\triangle PST \\sim \\triangle PQR$.',
            'Use whole sides: $PQ = 6 + 3 = 9$.',
            'Proportion: $\\frac{ST}{QR} = \\frac{PS}{PQ} = \\frac{6}{9}$, so $ST = 12 \\cdot \\frac{2}{3} = 8$.',
          ],
          answer: '$ST = 8$',
        },
        reveal: {
          prompt:
            'In a triangle, one exterior angle measures $130^\\circ$ and one of its remote interior angles measures $55^\\circ$. What is the other remote interior angle?',
          reveal: '$130 - 55 = 75^\\circ$.',
        },
        warning:
          'With a segment parallel to a side, compare the small triangle with the **whole** triangle ($PS$ to $PQ$), not with the leftover piece ($PS$ to $SQ$).',
        recap: [
          'Straight line and triangle: $180^\\circ$ each.',
          'Parallel lines: corresponding and alternate interior angles are equal.',
          'Exterior angle = sum of the two remote interior angles.',
          'Similar triangles: match vertices first, then write equal ratios.',
        ],
        remember: 'Sketch, label every known angle, and chase until you reach the one you need.',
      },
      items: [
        {
          id: 'q01',
          difficulty: 'EASY',
          stem: 'In a triangle, two of the angles measure $48^\\circ$ and $67^\\circ$. What is the measure, in degrees, of the third angle?',
          spr: { value: 65, display: '65' },
          explanation:
            'The angles of a triangle sum to $180^\\circ$: $180 - 48 - 67 = 65$.\nSubtracting from $360$ (the sum for a quadrilateral) would give $245$, which is impossible for a triangle.',
          hint: 'What do the three angles of every triangle add up to?',
          sprTraps: [
            {
              value: 245,
              type: 'METHOD',
              why: '360 is the angle sum of a quadrilateral. A triangle has angles that add to 180.',
            },
            {
              value: 115,
              type: 'MISREAD',
              why: '115 is the sum of the two given angles. Subtract it from 180 to get the third angle.',
            },
          ],
        },
        {
          id: 'q02',
          difficulty: 'EASY',
          stem: 'Parallel lines $\\ell$ and $m$ are cut by a transversal $t$. Angles $1$ and $2$ are on the same side of $t$ and both lie between $\\ell$ and $m$ (same-side interior angles). If angle $1$ measures $110^\\circ$, what is the measure of angle $2$?',
          choices: ['$20^\\circ$', '$110^\\circ$', '$70^\\circ$', '$250^\\circ$'],
          correct: 2,
          explanation:
            'Same-side interior angles formed by parallel lines are supplementary: angle $2 = 180^\\circ - 110^\\circ = 70^\\circ$.\n"$110^\\circ$" would be right for alternate interior or corresponding angles, which are equal. "$20^\\circ$" subtracts from $90^\\circ$ (complementary). "$250^\\circ$" subtracts from $360^\\circ$.',
          hint: 'Same-side interior angles between parallel lines are not equal. What do they add up to?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: 'Subtracting from $90^\\circ$ treats the angles as complementary. Same-side interior angles add to $180^\\circ$.',
            },
            1: {
              type: 'TRAP',
              why: 'Alternate interior and corresponding angles are equal, but same-side interior angles are supplementary.',
            },
            3: {
              type: 'METHOD',
              why: 'Subtracting from $360^\\circ$ uses the full turn. These two angles add to $180^\\circ$.',
            },
          },
        },
        {
          id: 'q03',
          difficulty: 'EASY',
          stem: 'Two lines intersect at a point. One of the angles formed measures $(3x + 10)^\\circ$, and the angle vertical to it measures $(5x - 30)^\\circ$. What is the value of $x$?',
          choices: ['$10$', '$20$', '$25$', '$70$'],
          correct: 1,
          explanation:
            'Vertical angles are equal: $3x + 10 = 5x - 30$, so $40 = 2x$ and $x = 20$.\nCheck: $3(20) + 10 = 70$ and $5(20) - 30 = 70$.\n"$70$" is the angle measure, not $x$. "$25$" comes from setting the angles supplementary: $8x - 20 = 180$. "$10$" combines the constants as $30 - 10$ instead of $30 + 10$, giving $2x = 20$.',
          hint: 'Vertical angles have equal measures. Set the expressions equal.',
          traps: {
            0: {
              type: 'CALCULATION',
              why: 'You combined the constants as $30 - 10$. Moving $+10$ and $-30$ gives $40 = 2x$.',
            },
            2: {
              type: 'CONCEPT',
              why: 'Setting the angles supplementary gives 25. Vertical angles are equal, not supplementary.',
            },
            3: {
              type: 'MISREAD',
              why: '70 is the measure of each angle. The question asks for $x$.',
            },
          },
        },
        {
          id: 'q04',
          difficulty: 'MEDIUM',
          stem: 'Triangle $ABC$ is similar to triangle $DEF$, where $A$ corresponds to $D$, $B$ to $E$, and $C$ to $F$. If $AB = 6$, $BC = 9$ and $DE = 10$, what is $EF$?',
          choices: ['$15$', '$\\frac{20}{3}$', '$13$', '$\\frac{27}{5}$'],
          correct: 0,
          explanation:
            'The scale factor from $\\triangle ABC$ to $\\triangle DEF$ is $\\frac{DE}{AB} = \\frac{10}{6} = \\frac{5}{3}$.\nSo $EF = BC \\cdot \\frac{5}{3} = 9 \\cdot \\frac{5}{3} = 15$.\n"$13$" adds $4$ (the difference $10 - 6$) instead of multiplying: similar figures scale, they do not shift. "$\\frac{27}{5}$" uses the ratio upside down ($9 \\cdot \\frac{3}{5}$). "$\\frac{20}{3}$" matches the sides incorrectly ($10 \\cdot \\frac{6}{9}$).',
          hint: 'Find the ratio of a pair of corresponding sides, then apply it to $BC$.',
          traps: {
            1: {
              type: 'METHOD',
              why: '$10 \\cdot \\frac{6}{9}$ matches the wrong sides. Use the scale factor $\\frac{DE}{AB} = \\frac{5}{3}$ on $BC$.',
            },
            2: {
              type: 'CONCEPT',
              why: 'Adding the difference $10 - 6$ shifts lengths. Similar figures scale by multiplying, not adding.',
            },
            3: {
              type: 'CALCULATION',
              why: '$9 \\cdot \\frac{3}{5}$ uses the scale factor upside down. Triangle $DEF$ is larger, so multiply by $\\frac{5}{3}$.',
            },
          },
        },
        {
          id: 'q05',
          difficulty: 'MEDIUM',
          stem: 'In triangle $PQR$, $PQ = PR$. Side $QR$ is extended past $R$ to a point $S$, and angle $PRS$ measures $115^\\circ$. What is the measure, in degrees, of angle $QPR$?',
          spr: { value: 50, display: '50' },
          explanation:
            'Angles $PRS$ and $PRQ$ form a straight line, so angle $PRQ = 180^\\circ - 115^\\circ = 65^\\circ$.\nSince $PQ = PR$, the angles opposite them are equal: angle $PQR$ = angle $PRQ = 65^\\circ$.\nAngle $QPR = 180^\\circ - 65^\\circ - 65^\\circ = 50^\\circ$.\nA tempting wrong answer is $65$, which is a base angle, not the vertex angle.',
          hint: 'Find the interior angle at $R$ first, then use the fact that the triangle is isosceles.',
          sprTraps: [
            {
              value: 65,
              type: 'MISREAD',
              why: '65 is a base angle, $PQR$ or $PRQ$. The question asks for the vertex angle $QPR$.',
            },
            {
              value: 57.5,
              type: 'METHOD',
              why: 'Halving 115 assumes the two remote interior angles are equal. Only the base angles are equal; find them first.',
            },
          ],
        },
        {
          id: 'q06',
          difficulty: 'MEDIUM',
          stem: 'In triangle $ABC$, point $D$ lies on side $AB$ and point $E$ lies on side $AC$ so that segment $DE$ is parallel to $BC$. If $AD = 4$, $DB = 6$ and $DE = 5$, what is the length of $BC$?',
          choices: ['$\\frac{10}{3}$', '$7.5$', '$11$', '$12.5$'],
          correct: 3,
          explanation:
            'Since $DE \\parallel BC$, $\\triangle ADE \\sim \\triangle ABC$ (they share angle $A$, and the corresponding angles at $D$ and $B$ are equal).\n$AB = 4 + 6 = 10$, so $\\frac{BC}{DE} = \\frac{AB}{AD} = \\frac{10}{4}$ and $BC = 5 \\cdot \\frac{10}{4} = 12.5$.\n"$7.5$" compares $DB$ to $AD$ ($5 \\cdot \\frac{6}{4}$) instead of using the whole side $AB$. "$11$" adds $DE$ and $DB$. "$\\frac{10}{3}$" multiplies by $\\frac{4}{6}$, which shrinks $DE$ even though $BC$ must be longer.',
          hint: 'Compare the small triangle $ADE$ with the whole triangle $ABC$. What is the whole length $AB$?',
          traps: {
            0: {
              type: 'CALCULATION',
              why: 'Multiplying by $\\frac{4}{6}$ makes $BC$ shorter than $DE$, but $BC$ is the longer side. Use $\\frac{AB}{AD} = \\frac{10}{4}$.',
            },
            1: {
              type: 'METHOD',
              why: 'You compared $DB$ to $AD$. The similar triangles are $ADE$ and $ABC$, so use the whole side $AB = 10$.',
            },
            2: {
              type: 'CONCEPT',
              why: 'Adding $DE$ and $DB$ is not how similar sides relate. Corresponding sides are in the same ratio.',
            },
          },
        },
        {
          id: 'q07',
          difficulty: 'MEDIUM',
          stem: 'The measures of the three angles of a triangle are in the ratio $2 : 3 : 7$. What is the measure of the largest angle?',
          choices: ['$45^\\circ$', '$60^\\circ$', '$105^\\circ$', '$75^\\circ$'],
          correct: 2,
          explanation:
            'Let the angles be $2k$, $3k$, $7k$. Then $12k = 180$, so $k = 15$ and the largest angle is $7 \\cdot 15 = 105^\\circ$.\n"$45^\\circ$" is the middle angle ($3k$). "$60^\\circ$" divides $180$ by $3$ as if the triangle were equilateral. "$75^\\circ$" is the sum of the two smaller angles ($30^\\circ + 45^\\circ$), not an angle of the triangle.',
          hint: 'Write the angles as $2k$, $3k$ and $7k$ and use the angle sum of a triangle.',
          traps: {
            0: {
              type: 'MISREAD',
              why: '$45^\\circ$ is the middle angle, $3k$. The question asks for the largest, $7k$.',
            },
            1: {
              type: 'METHOD',
              why: '$180 \\div 3$ assumes all angles are equal. Use the ratio: $2k + 3k + 7k = 180$.',
            },
            3: {
              type: 'TRAP',
              why: '$75^\\circ$ is the sum of the two smaller angles, which is not an angle of the triangle.',
            },
          },
        },
        {
          id: 'q08',
          difficulty: 'HARD',
          stem: 'In right triangle $ABC$, angle $C$ is the right angle. Segment $CD$ is the altitude from $C$ to hypotenuse $AB$, with $D$ on $AB$. If $AD = 4$ and $DB = 9$, what is the length of $AC$?',
          choices: ['$6$', '$2\\sqrt{13}$', '$3\\sqrt{13}$', '$13$'],
          correct: 1,
          explanation:
            'The altitude to the hypotenuse creates triangles similar to the original. $\\triangle ACD \\sim \\triangle ABC$ (both have a right angle and share angle $A$).\nSo $\\frac{AC}{AB} = \\frac{AD}{AC}$, which gives $AC^2 = AD \\cdot AB = 4 \\cdot 13 = 52$ and $AC = \\sqrt{52} = 2\\sqrt{13}$.\nCheck with the altitude: $CD^2 = AD \\cdot DB = 36$, so $CD = 6$, and $AC^2 = 4^2 + 6^2 = 52$.\n"$6$" is the altitude $CD$. "$3\\sqrt{13}$" is $BC$ ($\\sqrt{9 \\cdot 13}$). "$13$" is the hypotenuse $AB$.',
          hint: 'Look for a smaller triangle that shares angle $A$ with triangle $ABC$ and also has a right angle.',
          traps: {
            0: {
              type: 'TRAP',
              why: '6 is the altitude $CD$, from $CD^2 = 4 \\cdot 9$. $AC$ is the hypotenuse of triangle $ACD$, so it is longer.',
            },
            2: {
              type: 'MISREAD',
              why: '$3\\sqrt{13}$ is $BC = \\sqrt{9 \\cdot 13}$. The question asks for $AC$, next to $AD = 4$.',
            },
            3: {
              type: 'MISREAD',
              why: '13 is the hypotenuse $AB = 4 + 9$. $AC$ is a leg, so it is shorter.',
            },
          },
        },
        {
          id: 'q09',
          difficulty: 'HARD',
          stem: 'In triangle $ABC$, angle $A$ measures $50^\\circ$. The bisectors of angles $B$ and $C$ meet at point $I$ inside the triangle. What is the measure, in degrees, of angle $BIC$?',
          spr: { value: 115, display: '115' },
          explanation:
            'Angles $B$ and $C$ sum to $180^\\circ - 50^\\circ = 130^\\circ$.\nThe bisectors cut each in half, so in triangle $BIC$, angle $IBC$ + angle $ICB = \\frac{130^\\circ}{2} = 65^\\circ$.\nAngle $BIC = 180^\\circ - 65^\\circ = 115^\\circ$.\nNotice you never need $B$ and $C$ separately. A common error is to answer $65$, which is the sum of the two half-angles, not angle $BIC$.',
          hint: 'You cannot find angles $B$ and $C$ individually, but you can find their sum.',
          sprTraps: [
            {
              value: 65,
              type: 'TRAP',
              why: '65 is the sum of the two half-angles at $B$ and $C$. Angle $BIC$ is what remains: $180 - 65$.',
            },
            {
              value: 130,
              type: 'MISREAD',
              why: '130 is the sum of angles $B$ and $C$. The bisectors halve them, and angle $BIC$ is $180$ minus the halves.',
            },
          ],
        },
        {
          id: 'q10',
          difficulty: 'HARD',
          stem: 'In triangle $ABC$, point $D$ is on side $AB$ with $AD = 3$ and $DB = 5$, and point $E$ is on side $AC$ with $AE = 4$. Angle $ADE$ has the same measure as angle $ACB$. What is the length of $AC$?',
          choices: ['$\\frac{15}{4}$', '$\\frac{32}{3}$', '$\\frac{20}{3}$', '$6$'],
          correct: 3,
          explanation:
            'Triangles $ADE$ and $ACB$ share angle $A$, and angle $ADE$ = angle $ACB$, so $\\triangle ADE \\sim \\triangle ACB$ with $A \\leftrightarrow A$, $D \\leftrightarrow C$, $E \\leftrightarrow B$.\nCorresponding sides: $\\frac{AD}{AC} = \\frac{AE}{AB}$. With $AB = 3 + 5 = 8$: $\\frac{3}{AC} = \\frac{4}{8}$, so $AC = 6$.\n"$\\frac{32}{3}$" assumes $DE \\parallel BC$ and uses $\\frac{AD}{AB} = \\frac{AE}{AC}$, but the equal angles are in crossed positions, so $DE$ is not parallel to $BC$. "$\\frac{20}{3}$" and "$\\frac{15}{4}$" pair the wrong sides (for example using $DB$ instead of $AB$).',
          hint: 'Write the similarity carefully: which vertex of triangle $ACB$ matches $D$? The answer is not the parallel-lines setup.',
          traps: {
            0: {
              type: 'METHOD',
              why: '$\\frac{15}{4}$ pairs the wrong sides, using $DB$. With $D$ matching $C$, use $\\frac{AD}{AC} = \\frac{AE}{AB}$.',
            },
            1: {
              type: 'TRAP',
              why: 'This assumes $DE \\parallel BC$. The equal angles are $ADE$ and $ACB$, in crossed positions, so $D$ matches $C$.',
            },
            2: {
              type: 'METHOD',
              why: '$\\frac{20}{3}$ pairs the wrong sides, using $DB$ instead of $AB = 8$. Use $\\frac{AD}{AC} = \\frac{AE}{AB}$.',
            },
          },
        },
      ],
    },
    // ------------------------------------------------------------------ right triangles & trig
    {
      slug: 'right-triangles-trigonometry',
      title: 'Right triangles and trigonometry',
      description:
        'Use the Pythagorean theorem, special right triangles, sine, cosine and tangent, radian measure and the complementary-angle relationship.',
      lesson: {
        title: 'Right triangles and SOH-CAH-TOA',
        summary:
          'Right triangles connect side lengths and angles. The Pythagorean theorem links three sides; trigonometric ratios link an angle to two sides.',
        objectives: [
          'Use the Pythagorean theorem and common Pythagorean triples',
          'Use $45^\\circ$-$45^\\circ$-$90^\\circ$ and $30^\\circ$-$60^\\circ$-$90^\\circ$ side ratios',
          'Define and compute sine, cosine and tangent, and use $\\sin x^\\circ = \\cos(90^\\circ - x^\\circ)$',
          'Convert between degrees and radians',
        ],
        minutes: 13,
        intro:
          'Right-triangle questions are some of the most predictable on the SAT. Once you know a few side patterns and the three trig ratios, you can often answer in seconds by recognizing a triple like $5$-$12$-$13$.',
        testTip:
          'If a trig ratio is given as a fraction, sketch a right triangle with those side lengths, find the third side with the Pythagorean theorem, and read off any other ratio. Watch for questions that use the fact that the two acute angles are complementary.',
        concept: {
          heading: 'Ratios and special triangles',
          paragraphs: [
            'For an acute angle $\\theta$ in a right triangle: $\\sin\\theta = \\frac{\\text{opposite}}{\\text{hypotenuse}}$, $\\cos\\theta = \\frac{\\text{adjacent}}{\\text{hypotenuse}}$, $\\tan\\theta = \\frac{\\text{opposite}}{\\text{adjacent}}$.',
            'The two acute angles add to $90^\\circ$, so the side opposite one is adjacent to the other. That is why $\\sin x^\\circ = \\cos(90 - x)^\\circ$.',
            'To convert, use $180^\\circ = \\pi$ radians: multiply degrees by $\\frac{\\pi}{180}$.',
          ],
          math: 'a^2 + b^2 = c^2 \\qquad \\sin x^\\circ = \\cos(90^\\circ - x^\\circ) \\qquad \\text{radians} = \\text{degrees} \\times \\frac{\\pi}{180}',
          table: {
            headers: ['Triangle', 'Side ratio (short : other leg : hypotenuse)'],
            rows: [
              ['$45^\\circ$-$45^\\circ$-$90^\\circ$', '$1 : 1 : \\sqrt{2}$'],
              ['$30^\\circ$-$60^\\circ$-$90^\\circ$', '$1 : \\sqrt{3} : 2$'],
              ['Triple', '$3 : 4 : 5$'],
              ['Triple', '$5 : 12 : 13$'],
              ['Triple', '$8 : 15 : 17$'],
            ],
          },
          tip: 'In a $30$-$60$-$90$ triangle the shortest side is opposite the $30^\\circ$ angle and is half the hypotenuse.',
        },
        example: {
          title: 'From one ratio to another',
          problem:
            'In right triangle $XYZ$, angle $Z$ is $90^\\circ$ and $\\cos X = \\frac{8}{17}$. Find $\\tan X$.',
          steps: [
            '$\\cos X = \\frac{\\text{adjacent}}{\\text{hypotenuse}}$, so take $XZ = 8$ and $XY = 17$.',
            'Find the opposite side: $YZ = \\sqrt{17^2 - 8^2} = \\sqrt{225} = 15$.',
            '$\\tan X = \\frac{\\text{opposite}}{\\text{adjacent}} = \\frac{15}{8}$.',
          ],
          answer: '$\\tan X = \\frac{15}{8}$',
        },
        reveal: {
          prompt: 'Convert $\\frac{3\\pi}{4}$ radians to degrees.',
          reveal: '$\\frac{3\\pi}{4} \\times \\frac{180}{\\pi} = 135^\\circ$.',
        },
        warning:
          'Opposite and adjacent depend on which angle you are looking from. Label the sides from the angle named in the question, not from the right angle.',
        recap: [
          'SOH-CAH-TOA, always from the named angle.',
          'Know $1:1:\\sqrt{2}$ and $1:\\sqrt{3}:2$, plus triples $3$-$4$-$5$ and $5$-$12$-$13$.',
          'Complementary angles swap sine and cosine.',
          '$\\pi$ radians $= 180^\\circ$.',
        ],
        remember: 'Given one trig ratio, draw the triangle and find the missing side.',
      },
      items: [
        {
          id: 'q01',
          difficulty: 'EASY',
          stem: 'A right triangle has legs of length $9$ and $12$. What is the length of the hypotenuse?',
          spr: { value: 15, display: '15' },
          explanation:
            '$c^2 = 9^2 + 12^2 = 81 + 144 = 225$, so $c = 15$. (This is the $3$-$4$-$5$ triple scaled by $3$.)\nAdding the legs ($21$) or forgetting the square root ($225$) are common slips.',
          hint: 'Use $a^2 + b^2 = c^2$.',
          sprTraps: [
            {
              value: 21,
              type: 'METHOD',
              why: 'Adding the legs does not give the hypotenuse. Use $c^2 = 9^2 + 12^2$.',
            },
            {
              value: 225,
              type: 'CALCULATION',
              why: '225 is $c^2$. Take the square root to get $c$.',
            },
          ],
        },
        {
          id: 'q02',
          difficulty: 'EASY',
          stem: 'In triangle $ABC$, angle $C$ is a right angle, $AC = 5$, $BC = 12$ and $AB = 13$. What is the value of $\\sin A$?',
          choices: ['$\\frac{5}{13}$', '$\\frac{12}{13}$', '$\\frac{5}{12}$', '$\\frac{12}{5}$'],
          correct: 1,
          explanation:
            'From angle $A$, the opposite side is $BC = 12$ and the hypotenuse is $AB = 13$, so $\\sin A = \\frac{12}{13}$.\n"$\\frac{5}{13}$" is $\\cos A$ (adjacent over hypotenuse), which equals $\\sin B$. "$\\frac{12}{5}$" is $\\tan A$. "$\\frac{5}{12}$" is $\\tan B$.',
          hint: 'Which side is across from angle $A$? Sine is opposite over hypotenuse.',
          traps: {
            0: {
              type: 'CONCEPT',
              why: '$\\frac{5}{13}$ is adjacent over hypotenuse from $A$, which is $\\cos A$. Sine uses the opposite side, $BC$.',
            },
            2: {
              type: 'METHOD',
              why: '$\\frac{5}{12}$ is a ratio of two legs, a tangent (it is $\\tan B$). Sine is opposite over hypotenuse.',
            },
            3: {
              type: 'METHOD',
              why: '$\\frac{12}{5}$ is opposite over adjacent, which is $\\tan A$. Sine divides by the hypotenuse.',
            },
          },
        },
        {
          id: 'q03',
          difficulty: 'EASY',
          stem: 'What is the measure of a $150^\\circ$ angle in radians?',
          choices: [
            '$\\frac{5\\pi}{6}$',
            '$\\frac{2\\pi}{3}$',
            '$\\frac{5\\pi}{3}$',
            '$\\frac{3\\pi}{4}$',
          ],
          correct: 0,
          explanation:
            'Multiply by $\\frac{\\pi}{180}$: $150 \\cdot \\frac{\\pi}{180} = \\frac{150\\pi}{180} = \\frac{5\\pi}{6}$.\n"$\\frac{2\\pi}{3}$" is $120^\\circ$. "$\\frac{3\\pi}{4}$" is $135^\\circ$. "$\\frac{5\\pi}{3}$" is $300^\\circ$, which comes from using $\\frac{\\pi}{90}$.',
          hint: '$180^\\circ$ equals $\\pi$ radians.',
          traps: {
            1: {
              type: 'CALCULATION',
              why: '$\\frac{2\\pi}{3}$ equals $120^\\circ$. Simplify $\\frac{150}{180}$ carefully: it is $\\frac{5}{6}$.',
            },
            2: {
              type: 'METHOD',
              why: '$\\frac{5\\pi}{3}$ is $300^\\circ$; it comes from multiplying by $\\frac{\\pi}{90}$. Use $\\frac{\\pi}{180}$.',
            },
            3: {
              type: 'CALCULATION',
              why: '$\\frac{3\\pi}{4}$ equals $135^\\circ$. Multiply 150 by $\\frac{\\pi}{180}$ and simplify.',
            },
          },
        },
        {
          id: 'q04',
          difficulty: 'MEDIUM',
          stem: 'In a right triangle, one angle measures $30^\\circ$ and the hypotenuse has length $14$. What is the length of the side opposite the $60^\\circ$ angle?',
          choices: ['$7$', '$7\\sqrt{2}$', '$7\\sqrt{3}$', '$14\\sqrt{3}$'],
          correct: 2,
          explanation:
            'In a $30^\\circ$-$60^\\circ$-$90^\\circ$ triangle the sides are in the ratio $1 : \\sqrt{3} : 2$. The hypotenuse $14$ corresponds to $2$, so the unit is $7$.\nThe side opposite $30^\\circ$ is $7$ and the side opposite $60^\\circ$ is $7\\sqrt{3}$.\n"$7$" is the side opposite the $30^\\circ$ angle. "$7\\sqrt{2}$" uses the $45$-$45$-$90$ pattern. "$14\\sqrt{3}$" multiplies the hypotenuse by $\\sqrt{3}$ instead of the short side.',
          hint: 'Find the shortest side first; it is half of the hypotenuse.',
          traps: {
            0: {
              type: 'MISREAD',
              why: '7 is the side opposite the $30^\\circ$ angle. The question asks for the side opposite $60^\\circ$.',
            },
            1: {
              type: 'METHOD',
              why: '$7\\sqrt{2}$ uses the $45$-$45$-$90$ pattern. This is a $30$-$60$-$90$ triangle with sides $1 : \\sqrt{3} : 2$.',
            },
            3: {
              type: 'CALCULATION',
              why: 'You multiplied the hypotenuse by $\\sqrt{3}$. Multiply the short side, 7, by $\\sqrt{3}$.',
            },
          },
        },
        {
          id: 'q05',
          difficulty: 'MEDIUM',
          stem: 'In a right triangle, the two acute angles measure $(2k + 10)^\\circ$ and $(3k - 5)^\\circ$. Equivalently, $\\sin(2k + 10)^\\circ = \\cos(3k - 5)^\\circ$. What is the value of $k$?',
          spr: { value: 17, display: '17' },
          explanation:
            'The acute angles of a right triangle are complementary, which is exactly why the sine of one equals the cosine of the other: $(2k + 10) + (3k - 5) = 90$.\n$5k + 5 = 90$, so $k = 17$. The angles are $44^\\circ$ and $46^\\circ$.\nSetting the angles equal instead ($2k + 10 = 3k - 5$) gives $k = 15$, which makes the angles $40^\\circ$ and $40^\\circ$: they would not add to $90^\\circ$.',
          hint: 'When does $\\sin A = \\cos B$ for acute angles $A$ and $B$?',
          sprTraps: [
            {
              value: 15,
              type: 'CONCEPT',
              why: 'Setting the angles equal gives 15, but $\\sin a = \\cos b$ means $a + b = 90$, not $a = b$.',
            },
            {
              value: 35,
              type: 'METHOD',
              why: 'Setting the sum to 180 uses all three angles. The two acute angles alone add to 90.',
            },
          ],
        },
        {
          id: 'q06',
          difficulty: 'MEDIUM',
          stem: 'An isosceles right triangle has a hypotenuse of length $8\\sqrt{2}$. What is the area of the triangle?',
          choices: ['$32$', '$16$', '$64$', '$32\\sqrt{2}$'],
          correct: 0,
          explanation:
            'In a $45^\\circ$-$45^\\circ$-$90^\\circ$ triangle the hypotenuse is $\\sqrt{2}$ times a leg, so each leg is $8$.\nArea $= \\frac{1}{2}(8)(8) = 32$.\n"$64$" forgets the $\\frac{1}{2}$. "$16$" uses legs of length $4\\sqrt{2}$, halving the hypotenuse instead of dividing by $\\sqrt{2}$. "$32\\sqrt{2}$" uses the hypotenuse as one of the legs.',
          hint: 'Find a leg from the $1 : 1 : \\sqrt{2}$ ratio. The legs serve as base and height.',
          traps: {
            1: {
              type: 'METHOD',
              why: 'Halving the hypotenuse gives legs of $4\\sqrt{2}$. In a $45$-$45$-$90$ triangle, divide the hypotenuse by $\\sqrt{2}$.',
            },
            2: {
              type: 'CALCULATION',
              why: '64 is $8 \\cdot 8$ without the $\\frac{1}{2}$. A triangle has half the area of the rectangle.',
            },
            3: {
              type: 'CONCEPT',
              why: '$32\\sqrt{2}$ uses the hypotenuse as a leg. The legs are the two equal sides, each 8.',
            },
          },
        },
        {
          id: 'q07',
          difficulty: 'MEDIUM',
          stem: 'In triangle $PQR$, angle $R$ is a right angle, $\\cos P = 0.6$ and $PR = 9$. What is the length of $QR$?',
          choices: ['$5.4$', '$15$', '$7.2$', '$12$'],
          correct: 3,
          explanation:
            '$\\cos P = \\frac{\\text{adjacent}}{\\text{hypotenuse}} = \\frac{PR}{PQ}$, so $0.6 = \\frac{9}{PQ}$ and $PQ = 15$.\nThen $QR = \\sqrt{15^2 - 9^2} = \\sqrt{144} = 12$ (a $3$-$4$-$5$ triangle scaled by $3$).\n"$15$" is the hypotenuse $PQ$, not $QR$. "$5.4$" multiplies $9 \\cdot 0.6$, treating $PR$ as the hypotenuse. "$7.2$" multiplies $12 \\cdot 0.6$, applying cosine a second time.',
          hint: 'Use cosine to find the hypotenuse first, then the Pythagorean theorem.',
          traps: {
            0: {
              type: 'CONCEPT',
              why: '$9 \\cdot 0.6$ treats $PR$ as the hypotenuse. Cosine is adjacent over hypotenuse, so $PQ = \\frac{9}{0.6}$.',
            },
            1: {
              type: 'MISREAD',
              why: '15 is the hypotenuse $PQ$. The question asks for the leg $QR$.',
            },
            2: {
              type: 'METHOD',
              why: '$12 \\cdot 0.6$ applies cosine a second time. $QR$ comes from the Pythagorean theorem: $\\sqrt{15^2 - 9^2}$.',
            },
          },
        },
        {
          id: 'q08',
          difficulty: 'HARD',
          stem: 'In right triangle $ABC$, angle $C$ is the right angle and $\\sin A = \\frac{2}{3}$. What is the value of $\\tan B$?',
          choices: [
            '$\\frac{2}{\\sqrt{5}}$',
            '$\\frac{\\sqrt{5}}{3}$',
            '$\\frac{\\sqrt{5}}{2}$',
            '$\\frac{3}{2}$',
          ],
          correct: 2,
          explanation:
            '$\\sin A = \\frac{BC}{AB} = \\frac{2}{3}$, so take $BC = 2$ and $AB = 3$. Then $AC = \\sqrt{9 - 4} = \\sqrt{5}$.\nFrom angle $B$, the opposite side is $AC = \\sqrt{5}$ and the adjacent side is $BC = 2$, so $\\tan B = \\frac{\\sqrt{5}}{2}$.\n"$\\frac{2}{\\sqrt{5}}$" is $\\tan A$; it labels the sides from the wrong angle. "$\\frac{\\sqrt{5}}{3}$" is $\\sin B$ (equal to $\\cos A$). "$\\frac{3}{2}$" divides the hypotenuse by a leg, which is not a tangent.',
          hint: 'Draw the triangle with side lengths from $\\sin A$, find the third side, then switch your viewpoint to angle $B$.',
          traps: {
            0: {
              type: 'MISREAD',
              why: '$\\frac{2}{\\sqrt{5}}$ is $\\tan A$: it labels opposite and adjacent from the wrong angle. From $B$, the opposite side is $AC$.',
            },
            1: {
              type: 'METHOD',
              why: '$\\frac{\\sqrt{5}}{3}$ is $\\sin B$, opposite over hypotenuse. Tangent is opposite over adjacent.',
            },
            3: {
              type: 'CONCEPT',
              why: '$\\frac{3}{2}$ divides the hypotenuse by a leg. Tangent is a ratio of the two legs.',
            },
          },
        },
        {
          id: 'q09',
          difficulty: 'HARD',
          stem: 'In triangle $ABC$, $AB = AC = 10$ and $BC = 12$. What is the value of $\\sin A$?',
          spr: { value: 0.96, tolerance: 0.001, display: '24/25' },
          explanation:
            'Angle $A$ is not in a right triangle, so use area two ways.\nThe altitude from $A$ to $BC$ bisects $BC$ (the triangle is isosceles), making two right triangles with legs $6$ and $h$ and hypotenuse $10$: $h = 8$. Area $= \\frac{1}{2}(12)(8) = 48$.\nAlso, area $= \\frac{1}{2} \\cdot AB \\cdot AC \\cdot \\sin A = \\frac{1}{2}(10)(10)\\sin A = 50\\sin A$.\nSo $50\\sin A = 48$ and $\\sin A = \\frac{24}{25} = 0.96$.\nA tempting wrong answer is $0.6$: that is $\\sin$ of half of angle $A$ ($\\frac{6}{10}$), and $\\sin A$ is not twice that either.',
          hint: 'Find the area of the triangle using the altitude to $BC$, then compare it with $\\frac{1}{2}ab\\sin C$ using the two sides that meet at $A$.',
          sprTraps: [
            {
              value: 0.6,
              type: 'TRAP',
              why: '0.6 is $\\frac{6}{10}$, the sine of half of angle $A$. Angle $A$ is not in a right triangle; use the area two ways.',
            },
            {
              value: 0.8,
              type: 'METHOD',
              why: '$\\frac{8}{10}$ is $\\sin B$ in the right triangle formed by the altitude. You need the sine of angle $A$.',
            },
            {
              value: 1.2,
              type: 'CONCEPT',
              why: 'Doubling $\\frac{6}{10}$ gives 1.2, but a sine is never more than 1. Sine does not double when the angle doubles.',
            },
          ],
        },
        {
          id: 'q10',
          difficulty: 'HARD',
          stem: 'In triangle $ABC$, angle $B$ measures $45^\\circ$ and angle $C$ measures $30^\\circ$. The altitude from $A$ meets side $BC$ at point $D$, and $AD = 6$. What is the length of $BC$?',
          choices: ['$6 + 2\\sqrt{3}$', '$6 + 6\\sqrt{3}$', '$12 + 6\\sqrt{2}$', '$12\\sqrt{3}$'],
          correct: 1,
          explanation:
            'The altitude splits the triangle into two right triangles.\nTriangle $ABD$ is $45^\\circ$-$45^\\circ$-$90^\\circ$, so $BD = AD = 6$.\nTriangle $ACD$ is $30^\\circ$-$60^\\circ$-$90^\\circ$ with $AD = 6$ opposite the $30^\\circ$ angle, so $CD = 6\\sqrt{3}$.\n$BC = BD + CD = 6 + 6\\sqrt{3}$.\n"$6 + 2\\sqrt{3}$" divides by $\\sqrt{3}$ instead of multiplying, which would put the longer leg opposite the smaller angle. "$12 + 6\\sqrt{2}$" adds the two hypotenuses $AC = 12$ and $AB = 6\\sqrt{2}$. "$12\\sqrt{3}$" doubles the $30$-$60$-$90$ leg.',
          hint: 'Drop the altitude and solve each of the two special right triangles separately.',
          traps: {
            0: {
              type: 'CALCULATION',
              why: 'You divided by $\\sqrt{3}$ instead of multiplying. The leg opposite $60^\\circ$ is the longer one: $6\\sqrt{3}$.',
            },
            2: {
              type: 'MISREAD',
              why: '$12 + 6\\sqrt{2}$ adds the hypotenuses $AC$ and $AB$. $BC$ is made of the legs $BD$ and $CD$.',
            },
            3: {
              type: 'METHOD',
              why: '$12\\sqrt{3}$ doubles $CD$. The two pieces differ: $BD = 6$ and $CD = 6\\sqrt{3}$.',
            },
          },
        },
      ],
    },
    // ------------------------------------------------------------------ circles
    {
      slug: 'circles',
      title: 'Circles',
      description:
        'Arc length, sector area, central and inscribed angles, tangents, and the equation of a circle in the coordinate plane, including completing the square.',
      lesson: {
        title: 'Circles: parts, proportions and equations',
        summary:
          'Arcs and sectors are fractions of the whole circle, inscribed angles are half of central angles, and the equation of a circle is the Pythagorean theorem in disguise.',
        objectives: [
          'Find arc length and sector area as a fraction of the full circle',
          'Relate central and inscribed angles',
          'Read center and radius from $(x - h)^2 + (y - k)^2 = r^2$',
          'Complete the square to put a circle equation in standard form',
        ],
        minutes: 14,
        intro:
          'Circle questions on the SAT come in two flavors: geometry (arcs, sectors, angles) and coordinate algebra (equations). Both rely on one idea: a part of a circle is proportional to its central angle.',
        testTip:
          'For arc and sector questions, set up one proportion: $\\frac{\\text{central angle}}{360^\\circ} = \\frac{\\text{arc length}}{2\\pi r} = \\frac{\\text{sector area}}{\\pi r^2}$. For equations with $x^2 + y^2 + \\dots$, complete the square twice.',
        concept: {
          heading: 'The key relationships',
          paragraphs: [
            'Arc length and sector area are the same fraction of the circumference and the area as the central angle is of $360^\\circ$. In radians, arc length is $s = r\\theta$ and sector area is $\\frac{1}{2}r^2\\theta$.',
            'An inscribed angle (vertex on the circle) is half the central angle that intercepts the same arc. A tangent line is perpendicular to the radius at the point of tangency.',
            'The circle with center $(h, k)$ and radius $r$ is $(x - h)^2 + (y - k)^2 = r^2$. If the equation is expanded, complete the square in $x$ and in $y$.',
          ],
          math: 's = \\frac{\\theta}{360^\\circ}\\cdot 2\\pi r \\qquad A_{\\text{sector}} = \\frac{\\theta}{360^\\circ}\\cdot \\pi r^2 \\qquad (x - h)^2 + (y - k)^2 = r^2',
          table: {
            headers: ['Quantity', 'Degrees', 'Radians'],
            rows: [
              ['Arc length', '$\\frac{\\theta}{360}\\cdot 2\\pi r$', '$r\\theta$'],
              ['Sector area', '$\\frac{\\theta}{360}\\cdot \\pi r^2$', '$\\frac{1}{2}r^2\\theta$'],
              ['Inscribed angle', 'half of the central angle', 'half of the central angle'],
            ],
          },
          tip: 'Completing the square: add $\\left(\\frac{b}{2}\\right)^2$ for each variable to **both** sides of the equation.',
        },
        example: {
          title: 'Center and radius from an expanded equation',
          problem: 'Find the center and radius of $x^2 + y^2 + 6x - 10y = 2$.',
          steps: [
            'Group: $(x^2 + 6x) + (y^2 - 10y) = 2$.',
            'Complete the squares: add $9$ and $25$ to both sides: $(x^2 + 6x + 9) + (y^2 - 10y + 25) = 36$.',
            'Factor: $(x + 3)^2 + (y - 5)^2 = 36$.',
          ],
          answer: 'Center $(-3, 5)$, radius $6$',
        },
        reveal: {
          prompt:
            'A circle has radius $10$. What is the length of an arc with central angle $72^\\circ$?',
          reveal: '$\\frac{72}{360} \\cdot 20\\pi = \\frac{1}{5} \\cdot 20\\pi = 4\\pi$.',
        },
        warning:
          'In $(x - h)^2 + (y - k)^2 = r^2$, the right side is $r^2$, not $r$. Also, $(x + 3)^2$ means $h = -3$.',
        recap: [
          'Arcs and sectors: fraction of the circle = central angle over $360^\\circ$.',
          'Inscribed angle = half the central angle on the same arc.',
          'Tangent is perpendicular to the radius at the point of contact.',
          'Complete the square to find center and radius.',
        ],
        remember: 'Every circle part is a fraction of the whole: find the fraction first.',
      },
      items: [
        {
          id: 'q01',
          difficulty: 'EASY',
          stem: 'In the $xy$-plane, a circle has equation $(x - 3)^2 + (y + 2)^2 = 49$. What are the center and radius of the circle?',
          choices: [
            'Center $(3, -2)$, radius $7$',
            'Center $(-3, 2)$, radius $7$',
            'Center $(3, -2)$, radius $49$',
            'Center $(-3, 2)$, radius $49$',
          ],
          correct: 0,
          explanation:
            'Compare with $(x - h)^2 + (y - k)^2 = r^2$. Here $h = 3$, and $y + 2 = y - (-2)$, so $k = -2$. Also $r^2 = 49$, so $r = 7$.\n"Center $(-3, 2)$, radius $7$" reverses the signs of the coordinates. Both choices with radius $49$ forget that the right side is $r^2$.',
          hint: 'Rewrite $y + 2$ as $y - (\\text{something})$, and remember the right side is the radius squared.',
          traps: {
            1: {
              type: 'CONCEPT',
              why: 'The form is $(x - h)^2 + (y - k)^2$, so $x - 3$ means $h = 3$ and $y + 2$ means $k = -2$.',
            },
            2: {
              type: 'CALCULATION',
              why: 'The center is right, but 49 is $r^2$. Take the square root: $r = 7$.',
            },
            3: {
              type: 'CONCEPT',
              why: 'This flips both center signs and uses $r^2$ as the radius. Read $h$ and $k$ with opposite signs, then take $\\sqrt{49}$.',
            },
          },
        },
        {
          id: 'q02',
          difficulty: 'EASY',
          stem: 'A circle has radius $9$. An arc of the circle has a central angle of $60^\\circ$. The length of the arc is $k\\pi$. What is the value of $k$?',
          spr: { value: 3, display: '3' },
          explanation:
            'Arc length $= \\frac{60}{360} \\cdot 2\\pi(9) = \\frac{1}{6} \\cdot 18\\pi = 3\\pi$, so $k = 3$.\nUsing the area instead ($\\frac{1}{6} \\cdot 81\\pi$) gives $13.5$, which is the sector area, not the arc length.',
          hint: 'What fraction of the full circle is $60^\\circ$? Take that fraction of the circumference.',
          sprTraps: [
            {
              value: 13.5,
              type: 'METHOD',
              why: '$\\frac{1}{6} \\cdot 81\\pi$ is the sector area. Arc length uses the circumference, $2\\pi r$.',
            },
            {
              value: 18,
              type: 'CONCEPT',
              why: '$18\\pi$ is the whole circumference. A $60^\\circ$ arc is $\\frac{60}{360} = \\frac{1}{6}$ of it.',
            },
          ],
        },
        {
          id: 'q03',
          difficulty: 'EASY',
          stem: 'Points $A$, $B$ and $C$ lie on a circle. Inscribed angle $ABC$ intercepts arc $AC$, which measures $80^\\circ$. What is the measure of angle $ABC$?',
          choices: ['$20^\\circ$', '$40^\\circ$', '$80^\\circ$', '$160^\\circ$'],
          correct: 1,
          explanation:
            'An inscribed angle measures half of its intercepted arc: $\\frac{80^\\circ}{2} = 40^\\circ$.\n"$80^\\circ$" is the measure of a central angle intercepting the arc. "$160^\\circ$" doubles instead of halving. "$20^\\circ$" halves twice.',
          hint: 'The vertex of angle $ABC$ is on the circle, not at the center.',
          traps: {
            0: {
              type: 'CALCULATION',
              why: '$20^\\circ$ halves twice. An inscribed angle is half its arc, once: $\\frac{80}{2}$.',
            },
            2: {
              type: 'TRAP',
              why: '$80^\\circ$ is the central angle for this arc. An inscribed angle is half of that.',
            },
            3: {
              type: 'CONCEPT',
              why: '$160^\\circ$ doubles the arc. The inscribed angle is half the arc, not twice it.',
            },
          },
        },
        {
          id: 'q04',
          difficulty: 'MEDIUM',
          stem: 'A sector of a circle with radius $6$ has a central angle of $\\frac{2\\pi}{3}$ radians. What is the area of the sector?',
          choices: ['$4\\pi$', '$6\\pi$', '$12\\pi$', '$24\\pi$'],
          correct: 2,
          explanation:
            'Sector area $= \\frac{1}{2}r^2\\theta = \\frac{1}{2}(36)\\left(\\frac{2\\pi}{3}\\right) = 12\\pi$.\nOr: $\\frac{2\\pi}{3}$ is one third of the full $2\\pi$, and $\\frac{1}{3}(36\\pi) = 12\\pi$.\n"$4\\pi$" is the arc length ($r\\theta$). "$24\\pi$" forgets the $\\frac{1}{2}$. "$6\\pi$" takes one sixth of the circle, as if the angle were $60^\\circ$.',
          hint: 'What fraction of a full turn ($2\\pi$ radians) is $\\frac{2\\pi}{3}$?',
          traps: {
            0: {
              type: 'METHOD',
              why: '$4\\pi$ is the arc length, $r\\theta$. Sector area is $\\frac{1}{2}r^2\\theta$.',
            },
            1: {
              type: 'CALCULATION',
              why: '$6\\pi$ takes one sixth of the circle. $\\frac{2\\pi}{3}$ is one third of $2\\pi$.',
            },
            3: { type: 'CALCULATION', why: '$24\\pi$ is $r^2\\theta$ without the $\\frac{1}{2}$.' },
          },
        },
        {
          id: 'q05',
          difficulty: 'MEDIUM',
          stem: 'In the $xy$-plane, the graph of $x^2 + y^2 - 8x + 6y = 11$ is a circle. What is the radius of the circle?',
          spr: { value: 6, display: '6' },
          explanation:
            'Complete the square: $(x^2 - 8x + 16) + (y^2 + 6y + 9) = 11 + 16 + 9$.\nSo $(x - 4)^2 + (y + 3)^2 = 36$, and the radius is $6$.\nCommon errors: answering $\\sqrt{11}$ (ignoring the added constants) or $36$ (forgetting the square root).',
          hint: 'Complete the square in $x$ and in $y$, adding the same amounts to the right side.',
          sprTraps: [
            {
              value: Math.sqrt(11),
              type: 'METHOD',
              why: '$\\sqrt{11}$ ignores the 16 and 9 added to complete the squares. Add them to the right side too: $11 + 16 + 9$.',
            },
            {
              value: 36,
              type: 'MISREAD',
              why: '36 is $r^2$. Take the square root to get the radius.',
            },
          ],
        },
        {
          id: 'q06',
          difficulty: 'MEDIUM',
          stem: 'In the $xy$-plane, a circle has center $(2, -1)$ and passes through the point $(5, 3)$. Which is an equation of the circle?',
          choices: [
            '$(x + 2)^2 + (y - 1)^2 = 25$',
            '$(x - 2)^2 + (y + 1)^2 = 5$',
            '$(x - 5)^2 + (y - 3)^2 = 25$',
            '$(x - 2)^2 + (y + 1)^2 = 25$',
          ],
          correct: 3,
          explanation:
            'The radius is the distance from the center to the point: $\\sqrt{(5 - 2)^2 + (3 - (-1))^2} = \\sqrt{9 + 16} = 5$, so $r^2 = 25$.\nWith center $(2, -1)$: $(x - 2)^2 + (y + 1)^2 = 25$.\n"$(x - 2)^2 + (y + 1)^2 = 5$" uses $r$ instead of $r^2$. "$(x + 2)^2 + (y - 1)^2 = 25$" has the center at $(-2, 1)$. "$(x - 5)^2 + (y - 3)^2 = 25$" centers the circle at the point on the circle.',
          hint: 'Use the distance formula to find the radius, then square it.',
          traps: {
            0: {
              type: 'CALCULATION',
              why: 'The signs are reversed: this circle has center $(-2, 1)$. Center $(2, -1)$ gives $(x - 2)$ and $(y + 1)$.',
            },
            1: {
              type: 'CONCEPT',
              why: 'The right side is $r^2$, not $r$. With $r = 5$ it must be 25.',
            },
            2: {
              type: 'MISREAD',
              why: 'This centers the circle at $(5, 3)$, the point on the circle. The center is $(2, -1)$.',
            },
          },
        },
        {
          id: 'q07',
          difficulty: 'MEDIUM',
          stem: 'An arc of a circle has length $10\\pi$ and a central angle of $150^\\circ$. What is the radius of the circle?',
          choices: ['$6$', '$12$', '$24$', '$\\frac{25}{3}$'],
          correct: 1,
          explanation:
            '$\\frac{150}{360} \\cdot 2\\pi r = 10\\pi$, so $\\frac{5}{12} \\cdot 2r = 10$, $\\frac{5r}{6} = 10$ and $r = 12$.\n"$24$" is the diameter. "$6$" halves the radius. "$\\frac{25}{3}$" multiplies by $\\frac{5}{6}$ instead of dividing.',
          hint: 'Set the fraction of the circumference equal to $10\\pi$ and solve for $r$.',
          traps: {
            0: {
              type: 'CALCULATION',
              why: 'With $r = 6$ the arc would be $\\frac{5}{12} \\cdot 12\\pi = 5\\pi$, half of what is given. Solve $\\frac{5r}{6} = 10$.',
            },
            2: { type: 'MISREAD', why: '24 is the diameter. The question asks for the radius.' },
            3: {
              type: 'CALCULATION',
              why: '$\\frac{25}{3}$ multiplies 10 by $\\frac{5}{6}$. To solve $\\frac{5r}{6} = 10$, multiply by $\\frac{6}{5}$.',
            },
          },
        },
        {
          id: 'q08',
          difficulty: 'HARD',
          stem: 'In the $xy$-plane, the graph of $x^2 + y^2 + 10x - 4y + c = 0$, where $c$ is a constant, is a circle with radius $4$. What is the value of $c$?',
          spr: { value: 13, display: '13' },
          explanation:
            'Complete the squares: $(x^2 + 10x + 25) + (y^2 - 4y + 4) = -c + 25 + 4$.\nSo $(x + 5)^2 + (y - 2)^2 = 29 - c$.\nThe radius is $4$, so $29 - c = 16$ and $c = 13$.\nA common mistake is to set $29 - c = 4$ (forgetting to square the radius), which gives $25$.',
          hint: 'Complete the square with $c$ still in the equation; the right side must equal $r^2$.',
          sprTraps: [
            {
              value: 25,
              type: 'CALCULATION',
              why: 'You set $29 - c = 4$, forgetting to square the radius. The right side equals $r^2 = 16$.',
            },
            {
              value: -13,
              type: 'CALCULATION',
              why: 'A sign slip moving $c$: completing the square gives $29 - c$ on the right, not $29 + c$.',
            },
          ],
        },
        {
          id: 'q09',
          difficulty: 'HARD',
          stem: 'In the $xy$-plane, the circle $(x - 1)^2 + (y - 2)^2 = 25$ passes through the point $(4, 6)$. What is the slope of the line tangent to the circle at $(4, 6)$?',
          choices: ['$\\frac{4}{3}$', '$\\frac{3}{4}$', '$-\\frac{4}{3}$', '$-\\frac{3}{4}$'],
          correct: 3,
          explanation:
            'The center is $(1, 2)$. The radius to $(4, 6)$ has slope $\\frac{6 - 2}{4 - 1} = \\frac{4}{3}$.\nA tangent is perpendicular to the radius at the point of tangency, so its slope is the negative reciprocal: $-\\frac{3}{4}$.\n"$\\frac{4}{3}$" is the slope of the radius itself. "$-\\frac{4}{3}$" changes the sign but does not take the reciprocal. "$\\frac{3}{4}$" takes the reciprocal but keeps the sign.',
          hint: 'Find the slope of the radius to that point. How is a tangent line related to that radius?',
          traps: {
            0: {
              type: 'CONCEPT',
              why: '$\\frac{4}{3}$ is the slope of the radius. A tangent is perpendicular to the radius.',
            },
            1: {
              type: 'CALCULATION',
              why: 'You took the reciprocal but kept the sign. Perpendicular slopes have opposite signs.',
            },
            2: {
              type: 'CALCULATION',
              why: 'You changed the sign but did not take the reciprocal. The negative reciprocal of $\\frac{4}{3}$ is $-\\frac{3}{4}$.',
            },
          },
        },
        {
          id: 'q10',
          difficulty: 'HARD',
          stem: 'Points $A$ and $B$ lie on a circle with center $O$ and radius $6$, and angle $AOB$ measures $120^\\circ$. What is the area of the region bounded by chord $AB$ and the minor arc $AB$?',
          choices: [
            '$12\\pi - 18\\sqrt{3}$',
            '$24\\pi - 9\\sqrt{3}$',
            '$12\\pi - 9\\sqrt{3}$',
            '$6\\pi - 9\\sqrt{3}$',
          ],
          correct: 2,
          explanation:
            'Region = sector $AOB$ minus triangle $AOB$.\nSector: $\\frac{120}{360} \\cdot \\pi(6)^2 = 12\\pi$.\nTriangle: the altitude from $O$ to $AB$ bisects the $120^\\circ$ angle into two $30$-$60$-$90$ triangles with hypotenuse $6$, so the altitude is $3$ and half the chord is $3\\sqrt{3}$. Area $= \\frac{1}{2}(6\\sqrt{3})(3) = 9\\sqrt{3}$.\nRegion: $12\\pi - 9\\sqrt{3}$.\n"$12\\pi - 18\\sqrt{3}$" forgets the $\\frac{1}{2}$ in the triangle\'s area. "$24\\pi - 9\\sqrt{3}$" uses two thirds of the circle (the major sector). "$6\\pi - 9\\sqrt{3}$" takes one sixth of the circle, as if the angle were $60^\\circ$.',
          hint: 'Find the sector area, then subtract the area of the isosceles triangle $AOB$. Splitting that triangle with an altitude creates special right triangles.',
          traps: {
            0: {
              type: 'CALCULATION',
              why: '$18\\sqrt{3}$ forgets the $\\frac{1}{2}$ in the triangle area: $\\frac{1}{2}(6\\sqrt{3})(3) = 9\\sqrt{3}$.',
            },
            1: {
              type: 'MISREAD',
              why: '$24\\pi$ is the major sector, two thirds of the circle. The region uses the minor arc, the $120^\\circ$ sector.',
            },
            3: {
              type: 'CALCULATION',
              why: '$6\\pi$ takes one sixth of the circle, as if the angle were $60^\\circ$. $120^\\circ$ is one third.',
            },
          },
        },
      ],
    },
  ],
};
