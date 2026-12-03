// Site studio: a static viewer over build/index.json (via data.js). It shows only what the dossiers hold;
// every datum is rendered with its status and its sources, and nothing is computed into a new claim.
(function () {
  'use strict';
  var D = window.STUDIO_DATA;
  var app = document.getElementById('app');
  if (!D) { app.innerHTML = '<p class="empty">studio/data.js is missing. Run <code>node tools/studio.js --index</code>.</p>'; return; }

  // ---------- lookups ----------
  var SITES = D.sites;
  var SITE = {}; SITES.forEach(function (s, i) { SITE[s.id] = s; s.slot = i + 1; s.n = i + 1; });
  var STATUS_LABEL = { confirmed: 'Confirmed', disputed: 'Disputed', inferred: 'Inferred', unverified: 'Unverified', missing: 'Missing' };
  var STATUS_SYM = { confirmed: '✓', disputed: '⇄', inferred: '≈', unverified: '?', missing: '∅' };
  var STATUS_HELP = {
    confirmed: 'A named source states it; the source was opened.',
    disputed: 'Sources disagree; every variant is listed with its own source.',
    inferred: 'A conclusion drawn from other facts; no source states it directly.',
    unverified: 'Asserted somewhere, but no source was found.',
    missing: 'A known gap: nobody has the answer yet.'
  };
  var GROUP_LABEL = { identity: 'Identity', origin: 'Origin', protection: 'Protection', ownership: 'Ownership', use: 'Use', planning: 'Planning', condition: 'Condition', dimensions: 'Dimensions', fabric: 'Fabric', dispute: 'Dispute', access: 'Access', memory: 'Memory', context: 'Context' };
  var GROUPS = Object.keys(GROUP_LABEL);
  var KINDS = ['origin', 'construction', 'use', 'war', 'protection', 'ownership', 'planning', 'dispute', 'damage', 'memory', 'other'];
  var KEY_LABEL = {};
  var KEY_SITES = {};
  D.claims.forEach(function (c) {
    if (!KEY_LABEL[c.key]) KEY_LABEL[c.key] = c.label;
    (KEY_SITES[c.key] = KEY_SITES[c.key] || []).push(c.site);
  });
  D.timeline.forEach(function (e, i) { e.idx = i; });

  // url -> where it is used
  var USES = {};
  function use(url, u) { (USES[url] = USES[url] || []).push(u); }
  D.claims.forEach(function (c) {
    c.sources.forEach(function (r) { use(r.url, { kind: 'claim', c: c }); });
    c.variants.forEach(function (v) { v.sources.forEach(function (r) { if (!c.sources.some(function (x) { return x.url === r.url; })) use(r.url, { kind: 'claim', c: c }); }); });
  });
  D.timeline.forEach(function (e) { e.sources.forEach(function (r) { use(r.url, { kind: 'event', e: e }); }); });
  D.precedents.forEach(function (p) { p.sites.forEach(function (ps) { ps.sources.forEach(function (r) { use(r.url, { kind: 'precedent', p: p, site: ps.site }); }); }); });
  var SRC_BY_ID = {};
  D.claims.concat(D.timeline).forEach(function (x) { x.sources.forEach(function (r) { SRC_BY_ID[x.site + '|' + r.id] = r.url; }); });

  // ---------- helpers ----------
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (ch) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]; }); }
  function color(id) { return 'var(--s' + SITE[id].slot + ')'; }
  function siteLink(id, short) {
    var s = SITE[id];
    return '<a class="sitelink" href="#/site/' + id + '"><span class="sw" style="--c:' + color(id) + '" aria-hidden="true"></span>' + esc(short ? s.names.sr : s.names.sr) + '</a>';
  }
  function chip(st) { return '<span class="st st-' + st + '" title="' + esc(STATUS_HELP[st]) + '"><span aria-hidden="true">' + STATUS_SYM[st] + '</span>' + STATUS_LABEL[st] + '</span>'; }
  function staleChip(c) { return c.stale ? '<span class="st st-stale" title="Describes the present state, but the newest evidence is more than 18 months older than the check.">⧗ Stale · evidence ' + esc(fmtDate(c.asOf)) + '</span>' : ''; }
  function crossChip(c) { return c.crossChecked ? '<span class="st st-cross" title="Confirmed by a second, independent pass.">✓✓ Cross-checked</span>' : ''; }
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function fmtOne(d) {
    var p = String(d).split('-');
    if (p.length === 1) return p[0];
    if (p.length === 2) return MONTHS[+p[1] - 1] + ' ' + p[0];
    return (+p[2]) + ' ' + MONTHS[+p[1] - 1] + ' ' + p[0];
  }
  function fmtDate(d) { if (!d) return '—'; return String(d).split('/').map(fmtOne).join(' – '); }
  function yearFrac(d) {
    var p = String(d).split('-').map(Number);
    return p[0] + (p[1] ? (p[1] - 1) / 12 : 0) + (p[2] ? (p[2] - 1) / 365 : 0);
  }
  function span(d) { var parts = String(d).split('/'); return [yearFrac(parts[0]), yearFrac(parts[parts.length - 1])]; }
  function srcList(refs, emptyText) {
    if (!refs || !refs.length) return '<ul class="srcs"><li class="none">' + esc(emptyText || 'No source') + '</li></ul>';
    return '<ul class="srcs">' + refs.map(function (r) {
      return '<li><a href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer" title="' + esc(r.title) + '">' + esc(r.publisher) + (r.published ? ', ' + esc(fmtDate(r.published)) : '') + '</a>' + (r.archive ? ' · <a href="' + esc(r.archive) + '" target="_blank" rel="noopener noreferrer" title="Copy in the Internet Archive">archived</a>' : '') + ' · <a href="#/sources?u=' + encodeURIComponent(r.url) + '" title="Where else this source is used">uses</a></li>';
    }).join('') + '</ul>';
  }
  function valueTag(c) {
    var v = c.value;
    if (!v || typeof v !== 'object') return '';
    var t = null;
    if (c.key === 'protection.status') t = v.level + (v.since ? ' · since ' + fmtDate(v.since) : '');
    else if (c.key === 'ownership.owner') t = v.kind + (v.name ? ' · ' + v.name : '');
    else if (c.key === 'dimensions.area') t = v.ha != null ? v.ha + ' ha' : 'area unknown';
    else if (c.key === 'access.public' || c.key === 'dispute.status') t = v.level;
    return t ? '<span class="tag v">' + esc(t) + '</span>' : '';
  }
  function allRefs(c) {
    var seen = {}, out = [];
    c.sources.concat.apply(c.sources, c.variants.map(function (v) { return v.sources; })).forEach(function (r) { if (!seen[r.url]) { seen[r.url] = 1; out.push(r); } });
    return out;
  }
  function claimId(c) { return 'c--' + c.site + '--' + c.key; }
  function claimHTML(c, opts) {
    opts = opts || {};
    var h = '<article class="claim" id="' + esc(claimId(c)) + '">';
    h += '<div class="head">' + (opts.site ? siteLink(c.site) + ' ' : '') + '<span class="label">' + esc(c.label) + '</span> ' + chip(c.status) + staleChip(c) + crossChip(c) + ' ' + valueTag(c) + ' <code class="key">' + esc(c.key) + '</code></div>';
    h += '<p class="text">' + esc(c.text) + '</p>';
    if (c.variants && c.variants.length) {
      h += '<ol class="variants">' + c.variants.map(function (v) { return '<li>' + esc(v.text) + srcList(v.sources) + '</li>'; }).join('') + '</ol>';
    } else {
      h += srcList(c.sources, c.status === 'missing' ? 'Known gap: no source holds this yet' : c.status === 'inferred' ? 'Inferred: no source states it directly' : 'No source found');
    }
    var meta = [];
    if (c.asOf) meta.push('evidence as of ' + fmtDate(c.asOf));
    meta.push('checked ' + fmtDate(c.checked));
    if (c.basis) meta.push(c.basis === 'cited' ? 'source bound to this claim' : 'source matched by topic');
    if (c.attributedTo) meta.push('statement of ' + c.attributedTo);
    h += '<div class="meta">' + esc(meta.join(' · ')) + ' · <a href="#/site/' + c.site + '/c/' + encodeURIComponent(c.key) + '">link</a></div>';
    if (c.note) h += '<details class="note"><summary>Verification note</summary>' + esc(c.note) + '</details>';
    return h + '</article>';
  }
  function eventHTML(e) {
    return '<article class="event" id="e-' + e.idx + '" style="--c:' + color(e.site) + '">' +
      '<div class="when">' + esc(e.dateText || fmtDate(e.date)) + siteLink(e.site) + '</div>' +
      '<div><div class="tags">' + chip(e.status) + '<span class="tag">' + esc(e.kind) + '</span></div><p>' + esc(e.text) + '</p>' + srcList(e.sources, e.status === 'inferred' ? 'Inferred: no source states it directly' : 'No source found') + '</div></article>';
  }
  function statusBar(byStatus, total) {
    var h = '<div class="bar" role="img" aria-label="' + esc(D.statuses.map(function (s) { return (byStatus[s] || 0) + ' ' + s; }).join(', ')) + '">';
    D.statuses.forEach(function (s) { var n = byStatus[s] || 0; if (n) h += '<span class="b-' + s + '" style="flex:' + n + '" title="' + n + ' ' + STATUS_LABEL[s].toLowerCase() + '"></span>'; });
    h += '</div><div class="barlegend">' + D.statuses.map(function (s) { return byStatus[s] ? '<span>' + STATUS_SYM[s] + ' ' + byStatus[s] + ' ' + STATUS_LABEL[s].toLowerCase() + '</span>' : ''; }).join('') + '</div>';
    return h;
  }
  function parseQuery(q) { var o = {}; (q || '').split('&').forEach(function (kv) { if (!kv) return; var i = kv.indexOf('='); var k = decodeURIComponent(i < 0 ? kv : kv.slice(0, i)); o[k] = i < 0 ? '' : decodeURIComponent(kv.slice(i + 1)); }); return o; }
  function toQuery(o) { return Object.keys(o).filter(function (k) { return o[k] !== '' && o[k] != null; }).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(o[k]); }).join('&'); }
  function setQuery(base, o) { var q = toQuery(o); history.replaceState(null, '', base + (q ? '?' + q : '')); }

  // ---------- map ----------
  var maps = [];
  function dropMaps() { maps.forEach(function (m) { m.remove(); }); maps = []; }
  function drawMap(el, ids, opts) {
    if (typeof L === 'undefined') { el.innerHTML = '<p class="empty">Map library did not load.</p>'; return; }
    var map = L.map(el, { scrollWheelZoom: false });
    maps.push(map);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' }).addTo(map);
    var pts = [];
    ids.forEach(function (id) {
      var s = SITE[id]; pts.push(s.location.coords);
      var prot = D.claims.filter(function (c) { return c.site === id && c.key === 'protection.status'; })[0];
      var icon = L.divIcon({ className: 'pinwrap', html: '<span class="pin" style="--c:' + color(id) + '">' + s.n + '</span>', iconSize: [28, 28], iconAnchor: [14, 14], popupAnchor: [0, -14] });
      L.marker(s.location.coords, { icon: icon, title: s.names.sr, alt: s.names.sr }).addTo(map)
        .bindPopup('<b>' + esc(s.names.sr) + '</b><br>' + esc(s.names.en) + '<br><span style="color:#666">' + esc(s.location.address) + '</span>' +
          (prot ? '<br>Protection: ' + esc(prot.value && prot.value.level || '') + ' (' + esc(prot.status) + ')' : '') +
          '<br><a href="#/site/' + id + '">Open the dossier</a>');
    });
    if (pts.length === 1) map.setView(pts[0], opts && opts.zoom || 15); else map.fitBounds(pts, { padding: [40, 40] });
    map.on('click', function () { map.scrollWheelZoom.enable(); });
    map.on('mouseout', function () { map.scrollWheelZoom.disable(); });
  }

  // ---------- views ----------
  function viewHome() {
    var tot = {}; D.claims.forEach(function (c) { tot[c.status] = (tot[c.status] || 0) + 1; });
    var stale = D.claims.filter(function (c) { return c.stale; }).length;
    var h = '<h1>Five Belgrade sites</h1><p class="muted">Every statement in this studio is a claim from a dossier, with its status, the date its evidence speaks for, the date it was checked, and the sources that carry it. Data as of ' + esc(fmtDate(D.asOf)) + '.</p>';
    h += '<div class="stats">' +
      stat(D.claims.length, 'claims') + stat(tot.confirmed || 0, 'confirmed') + stat(tot.disputed || 0, 'disputed', '#/claims?status=disputed') +
      stat((tot.unverified || 0), 'unverified', '#/claims?status=unverified') + stat(tot.missing || 0, 'known gaps', '#/claims?status=missing') +
      stat(stale, 'stale', '#/claims?stale=1') + stat(D.timeline.length, 'events', '#/timeline') + stat(D.sources.length, 'sources', '#/sources') + '</div>';
    h += '<div class="home"><div><div id="map" class="map" aria-label="Map of the five sites"></div><p class="small muted">Points, not boundaries: no parcel outline has been drawn yet. Each point\'s basis is on the site page.</p></div><div class="cards">';
    SITES.forEach(function (s) {
      var core = {}; D.claims.forEach(function (c) { if (c.site === s.id && c.core) core[c.key] = c; });
      h += '<section class="card"><h3><a href="#/site/' + s.id + '"><span class="pin" style="--c:' + color(s.id) + ';display:inline-grid;width:22px;height:22px;font-size:11px;margin-right:.4em;vertical-align:-3px">' + s.n + '</span>' + esc(s.names.sr) + '</a></h3>' +
        '<div class="en">' + esc(s.names.en) + ' · ' + esc(s.typology) + '</div>' +
        statusBar(s.counts.byStatus) +
        '<dl>' + ['protection.status', 'ownership.owner', 'dispute.status'].map(function (k) { var c = core[k]; return '<dt>' + esc(KEY_LABEL[k]) + '</dt><dd>' + valueTag(c) + ' ' + chip(c.status) + (c.stale ? ' ' + staleChip(c) : '') + '</dd>'; }).join('') + '</dl></section>';
    });
    h += '</div></div>';
    app.innerHTML = h;
    drawMap(document.getElementById('map'), SITES.map(function (s) { return s.id; }));
  }
  function stat(n, l, href) { var inner = '<div class="n">' + n + '</div><div class="l">' + esc(l) + '</div>'; return '<div class="stat">' + (href ? '<a href="' + href + '" style="color:inherit;text-decoration:none">' + inner + '</a>' : inner) + '</div>'; }

  function viewSite(id, claimKey) {
    var s = SITE[id];
    if (!s) return notFound();
    var mine = D.claims.filter(function (c) { return c.site === id; });
    var events = D.timeline.filter(function (e) { return e.site === id; });
    var actors = D.actors.filter(function (a) { return a.sites.some(function (x) { return x.site === id; }); });
    var precs = D.precedents.filter(function (p) { return p.sites.some(function (x) { return x.site === id; }); });
    var srcs = D.sources.filter(function (r) { return r.sites.indexOf(id) >= 0; });
    var h = '<div class="sitehead"><div><h1><span class="sw" style="--c:' + color(id) + '" aria-hidden="true"></span>' + esc(s.names.sr) + '</h1>';
    h += '<p class="muted">' + esc(s.names.en) + ' · ' + esc(s.typology) + '</p>';
    if (s.names.alt && s.names.alt.length) h += '<p class="alt">Also: ' + s.names.alt.map(esc).join(' · ') + '</p>';
    h += '<p>' + esc(s.summary) + '</p><p class="small muted">Summary of the claims below; each statement in it is checked there with its own source.</p>';
    h += statusBar(s.counts.byStatus);
    h += '<dl class="facts"><dt>Address</dt><dd>' + esc(s.location.address) + ', ' + esc(s.location.municipality) + '</dd><dt>Point</dt><dd>' + s.location.coords.join(', ') + '<br><span class="small muted">' + esc(s.location.coordsBasis) + '</span></dd>' +
      '<dt>Researched</dt><dd>' + esc(fmtDate(s.provenance.researched)) + '</dd></dl></div>';
    h += '<div><div id="sitemap" class="map small"></div></div></div>';
    h += '<nav class="toc" aria-label="On this page"><a href="#/site/' + id + '/s/core">Core keys</a><a href="#/site/' + id + '/s/claims">All claims (' + mine.length + ')</a><a href="#/site/' + id + '/s/timeline">Timeline (' + events.length + ')</a><a href="#/site/' + id + '/s/sensitive">Handle with care</a><a href="#/site/' + id + '/s/open">Open questions (' + s.open.length + ')</a><a href="#/site/' + id + '/s/actors">Actors (' + actors.length + ')</a><a href="#/site/' + id + '/s/precedents">Precedents (' + precs.length + ')</a><a href="#/site/' + id + '/s/sources">Sources (' + srcs.length + ')</a></nav>';
    if (s.media.length) {
      h += '<div class="photos">' + s.media.map(function (m) {
        return '<figure><img loading="lazy" src="../' + esc(m.file) + '" alt="' + esc(m.alt) + '" width="' + m.w + '" height="' + m.h + '"><figcaption>' + esc(m.caption) + ' Photo: ' + esc(m.author) + ', <a href="' + esc(m.licenseUrl) + '" target="_blank" rel="noopener">' + esc(m.license) + '</a>, <a href="' + esc(m.source) + '" target="_blank" rel="noopener">source</a>' + (m.date ? ', ' + esc(String(m.date).slice(0, 10)) : '') + '.</figcaption></figure>';
      }).join('') + '</div>';
    }
    h += '<h2 id="s-core">Core keys</h2><p class="small muted">The same eleven keys exist for every site. <a href="#/compare">Compare them across sites.</a></p>';
    D.coreKeys.forEach(function (k) { mine.filter(function (c) { return c.key === k; }).forEach(function (c) { h += claimHTML(c); }); });
    h += '<h2 id="s-claims">All other claims</h2>';
    GROUPS.forEach(function (g) {
      var list = mine.filter(function (c) { return c.group === g && !c.core; });
      if (!list.length) return;
      h += '<h3>' + esc(GROUP_LABEL[g]) + ' <span class="count">' + list.length + '</span></h3>' + list.map(function (c) { return claimHTML(c); }).join('');
    });
    h += '<h2 id="s-timeline">Timeline</h2><p class="small muted"><a href="#/timeline?sites=' + id + '">Open on the shared timeline</a></p>' + events.map(eventHTML).join('');
    h += '<h2 id="s-sensitive">Handle with care</h2><ul class="plain">' + s.sensitivities.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul><p class="small muted">Guidance from the research, not claims; their facts are among the claims above.</p>';
    h += '<h2 id="s-open">Open questions</h2><ul class="plain">' + s.open.map(function (o) {
      return '<li>' + esc(o.text) + (o.keys && o.keys.length ? ' <span class="small">' + o.keys.map(function (k) { return '<a href="#/site/' + id + '/c/' + encodeURIComponent(k) + '"><code>' + esc(k) + '</code></a>'; }).join(' ') + '</span>' : '') + '</li>';
    }).join('') + '</ul>';
    h += '<h2 id="s-actors">Actors</h2>' + actors.map(function (a) {
      var mineRole = a.sites.filter(function (x) { return x.site === id; })[0];
      var others = a.sites.filter(function (x) { return x.site !== id; });
      return '<div class="actor"><b>' + esc(mineRole.name) + '</b> <span class="tag">' + esc(a.kind) + '</span><div>' + esc(mineRole.role) + '</div>' +
        (others.length ? '<div class="small muted">Also at: ' + others.map(function (x) { return siteLink(x.site); }).join(', ') + '</div>' : '') + '</div>';
    }).join('') + '<p class="small muted">Roles are descriptions from the dossier; the facts behind them are claims and events above.</p>';
    h += '<h2 id="s-precedents">Precedents</h2>' + precs.map(function (p) {
      var ps = p.sites.filter(function (x) { return x.site === id; })[0];
      return '<div class="claim"><div class="head"><span class="label">' + esc(p.name) + '</span> <span class="muted small">' + esc(p.place) + '</span> ' + chip(ps.status) + '</div><p class="text">' + esc(ps.relevance) + '</p>' + srcList(ps.sources, 'Not opened in a source') + '</div>';
    }).join('');
    h += '<h2 id="s-sources">Sources</h2>' + srcs.map(sourceHTML).join('');
    h += '<p class="small muted">Dossier derived from ' + s.provenance.derivedFrom.map(function (f) { return '<code>' + esc(f) + '</code>'; }).join(', ') + '. Method: ' + esc(s.provenance.method) + '</p>';
    app.innerHTML = h;
    drawMap(document.getElementById('sitemap'), [id], { zoom: 15 });
    if (claimKey) focus(claimId({ site: id, key: claimKey }));
  }

  function viewCompare(q) {
    var key = q.key || '';
    var shared = Object.keys(KEY_SITES).filter(function (k) { return D.coreKeys.indexOf(k) < 0 && KEY_SITES[k].length >= 2; }).sort();
    var h = '<h1>Compare by key</h1><p class="muted">One row per key, one column per site. A cell is the claim itself: status, text and sources. Where a site has no claim for a key, the cell says so.</p>';
    h += '<div class="controls"><label>Key <select id="ck"><option value="">All eleven core keys</option><optgroup label="Core keys">' +
      D.coreKeys.map(function (k) { return '<option value="' + esc(k) + '"' + (k === key ? ' selected' : '') + '>' + esc(KEY_LABEL[k]) + ' (' + esc(k) + ')</option>'; }).join('') + '</optgroup>' +
      (shared.length ? '<optgroup label="Shared by two or more sites">' + shared.map(function (k) { return '<option value="' + esc(k) + '"' + (k === key ? ' selected' : '') + '>' + esc(KEY_LABEL[k]) + ' (' + esc(k) + ')</option>'; }).join('') + '</optgroup>' : '') +
      '<optgroup label="Group: all claims of one group">' + GROUPS.map(function (g) { var v = 'group:' + g; return '<option value="' + v + '"' + (v === key ? ' selected' : '') + '>' + esc(GROUP_LABEL[g]) + '</option>'; }).join('') + '</optgroup></select></label></div>';
    var rows;
    if (!key) rows = D.coreKeys;
    else if (key.indexOf('group:') === 0) { var g = key.slice(6); rows = Object.keys(KEY_SITES).filter(function (k) { return k.split('.')[0] === g; }).sort(function (a, b) { return KEY_SITES[b].length - KEY_SITES[a].length || a.localeCompare(b); }); }
    else rows = [key];
    var full = rows.length === 1;
    h += '<div class="matrix-wrap"><table class="matrix"><thead><tr><th scope="col">Key</th>' + SITES.map(function (s) { return '<th scope="col">' + siteLink(s.id) + '</th>'; }).join('') + '</tr></thead><tbody>';
    rows.forEach(function (k) {
      h += '<tr><th scope="row"><a href="#/compare?key=' + encodeURIComponent(k) + '">' + esc(KEY_LABEL[k]) + '</a><br><code>' + esc(k) + '</code></th>';
      SITES.forEach(function (s) {
        var c = D.claims.filter(function (x) { return x.site === s.id && x.key === k; })[0];
        if (!c) { h += '<td class="absent">No claim for this key</td>'; return; }
        h += '<td>' + chip(c.status) + ' ' + staleChip(c) + valueTag(c) + '<div class="' + (full ? '' : 'cell-text') + '" style="margin-top:.35em">' + esc(c.text) + '</div>';
        if (full && c.variants.length) h += '<ol class="variants">' + c.variants.map(function (v) { return '<li>' + esc(v.text) + srcList(v.sources) + '</li>'; }).join('') + '</ol>';
        else h += srcList(allRefs(c), c.status === 'missing' ? 'Known gap' : c.status === 'inferred' ? 'Inferred' : 'No source found') + (c.variants.length ? '<div class="small muted">' + c.variants.length + ' variants: choose this key for each one with its source</div>' : '');
        h += '<div class="small muted" style="margin-top:.25em">as of ' + esc(fmtDate(c.asOf)) + ' · <a href="#/site/' + s.id + '/c/' + encodeURIComponent(k) + '">in dossier</a></div>';
        if (full && c.note) h += '<details class="note"><summary>Verification note</summary>' + esc(c.note) + '</details>';
        h += '</td>';
      });
      h += '</tr>';
    });
    h += '</tbody></table></div>';
    if (!key) h += '<p class="small muted" style="margin-top:.8rem">Cells are cut to five lines; choose a key above for full text, variants and notes.</p>';
    app.innerHTML = h;
    document.getElementById('ck').addEventListener('change', function () { location.hash = '#/compare' + (this.value ? '?key=' + encodeURIComponent(this.value) : ''); });
  }

  var PRESETS = [['All', 1840, 2029], ['Before 1945', 1840, 1946], ['1945–1999', 1945, 2000], ['2000–now', 2000, 2029], ['Since 2024', 2024, 2029]];
  function viewTimeline(q) {
    var from = +q.from || 1840, to = +q.to || 2029;
    var sitesOn = q.sites ? q.sites.split(',') : SITES.map(function (s) { return s.id; });
    var kind = q.kind || '', status = q.status || '';
    var h = '<h1>Timeline</h1><p class="muted">All dated events of the five sites on one axis. Hover a mark for the event; click it to jump to its entry with sources. A line is an event that spans a period.</p>';
    h += '<div class="controls"><span class="small muted">Period</span>' + PRESETS.map(function (p) { return '<button class="chip" type="button" data-from="' + p[1] + '" data-to="' + p[2] + '" aria-pressed="' + (from === p[1] && to === p[2]) + '">' + p[0] + '</button>'; }).join('') +
      '<label>from <input type="number" id="tf" value="' + from + '" min="1800" max="2030"></label><label>to <input type="number" id="tt" value="' + to + '" min="1800" max="2030"></label>' +
      '<span class="small muted" style="margin-left:.6rem">Sites</span>' + SITES.map(function (s) { return '<button class="chip" type="button" data-site="' + s.id + '" aria-pressed="' + (sitesOn.indexOf(s.id) >= 0) + '"><span class="sw" style="--c:' + color(s.id) + '"></span>' + esc(s.names.sr) + '</button>'; }).join('') +
      '<label>Kind <select id="tk"><option value="">all</option>' + KINDS.map(function (k) { return '<option' + (k === kind ? ' selected' : '') + '>' + k + '</option>'; }).join('') + '</select></label>' +
      '<label>Status <select id="ts"><option value="">all</option>' + D.statuses.map(function (k) { return '<option value="' + k + '"' + (k === status ? ' selected' : '') + '>' + STATUS_LABEL[k] + '</option>'; }).join('') + '</select></label></div>';
    var inRange = D.timeline.filter(function (e) { var sp = span(e.date); return sp[1] >= from && sp[0] < to; });
    var shown = inRange.filter(function (e) { return sitesOn.indexOf(e.site) >= 0 && (!kind || e.kind === kind) && (!status || e.status === status); });
    h += '<div class="tl-chart">' + timelineSVG(inRange, shown, from, to) + '</div>';
    h += '<p class="small muted" style="margin-top:.5rem">' + shown.length + ' of ' + D.timeline.length + ' events shown. The list below is the same set as text, with every source.</p>';
    h += '<div class="years">';
    var lastYear = null;
    shown.forEach(function (e) { var y = String(e.date).slice(0, 4); if (y !== lastYear) { h += '<h3>' + y + '</h3>'; lastYear = y; } h += eventHTML(e); });
    if (!shown.length) h += '<p class="empty">No event matches these filters.</p>';
    h += '</div>';
    app.innerHTML = h;
    var state = { from: from, to: to, sites: q.sites || '', kind: kind, status: status };
    function go(o) { var n = Object.assign({}, state, o); if (n.from === 1840 && n.to === 2029) { delete n.from; delete n.to; } location.hash = '#/timeline' + (toQuery(n) ? '?' + toQuery(n) : ''); }
    app.querySelectorAll('[data-from]').forEach(function (b) { b.addEventListener('click', function () { go({ from: +b.dataset.from, to: +b.dataset.to }); }); });
    app.querySelector('#tf').addEventListener('change', function () { go({ from: +this.value || 1840 }); });
    app.querySelector('#tt').addEventListener('change', function () { go({ to: +this.value || 2029 }); });
    app.querySelectorAll('[data-site]').forEach(function (b) {
      b.addEventListener('click', function () {
        var on = sitesOn.slice(); var i = on.indexOf(b.dataset.site);
        if (i >= 0) on.splice(i, 1); else on.push(b.dataset.site);
        if (!on.length) on = [b.dataset.site];
        go({ sites: on.length === SITES.length ? '' : on.join(',') });
      });
    });
    app.querySelector('#tk').addEventListener('change', function () { go({ kind: this.value }); });
    app.querySelector('#ts').addEventListener('change', function () { go({ status: this.value }); });
    bindTimelineMarks();
  }
  function timelineSVG(inRange, shown, from, to) {
    var W = 1180, left = 196, right = 16, laneH = 34, top = 8, axisH = 26;
    var H = top + SITES.length * laneH + axisH;
    var x = function (t) { return left + (Math.max(from, Math.min(to, t)) - from) / (to - from) * (W - left - right); };
    var shownSet = {}; shown.forEach(function (e) { shownSet[e.idx] = 1; });
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Events per site from ' + from + ' to ' + to + '">';
    SITES.forEach(function (site, i) {
      var y = top + i * laneH;
      s += '<rect class="lane-bg" x="' + left + '" y="' + (y + 4) + '" width="' + (W - left - right) + '" height="' + (laneH - 8) + '" rx="4"/>';
      s += '<text class="lane-label" x="' + (left - 10) + '" y="' + (y + laneH / 2 + 4) + '" text-anchor="end">' + esc(site.names.sr) + '</text>';
    });
    var span_ = to - from, step = span_ > 120 ? 20 : span_ > 50 ? 10 : span_ > 20 ? 5 : span_ > 8 ? 2 : 1;
    s += '<g class="axis">';
    for (var yr = Math.ceil(from / step) * step; yr <= to; yr += step) {
      var xx = x(yr);
      s += '<line x1="' + xx + '" x2="' + xx + '" y1="' + top + '" y2="' + (top + SITES.length * laneH) + '"/><text x="' + xx + '" y="' + (H - 8) + '" text-anchor="middle">' + yr + '</text>';
    }
    s += '</g>';
    inRange.forEach(function (e) {
      var i = SITE[e.site].slot - 1, y = top + i * laneH + laneH / 2, sp = span(e.date);
      var x0 = x(sp[0]), x1 = x(sp[1] + (sp[1] === Math.floor(sp[1]) && sp[1] !== sp[0] ? 0.999 : 0));
      var c = color(e.site);
      s += '<g class="ev' + (shownSet[e.idx] ? '' : ' dim') + '" data-ev="' + e.idx + '" tabindex="' + (shownSet[e.idx] ? 0 : -1) + '">';
      if (x1 - x0 > 3) s += '<line x1="' + x0 + '" x2="' + x1 + '" y1="' + y + '" y2="' + y + '" stroke="' + c + '"/>';
      s += '<circle cx="' + x0 + '" cy="' + y + '" r="5" fill="' + c + '"/>';
      s += '<rect class="hit" x="' + (x0 - 7) + '" y="' + (y - 12) + '" width="' + Math.max(14, x1 - x0 + 14) + '" height="24"/></g>';
    });
    return s + '</svg>';
  }
  var tip = document.getElementById('tip');
  function bindTimelineMarks() {
    app.querySelectorAll('.ev').forEach(function (g) {
      var e = D.timeline[+g.dataset.ev];
      function show(ev) {
        tip.innerHTML = '<b>' + esc(e.dateText || fmtDate(e.date)) + ' · ' + esc(SITE[e.site].names.sr) + '</b>' + esc(e.text) + '<br><i>' + esc(STATUS_LABEL[e.status]) + ' · ' + esc(e.kind) + ' · ' + e.sources.length + ' source' + (e.sources.length === 1 ? '' : 's') + '</i>';
        tip.hidden = false;
        var r = ev && ev.clientX != null ? { x: ev.clientX, y: ev.clientY } : (function () { var b = g.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top }; })();
        var tw = tip.offsetWidth, th = tip.offsetHeight;
        tip.style.left = Math.min(window.innerWidth - tw - 8, Math.max(8, r.x + 12)) + 'px';
        tip.style.top = (r.y - th - 12 < 8 ? r.y + 16 : r.y - th - 12) + 'px';
      }
      function hide() { tip.hidden = true; }
      g.addEventListener('mousemove', show); g.addEventListener('mouseleave', hide);
      g.addEventListener('focus', function () { show(); }); g.addEventListener('blur', hide);
      function jump() { hide(); if (g.classList.contains('dim')) return; focus('e-' + e.idx); }
      g.addEventListener('click', jump);
      g.addEventListener('keydown', function (k) { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); jump(); } });
    });
  }

  function viewClaims(q) {
    var f = { site: q.site || '', group: q.group || '', status: q.status || '', stale: q.stale || '', basis: q.basis || '', q: q.q || '' };
    var h = '<h1>Claims</h1><p class="muted">Every claim of every dossier. Filter by status to see what is solid and what still needs work.</p>';
    h += '<div class="controls">' +
      sel('fs', 'Site', [['', 'all']].concat(SITES.map(function (s) { return [s.id, s.names.sr]; })), f.site) +
      sel('fg', 'Group', [['', 'all']].concat(GROUPS.map(function (g) { return [g, GROUP_LABEL[g]]; })), f.group) +
      sel('fst', 'Status', [['', 'all']].concat(D.statuses.map(function (s) { return [s, STATUS_LABEL[s]]; })), f.status) +
      sel('fb', 'Source link', [['', 'any'], ['cited', 'bound to the claim'], ['matched', 'matched by topic']], f.basis) +
      '<label><input type="checkbox" id="fstale"' + (f.stale ? ' checked' : '') + '> only stale</label>' +
      '<label>Search <input type="search" id="fq" value="' + esc(f.q) + '" placeholder="word in text, note or source"></label></div>';
    var needle = f.q.toLowerCase();
    var list = D.claims.filter(function (c) {
      if (f.site && c.site !== f.site) return false;
      if (f.group && c.group !== f.group) return false;
      if (f.status && c.status !== f.status) return false;
      if (f.basis && c.basis !== f.basis) return false;
      if (f.stale && !c.stale) return false;
      if (needle) {
        var hay = [c.label, c.key, c.text, c.note, c.attributedTo].concat(c.sources.map(function (r) { return r.publisher + ' ' + r.title; })).concat(c.variants.map(function (v) { return v.text; })).join(' ').toLowerCase();
        if (hay.indexOf(needle) < 0) return false;
      }
      return true;
    });
    h += '<p class="small muted">' + list.length + ' of ' + D.claims.length + ' claims.</p>';
    h += list.length ? list.map(function (c) { return claimHTML(c, { site: true }); }).join('') : '<p class="empty">No claim matches these filters.</p>';
    app.innerHTML = h;
    function go(o) { var n = Object.assign({}, f, o); setQuery('#/claims', n); route(); }
    bindSel('fs', 'site', go); bindSel('fg', 'group', go); bindSel('fst', 'status', go); bindSel('fb', 'basis', go);
    app.querySelector('#fstale').addEventListener('change', function () { go({ stale: this.checked ? '1' : '' }); });
    searchBox('#fq', function (v) { go({ q: v }); });
  }
  function sel(id, label, opts, val) { return '<label>' + esc(label) + ' <select id="' + id + '">' + opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === val ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select></label>'; }
  function bindSel(id, field, go) { app.querySelector('#' + id).addEventListener('change', function () { var o = {}; o[field] = this.value; go(o); }); }
  function searchBox(selector, cb) {
    var el = app.querySelector(selector), t;
    el.addEventListener('input', function () { clearTimeout(t); var v = el.value; t = setTimeout(function () { cb(v); var n = app.querySelector(selector); if (n) { n.focus(); n.setSelectionRange(v.length, v.length); } }, 250); });
  }

  function sourceHTML(r) {
    var u = USES[r.url] || [];
    var claims = u.filter(function (x) { return x.kind === 'claim'; }), events = u.filter(function (x) { return x.kind === 'event'; }), precs = u.filter(function (x) { return x.kind === 'precedent'; });
    var h = '<div class="src-item"><div class="t"><a href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer">' + esc(r.title) + '</a></div>';
    h += '<div class="m">' + esc(r.publisher) + (r.published ? ' · ' + esc(fmtDate(r.published)) : ' · undated') + ' · ' + esc(r.kind) + ' · ' + esc(r.lang) + (r.archive ? ' · <a href="' + esc(r.archive) + '" target="_blank" rel="noopener noreferrer">archived copy</a>' : '') + ' · ' + r.sites.map(function (id) { return siteLink(id); }).join(' ') + '</div>';
    h += '<details' + (u.length <= 3 ? ' open' : '') + '><summary>Carries ' + claims.length + ' claim' + (claims.length === 1 ? '' : 's') + ', ' + events.length + ' event' + (events.length === 1 ? '' : 's') + (precs.length ? ', ' + precs.length + ' precedent' + (precs.length === 1 ? '' : 's') : '') + '</summary><ul class="uses">';
    claims.forEach(function (x) { h += '<li>' + siteLink(x.c.site) + ' · <a href="#/site/' + x.c.site + '/c/' + encodeURIComponent(x.c.key) + '">' + esc(x.c.label) + '</a> ' + chip(x.c.status) + '</li>'; });
    events.forEach(function (x) { h += '<li>' + siteLink(x.e.site) + ' · <a href="#/timeline?sites=' + x.e.site + '&e=' + x.e.idx + '">' + esc(fmtDate(x.e.date)) + '</a>: ' + esc(x.e.text.length > 110 ? x.e.text.slice(0, 108) + '…' : x.e.text) + '</li>'; });
    precs.forEach(function (x) { h += '<li>' + siteLink(x.site) + ' · precedent: ' + esc(x.p.name) + '</li>'; });
    if (!u.length) h += '<li class="muted">Listed by the dossier but not used by any datum.</li>';
    return h + '</ul></details></div>';
  }
  function viewSources(q) {
    var f = { site: q.site || '', kind: q.kind || '', q: q.q || '', u: q.u || '', unused: q.unused || '' };
    var kinds = []; D.sources.forEach(function (r) { if (kinds.indexOf(r.kind) < 0) kinds.push(r.kind); });
    var h = '<h1>Sources</h1><p class="muted">Every source in the dossiers, with the claims and events it carries.</p>';
    h += '<div class="controls">' + sel('ss', 'Site', [['', 'all']].concat(SITES.map(function (s) { return [s.id, s.names.sr]; })), f.site) +
      sel('sk', 'Kind', [['', 'all']].concat(kinds.sort().map(function (k) { return [k, k]; })), f.kind) +
      '<label><input type="checkbox" id="su"' + (f.unused ? ' checked' : '') + '> only unused</label>' +
      '<label>Search <input type="search" id="sq" value="' + esc(f.q) + '" placeholder="publisher or title"></label>' + (f.u ? '<a href="#/sources" class="small">show all</a>' : '') + '</div>';
    var needle = f.q.toLowerCase();
    var list = D.sources.filter(function (r) {
      if (f.u) return r.url === f.u;
      if (f.site && r.sites.indexOf(f.site) < 0) return false;
      if (f.kind && r.kind !== f.kind) return false;
      if (f.unused && (USES[r.url] || []).length) return false;
      if (needle && (r.publisher + ' ' + r.title + ' ' + r.url).toLowerCase().indexOf(needle) < 0) return false;
      return true;
    });
    h += '<p class="small muted">' + list.length + ' of ' + D.sources.length + ' sources.</p>' + (list.length ? list.map(sourceHTML).join('') : '<p class="empty">No source matches.</p>');
    app.innerHTML = h;
    function go(o) { var n = Object.assign({}, f, o, { u: '' }); setQuery('#/sources', n); route(); }
    bindSel('ss', 'site', go); bindSel('sk', 'kind', go);
    app.querySelector('#su').addEventListener('change', function () { go({ unused: this.checked ? '1' : '' }); });
    searchBox('#sq', function (v) { go({ q: v }); });
  }

  function viewActors(q) {
    var multi = q.all ? D.actors : D.actors.filter(function (a) { return a.sites.length >= 2; });
    var h = '<h1>Actors</h1><p class="muted">Who holds a stake, across sites. Roles are the dossiers\' descriptions; the facts behind them are claims and events with sources.</p>';
    h += '<div class="controls"><button class="chip" type="button" id="am" aria-pressed="' + !q.all + '">At two or more sites (' + D.actors.filter(function (a) { return a.sites.length >= 2; }).length + ')</button><button class="chip" type="button" id="aa" aria-pressed="' + !!q.all + '">All (' + D.actors.length + ')</button></div>';
    h += multi.map(function (a) {
      return '<div class="actor"><b>' + esc(a.name) + '</b> <span class="tag">' + esc(a.kind) + '</span> <span class="count">' + a.sites.length + ' site' + (a.sites.length === 1 ? '' : 's') + '</span><ul class="uses">' +
        a.sites.map(function (x) { return '<li>' + siteLink(x.site) + ': ' + esc(x.role) + '</li>'; }).join('') + '</ul></div>';
    }).join('');
    h += '<h2>Precedents</h2><p class="muted small">Comparable projects elsewhere, with the source that was opened for each.</p>' + D.precedents.map(function (p) {
      return p.sites.map(function (ps) { return '<div class="claim"><div class="head">' + siteLink(ps.site) + ' <span class="label">' + esc(p.name) + '</span> <span class="small muted">' + esc(p.place) + '</span> ' + chip(ps.status) + '</div><p class="text">' + esc(ps.relevance) + '</p>' + srcList(ps.sources, 'Not opened in a source') + '</div>'; }).join('');
    }).join('');
    app.innerHTML = h;
    app.querySelector('#am').addEventListener('click', function () { location.hash = '#/actors'; });
    app.querySelector('#aa').addEventListener('click', function () { location.hash = '#/actors?all=1'; });
  }

  function notFound() { app.innerHTML = '<p class="empty">Nothing here. <a href="#/">Back to the map.</a></p>'; }
  function focus(id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.classList.add('hl');
    el.scrollIntoView({ block: 'center' });
    setTimeout(function () { el.classList.remove('hl'); }, 2400);
  }

  // ---------- router ----------
  function route() {
    dropMaps(); tip.hidden = true;
    var hash = location.hash.replace(/^#/, '') || '/';
    var qi = hash.indexOf('?');
    var path = (qi < 0 ? hash : hash.slice(0, qi)).split('/').filter(Boolean);
    var q = parseQuery(qi < 0 ? '' : hash.slice(qi + 1));
    var name = path[0] || 'home';
    document.querySelectorAll('[data-nav]').forEach(function (a) { if (a.dataset.nav === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    var keepScroll = app.dataset.view === name + (path[1] || '') && name !== 'site';
    var y = window.scrollY;
    if (name === 'home') viewHome();
    else if (name === 'site') {
      viewSite(path[1], path[2] === 'c' ? decodeURIComponent(path[3] || '') : null);
      if (path[2] === 's') { var t = document.getElementById('s-' + path[3]); if (t) t.scrollIntoView(); return; }
      if (path[2] === 'c') return;
    }
    else if (name === 'compare') viewCompare(q);
    else if (name === 'timeline') { viewTimeline(q); if (q.e) { focus('e-' + q.e); return; } }
    else if (name === 'claims') viewClaims(q);
    else if (name === 'sources') viewSources(q);
    else if (name === 'actors') viewActors(q);
    else notFound();
    app.dataset.view = name + (path[1] || '');
    window.scrollTo(0, keepScroll ? y : 0);
  }
  window.addEventListener('hashchange', route);

  // ---------- theme and footer ----------
  var themeBtn = document.querySelector('.theme');
  try { var saved = localStorage.getItem('studio-theme'); if (saved) document.documentElement.dataset.theme = saved; } catch (e) { /* storage off */ }
  themeBtn.addEventListener('click', function () {
    var dark = document.documentElement.dataset.theme ? document.documentElement.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('studio-theme', document.documentElement.dataset.theme); } catch (e) { /* storage off */ }
  });
  document.getElementById('foot').innerHTML = 'Data: five site dossiers (<code>data/sites/*.json</code>), index of ' + esc(fmtDate(D.asOf)) + '. ' +
    'Statuses: ' + D.statuses.map(function (s) { return STATUS_SYM[s] + ' ' + STATUS_LABEL[s].toLowerCase() + ' — ' + STATUS_HELP[s].toLowerCase(); }).join(' ') +
    ' A present-state claim is ⧗ stale when its newest evidence is more than 18 months older than the check. Map tiles © OpenStreetMap contributors. Photos carry their own author and licence.';
  // The written guide lives on the same Pages domain. Its link stays hidden
  // until the guide actually answers, so students never meet a dead link.
  var guideLink = document.getElementById('guide-link');
  if (guideLink && location.hostname === '3esign.github.io' && window.fetch) {
    fetch('/oa2026-belgrade/', { method: 'HEAD', cache: 'no-store' })
      .then(function (r) { if (r.ok) guideLink.hidden = false; })
      .catch(function () { /* guide not published yet */ });
  }
  route();
})();
