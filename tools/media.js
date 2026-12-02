#!/usr/bin/env node
'use strict';
// node tools/media.js <path to oa2026-belgrade>
// One-time import: copies the licensed photographs of the oa2026-belgrade guide into media/
// and records author, licence and origin in each dossier's media[]. Safe to run again.
const fs = require('fs');
const path = require('path');
const { ROOT, listSiteFiles } = require('./lib');

const from = path.resolve(process.argv[2] || path.join(ROOT, '..', 'oa2026-belgrade'));
const photos = JSON.parse(fs.readFileSync(path.join(from, 'content', 'photos.json'), 'utf8'));
const PREFIX = { topovske: 'topovske-supe', generalstab: 'generalstab', hipodrom: 'hipodrom', secerana: 'stara-secerana', hala1: 'hala-1' };

fs.mkdirSync(path.join(ROOT, 'media'), { recursive: true });
let total = 0;
for (const file of listSiteFiles()) {
  const d = JSON.parse(fs.readFileSync(file, 'utf8'));
  const guide = path.join(from, 'content', 'sites', d.id + '.js');
  const texts = {};
  if (fs.existsSync(guide)) {
    const g = require(guide);
    for (const f of [g.hero, ...(g.figures || [])]) if (f && f.photo) texts[f.photo] = { caption: f.caption || null, alt: f.alt || null };
  }
  d.media = Object.keys(photos).filter((k) => PREFIX[k.split('-')[0]] === d.id).sort().map((k) => {
    const p = photos[k];
    fs.copyFileSync(path.join(from, 'docs', 'assets', 'img', p.file), path.join(ROOT, 'media', p.file));
    return {
      id: k, file: 'media/' + p.file, w: p.w, h: p.h, author: p.author, license: p.license, licenseUrl: p.licenseUrl,
      source: p.source, date: p.date || null, caption: (texts[k] || {}).caption || null, alt: (texts[k] || {}).alt || null
    };
  });
  total += d.media.length;
  fs.writeFileSync(file, JSON.stringify(d, null, 2) + '\n');
  console.log(`${d.id}: ${d.media.length} image(s)`);
}
console.log(`${total} image(s) recorded`);
