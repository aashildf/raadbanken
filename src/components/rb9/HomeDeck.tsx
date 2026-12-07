"use client";

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

// Forsiden som en rekke skjermer i samme bilde (PC og nettbrett). Ett scroll,
// uansett hvor lite, gir ett steg: enten neste skjerm, eller neste delsteg i
// skjermen (f.eks. et nytt kapittel i «Før det blir glemt»). Overgangen
// animeres i tid, ikke med scroll-posisjonen, så brukeren aldri må «treffe»
// riktig sted. Etter siste skjerm scroller siden videre som vanlig til
// footeren, og ved toppen igjen går scroll opp bakover gjennom skjermene.
//
// Én verdi p (0 … antall skjermer − 1) styrer alt. Skjerm k er helt synlig
// når p = k og tones ut/inn rundt det. Bakgrunnen (gardiner, skyer) lytter
// på p via useDeckFrame.
//
// Under 760 px bredde eller 520 px høyde er dette slått av: skjermene står
// under hverandre som vanlige seksjoner (se .deck i globals.css).

export type DeckState = { deck: boolean; current: boolean; sub: number };
export type DeckScreen = {
  id: string;
  label: string;
  /** Antall delsteg i skjermen (standard 1). */
  substeps?: number;
  /** Fyller hele skjermen selv i stedet for å sentreres og skaleres ned ved behov. */
  full?: boolean;
  /** Egen bakgrunn over gardin/sky-bakgrunnen (tom = gjennomsiktig). */
  bg?: string;
  render: (s: DeckState) => React.ReactNode;
};

const DECK_MQ = "(min-width: 760px) and (min-height: 520px)";
const HERO_MS = 2200; // hero → neste, som i handoffen
const STEP_MS = 1400;
const SUB_MS = 1300;

const cl = (x: number) => Math.min(1, Math.max(0, x));
export const sm = (x: number) => {
  x = cl(x);
  return x * x * (3 - 2 * x);
};

type Ctx = { subscribe: (fn: (p: number) => void) => () => void };
const DeckCtx = createContext<Ctx | null>(null);

/** Kalles med p for hver ramme mens forsiden er i skjermmodus. */
export function useDeckFrame(fn: (p: number) => void) {
  const ctx = useContext(DeckCtx);
  const ref = useRef(fn);
  useLayoutEffect(() => {
    ref.current = fn;
  });
  useEffect(() => ctx?.subscribe((p) => ref.current(p)), [ctx]);
}

