import Link from "next/link";
import Image from "next/image";
import { Paper } from "@/components/Paper";
import { ArticleShareButton } from "@/components/ArticleShareButton";
import { URTER } from "@/lib/urter";

export const metadata = {
  title: "Islandske urter, og veien til Norge | Rådbanken",
  description: "Bjørg vokste opp med lav i grøten og timian i koppen på Vestfjordene. Nå finner hun de samme plantene i norske fjell.",
};

// Artikkel om Bjørg Bragadottir Thoroddsen, mamma og ansiktet bak
// Ravnerådet. Oppsett fra design_handoff_urtesider («Artikkel Islandske
// urter.dc.html»): åpningsoppslag med innrammet tittel og bilde, ingress,
// tospaltet tekst, sitat, fem urter som lenker til hver sin urteside,
// Island og Norge, oppskrift og videre til Ravnerådet. Tekst fra mine
// gjennomleste utkast og mammas egne opplysninger.

const pad = "clamp(20px,4vw,64px)";
const label = { fontSize: 11, fontWeight: 600, letterSpacing: ".28em", textTransform: "uppercase", color: "var(--rb9-muted)" } as const;

const COMPARE = [
  { t: "Midtsommer", is: "Jónsmessa, med urter og dugg", no: "Sankthans, med bål og blomster under puta" },
  { t: "Mot hoste", is: "Fjallagrös kokt i melk", no: "Islandslav og timian med honning" },
  { t: "Kvann", is: "Hvönn, plukket vilt", no: "Dyrket i kvanngarder i middelalderen" },
  { t: "Plukketur", is: "Grasaferð, hele familien til heis", no: "Bær- og soppturer om høsten" },
  { t: "Tang", is: "Söl, spist rett fra fjæra", no: "Tang og tare til fôr og gjødsel" },
];

const RECIPE = [
  "Ta en neve tørket timian, eller to kvister fersk.",
  "Hell over 3 dl vann som akkurat har sluttet å koke.",
  "Legg lokk over og la trekke i 8 til 10 minutter.",
  "Sil, og søt med en skje honning.",
];

const h3 = { breakAfter: "avoid", margin: "1.4em 0 .5em", fontWeight: 500, fontSize: 28, lineHeight: 1.15, color: "var(--rb9-text)" } as const;

