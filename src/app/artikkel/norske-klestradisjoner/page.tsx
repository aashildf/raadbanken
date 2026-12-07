import Link from "next/link";
import Image from "next/image";
import { Paper } from "@/components/Paper";
import { ArticleShareButton } from "@/components/ArticleShareButton";
import { PrimaryButton } from "@/components/Button";

export const metadata = {
  title: "Norske klestradisjoner: ull, vadmel og lag på lag | Rådbanken",
  description: "Hvordan folk i Norge har holdt varmen opp gjennom tidene, og hva som faktisk virket.",
};

// Norske klestradisjoner (tidligere «Nordisk råd», /artikkel/nordisk-rad
// sendes hit via redirect i next.config.ts). Samme oppsett som før: mørkt
// bånd, innrammet toppbilde, sitat og «Visste du»-boks, men med ekte innhold
// om tradisjonelle klær, ull, strikk og måter å holde varmen på.

const INTRO = [
  "Lenge før fleece og dun var det ulla som holdt folk varme gjennom norske vintre. Sauen ga varme, og det som ble laget av den, ble brukt til det var slitt tynt, så stoppet og brukt igjen.",
  "Klærne var ikke laget for å se pene ut en kald januardag. De skulle tåle vind, våte myrer og lange kvelder i fjøset. Mye av det folk lærte seg den gangen, gjelder fortsatt.",
];

const SECTIONS: { h: string; p: string[] }[] = [
  {
    h: "Vadmel: ulla som tålte vær og vind",
    p: [
      "Vadmel er ullstoff som først ble vevd og så valket, altså bearbeidet i varmt vann til fibrene tovet seg sammen. Stoffet krympet og ble tett, nesten som filt. Det slapp lite vind gjennom, tålte hard bruk og holdt på varmen selv om det ble fuktig.",
      "Bukser, jakker og kofter av vadmel var arbeidsklær for bønder, fiskere og gjetere i flere hundre år.",
    ],
  },
  {
    h: "Strikkepinnene kommer",
    p: [
      "Strikking er yngre i Norge enn mange tror. Før den tid brukte man nålebinding, en eldre teknikk med én nål og korte tråder som ga tette og slitesterke votter og sokker. Strikkingen kom hit på 1600-tallet, blant annet gjennom fine, importerte nattrøyer, og ble etter hvert allemannseie.",
      "På 1800-tallet vokste mønstrene fram som vi i dag ser på som typisk norske. Lusekofta fra Setesdal har fått navnet sitt fra de små, spredte prikkene, «lusene», mellom de store mønsterbordene. I Selbu strikket Marit Gulsethbrudal Emstad stjernerosen inn i et par votter på 1850-tallet, og snart strikket hele bygda for salg.",
      "Tobandsstrikk, der to farger går i hver omgang, var ikke bare pynt. Tråden som ligger løs på baksiden, gir plagget et ekstra lag og fanger luft, så det blir tykkere og varmere enn et ensfarget plagg.",
    ],
  },
  {
    h: "Lag på lag, med ull innerst",
    p: [
      "Det viktigste rådet har aldri endret seg: flere tynne lag holder bedre på varmen enn ett tykt, fordi luften mellom lagene isolerer. Og innerst skal det være ull, fordi ull fortsatt varmer når den blir fuktig av svette eller regn.",
      "Da industrien kom, ble ullundertøy en egen bransje. Devold startet i Ålesund i 1853 og laget klær til fiskere og sjøfolk, og stillongs og ullsokker ble fast utstyr i nesten alle hjem.",
    ],
  },
  {
    h: "Fra vidda: pesk og sennegress",
    p: [
      "Samene på vidda har kanskje den mest gjennomtenkte vinterbekledningen i landet. Pesken, en pels av reinsdyrskinn med hårene ut, stenger kulden ute. Skallene, sko sydd av skinnet fra reinsdyrlegg, ble stappet med sennegress: tørket og banket starr som isolerer og trekker til seg fuktighet.",
      "Om kvelden ble gresset tatt ut og tørket, og neste morgen gikk det tilbake i skoene.",
    ],
  },
];

const WORKED = [
  "Ull innerst, rett mot huden.",
  "Flere tynne lag i stedet for ett tykt.",
  "Votter framfor hansker, så fingrene varmer hverandre.",
  "Lue og skjerf. Det er hode og nakke kulden biter i først.",
  "Tørre klær. Sokker og votter hang over ovnen hver kveld.",
  "Sennegress, høy eller filtsåler i skoene.",
];

