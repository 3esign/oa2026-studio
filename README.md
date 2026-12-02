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

Statusi su preneti iz oznaka u beleškama istraživanja od 2. 12. 2026. Pri prevođenju u dosijee izvori nisu ponovo otvarani, osim tri tvrdnje koje su tog dana nezavisno proverene (u dosijeima pod `provenance.crossChecked`). Koordinate su tačka, ne obuhvat: granice parcela nisu ucrtane (`location.geometry` je `null`).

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
