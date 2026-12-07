import Image from "next/image";
import Link from "next/link";

// "Artikler": tre kort med bilde 4/3, kicker i Ember, tittel i Alegreya og
// ingress. Klestradisjoner-kortet bruker skibildet i svart-hvitt, som på
// artikkelsiden. Artiklene er Rådbankens egne (src/app/artikkel/*), med
// titlene og ingressene fra sidenes egen metadata. Ukens boktips kan stå
// ved siden av (aside), siden begge deler er lesestoff. Lesetid er utelatt,
// siden den ikke finnes for alle.
const ARTICLES = [
  {
    href: "/artikkel/tyttebaer",
    kicker: "Planter & urter",
    title: "Naturens egen hostesaft",
    lead: "Hvorfor ublandet tyttebærsaft har vært et husråd mot hoste og sår hals i generasjoner.",
    image: "/pictures/menupictures/tyytebaer_pexels-sandra-seitamaa-89384773-9669197.jpg",
  },
  {
    href: "/artikkel/norske-klestradisjoner",
    kicker: "Kultur",
    title: "Norske klestradisjoner: ull, vadmel og lag på lag",
    lead: "Hvordan folk i Norge har holdt varmen opp gjennom tidene, og hva som faktisk virket.",
    image: "/pictures/skibilde.png",
    // Gammelt vinterbilde, holdt i svart-hvitt som på artikkelsiden.
    grayscale: true,
  },
  {
    href: "/artikkel/syrin",
    kicker: "Planter & urter",
    title: "Syrin, mer enn en vakker vårduft",
    lead: "Syrinblomster er spiselige og fulle av virkestoffer, tradisjonelt brukt mot uro, urolig mage og irritert hud.",
    image: "/pictures/syrin2_pexels-jovanvasiljevic-24388204.jpg",
  },
] as const;

export function RavnArticles({ aside }: { aside?: React.ReactNode }) {
  return (
    <section className="ravn-section" style={{ paddingTop: "clamp(56px,7vw,104px)" }} aria-labelledby="ravn-articles-h">
      <div className="ravn-wrap">
        <div className="ravn-head">
          <h2 id="ravn-articles-h" className="ravn-h2">
            Artikler
          </h2>
          <span className="ravn-meta">Artikler om planter, urter og det vi ikke må glemme</span>
        </div>
        <div className="ravn-art-layout">
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,240px),1fr))", gap: "clamp(20px,2.4vw,36px)" }}>
          {ARTICLES.map((a) => (
            <Link key={a.href} href={a.href} className="group flex flex-col gap-3.5" style={{ color: "var(--ravn-ink)", textDecoration: "none" }}>
              <span className="relative block overflow-hidden" style={{ aspectRatio: "4/3", borderRadius: 6, background: "var(--ravn-sand)" }}>
                <Image
                  src={a.image}
                  alt=""
                  fill
                  sizes="(max-width: 720px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                  style={"grayscale" in a && a.grayscale ? { filter: "grayscale(1) contrast(1.05) sepia(.08)" } : undefined}
                />
              </span>
              <span style={{ fontSize: 13, fontWeight: 600, color: "var(--ravn-muted)" }}>{a.kicker}</span>
              <span
                className="ravn-serif group-hover:underline"
                style={{ fontSize: "clamp(24px,2vw,30px)", fontWeight: 500, lineHeight: 1.15, textWrap: "balance", textDecorationColor: "var(--ravn-ember)", textDecorationThickness: 3, textUnderlineOffset: 5 }}
              >
                {a.title}
              </span>
              <span style={{ fontSize: 16, lineHeight: 1.55, color: "var(--ravn-text3)" }}>{a.lead}</span>
            </Link>
          ))}
        </div>
        {aside && <aside className="ravn-art-aside">{aside}</aside>}
        </div>
      </div>
    </section>
  );
}
