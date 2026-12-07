"use client";

import { useEffect, useRef } from "react";

// «Før det blir glemt»: forsidens historie-seksjon (handoff «for det blir glemt», v10).
// En scene der kapitlene ruller oppover og krymper når de når toppen av
// leseflaten, med kollasjbannere langs begge kanter og skyer som driver forbi.
// På forsiden (skjermmodus) flyttes teksten ett delsteg om gangen. Ellers styres
// den av scroll med en sticky scene. Med prefers-reduced-motion står alt stille
// og kapitlene vises som vanlig flyt.

const G = "/pictures/glemt/";

const KAPITLER = [
  {
    n: "I",
    t: "Hva er sykdom?",
    p: "I gamle dager trodde man at sykdom var noe som tilfeldig rammet en person. Du kunne være uheldig og pådra deg en pest, eller få kastet en sykdomsforbannelse etter deg fra en sjalu nabokone. Sykdom kunne påføres andre, og det var viktig å ikke sende noen et ondt øye, for ville du noen vondt, kunne det gå troll i ord. Ritualer og symboler ble brukt for å holde sykdom og det onde vekk.",
    bilde: "pesten-tar-deg.png",
    ar: "512/714",
    w: 200,
    alt: "Tegning: døden spiller fele mens et par danser i en virvel",
  },
  {
    n: "II",
    t: "De kloke konene",
    p: "Folk søkte kunnskap for å holde sykdom vekk. Kloke koner ble til hekser, og siden menn alltid har brydd seg mest om makt, ble de redde for disse kvinnene med så mye kunnskap. De var en trussel, og ble derfor brent på bålet.",
    bilde: "kap2-hekser.webp",
    ar: "423/592",
    w: 260,
    alt: "Tegning: to kvinner bundet til en påle på et bål",
  },
  {
    n: "III",
    t: "Kunnskapen som ble igjen",
    p: "Likevel har kunnskapen alltid vært der, og har blitt delt fra generasjon til generasjon, noe muntlig og noe nedskrevet. Noe ligger latent og intuitivt i oss, som en god kopp te, uten at vi tenker på alt urtene i teen gjør. Kamille gir god søvn. Ingefær virker antibakterielt, og nype og kjerringrokk er fulle av C-vitamin og antioksidanter.",
    bilde: "kap3.webp",
    ar: "208/200",
    w: 240,
    alt: "Tegning: kvinne som omfavner en bjørn under store sopper",
  },
  {
    n: "IV",
    t: "Fortalt for å huskes",
    p: "Kunnskap om mat, helse og sykdom ble ofte fortalt gjennom historier og sagn, for å gjøre den lettere å huske. Derfor vil vi også samle myter, sagn og historier fra alle deler av landet. Det ligger så ufattelig mye nedarvet kunnskap i generasjonene som lever nå. La oss huske, la oss dele, og la oss lære den videre, så barna våre kan leve litt mer i pakt med naturen enn vi har gjort.",
    bilde: "kap4.webp",
    ar: "247/274",
    w: 230,
    alt: "Foto: kvinne som roper i en megafon",
  },
];

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const sm = (x: number) => {
  x = clamp(x, 0, 1);
  return x * x * (3 - 2 * x);
};

/**
 * Antall delsteg i skjermmodus: ett per kapittel (tekst og bilde samlet) og
 * til slutt sitatet. Hvert kapittel fyller hele leseflaten.
 */
export const FDG_STEPS = 5;

/** Krymper og toner ut det som når toppen av leseflaten (flatt, uten perspektiv). */
function crawlItems(items: HTMLElement[], stage: HTMLElement) {
  const stageH = stage.offsetHeight;
  const sTop = stage.getBoundingClientRect().top;
  for (const it of items) {
    const ir = it.getBoundingClientRect();
    const t = clamp((ir.top + ir.height / 2 - sTop) / (stageH * 0.07), 0, 1);
    it.style.transform = `scale(${(0.35 + 0.65 * Math.pow(t, 0.6)).toFixed(3)})`;
    it.style.opacity = Math.min(1, t * 1.6).toFixed(3);
  }
}

