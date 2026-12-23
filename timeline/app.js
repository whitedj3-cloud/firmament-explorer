/* Bible Timeline viewer. No libraries, no network. */
(function () {
  const { build, year, dateLabel, parseRef, findPassages } = window.TimelineModel;
  const model = build(window.TIMELINE);
  const { passages, books, eras, people, world } = model;
  const $ = (id) => document.getElementById(id);
  const scroller = $("scroller"), track = $("track"), sky = $("sky"), card = $("card"), results = $("results");

  const SECTIONS = { law: "Law", history: "History", wisdom: "Poetry and wisdom", prophets: "Prophets", gospels: "Gospels", acts: "Acts", letters: "Letters and Revelation" };
  const BASIS = {
    D: ["Dated in the text", "A date, ruler or feast is named that can be tied to a year."],
    C: ["Counted from the text", "Worked out from ages and year-totals."],
    S: ["Placed by the story", "Its place in the order of events fixes it closely."],
    T: ["Traditional or estimated", "Tradition or scholarship suggests the date. Shown as a ring."],
    U: ["Undated", "Placed by theme or setting only. Shown as a ring."]
  };
  const ROWS = [0, 3, 1, 4, 2, 5];
  const PAD = 60, FAR = 0.6;

  function el(tag, props, ...kids) {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...kids.filter((k) => k != null));
    return n;
  }
  const tint = (node, section) => { node.style.setProperty("--c", `var(--${section})`); return node; };
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Time to position. Each passage takes a step; long gaps add a little more. ---------- */
  let zoom = 1;
  const base = [];
  passages.forEach((p, i) => {
    const gap = i ? p.start - passages[i - 1].start : 0;
    base[i] = i ? base[i - 1] + 34 + 14 * Math.log2(1 + gap) + (gap > 300 ? 120 : 0) : 0;
  });
  const knots = []; // one per distinct date: [time, first x, last x]
  passages.forEach((p, i) => {
    const k = knots[knots.length - 1];
    if (k && k[0] === p.start) k[2] = base[i]; else knots.push([p.start, base[i], base[i]]);
  });
  const width = base[base.length - 1] + 220;
  function baseAt(t) {
    if (t <= knots[0][0]) return knots[0][1];
    for (let i = 1; i < knots.length; i++) {
      const [t1, x1] = knots[i], [t0, , x0] = knots[i - 1];
      if (t === t1) return x1;
      if (t < t1) return x0 + (x1 - x0) * (t - t0) / (t1 - t0);
    }
    return knots[knots.length - 1][2] + 90;
  }
  const X = (b) => PAD + b * zoom;

  /* ---------- Build the picture once; layout() only moves it ---------- */
  const eraNodes = eras.map((e) => el("div", { className: "era", title: e.about }, el("span", { textContent: e.name })));
  $("eras").append(...eraNodes);

  const scatter = (i) => 8 + ROWS[i % 6] * 16.5 + 3 * Math.sin(i * 2.4);
  let tops = [];
  const lights = passages.map((p, i) => {
    const n = tint(el("button", { className: "light" + (/[TU]/.test(p.basis) ? " soft" : "") }, el("i"), el("span", { textContent: p.title })), p.section);
    n.setAttribute("aria-label", `${p.title}, ${p.ref}, ${dateLabel(p)}`);
    n.onclick = () => select(p);
    return n;
  });
  const range = el("div", { id: "range", hidden: true });
  const streams = el("canvas", { id: "streams" });
  streams.setAttribute("aria-hidden", "true");

  // By book: each book gets a row, and books that never overlap in time share one.
  const mineByBook = Object.fromEntries(books.map((b) => [b.id, passages.filter((p) => p.book === b.id)]));
  const laneEnds = [];
  const lanes = books.map((b) => ({ book: b, first: mineByBook[b.id][0].index, last: mineByBook[b.id].at(-1).index }))
    .sort((a, b) => a.first - b.first);
  lanes.forEach((l) => {
    l.row = laneEnds.findIndex((end) => end + 5 < l.first);
    if (l.row < 0) l.row = laneEnds.length;
    laneEnds[l.row] = l.last;
    l.node = tint(el("div", { className: "lane" }, el("span", { textContent: l.book.name })), l.book.section);
  });
  const laneY = (row) => 5 + row * 90 / (laneEnds.length - 1);
  const laneOf = Object.fromEntries(lanes.map((l) => [l.book.id, l]));
  let byBook = false;
  function placeRows() {
    track.classList.toggle("rows", byBook);
    tops = passages.map((p, i) => byBook ? laneY(laneOf[p.book].row) : scatter(i));
    lights.forEach((n, i) => { n.style.top = `${tops[i]}%`; });
    lanes.forEach((l) => { l.node.style.top = `${laneY(l.row)}%`; });
  }
  sky.append(streams, ...lanes.map((l) => l.node), range, ...lights);

  const packed = [];
  const personNodes = people.map((x) => {
    let row = x.row === "judah" ? 0 : x.row === "israel" ? 1 : -1;
    if (row < 0) {
      row = packed.findIndex((end) => end <= x.start);
      if (row < 0) row = packed.length;
      packed[row] = x.end;
      row += 2;
    }
    const n = el("button", { className: x.row, title: `${x.name}, ${year(x.start)} to ${year(x.end)}` }, el("span", { textContent: x.name }));
    n.style.top = `${row * 23}px`;
    n.onclick = () => showPerson(x);
    return n;
  });
  $("people").append(...personNodes);
  $("people").style.height = `${(packed.length + 2) * 23 + 4}px`;

  const worldNodes = world.map((w) => el("span", { textContent: `${year(w.year)}: ${w.title}` }));
  $("world").append(...worldNodes);

  function layout() {
    track.style.width = `${X(width)}px`;
    track.classList.toggle("far", zoom < FAR);
    track.style.setProperty("--label", `${Math.max(40, 34 * 6 * zoom - 34)}px`);
    lights.forEach((n, i) => { n.style.left = `${X(base[i])}px`; });
    lanes.forEach((l) => {
      l.node.style.left = `${X(base[l.first]) - 14}px`;
      l.node.style.width = `${Math.max(X(base[l.last]) - X(base[l.first]) + 28, l.book.name.length * 8 + 10)}px`;
    });
    const starts = eras.map((e, i) => {
      const first = passages.findIndex((p) => p.start >= e.start);
      return i === 0 ? 0 : first >= 0 && passages[first].start <= e.end ? X(base[first]) - 20 * Math.min(1, zoom) : X(baseAt(e.start));
    });
    eraNodes.forEach((n, i) => {
      const right = i + 1 < starts.length ? starts[i + 1] : X(width);
      n.style.left = `${starts[i]}px`;
      n.style.width = `${right - starts[i]}px`;
      n.firstChild.hidden = right - starts[i] < n.firstChild.textContent.length * 8 + 14;
    });
    personNodes.forEach((n, i) => {
      const a = X(baseAt(people[i].start)), b = X(baseAt(people[i].end));
      n.style.left = `${a}px`;
      n.style.width = `${Math.max(3, b - a - 2)}px`;
      n.style.padding = b - a < 16 ? "0" : "";
      n.firstChild.hidden = b - a < 30;
    });
    const ends = [-99, -99];
    worldNodes.forEach((n, i) => {
      const w = n.textContent.length * 6.6 + 24, x = Math.min(X(baseAt(world[i].year)), X(width) - w);
      const row = ends.findIndex((e) => e <= x);
      n.hidden = row < 0;
      if (row < 0) return;
      ends[row] = x + w;
      n.style.left = `${x}px`;
      n.style.top = `${row * 21}px`;
    });
    const axis = $("axis"), ticks = [];
    let last = -999, label = "";
    passages.forEach((p, i) => {
      const x = X(base[i]), text = year(p.start);
      if (x - last < (text === label ? 500 : 84)) return;
      const t = el("span", { textContent: text });
      t.style.left = `${x}px`;
      ticks.push(t); last = x; label = text;
    });
    axis.replaceChildren(...ticks);
    drawRange();
    drawStreams();
  }

  function setZoom(z, atX) {
    const fit = (scroller.clientWidth - PAD) / width;
    z = Math.max(fit, Math.min(2.5, z));
    const px = atX == null ? scroller.clientWidth / 2 : atX;
    const b = (scroller.scrollLeft + px - PAD) / zoom;
    zoom = z;
    layout();
    scroller.scrollLeft = X(b) - px;
  }

  /* ---------- Selection ---------- */
  let current = null, bookFilter = null;

  /* Streams: each account of the selected event runs through its book's lights as a
     bundle of threads, and every bundle passes through the selected light. */
  const STREAM = ["#f4d58d", "#7fe0d4", "#9db4ff", "#f59ac0"];
  function streamBooks() {
    if (current) return [...new Set([current, ...current.parallel].map((p) => p.book))];
    return bookFilter ? [bookFilter] : [];
  }
  let queued = false;
  function queueStreams() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; drawStreams(); });
  }
  function drawStreams() {
    const w = scroller.clientWidth, h = sky.clientHeight, dpr = Math.min(2, devicePixelRatio || 1);
    if (streams.width !== Math.round(w * dpr) || streams.height !== Math.round(h * dpr)) {
      streams.width = Math.round(w * dpr); streams.height = Math.round(h * dpr);
      streams.style.width = `${w}px`; streams.style.height = `${h}px`;
    }
    const left = Math.max(0, Math.min(scroller.scrollLeft, X(width) - w)), ctx = streams.getContext("2d");
    streams.style.left = `${left}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const at = (p) => ({ x: X(base[p.index]) - left, y: tops[p.index] * h / 100, i: p.index });
    streamBooks().forEach((id, k) => {
      const own = mineByBook[id];
      const pts = (current && !own.includes(current) ? [...own, current].sort((a, b) => a.index - b.index) : own).map(at);
      ctx.strokeStyle = STREAM[k % STREAM.length];
      for (let j = 1; j < pts.length; j++) {
        const a = pts[j - 1], b = pts[j];
        if (b.x < 0 || a.x > w) continue;
        const reach = (b.x - a.x) * 0.5, swell = Math.min(46, h * 0.09, 6 + (b.x - a.x) * 0.16);
        for (let s = -5; s <= 5; s++) {
          const wave = (n) => s / 5 * swell * (1 + 0.5 * Math.sin(n * 1.7 + s * 2.1));
          ctx.globalAlpha = 0.6 - Math.abs(s) * 0.07;
          ctx.lineWidth = s ? 0.8 : 1.4;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          // Steep runs also fan out sideways, so the threads stay apart.
          const lean = Math.max(-0.7, Math.min(0.7, (a.y - b.y) / (b.x - a.x) / 3));
          ctx.bezierCurveTo(a.x + reach + wave(a.i) * lean, a.y + wave(a.i), b.x - reach + wave(b.i + 9) * lean, b.y + wave(b.i + 9), b.x, b.y);
          ctx.stroke();
        }
      }
    });
    ctx.globalAlpha = 1;
  }
  scroller.addEventListener("scroll", queueStreams, { passive: true });

  function drawRange() {
    const b = current && current.end > current.start ? X(baseAt(current.end)) - X(base[current.index]) : 0;
    range.hidden = b <= 0;
    if (b <= 0) return;
    range.style.left = `${X(base[current.index])}px`;
    range.style.width = `${b}px`;
    range.style.top = `${tops[current.index]}%`;
  }

  // How close counts as "the same time" depends on how finely that period can be dated.
  const slack = (t) => t < -1100 ? 10 : t < 0 ? 2 : t < 30.5 ? 0.06 : 1;
  function sameTime(p) {
    const w = slack(p.start), a = p.start - w, b = p.end + w;
    return passages.filter((q) => !p.parallel.includes(q) && q.start <= b && q.end >= a)
      .sort((q, r) => (q.end - q.start) - (r.end - r.start) || Math.abs(q.start - p.start) - Math.abs(r.start - p.start) || q.index - r.index);
  }

  function item(p) {
    const n = tint(el("button", { className: "item" }, el("span", { className: "dot" }), el("span", { textContent: p.title }), el("small", { textContent: dateLabel(p).replace("about ", "c. ") }), el("span", { className: "sub", textContent: p.ref })), p.section);
    n.onclick = () => { closePanels(); select(p); };
    return n;
  }
  function personItem(x) {
    const n = tint(el("button", { className: "item" }, el("span", { className: "dot" }), el("span", { textContent: x.name }), el("small", { textContent: `${year(x.start)} to ${year(x.end)}` }), el("span", { className: "sub", textContent: x.note })), "history");
    n.onclick = () => { closePanels(); showPerson(x); };
    return n;
  }
  function list(nodes, limit) {
    const box = el("div", {}, ...nodes.slice(0, limit));
    if (nodes.length > limit) {
      const more = el("button", { className: "pill", textContent: `Show all ${nodes.length}` });
      more.onclick = () => more.replaceWith(...nodes.slice(limit));
      box.append(more);
    }
    return box;
  }
  const pill = (text, fn, extra) => Object.assign(el("button", { className: `pill ${extra || ""}`, textContent: text }), { onclick: fn });

  const esv = (list) => `https://www.esv.org/${encodeURIComponent(list.map((p) => p.ref.replace(/–/g, "-").replace(/, /g, "; ")).join("; "))}/`;

  function openCard(...kids) {
    card.replaceChildren(...kids.filter(Boolean));
    card.hidden = false;
    card.scrollTop = 0;
    document.body.classList.add("card-open");
    queueStreams();
  }

  function select(p, opts) {
    current = p;
    if (bookFilter && p.book !== bookFilter) setBook(null);
    const same = sameTime(p);
    lights.forEach((n, i) => { n.classList.toggle("on", passages[i] === p); n.classList.remove("same"); });
    [...same, ...p.parallel].forEach((q) => { if (q !== p) lights[q.index].classList.add("same"); });
    const order = streamBooks();
    const accounts = [...p.parallel].sort((a, b) => order.indexOf(a.book) - order.indexOf(b.book) || a.index - b.index);
    personNodes.forEach((n) => n.classList.remove("on"));
    const alive = people.filter((x) => x.start <= p.end && x.end >= p.start);
    const events = world.filter((w) => w.year >= p.start - 5 && w.year <= p.end + 5);
    const link = el("a", { textContent: "Read it on ESV.org (needs internet)", target: "_blank", rel: "noopener", href: esv([p]) });
    openCard(
      el("div", { className: "bar" }, pill("Previous", () => step(-1)), pill("Next", () => step(1)), pill("Close", closeCard, "close")),
      el("p", { className: "when", textContent: dateLabel(p).replace(/^a/, "A") }),
      el("h2", { textContent: p.title }),
      el("p", { className: "ref", textContent: p.ref }),
      el("h3", { textContent: "Why it sits here" }),
      el("p", { textContent: p.why }),
      el("p", { className: "basis", textContent: `${BASIS[p.basis][0]}. ${BASIS[p.basis][1]}` }),
      el("p", {}, link),
      accounts.length > 1 ? el("h3", { textContent: "The same event" }) : null,
      ...(accounts.length > 1 ? accounts.map((q) => {
        const n = item(q);
        n.style.setProperty("--c", STREAM[order.indexOf(q.book) % STREAM.length]);
        n.classList.toggle("on", q === p);
        return n;
      }) : []),
      accounts.length > 1 ? el("p", {}, el("a", { textContent: "Compare these accounts on ESV.org", target: "_blank", rel: "noopener", href: esv(accounts) })) : null,
      el("h3", { textContent: "At the same time in Scripture" }),
      same.length ? list(same.map(item), 8) : el("p", { textContent: "No other passage is placed near this date." }),
      alive.length ? el("h3", { textContent: "People of the time" }) : null,
      alive.length ? list(alive.map(personItem), 6) : null,
      events.length ? el("h3", { textContent: "In the wider world" }) : null,
      ...events.map((w) => el("p", { textContent: `${year(w.year)}: ${w.title}` }))
    );
    drawRange();
    drawStreams();
    reveal(X(base[p.index]), opts && opts.jump);
    try { history.replaceState(null, "", "#" + p.id); } catch (e) { /* some viewers block this */ }
  }

  function showPerson(x) {
    current = null;
    const during = passages.filter((p) => p.start >= x.start && p.start <= x.end);
    const set = new Set(during);
    lights.forEach((n, i) => { n.classList.remove("on"); n.classList.toggle("same", set.has(passages[i])); });
    personNodes.forEach((n, i) => n.classList.toggle("on", people[i] === x));
    openCard(
      el("div", { className: "bar" }, pill("Close", closeCard, "close")),
      el("p", { className: "when", textContent: `${year(x.start)} to ${year(x.end)}` }),
      el("h2", { textContent: x.name }),
      el("p", { className: "ref", textContent: x.ref }),
      el("p", { textContent: x.note }),
      el("h3", { textContent: "Passages placed in these years" }),
      during.length ? list(during.map(item), 12) : el("p", { textContent: "None start in these years." })
    );
    drawRange();
    drawStreams();
    reveal(X(baseAt(x.start)) + 40);
  }

  function closeCard() {
    card.hidden = true; current = null;
    document.body.classList.remove("card-open");
    lights.forEach((n) => n.classList.remove("on", "same"));
    personNodes.forEach((n) => n.classList.remove("on"));
    drawRange();
    drawStreams();
    try { history.replaceState(null, "", "#"); } catch (e) { /* as above */ }
  }

  function reveal(x, jump) {
    const beside = !card.hidden && innerWidth > 760 ? 390 : 0;
    const left = x - beside - (scroller.clientWidth - beside) / 2 + 40;
    glide(left, jump);
  }
  // Short moves glide; long ones jump, so nobody waits for centuries to scroll by.
  function glide(left, jump) {
    const far = Math.abs(left - scroller.scrollLeft) > scroller.clientWidth * 1.5;
    scroller.scrollTo({ left, behavior: jump || far || calm.matches ? "auto" : "smooth" });
  }

  function step(d) {
    const pool = bookFilter ? passages.filter((p) => p.book === bookFilter) : passages;
    const at = pool.indexOf(current);
    const next = at < 0 ? nearest(pool) : pool[at + d];
    if (next) select(next);
  }
  function nearest(pool) {
    const mid = scroller.scrollLeft + scroller.clientWidth / 2;
    return pool.reduce((a, b) => Math.abs(X(base[b.index]) - mid) < Math.abs(X(base[a.index]) - mid) ? b : a);
  }

  /* ---------- Books, eras, guide ---------- */
  function setBook(id) {
    bookFilter = id;
    lights.forEach((n, i) => n.classList.toggle("off", !!id && passages[i].book !== id));
    drawStreams();
    $("filter").hidden = !id;
    if (id) $("filter").firstElementChild.textContent = `Showing ${model.book[id].name}`;
    document.querySelectorAll(".books button").forEach((b) => b.classList.toggle("on", b.dataset.book === id));
  }
  $("filter").lastElementChild.onclick = () => setBook(null);
  function openBook(id) {
    closePanels();
    setBook(id);
    select(passages.find((p) => p.book === id));
  }

  $("panel-books").append(el("h2", { textContent: "Books" }), el("p", { textContent: "Choose a book to light up only its passages." }),
    ...Object.entries(SECTIONS).flatMap(([s, name]) => [
      el("h3", {}, tint(el("span", { className: "dot" }), s), name),
      el("div", { className: "books" }, ...books.filter((b) => b.section === s).map((b) => {
        const n = el("button", { textContent: b.name, onclick: () => openBook(b.id) });
        n.dataset.book = b.id;
        return n;
      }))
    ]));

  $("panel-eras").append(el("h2", { textContent: "Eras" }), ...eras.map((e, i) => {
    const n = tint(el("button", { className: "item" }, el("span", { className: "dot" }), el("span", { textContent: e.name }), el("small", { textContent: `${year(e.start)} to ${year(e.end)}` }), el("span", { className: "sub", textContent: e.about })), "law");
    n.onclick = () => {
      closePanels();
      if (!card.hidden) closeCard();
      if (zoom < FAR) { zoom = 1; layout(); }
      glide(parseFloat(eraNodes[i].style.left) - 4);
    };
    return n;
  }));

  const undated = el("button", { className: "pill", textContent: "Undated passages" });
  undated.onclick = () => {
    const found = passages.filter((p) => p.basis === "U");
    closePanels();
    closeCard();
    openCard(el("div", { className: "bar" }, pill("Close", closeCard, "close")), el("h2", { textContent: "Undated passages" }),
      el("p", { textContent: "Nothing in these passages fixes a date. Each one rests where its theme or setting fits." }), ...found.map(item));
  };
  $("panel-eras").append(undated);

  $("basis-list").append(...Object.values(BASIS).flatMap(([t, d]) => [el("dt", { textContent: t }), el("dd", { textContent: d })]));

  const tabs = [...document.querySelectorAll("[data-panel]")];
  function closePanels() {
    tabs.forEach((b) => { $("panel-" + b.dataset.panel).hidden = true; b.setAttribute("aria-expanded", "false"); });
    results.hidden = true;
  }
  tabs.forEach((b) => { b.onclick = () => {
    const panel = $("panel-" + b.dataset.panel), open = panel.hidden;
    closePanels();
    panel.hidden = !open;
    b.setAttribute("aria-expanded", String(open));
  }; });

  function showPeople(on) {
    $("people").hidden = $("world").hidden = !on;
    $("toggle-people").setAttribute("aria-pressed", String(on));
  }
  $("toggle-people").onclick = () => { showPeople($("people").hidden); drawStreams(); };
  $("toggle-rows").onclick = () => {
    byBook = !byBook;
    $("toggle-rows").setAttribute("aria-pressed", String(byBook));
    placeRows();
    layout();
  };

  /* ---------- Search ---------- */
  const input = $("search");
  function search() {
    const q = input.value.trim();
    results.replaceChildren();
    results.hidden = !q;
    if (!q) return;
    const nodes = [];
    const add = (n) => { if (nodes.length < 40) nodes.push(n); };
    const ref = parseRef(q, books);
    let found = [];
    if (ref && ref.bad) nodes.push(el("p", { textContent: `${ref.book.name} has ${ref.book.chapters} chapter${ref.book.chapters > 1 ? "s" : ""}.` }));
    else if (ref) found = findPassages(model, ref);
    const words = q.toLowerCase().split(/\s+/);
    const has = (text) => words.every((w) => text.toLowerCase().includes(w));
    people.filter((x) => has(x.name)).forEach((x) => add(personItem(x)));
    if (ref && ref.chapter) nodes.unshift(...found.map(item)); else found.forEach((p) => add(item(p)));
    const seen = new Set(found);
    for (const test of [(p) => has(p.title), (p) => has(`${p.title} ${p.why}`)])
      passages.forEach((p) => { if (!seen.has(p) && test(p)) { seen.add(p); add(item(p)); } });
    if (!nodes.length) nodes.push(el("p", { textContent: "Nothing found. Try a reference such as Ruth 2, or a single word." }));
    results.append(...nodes.map((n) => el("li", {}, n)));
    const first = results.querySelector(".item");
    if (first) first.classList.add("on");
  }
  input.oninput = search;
  input.onfocus = () => { closePanels(); search(); };
  input.onkeydown = (e) => {
    if (e.key !== "Enter") return;
    const first = results.querySelector(".item");
    if (first) { first.click(); input.blur(); }
  };

  /* ---------- Moving about ---------- */
  document.addEventListener("pointerdown", (e) => { if (!e.target.closest(".panel, header")) closePanels(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const open = tabs.some((b) => !$("panel-" + b.dataset.panel).hidden) || !results.hidden;
      if (open) closePanels(); else if (!card.hidden) closeCard();
      input.blur();
      return;
    }
    if (e.target === input || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "/") { e.preventDefault(); input.focus(); input.select(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    else if (e.key === "+" || e.key === "=") setZoom(zoom * 1.4);
    else if (e.key === "-") setZoom(zoom / 1.4);
  });

  scroller.addEventListener("wheel", (e) => {
    e.preventDefault();
    const unit = e.deltaMode === 1 ? 30 : 1;
    if (e.ctrlKey) setZoom(zoom * Math.exp(-e.deltaY * unit * 0.004), e.clientX);
    else scroller.scrollLeft += (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * unit;
  }, { passive: false });

  let drag = null, dragged = false;
  scroller.addEventListener("pointerdown", (e) => {
    dragged = false;
    if (e.pointerType === "mouse" && e.button === 0 && e.offsetY < scroller.clientHeight) drag = { x: e.clientX, left: scroller.scrollLeft };
  });
  addEventListener("pointermove", (e) => {
    if (!drag) return;
    const d = e.clientX - drag.x;
    if (Math.abs(d) > 4) { dragged = true; scroller.classList.add("dragging"); }
    if (dragged) scroller.scrollLeft = drag.left - d;
  });
  addEventListener("pointerup", () => { drag = null; scroller.classList.remove("dragging"); });
  scroller.addEventListener("click", (e) => { if (dragged) { e.stopPropagation(); e.preventDefault(); } dragged = false; }, true);

  let pinch = null;
  const spread = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  scroller.addEventListener("touchstart", (e) => { if (e.touches.length === 2) pinch = { d: spread(e.touches), zoom }; }, { passive: true });
  scroller.addEventListener("touchmove", (e) => {
    if (!pinch || e.touches.length !== 2) return;
    e.preventDefault();
    setZoom(pinch.zoom * spread(e.touches) / pinch.d, (e.touches[0].clientX + e.touches[1].clientX) / 2);
  }, { passive: false });
  scroller.addEventListener("touchend", (e) => { if (e.touches.length < 2) pinch = null; });

  $("zoom-in").onclick = () => setZoom(zoom * 1.5);
  $("zoom-out").onclick = () => setZoom(zoom / 1.5);
  $("zoom-fit").onclick = () => setZoom(0);
  addEventListener("resize", () => setZoom(zoom));

  function openHash(jump) {
    const p = passages.find((q) => q.id === location.hash.slice(1));
    if (p && p !== current) select(p, { jump });
    return !!p;
  }
  addEventListener("hashchange", () => openHash());

  if (innerHeight < 700) showPeople(false);
  placeRows();
  layout();
  if (!openHash(true)) select(passages.find((p) => p.key === "mat 27"), { jump: true });
})();
