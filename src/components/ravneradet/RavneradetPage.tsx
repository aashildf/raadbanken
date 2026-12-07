"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAnonAuth } from "@/lib/useAnonAuth";
import { useProfile } from "@/lib/useProfile";
import { TOP_CATEGORIES } from "@/lib/categories";
import { askQuestion, since, type Question } from "@/lib/ravneradet";
import { Paper } from "@/components/Paper";
import { QuestionItem } from "./QuestionItem";

// Ravnerådet: hero med bildet av mor over hele bredden, et avsnitt om
// henne, et skjema for å spørre og diskusjonen under. Bygget med de samme
// .rb9-fargene og skriftene som forsiden.

const pad = "clamp(20px,4vw,64px)";
const ANNET = "annet";
export const CATEGORY_OPTIONS = [
  ...TOP_CATEGORIES.map((c) => ({ id: c.id, name: c.name })),
  { id: ANNET, name: "Annet" },
];
export const categoryName = (id: string) =>
  CATEGORY_OPTIONS.find((c) => c.id === id)?.name ?? "Annet";

export function RavneradetPage() {
  const uid = useAnonAuth();
  const { displayName } = useProfile();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    const q = query(
      collection(db, "questions"),
      orderBy("createdAt", "desc"),
      limit(200),
    );
    return onSnapshot(
      q,
      (snap) => {
        setQuestions(
          snap.docs
            .map((d) => ({ id: d.id, ...(d.data() as Omit<Question, "id">) }))
            .filter((x) => !x.hidden),
        );
        setLoaded(true);
      },
      () => setLoaded(true),
    );
  }, []);

  return (
    <main
      className="rb9 relative"
      style={{ background: "var(--rb9-bg)", color: "var(--rb9-text)" }}
    >
      <Hero />
      {/* Papirteksturen ligger bare under heroen, så fotoet står rent. */}
      <div className="relative overflow-hidden">
        <Paper id="ravneradet" variant="light" />
        <div className="relative z-[4]">
          <OmMor />
          <AskSection
            uid={uid}
            defaultName={displayName ?? ""}
            onAsked={(id) => {
              setOpenId(id);
              requestAnimationFrame(() =>
                document
                  .getElementById(`q-${id}`)
                  ?.scrollIntoView({ behavior: "smooth", block: "start" }),
              );
            }}
          />
          <Discussion
            questions={questions}
            loaded={loaded}
            uid={uid}
            defaultName={displayName ?? ""}
            openId={openId}
            setOpenId={setOpenId}
          />
        </div>
      </div>
    </main>
  );
}

