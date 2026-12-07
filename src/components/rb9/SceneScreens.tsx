"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSiteSearch } from "@/lib/useSiteSearch";
import { useTypingPlaceholder, WORDS } from "@/components/HeroSearch";
import { VelvetButton } from "@/components/Button";
import { sm, useDeckFrame, type DeckState } from "./HomeDeck";

// Skjermene fra hero-scenen (design_handoff_scene): bakgrunnen med gardiner
// og skybank, hero-teksten med søk, og «Bla i temaene». Gardinene rammer inn
// teksten ved start og glir til side på vei til neste skjerm. Skyene blir
// liggende bak de lyse skjermene og tones ut før «Før det blir glemt».

const S = "/pictures/scene/";
const nb = (n: number) => n.toLocaleString("nb-NO");
const cl = (x: number) => Math.min(1, Math.max(0, x));

export function SceneBackdrop() {
  const skyRef = useRef<HTMLDivElement>(null);
  const curLRef = useRef<HTMLDivElement>(null);
  const curRRef = useRef<HTMLDivElement>(null);

  useDeckFrame((p) => {
    const sky = skyRef.current;
    const curL = curLRef.current;
    const curR = curRRef.current;
    if (!sky || !curL || !curR) return;
    const T = cl(p);
    const zk = sm(T);
    const c = sm(T / 0.8);
    // Innerkanten står utenfor innholdskolonnen på 680 px ved start.
    const cw = curL.offsetWidth || 1;
    const base = Math.min(100, (Math.max(0, cw - Math.max(0, (window.innerWidth - 680) / 2)) / cw) * 100);
    const x = base + c * (105 - base);
    curL.style.transform = `translateX(${-x}%)`;
    curR.style.transform = `translateX(${x}%)`;
    sky.style.transform = `translateX(-50%) translateY(${-zk * 6}vh) scale(${1 + zk * 0.12})`;
    sky.style.opacity = String(0.3 * (1 - sm(p - 1.6)));
  });

  return (
    <div aria-hidden="true" className="scn-backdrop">
      <div ref={skyRef} className="scn-sky">
        <Image src={`${S}skybank.png`} alt="" width={1314} height={746} priority sizes="112vw" className="scn-sky-img" />
      </div>
      <div ref={curLRef} className="scn-cur scn-cur--l" style={{ aspectRatio: "1036/1562" }}>
        <Image src={`${S}gardin-venstre.png`} alt="" fill priority sizes="40vw" className="object-cover" />
      </div>
      <div ref={curRRef} className="scn-cur scn-cur--r" style={{ aspectRatio: "1037/1562" }}>
        <Image src={`${S}gardin-hoyre.png`} alt="" fill priority sizes="40vw" className="object-cover" />
      </div>
    </div>
  );
}

