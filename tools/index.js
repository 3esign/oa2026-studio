#!/usr/bin/env node
'use strict';
// node tools/index.js
// Reads every dossier, refuses to build if any is invalid, and writes:
//   build/index.json   one file a viewer or studio can load
//   POPIS_TVRDNJI.md   the inventory of claims by status: what is solid, what needs checking
const fs = require('fs');
const path = require('path');
const { ROOT, CORE_KEYS, STATUSES, listSiteFiles, validateSite, isStale, isCurrent } = require('./lib');

const files = listSiteFiles();
const sites = [];
let invalid = 0;
for (const f of files) {
  const d = JSON.parse(fs.readFileSync(f, 'utf8'));
  const { errors } = validateSite(d, path.basename(f));
  if (errors.length) { console.error(`${path.basename(f)}: ${errors.length} error(s). Run node tools/validate.js`); invalid++; }
  sites.push(d);
}
if (invalid) process.exit(1);

const count = (arr, f) => arr.reduce((a, x) => { const k = f(x); a[k] = (a[k] || 0) + 1; return a; }, {});
const srcOf = (d) => new Map(d.sources.map((s) => [s.id, s]));

// ---------- index.json ----------
const claims = [];
const timeline = [];
const sourcesByUrl = new Map();
const actors = new Map();
const precedents = new Map();
let lastChecked = '';

for (const d of sites) {
  const src = srcOf(d);
  const refs = (ids) => (ids || []).map((id) => ({ id, title: src.get(id).title, publisher: src.get(id).publisher, url: src.get(id).url, published: src.get(id).published }));
  for (const s of d.sources) {
    const e = sourcesByUrl.get(s.url) || { url: s.url, title: s.title, publisher: s.publisher, published: s.published, kind: s.kind, lang: s.lang, sites: [] };
    if (!e.sites.includes(d.id)) e.sites.push(d.id);
    sourcesByUrl.set(s.url, e);
  }
  for (const c of d.claims) {
    if (c.checked > lastChecked) lastChecked = c.checked;
    claims.push({
      site: d.id, key: c.key, group: c.key.split('.')[0], core: CORE_KEYS.includes(c.key), label: c.label, text: c.text,
      value: c.value === undefined ? null : c.value, asOf: c.asOf || null, checked: c.checked, status: c.status,
      current: isCurrent(c), stale: isStale(c), basis: c.basis || null, attributedTo: c.attributedTo || null, note: c.note || null,
      sources: refs(c.sources), variants: (c.variants || []).map((v) => ({ text: v.text, sources: refs(v.sources) })),
      crossChecked: d.provenance.crossChecked.includes(c.key)
    });
  }
  for (const e of d.timeline) timeline.push({ site: d.id, date: e.date, dateText: e.dateText || null, text: e.text, kind: e.kind, status: e.status, basis: e.basis || null, sources: refs(e.sources) });
  for (const a of d.actors) {
    const e = actors.get(a.id) || { id: a.id, name: a.name, kind: a.kind, sites: [] };
    e.sites.push({ site: d.id, role: a.role, name: a.name });
    actors.set(a.id, e);
  }
  for (const p of d.precedents) {
    const k = p.name.toLowerCase();
    const e = precedents.get(k) || { name: p.name, place: p.place, sites: [] };
    e.sites.push({ site: d.id, relevance: p.relevance, status: p.status, sources: refs(p.sources) });
    precedents.set(k, e);
  }
}
timeline.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));

const siteSummary = sites.map((d) => {
  const mine = claims.filter((c) => c.site === d.id);
  return {
    id: d.id, names: d.names, typology: d.typology, summary: d.summary, location: d.location,
    counts: { claims: mine.length, byStatus: count(mine, (c) => c.status), stale: mine.filter((c) => c.stale).length, events: d.timeline.length, actors: d.actors.length, sources: d.sources.length, media: d.media.length },
    core: Object.fromEntries(CORE_KEYS.map((k) => { const c = mine.find((x) => x.key === k); return [k, { text: c.text, value: c.value, status: c.status, stale: c.stale, asOf: c.asOf }]; })),
    sensitivities: d.sensitivities, open: d.open, media: d.media, provenance: d.provenance
  };
});

const index = {
  schema: 'site-index/1',
  asOf: lastChecked,
  coreKeys: CORE_KEYS,
  statuses: STATUSES,
  sites: siteSummary,
  claims,
  timeline,
  actors: [...actors.values()].sort((a, b) => b.sites.length - a.sites.length || a.id.localeCompare(b.id)),
  precedents: [...precedents.values()].sort((a, b) => a.name.localeCompare(b.name)),
  sources: [...sourcesByUrl.values()].sort((a, b) => a.publisher.localeCompare(b.publisher) || a.title.localeCompare(b.title))
};
fs.mkdirSync(path.join(ROOT, 'build'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'build', 'index.json'), JSON.stringify(index, null, 1) + '\n');

