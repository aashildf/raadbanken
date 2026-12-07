// Håndverk (under Kultur): problem-dokumentene og noen startråd per
// underkategori, så emnene ikke er tomme når de lanseres. slug må matche problemSlugs i
// src/lib/categories.ts.
export const HANDVERK_PROBLEMS: { slug: string; name: string }[] = [
  { slug: "strikketradisjoner", name: "Strikking" },
  { slug: "bunadsom", name: "Bunad & folkedrakt" },
  { slug: "ull-og-spinning", name: "Ull & spinning" },
  { slug: "gamle-klesplagg", name: "Gamle plagg & søm" },
  { slug: "tekstilhandverk", name: "Tekstilhåndverk" },
  { slug: "tradisjonelle-materialer", name: "Materialer & teknikker" },
];

export const HANDVERK_REMEDIES: Record<string, { title: string; description: string }[]> = {
  strikketradisjoner: [
    {
      title: "Fang inn tråden i tobandsstrikk",
      description:
        "Når du strikker med to farger, ligger tråden du ikke bruker løst på baksiden. Fang den inn rundt hver femte maske, så blir det ingen lange løkker som hekter seg fast. Det er slik lusekofter og selbuvotter blir tykke og varme.",
    },
    {
      title: "Strikk vottene store og tov dem",
      description:
        "Strikk vottene en størrelse for store i ren ull, vask dem i varmt såpevann og gni dem mot hverandre til de krymper. Da blir de tette, vindtette og varme, slik gamle tovede votter var.",
    },
    {
      title: "Sy før du klipper opp kofta",
      description:
        "Kofter ble ofte strikket rundt som et rør, og forstykket og ermhullene klippet opp etterpå. Sy to rader tett søm på hver side av klippelinjen før du klipper, så rakner ikke maskene.",
    },
  ],
  bunadsom: [
    {
      title: "Damp bunaden i stedet for å stryke",
      description:
        "Ullstoffet i bunader tåler dårlig et varmt strykejern rett på. Heng bunaden på badet mens du dusjer, eller damp den med et fuktig klede mellom strykejernet og stoffet.",
    },
    {
      title: "Luft bunaden, ikke vask den",
      description:
        "Heng bunaden ut på en tørr, overskyet dag. Ull renser seg mye selv, og de fleste flekker kan tas forsiktig med en fuktig klut. Send den til rens bare når det virkelig trengs.",
    },
    {
      title: "Oppbevar bunaden i bomullspose",
      description:
        "La bunaden henge i en pustende pose av bomull, ikke plast, og legg ved sedertre eller lavendel mot møll. Sølvet pakkes for seg i syrefritt silkepapir så det ikke blir mørkt.",
    },
  ],
  "ull-og-spinning": [
    {
      title: "Vask råull uten å røre",
      description:
        "Legg råulla i lunkent vann med litt oppvaskmiddel og la den ligge i ro. Rører du i den eller bytter temperatur brått, tover den seg. Skyll i vann med samme temperatur.",
    },
    {
      title: "Kard ulla før du spinner",
      description:
        "Trekk ulla mellom to karder til fibrene ligger luftig og parallelt. Godt kardet ull gir en jevnere tråd, enten du spinner på rokk eller med håndten.",
    },
    {
      title: "Spælsau til slitesterkt garn",
      description:
        "Spælsauen, den gamle norske korthalesauen, har lang, blank dekkull og myk bunnull. Garn av spælsau er sterkt og passer godt til kofter, votter og vevde tepper.",
    },
  ],
  "gamle-klesplagg": [
    {
      title: "Stopp sokkene over en stoppesopp",
      description:
        "Legg en stoppesopp, eller et egg av tre, inn i sokken under hullet. Sy først tråder på langs over hullet, og vev deretter på tvers. Sokken varer i mange år til.",
    },
    {
      title: "Vend skjortekragen",
      description:
        "Når kragen på en skjorte er slitt, sprett den løs og sy den på igjen med vrangsiden ut. Det var vanlig sparsomhet før, og skjorta får mange år til.",
    },
    {
      title: "Lapp med stoff fra sømmonnet",
      description:
        "Gamle plagg hadde ofte romslige sømmonn. Klipp lappen derfra, så får den samme farge og like mye falming som resten av plagget.",
    },
  ],
  tekstilhandverk: [
    {
      title: "Tov med varmt såpevann",
      description:
        "Legg ulla i tynne lag på kryss, dryss over varmt såpevann og gni lett med flat hånd. Øk trykket etter hvert som ulla henger sammen, og skyll til slutt i kaldt vann.",
    },
    {
      title: "Klipp brodertråden kort",
      description:
        "Klipp brodergarnet ikke lenger enn fra fingertuppene til albuen. Lengre tråd tvinner seg, slites og lager knuter.",
    },
    {
      title: "Begynn med brikkevev",
      description:
        "Brikkevev trenger bare noen firkantede brikker med hull i hjørnene. Det er en fin måte å lære veving på, og teknikken har vært brukt i Norden siden vikingtiden.",
    },
  ],
  "tradisjonelle-materialer": [
    {
      title: "Farg ull gul med bjørkeblader",
      description:
        "Bjørkeblader gir gule farger på ull. Beis ulla med alun først, så tar fargen bedre og holder seg lenger.",
    },
    {
      title: "Lin blir mykere for hver vask",
      description:
        "Lin er sterkt, kjølig og blir mykere jo mer det brukes. Det ble brukt til skjorter, sengetøy og håndklær lenge før bomull kom.",
    },
    {
      title: "Smør skinnet med fett",
      description:
        "Skinnplagg og skinnsko holdes myke og tette ved å smøre dem inn med ullfett eller annet fett. La dem tørke sakte, aldri inntil ovnen.",
    },
  ],
};
