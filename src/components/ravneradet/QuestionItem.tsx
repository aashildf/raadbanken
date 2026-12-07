"use client";

import { useEffect, useMemo, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { answerQuestion, report, setUseful, since, type Answer, type Question } from "@/lib/ravneradet";

// Ett spørsmål i diskusjonen. Lukket: tittel og en linje med tema, navn,
// tid og antall svar. Åpent: hele spørsmålet, svarene (mest nyttige først)
// og et felt for å svare selv. Svarene hentes først når spørsmålet åpnes.
export function QuestionItem({
  q,
  meta,
  open,
  onToggle,
  uid,
  defaultName,
}: {
  q: Question;
  meta: string;
  open: boolean;
  onToggle: () => void;
  uid: string | null;
  defaultName: string;
}) {
  const panelId = `q-panel-${q.id}`;
  return (
    <li id={`q-${q.id}`} style={{ borderTop: "1px solid var(--rb9-line)", scrollMarginTop: 96 }}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className="group grid w-full cursor-pointer items-center border-0 bg-transparent text-left"
        style={{ gridTemplateColumns: "minmax(0,1fr) auto", gap: "8px 24px", padding: "clamp(20px,2vw,28px) 0", color: "inherit" }}
      >
        <span className="flex min-w-0 flex-col gap-1.5">
          <span className="rb9-serif text-balance transition-colors group-hover:text-[var(--rb9-acc)]" style={{ fontWeight: 500, fontSize: "clamp(22px,2vw,29px)", lineHeight: 1.18 }}>
            {q.title}
          </span>
          <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: ".2em", textTransform: "uppercase", color: "var(--rb9-muted)" }}>{meta}</span>
        </span>
        <span className="flex items-center gap-3 whitespace-nowrap">
          <span className="rb9-serif italic" style={{ fontSize: 20, color: "var(--rb9-body2)" }}>
            {q.answerCount === 0 ? "Ingen svar ennå" : q.answerCount === 1 ? "1 svar" : `${q.answerCount} svar`}
          </span>
          <span aria-hidden="true" className="inline-block transition-transform" style={{ fontSize: 18, transform: open ? "rotate(180deg)" : "none" }}>
            ↓
          </span>
        </span>
      </button>
      {open && <Panel id={panelId} q={q} uid={uid} defaultName={defaultName} />}
    </li>
  );
}

