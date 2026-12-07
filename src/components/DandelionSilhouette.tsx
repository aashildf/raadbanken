import type { CSSProperties } from "react";

// Frøhodet (puffen) — fasitens #puff-symbol, identisk gjenbrukt fra
// design/design_handoff_radbanken_forside og design_handoff_radbanken_hero
// (samme asset ligger allerede i begge pakkene). Egen konstant her i stedet
// for å duplisere den enorme path-strengen flere steder i komponenten.
const PUFF_PATH =
  "M50 42L50 16M50 16l-6.7 -6M50 16l-3.7 -8.2M50 16l0 -9M50 16l3.7 -8.2M50 16l6.7 -6M51.8 42.2L57.6 16.9M57.6 16.9l-5.2 -7.3M57.6 16.9l-1.7 -8.8M57.6 16.9l2 -8.8M57.6 16.9l5.4 -7.2M57.6 16.9l7.9 -4.4M53.5 42.8L64.8 19.4M64.8 19.4l-3.4 -8.3M64.8 19.4l0.3 -9M64.8 19.4l3.9 -8.1M64.8 19.4l6.9 -5.8M64.8 19.4l8.6 -2.5M55 43.7L71.2 23.4M71.2 23.4l-1.5 -8.9M71.2 23.4l2.3 -8.7M71.2 23.4l5.6 -7M71.2 23.4l8 -4.1M71.2 23.4l9 -0.5M56.3 45L76.6 28.8M76.6 28.8l0.5 -9M76.6 28.8l4.1 -8M76.6 28.8l7 -5.6M76.6 28.8l8.7 -2.3M76.6 28.8l8.9 1.5M57.2 46.5L80.6 35.2M80.6 35.2l2.5 -8.6M80.6 35.2l5.8 -6.9M80.6 35.2l8.1 -3.9M80.6 35.2l9 -0.3M80.6 35.2l8.3 3.4M57.8 48.2L83.1 42.4M83.1 42.4l4.4 -7.9M83.1 42.4l7.2 -5.4M83.1 42.4l8.8 -2M83.1 42.4l8.8 1.7M83.1 42.4l7.3 5.2M58 50L84 50M84 50l6 -6.7M84 50l8.2 -3.7M84 50l9 0M84 50l8.2 3.7M84 50l6 6.7M57.8 51.8L83.1 57.6M83.1 57.6l7.3 -5.2M83.1 57.6l8.8 -1.7M83.1 57.6l8.8 2M83.1 57.6l7.2 5.4M83.1 57.6l4.4 7.9M57.2 53.5L80.6 64.8M80.6 64.8l8.3 -3.4M80.6 64.8l9 0.3M80.6 64.8l8.1 3.9M80.6 64.8l5.8 6.9M80.6 64.8l2.5 8.6M56.3 55L76.6 71.2M76.6 71.2l8.9 -1.5M76.6 71.2l8.7 2.3M76.6 71.2l7 5.6M76.6 71.2l4.1 8M76.6 71.2l0.5 9M55 56.3L71.2 76.6M71.2 76.6l9 0.5M71.2 76.6l8 4.1M71.2 76.6l5.6 7M71.2 76.6l2.3 8.7M71.2 76.6l-1.5 8.9M53.5 57.2L64.8 80.6M64.8 80.6l8.6 2.5M64.8 80.6l6.9 5.8M64.8 80.6l3.9 8.1M64.8 80.6l0.3 9M64.8 80.6l-3.4 8.3M46.5 57.2L35.2 80.6M35.2 80.6l3.4 8.3M35.2 80.6l-0.3 9M35.2 80.6l-3.9 8.1M35.2 80.6l-6.9 5.8M35.2 80.6l-8.6 2.5M45 56.3L28.8 76.6M28.8 76.6l1.5 8.9M28.8 76.6l-2.3 8.7M28.8 76.6l-5.6 7M28.8 76.6l-8 4.1M28.8 76.6l-9 0.5M43.7 55L23.4 71.2M23.4 71.2l-0.5 9M23.4 71.2l-4.1 8M23.4 71.2l-7 5.6M23.4 71.2l-8.7 2.3M23.4 71.2l-8.9 -1.5M42.8 53.5L19.4 64.8M19.4 64.8l-2.5 8.6M19.4 64.8l-5.8 6.9M19.4 64.8l-8.1 3.9M19.4 64.8l-9 0.3M19.4 64.8l-8.3 -3.4M42.2 51.8L16.9 57.6M16.9 57.6l-4.4 7.9M16.9 57.6l-7.2 5.4M16.9 57.6l-8.8 2M16.9 57.6l-8.8 -1.7M16.9 57.6l-7.3 -5.2M42 50L16 50M16 50l-6 6.7M16 50l-8.2 3.7M16 50l-9 0M16 50l-8.2 -3.7M16 50l-6 -6.7M42.2 48.2L16.9 42.4M16.9 42.4l-7.3 5.2M16.9 42.4l-8.8 1.7M16.9 42.4l-8.8 -2M16.9 42.4l-7.2 -5.4M16.9 42.4l-4.4 -7.9M42.8 46.5L19.4 35.2M19.4 35.2l-8.3 3.4M19.4 35.2l-9 -0.3M19.4 35.2l-8.1 -3.9M19.4 35.2l-5.8 -6.9M19.4 35.2l-2.5 -8.6M43.7 45L23.4 28.8M23.4 28.8l-8.9 1.5M23.4 28.8l-8.7 -2.3M23.4 28.8l-7 -5.6M23.4 28.8l-4.1 -8M23.4 28.8l-0.5 -9M45 43.7L28.8 23.4M28.8 23.4l-9 -0.5M28.8 23.4l-8 -4.1M28.8 23.4l-5.6 -7M28.8 23.4l-2.3 -8.7M28.8 23.4l1.5 -8.9M46.5 42.8L35.2 19.4M35.2 19.4l-8.6 -2.5M35.2 19.4l-6.9 -5.8M35.2 19.4l-3.9 -8.1M35.2 19.4l-0.3 -9M35.2 19.4l3.4 -8.3M48.2 42.2L42.4 16.9M42.4 16.9l-7.9 -4.4M42.4 16.9l-5.4 -7.2M42.4 16.9l-2 -8.8M42.4 16.9l1.7 -8.8M42.4 16.9l5.2 -7.3M51.8 42.2L54.7 29.5M54.7 29.5l-1.2 -5.9M54.7 29.5l1.3 -5.8M54.7 29.5l3.6 -4.8M55 43.7L63.1 33.6M63.1 33.6l1.5 -5.8M63.1 33.6l3.7 -4.7M63.1 33.6l5.3 -2.8M57.2 46.5L68.9 40.9M68.9 40.9l3.9 -4.6M68.9 40.9l5.4 -2.6M68.9 40.9l6 -0.2M58 50L71 50M71 50l5.5 -2.4M71 50l6 0M71 50l5.5 2.4M57.2 53.5L68.9 59.1M68.9 59.1l6 0.2M68.9 59.1l5.4 2.6M68.9 59.1l3.9 4.6M55 56.3L63.1 66.4M63.1 66.4l5.3 2.8M63.1 66.4l3.7 4.7M63.1 66.4l1.5 5.8M45 56.3L36.9 66.4M36.9 66.4l-1.5 5.8M36.9 66.4l-3.7 4.7M36.9 66.4l-5.3 2.8M42.8 53.5L31.1 59.1M31.1 59.1l-3.9 4.6M31.1 59.1l-5.4 2.6M31.1 59.1l-6 0.2M42 50L29 50M29 50l-5.5 2.4M29 50l-6 0M29 50l-5.5 -2.4M42.8 46.5L31.1 40.9M31.1 40.9l-6 -0.2M31.1 40.9l-5.4 -2.6M31.1 40.9l-3.9 -4.6M45 43.7L36.9 33.6M36.9 33.6l-5.3 -2.8M36.9 33.6l-3.7 -4.7M36.9 33.6l-1.5 -5.8M48.2 42.2L45.3 29.5M45.3 29.5l-3.6 -4.8M45.3 29.5l-1.3 -5.8M45.3 29.5l1.2 -5.9M50 56V100";