// ── Hero: bildet over hele bredden, tekst nede til venstre på et mørkt slør
// så den lyse teksten kan leses mot den lyse himmelen og graset.
function Hero() {
  return (
    <section
      aria-labelledby="rr-h"
      className="relative isolate flex items-end overflow-hidden"
      style={{ minHeight: "clamp(560px, 92svh, 940px)" }}
    >
      <Image
        src="/pictures/mor_med_ravn.png"
        alt="Bjørg sitter på en stol ute med en ravn på skulderen og en kurv med urter i fanget"
        fill
        priority
        sizes="100vw"
        className="object-cover"
        style={{ zIndex: -2, objectPosition: "50% 30%" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          zIndex: -1,
          background:
            "linear-gradient(to top, rgba(22,20,16,.82) 0%, rgba(22,20,16,.45) 38%, rgba(22,20,16,0) 70%), linear-gradient(to right, rgba(22,20,16,.55) 0%, rgba(22,20,16,0) 55%)",
        }}
      />
      <div
        className="mx-auto w-full max-w-[1440px]"
        style={{ padding: `0 ${pad} clamp(48px,7vw,104px)` }}
      >
        <div
          className="flex max-w-[560px] flex-col items-start"
          style={{ gap: "clamp(18px,2vw,26px)" }}
        >
          <h1 id="rr-h" className="m-0" style={{ lineHeight: 0 }}>
            <Image
              src="/logo/ravneraadet_logo_lys.svg"
              alt="Ravnerådet"
              width={475}
              height={126}
              className="block h-auto"
              style={{ width: "clamp(240px,30vw,440px)" }}
            />
          </h1>
          <p
            className="rb9-serif m-0 italic"
            style={{
              fontSize: "clamp(26px,2.6vw,38px)",
              lineHeight: 1.2,
              color: "#f4ede1",
            }}
          >
            Fant du ikke rådet? Spør dem som vet.
          </p>
          <p
            className="m-0"
            style={{
              maxWidth: "44ch",
              fontSize: "clamp(16px,1.2vw,18px)",
              lineHeight: 1.6,
              color: "rgba(244,237,225,.85)",
            }}
          >
            Et åpent råd der alle kan spørre og alle kan svare. De beste svarene
            får plass i arkivet.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#spor"
              className="rb9-btn"
              style={{ background: "#f4ede1", color: "var(--rb9-text)" }}
            >
              Still et spørsmål
            </a>
            <a
              href="#diskusjon"
              className="rb9-underline"
              style={{ color: "#f4ede1", borderColor: "#f4ede1" }}
            >
              Les diskusjonen ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Bildeteksten under heroen, som den sto under mor-bildet på forsiden
// før. Hele historien om Bjørg står i artikkelen Islandske urter.
function OmMor() {
  return (
    <section aria-label="Om mor" style={{ padding: `clamp(28px,3vw,40px) ${pad} clamp(56px,7vw,104px)` }}>
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between" style={{ gap: "12px 40px" }}>
        <p className="rb9-serif m-0 italic" style={{ maxWidth: "40ch", fontSize: "clamp(21px,1.8vw,26px)", lineHeight: 1.35, color: "var(--rb9-body2)" }}>
          Dette er mor, en dame med mange gode råd, og en av grunnene til at Rådbanken finnes.
        </p>
        <Link href="/artikkel/islandske-urter" className="rb9-underline whitespace-nowrap">
          Les mors beste råd →
        </Link>
      </div>
    </section>
  );
}

// ── Spør Ravnerådet.
function AskSection({
  uid,
  defaultName,
  onAsked,
}: {
  uid: string | null;
  defaultName: string;
  onAsked: (id: string) => void;
}) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [categoryId, setCategoryId] = useState(CATEGORY_OPTIONS[0].id);
  const [name, setName] = useState("");
  const [nameTouched, setNameTouched] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const shownName = nameTouched ? name : defaultName;
  const canSend = !!uid && title.trim().length >= 5 && !sending;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!uid) return;
    if (title.trim().length < 5) {
      setError("Skriv litt mer i spørsmålet, minst fem tegn.");
      return;
    }
    setSending(true);
    setError(null);
    try {
      const ref = await askQuestion(uid, {
        title,
        body,
        categoryId,
        authorName: shownName,
      });
      setTitle("");
      setBody("");
      setSent(true);
      onAsked(ref.id);
    } catch {
      setError("Spørsmålet ble ikke sendt. Prøv igjen om litt.");
    } finally {
      setSending(false);
    }
  }

  const field = {
    borderBottom: "1px solid var(--rb9-text)",
    background: "transparent",
    color: "var(--rb9-text)",
  } as const;

  return (
    <section
      id="spor"
      aria-labelledby="rr-spor-h"
      style={{ padding: `0 ${pad} clamp(64px,8vw,128px)`, scrollMarginTop: 80 }}
    >
      <div
        className="mx-auto flex max-w-[1240px] flex-wrap"
        style={{
          gap: "clamp(32px,6vw,104px)",
          paddingTop: "clamp(48px,6vw,88px)",
          borderTop: "1px solid var(--rb9-line)",
        }}
      >
        <div
          className="flex flex-col gap-4"
          style={{ flex: "1 1 300px", maxWidth: 440 }}
        >
          <span className="rb9-label">Spør</span>
          <h2
            id="rr-spor-h"
            className="rb9-serif m-0"
            style={{
              fontWeight: 300,
              fontSize: "clamp(40px,4.4vw,68px)",
              lineHeight: 1.02,
            }}
          >
            Spør <i>Ravnerådet</i>
          </h2>
          <p
            className="rb9-serif m-0 italic"
            style={{
              fontSize: "clamp(20px,1.6vw,24px)",
              lineHeight: 1.4,
              color: "var(--rb9-body2)",
            }}
          >
            Skriv spørsmålet slik du ville spurt en nabo over gjerdet. Jo mer du
            forteller, jo bedre svar får du.
          </p>
        </div>

        <form
          onSubmit={submit}
          className="flex flex-col gap-7"
          style={{ flex: "1.4 1 380px", maxWidth: 620 }}
        >
          <label className="flex flex-col gap-2">
            <span className="rb9-label">Spørsmålet ditt</span>
            <input
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setSent(false);
              }}
              maxLength={200}
              required
              placeholder="Hva hjelper mot …"
              className="rb9-serif rb9-input no-focus-ring border-0 p-0 pb-2 outline-none"
              style={{ ...field, fontSize: "clamp(24px,2.2vw,32px)" }}
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="rb9-label">Fortell litt mer (valgfritt)</span>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              maxLength={3000}
              rows={4}
              placeholder="Hva har du prøvd, og hvor lenge har det vart?"
              className="resize-y border-0 p-0 pb-2 outline-none"
              style={{ ...field, fontSize: 17, lineHeight: 1.6 }}
            />
          </label>
          <div className="flex flex-wrap gap-7">
            <label className="flex min-w-[200px] flex-1 flex-col gap-2">
              <span className="rb9-label">Tema</span>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="border-0 p-0 pb-2 outline-none"
                style={{ ...field, fontSize: 17 }}
              >
                {CATEGORY_OPTIONS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex min-w-[200px] flex-1 flex-col gap-2">
              <span className="rb9-label">Navn (valgfritt)</span>
              <input
                value={shownName}
                onChange={(e) => {
                  setNameTouched(true);
                  setName(e.target.value);
                }}
                maxLength={40}
                placeholder="Anonym"
                className="border-0 p-0 pb-2 outline-none"
                style={{ ...field, fontSize: 17 }}
              />
            </label>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <button
              type="submit"
              className="rb9-btn cursor-pointer border-0"
              disabled={!canSend}
              style={{ opacity: canSend ? 1 : 0.55 }}
            >
              {sending ? "Sender …" : "Send spørsmålet"}
            </button>
            {sent && (
              <span
                role="status"
                className="rb9-serif italic"
                style={{ fontSize: 20, color: "var(--rb9-body2)" }}
              >
                Takk! Spørsmålet ditt ligger nå i diskusjonen.
              </span>
            )}
            {error && (
              <span role="alert" style={{ fontSize: 15, color: "#8a2f1c" }}>
                {error}
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

// ── Diskusjonen: alle spørsmål, med filter på tema og sortering.
function Discussion({
  questions,
  loaded,
  uid,
  defaultName,
  openId,
  setOpenId,
}: {
  questions: Question[];
  loaded: boolean;
  uid: string | null;
  defaultName: string;
  openId: string | null;
  setOpenId: (id: string | null) => void;
}) {
  const [filter, setFilter] = useState("alle");
  const [sort, setSort] = useState<"nyeste" | "svar">("nyeste");

  const usedCategories = useMemo(
    () =>
      CATEGORY_OPTIONS.filter((c) =>
        questions.some((q) => q.categoryId === c.id),
      ),
    [questions],
  );
  const shown = useMemo(() => {
    const list =
      filter === "alle"
        ? questions
        : questions.filter((q) => q.categoryId === filter);
    return sort === "svar"
      ? [...list].sort((a, b) => b.answerCount - a.answerCount)
      : list;
  }, [questions, filter, sort]);

  return (
    <section
      id="diskusjon"
      aria-labelledby="rr-disk-h"
      style={{ padding: `0 ${pad} clamp(72px,9vw,144px)`, scrollMarginTop: 80 }}
    >
      <div
        className="mx-auto flex max-w-[1240px] flex-col"
        style={{
          gap: "clamp(28px,3vw,44px)",
          paddingTop: "clamp(48px,6vw,88px)",
          borderTop: "1px solid var(--rb9-line)",
        }}
      >
        <div
          className="flex flex-wrap items-end justify-between"
          style={{ gap: "16px 48px" }}
        >
          <div className="flex flex-col gap-4">
            <span className="rb9-label">Diskusjonen</span>
            <h2
              id="rr-disk-h"
              className="rb9-serif m-0"
              style={{
                fontWeight: 300,
                fontSize: "clamp(40px,4.4vw,68px)",
                lineHeight: 1.02,
              }}
            >
              Hva folk <i>lurer</i> på
            </h2>
          </div>
          {questions.length > 1 && (
            <div className="flex gap-5" role="group" aria-label="Sorter">
              {(
                [
                  ["nyeste", "Nyeste"],
                  ["svar", "Flest svar"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={sort === id}
                  onClick={() => setSort(id)}
                  className="cursor-pointer border-0 bg-transparent p-0 pb-1"
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: ".22em",
                    textTransform: "uppercase",
                    color: sort === id ? "var(--rb9-text)" : "var(--rb9-muted)",
                    borderBottom: `1px solid ${sort === id ? "var(--rb9-text)" : "transparent"}`,
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>

        {usedCategories.length > 1 && (
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filtrer på tema"
          >
            {[{ id: "alle", name: "Alle" }, ...usedCategories].map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={filter === c.id}
                onClick={() => setFilter(c.id)}
                className="cursor-pointer rounded-full"
                style={{
                  padding: "8px 16px",
                  fontSize: 14,
                  border: "1px solid var(--rb9-line)",
                  background:
                    filter === c.id ? "var(--rb9-text)" : "transparent",
                  color:
                    filter === c.id ? "var(--rb9-on-acc)" : "var(--rb9-text)",
                }}
              >
                {c.name}
              </button>
            ))}
          </div>
        )}

        {!loaded ? (
          <p
            className="rb9-serif m-0 italic"
            style={{ fontSize: 21, color: "var(--rb9-muted)" }}
          >
            Henter spørsmål …
          </p>
        ) : shown.length === 0 ? (
          <p
            className="rb9-serif m-0 italic"
            style={{ fontSize: 22, color: "var(--rb9-body2)" }}
          >
            Ingen har spurt om noe her ennå.{" "}
            <a
              href="#spor"
              className="rb9-underline not-italic"
              style={{ fontFamily: "var(--font-jost), sans-serif" }}
            >
              Still det første spørsmålet →
            </a>
          </p>
        ) : (
          <ol
            className="m-0 list-none p-0"
            style={{ borderBottom: "1px solid var(--rb9-line)" }}
          >
            {shown.map((q) => (
              <QuestionItem
                key={q.id}
                q={q}
                meta={`${categoryName(q.categoryId)} · ${q.authorName} · ${since(q.createdAt)}`}
                open={openId === q.id}
                onToggle={() => setOpenId(openId === q.id ? null : q.id)}
                uid={uid}
                defaultName={defaultName}
              />
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
