/* Turns the text lines in data.js into linked objects. Used by the page and by the tools. */
(function (root) {
  const BOOKS = [
    "Gen|Genesis|50|Law", "Exod|Exodus|40|Law", "Lev|Leviticus|27|Law", "Num|Numbers|36|Law", "Deut|Deuteronomy|34|Law",
    "Josh|Joshua|24|History", "Judg|Judges|21|History", "Ruth|Ruth|4|History", "1Sam|1 Samuel|31|History", "2Sam|2 Samuel|24|History",
    "1Kgs|1 Kings|22|History", "2Kgs|2 Kings|25|History", "1Chr|1 Chronicles|29|History", "2Chr|2 Chronicles|36|History",
    "Ezra|Ezra|10|History", "Neh|Nehemiah|13|History", "Esth|Esther|10|History",
    "Job|Job|42|Wisdom", "Ps|Psalms|150|Wisdom", "Prov|Proverbs|31|Wisdom", "Eccl|Ecclesiastes|12|Wisdom", "Song|Song of Songs|8|Wisdom",
    "Isa|Isaiah|66|Prophets", "Jer|Jeremiah|52|Prophets", "Lam|Lamentations|5|Prophets", "Ezek|Ezekiel|48|Prophets", "Dan|Daniel|12|Prophets",
    "Hos|Hosea|14|Prophets", "Joel|Joel|3|Prophets", "Amos|Amos|9|Prophets", "Obad|Obadiah|1|Prophets", "Jonah|Jonah|4|Prophets",
    "Mic|Micah|7|Prophets", "Nah|Nahum|3|Prophets", "Hab|Habakkuk|3|Prophets", "Zeph|Zephaniah|3|Prophets", "Hag|Haggai|2|Prophets",
    "Zech|Zechariah|14|Prophets", "Mal|Malachi|4|Prophets",
    "Matt|Matthew|28|Gospels and Acts", "Mark|Mark|16|Gospels and Acts", "Luke|Luke|24|Gospels and Acts", "John|John|21|Gospels and Acts", "Acts|Acts|28|Gospels and Acts",
    "Rom|Romans|16|Letters", "1Cor|1 Corinthians|16|Letters", "2Cor|2 Corinthians|13|Letters", "Gal|Galatians|6|Letters", "Eph|Ephesians|6|Letters",
    "Phil|Philippians|4|Letters", "Col|Colossians|4|Letters", "1Thess|1 Thessalonians|5|Letters", "2Thess|2 Thessalonians|3|Letters",
    "1Tim|1 Timothy|6|Letters", "2Tim|2 Timothy|4|Letters", "Titus|Titus|3|Letters", "Phlm|Philemon|1|Letters", "Heb|Hebrews|13|Letters",
    "Jas|James|5|Letters", "1Pet|1 Peter|5|Letters", "2Pet|2 Peter|3|Letters", "1John|1 John|5|Letters", "2John|2 John|1|Letters", "3John|3 John|1|Letters", "Jude|Jude|1|Letters",
    "Rev|Revelation|22|Revelation"
  ].map((line, index) => {
    const [id, name, chapters, group] = line.split("|");
    return { id, name, chapters: +chapters, group, index, side: index < 39 ? "ot" : "nt" };
  });
  const byId = Object.fromEntries(BOOKS.map((b) => [b.id, b]));

  // "Isa 52:13-53:12", "Ps 110:1-7", "Jude 5" -> { book, from, to, id, label }; from and to are chapter * 1000 + verse.
  function parseRef(text) {
    const m = /^(\w+) (?:(\d+):)?(\d+)(?:-(?:(\d+):)?(\d+))?$/.exec(text.trim());
    const book = m && byId[m[1]];
    if (!book) throw new Error(`Cannot read the reference "${text}"`);
    const c = +(m[2] || 1), v = +m[3], c2 = +(m[4] || c), v2 = +(m[5] || v);
    const shown = book.id === "Ps" ? "Psalm" : book.name;
    return { book, from: c * 1000 + v, to: c2 * 1000 + v2, id: text.trim(), label: `${shown} ${text.trim().slice(m[1].length + 1).replace("-", "–")}` };
  }
  const overlaps = (a, b) => a.book === b.book && a.from <= b.to && b.from <= a.to;
  const byPlace = (a, b) => a.book.index - b.book.index || a.from - b.from || a.to - b.to;

  // Straight quotes in data.js become curly ones on the page.
  const curl = (t) => t.replace(/(^|[\s(])'/g, "$1‘").replace(/'/g, "’");

  function build(data) {
    const uses = data.uses.map((line) => {
      const [code, name, colour, about] = line.split("|");
      return { code, name, colour, about };
    });
    const use = Object.fromEntries(uses.map((u) => [u.code, u]));
    const wording = Object.fromEntries(data.wording.map((l) => curl(l).split("|")));
    const written = {};
    const links = data.links.map((line) => {
      const [nt, ot, code, title, note] = curl(line).split("|");
      const l = { id: nt, nt: parseRef(nt), ot: ot.split(";").map(parseRef), quote: code[0] === "Q", use: use[code[1]], title, note, same: null, threads: [] };
      if (title[0] === "=") {
        l.same = written[title.slice(1)];
        if (!l.same) throw new Error(`${nt} points to ${title}, which is not above it`);
        l.title = l.same.title; l.note = l.same.note;
      }
      l.wording = wording[nt] || (l.same && wording[l.same.id]) || "";
      written[nt] = l;
      return l;
    }).sort((a, b) => byPlace(a.nt, b.nt));
    links.forEach((l, i) => { l.index = i; l.key = l.id.replace(/[ :]/g, "-").toLowerCase(); });

    const settings = data.setting.map((line) => { const [ref, note] = curl(line).split("|"); return { ref: parseRef(ref), note }; });
    // The narrowest passage that covers the reference.
    const settingOf = (ref) => settings.filter((s) => overlaps(s.ref, ref))
      .sort((a, b) => (a.ref.to - a.ref.from) - (b.ref.to - b.ref.from))[0] || null;

    const threads = data.threads.map((line) => {
      const [id, name, about, refs] = curl(line).split("|");
      const passages = refs.split(";").map(parseRef);
      const t = { id, name, about, passages, links: links.filter((l) => l.ot.some((r) => passages.some((p) => overlaps(p, r)))) };
      t.links.forEach((l) => l.threads.push(t));
      return t;
    });
    const usesOf = (ref, except) => links.filter((l) => l !== except && l.ot.some((r) => overlaps(r, ref)));
    return { books: BOOKS, uses, links, threads, settings, settingOf, usesOf, overlaps, byPlace };
  }
  const api = { build, parseRef, BOOKS };
  if (typeof module !== "undefined") module.exports = api; else root.OTNTModel = api;
})(this);