export default function IslandskeUrterPage() {
  return (
    <main className="rb9 relative overflow-hidden" style={{ background: "var(--rb9-bg)", color: "var(--rb9-text)" }}>
      <Paper id="islandske-urter" variant="light" />
      <div className="relative z-[4]">
        {/* ── Åpningsoppslag */}
        <section style={{ padding: `clamp(28px,3.4vw,52px) ${pad} clamp(48px,6vw,88px)` }}>
          <div className="mx-auto flex max-w-[1440px] flex-wrap" style={{ background: "#f3ede2", boxShadow: "0 24px 50px -30px rgba(43,36,28,.45)" }}>
            <div className="flex min-w-0" style={{ flex: "1 1 400px", padding: "clamp(18px,2vw,28px)" }}>
              <div
                className="flex flex-1 flex-col items-center justify-between text-center"
                style={{ gap: "clamp(28px,4vw,56px)", padding: "clamp(36px,5vw,80px) clamp(20px,3vw,48px)", border: "1px solid var(--rb9-line)", outline: "1px solid var(--rb9-line)", outlineOffset: -8 }}
              >
                <span style={{ ...label, letterSpacing: ".32em" }}>Artikkel · Planter &amp; urter</span>
                <div className="flex flex-col items-center gap-1.5">
                  <span className="rb9-serif" style={{ fontWeight: 300, fontSize: "clamp(28px,3vw,46px)", letterSpacing: ".42em", paddingLeft: ".42em", textTransform: "uppercase", lineHeight: 1 }}>
                    Islandske
                  </span>
                  <h1 className="rb9-serif m-0 italic" style={{ fontWeight: 300, fontSize: "clamp(88px,11vw,180px)", lineHeight: 0.85, letterSpacing: "-.02em" }}>
                    <span className="sr-only">Islandske </span>urter
                  </h1>
                  <span className="rb9-serif italic" style={{ fontSize: "clamp(20px,1.8vw,26px)", color: "var(--rb9-body2)", marginTop: 10 }}>
                    og veien til Norge
                  </span>
                </div>
                <p className="rb9-serif m-0" style={{ maxWidth: "30ch", fontSize: "clamp(19px,1.5vw,22px)", lineHeight: 1.4, color: "var(--rb9-body)" }}>
                  Hun vokste opp med lav i grøten og timian i koppen. Nå finner hun de samme plantene i norske fjell.
                </p>
                <div className="flex flex-col items-center gap-2" style={{ paddingTop: 18, borderTop: "1px solid var(--rb9-line)", width: "min(100%,320px)" }}>
                  <span style={{ ...label, fontSize: 10 }}>Om</span>
                  <span className="rb9-serif italic" style={{ fontSize: 19 }}>
                    Bjørg Bragadottir Thoroddsen
                  </span>
                </div>
              </div>
            </div>
            <div className="relative min-w-0" style={{ flex: "1.25 1 460px", minHeight: "clamp(420px,52vw,760px)", background: "#d8b878" }}>
              <Image
                src="/pictures/urter/bjorg-mural.jpg"
                alt="Bjørg med hvitt hår og blå jakke foran et malt blomstermaleri"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 55vw"
                className="object-cover"
                style={{ objectPosition: "68% 30%" }}
              />
            </div>
          </div>
        </section>

        {/* ── Ingress og tekst i to spalter */}
        <section style={{ padding: `0 ${pad} clamp(56px,7vw,104px)` }}>
          <div className="mx-auto flex max-w-[1100px] flex-col" style={{ gap: "clamp(32px,4vw,56px)" }}>
            <p className="rb9-serif mx-auto my-0 max-w-[34ch] text-center italic text-balance" style={{ fontSize: "clamp(28px,2.8vw,42px)", lineHeight: 1.25 }}>
              På Island vokser det lite, men det som vokser, har folk alltid visst hva de skulle bruke til.
            </p>
            <div style={{ columns: "2 320px", columnGap: "clamp(32px,5vw,72px)", fontSize: 17, lineHeight: 1.8, color: "var(--rb9-body)" }}>
              <p className="mb-[1em] mt-0">
                <span className="rb9-serif" style={{ float: "left", fontSize: 88, lineHeight: 0.8, padding: "6px 12px 0 0", color: "var(--rb9-acc)" }}>
                  B
                </span>
                jørg Bragadottir Thoroddsen vokste opp i Patreksfjörður, en liten bygd på Vestfjordene på Island, som en av fem søsken. Som den eldste jenta lærte hun tidlig av
                sin mor: matlaging, og tradisjonene rundt urtene og plantene som ble plukket og brukt gjennom året.
              </p>
              <p className="mb-[1em] mt-0">
                Noe skulle gi nok vitaminer gjennom en kald og mørk vinter. Annet var arvet gjennom generasjoner, til bruk mot sykdom, vondter og plager. Bare fjorten år gammel var
                hun kokk for femten menn på veiarbeid, og visste allerede det meste om hva som skulle til for å gi dem riktig kost og nok næring.
              </p>
              <h2 className="rb9-serif" style={h3}>
                Sommer i heia
              </h2>
              <p className="mb-[1em] mt-0">
                Sommerne på Island er korte og lyse. Det var da familien dro på <i>grasaferð</i>, turer opp i heiene for å plukke fjallagrös, islandslav. Laven ble tørket og brukt
                hele vinteren: i grøt, i melkesuppe, i brød og som te når noen hostet.
              </p>
              <p className="mb-[1em] mt-0">
                Rundt gården vokste <i>blóðberg</i>, den lille arktiske timianen. Den luktet sterkt og ble brukt mye til te, særlig mot forkjølelse. Ryllik, <i>vallhumall</i>, ble lagt på sår, og
                den høye kvannen, <i>hvönn</i>, har vært brukt helt siden landnåmstiden.
              </p>
              <h2 className="rb9-serif" style={h3}>
                Fra tunet og lyngen
              </h2>
              <p className="mb-[1em] mt-0">
                Som barn knasket de mye på <i>surblad</i>. Blåbær ble sanket i mengder og brukt hele året gjennom, og tørkede blåbær var et middel mot løs mage. Kjerringrokk
                ble kokt til te mot urinveisplager, og fotbad i kjerringrokk tok man mot fotvorter.
              </p>
              <p className="mb-[1em] mt-0">
                Karve var mye brukt, særlig mot vondt i magen. Hadde babyen kolikk, kunne moren tygge frøene, og karveavkok ble gitt mot kolikk og magesmerter. Karve var også å
                finne i både brød og kaffe.
              </p>
              <h2 className="rb9-serif" style={h3}>
                Söl fra fjæra
              </h2>
              <p className="mb-[1em] mt-0">
                Det var ikke bare i heia det fantes mat. Ungene gikk ned i fjæra og plukket <i>söl</i>, tang som de knasket på akkurat som sauene. Sauene fikk ikke spise for mye,
                for da fikk melka smak av tang. Men ungene spiste, og fikk sårt tiltrengt C-vitamin mot skjørbuk.
              </p>
              <h2 className="rb9-serif" style={h3}>
                Jónsmessa: natten urtene er sterkest
              </h2>
              <p className="mb-[1em] mt-0">
                Midtsommernatt, <i>Jónsmessunótt</i>, har en egen plass i islandsk folketro. Den natten skulle urtene ha mest kraft, og den som rullet seg naken i duggen, skulle bli
                frisk av plager. Mange plukket urtene sine nettopp da.
              </p>
              <h2 className="rb9-serif" style={h3}>
                De samme plantene, nye navn
              </h2>
              <p className="mb-[1em] mt-0">
                Bjørg kom til Norge som ung, og tok med seg både interessen og kunnskapen. Her fant hun mye av det samme igjen. Islandslav vokser på norske fjellvidder. Kvann var en
                av de første plantene nordmenn dyrket, og ryllik står i hver veikant. Sankthans feires med bål i stedet for dugg, men lyset er det samme.
              </p>
              <p className="m-0">
                Det som har endret seg, er hvor få som vet hva plantene kan brukes til. Derfor deler hun det hun kan, i Ravnerådet og her i Rådbanken.
              </p>
            </div>
          </div>
        </section>

        {/* ── Sitat */}
        <section style={{ padding: `0 ${pad} clamp(56px,7vw,104px)` }}>
          <figure
            className="mx-auto flex max-w-[960px] flex-col items-center gap-[22px] text-center"
            style={{ margin: "0 auto", padding: "clamp(36px,5vw,64px) 0", borderTop: "1px solid var(--rb9-brass)", borderBottom: "1px solid var(--rb9-brass)" }}
          >
            <Image src="/rb9/lovetann-bue.png" alt="" aria-hidden="true" width={228} height={189} className="block h-auto" style={{ width: 64 }} />
            <blockquote className="rb9-serif m-0 max-w-[26ch] italic text-balance" style={{ fontWeight: 300, fontSize: "clamp(34px,3.8vw,58px)", lineHeight: 1.15 }}>
              «Plantene er de samme. Det er bare vi som har glemt hva de heter.»
            </blockquote>
            <figcaption style={label}>Bjørg, Ravnerådet</figcaption>
          </figure>
        </section>

        {/* ── Urtene, hver lenker til sin urteside */}
        <section style={{ padding: `0 ${pad} clamp(56px,7vw,104px)` }} aria-labelledby="iu-fem-h">
          <div className="mx-auto flex max-w-[1440px] flex-col" style={{ gap: "clamp(28px,3vw,44px)" }}>
            <div className="flex flex-wrap items-end justify-between" style={{ gap: "12px 40px" }}>
              <h2 id="iu-fem-h" className="rb9-serif m-0" style={{ fontWeight: 300, fontSize: "clamp(44px,5vw,80px)", lineHeight: 1 }}>
                Urter <i>fra hei og fjære</i>
              </h2>
              <p className="m-0" style={{ maxWidth: "36ch", fontSize: 15, lineHeight: 1.6, color: "var(--rb9-body2)" }}>
                Islandsk navn, norsk navn, og hva de tradisjonelt er brukt til.
              </p>
            </div>
            <ul className="iu-urter m-0 grid list-none p-0" style={{ gap: "clamp(24px,3vw,40px) clamp(16px,2vw,28px)" }}>
              {URTER.map((u) => (
                <li key={u.slug}>
                  <Link href={`/artikkel/islandske-urter/${u.slug}`} className="rb9-link group flex flex-col gap-2.5">
                    <span className="block" style={{ padding: 8, border: "1px solid var(--rb9-line)", borderRadius: "999px 999px 4px 4px" }}>
                      {/* Urter uten eget bilde ennå får urtens tone og
                          forbokstaven i buen i stedet for et tomt felt. */}
                      {u.bilde ? (
                        <span className="relative block overflow-hidden" style={{ aspectRatio: "4/5", borderRadius: "999px 999px 2px 2px", background: "var(--rb9-ph)" }}>
                          <Image src={u.bilde} alt="" fill sizes="(max-width: 640px) 90vw, 260px" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                        </span>
                      ) : (
                      <span
                        aria-hidden="true"
                        className="rb9-serif relative flex items-center justify-center overflow-hidden italic transition-transform duration-500 group-hover:scale-[1.02]"
                        style={{ aspectRatio: "4/5", borderRadius: "999px 999px 2px 2px", background: u.tone, fontWeight: 300, fontSize: "clamp(96px,10vw,150px)", lineHeight: 1, color: "rgba(43,36,28,.55)" }}
                      >
                        {u.is[0]}
                      </span>
                      )}
                    </span>
                    <span className="rb9-serif italic" style={{ fontSize: 26, lineHeight: 1.1 }}>
                      {u.is}
                    </span>
                    <span style={{ ...label, letterSpacing: ".22em" }}>{u.no}</span>
                    <span style={{ fontSize: 15, lineHeight: 1.55, color: "var(--rb9-body)" }}>{u.kort}</span>
                    <span className="self-start" style={{ marginTop: 4, fontSize: 11, fontWeight: 600, letterSpacing: ".22em", textTransform: "uppercase", borderBottom: "1px solid currentColor", paddingBottom: 2 }}>
                      Les mer →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Island og Norge */}
        <section style={{ padding: `0 ${pad} clamp(56px,7vw,104px)` }} aria-labelledby="iu-is-no-h">
          <div className="mx-auto flex max-w-[1100px] flex-col" style={{ gap: "clamp(24px,3vw,36px)" }}>
            <h2 id="iu-is-no-h" className="rb9-serif m-0 text-center" style={{ fontWeight: 300, fontSize: "clamp(40px,4.4vw,68px)", lineHeight: 1 }}>
              Island <i>og</i> Norge
            </h2>
            <div role="table" aria-label="Island og Norge" style={{ borderTop: "1px solid var(--rb9-text)" }}>
              <div role="row" className="iu-row hidden sm:grid" style={{ borderBottom: "1px solid var(--rb9-text)" }}>
                <span role="columnheader" />
                <span role="columnheader" style={{ ...label, color: "var(--rb9-text)", padding: "14px 12px" }}>
                  Island
                </span>
                <span role="columnheader" style={{ ...label, color: "var(--rb9-text)", padding: "14px 12px" }}>
                  Norge
                </span>
              </div>
              {COMPARE.map((c) => (
                <div key={c.t} role="row" className="iu-row grid" style={{ borderBottom: "1px solid var(--rb9-line-soft)", padding: "14px 0" }}>
                  <span role="rowheader" style={{ ...label, letterSpacing: ".2em", padding: "4px 0" }}>
                    {c.t}
                  </span>
                  <span role="cell" className="rb9-serif" style={{ fontSize: 21, lineHeight: 1.3, padding: "4px 12px 4px 0" }}>
                    <span className="sm:hidden" style={{ ...label, fontSize: 10, marginRight: 8 }}>
                      Island
                    </span>
                    {c.is}
                  </span>
                  <span role="cell" className="rb9-serif" style={{ fontSize: 21, lineHeight: 1.3, padding: "4px 12px 4px 0" }}>
                    <span className="sm:hidden" style={{ ...label, fontSize: 10, marginRight: 8 }}>
                      Norge
                    </span>
                    {c.no}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Oppskrift */}
        <section style={{ padding: `0 ${pad} clamp(56px,7vw,104px)` }} aria-labelledby="iu-te-h">
          <div
            className="mx-auto flex max-w-[1100px] flex-wrap items-start"
            style={{ gap: "clamp(32px,5vw,72px)", padding: "clamp(28px,4vw,56px)", background: "#f3ede2", outline: "1px solid var(--rb9-line)", outlineOffset: -10 }}
          >
            <div className="flex flex-col gap-3.5" style={{ flex: "1 1 260px" }}>
              <span style={label}>Bjørgs oppskrift</span>
              <h2 id="iu-te-h" className="rb9-serif m-0" style={{ fontWeight: 300, fontSize: "clamp(36px,3.6vw,54px)", lineHeight: 1 }}>
                Blóðberg-<i>te</i>
              </h2>
              <p className="rb9-serif m-0 italic" style={{ fontSize: 21, lineHeight: 1.35, color: "var(--rb9-body2)" }}>
                Til en kald kveld, eller når halsen begynner å klø.
              </p>
            </div>
            <ol className="m-0 flex list-none flex-col p-0" style={{ flex: "1.4 1 320px" }}>
              {RECIPE.map((s, i) => (
                <li
                  key={s}
                  className="grid"
                  style={{ gridTemplateColumns: "44px minmax(0,1fr)", gap: 12, padding: "14px 0", borderBottom: i < RECIPE.length - 1 ? "1px solid var(--rb9-line-soft)" : "none", fontSize: 16, lineHeight: 1.6 }}
                >
                  <span className="rb9-serif italic" style={{ fontSize: 28, lineHeight: 1, color: "var(--rb9-acc)" }}>
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
          <p className="mx-auto mb-0 mt-4 max-w-[1100px]" style={{ fontSize: 13, lineHeight: 1.55, color: "var(--rb9-muted)" }}>
            Tradisjonell bruk, ikke medisinske råd. Plukk bare planter du er sikker på, og ikke gi honning til barn under ett år.
          </p>
        </section>

        {/* ── Videre til Ravnerådet */}
        <section style={{ padding: `0 ${pad} clamp(72px,9vw,136px)` }}>
          <div
            className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between"
            style={{ gap: "24px 48px", paddingTop: "clamp(32px,4vw,56px)", borderTop: "1px solid var(--rb9-line)" }}
          >
            <div className="flex items-center gap-5">
              <Image src="/rb9/kvinne-med-ravn.png" alt="" aria-hidden="true" width={404} height={606} className="block h-auto" style={{ width: 72 }} />
              <p className="rb9-serif m-0 italic" style={{ maxWidth: "30ch", fontSize: "clamp(22px,2vw,28px)", lineHeight: 1.25 }}>
                Har du spørsmål om urter? Spør i Ravnerådet.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/ravneradet#spor" className="rb9-btn">
                Spør Ravnerådet →
              </Link>
              <div className="flex items-center gap-2.5" style={{ fontSize: 13, color: "var(--rb9-body2)" }}>
                <span>Del artikkelen</span>
                <ArticleShareButton title="Islandske urter, og veien til Norge" />
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
