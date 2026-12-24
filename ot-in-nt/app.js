/* The Old Testament in the New: viewer. No libraries, no network. */
(function () {
  const model = window.OTNTModel.build(window.OTNT), VERSES = window.VERSES;
  const { books, uses, links, threads } = model;
  const $ = (id) => document.getElementById(id);
  const stage = $("stage"), space = $("space"), view = $("view"), sky = $("sky"), ctx = sky.getContext("2d"), labels = $("labels"), tip = $("tip"), card = $("card"), results = $("results"), grid = $("grid");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const css = getComputedStyle(document.documentElement);
  uses.forEach((u) => { u.hex = css.getPropertyValue(`--${u.colour}`).trim(); });

  function el(tag, props, ...kids) {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...kids.filter((k) => k != null));
    return n;
  }
  const tint = (node, colour) => { node.style.setProperty("--c", colour.startsWith("#") ? colour : `var(--${colour})`); return node; };
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

  /* ---------- Lights: one for each distinct starting verse. Streams: one for each pair of passages. ---------- */
  const lights = [], lightAt = new Map(), streams = [];
  function lightFor(ref) {
    const key = `${ref.book.id} ${ref.from}`;
    if (!lightAt.has(key)) { const p = { ref, book: ref.book, links: [] }; lightAt.set(key, p); lights.push(p); }
    const p = lightAt.get(key);
    if (ref.to > p.ref.to) p.ref = ref;
    return p;
  }
  links.forEach((l) => {
    const a = lightFor(l.nt);
    a.links.push(l);
    l.ot.forEach((r) => { const b = lightFor(r); b.links.push(l); streams.push({ link: l, nt: a, ot: b, ref: r }); });
  });
  books.forEach((b) => {
    b.lights = lights.filter((p) => p.book === b).sort((p, q) => p.ref.from - q.ref.from);
    b.links = links.filter((l) => l.nt.book === b || l.ot.some((r) => r.book === b));
  });
  const sides = { ot: books.filter((b) => b.side === "ot"), nt: books.filter((b) => b.side === "nt") };
  books.forEach((b) => { b.short = b.id.replace(/^(\d)(\w\w).*/, "$1 $2"); });

  /* ---------- State ---------- */
  let current = null;      // the open link
  let marked = null;       // links lit by a card about a passage or a pair of books
  let filter = null;       // { kind: "book" | "thread" | "use", item, label, links }
  let quotesOnly = false;
  let hover = null;        // a stream or a light
  const shown = (l) => (!quotesOnly || l.quote) && (!filter || filter.set.has(l));
  // A link may join several passages; a filter lights only the streams that belong to it.
  const lit = (s) => shown(s.link) && (!filter || !filter.owns || filter.owns(s));
  const within = (refs) => (s) => refs.some((r) => model.overlaps(r, s.ref));
  const pool = () => {
    const list = (filter ? filter.links : links).filter((l) => !quotesOnly || l.quote);
    if (!filter || filter.kind !== "book" || filter.item.side !== "ot") return list;
    const first = (l) => l.ot.filter((r) => r.book === filter.item).sort(model.byPlace)[0];
    return [...list].sort((a, b) => model.byPlace(first(a), first(b)) || a.index - b.index);
  };

  /* ---------- Layout. "along" runs with the books, "across" from one Testament to the other.
     Wide screens put the New Testament on top; tall ones put the Old Testament on the left. ---------- */
  let W = 0, H = 0, tall = false, edge = { ot: 0, nt: 0 };
  let zoom = 1;            // stretches the map along the books only, so names keep their size
  const MOST_ZOOM = 16, LEAST_ACROSS = 330;
  const PAD = 10;
  const names = books.map((b) => {
    const n = el("button", { textContent: b.name, className: b.side, title: `${b.name}: ${plural(b.links.length, "link")}` });
    n.onclick = () => openBook(b);
    n.classList.toggle("none", !b.links.length);
    return n;
  });
  const sideNames = [el("span", { className: "side", textContent: "Old Testament" }), el("span", { className: "side", textContent: "New Testament" })];
  labels.append(...sideNames, ...names);

  function targets() {
    const span = length() - PAD * 2 - (tall ? 34 : 0);
    for (const side of ["ot", "nt"]) {
      const list = sides[side], least = tall ? 9 : Math.min(22, span / list.length * 0.72);
      const big = filter && filter.kind === "book" && filter.item.side === side ? filter.item : null;
      const weight = (b) => Math.sqrt(b.lights.length);
      const total = list.reduce((n, b) => n + weight(b), 0);
      const room = span - least * list.length;
      const share = big ? Math.min(0.85, Math.max(0.35, big.lights.length * 0.02)) : 0;
      let at = PAD + (tall ? 34 : 0);
      list.forEach((b) => {
        const size = least + room * ((1 - share) * weight(b) / total + (b === big ? share : 0));
        b.goal = [at, size];
        at += size;
      });
    }
  }
  const length = () => tall ? H : W;
  const scrolled = () => tall ? stage.scrollTop : stage.scrollLeft;
  const scrollAlong = (v) => { if (tall) stage.scrollTop = v; else stage.scrollLeft = v; };
  // b.now is the place on the whole map at zoom 1; b.view is where that falls on the screen now.
  function place() {
    const off = scrolled();
    if (!tall) {
      const high = Math.max(H, LEAST_ACROSS);
      edge = { ot: high - 74 - stage.scrollTop, nt: 84 - stage.scrollTop };
    }
    books.forEach((b) => {
      b.view = [b.now[0] * zoom - off, b.now[1] * zoom];
      const [at, size] = b.view, n = b.lights.length, pad = Math.min(4, size * 0.12);
      b.lights.forEach((p, i) => { p.along = at + pad + (i + 0.5) / n * (size - pad * 2); });
    });
  }
  let moving = 0;
  function relayout(animate) {
    targets();
    cancelAnimationFrame(moving);
    const start = books.map((b) => b.now || b.goal), t0 = performance.now(), span = animate && !calm.matches ? 420 : 0;
    const frame = (t) => {
      const k = span ? Math.min(1, Math.max(0, (t - t0) / span)) : 1, e = 1 - (1 - k) ** 3;
      books.forEach((b, i) => { b.now = [0, 1].map((j) => start[i][j] + (b.goal[j] - start[i][j]) * e); });
      place();
      if (zoom > 1 && filter && filter.kind === "book") centre(filter.item.now[0] + filter.item.now[1] / 2);
      writeLabels(k === 1);
      draw();
      if (k < 1) moving = requestAnimationFrame(frame);
    };
    frame(t0);
  }
  function centre(at) { scrollAlong(at * zoom - length() / 2); place(); }
  function setSpace() {
    const across = tall ? W : Math.max(H, LEAST_ACROSS);
    space.style.width = `${tall ? W : Math.round(W * zoom)}px`;
    space.style.height = `${tall ? Math.round(H * zoom) : across}px`;
    $("zoom-out").disabled = $("zoom-fit").disabled = zoom <= 1;
    $("zoom-in").disabled = zoom >= MOST_ZOOM;
  }
  // Zooms about a point on the screen, so what is under the pointer stays there.
  function setZoom(z, point) {
    z = Math.max(1, Math.min(MOST_ZOOM, z));
    const px = point == null ? length() / 2 : point, at = (scrolled() + px) / zoom;
    if (z === zoom) return;
    zoom = z;
    unhover();
    resize(); // a scroll bar may have come or gone
    scrollAlong(at * zoom - px);
    refreshView();
  }
  function refreshView() { place(); writeLabels(true); draw(); }
  let scrolling = false;
  stage.addEventListener("scroll", () => {
    if (scrolling) return;
    scrolling = true;
    requestAnimationFrame(() => { scrolling = false; unhover(); refreshView(); });
  }, { passive: true });
  // Brings both ends of the open link into view, zooming out only if they are too far apart.
  function reveal(l) {
    if (zoom <= 1) return;
    const ends = streams.filter((s) => s.link === l).flatMap((s) => [s.nt, s.ot]).map((p) => p.along);
    const lo = Math.min(...ends), hi = Math.max(...ends), L = length();
    if (lo >= 20 && hi <= L - 20) return;
    const mid = (lo + hi) / 2 + scrolled(), before = zoom;
    if (hi - lo > L - 60) setZoom(zoom * (L - 60) / (hi - lo));
    scrollAlong(mid / before * zoom - length() / 2);
    refreshView();
  }
  function resize() {
    const middle = W ? (scrolled() + length() / 2) / (length() * zoom) : 0.5;
    const box = stage.getBoundingClientRect();
    tall = box.height > box.width || box.width < 700;
    stage.classList.toggle("tall", tall);
    stage.classList.toggle("zoomed", zoom > 1);
    W = stage.clientWidth; H = stage.clientHeight;
    if (!W || !H) return;
    setSpace();
    W = stage.clientWidth; H = stage.clientHeight; // again, now that any scroll bar shows
    setSpace();
    view.style.width = `${W}px`; view.style.height = `${H}px`;
    scrollAlong(middle * length() * zoom - length() / 2);
    const dpr = Math.min(2, devicePixelRatio || 1);
    sky.width = Math.round(W * dpr); sky.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (tall) edge = { ot: 108, nt: W - 116 };
    relayout(false);
  }

  // Names use two staggered rows on wide screens. They shorten or hide when there is no room.
  let ticks = [];
  function writeLabels(done) {
    const linked = litBooks();
    books.forEach((b) => { // a book that runs off the screen keeps its name over the part in view
      const [at, size] = b.view, a = Math.max(at, 0), z = Math.min(at + size, length());
      b.mid = z > a ? (a + z) / 2 : at + size / 2;
    });
    names.forEach((n, i) => {
      const b = books[i], mid = b.mid, off = mid < 0 || mid > length(), list = sides[b.side], j = list.indexOf(b);
      const on = filter && filter.kind === "book" && filter.item === b;
      n.classList.toggle("on", !!on);
      n.classList.toggle("lit", !!linked && linked.has(b));
      if (tall) {
        n.style.top = `${mid}px`;
        n.style.left = b.side === "ot" ? "" : `${edge.nt + 10}px`;
        n.style.right = b.side === "ot" ? `${W - edge.ot + 10}px` : "";
        n.textContent = b.name;
      } else {
        const below = b.side === "ot", row = j % 2;
        n.style.left = `${mid}px`;
        n.style.right = "";
        n.style.top = `${below ? edge.ot + 24 + row * 21 : edge.nt - 44 - row * 21}px`;
        const next = (k) => list[k] ? list[k].mid : null;
        const l = next(j - 2), r = next(j + 2);
        const room = Math.min(l == null ? mid * 2 : mid - l, r == null ? (W - mid) * 2 : r - mid, zoom > 1 ? 2 * Math.min(mid + 30, W - mid + 30) : 999);
        n.textContent = b.name.length * 6.8 + 8 < room ? b.name : b.short;
        n.hidden = off || (!on && room < 20);
      }
    });
    if (tall) { // drop names that would overlap, keeping the lit and larger books
      for (const side of ["ot", "nt"]) {
        const taken = [], rank = (b) => (filter && filter.item === b ? 1e4 : 0) + (linked && linked.has(b) ? 1e3 : 0) + b.lights.length;
        [...sides[side]].sort((a, b) => rank(b) - rank(a)).forEach((b) => {
          const mid = b.mid, clear = mid >= 0 && mid <= H && taken.every((t) => Math.abs(t - mid) >= 15);
          names[b.index].hidden = !clear;
          if (clear) taken.push(mid);
        });
      }
    }
    const [o, t] = sideNames;
    o.style.cssText = tall ? "left:8px;top:4px" : `left:${PAD}px;top:${edge.ot + 6}px`;
    t.style.cssText = tall ? "right:8px;top:4px" : `left:${PAD}px;top:${edge.nt - 24}px`;
    ticks.forEach((n) => n.remove());
    ticks = [];
    if (!done) return;
    const open = filter && filter.kind === "book" ? filter.item : null, lastOn = { ot: -99, nt: -99 };
    books.forEach((b) => { // chapter numbers, and verses once there is room, for the open book or when zoomed in
      if ((b !== open && zoom <= 1) || b.view[0] > length() || b.view[0] + b.view[1] < 0) return;
      const apart = b.view[1] / Math.max(1, b.lights.length), verses = apart >= (tall ? 17 : 46);
      let chapter = 0;
      b.lights.forEach((p) => {
        const c = Math.floor(p.ref.from / 1000);
        if (!verses && (c === chapter || b.chapters === 1)) return;
        if (p.along - lastOn[b.side] < (tall ? 15 : verses ? 44 : 22) || p.along < 6 || p.along > length() - 6) return;
        const n = el("span", { textContent: !verses ? c : b.chapters === 1 ? p.ref.from % 1000 : `${c}:${p.ref.from % 1000}` });
        const off = b.side === "ot" ? 14 : -14;
        if (tall) { n.style.top = `${p.along}px`; n.style.left = `${edge[b.side] + off * (verses ? 1.7 : 1)}px`; }
        else { n.style.left = `${p.along}px`; n.style.top = `${edge[b.side] + off}px`; }
        ticks.push(n); lastOn[b.side] = p.along; chapter = c;
      });
    });
    if (!tall) sideNames.forEach((n, k) => { if (zoom > 1 || (open && open.side === (k ? "nt" : "ot"))) n.style.display = "none"; });
    labels.append(...ticks);
  }
  function litBooks() {
    const some = current ? [current] : marked || (filter ? filter.links : null);
    if (!some) return null;
    return new Set(some.flatMap((l) => [l.nt.book, ...l.ot.map((r) => r.book)]));
  }

  /* ---------- Drawing ---------- */
  const xy = (along, across) => tall ? [across, along] : [along, across];
  function trace(s, lean) {
    const a = edge.nt, b = edge.ot, mid = (a + b) / 2;
    ctx.moveTo(...xy(s.nt.along, a));
    ctx.bezierCurveTo(...xy(s.nt.along + lean, mid), ...xy(s.ot.along + lean, mid), ...xy(s.ot.along, b));
  }
  function stroke(s, alpha, width, lean) {
    ctx.strokeStyle = s.link.use.hex;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = width;
    ctx.beginPath();
    trace(s, lean || 0);
    ctx.stroke();
  }
  // A lit stream is a small bundle of threads that part in the middle.
  function bundle(s, strength) {
    const fan = Math.min(26, (tall ? H : W) * 0.02);
    for (let k = -4; k <= 4; k++) stroke(s, strength * (0.75 - Math.abs(k) * 0.12), k ? 0.8 : 1.8, k / 4 * fan);
  }
  let queued = false;
  function queue() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; draw(); });
  }
  function draw() {
    if (!W || !H) return;
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter";
    const strong = current ? (s) => s.link === current : marked ? (s) => marked.includes(s.link) : null;
    const few = filter ? filter.links.length : links.length;
    const crowd = Math.max(0.35, Math.min(1, length() / 1200)); // fewer streams, or more room, let each be brighter
    const rest = few > 200 ? crowd : few > 60 ? 1.6 * crowd : 2.4;
    const inView = (p) => p.along > -10 && p.along < length() + 10;
    streams.forEach((s) => {
      const on = lit(s);
      if (strong && strong(s)) return;
      if (!on) { if (!quotesOnly || s.link.quote) stroke(s, 0.035, 0.6); return; }
      const base = (s.link.quote ? 0.3 : 0.17) * rest * (strong ? 0.32 : 1) * (inView(s.nt) || inView(s.ot) ? 1 : 0.15); // passing through
      stroke(s, Math.min(0.85, base), s.link.quote ? 1.1 : 0.8);
    });
    const mine = strong ? streams.filter(strong) : [], ends = new Set(mine.flatMap((s) => [s.nt, s.ot]));
    if (strong) {
      mine.forEach((s) => mine.length < 9 ? bundle(s, 1) : stroke(s, 0.85, 1.5));
    }
    if (hover) (hover.link ? [hover] : streams.filter((s) => (s.nt === hover || s.ot === hover) && lit(s))).forEach((s) => stroke(s, 1, 2.4));
    ctx.globalCompositeOperation = "source-over";

    for (const side of ["ot", "nt"]) sides[side].forEach((b) => { // the ground each book stands on
      const [at, size] = b.view, gap = Math.min(1.5, size * 0.1);
      ctx.globalAlpha = b.links.length ? 0.9 : 0.35;
      ctx.fillStyle = filter && filter.item === b ? "#f4d58d" : "#3a4666";
      const [x, y] = xy(at + gap, edge[side] - 1);
      if (tall) ctx.fillRect(x, y, 2, size - gap * 2); else ctx.fillRect(x, y, size - gap * 2, 2);
    });
    const alight = new Set(streams.filter(lit).flatMap((s) => [s.nt, s.ot]));
    lights.forEach((p) => {
      const mine = alight.has(p) ? p.links.filter(shown) : [], on = ends.has(p);
      if ((!mine.length && !on) || p.along < -20 || p.along > length() + 20) return;
      const [x, y] = xy(p.along, edge[p.book.side]), r = 1.1 + Math.sqrt(mine.length) * 0.75 + (on || hover === p ? 2.4 : 0);
      ctx.fillStyle = on || hover === p ? "#fffaf0" : p.book.side === "ot" ? "#f4d58d" : "#cfe0ff";
      if (on || mine.length > 3) { ctx.globalAlpha = 0.22; ctx.beginPath(); ctx.arc(x, y, r * 2.4, 0, 7); ctx.fill(); }
      ctx.globalAlpha = strong && !on ? 0.4 : 0.95;
      ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  /* ---------- Finding what is under the pointer ---------- */
  function under(e, reach) {
    const box = sky.getBoundingClientRect(), px = e.clientX - box.left, py = e.clientY - box.top;
    const along = tall ? py : px, across = tall ? px : py;
    let best = null, far = reach;
    for (const side of ["ot", "nt"]) {
      if (Math.abs(across - edge[side]) > 20) continue;
      lights.forEach((p) => {
        if (p.book.side !== side || !p.links.some(shown)) return;
        const d = Math.abs(p.along - along);
        if (d < far) { far = d; best = p; }
      });
      return best;
    }
    const k = (across - edge.nt) / (edge.ot - edge.nt);
    if (k <= 0 || k >= 1) return null;
    let lo = 0, hi = 1; // solve the curve for the pointer's place between the two sides
    for (let i = 0; i < 20; i++) {
      const t = (lo + hi) / 2;
      if (1.5 * (1 - t) ** 2 * t + 1.5 * (1 - t) * t * t + t ** 3 < k) lo = t; else hi = t;
    }
    const a = (1 - lo) ** 3 + 3 * (1 - lo) ** 2 * lo;
    streams.forEach((s) => {
      if (!lit(s)) return;
      const d = Math.abs(s.nt.along * a + s.ot.along * (1 - a) - along);
      if (d < far) { far = d; best = s; }
    });
    return best;
  }
  const arrow = (l) => `${l.nt.label} uses ${l.ot.map((r) => r.label).join(", ")}`;
  sky.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch" || dragged) return;
    const h = under(e, 8);
    if (h !== hover) {
      hover = h;
      tip.hidden = !h;
      if (h) tip.replaceChildren(...(h.link ? [h.link.title, el("small", { textContent: arrow(h.link) })] : [h.ref.label, el("small", { textContent: h.links.length === 1 ? h.links[0].title : plural(h.links.length, "link") })]));
      queue();
    }
    if (h) {
      const box = stage.getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top;
      tip.style.left = `${Math.max(4, Math.min(W - tip.offsetWidth - 4, x + 14))}px`;
      tip.style.top = `${y + 18 + tip.offsetHeight > H ? y - tip.offsetHeight - 12 : y + 18}px`;
    }
  });
  function unhover() { if (hover) { hover = null; tip.hidden = true; queue(); } }
  sky.addEventListener("pointerleave", unhover);
  sky.addEventListener("click", (e) => {
    const h = under(e, 22);
    unhover();
    if (!h) return;
    if (h.link) select(h.link); else openLight(h);
  });

  /* ---------- Cards ---------- */
  const pill = (text, fn, extra) => Object.assign(el("button", { className: `pill ${extra || ""}`, textContent: text }), { onclick: fn });
  const esv = (ref) => el("a", { textContent: "Read in the ESV", target: "_blank", rel: "noopener", href: `https://www.esv.org/${encodeURIComponent(ref.label.replace("–", "-"))}/` });
  function item(l) {
    const n = tint(el("button", { className: "item" }, el("span", { className: "dot" }), el("span", { textContent: l.title }), el("small", { textContent: l.quote ? "quoted" : "" }),
      el("span", { className: "sub", textContent: `${l.nt.label} uses ${l.ot.map((r) => r.label).join(", ")}` })), l.use.colour);
    n.onclick = () => { closePanels(); select(l); };
    n.classList.toggle("on", l === current);
    return n;
  }
  function list(nodes, limit) {
    const box = el("div", {}, ...nodes.slice(0, limit));
    if (nodes.length > limit) {
      const more = pill(`Show all ${nodes.length}`, () => more.replaceWith(...nodes.slice(limit)));
      box.append(more);
    }
    return box;
  }
  // Each button is a name, a bar and a number.
  function bars(rows) {
    const top = Math.max(...rows.map((r) => r[1]));
    return el("div", { className: "bars" }, ...rows.map(([name, n, go]) => {
      const bar = el("i");
      bar.style.width = `${n / top * 100}%`;
      return el("button", { onclick: go }, el("span", { textContent: name }), bar, el("small", { textContent: n }));
    }));
  }

  const COMMON = new Set("about above after again against also among because been before being came come does down each even from give given going have here into itself like made make many more most much must neither only other over said same says shall should since some such than that their them then there these they this those though through thus upon very went were what when where which while will with would your yours himself".split(" "));
  const stem = (w) => w.toLowerCase().replace(/[’'].*$/, "").replace(/(ing|ed|es|s|eth)$/, "").slice(0, 7);
  const matters = (w) => w.length > 3 && !COMMON.has(w.toLowerCase());
  function versesOf(ref) {
    const out = [];
    for (let c = Math.floor(ref.from / 1000); c <= Math.floor(ref.to / 1000); c++) {
      for (let v = c * 1000 === ref.from - ref.from % 1000 ? ref.from % 1000 : 1; v < 180 && c * 1000 + v <= ref.to; v++) {
        const text = VERSES[`${ref.book.id} ${c}:${v}`];
        if (text) out.push([c * 1000 + v, text]);
      }
    }
    return out;
  }
  const wordsOf = (refs) => new Set(refs.flatMap((r) => versesOf(r).flatMap(([, t]) => t.match(/[A-Za-z’']+/g).filter(matters).map(stem))));
  function passage(ref, shared) {
    const verses = versesOf(ref), quote = el("blockquote"), MOST = 5;
    const add = (some) => some.forEach(([at, text]) => {
      if (ref.from !== ref.to) quote.append(el("sup", { textContent: at % 1000 }));
      text.split(/([A-Za-z’']+)/).forEach((w) => quote.append(shared && matters(w) && shared.has(stem(w)) ? el("mark", { textContent: w }) : w));
      quote.append(" ");
    });
    add(verses.slice(0, MOST));
    const line = el("p", { className: "fine" });
    if (verses.length > MOST) {
      const more = pill("Show more", () => { add(verses.slice(MOST)); more.remove(); });
      line.append(more, " ");
    }
    line.append(esv(ref), " (needs internet)");
    return [el("h3", { textContent: ref.label }), quote, line];
  }

  function openCard(...kids) {
    card.replaceChildren(...kids.flat(2).filter(Boolean));
    const fresh = card.hidden;
    card.hidden = false;
    card.scrollTop = 0;
    document.body.classList.add("card-open");
    if (fresh) resize();
  }
  const setHash = (h) => { try { history.replaceState(null, "", "#" + h); } catch (e) { /* some viewers block this */ } };
  function refresh() { writeLabels(true); draw(); markGrid(); }

  function select(l) {
    if (filter && !filter.set.has(l)) setFilter(null);
    if (quotesOnly && !l.quote) setQuotes(false);
    current = l; marked = null;
    const settings = [...new Set(l.ot.map(model.settingOf).filter(Boolean))];
    const others = links.filter((x) => x !== l && x.ot.some((r) => l.ot.some((q) => model.overlaps(r, q))));
    const ntWords = wordsOf([l.nt]), otWords = wordsOf(l.ot);
    openCard(
      el("div", { className: "bar" }, pill("Previous", () => step(-1)), pill("Next", () => step(1)), pill("Close", closeCard, "close")),
      el("h2", { textContent: l.title }),
      el("p", { className: "ref" }, tint(el("span", { className: "badge", textContent: l.use.name }), l.use.colour), l.quote ? ", quotation" : ", allusion"),
      el("p", { textContent: l.note }),
      passage(l.nt, otWords),
      l.ot.map((r) => passage(r, ntWords)),
      l.wording ? [el("h3", { textContent: "About the wording" }), el("p", { textContent: l.wording })] : null,
      settings.length ? el("h3", { textContent: "In its first setting" }) : null,
      settings.map((s) => el("p", { textContent: settings.length > 1 ? `${s.ref.label}. ${s.note}` : s.note })),
      others.length ? [el("h3", { textContent: "The same passage elsewhere" }), list(others.map(item), 6)] : null,
      l.threads.length ? [el("h3", { textContent: l.threads.length > 1 ? "Part of these threads" : "Part of this thread" }), el("div", {}, ...l.threads.map((t) => pill(t.name, () => openThread(t, l), "thread")))] : null
    );
    refresh();
    reveal(l);
    setHash(l.key);
  }

  function openLight(p) {
    const mine = p.links.filter(shown);
    if (mine.length === 1) return select(mine[0]);
    current = null; marked = mine;
    const setting = p.book.side === "ot" && model.settingOf(p.ref);
    openCard(
      el("div", { className: "bar" }, pill("Close", closeCard, "close")),
      el("p", { className: "when", textContent: p.book.side === "ot" ? `Used in ${mine.length} places` : `Draws on ${mine.length} passages` }),
      passage(p.ref),
      setting ? [el("h3", { textContent: "In its first setting" }), el("p", { textContent: setting.note })] : null,
      el("h3", { textContent: p.book.side === "ot" ? "Where it is used" : "What it uses" }),
      mine.map(item)
    );
    refresh();
  }

  function pairs(b) { // the books that b is linked with, and how often
    const count = new Map();
    b.links.forEach((l) => (b.side === "nt" ? new Set(l.ot.map((r) => r.book)) : [l.nt.book]).forEach((x) => count.set(x, (count.get(x) || 0) + 1)));
    return [...count].sort((x, y) => y[1] - x[1] || x[0].index - y[0].index);
  }
  function openBook(b) {
    closePanels();
    if (filter && filter.item === b) { closeCard(); setFilter(null); return; }
    current = null; marked = null;
    if (!grid.hidden) showGrid(false);
    setFilter({ kind: "book", item: b, label: b.name, links: b.links, owns: (s) => s.nt.book === b || s.ot.book === b });
    const mine = pool(), q = b.links.filter((l) => l.quote).length, rows = pairs(b);
    openCard(
      el("div", { className: "bar" }, mine.length ? pill("Step through", () => select(mine[0])) : null, pill("Close", () => { closeCard(); setFilter(null); }, "close")),
      el("h2", { textContent: b.name }),
      b.links.length ? el("p", { className: "ref", textContent: `${plural(q, "quotation")} and ${plural(b.links.length - q, "allusion")} on this map` })
        : el("p", { textContent: `No clear link is listed for ${b.name}.` }),
      rows.length ? [el("h3", { textContent: b.side === "ot" ? "Used most by" : "Draws most on" }), bars(rows.slice(0, 8).map(([x, n]) => [x.name, n, () => showPair(b, x)])),
        el("h3", { textContent: "All the links" }), list(mine.map(item), 12)] : null
    );
    refresh();
    setHash("book-" + b.id.toLowerCase());
  }
  function showPair(a, b) {
    const [ot, nt] = a.side === "ot" ? [a, b] : [b, a];
    const mine = links.filter((l) => l.nt.book === nt && l.ot.some((r) => r.book === ot) && (!quotesOnly || l.quote));
    if (filter && !mine.every((l) => filter.set.has(l))) setFilter(null);
    current = null; marked = mine;
    openCard(
      el("div", { className: "bar" }, pill("Close", closeCard, "close")),
      el("h2", { textContent: `${ot.name} in ${nt.name}` }),
      el("p", { className: "ref", textContent: plural(mine.length, "link") }),
      mine.map(item)
    );
    refresh();
    markGrid(ot, nt);
  }
  function openThread(t, from) {
    closePanels();
    if (!grid.hidden) showGrid(false);
    current = null; marked = null;
    setFilter({ kind: "thread", item: t, label: t.name, links: t.links, owns: within(t.passages) });
    if (from) return select(from);
    openCard(
      el("div", { className: "bar" }, pill("Step through", () => select(pool()[0])), pill("Close", closeCard, "close")),
      el("h2", { textContent: t.name }),
      el("p", { textContent: t.about }),
      el("p", { className: "ref", textContent: `${plural(t.links.length, "link")}, from ${t.passages.map((p) => p.label).join(", ")}` }),
      pool().map(item)
    );
    refresh();
    setHash("thread-" + t.id);
  }

  function closeCard() {
    card.hidden = true; current = null; marked = null;
    document.body.classList.remove("card-open");
    resize();
    markGrid();
    setHash("");
  }
  function step(d) {
    const list = pool(), at = list.indexOf(current), next = at < 0 ? list[0] : list[at + d];
    if (next) select(next);
  }

  /* ---------- Filters ---------- */
  function setFilter(f) {
    if (f) f.set = new Set(f.links);
    const moved = [filter, f].some((x) => x && x.kind === "book");
    filter = f;
    $("filter").hidden = !f || !grid.hidden;
    if (f) $("filter").firstElementChild.textContent = `Showing: ${f.label}`;
    document.querySelectorAll(".chips button").forEach((b) => b.classList.toggle("on", !!f && f.kind === "use" && b.dataset.use === f.item.code));
    if (moved) relayout(true); else { writeLabels(true); draw(); }
  }
  $("filter").lastElementChild.onclick = () => { const keep = current; setFilter(null); if (keep) select(keep); else closeCard(); };
  function openUse(u) {
    closePanels();
    if (!grid.hidden) showGrid(false);
    if (!card.hidden) closeCard();
    setFilter({ kind: "use", item: u, label: u.name, links: links.filter((l) => l.use === u) });
  }
  function setQuotes(on) {
    quotesOnly = on;
    $("toggle-quotes").setAttribute("aria-pressed", String(on));
    fillGrid();
    draw();
  }
  $("toggle-quotes").onclick = () => {
    closePanels();
    if (!quotesOnly && current && !current.quote) closeCard();
    setQuotes(!quotesOnly);
  };

  /* ---------- Grid ---------- */
  let cells = [];
  function fillGrid() {
    const rows = sides.ot.filter((b) => b.links.length), cols = sides.nt.filter((b) => b.links.length);
    const count = {};
    links.filter((l) => !quotesOnly || l.quote).forEach((l) => new Set(l.ot.map((r) => r.book)).forEach((o) => { const k = `${o.id} ${l.nt.book.id}`; count[k] = (count[k] || 0) + 1; }));
    const top = Math.max(...Object.values(count));
    const head = (b, text) => el("th", {}, el("button", { textContent: text, title: `Open ${b.name}`, onclick: () => openBook(b) }));
    cells = [];
    grid.replaceChildren(el("table", {},
      el("thead", {}, el("tr", {}, el("th"), ...cols.map((b) => head(b, b.name)))),
      el("tbody", {}, ...rows.map((o) => el("tr", {}, head(o, o.name), ...cols.map((n) => {
        const c = count[`${o.id} ${n.id}`], td = el("td");
        if (!c) return td;
        const a = 0.12 + 0.88 * Math.sqrt(c / top), b = el("button", { textContent: c, title: `${o.name} in ${n.name}: ${c}`, onclick: () => showPair(o, n) });
        b.style.setProperty("--a", a);
        b.classList.toggle("strong", a > 0.5);
        cells.push([b, o, n]);
        td.append(b);
        return td;
      }))))));
  }
  function markGrid(o, n) { cells.forEach(([b, x, y]) => b.classList.toggle("on", x === o && y === n)); }
  function showGrid(on) {
    grid.hidden = !on;
    $("zoom").hidden = on;
    stage.style.visibility = on ? "hidden" : "";
    $("toggle-grid").setAttribute("aria-pressed", String(on));
    $("filter").hidden = on || !filter;
  }
  $("toggle-grid").onclick = () => {
    closePanels();
    const on = grid.hidden;
    if (on) { if (!card.hidden) closeCard(); if (filter) setFilter(null); }
    showGrid(on);
  };

  /* ---------- Panels ---------- */
  $("panel-uses").append(el("h2", { textContent: "Uses" }), el("p", { textContent: "Choose one to light up only its streams." }),
    ...uses.map((u) => {
      const n = tint(el("button", { className: "item" }, el("span", { className: "dot" }), el("span", { textContent: u.name }), el("small", { textContent: links.filter((l) => l.use === u).length }), el("span", { className: "sub", textContent: u.about })), u.colour);
      n.onclick = () => openUse(u);
      return n;
    }));
  function threadItem(t) {
    const n = tint(el("button", { className: "item" }, el("span", { className: "dot" }), el("span", { textContent: t.name }), el("small", { textContent: plural(t.links.length, "link") }), el("span", { className: "sub", textContent: t.about })), "promise");
    n.onclick = () => openThread(t);
    return n;
  }
  $("panel-threads").append(el("h2", { textContent: "Threads" }), el("p", { textContent: "Follow one passage or theme through the New Testament." }), ...threads.map(threadItem));

  const chapters = new Map();
  links.forEach((l) => {
    const mine = new Set(l.ot.flatMap((r) => { const out = []; for (let c = Math.floor(r.from / 1000); c <= Math.floor(r.to / 1000); c++) out.push(`${r.book.index}:${c}`); return out; }));
    mine.forEach((k) => chapters.set(k, [...(chapters.get(k) || []), l]));
  });
  function openChapter(name, ref, mine) {
    closePanels();
    if (!grid.hidden) showGrid(false);
    setFilter({ kind: "chapter", item: null, label: name, links: mine, owns: within([ref]) });
    current = null; marked = null;
    openCard(el("div", { className: "bar" }, pill("Step through", () => select(pool()[0])), pill("Close", closeCard, "close")), el("h2", { textContent: name }), el("p", { className: "ref", textContent: plural(mine.length, "link") }), mine.map(item));
    refresh();
  }
  const ranked = [...chapters].sort((a, b) => b[1].length - a[1].length).slice(0, 20).map(([k, mine]) => {
    const [i, c] = k.split(":"), name = `${books[i].id === "Ps" ? "Psalm" : books[i].name} ${c}`;
    const ref = { book: books[i], from: c * 1000, to: c * 1000 + 999 };
    return [name, mine.length, () => openChapter(name, ref, mine)];
  });
  $("panel-most").append(el("h2", { textContent: "Most used" }), el("p", { textContent: "The Old Testament chapters with the most links on this map, counting quotations and allusions." }), bars(ranked));

  const bookChips = (side) => el("div", { className: "chips" }, ...sides[side].filter((b) => b.links.length).map((b) => el("button", { textContent: b.name, onclick: () => { if (!(filter && filter.item === b)) openBook(b); else closePanels(); } })));
  $("panel-books").append(el("h2", { textContent: "Books" }), el("h3", { textContent: "Old Testament" }), bookChips("ot"), el("h3", { textContent: "New Testament" }), bookChips("nt"));
  $("use-list").append(...uses.flatMap((u) => { const d = el("dt", { textContent: u.name }); d.style.color = u.hex; return [d, el("dd", { textContent: u.about })]; }));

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

  /* ---------- Search ---------- */
  const input = $("search");
  const squash = (s) => s.toLowerCase().replace(/\s+/g, "");
  function findBook(text) {
    const q = squash(text).replace(/^psalm$/, "psalms");
    return q && (books.find((b) => [b.name, b.id, b.short].some((n) => squash(n) === q)) || books.find((b) => q.length > 1 && squash(b.name).startsWith(q)));
  }
  function search() {
    const q = input.value.trim();
    results.replaceChildren();
    results.hidden = !q;
    if (!q) return;
    const nodes = [], seen = new Set();
    const add = (n) => { if (nodes.length < 40) nodes.push(n); };
    const addLinks = (test) => links.forEach((l) => { if (!seen.has(l) && test(l)) { seen.add(l); add(item(l)); } });
    const m = /^((?:[123]\s*)?[a-z][a-z ]*?)\s*(?:(\d+)(?:\s*[:.]\s*(\d+))?.*)?$/i.exec(q), book = m && findBook(m[1]);
    if (book) {
      if (!m[2]) add(Object.assign(tint(el("button", { className: "item" }, el("span", { className: "dot" }), el("span", { textContent: book.name }), el("small", { textContent: plural(book.links.length, "link") })), "promise"), { onclick: () => openBook(book) }));
      else {
        const c = +m[2] * 1000, ref = book.chapters === 1 && !m[3] ? { book, from: 1000 + +m[2], to: 1000 + +m[2] } : { book, from: c + +(m[3] || 0), to: c + +(m[3] || 999) };
        addLinks((l) => [l.nt, ...l.ot].some((r) => model.overlaps(r, ref)));
        if (!nodes.length) nodes.push(el("p", { textContent: "No link is listed for that passage." }));
      }
    }
    if (!book || !m[2]) {
      const plain = (t) => t.toLowerCase().replace(/[’‘]/g, "'"), words = plain(q).split(/\s+/), has = (text) => words.every((w) => plain(text).includes(w));
      threads.filter((t) => has(`${t.name} ${t.about}`)).forEach((t) => add(threadItem(t)));
      addLinks((l) => has(l.title));
      addLinks((l) => has(l.note));
      if (q.length > 2) addLinks((l) => [l.nt, ...l.ot].some((r) => versesOf(r).some(([, t]) => has(t))));
      if (!nodes.length) nodes.push(el("p", { textContent: "Nothing found. Try a single word, or a passage such as Isaiah 53." }));
    }
    results.append(...nodes.map((n) => el("li", {}, n)));
    const first = results.querySelector(".item");
    if (first) first.classList.add("on");
  }
  input.oninput = search;
  input.onfocus = () => { closePanels(); search(); };
  input.onkeydown = (e) => {
    if (e.key !== "Enter") return;
    const first = results.querySelector(".item");
    if (first) { first.click(); closePanels(); input.blur(); }
  };

  document.addEventListener("pointerdown", (e) => { if (!e.target.closest(".panel, header")) closePanels(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const open = tabs.some((b) => !$("panel-" + b.dataset.panel).hidden) || !results.hidden;
      if (open) closePanels(); else if (!card.hidden) closeCard(); else if (filter) setFilter(null);
      input.blur();
      return;
    }
    if (e.target === input || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "/") { e.preventDefault(); input.focus(); input.select(); }
    else if (grid.hidden && (e.key === "+" || e.key === "=")) setZoom(zoom * 1.6);
    else if (grid.hidden && e.key === "-") setZoom(zoom / 1.6);
    else if (grid.hidden && e.key === "ArrowRight") { e.preventDefault(); step(1); }
    else if (grid.hidden && e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  });
  addEventListener("resize", resize);

  /* ---------- Zooming and moving ---------- */
  const alongOf = (x, y) => { const box = stage.getBoundingClientRect(); return tall ? y - box.top : x - box.left; };
  $("zoom-in").onclick = () => setZoom(zoom * 1.6);
  $("zoom-out").onclick = () => setZoom(zoom / 1.6);
  $("zoom-fit").onclick = () => setZoom(1);
  stage.addEventListener("wheel", (e) => {
    const unit = e.deltaMode === 1 ? 30 : 1;
    if (e.ctrlKey || e.metaKey) { // a pinch on a trackpad arrives as this too
      e.preventDefault();
      setZoom(zoom * Math.exp(-Math.max(-60, Math.min(60, e.deltaY * unit)) * 0.006), alongOf(e.clientX, e.clientY));
    } else if (zoom > 1 && !tall && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      stage.scrollLeft += e.deltaY * unit;
    }
  }, { passive: false });

  let drag = null, dragged = false;
  sky.addEventListener("pointerdown", (e) => {
    dragged = false;
    if (e.pointerType === "mouse" && e.button === 0 && zoom > 1) drag = { x: e.clientX, y: e.clientY, left: stage.scrollLeft, top: stage.scrollTop };
  });
  addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.hypot(dx, dy) > 4) { dragged = true; stage.classList.add("dragging"); }
    if (dragged) { stage.scrollLeft = drag.left - dx; stage.scrollTop = drag.top - dy; }
  });
  addEventListener("pointerup", () => { drag = null; stage.classList.remove("dragging"); });
  sky.addEventListener("click", (e) => { if (dragged) e.stopImmediatePropagation(); dragged = false; }, true);

  let pinch = null;
  const spread = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  stage.addEventListener("touchstart", (e) => { if (e.touches.length === 2) pinch = { d: spread(e.touches), zoom }; }, { passive: true });
  stage.addEventListener("touchmove", (e) => {
    if (!pinch || e.touches.length !== 2) return;
    e.preventDefault();
    const [a, b] = e.touches;
    setZoom(pinch.zoom * spread(e.touches) / pinch.d, alongOf((a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2));
  }, { passive: false });
  stage.addEventListener("touchend", (e) => { if (e.touches.length < 2) pinch = null; });

  function openHash() {
    const h = location.hash.slice(1);
    const l = links.find((x) => x.key === h), t = threads.find((x) => "thread-" + x.id === h), b = books.find((x) => "book-" + x.id.toLowerCase() === h);
    if (l && l !== current) select(l);
    else if (t) openThread(t);
    else if (b && !(filter && filter.item === b)) openBook(b);
  }
  addEventListener("hashchange", openHash);
  fillGrid();
  resize();
  openHash();
})();
