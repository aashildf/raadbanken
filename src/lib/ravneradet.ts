import {
  addDoc,
  arrayRemove,
  arrayUnion,
  collection,
  doc,
  increment,
  serverTimestamp,
  updateDoc,
  type Timestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

// Ravnerådet: spørsmål og svar. Alle kan spørre og svare, og alt vises med
// en gang. Upassende innhold rapporteres til "reports", og skjules ved å
// sette hidden: true på dokumentet i Firebase-konsollen.
//
//   questions/{id}                 tittel, tekst, kategori, navn, svar-antall
//   questions/{id}/answers/{id}    tekst, navn, hvem som har merket det nyttig
//   reports/{id}                   sti til det som er rapportert

export type Question = {
  id: string;
  title: string;
  body: string;
  categoryId: string;
  authorName: string;
  uid: string;
  createdAt: Timestamp | null;
  answerCount: number;
  hidden?: boolean;
};

export type Answer = {
  id: string;
  text: string;
  authorName: string;
  uid: string;
  createdAt: Timestamp | null;
  usefulUids: string[];
  hidden?: boolean;
};

export const ANON = "Anonym";

function cleanName(name: string) {
  return name.trim().slice(0, 40) || ANON;
}

export function askQuestion(uid: string, q: { title: string; body: string; categoryId: string; authorName: string }) {
  return addDoc(collection(db, "questions"), {
    title: q.title.trim(),
    body: q.body.trim(),
    categoryId: q.categoryId,
    authorName: cleanName(q.authorName),
    uid,
    createdAt: serverTimestamp(),
    answerCount: 0,
    hidden: false,
  });
}

export async function answerQuestion(uid: string, questionId: string, a: { text: string; authorName: string }) {
  await addDoc(collection(db, "questions", questionId, "answers"), {
    text: a.text.trim(),
    authorName: cleanName(a.authorName),
    uid,
    createdAt: serverTimestamp(),
    usefulUids: [],
    hidden: false,
  });
  await updateDoc(doc(db, "questions", questionId), { answerCount: increment(1) });
}

export function setUseful(uid: string, questionId: string, answerId: string, useful: boolean) {
  return updateDoc(doc(db, "questions", questionId, "answers", answerId), {
    usefulUids: useful ? arrayUnion(uid) : arrayRemove(uid),
  });
}

export function report(uid: string, path: string) {
  return addDoc(collection(db, "reports"), { path, uid, createdAt: serverTimestamp() });
}

const rtf = new Intl.RelativeTimeFormat("nb-NO", { numeric: "auto" });

/** «i dag», «i går», «for 3 dager siden», «for 2 måneder siden». */
export function since(ts: Timestamp | null) {
  if (!ts) return "akkurat nå";
  const days = Math.round((ts.toMillis() - Date.now()) / 86_400_000);
  if (days > -1) return "i dag";
  if (days > -30) return rtf.format(days, "day");
  if (days > -365) return rtf.format(Math.round(days / 30), "month");
  return rtf.format(Math.round(days / 365), "year");
}