export function ForDetBlirGlemt({ deck = false, sub = 0, current = false }: { deck?: boolean; sub?: number; current?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const subRef = useRef(sub);
  const kick = useRef<() => void>(() => {});
  useEffect(() => {
    subRef.current = sub;
    kick.current();
  }, [sub]);

  // Skjermmodus (forsiden på PC/nettbrett): ingen scroll-styring. Hvert
  // delsteg ruller teksten videre i en rolig bevegelse.
  useEffect(() => {
    const s = ref.current;
    if (!s || !deck) return;
    s.style.height = "";
    const crawl = s.querySelector<HTMLElement>("[data-crawl]");
    const stage = s.querySelector<HTMLElement>("[data-crawl-stage]");
    if (!crawl || !stage) return;
    const items = Array.from(crawl.querySelectorAll<HTMLElement>("[data-crawl-item]"));
    const kaps = Array.from(crawl.querySelectorAll<HTMLElement>(".fdg-kap"));
    const sitat = crawl.querySelector<HTMLElement>(".fdg-sitat");
    const bg = s.querySelector<HTMLElement>("[data-fd-bg]");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cols = Array.from(s.querySelectorAll<HTMLElement>("[data-col]"));
    cols.forEach((el) => {
      el.style.opacity = "";
      el.style.transform = "";
    });

    // Hvert kapittel (og sitatet) er like høyt som leseflaten, så ett stopp
    // per blokk legger den nøyaktig i flaten. Forrige blokk har da rullet helt
    // ut over toppen, og neste står ennå under bunnen.
    const stops = () => {
      const stageH = stage.offsetHeight;
      const blocks = sitat ? [...kaps, sitat] : kaps;
      return blocks.map((b) => -stageH - b.offsetTop);
    };
    const at = (k: number) => {
      const st = stops();
      return st[clamp(k, 0, st.length - 1)];
    };
    let y = at(subRef.current);
    let raf = 0;

    const draw = () => {
      const st = stops();
      const p = clamp((st[0] - y) / Math.max(1, st[0] - st[st.length - 1]), 0, 1);
      crawl.style.transform = `translateY(${y.toFixed(1)}px)`;
      crawlItems(items, stage);
      if (bg) bg.style.transform = `translateY(${(p * 5).toFixed(2)}%) scale(${(1 + p * 0.06).toFixed(3)})`;
    };

    const animate = () => {
      cancelAnimationFrame(raf);
      const from = y;
      const to = at(subRef.current);
      const t0 = performance.now();
      const dur = reduced ? 0 : 1300;
      const tick = (now: number) => {
        const k = dur === 0 ? 1 : Math.min(1, (now - t0) / dur);
        y = from + (to - from) * ((1 - Math.cos(Math.PI * k)) / 2);
        draw();
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    kick.current = animate;
    const onResize = () => {
      y = at(subRef.current);
      draw();
    };
    draw();
    window.addEventListener("resize", onResize);
    const ro = new ResizeObserver(onResize);
    ro.observe(crawl);
    return () => {
      kick.current = () => {};
      window.removeEventListener("resize", onResize);
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [deck]);

  // Scroll-modus (mobil, lave vinduer): sticky scene, teksten følger scroll.
  useEffect(() => {
    const s = ref.current;
    if (!s || deck) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const crawl = s.querySelector<HTMLElement>("[data-crawl]");
    const stage = s.querySelector<HTMLElement>("[data-crawl-stage]");
    if (!crawl || !stage) return;
    const items = Array.from(crawl.querySelectorAll<HTMLElement>("[data-crawl-item]"));
    const cols = Array.from(s.querySelectorAll<HTMLElement>("[data-col]"));
    const bg = s.querySelector<HTMLElement>("[data-fd-bg]");
    const hint = s.querySelector<HTMLElement>("[data-crawl-hint]");

    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      // Scenen står under den faste toppmenyen, ikke bak den.
      const top = document.querySelector("header")?.offsetHeight ?? 0;
      s.style.setProperty("--fdg-top", top + "px");
      const sceneH = vh - top;
      const stageH = stage.offsetHeight;
      const H = crawl.offsetHeight;
      const T0 = -stageH + 10; // kapittel I står rett under overskriften fra start
      const T1 = -H - stageH * 0.25;
      const want = Math.round(sceneH + (T0 - T1) * 1.1) + "px";
      if (s.style.height !== want) s.style.height = want;

      const r = s.getBoundingClientRect();
      const p = clamp((top - r.top) / Math.max(1, r.height - sceneH), 0, 1);
      crawl.style.transform = `translateY(${(T0 + p * (T1 - T0)).toFixed(1)}px)`;
      crawlItems(items, stage);
      if (hint) hint.style.opacity = p < 0.03 ? "1" : "0";

      // Bannerne glir inn fra hver sin side når seksjonen kommer i bildet.
      const k = sm(clamp((vh - r.top) / vh, 0, 1) * 1.3);
      for (const el of cols) {
        const dx = Number(el.dataset.dx ?? 0);
        el.style.opacity = k.toFixed(3);
        el.style.transform = `translateX(${((1 - k) * dx).toFixed(1)}px)`;
      }
      if (bg) bg.style.transform = `translateY(${(p * 5).toFixed(2)}%) scale(${(1 + p * 0.06).toFixed(3)})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // Bildene i rulleteksten kan endre høyden når fontene er lastet.
    const ro = new ResizeObserver(onScroll);
    ro.observe(crawl);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      ro.disconnect();
      cancelAnimationFrame(raf);
      s.style.height = "";
    };
  }, [deck]);

  return (
    <section ref={ref} id="for-det-blir-glemt" aria-labelledby="fdg-h" className={`fdg ${deck ? "fdg--deck" : ""}`} data-current={current || undefined}>
      <div className="fdg-scene">
        <div aria-hidden="true" data-fd-bg className="fdg-bg" style={{ backgroundImage: "url(/bakgrunner/bg_skyer.png)" }} />
        <div aria-hidden="true" className="fdg-veil" />

        {/* Tre skyer som driver sakte forbi, den øverste under overskriften. */}
        <div aria-hidden="true" className="fdg-sky fdg-sky--1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/pictures/utklipsky.png" alt="" />
        </div>
        <div aria-hidden="true" className="fdg-sky fdg-sky--2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/pictures/utklipsky2.png" alt="" />
        </div>
        <div aria-hidden="true" className="fdg-sky fdg-sky--3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/pictures/utklipsky.png" alt="" />
        </div>

        {/* Kollasjbannerne langs kantene, fra topp til bunn. */}
        <div aria-hidden="true" data-col data-dx="-80" className="fdg-ban fdg-ban--l">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${G}banner-venstre.webp`} alt="" />
        </div>
        <div aria-hidden="true" data-col data-dx="80" className="fdg-ban fdg-ban--r">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${G}banner-hoyre.webp`} alt="" />
        </div>

        <div className="fdg-head">
          <span className="fdg-over">Hvorfor Rådbanken finnes</span>
          <h2 id="fdg-h" className="rb9-serif fdg-title">
            Før det blir <i>glemt</i>
          </h2>
        </div>

        <div data-crawl-stage className="fdg-stage">
          <div className="fdg-col">
            <div data-crawl className="fdg-crawl">
              {KAPITLER.map((k) => (
                <div key={k.n} className="fdg-kap">
                  <span data-crawl-item className="rb9-serif fdg-nr">
                    {k.n}
                  </span>
                  <h3 data-crawl-item className="rb9-serif fdg-kt">
                    {k.t}
                  </h3>
                  <p data-crawl-item className="fdg-p">
                    {k.p}
                  </p>
                  <span
                    data-crawl-item
                    role="img"
                    aria-label={k.alt}
                    className="fdg-gravyr"
                    style={{ width: `min(${k.w}px, 70%)`, aspectRatio: k.ar, backgroundImage: `url(${G}${k.bilde})` }}
                  />
                </div>
              ))}
              <div data-crawl-item className="fdg-sitat">
                <blockquote className="rb9-serif">«Vi må for alt i verden ikke la det dø ut med våre mødre.»</blockquote>
              </div>
            </div>
          </div>
        </div>

        <span aria-hidden="true" data-crawl-hint className="fdg-hint">
          Scroll ↓
        </span>
      </div>
    </section>
  );
}
