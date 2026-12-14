# SAT question figures

Figures are hand-written SVG files in `public/figures/sat/<domain slug>/`, referenced from an item as
`figure: { file: 'circles-q114.svg', alt: '…' }`. The seed attaches each one to its question as a
STEM image (`/figures/sat/<domain>/<file>`), and the question's format becomes `DIAGRAM`.
`npx tsx prisma/seed/sat/validate.ts` checks that every figure exists, is safe, and is used.

## Rules

- **File name:** `<skill-slug>-<item id>.svg`, kebab-case, e.g. `circles-q114.svg`. One figure per item.
- **Self-contained SVG only:** start with `<svg xmlns="http://www.w3.org/2000/svg" viewBox="…">`.
  No `<script>`, no `on…=` handlers, no `<image>`, no `<foreignObject>`, no external `href`. Keep it under 60 KB.
- **Size:** `viewBox="0 0 480 H"` with H from 200 to 360. Do not set `width`/`height` attributes
  (the app scales the figure to fit, up to 288 px tall).
- **Background:** first element `<rect width="100%" height="100%" fill="#ffffff"/>`, so the figure reads on dark mode too.
- **Colors:** ink `#111827` for lines and text, grid `#e2e8f0`, cyan `#0e7490` for the main line, curve or bar,
  amber `#d97706` for a second series or a highlighted part, and `#94a3b8` for helpers (dashed lines, tick marks).
  Never rely on color alone: label series directly or use a dashed line too.
- **Text:** `font-family="Inter, Arial, sans-serif"`, 14 px for labels and 12 px for ticks, fill `#111827`.
  Write math as plain text with Unicode (x², √3, π, θ, °, ≤). Use italics (`font-style="italic"`) for variables.
- **Strokes:** 2 px for shapes and curves, 1 px for axes, 1 px `#e2e8f0` for grid lines. Use `stroke-linecap="round"`.
- **Geometry:** label every vertex, length and angle the question uses. Mark right angles with a small square.
  When the drawing is not exact, add "Note: Figure not drawn to scale." at the bottom left in 12 px `#475569`.
- **Graphs:** draw both axes with arrowheads or end ticks, put tick labels at round numbers, name the axes
  (with units for data). Mark points the question relies on with a 4 px dot and a label.
- **Data charts:** a title above the chart in 14 px bold, labeled axes with units, a legend when there are two series.
  Bars start at zero unless the axis shows a clear break.
- **Accuracy:** the figure must agree with the question exactly. Compute coordinates from the numbers
  in the question; do not eyeball them. A graph that the student must read values from must be drawn to scale.
- **Alt text** (20–300 characters): everything a student needs from the figure, in words, e.g.
  "Triangle ABC with a right angle at C. AC is 6, BC is 8, and point D is on AB."

## Example

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 300" font-family="Inter, Arial, sans-serif">
  <rect width="100%" height="100%" fill="#ffffff"/>
  <polygon points="80,250 400,250 80,60" fill="none" stroke="#111827" stroke-width="2" stroke-linejoin="round"/>
  <polyline points="80,232 98,232 98,250" fill="none" stroke="#111827" stroke-width="1"/>
  <text x="66" y="268" font-size="14" fill="#111827">C</text>
  <text x="406" y="268" font-size="14" fill="#111827">B</text>
  <text x="66" y="56" font-size="14" fill="#111827">A</text>
  <text x="232" y="272" font-size="14" fill="#111827">8</text>
  <text x="58" y="160" font-size="14" fill="#111827">6</text>
  <text x="20" y="292" font-size="12" fill="#475569">Note: Figure not drawn to scale.</text>
</svg>
```
