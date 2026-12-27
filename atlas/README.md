# Bible Atlas

The places of the Bible on a painted relief map: 1,278 places, 26 journeys and 13 eras, from Ur to Rome.

It is inspired by The Anselm Project's *Atlas*, with its own code, design, maps and notes. It uses no libraries and works offline, including the Bible text. Only the ESV.org links need the internet. It is a companion to the Bible Timeline and matches its dates.

## Run it

Double-click `index.html`. Nothing needs installing. On Windows, double-click `Make desktop shortcut.bat` to put it on your desktop with its icon.

## Use it

| Action | How |
| --- | --- |
| Move and zoom | Drag; wheel, pinch, or + and −. More places appear as you zoom in |
| Jump between maps | The land, Bible world |
| Open a place | Tap its mark or name, search for it, or use Places |
| Follow a journey | Journeys, then Previous and Next or the arrow keys |
| See who held the land | Eras |
| Map one book or chapter | Books, or search for `Acts 16` |
| Show Roman roads | Roman roads (solid for main roads, dashed for lesser ones) |
| Measure | Measure, then tap two or more points |
| Print | Print. It uses a light map to save ink; Light map shows the same on screen |

## Choices

- How sure each site is comes from OpenBible.info, which weighed many atlases and dictionaries: well established (75% and up), likely (40–74%) or uncertain. Other serious proposals are listed on the card and marked on the map.
- The exodus follows the traditional southern route, dated 1446 BC. Most of its camps are uncertain.
- Borders are approximate. Tribal lands are drawn by hand from the boundary and town lists in Joshua 13–19, and tested against where those towns lie. The lands of Jesus' day and the Roman provinces follow the Ancient World Mapping Center, with Herod's kingdom divided by hand from Josephus. Other kingdoms are drawn by hand. All were compared with Carl G. Rasmussen, *Zondervan Atlas of the Bible* (rev. ed., 2010); none of its maps or wording is used.
- An era shows the places named in the passages about that time, so a place can be missing from an era in which it existed.
- Coasts are drawn as they were about AD 200, the southern Dead Sea is filled and Lake Huleh is restored.
- Notes are short study aids. Check a fuller source before quoting them.

## Sources

- Places: adapted from [OpenBible.info Bible Geocoding Data](https://github.com/openbibleinfo/Bible-Geocoding-Data), CC BY 4.0.
- Relief: painted from [Terrain Tiles on AWS](https://registry.opendata.aws/terrain-tiles/) (SRTM, GMTED and ETOPO1, from NASA, USGS and NOAA).
- Coasts, Roman roads, and the Persian, Greek, Hasmonean and Herodian borders: [Ancient World Mapping Center](https://github.com/AWMC/geodata), ODbL 1.0. `lines.js` is offered under the same licence.
- Rivers: OpenStreetMap contributors (ODbL) by way of OpenBible.info, and Natural Earth (public domain).
- Bible text: Berean Standard Bible (public domain).

## Change it

Notes, journeys, eras and borders are plain text lines in `data.js`, with the format explained above each list. After editing, run `node tools/check-data.js` (needs [Node.js](https://nodejs.org)).

`places.js`, `lines.js` and `text.js` are made by `tools/build-places.py`; the script says which downloads it needs. Run it if you add a journey stop with a verse the atlas does not have yet.
