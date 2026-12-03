# Lokacije — studio

Sistem za sistematizaciju podataka o lokacijama. Jedinica podatka je **tvrdnja**: šta se tvrdi, na koji datum se odnosi, kada je proveravana, koliko je pouzdana i koji je izvor nosi. Studio (karta, vremenska osa, poređenje, kasnije unos i 3D) čita iste podatke i ništa ne dodaje mimo njih.

Radni naziv. Početni skup je pet beogradskih lokacija iz istraživanja od 2. 12. 2026: Topovske šupe, Generalštab, Hipodrom, Stara šećerana, Hala 1 Sajma. Projekat je odvojen od vodiča `oa2026-belgrade`; iz njega su preuzeti samo činjenice i fotografije sa licencama.

## Šta je ovde

| Putanja | Šta je |
|---|---|
| `schema/SCHEMA.md` | Šema dosijea `site-dossier/1` |
| `data/sites/<id>.json` | Dosije jedne lokacije: tvrdnje, hronologija, akteri, presedani, osetljive tačke, otvorena pitanja, mediji, izvori |
| `media/` | Fotografije sa autorom, licencom i poreklom |
| `tools/validate.js` | Proverava dosijee; izlaz 1 ako ijedan ima grešku |
| `tools/index.js` | Gradi `build/index.json` (jedan fajl za studio) i `POPIS_TVRDNJI.md` |
| `tools/query.js` | Upiti iz terminala: poređenje, statusi, akteri, pretraga |
| `POPIS_TVRDNJI.md` | Generisan popis: šta je sporno, nedostaje, neprovereno, zastarelo |

Bez zavisnosti: samo Node.

```
node tools/validate.js
node tools/index.js
node tools/query.js sites
node tools/query.js compare protection.status
node tools/query.js compare ownership.owner generalstab hala-1
node tools/query.js status disputed
node tools/query.js actor belgrade-waterfront
```

## Pravila podataka

- **Pet statusa:** `confirmed` (izvor to navodi), `disputed` (izvori se ne slažu, sve varijante su zapisane), `inferred` (zaključak), `unverified` (tvrdi se, izvor nije nađen), `missing` (poznata praznina).
- **Jedanaest zajedničkih ključeva** postoji u svakom dosijeu, pa se bilo koje dve lokacije porede po istom kriterijumu: nastanak, autori, namena, zaštita, vlasnik, upotreba, plan, stanje, površina, spor, pristup. Kad se ništa ne zna, tvrdnja postoji sa statusom `missing`.
- **Dva datuma po tvrdnji:** `asOf` (na šta se dokaz odnosi) i `checked` (kada je neko poslednji put gledao izvore). Tvrdnja o sadašnjem stanju sa dokazom starijim od 18 meseci izlazi kao zastarela.
- **Veza tvrdnje i izvora:** `cited` kad beleška navodi izvor uz tvrdnju, `matched` kad je izvor pripisan po temi. Potvrđena tvrdnja bez zapisanog izvora unosi se kao `unverified`.
- **Nova lokacija** je nov fajl u `data/sites/`. Validator kaže šta nedostaje.

## Poreklo i granice

Statusi su prvo preneti iz oznaka u beleškama istraživanja od 2. 12. 2026. Zatim su izvori otvoreni u četiri kruga provere (2–3. 12. 2026): neproverene i sporne tvrdnje, potvrđene tvrdnje sa izvorom pripisanim po temi, svi događaji na vremenskoj osi i zastarele tvrdnje o sadašnjem stanju. Tvrdnje koje je nezavisno proverio i drugi prolaz stoje pod `provenance.crossChecked`. Koordinate su tačka, ne obuhvat: granice parcela nisu ucrtane (`location.geometry` je `null`).

## Studio (put A)

`studio/index.html` je statički studio nad `build/index.json`. Otvara se direktno iz fajla ili sa bilo kog statičkog hostinga, bez servera.

```
node tools/studio.js --index   # validira, gradi index i studio/data.js
```

| Pogled | Adresa | Šta pokazuje |
|---|---|---|
| Karta | `#/` | Pet tačaka, zbir statusa po lokaciji, zaštita, vlasnik i spor sa statusom |
| Lokacija | `#/site/<id>` | Ključne tvrdnje, sve tvrdnje po grupama, hronologija, osetljive tačke, otvorena pitanja, akteri, presedani, izvori, fotografije sa licencom |
| Poređenje | `#/compare?key=<ključ>` | Ključ × lokacija; jedanaest zajedničkih ključeva, ključevi zajednički za bar dve lokacije, ili cela grupa |
| Vremenska osa | `#/timeline` | 166 događaja na traci po lokaciji; period, lokacije, vrsta i status kao filteri; ispod isti skup kao tekst sa izvorima |
| Tvrdnje | `#/claims?status=disputed` | Sve tvrdnje sa filterima: lokacija, grupa, status, veza izvora, zastarelo, pretraga |
| Izvori | `#/sources` | Svaki izvor i sve tvrdnje i događaji koje nosi |
| Akteri | `#/actors` | Akteri na više lokacija i presedani |

Pravila prikaza: uz svaki podatak stoje status (simbol i reč, ne samo boja) i izvori. Kad izvora nema, piše zašto: poznata praznina, zaključak ili izvor nije nađen. Sporna tvrdnja prikazuje svaku varijantu sa njenim izvorom. Zastarelost računa `tools/lib.js`, studio je samo prikazuje. Boje lokacija su prvih pet mesta referentne kategorijske palete, provereni za svetli i tamni režim. Svaka lokacija na vremenskoj osi ima svoju traku sa imenom, pa boja nije jedini znak.

`studio/data.js` je generisan i ne uređuje se ručno. Leaflet 1.9.4 je ugrađen u `studio/vendor/leaflet/` sa licencom; pločice karte dolaze sa OpenStreetMap-a i traže mrežu. Fotografije se čitaju iz `../media/`, pa se za objavu objavljuje ceo projekat, a ne samo `studio/`.

## Arhitektura studija: tri puta

| | A. Statički studio | B. Statički studio sa unosom | C. Aplikacija sa bazom |
|---|---|---|---|
| Podaci | JSON u gitu | JSON u gitu | baza (SQLite/Postgres) |
| Izmena podataka | ručno ili uz AI, kroz fajl | obrazac u pregledaču piše predlog izmene kao JSON; prihvata se kroz git | obrazac piše direktno u bazu |
| Više autora | preko gita | preko gita i predloga | nalozi i prava |
| Hosting | GitHub Pages, ili fajl sa diska | isto | server koji se održava |
| Istorija izmena | git | git | mora da se gradi |
| Cena održavanja | najmanja | mala | stalna |
| Kada ima smisla | pregled, nastava, javna objava | Semir i mali tim uređuju | desetine autora, stotine lokacija, anotacije uživo |

Preporuka: **A, građeno tako da preraste u B.** Podaci već stoje kao fajlovi sa validatorom, istorija i poreklo dolaze iz gita, a objava ne traži server. C se isplati tek kad više ljudi istovremeno unosi podatke.
