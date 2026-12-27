/* Turns places.js and data.js into linked objects. Used by the page and by the tools. */
(function (root) {
  const BOOKS = ("Gen|Genesis|50 Exod|Exodus|40 Lev|Leviticus|27 Num|Numbers|36 Deut|Deuteronomy|34 Josh|Joshua|24 Judg|Judges|21 Ruth|Ruth|4 1Sam|1_Samuel|31 2Sam|2_Samuel|24 " +
    "1Kgs|1_Kings|22 2Kgs|2_Kings|25 1Chr|1_Chronicles|29 2Chr|2_Chronicles|36 Ezra|Ezra|10 Neh|Nehemiah|13 Esth|Esther|10 Job|Job|42 Ps|Psalms|150 Prov|Proverbs|31 " +
    "Eccl|Ecclesiastes|12 Song|Song_of_Songs|8 Isa|Isaiah|66 Jer|Jeremiah|52 Lam|Lamentations|5 Ezek|Ezekiel|48 Dan|Daniel|12 Hos|Hosea|14 Joel|Joel|3 Amos|Amos|9 Obad|Obadiah|1 " +
    "Jonah|Jonah|4 Mic|Micah|7 Nah|Nahum|3 Hab|Habakkuk|3 Zeph|Zephaniah|3 Hag|Haggai|2 Zech|Zechariah|14 Mal|Malachi|4 Matt|Matthew|28 Mark|Mark|16 Luke|Luke|24 John|John|21 " +
    "Acts|Acts|28 Rom|Romans|16 1Cor|1_Corinthians|16 2Cor|2_Corinthians|13 Gal|Galatians|6 Eph|Ephesians|6 Phil|Philippians|4 Col|Colossians|4 1Thess|1_Thessalonians|5 " +
    "2Thess|2_Thessalonians|3 1Tim|1_Timothy|6 2Tim|2_Timothy|4 Titus|Titus|3 Phlm|Philemon|1 Heb|Hebrews|13 Jas|James|5 1Pet|1_Peter|5 2Pet|2_Peter|3 1John|1_John|5 " +
    "2John|2_John|1 3John|3_John|1 Jude|Jude|1 Rev|Revelation|22").split(" ").map((line, index) => {
    const [id, name, chapters] = line.replace(/_/g, " ").split("|");
    return { id, name, chapters: +chapters, index };
  });
  const byId = Object.fromEntries(BOOKS.map((b) => [b.id, b]));
  const curl = (t) => t.replace(/(^|[\s(|])'/g, "$1‘").replace(/'/g, "’");
  const rows = (t) => t.split("\n").filter((l) => l.trim()).map((l) => curl(l).split("|"));
  const point = (t) => t.split(",").map(Number);

  function ref(book, chapter, verse) {
    const n = book.chapters === 1 && chapter === 1 ? `${verse}` : `${chapter}:${verse}`;
    return { book, chapter, verse, id: `${book.id} ${chapter}:${verse}`, label: `${book.id === "Ps" ? "Psalm" : book.name} ${n}` };
  }
  function parseVerse(text) {
    const m = /^(\w+) (\d+):(\d+)$/.exec(text.trim());
    if (!m || !byId[m[1]]) throw new Error(`Cannot read the reference "${text}"`);
    return ref(byId[m[1]], +m[2], +m[3]);
  }
  // "Gen 11:31-22:19;Luke 2:1-40" or "Acts 8:4-40" as a person would write it.
  const readable = (text) => text.split(";").map((t) => {
    const [, b, rest] = /^(\w+) (.*)$/.exec(t.trim());
    const cross = /^(.*)-(\d?[A-Z]\w+) (.*)$/.exec(rest);
    return `${byId[b].name} ${cross ? `${cross[1]} to ${byId[cross[2]].name} ${cross[3]}` : rest.replace("-", "–")}`;
  }).join("; ");

  function distance([a, b], [c, d]) { // miles
    const r = Math.PI / 180, h = Math.sin((d - b) * r / 2) ** 2 + Math.cos(b * r) * Math.cos(d * r) * Math.sin((c - a) * r / 2) ** 2;
    return 7917.5 * Math.asin(Math.sqrt(h));
  }

  function build(placeText, data) {
    const places = placeText.trim().split("\n").map((line) => {
      const [id, name, kind, at, sure, modern, others, passages] = line.split("|");
      const p = { id, name, kind, at: point(at), sure: +sure, modern, also: [], tier: 0, note: "", journeys: [] };
      p.others = others ? others.split(";").map((o) => { const [n, c, t] = o.split("~"); return { sure: +n, at: point(c), name: t }; }) : [];
      p.refs = passages.split(";").flatMap((s) => {
        const [b, vs] = s.split(" ");
        return vs.split(",").map((v) => ref(byId[b], ...v.split(":").map(Number)));
      });
      return p;
    });
    const place = Object.fromEntries(places.map((p) => [p.id, p]));
    const need = (id, where) => { if (!place[id]) throw new Error(`No place called "${id}" (${where})`); return place[id]; };
    rows(data.notes).forEach(([id, note]) => { need(id, "notes").note = note; });
    rows(data.spots).forEach(([id, at]) => { need(id, "spots").spot = point(at); });
    rows(data.also).forEach(([id, names, kind]) => { const p = need(id, "also"); p.also = names ? names.split(", ") : []; if (kind) p.kind = kind; });
    const words = (t) => t.trim().split(/\s+/);
    places.forEach((p) => { p.tier = p.refs.length >= 8 ? 1 : 0; });
    words(data.second).forEach((id) => { need(id, "second").tier = 2; });
    words(data.first).forEach((id) => { need(id, "first").tier = 3; });
    words(data.hidden).forEach((id) => { need(id, "hidden").tier = -1; });
    // Names of the same site do not each need a mark.
    const rank = (p) => p.tier * 1000 + p.refs.length;
    const sorted = [...places].sort((a, b) => rank(b) - rank(a));
    const cells = new Map();
    sorted.forEach((p) => {
      p.grade = p.sure >= 75 ? 0 : p.sure >= 40 ? 1 : 2;
      const k = p.at.map((n) => n.toFixed(4)).join();
      if (!cells.has(k)) cells.set(k, []);
      cells.get(k).push(p);
      p.same = cells.get(k);
    });

    const journeys = [];
    let last = null, via = [];
    data.journeys.split("\n").filter((l) => l.trim()).forEach((raw) => {
      const line = curl(raw);
      if (line[0] === "#") {
        const [id, name, group, passage, about] = line.slice(1).trim().split("|");
        last = { id, name, group, passage: readable(passage), about, stops: [] };
        via = [];
        journeys.push(last);
      } else if (line[0] === ">") via = line.slice(1).trim().split(/\s+/).map(point);
      else {
        const [where, verse, text] = line.split("|"), [key, shown] = where.split("=");
        const free = /^@(\S+) (.+)$/.exec(where);
        const p = free ? null : need(key, last.id);
        last.stops.push({ place: p, name: free ? free[2] : shown || p.name, at: free ? point(free[1]) : p.at, ref: parseVerse(verse), text, via, n: last.stops.length + 1, journey: last });
        if (p && !p.journeys.includes(last)) p.journeys.push(last);
        via = [];
      }
    });
    journeys.forEach((j) => {
      j.miles = 0;
      j.line = [];
      j.stops.forEach((s, i) => {
        if (i) [...s.via, s.at].reduce((a, b) => { j.miles += distance(a, b); return b; }, j.stops[i - 1].at);
        s.via.forEach((v) => j.line.push({ at: v }));
        j.line.push({ at: s.at, stop: s });
      });
    });

    const borders = Object.fromEntries(rows(data.borders).map(([name, pts]) => [name, pts.trim().split(/\s+/).map(point)]));
    const outline = (text) => text.trim().split(/\s+/).flatMap((t) => {
      if (t[0] !== "~") return [point(t)];
      const back = t.endsWith("-"), line = borders[t.slice(1, back ? -1 : undefined)];
      if (!line) throw new Error(`No border called "${t}"`);
      return back ? [...line].reverse() : line;
    }).filter((p, i, all) => !i || p.join() !== all[i - 1].join());
    const realms = rows(data.realms).map(([era, name, colour, label, shape]) => ({ era, name, colour: +colour, label: point(label), shape: shape[0] === "=" ? shape.slice(1) : null, points: shape[0] === "=" ? null : outline(shape) }));
    const eras = rows(data.eras).map(([id, name, dates, view, passages, about], index) => {
      const spans = passages ? passages.split(";").map((t) => { const [, b, from, to] = /^(\w+) (\d+)(?:-(\d+))?$/.exec(t); return { book: byId[b], from: +from, to: +(to || from) }; }) : [];
      const has = (r) => spans.some((s) => s.book === r.book && r.chapter >= s.from && r.chapter <= s.to);
      const count = new Map();
      places.forEach((p) => { const n = p.refs.filter(has).length; if (n) count.set(p, n); });
      return { id, name, dates, view, about, index, spans, count, realms: realms.filter((r) => r.era === id) };
    });
    realms.forEach((r) => { if (!eras.some((e) => e.id === r.era)) throw new Error(`No era called "${r.era}"`); });
    return { books: BOOKS, places, place, sorted, journeys, eras, distance, rank };
  }
  const api = { build, parseVerse, BOOKS, distance };
  if (typeof module !== "undefined") module.exports = api; else root.AtlasModel = api;
})(this);
