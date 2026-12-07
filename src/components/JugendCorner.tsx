import type { CSSProperties } from "react";

// Jugendhjørner (art nouveau-hjørnepynt) — fasitens .jc / #corner-symbol.
// Brukt på "Del et råd"-båndet og "Nye trender"-kortet på forsiden.
export function JugendCorner({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 60 60" className={className} style={style}>
      <path
        d="M4 56V24C4 12 12 4 24 4H56M14 56V30C14 20 20 14 30 14H56M30 30C30 22 38 22 38 28C38 33 32 33 32 30"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