function Panel({ id, q, uid, defaultName }: { id: string; q: Question; uid: string | null; defaultName: string }) {
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [text, setText] = useState("");
  const [name, setName] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reported, setReported] = useState<Set<string>>(new Set());

  useEffect(() => {
    const qq = query(collection(db, "questions", q.id, "answers"), orderBy("createdAt", "asc"));
    return onSnapshot(qq, (snap) => setAnswers(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Answer, "id">) })).filter((a) => !a.hidden)));
  }, [q.id]);

  // Mest nyttige først; ellers i den rekkefølgen de kom.
  const sorted = useMemo(() => [...answers].sort((a, b) => (b.usefulUids?.length ?? 0) - (a.usefulUids?.length ?? 0)), [answers]);
  const shownName = name ?? defaultName;

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!uid || text.trim().length < 2) return;
    setSending(true);
    setError(null);
    try {
      await answerQuestion(uid, q.id, { text, authorName: shownName });
      setText("");
    } catch {
      setError("Svaret ble ikke sendt. Prøv igjen om litt.");
    } finally {
      setSending(false);
    }
  }

  async function flag(path: string) {
    if (!uid || reported.has(path)) return;
    try {
      await report(uid, path);
    } finally {
      setReported((s) => new Set(s).add(path));
    }
  }

  const small = { fontSize: 12, fontWeight: 600, letterSpacing: ".16em", textTransform: "uppercase" } as const;

  return (
    <div id={id} className="flex flex-col" style={{ gap: 28, padding: "0 0 clamp(28px,3vw,40px)", maxWidth: 820 }}>
      {q.body && (
        <p className="m-0 whitespace-pre-line" style={{ fontSize: 17, lineHeight: 1.7, color: "var(--rb9-body)" }}>
          {q.body}
        </p>
      )}

      {sorted.length > 0 && (
        <ul className="m-0 flex list-none flex-col p-0" style={{ gap: 22, paddingLeft: "clamp(16px,3vw,40px)", borderLeft: "1px solid var(--rb9-line)" }}>
          {sorted.map((a) => {
            const mine = !!uid && (a.usefulUids ?? []).includes(uid);
            const count = a.usefulUids?.length ?? 0;
            const path = `questions/${q.id}/answers/${a.id}`;
            return (
              <li key={a.id} className="flex flex-col gap-2">
                <p className="m-0 whitespace-pre-line" style={{ fontSize: 17, lineHeight: 1.7, color: "var(--rb9-text)" }}>
                  {a.text}
                </p>
                <div className="flex flex-wrap items-center" style={{ gap: "6px 18px", ...small, color: "var(--rb9-muted)" }}>
                  <span>
                    {a.authorName} · {since(a.createdAt)}
                  </span>
                  <button
                    type="button"
                    aria-pressed={mine}
                    disabled={!uid}
                    onClick={() => uid && setUseful(uid, q.id, a.id, !mine)}
                    className="cursor-pointer rounded-full"
                    style={{
                      ...small,
                      padding: "5px 12px",
                      border: `1px solid ${mine ? "var(--rb9-acc)" : "var(--rb9-line)"}`,
                      background: mine ? "var(--rb9-acc)" : "transparent",
                      color: mine ? "var(--rb9-on-acc)" : "var(--rb9-text)",
                    }}
                  >
                    Nyttig{count > 0 ? ` · ${count}` : ""}
                  </button>
                  <button
                    type="button"
                    onClick={() => flag(path)}
                    disabled={!uid || reported.has(path)}
                    className="cursor-pointer border-0 bg-transparent p-0"
                    style={{ ...small, color: "var(--rb9-muted)", textDecoration: reported.has(path) ? "none" : "underline", textUnderlineOffset: 3 }}
                  >
                    {reported.has(path) ? "Rapportert, takk" : "Rapporter"}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <form onSubmit={send} className="flex flex-col gap-4">
        <label className="flex flex-col gap-2">
          <span className="rb9-label">{sorted.length === 0 ? "Bli den første som svarer" : "Svar selv"}</span>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            maxLength={3000}
            placeholder="Hva har du prøvd, og hvordan gikk det?"
            className="resize-y border-0 p-0 pb-2 outline-none"
            style={{ borderBottom: "1px solid var(--rb9-text)", background: "transparent", fontSize: 17, lineHeight: 1.6, color: "var(--rb9-text)" }}
          />
        </label>
        <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
          <label className="flex min-w-[180px] flex-col gap-2">
            <span className="rb9-label">Navn (valgfritt)</span>
            <input
              value={shownName}
              onChange={(e) => setName(e.target.value)}
              maxLength={40}
              placeholder="Anonym"
              className="border-0 p-0 pb-2 outline-none"
              style={{ borderBottom: "1px solid var(--rb9-text)", background: "transparent", fontSize: 16, color: "var(--rb9-text)" }}
            />
          </label>
          <button type="submit" className="rb9-btn cursor-pointer border-0" disabled={!uid || sending || text.trim().length < 2} style={{ height: 46, opacity: !uid || text.trim().length < 2 ? 0.55 : 1 }}>
            {sending ? "Sender …" : "Send svaret"}
          </button>
          {error && (
            <span role="alert" style={{ fontSize: 15, color: "#8a2f1c" }}>
              {error}
            </span>
          )}
        </div>
      </form>

      <button
        type="button"
        onClick={() => flag(`questions/${q.id}`)}
        disabled={!uid || reported.has(`questions/${q.id}`)}
        className="self-start cursor-pointer border-0 bg-transparent p-0"
        style={{ ...small, color: "var(--rb9-muted)", textDecoration: "underline", textUnderlineOffset: 3 }}
      >
        {reported.has(`questions/${q.id}`) ? "Spørsmålet er rapportert, takk" : "Rapporter spørsmålet"}
      </button>
    </div>
  );
}