export function SceneHero({ totalRemedies, totalVotes }: { totalRemedies: number; totalVotes: number }) {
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

  return (
    <div className="scn-hero">
      {/* Skybanken for mobil, der bakgrunnslaget ikke brukes. */}
      <div aria-hidden="true" className="scn-sky scn-sky--mobile">
        <Image src={`${S}skybank.png`} alt="" width={1314} height={746} sizes="112vw" className="scn-sky-img" />
      </div>
      <div className="relative flex w-full flex-col items-center text-center" style={{ maxWidth: 640, gap: "clamp(18px,2vw,26px)" }}>
        <div className="flex items-center gap-4" style={{ fontSize: 12, fontWeight: 500, letterSpacing: ".32em", textTransform: "uppercase", color: "var(--rb9-muted)" }}>
          <span aria-hidden="true" style={{ width: 40, height: 1, background: "var(--rb9-brass)" }} />
          Norges felles rådbank
          <span aria-hidden="true" style={{ width: 40, height: 1, background: "var(--rb9-brass)" }} />
        </div>
        <h1 className="rb9-serif m-0" style={{ fontWeight: 300, fontSize: "clamp(46px,5.6vw,92px)", lineHeight: 0.95, letterSpacing: "-.015em", textWrap: "balance", color: "#1f1a14" }}>
          Noen har allerede <i style={{ fontWeight: 300 }}>løst det.</i>
        </h1>
        <p className="m-0" style={{ maxWidth: "42ch", fontSize: "clamp(17px,1.3vw,19px)", lineHeight: 1.6, color: "var(--rb9-body2)" }}>
          Finn og del råd om helse og plager, mat, hus og reparasjoner, og skikkene og sagnene som fulgte med. Prøvd av folk, vurdert av folk.
        </p>

        <form role="search" onSubmit={handleSubmit} className="relative flex w-full flex-col gap-2.5 text-left" style={{ maxWidth: 620 }}>
          <label htmlFor="scn-sok" className="rb9-serif italic" style={{ fontSize: "clamp(20px,1.6vw,24px)", color: "var(--rb9-muted)" }}>
            Hva trenger du råd om?
          </label>
          <div className="flex items-end gap-4" style={{ borderBottom: "1px solid var(--rb9-text)", paddingBottom: 6 }}>
            <input
              ref={inputRef}
              id="scn-sok"
              type="search"
              autoComplete="off"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder={focused ? "" : text + cursor}
              className="rb9-input rb9-serif no-focus-ring min-w-0 flex-1 border-0 bg-transparent p-0 italic outline-none"
              style={{ fontWeight: 400, fontSize: "clamp(32px,3.2vw,48px)", lineHeight: 1.15, color: "var(--rb9-text)", caretColor: "var(--rb9-acc)" }}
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

          {hasQuery && (
            <div aria-live="polite" className="scn-results">
              {results.length > 0 ? (
                <ul className="m-0 list-none p-0">
                  {results.slice(0, 5).map((r) => (
                    <li key={`${r.type}-${r.id}`} style={{ borderBottom: "1px solid var(--rb9-line-soft)" }}>
                      <Link href={hrefFor(r)} className="rb9-link flex items-baseline justify-between gap-4 px-4 py-3">
                        <span className="rb9-serif truncate" style={{ fontSize: 21, fontWeight: 500 }}>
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
                <p className="rb9-serif m-0 px-4 py-3 italic" style={{ fontSize: 20, color: "var(--rb9-body2)" }}>
                  Ingen har delt et råd om dette ennå.{" "}
                  <Link href="/del-rad" className="rb9-underline not-italic" style={{ fontFamily: "var(--font-jost), sans-serif" }}>
                    Del det første →
                  </Link>
                </p>
              )}
            </div>
          )}
        </form>

        <div className="flex flex-wrap items-center justify-center" style={{ gap: "14px 28px" }}>
          <VelvetButton href="/del-rad">Del det du vet</VelvetButton>
          {totalRemedies > 0 && (
            <span className="rb9-serif italic" style={{ fontSize: 20, color: "var(--rb9-body2)" }}>
              <b style={{ fontStyle: "normal", fontWeight: 500, color: "var(--rb9-text)" }}>{nb(totalRemedies)}</b> råd delt
              {totalVotes > 0 && (
                <>
                  {" · "}
                  <b style={{ fontStyle: "normal", fontWeight: 500, color: "var(--rb9-text)" }}>{nb(totalVotes)}</b> stemmer
                </>
              )}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export type SceneTopic = { id: string; name: string; count: number; image: string; cutout?: string };

// «Bla i temaene»: til venstre overskriften, som byttes ut med temaets navn
// når musen står over et kort. Til høyre de åtte temaene i buer, 4 × 2.
// Den lille gardinen glir inn fra venstre ved hover (handoffens info-gardin).
// Temaer med eget utklipp (cutout i categories.ts) viser i stedet utklippet
// stort til venstre, delvis bak gardinen, med navnet over temaene.
export function SceneTopics({ topics, state }: { topics: SceneTopic[]; state: DeckState }) {
  const [hovered, setActive] = useState<number | null>(null);
  const isCurrent = state.current;
  // Utenfor skjermen vises alltid standardteksten.
  const active = isCurrent ? hovered : null;
  // Hover teller først når musen faktisk har flyttet seg, så et tema ikke
  // åpnes av at kortene glir inn under en stillestående peker.
  const armed = useRef(false);

  useEffect(() => {
    armed.current = false;
    if (!isCurrent) return;
    let mx = -1;
    let my = -1;
    const onMove = (e: MouseEvent) => {
      if (mx >= 0 && Math.abs(e.clientX - mx) + Math.abs(e.clientY - my) > 3) armed.current = true;
      mx = e.clientX;
      my = e.clientY;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [isCurrent]);

  const enter = (i: number) => (e: React.SyntheticEvent) => {
    if (e.type !== "focus" && !armed.current) return;
    setActive(i);
  };
  const t = active === null ? null : topics[active];

  return (
    <section id="temaer" aria-labelledby="scn-tema-h" className="scn-topics">
      {topics.map((tp, i) =>
        tp.cutout ? (
          <div key={tp.id} aria-hidden="true" className="scn-cutout" data-on={active === i || undefined}>
            <Image src={tp.cutout} alt="" fill sizes="45vw" className="object-contain object-left-bottom" />
          </div>
        ) : null
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${S}utklipp_gardin.png`} alt="" aria-hidden="true" className="scn-topics-gardin" style={{ transform: t ? "none" : "translateX(-110%)" }} />

      <div className="scn-topics-inner">
        <div className="scn-topics-text">
          <div className="scn-swap" style={{ opacity: t ? 0 : 1, transform: t ? "translateX(-24px)" : "none" }}>
            <span className="scn-over">Temaer</span>
            <h2 id="scn-tema-h" className="rb9-serif m-0" style={{ fontWeight: 300, fontSize: "clamp(48px,5.4vw,96px)", lineHeight: 0.95, letterSpacing: "-.01em" }}>
              Bla i <i>temaene</i>
            </h2>
            <p className="rb9-serif m-0 italic" style={{ maxWidth: "26ch", fontSize: "clamp(20px,1.7vw,25px)", lineHeight: 1.35, color: "var(--rb9-body2)" }}>
              Fra mormors hostesaft til hvordan du får lukten ut av joggeskoene.
            </p>
            <span className="scn-pek">Pek på et tema for å se inn</span>
          </div>
          {topics.map((tp, i) => (
            <div key={tp.id} aria-hidden="true" className="scn-swap scn-swap--abs" style={{ opacity: active === i && !tp.cutout ? 1 : 0 }}>
              <span className="scn-over">Tema</span>
              <span className="rb9-serif" style={{ fontWeight: 500, fontSize: "clamp(44px,5vw,88px)", lineHeight: 0.95, letterSpacing: ".03em", textTransform: "uppercase", color: "#1f1a14", textWrap: "balance" }}>
                {tp.name}
              </span>
              <span style={{ fontSize: 17, color: "var(--rb9-body2)" }}>
                {tp.count > 0 ? `${nb(tp.count)} råd delt · ` : "Kommer snart · "}
                <span style={{ color: "var(--rb9-acc)", fontWeight: 500 }}>Se alle →</span>
              </span>
            </div>
          ))}
        </div>

        <div className="scn-grid-wrap">
          {topics.map((tp, i) =>
            tp.cutout ? (
              <div key={tp.id} aria-hidden="true" className="scn-cut-name" style={{ opacity: active === i ? 1 : 0 }}>
                <span className="rb9-serif">{tp.name}</span>
                <span className="scn-cut-meta">
                  {tp.count > 0 ? `${nb(tp.count)} råd delt · ` : "Kommer snart · "}
                  <span style={{ color: "var(--rb9-acc)", fontWeight: 500 }}>Se alle →</span>
                </span>
              </div>
            ) : null
          )}
        <div
          className="scn-grid"
          onMouseLeave={() => setActive(null)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setActive(null);
          }}
        >
          {topics.map((tp, i) => (
            <Link key={tp.id} href={`/kategori/${tp.id}`} className="scn-cat" onMouseEnter={enter(i)} onMouseMove={enter(i)} onFocus={enter(i)}>
              <span className="scn-ring" style={{ borderColor: active === i ? "var(--rb9-text)" : "transparent" }}>
                <span className="scn-ring-inner">
                  <Image src={tp.image} alt="" fill sizes="(max-width: 760px) 25vw, 180px" className="object-cover" />
                </span>
              </span>
              <span className="scn-cat-name">{tp.name}</span>
              <span className="scn-cat-n">{tp.count > 0 ? `${nb(tp.count)} råd` : "Kommer snart"}</span>
            </Link>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
