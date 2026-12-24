# Church History Timeline

Nearly 2,000 years of church history as lights on one timeline: 191 events from Pentecost to 2026, 121 places, 68 people and 29 stories that link events across the centuries.

It is a companion to the Bible Timeline, in the same style. It uses no libraries and works offline. Only the ESV.org, Wikipedia and map links need the internet.

## Run it

Double-click `index.html`. Nothing needs installing. On Windows, double-click `Make desktop shortcut.bat` to put it on your desktop with its icon.

## Use it

| Action | How |
| --- | --- |
| Move | Swipe, drag or scroll |
| Zoom | Pinch, + and −, or Ctrl and scroll; ↔ shows everything |
| Open an event | Tap a light, or search for a word or a year |
| See only the milestones | Key events |
| Line events up by theme | By theme |
| Follow one thread, such as the English Bible | Stories |
| Browse landmarks and what is there today | Places |
| Step through in date order | Previous and Next, or the arrow keys |
| Hide people and world events | People |

## Dates and choices

- A ring marks a traditional or disputed date. Each event says how sure its date is.
- Pentecost is placed in AD 30 to match the Bible Timeline.
- Spacing is not to scale. Busy years are stretched and quiet ones squeezed.
- The aim is to be fair to Orthodox, Catholic and Protestant churches and to every continent, with extra room for Britain and evangelical history.
- Notes are short study aids. Check a fuller source before quoting them.

## Change it

All dates and notes are plain text lines in `data.js`, with the format explained above each list. After editing, run `node tools/check-data.js` (needs [Node.js](https://nodejs.org)). It checks that every link, date and code still works.
