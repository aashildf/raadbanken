import { R, createDunSeedElement, getSeedLayer } from "@/lib/seedDun";

// Vindkast: min egen oppskrift, nå den ENESTE frø-bevegelsen i siten
// (erstatter den tidligere vifteformede rbSeedBurst, som er fjernet).
// Nøyaktig de 7 nøkkelbildene, easing:"linear", ingen CSS-transition/
// -animation på frø-elementet (all bevegelse kommer fra denne
// el.animate()-kallet). D og T brukes bare her, som standardverdier —
// D=0.75 gir 260–620 * 0.75 = 195–465px total reiselengde, T=0.7 gir
// 5200–7200 * 0.7 = 3640–5040ms (3,6–5s) varighet. Ingen gravity/fall-ledd
// noe sted — hele bevegelsen er vindretning + svai, aldri nedover av seg selv.
const D = 0.75;
const T = 0.7;

function vindkast(el: HTMLElement, x: number, y: number, w: number, h: number, wind: { x: number; y: number }) {
  let wx = wind.x,
    wy = wind.y;
  if (Math.hypot(wx, wy) < 0.25) {
    wx = 1;
    wy = -0.2;
  } // standard: mot høyre, litt opp
  const L = Math.hypot(wx, wy);
  wx /= L;
  wy /= L;

  const d = R(260, 620) * D; // total avstand
  const spread = R(-70, 70); // sideveis spredning
  const nx = -wy,
    ny = wx; // normal på vindretningen
  const sw = R(-14, 14); // liten svai
  const rr = R(0.7, 1.3); // rotasjonsvariasjon

  const base = (fx: number, fy: number) => "translate(" + (x + fx - w / 2) + "px," + (y + fy - h / 2) + "px)";

  // [andel av veien, spredning, svai, rotasjon, opacity, tidspunkt]
  const P = (f: number, sp: number, s2: number, rot: number, op: number, off: number): Keyframe => {
    const fx = wx * d * f + nx * spread * sp + nx * s2;
    const fy = wy * d * f + ny * spread * sp + ny * s2;
    return { transform: base(fx, fy) + " rotate(" + rot * rr + "deg)", opacity: op, offset: off };
  };

  const frames: Keyframe[] = [
    { transform: base(0, 0) + " rotate(0deg) scale(.4)", opacity: 0, offset: 0 },
    P(0.2, 0.3, 0, 70, 1, 0.07), // børstes raskt av
    P(0.3, 0.45, 0, 110, 1, 0.16), // bremser
    P(0.45, 0.65, sw, 150, 1, 0.36), // svever …
    P(0.62, 0.85, -sw, 190, 0.9, 0.58),
    P(0.8, 1.02, sw, 225, 0.6, 0.8),
    {
      transform: base(wx * d + nx * spread * 1.2, wy * d + ny * spread * 1.2) + " rotate(" + 260 * rr + "deg) scale(.9)",
      opacity: 0,
      offset: 1,
    },
  ];

  return el.animate(frames, { duration: R(5200, 7200) * T, easing: "linear", fill: "both" });
}

/** Utløses ved f.eks. onPointerEnter på en knapp/rute. x,y er origo
    (knappens midtpunkt eller pekerposisjon), vel er musens fartsvektor
    (pointerVel). Frøene legges i det delte position:fixed-laget over hele
    siden (getSeedLayer), ikke inne i ruten/knappen selv. */
export function rbSeedWind(
  x: number,
  y: number,
  vel: { x: number; y: number },
  opts: { min?: number; max?: number; scale?: number } = {}
) {
  const { min = 2, max = 6, scale = 1 } = opts;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const layer = getSeedLayer();
  const n = min + Math.floor(Math.random() * (max - min + 1)); // standard 2–6 frø
  for (let i = 0; i < n; i++) {
    const s = R(0.55, 0.95) * scale,
      w = 15 * s,
      h = 26 * s;
    const el = createDunSeedElement(w, h);
    layer.appendChild(el);
    vindkast(el, x, y, w, h, vel).onfinish = () => el.remove();
  }
}
