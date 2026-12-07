"use client";

import { useEffect, useState } from "react";
import { collection, doc, onSnapshot, query, where } from "firebase/firestore";
import Image from "next/image";
import Link from "next/link";
import { db } from "@/lib/firebase";
import { useAnonAuth } from "@/lib/useAnonAuth";
import { castVote } from "@/lib/votes";
import { Paper } from "@/components/Paper";

// «Nye trender»: tre redaksjonelt valgte råd fra den nye generasjonen
// (egen tekst og egne bilder). Rådene er ekte Firestore-dokumenter,
// så stemmetallet og hjertet er ekte. Flyttet fra forsiden til «Alle råd».
const TRENDING_ITEMS = [
  {
    remedyId: "QtF1kSGS9f1IiU1I7VLY",
    image: "/pictures/menupictures/karsk.png",
    label: "Myntknepet",
    badge: "NYTT RÅD INNSENDT 💌",
    title: "Myntknepet for perfekt karsk",
    quote: "Legg en mynt i koppen, hell på litt kaffe, og hell på hjemkok til du ser mynten igjen. Perfekt.",
    handle: "@kaffekrise",
  },
  {
    remedyId: "IZO3lmf7I1B57ILbWJYN",
    image: "/pictures/menupictures/furudamp.png",
    label: "Furudamp for glass-skin",
    badge: null,
    title: "Furudamp for glass-skin",
    quote: "Hvorfor kjøpe dyre hudprodukter når skogen allerede har alt?",
    handle: "@skogsbarnet",
  },
  {
    remedyId: "LRwUzHYZDncPQnwdVBYX",
    image: "/pictures/menupictures/skogslatte.png",
    label: "Skogslatte",
    badge: null,
    title: "Matcha, men gjør det norsk",
    quote: "Dropp matcha. Visp litt pulverkaffe med bjørkesirup og kall det skogslatte.",
    handle: "@nordicgirl",
  },
] as const;

const IDS = TRENDING_ITEMS.map((t) => t.remedyId);

export function NyeTrender({ className = "" }: { className?: string }) {
  const uid = useAnonAuth();
  const [votes, setVotes] = useState<Record<string, number>>({});
  const [mine, setMine] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState<string | null>(null);

  useEffect(() => {
    const unsubs = IDS.map((id) =>
      onSnapshot(doc(db, "remedies", id), (snap) => {
        const n = (snap.data()?.totalVotes as number | undefined) ?? 0;
        setVotes((v) => ({ ...v, [id]: n }));
      })
    );
    return () => unsubs.forEach((u) => u());
  }, []);

  useEffect(() => {
    if (!uid) return;
    const q = query(collection(db, "votes"), where("userId", "==", uid), where("remedyId", "in", IDS));
    return onSnapshot(
      q,
      (snap) => setMine(new Set(snap.docs.filter((d) => d.data().voteType === "up").map((d) => d.data().remedyId as string))),
      () => {}
    );
  }, [uid]);

  async function vote(id: string) {
    if (!uid) return;
    setBusy(id);
    try {
      await castVote(id, uid, "up", "");
    } catch {
      // Stille feil, som ellers på siden: tallet blir bare stående.
    } finally {
      setBusy(null);
    }
  }

  const total = IDS.reduce((n, id) => n + (votes[id] ?? 0), 0);

  return (
    <div id="nye-trender" className={`relative flex flex-col overflow-hidden rounded-[6px] ${className}`} style={{ background: "#111110", color: "#f5eee0" }}>
      <Paper id="nye-trender" variant="dark" />
      <div className="relative z-10 grid" style={{ padding: "40px 40px 24px", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%,220px), 1fr))", gap: 28 }}>
        <div className="flex flex-col" style={{ gap: 14 }}>
          <h2 className="font-lora font-medium uppercase" style={{ fontSize: "clamp(20px,1.9vw,26px)", letterSpacing: ".16em", lineHeight: 1.2, color: "#cdc6b4", margin: 0 }}>
            Nye trender
          </h2>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6, color: "#d9d2c1" }}>
            Rådene i Rådbanken kommer ikke bare fra gamle bøker og bestemødre. Her er de beste rådene fra den nye generasjonen.
          </p>
        </div>
        <ol className="flex list-none flex-col" style={{ margin: 0, padding: 0 }}>
          {TRENDING_ITEMS.map((item, i) => {
            const on = mine.has(item.remedyId);
            return (
              <li key={item.remedyId} className="flex items-center" style={{ gap: 14, padding: "11px 0", borderBottom: "1px solid rgba(239,230,207,.18)" }}>
                <span className="font-lora shrink-0 text-center" style={{ width: 20, fontSize: 22, lineHeight: 1, color: "#d4c9b3" }}>
                  {i + 1}
                </span>
                <Link href={`/remedy/${item.remedyId}`} className="min-w-0 flex-1" style={{ fontSize: 16, color: "#f5eee0" }}>
                  {item.label}
                </Link>
                <button
                  onClick={() => vote(item.remedyId)}
                  disabled={!uid || busy === item.remedyId}
                  aria-label={on ? "Du har stemt på dette rådet" : "Stem på dette rådet"}
                  aria-pressed={on}
                  className="-m-1.5 flex min-h-9 shrink-0 items-center rounded-[2px] p-1.5 transition-colors hover:bg-[rgba(239,230,207,.1)] disabled:opacity-40"
                  style={{ gap: 4, fontSize: 14, color: "#d4c9b3" }}
                >
                  <svg viewBox="0 0 24 24" className="h-[13px] w-[13px]" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.75} strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
                  </svg>
                  {votes[item.remedyId] ?? 0}
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="relative z-10 mt-auto grid aspect-[3/1] grid-cols-3" style={{ gap: 3 }}>
        {TRENDING_ITEMS.map((item) => (
          <div key={item.image} className="group relative overflow-hidden" style={{ background: "#3a4734" }}>
            <Image src={item.image} alt={item.title} fill sizes="(max-width: 1024px) 33vw, 20vw" className="object-cover" />
            <div
              className="pointer-events-none absolute inset-0 flex flex-col justify-end p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ background: "linear-gradient(to top, rgba(10,14,8,0.85) 0%, transparent 60%)" }}
            >
              {item.badge && (
                <p className="font-figtree text-[9px] font-semibold uppercase tracking-[0.08em]" style={{ color: "#d4c9b3" }}>
                  {item.badge}
                </p>
              )}
              <p className="font-lora text-xs leading-snug" style={{ color: "#f5eee0" }}>
                «{item.quote}»
              </p>
              <p className="mt-1 text-[11px]" style={{ color: "#8fa876" }}>
                {item.handle}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10" style={{ padding: "18px 40px 22px", fontSize: 14, color: "#d9d2c1" }}>
        {total} aktive stemmer
      </div>
    </div>
  );
}
