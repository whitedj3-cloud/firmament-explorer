"""Writes places.js, lines.js and text.js from open data. The app itself does not need this.

Usage: python3 tools/build-places.py SOURCES
Needs: pip install shapely
SOURCES is a folder holding
  ancient.jsonl, obg/geometry/   github.com/openbibleinfo/Bible-Geocoding-Data (CC BY 4.0)
  awmc/Cultural-Data/            github.com/AWMC/geodata (ODbL 1.0)
  ne_10m_rivers_lake_centerlines.json   naturalearthdata.com (public domain)
  BSB.json                       github.com/scrollmapper/bible_databases (public domain text)
"""
import collections, json, math, re, sys
from pathlib import Path
from shapely.geometry import Polygon, box, shape
from shapely.ops import linemerge, unary_union

SRC, OUT = Path(sys.argv[1]), Path(__file__).resolve().parent.parent
BOOKS = "Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal Matt Mark Luke John Acts Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev".split()
KINDS = {
    "land": {"region", "people group", "natural area", "forest", "district in settlement"},
    "water": {"river", "body of water", "spring", "pool", "wadi", "well", "canal", "ford"},
    "hill": {"mountain", "hill", "mountain range", "mountain ridge", "cliff", "rock", "mountain pass", "promontory"},
    "valley": {"valley"}, "camp": {"campsite"}, "island": {"island"},
    "site": {"gate", "structure", "tree", "road", "altar", "field", "garden", "hall", "stone heap", "room", "fortification", "mine"},
}


def km(a, b):
    r = math.radians
    h = math.sin(r(b[1] - a[1]) / 2) ** 2 + math.cos(r(a[1])) * math.cos(r(b[1])) * math.sin(r(b[0] - a[0]) / 2) ** 2
    return 12742 * math.asin(math.sqrt(h))


def plain(text):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", text or "")).replace("|", "/").replace(";", ",").strip()


def kind_of(types):
    for t in types:
        for kind, group in KINDS.items():
            if t in group:
                return kind
    return "town"


def refs(verses):
    kept = [v for v in verses if "esv" in v.get("translations", []) or len(v.get("translations", [])) >= 4] or verses
    by = collections.OrderedDict()
    for v in sorted(kept, key=lambda v: v["sort"]):
        b, c, n = v["osis"].split(".")
        by.setdefault(b, []).append(f"{c}:{n}")
    return ";".join(f"{b} {','.join(vs)}" for b, vs in by.items())


lines, verses_used = [], set()
for a in map(json.loads, open(SRC / "ancient.jsonl", encoding="utf8")):
    if not a.get("verses"):
        continue
    sites = []
    for ident in a["identifications"]:
        for r in (ident.get("resolutions") or [])[:1]:
            if r.get("lonlat"):
                sites.append([ident["score"]["time_total"] / 10, plain(ident["description"]), tuple(map(float, r["lonlat"].split(",")))])
    if not sites:
        continue
    score, modern, at = sites[0]
    # Votes for sites close together count as votes for one place.
    near = 10 if kind_of(a["types"]) in ("land", "camp", "valley") else 3
    sure = round(max(1, min(100, sum(max(0, s[0]) for s in sites if km(s[2], at) <= near))))
    others = [s for s in sites[1:] if km(s[2], at) > near and s[0] >= 3][:4]
    name = re.sub(r" \d+$", "", a["friendly_id"])
    text = refs(a["verses"])
    for part in text.split(";"):
        b, vs = part.split(" ")
        verses_used.update((b, *map(int, v.split(":"))) for v in vs.split(","))
    lines.append("|".join([
        a["url_slug"], name.replace("'", "’"), kind_of(a["types"]), f"{at[0]:.4f},{at[1]:.4f}", str(sure), modern,
        ";".join(f"{round(max(1, s[0]))}~{s[2][0]:.3f},{s[2][1]:.3f}~{s[1]}" for s in others), text]))
(OUT / "places.js").write_text(
    "/* Places of the Bible, adapted from OpenBible.info Bible Geocoding Data, CC BY 4.0. Made by tools/build-places.py.\n"
    "   id | name | kind | lon,lat | how sure, out of 100 | modern place | other proposals | passages */\n"
    "window.PLACES = `\n" + "\n".join(lines) + "\n`;\n", encoding="utf8")
print(len(lines), "places")

