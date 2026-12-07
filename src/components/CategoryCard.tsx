"use client";

import { useId } from "react";
import Link from "next/link";
import { Paper } from "@/components/Paper";

// Kategori-kort — fasit/komponent-kort.html, .ccard. Mørk hvile (#111110),
// krem hover med terrakotta-ring (ringen finnes alltid, transparent i
// hvile, se box-shadow under), dun-frø løsner fra pekeren ved hover (samme
// rbSeedWind som resten av siten, se src/lib/rbSeedWind). To papirkorn-lag
// (mørkt i hvile, lyst ved hover, hvert sitt opacity-overgang) siden
// bunnfargen selv bytter — én fast variant ville gitt "grått slør" i den
// andre tilstanden (papirtekstur.md, Vanlige feil).
export function CategoryCard({
  href,
  label,
  count,
  d,
}: {
  href: string;
  label: string;
  /** Ingen oppdiktet tall vises med mindre et ekte antall sendes inn. */
  count?: number;
  d: string;
}) {
  const id = useId();

  return (
    <Link
      href={href}
      className="group relative isolate flex min-h-[176px] flex-col justify-between gap-9 overflow-hidden rounded-[6px] px-[22px] pb-[22px] pt-6 text-[#f5eee0] no-underline shadow-[inset_0_0_0_3px_transparent] transition-[background-color,box-shadow,color] duration-[700ms] [transition-timing-function:cubic-bezier(0.3,0.6,0.25,1)] delay-[60ms] hover:bg-[#EFEADE] hover:text-[#111110] hover:shadow-[inset_0_0_0_3px_#a93415] focus-visible:bg-[#EFEADE] focus-visible:text-[#111110] focus-visible:shadow-[inset_0_0_0_3px_#a93415] focus-visible:outline-none"
      style={{ background: "#111110" }}
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-100 transition-opacity duration-[700ms] group-hover:opacity-0">
        <Paper id={`ccard-dark-${id}`} variant="dark" mottle={false} />
      </span>
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-[700ms] group-hover:opacity-100">
        <Paper id={`ccard-light-${id}`} variant="light" mottle={false} />
      </span>
      <svg viewBox="0 0 24 24" aria-hidden className="relative z-10 h-[34px] w-[34px]" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <path d={d} />
      </svg>
      <span className="relative z-10 flex flex-col gap-1">
        <span className="font-lora text-[22px] font-medium leading-[1.15] text-balance">{label}</span>
        {count !== undefined && <span className="text-[13px] tracking-[0.04em] opacity-80">{count} råd</span>}
      </span>
    </Link>
  );
}
