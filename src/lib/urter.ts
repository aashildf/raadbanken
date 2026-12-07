// De fem urtene i artikkelen «Islandske urter» (om Bjørg, mamma og
// ansiktet bak Ravnerådet). Tekster fra design_handoff_urtesider (Urt.dc.html,
// U og X). README: «Tekstene er utkast. Mor redigerer dem, og sitatene er
// eksempler.» Hver urt får sin side på /artikkel/islandske-urter/[slug].

export type Urt = {
  slug: string;
  nr: number;
  is: string; // islandsk navn
  no: string; // norsk navn
  lat: string; // latinsk navn
  kort: string; // én linje i artikkelens oversikt
  ingress: string;
  bilde?: string; // uten bilde: buen fylles med urtens tone og forbokstav
  bildeAlt?: string;
  bakgrunn?: string; // ligger dust bak toppen (lav opasitet, uskarp)
  bakgrunnPos?: string; // object-position for bakgrunnen, f.eks. "center 20%"
  bakgrunnSpeil?: boolean; // speilvend bakgrunnen
  bakgrunnHel?: string; // zoom ut: vis hele bakgrunnen midt i toppen, verdien er bildets aspect-ratio, f.eks. "229 / 316"
  tone: string; // bakgrunn i toppen, dempet med vilje
  sesong: number[]; // måneder, 0 = januar
  fakta: { vokser: string; plukkes: string; brukes: string };
  island: string[];
  norge: string[];
  sitat?: string; // Bjørgs ord, utelates til hun har sagt noe selv
  bruk: { tittel: string; tekst: string }[];
  varsel: string;
};


