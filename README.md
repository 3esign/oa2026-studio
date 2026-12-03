# OA2026 site studio

Five contested sites in Belgrade, with each claim shown with its status and the sources that carry it.

**Open the studio:** https://3esign.github.io/oa2026-studio/

The sites are Topovske šupe, the General Staff building (Generalštab), the Hippodrome, the Old Sugar Factory (Stara šećerana) and Hall 1 of the Belgrade Fair. The studio was made for the OA2026 workshop in Belgrade (December 2026). It is separate from the workshop guide `oa2026-belgrade` and takes from it only facts and photographs with licences. Once that guide is published on the same GitHub Pages account, a "Reading guide" link appears in the studio header; until then it stays hidden.

The unit of data is the **claim**. A claim records what is stated, the date it refers to, when it was last checked, how reliable it is and which source carries it. The studio (map, timeline, comparison) reads the same data and adds nothing of its own.

## What is here

| Path | What it is |
|---|---|
| `studio/index.html` | The studio: a static page over `build/index.json` |
| `data/sites/<id>.json` | One dossier per site: claims, timeline, actors, precedents, sensitive points, open questions, media, sources |
| `schema/SCHEMA.md` | The dossier schema `site-dossier/1` |
| `media/` | Photographs, each with author, licence and origin |
| `CLAIMS.md` | Generated register: what is disputed, missing, unverified, inferred or stale |
| `FIELD_CHECKS.md` | What to look at on site for the seven claims about physical condition |
| `tools/validate.js` | Checks the dossiers; exits with 1 if any dossier has an error |
| `tools/index.js` | Builds `build/index.json` and `CLAIMS.md` |
| `tools/studio.js` | Validates, builds the index and `studio/data.js` |
| `tools/query.js` | Queries from the terminal: comparison, statuses, actors, search |

No dependencies, only Node.

```
node tools/studio.js --index          # validate, build the index and the studio data
node tools/query.js sites
node tools/query.js compare protection.status
node tools/query.js compare ownership.owner generalstab hala-1
node tools/query.js status disputed
node tools/query.js actor belgrade-waterfront
```

## Data rules

- **Five statuses:**
  - `confirmed`: an opened source says so;
  - `disputed`: the sources disagree, and every variant is recorded with its source;
  - `inferred`: a conclusion;
  - `unverified`: claimed, but no source was found;
  - `missing`: a known gap.
- **Eleven shared keys** exist in every dossier, so any two sites can be compared on the same point: origin, authors, purpose, protection, owner, use, plan, condition, area, dispute and access. When nothing is known, the claim exists with the status `missing`.
- **Two dates per claim:**
  - `asOf`: the date the evidence refers to;
  - `checked`: when the sources were last looked at.

  A claim about the present state with evidence older than 18 months is shown as stale.
- **Link between claim and source:**
  - `cited`: the source is recorded next to the claim;
  - `matched`: the source was assigned by topic.
- **A new site** is a new file in `data/sites/`. The validator says what is missing.

## Origin and limits

The statuses were first taken from the research notes of 2 December 2026. The sources were then opened and read in five rounds of checking (2–3 December 2026):

1. unverified and disputed claims;
2. confirmed claims whose source had been assigned by topic;
3. every timeline event;
4. stale claims about the present state;
5. precedents and conclusions.

Claims checked independently by a second pass are listed under `provenance.crossChecked`. Coordinates are points, not boundaries: plot boundaries are not drawn (`location.geometry` is `null`). Land registries (APR, cadastre) and the official legal portal could not be read automatically, so ownership was not checked against a registry.

## Studio views

| View | Address | What it shows |
|---|---|---|
| Map | `#/` | Five points, the status summary per site, and protection, owner and dispute with their status |
| Site | `#/site/<id>` | Key claims, all claims by group, timeline, sensitive points, open questions, actors, precedents, sources, photographs with licences |
| Compare | `#/compare?key=<key>` | Key × site: the eleven shared keys, keys shared by at least two sites, or a whole group |
| Timeline | `#/timeline` | One lane per site, with filters for period, site, kind and status; the same events below as text with sources |
| Claims | `#/claims?status=disputed` | All claims with filters: site, group, status, source link, stale, search |
| Sources | `#/sources` | Every source with the claims and events it carries |
| Actors | `#/actors` | Actors present at more than one site, and precedents |

Display rules: every item shows its status as a symbol and a word, not only as a colour, together with its sources. When there is no source, the studio says why: a known gap, a conclusion, or no source found. A disputed claim shows each variant with its own source. Staleness is computed in `tools/lib.js`; the studio only displays it. Each site on the timeline has its own labelled lane, so colour is never the only cue.

`studio/data.js` is generated and is not edited by hand. Leaflet 1.9.4 is bundled in `studio/vendor/leaflet/` with its licence. Map tiles come from OpenStreetMap and need a network connection. Photographs are read from `../media/`, so the whole project is published, not only `studio/`.
