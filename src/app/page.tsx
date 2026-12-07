"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { wilsonScore } from "@/lib/wilson";
import { useAnonAuth } from "@/lib/useAnonAuth";
import { castVote } from "@/lib/votes";
import { setSaved } from "@/lib/saves";
import { BookTips } from "@/components/BookTips";
import { toProblem, type Problem, type Remedy } from "@/lib/types";
import { Paper } from "@/components/Paper";
import { TOP_CATEGORIES, subcategoryForSlug } from "@/lib/categories";
import { RavnArticles } from "@/components/ravn/RavnArticles";
import { HomeDeck } from "@/components/rb9/HomeDeck";
import { SceneBackdrop, SceneHero, SceneTopics } from "@/components/rb9/SceneScreens";
import { Rb9FolketsDom, type Rb9Ranked } from "@/components/rb9/Rb9FolketsDom";
import { Rb9Ravneradet, Rb9Artikkel, Rb9DelEtRad } from "@/components/rb9/Rb9Sections";
import { ForDetBlirGlemt, FDG_STEPS } from "@/components/rb9/ForDetBlirGlemt";


export default function HomePage() {
  const uid = useAnonAuth();


  const [problems, setProblems] = useState<Problem[]>([]);
  const [remedies, setRemedies] = useState<Remedy[]>([]);
  const [votingId, setVotingId] = useState<string | null>(null);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  // Hvilken retning den innloggede brukeren har stemt per råd — manglet helt
  // før (bare skrive-siden fantes), så opp/ned-pilene i "Folkets favoritter"
  // kunne aldri vise hvilken man hadde trykket på. Samme mønster som
  // savedIds/pendingSaves under.
  const [userVotes, setUserVotes] = useState<Map<string, "up" | "down">>(new Map());
  const [pendingVotes, setPendingVotes] = useState<Map<string, "up" | "down">>(new Map());
  // Optimistiske overstyringer, holdt helt separat fra savedIds (som
  // onSnapshot under erstatter i sin helhet ved hver endring). Da den første
  // versjonen av dette skrev direkte inn/ut av samme Set som onSnapshot
  // erstatter, kunne en pågående optimistisk endring på ett råd bli overskrevet
  // av en snapshot som trigget av et ANNET råd rett før skrivingen dens var
  // bekreftet — synlig som at bare noen hjerter (og et annet sett hver gang)
  // faktisk skiftet farge. Rendring slår sammen de to: en pending-overstyring
  // vinner til den fjernes (skriving ferdig, uansett utfall).
  const [pendingSaves, setPendingSaves] = useState<Map<string, boolean>>(new Map());
  const [savingId, setSavingId] = useState<string | null>(null);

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

  // Hvilke råd den innloggede (anonyme) brukeren har lagret i "mine lagrede
  // råd" — hjertet i rangeringslisten under. Egen collection ("saves"), ett
  // dokument per råd+bruker, samme mønster som "votes".
  useEffect(() => {
    if (!uid) {
      setSavedIds(new Set());
      return;
    }
    const q = query(collection(db, "saves"), where("userId", "==", uid));
    const unsub = onSnapshot(
      q,
      (snap) => {
        setSavedIds(new Set(snap.docs.map((d) => d.data().remedyId as string)));
      },
      () => {
        // F.eks. manglende Firestore-regler ennå ikke utrullet — stille feil,
        // hjertene viser bare uaktivert tilstand i stedet for å krasje.
      }
    );
    return unsub;
  }, [uid]);

  // Rydder bort en optimistisk overstyring først når de bekreftede dataene
  // fra Firestore faktisk har tatt den igjen — ikke med én gang skrive-
  // kallet returnerer. Det siste kan skje FØR onSnapshot-oppdateringen for
  // akkurat den skrivingen har rukket fram, og å fjerne overstyringen da gir
  // et glimt tilbake til feil farge (synlig som at hjertet fylles et
  // øyeblikk og så forsvinner igjen) før/om savedIds noen gang tar den igjen.
  useEffect(() => {
    setPendingSaves((prev) => {
      if (prev.size === 0) return prev;
      let changed = false;
      const next = new Map(prev);
      for (const [id, val] of prev) {
        if (savedIds.has(id) === val) {
          next.delete(id);
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [savedIds]);

  // Egen brukers stemmer — samme "saves"-mønster, og "votes" har allerede
  // åpen lesetilgang (allow read: if true) i firestore.rules, så ingen
  // tilsvarende regel-fallgruve her.
  useEffect(() => {
    if (!uid) {
      setUserVotes(new Map());
      return;
    }
    const q = query(collection(db, "votes"), where("userId", "==", uid));
    const unsub = onSnapshot(
      q,
      (snap) => {
        setUserVotes(new Map(snap.docs.map((d) => [d.data().remedyId as string, d.data().voteType as "up" | "down"])));
      },
      () => {
        // Stille feil, på linje med saves — pilene viser bare uaktivert
        // tilstand i stedet for å krasje.
      }
    );
    return unsub;
  }, [uid]);

  // Samme reconciliation-mønster som pendingSaves — se kommentaren der.
  useEffect(() => {
    setPendingVotes((prev) => {
      if (prev.size === 0) return prev;
      let changed = false;
      const next = new Map(prev);
      for (const [id, val] of prev) {
        if (userVotes.get(id) === val) {
          next.delete(id);
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [userVotes]);

  const problemById = useMemo(() => new Map(problems.map((p) => [p.id, p])), [problems]);

  const rankedAll = useMemo(
    () =>
      [...remedies].sort(
        (a, b) => wilsonScore(b.votesUp, b.totalVotes) - wilsonScore(a.votesUp, a.totalVotes)
      ),
    [remedies]
  );


  // RAVN-seksjonene (design_handoff_ravn_trinnvis) — samme rankedAll som
  // resten av forsiden (Wilson-score, altså folkets dom vektet for hvor
  // mange som har stemt), bare råd som har fått minst én stemme.
  const categoryOf = useCallback(
    (problemId: string) => {
      const problem = problemById.get(problemId);
      const sub = problem ? subcategoryForSlug(problem.slug) : undefined;
      const top = sub ? TOP_CATEGORIES.find((c) => c.id === sub.topCategoryId) : undefined;
      return { id: top?.id ?? null, label: [top?.name, problem?.name].filter(Boolean).join(" · ") };
    },
    [problemById]
  );

  const ravnTopics = useMemo(
    () =>
      TOP_CATEGORIES.filter((c) => c.enabled).map((c) => ({
        id: c.id,
        name: c.name,
        count: remedies.filter((r) => categoryOf(r.problemId).id === c.id).length,
      })),
    [remedies, categoryOf]
  );

  // Folkets dom (v9): sortert på andelen som sier rådet virket, så på antall
  // som har prøvd. Krever minst 5 stemmer, så et råd med 1 av 1 (100 %)
  // ikke havner øverst. Nº 1 brukes også på lappen i heroen.
  const rb9Ranked = useMemo<Rb9Ranked[]>(
    () =>
      remedies
        .filter((r) => r.totalVotes >= 5)
        .map((r) => ({ r, pct: Math.round((r.votesUp / r.totalVotes) * 100) }))
        .sort((a, b) => b.pct - a.pct || b.r.totalVotes - a.r.totalVotes)
        .slice(0, 6)
        .map(({ r, pct }) => ({
          remedy: r,
          pct,
          categoryLabel: categoryOf(r.problemId).label.split(" · ")[0] || "Råd",
          vote: pendingVotes.get(r.id) ?? userVotes.get(r.id),
        })),
    [remedies, categoryOf, pendingVotes, userVotes]
  );

  const rb9Topics = useMemo(
    () => ravnTopics.map((t) => {
        const c = TOP_CATEGORIES.find((c) => c.id === t.id);
        return { ...t, image: c?.image ?? "/pictures/helse.jpg", cutout: c?.cutout };
      }),
    [ravnTopics]
  );



  const totalVotes = useMemo(() => remedies.reduce((n, r) => n + (r.totalVotes || 0), 0), [remedies]);

  const handleQuickVote = useCallback(
    async (remedyId: string, direction: "up" | "down") => {
      if (!uid) return;
      const previousVote = pendingVotes.has(remedyId) ? pendingVotes.get(remedyId) : userVotes.get(remedyId);
      setVotingId(remedyId);
      setPendingVotes((prev) => new Map(prev).set(remedyId, direction));
      try {
        try {
          await castVote(remedyId, uid, direction, "");
        } catch {
          await castVote(remedyId, uid, direction, "");
        }
      } catch {
        // Begge forsøk feilet reelt — rull tilbake til den forrige stemmen
        // (eller ingen) med én gang.
        setPendingVotes((prev) => {
          const next = new Map(prev);
          if (previousVote) next.set(remedyId, previousVote);
          else next.delete(remedyId);
          return next;
        });
      } finally {
        setVotingId(null);
      }
    },
    [uid, userVotes, pendingVotes]
  );

  const handleToggleSaved = useCallback(
    async (remedyId: string) => {
      if (!uid) return;
      const current = pendingSaves.has(remedyId) ? pendingSaves.get(remedyId)! : savedIds.has(remedyId);
      const willSave = !current;
      setSavingId(remedyId);
      // Optimistisk UI: speiler endringen med én gang i stedet for å vente på
      // Firestore-rundturen + onSnapshot — uten det føltes hjertet dødt/
      // uresponsivt ved selv en liten forsinkelse. Egen pendingSaves-stat i
      // stedet for å skrive rett i savedIds (se kommentar der). Ett nytt
      // forsøk dekker et kortvarig kappløp rett etter en fersk anonym
      // innlogging, før Firestore-SDKen har fått med seg det ferske
      // ID-tokenet på første forespørsel (sett i feilsøking 2026-10-01).
      setPendingSaves((prev) => new Map(prev).set(remedyId, willSave));
      try {
        try {
          await setSaved(remedyId, uid, willSave);
          // Lyktes — IKKE fjern overstyringen her. Reconciliation-effekten
          // over gjør det, først når savedIds fra Firestore faktisk har
          // tatt den igjen.
        } catch {
          await setSaved(remedyId, uid, willSave);
        }
      } catch {
        // Begge forsøk feilet reelt — ingenting ble skrevet, rull tilbake
        // med én gang i stedet for å vente på noe fra serveren som aldri
        // kommer.
        setPendingSaves((prev) => {
          const next = new Map(prev);
          next.delete(remedyId);
          return next;
        });
      } finally {
        setSavingId(null);
      }
    },
    [uid, savedIds, pendingSaves]
  );

  // Hurtig-stemming (opp/ned rett fra en liste) finnes ikke lenger på
  // forsiden etter moodboard-ombyggingen av "Toppen av visdom" — der viser vi
  // bare rangeringstall + hjerte, samme som referansebildet. Stemmeknappene
  // ligger fortsatt i forhåndsvisningsmodalen (RemedyPreviewModal under),
  // som fortsatt bruker handleQuickVote/votingId.

  return (
    // Headeren er nå en solid, fast farget bjelke (se SiteHeader.tsx) som
    // ligger i normal flyt — heroen starter rett under den som en vanlig
    // side, ikke bak den lenger (det var bare relevant da headeren var
    // gjennomsiktig og lå oppå bildet).
    <div
      className="relative min-h-full"
      style={{ background: "var(--page-bg)" }}
    >

      {/* Store dandelion-bakgrunnsbilder fjernet på forsiden — papirkornet
          (GrainOverlay + det ekstra laget på hero-fotoet) er teksturen nå. */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden select-none" style={{ zIndex: 0 }}>
        {/* Subtile radiale gradients — varmt sollys */}
        <div className="absolute" style={{ top: "5%",  right: "-10%", width: 900, height: 700,  background: "radial-gradient(ellipse, rgba(255,200,100,0.06) 0%, transparent 70%)" }} />
        <div className="absolute" style={{ top: "40%", left:  "-5%", width: 800, height: 600,  background: "radial-gradient(ellipse, rgba(255,180,80,0.05)  0%, transparent 70%)" }} />
        <div className="absolute" style={{ top: "70%", right: "0%",  width: 700, height: 600,  background: "radial-gradient(ellipse, rgba(255,210,120,0.05) 0%, transparent 70%)" }} />
        <div className="absolute" style={{ top: "90%", left:  "20%", width: 1000, height: 500, background: "radial-gradient(ellipse, rgba(255,190,90,0.04)  0%, transparent 70%)" }} />
      </div>

      <main>
        {/* Forsiden som skjermer i samme bilde (HomeDeck): ett scroll gir neste
            skjerm på PC og nettbrett, vanlig scroll på mobil. Rekkefølgen er
            hero → Folkets dom → temaer → Før det blir glemt → artikkel →
            artikler med boktips → Ravnerådet → Del et råd. Kolofonen ligger
            nå i footeren (vises bare på forsiden), på samme skybakgrunn. */}
        <div className="rb9 relative overflow-clip" style={{ background: "var(--rb9-bg)" }}>
          <Paper id="rb9" variant="light" />
          <div className="relative z-[4]">
            <HomeDeck
              backdrop={<SceneBackdrop />}
              screens={[
                { id: "hero", label: "Forsiden", full: true, render: () => <SceneHero totalRemedies={remedies.length} totalVotes={totalVotes} /> },
                { id: "folkets-dom", label: "Folkets dom", render: () => <Rb9FolketsDom items={rb9Ranked} onVote={handleQuickVote} canVote={!!uid && !votingId} /> },
                { id: "temaer", label: "Temaer", full: true, render: (s) => <SceneTopics topics={rb9Topics} state={s} /> },
                { id: "historien", label: "Før det blir glemt", full: true, substeps: FDG_STEPS, render: (s) => <ForDetBlirGlemt deck={s.deck} sub={s.sub} current={s.current} /> },
                { id: "artikkel", label: "Mormors urtehage", bg: "var(--rb9-bg)", render: () => <Rb9Artikkel /> },
                { id: "artikler", label: "Artikler", bg: "#EFEADE", render: () => <RavnArticles aside={<BookTips />} /> },
                { id: "ravneradet", label: "Ravnerådet", bg: "var(--rb9-bg)", render: () => <Rb9Ravneradet /> },
                { id: "del", label: "Del et råd", bg: "var(--rb9-bg)", render: () => <Rb9DelEtRad /> },
              ]}
            />
          </div>
        </div>
      </main>

    </div>
  );
}