export const URTER: Urt[] = [
  {
    slug: "fjallagros",
    nr: 1,
    is: "Fjallagrös",
    no: "Islandslav",
    lat: "Cetraria islandica",
    kort: "Grøt, brød og te mot hoste.",
    ingress: "Ikke en mose, men en lav, og på Island nesten like viktig som korn.",
    bilde: "/pictures/fjellgras.jpg",
    bildeAlt: "Islandslav på en steinete hei, med fjell i bakgrunnen",
    bakgrunn: "/pictures/bg_lav.png",
    tone: "#d6d6c9",
    sesong: [7, 8],
    fakta: { vokser: "Fjellhei og lynghei", plukkes: "Sensommer, i fuktig vær", brukes: "Hele laven, tørket" },
    island: [
      "Hver sommer dro familier på grasaferð, plukketurer opp i heiene som kunne vare i flere dager. Laven ble tørket og lagret til vinteren.",
      "Den ble kokt i melk til fjallagrasamjólk, brukt i grøt og brød, og i dårlige år strakk den kornet. Te og saft av fjallagrös var det vanlige middelet mot hoste og tett bryst.",
    ],
    norge: [
      "Islandslav vokser på norske fjellvidder og i lyngheier, og har vært brukt både som nødmat og dyrefôr.",
      "Den er best kjent som hostemiddel. Pastiller og saft med islandslav har lenge vært å få kjøpt på apoteket.",
    ],
    sitat: "Vi gikk i heia hele dagen og kom hjem med sekker fulle av lav. Det luktet høst i hele huset.",
    bruk: [
      { tittel: "Te mot hoste", tekst: "En spiseskje tørket lav kokes kort i vann og siles." },
      { tittel: "Melkesuppe", tekst: "Kokt i melk med litt sukker: fjallagrasamjólk." },
      { tittel: "I brød og grøt", tekst: "Knust og blandet i deigen eller grøten." },
      { tittel: "Nødmat", tekst: "Brukt til å strekke mel i kalde år." },
    ],
    varsel: "Laven er bitter og bør bløtlegges eller kokes i vann som byttes. Plukk langt unna vei og industri, siden lav tar opp forurensning.",
  },
  {
    slug: "blodberg",
    nr: 2,
    is: "Blóðberg",
    no: "Kryptimian",
    lat: "Thymus praecox ssp. arcticus",
    kort: "Te mot forkjølelse og sår hals.",
    ingress: "Islands egen timian: liten, lilla og sterk.",
    bilde: "/pictures/blodberg.jpg",
    bildeAlt: "Blóðberg i rosa blomst mellom steiner, med fjell i bakgrunnen",
    bakgrunn: "/pictures/bg_blodberg.jpg",
    tone: "#ddd0d1",
    sesong: [5, 6],
    fakta: { vokser: "Grusmark, berg og tørre bakker", plukkes: "Når den blomstrer, i juni og juli", brukes: "Blomster og blader" },
    island: [
      "Blóðberg er en av de mest brukte urtene på Island, og hjemme hos Bjørg ble den brukt mye til te. Den ble drukket i stedet for importert te, og mot forkjølelse og urolig mage.",
      "Mange plukker den fortsatt hver sommer og tørker den til vinteren.",
    ],
    norge: [
      "Den samme underarten heter kryptimian på norsk og vokser langs kysten. Lenger sør finnes beslektet bakketimian.",
      "Timian har vært brukt mot hoste og forkjølelse i norsk folkemedisin, ofte med honning.",
    ],
    sitat: "Én kopp blóðberg om kvelden, så sov man godt.",
    bruk: [
      { tittel: "Te", tekst: "En neve tørket timian i 3 dl varmt vann, i 8 til 10 minutter." },
      { tittel: "Med honning", tekst: "Mot sår hals og hoste." },
      { tittel: "Krydder", tekst: "Til lam, fisk og supper." },
      { tittel: "Dampbad", tekst: "Over en bolle varmt vann ved tett nese." },
    ],
    varsel: "Mild urt, men drikk med måte hvis du er gravid.",
  },
  {
    slug: "hvonn",
    nr: 3,
    is: "Hvönn",
    no: "Kvann",
    lat: "Angelica archangelica",
    kort: "Stilker og rot, brukt siden vikingtiden.",
    ingress: "En av de eldste nyttevekstene i Norden, og en gang verdt å stjele.",
    bilde: "/pictures/kvann.jpg",
    bildeAlt: "Kvann med hvite blomsterskjermer ved en elv, med snødekte fjell bak",
    bakgrunn: "/pictures/kvann2.png",
    tone: "#d3d7c6",
    sesong: [4, 5, 8],
    fakta: { vokser: "Fuktig mark, bekker og strender", plukkes: "Stilker vår og forsommer, rot om høsten", brukes: "Stilk, blad, frø og rot" },
    island: [
      "Kvann var en av få grønnsaker på Island i sagatiden. Stilkene ble spist, og roten brukt som medisin.",
      "De gamle islandske lovene skal ha hatt egne regler mot å stjele kvann fra andres jord.",
    ],
    norge: [
      "Kvann var en av de første plantene som ble dyrket i Norge, i egne kvanngarder. Den ble også eksportert.",
      "Samene har brukt kvann mye. Stilkene ble spist ferske og kokt i reinmelk. Vossakvann er en gammel dyrket norsk sort.",
    ],
    sitat: "Vi spiste stilkene rett fra bekken. De smakte grønt og litt bittert.",
    bruk: [
      { tittel: "Spist rå", tekst: "Unge, skrelte stilker om våren." },
      { tittel: "Kandisert", tekst: "Stilker kokt i sukker." },
      { tittel: "Rot som medisin", tekst: "Mot dårlig mage og forkjølelse." },
      { tittel: "Krydder", tekst: "Frø og blad i brennevin og mat." },
    ],
    varsel: "Kvann kan forveksles med giftige skjermplanter som selsnepe. Plantesaften kan gi brannsår i sollys. Plukk bare om du er helt sikker.",
  },
  {
    slug: "vallhumall",
    nr: 4,
    is: "Vallhumall",
    no: "Ryllik",
    lat: "Achillea millefolium",
    kort: "Lagt på små sår og kutt.",
    ingress: "Plasteret som vokser i hver veikant.",
    bilde: "/pictures/ryllik.jpg",
    bildeAlt: "Hvit ryllik i blomst på en hei, med fjell i bakgrunnen",
    bakgrunn: "/pictures/bg_ryllik.png",
    bakgrunnHel: "229 / 316",
    tone: "#e4dcc4",
    sesong: [5, 6, 7],
    fakta: { vokser: "Enger, veikanter, tun", plukkes: "Når den blomstrer, om sommeren", brukes: "Blad og blomster" },
    island: [
      "På Island ble ryllik lagt på sår og brukt som te mot forkjølelse og magetrøbbel.",
      "Den vokste ofte nær gårdene, der folk og dyr hadde gått.",
    ],
    norge: [
      "Ryllik har vært en av de viktigste sårplantene i Norge. Knuste blad ble lagt på kutt for å stoppe blødning.",
      "Den ble også brukt i øl før humle ble vanlig. Og på sankthansaften la mange ni slags blomster under puta, og ryllik var ofte en av dem.",
    ],
    sitat: "Fikk vi et kutt, gikk vi ut og plukket ryllik før vi gikk inn og gråt.",
    bruk: [
      { tittel: "På sår", tekst: "Knuste friske blad på små kutt." },
      { tittel: "Te", tekst: "Mot forkjølelse og urolig mage." },
      { tittel: "I øl", tekst: "Som bitterstoff før humlen." },
      { tittel: "Sankthans", tekst: "Under puta for å drømme om den du skal gifte deg med." },
    ],
    varsel: "Kan gi allergi hos dem som reagerer på kurvplanter. Unngås i svangerskap.",
  },
  {
    // Groblad erstatter bjørk (det fantes nesten ikke trær på Island
    // da Bjørg vokste opp, men groblad ble brukt mye). Egen tekst.
    slug: "graedisura",
    nr: 5,
    is: "Græðisúra",
    no: "Groblad",
    lat: "Plantago major",
    kort: "Brukt på sår og småskader.",
    ingress: "Legeurten som vokser der folk går.",
    bilde: "/pictures/groblad.jpg",
    bildeAlt: "Groblad med blomsterstand mellom mose og lavastein, med fjell og bre i bakgrunnen",
    bakgrunn: "/pictures/bg_groblad.jpg",
    tone: "#d4d6c4",
    sesong: [5, 6, 7],
    fakta: { vokser: "Tun, stier og varm jord ved varme kilder", plukkes: "Bladene, hele sommeren", brukes: "Blader, ferske eller i avkok" },
    island: [
      "På Island heter groblad græðisúra. Navnet peker rett på hva planten ble brukt til: græða betyr å lege eller hele. Den var en viktig urt i husapoteket, og ble verdsatt både for det den kunne og for at den klarte seg i det karrige landskapet.",
      "Den vokser mest rundt gårder, tun og langs stier, men også naturlig i den varme jorda rundt varme kilder, der den ofte blir lav og dvergaktig. Fordi den tåler tråkk og frøene fester seg under skosålene, har den også hett vegbreið og götubrá, gatepryd.",
    ],
    norge: [
      "Navnet groblad sier det samme som det islandske: bladet skulle få sår til å gro. Friske blader ble lagt rett på kutt og sår for å stoppe blødningen, rense såret og få huden til å gro.",
      "Gjennom vikingtiden og de tette båndene til De britiske øyer delte Island og resten av Norden plantetradisjonene sine. I det gamle angelsaksiske diktet Nine Herbs Charm er groblad en av de ni hellige urtene, kalt waybread, og hylles for sin kraft mot gift og infeksjoner.",
    ],
    bruk: [
      { tittel: "På sår", tekst: "Friske blader lagt rett på kutt og sår, for å stoppe blødningen og få huden til å gro." },
      { tittel: "Mot skjørbuk", tekst: "Spist eller kokt som avkok i tider med lite fersk mat, siden bladene er rike på C-vitamin." },
      { tittel: "Urinveier", tekst: "Brukt som urindrivende og mykgjørende middel, og som kjerringråd mot betennelse i urinveiene." },
      { tittel: "Hoste og slim", tekst: "Avkok av planten mot hoste og forkjølelse." },
    ],
    varsel: "Plukk der det ikke er sprøytet eller mye trafikk, og skyll bladene godt. Har du tegn på urinveisinfeksjon, bør du gå til lege.",
  },
  {
    // Surblad, blåbær, kjerringrokk og karve: fra min beskrivelse av
    // hva Bjørg og familien brukte (lagt til 2026-12-02).
    slug: "tunsura",
    nr: 6,
    is: "Túnsúra",
    no: "Surblad",
    lat: "Rumex acetosa",
    kort: "Knasket på av ungene, surt og friskt.",
    ingress: "Det sure bladet barna plukket og spiste rett fra tunet.",
    bilde: "/pictures/engsyre.png",
    bildeAlt: "Engsyre med rødbrun blomsterstand i en eng med kløver",
    bakgrunn: "/pictures/bg_engsyre.png",
    tone: "#d5d8c3",
    sesong: [4, 5, 6, 7],
    fakta: { vokser: "Næringsrik grasmark, enger og lyngheier", plukkes: "Unge blader, fra vår til sensommer", brukes: "Bladene, ferske" },
    island: [
      "Túnsúra trives best i næringsrik grasmark, på enger og nær gårdene, som navnet sier, men vokser også på lyngheiene. I lavlandet blir den høy og kraftig, mens den høyere opp er mer lavtvoksende. Bladene er syrlige og friske.",
      "Den mindre slektningen, småsyre, heter hundasúra, hundesyre. Den er enda vanligere på tørr, mager jord, langs veikanter og på forstyrret mark. Hundasúra har tradisjonelt blitt brukt i supper, og mange islendinger har spist bladene rett fra bakken som en syrlig tørsteslukker.",
      "Da Bjørg var barn, knasket ungene mye på surblad. Det smakte godt, og ga C-vitamin i en tid da det var lite fersk mat.",
    ],
    norge: [
      "Engsyre, eller surblad, vokser i enger og veikanter over hele landet, og har vært spist av barn i generasjoner.",
      "Bladene har også vært brukt i suppe og salat, for å gi en syrlig smak.",
    ],
    bruk: [
      { tittel: "Rett fra tunet", tekst: "Unge blader spist ferske, akkurat som ungene gjorde." },
      { tittel: "Tørsteslukker", tekst: "Bladene av hundasúra, tygget rett fra bakken." },
      { tittel: "C-vitamin", tekst: "Et friskt tilskudd i en tid med lite grønt." },
      { tittel: "I suppe og salat", tekst: "Gir en syrlig smak til maten. På Island ble særlig hundasúra brukt i supper." },
    ],
    varsel: "Både engsyre og småsyre er spiselige i små mengder, men inneholder oksalsyre og bør ikke spises i store kvanta, særlig om du har nyreproblemer eller lett får nyrestein.",
  },
  {
    slug: "blaber",
    nr: 7,
    is: "Bláber",
    no: "Blåbær",
    lat: "Vaccinium myrtillus",
    kort: "Sanket om høsten, og tørket mot løs mage.",
    ingress: "Bærene som ble sanket om høsten og brukt hele året.",
    bilde: "/pictures/blaabaer.jpg",
    bildeAlt: "Blåbærlyng full av modne bær på en hei, med fjell og bre i bakgrunnen",
    bakgrunn: "/pictures/bg_blaabaer.png",
    tone: "#d2d4da",
    sesong: [7, 8],
    fakta: { vokser: "Lyngmark, lier og skogkanter", plukkes: "Sensommer og tidlig høst", brukes: "Bærene, ferske eller tørket" },
    island: [
      "På Island vokser både bláber og aðalbláber, og på Vestfjordene er det mye av dem. Bærturen om høsten var en fast del av året.",
      "Hjemme hos Bjørg ble det sanket veldig mye blåbær. De ble brukt hele året gjennom og ga mye C-vitamin, og tørkede blåbær ble brukt mot løs mage, blant annet.",
    ],
    norge: [
      "Blåbær er det vanligste bæret i norsk skog, og blåbærturen har vært en del av høsten i generasjoner.",
      "Tørkede blåbær er et kjent husråd mot løs mage også i Norge.",
    ],
    bruk: [
      { tittel: "Hele året", tekst: "Sanket om høsten og brukt gjennom vinteren." },
      { tittel: "Mot løs mage", tekst: "Tørkede blåbær, tygget eller kokt." },
      { tittel: "C-vitamin", tekst: "Bær var en av få kilder til vitaminer i den mørke tiden." },
    ],
    varsel: "Varer løs mage mer enn noen dager, eller gjelder det små barn, bør du kontakte lege.",
  },
  {
    slug: "kloelfting",
    nr: 8,
    is: "Klóelfting",
    no: "Kjerringrokk",
    lat: "Equisetum arvense",
    kort: "Te mot urinveisplager, og fotbad mot vorter.",
    ingress: "Drømmegresset som ble kokt til te, og brukt i fotbad mot vorter.",
    bilde: "/pictures/kjerringrokk.png",
    bildeAlt: "Kjerringrokk i mose ved en bekk, med fjell i bakgrunnen",
    bakgrunn: "/pictures/bg_kjerringrokk2.jpg",
    tone: "#d1d5c8",
    sesong: [5, 6],
    fakta: { vokser: "Fuktig mark, grøftekanter og enger", plukkes: "De grønne skuddene, forsommer", brukes: "Skuddene, tørket til te eller bad" },
    island: [
      "På Island heter kjerringrokk klóelfting, og den har dype røtter både i hverdagslivet, i folkemedisinen og i norrøn folketro. Den har også hett draumagras, drømmegress: la du planten under hodeputen før du sovnet, skulle du drømme svaret på det du ønsket å vite.",
      "De tidlige, bleke vårskuddene har fått trolske navn som skollafætur, trollføtter, og skollafingur, trollfingre. De kalles også góubeitlar, og var et viktig tilskudd for husdyrene tidlig på året, når annet grønt fôr var mangelvare.",
      "Hjemme hos Bjørg ble kjerringrokk mye brukt i te, blant annet mot urinveisplager. Hadde noen fotvorter, tok de fotbad i kjerringrokk.",
    ],
    norge: [
      "Kjerringrokk vokser i hele landet, og har vært brukt i folkemedisinen som vanndrivende te ved nyre- og urinveisplager.",
      "Stenglene er svært rike på kiselsyre, og i hele Norden, også på Island, ble planten brukt til å skure og polere tinn, trekar og gryter.",
      "I dag er kjerringrokk en gjenganger i urtesjampo og hårpleie. Det er kiselinnholdet som gjør den populær: mange mener den gir et sterkere og blankere hår, og den har ord på seg for å passe godt til hår som fort blir fett. Ofte blandes den med brennesle og ryllik.",
    ],
    bruk: [
      { tittel: "Te mot urinveisplager", tekst: "Te og avkok, vanndrivende ved nyre- og urinveisplager." },
      { tittel: "Fotbad mot vorter", tekst: "Et sterkt avkok i et fotbad, mot fotvorter." },
      { tittel: "I sjampo og hårskyll", tekst: "Kokt lenge, gjerne sammen med brennesle, for å trekke ut kiselen. Brukt i sjampo og som skyllevann for et sterkere hår med mer glans, og for å holde fett hår friskt lenger." },
      { tittel: "Bad for negler", tekst: "Et avkok å holde fingrene i, for negler som lett knekker. Avkoket kan brukes som hårskyll etterpå." },
      { tittel: "På sår og hud", tekst: "Brukt utvortes for å rense sår og stramme opp huden." },
      { tittel: "Skuremiddel", tekst: "Stenglene til å skure og polere tinn, trekar og gryter." },
      { tittel: "Dyrefôr", tekst: "Vårskuddene var tidlig grønt for husdyrene." },
      { tittel: "Drømmegress", tekst: "Under hodeputen, for å drømme svaret på det du lurte på." },
    ],
    varsel: "Kjerringrokk kan forveksles med den giftige myrsnellen. Drikk den ikke over lang tid, og ikke hvis du er gravid eller har nyresykdom. Har du tegn på urinveisinfeksjon, bør du gå til lege.",
  },
  {
    slug: "kumen",
    nr: 9,
    is: "Kúmen",
    no: "Karve",
    lat: "Carum carvi",
    kort: "Mot vondt i magen, og i brød og kaffe.",
    ingress: "Frøet som roet urolige mager, fra kolikkbaby til voksen.",
    bilde: "/pictures/karve.png",
    bildeAlt: "Hvite blomsterskjermer av karve mot en mørkegrønn bakgrunn",
    bakgrunn: "/pictures/karve_bg.jpg",
    tone: "#ddd5c3",
    sesong: [6, 7],
    fakta: { vokser: "Enger, tun og veikanter", plukkes: "Frøene på sensommeren", brukes: "Frøene" },
    island: [
      "Kúmen vokser mange steder på Island, og ble mye brukt.",
      "Hjemme hos Bjørg ble karve brukt særlig mot vondt i magen. Hadde babyen kolikk, kunne moren tygge frøene. Karveavkok ble gitt mot kolikk og magesmerter, og karve ble brukt i både brød og kaffe.",
    ],
    norge: [
      "Karve er en av de mest brukte krydderurtene i norsk mattradisjon, i brød, ost, kål og akevitt.",
      "Karvete har vært et kjent husråd mot luft og vondt i magen.",
    ],
    bruk: [
      { tittel: "Mot magesmerter", tekst: "Avkok av frøene mot vondt i magen." },
      { tittel: "Ved kolikk", tekst: "Moren tygget frøene, eller det ble laget et svakt karveavkok." },
      { tittel: "I brød", tekst: "Frøene i brøddeigen." },
      { tittel: "I kaffe", tekst: "Noen frø i kaffen." },
    ],
    varsel: "Karve kan forveksles med giftige skjermplanter, så plukk bare om du er helt sikker. Snakk med helsestasjonen før du gir noe til spedbarn.",
  },
  {
    // Söl (søl) fra Bjørgs egne minner: ungene plukket tang i fjæra og
    // fikk C-vitamin mot skjørbuk, sauene fikk ikke for mye.
    slug: "sol",
    nr: 10,
    is: "Söl",
    no: "Søl",
    lat: "Palmaria palmata",
    kort: "Plukket i fjæra og spist rett fra steinen.",
    ingress: "Havets bacon: tangen ungene knasket på i fjæra, og som ga C-vitamin gjennom vinteren.",
    bilde: "/pictures/sol_tang.jpg",
    bildeAlt: "Rød søl på en stein i fjæra, med bølger og fjell i bakgrunnen",
    bakgrunn: "/pictures/bg_sol2.jpg",
    tone: "#dbcfc9",
    sesong: [5, 6, 7, 8],
    fakta: { vokser: "I tidevannssonen, ned mot 20 meters dyp", plukkes: "For hånd ved fjære sjø, om sommeren", brukes: "Hele tangen, fersk, tørket eller fermentert" },
    island: [
      "Söl er en spiselig rødalge som har vært sanket og spist på Island i århundrer. Den var en viktig matkilde og en handelsvare, og retten til å plukke söl i fjæra var verdt mye for en gård. I Egils saga lurer datteren Þorgerður faren til å tygge söl, så han blir tørst og begynner å drikke igjen.",
      "Islendinger spiser den ofte tørket eller fermentert, rett fra posen som snacks. Den brukes også i brød, grøt og supper, og sammen med tørrfisk og smør.",
      "Da Bjørg var liten, gikk ungene ned i fjæra og plukket tang som de knasket på, akkurat som sauene. Sauene fikk ikke spise for mye, for da fikk melka smak av tang. Men ungene spiste, og fikk sårt tiltrengt C-vitamin mot skjørbuk.",
    ],
    norge: [
      "Søl vokser langs hele norskekysten, i tidevannssonen og nedover mot 20 meters dyp, og har vært spist både fersk og tørket.",
      "Den har fått kallenavnet havets bacon. Smaken er rik og salt, med nøtteaktige og lett røkte toner, og stekt i panne blir den sprø og minner om bacon. Algen er også rik på protein, fiber, vitaminer og mineraler som jern og kalium.",
      "Langs kysten har tang og tare også vært viktig fôr for dyrene om vinteren, og gjødsel på åkeren.",
    ],
    bruk: [
      { tittel: "Rett fra fjæra", tekst: "Plukket ved fjære sjø og spist fersk, rett fra steinen." },
      { tittel: "Tørket som snacks", tekst: "Tørket i sol og vind, og tygget rett fra posen gjennom vinteren." },
      { tittel: "I maten", tekst: "I brød, grøt og supper, eller sammen med tørrfisk og smør." },
      { tittel: "Sprø i panne", tekst: "Ristet raskt i olje til sprøtt tilbehør, eller knust som krydder over salat og egg." },
      { tittel: "Mot skjørbuk", tekst: "En kilde til C-vitamin i tider med lite fersk mat." },
      { tittel: "Til dyrene", tekst: "Sauene beitet i fjæra, men ikke for mye, ellers fikk melka smak." },
    ],
    varsel: "Plukk bare tang fra rent vann, langt unna utslipp og havner. Søl er salt og rik på jod, så spis med måte.",
  },
];

export function getUrt(slug: string) {
  return URTER.find((u) => u.slug === slug);
}
