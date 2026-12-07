import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Paper } from "@/components/Paper";
import { URTER, getUrt } from "@/lib/urter";

// Urteside (design_handoff_urtesider, Urt.dc.html): én side per urt i
// artikkelen «Islandske urter». Topp i urtens egen dempede tone med navnet
// stort og en herbarium-lapp over bildet, sesong, Island og Norge, Bjørgs
// ord, bruk og de andre urtene. Bygget med .rb9-fargene og -skriftene;
// aksenten er oliven (ENDRING-oliven.md) i stedet for prototypens rust.

export function generateStaticParams() {
  return URTER.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const u = getUrt((await params).slug);
  if (!u) return {};
  return { title: `${u.is} (${u.no.toLowerCase()}) | Islandske urter | Rådbanken`, description: u.ingress };
}

const pad = "clamp(20px,4vw,64px)";
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Des"];
const MONTH_NAMES = ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "desember"];
const label = { fontSize: 11, fontWeight: 600, letterSpacing: ".32em", textTransform: "uppercase", color: "var(--rb9-muted)" } as const;

function rgba(hex: string, a: number) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return `rgba(${r},${g},${b},${a})`;
}

export default async function UrtPage({ params }: { params: Promise<{ slug: string }> }) {
  const u = getUrt((await params).slug);
  if (!u) notFound();

  return (
    <main className="rb9 relative overflow-hidden" style={{ background: "var(--rb9-bg)", color: "var(--rb9-text)" }}>
      <Paper id={`urt-${u.slug}`} variant="light" />
      <div className="relative z-[4]">
        {/* ── Topp */}
        <section className="relative isolate overflow-hidden" style={{ background: u.tone, padding: `clamp(24px,3vw,44px) ${pad} clamp(56px,7vw,104px)` }}>
          {/* Bakgrunnsbildet ligger dust bak: lav opasitet, sepia og uskarpt
              (handoffens verdier), med tonen som gradient over. */}
          {u.bakgrunn && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ zIndex: -2, opacity: 0.55, filter: "sepia(.35) saturate(.65) blur(2px) contrast(.9)" }}>
              {u.bakgrunnHel ? (
                // Zoomet ut: hele bildet i full høyde, midt i toppen, med myke kanter
                // til sidene i stedet for å fylle hele bredden.
                <div
                  className="absolute inset-y-0 left-1/2 -translate-x-1/2"
                  style={{
                    aspectRatio: u.bakgrunnHel,
                    maskImage: "linear-gradient(90deg, transparent 0%, #000 25%, #000 75%, transparent 100%)",
                    WebkitMaskImage: "linear-gradient(90deg, transparent 0%, #000 25%, #000 75%, transparent 100%)",
                  }}
                >
                  <Image src={u.bakgrunn} alt="" fill sizes="60vw" className="object-cover" style={u.bakgrunnSpeil ? { transform: "scaleX(-1)" } : undefined} />
                </div>
              ) : (
                <Image
                  src={u.bakgrunn}
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-cover"
                  style={{ objectPosition: u.bakgrunnPos ?? "center", transform: u.bakgrunnSpeil ? "scaleX(-1)" : undefined }}
                />
              )}
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ zIndex: -1, background: `linear-gradient(90deg, ${u.tone} 0%, ${rgba(u.tone, 0.78)} 40%, ${rgba(u.tone, 0.2)} 100%)` }}
          />
          <div className="mx-auto flex max-w-[1440px] flex-col" style={{ gap: "clamp(24px,3vw,40px)" }}>
            <nav aria-label="Brødsmuler" className="flex flex-wrap gap-2.5" style={{ fontSize: 11, fontWeight: 600, letterSpacing: ".22em", textTransform: "uppercase" }}>
              <Link href="/" className="rb9-link">
                Forside
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/artikkel/islandske-urter" className="rb9-link">
                Islandske urter
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{u.is}</span>
            </nav>
            <div className="relative flex flex-wrap items-center" style={{ gap: "clamp(40px,6vw,104px)" }}>
              <div className="relative flex min-w-0 flex-col" style={{ flex: "1.2 1 420px", gap: "clamp(18px,2vw,28px)" }}>
                <span className="flex items-center gap-4" style={{ fontSize: 12, fontWeight: 500, letterSpacing: ".32em", textTransform: "uppercase" }}>
                  <span aria-hidden="true" style={{ width: 48, height: 1, background: "var(--rb9-text)" }} />
                  Urt {u.nr} av {URTER.length}
                </span>
                <h1 className="rb9-serif m-0 italic" style={{ fontWeight: 300, fontSize: "clamp(64px,9vw,148px)", lineHeight: 0.88, letterSpacing: "-.02em", overflowWrap: "anywhere" }}>
                  {u.is}
                </h1>
                <div className="flex flex-wrap items-baseline" style={{ gap: "6px 18px" }}>
                  <span className="rb9-serif" style={{ fontSize: "clamp(22px,2.4vw,36px)", letterSpacing: ".3em", textTransform: "uppercase" }}>
                    {u.no}
                  </span>
                  <span className="rb9-serif italic" style={{ fontSize: 20 }}>
                    {u.lat}
                  </span>
                </div>
                <p className="rb9-serif m-0 italic" style={{ maxWidth: "40ch", fontSize: "clamp(22px,1.9vw,28px)", lineHeight: 1.35 }}>
                  {u.ingress}
                </p>
              </div>

              <figure className="relative m-0 mx-auto w-full" style={{ flex: "1 1 320px", maxWidth: 460 }}>
                <div style={{ padding: 12, border: "1px solid var(--rb9-text)", borderRadius: "999px 999px 4px 4px", background: "rgba(243,237,226,.35)" }}>
                  <div className="relative overflow-hidden" style={{ aspectRatio: "4/5", borderRadius: "999px 999px 2px 2px", background: "var(--rb9-ph)" }}>
                    {u.bilde ? (
                      <Image src={u.bilde} alt={u.bildeAlt ?? ""} fill priority sizes="(max-width: 900px) 90vw, 460px" className="object-cover" />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="rb9-serif absolute inset-0 flex items-center justify-center italic"
                        style={{ background: u.tone, fontWeight: 300, fontSize: "clamp(140px,16vw,240px)", color: "rgba(43,36,28,.5)" }}
                      >
                        {u.is[0]}
                      </span>
                    )}
                  </div>
                </div>
                {/* Herbarium-lapp over nedre venstre hjørne av bildet. */}
                <div
                  className="absolute flex flex-col gap-2"
                  style={{
                    left: "clamp(-72px,calc(36px - 6vw),-8px)",
                    bottom: "12%",
                    width: "min(260px,72%)",
                    padding: "16px 18px 18px",
                    background: "#f6f0e4",
                    boxShadow: "0 14px 30px -14px rgba(43,36,28,.5)",
                    transform: "rotate(-2.5deg)",
                    fontSize: 12,
                    lineHeight: 1.4,
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute"
                    style={{ top: -10, left: "50%", width: 70, height: 20, transform: "translateX(-50%) rotate(3deg)", background: "rgba(216,203,179,.85)" }}
                  />
                  <span style={{ ...label, fontSize: 10, letterSpacing: ".28em" }}>Herbarium · Nº {u.nr}</span>
                  <span className="rb9-serif italic" style={{ fontSize: 22, lineHeight: 1.1 }}>
                    {u.lat}
                  </span>
                  <dl className="m-0 grid" style={{ gridTemplateColumns: "auto 1fr", gap: "4px 12px", paddingTop: 8, borderTop: "1px solid var(--rb9-line-soft)" }}>
                    <dt style={{ color: "var(--rb9-muted)" }}>Vokser</dt>
                    <dd className="m-0">{u.fakta.vokser}</dd>
                    <dt style={{ color: "var(--rb9-muted)" }}>Plukkes</dt>
                    <dd className="m-0">{u.fakta.plukkes}</dd>
                    <dt style={{ color: "var(--rb9-muted)" }}>Bruk</dt>
                    <dd className="m-0">{u.fakta.brukes}</dd>
                  </dl>
                </div>
              </figure>
            </div>
          </div>
        </section>

        {/* ── Sesong */}
        <section style={{ padding: `clamp(40px,5vw,72px) ${pad}` }}>
          <div className="mx-auto flex max-w-[1200px] flex-col gap-[18px]">
            <div className="flex flex-wrap items-baseline justify-between" style={{ gap: "8px 24px" }}>
              <span style={label}>Når den plukkes</span>
              <span className="rb9-serif italic" style={{ fontSize: 20, color: "var(--rb9-body)" }}>
                {u.fakta.plukkes}
              </span>
            </div>
            <ol aria-label={`Sesong: ${u.sesong.map((m) => MONTH_NAMES[m]).join(", ")}`} className="m-0 grid list-none p-0" style={{ gridTemplateColumns: "repeat(12,minmax(0,1fr))", gap: 4 }}>
              {MONTHS.map((m, i) => {
                const on = u.sesong.includes(i);
                return (
                  <li key={m} aria-hidden="true" className="flex flex-col items-center gap-2">
                    <span className="block w-full rounded-full" style={{ height: "clamp(28px,3vw,44px)", background: on ? "var(--rb9-acc)" : "#e0d6c4" }} />
                    <span style={{ fontSize: "clamp(9px,1vw,11px)", fontWeight: 600, letterSpacing: ".12em", textTransform: "uppercase", color: on ? "var(--rb9-text)" : "var(--rb9-ph-text)" }}>
                      {m}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ── Island og Norge */}
        <section style={{ padding: `0 ${pad} clamp(56px,7vw,104px)` }}>
          <div
            className="mx-auto grid max-w-[1200px]"
            style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))", gap: "clamp(40px,6vw,96px)", paddingTop: "clamp(40px,5vw,72px)", borderTop: "1px solid var(--rb9-line)" }}
          >
            {(
              [
                ["På ", "Island", u.island],
                ["I ", "Norge", u.norge],
              ] as const
            ).map(([pre, land, ps]) => (
              <div key={land} className="flex flex-col gap-[18px]">
                <span style={label}>Historie</span>
                <h2 className="rb9-serif m-0" style={{ fontWeight: 300, fontSize: "clamp(40px,4.2vw,64px)", lineHeight: 1 }}>
                  {pre}
                  <i>{land}</i>
                </h2>
                {ps.map((p) => (
                  <p key={p.slice(0, 24)} className="m-0" style={{ fontSize: 17, lineHeight: 1.8, color: "var(--rb9-body)" }}>
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* ── Bjørgs ord (vises bare når urten har et sitat fra henne) */}
        {u.sitat && (
        <section style={{ padding: `0 ${pad} clamp(56px,7vw,104px)` }}>
          <figure
            className="mx-auto flex max-w-[1100px] flex-wrap items-center"
            style={{ gap: "clamp(24px,4vw,56px)", margin: "0 auto", padding: "clamp(32px,4vw,56px) 0", borderTop: "1px solid var(--rb9-brass)", borderBottom: "1px solid var(--rb9-brass)" }}
          >
            <Image src="/rb9/kvinne-med-ravn.png" alt="" aria-hidden="true" width={404} height={606} className="block h-auto flex-none" style={{ width: "clamp(80px,8vw,120px)" }} />
            <div className="flex flex-col gap-3.5" style={{ flex: "1 1 360px" }}>
              <blockquote className="rb9-serif m-0 italic text-balance" style={{ fontWeight: 300, fontSize: "clamp(30px,3.2vw,50px)", lineHeight: 1.15 }}>
                «{u.sitat}»
              </blockquote>
              <figcaption style={{ ...label, letterSpacing: ".28em" }}>Bjørg, Ravnerådet</figcaption>
            </div>
          </figure>
        </section>
        )}

        {/* ── Bruk */}
        <section style={{ padding: `0 ${pad} clamp(56px,7vw,104px)` }}>
          <div
            className="mx-auto flex max-w-[1200px] flex-wrap items-start"
            style={{ gap: "clamp(32px,5vw,72px)", padding: "clamp(28px,4vw,56px)", background: "#f3ede2", outline: "1px solid var(--rb9-line)", outlineOffset: -10 }}
          >
            <div className="flex flex-col gap-3.5" style={{ flex: "1 1 260px" }}>
              <span style={{ ...label, letterSpacing: ".28em" }}>Tradisjonell bruk</span>
              <h2 className="rb9-serif m-0" style={{ fontWeight: 300, fontSize: "clamp(36px,3.6vw,54px)", lineHeight: 1 }}>
                Slik er den <i>brukt</i>
              </h2>
            </div>
            <ol className="m-0 flex list-none flex-col p-0" style={{ flex: "1.6 1 360px" }}>
              {u.bruk.map((b, i) => (
                <li
                  key={b.tittel}
                  className="grid"
                  style={{ gridTemplateColumns: "44px minmax(0,1fr)", gap: 12, padding: "16px 0", borderBottom: i < u.bruk.length - 1 ? "1px solid var(--rb9-line-soft)" : "none" }}
                >
                  <span className="rb9-serif italic" style={{ fontSize: 28, lineHeight: 1, color: "var(--rb9-acc)" }}>
                    {i + 1}
                  </span>
                  <span className="flex flex-col gap-1">
                    <b className="rb9-serif" style={{ fontWeight: 500, fontSize: 22, lineHeight: 1.2 }}>
                      {b.tittel}
                    </b>
                    <span style={{ fontSize: 15, lineHeight: 1.6, color: "var(--rb9-body)" }}>{b.tekst}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <p className="mx-auto mb-0 mt-4 flex max-w-[1200px] items-start gap-3.5" style={{ fontSize: 14, lineHeight: 1.6, color: "var(--rb9-body2)" }}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" style={{ flex: "none", marginTop: 2, fill: "none", stroke: "var(--rb9-text)", strokeWidth: 1.6, strokeLinecap: "round" }}>
              <circle cx="12" cy="12" r="9" />
              <path d="M12 11v5M12 8h.01" />
            </svg>
            <span>
              <b style={{ fontWeight: 600, color: "var(--rb9-text)" }}>Vær forsiktig:</b> {u.varsel} Dette er tradisjonell bruk, ikke medisinske råd.
            </span>
          </p>
        </section>

        {/* ── Flere urter */}
        <section style={{ padding: `0 ${pad} clamp(72px,9vw,136px)` }}>
          <div className="mx-auto flex max-w-[1200px] flex-col gap-[22px]" style={{ paddingTop: "clamp(32px,4vw,56px)", borderTop: "1px solid var(--rb9-line)" }}>
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="rb9-serif m-0" style={{ fontWeight: 300, fontSize: "clamp(32px,3vw,44px)", lineHeight: 1 }}>
                Flere urter <i>fra hei og fjære</i>
              </h2>
              <Link href="/artikkel/islandske-urter" className="rb9-underline">
                ← Tilbake til artikkelen
              </Link>
            </div>
            <nav aria-label="Urtene i artikkelen" className="flex flex-wrap gap-2.5">
              {URTER.map((o) => {
                const cur = o.slug === u.slug;
                return (
                  <Link
                    key={o.slug}
                    href={`/artikkel/islandske-urter/${o.slug}`}
                    aria-current={cur ? "page" : undefined}
                    className="inline-flex items-center gap-2.5 rounded-full transition-colors"
                    style={{
                      height: 52,
                      padding: "0 22px",
                      border: `1px solid ${cur ? "var(--rb9-text)" : "var(--rb9-line)"}`,
                      background: cur ? "var(--rb9-text)" : "transparent",
                      color: cur ? "var(--rb9-bg)" : "var(--rb9-text)",
                      textDecoration: "none",
                    }}
                  >
                    <span className="rb9-serif italic" style={{ fontSize: 22 }}>
                      {o.is}
                    </span>
                    <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: ".2em", textTransform: "uppercase", opacity: 0.75 }}>{o.no}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </section>
      </div>
    </main>
  );
}
