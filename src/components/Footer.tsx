"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { GRAIN_BG } from "@/components/GrainOverlay";
import { Rb9Kolofon } from "@/components/rb9/Rb9Sections";
import { RadWordplay } from "@/components/RadWordplay";

// Midlertidige sosiale ikoner. Ekte Instagram/Facebook-URL-er kommer senere
// (se href="#" under).
function IconInstagram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconFacebook({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h2.5l.5-4H13V7a1 1 0 0 1 1-1h3Z" />
    </svg>
  );
}

const LINKS = [
  { href: "/om-oss", label: "Om oss" },
  { href: "/del-rad", label: "Del et råd" },
  { href: "/mine-lagrede-rad", label: "Mine lagrede råd" },
  // Midlertidig mailto, ingen ekte kontaktside ennå.
  { href: "mailto:kontakt@radbanken.no", label: "Kontakt oss" },
];

const CREAM = "#e9e1d0";
const SOFT = "rgba(233,225,208,0.62)";
const LINE = "rgba(233,225,208,0.16)";
const F = "/pictures/footer/";

// Footeren: én skyformasjon med stjerner (utklipp_footer.png) i full bredde
// stiger opp fra bunnen av footeren og kuttes i toppen av den. Kolofonen
// (seglet med én linje) står på lys salviefarge og vises bare på forsiden.
// Footeren legger et mørkt, kornete lag over skyene. Øverst gull-logoen til
// venstre, ordleken «Råd …» i midten og to skyer til høyre. Under en tynn
// linje med copyright til venstre og lenker og sosiale ikoner til høyre.
export function Footer() {
  const year = new Date().getFullYear();
  const isHome = usePathname() === "/";

  return (
    <div className="ftr relative overflow-hidden">
      {isHome && (
        <div className="ftr-kolofon rb9">
          <div className="ftr-kolofon-inner">
            <Rb9Kolofon />
          </div>
        </div>
      )}

      <footer className="relative overflow-hidden" style={{ color: CREAM }}>
        {/* Én skyformasjon i full bredde, fra bunnen og oppover, bare i footeren. */}
        <div aria-hidden="true" className="ftr-skyramme" />
        <div aria-hidden="true" className="ftr-veil" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ backgroundImage: GRAIN_BG, opacity: 0.35 }} />

        {/* Full bredde: bare sidemargen begrenser innholdet, ingen maks-bredde. */}
        <div className="relative" style={{ paddingInline: "clamp(20px,4vw,72px)" }}>
          {/* Logo, ordlek og skyer på én rad. */}
          <div
            className="grid grid-cols-1 items-center justify-items-center gap-8 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-12"
            style={{ paddingBlock: "clamp(44px,5.5vw,76px)" }}
          >
            <Link href="/" className="ftr-logo shrink-0 transition-opacity active:opacity-70" aria-label="Rådbanken, til forsiden">
              <Image src={`${F}gold-logo-trim.png`} alt="" width={197} height={233} className="ftr-logo-merke" />
              <Image src={`${F}raadbanken_gull-trim.png`} alt="Rådbanken" width={1529} height={191} className="ftr-logo-ord" />
            </Link>

            <RadWordplay
              color={CREAM}
              muted={SOFT}
              fontSize="clamp(11px,1.5vw,26px)"
              radScale={3.4}
              radImage={{ src: "/pictures/raad_logo_lys-trim.png", width: 172, height: 118 }}
            />

            {/* To skyer som driver sakte, i stedet for kaffekoppen. */}
            <div aria-hidden="true" className="ftr-clouds hidden md:block">
              <Image src={`${F}utklipsky-trim.png`} alt="" width={418} height={115} className="ftr-cloud ftr-cloud--a" />
              <Image src={`${F}utklipsky-trim.png`} alt="" width={418} height={115} className="ftr-cloud ftr-cloud--b" />
            </div>
          </div>

          {/* Copyright til venstre, lenker og sosiale ikoner til høyre. */}
          <div className="flex flex-col-reverse items-center gap-6 border-t py-7 md:flex-row md:justify-between md:gap-10" style={{ borderColor: LINE }}>
            <p className="whitespace-nowrap" style={{ margin: 0, fontSize: 12, color: SOFT }}>© {year} Rådbanken</p>

            <div className="flex flex-col items-center gap-6 md:flex-row md:gap-10">
              <nav aria-label="Footer">
                <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3" style={{ listStyle: "none", margin: 0, padding: 0 }}>
                  {LINKS.map((l) => (
                    <li key={l.href}>
                      {l.href.startsWith("/") ? (
                        <Link href={l.href} className="footer-link footer-link--caps">
                          {l.label}
                        </Link>
                      ) : (
                        <a href={l.href} className="footer-link footer-link--caps">
                          {l.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="flex shrink-0 gap-5">
                <a href="#" aria-label="Instagram" className="footer-link">
                  <IconInstagram className="h-5 w-5" />
                </a>
                <a href="#" aria-label="Facebook" className="footer-link">
                  <IconFacebook className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
