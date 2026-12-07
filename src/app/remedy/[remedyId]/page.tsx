"use client";

import { use, useEffect, useMemo, useState } from "react";
import { collection, doc, onSnapshot, query, where } from "firebase/firestore";
import Image from "next/image";
import Link from "next/link";
import { db } from "@/lib/firebase";
import { useAnonAuth } from "@/lib/useAnonAuth";
import { castVote } from "@/lib/votes";
import { setSaved } from "@/lib/saves";
import { wilsonScore } from "@/lib/wilson";
import { REMEDY_DETAILS, REMEDY_IMAGES } from "@/lib/remedyImages";
import { TOP_CATEGORIES, subcategoryForSlug } from "@/lib/categories";
import { Paper } from "@/components/Paper";
import { ravnIcon, folketsDom, fmt, UpIcon, DownIcon, HEALTH_NOTE } from "@/components/ravn/shared";
import { toProblem, type Problem, type Remedy, type Vote } from "@/lib/types";

// Rådside etter "Ravn Radside" i design_handoff_ravn_trinnvis: tittel,
// ingress og folkets dom med store stemmeknapper øverst, bilde i bue til
// høyre, "Du trenger" (avkrysningsliste) og "Slik gjør du" (nummererte
// steg), Erfaringer (skjema + liste) og "Andre råd mot …". Ekte data fra
// Firestore: erfaringene er stemmer med kommentar (castVote), så de har
// ingen navn/alder/sted eller "Nyttig"-teller slik prototypen viser.

type Sort = "nyeste" | "up" | "down";

function formatDate(v: Vote) {
  const d = v.createdAt?.toDate();
  return d ? d.toLocaleDateString("nb-NO", { day: "numeric", month: "long", year: "numeric" }) : "";
}

