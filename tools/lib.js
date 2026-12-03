'use strict';
// Shared rules for site dossiers (schema site-dossier/1). No dependencies.
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SITES_DIR = path.join(ROOT, 'data', 'sites');

const GROUPS = ['identity', 'origin', 'protection', 'ownership', 'use', 'planning', 'condition', 'dimensions', 'fabric', 'dispute', 'access', 'memory', 'context'];
const CORE_KEYS = ['origin.built', 'origin.authors', 'origin.purpose', 'protection.status', 'ownership.owner', 'use.current', 'planning.status', 'condition.overall', 'dimensions.area', 'dispute.status', 'access.public'];
const VOLATILE = ['protection', 'ownership', 'use', 'planning', 'condition', 'dispute', 'access'];
const STATUSES = ['confirmed', 'disputed', 'inferred', 'unverified', 'missing'];
const BASES = ['cited', 'matched'];
const EVENT_KINDS = ['origin', 'construction', 'use', 'war', 'protection', 'ownership', 'planning', 'dispute', 'damage', 'memory', 'other'];
const ACTOR_KINDS = ['state', 'city', 'company', 'institution', 'civil', 'person', 'court', 'international'];
const SOURCE_KINDS = ['press', 'official', 'registry', 'scholarly', 'encyclopedia', 'institution', 'ngo', 'other'];
const VALUE_ENUMS = {
  'protection.status': { field: 'level', values: ['none', 'monument', 'within-ensemble', 'monument+ensemble', 'prior-protection-lapsed'] },
  'ownership.owner': { field: 'kind', values: ['state', 'city', 'private', 'mixed'] },
  'access.public': { field: 'level', values: ['open', 'exterior-only', 'by-arrangement', 'closed', 'unknown'] },
  'dispute.status': { field: 'level', values: ['none-known', 'dormant', 'active', 'in-court'] }
};
const STALE_MONTHS = 18;

const DATE_PART = '\\d{4}(-\\d{2}(-\\d{2})?)?';
const DATE_RE = new RegExp('^' + DATE_PART + '(/' + DATE_PART + ')?$');
const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const KEY_RE = /^([a-z]+)\.([a-z][A-Za-z0-9]*)$/;

const isDate = (s) => typeof s === 'string' && DATE_RE.test(s);
const isStr = (s) => typeof s === 'string' && s.trim().length > 0;

// Last day a (possibly partial, possibly ranged) date can mean, as a sortable number of months.
function monthsOf(date) {
  const last = String(date).split('/').pop();
  const [y, m] = last.split('-').map(Number);
  return y * 12 + (m ? m - 1 : 11);
}
// A claim ages only when it describes the present state: the core keys of the volatile groups, and any claim marked current.
function isCurrent(claim) {
  const group = String(claim.key).split('.')[0];
  return claim.current === true || (CORE_KEYS.includes(claim.key) && VOLATILE.includes(group));
}
function isStale(claim) {
  if (!isCurrent(claim) || !isDate(claim.asOf) || !isDate(claim.checked)) return false;
  if (claim.status === 'missing') return false;
  return monthsOf(claim.checked) - monthsOf(claim.asOf) > STALE_MONTHS;
}

function listSiteFiles() {
  if (!fs.existsSync(SITES_DIR)) return [];
  return fs.readdirSync(SITES_DIR).filter((f) => f.endsWith('.json')).sort().map((f) => path.join(SITES_DIR, f));
}
function loadSites() {
  return listSiteFiles().map((f) => JSON.parse(fs.readFileSync(f, 'utf8')));
}

function checkEvidence(o, where, srcIds, err, opts) {
  if (!STATUSES.includes(o.status)) err(`${where}: status "${o.status}" is not one of ${STATUSES.join(', ')}`);
  const src = o.sources;
  if (!Array.isArray(src)) { err(`${where}: sources must be an array`); return; }
  for (const id of src) if (!srcIds.has(id)) err(`${where}: source "${id}" is not in sources[]`);
  if (src.length && !BASES.includes(o.basis)) err(`${where}: basis must be "cited" or "matched" when sources are given`);
  if (!src.length && o.basis !== undefined) err(`${where}: basis given without sources`);
  if (o.status === 'confirmed' && !src.length) err(`${where}: confirmed needs at least one source`);
  if (o.status === 'missing' && src.length) err(`${where}: missing cannot carry sources; use unverified or disputed`);
  if (opts.variants) {
    const v = o.variants;
    if (o.status === 'disputed') {
      if (!Array.isArray(v) || v.length < 2) err(`${where}: disputed needs at least two variants`);
      else v.forEach((x, i) => {
        if (!isStr(x.text)) err(`${where}: variant ${i} has no text`);
        if (!Array.isArray(x.sources)) err(`${where}: variant ${i} sources must be an array`);
        else for (const id of x.sources) if (!srcIds.has(id)) err(`${where}: variant ${i} source "${id}" is not in sources[]`);
      });
    } else if (Array.isArray(v) && v.length) err(`${where}: variants only belong to disputed claims`);
  }
}

