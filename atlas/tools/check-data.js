/* Checks data.js, places.js, lines.js and text.js. Usage: node tools/check-data.js */
global.window = {};
["data", "places", "lines", "text"].forEach((f) => require(`../${f}.js`));
const { build } = require("../model.js");
const problems = [], say = (ok, text) => { if (!ok) problems.push(text); };
const m = build(window.PLACES, window.ATLAS), verses = new Set(window.VERSES.split("\n").map((l) => l.split("|")[0]));
const inside = ([x, y]) => x > -8 && x < 57 && y > 11.5 && y < 47.5;
m.places.forEach((p) => p.refs.forEach((r) => say(verses.has(r.id), `No text for ${r.id} (${p.id}). Run tools/build-places.py`)));
m.journeys.forEach((j) => {
  say(j.stops.length > 1 && j.about, `Journey too short: ${j.id}`);
  j.line.forEach((q) => say(inside(q.at), `Off the map: ${j.id} ${q.at}`));
  j.stops.forEach((s) => { say(s.text, `Stop without a text: ${j.id} ${s.name}`); say(verses.has(s.ref.id), `No text for ${s.ref.id} (${j.id}). Run tools/build-places.py`); });
});
m.eras.forEach((e) => e.realms.forEach((r) => {
  say(inside(r.label) && r.colour >= 1 && r.colour <= 8, `Bad label or colour: ${e.id} ${r.name}`);
  say(r.shape ? window.LINES.shapes[r.shape] : r.points.length > 3 && r.points.every((p) => p.length === 2 && !p.some(isNaN)), `Bad outline: ${e.id} ${r.name}`);
}));
if (problems.length) { console.error([...new Set(problems)].join("\n")); process.exit(1); }
console.log(`All good: ${m.places.length} places (${m.places.filter((p) => p.note).length} with notes), ${m.journeys.length} journeys with ${m.journeys.reduce((n, j) => n + j.stops.length, 0)} stops, ${m.eras.length} eras, ${verses.size} verses.`);
