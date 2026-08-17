# GenLayer Portal spinner

The GenLayer mark holds, folds into a compact processing block with clipped
corners, performs exactly one turn, then unfolds back into the mark. The three
paths of the mark are the same three paths that form the block — they morph into
it, they are never cross-faded, and the mark itself is never seen spinning. The
inner element of the mark keeps its original shape inside the block.

Loop: 1.6 s — hold 0-10%, fold 10-34% (~385 ms), one 360 turn 34-56% (~350 ms),
unfold 56-90% (~545 ms), hold 90-100%. Colours: mark #070707 on light surfaces /
#F5F5F5 on dark; processing state Kinetic Cobalt #110FFF. Transparent background,
no JavaScript, no external assets, readable from 20 px up.

## What to use

| File | Use it for |
| --- | --- |
| `GenLayerSpinner.jsx` | React. Drop-in component, no dependencies, styles self-inject. |
| `genlayer-spinner.css` + `genlayer-spinner-inline.html` | Any framework. Load the CSS once, inline the markup. Themeable via CSS variables. |
| `standalone/genlayer-spinner.svg.txt` / `-dark.svg.txt` | `<img>`, CSS `background-image`, anywhere a file is needed. Complete animated SVGs (SMIL inside the file, no CSS, no JS) — **rename to `.svg`**; they ship as `.txt` only because the packaging pipeline strips animation out of `.svg` files. |
| `demo.html` | Review only — light/dark, 20/24/32/48/64 px, and the `<img>` variants side by side. |

### React

```jsx
import GenLayerSpinner from "./GenLayerSpinner";

<GenLayerSpinner />                          // 24 px, light surfaces
<GenLayerSpinner size={32} theme="dark" />   // dark panels
<GenLayerSpinner size={20} cycle="1.4s" />   // faster loop
```

Props: `size` (number, default 24), `theme` ("light" | "dark"), `cycle`,
`primary`, `accent`, `label` (aria-label, default "Loading"), plus any
`svg` props.

### CSS + inline SVG

```html
<link rel="stylesheet" href="genlayer-spinner.css">
<!-- markup from genlayer-spinner-inline.html; add class gls--dark on dark surfaces -->
```

```css
.gls{ --gls-primary:#070707; --gls-accent:#110FFF; --gls-cycle:1.6s }
```

### As an image

```html
<!-- after renaming standalone/genlayer-spinner.svg.txt to .svg -->
<img src="genlayer-spinner.svg" width="24" height="24" alt="">
```

## Accessibility and performance

- The CSS variant honours `prefers-reduced-motion: reduce`: morph and turn stop,
  the resolved mark stays with a slow opacity pulse.
- Path morph and one transform only — no filters, blurs, gradients or JS.
- In the CSS variant the turn is gated behind `@supports (d: path())`, so a
  browser without path morphing shows the static mark rather than a spinning logo.