export default function RemedyDetailPage({
  params,
}: {
  params: Promise<{ remedyId: string }>;
}) {
  const { remedyId } = use(params);
  const uid = useAnonAuth();

  const [remedy, setRemedy] = useState<Remedy | null>(null);
  const [missing, setMissing] = useState(false);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [siblings, setSiblings] = useState<Remedy[]>([]);
  const [votes, setVotes] = useState<Vote[]>([]);
  const [saved, setSavedState] = useState(false);
  const [saving, setSaving] = useState(false);
  const [voting, setVoting] = useState(false);
  const [checked, setChecked] = useState<Set<number>>(new Set());
  const [verdict, setVerdict] = useState<"up" | "down" | null>(null);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [sort, setSort] = useState<Sort>("nyeste");

  useEffect(() => {
    const unsub = onSnapshot(doc(db, "remedies", remedyId), (snap) => {
      if (snap.exists()) setRemedy({ id: snap.id, ...(snap.data() as Omit<Remedy, "id">) });
      else setMissing(true);
    });
    return unsub;
  }, [remedyId]);

  const problemId = remedy?.problemId;

  useEffect(() => {
    if (!problemId) return;
    const unsubProblem = onSnapshot(doc(db, "problems", problemId), (snap) => {
      if (snap.exists()) setProblem(toProblem(snap.id, snap.data() as Omit<Problem, "id">));
    });
    const unsubSiblings = onSnapshot(query(collection(db, "remedies"), where("problemId", "==", problemId)), (snap) => {
      setSiblings(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Remedy, "id">) })));
    });
    return () => {
      unsubProblem();
      unsubSiblings();
    };
  }, [problemId]);

  useEffect(() => {
    const q = query(collection(db, "votes"), where("remedyId", "==", remedyId));
    const unsub = onSnapshot(q, (snap) => {
      setVotes(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Vote, "id">) })));
    });
    return unsub;
  }, [remedyId]);

  useEffect(() => {
    if (!uid) return;
    const unsub = onSnapshot(
      doc(db, "saves", `${remedyId}_${uid}`),
      (snap) => setSavedState(snap.exists()),
      () => {
        // Stille feil, på linje med stemmegivning.
      }
    );
    return unsub;
  }, [remedyId, uid]);

  const myVote = useMemo(() => votes.find((v) => v.userId === uid), [votes, uid]);
  const experiences = useMemo(() => votes.filter((v) => v.comment), [votes]);
  const shownExperiences = useMemo(
    () =>
      experiences
        .filter((v) => sort === "nyeste" || v.voteType === sort)
        .sort((a, b) => (b.createdAt?.toMillis() ?? 0) - (a.createdAt?.toMillis() ?? 0)),
    [experiences, sort]
  );
  const similar = useMemo(
    () =>
      siblings
        .filter((r) => r.id !== remedyId)
        .sort((a, b) => wilsonScore(b.votesUp, b.totalVotes) - wilsonScore(a.votesUp, a.totalVotes))
        .slice(0, 3),
    [siblings, remedyId]
  );

  const sub = problem ? subcategoryForSlug(problem.slug) : undefined;
  const category = sub ? TOP_CATEGORIES.find((c) => c.id === sub.topCategoryId) : undefined;
  const icon = ravnIcon(category?.id);
  const isHealth = category?.id === "helseogvelvare";

  // Stemmeknappene øverst tar vare på en erfaring du allerede har skrevet
  // (castVote overskriver kommentaren med det som sendes inn).
  async function handleVote(voteType: "up" | "down") {
    if (!uid) return;
    setVoting(true);
    try {
      await castVote(remedyId, uid, voteType, myVote?.comment ?? "");
    } catch {
      // ignorert, samme som resten av siden
    } finally {
      setVoting(false);
    }
  }

  async function handleToggleSaved() {
    if (!uid) return;
    setSaving(true);
    try {
      await setSaved(remedyId, uid, !saved);
    } catch {
      // ignorert
    } finally {
      setSaving(false);
    }
  }

  const chosenVerdict = verdict ?? myVote?.voteType ?? "up";
  const canSend = !!uid && draft.trim().length >= 3 && !sending;

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!canSend || !uid) return;
    setSending(true);
    setSendError(null);
    try {
      await castVote(remedyId, uid, chosenVerdict, draft);
      setDraft("");
      setSort("nyeste");
    } catch {
      setSendError("Noe gikk feil. Prøv igjen.");
    } finally {
      setSending(false);
    }
  }

  const pad = "clamp(20px,3.5vw,48px)";

  if (missing) {
    return (
      <main className="ravn min-h-full" style={{ background: "#EFEADE", padding: `64px ${pad}` }}>
        <p className="ravn-serif m-0" style={{ fontSize: 22 }}>
          Fant ikke dette rådet.{" "}
          <Link href="/alle" style={{ fontSize: 15, fontWeight: 600, color: "var(--ravn-ink)", textDecoration: "none", borderBottom: "2px solid #a93415" }}>
            Se alle råd →
          </Link>
        </p>
      </main>
    );
  }

  if (!remedy) {
    return (
      <main className="ravn min-h-full" style={{ background: "#EFEADE", padding: `64px ${pad}` }}>
        <p className="ravn-meta m-0">Laster …</p>
      </main>
    );
  }

  const details = REMEDY_DETAILS[remedy.title];
  const image = REMEDY_IMAGES[remedy.title]?.src ?? details?.drawing;
  const need = remedy.need?.filter((x) => x.trim()) ?? [];
  const steps = remedy.steps?.filter((x) => x.trim()) ?? [];
  const author = !remedy.anonymous && remedy.authorName ? remedy.authorName : null;

  return (
    <main className="ravn relative min-h-full overflow-x-clip" style={{ background: "#EFEADE", "--focus-ring": "#a93415" } as React.CSSProperties}>
      <Paper id="rad-page" variant="light" />

      <div className="relative z-[3]">
        {/* Topp: brødsmuler, tittel, ingress, folkets dom + stemmer, bilde. */}
        <section style={{ padding: `clamp(28px,4vw,56px) ${pad} clamp(40px,5vw,72px)` }}>
          <div className="mx-auto flex max-w-[1440px] flex-col" style={{ gap: "clamp(24px,3vw,40px)" }}>
            <nav aria-label="Brødsmuler" className="flex flex-wrap gap-2" style={{ fontSize: 13, fontWeight: 600, color: "var(--ravn-muted)" }}>
              <Link href="/" className="transition-colors hover:text-[#a93415]" style={{ color: "var(--ravn-muted)" }}>
                Forsiden
              </Link>
              {category && (
                <>
                  <span aria-hidden="true">/</span>
                  <Link href={`/kategori/${category.id}`} className="transition-colors hover:text-[#a93415]" style={{ color: "var(--ravn-muted)" }}>
                    {category.name}
                  </Link>
                </>
              )}
              {problem && (
                <>
                  <span aria-hidden="true">/</span>
                  <Link href={`/problem/${problem.id}`} className="transition-colors hover:text-[#a93415]" style={{ color: "var(--ravn-muted)" }}>
                    {problem.name}
                  </Link>
                </>
              )}
            </nav>

            <div className="flex flex-wrap items-end" style={{ gap: "clamp(32px,5vw,88px)" }}>
              <div className="flex min-w-0 flex-col gap-[22px]" style={{ flex: "1.5 1 520px" }}>
                <h1 className="m-0 text-balance" style={{ fontSize: "clamp(38px,4.6vw,72px)", fontWeight: 700, lineHeight: 1, letterSpacing: "-.035em" }}>
                  {remedy.title}
                </h1>
                {remedy.description && (
                  <p className="ravn-serif m-0 text-pretty" style={{ maxWidth: "40ch", fontSize: "clamp(20px,1.7vw,24px)", lineHeight: 1.45, color: "var(--ravn-text2)" }}>
                    {remedy.description}
                  </p>
                )}
                <div className="flex flex-wrap items-center" style={{ gap: "6px 18px", fontSize: 14, color: "var(--ravn-muted)" }}>
                  {author && (
                    <span>
                      Delt av <b style={{ fontWeight: 600, color: "var(--ravn-ink)" }}>{author}</b>
                    </span>
                  )}
                  <span>
                    {fmt(experiences.length)} {experiences.length === 1 ? "erfaring" : "erfaringer"}
                  </span>
                </div>

                <div className="flex flex-wrap items-center" style={{ gap: "20px 32px", paddingTop: 22, borderTop: "1px solid var(--ravn-ink)" }}>
                  {remedy.totalVotes > 0 ? (
                    <div className="flex items-baseline gap-3">
                      <span className="ravn-serif ravn-ember-text" style={{ fontSize: "clamp(56px,5.4vw,84px)", lineHeight: 0.9, letterSpacing: "-.03em" }}>
                        {folketsDom(remedy)}
                        <span style={{ fontSize: ".45em" }}>%</span>
                      </span>
                      <span className="flex flex-col gap-0.5" style={{ fontSize: 15, lineHeight: 1.3 }}>
                        <b style={{ fontWeight: 600 }}>virket</b>
                        <span style={{ color: "var(--ravn-muted)" }}>for {fmt(remedy.totalVotes)} som har prøvd</span>
                      </span>
                    </div>
                  ) : (
                    <span className="ravn-serif" style={{ fontSize: 22, color: "#3d3a33" }}>
                      Ingen har sagt fra ennå. Har du prøvd det?
                    </span>
                  )}
                  <div className="flex flex-wrap gap-2 sm:ml-auto">
                    <button
                      type="button"
                      className="ravn-vote ravn-vote--lg"
                      aria-pressed={myVote?.voteType === "up"}
                      disabled={!uid || voting}
                      onClick={() => handleVote("up")}
                    >
                      <UpIcon />
                      Virket · {fmt(remedy.votesUp)}
                    </button>
                    <button
                      type="button"
                      className="ravn-vote ravn-vote--down ravn-vote--lg"
                      aria-pressed={myVote?.voteType === "down"}
                      disabled={!uid || voting}
                      onClick={() => handleVote("down")}
                    >
                      <DownIcon />
                      Ikke · {fmt(remedy.votesDown ?? 0)}
                    </button>
                    <button
                      type="button"
                      className="ravn-save ravn-save--lg"
                      aria-pressed={saved}
                      disabled={!uid || saving}
                      onClick={handleToggleSaved}
                    >
                      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" style={{ fill: saved ? "currentColor" : "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" }}>
                        <path d="M6 3.5h12v17l-6-4-6 4Z" />
                      </svg>
                      {saved ? "Lagret" : "Lagre"}
                    </button>
                  </div>
                </div>
                {myVote && !myVote.comment && (
                  <p className="m-0" style={{ marginTop: -6, fontSize: 14, color: "var(--ravn-text3)" }}>
                    Takk! Fortell gjerne hvordan det gikk,{" "}
                    <a href="#erfaringer" style={{ fontWeight: 600, color: "var(--ravn-ink)", textDecoration: "none", borderBottom: "2px solid #a93415" }}>
                      skriv en erfaring ↓
                    </a>
                  </p>
                )}
              </div>

              <figure className="m-0 mx-auto min-w-0 w-full" style={{ flex: "1 1 300px", maxWidth: 520 }}>
                <div className="relative overflow-hidden" style={{ aspectRatio: "4/5", borderRadius: "999px 999px 6px 6px", background: "var(--ravn-sand)" }}>
                  {image ? (
                    <Image
                      src={image}
                      alt={remedy.title}
                      fill
                      priority
                      sizes="(max-width: 900px) 100vw, 520px"
                      className={REMEDY_IMAGES[remedy.title] ? "object-cover" : "object-contain"}
                      style={{ filter: "grayscale(.15) contrast(.95)" }}
                    />
                  ) : (
                    icon && (
                      <>
                        <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]" style={{ background: "var(--ember-grain)" }} />
                        <span
                          role="img"
                          aria-label={category?.name}
                          className="absolute z-[1] bg-contain bg-center bg-no-repeat"
                          style={{ inset: "28% 22%", backgroundImage: `url(${icon})` }}
                        />
                      </>
                    )
                  )}
                </div>
              </figure>
            </div>
          </div>
        </section>

        {/* Oppskrift: Du trenger + Slik gjør du (+ Om rådet og helsemerknad). */}
        {(need.length > 0 || steps.length > 0 || details || remedy.source || isHealth) && (
          <section style={{ padding: `0 ${pad} clamp(56px,7vw,104px)` }}>
            <div
              className="mx-auto flex max-w-[1440px] flex-wrap items-start"
              style={{ gap: "clamp(40px,6vw,104px)", borderTop: "1px solid var(--ravn-ink)", paddingTop: "clamp(32px,4vw,56px)" }}
            >
              {need.length > 0 && (
                <div className="flex flex-col gap-[18px]" style={{ flex: "1 1 280px", maxWidth: 400 }}>
                  <h2 className="ravn-h2">Du trenger</h2>
                  <span className="ravn-meta">Kryss av mens du går</span>
                  <ul className="m-0 flex list-none flex-col p-0">
                    {need.map((item, i) => {
                      const on = checked.has(i);
                      return (
                        <li key={i}>
                          <button
                            type="button"
                            aria-pressed={on}
                            onClick={() =>
                              setChecked((prev) => {
                                const next = new Set(prev);
                                if (on) next.delete(i);
                                else next.add(i);
                                return next;
                              })
                            }
                            className="ravn-check"
                          >
                            <span className="ravn-check__box" aria-hidden="true">
                              <svg viewBox="0 0 24 24" width="14" height="14" style={{ fill: "none", stroke: "currentColor", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" }}>
                                <path d="M20 6 9 17l-5-5" />
                              </svg>
                            </span>
                            <span className="ravn-check__text">{item}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              <div className="flex min-w-0 flex-col gap-[18px]" style={{ flex: "1.6 1 420px" }}>
                {steps.length > 0 && (
                  <>
                    <h2 className="ravn-h2">Slik gjør du</h2>
                    <ol className="m-0 flex list-none flex-col p-0">
                      {steps.map((s, i) => (
                        <li
                          key={i}
                          className="grid gap-4"
                          style={{ gridTemplateColumns: "clamp(48px,5vw,72px) minmax(0,1fr)", padding: "20px 0", borderBottom: "1px solid var(--ravn-line)" }}
                        >
                          <span className="ravn-serif italic" style={{ fontSize: "clamp(36px,3.4vw,48px)", lineHeight: 1, color: "var(--ravn-teal)" }}>
                            {i + 1}.
                          </span>
                          <span className="text-pretty" style={{ fontSize: 17, lineHeight: 1.6, color: "#3d3a33", paddingTop: 6 }}>
                            {s}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </>
                )}

                {(details || remedy.source) && (
                  <div className="flex flex-col gap-4">
                    <h2 className="ravn-h2">Om rådet</h2>
                    {remedy.source && (
                      <p className="ravn-serif m-0" style={{ fontSize: 20, lineHeight: 1.5, color: "var(--ravn-text2)" }}>
                        {remedy.source}
                      </p>
                    )}
                    {details?.paragraphs.map((p, i) => (
                      <p key={i} className="m-0 text-pretty" style={{ maxWidth: "68ch", fontSize: 17, lineHeight: 1.65, color: "#3d3a33" }}>
                        {p}
                      </p>
                    ))}
                  </div>
                )}

                {isHealth && (
                  <div className="flex items-start gap-3.5" style={{ padding: "18px 20px", borderRadius: 6, background: "var(--ravn-sand-light)", fontSize: 15, lineHeight: 1.55, color: "#3d3a33" }}>
                    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" style={{ flex: "none", marginTop: 2, fill: "none", stroke: "var(--ravn-ink)", strokeWidth: 2, strokeLinecap: "round" }}>
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 11v5M12 8h.01" />
                    </svg>
                    <span>
                      <b style={{ fontWeight: 600, color: "var(--ravn-ink)" }}>Om helseråd:</b> {HEALTH_NOTE}
                      {/honning/i.test(`${remedy.title} ${remedy.description} ${need.join(" ")}`) && " Honning skal ikke gis til barn under ett år."}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Erfaringer: skjema (Virket / Virket ikke + tekst) og listen. */}
      <section id="erfaringer" className="relative scroll-mt-24" style={{ padding: `clamp(56px,7vw,104px) ${pad}`, background: "var(--ravn-sage-tint)" }}>
        <div className="relative z-[3] mx-auto flex max-w-[1440px] flex-wrap items-start" style={{ gap: "clamp(40px,6vw,104px)" }}>
          <div className="flex flex-col gap-5" style={{ flex: "1 1 280px", maxWidth: 400 }}>
            <h2 className="ravn-h2">Erfaringer</h2>
            <p className="ravn-serif m-0" style={{ fontSize: 20, lineHeight: 1.45, color: "var(--ravn-text2)" }}>
              Det er her svaret ofte ligger: for hvem det virket, hvor fort, og hva de ville gjort annerledes.
            </p>
            <form onSubmit={handleSend} className="flex flex-col gap-3" style={{ padding: 20, borderRadius: 6, background: "var(--ravn-bone)", boxShadow: "inset 0 0 0 1px var(--ravn-sand)" }}>
              <span className="ravn-meta">Hvordan gikk det for deg?</span>
              <div className="flex gap-2" role="group" aria-label="Virket det?">
                {(
                  [
                    ["up", "Virket"],
                    ["down", "Virket ikke"],
                  ] as const
                ).map(([v, label]) => (
                  <button key={v} type="button" className="ravn-pill-filter" aria-pressed={chosenVerdict === v} onClick={() => setVerdict(v)}>
                    {label}
                  </button>
                ))}
              </div>
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                rows={4}
                aria-label="Din erfaring"
                placeholder="F.eks. «Hjalp på halsen, men jeg tok mindre ingefær.»"
                className="no-focus-ring w-full resize-y focus:shadow-[inset_0_0_0_2px_#111110]"
                style={{ padding: "12px 14px", border: "1px solid var(--ravn-edge)", borderRadius: 6, background: "var(--ravn-field)", font: "400 16px/1.5 var(--font-source-sans), sans-serif", color: "var(--ravn-ink)", outline: "none" }}
              />
              <button type="submit" disabled={!canSend} className="ravn-send">
                Del erfaringen
              </button>
              {!uid && <span className="ravn-meta">Kobler til …</span>}
              {sendError && (
                <span style={{ fontSize: 14, color: "var(--ravn-text3)" }}>{sendError}</span>
              )}
            </form>
          </div>

          <div className="flex min-w-0 flex-col gap-2" style={{ flex: "1.6 1 420px" }}>
            <div className="flex flex-wrap items-center justify-between gap-3" style={{ paddingBottom: 14, borderBottom: "1px solid var(--ravn-ink)" }}>
              <span style={{ fontSize: 15, color: "var(--ravn-text3)" }}>
                <b style={{ fontWeight: 600, color: "var(--ravn-ink)" }}>{fmt(experiences.length)}</b> {experiences.length === 1 ? "erfaring" : "erfaringer"}
              </span>
              <div role="group" aria-label="Sorter erfaringer" className="flex gap-1">
                {(
                  [
                    ["nyeste", "Nyeste"],
                    ["up", "Virket"],
                    ["down", "Virket ikke"],
                  ] as const
                ).map(([v, label]) => (
                  <button key={v} type="button" className="ravn-pill-filter ravn-pill-filter--sm" aria-pressed={sort === v} onClick={() => setSort(v)}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
            {shownExperiences.length > 0 ? (
              <ul className="m-0 flex list-none flex-col p-0">
                {shownExperiences.map((v) => (
                  <li key={v.id} className="flex flex-col gap-2.5" style={{ padding: "22px 0", borderBottom: "1px solid var(--ravn-sand)" }}>
                    <div className="flex flex-wrap items-center" style={{ gap: "8px 12px" }}>
                      <span
                        className="inline-flex items-center"
                        style={{
                          height: 26,
                          padding: "0 10px",
                          borderRadius: 999,
                          background: v.voteType === "up" ? "var(--ember-grain), #a93415" : "var(--ravn-sand)",
                          color: v.voteType === "up" ? "var(--ravn-bone)" : "var(--ravn-ink)",
                          fontSize: 12,
                          fontWeight: 700,
                          letterSpacing: ".06em",
                          textTransform: "uppercase",
                        }}
                      >
                        {v.voteType === "up" ? "Virket" : "Virket ikke"}
                      </span>
                      <span style={{ fontSize: 14, color: "var(--ravn-muted)" }}>{formatDate(v)}</span>
                      {v.userId === uid && <span style={{ fontSize: 14, color: "var(--ravn-muted)" }}>· din erfaring</span>}
                    </div>
                    <p className="ravn-serif m-0 text-pretty" style={{ maxWidth: "62ch", fontSize: 19, lineHeight: 1.5, color: "var(--ravn-ink)" }}>
                      {v.comment}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="ravn-serif m-0" style={{ padding: "22px 0", fontSize: 20, color: "#3d3a33" }}>
                {experiences.length === 0 ? "Ingen har delt en erfaring ennå. Bli den første." : "Ingen erfaringer her ennå."}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Andre råd mot samme plage. */}
      {similar.length > 0 && problem && (
        <section className="relative z-[3]" style={{ padding: `clamp(56px,7vw,104px) ${pad}` }}>
          <div className="mx-auto max-w-[1440px]">
            <div className="ravn-head">
              <h2 className="ravn-h2">Andre råd mot {problem.name.toLowerCase()}</h2>
              <Link
                href={`/problem/${problem.id}`}
                style={{ fontSize: 15, fontWeight: 600, color: "var(--ravn-ink)", textDecoration: "none", borderBottom: "2px solid #a93415", paddingBottom: 2 }}
              >
                Se alle {fmt(siblings.length)} →
              </Link>
            </div>
            <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(min(100%,max(300px,calc((100% - 72px) / 3))),1fr))", gap: "clamp(20px,2.4vw,36px)" }}>
              {similar.map((r) => {
                const img = REMEDY_IMAGES[r.title]?.src;
                return (
                  <article key={r.id} className="ravn-card ravn-card--tile flex flex-col gap-4">
                    <Link
                      href={`/remedy/${r.id}`}
                      aria-label={r.title}
                      className="relative block overflow-hidden"
                      style={{ aspectRatio: "16/9", borderRadius: "999px 999px 6px 6px", background: "var(--ravn-sand)" }}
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
                    <Link
                      href={`/remedy/${r.id}`}
                      className="ravn-link ravn-link--ember ravn-card__link"
                      style={{ fontSize: "clamp(20px,1.6vw,24px)", lineHeight: 1.25, letterSpacing: "-.01em", color: "var(--ravn-text2)" }}
                    >
                      {r.title}
                    </Link>
                    <div className="mt-auto flex items-center gap-2" style={{ paddingTop: 14, borderTop: "1px solid var(--ravn-line)" }}>
                      <span className="inline-flex items-center gap-1.5" style={{ height: 36, padding: "0 12px 0 8px", border: "1px solid var(--ravn-ink)", borderRadius: 999, fontSize: 15, fontWeight: 600 }}>
                        <UpIcon />
                        {fmt(r.votesUp)}
                      </span>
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
      )}
    </main>
  );
}
