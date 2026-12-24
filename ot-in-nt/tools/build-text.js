/*
 * Writes text.js: the Bible verses that data.js refers to.
 * Usage: node tools/build-text.js path/to/BSB.json
 * BSB.json (public domain) is at https://github.com/scrollmapper/bible_databases in formats/json.
 */
const fs = require("fs"), path = require("path");
global.window = {};
require("../data.js");
const { build, BOOKS } = require("../model.js");
const bible = JSON.parse(fs.readFileSync(process.argv[2], "utf8")).books;
const verse = (b, c, v) => bible[b].chapters[c - 1]?.verses.find((x) => x.verse === v)?.text;
const MOST = 14; // verses kept from one passage
const out = {}, bad = [];
for (const l of build(window.OTNT).links) for (const r of [l.nt, ...l.ot]) {
  const b = r.book.index;
  if (!verse(b, Math.floor(r.to / 1000), r.to % 1000)) bad.push(r.id);
  let c = Math.floor(r.from / 1000), v = r.from % 1000;
  for (let n = 0; n < MOST && c * 1000 + v <= r.to; n++, v++) {
    if (!bible[b].chapters[c - 1]?.verses.some((x) => x.verse === v)) { c++; v = 1; if (c * 1000 + v > r.to) break; }
    const t = verse(b, c, v);
    if (t) out[`${BOOKS[b].id} ${c}:${v}`] = t.trim();
  }
}
if (bad.length) { console.error("No such verse:", bad.join(", ")); process.exit(1); }
fs.writeFileSync(path.join(__dirname, "../text.js"),
  "/* Berean Standard Bible, public domain. Made by tools/build-text.js. */\nwindow.VERSES = " + JSON.stringify(out, null, 0).replace(/","/g, '",\n"') + ";\n");
console.log(`${Object.keys(out).length} verses written to text.js`);
