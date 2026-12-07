"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSiteSearch } from "@/lib/useSiteSearch";
import { useTypingPlaceholder, WORDS } from "@/components/HeroSearch";
import type { Rb9Ranked } from "./Rb9FolketsDom";

// Hero fra design_handoff_radbanken_v9: merkelinje, stor overskrift, søk med
// skrivende placeholder og "Mye søkt", og til høyre et buet bilde med "RÅD"
// over og en papirlapp med rådet som er Nº 1 i Folkets dom akkurat nå.
// Prototypen har en tom plassholder for bildet; her brukes ny_hero.png
// (fotbadet). Søket viser treff under feltet (det finnes ingen egen
// søkeside ennå), og "Mye søkt" er plager som faktisk finnes.
const POPULAR = ["forkjølelse", "hodepine", "hoste", "tett sluk"];

export function Rb9Hero({ top1 }: { top1?: Rb9Ranked }) {
  const router = useRouter();
  const { query, setQuery, results } = useSiteSearch();
  const { text, cursor } = useTypingPlaceholder(WORDS);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const hrefFor = (r: { type: "problem" | "remedy"; id: string }) => (r.type === "problem" ? `/problem/${r.id}` : `/remedy/${r.id}`);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) {
      setQuery(text.trim() || WORDS[0]);
      inputRef.current?.focus();
      return;
    }
    if (results[0]) router.push(hrefFor(results[0]));
  }

  const hasQuery = query.trim().length > 0;

  // Der overskriften ligger oppå gardinen blir den lys: en lys kopi av
  // teksten maskeres med selve gardinbildet, plassert likt som gardinen
  // (object-cover, høyrejustert, så bildet skaleres til boksens høyde).
  const sectionRef = useRef<HTMLElement>(null);
  const gardinRef = useRef<HTMLDivElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const [mask, setMask] = useState<React.CSSProperties | null>(null);
  useEffect(() => {
    const sec = sectionRef.current;
    const g = gardinRef.current;
    const h = h1Ref.current;
    if (!sec || !g || !h) return;
    const update = () => {
      const gr = g.getBoundingClientRect();
      const hr = h.getBoundingClientRect();
      const imgH = Math.max(gr.height, gr.width * (1544 / 972));
      const imgW = imgH * (972 / 1544);
      const x = gr.right - imgW - hr.left;
      const y = gr.top + (gr.height - imgH) / 2 - hr.top;
      const m = `url(/pictures/gardin.png) ${x}px ${y}px / ${imgW}px ${imgH}px no-repeat`;
      setMask({ mask: m, WebkitMask: m });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(sec);
    ro.observe(h);
    return () => ro.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="rb9-hero relative overflow-hidden" style={{ isolation: "isolate", padding: "clamp(40px,6vw,96px) clamp(20px,4vw,64px) clamp(64px,8vw,128px)" }}>
      {/* Gardinen henger i venstre kant over hele heroens høyde, og
          overskriften ligger halvveis oppå den. */}
      <div ref={gardinRef} aria-hidden="true" className="rb9-gardin pointer-events-none absolute left-0 top-0" style={{ zIndex: -1 }}>
        <Image src="/pictures/gardin.png" alt="" fill priority sizes="(max-width: 980px) 40vw, 460px" className="object-cover object-right" />
      </div>
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center" style={{ gap: "clamp(48px,7vw,120px)" }}>
        <div className="rb9-hero-col flex min-w-0 flex-col" style={{ flex: "1.2 1 480px", gap: "clamp(28px,3vw,44px)" }}>
          <div className="rb9-hero-eyebrow flex items-center gap-4" style={{ fontSize: 12, fontWeight: 500, letterSpacing: ".32em", textTransform: "uppercase", color: "var(--rb9-muted)" }}>
            <span aria-hidden="true" style={{ width: 48, height: 1, background: "var(--rb9-brass)" }} />
            Kjerringråd · urter · lifehacks
          </div>
          <h1 ref={h1Ref} className="rb9-hero-h1 rb9-serif relative m-0 text-balance" style={{ fontWeight: 300, fontSize: "clamp(56px,7.2vw,116px)", lineHeight: 0.95, letterSpacing: "-.015em" }}>
            Noen har allerede <i style={{ fontWeight: 300 }}>løst</i> det.
            {mask && (
              <span aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ ...mask, color: "#f4ede1", textShadow: "0 1px 14px rgba(30,32,20,.45)" }}>
                Noen har allerede <i style={{ fontWeight: 300 }}>løst</i> det.
              </span>
            )}
          </h1>
          <p className="m-0" style={{ maxWidth: "40ch", fontSize: "clamp(16px,1.2vw,18px)", lineHeight: 1.65, color: "var(--rb9-body2)" }}>
            Råd fra folk som har prøvd dem, og en ærlig dom på hva som faktisk virket.
          </p>

          <form role="search" onSubmit={handleSubmit} className="flex flex-col gap-2.5" style={{ maxWidth: 640 }}>
            <label htmlFor="rb9-sok" className="rb9-serif italic" style={{ fontSize: "clamp(20px,1.6vw,24px)", color: "var(--rb9-muted)" }}>
              Jeg trenger et råd mot
            </label>
            <div className="flex items-end gap-4" style={{ borderBottom: "1px solid var(--rb9-text)", paddingBottom: 6 }}>
              <input
                ref={inputRef}
                id="rb9-sok"
                type="search"
                autoComplete="off"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder={focused ? "" : text + cursor}
                className="rb9-input rb9-serif no-focus-ring min-w-0 flex-1 border-0 bg-transparent p-0 italic outline-none"
                style={{ fontWeight: 400, fontSize: "clamp(34px,3.4vw,50px)", lineHeight: 1.15, color: "var(--rb9-text)", caretColor: "var(--rb9-acc)" }}
              />
              <button
                type="submit"
                aria-label="Søk"
                className="rb9-search-btn grid shrink-0 place-items-center rounded-full border-0"
                style={{ width: 52, height: 52, marginBottom: 4, background: "var(--rb9-acc)", color: "var(--rb9-on-acc)", cursor: "pointer" }}
              >
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" style={{ fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" }}>
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </div>
            <div className="flex flex-wrap items-center" style={{ gap: "8px 18px", paddingTop: 6, fontSize: 13, color: "var(--rb9-muted)" }}>
              <span style={{ letterSpacing: ".18em", textTransform: "uppercase", fontSize: 11, fontWeight: 600 }}>Mye søkt</span>
              {POPULAR.map((p) => (
                <button key={p} type="button" className="rb9-popular" onClick={() => setQuery(p)}>
                  {p}
                </button>
              ))}
            </div>
          </form>

          {hasQuery && (
            <div aria-live="polite" style={{ maxWidth: 640 }}>
              {results.length > 0 ? (
                <ul className="m-0 list-none p-0">
                  {results.slice(0, 6).map((r) => (
                    <li key={`${r.type}-${r.id}`} style={{ borderBottom: "1px solid var(--rb9-line-soft)" }}>
                      <Link href={hrefFor(r)} className="rb9-link flex items-baseline justify-between gap-4 py-3">
                        <span className="rb9-serif truncate" style={{ fontSize: 22, fontWeight: 500 }}>
                          {r.label}
                        </span>
                        <span className="rb9-label shrink-0" style={{ fontSize: 10 }}>
                          {r.sub}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="rb9-serif m-0 italic" style={{ fontSize: 21, color: "var(--rb9-body2)" }}>
                  Ingen har delt et råd om dette ennå.{" "}
                  <Link href="/del-rad" className="rb9-underline not-italic" style={{ fontFamily: "var(--font-jost), sans-serif" }}>
                    Del det første →
                  </Link>
                </p>
              )}
            </div>
          )}
        </div>

        <figure className="relative m-0 mx-auto w-full" style={{ flex: "1 1 340px", maxWidth: 520 }}>
          <div className="rb9-arch">
            <div className="rb9-arch__inner" style={{ aspectRatio: "3/4" }}>
              <Image
                src="/pictures/ny_hero.png"
                alt="Føtter i et fotbad med prestekrager"
                fill
                priority
                sizes="(max-width: 900px) 90vw, 520px"
                className="object-cover"
                style={{ objectPosition: "50% 55%" }}
              />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="rb9-serif pointer-events-none absolute inset-x-0 text-center"
            style={{
              bottom: "clamp(36px,5vw,64px)",
              fontWeight: 300,
              fontSize: "clamp(96px,11vw,176px)",
              lineHeight: 0.8,
              letterSpacing: ".14em",
              paddingLeft: ".14em",
              color: "var(--rb9-on-acc)",
              textShadow: "0 1px 24px rgba(43,36,28,.18)",
            }}
          >
            RÅD
          </div>
          {top1 && (
            <Link
              href={`/remedy/${top1.remedy.id}`}
              className="rb9-note gap-1.5"
              style={
                {
                  left: "clamp(-56px,calc(36px - 6vw),-8px)",
                  top: "22%",
                  width: "min(230px,58%)",
                  padding: "18px 18px 16px",
                  "--rot": "-3deg",
                  "--rot-hover": "-1deg",
                } as React.CSSProperties
              }
            >
              <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: ".24em", textTransform: "uppercase", color: "var(--rb9-muted)" }}>Nº 1 akkurat nå</span>
              <span className="rb9-serif" style={{ fontWeight: 500, fontSize: 20, lineHeight: 1.15 }}>
                {top1.remedy.title}
              </span>
              <span className="flex items-baseline gap-2" style={{ paddingTop: 6, borderTop: "1px solid var(--rb9-ph)" }}>
                <span className="rb9-serif" style={{ fontSize: 34, lineHeight: 1, color: "var(--rb9-acc)" }}>
                  {top1.pct} %
                </span>
                <span style={{ fontSize: 12, color: "var(--rb9-body2)" }}>virket for {top1.remedy.votesUp.toLocaleString("nb-NO")}</span>
              </span>
            </Link>
          )}
        </figure>
      </div>
    </section>
  );
}
