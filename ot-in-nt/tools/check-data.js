/* Checks data.js and text.js. Usage: node tools/check-data.js */
global.window = {};
require("../data.js");
require("../text.js");
const { build, parseRef } = require("../model.js");
const data = window.OTNT, verses = window.VERSES, problems = [];
const say = (ok, text) => { if (!ok) problems.push(text); };
data.links.forEach((line) => {
  const f = line.split("|");
  say(f.length === (f[3] && f[3][0] === "=" ? 4 : 5), `Wrong number of fields: ${line}`);
  say(/^[QA][PTDCWS]$/.test(f[2]), `Unknown code: ${line}`);
});
const m = build(data);
const first = (r) => `${r.book.id} ${Math.floor(r.from / 1000)}:${r.from % 1000}`;
const seen = new Set();
m.links.forEach((l) => {
  say(l.nt.book.side === "nt" && l.ot.every((r) => r.book.side === "ot"), `Passages on the wrong side: ${l.id}`);
  say(!seen.has(l.id), `Listed twice: ${l.id}`); seen.add(l.id);
  [l.nt, ...l.ot].forEach((r) => { say(r.from <= r.to, `Backwards: ${r.id}`); say(verses[first(r)], `No text for ${r.id}. Run tools/build-text.js`); });
});
data.wording.forEach((w) => say(seen.has(w.split("|")[0]), `Wording note without a link: ${w}`));
data.setting.forEach((s) => { const [r, n] = s.split("|"); say(n, `Empty setting: ${s}`); say(m.usesOf(parseRef(r)).length, `Setting never used: ${r}`); });
m.threads.forEach((t) => say(t.links.length > 1, `Thread with too few links: ${t.id}`));
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
const q = m.links.filter((l) => l.quote).length;
console.log(`All good: ${m.links.length} links (${q} quotations, ${m.links.length - q} allusions), ${new Set(m.links.flatMap((l) => l.ot.map((r) => r.id))).size} Old Testament passages, ${m.threads.length} threads.`);
