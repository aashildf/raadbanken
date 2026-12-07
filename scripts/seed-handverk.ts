import { readFileSync, writeFileSync } from "fs";
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore, Timestamp } from "firebase-admin/firestore";
import { HANDVERK_PROBLEMS, HANDVERK_REMEDIES } from "./handverk-data";

// Legger inn håndverk-emnene (under Kultur) og startråd med noen stemmer,
// samme fremgangsmåte som seed-new-categories.ts. Stemmene får ingen
// kommentar, siden kommentarlistene i remedies-data.ts er skrevet for
// helseråd. Trygt å kjøre flere ganger: problemer med samme slug gjenbrukes,
// og råd med samme tittel på samme problem hoppes over.

const serviceAccount = JSON.parse(readFileSync("./service-account.json", "utf8"));
initializeApp({ credential: cert(serviceAccount) });
const db = getFirestore();

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomPastDate(maxDaysAgo: number) {
  const d = new Date();
  d.setDate(d.getDate() - randomInt(0, maxDaysAgo));
  d.setHours(d.getHours() - randomInt(0, 23));
  return d;
}

async function main() {
  const existing = await db.collection("problems").get();
  const problemIdBySlug: Record<string, string> = {};
  existing.docs.forEach((d) => {
    const slug = String(d.get("slug") ?? "").trim();
    if (slug) problemIdBySlug[slug] = d.id;
  });

  const writes: { ref: FirebaseFirestore.DocumentReference; data: object }[] = [];
  let newProblems = 0;
  let newRemedies = 0;
  let newVotes = 0;
  const titles: string[] = [];

  for (const p of HANDVERK_PROBLEMS) {
    if (!problemIdBySlug[p.slug]) {
      const ref = db.collection("problems").doc();
      writes.push({ ref, data: { name: p.name, slug: p.slug } });
      problemIdBySlug[p.slug] = ref.id;
      newProblems += 1;
    }
  }

  let voteUid = Date.now();
  for (const [slug, remedies] of Object.entries(HANDVERK_REMEDIES)) {
    const problemId = problemIdBySlug[slug];
    const have = await db.collection("remedies").where("problemId", "==", problemId).get();
    const haveTitles = new Set(have.docs.map((d) => d.get("title")));
    for (const r of remedies) {
      if (haveTitles.has(r.title)) continue;
      const ref = db.collection("remedies").doc();
      const count = randomInt(4, 14);
      const votesUp = Math.round(count * (0.6 + Math.random() * 0.35));
      const votesDown = count - votesUp;
      writes.push({
        ref,
        data: {
          title: r.title,
          description: r.description,
          problemId,
          votesUp,
          votesDown,
          totalVotes: count,
          successRate: Math.round((votesUp / count) * 100),
          createdAt: Timestamp.fromDate(randomPastDate(90)),
        },
      });
      for (let i = 0; i < count; i++) {
        voteUid += 1;
        const userId = `seed-user-${voteUid}`;
        writes.push({
          ref: db.collection("votes").doc(`${ref.id}_${userId}`),
          data: {
            remedyId: ref.id,
            userId,
            voteType: i < votesUp ? "up" : "down",
            comment: null,
            createdAt: Timestamp.fromDate(randomPastDate(60)),
          },
        });
        newVotes += 1;
      }
      titles.push(r.title);
      newRemedies += 1;
    }
  }

  for (let i = 0; i < writes.length; i += 450) {
    const batch = db.batch();
    writes.slice(i, i + 450).forEach((w) => batch.set(w.ref, w.data));
    await batch.commit();
  }

  // Samme liste som de andre seed-skriptene, så cleanup-seed.ts finner dem.
  const seedTitles: string[] = JSON.parse(readFileSync("./scripts/seed-titles.json", "utf8"));
  writeFileSync("./scripts/seed-titles.json", JSON.stringify(Array.from(new Set([...seedTitles, ...titles])), null, 2) + "\n");

  console.log(`Ferdig: ${newProblems} nye problemer, ${newRemedies} nye råd, ${newVotes} stemmer.`);
}

main().catch((err) => {
  console.error("Seed feilet:", err);
  process.exit(1);
});
