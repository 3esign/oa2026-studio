#!/usr/bin/env node
'use strict';
// Ask the dossiers a question from the terminal. Reads build/index.json (run node tools/index.js first).
//   node tools/query.js sites                      one line per site
//   node tools/query.js site <id>                  the core keys of one site
//   node tools/query.js compare <key> [id ...]     the same criterion across sites, with status and sources
//   node tools/query.js status <status> [id]       every claim with that status
//   node tools/query.js stale [id]                 present-state claims with old evidence
//   node tools/query.js actor <id>                 where an actor appears
//   node tools/query.js find <text>                search claims and events
const fs = require('fs');
const path = require('path');
const { ROOT } = require('./lib');

const file = path.join(ROOT, 'build', 'index.json');
if (!fs.existsSync(file)) { console.error('build/index.json is missing. Run: node tools/index.js'); process.exit(1); }
const ix = JSON.parse(fs.readFileSync(file, 'utf8'));
const [cmd, ...rest] = process.argv.slice(2);
const siteName = (id) => (ix.sites.find((s) => s.id === id) || { names: { sr: id } }).names.sr;
const tag = (c) => `[${c.status}${c.stale ? ', stale' : ''}${c.crossChecked ? ', cross-checked' : ''}]`;
const src = (list) => list.map((r) => `      ${r.publisher}${r.published ? ' ' + r.published : ''}: ${r.url}`).join('\n');
function show(c, withSite) {
  console.log(`${withSite ? siteName(c.site) + ' · ' : ''}${c.label} (${c.key}) ${tag(c)}${c.asOf ? ' as of ' + c.asOf : ''}`);
  console.log(`  ${c.text}`);
  if (c.attributedTo) console.log(`  attributed to: ${c.attributedTo}`);
  for (const v of c.variants) { console.log(`    - ${v.text}`); if (v.sources.length) console.log(src(v.sources)); else console.log('      (no source)'); }
  if (c.sources.length) console.log(`  sources (${c.basis}):\n${src(c.sources)}`);
  else if (!c.variants.length) console.log('  sources: none');
  if (c.note) console.log(`  note: ${c.note}`);
}
const needSite = (id) => { if (!ix.sites.some((s) => s.id === id)) { console.error(`Unknown site "${id}". Known: ${ix.sites.map((s) => s.id).join(', ')}`); process.exit(1); } };

if (cmd === 'sites') {
  for (const s of ix.sites) {
    const b = s.counts.byStatus;
    console.log(`${s.id.padEnd(16)} ${s.names.sr.padEnd(18)} ${s.typology.padEnd(18)} ${s.counts.claims} claims (${Object.entries(b).map(([k, v]) => v + ' ' + k).join(', ')}; ${s.counts.stale} stale)`);
  }
} else if (cmd === 'site') {
  needSite(rest[0]);
  const s = ix.sites.find((x) => x.id === rest[0]);
  console.log(`${s.names.sr} / ${s.names.en} — ${s.location.address}, ${s.location.municipality}\n${s.summary}\n`);
  for (const c of ix.claims.filter((x) => x.site === s.id && x.core)) { show(c, false); console.log(''); }
} else if (cmd === 'compare') {
  const key = rest[0];
  const ids = rest.slice(1);
  ids.forEach(needSite);
  const hits = ix.claims.filter((c) => c.key === key && (!ids.length || ids.includes(c.site)));
  if (!hits.length) {
    const keys = [...new Set(ix.claims.map((c) => c.key))].sort();
    console.error(`No claim with key "${key}". Core keys: ${ix.coreKeys.join(', ')}\nAll keys: ${keys.join(', ')}`);
    process.exit(1);
  }
  for (const c of hits) { show(c, true); console.log(''); }
  const absent = (ids.length ? ids : ix.sites.map((s) => s.id)).filter((id) => !hits.some((c) => c.site === id));
  if (absent.length) console.log(`No "${key}" claim recorded for: ${absent.join(', ')}`);
} else if (cmd === 'status' || cmd === 'stale') {
  const st = cmd === 'status' ? rest[0] : null;
  const id = cmd === 'status' ? rest[1] : rest[0];
  if (id) needSite(id);
  if (st && !ix.statuses.includes(st)) { console.error(`Status must be one of: ${ix.statuses.join(', ')}`); process.exit(1); }
  const hits = ix.claims.filter((c) => (st ? c.status === st : c.stale) && (!id || c.site === id));
  for (const c of hits) { show(c, true); console.log(''); }
  console.log(`${hits.length} claim(s)`);
} else if (cmd === 'actor') {
  const a = ix.actors.find((x) => x.id === rest[0]);
  if (!a) { console.error(`Unknown actor. Known: ${ix.actors.map((x) => x.id).join(', ')}`); process.exit(1); }
  console.log(`${a.name} (${a.kind})`);
  for (const s of a.sites) console.log(`  ${siteName(s.site)}: ${s.role}`);
} else if (cmd === 'find') {
  const q = rest.join(' ').toLowerCase();
  if (!q) { console.error('Give a text to search for.'); process.exit(1); }
  const hits = ix.claims.filter((c) => (c.text + ' ' + c.label + ' ' + (c.note || '') + ' ' + c.variants.map((v) => v.text).join(' ')).toLowerCase().includes(q));
  for (const c of hits) { show(c, true); console.log(''); }
  const ev = ix.timeline.filter((e) => e.text.toLowerCase().includes(q));
  for (const e of ev) console.log(`${siteName(e.site)} · ${e.date} [${e.status}] ${e.text}`);
  console.log(`${hits.length} claim(s), ${ev.length} event(s)`);
} else {
  console.log(fs.readFileSync(__filename, 'utf8').split('\n').slice(2, 10).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
  process.exit(cmd ? 1 : 0);
}
