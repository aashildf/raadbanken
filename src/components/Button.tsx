import Link from "next/link";
import { useId } from "react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Paper } from "@/components/Paper";

// Delt knappe-stil — ett sted, ikke en classString kopiert inn i ni filer som
// sakte kan gli fra hverandre (det er nøyaktig det som skjedde: forsiden
// hadde fått en ny knappe-stil, resten av siden brukte fortsatt to eldre,
// ulike stiler). Alle primærknapper (Del et råd/Del rådet/Godta/Les mer …)
// bruker <PrimaryButton>; se forsidens hero (src/app/page.tsx) for fasiten
// denne er hentet fra.
//
// Pille (radius 999px) i RAVN-fargene, etter design_handoff_ravn_trinnvis
// (SPEC: "Alle knapper er piller", Ink #111110, Ember #a93415). Hover-
// reaksjonen er den samme som før (rolig 550 ms fargeovergang med 60 ms
// forsinkelse og papirkorn), bare med ny målfarge: svart → ember. Den
// gamle firkantede stilen med hjørnemarkering (redesign-pakken
// design_handoff_radbanken_forside) er byttet ut; CornerFlourish brukes
// fortsatt av footeren.
// Siden denne komponenten er delt, gjelder den nye stilen med én gang på
// hele siten, ikke bare forsiden — det er tilsiktet (README beskriver "ett
// knappe-system"), men verdt å vite siden forsiden er det eneste stedet
// resten av redesignet er rullet ut foreløpig.
// bg-* som Tailwind-klasse, ikke inline style — en inline bakgrunnsfarge har
// høyere spesifisitet enn hover:bg-klassen og vinner alltid over den, så
// hover ville gjort synlig ingenting (samme fallgruve som er beskrevet ved
// SecondaryButton under).
const PRIMARY_BASE =
  "relative isolate inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full bg-[#111110] px-[31px] py-[17px] font-figtree text-xs font-semibold uppercase tracking-[0.2em] leading-none text-[#f4f0e6] transition-colors delay-[60ms] duration-[550ms] [transition-timing-function:cubic-bezier(0.3,0.6,0.25,1)] hover:bg-[#a93415]";

// Papirtekstur.md, tabellen: "Primærknapper: dark (uten flekker) inni
// knappen, tekst z-index:1". useId gir hvert knappe-instans sin egen,
// stabile id — filter-id-er må være unike per papirtekstur.md regel 5.

// Hjørnemarkering — presisert av redesign-pakken etter første runde: IKKE
// krøller, men to vinkelrette, nøstede L-former (skarpe hjørner, miter/
// square), 3px inn fra kanten. Nede-til-høyre er samme form speilet
// (scale(-1,-1), tilsvarer rotate-180). Samme pynt på alle
// knappevariantene, kun strek-farge varierer (satt av className utenfra).
export function CornerFlourish({ className }: { className?: string }) {
  const corner = (
    <path
      d="M1 11V1H11M4 11V4H11"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
  );
  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        className={`pointer-events-none absolute left-[3px] top-[3px] z-10 h-[11px] w-[11px] ${className ?? ""}`}
      >
        {corner}
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        className={`pointer-events-none absolute bottom-[3px] right-[3px] z-10 h-[11px] w-[11px] rotate-180 ${className ?? ""}`}
      >
        {corner}
      </svg>
    </>
  );
}

type PrimaryButtonProps = {
  children: ReactNode;
  className?: string;
};

type PrimaryLinkProps = PrimaryButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "href"> & { href: string };

type PrimaryNativeButtonProps = PrimaryButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & { href?: undefined };

export function PrimaryButton(props: PrimaryLinkProps | PrimaryNativeButtonProps) {
  const { children, className = "" } = props;
  const id = useId();
  const content = (
    <>
      <Paper id={`btn-primary-${id}`} variant="dark" mottle={false} />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const { href, className: _c, children: _ch, style, ...rest } = props;
    return (
      <Link href={href} className={`${PRIMARY_BASE} ${className}`} style={style} {...rest}>
        {content}
      </Link>
    );
  }

  const { className: _c2, children: _ch2, href: _h, style, ...rest } = props as PrimaryNativeButtonProps;
  return (
    <button className={`${PRIMARY_BASE} ${className}`} style={style} {...rest}>
      {content}
    </button>
  );
}

// Sekundær/outline-variant — brukt ved siden av en primærknapp (som i hero),
// ikke alene. "dark" (oppå foto/den mørke navbaren): transparent med
// champagne kontur+tekst i hvile, fylles champagne ved hover (teksten blir
// mørk, derav text-stroke — tynn mørk tekst mot en lys bunn ser ellers
// tyngre ut enn den skal). "terracotta" (f.eks. nederste CTA): samme idé i
// terrakotta. "light" (vanlig papirbunn) er uendret fra før.
const SECONDARY_BASE =
  "group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full px-[31px] py-[17px] font-figtree text-xs font-semibold uppercase tracking-[0.2em] leading-none transition-colors delay-[60ms] duration-[550ms] [transition-timing-function:cubic-bezier(0.3,0.6,0.25,1)]";