export function HomeDeck({ screens, backdrop }: { screens: DeckScreen[]; backdrop?: React.ReactNode }) {
  const N = screens.length;
  const [deck, setDeck] = useState(false);
  const [pos, setPos] = useState({ screen: 0, sub: 0 });

  const stageRef = useRef<HTMLDivElement>(null);
  const screenEls = useRef<(HTMLDivElement | null)[]>([]);
  const fitEls = useRef<(HTMLDivElement | null)[]>([]);
  const hintRef = useRef<HTMLDivElement>(null);
  const listeners = useRef(new Set<(p: number) => void>());
  const pRef = useRef(0);
  const posRef = useRef(pos);
  const deckRef = useRef(false);
  const screensRef = useRef(screens);
  useLayoutEffect(() => {
    screensRef.current = screens;
  });

  const subscribe = useCallback((fn: (p: number) => void) => {
    listeners.current.add(fn);
    fn(pRef.current);
    return () => {
      listeners.current.delete(fn);
    };
  }, []);
  const ctx = useMemo<Ctx>(() => ({ subscribe }), [subscribe]);

  // Tegner alle lag for gjeldende p.
  const paint = useCallback(() => {
    const p = pRef.current;
    const on = deckRef.current;
    screenEls.current.forEach((el, k) => {
      if (!el) return;
      if (!on) {
        el.style.opacity = "";
        el.style.transform = "";
        el.style.visibility = "";
        el.style.pointerEvents = "";
        return;
      }
      const d = Math.abs(p - k);
      const op = d >= 1 ? 0 : 1 - sm(d / 0.6);
      el.style.opacity = op.toFixed(3);
      el.style.transform = `translateY(${(-(p - k) * 60).toFixed(1)}px)`;
      el.style.visibility = op <= 0.001 ? "hidden" : "visible";
      el.style.pointerEvents = op > 0.5 ? "auto" : "none";
    });
    if (hintRef.current) hintRef.current.style.opacity = on ? String(1 - cl(p / 0.05)) : "0";
    listeners.current.forEach((fn) => fn(on ? p : 0));
  }, []);

  // Skalerer ned skjermer som er høyere enn plassen (lave skjermer).
  const fit = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const avail = stage.clientHeight - 32;
    fitEls.current.forEach((el) => {
      if (!el) return;
      if (!deckRef.current) {
        el.style.transform = "";
        return;
      }
      const h = (el.firstElementChild as HTMLElement | null)?.offsetHeight ?? 0;
      const s = h > avail ? Math.max(0.55, avail / h) : 1;
      el.style.transform = s < 1 ? `scale(${s.toFixed(3)})` : "";
    });
  }, []);

  // Tegn på nytt når skjermmodusen faktisk er på plass i DOM-en (gardinenes
  // bredde avhenger av scenehøyden).
  useEffect(() => {
    paint();
    fit();
  }, [deck, paint, fit]);

  useEffect(() => {
    const mq = window.matchMedia(DECK_MQ);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let busy = false;
    let quiet = false;
    let tweenRaf = 0;
    let subTimer = 0;

    const setMode = () => {
      deckRef.current = mq.matches;
      setDeck(mq.matches);
      if (!mq.matches) {
        pRef.current = 0;
        posRef.current = { screen: 0, sub: 0 };
        setPos(posRef.current);
      }
      paint();
      requestAnimationFrame(fit);
    };

    const commit = (screen: number, sub: number) => {
      posRef.current = { screen, sub };
      setPos(posRef.current);
    };

    const tweenTo = (j: number, sub: number) => {
      cancelAnimationFrame(tweenRaf);
      let from = pRef.current;
      // Hopp over flere skjermer: start én skjerm unna målet.
      if (Math.abs(j - from) > 1) from = j - Math.sign(j - from);
      const pair = Math.min(from, j) < 1 && Math.max(from, j) <= 1;
      const dur = reduced ? 0 : pair ? HERO_MS : STEP_MS;
      const t0 = performance.now();
      busy = true;
      commit(j, sub);
      const tick = (now: number) => {
        const k = dur === 0 ? 1 : Math.min(1, (now - t0) / dur);
        pRef.current = from + (j - from) * ((1 - Math.cos(Math.PI * k)) / 2);
        paint();
        if (k < 1) tweenRaf = requestAnimationFrame(tick);
        else {
          busy = false;
          quiet = true;
        }
      };
      tweenRaf = requestAnimationFrame(tick);
    };

    const subTo = (sub: number) => {
      commit(posRef.current.screen, sub);
      busy = true;
      window.clearTimeout(subTimer);
      subTimer = window.setTimeout(
        () => {
          busy = false;
          quiet = true;
        },
        reduced ? 0 : SUB_MS
      );
    };

    const go = (dir: number) => {
      const { screen, sub } = posRef.current;
      const n = screensRef.current[screen]?.substeps ?? 1;
      if (dir > 0) {
        if (sub < n - 1) return subTo(sub + 1), true;
        if (screen < N - 1) return tweenTo(screen + 1, 0), true;
        return false;
      }
      if (sub > 0) return subTo(sub - 1), true;
      if (screen > 0) {
        const prevN = screensRef.current[screen - 1]?.substeps ?? 1;
        return tweenTo(screen - 1, prevN - 1), true;
      }
      return false;
    };

    const pinned = () => deckRef.current && window.scrollY <= 6;
    const handle = (dir: number, ev: Event) => {
      if (!pinned()) return;
      if (busy) return ev.preventDefault();
      if (go(dir)) {
        ev.preventDefault();
        if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }
    };

    let last = 0;
    const onWheel = (ev: WheelEvent) => {
      const now = performance.now();
      const gap = now - last;
      last = now;
      if (!pinned()) return;
      if (busy) return ev.preventDefault();
      // Etterglid fra styreflaten skal ikke gi et nytt steg.
      if (quiet) {
        if (gap < 200) return ev.preventDefault();
        quiet = false;
      }
      if (Math.abs(ev.deltaY) < 3) return;
      handle(ev.deltaY > 0 ? 1 : -1, ev);
    };

    let ty: number | null = null;
    let fired = false;
    const onTouchStart = (ev: TouchEvent) => {
      ty = ev.touches[0].clientY;
      fired = false;
    };
    const onTouchMove = (ev: TouchEvent) => {
      if (ty == null || !pinned()) return;
      if (busy || fired) return ev.preventDefault();
      const dy = ty - ev.touches[0].clientY;
      if (Math.abs(dy) < 24) return;
      if (go(dy > 0 ? 1 : -1)) {
        fired = true;
        ev.preventDefault();
      }
    };
    const onKey = (ev: KeyboardEvent) => {
      const t = ev.target as HTMLElement | null;
      if (t && (/input|textarea|select/i.test(t.tagName) || t.isContentEditable)) return;
      const k = ev.key;
      const dir =
        k === "ArrowDown" || k === "PageDown" || (k === " " && !ev.shiftKey)
          ? 1
          : k === "ArrowUp" || k === "PageUp" || (k === " " && ev.shiftKey)
            ? -1
            : 0;
      if (dir) handle(dir, ev);
    };

    // Lenker til #id inne i en skjerm (menyen, «Se topplista →») hopper dit.
    const jump = (j: number) => {
      if (!deckRef.current || j === posRef.current.screen) return;
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      tweenTo(j, 0);
    };
    const onClick = (ev: MouseEvent) => {
      if (!deckRef.current || ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey) return;
      const a = (ev.target as HTMLElement | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href, location.href);
      if (url.pathname !== location.pathname || !url.hash) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      const j = target ? screenEls.current.findIndex((el) => el?.contains(target)) : -1;
      if (j < 0) return;
      ev.preventDefault();
      jump(j);
    };
    const onJump = (ev: Event) => jump((ev as CustomEvent<number>).detail);

    setMode();
    mq.addEventListener("change", setMode);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    window.addEventListener("deck:jump", onJump);
    // Gardinenes startposisjon avhenger av vindusbredden.
    window.addEventListener("resize", paint);
    const ro = new ResizeObserver(fit);
    if (stageRef.current) ro.observe(stageRef.current);
    fitEls.current.forEach((el) => el?.firstElementChild && ro.observe(el.firstElementChild));
    return () => {
      mq.removeEventListener("change", setMode);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      window.removeEventListener("deck:jump", onJump);
      window.removeEventListener("resize", paint);
      ro.disconnect();
      cancelAnimationFrame(tweenRaf);
      window.clearTimeout(subTimer);
    };
  }, [N, paint, fit]);

  return (
    <DeckCtx.Provider value={ctx}>
      <section className={`deck ${deck ? "deck-on" : ""}`} aria-label="Forsiden">
        <div ref={stageRef} className="deck-stage">
          {backdrop}
          {screens.map((s, k) => {
            const current = !deck || pos.screen === k;
            // Skjermer man har passert står på sitt siste delsteg, de neste på det første.
            const sub = current ? pos.sub : k < pos.screen ? (s.substeps ?? 1) - 1 : 0;
            return (
              <div
                key={s.id}
                ref={(el) => {
                  screenEls.current[k] = el;
                }}
                className={`deck-screen ${s.full ? "deck-screen--full" : ""}`}
                style={s.bg ? { background: s.bg } : undefined}
                inert={deck && !current ? true : undefined}
                aria-hidden={deck && !current ? true : undefined}
                data-screen={s.id}
              >
                {s.full ? (
                  s.render({ deck, current, sub })
                ) : (
                  <div
                    ref={(el) => {
                      fitEls.current[k] = el;
                    }}
                    className="deck-fit"
                  >
                    <div>{s.render({ deck, current, sub })}</div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Hvor på siden man er, og snarvei til hver skjerm. */}
          <nav className="deck-dots" aria-label="Seksjoner på forsiden">
            {screens.map((s, k) => (
              <button
                key={s.id}
                type="button"
                className="deck-dot"
                aria-label={s.label}
                aria-current={pos.screen === k ? "true" : undefined}
                onClick={() => window.dispatchEvent(new CustomEvent("deck:jump", { detail: k }))}
              >
                <span className="deck-dot-label">{s.label}</span>
              </button>
            ))}
          </nav>

          <div ref={hintRef} aria-hidden="true" className="deck-hint">
            Scroll ↓
          </div>
        </div>
      </section>
    </DeckCtx.Provider>
  );
}
