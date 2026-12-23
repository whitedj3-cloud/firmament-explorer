# The Old Testament in the New

A map of how the New Testament uses the Old: 665 links (364 quotations and 301 allusions), each drawn as a coloured stream between two books. Open one to read both passages side by side, with a short note on how the text is used.

It is a companion to the Bible Timeline and the Church History Timeline, in the same style. It uses no libraries and works offline, including the Bible text. Only the ESV.org links need the internet.

## Run it

Double-click `index.html`. Nothing needs installing. On Windows, double-click `Make desktop shortcut.bat` to put it on your desktop with its icon.

## Use it

| Action | How |
| --- | --- |
| Open a link | Tap a stream or the light at either end, or search for a verse or word |
| Zoom | + and −, pinch, or Ctrl and scroll over the map; ↔ shows everything |
| Move when zoomed in | Scroll, swipe, drag or use the scroll bar |
| Open a book | Tap its name; it grows and only its streams stay lit |
| Follow one passage or theme, such as Psalm 110 | Threads |
| See how texts are used (fulfilment, pattern, teaching and so on) | Uses |
| See which chapters are used most | Most used |
| Count links between every pair of books | Grid |
| Hide the allusions | Quotations only |
| Step through | Previous and Next, or the arrow keys |

## Choices

- A quotation repeats or closely follows the Old Testament wording. An allusion echoes it. Published lists differ on where the line falls, and the allusions here are a selection.
- Each link has one use, the one that seems strongest. Many could fit more than one.
- Cards say so where the New Testament follows the Greek Old Testament, or joins texts together.
- Notes are short study aids. Check a fuller source before quoting them.

## Sources

- Bible text: Berean Standard Bible (public domain).
- References were compared with the cross-reference data from [openbible.info](https://www.openbible.info/labs/cross-references/) (CC BY).

## Change it

All links, notes and threads are plain text lines in `data.js`, with the format explained above each list. After editing, with [Node.js](https://nodejs.org) installed:

1. If you added a passage, run `node tools/build-text.js path/to/BSB.json` to fetch its verses. The script says where to get that file.
2. Run `node tools/check-data.js` to check that everything still fits together.