const SECONDARY_TONE_CLASS = {
  dark: "border border-[#cdc6b4] text-[#efe6cf] hover:bg-[#EFEADE] hover:text-[#111110] hover:[-webkit-text-stroke:0.35px]",
  terracotta: "border border-[#a93415] text-[#a93415] hover:bg-[#a93415] hover:text-[#f4f0e6]",
  light: "border border-[#cdc6b4] text-[#111110] hover:bg-[#DBDAD0]",
  // rb-btn--on-light (komponent-modal.html) — olivegrønn kontur/tekst, fylles
  // oliven ved hover/trykket. Brukes der knappen ligger på lys papirbunn og
  // trenger en rolegere farge enn terrakotta (f.eks. Stem/Lagre i
  // råd-forhåndsvisningen).
  // Nå svart kontur som fylles ember ved hover/trykket (RAVN: Ember er
  // signalfargen for aktiv stemme og lagret).
  olive: "border border-[#111110] text-[#111110] hover:border-[#a93415] hover:bg-[#a93415] hover:text-[#f4f0e6] aria-pressed:border-[#a93415] aria-pressed:bg-[#a93415] aria-pressed:text-[#f4f0e6]",
  // Fylt mørkegrønn — ENDRINGER-logo-og-tone.md pkt. 2: "Del et råd" i
  // heroen, ved siden av den fylte (oliven) PrimaryButton. I motsetning til
  // "dark" (kontur, fylles ved hover) er denne fylt i hvile, og mørkner ved
  // hover i stedet.
  // Nå samme som PrimaryButton: fylt svart, ember ved hover.
  forest: "bg-[#111110] text-[#f4f0e6] hover:bg-[#a93415]",
  // ENDRING-oliven.md pkt. 2: "Del et råd" i navbaren. Kun omriss, aldri
  // fyll: kant og tekst blir oliven ved hover, og ingen korn tones inn.
  outline:
    "border border-[#2b241c] bg-transparent text-[#2b241c] !delay-0 !duration-[250ms] [transition-property:border-color,color] hover:border-[#4a4b36] hover:text-[#4a4b36]",
} as const;

// Toner som er fylt fra start (ikke kontur-til-fylt ved hover, se "forest"
// over) trenger en permanent mørk papirkorn (som PrimaryButton), ikke
// SecondaryGrain sin lyse korn som bare fades inn ved hover — den var laget
// for kontur-tonene og ville sett feil ut (lys korn oppå en mørk bunn).
const FILLED_SECONDARY_TONES = new Set<keyof typeof SECONDARY_TONE_CLASS>(["forest"]);

// Hvilken Paper-variant korn-avsløringen skal bruke per tone — avhenger av
// hvor LYS bunnfargen blir ved hover, ikke av tone-navnet. "dark" og "light"
// fylles til en lys bunn ved hover (champagne/nesten uendret papir), så lyst
// korn stemmer. "terracotta" og "olive" fylles til en mørk/mettet bunn ved
// hover, lyst korn der hadde blitt "grått slør" (se papirtekstur.md, Vanlige
// feil) — mørkt korn i stedet.
const SECONDARY_GRAIN_VARIANT: Record<keyof typeof SECONDARY_TONE_CLASS, "light" | "dark"> = {
  dark: "light",
  light: "light",
  terracotta: "dark",
  olive: "dark",
  forest: "dark",
  outline: "light", // brukes ikke: outline får ingen korn (se SecondaryButton)
};

// Papirtekstur.md, tabellen: "Sekundærknapper: light (uten flekker),
// opacity:0 i hvile → 1 ved hover". Korn-alfaen i Paper er kalibrert for
// hele seksjoner (store flater der kornet leses som en samlet tekstur) —
// på en knapps noen titalls piksler blir samme alfa nesten usynlig.
// contrast()+saturate() her (bare på denne lille visningen av det, ikke på
// Paper-komponenten selv) punsjer det opp igjen uten å røre teksturen andre
// steder på siden.
function SecondaryGrain({ id, variant }: { id: string; variant: "light" | "dark" }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-[550ms] group-hover:opacity-100"
      style={{ filter: "contrast(1.8) saturate(1.3)" }}
    >
      <Paper id={id} variant={variant} mottle={false} />
    </span>
  );
}

type SecondaryButtonProps = {
  children: ReactNode;
  className?: string;
  tone?: keyof typeof SECONDARY_TONE_CLASS;
};

type SecondaryLinkProps = SecondaryButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "href"> & { href: string };

type SecondaryNativeButtonProps = SecondaryButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & { href?: undefined };

export function SecondaryButton(props: SecondaryLinkProps | SecondaryNativeButtonProps) {
  const { children, className = "", tone = "dark" } = props;
  const id = useId();
  const isFilled = FILLED_SECONDARY_TONES.has(tone);
  const content = (
    <>
      {isFilled ? (
        <Paper id={`btn-secondary-${id}`} variant="dark" mottle={false} />
      ) : tone === "outline" ? null : (
        <SecondaryGrain id={`btn-secondary-${id}`} variant={SECONDARY_GRAIN_VARIANT[tone]} />
      )}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  );
  const classes = `${SECONDARY_BASE} ${SECONDARY_TONE_CLASS[tone]} ${className}`;

  if ("href" in props && props.href !== undefined) {
    const { href, className: _c, children: _ch, tone: _t, ...rest } = props;
    return (
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  const { className: _c2, children: _ch2, href: _h, tone: _t2, ...rest } = props as SecondaryNativeButtonProps;
  return (
    <button className={classes} {...rest}>
      {content}
    </button>
  );
}

// Fløyelsknappen fra hero-scenen (design_handoff_scene): oliven pille med
// fløyelstekstur og myk lys/skygge, så den ser ut som stoff, ikke en flat
// flate. Stilen ligger i .btn-velvet i globals.css. Brukes til hovedhandlingen
// i heroen («Del det du vet»), ikke som erstatning for PrimaryButton ellers.
export function VelvetButton({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`btn-velvet ${className}`}>
      {children}
    </Link>
  );
}
