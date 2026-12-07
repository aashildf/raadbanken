"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { rbSeedWind } from "@/lib/rbSeedWind";

// Lenke der løvetannfrø blåser ut fra pekeren når musen føres over den
// (rbSeedWind, samme vindkast som før). Frøene følger musens retning, og
// animasjonen er av ved redusert bevegelse (sjekkes i rbSeedWind).
export function SeedWindLink({ onPointerEnter, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      onPointerEnter={(e) => {
        onPointerEnter?.(e);
        if (e.pointerType === "mouse") rbSeedWind(e.clientX, e.clientY, { x: e.movementX, y: e.movementY }, { min: 7, max: 11, scale: 1.7 });
      }}
    />
  );
}
