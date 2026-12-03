# Site dossier — schema `site-dossier/1`

One JSON file per site in `data/sites/<id>.json`. Keys are English; `text` fields are in the language named by `lang`.
The validator (`node tools/validate.js`) is the executable form of this document. If the two disagree, the validator wins and this file gets fixed.

## Principle

A dossier is a list of **claims**, not a description. Every claim says what it asserts, which date it refers to, when it was last checked, how sure we are, and which source carries it. A gap is recorded as a claim with status `missing`, so that it shows up in every view instead of disappearing.

## Top level

| Field | Type | Rule |
|---|---|---|
| `schema` | string | exactly `site-dossier/1` |
| `id` | string | lowercase slug, equals the file name |
| `lang` | string | `en` or `sr` |
| `names` | object | `sr` and `en` required; `alt` optional array |
| `typology` | string | short lowercase label, e.g. `industrial`, `military`, `memorial`, `sports landscape`, `exhibition hall` |
| `summary` | string | two or three sentences, no claims that are not also in `claims` |
| `location` | object | see below |
| `claims` | array | see below; all **core keys** must be present |
| `timeline` | array | dated events |
| `actors` | array | who holds a stake |
| `precedents` | array | comparable projects elsewhere |
| `sensitivities` | array of strings | what to handle with care when speaking or publishing |
| `open` | array | open questions, each pointing at claim keys where possible |
| `media` | array | images with author, licence and origin (filled by `tools/media.js`, leave `[]`) |
| `sources` | array | every source used by this dossier |
| `provenance` | object | where this dossier came from |

## `location`

```json
{
  "address": "Radnička 3 and 3a",
  "municipality": "Čukarica",
  "city": "Belgrade",
  "country": "RS",
  "coords": [44.78778, 20.42181],
  "coordsBasis": "how the point was obtained and how exact it is",
  "geometry": null
}
```

`coords` is `[lat, lon]` in WGS84. `geometry` is a GeoJSON geometry of the site boundary, or `null` when no boundary has been drawn.

## `claims[]`

```json
{
  "key": "ownership.owner",
  "label": "Owner",
  "text": "Vrenje d.o.o., since the auction of 11 June 2024.",
  "value": { "name": "Vrenje d.o.o.", "kind": "private", "since": "2024-06-11" },
  "asOf": "2024-07-24",
  "checked": "2026-12-02",
  "status": "confirmed",
  "sources": ["n1-2024-07-vrenje"],
  "basis": "cited",
  "note": "optional remark",
  "attributedTo": "optional: whose statement this is, when the claim is an opinion or an announcement",
  "variants": []
}
```

- **`key`**: `group.leaf`, unique within the dossier. The group is one of
  `identity`, `origin`, `protection`, `ownership`, `use`, `planning`, `condition`, `dimensions`, `fabric`, `dispute`, `access`, `memory`, `context`.
  The leaf is lowerCamelCase.
- **Core keys** (every dossier has each of them exactly once, so that any two sites can be compared on the same criterion):
  `origin.built`, `origin.authors`, `origin.purpose`, `protection.status`, `ownership.owner`, `use.current`, `planning.status`, `condition.overall`, `dimensions.area`, `dispute.status`, `access.public`.
  When nothing is known, the claim still exists, with status `missing`.
- **`text`**: one or two plain sentences that stand on their own.
- **`value`**: optional structured form of the same statement, for filtering and comparison. Fixed shapes:
  - `protection.status` → `{ "level": "none" | "monument" | "within-ensemble" | "monument+ensemble" | "prior-protection-lapsed", "since": date|null }`
  - `ownership.owner` → `{ "name": string, "kind": "state" | "city" | "private" | "mixed", "since": date|null }`
  - `dimensions.area` → `{ "ha": number|null }`
  - `access.public` → `{ "level": "open" | "exterior-only" | "by-arrangement" | "closed" | "unknown" }`
  - `dispute.status` → `{ "level": "none-known" | "dormant" | "active" | "in-court" }`
  - other keys: free, or omitted.
