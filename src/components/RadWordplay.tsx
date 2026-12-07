"use client";

import { useEffect, useState } from "react";

// Ordleken «RÅD»: ordet ligger fast i midten, og et ord bytter på venstre
// og/eller høyre side hvert 2,6 sekund. Venstre/høyre-fordelingen er
// bestemt. Står nå i footeren (flyttet fra forsidens intro).
const RAD_STEPS: { left: string; right: string }[] = [
  { left: "", right: "-LØS?" },
  { left: "BESTEMORS ", right: "" },
  { left: "", right: " FOR FORKJØLELSE" },
  { left: "NORDISKE ", right: "" },
  { left: "DER GODE ", right: " ER GRATIS" },
  { left: "", right: " FOR STORE OG SMÅ" },
  { left: "NÅR DU TRENGER GODE ", right: "" },
  { left: "", right: " DU DELER" },
  { left: "", right: "BANKEN" },
];

export function RadWordplay({
  color = "#111110",
  muted = "#6d685c",
  fontSize = "clamp(17px,1.8vw,24px)",
  radScale = 1,
  radImage,
}: {
  color?: string;
  muted?: string;
  fontSize?: string;
  /** Hvor mye større «RÅD» er enn ordene rundt (1 = like stort). */
  radScale?: number;
  /** Valgfritt bilde av ordet (f.eks. «Råd» fra logoen) i stedet for tekst. Høyden blir radScale em. */
  radImage?: { src: string; width: number; height: number };
}) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % RAD_STEPS.length), 2600);
    return () => clearInterval(id);
  }, []);

  const { left, right } = RAD_STEPS[step];
  return (
    <div
      className="font-mono-rad grid w-full items-baseline"
      style={{ gridTemplateColumns: "minmax(0,1fr) auto minmax(0,1fr)", fontSize, letterSpacing: "0.06em" }}
      aria-label="Rådbanken"
      role="img"
    >
      <span key={`l-${step}`} aria-hidden="true" className="word-pop justify-self-end text-right" style={{ whiteSpace: "pre", color: muted }}>
        {left}
      </span>
      {radImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={radImage.src}
          alt=""
          aria-hidden="true"
          width={radImage.width}
          height={radImage.height}
          className="mx-[0.25em] block w-auto select-none"
          // Senker bildet litt så bunnen av bokstavene står på linjen med ordene.
          style={{ height: `${radScale}em`, transform: "translateY(0.3em)" }}
        />
      ) : (
        <span aria-hidden="true" className="px-1" style={{ color, fontWeight: 500, fontSize: `${radScale}em`, lineHeight: 1 }}>
          RÅD
        </span>
      )}
      <span key={`r-${step}`} aria-hidden="true" className="word-pop-delay justify-self-start text-left" style={{ whiteSpace: "pre", color: muted }}>
        {right}
      </span>
    </div>
  );
}