const STEM_PATH = "M50 58C53 96 45 138 50 200";
const LEAVES_PATH =
  "M49 172C34 166 22 150 16 136C30 141 43 152 49 172ZM51 150C64 142 74 128 80 114C67 120 56 132 51 150Z";

/** Animert løvetann-silhuett (dekor) — fasitens .sil/#dandelion-symbol
    (design/design_handoff_radbanken_forside/fasit/mal-kategori-dybde.html,
    KATEGORISIDE.md pkt. 1). Svaier sakte og av ved redusert bevegelse
    (silSway, globals.css). Rent dekorativt (aria-hidden), ingen interaksjon. */
export function DandelionSilhouette({
  className,
  style,
  color = "#3d3a33",
  opacity = 0.11,
  duration = 14,
  delay = 0,
}: {
  className?: string;
  style?: CSSProperties;
  color?: string;
  opacity?: number;
  duration?: number;
  delay?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute select-none ${className ?? ""}`}
      style={{
        color,
        opacity,
        transformOrigin: "50% 100%",
        // Inline shorthand, ikke en CSS-klasse — samme oppskrift som
        // LeafShadow (leafSway), som er den som faktisk har vist seg å
        // fungere i dette prosjektet (en tidligere .dandelion-sway-klasse
        // med animation-name som egen longhand-regel ble aldri plukket opp,
        // trolig Tailwind v4 sine cascade layers som vant over globals.css).
        animation: `silSway ${duration}s ease-in-out infinite ${delay}s`,
        ...style,
      }}
    >
      <svg viewBox="0 0 100 200" style={{ width: "100%", height: "100%", overflow: "visible" }}>
        <path d={PUFF_PATH} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={50} cy={50} r={6} fill="currentColor" />
        <path d={STEM_PATH} fill="none" stroke="currentColor" strokeWidth={2.2} />
        <path d={LEAVES_PATH} fill="currentColor" stroke="none" />
      </svg>
    </div>
  );
}
