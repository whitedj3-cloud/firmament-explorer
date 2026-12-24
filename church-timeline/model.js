/* Turns the text tables in data.js into objects. Shared by the page and the checker. */
(function (root) {
  const rows = (s) => s.trim().split("\n").map((l) => l.split("|"));

  function build(raw) {
    const themes = rows(raw.themes).map(([id, name], order) => ({ id, name, order }));
    const eras = rows(raw.eras).map(([id, name, a, b, about]) => ({ id, name, start: +a, end: +b, about }));
    const places = rows(raw.places).map(([id, name, today]) => ({ id, name, today, events: [] }));
    const events = rows(raw.events).map(([id, title, date, theme, place, basis, key, what, why, look, bible], order) => {
      const [a, b] = date.split("..").map(Number);
      return { id, title, start: a, end: b === undefined ? a : b, theme, place, basis, key: key === "*", what, why, look: look || title, bible, order, stories: [] };
    });
    events.sort((p, q) => p.start - q.start || p.order - q.order);
    events.forEach((e, i) => { e.index = i; });
    const theme = Object.fromEntries(themes.map((t) => [t.id, t]));
    const place = Object.fromEntries(places.map((p) => [p.id, p]));
    const event = Object.fromEntries(events.map((e) => [e.id, e]));
    events.forEach((e) => { if (place[e.place]) place[e.place].events.push(e); });
    const stories = rows(raw.stories).map(([id, name, about, list]) => ({ id, name, about, ids: list.split(" ") }));
    stories.forEach((s) => {
      s.events = s.ids.map((id) => event[id]).filter(Boolean);
      s.events.forEach((e) => e.stories.push(s));
    });
    const people = rows(raw.people).map(([name, a, b, row, role, note]) => ({ name, start: +a, end: +b, row, role, note }));
    const world = rows(raw.world).map(([y, title]) => ({ year: +y, title }));
    return { themes, theme, eras, places, place, events, event, stories, people, world };
  }

  const year = (y) => `AD ${Math.floor(y)}`;
  function dateLabel(e) {
    const a = Math.floor(e.start), b = Math.floor(e.end);
    return `${e.basis === "D" ? "" : "about "}AD ${a}${a === b ? "" : `–${b}`}`;
  }

  const api = { build, year, dateLabel };
  if (typeof module !== "undefined") module.exports = api; else root.TimelineModel = api;
})(typeof window !== "undefined" ? window : globalThis);