const DIDNT = [
  "Bomull innerst. Den suger opp fukt, tørker sakte og blir kald. Friluftsfolk sier fortsatt «bomull dreper».",
  "For trange sko og klær. Når blodet ikke kommer fram, fryser du uansett hvor tykt det er.",
  "Å kle seg for varmt fra start. Den som svetter i oppoverbakken, fryser når en står stille.",
  "Vått tøy som ikke får tørke. Det beste plagget hjelper lite når det er gjennomvått.",
];

// Håndverk-underkategoriene under Kultur (src/lib/categories.ts), med eksempler på
// hva man kan dele. Et sted å begynne, ikke en fullstendig liste.
const CRAFT_TOPICS = [
  { id: "strikking", t: "Strikking", d: "Klassiske mønstre, lusekofter, selbuvotter og mønstrene fra din egen bygd." },
  { id: "bunad", t: "Bunad & folkedrakt", d: "Bunadsøm, stoffvalg, stell og det du har lært av den som sydde før deg." },
  { id: "ull", t: "Ull & spinning", d: "Norsk ull, karding, spinning, saueraser og ulike typer garn." },
  { id: "gamle-plagg", t: "Gamle plagg & søm", d: "Kunnskap, snitt og mønstre fra plagg som nesten ikke lages lenger." },
  { id: "tekstil", t: "Tekstilhåndverk", d: "Veving, broderi, toving og alt annet som gjøres for hånd." },
  { id: "materialer", t: "Materialer & teknikker", d: "Lin, vadmel, skinn, plantefarging og det som holdt folk varme før oss." },
];

const QUOTE ="Det finnes ikke dårlig vær, bare dårlige klær.";

const RELATED = [
  { href: "/artikkel/syrin", title: "Syrin: mer enn en vakker vårduft", readMinutes: 6 },
  { href: "/artikkel/tyttebaer", title: "Tyttebær: naturens egen hostesaft", readMinutes: 5 },
  { href: "/artikkel/fiken", title: "Fiken: en liten frukt med store helsefordeler", readMinutes: 4 },
];

