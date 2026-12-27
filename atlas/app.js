/* Bible Atlas: viewer. No libraries, no network. */
(function () {
  const model = window.AtlasModel.build(window.PLACES, window.ATLAS), { books, places, place, sorted, journeys, eras, distance } = model;
  const LINES = window.LINES;
  const VERSES = new Map(window.VERSES.split("\n").map((l) => { const i = l.indexOf("|"); return [l.slice(0, i), l.slice(i + 1)]; }));
  const $ = (id) => document.getElementById(id);
  const main = document.querySelector("main"), map = $("map"), ctx = map.getContext("2d"), card = $("card"), results = $("results");
  const calm = matchMedia("(prefers-reduced-motion: reduce)"), narrow = matchMedia("(max-width: 760px)");
  const KIND = { town: "Town", land: "Region", water: "Water", hill: "Hill or mountain", valley: "Valley", camp: "Camp", island: "Island", site: "Site" };
  const GRADE = ["Well established", "Likely", "Uncertain"];
  // Colours for lands, by number in data.js: on the dark map, then on the light one.
  const TINT = [["#fff", "#000"], ["#7fd6a4", "#1e8a57"], ["#f4c95d", "#b07a00"], ["#e58a6a", "#c2502a"], ["#b79af0", "#6b48c0"], ["#6fb4f2", "#1f6fb8"], ["#f08cb4", "#b83370"], ["#9fd8d8", "#1b8080"], ["#d3a77a", "#8a5a2b"]];

  function el(tag, props, ...kids) {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...kids.filter((k) => k != null && k !== ""));
    return n;
  }
  const button = (text, onclick, className) => el("button", { textContent: text, onclick, className: className || "" });
  const plural = (n, word) => `${n.toLocaleString("en-GB")} ${word}${n === 1 ? "" : "s"}`;
  const esv = (label) => el("a", { textContent: "Read in the ESV", target: "_blank", rel: "noopener", href: `https://www.esv.org/${encodeURIComponent(label)}/` });

  /* ---------- Map coordinates. X is degrees east of 35.2; Y is the same unit going south, on a Mercator map. ---------- */
  const R = Math.PI / 180, X0 = 35.2;
  const my = (lat) => Math.asinh(Math.tan(lat * R)) / R, Y0 = my(31.8);
  const xy = ([lon, lat]) => [lon - X0, Y0 - my(lat)];
  const lonLat = (x, y) => [x + X0, Math.atan(Math.sinh((Y0 - y) * R)) / R];
  places.forEach((p) => { p.p = xy(p.at); p.lp = p.spot ? xy(p.spot) : p.p; });
  // left, top, right, bottom, in degrees of longitude and Mercator degrees
  const SHEETS = [["world", -8.009033, 54.118652, 56.99707, 11.57959], ["mid", 32.24762, 37.10083, 37.548523, 30.267334], ["land", 33.949127, 36.131287, 36.849518, 31.530762]].map(([name, l, t, r, b]) => {
    const s = { name, x: l - X0, y: Y0 - t, w: r - l, h: t - b };
    for (const kind of ["relief", "land"]) {
      s[kind] = new Image();
      s[kind].onload = () => queue();
      s[kind].src = `${kind}-${name}.webp`;
    }
    return s;
  });
  const EDGE = SHEETS[0];

  // Lines become paths once, and the canvas scales them.
  function flatPath(path, flat, close) {
    for (let i = 0; i < flat.length; i += 2) {
      const [x, y] = xy([flat[i] / 1000, flat[i + 1] / 1000]);
      if (i) path.lineTo(x, y); else path.moveTo(x, y);
    }
    if (close) path.closePath();
  }
  const pathOf = (list, close) => { const p = new Path2D(); list.forEach((f) => flatPath(p, f, close)); return p; };
  const rivers = [0, 1, 2].map((size) => pathOf(LINES.rivers.filter((r) => r[0] === size).map((r) => r[1])));
  const roads = pathOf(LINES.roads), lanes = pathOf(LINES.lanes);
  eras.forEach((e) => e.realms.forEach((r) => {
    if (r.shape) { r.path = pathOf(LINES.shapes[r.shape], true); r.box = LINES.shapes[r.shape].flatMap((f) => f.reduce((a, _, i) => i % 2 ? a : [...a, xy([f[i] / 1000, f[i + 1] / 1000])], [])); return; }
    const pts = r.points.map(xy), p = new Path2D(), n = pts.length, toward = (a, b) => [a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25];
    r.box = pts;
    if (e.view === "land") pts.forEach((q, i) => i ? p.lineTo(...q) : p.moveTo(...q));
    else pts.forEach((q, i) => { // corners slightly rounded
      const a = toward(q, pts[(i + n - 1) % n]), b = toward(q, pts[(i + 1) % n]);
      if (i) p.lineTo(...a); else p.moveTo(...a);
      p.quadraticCurveTo(...q, ...b);
    });
    p.closePath();
    r.path = p;
  }));

  /* ---------- State ---------- */
  const view = { x: 0, y: 0, s: 150 }; // centre, and pixels for one degree
  let W = 0, H = 0, dpr = 1;
  let filter = null;      // { label, set: Map of place to count, era, journey, back }
  let current = null;     // the open place
  let stop = null;        // the open stop of a journey
  let light = false, showRoads = false, ruler = null, hover = null, printing = false;
  let drawn = 1;          // how much of the journey line is drawn
  let shownLabels = [];   // boxes that can be tapped

  /* ---------- Moving about ---------- */
  const least = () => Math.max(W / EDGE.w, H / EDGE.h), MOST = 6000;
  function clamp(v) {
    v.s = Math.min(MOST, Math.max(least(), v.s));
    const hw = W / 2 / v.s, hh = H / 2 / v.s;
    v.x = Math.min(EDGE.x + EDGE.w - hw, Math.max(EDGE.x + hw, v.x));
    v.y = Math.min(EDGE.y + EDGE.h - hh, Math.max(EDGE.y + hh, v.y));
    return v;
  }
  const toScreen = ([x, y]) => [(x - view.x) * view.s + W / 2, (y - view.y) * view.s + H / 2];
  const toMap = (px, py) => [(px - W / 2) / view.s + view.x, (py - H / 2) / view.s + view.y];
  let flight = 0;
  function fly(to) {
    cancelAnimationFrame(flight);
    to = clamp({ ...to });
    const from = { ...view }, t0 = performance.now(), far = Math.hypot(to.x - from.x, to.y - from.y) * Math.min(to.s, from.s);
    const span = calm.matches ? 0 : Math.min(1100, 350 + far * 0.4 + Math.abs(Math.log(to.s / from.s)) * 160);
    const step = (t) => {
      const k = span ? Math.min(1, Math.max(0, (t - t0) / span)) : 1, e = k < 0.5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2;
      const s = from.s * (to.s / from.s) ** e;
      // Moves the centre in step with the zoom, so the target does not swing about.
      const m = Math.abs(to.s - from.s) < 1e-6 ? e : (1 / from.s - 1 / s) / (1 / from.s - 1 / to.s);
      Object.assign(view, clamp({ x: from.x + (to.x - from.x) * m, y: from.y + (to.y - from.y) * m, s }));
      draw();
      if (k < 1) flight = requestAnimationFrame(step);
    };
    step(t0);
  }
  // The part of the map not under the card.
  const inset = () => ({ left: !card.hidden && !narrow.matches ? 384 : 0, top: 60, bottom: 70 });
  // The relief is finest in and around Israel, so other parts are shown from further out.
  const closest = (points, near, far) => points.every(([x, y]) => { const s = SHEETS[1]; return x > s.x && x < s.x + s.w && y > s.y && y < s.y + s.h; }) ? near : far;
  function fit(points) {
    const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]), pad = inset();
    const x = [Math.min(...xs), Math.max(...xs)], y = [Math.min(...ys), Math.max(...ys)];
    const w = Math.max(120, W - pad.left - 110), h = Math.max(80, H - pad.top - pad.bottom - 30);
    const s = Math.min(closest(points, 420, 170), Math.max(least(), Math.min(w / Math.max(0.01, x[1] - x[0]), h / Math.max(0.01, y[1] - y[0]))));
    fly({ s, x: (x[0] + x[1]) / 2 - pad.left / 2 / s, y: (y[0] + y[1]) / 2 - (pad.top - pad.bottom) / 2 / s });
  }
  function goTo(p, s) {
    const pad = inset(), k = s || view.s, [x, y] = toScreen(p);
    if (!s && x > pad.left + 60 && x < W - 60 && y > 80 && y < H - 90) { queue(); return; }
    fly({ s: k, x: p[0] - pad.left / 2 / k, y: p[1] - (pad.top - pad.bottom) / 2 / k });
  }
  const zoomBy = (f, at) => {
    const [px, py] = at || [W / 2, H / 2], [x, y] = toMap(px, py);
    cancelAnimationFrame(flight);
    const s = Math.min(MOST, Math.max(least(), view.s * f));
    Object.assign(view, clamp({ s, x: x - (px - W / 2) / s, y: y - (py - H / 2) / s }));
    queue();
  };
  const FRAMES = { land: [[34.0, 30.9], [36.4, 33.6]].map(xy), world: [[9, 24], [52, 43.5]].map(xy) };
  const frame = (name) => fit(FRAMES[name]);

  /* ---------- Drawing ---------- */
  let queued = false;
  function queue() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; draw(); });
  }
  const layer = document.createElement("canvas"), lctx = layer.getContext("2d"), mask = document.createElement("canvas"), mctx = mask.getContext("2d");
  const SERIF = `"Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif`;
  const widths = new Map();
  function measureText(text, font) {
    const k = font + text;
    if (!widths.has(k)) { ctx.font = font; widths.set(k, ctx.measureText(text).width); }
    return widths.get(k);
  }
  function mapSpace(c, scale) { c.setTransform(view.s * scale, 0, 0, view.s * scale, (W / 2 - view.x * view.s) * scale, (H / 2 - view.y * view.s) * scale); }
  function sheet(c, s, kind) {
    const img = s[kind];
    if (!img.complete || !img.naturalWidth) return;
    // Only the part in view, which keeps large zooms sharp and quick.
    const [l, t] = toMap(-2, -2), [r, b] = toMap(W + 2, H + 2);
    const x0 = Math.max(0, (l - s.x) / s.w), x1 = Math.min(1, (r - s.x) / s.w), y0 = Math.max(0, (t - s.y) / s.h), y1 = Math.min(1, (b - s.y) / s.h);
    if (x1 <= x0 || y1 <= y0) return;
    const iw = img.naturalWidth, ih = img.naturalHeight;
    c.drawImage(img, x0 * iw, y0 * ih, (x1 - x0) * iw, (y1 - y0) * ih, s.x + x0 * s.w, s.y + y0 * s.h, (x1 - x0) * s.w, (y1 - y0) * s.h);
  }
  const sheetsNow = () => SHEETS.filter((s) => s.name === "world" || (s.name === "mid" ? view.s > 55 : view.s > 110));

  function draw() {
    if (!W || !H) return;
    const pale = light || printing;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalAlpha = 1;
    if (printing) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); } // printers draw past the edge otherwise
    ctx.fillStyle = pale ? "#fff" : "#0c1f38";
    ctx.fillRect(0, 0, W, H);
    ctx.save();
    mapSpace(ctx, dpr);
    ctx.imageSmoothingQuality = "high";
    sheetsNow().forEach((s) => sheet(ctx, s, "relief"));
    ctx.restore();
    if (pale) { ctx.fillStyle = "rgb(255 253 247 / .7)"; ctx.fillRect(0, 0, W, H); }
    if (filter && filter.era) drawRealms(filter.era.realms, pale);
    ctx.save();
    mapSpace(ctx, dpr);
    ctx.lineJoin = ctx.lineCap = "round";
    ctx.strokeStyle = pale ? "#5b93ad" : "#5fa3bd";
    rivers.forEach((p, size) => {
      const w = [view.s > 250 ? 1 : 0, view.s > 40 ? 1.2 : 0, view.s > 40 ? 2 : 1.2][size] * (view.s > 500 ? 1.7 : 1);
      if (w) { ctx.lineWidth = w / view.s; ctx.stroke(p); }
    });
    if (showRoads) {
      ctx.strokeStyle = pale ? "#8c4a28" : "#f0b58a";
      ctx.globalAlpha = 0.95; ctx.lineWidth = (view.s > 90 ? 1.8 : 1.1) / view.s; ctx.stroke(roads);
      if (view.s > 45) { ctx.globalAlpha = 0.75; ctx.lineWidth = 1.1 / view.s; ctx.setLineDash([5 / view.s, 4 / view.s]); ctx.stroke(lanes); ctx.setLineDash([]); }
      ctx.globalAlpha = 1;
    }
    ctx.restore();
    if (filter && filter.journey) drawJourney(filter.journey, pale);
    drawPlaces(pale);
    if (ruler) drawRuler(pale);
    if (printing) ctx.restore();
    writeScale();
  }

  function drawRealms(realms, pale) {
    const w = Math.round(W * dpr), h = Math.round(H * dpr);
    [layer, mask].forEach((c) => { if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } });
    lctx.setTransform(1, 0, 0, 1, 0, 0); lctx.globalCompositeOperation = "source-over"; lctx.clearRect(0, 0, w, h);
    mctx.setTransform(1, 0, 0, 1, 0, 0); mctx.clearRect(0, 0, w, h);
    mapSpace(lctx, dpr); mapSpace(mctx, dpr);
    lctx.lineJoin = "round";
    realms.forEach((r) => {
      const colour = TINT[r.colour][pale ? 1 : 0];
      lctx.fillStyle = lctx.strokeStyle = colour;
      lctx.globalAlpha = pale ? 0.26 : 0.34; lctx.fill(r.path);
      lctx.save(); lctx.clip(r.path); lctx.globalAlpha = 0.85; lctx.lineWidth = 4 / view.s; lctx.stroke(r.path); lctx.restore();
    });
    sheetsNow().forEach((s) => { if (s.land.naturalWidth) { mctx.clearRect(s.x, s.y, s.w, s.h); sheet(mctx, s, "land"); } });
    lctx.globalAlpha = 1; lctx.setTransform(1, 0, 0, 1, 0, 0); lctx.globalCompositeOperation = "destination-in"; lctx.drawImage(mask, 0, 0);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(layer, 0, 0); ctx.restore();
  }

  // A smooth line through the points of a journey, in short straight pieces.
  function curve(j) {
    if (j.curve) return j.curve;
    const pts = j.line.map((q) => xy(q.at)).filter((q, i, a) => !i || Math.hypot(q[0] - a[i - 1][0], q[1] - a[i - 1][1]) > 1e-6), out = [pts[0]];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i - 1] || pts[i], b = pts[i], c = pts[i + 1], d = pts[i + 2] || c, len = Math.hypot(c[0] - b[0], c[1] - b[1]);
      const lean = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[0] - p[0]) / l * len * 0.22, (q[1] - p[1]) / l * len * 0.22]; };
      const u = lean(a, c), v = lean(b, d), p1 = [b[0] + u[0], b[1] + u[1]], p2 = [c[0] - v[0], c[1] - v[1]];
      for (let k = 1; k <= 12; k++) { const t = k / 12, m = 1 - t; out.push([0, 1].map((n) => m ** 3 * b[n] + 3 * m * m * t * p1[n] + 3 * m * t * t * p2[n] + t ** 3 * c[n])); }
    }
    return (j.curve = out);
  }
  function drawJourney(j, pale) {
    const pts = curve(j).map(toScreen);
    let total = 0;
    const at = pts.map((p, i) => i ? (total += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1])) : 0);
    ctx.save();
    ctx.lineJoin = ctx.lineCap = "round";
    const line = new Path2D();
    pts.forEach((p, i) => i ? line.lineTo(...p) : line.moveTo(...p));
    if (drawn < 1) ctx.setLineDash([total * drawn, total + 10]);
    ctx.strokeStyle = pale ? "#fff" : "rgb(8 12 24 / .75)"; ctx.lineWidth = 7; ctx.stroke(line);
    ctx.strokeStyle = pale ? "#b3261e" : "#ffd36e"; ctx.lineWidth = 3; ctx.stroke(line);
    ctx.setLineDash([]);
    ctx.fillStyle = ctx.strokeStyle;
    let next = 60;
    for (let i = 1; i < pts.length; i++) {
      if (at[i] < next || at[i] > total * drawn) continue;
      next = at[i] + 130;
      const [a, b] = [pts[i - 1], pts[i]], turn = Math.atan2(b[1] - a[1], b[0] - a[0]);
      ctx.save(); ctx.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); ctx.rotate(turn);
      ctx.beginPath(); ctx.moveTo(9, 0); ctx.lineTo(-6, -7); ctx.lineTo(-6, 7); ctx.closePath();
      ctx.lineWidth = 3; ctx.strokeStyle = pale ? "#fff" : "rgb(8 12 24 / .75)"; ctx.stroke(); ctx.fill(); ctx.restore();
    }
    ctx.restore();
  }

  function mark(x, y, r, grade, kind, colour, back) {
    ctx.beginPath();
    if (kind === "hill") { ctx.moveTo(x, y - r * 1.25); ctx.lineTo(x + r * 1.2, y + r * 0.85); ctx.lineTo(x - r * 1.2, y + r * 0.85); ctx.closePath(); }
    else ctx.arc(x, y, r, 0, 7);
    ctx.strokeStyle = back; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = grade ? back : colour; ctx.fill();
    ctx.strokeStyle = colour; ctx.lineWidth = 2;
    if (grade === 2) ctx.setLineDash([2, 2.2]);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function drawPlaces(pale) {
    const ink = pale ? "#1d1a14" : "#f7f2e4", halo = pale ? "rgb(255 253 247 / .92)" : "rgb(10 15 28 / .82)", gold = pale ? "#7a3b10" : "#f4d58d", back = pale ? "#fff" : "#141a2c", blue = pale ? "#1b5674" : "#b9e2f0";
    const boxes = [], edge = inset().left + 2;
    shownLabels = [];
    const clear = (b) => boxes.every((o) => b[0] > o[2] || b[2] < o[0] || b[1] > o[3] || b[3] < o[1]);
    const write = (text, x, y, font, colour, wide) => {
      ctx.font = font;
      if ("letterSpacing" in ctx) ctx.letterSpacing = wide ? `${wide}px` : "0px";
      ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
      ctx.strokeStyle = halo; ctx.lineWidth = 3.5; ctx.strokeText(text, x, y);
      ctx.fillStyle = colour; ctx.fillText(text, x, y);
      if (wide && "letterSpacing" in ctx) ctx.letterSpacing = "0px";
    };
    // Tries the four sides of a mark, then gives up unless it must be named.
    function name(text, x, y, r, size, colour, target, must, bold) {
      const font = `${bold ? "600 " : ""}${size}px ${SERIF}`, w = measureText(text, font), h = size * 0.62;
      const tries = [[x + r + 5, y], [x - r - 5 - w, y], [x - w / 2, y - r - 4 - h], [x - w / 2, y + r + 4 + h]];
      const box = ([l, m]) => [l - 2, m - h, l + w + 2, m + h];
      let at = tries.find((t) => { const b = box(t); return clear(b) && b[0] > edge && b[2] < W - 2; });
      if (!at && must) at = tries[0];
      if (!at) return false;
      boxes.push(box(at));
      write(text, at[0], at[1], font, colour);
      if (target) shownLabels.push({ box: box(at), target });
      return true;
    }
    function spaced(text, x, y, size, colour, target, italic) {
      const wide = italic ? 0.5 : size * 0.16, font = `${italic ? "italic " : ""}${size}px ${SERIF}`, t = italic ? text : text.toUpperCase();
      const w = measureText(t, font) + ("letterSpacing" in ctx ? wide * t.length : 0), b = [x - w / 2 - 3, y - size * 0.7, x + w / 2 + 3, y + size * 0.7];
      if (!clear(b) || b[0] < edge || b[0] > W) return;
      boxes.push(b);
      write(t, x - w / 2, y, font, colour, wide);
      if (target) shownLabels.push({ box: b, target });
    }
    const hit = (x, y, r) => [x - r, y - r, x + r, y + r];
    const dot = (p, at, r, colour) => { mark(at[0], at[1], r, p.grade, p.kind, colour, back); boxes.push(hit(at[0], at[1], r + 1)); shownLabels.push({ box: hit(at[0], at[1], r + 4), target: p }); };

    // 1. The open place, with other proposed sites.
    if (current) {
      const at = toScreen(current.p);
      current.others.forEach((o) => {
        const q = toScreen(xy(o.at));
        ctx.strokeStyle = gold; ctx.globalAlpha = 0.8; ctx.lineWidth = 1.5; ctx.setLineDash([3, 5]);
        ctx.beginPath(); ctx.moveTo(...at); ctx.lineTo(...q); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
        mark(q[0], q[1], 5, 2, "town", gold, back); boxes.push(hit(q[0], q[1], 7));
      });
      ctx.beginPath(); ctx.arc(...at, 14, 0, 7); ctx.strokeStyle = halo; ctx.lineWidth = 5; ctx.stroke(); ctx.strokeStyle = gold; ctx.lineWidth = 2.5; ctx.stroke();
      dot(current, at, 6, gold);
      name(current.name, at[0], at[1], 14, 21, gold, current, true, true);
      current.others.forEach((o) => { const q = toScreen(xy(o.at)); name(`${o.name}?`, q[0], q[1], 6, 14, ink, null, false); });
    }
    // 2. The stops of a journey, numbered.
    const taken = new Set(current ? [current] : []);
    if (filter && filter.journey) {
      const seen = new Map();
      filter.journey.stops.forEach((s) => { const k = s.at.join(); if (!seen.has(k)) seen.set(k, { at: toScreen(xy(s.at)), stops: [] }); seen.get(k).stops.push(s); });
      const list = [...seen.values()].sort((a, b) => b.stops.includes(stop) - a.stops.includes(stop));
      list.forEach((g) => { g.on = g.stops.includes(stop); if (g.stops[0].place) taken.add(g.stops[0].place); });
      list.slice().reverse().forEach((g) => {
        const r = g.on ? 13 : 10, [x, y] = g.at;
        ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = g.on ? (pale ? "#b3261e" : "#ffd36e") : back; ctx.fill();
        ctx.strokeStyle = pale ? "#b3261e" : "#ffd36e"; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = g.on ? (pale ? "#fff" : "#1c1503") : (pale ? "#b3261e" : "#ffd36e");
        const n = String(g.on ? stop.n : g.stops[0].n);
        ctx.font = `600 ${n.length > 1 ? 11.5 : 13}px ${SERIF}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(n, x, y + 0.5);
        shownLabels.push({ box: hit(x, y, r + 3), target: g.on ? stop : g.stops[0] });
      });
      list.forEach((g) => boxes.push(hit(...g.at, g.on ? 14 : 11)));
      list.forEach((g) => name(g.on ? stop.name : g.stops[0].name, g.at[0], g.at[1], g.on ? 14 : 11, g.on ? 20 : 16, g.on ? gold : ink, g.on ? stop : g.stops[0], g.on, g.on));
    }
    // 3. The lands of an era.
    if (filter && filter.era) {
      const size = narrow.matches ? 12.5 : 14.5;
      filter.era.realms.forEach((r) => spaced(r.name, ...toScreen(xy(r.label)), size, pale ? TINT[r.colour][1] : "#fff", null));
    }
    // 4. Everything else, the most important first. More appear on zooming in.
    const s = view.s, chosen = filter && !filter.journey ? filter.set : null;
    const list = !filter ? sorted : filter.journey ? sorted.filter((p) => p.tier === 3) : filter.list;
    const enough = chosen ? [0, 0, 0, 0, 0] : [0, 330, 110, 42, 0]; // least zoom for tiers -1, 0, 1, 2 and 3
    for (const p of list) {
      if (taken.has(p) || s < enough[p.tier + 1] || p.tier < 0) continue;
      const words = p.kind === "land" || p.kind === "water" || p.kind === "valley";
      const [x, y] = toScreen(words ? p.lp : p.p);
      if (x < -120 || x > W + 120 || y < -30 || y > H + 30) continue;
      if (words) {
        if (p.kind === "land" && filter && filter.era && p.tier >= 2) continue; // the era names its own lands
        const small = p.id === "jordan" || p.tier < 2;
        spaced(p.name, x, y, p.kind === "land" ? (p.tier === 3 ? 16 : 13) : small ? 14 : 16, p.kind === "water" ? blue : ink, p, p.kind !== "land");
        continue;
      }
      if (p.same[0] !== p && !chosen) continue; // one mark for each site
      const r = p.tier === 3 ? 5.5 : p.tier === 2 ? 4.5 : 3.8;
      if (!clear(hit(x, y, r + 1))) continue;
      dot(p, [x, y], r, p === hover ? "#fff" : gold);
      name(p.name, x, y, r, p.tier === 3 ? 18 : p.tier === 2 ? 16 : 14, ink, p, false, p.tier === 3);
    }
    if (hover && hover.kind && !taken.has(hover) && !shownLabels.some((l) => l.target === hover && l.box[2] - l.box[0] > 24)) {
      const [x, y] = toScreen(hover.p);
      name(hover.name, x, y, 6, 16, gold, null, true);
    }
  }

  function writeScale() {
    const [, lat] = lonLat(view.x, view.y), perMile = view.s / (69.17 * Math.cos(lat * R));
    const n = [1, 2, 5, 10, 20, 50, 100, 200, 500].filter((m) => m * perMile < 130).pop() || 0.5;
    $("scale").firstElementChild.textContent = `${n} ${n === 1 ? "mile" : "miles"} · ${n * 1.609 < 10 ? (n * 1.609).toFixed(1) : Math.round(n * 1.609)} km`;
    $("scale").lastElementChild.style.width = `${n * perMile}px`;
  }

  /* ---------- Measuring ---------- */
  const milesText = (m) => `${m < 10 ? m.toFixed(1) : Math.round(m).toLocaleString("en-GB")} miles (${(m * 1.609 < 10 ? (m * 1.609).toFixed(1) : Math.round(m * 1.609).toLocaleString("en-GB"))} km)`;
  function drawRuler(pale) {
    const pts = ruler.map((q) => toScreen(xy(q)));
    ctx.lineJoin = "round";
    for (const [w, c] of [[6, pale ? "#fff" : "rgb(8 12 24 / .8)"], [2.5, pale ? "#1b5674" : "#8fe3ff"]]) {
      ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.stroke();
    }
    pts.forEach((p) => { ctx.beginPath(); ctx.arc(...p, 5, 0, 7); ctx.fillStyle = pale ? "#1b5674" : "#8fe3ff"; ctx.fill(); });
  }
  function setRuler(points) {
    ruler = points;
    $("ruler").hidden = !ruler;
    $("measure").setAttribute("aria-pressed", String(!!ruler));
    map.classList.toggle("measuring", !!ruler);
    if (ruler) {
      const m = ruler.reduce((n, p, i) => i ? n + distance(ruler[i - 1], p) : 0, 0), days = m / 20;
      $("ruler").firstElementChild.textContent = !ruler.length ? "Tap the first point" : ruler.length === 1 ? "Tap the next point"
        : `${milesText(m)}, ${days < 0.75 ? "under a day" : `about ${plural(Math.max(1, Math.round(days)), "day")}`} on foot`;
      $("undo").disabled = !ruler.length;
    }
    queue();
  }
  $("measure").onclick = () => setRuler(ruler ? null : []);
  $("finish").onclick = () => setRuler(null);
  $("undo").onclick = () => setRuler(ruler.slice(0, -1));

  /* ---------- Pointer, wheel and keys ---------- */
  const fingers = new Map();
  let moved = 0, pinch = 0;
  const local = (e) => { const b = map.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  const under = ([x, y], slack) => {
    const inBox = (l, k) => x >= l.box[0] - k && x <= l.box[2] + k && y >= l.box[1] - k && y <= l.box[3] + k;
    return (shownLabels.find((l) => inBox(l, 0)) || (slack && shownLabels.find((l) => inBox(l, slack))) || {}).target || null;
  };
  map.addEventListener("pointerdown", (e) => {
    map.setPointerCapture(e.pointerId);
    cancelAnimationFrame(flight);
    fingers.set(e.pointerId, local(e));
    if (fingers.size === 1) moved = 0;
    pinch = 0;
    closePanels();
  });
  map.addEventListener("pointermove", (e) => {
    const now = local(e), was = fingers.get(e.pointerId);
    if (!was) {
      const h = ruler ? null : under(now);
      if (h !== hover) { hover = h; map.classList.toggle("over", !!h); queue(); }
      return;
    }
    fingers.set(e.pointerId, now);
    if (fingers.size === 1) {
      moved += Math.hypot(now[0] - was[0], now[1] - was[1]);
      if (moved < 5) return;
      map.classList.add("dragging");
      Object.assign(view, clamp({ s: view.s, x: view.x - (now[0] - was[0]) / view.s, y: view.y - (now[1] - was[1]) / view.s }));
      queue();
    } else {
      moved = 99;
      const [a, b] = [...fingers.values()], gap = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (pinch) zoomBy(gap / pinch, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]);
      pinch = gap;
    }
  });
  function lift(e) {
    const at = fingers.get(e.pointerId);
    fingers.delete(e.pointerId);
    pinch = 0;
    map.classList.remove("dragging");
    if (!at || moved >= 5 || fingers.size || e.type === "pointercancel") return;
    const t = under(at, e.pointerType === "touch" ? 10 : 3);
    if (ruler) { setRuler([...ruler, t && t.at ? t.at : lonLat(...toMap(...at))]); return; }
    if (!t) return;
    if (t.journey) openStop(t); else openPlace(t);
  }
  map.addEventListener("pointerup", lift);
  map.addEventListener("pointercancel", lift);
  map.addEventListener("pointerleave", () => { if (hover) { hover = null; map.classList.remove("over"); queue(); } });
  map.addEventListener("wheel", (e) => { e.preventDefault(); zoomBy(Math.exp(-Math.max(-120, Math.min(120, e.deltaY * (e.deltaMode ? 30 : 1))) * (e.ctrlKey ? 0.01 : 0.0022)), local(e)); }, { passive: false });
  $("zoom-in").onclick = () => fly({ ...view, s: view.s * 1.8 });
  $("zoom-out").onclick = () => fly({ ...view, s: view.s / 1.8 });
  $("view-land").onclick = () => frame("land");
  $("view-world").onclick = () => frame("world");
  $("roads").onclick = (e) => { showRoads = !showRoads; e.currentTarget.setAttribute("aria-pressed", String(showRoads)); queue(); };
  $("light").onclick = (e) => { light = !light; e.currentTarget.setAttribute("aria-pressed", String(light)); queue(); };
  addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.matches("input")) { if (e.key === "Escape") { e.target.blur(); results.hidden = true; } return; }
    const on = document.activeElement === map, pan = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key];
    if (e.key === "/") { e.preventDefault(); $("search").focus(); }
    else if (e.key === "+" || e.key === "=") $("zoom-in").click();
    else if (e.key === "-") $("zoom-out").click();
    else if (e.key === "Escape") { if (closePanels()) return; if (ruler) setRuler(null); else if (!card.hidden) closeCard(); else clearFilter(); }
    else if (pan && !pan[1] && stepper) { e.preventDefault(); const go = pan[0] < 0 ? stepper.back : stepper.next; if (go) go(); }
    else if (pan && on) { e.preventDefault(); fly({ s: view.s, x: view.x + pan[0] * 160 / view.s, y: view.y + pan[1] * 160 / view.s }); }
  });

  /* ---------- Printing ---------- */
  addEventListener("beforeprint", () => {
    printing = true;
    $("title").textContent = filter ? filter.label : current ? current.name : "Bible Atlas";
    draw();
  });
  addEventListener("afterprint", () => { printing = false; queue(); });
  $("print").onclick = () => window.print();
  if (window.self !== window.top) $("print").hidden = true; // viewers that frame the page do not allow printing

  /* ---------- Cards ---------- */
  let stepper = null; // { back, next } for the open card
  function showCard(bar, ...kids) {
    const was = card.hidden;
    stepper = bar;
    const top = el("div", { className: "bar" });
    if (bar) for (const [text, go] of [["Previous", bar.back], ["Next", bar.next]]) { const b = button(text, go, "pill"); b.disabled = !go; top.append(b); }
    top.append(button("Close", closeCard, "pill close"));
    card.replaceChildren(top, ...kids.flat().filter(Boolean));
    card.hidden = false;
    card.scrollTop = 0;
    document.body.classList.add("card-open");
    closePanels();
    if (was) resize();
  }
  function closeCard() {
    card.hidden = true;
    current = stop = stepper = null;
    document.body.classList.remove("card-open");
    remember("");
    if (!resize()) queue();
  }
  function remember(id) { try { history.replaceState(null, "", id ? `#${id}` : location.pathname + location.search); } catch (e) { /* not allowed inside some viewers */ } }

  function setFilter(f) {
    filter = f;
    if (f && f.set) f.list = sorted.filter((p) => f.set.has(p));
    $("filter").hidden = !f;
    if (f) $("filter").firstElementChild.textContent = f.label;
    queue();
  }
  function clearFilter() {
    if (!filter) return;
    if (!current) closeCard();
    setFilter(null);
    if (current) openPlace(current, true);
  }
  $("filter").lastElementChild.onclick = clearFilter;

  const COMPASS = ["north", "north-east", "east", "south-east", "south", "south-west", "west", "north-west"];
  function fromJerusalem(p) {
    const j = place.jerusalem, m = distance(j.at, p.at);
    if (m < 0.7) return p === j ? "" : "In or beside Jerusalem.";
    const turn = Math.atan2(p.p[0] - j.p[0], j.p[1] - p.p[1]) / R;
    return `${milesText(m)} ${COMPASS[Math.round((turn + 360) / 45) % 8]} of Jerusalem.`;
  }
  const readName = (t) => t.replace(/another name for (the )?([^,]+?)( \d+)?$/, (_, the, n) => `the same as ${the || ""}${n}`);
  function quote(ref) {
    const text = VERSES.get(ref.id);
    return el("blockquote", {}, text || "", el("cite", {}, `${ref.label} · `, esv(ref.label)));
  }
  function passages(p) {
    const by = new Map();
    p.refs.forEach((r) => { if (!by.has(r.book)) by.set(r.book, []); by.get(r.book).push(r); });
    const out = [el("h3", { textContent: `Named in ${plural(p.refs.length, "verse")}` })];
    if (p.refs.length <= 3) return [...out, ...p.refs.map(quote)];
    by.forEach((list, book) => {
      const d = el("details", {}, el("summary", {}, book.name, el("small", { textContent: list.length })));
      d.addEventListener("toggle", () => { if (d.open && d.childElementCount === 1) d.append(...list.map(quote)); }, { once: false });
      out.push(d);
    });
    return out;
  }
  const item = (title, small, sub, onclick) => { const b = el("button", { className: "item", onclick }, el("span", { textContent: title })); if (small) b.append(el("small", { textContent: small })); if (sub) b.append(el("small", { className: "sub", textContent: sub })); return b; };

  function openPlace(p, still) {
    current = p;
    stop = null;
    const same = p.same.filter((q) => q !== p), sure = p.kind === "land" && p.grade === 0 ? null
      : el("p", {}, el("i", { className: `mark g${p.grade}` }), `${GRADE[p.grade]} site${p.sure < 75 ? ` (about ${p.sure}% confidence)` : ""}`);
    const modern = readName(p.modern), show = modern && modern.toLowerCase() !== p.name.toLowerCase();
    const back = filter && (filter.journey || filter.era || filter.open);
    showCard(null,
      el("p", { className: "kind", textContent: KIND[p.kind] + (p.also.length ? ` · also called ${p.also.join(", ")}` : "") }),
      el("h2", { textContent: p.name }),
      p.note && el("p", { textContent: p.note }),
      sure,
      show && el("p", { textContent: `${/^(in|within|along|about|near|between|the same as|around|mouth|southwestern|northern|southern|eastern|western)\b/.test(modern) ? "Placed" : "Today"}: ${modern}.` }),
      p.kind !== "land" && fromJerusalem(p) && el("p", { textContent: fromJerusalem(p) }),
      el("div", { className: "actions" },
        button("Zoom here", () => goTo(p.p, Math.max(view.s, closest([p.p], 700, 240))), "pill"),
        button("Measure from here", () => setRuler([p.at]), "pill"),
        back && button(`Back to ${filter.short}`, () => filter.reopen(), "pill")),
      p.others.length ? [el("h3", { textContent: "Other proposals" }), ...p.others.map((o) => item(readName(o.name), `${o.sure}%`, `${milesText(distance(p.at, o.at))} away`, () => goTo(xy(o.at), closest([xy(o.at)], Math.max(view.s, 300), 170))))] : null,
      p.journeys.length ? [el("h3", { textContent: "On these journeys" }), ...p.journeys.map((j) => item(j.name, "", "", () => { openJourney(j); }))] : null,
      same.length ? [el("h3", { textContent: "Also at this spot" }), el("div", { className: "chips" }, ...same.slice(0, 24).map((q) => button(q.name, () => openPlace(q))))] : null,
      passages(p));
    remember(p.id);
    if (!still) goTo(p.p, view.s < 42 && p.tier < 3 ? 160 : p.tier < 2 && view.s < 110 ? 200 : 0);
    queue();
  }

  /* ---------- Journeys ---------- */
  let growing = 0;
  function openJourney(j) {
    current = stop = null;
    setFilter({ label: j.name, short: "the journey", journey: j, reopen: () => openJourney(j) });
    showCard({ back: null, next: () => openStop(j.stops[0]) },
      el("p", { className: "kind", textContent: `${j.group} · ${j.passage}` }),
      el("h2", { textContent: j.name }),
      el("p", { textContent: j.about }),
      el("p", { className: "fine", textContent: `At least ${milesText(Math.round(j.miles / 5) * 5)} along the line drawn.` }),
      j.stops.map((s) => el("button", { className: "step", onclick: () => openStop(s) }, el("b", { textContent: s.n }), el("span", { textContent: s.name }), el("small", { textContent: s.text }))));
    remember(`journey-${j.id}`);
    fit(curve(j));
    cancelAnimationFrame(growing);
    const t0 = performance.now(), span = calm.matches ? 0 : 2200;
    const grow = (t) => { drawn = span ? Math.min(1, Math.max(0, (t - t0 - 500) / span)) : 1; queue(); if (drawn < 1) growing = requestAnimationFrame(grow); };
    grow(t0);
  }
  function openStop(s) {
    const j = s.journey;
    current = null;
    cancelAnimationFrame(growing);
    drawn = 1;
    if (!filter || filter.journey !== j) setFilter({ label: j.name, short: "the journey", journey: j, reopen: () => openJourney(j) });
    stop = s;
    const before = j.stops[s.n - 2], after = j.stops[s.n];
    const leg = before ? [...s.via, s.at].reduce(([m, a], b) => [m + distance(a, b), b], [0, before.at])[0] : 0;
    showCard({ back: before ? () => openStop(before) : () => openJourney(j), next: after ? () => openStop(after) : null },
      el("p", { className: "kind", textContent: `${j.name} · stop ${s.n} of ${j.stops.length}` }),
      el("h2", { textContent: s.name }),
      el("p", { textContent: s.text }),
      before && el("p", { className: "fine", textContent: `About ${milesText(leg)} from ${before.name}.` }),
      quote(s.ref),
      el("div", { className: "actions" }, s.place && button(`About ${s.place.name}`, () => openPlace(s.place), "pill"), button("All stops", () => openJourney(j), "pill")));
    remember(`journey-${j.id}`);
    // Keeps the last leg in view, close enough to read.
    const here = xy(s.at), near = before ? [xy(before.at), ...s.via.map(xy), here] : after ? [here, xy(after.at)] : [here];
    fit(near);
  }

  /* ---------- Eras ---------- */
  function openEra(e) {
    current = stop = null;
    setFilter({ label: `${e.name}, ${e.dates}`, short: "the era", era: e, set: e.count, reopen: () => openEra(e) });
    const top = [...e.count].filter(([p]) => p.kind !== "land" && p.tier >= 0 && p.sure >= 20).sort((a, b) => b[1] - a[1] || model.rank(b[0]) - model.rank(a[0])).slice(0, 14);
    showCard({ back: eras[e.index - 1] ? () => openEra(eras[e.index - 1]) : null, next: eras[e.index + 1] ? () => openEra(eras[e.index + 1]) : null },
      el("p", { className: "kind", textContent: e.dates }),
      el("h2", { textContent: e.name }),
      el("p", { textContent: e.about }),
      el("div", { className: "lands" }, ...e.realms.map((r) => { const s = el("i", { className: "swatch" }); s.style.setProperty("--c", TINT[r.colour][0]); return el("span", {}, s, r.name); })),
      el("p", { className: "fine", textContent: "Borders are approximate." }),
      top.length ? [el("h3", { textContent: "Places named most" }), el("div", { className: "chips" }, ...top.map(([p]) => button(p.name, () => openPlace(p))))] : null);
    remember(`era-${e.id}`);
    const box = e.realms.flatMap((r) => r.box).filter(([x]) => x < 20);
    fit(e.view === "land" ? FRAMES.land : box);
  }

  /* ---------- Books and passages ---------- */
  function openBook(book, chapter) {
    const set = new Map(), chapters = new Set();
    places.forEach((p) => {
      let n = 0;
      p.refs.forEach((r) => { if (r.book === book) { chapters.add(r.chapter); if (!chapter || r.chapter === chapter) n++; } });
      if (n) set.set(p, n);
    });
    current = stop = null;
    const label = chapter && book.chapters > 1 ? `${book.id === "Ps" ? "Psalm" : book.name} ${chapter}` : book.name;
    setFilter({ label: `Places in ${label}`, short: label, set, open: true, reopen: () => openBook(book, chapter) });
    const list = [...set].sort((a, b) => b[1] - a[1] || model.rank(b[0]) - model.rank(a[0]));
    const step = (d) => { const b = books[book.index + d]; return b ? () => openBook(b) : null; };
    const all = [...chapters].sort((a, b) => a - b), at = all.indexOf(chapter);
    showCard(chapter ? { back: at > 0 ? () => openBook(book, all[at - 1]) : null, next: at < all.length - 1 && at >= 0 ? () => openBook(book, all[at + 1]) : null } : { back: step(-1), next: step(1) },
      el("p", { className: "kind", textContent: list.length ? plural(list.length, "place") : "No places on the map are named here" }),
      el("h2", { textContent: label }),
      chapter && el("p", {}, esv(label)),
      book.chapters > 1 && el("details", { open: !!chapter && all.length < 30 }, el("summary", { textContent: "Chapters that name places" }),
        el("div", { className: "chips" }, chapter && button("Whole book", () => openBook(book)), ...all.map((c) => button(String(c), () => openBook(book, c), c === chapter ? "on" : "")))),
      list.map(([p, n]) => item(p.name, chapter ? p.refs.filter((r) => r.book === book && r.chapter === chapter).map((r) => `v. ${r.verse}`).slice(0, 3).join(", ") : plural(n, "verse"), "", () => openPlace(p))));
    remember("");
    const spots = list.filter(([p]) => p.kind !== "land" || list.length < 4).map(([p]) => p.p);
    if (spots.length) fit(spots);
  }

  /* ---------- Panels ---------- */
  const tabs = [...document.querySelectorAll("[data-panel]")];
  function closePanels() {
    let any = !results.hidden;
    tabs.forEach((t) => { const p = $(`panel-${t.dataset.panel}`); any = any || !p.hidden; p.hidden = true; t.setAttribute("aria-expanded", "false"); });
    results.hidden = true;
    return any;
  }
  tabs.forEach((t) => { t.onclick = () => { const p = $(`panel-${t.dataset.panel}`), open = p.hidden; closePanels(); if (open) { p.hidden = false; t.setAttribute("aria-expanded", "true"); } }; });
  addEventListener("click", (e) => { if (!e.target.closest(".panel, nav, .search") && e.target.isConnected) closePanels(); });

  const listed = places.filter((p) => p.tier >= 0).sort((a, b) => a.name.localeCompare(b.name) || model.rank(b) - model.rank(a));
  const letters = [...new Set(listed.map((p) => p.name[0]))].sort();
  function showLetter(letter) {
    const chips = el("div", { className: "chips" }, button("Main", () => showLetter(""), letter ? "" : "on"), ...letters.map((l) => button(l, () => showLetter(l), l === letter ? "on" : "")));
    const list = letter ? listed.filter((p) => p.name[0] === letter) : listed.filter((p) => p.tier === 3);
    $("panel-places").replaceChildren(el("h2", { textContent: "Places" }), chips, ...list.map((p) => item(p.name, plural(p.refs.length, "verse"), letter ? hint(p) : "", () => openPlace(p))));
  }
  const twice = new Map();
  places.forEach((p) => twice.set(p.name, (twice.get(p.name) || 0) + 1));
  const hint = (p) => twice.get(p.name) > 1 ? `${KIND[p.kind]}, first named in ${p.refs[0].label}` : "";
  showLetter("");
  for (const group of [...new Set(journeys.map((j) => j.group))]) {
    $("panel-journeys").append(el("h3", { textContent: group }), ...journeys.filter((j) => j.group === group).map((j) => item(j.name, plural(j.stops.length, "stop"), j.passage, () => openJourney(j))));
  }
  $("panel-journeys").prepend(el("h2", { textContent: "Journeys" }));
  $("panel-eras").append(el("h2", { textContent: "Eras" }), ...eras.map((e) => item(e.name, e.dates, "", () => openEra(e))));
  const bookCount = new Map(books.map((b) => [b, 0]));
  places.forEach((p) => new Set(p.refs.map((r) => r.book)).forEach((b) => bookCount.set(b, bookCount.get(b) + 1)));
  const bookChips = (list) => el("div", { className: "chips" }, ...list.map((b) => { const n = button(b.name, () => openBook(b)); n.disabled = !bookCount.get(b); n.title = plural(bookCount.get(b), "place"); return n; }));
  $("panel-books").append(el("h2", { textContent: "Books" }), el("h3", { textContent: "Old Testament" }), bookChips(books.slice(0, 39)), el("h3", { textContent: "New Testament" }), bookChips(books.slice(39)));

  /* ---------- Search ---------- */
  const plain = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[‘’']/g, "").replace(/-/g, " ").replace(/^(the|mt|mount) /, "").trim();
  const index = places.map((p) => ({ p, names: [p.name, ...p.also].map(plain), modern: plain(readName(p.modern)) }));
  function find(text) {
    const q = plain(text), out = [];
    if (!q) return out;
    const m = /^(\d? ?[a-z][a-z ]*?)\.? ?(\d+)?(?:[: ](\d+))?(?:-\d+)?$/.exec(q);
    if (m) {
      const key = m[1].replace(/ /g, "").replace("psalms", "psalm");
      const hits = key.length > 1 ? books.filter((b) => plain(b.name).replace(/ /g, "").startsWith(key) || b.id.toLowerCase() === key) : [];
      hits.slice(0, m[2] ? 1 : 3).forEach((b) => {
        const c = +m[2] || 0;
        if (c > b.chapters) return;
        out.push(item(`Places in ${c && b.id === "Ps" ? "Psalm" : b.name}${c ? ` ${c}` : ""}`, "Passage", "", () => openBook(b, c || undefined)));
      });
    }
    const score = ({ p, names, modern }) => names.some((n) => n === q) ? 4 : names.some((n) => n.startsWith(q)) ? 3 : names.some((n) => n.includes(` ${q}`)) ? 2 : q.length > 3 && modern.includes(q) ? 1 : 0;
    const found = index.map((i) => [score(i), i.p]).filter(([s]) => s).sort((a, b) => b[0] - a[0] || model.rank(b[1]) - model.rank(a[1])).slice(0, 14);
    const strong = found.filter(([s]) => s > 2).length;
    const rows = found.map(([s, p]) => item(p.name, plural(p.refs.length, "verse"), s === 1 ? readName(p.modern) : p.also.some((a) => plain(a).startsWith(q)) ? `Also called ${p.also.join(", ")}` : hint(p), () => openPlace(p)));
    if (strong) out.unshift(...rows); else out.push(...rows);
    journeys.filter((j) => plain(j.name).includes(q)).slice(0, 5).forEach((j) => out.push(item(j.name, "Journey", "", () => openJourney(j))));
    eras.filter((e) => plain(e.name).includes(q)).forEach((e) => out.push(item(e.name, "Era", "", () => openEra(e))));
    return out;
  }
  const search = $("search");
  function showResults() {
    const text = search.value;
    if (!text.trim()) { results.hidden = true; return; }
    const list = find(text);
    results.replaceChildren(...(list.length ? list.map((b) => { const go = b.onclick; b.onclick = () => { results.hidden = true; search.blur(); go(); }; return el("li", {}, b); }) : [el("p", { textContent: "Nothing found. Try another spelling, or a passage such as Acts 16." })]));
    results.hidden = false;
  }
  search.addEventListener("input", () => { closePanels(); showResults(); });
  search.addEventListener("focus", showResults);
  search.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { const b = results.querySelector("button"); if (b && !results.hidden) b.click(); }
    if (e.key === "ArrowDown") { const b = results.querySelector("button"); if (b) { e.preventDefault(); b.focus(); } }
  });
  results.addEventListener("keydown", (e) => {
    const li = e.target.closest("li"), to = e.key === "ArrowDown" ? li && li.nextElementSibling : e.key === "ArrowUp" ? li && li.previousElementSibling : null;
    if (to) { e.preventDefault(); e.stopPropagation(); to.firstElementChild.focus(); }
  });

  /* ---------- Start ---------- */
  function resize() {
    const w = main.clientWidth, h = main.clientHeight, d = Math.min(2, devicePixelRatio || 1);
    if (!w || !h || (w === W && h === H && d === dpr)) return false;
    W = w; H = h; dpr = d;
    map.width = Math.round(W * dpr); map.height = Math.round(H * dpr);
    Object.assign(view, clamp({ ...view }));
    draw();
    return true;
  }
  new ResizeObserver(() => { if (!printing) resize(); }).observe(main);
  resize();
  const start = [xy([35.2, 31.85])[0], xy([35.2, 32.0])[1]];
  Object.assign(view, clamp({ x: start[0], y: start[1], s: Math.min(W / 2.6, H / 3.1) }));
  draw();
  function follow() { // #bethel-1, #journey-exodus or #era-tribes
    const hash = location.hash.slice(1), [kind, ...rest] = hash.split("-"), id = rest.join("-");
    if (kind === "journey" && journeys.some((j) => j.id === id)) openJourney(journeys.find((j) => j.id === id));
    else if (kind === "era" && eras.some((e) => e.id === id)) openEra(eras.find((e) => e.id === id));
    else if (Object.hasOwn(place, hash)) openPlace(place[hash]);
  }
  addEventListener("hashchange", follow);
  follow();
})();
