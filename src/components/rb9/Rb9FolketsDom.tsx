"use client";

import Image from "next/image";
import Link from "next/link";
import type { Remedy } from "@/lib/types";

export type Rb9Ranked = {
  remedy: Remedy;
  pct: number;
  categoryLabel: string;
  vote?: "up" | "down";
};

// "Folkets dom" fra design_handoff_radbanken_v9, erstatter "Mest nyttige råd
// akkurat nå". Rolig flate (uten ravnebakgrunn, fjernet etter ønske) og
// en rangert liste med 6 råd sortert på andelen som sier det virket.
// Stemmeknappen bruker den eksisterende stemme-flyten (castVote).
export function Rb9FolketsDom({
  items,
  onVote,
  canVote,
}: {
  items: Rb9Ranked[];
  onVote: (remedyId: string, direction: "up" | "down") => void;
  canVote: boolean;
}) {
  if (items.length === 0) return null;
  return (
    <section
      id="folkets-dom"
      aria-labelledby="rb9-dom-h"
      className="relative overflow-hidden"
      style={{ isolation: "isolate", padding: "clamp(64px,8vw,128px) clamp(20px,4vw,64px)", background: "var(--rb9-surface)" }}
    >
      <div className="relative mx-auto flex max-w-[1040px] flex-col items-center" style={{ gap: "clamp(36px,4vw,56px)" }}>
        <div className="flex flex-col items-center gap-[18px] text-center">
          <Image src="/rb9/lovetann-bue.png" alt="" aria-hidden="true" width={228} height={189} className="block h-auto" style={{ width: "clamp(72px,7vw,104px)" }} />
          <h2
            id="rb9-dom-h"
            className="rb9-serif m-0"
            style={{ fontWeight: 300, fontSize: "clamp(44px,5vw,80px)", lineHeight: 1, letterSpacing: ".16em", paddingLeft: ".16em", textTransform: "uppercase" }}
          >
            Folkets dom
          </h2>
          <p className="rb9-serif m-0 italic" style={{ fontSize: "clamp(20px,1.7vw,25px)", color: "var(--rb9-body2)" }}>
            Det andre har prøvd, og hva som faktisk virket. Oppdateres når folk stemmer.
          </p>
        </div>

        <ol className="m-0 w-full list-none p-0">
          {items.map((it, i) => {
            const r = it.remedy;
            return (
              <li
                key={r.id}
                className="rb9-dom-row"
              >
                <span className="rb9-serif italic" style={{ fontSize: "clamp(22px,2vw,28px)", color: "var(--rb9-muted)" }}>
                  Nº {i + 1}
                </span>
                <span className="flex min-w-0 flex-col gap-1">
                  <Link href={`/remedy/${r.id}`} className="rb9-link rb9-serif text-balance" style={{ fontWeight: 500, fontSize: "clamp(22px,2.1vw,31px)", lineHeight: 1.15 }}>
                    {r.title}
                  </Link>
                  <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: ".2em", textTransform: "uppercase", color: "var(--rb9-muted)" }}>
                    {it.categoryLabel} · {r.totalVotes.toLocaleString("nb-NO")} har prøvd
                  </span>
                </span>
                <span aria-hidden="true" className="self-center" style={{ height: 1, borderBottom: "1px dotted var(--rb9-brass)", minWidth: 24 }} />
                <span className="rb9-serif whitespace-nowrap" style={{ fontWeight: 400, fontSize: "clamp(32px,3vw,46px)", lineHeight: 1, color: "var(--rb9-acc)" }}>
                  {it.pct}
                  <span style={{ fontSize: ".55em" }}> %</span>
                </span>
                <button
                  type="button"
                  className="rb9-vote"
                  aria-pressed={it.vote === "up"}
                  aria-label={`Det virket for meg (${r.votesUp})`}
                  disabled={!canVote}
                  onClick={() => onVote(r.id, "up")}
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" style={{ fill: "currentColor" }}>
                    <path d="M12 5l7 8h-4.5v6h-5v-6H5Z" />
                  </svg>
                  {r.votesUp.toLocaleString("nb-NO")}
                </button>
              </li>
            );
          })}
        </ol>

        <div className="flex w-full flex-wrap items-center justify-between gap-4">
          <p className="m-0" style={{ maxWidth: "60ch", fontSize: 13, lineHeight: 1.55, color: "var(--rb9-muted)" }}>
            Folkets dom bygger på brukernes egne erfaringer og er ikke medisinsk vurdering.
          </p>
          <Link href="/alle" className="rb9-underline">
            Hele lista →
          </Link>
        </div>
      </div>
    </section>
  );
}