function validateSite(d, fileName) {
  const errors = [];
  const warnings = [];
  const err = (m) => errors.push(m);
  const warn = (m) => warnings.push(m);

  if (d.schema !== 'site-dossier/1') err('schema must be "site-dossier/1"');
  if (!isStr(d.id) || !SLUG_RE.test(d.id)) err('id must be a lowercase slug');
  if (fileName && d.id + '.json' !== fileName) err(`id "${d.id}" does not match file name ${fileName}`);
  if (!['en', 'sr'].includes(d.lang)) err('lang must be en or sr');
  if (!d.names || !isStr(d.names.sr) || !isStr(d.names.en)) err('names.sr and names.en are required');
  if (!isStr(d.typology)) err('typology is required');
  if (!isStr(d.summary)) err('summary is required');

  const L = d.location || {};
  for (const f of ['address', 'municipality', 'city', 'country', 'coordsBasis']) if (!isStr(L[f])) err(`location.${f} is required`);
  if (!Array.isArray(L.coords) || L.coords.length !== 2 || L.coords.some((n) => typeof n !== 'number')) err('location.coords must be [lat, lon]');
  else if (Math.abs(L.coords[0]) > 90 || Math.abs(L.coords[1]) > 180) err('location.coords out of range');
  if (!('geometry' in L)) err('location.geometry must be present (null when no boundary is drawn)');

  // sources
  const srcIds = new Set();
  const used = new Set();
  const urls = new Map();
  if (!Array.isArray(d.sources)) err('sources must be an array');
  for (const s of d.sources || []) {
    const w = `source "${s.id}"`;
    if (!isStr(s.id) || !SLUG_RE.test(s.id)) err(`${w}: id must be a lowercase slug`);
    if (srcIds.has(s.id)) err(`${w}: duplicate id`);
    srcIds.add(s.id);
    if (!isStr(s.title)) err(`${w}: title is required`);
    if (!isStr(s.publisher)) err(`${w}: publisher is required`);
    if (s.archive !== undefined && !/^https:\/\/web\.archive\.org\//.test(s.archive)) err(`${w}: archive must be a https://web.archive.org/ URL`);
    if (!isStr(s.url) || !/^https?:\/\//.test(s.url)) err(`${w}: url must be http(s)`);
    else { if (urls.has(s.url)) warn(`${w}: same url as "${urls.get(s.url)}"`); urls.set(s.url, s.id); }
    if (s.published !== null && !isDate(s.published)) err(`${w}: published must be a date or null`);
    if (!isDate(s.accessed)) err(`${w}: accessed must be a date`);
    if (!SOURCE_KINDS.includes(s.kind)) err(`${w}: kind "${s.kind}" is not one of ${SOURCE_KINDS.join(', ')}`);
    if (!isStr(s.lang)) err(`${w}: lang is required`);
  }
  const mark = (arr) => (arr || []).forEach((id) => used.add(id));

  // claims
  const keys = new Set();
  if (!Array.isArray(d.claims)) err('claims must be an array');
  for (const c of d.claims || []) {
    const w = `claim "${c.key}"`;
    const m = KEY_RE.exec(c.key || '');
    if (!m) err(`${w}: key must be group.leaf`);
    else if (!GROUPS.includes(m[1])) err(`${w}: group "${m[1]}" is not one of ${GROUPS.join(', ')}`);
    if (keys.has(c.key)) err(`${w}: duplicate key`);
    keys.add(c.key);
    if (!isStr(c.label)) err(`${w}: label is required`);
    if (c.current !== undefined && typeof c.current !== 'boolean') err(`${w}: current must be true or false`);
    if (!isStr(c.text)) err(`${w}: text is required`);
    if (!isDate(c.checked)) err(`${w}: checked must be a date`);
    if (c.status !== 'missing' && !isDate(c.asOf)) err(`${w}: asOf must be a date`);
    if (c.asOf !== undefined && c.asOf !== null && !isDate(c.asOf)) err(`${w}: asOf is not a valid date`);
    checkEvidence(c, w, srcIds, err, { variants: true });
    mark(c.sources);
    (c.variants || []).forEach((v) => mark(v.sources));
    const en = VALUE_ENUMS[c.key];
    if (en) {
      if (!c.value || typeof c.value !== 'object') err(`${w}: value object is required for this key`);
      else if (!en.values.includes(c.value[en.field])) err(`${w}: value.${en.field} "${c.value[en.field]}" is not one of ${en.values.join(', ')}`);
    }
    if (c.key === 'dimensions.area' && (!c.value || !('ha' in c.value) || (c.value.ha !== null && typeof c.value.ha !== 'number'))) err(`${w}: value.ha must be a number or null`);
    if (c.status === 'confirmed' && c.basis === 'matched') warn(`${w}: confirmed, but the source was matched by topic, not cited next to the claim`);
    if (isStale(c)) warn(`${w}: stale (evidence from ${c.asOf})`);
  }
  for (const k of CORE_KEYS) if (!keys.has(k)) err(`core key "${k}" is absent (add it with status "missing" if nothing is known)`);

  // timeline
  if (!Array.isArray(d.timeline)) err('timeline must be an array');
  (d.timeline || []).forEach((e, i) => {
    const w = `timeline[${i}] (${e.date})`;
    if (!isDate(e.date)) err(`${w}: date is not valid`);
    if (!isStr(e.text)) err(`${w}: text is required`);
    if (!EVENT_KINDS.includes(e.kind)) err(`${w}: kind "${e.kind}" is not one of ${EVENT_KINDS.join(', ')}`);
    checkEvidence(e, w, srcIds, err, { variants: false });
    mark(e.sources);
  });

  // actors
  const actorIds = new Set();
  if (!Array.isArray(d.actors)) err('actors must be an array');
  for (const a of d.actors || []) {
    const w = `actor "${a.id}"`;
    if (!isStr(a.id) || !SLUG_RE.test(a.id)) err(`${w}: id must be a lowercase slug`);
    if (actorIds.has(a.id)) err(`${w}: duplicate id`);
    actorIds.add(a.id);
    if (!isStr(a.name)) err(`${w}: name is required`);
    if (!isStr(a.role)) err(`${w}: role is required`);
    if (!ACTOR_KINDS.includes(a.kind)) err(`${w}: kind "${a.kind}" is not one of ${ACTOR_KINDS.join(', ')}`);
    if (!Array.isArray(a.sources)) err(`${w}: sources must be an array`);
    else { for (const id of a.sources) if (!srcIds.has(id)) err(`${w}: source "${id}" is not in sources[]`); mark(a.sources); }
  }

  // precedents
  if (!Array.isArray(d.precedents)) err('precedents must be an array');
  (d.precedents || []).forEach((p, i) => {
    const w = `precedent "${p.name || i}"`;
    if (!isStr(p.name)) err(`${w}: name is required`);
    if (!isStr(p.place)) err(`${w}: place is required`);
    if (!isStr(p.relevance)) err(`${w}: relevance is required`);
    checkEvidence(p, w, srcIds, err, { variants: false });
    mark(p.sources);
  });

  if (!Array.isArray(d.sensitivities) || d.sensitivities.some((s) => !isStr(s))) err('sensitivities must be an array of strings');
  if (!Array.isArray(d.open)) err('open must be an array');
  (d.open || []).forEach((o, i) => {
    if (!isStr(o.text)) err(`open[${i}]: text is required`);
    if (!Array.isArray(o.keys)) err(`open[${i}]: keys must be an array`);
    else for (const k of o.keys) if (!keys.has(k)) err(`open[${i}]: key "${k}" is not a claim in this dossier`);
  });

  if (!Array.isArray(d.media)) err('media must be an array');
  (d.media || []).forEach((m, i) => {
    for (const f of ['id', 'file', 'author', 'license', 'source']) if (!isStr(m[f])) err(`media[${i}]: ${f} is required`);
    if (isStr(m.file) && !fs.existsSync(path.join(ROOT, m.file))) err(`media[${i}]: file ${m.file} does not exist`);
  });

  const P = d.provenance || {};
  if (!Array.isArray(P.derivedFrom)) err('provenance.derivedFrom must be an array');
  if (!isDate(P.researched)) err('provenance.researched must be a date');
  if (!isStr(P.method)) err('provenance.method is required');
  if (!Array.isArray(P.crossChecked)) err('provenance.crossChecked must be an array');
  else for (const k of P.crossChecked) if (!keys.has(k)) err(`provenance.crossChecked: "${k}" is not a claim key`);

  for (const id of srcIds) if (!used.has(id)) warn(`source "${id}" is not used by any claim, event, actor or precedent`);
  return { errors, warnings };
}

module.exports = { ROOT, SITES_DIR, GROUPS, CORE_KEYS, STATUSES, VOLATILE, listSiteFiles, loadSites, validateSite, isStale, isCurrent, monthsOf };
