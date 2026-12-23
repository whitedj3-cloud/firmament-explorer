// Checks data.js: every chapter of the Bible is covered once, and dates and codes are valid.
const path = require("path");
global.window = {};
require(path.join(__dirname, "..", "data.js"));
const { build, parseRef, findPassages } = require(path.join(__dirname, "..", "model.js"));
const m = build(window.TIMELINE);
const errors = [];
const ids = new Set();
for (const p of m.passages) {
  const where = `${p.book} "${p.title}"`;
  if (!m.book[p.book]) { errors.push(`unknown book: ${where}`); continue; }
  if (p.spans.some((s) => !s || s.c2 < s.c1 || s.c2 > m.book[p.book].chapters)) errors.push(`bad reference: ${where}`);
  if (!Number.isFinite(p.start) || !Number.isFinite(p.end) || p.end < p.start) errors.push(`bad date: ${where}`);
  if (!/^[DCSTU]$/.test(p.basis)) errors.push(`bad basis code: ${where}`);
  if (!p.why) errors.push(`no reason given: ${where}`);
  if (!m.eras.some((e, i) => p.start >= e.start && p.start < (m.eras[i + 1] ? m.eras[i + 1].start : Infinity))) errors.push(`outside every era: ${where}`);
  if (ids.has(p.id)) errors.push(`duplicate reference: ${p.id}`);
  ids.add(p.id);
}
let chapters = 0;
for (const b of m.books) for (let c = 1; c <= b.chapters; c++) {
  chapters++;
  const hits = m.passages.filter((p) => p.book === b.id && p.spans.some((s) => s && c >= s.c1 && c <= s.c2));
  if (!hits.length) errors.push(`not covered: ${b.name} ${c}`);
  if (hits.length > 1 && hits.some((p) => p.spans.some((s) => c >= s.c1 && c <= s.c2 && s.v1 === 1 && s.v2 === 999))) errors.push(`covered twice: ${b.name} ${c}`);
}
const grouped = new Set();
for (const p of m.parallels.flat()) {
  if (typeof p === "string") errors.push(`parallel not found: ${p}`);
  else if (grouped.has(p)) errors.push(`in two parallel groups: ${p.key}`);
  grouped.add(p);
}
for (const x of m.people) if (!(x.end >= x.start) || !["judah", "israel", "people"].includes(x.row)) errors.push(`bad person: ${x.name}`);
for (const [q, id] of [["2 Sam 7:12", "2sa-7"], ["ps 23", "psa-4-6-8-9-11-17-19-23-25-29-31"], ["Gen 11:20", "gen-11-10-32"], ["jude 3", "jud-1"], ["John 3:16", "jhn-3"], ["John 1:14", "jhn-1-1-18"], ["1 john 4", "1jn-1-5"]]) {
  const r = parseRef(q, m.books), f = r && findPassages(m, r);
  if (!f || f.length !== 1 || f[0].id !== id) errors.push(`lookup "${q}" gave ${f && f.map((p) => p.id)}`);
}
console.log(`${m.books.length} books, ${chapters} chapters, ${m.passages.length} passages, ${m.parallels.length} shared events, ${m.people.length} people, ${m.world.length} world events`);
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("All good.");
