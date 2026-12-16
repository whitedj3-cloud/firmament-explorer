/* Firmament Explorer — an offline star map of Bible topics.
 * Plain JavaScript, no libraries. Renders a simple 3D projection onto a 2D canvas.
 */
(function () {
  "use strict";
  const DATA = window.FIRMAMENT_DATA;
  const canvas = document.getElementById("sky");
  const ctx = canvas.getContext("2d");
  const $ = (id) => document.getElementById(id);

  // ---------- Small helpers ----------
  const v = (x, y, z) => ({ x, y, z });
  const sub = (a, b) => v(a.x - b.x, a.y - b.y, a.z - b.z);
  const addv = (a, b) => v(a.x + b.x, a.y + b.y, a.z + b.z);
  const scale = (a, s) => v(a.x * s, a.y * s, a.z * s);
  const dot = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;
  const len = (a) => Math.sqrt(dot(a, a));
  const norm = (a) => { const l = len(a) || 1; return scale(a, 1 / l); };
  const lerp = (a, b, t) => a + (b - a) * t;
  const lerpv = (a, b, t) => v(lerp(a.x, b.x, t), lerp(a.y, b.y, t), lerp(a.z, b.z, t));
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function seeded(str) { // deterministic random generator per id
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () {
      h += 0x6d2b79f5; let t = h;
      t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function fmtYear(d) {
    if (d == null) return "";
    if (d < 0) return "c. " + Math.abs(d) + " BC";
    if (d === 0) return "c. 4 BC – AD 30";
    return "c. AD " + d;
  }

  // ---------- Build the graph ----------
  const layers = DATA.layers.map((l, i) => Object.assign({ index: i }, l));
  const layerByKey = Object.fromEntries(layers.map((l) => [l.key, l]));
  const nodes = [];
  const byId = new Map();
  function addNode(n) { n.links = new Set(); n.pos = v(0, 0, 0); n.from = v(0, 0, 0); n.to = v(0, 0, 0); nodes.push(n); byId.set(n.id, n); }

  DATA.books.forEach((row, i) => {
    const [id, title, section, summary] = row.split("|");
    addNode({ id, title, layer: "scripture", summary, section, order: i, refs: "" });
  });
  ["people", "places", "events", "themes", "words", "objects"].forEach((key) => {
    DATA[key].forEach((e) => addNode({ id: e.id, title: e.t, layer: key, summary: e.s, refs: e.r || "", date: e.d, raw: e.l || [] }));
  });
  nodes.forEach((n) => (n.raw || []).forEach((t) => { const m = byId.get(t); if (m && m !== n) { n.links.add(m); m.links.add(n); } }));
  const edges = [];
  nodes.forEach((n) => n.links.forEach((m) => { if (n.id < m.id) edges.push([n, m]); }));
  nodes.forEach((n) => { n.degree = n.links.size; n.size = 2.6 + Math.sqrt(n.degree) * 1.5; n.color = layerByKey[n.layer].color; });
  const books = nodes.filter((n) => n.layer === "scripture");

  // ---------- Layouts ----------
  function layoutClusters() {
    const out = new Map();
    books.forEach((b, i) => {
      const a = (i / books.length) * Math.PI * 2;
      out.set(b, v(Math.sin(a) * 300, Math.sin(a * 6) * 22 + (i < 39 ? 0 : 30), Math.cos(a) * 300));
    });
    const others = layers.filter((l) => l.key !== "scripture");
    others.forEach((l, li) => {
      const a = (li / others.length) * Math.PI * 2 + 0.4;
      const c = v(Math.sin(a) * 820, (li % 2 ? 1 : -1) * 170, Math.cos(a) * 820);
      const members = nodes.filter((n) => n.layer === l.key);
      const R = 70 + 24 * Math.sqrt(members.length);
      const maxDeg = Math.max(...members.map((m) => m.degree));
      members.forEach((n) => {
        const r = seeded(n.id);
        const u = r() * 2 - 1, th = r() * Math.PI * 2, s = Math.sqrt(1 - u * u);
        const dist = R * (0.25 + 0.75 * (1 - n.degree / (maxDeg + 1))) * (0.7 + 0.3 * r());
        out.set(n, addv(c, v(s * Math.cos(th) * dist, u * dist * 0.75, s * Math.sin(th) * dist)));
      });
    });
    return out;
  }
  function layoutVault() {
    const out = new Map();
    const sorted = nodes.slice().sort((a, b) => layerByKey[a.layer].index - layerByKey[b.layer].index || (a.order ?? 0) - (b.order ?? 0));
    const N = sorted.length, golden = Math.PI * (3 - Math.sqrt(5)), R = 650;
    sorted.forEach((n, i) => {
      const y = 0.98 - (i / (N - 1)) * 1.3; // a dome: mostly above the horizon
      const r = Math.sqrt(1 - y * y), th = i * golden;
      out.set(n, v(Math.cos(th) * r * R, y * R, Math.sin(th) * r * R));
    });
    return out;
  }
  const tx = (d) => (d < 0 ? -Math.sqrt(-d) * 24 : d * 2.6); // compress the long BC centuries
  function layoutTimeline() {
    const out = new Map();
    const rows = { events: -40, people: 90 };
    Object.keys(rows).forEach((key) => {
      const buckets = new Map();
      nodes.filter((n) => n.layer === key && n.date != null).sort((a, b) => a.date - b.date).forEach((n) => {
        const x = tx(n.date), b = Math.round(x / 26), k = buckets.get(b) || 0;
        buckets.set(b, k + 1);
        const r = seeded(n.id);
        out.set(n, v(x, rows[key] + (key === "people" ? k : -k) * 26, (r() - 0.5) * 40));
      });
    });
    const undated = nodes.filter((n) => !out.has(n));
    const x0 = tx(-4200), x1 = tx(100);
    undated.sort((a, b) => layerByKey[a.layer].index - layerByKey[b.layer].index || (a.order ?? 0) - (b.order ?? 0));
    const perRow = Math.ceil(undated.length / 4);
    undated.forEach((n, i) => {
      const row = Math.floor(i / perRow), col = i % perRow;
      out.set(n, v(lerp(x0, x1, col / (perRow - 1)), -400 - row * 70, 60));
    });
    return out;
  }
  const LAYOUTS = {
    clusters: { fn: layoutClusters, home: { pos: v(0, 520, -1750), yaw: 0, pitch: -0.27 } },
    vault: { fn: layoutVault, home: { pos: v(0, -60, 0), yaw: 0, pitch: 0.35 } },
    timeline: { fn: layoutTimeline, home: { pos: v(-640, -60, -1250), yaw: 0, pitch: -0.08 } }
  };
  let layoutName = "clusters", layoutT = 1;
  function applyLayout(name, instant) {
    layoutName = name;
    const map = LAYOUTS[name].fn();
    nodes.forEach((n) => { n.from = Object.assign({}, n.pos); n.to = map.get(n); if (instant) n.pos = Object.assign({}, n.to); });
    layoutT = instant ? 1 : 0;
  }

  // ---------- Camera ----------
  const cam = { pos: v(0, 0, 0), yaw: 0, pitch: 0, fov: 60 };
  let flight = null;
  function basis() {
    const cp = Math.cos(cam.pitch);
    const f = v(Math.sin(cam.yaw) * cp, Math.sin(cam.pitch), Math.cos(cam.yaw) * cp);
    const r = v(Math.cos(cam.yaw), 0, -Math.sin(cam.yaw));
    const u = v(f.y * r.z - f.z * r.y, f.z * r.x - f.x * r.z, f.x * r.y - f.y * r.x);
    return { f, r, u };
  }
  function flyTo(pos, yaw, pitch, dur) {
    let dy = yaw - cam.yaw; while (dy > Math.PI) dy -= 2 * Math.PI; while (dy < -Math.PI) dy += 2 * Math.PI;
    flight = { p0: Object.assign({}, cam.pos), p1: pos, y0: cam.yaw, y1: cam.yaw + dy, a0: cam.pitch, a1: pitch, t: 0, dur: dur || 1.2 };
  }
  function flyToNode(n) {
    const target = n.to || n.pos;
    const d = sub(target, cam.pos), dist = len(d);
    const dir = dist > 1 ? scale(d, 1 / dist) : basis().f;
    const stand = 230 + n.size * 8, yaw = Math.atan2(dir.x, dir.z);
    let pos = sub(target, scale(dir, stand));
    // Keep the light clear of the info card on wide screens by shifting the camera left.
    if (W > 760) pos = sub(pos, scale(v(Math.cos(yaw), 0, -Math.sin(yaw)), (180 * stand) / focal));
    flyTo(pos, yaw, Math.asin(clamp(dir.y, -1, 1)), clamp(dist / 900, 0.7, 1.8));
  }
  function goHome(dur) { const h = LAYOUTS[layoutName].home; flyTo(Object.assign({}, h.pos), h.yaw, h.pitch, dur || 1.4); }

  // ---------- State ----------
  const hidden = new Set();
  let selected = null, hover = null, linkMode = "selected";
  const visible = (n) => !hidden.has(n.layer);

  // ---------- Rendering ----------
  let W = 0, H = 0, DPR = 1, focal = 1;
  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * DPR; canvas.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    focal = H / 2 / Math.tan((cam.fov * Math.PI) / 360);
  }
  window.addEventListener("resize", resize);

  const sprites = {};
  function sprite(color) {
    if (sprites[color]) return sprites[color];
    const c = document.createElement("canvas"); c.width = c.height = 64;
    const g = c.getContext("2d"), grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, "rgba(255,255,255,1)"); grd.addColorStop(0.12, color); grd.addColorStop(0.35, color + "55"); grd.addColorStop(1, color + "00");
    g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
    return (sprites[color] = c);
  }

  const dust = [];
  (function () { const r = seeded("dust"); for (let i = 0; i < 1400; i++) { const u = r() * 2 - 1, th = r() * Math.PI * 2, s = Math.sqrt(1 - u * u); dust.push({ d: v(s * Math.cos(th), u, s * Math.sin(th)), b: r() * r(), tw: r() * 6.28 }); } })();

  function project(p, B) {
    const d = sub(p, cam.pos), z = dot(d, B.f);
    if (z < 4) return null;
    return { x: W / 2 + (dot(d, B.r) * focal) / z, y: H / 2 - (dot(d, B.u) * focal) / z, z };
  }

  let projected = [];
  function draw(time) {
    const B = basis();
    // Sky
    const g = ctx.createLinearGradient(0, 0, 0, H);
    const horizon = clamp(0.5 + cam.pitch * 0.6, 0, 1);
    g.addColorStop(0, "#03050d"); g.addColorStop(horizon, "#0b1430"); g.addColorStop(1, "#04060e");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    for (const s of dust) {
      const z = dot(s.d, B.f); if (z < 0.05) continue;
      const x = W / 2 + (dot(s.d, B.r) * focal) / z, y = H / 2 - (dot(s.d, B.u) * focal) / z;
      if (x < 0 || y < 0 || x > W || y > H) continue;
      const a = 0.15 + s.b * 0.6 * (0.75 + 0.25 * Math.sin(time * 0.001 + s.tw));
      ctx.fillStyle = "rgba(220,225,255," + a.toFixed(3) + ")";
      ctx.fillRect(x, y, s.b > 0.6 ? 1.6 : 1, s.b > 0.6 ? 1.6 : 1);
    }

    // Project nodes
    projected = [];
    const P = new Map();
    for (const n of nodes) {
      if (!visible(n)) continue;
      const p = project(n.pos, B); if (!p) continue;
      p.n = n; p.r = Math.max(0.9, (n.size * focal) / p.z);
      P.set(n, p); projected.push(p);
    }

    const focus = selected || null;
    const near = focus ? focus.links : null;

    // Timeline axis
    if (layoutName === "timeline" && layoutT > 0.6) drawAxis(B, (layoutT - 0.6) / 0.4);

    // Canon chain: a faint thread through the books in order
    if (visible(books[0])) {
      ctx.strokeStyle = "rgba(244,213,141,0.10)"; ctx.lineWidth = 1; ctx.beginPath();
      let pen = false;
      for (const b of books) { const p = P.get(b); if (!p) { pen = false; continue; } if (pen) ctx.lineTo(p.x, p.y); else { ctx.moveTo(p.x, p.y); pen = true; } }
      ctx.stroke();
    }

    // Edges
    const drawEdge = (a, b, alpha, width) => {
      const pa = P.get(a), pb = P.get(b); if (!pa || !pb) return;
      ctx.globalAlpha = alpha; ctx.strokeStyle = a.color; ctx.lineWidth = width;
      ctx.beginPath(); ctx.moveTo(pa.x, pa.y); ctx.lineTo(pb.x, pb.y); ctx.stroke();
    };
    if (linkMode === "all") for (const [a, b] of edges) drawEdge(a, b, focus ? 0.05 : 0.12, 1);
    const hl = new Set([focus, hover].filter(Boolean));
    if (linkMode !== "none") hl.forEach((h) => h.links.forEach((m) => drawEdge(h, m, h === focus ? 0.55 : 0.35, h === focus ? 1.4 : 1)));
    ctx.globalAlpha = 1;

    // Nodes, far to near
    projected.sort((a, b) => b.z - a.z);
    for (const p of projected) {
      const n = p.n;
      let alpha = clamp(1.4 - p.z / 3200, 0.25, 1);
      if (layoutName === "timeline" && n.date == null) alpha *= 0.55;
      if (focus && n !== focus && !near.has(n)) alpha *= 0.3;
      const glow = Math.min(p.r * (n === hover || n === focus ? 7 : 5), 70);
      ctx.globalAlpha = alpha;
      ctx.drawImage(sprite(n.color), p.x - glow, p.y - glow, glow * 2, glow * 2);
      ctx.fillStyle = "#fffaf0"; ctx.beginPath(); ctx.arc(p.x, p.y, clamp(p.r * 0.45, 0.6, 9), 0, 6.283); ctx.fill();
      if (n === focus) { ctx.strokeStyle = n.color; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(p.x, p.y, Math.min(p.r * 2.4, 40) + 6 + Math.sin(time * 0.004) * 1.5, 0, 6.283); ctx.stroke(); }
      p.alpha = alpha;
    }
    ctx.globalAlpha = 1;
    drawLabels(focus, near);
  }

  function drawAxis(B, a) {
    const y = -150, ticks = [-4000, -3000, -2000, -1500, -1000, -500, -250, 0, 50, 100];
    const p0 = project(v(tx(-4200), y, 0), B), p1 = project(v(tx(100), y, 0), B);
    ctx.globalAlpha = 0.5 * a; ctx.strokeStyle = "#e9e4d6"; ctx.lineWidth = 1;
    if (p0 && p1) { ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke(); }
    ctx.font = "11px Georgia, serif"; ctx.fillStyle = "#9aa3b5"; ctx.textAlign = "center";
    for (const t of ticks) {
      const p = project(v(tx(t), y, 0), B); if (!p) continue;
      ctx.fillRect(p.x - 0.5, p.y - 4, 1, 8);
      ctx.fillText(t < 0 ? -t + " BC" : t === 0 ? "BC | AD" : "AD " + t, p.x, p.y + 18);
    }
    ctx.textAlign = "left"; ctx.globalAlpha = 1;
  }

  function drawLabels(focus, near) {
    const cand = [];
    for (const p of projected) {
      const n = p.n; let pri = 0;
      if (n === focus) pri = 100; else if (n === hover) pri = 90; else if (near && near.has(n)) pri = 50 + p.r; else if (p.r > 1.6) pri = p.r;
      else continue;
      if (focus && pri < 50 && pri < 6) continue;
      cand.push({ p, pri });
    }
    cand.sort((a, b) => b.pri - a.pri);
    const boxes = [];
    let count = 0;
    for (const { p, pri } of cand) {
      if (count > 70) break;
      const big = pri >= 90;
      ctx.font = (big ? "15px" : "12px") + " Georgia, serif";
      const w = ctx.measureText(p.n.title).width, x = p.x + Math.min(p.r * 1.6, 24) + 5, y = p.y + 4;
      const box = [x - 2, y - 13, x + w + 2, y + 4];
      if (!big && boxes.some((b) => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1])) continue;
      boxes.push(box); count++;
      ctx.globalAlpha = big ? 1 : clamp(p.alpha * 1.1, 0.35, 0.9);
      ctx.fillStyle = big ? "#fffaf0" : "#d9d6cc";
      ctx.fillText(p.n.title, x, y);
    }
    ctx.globalAlpha = 1;
  }

  // ---------- Loop ----------
  const keys = new Set();
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (layoutT < 1) {
      layoutT = Math.min(1, layoutT + dt / 1.4);
      const e = ease(layoutT);
      nodes.forEach((n) => (n.pos = lerpv(n.from, n.to, e)));
    }
    if (flight) {
      flight.t = Math.min(1, flight.t + dt / flight.dur);
      const e = ease(flight.t);
      cam.pos = lerpv(flight.p0, flight.p1, e); cam.yaw = lerp(flight.y0, flight.y1, e); cam.pitch = lerp(flight.a0, flight.a1, e);
      if (flight.t >= 1) flight = null;
    }
    if (keys.size) {
      const B = basis(), sp = (keys.has("shift") ? 1100 : 380) * dt;
      let m = v(0, 0, 0);
      if (keys.has("w") || keys.has("arrowup")) m = addv(m, B.f);
      if (keys.has("s") || keys.has("arrowdown")) m = sub(m, B.f);
      if (keys.has("d")) m = addv(m, B.r);
      if (keys.has("a")) m = sub(m, B.r);
      if (keys.has("r")) m = addv(m, v(0, 1, 0));
      if (keys.has("f")) m = sub(m, v(0, 1, 0));
      if (len(m) > 0) { cam.pos = addv(cam.pos, scale(norm(m), sp)); flight = null; }
      if (keys.has("q") || keys.has("arrowleft")) { cam.yaw -= 1.3 * dt; flight = null; }
      if (keys.has("e") || keys.has("arrowright")) { cam.yaw += 1.3 * dt; flight = null; }
    }
    draw(now);
    requestAnimationFrame(frame);
  }

  // ---------- Picking & pointer ----------
  function pick(x, y) {
    let best = null, bestD = Infinity;
    for (const p of projected) {
      if (p.alpha != null && p.alpha < 0.2) continue;
      const d = Math.hypot(p.x - x, p.y - y), hit = Math.max(9, p.r * 2 + 4);
      if (d < hit && d - p.z * 0.0005 < bestD) { best = p.n; bestD = d - p.z * 0.0005; }
    }
    return best;
  }
  const tip = $("tooltip");
  let drag = null;
  canvas.addEventListener("pointerdown", (e) => { canvas.setPointerCapture(e.pointerId); drag = { x: e.clientX, y: e.clientY, moved: false }; });
  canvas.addEventListener("pointermove", (e) => {
    if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) > 4) { drag.moved = true; canvas.classList.add("dragging"); }
      if (drag.moved) {
        cam.yaw -= dx * 0.004; cam.pitch = clamp(cam.pitch + dy * 0.004, -1.45, 1.45);
        drag.x = e.clientX; drag.y = e.clientY; flight = null;
      }
      return;
    }
    const n = pick(e.clientX, e.clientY);
    hover = n;
    canvas.classList.toggle("pointing", !!n);
    if (n && n !== selected) {
      tip.hidden = false; tip.textContent = n.title + " · " + layerByKey[n.layer].name;
      tip.style.left = e.clientX + 14 + "px"; tip.style.top = e.clientY + 14 + "px";
    } else tip.hidden = true;
  });
  canvas.addEventListener("pointerup", (e) => {
    if (drag && !drag.moved) { const n = pick(e.clientX, e.clientY); if (n) select(n, true); else select(null); }
    drag = null; canvas.classList.remove("dragging");
  });
  canvas.addEventListener("pointerleave", () => { hover = null; tip.hidden = true; });
  canvas.addEventListener("wheel", (e) => {
    e.preventDefault(); flight = null;
    const B = basis(); cam.pos = addv(cam.pos, scale(B.f, clamp(-e.deltaY, -200, 200) * 1.2));
  }, { passive: false });
  const nudge = (s) => { const B = basis(); flyTo(addv(cam.pos, scale(B.f, s)), cam.yaw, cam.pitch, 0.5); };
  $("zoom-in").onclick = () => nudge(260);
  $("zoom-out").onclick = () => nudge(-260);
  $("home").onclick = () => goHome();

  // ---------- Card ----------
  const card = $("card");
  function select(n, fly) {
    selected = n;
    if (!n) { card.hidden = true; history.replaceState(null, "", location.pathname + location.search); return; }
    if (hidden.has(n.layer)) { hidden.delete(n.layer); renderLayers(); }
    const L = layerByKey[n.layer];
    $("card-layer").innerHTML = `<span class="dot" style="color:${L.color};background:${L.color}"></span>${L.name}${n.section ? " · " + n.section : ""}`;
    $("card-title").textContent = n.title;
    $("card-meta").textContent = n.date != null ? fmtYear(n.date) : "";
    $("card-summary").textContent = n.summary;
    $("card-refs").textContent = n.refs ? "Read: " + n.refs : "";
    const box = $("card-links"); box.innerHTML = "";
    const groups = layers.map((l) => ({ l, items: [...n.links].filter((m) => m.layer === l.key) })).filter((g) => g.items.length);
    groups.forEach(({ l, items }) => {
      items.sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || (a.date ?? 0) - (b.date ?? 0) || a.title.localeCompare(b.title));
      const g = document.createElement("div"); g.className = "link-group";
      g.innerHTML = `<div>${l.name} (${items.length})</div>`;
      items.forEach((m) => {
        const b = document.createElement("button");
        b.innerHTML = `<span class="dot" style="color:${m.color};background:${m.color}"></span>`;
        b.appendChild(document.createTextNode(m.title));
        b.onclick = () => select(m, true);
        g.appendChild(b);
      });
      box.appendChild(g);
    });
    if (!groups.length) box.textContent = "No links yet.";
    card.hidden = false; card.scrollTop = 0;
    history.replaceState(null, "", "#" + encodeURIComponent(n.id));
    if (fly) flyToNode(n);
  }
  card.querySelector(".close").onclick = () => select(null);

  // ---------- Toolbar ----------
  const panels = ["arrange", "layers", "guide"];
  function togglePanel(name) {
    panels.forEach((p) => {
      const el = $("panel-" + p), btn = document.querySelector(`[data-panel="${p}"]`);
      const open = p === name && el.hidden;
      el.hidden = !open; btn.setAttribute("aria-pressed", open ? "true" : "false");
    });
  }
  document.querySelectorAll("[data-panel]").forEach((b) => (b.onclick = () => togglePanel(b.dataset.panel)));
  document.querySelectorAll('input[name="layout"]').forEach((r) => (r.onchange = () => { applyLayout(r.value); if (selected) setTimeout(() => flyToNode(selected), 50); else goHome(1.6); }));

  const MODES = ["selected", "all", "none"];
  $("btn-connect").onclick = function () { linkMode = MODES[(MODES.indexOf(linkMode) + 1) % 3]; this.textContent = "Links: " + linkMode; };

  function renderLayers() {
    const box = $("layer-list"); box.innerHTML = "";
    layers.forEach((l) => {
      const count = nodes.filter((n) => n.layer === l.key).length;
      const lab = document.createElement("label");
      lab.title = l.note;
      lab.innerHTML = `<input type="checkbox" ${hidden.has(l.key) ? "" : "checked"}><span class="dot" style="color:${l.color};background:${l.color}"></span>${l.name}<span class="count">${count}</span>`;
      lab.querySelector("input").onchange = (e) => {
        if (e.target.checked) hidden.delete(l.key); else hidden.add(l.key);
        if (selected && hidden.has(selected.layer)) select(null);
      };
      box.appendChild(lab);
    });
    const act = document.createElement("div"); act.className = "row-actions";
    const all = document.createElement("button"); all.textContent = "Show all"; all.onclick = () => { hidden.clear(); renderLayers(); };
    const none = document.createElement("button"); none.textContent = "Hide all"; none.onclick = () => { layers.forEach((l) => hidden.add(l.key)); select(null); renderLayers(); };
    act.append(all, none); box.appendChild(act);
  }

  // ---------- Search ----------
  const input = $("search"), results = $("results");
  let hits = [], active = 0;
  function runSearch() {
    const q = input.value.trim().toLowerCase();
    if (!q) { results.classList.remove("open"); hits = []; return; }
    hits = nodes.map((n) => {
      const t = n.title.toLowerCase();
      let s = t.startsWith(q) ? 3 : t.includes(q) ? 2 : (n.summary + " " + n.refs).toLowerCase().includes(q) ? 1 : 0;
      return { n, s };
    }).filter((h) => h.s).sort((a, b) => b.s - a.s || b.n.degree - a.n.degree).slice(0, 14).map((h) => h.n);
    active = 0; renderHits();
  }
  function renderHits() {
    results.innerHTML = "";
    if (!hits.length) { results.innerHTML = "<li><em>No matches</em></li>"; results.classList.add("open"); return; }
    hits.forEach((n, i) => {
      const li = document.createElement("li"); if (i === active) li.className = "active";
      li.innerHTML = `<span class="dot" style="color:${n.color};background:${n.color}"></span>`;
      li.appendChild(document.createTextNode(n.title));
      const s = document.createElement("small"); s.textContent = layerByKey[n.layer].name; li.appendChild(s);
      li.onmousedown = (e) => { e.preventDefault(); choose(n); };
      results.appendChild(li);
    });
    results.classList.add("open");
  }
  function choose(n) { select(n, true); input.value = ""; results.classList.remove("open"); input.blur(); }
  input.addEventListener("input", runSearch);
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { active = Math.min(hits.length - 1, active + 1); renderHits(); e.preventDefault(); }
    else if (e.key === "ArrowUp") { active = Math.max(0, active - 1); renderHits(); e.preventDefault(); }
    else if (e.key === "Enter" && hits[active]) choose(hits[active]);
    else if (e.key === "Escape") { input.value = ""; results.classList.remove("open"); input.blur(); }
  });
  input.addEventListener("blur", () => setTimeout(() => results.classList.remove("open"), 100));

  // ---------- Keyboard ----------
  const typing = () => document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName) && document.activeElement.type !== "checkbox" && document.activeElement.type !== "radio";
  window.addEventListener("keydown", (e) => {
    if (typing() || e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === "/") { e.preventDefault(); input.focus(); return; }
    if (k === "escape") { togglePanel(null); select(null); return; }
    if (k === "h") { goHome(); return; }
    if (["w", "a", "s", "d", "q", "e", "r", "f", "shift", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(k)) { keys.add(k); if (k.startsWith("arrow")) e.preventDefault(); }
  });
  window.addEventListener("keyup", (e) => keys.delete(e.key.toLowerCase()));
  window.addEventListener("blur", () => keys.clear());

  // ---------- Start ----------
  resize();
  renderLayers();
  applyLayout("clusters", true);
  const h = LAYOUTS.clusters.home;
  cam.pos = addv(h.pos, v(0, 300, -900)); cam.yaw = h.yaw; cam.pitch = h.pitch;
  goHome(2.2);
  const start = decodeURIComponent(location.hash.slice(1));
  if (byId.has(start)) setTimeout(() => select(byId.get(start), true), 600);
  requestAnimationFrame(frame);

  // Exposed for debugging in the console.
  window.firmament = { nodes, edges, select: (id) => select(byId.get(id), true), cam };
})();
