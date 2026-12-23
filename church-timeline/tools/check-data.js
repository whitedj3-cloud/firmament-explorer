// Checks data.js: every link between the lists works, and dates and codes are valid.
const path = require("path");
global.window = {};
require(path.join(__dirname, "..", "data.js"));
const m = require(path.join(__dirname, "..", "model.js")).build(window.HISTORY);
const errors = [];
const unique = (list, kind) => list.reduce((seen, x) => { if (seen.has(x.id)) errors.push(`duplicate ${kind}: ${x.id}`); return seen.add(x.id); }, new Set());
unique(m.events, "event"); unique(m.places, "place"); unique(m.stories, "story"); unique(m.themes, "theme"); unique(m.eras, "era");
const fields = window.HISTORY.events.trim().split("\n");
for (const line of fields) if (line.split("|").length !== 11) errors.push(`expected 11 fields: ${line.slice(0, 60)}`);
for (const e of m.events) {
  if (!/^[a-z0-9-]+$/.test(e.id)) errors.push(`bad id: ${e.id}`);
  if (!m.theme[e.theme]) errors.push(`unknown theme "${e.theme}": ${e.id}`);
  if (!m.place[e.place]) errors.push(`unknown place "${e.place}": ${e.id}`);
  if (!/^[DAT]$/.test(e.basis)) errors.push(`bad basis code: ${e.id}`);
  if (!Number.isFinite(e.start) || !Number.isFinite(e.end) || e.end < e.start) errors.push(`bad date: ${e.id}`);
  if (!e.what || !e.why) errors.push(`missing text: ${e.id}`);
  if (!m.eras.some((r) => Math.floor(e.start) >= r.start && Math.floor(e.start) <= r.end)) errors.push(`outside every era: ${e.id}`);
}
m.eras.forEach((e, i) => { if (i && e.start < m.eras[i - 1].end) errors.push(`eras overlap: ${e.id}`); });
for (const s of m.stories) {
  s.ids.forEach((id) => { if (!m.event[id]) errors.push(`story "${s.id}" names unknown event ${id}`); });
  s.events.forEach((e, i) => { if (i && e.index <= s.events[i - 1].index) errors.push(`story "${s.id}" is out of date order at ${e.id}`); });
}
for (const p of m.places) if (!p.today || !p.events.length) errors.push(`place without text or events: ${p.id}`);
for (const x of m.people) if (!(x.end >= x.start) || !["church", "ruler"].includes(x.row) || !x.role) errors.push(`bad person: ${x.name}`);
m.world.forEach((w, i) => { if (!Number.isFinite(w.year) || !w.title || (i && w.year < m.world[i - 1].year)) errors.push(`bad world event: ${w.title}`); });
console.log(`${m.events.length} events (${m.events.filter((e) => e.key).length} key), ${m.places.length} places, ${m.stories.length} stories, ${m.people.length} people, ${m.world.length} world events`);
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("All good.");