# The verses quoted by the journeys in data.js.
for line in re.search(r"journeys: `(.*?)`", (OUT / "data.js").read_text(encoding="utf8"), re.S).group(1).split("\n"):
    if line and line[0] not in "#>":
        b, cv = line.split("|")[1].split(" ")
        verses_used.add((b, *map(int, cv.split(":"))))
bible = json.load(open(SRC / "BSB.json", encoding="utf8"))["books"]
out = []
for i, b in enumerate(BOOKS):
    text = {(c["chapter"], v["verse"]): v["text"].strip() for c in bible[i]["chapters"] for v in c["verses"]}
    out += [f"{b} {c}:{v}|{text[c, v]}" for (bb, c, v) in sorted(x for x in verses_used if x[0] == b) if text.get((c, v))]
(OUT / "text.js").write_text("/* Berean Standard Bible, public domain. Made by tools/build-places.py. */\nwindow.VERSES = "
                             + json.dumps("\n".join(out), ensure_ascii=False).replace("\\n", "\\n\\\n") + ";\n", encoding="utf8")
print(len(out), "verses; missing", sorted(verses_used - {(l.split(" ")[0], *map(int, l.split(" ", 1)[1].split("|")[0].split(":"))) for l in out}))

# Rivers, roads and borders: flat lists of lon, lat in thousandths of a degree.
WORLD = box(-8, 11.5, 57, 47.5)


def flat(coords):
    return [round(n * 1000) for p in coords for n in p[:2]]


def parts(geom):
    return [g for g in getattr(geom, "geoms", [geom]) if g.geom_type == "LineString" and len(g.coords) > 1]


def merged(geoms, tolerance):
    g = unary_union([x for x in geoms if x.intersects(WORLD)]).intersection(WORLD)
    g = linemerge([p for p in parts(g)])
    return [flat(p.coords) for p in parts(g.simplify(tolerance))]


near_rivers = {"ga8da80": 2, "ged46ab": 1, "g907409": 1, "g44bf0c": 1, "gc495b5": 1, "g834302": 0, "g7e82a5": 0, "gd3a612": 0, "gc59e55": 1, "g3513e7": 1, "g652f35": 0}
lake = box(35.50, 32.71, 35.66, 32.89)  # the Jordan is not drawn across the Sea of Galilee
rivers = []
for gid, big in near_rivers.items():
    j = json.load(open(SRC / f"obg/geometry/{gid}.simplified.geojson"))
    geoms = [shape(f["geometry"]) for f in j.get("features", [j])]
    rivers += [[big, p] for g in geoms for p in merged([g.difference(lake)], 0.0015)]
land = box(34.2, 30.0, 36.6, 33.45)
modern = {"Suez Canal"}
for f in json.load(open(SRC / "ne_10m_rivers_lake_centerlines.json"))["features"]:
    p = f["properties"]
    if f["geometry"] and p["scalerank"] <= 6 and p["featurecla"] in ("River", "Lake Centerline") and p.get("name") not in modern:
        g = shape(f["geometry"])
        if g.intersects(WORLD):
            rivers += [[2 if p["scalerank"] <= 3 or p.get("name") in ("Nile", "Euphrates", "Tigris") else 1, q] for q in merged([g.difference(land)], 0.008)]
C = SRC / "awmc/Cultural-Data"
roads = {"1": [], "0": []}
for f in json.load(open(C / "roads/roads.geojson"))["features"]:
    if f["geometry"] and f["properties"]["Major_or_M"] in roads:
        roads[f["properties"]["Major_or_M"]].append(shape(f["geometry"]))
shapes = {}
S = C / "political_shading"
poly = lambda text: Polygon([tuple(map(float, p.split(","))) for p in text.split()])
# Ascalon stayed a free city, so it is cut out of the Hasmonean kingdom and Herod's. Drawn by hand.
ascalon = poly("34.40,31.59 34.40,31.75 34.55,31.74 34.63,31.70 34.65,31.63 34.60,31.58 34.50,31.57")
for name, file, tol in (("persia", "persian_extent/extent_of_the_persian_empire", 0.04), ("alexander", "alexanders_empire/alexanders_empire", 0.04),
                        ("hasmonean", "hasmonean/hasmonean_kingdom", 0.004), ("herod", "herod/herods_kingdom", 0.004)):
    g = unary_union([shape(f["geometry"]).buffer(0) for f in json.load(open(S / f"{file}.geojson"))["features"] if f["geometry"]])
    if name in ("hasmonean", "herod"):
        g = g.difference(ascalon)
    g = g.intersection(box(-8, 11.5, 60, 48)).simplify(tol)
    shapes[name] = [flat(p.exterior.coords) for p in getattr(g, "geoms", [g]) if p.area > (0.02 if tol > 0.01 else 0.001)]
