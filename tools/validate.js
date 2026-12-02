#!/usr/bin/env node
'use strict';
// node tools/validate.js [file.json ...] [--quiet]
// Validates site dossiers. Exit code 1 when any dossier has an error.
const fs = require('fs');
const path = require('path');
const { listSiteFiles, validateSite } = require('./lib');

const args = process.argv.slice(2);
const quiet = args.includes('--quiet');
const files = args.filter((a) => !a.startsWith('--')).map((f) => path.resolve(f));
const targets = files.length ? files : listSiteFiles();

if (!targets.length) { console.error('No dossiers found in data/sites.'); process.exit(1); }

let failed = 0;
for (const file of targets) {
  const name = path.basename(file);
  let d;
  try { d = JSON.parse(fs.readFileSync(file, 'utf8')); }
  catch (e) { console.log(`FAIL ${name}\n  not valid JSON: ${e.message}`); failed++; continue; }
  const { errors, warnings } = validateSite(d, name);
  const counts = {};
  for (const c of d.claims || []) counts[c.status] = (counts[c.status] || 0) + 1;
  const summary = Object.entries(counts).map(([k, v]) => `${v} ${k}`).join(', ');
  console.log(`${errors.length ? 'FAIL' : 'OK  '} ${name}  claims: ${(d.claims || []).length} (${summary}); events: ${(d.timeline || []).length}; sources: ${(d.sources || []).length}; warnings: ${warnings.length}`);
  for (const e of errors) console.log(`  error: ${e}`);
  if (!quiet) for (const w of warnings) console.log(`  warn:  ${w}`);
  if (errors.length) failed++;
}
console.log(`${targets.length - failed}/${targets.length} dossiers valid`);
process.exit(failed ? 1 : 0);
