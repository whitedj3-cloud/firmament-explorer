# Firmament Explorer

An offline, interactive star map of the Bible. Every light in the sky is a topic: a book, person, place, event, theme, Hebrew or Greek word, or sacred object. Lines link related topics. Click a light to read a short note, see the passages to read, and jump to its neighbours.

Inspired by the idea behind The Anselm Project's *Firmament* (a knowledge map you fly through), but written from scratch: its own code, design and text, with no external libraries, fonts or network calls.

## Run it locally

You need nothing but a modern browser.

**Option 1: just open it.** Double-click `index.html` (or drag it into a browser window). It works straight from disk, with no internet connection.

**Option 2: serve it** (handy for sharing on your home network or a tablet):

```bash
cd firmament-explorer
python3 -m http.server 8000
# then open http://localhost:8000
```

Any static file server works (`npx serve`, etc.).

## Using it

| Action | How |
| --- | --- |
| Turn your view | Drag |
| Fly forward or back | Scroll, or the + / − buttons |
| Fly | W A S D (hold Shift to go faster) |
| Turn | Q E (or arrow keys) |
| Rise / sink | R F |
| Open a topic | Click a light, or search (press `/`) |
| Fly home | H, or the ⌂ button |
| Close things | Esc |

Toolbar:

- **Arrange**: *Constellations* (each layer its own cluster around a ring of the 66 books), *The vault* (every light on a dome around you), or *Timeline* (dated people and events left to right; undated topics in bands below).
- **Layers**: show or hide each kind of topic.
- **Links**: cycle between links for the selected light, all links, or none.
- **Guide**: the controls, in the app.

Links to a topic can be shared: the address bar updates to e.g. `index.html#david`.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Page structure |
| `style.css` | Look and layout |
| `app.js` | The 3D star map, controls, search and info card |
| `data.js` | All topics and their links (edit this to add your own) |
| `tools/check-data.js` | Checks the data for duplicate ids and broken links |

## Adding or editing topics

Open `data.js`. Each entry looks like:

```js
{ id: "hannah", t: "Hannah", s: "One-line summary.", r: "1 Samuel 1–2", d: -1100, l: ["1sa", "samuel", "prayer"] }
```

- `id`: unique, lower case
- `t`: title, `s`: summary, `r`: passages to read
- `d`: approximate year (negative for BC; optional, used by the Timeline)
- `l`: ids this topic links to. Links work both ways, so list each once.

Books are one line each: `"id|Title|Section|Summary"`.

After editing, check the data (needs [Node.js](https://nodejs.org)):

```bash
node tools/check-data.js
```

## Notes

- Summaries are short study notes, not Scripture text. Read the passages themselves.
- Early dates are approximate, traditional and often disputed. They're there to orient you.
- The current dataset has 234 topics and about 800 links.

## Bible Timeline

The [`timeline`](timeline/) folder holds a companion app: every chapter of the Bible placed by date. Open `timeline/index.html`.

The [`atlas`](atlas/) folder holds another: the places, journeys and kingdoms of the Bible on a relief map. Open `atlas/index.html`.