# The lands of Jesus' day: Herod's kingdom as the source draws it, cut where it was divided after his death.
# The cuts are drawn by hand from Josephus and the cities of the Decapolis.
herod = unary_union([shape(f["geometry"]).buffer(0) for f in json.load(open(S / "herod/herods_kingdom.geojson"))["features"]])
decapolis = poly("35.42,32.42 35.44,32.56 35.56,32.62 35.575,32.70 35.62,32.72 35.64,32.81 35.75,32.82 35.9,32.74 36.2,32.62 36.15,32.2 36.1,31.9 35.95,31.85 35.87,31.95 35.8,32.1 35.72,32.36 35.66,32.40 35.56,32.38")
gaza = poly("34.1,31.2 34.1,31.6 34.5,31.6 34.6,31.45 34.5,31.25").union(ascalon)
rest = herod.difference(decapolis).difference(gaza)
cuts = {
    "judea": "34.0,31.0 34.0,32.05 34.7,32.12 34.93,32.1 35.25,32.07 35.55,32.05 35.545,31.77 35.48,31.46 35.45,31.0",
    "samaria": "34.5,32.05 34.7,32.12 34.93,32.1 35.25,32.07 35.55,32.05 35.555,32.36 35.42,32.42 35.3,32.47 35.2,32.5 35.05,32.58 34.9,32.63 34.7,32.63",
    "galilee": "34.9,32.63 35.05,32.58 35.2,32.5 35.3,32.47 35.42,32.42 35.6,32.6 35.62,32.75 35.625,32.9 35.61,33.02 35.5,33.09 35.0,33.3",
    "perea": "35.545,31.77 35.55,32.05 35.555,32.42 35.8,32.42 36.2,31.95 36.0,31.3 35.573,31.40 35.5,31.5",
    "philip": "35.62,32.60 35.62,32.75 35.625,32.9 35.61,33.02 35.5,33.09 35.4,33.5 37.0,33.5 37.0,32.4 35.8,32.6",
}
lands = {k: rest.intersection(poly(v)) for k, v in cuts.items()}
held = unary_union([herod.difference(gaza), decapolis])
lands["decapolis"] = decapolis
lands["syria"] = unary_union([poly("34.7,32.63 34.9,32.63 35.6,32.7 36.0,33.0 36.6,32.9 36.9,33.4 36.8,33.9 36.4,34.6 35.4,34.6 34.9,33.3"), gaza]).difference(held)
lands["nabatea"] = poly("35.0,31.3 35.5,31.5 36.0,31.9 36.5,32.8 37.0,32.8 37.4,32.0 37.2,30.0 36.6,28.0 35.2,28.0 34.9,29.4 34.2,29.8 33.8,30.9 34.4,31.2").difference(held).difference(gaza)
lands = {f"jesus-{k}": g for k, g in lands.items()}
lands["judea"] = unary_union([lands[f"jesus-{k}"].buffer(0.004) for k in ("judea", "samaria", "galilee", "perea")]).buffer(-0.004)
for name, g in lands.items():
    g = g.simplify(0.003)
    shapes[name] = [flat(p.exterior.coords) for p in getattr(g, "geoms", [g]) if p.geom_type == "Polygon" and p.area > 0.002]
js = lambda v: json.dumps(v, separators=(",", ":"))
(OUT / "lines.js").write_text(
    "/* Rivers: OpenBible.info (OpenStreetMap, ODbL) and Natural Earth. Roads and borders: Ancient World Mapping Center, ODbL 1.0.\n"
    "   Numbers are lon, lat in thousandths of a degree. Made by tools/build-places.py. */\n"
    f"window.LINES = {{\nrivers: {js(rivers)},\nroads: {js(merged(roads['1'], .008))},\nlanes: {js(merged(roads['0'], .008))},\nshapes: {js(shapes)}\n}};\n")
print(len(rivers), "rivers;", {k: sum(map(len, v)) for k, v in shapes.items()})
