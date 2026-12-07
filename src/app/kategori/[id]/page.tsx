"use client";

import { use, useEffect, useMemo, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import Link from "next/link";
import Image from "next/image";
import { db } from "@/lib/firebase";
import { useAnonAuth } from "@/lib/useAnonAuth";
import { castVote } from "@/lib/votes";
import { setSaved } from "@/lib/saves";
import { wilsonScore } from "@/lib/wilson";
import { TOP_CATEGORIES, HEALTH_SUBCATEGORIES } from "@/lib/categories";
import { REMEDY_IMAGES } from "@/lib/remedyImages";
import { Paper } from "@/components/Paper";
import { ravnIcon, folketsDom, fmt, UpIcon, DownIcon, HEALTH_NOTE } from "@/components/ravn/shared";
import { ShareAdviceBox } from "@/components/ShareAdviceBox";
import { toProblem, type Problem, type Remedy } from "@/lib/types";

// Kategoriside etter "Ravn Kategori" i design_handoff_ravn_trinnvis:
// stor topp med kategoribildet og tall, underkategori-piller som filtrerer
// hele siden, "Mest nyttige" (tre kort) og "Flere råd" (rangert liste), med
// "Les også"-artikler i en sidekolonne. Ekte data fra Firestore, samme
// stemme-/lagre-flyt som før. Prototypens Sand-boks "Har du et helseråd som
// virker?" er utelatt, siden ShareAdviceBox nederst gjør samme jobb.

// Fordypningsartiklene til hver kategori, vist under "Les også".
type CategoryArticle = {
  href: string;
  image: string;
  alt: string;
  kicker: string;
  title: string;
};

const CATEGORY_ARTICLES: Record<string, CategoryArticle[]> = {
  matkonservering: [
    {
      href: "/artikkel/fiken",
      image: "/pictures/menupictures/fiken_pexels-adriannacalvo-23384641.jpg",
      alt: "Ferske fiken, hele og oppskåret",
      kicker: "Frukt med lange tradisjoner",
      title: "Fiken: en liten frukt med store helsefordeler",
    },
    {
      href: "/artikkel/tyttebaer",
      image: "/pictures/menupictures/tyytebaer_pexels-sandra-seitamaa-89384773-9669197.jpg",
      alt: "Tyttebær",
      kicker: "Gammelt husråd mot hoste",
      title: "Tyttebær: naturens egen hostesaft",
    },
  ],
  helseogvelvare: [
    {
      href: "/artikkel/syrin",
      image: "/pictures/syrin_pexels-iriser-1431192.jpg",
      alt: "Syrinklase i nærbilde",
      kicker: "Duftende prydbusk med gamle røtter",
      title: "Syrin: mer enn en vakker vårduft",
    },
  ],
};

const ALL = "alle";

export default function KategoriPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const category = TOP_CATEGORIES.find((c) => c.id === id);
  const uid = useAnonAuth();

  const [problems, setProblems] = useState<Problem[]>([]);
  const [remedies, setRemedies] = useState<Remedy[]>([]);
  const [votingId, setVotingId] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [myVoteByRemedy, setMyVoteByRemedy] = useState<Map<string, "up" | "down">>(new Map());
  const [selectedSub, setSelectedSub] = useState(ALL);
  // ?emne=<underkategori> velger emnet med en gang (lenker fra artikler).
  useEffect(() => {
    const emne = new URLSearchParams(window.location.search).get("emne");
    if (emne && HEALTH_SUBCATEGORIES.some((s) => s.id === emne)) setSelectedSub(emne);
  }, []);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "problems"), (snap) => {
      setProblems(snap.docs.map((d) => toProblem(d.id, d.data() as Omit<Problem, "id">)));
    });
    return unsub;
  }, []);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "remedies"), (snap) => {
      setRemedies(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Remedy, "id">) })));
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (!uid) return;
    const q = query(collection(db, "saves"), where("userId", "==", uid));
    const unsub = onSnapshot(
      q,
      (snap) => {
        setSavedIds(new Set(snap.docs.map((d) => d.data().remedyId as string)));
      },
      () => {
        // Stille feil, på linje med stemmegivning.
      }
    );
    return unsub;
  }, [uid]);

  useEffect(() => {
    if (!uid) return;
    const q = query(collection(db, "votes"), where("userId", "==", uid));
    const unsub = onSnapshot(q, (snap) => {
      setMyVoteByRemedy(new Map(snap.docs.map((d) => [d.data().remedyId as string, d.data().voteType as "up" | "down"])));
    });
    return unsub;
  }, [uid]);

  const subs = useMemo(() => (category ? HEALTH_SUBCATEGORIES.filter((s) => s.topCategoryId === category.id) : []), [category]);

  const problemById = useMemo(() => new Map(problems.map((p) => [p.id, p])), [problems]);

  // Plage-id-ene i hver underkategori (via slugs), så pillene kan filtrere.
  const problemIdsBySub = useMemo(() => {
    const bySlug = new Map(problems.map((p) => [p.slug, p.id]));
    return new Map(
      subs.map((s) => [s.id, new Set(s.problemSlugs.map((slug) => bySlug.get(slug)).filter((x): x is string => !!x))])
    );
  }, [subs, problems]);

  const categoryRemedies = useMemo(() => {
    const ids = new Set([...problemIdsBySub.values()].flatMap((set) => [...set]));
    return remedies.filter((r) => ids.has(r.problemId));
  }, [problemIdsBySub, remedies]);

  const totalVotes = useMemo(() => categoryRemedies.reduce((sum, r) => sum + r.totalVotes, 0), [categoryRemedies]);

  const countBySub = useMemo(() => {
    const map = new Map<string, number>();
    for (const [subId, ids] of problemIdsBySub) map.set(subId, categoryRemedies.filter((r) => ids.has(r.problemId)).length);
    return map;
  }, [problemIdsBySub, categoryRemedies]);

  // Samme rangering som forsiden: folkets dom vektet for antall stemmer.
  const ranked = useMemo(() => {
    const ids = selectedSub === ALL ? null : problemIdsBySub.get(selectedSub);
    return categoryRemedies
      .filter((r) => !ids || ids.has(r.problemId))
      .sort((a, b) => wilsonScore(b.votesUp, b.totalVotes) - wilsonScore(a.votesUp, a.totalVotes));
  }, [categoryRemedies, selectedSub, problemIdsBySub]);

  const top = ranked.slice(0, 3);
  const rest = ranked.slice(3);
  const activeSub = subs.find((s) => s.id === selectedSub);
  const activeProblems = activeSub
    ? [...(problemIdsBySub.get(activeSub.id) ?? [])].map((pid) => problemById.get(pid)).filter((p): p is Problem => !!p)
    : [];

  async function handleVote(remedyId: string, voteType: "up" | "down") {
    if (!uid) return;
    setVotingId(remedyId);
    try {
      await castVote(remedyId, uid, voteType, "");
    } catch {
      // ignored
    } finally {
      setVotingId(null);
    }
  }

  async function handleToggleSaved(remedyId: string) {
    if (!uid) return;
    setSavingId(remedyId);
    try {
      await setSaved(remedyId, uid, !savedIds.has(remedyId));
    } catch {
      // ignored
    } finally {
      setSavingId(null);
    }
  }

  if (!category) {
    return (
      <main className="min-h-full" style={{ background: "#EFEADE" }}>
        <div className="mx-auto w-full max-w-2xl px-5 py-14 sm:py-20" style={{ paddingInline: "var(--page-pad)" }}>
          <Link href="/alle" className="text-sm transition-colors hover:text-[#a93415]" style={{ color: "#4a473f" }}>
            &larr; Alle kategorier
          </Link>
          <p className="mt-8 text-sm" style={{ color: "#4a473f" }}>
            Fant ikke denne kategorien.
          </p>
        </div>
      </main>
    );
  }

  const icon = ravnIcon(category.id);
  const articles = CATEGORY_ARTICLES[category.id] ?? [];
  const canVote = !!uid && !votingId;
  const problemName = (r: Remedy) => problemById.get(r.problemId)?.name ?? category.name;

  return (
    <main
      className="ravn relative flex min-h-screen flex-col overflow-x-clip"
      style={{ background: "#EFEADE", "--focus-ring": "#a93415" } as React.CSSProperties}
    >
      <Paper id="kat-page" variant="light" />

      <div className="relative z-[3]">
        {/* Topp: brødsmuler, kategoribilde, tittel, ingress og tall, med
            underkategori-pillene under en Ink-linje. */}
        <section style={{ padding: "clamp(32px,4.4vw,64px) clamp(20px,3.5vw,48px) clamp(28px,3vw,40px)" }}>
          <div className="mx-auto flex max-w-[1440px] flex-col" style={{ gap: "clamp(20px,2.4vw,32px)" }}>
            <nav aria-label="Brødsmuler" className="flex gap-2" style={{ fontSize: 13, fontWeight: 600, color: "var(--ravn-muted)" }}>
              <Link href="/" className="transition-colors hover:text-[#a93415]" style={{ color: "var(--ravn-muted)" }}>
                Forsiden
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" style={{ color: "var(--ravn-ink)" }}>
                {category.name}
              </span>
            </nav>

            <div className="flex flex-wrap items-end justify-between" style={{ gap: "20px 48px" }}>
              <div className="flex max-w-[980px] flex-wrap items-center" style={{ gap: "clamp(16px,2.4vw,40px)" }}>
                {icon && (
                  <span
                    role="img"
                    aria-label={category.name}
                    className="ravn-grain-icon block shrink-0 bg-contain bg-center bg-no-repeat"
                    style={{ width: "clamp(120px,13vw,200px)", aspectRatio: "1/1", margin: "-8px 0 -8px -12px", backgroundImage: `url(${icon})`, "--icon": `url(${icon})` } as React.CSSProperties}
                  />
                )}
                <div className="flex min-w-0 flex-col gap-4" style={{ flex: "1 1 320px" }}>
                  <h1
                    className="ravn-serif m-0 text-balance"
                    style={{ fontWeight: 500, fontSize: "clamp(56px,7vw,112px)", lineHeight: 0.95, letterSpacing: "-.02em" }}
                  >
                    {category.name}
                  </h1>
                  <p className="m-0" style={{ maxWidth: "48ch", fontSize: "clamp(17px,1.3vw,19px)", lineHeight: 1.6, color: "#3d3a33" }}>
                    {category.tagline}
                  </p>
                </div>
              </div>
              {categoryRemedies.length > 0 && (
                <div className="flex" style={{ gap: "clamp(24px,3vw,48px)" }}>
                  {[
                    [fmt(categoryRemedies.length), "råd"],
                    [fmt(totalVotes), "stemmer"],
                  ].map(([n, label]) => (
                    <span key={label} className="flex flex-col gap-0.5">
                      <span className="ravn-serif" style={{ fontSize: "clamp(32px,3vw,44px)", lineHeight: 1 }}>
                        {n}
                      </span>
                      <span className="ravn-meta">{label}</span>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {subs.length > 0 && (
              <div className="flex flex-col gap-3" style={{ paddingTop: 18, borderTop: "1px solid var(--ravn-ink)" }}>
                <div className="ravn-pill-row flex gap-2" role="group" aria-label="Filtrer på emne">
                  {[{ id: ALL, name: "Alle", n: categoryRemedies.length }, ...subs.map((s) => ({ id: s.id, name: s.name, n: countBySub.get(s.id) ?? 0 }))].map(
                    (s) => (
                      <button
                        key={s.id}
                        type="button"
                        className="ravn-pill-filter"
                        aria-pressed={selectedSub === s.id}
                        onClick={() => setSelectedSub(s.id)}
                      >
                        {s.name}
                        <span style={{ fontSize: 13, opacity: 0.7 }}>{s.n}</span>
                      </button>
                    )
                  )}
                </div>
                {/* Plage-sidene nås herfra når et emne er valgt (erstatter
                    det gamle "Velg plage"-rutenettet). */}
                {activeProblems.length > 0 && (
                  <p className="m-0" style={{ fontSize: 15, color: "var(--ravn-muted)" }}>
                    Se alle råd om{" "}
                    {activeProblems.map((p, i) => (
                      <span key={p.id}>
                        {i > 0 && (i === activeProblems.length - 1 ? " og " : ", ")}
                        <Link
                          href={`/problem/${p.id}`}
                          className="transition-opacity hover:opacity-75"
                          style={{ color: "var(--ravn-ink)", fontWeight: 600, textDecoration: "none", borderBottom: "2px solid #a93415" }}
                        >
                          {p.name.toLowerCase()}
                        </Link>
                      </span>
                    ))}
                  </p>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Mest nyttige: tre kort med bue (bilde om rådet har et, ellers
            kategoribildet), stemmer, lagre og folkets dom. */}
        {top.length > 0 ? (
          <section style={{ padding: "clamp(24px,3vw,40px) clamp(20px,3.5vw,48px) clamp(56px,7vw,96px)" }}>
            <div className="mx-auto max-w-[1440px]">
              <div className="ravn-head">
                <h2 className="ravn-h2">
                  {activeSub ? `Mest nyttige ${activeSub.topCategoryId === "kultur" ? "innen" : "mot"} ${activeSub.name.toLowerCase()}` : `Mest nyttige i ${category.name}`}
                </h2>
                <span className="ravn-meta">Sortert etter folkets dom</span>
              </div>
              <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,max(300px,calc((100% - 72px) / 3))),1fr))", gap: "clamp(20px,2.4vw,36px)" }}>
                {top.map((r) => {
                  const img = REMEDY_IMAGES[r.title]?.src;
                  const vote = myVoteByRemedy.get(r.id);
                  const saved = savedIds.has(r.id);
                  return (
                    <article key={r.id} className="ravn-card ravn-card--tile flex flex-col gap-4">
                      <Link
                        href={`/remedy/${r.id}`}
                        className="relative block overflow-hidden"
                        style={{ aspectRatio: "16/9", borderRadius: "999px 999px 6px 6px", background: "var(--ravn-sand)" }}
                        aria-label={r.title}
                      >
                        {img ? (
                          <Image src={img} alt="" fill sizes="(max-width: 720px) 100vw, 33vw" className="object-cover" style={{ filter: "grayscale(.15) contrast(.95)" }} />
                        ) : (
                          icon && (
                            <>
                            <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]" style={{ background: "var(--ember-grain)" }} />
                            <span
                              aria-hidden="true"
                              className="absolute z-[1] bg-contain bg-no-repeat"
                              style={{ inset: "26% 34% 10%", backgroundImage: `url(${icon})`, backgroundPosition: "center bottom" }}
                            />
                            </>
                          )
                        )}
                      </Link>
                      <span className="ravn-meta">{problemName(r)}</span>
                      <Link
                        href={`/remedy/${r.id}`}
                        className="ravn-link ravn-link--ember ravn-card__link -mt-2"
                        style={{ fontSize: "clamp(20px,1.6vw,24px)", lineHeight: 1.25, letterSpacing: "-.01em", color: "var(--ravn-text2)" }}
                      >
                        {r.title}
                      </Link>
                      <div className="mt-auto flex items-center gap-2" style={{ paddingTop: 14, borderTop: "1px solid var(--ravn-line)" }}>
                        <button
                          type="button"
                          className="ravn-vote"
                          aria-pressed={vote === "up"}
                          aria-label={`Det virket (${r.votesUp})`}
                          disabled={!canVote}
                          onClick={() => handleVote(r.id, "up")}
                        >
                          <UpIcon />
                          {fmt(r.votesUp)}
                        </button>
                        <button
                          type="button"
                          className="ravn-vote ravn-vote--down"
                          aria-pressed={vote === "down"}
                          aria-label={`Virket ikke (${r.votesDown ?? 0})`}
                          disabled={!canVote}
                          onClick={() => handleVote(r.id, "down")}
                        >
                          <DownIcon />
                          {fmt(r.votesDown ?? 0)}
                        </button>
                        <button
                          type="button"
                          className="ravn-save"
                          aria-pressed={saved}
                          aria-label={saved ? "Fjern fra Mine råd" : "Lagre råd"}
                          title={saved ? "Fjern fra Mine råd" : "Lagre råd"}
                          disabled={!uid || savingId === r.id}
                          onClick={() => handleToggleSaved(r.id)}
                        >
                          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" style={{ fill: saved ? "currentColor" : "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" }}>
                            <path d="M6 3.5h12v17l-6-4-6 4Z" />
                          </svg>
                        </button>
                        <span className="ml-auto" style={{ fontSize: 15 }}>
                          <b style={{ fontWeight: 600 }}>{folketsDom(r)} %</b> <span style={{ color: "var(--ravn-muted)" }}>virket</span>
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        ) : (
          <section style={{ padding: "clamp(24px,3vw,40px) clamp(20px,3.5vw,48px) clamp(40px,5vw,64px)" }}>
            <p className="ravn-serif mx-auto m-0 max-w-[1440px]" style={{ fontSize: 22, color: "#3d3a33" }}>
              Ingen råd her ennå.{" "}
              <Link href="/del-rad" style={{ fontFamily: "var(--font-source-sans), sans-serif", fontSize: 15, fontWeight: 600, color: "var(--ravn-ink)", textDecoration: "none", borderBottom: "2px solid #a93415" }}>
                Del det første →
              </Link>
            </p>
          </section>
        )}

        {/* Flere råd (rangert liste) + sidekolonne med Les også og
            Har du et godt råd å dele?. Boksen står i kolonnen (ikke nederst
            på siden) og følger med mens man scroller listen. */}
        <section style={{ padding: "0 clamp(20px,3.5vw,48px) clamp(56px,7vw,104px)" }}>
            <div className="mx-auto flex max-w-[1440px] flex-wrap items-start" style={{ gap: "clamp(40px,6vw,96px)" }}>
              {top.length > 0 && (
                <div className="min-w-0" style={{ flex: "1.8 1 560px" }}>
                  <div className="ravn-head" style={{ marginBottom: 0 }}>
                    <h2 className="ravn-h2">Flere råd</h2>
                    <span className="ravn-meta">{fmt(ranked.length)} råd totalt</span>
                  </div>
                  {rest.length > 0 ? (
                    <ol className="m-0 list-none p-0">
                      {rest.map((r) => {
                        const vote = myVoteByRemedy.get(r.id);
                        return (
                          <li
                            key={r.id}
                            className="ravn-card ravn-card--row grid items-center"
                            style={{
                              gridTemplateColumns: "clamp(64px,7vw,96px) minmax(0,1fr) auto",
                              gap: "8px clamp(14px,2vw,28px)",
                              padding: "18px 0",
                              borderBottom: "1px solid var(--ravn-line)",
                            }}
                          >
                            <span className="ravn-serif ravn-ember-text" style={{ fontSize: "clamp(32px,3vw,44px)", lineHeight: 0.9, letterSpacing: "-.03em" }}>
                              {folketsDom(r)}
                              <span style={{ fontSize: ".45em" }}>%</span>
                            </span>
                            <span className="flex min-w-0 flex-col gap-1">
                              <Link
                                href={`/remedy/${r.id}`}
                                className="ravn-link ravn-link--ember ravn-card__link"
                                style={{ fontSize: "clamp(18px,1.4vw,21px)", fontWeight: 500, lineHeight: 1.25, color: "var(--ravn-ink)" }}
                              >
                                {r.title}
                              </Link>
                              <span className="ravn-meta">
                                {problemName(r)} · {fmt(r.totalVotes)} har prøvd
                              </span>
                            </span>
                            <button
                              type="button"
                              className="ravn-vote"
                              aria-pressed={vote === "up"}
                              aria-label={`Det virket (${r.votesUp})`}
                              disabled={!canVote}
                              onClick={() => handleVote(r.id, "up")}
                            >
                              <UpIcon />
                              {fmt(r.votesUp)}
                            </button>
                          </li>
                        );
                      })}
                    </ol>
                  ) : (
                    <p className="ravn-serif m-0" style={{ padding: "24px 0", fontSize: 22, color: "#3d3a33" }}>
                      Ingen flere råd her ennå.{" "}
                      <Link href="/del-rad" style={{ fontFamily: "var(--font-source-sans), sans-serif", fontSize: 15, fontWeight: 600, color: "var(--ravn-ink)", textDecoration: "none", borderBottom: "2px solid #a93415" }}>
                        Del et →
                      </Link>
                    </p>
                  )}
                  {category.id === "helseogvelvare" && (
                    <p className="m-0" style={{ marginTop: 24, maxWidth: "70ch", fontSize: 13, lineHeight: 1.55, color: "var(--ravn-muted)" }}>
                      {HEALTH_NOTE}
                    </p>
                  )}
                </div>
              )}

              <aside
                className="flex flex-col gap-4 self-stretch max-[959px]:order-first"
                style={{ flex: "1 1 280px", maxWidth: top.length > 0 ? 400 : 720 }}
              >
                {articles.length > 0 && <span className="ravn-meta">Les også</span>}
                  {articles.map((a) => (
                    <Link key={a.href} href={a.href} className="group flex flex-col gap-3" style={{ color: "var(--ravn-ink)", textDecoration: "none" }}>
                      <span className="relative block overflow-hidden" style={{ aspectRatio: "4/3", borderRadius: 6, background: "var(--ravn-sand)" }}>
                        <Image
                          src={a.image}
                          alt={a.alt}
                          fill
                          sizes="400px"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                        />
                      </span>
                      <span className="ravn-meta">{a.kicker}</span>
                      <span
                        className="ravn-serif group-hover:underline"
                        style={{ fontSize: "clamp(22px,1.8vw,26px)", fontWeight: 500, lineHeight: 1.15, textDecorationColor: "#a93415", textDecorationThickness: 3, textUnderlineOffset: 5 }}
                      >
                        {a.title}
                      </span>
                    </Link>
                  ))}
                <div className="sticky top-[100px] mt-4">
                  <ShareAdviceBox id="kat-cta" variant="compact" />
                </div>
              </aside>
            </div>
          </section>
      </div>
    </main>
  );
}
