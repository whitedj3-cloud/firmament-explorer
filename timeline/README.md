# Bible Timeline

Every chapter of the Bible as a light on one timeline: 404 passages, each with its date, the reason for that date, and what else was happening at the same time.

It is inspired by The Anselm Project's *Timeline*, with its own code, design, dates and notes. It uses no libraries and works offline. Only the ESV.org reading links need the internet.

## Run it

Double-click `index.html`. Nothing needs installing.

## Use it

| Action | How |
| --- | --- |
| Move | Swipe, drag or scroll |
| Zoom | Pinch, + and −, or Ctrl and scroll; ↔ shows everything |
| Open a passage | Tap a light, or search for `Isaiah 6`, `2 Sam 7:12` or a word |
| Step through in date order | Previous and Next, or the arrow keys |
| Compare accounts | Open a light; streams from each book that tells the event meet there |
| Line books up | By book |
| See one book | Books, then choose it |
| Jump to a period | Eras |
| Hide kings, people and world events | People |

## How dates were chosen

- Stories sit at the time they describe. Laws, prophecies, songs and letters sit when they were given or written.
- The framework is traditional: Hebrew genealogies, an exodus in 1446 BC, and the crucifixion in AD 30. Notes say where scholars commonly differ.
- A filled light has a date from the text or the order of the story. A ring marks a traditional, estimated or thematic placing.
- Spacing is not to scale. Busy years are stretched and quiet centuries squeezed.

## Change it

All dates and notes are plain text lines in `data.js`, with the format explained above each list. After editing, run `node tools/check-data.js` (needs [Node.js](https://nodejs.org)). It checks that all 1,189 chapters are still covered.