- **`asOf`**: the date the evidence speaks for. For a historical fact it is the date of the event or period. For a statement about the present state it is the date of the newest source that supports it (or `2026-12` when the December 2026 research confirmed it as current).
- **`checked`**: the date someone last looked at the sources for this claim.
- **`status`**:
  - `confirmed`: a named source states it. Needs at least one entry in `sources`.
  - `disputed`: sources give different values. Needs at least two `variants`, each `{ "text": "...", "sources": [...] }`. `text` states the disagreement.
  - `inferred`: a conclusion drawn from type, period or other claims; no source states it directly.
  - `unverified`: asserted somewhere (a brief, general knowledge, a secondary mention) but no source was found for it.
  - `missing`: a known gap. `text` says what is not known.
- **`sources`**: ids from this dossier's `sources[]`.
- **`basis`**: required when `sources` is not empty.
  - `cited`: the research note names this source next to this claim.
  - `matched`: the source was assigned by topic from the dossier's source list. The claim is probably in it, but nobody recorded the link.
- **`current`**: optional boolean. Set `true` when the claim describes the present state of something that can change (who runs the theatre, whether a plan includes the site). The core keys `protection.status`, `ownership.owner`, `use.current`, `planning.status`, `condition.overall`, `dispute.status` and `access.public` are always treated as current. Past events (a sale, a protest, a fire) are not current.
- A current claim whose `asOf` is more than 18 months before `checked` is reported as **stale** by the tools. Do not record staleness by hand.

## `timeline[]`

```json
{ "date": "1907", "dateText": "optional display form", "text": "A large strike is put down by force. Four workers are killed.",
  "kind": "memory", "status": "confirmed", "sources": ["masina-2025-02-strajk"], "basis": "cited" }
```

`kind` is one of `origin`, `construction`, `use`, `war`, `protection`, `ownership`, `planning`, `dispute`, `damage`, `memory`, `other`.
`status`, `sources`, `basis` follow the same rules as for claims (`disputed` is allowed without `variants` here if `text` states the disagreement).

## Dates

ISO, partial allowed, ranges with a slash: `1957`, `2024-06`, `2024-06-11`, `1899/1901`, `2023-03-16/2026-11`.

## `actors[]`

```json
{ "id": "vrenje", "name": "Vrenje d.o.o.", "kind": "company", "role": "Owner since 2024; intentions not published.", "sources": [] }
```

`kind` is one of `state`, `city`, `company`, `institution`, `civil`, `person`, `court`, `international`.
Use these ids when the actor is the same body, so that sites link to each other:
`republic-of-serbia`, `government-of-serbia`, `ministry-of-culture`, `ministry-of-defence`, `city-of-belgrade`, `belgrade-waterfront`, `republic-heritage-institute` (Republički zavod za zaštitu spomenika kulture), `city-heritage-institute` (Zavod za zaštitu spomenika kulture grada Beograda), `sanu`, `ne-davimo-beograd`, `europa-nostra`, `docomomo-serbia`, `student-list`, `national-assembly`.
Any other actor gets its own lowercase slug.

## `precedents[]`

```json
{ "name": "F1963", "place": "Busan, KR", "relevance": "why it is comparable", "status": "confirmed", "sources": ["f1963-ncl"], "basis": "cited" }
```

A precedent that came from general knowledge and was not opened in a source is `unverified`, however well known it is.

## `open[]`

```json
{ "text": "The legal basis on which the theatre remains in a privately owned building.", "keys": ["use.current"] }
```

## `sources[]`

```json
{ "id": "vreme-2024-06-11-obecanje", "title": "…", "publisher": "Vreme", "url": "https://…",
  "published": "2024-06-11", "accessed": "2026-12-02", "kind": "press", "lang": "sr" }
```

`archive` is optional: a `https://web.archive.org/` copy of the page, for sources that refuse automated requests or may disappear. The studio shows it next to the live link.

`id`: lowercase slug, `publisher-date-topic`. `published`: date or `null`. `kind`: `press`, `official`, `registry`, `scholarly`, `encyclopedia`, `institution`, `ngo`, `other`.
Every source should be used by at least one claim, event, actor or precedent; an unused source is a warning.

## `provenance`

```json
{
  "derivedFrom": ["lokacije/04_STARA_SECERANA.md", "oa2026-belgrade/content/sites/stara-secerana.js"],
  "researched": "2026-12-02",
  "method": "how the statuses were obtained",
  "crossChecked": ["claim keys that a second, independent pass confirmed"]
}
```
