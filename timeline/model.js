/* Turns the text tables in data.js into objects. Shared by the page and the checker. */
(function (root) {
  const rows = (s) => s.trim().split("\n").map((l) => l.split("|"));

  // "4-6,8" or "11:10-32" -> [{c1, v1, c2, v2}]
  function parseSpans(text) {
    return text.split(",").map((part) => {
      const m = part.trim().match(/^(\d+)(?::(\d+))?(?:-(\d+)(?::(\d+))?)?$/);
      if (!m) return null;
      const [c1, v1, a, b] = [m[1], m[2], m[3], m[4]].map((x) => (x ? +x : null));
      if (v1 && a && !b) return { c1, v1, c2: c1, v2: a };
      return { c1, v1: v1 || 1, c2: a || c1, v2: b || (v1 && !a ? v1 : 999) };
    });
  }

  function build(raw) {
    const books = rows(raw.books).map(([id, name, section, n], order) => ({ id, name, section, chapters: +n, order }));
    const book = Object.fromEntries(books.map((b) => [b.id, b]));
    const eras = rows(raw.eras).map(([id, name, a, b, about]) => ({ id, name, start: +a, end: +b, about }));
    const passages = rows(raw.passages).map(([ref, title, date, basis, why], order) => {
      const [bookId, spanText] = ref.split(" ");
      const [a, b] = date.split("..").map(Number);
      const bk = book[bookId];
      const single = bk && bk.chapters === 1;
      return {
        key: ref, id: ref.replace(/[ :,]/g, "-"), book: bookId, section: bk && bk.section, spans: parseSpans(spanText),
        ref: bk ? (single ? bk.name : `${bk.id === "psa" && !/[-,]/.test(spanText) ? "Psalm" : bk.name} ${spanText.replace(/-/g, "–").replace(/,/g, ", ")}`) : ref,
        title, start: a, end: b === undefined ? a : b, basis, why, order
      };
    });
    passages.sort((p, q) => p.start - q.start || p.order - q.order);
    passages.forEach((p, i) => { p.index = i; });
    const byRef = Object.fromEntries(passages.map((p) => [p.key, p]));
    const parallels = rows(raw.parallels).map((keys) => keys.map((k) => byRef[k] || k));
    passages.forEach((p) => { p.parallel = [p]; });
    parallels.forEach((g) => g.forEach((p) => { if (p.parallel) p.parallel = g; }));
    const people = rows(raw.people).map(([name, a, b, row, ref, note]) => ({ name, start: +a, end: +b, row, ref, note }));
    const world = rows(raw.world).map(([y, title]) => ({ year: +y, title }));
    return { books, book, eras, passages, parallels, people, world };
  }

  function year(y) { return y < 0 ? `${Math.ceil(-y)} BC` : `AD ${Math.floor(y)}`; }
  function dateLabel(p) {
    const approx = p.basis === "D" ? "" : "about ";
    const a = year(p.start), b = year(p.end);
    if (a === b) return approx + a;
    if (p.start < 0 && p.end < 0) return `${approx}${a.replace(" BC", "")}–${b}`;
    if (p.start > 0) return `${approx}${a}–${b.replace("AD ", "")}`;
    return `${approx}${a} – ${b}`;
  }

  // "2 Sam 7:12", "ps 23", "1jn 4" -> { book, chapter, verse } or null
  function parseRef(text, books) {
    const m = text.toLowerCase().replace(/\./g, " ").trim().match(/^([123]?\s*[a-z][a-z ]*?)\s*(\d+)?(?:\s*:\s*(\d+))?(?:\s*[-–].*)?$/);
    if (!m) return null;
    const key = m[1].replace(/\s+/g, "");
    const alias = { jn: "jhn", mk: "mrk", mt: "mat", lk: "luk", jdgs: "jdg", judg: "jdg", phil: "php", philem: "phm", songofsolomon: "sng", song: "sng", sos: "sng", ezek: "ezk", joel: "jol", nah: "nam", phlm: "phm", "1jn": "1jn", "2jn": "2jn", "3jn": "3jn", dt: "deu", rm: "rom" };
    const names = books.map((b) => [b, b.name.toLowerCase().replace(/\s+/g, "")]);
    const hit = books.find((b) => b.id === (alias[key] || key)) ||
      (names.find(([, n]) => n === key) || names.find(([, n]) => key.length > 1 && n.startsWith(key)) || [])[0];
    if (!hit) return null;
    let chapter = m[2] ? +m[2] : null, verse = m[3] ? +m[3] : null;
    if (hit.chapters === 1 && chapter && !verse) { verse = chapter; chapter = 1; }
    if (chapter && (chapter < 1 || chapter > hit.chapters)) return { book: hit, chapter, verse, bad: true };
    return { book: hit, chapter, verse };
  }

  function findPassages(model, r) {
    const mine = model.passages.filter((p) => p.book === r.book.id);
    if (!r.chapter) return mine;
    const at = (c, v) => c * 1000 + v;
    return mine.filter((p) => p.spans.some((s) => r.verse
      ? at(r.chapter, r.verse) >= at(s.c1, s.v1) && at(r.chapter, r.verse) <= at(s.c2, s.v2)
      : r.chapter >= s.c1 && r.chapter <= s.c2));
  }

  const api = { build, year, dateLabel, parseRef, findPassages };
  if (typeof module !== "undefined") module.exports = api; else root.TimelineModel = api;
})(typeof window !== "undefined" ? window : globalThis);
