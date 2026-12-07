import Image from "next/image";
import Link from "next/link";
import { SeedWindLink } from "./SeedWindLink";

// De øvrige nye seksjonene fra design_handoff_radbanken_v9: Bla etter tema,
// Ravnerådet (diskusjon), Artikkel, Del et råd og kolofonen. Lagt til ved
// siden av de eksisterende seksjonene, ikke i stedet for dem.

const pad = "clamp(20px,4vw,64px)";

function SectionTop({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div
      className="rb9-sectop mx-auto flex max-w-[1440px] flex-wrap"
      style={{ gap: "clamp(40px,6vw,104px)", paddingTop: "clamp(48px,6vw,88px)", borderTop: "1px solid var(--rb9-line)", ...style }}
    >
      {children}
    </div>
  );
}

// ── Bla etter tema: kategoriene i buede rammer, med Rådbankens egne bilder.
export function Rb9Tema({ topics }: { topics: { id: string; name: string; count: number; image: string }[] }) {
  return (
    <section aria-labelledby="rb9-tema-h" style={{ padding: `clamp(64px,8vw,128px) ${pad}` }}>
      <div className="mx-auto flex max-w-[1440px] flex-col" style={{ gap: "clamp(32px,4vw,56px)" }}>
        <div className="flex flex-wrap items-end justify-between" style={{ gap: "16px 48px" }}>
          <h2 id="rb9-tema-h" className="rb9-serif m-0" style={{ fontWeight: 300, fontSize: "clamp(44px,5vw,80px)", lineHeight: 1, letterSpacing: "-.01em" }}>
            Bla etter <i>tema</i>
          </h2>
          <p className="m-0" style={{ maxWidth: "36ch", fontSize: 15, lineHeight: 1.6, color: "var(--rb9-body2)" }}>
            Fra mormors hostesaft til hvordan du får lukten ut av joggeskoene.
          </p>
        </div>
        <div className="rb9-tema-grid">
          {topics.map((t) => (
            <Link key={t.id} href={`/kategori/${t.id}`} className="rb9-link flex flex-col items-center gap-3.5 text-center">
              <span className="block w-full" style={{ padding: 8, border: "1px solid var(--rb9-line)", borderRadius: "999px 999px 4px 4px" }}>
                <span className="rb9-arch__inner block" style={{ aspectRatio: "4/5" }}>
                  <Image src={t.image} alt="" fill sizes="(max-width: 900px) 50vw, 25vw" className="object-cover" />
                </span>
              </span>
              <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: ".26em", textTransform: "uppercase" }}>{t.name}</span>
              <span className="rb9-serif italic" style={{ marginTop: -8, fontSize: 17, color: "var(--rb9-muted)" }}>
                {t.count > 0 ? `${t.count.toLocaleString("nb-NO")} råd` : "Kommer snart"}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Ravnerådet (diskusjon). Bildet, logoen og knappen leder til
// /ravneradet, der man kan spørre og svare.
export function Rb9Ravneradet() {
  return (
    <section aria-label="Ravnerådet" style={{ padding: `0 ${pad} clamp(64px,8vw,128px)` }}>
      <SectionTop>
        <div className="flex flex-col items-start gap-[22px]" style={{ flex: "1 1 320px", maxWidth: 460 }}>
          <Link href="/ravneradet" className="block transition-opacity hover:opacity-90" aria-label="Til Ravnerådet">
            <Image src="/rb9/kvinne-med-ravn.png" alt="Eldre kvinne med en ravn på skulderen" width={404} height={606} className="block h-auto" style={{ width: "clamp(160px,16vw,240px)" }} />
          </Link>
          <span className="rb9-label">Diskusjon</span>
          <h2 className="m-0" style={{ lineHeight: 0 }}>
            <Link href="/ravneradet" className="block">
              <Image src="/rb9/ravneradet-logo.png" alt="Ravnerådet" width={1139} height={254} className="block h-auto" style={{ width: "clamp(240px,26vw,420px)" }} />
            </Link>
          </h2>
          <p className="rb9-serif m-0 italic" style={{ fontSize: "clamp(21px,1.8vw,26px)", lineHeight: 1.35, color: "var(--rb9-body2)" }}>
            Fant du ikke rådet? Spør dem som vet. De beste svarene får plass i arkivet.
          </p>
          <Link href="/ravneradet#spor" className="rb9-btn relative" style={{ marginTop: 72 }}>
            <Image
              src="/rb9/ravn-sittende.png"
              alt=""
              aria-hidden="true"
              width={129}
              height={257}
              className="pointer-events-none absolute h-auto"
              style={{ right: 20, bottom: "calc(100% - 8px)", width: 46 }}
            />
            Spør Ravnerådet →
          </Link>
        </div>
        <div className="flex min-w-0 flex-col justify-center gap-4" style={{ flex: "1.6 1 460px" }}>
          <p className="rb9-serif m-0" style={{ fontWeight: 500, fontSize: "clamp(22px,2vw,30px)", lineHeight: 1.25 }}>
            Still et spørsmål, og få svar fra folk som har prøvd.
          </p>
          <p className="m-0" style={{ maxWidth: "52ch", fontSize: 16, lineHeight: 1.7, color: "var(--rb9-body)" }}>
            Alle kan spørre, og alle kan svare. Les hva andre lurer på, og hjelp noen videre med det du vet.
          </p>
        </div>
      </SectionTop>
    </section>
  );
}

// ── Artikkel: «Mormors urtehage i Lyngen», tekst fra design_handoff_radbanken_v9.
// Selve artikkelen finnes ikke som side ennå, så teaseren har ingen lenke.
export function Rb9Artikkel() {
  return (
    <section id="artikler" aria-labelledby="rb9-art-h" style={{ padding: `0 ${pad} clamp(64px,8vw,128px)` }}>
      <SectionTop style={{ alignItems: "center" }}>
        <div className="relative min-w-0 overflow-hidden" style={{ flex: "1 1 380px", aspectRatio: "4/5", maxWidth: 620, background: "var(--rb9-ph)" }}>
          <Image src="/rb9/urtehage.png" alt="Kvinne som ligger i gresset blant hvitveis, med blomster i hendene" fill sizes="(max-width: 900px) 100vw, 620px" className="object-cover" />
        </div>
        <div className="flex min-w-0 flex-col gap-[22px]" style={{ flex: "1 1 380px", maxWidth: 560 }}>
          <span className="rb9-label">Artikkel · Planter &amp; urter</span>
          <h2 id="rb9-art-h" className="rb9-serif m-0 text-balance" style={{ fontWeight: 300, fontSize: "clamp(44px,5vw,80px)", lineHeight: 1, letterSpacing: "-.01em" }}>
            Mormors <i>urtehage</i> i Lyngen
          </h2>
          <p className="rb9-serif m-0 italic" style={{ fontSize: "clamp(21px,1.8vw,26px)", lineHeight: 1.35, color: "var(--rb9-body2)" }}>
            Ryllik mot sår, kamille mot uro og timian mot hoste. Hun har dyrket det samme i femti år.
          </p>
          <p className="m-0" style={{ fontSize: 16, lineHeight: 1.75, color: "var(--rb9-body)" }}>
            <span className="rb9-serif" style={{ float: "left", fontSize: 76, lineHeight: 0.78, padding: "6px 10px 0 0", color: "var(--rb9-acc)" }}>
              D
            </span>
            et begynte med en håndfull frø fra hennes egen mor. I dag er hagen et levende oppslagsverk, og naboene kommer fortsatt innom når noe skranter.
          </p>
        </div>
      </SectionTop>
    </section>
  );
}

// ── Del et råd: buet bilde med en papirlapp formet som et lite skjema.
export function Rb9DelEtRad() {
  return (
    <section aria-labelledby="rb9-del-h" style={{ padding: `0 ${pad} clamp(72px,9vw,144px)` }}>
      <SectionTop style={{ alignItems: "center", justifyContent: "center", paddingTop: "clamp(56px,7vw,104px)" }}>
        <figure className="relative m-0" style={{ flex: "0 1 380px", minWidth: 260 }}>
          <div className="rb9-arch" style={{ padding: 10 }}>
            <div className="rb9-arch__inner" style={{ aspectRatio: "4/5" }}>
              <Image src="/rb9/vetdunoe.png" alt="Retrotegnede ansikter som titter forbløffet inn fra kantene" fill sizes="380px" className="object-cover" />
            </div>
          </div>
          <Link
            href="/del-rad"
            className="rb9-note gap-3"
            style={
              {
                right: "clamp(-64px,calc(36px - 6vw),-8px)",
                bottom: "14%",
                width: "min(250px,70%)",
                padding: "18px 20px 20px",
                "--rot": "2.5deg",
                "--rot-hover": "1deg",
              } as React.CSSProperties
            }
          >
            <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: ".24em", textTransform: "uppercase", color: "var(--rb9-muted)" }}>Mitt råd mot</span>
            <span className="rb9-serif italic" style={{ height: 30, borderBottom: "1px solid var(--rb9-text)", fontSize: 22, color: "var(--rb9-ph-text)" }}>
              …
            </span>
            <span style={{ height: 22, borderBottom: "1px solid var(--rb9-line-soft)" }} />
            <span style={{ height: 22, borderBottom: "1px solid var(--rb9-line-soft)" }} />
          </Link>
        </figure>
        <div className="flex min-w-0 flex-col items-start gap-6" style={{ flex: "1 1 420px", maxWidth: 600 }}>
          <span className="flex items-center gap-4" style={{ fontSize: 12, fontWeight: 500, letterSpacing: ".32em", textTransform: "uppercase", color: "var(--rb9-muted)" }}>
            <span aria-hidden="true" style={{ width: 48, height: 1, background: "var(--rb9-brass)" }} />
            Del et råd
          </span>
          <h2 id="rb9-del-h" className="rb9-serif m-0 text-balance" style={{ fontWeight: 300, fontSize: "clamp(48px,5.6vw,92px)", lineHeight: 0.98, letterSpacing: "-.01em" }}>
            Vet du noe andre <i>burde</i> vite?
          </h2>
          <p className="rb9-serif m-0 italic" style={{ maxWidth: "42ch", fontSize: "clamp(21px,1.8vw,26px)", lineHeight: 1.35, color: "var(--rb9-body2)" }}>
            Skriv det slik du ville forklart det til en venn. Folket avgjør om det virker.
          </p>
          <SeedWindLink href="/del-rad" className="rb9-btn" style={{ marginTop: 8 }}>
            Del rådet ditt →
          </SeedWindLink>
          {/* Ukens utfordring, slått sammen med Del et råd: ukens spørsmål som en
              konkret inngang til å dele. */}
          <Link href="/del-rad" className="rb9-link mt-4 flex w-full flex-col gap-1.5" style={{ maxWidth: 460, paddingTop: 18, borderTop: "1px solid var(--rb9-line)" }}>
            <span className="rb9-label">Ukens utfordring</span>
            <span className="rb9-serif" style={{ fontWeight: 500, fontSize: "clamp(22px,1.9vw,28px)", lineHeight: 1.2 }}>
              Har du et tips mot tørre vinterhender?
            </span>
            <span style={{ fontSize: 15, lineHeight: 1.55, color: "var(--rb9-body2)" }}>
              Del det du pleier å gjøre når kulda tar på huden. <span style={{ color: "var(--rb9-acc)", fontWeight: 500 }}>Del et tips →</span>
            </span>
          </Link>
        </div>
      </SectionTop>
    </section>
  );
}

// ── Kolofon: seglet med én linje under.
export function Rb9Kolofon() {
  return (
    <section aria-label="Kolofon" style={{ padding: `0 ${pad} clamp(48px,6vw,88px)` }}>
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-[18px] text-center">
        <Image src="/rb9/segl.png" alt="Seglet med løvetann i bue" width={511} height={572} className="block h-auto" style={{ width: "clamp(150px,14vw,210px)" }} />
        <p className="rb9-serif m-0 italic" style={{ maxWidth: "32ch", fontSize: "clamp(20px,1.7vw,24px)", lineHeight: 1.35, color: "var(--rb9-body2)" }}>
          Kjerringråd og kunnskap, samlet, prøvd og vurdert av folk flest.
        </p>
      </div>
    </section>
  );
}
