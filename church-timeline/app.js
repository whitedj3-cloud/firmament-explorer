/* Church History Timeline viewer. No libraries, no network. */
(function () {
  const { build, year, dateLabel } = window.TimelineModel;
  const model = build(window.HISTORY);
  const { events, eras, themes, stories, places, people, world } = model;
  const $ = (id) => document.getElementById(id);
  const scroller = $("scroller"), track = $("track"), sky = $("sky"), card = $("card"), results = $("results");

  const BASIS = {
    D: ["Well documented", "Records close to the time support this date."],
    A: ["Approximate", "The year is worked out or rounded."],
    T: ["Traditional or disputed", "Tradition gives this date, or scholars disagree about it. Shown as a ring."]
  };
  const ROWS = [0, 3, 1, 4, 2, 5];
  const PAD = 60, FAR = 0.6;

  function el(tag, props, ...kids) {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...kids.filter((k) => k != null));
    return n;
  }
  const tint = (node, theme) => { node.style.setProperty("--c", `var(--${theme})`); return node; };
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Time to position. Each event takes a step; long gaps add a little more. ---------- */
  let zoom = 1;
  const base = [];
  events.forEach((p, i) => {
    const gap = i ? p.start - events[i - 1].start : 0;
    base[i] = i ? base[i - 1] + 34 + 14 * Math.log2(1 + gap) : 0;
  });
  const knots = []; // one per distinct date: [time, first x, last x]
  events.forEach((p, i) => {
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

  // Key events take the six rows in turn, so their names have room when zoomed out.
  // Other events use the row that has been free longest, avoiding the next key event's row.
  const rowOf = [], lastUse = ROWS.map(() => -99);
  let keyRow = 0;
  events.forEach((p, i) => {
    const row = p.key ? keyRow++ % 6
      : ROWS.map((_, r) => r).filter((r) => r !== keyRow % 6).reduce((a, b) => lastUse[b] < lastUse[a] ? b : a);
    rowOf[i] = row;
    lastUse[row] = i;
  });
  const scatter = (i) => 8 + ROWS[rowOf[i]] * 16.5 + 3 * Math.sin(i * 2.4);
  let tops = [];
  const lights = events.map((p, i) => {
    const n = tint(el("button", { className: "light" + (p.basis === "T" ? " soft" : "") + (p.key ? " key" : "") }, el("i"), el("span", { textContent: p.title })), p.theme);
    n.setAttribute("aria-label", `${p.title}, ${dateLabel(p)}, ${model.place[p.place].name}`);
    n.onclick = () => select(p);
    return n;
  });
  const range = el("div", { id: "range", hidden: true });
  const streams = el("canvas", { id: "streams" });
  streams.setAttribute("aria-hidden", "true");

  // By theme: each theme gets a row.
  const lanes = themes.map((t) => ({ theme: t, node: tint(el("div", { className: "lane" }, el("span", { textContent: t.name })), t.id) }));
  const laneY = (row) => 7 + row * 88 / (themes.length - 1);
  let byTheme = false;
  function placeRows() {
    track.classList.toggle("rows", byTheme);
    tops = events.map((p, i) => byTheme ? laneY(model.theme[p.theme].order) : scatter(i));
    lights.forEach((n, i) => { n.style.top = `${tops[i]}%`; });
    lanes.forEach((l, i) => { l.node.style.top = `${laneY(i)}%`; });
  }
  sky.append(streams, ...lanes.map((l) => l.node), range, ...lights);

  const packed = [];
  const personNodes = people.map((x) => {
    let row = 0; // rulers share the top row
    if (x.row !== "ruler") {
      row = packed.findIndex((end) => end <= x.start);
      if (row < 0) row = packed.length;
      packed[row] = x.end;
      row += 1;
    }
    const n = el("button", { className: x.row, title: `${x.name}, ${year(x.start)} to ${year(x.end)}` }, el("span", { textContent: x.name }));
    n.style.top = `${row * 20}px`;
    n.onclick = () => showPerson(x);
    return n;
  });
  $("people").append(...personNodes);
  $("people").style.height = `${(packed.length + 1) * 20 + 4}px`;

  const worldNodes = world.map((w) => el("span", { textContent: `${year(w.year)}: ${w.title}` }));
  $("world").append(...worldNodes);

  function layout() {
    track.style.width = `${X(width)}px`;
    track.classList.toggle("far", zoom < FAR);
    lights.forEach((n, i) => { n.style.left = `${X(base[i])}px`; });
    lanes.forEach((l) => { l.node.style.left = "0"; l.node.style.width = `${X(width)}px`; });
    fitLabels();
    const starts = eras.map((e, i) => {
      const first = events.findIndex((p) => p.start >= e.start);
      return i === 0 ? 0 : first >= 0 && events[first].start <= e.end ? X(base[first]) - 20 * Math.min(1, zoom) : X(baseAt(e.start));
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
    events.forEach((p, i) => {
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

  // A label may run on until the next light in its row. Zoomed out, only key events keep theirs.
  function fitLabels() {
    const far = zoom < FAR, next = {};
    for (let i = events.length - 1; i >= 0; i--) {
      const p = events[i], n = lights[i], row = byTheme ? p.theme : rowOf[i];
      if (n.hidden) continue;
      const room = (next[row] === undefined ? 300 : X(base[next[row]]) - X(base[i])) - 34;
      n.classList.toggle("tight", (far && !p.key) || room < 70);
      n.style.setProperty("--room", `${room}px`);
      if (!far || p.key) next[row] = i;
    }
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
  let current = null, filter = null; // filter: { kind, id, label, events }
  let keyOnly = false;

  /* Streams: a bundle of threads runs through the lights of each story the open event
     belongs to. With a story chosen, only that story is drawn. */
  const STREAM = ["#f4d58d", "#7fe0d4", "#9db4ff", "#f59ac0", "#b7e07a", "#f5a35c"];
  function shownStories() {
    if (filter && filter.kind === "story") return [model.stories.find((s) => s.id === filter.id)];
    return current ? current.stories : [];
  }
  const streamColour = (k) => STREAM[k % STREAM.length];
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
    shownStories().forEach((story, k) => {
      const pts = story.events.filter((p) => !lights[p.index].hidden).map(at);
      ctx.strokeStyle = streamColour(k);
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
  const slack = (t) => t < 100 ? 5 : t < 1400 ? 15 : 4;
  function sameTime(p) {
    const w = slack(p.start), a = p.start - w, b = p.end + w;
    return events.filter((q) => q !== p && q.start <= b && q.end >= a)
      .sort((q, r) => (q.end - q.start) - (r.end - r.start) || Math.abs(q.start - p.start) - Math.abs(r.start - p.start) || q.index - r.index);
  }

  function item(p) {
    const n = tint(el("button", { className: "item" }, el("span", { className: "dot" }), el("span", { textContent: p.title }), el("small", { textContent: dateLabel(p).replace("about ", "c. ") }), el("span", { className: "sub", textContent: model.place[p.place].name })), p.theme);
    n.onclick = () => { closePanels(); select(p); };
    n.classList.toggle("on", p === current);
    return n;
  }
  const years = (x) => `AD ${x.start}–${x.end}`;
  function placeItem(x) {
    const n = tint(el("button", { className: "item" }, el("span", { className: "dot" }), el("span", { textContent: x.name }), el("small", { textContent: `${x.events.length} event${x.events.length > 1 ? "s" : ""}` })), "mission");
    n.onclick = () => { closePanels(); showPlace(x); };
    return n;
  }
  function storyItem(s) {
    const n = tint(el("button", { className: "item" }, el("span", { className: "dot" }), el("span", { textContent: s.name }), el("small", { textContent: `${s.events.length} events` }), el("span", { className: "sub", textContent: s.about })), "councils");
    n.onclick = () => openStory(s);
    return n;
  }
  function personItem(x) {
    const n = tint(el("button", { className: "item" }, el("span", { className: "dot" }), el("span", { textContent: x.name }), el("small", { textContent: years(x) }), el("span", { className: "sub", textContent: x.role })), x.row === "ruler" ? "councils" : "division");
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

  const outLink = (text, href) => el("a", { textContent: text, target: "_blank", rel: "noopener", href });
  const esv = (ref) => `https://www.esv.org/${encodeURIComponent(ref)}/`;
  const lookUp = (words) => `https://en.wikipedia.org/w/index.php?title=Special:Search&go=Go&search=${encodeURIComponent(words)}`;
  const mapOf = (x) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(x.name)}`;

  // One story on the card: its name, then the events just before and after this one.
  function storyBlock(s, p, k) {
    const at = s.events.indexOf(p), near = s.events.slice(Math.max(0, at - 1), at + 2);
    const name = el("button", { textContent: s.name, title: s.about, onclick: () => openStory(s, p) });
    name.append(el("small", { textContent: `  ${at + 1} of ${s.events.length}` }));
    const box = el("div", { className: "story" }, name, ...near.map(item));
    box.style.setProperty("--c", streamColour(k));
    return box;
  }

  function openCard(...kids) {
    card.replaceChildren(...kids.filter(Boolean));
    card.hidden = false;
    card.scrollTop = 0;
    document.body.classList.add("card-open");
    queueStreams();
  }

  function select(p, opts) {
    current = p;
    if (filter && !filter.events.includes(p)) setFilter(null);
    if (keyOnly && !p.key) setKeyOnly(false);
    const same = sameTime(p), place = model.place[p.place];
    lights.forEach((n, i) => { n.classList.toggle("on", events[i] === p); n.classList.remove("same"); });
    shownStories().forEach((s) => s.events.forEach((q) => { if (q !== p) lights[q.index].classList.add("same"); }));
    personNodes.forEach((n) => n.classList.remove("on"));
    const alive = people.filter((x) => x.start <= p.end && x.end >= Math.floor(p.start));
    const wider = world.filter((w) => w.year >= p.start - 8 && w.year <= p.end + 8);
    openCard(
      el("div", { className: "bar" }, pill("Previous", () => step(-1)), pill("Next", () => step(1)), pill("Close", closeCard, "close")),
      el("p", { className: "when", textContent: dateLabel(p).replace(/^a/, "A") }),
      el("h2", { textContent: p.title }),
      el("p", { className: "ref" }, tint(el("span", { className: "badge", textContent: model.theme[p.theme].name }), p.theme), `${p.key ? ", key event" : ""}. ${place.name}`),
      el("h3", { textContent: "What happened" }),
      el("p", { textContent: p.what }),
      el("h3", { textContent: "Why it matters" }),
      el("p", { textContent: p.why }),
      el("p", { className: "basis", textContent: `Date: ${BASIS[p.basis][0].toLowerCase()}. ${BASIS[p.basis][1]}` }),
      p.bible ? el("p", {}, "Read ", ...p.bible.split("; ").flatMap((b, i) => [i ? " and " : null, outLink(b, esv(b))].filter(Boolean)), " (needs internet)") : null,
      el("p", {}, outLink("Look it up on Wikipedia", lookUp(p.look)), " (needs internet)"),
      el("h3", { textContent: "The place today" }),
      el("p", { textContent: place.today }),
      place.events.length > 1 ? el("p", {}, pill(`All ${place.events.length} events here`, () => showPlace(place))) : null,
      p.stories.length ? el("h3", { textContent: p.stories.length > 1 ? "Part of these stories" : "Part of this story" }) : null,
      ...p.stories.map((s, k) => storyBlock(s, p, filter && filter.kind === "story" ? (filter.id === s.id ? 0 : k + 1) : k)),
      same.length ? el("h3", { textContent: "Around the same time" }) : null,
      same.length ? list(same.map(item), 5) : null,
      alive.length ? el("h3", { textContent: "People of the time" }) : null,
      alive.length ? list(alive.map(personItem), 6) : null,
      wider.length ? el("h3", { textContent: "In the wider world" }) : null,
      ...wider.map((w) => el("p", { textContent: `${year(w.year)}: ${w.title}` }))
    );
    drawRange();
    drawStreams();
    reveal(X(base[p.index]), opts && opts.jump);
    try { history.replaceState(null, "", "#" + p.id); } catch (e) { /* some viewers block this */ }
  }

  // Cards for a person or place light up the events that belong to them.
  function mark(found) {
    current = null;
    const set = new Set(found);
    lights.forEach((n, i) => { n.classList.remove("on"); n.classList.toggle("same", set.has(events[i])); });
    personNodes.forEach((n) => n.classList.remove("on"));
  }
  function showPerson(x) {
    const during = events.filter((p) => p.start >= x.start && p.start < x.end + 1);
    mark(during);
    personNodes[people.indexOf(x)].classList.add("on");
    openCard(
      el("div", { className: "bar" }, pill("Close", closeCard, "close")),
      el("p", { className: "when", textContent: years(x) }),
      el("h2", { textContent: x.name }),
      el("p", { className: "ref", textContent: x.role }),
      x.note ? el("p", { textContent: x.note }) : null,
      el("p", {}, outLink("Look them up on Wikipedia", lookUp(x.name)), " (needs internet)"),
      el("h3", { textContent: "Events in these years" }),
      during.length ? list(during.map(item), 12) : el("p", { textContent: "None on this timeline." })
    );
    drawRange();
    drawStreams();
    reveal(X(baseAt(x.start)) + 40);
  }
  function showPlace(x) {
    mark(x.events);
    openCard(
      el("div", { className: "bar" }, pill("Close", closeCard, "close")),
      el("h2", { textContent: x.name }),
      el("h3", { textContent: "What is there today" }),
      el("p", { textContent: x.today }),
      x.id === "worldwide" ? null : el("p", {}, outLink("See it on a map", mapOf(x)), " (needs internet)"),
      el("h3", { textContent: "What happened here" }),
      ...x.events.map(item)
    );
    drawRange();
    drawStreams();
    reveal(X(base[x.events[0].index]));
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
    const pool = (filter ? filter.events : events).filter((p) => !keyOnly || p.key);
    const at = pool.indexOf(current);
    const next = at < 0 ? pool.length && nearest(pool) : pool[at + d];
    if (next) select(next);
  }
  function nearest(pool) {
    const mid = scroller.scrollLeft + scroller.clientWidth / 2;
    return pool.reduce((a, b) => Math.abs(X(base[b.index]) - mid) < Math.abs(X(base[a.index]) - mid) ? b : a);
  }

  /* ---------- Themes, stories, places, eras, guide ---------- */
  function setFilter(f) {
    filter = f;
    const set = f && new Set(f.events);
    lights.forEach((n, i) => n.classList.toggle("off", !!f && !set.has(events[i])));
    $("filter").hidden = !f;
    if (f) $("filter").firstElementChild.textContent = `Showing: ${f.label}`;
    document.querySelectorAll(".chips button").forEach((b) => b.classList.toggle("on", !!f && f.kind === "theme" && b.dataset.theme === f.id));
    drawStreams();
  }
  $("filter").lastElementChild.onclick = () => { setFilter(null); if (current) select(current); };
  function openStory(s, from) {
    closePanels();
    if (keyOnly) setKeyOnly(false);
    setFilter({ kind: "story", id: s.id, label: s.name, events: s.events });
    select(from || s.events[0]);
  }
  function openTheme(t) {
    closePanels();
    const mine = events.filter((p) => p.theme === t.id);
    setFilter({ kind: "theme", id: t.id, label: t.name, events: mine });
    if (!current || !mine.includes(current)) select(nearest(mine.filter((p) => !keyOnly || p.key)));
  }
  function setKeyOnly(on) {
    keyOnly = on;
    $("toggle-key").setAttribute("aria-pressed", String(on));
    lights.forEach((n, i) => { n.hidden = on && !events[i].key; });
    fitLabels();
    drawStreams();
  }
  $("toggle-key").onclick = () => {
    closePanels();
    setKeyOnly(!keyOnly);
    if (keyOnly && current && !current.key) closeCard();
  };

  $("panel-themes").append(el("h2", { textContent: "Themes" }), el("p", { textContent: "Choose a theme to light up only its events." }),
    el("div", { className: "chips" }, ...themes.map((t) => {
      const n = tint(el("button", { onclick: () => openTheme(t) }, el("span", { className: "dot" }), t.name), t.id);
      n.dataset.theme = t.id;
      return n;
    })));
  $("panel-stories").append(el("h2", { textContent: "Stories" }), el("p", { textContent: "Follow one thread through the centuries. Previous and Next then stay within it." }), ...stories.map(storyItem));
  $("panel-places").append(el("h2", { textContent: "Places" }), el("p", { textContent: "Landmarks of church history, what happened there and what is there now." }),
    ...[...places].sort((a, b) => a.name.localeCompare(b.name)).map(placeItem));

  $("panel-eras").append(el("h2", { textContent: "Eras" }), ...eras.map((e, i) => {
    const n = tint(el("button", { className: "item" }, el("span", { className: "dot" }), el("span", { textContent: e.name }), el("small", { textContent: i === eras.length - 1 ? `AD ${e.start} to today` : years(e) }), el("span", { className: "sub", textContent: e.about })), "councils");
    n.onclick = () => {
      closePanels();
      if (!card.hidden) closeCard();
      if (zoom < FAR) { zoom = 1; layout(); }
      glide(parseFloat(eraNodes[i].style.left) - 4);
    };
    return n;
  }));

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
    byTheme = !byTheme;
    $("toggle-rows").setAttribute("aria-pressed", String(byTheme));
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
    const words = q.toLowerCase().split(/\s+/);
    const has = (text) => words.every((w) => text.toLowerCase().includes(w));
    const nodes = [], seen = new Set();
    const add = (n) => { if (nodes.length < 40) nodes.push(n); };
    const addEvents = (test) => events.forEach((p) => { if (!seen.has(p) && test(p)) { seen.add(p); add(item(p)); } });
    const y = /^(?:ad\s*)?(\d{2,4})$/i.exec(q);
    if (y) {
      const off = (p) => Math.max(0, Math.floor(p.start) - y[1], y[1] - Math.floor(p.end));
      const near = [...events].sort((a, b) => off(a) - off(b) || a.index - b.index).slice(0, 8);
      near.forEach((p) => { seen.add(p); add(item(p)); });
    }
    addEvents((p) => has(p.title));
    people.filter((x) => has(`${x.name} ${x.role}`)).forEach((x) => add(personItem(x)));
    stories.filter((s) => has(s.name)).forEach((s) => add(storyItem(s)));
    places.filter((x) => has(x.name)).forEach((x) => add(placeItem(x)));
    addEvents((p) => has(`${p.title} ${p.what} ${p.why} ${p.look} ${p.bible}`));
    if (!nodes.length) nodes.push(el("p", { textContent: "Nothing found. Try a single word, or a year such as 1517." }));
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
    const p = events.find((q) => q.id === location.hash.slice(1));
    if (p && p !== current) select(p, { jump });
    return !!p;
  }
  addEventListener("hashchange", () => openHash());

  if (innerHeight < 760) showPeople(false);
  placeRows();
  layout();
  if (!openHash(true)) select(model.event.nicaea, { jump: true });
})();