function readMinutes(texts: string[]) {
  const words = texts.join(" ").trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export default function KlestradisjonerArticlePage() {
  const minutes = readMinutes([...INTRO, ...SECTIONS.flatMap((s) => s.p), ...WORKED, ...DIDNT]);

  return (
    <main className="relative" style={{ background: "#EFEADE" }}>
      {/* Mørkt bånd bak toppen av siden, ned til omtrent midten av
          toppbildet. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 overflow-hidden" style={{ height: 420, background: "#111110" }}>
        <Paper id="klaer-band" variant="dark" mottle={false} />
      </div>

      <article className="relative">
        <Paper id="klaer-paper" variant="light" />

        <header className="relative z-10 mx-auto flex max-w-[900px] flex-col items-center gap-4 px-5 pb-10 pt-14 text-center sm:pt-[56px]">
          <ol className="m-0 flex list-none justify-center gap-2 p-0 text-[13px]" style={{ color: "#cdc6b4" }} aria-label="Brødsmuler">
            <li>
              <Link href="/" className="transition-colors hover:text-[#a93415]">
                Forside
              </Link>
            </li>
            <li className="before:mr-2 before:content-['/'] before:text-[#6d685c]" style={{ color: "#cdc6b4" }}>
              Norske klestradisjoner
            </li>
          </ol>
          <p className="font-lora m-0 text-[clamp(16px,1.4vw,20px)] font-medium uppercase leading-[1.2] tracking-[0.16em]" style={{ color: "#d4c9b3" }}>
            Norske klestradisjoner
          </p>
          <h1 className="font-lora m-0 text-[clamp(38px,4.6vw,64px)] leading-[1.06] tracking-[-0.01em] text-balance" style={{ color: "#f5eee0" }}>
            Ull, vadmel og lag på lag
          </h1>
          <p className="m-0 max-w-[60ch] text-[clamp(18px,1.5vw,21px)] leading-[1.55] text-pretty" style={{ color: "#d9d2c1" }}>
            Hvordan folk i Norge har holdt varmen opp gjennom tidene, og hva som faktisk virket.
          </p>
          <p className="m-0 text-[13px]" style={{ color: "#cdc6b4" }}>
            {minutes} min lesing
          </p>
        </header>

        <figure className="relative z-10 mx-auto max-w-[1240px] px-5" style={{ paddingInline: "clamp(20px,3vw,40px)" }}>
          <div className="relative aspect-[16/8] rounded-[2px] p-2.5" style={{ background: "#EFEADE", boxShadow: "inset 0 0 0 2px #6d685c, 0 24px 48px rgba(17,17,16,.22)" }}>
            <div className="relative h-full w-full overflow-hidden">
              <Image
                src="/pictures/skibilde.png"
                alt="To skiløpere i gammel, svart-hvitt vinterstemning"
                fill
                sizes="(max-width: 1280px) 100vw, 1240px"
                className="object-cover"
                style={{ filter: "grayscale(1) contrast(1.05) sepia(.08)" }}
                priority
              />
            </div>
          </div>
          <figcaption className="mt-2.5 text-center text-[13px]" style={{ color: "#4a473f" }}>
            Vinterklær fra før fleece og dun.
          </figcaption>
        </figure>

        <div className="relative z-10 mx-auto mt-14 max-w-[calc(68ch+40px)] px-5 text-[18px] leading-[1.75]" style={{ color: "#111110" }}>
          <p className="m-0 first-letter:float-left first-letter:mr-[0.12em] first-letter:mt-[0.06em] first-letter:font-lora first-letter:text-[4.6em] first-letter:leading-[0.8] first-letter:text-[#111110]">
            {INTRO[0]}
          </p>
          {INTRO.slice(1).map((p, i) => (
            <p key={i} className="mt-5">
              {p}
            </p>
          ))}

          {SECTIONS.map((s, i) => (
            <section key={s.h} className="mt-12">
              <h2 className="font-lora m-0 text-[clamp(26px,2.4vw,32px)] leading-[1.15] text-balance" style={{ color: "#111110" }}>
                {s.h}
              </h2>
              {s.p.map((p, j) => (
                <p key={j} className="mt-4">
                  {p}
                </p>
              ))}
              {/* Sitatet midt i teksten, etter strikke-delen. */}
              {i === 1 && (
                <figure className="relative my-10 rounded-[2px] px-10 py-11 text-center sm:px-[52px]" style={{ background: "#111110" }}>
                  <blockquote className="font-lora m-0 text-[clamp(24px,2.4vw,30px)] leading-[1.35] text-balance" style={{ color: "#f5eee0" }}>
                    «{QUOTE}»
                  </blockquote>
                  <figcaption className="mt-4 text-[13px] uppercase tracking-[0.2em]" style={{ color: "#cdc6b4" }}>
                    Ordtak
                  </figcaption>
                </figure>
              )}
            </section>
          ))}

          {/* Hva som virket, og hva som ikke gjorde det: to lister side om
              side på bred skjerm, under hverandre på mobil. */}
          <section className="mt-14 pt-10" style={{ borderTop: "1px solid #cdc6b4" }} aria-labelledby="klaer-virket-h">
            <h2 id="klaer-virket-h" className="font-lora m-0 text-[clamp(26px,2.4vw,32px)] leading-[1.15]" style={{ color: "#111110" }}>
              Hva som funket, og hva som ikke gjorde det
            </h2>
            <div className="mt-8 grid gap-10 sm:grid-cols-2 sm:gap-12">
              <div>
                <p className="font-lora m-0 text-[15px] font-medium uppercase tracking-[0.16em]" style={{ color: "#4a4b36" }}>
                  Det som virket
                </p>
                <ul className="m-0 mt-4 flex list-none flex-col gap-3 p-0 text-[17px] leading-[1.55]">
                  {WORKED.map((t) => (
                    <li key={t} className="pl-5" style={{ textIndent: "-1.25rem" }}>
                      <span aria-hidden="true" className="inline-block w-5" style={{ textIndent: 0, color: "#4a4b36" }}>
                        +
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-lora m-0 text-[15px] font-medium uppercase tracking-[0.16em]" style={{ color: "#6d685c" }}>
                  Det som ikke virket
                </p>
                <ul className="m-0 mt-4 flex list-none flex-col gap-3 p-0 text-[17px] leading-[1.55]">
                  {DIDNT.map((t) => (
                    <li key={t} className="pl-5" style={{ textIndent: "-1.25rem" }}>
                      <span aria-hidden="true" className="inline-block w-5" style={{ textIndent: 0, color: "#6d685c" }}>
                        −
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <aside className="relative mt-14 rounded-[6px] p-1.5" style={{ boxShadow: "inset 0 0 0 1.5px #6d685c" }}>
            <div className="flex flex-col gap-2 px-6 py-6 sm:px-7">
              <p className="font-lora m-0 text-[17px] font-medium uppercase tracking-[0.16em]" style={{ color: "#6d685c" }}>
                Visste du?
              </p>
              <p className="m-0 text-[17px] leading-[1.6]">
                Bunaden slik vi kjenner den, er yngre enn mange tror. Mange bunader ble rekonstruert eller laget
                rundt 1900, inspirert av gamle festdrakter. Det folk faktisk gikk i til hverdags, var enklere klær
                av vadmel, lin og strikk.
              </p>
            </div>
          </aside>

          {/* Oppfordring til leserne: håndverk-emnene ligger under Kultur,
              og lenker dit. Ingen nummerering, så det ikke ser
              ut som en lukket liste; «Annet» er alltid et valg i skjemaet. */}
          <section className="mt-16 pt-10" style={{ borderTop: "1px solid #cdc6b4" }} aria-labelledby="klaer-del-h">
            <p className="font-lora m-0 text-[15px] font-medium uppercase tracking-[0.16em]" style={{ color: "#4a4b36" }}>
              Håndverk
            </p>
            <h2 id="klaer-del-h" className="font-lora m-0 mt-3 text-[clamp(28px,2.8vw,38px)] leading-[1.12] text-balance" style={{ color: "#111110" }}>
              Har du lært det av mor, mormor eller nabokona?
            </h2>
            <p className="m-0 mt-4">
              Under Kultur samler vi tips, råd og oppskrifter om håndverk, og noen ligger der allerede. Emnene under er et sted å begynne, ikke en grense: kan du noe annet, velger du bare «Annet» når
              du deler.
            </p>
            <ul className="m-0 mt-8 grid list-none gap-x-12 gap-y-2 p-0 sm:grid-cols-2">
              {CRAFT_TOPICS.map((topic) => (
                <li key={topic.id}>
                  <Link
                    href={`/kategori/kultur?emne=${topic.id}`}
                    className="group flex flex-col gap-1 py-3 no-underline"
                    style={{ borderBottom: "1px solid #d9d2c1", color: "inherit" }}
                  >
                    <span className="font-lora flex items-baseline justify-between gap-4 text-[20px] leading-[1.25]" style={{ color: "#111110" }}>
                      <span className="underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-[#4a4b36]">{topic.t}</span>
                      <span aria-hidden="true" className="text-[16px] transition-transform group-hover:translate-x-1" style={{ color: "#4a4b36" }}>
                        →
                      </span>
                    </span>
                    <span className="text-[16px] leading-[1.55]" style={{ color: "#4a473f" }}>
                      {topic.d}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <PrimaryButton href="/del-rad?emne=strikking">Del et tips →</PrimaryButton>
              <Link href="/kategori/kultur" className="text-[15px] font-semibold no-underline transition-opacity hover:opacity-75" style={{ color: "#111110", borderBottom: "2px solid #4a4b36" }}>
                Se alt i Kultur
              </Link>
            </div>
          </section>
        </div>

        <footer className="relative z-10 mx-auto mt-12 flex max-w-[calc(68ch+40px)] flex-wrap items-center justify-between gap-4 px-5 pt-6" style={{ borderTop: "1px solid #d9d2c1" }}>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {["Ull", "Strikking", "Vinter"].map((tag) => (
              <li key={tag}>
                <span
                  className="inline-flex rounded-[2px] px-[13px] py-[9px] font-figtree text-[13px] font-semibold"
                  style={{ boxShadow: "inset 0 0 0 1px #cdc6b4", color: "#111110" }}
                >
                  {tag}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2.5 text-[13px]" style={{ color: "#4a473f" }}>
            <span>Del artikkelen</span>
            <ArticleShareButton title="Norske klestradisjoner: ull, vadmel og lag på lag" />
          </div>
        </footer>
      </article>

      {/* Les også: ekte lenker til de andre artiklene. */}
      <section className="relative overflow-hidden" style={{ background: "#EFEADE", borderTop: "1px solid #d9d2c1" }}>
        <Paper id="klaer-more" variant="light" />
        <div className="relative z-10 mx-auto flex flex-col gap-6" style={{ maxWidth: 1480, paddingInline: "clamp(20px,3vw,40px)", paddingBlock: "64px 72px" }}>
          <h2 className="font-lora m-0 text-[clamp(16px,1.4vw,20px)] font-medium uppercase leading-[1.2] tracking-[0.16em]" style={{ color: "#6d685c" }}>
            Les også
          </h2>
          <ul className="m-0 grid list-none gap-7 p-0" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,300px),1fr))" }}>
            {RELATED.map((item) => (
              <li key={item.href}>
                <article className="flex flex-col gap-2">
                  <span className="font-figtree text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: "#4a473f" }}>
                    Artikkel
                  </span>
                  <h3 className="font-lora m-0 text-xl leading-[1.2] text-balance" style={{ color: "#111110" }}>
                    <Link href={item.href} className="text-inherit no-underline transition-colors hover:text-[#a93415]">
                      {item.title}
                    </Link>
                  </h3>
                  <p className="m-0 text-[13px]" style={{ color: "#4a473f" }}>
                    {item.readMinutes} min lesing
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