// ---------- POPIS_TVRDNJI.md ----------
const L = [];
const total = count(claims, (c) => c.status);
const n = (o, k) => o[k] || 0;
L.push('# Popis tvrdnji');
L.push('');
L.push(`Generisano iz \`data/sites/*.json\` komandom \`node tools/index.js\`. Stanje provere: ${lastChecked}. Ne uređuje se ručno.`);
L.push('');
L.push('Status važi za tvrdnju, ne za lokaciju. Statusi su prvo preneti iz beleški istraživanja od 2. 12. 2026. Zatim su izvori stvarno otvoreni u četiri kruga provere (2–3. 12. 2026): neproverene i sporne tvrdnje, potvrđene tvrdnje sa izvorom pripisanim po temi, svi događaji na vremenskoj osi i zastarele tvrdnje o sadašnjem stanju. „Potvrđeno“ znači da otvoreni izvor to navodi. Veza „matched“ znači da izvor nije vezan za tvrdnju u belešci; takvih je još nekoliko, uglavnom kod zaključaka.');
L.push('');
L.push('## Zbir');
L.push('');
L.push('| Lokacija | Tvrdnji | Potvrđeno | Sporno | Izvedeno | Neprovereno | Nedostaje | Zastarelo | Izvor pripisan po temi | Događaja | Izvora |');
L.push('|---|---|---|---|---|---|---|---|---|---|---|');
for (const s of siteSummary) {
  const mine = claims.filter((c) => c.site === s.id);
  const b = s.counts.byStatus;
  L.push(`| ${s.names.sr} | ${mine.length} | ${n(b, 'confirmed')} | ${n(b, 'disputed')} | ${n(b, 'inferred')} | ${n(b, 'unverified')} | ${n(b, 'missing')} | ${s.counts.stale} | ${mine.filter((c) => c.status === 'confirmed' && c.basis === 'matched').length} | ${s.counts.events} | ${s.counts.sources} |`);
}
L.push(`| **Ukupno** | **${claims.length}** | **${n(total, 'confirmed')}** | **${n(total, 'disputed')}** | **${n(total, 'inferred')}** | **${n(total, 'unverified')}** | **${n(total, 'missing')}** | **${claims.filter((c) => c.stale).length}** | **${claims.filter((c) => c.status === 'confirmed' && c.basis === 'matched').length}** | **${timeline.length}** | **${index.sources.length}** |`);
L.push('');
L.push('- **Zastarelo:** tvrdnja o sadašnjem stanju čiji je najnoviji dokaz stariji od 18 meseci.');
L.push('- **Izvor pripisan po temi:** potvrđena tvrdnja kojoj je izvor dodeljen sa spiska izvora lokacije jer pokriva temu; beleška nije zapisala vezu tvrdnje i izvora. To je prvi red za ponovnu proveru.');
L.push(`- **Nezavisno proverene tvrdnje:** ${claims.filter((c) => c.crossChecked).map((c) => `\`${c.site}/${c.key}\``).join(', ') || 'nijedna'}.`);
L.push('');
const link = (r) => `[${r.publisher}${r.published ? ', ' + r.published : ''}](${r.url})`;
const section = (title, pick, render) => {
  L.push(`## ${title}`);
  L.push('');
  let any = false;
  for (const s of siteSummary) {
    const mine = claims.filter((c) => c.site === s.id && pick(c));
    if (!mine.length) continue;
    any = true;
    L.push(`### ${s.names.sr}`);
    L.push('');
    for (const c of mine) render(c);
    L.push('');
  }
  if (!any) { L.push('Nema.'); L.push(''); }
};
section('Sporno: izvori se ne slažu', (c) => c.status === 'disputed', (c) => {
  L.push(`- **${c.label}** (\`${c.key}\`): ${c.text}`);
  for (const v of c.variants) L.push(`  - ${v.text}${v.sources.length ? ' ' + v.sources.map(link).join(', ') : ' *(bez izvora)*'}`);
  if (c.note) L.push(`  - Napomena: ${c.note}`);
});
section('Nedostaje: poznate praznine', (c) => c.status === 'missing', (c) => L.push(`- **${c.label}** (\`${c.key}\`): ${c.text}`));
section('Neprovereno: tvrdi se, izvor nije nađen ili nije zapisan', (c) => c.status === 'unverified', (c) => L.push(`- **${c.label}** (\`${c.key}\`): ${c.text}${c.note ? ' — ' + c.note : ''}`));
section('Izvedeno: zaključak, ne navod izvora', (c) => c.status === 'inferred', (c) => L.push(`- **${c.label}** (\`${c.key}\`): ${c.text}`));
section('Zastarelo: sadašnje stanje sa dokazom starijim od 18 meseci', (c) => c.stale, (c) => L.push(`- **${c.label}** (\`${c.key}\`), dokaz iz ${c.asOf}: ${c.text}`));

L.push('## Presedani bez proverenog izvora');
L.push('');
const unv = index.precedents.filter((p) => p.sites.every((s) => s.status !== 'confirmed'));
L.push(unv.length ? unv.map((p) => `${p.name} (${p.place})`).join('; ') + '.' : 'Nema.');
L.push('');
L.push(`Potvrđenih presedana: ${index.precedents.length - unv.length} od ${index.precedents.length}.`);
L.push('');
L.push('## Akteri na više lokacija');
L.push('');
const shared = index.actors.filter((a) => a.sites.length > 1);
if (!shared.length) L.push('Nema.');
for (const a of shared) L.push(`- **${a.name}** (\`${a.id}\`): ${a.sites.map((s) => s.site).join(', ')}`);
L.push('');
L.push('## Izvori koje deli više lokacija');
L.push('');
const sharedSrc = index.sources.filter((s) => s.sites.length > 1);
if (!sharedSrc.length) L.push('Nema.');
for (const s of sharedSrc) L.push(`- [${s.publisher}: ${s.title}](${s.url}): ${s.sites.join(', ')}`);
L.push('');
fs.writeFileSync(path.join(ROOT, 'POPIS_TVRDNJI.md'), L.join('\n'));

console.log(`build/index.json: ${sites.length} sites, ${claims.length} claims, ${timeline.length} events, ${index.actors.length} actors, ${index.sources.length} sources`);
console.log(`status: ${STATUSES.map((s) => `${n(total, s)} ${s}`).join(', ')}; stale: ${claims.filter((c) => c.stale).length}`);
console.log('POPIS_TVRDNJI.md written');
