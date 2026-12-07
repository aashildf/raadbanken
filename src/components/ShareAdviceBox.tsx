import Image from "next/image";
import type { ReactNode } from "react";
import { PrimaryButton } from "@/components/Button";
import { Paper } from "@/components/Paper";

// «Har du et godt råd å dele?»-boksen nederst på Alle råd, plagesidene og
// Om oss, og i sidekolonnen på kategorisidene. Én felles komponent i stedet
// for fire kopier.
// Én lys flate med papirtekstur og løvetannen i buen til venstre (samme
// som over «Folkets dom»; løvetannen er en del av Rådbanken-logoen).
// Ravnehodet som sto her er fjernet: ravnen hører bare til Ravnerådet nå.
// variant="compact": bare selve flaten, stablet (løvetann over teksten), til
// en smal sidekolonne.
type Props = {
  id: string;
  title?: ReactNode;
  href?: string;
  button?: ReactNode;
  background?: string;
  variant?: "band" | "compact";
};

const LEAD = "Noe du har lært av en forelder, besteforelder eller nabo, eller funnet ut selv? Gi det videre.";

export function ShareAdviceBox({
  id,
  title = "Har du et godt råd å dele?",
  href = "/del-rad",
  button = "Del et råd",
  background = "#EFEADE",
  variant = "band",
}: Props) {
  if (variant === "compact") {
    return (
      <div className="relative flex flex-col items-start gap-4 overflow-hidden" style={{ padding: "26px 24px 24px", background: "#CED0C7", borderRadius: 6 }}>
        <Paper id={id} variant="light" />
        <Image src="/rb9/lovetann-bue.png" alt="" aria-hidden="true" width={228} height={189} className="relative z-[3] h-auto w-[72px]" />
        <div className="relative z-[3] flex flex-col gap-2">
          <h2 className="font-lora m-0 text-[24px] leading-[1.18]" style={{ color: "#111110" }}>
            {title}
          </h2>
          <p className="m-0 text-[16px] leading-[1.55]" style={{ color: "#3d3a33" }}>
            {LEAD}
          </p>
        </div>
        <div className="relative z-[3]">
          <PrimaryButton href={href}>{button}</PrimaryButton>
        </div>
      </div>
    );
  }

  return (
    <section className="relative overflow-hidden" style={{ background }}>
      <Paper id={`${id}-section`} variant="light" />
      <div className="relative z-10 mx-auto max-w-[1480px]" style={{ padding: "40px clamp(16px,3vw,40px)" }}>
        <div
          className="share-box relative grid items-center overflow-hidden"
          style={{
            gap: "clamp(20px,4vw,64px)",
            padding: "clamp(36px,5vw,72px) clamp(24px,6vw,96px)",
            background: "#CED0C7",
            borderRadius: 6,
          }}
        >
          <Paper id={id} variant="light" />
          <Image
            src="/rb9/lovetann-bue.png"
            alt=""
            aria-hidden="true"
            width={228}
            height={189}
            className="share-box__mark relative z-[3] h-auto"
          />
          <div className="relative z-[3] flex flex-wrap items-center gap-x-12 gap-y-6">
            <div className="max-w-[520px] flex-1" style={{ minWidth: 260 }}>
              <h2 className="font-lora m-0 mb-2 text-[clamp(26px,2.6vw,36px)] leading-[1.12]" style={{ color: "#111110" }}>
                {title}
              </h2>
              <p className="m-0 text-[17px] leading-[1.6]" style={{ color: "#3d3a33" }}>
                {LEAD}
              </p>
            </div>
            <PrimaryButton href={href}>{button}</PrimaryButton>
          </div>
        </div>
      </div>
    </section>
  );
}
