#!/usr/bin/env node
// Validates data.js: unique ids, every link resolves. Usage: node tools/check-data.js
const fs = require("fs"), path = require("path"), vm = require("vm");
const src = fs.readFileSync(path.join(__dirname, "..", "data.js"), "utf8");
const sandbox = { window: {} };
vm.runInNewContext(src, sandbox);
const D = sandbox.window.FIRMAMENT_DATA;
const ids = new Map(); const errors = [];
const add = (id, where) => { if (ids.has(id)) errors.push(`duplicate id "${id}" (${where} and ${ids.get(id)})`); ids.set(id, where); };
D.books.forEach(b => add(b.split("|")[0], "scripture"));
const keys = ["people", "places", "events", "themes", "words", "objects"];
keys.forEach(k => D[k].forEach(n => { add(n.id, k); if (!n.t || !n.s) errors.push(`${n.id}: missing title/summary`); }));
keys.forEach(k => D[k].forEach(n => (n.l || []).forEach(t => { if (!ids.has(t)) errors.push(`${n.id} -> unknown "${t}"`); })));
const layerKeys = new Set(D.layers.map(l => l.key));
["scripture", ...keys].forEach(k => { if (!layerKeys.has(k)) errors.push(`no layer for ${k}`); });
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`OK: ${ids.size} entries, all links resolve.`);
