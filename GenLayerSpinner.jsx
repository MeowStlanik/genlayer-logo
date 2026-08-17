/* GenLayerSpinner — drop-in React component, no dependencies, no CSS import.
   <GenLayerSpinner />                       24 px, light surfaces
   <GenLayerSpinner size={32} theme="dark" /> dark surfaces
   <GenLayerSpinner size={20} cycle="1.4s" /> custom loop length
   Colours can also be overridden: accent="#110FFF" primary="#070707"        */

import React from "react";

const CSS = `/* GenLayer Portal spinner — CSS variant (for inlined SVG markup).
   Theming: override the custom properties below.  */
.gls{
  --gls-primary:#070707;   /* resolved mark */
  --gls-accent:#110FFF;    /* processing state */
  --gls-cycle:1.6s;
}
.gls--dark{ --gls-primary:#F5F5F5 }
.gls__part{
  fill:var(--gls-primary);
  animation-duration:var(--gls-cycle);
  animation-iteration-count:infinite;
}
.gls__part--1{ animation-name:gls-p1 }
.gls__part--2{ animation-name:gls-p2 }
.gls__part--3{ animation-name:gls-p3 }

@keyframes gls-p1{
  0%,10%{ d:path("M22.07 5.23L13.04 24L4 42.78L12.85 39.28L21.69 35.79L15.33 32.61L22.07 18.45Z"); fill:var(--gls-primary); animation-timing-function:cubic-bezier(.6,0,.25,1) }
  34%,56%{ d:path("M10 10L10 24L10 38L38 38L38 32.5L15.5 32.5L15.5 10Z"); fill:var(--gls-accent) }
  56%{ animation-timing-function:cubic-bezier(.25,0,.15,1) }
  90%,100%{ d:path("M22.07 5.23L13.04 24L4 42.78L12.85 39.28L21.69 35.79L15.33 32.61L22.07 18.45Z"); fill:var(--gls-primary) }
}
@keyframes gls-p2{
  0%,10%{ d:path("M25.92 5.23L34.96 24L44 42.78L35.16 39.28L26.31 35.79L32.67 32.61L25.92 18.45Z"); fill:var(--gls-primary); animation-timing-function:cubic-bezier(.6,0,.25,1) }
  34%,56%{ d:path("M38 10L38 24L38 38L32.5 38L32.5 15.5L10 15.5L10 10Z"); fill:var(--gls-accent) }
  56%{ animation-timing-function:cubic-bezier(.25,0,.15,1) }
  90%,100%{ d:path("M25.92 5.23L34.96 24L44 42.78L35.16 39.28L26.31 35.79L32.67 32.61L25.92 18.45Z"); fill:var(--gls-primary) }
}
@keyframes gls-p3{
  0%,10%{ d:path("M23.89 23.13L20.15 30.96L23.89 32.85L27.84 30.96Z"); animation-timing-function:cubic-bezier(.6,0,.25,1) }
  34%,56%{ d:path("M23.89 19.13L20.15 26.96L23.89 28.85L27.84 26.96Z") }
  56%{ animation-timing-function:cubic-bezier(.25,0,.15,1) }
  90%,100%{ d:path("M23.89 23.13L20.15 30.96L23.89 32.85L27.84 30.96Z") }
}
@keyframes gls-spin{
  0%,34%{ transform:rotate(0deg); animation-timing-function:cubic-bezier(.42,.04,.34,1) }
  56%,100%{ transform:rotate(360deg) }
}
@keyframes gls-rest{ 0%,100%{ opacity:.6 } 50%{ opacity:1 } }

/* the turn only runs where the path morph is supported, so the mark
   is never seen spinning on its own */
@supports (d: path("M0 0Z")){
  .gls__field{
    transform-box:view-box; transform-origin:24px 24px;
    animation:gls-spin var(--gls-cycle) infinite;
  }
}
@media (prefers-reduced-motion: reduce){
  .gls__field{ animation:none }
  .gls__part{ animation:none; fill:var(--gls-primary) }
  .gls{ animation:gls-rest 2.6s ease-in-out infinite }
}
`;

let injected = false;
function useStyles() {
  React.useEffect(() => {
    if (injected || typeof document === "undefined") return;
    const el = document.createElement("style");
    el.id = "genlayer-spinner-styles";
    el.textContent = CSS;
    document.head.appendChild(el);
    injected = true;
  }, []);
}

export default function GenLayerSpinner({
  size = 24,
  theme = "light",
  cycle,
  primary,
  accent,
  label = "Loading",
  className = "",
  style,
  ...rest
}) {
  useStyles();
  const vars = {};
  if (cycle) vars["--gls-cycle"] = cycle;
  if (primary) vars["--gls-primary"] = primary;
  if (accent) vars["--gls-accent"] = accent;

  return (
    <svg
      className={["gls", theme === "dark" ? "gls--dark" : "", className].filter(Boolean).join(" ")}
      viewBox="0 0 48 48"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      style={{ ...vars, ...style }}
      {...rest}
    >
      <g className="gls__field">
        <path className="gls__part gls__part--1" d="M22.07 5.23L13.04 24L4 42.78L12.85 39.28L21.69 35.79L15.33 32.61L22.07 18.45Z" />
        <path className="gls__part gls__part--2" d="M25.92 5.23L34.96 24L44 42.78L35.16 39.28L26.31 35.79L32.67 32.61L25.92 18.45Z" />
        <path className="gls__part gls__part--3" d="M23.89 23.13L20.15 30.96L23.89 32.85L27.84 30.96Z" />
      </g>
    </svg>
  );
}
