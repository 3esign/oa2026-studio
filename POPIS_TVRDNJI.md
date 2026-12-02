# Popis tvrdnji

Generisano iz `data/sites/*.json` komandom `node tools/index.js`. Stanje provere: 2026-12-02. Ne uređuje se ručno.

Status važi za tvrdnju, ne za lokaciju. „Potvrđeno“ znači da je istraživanje od 2. 12. 2026. uz tvrdnju navelo izvor; pri prevođenju beleški u dosijee izvori nisu ponovo otvarani.

## Zbir

| Lokacija | Tvrdnji | Potvrđeno | Sporno | Izvedeno | Neprovereno | Nedostaje | Zastarelo | Izvor pripisan po temi | Događaja | Izvora |
|---|---|---|---|---|---|---|---|---|---|---|
| Generalštab | 41 | 23 | 3 | 5 | 6 | 4 | 1 | 19 | 37 | 25 |
| Hala 1 Beogradskog sajma | 40 | 15 | 6 | 6 | 10 | 3 | 5 | 11 | 26 | 24 |
| Beogradski hipodrom | 42 | 23 | 2 | 6 | 9 | 2 | 7 | 18 | 34 | 26 |
| Stara šećerana | 33 | 21 | 3 | 3 | 4 | 2 | 6 | 11 | 30 | 23 |
| Topovske šupe | 46 | 28 | 1 | 5 | 10 | 2 | 3 | 6 | 34 | 21 |
| **Ukupno** | **202** | **110** | **15** | **25** | **39** | **13** | **22** | **65** | **161** | **118** |

- **Zastarelo:** tvrdnja o sadašnjem stanju čiji je najnoviji dokaz stariji od 18 meseci.
- **Izvor pripisan po temi:** potvrđena tvrdnja kojoj je izvor dodeljen sa spiska izvora lokacije jer pokriva temu; beleška nije zapisala vezu tvrdnje i izvora. To je prvi red za ponovnu proveru.
- **Nezavisno proverene tvrdnje:** `generalstab/dispute.investorContractEnded`, `hala-1/condition.overall`, `stara-secerana/use.management`.

## Sporno: izvori se ne slažu

### Generalštab

- **Built** (`origin.built`): Sources differ on when construction began: 1956 or 1955. Both give completion in 1965.
  - Built 1956–1965. The research note marks this as confirmed by two or more sources, but does not record which. *(bez izvora)*
  - Built 1955–1965, in English Wikipedia. [Wikipedia (English)](https://en.wikipedia.org/wiki/General_Staff_Building,_Belgrade)
  - Napomena: The note treats 1956–1965 as the reliable date and the Wikipedia date as unconfirmed; the guide text says “one source gives 1955”.
- **Part of building A demolished in 2015–17** (`dimensions.demolishedA`): Sources give different figures for the central part of building A demolished in 2015–2017.
  - About 2,900 m². *(bez izvora)*
  - About 5,000 m². *(bez izvora)*
  - Napomena: The note records only the range “≈2,900–5,000 m², sources differ” and does not say which source gives which figure.
- **Date of the termination agreement** (`dispute.contractTermination`): Sources give different dates for the signing of the termination agreement.
  - Signed around 16–17 November 2026, according to the ministry. *(bez izvora)*
  - 23 October 2026, the date in the document published by Nova.rs. *(bez izvora)*
  - Napomena: The research note records both dates and cites 021.rs (checked 2 December) for the disagreement as a whole, without saying which date 021.rs carries. The Nova.rs publication and the ministry's statement are not in the source list, so neither variant has a source of its own.

### Hala 1 Beogradskog sajma

- **Largest dome in the world** (`identity.largestDome`): Sources differ on how long Hall 1 was the largest dome in the world. The note also says it is still the largest prestressed concrete dome in Europe, a point it marks as uncertain.
  - From 1957 to 1965, in the summary of the research note and in the guide text. *(bez izvora)*
  - From 1957 to 1963, according to Wikipedia's List of largest domes. [Wikipedia (English)](https://en.wikipedia.org/wiki/List_of_largest_domes)
  - Napomena: The guide text gives only 1957–1965 and does not mention the other figure.
- **Start of construction** (`origin.constructionStart`): Sources differ on when construction began.
  - 1954. *(bez izvora)*
  - June 1955. *(bez izvora)*
  - Napomena: The research note does not record which source gives which year.
- **Category of protection** (`protection.category`): The category of protection of Hall 1 is not settled in the research.
  - “Of great importance”, mentioned in a plan of 2020 whose text was illegible. *(bez izvora)*
  - A cultural monument with protection level 3, in the Official Gazette of the City of Belgrade 36/2026. *(bez izvora)*
  - Napomena: The note marks the first as unconfirmed and the second as uncertain. It does not say whether the two describe the same scale.
- **Protection of Halls 2 and 3** (`protection.hallsTwoThree`): No legal act protecting Halls 2 and 3 was found. Statements differ on their status. Being kept under the 2025 decree is not the same as being protected.
  - Halls 2 and 3 have no formal protection, according to Đ. Milić, director of RAPUS, in 2025. *(bez izvora)*
  - A later Belgrade Waterfront announcement calls them “protected cultural property”. *(bez izvora)*
  - Napomena: The note marks both statements as verified but does not record where they were published.
- **Floor area** (`dimensions.area`): Published floor areas differ, depending on whether the west wing is counted.
  - 21,280 m², of which 15,030 m² is exhibition space; the arena on the ground floor is 5,640 m². Marked as verified in the research note, but the source was not recorded. *(bez izvora)*
  - 32,945 m² for Hall 1 together with its west wing. [Wikipedia (English)](https://en.wikipedia.org/wiki/Belgrade_Fair_%E2%80%93_Hall_1)
  - Napomena: These are floor areas, not land. The land of the fairground is in dimensions.fairground.
- **Span of the dome** (`dimensions.domeSpan`): Sources give three different figures for the dome, and they may not measure the same thing.
  - A span of 109 m: Wikipedia, Structurae, ArchDaily and Domus. [Wikipedia (English)](https://en.wikipedia.org/wiki/Belgrade_Fair_%E2%80%93_Hall_1), [Structurae](https://structurae.net/en/structures/belgrade-fair-hall-1), [ArchDaily, 2024-08-29](https://www.archdaily.com/1020658/), [Domus, 2024-09-15](https://www.domusweb.it/en/sustainable-cities/gallery/2024/09/15/renovation-constructivist-pavilion-belgrade-wilkinsoneyre.html)
  - Guinness World Records: a building diameter of 106 m, with a dome of precast reinforced-concrete ribs over a hollow prestressed ring 94 m in diameter. [Guinness World Records](https://www.guinnessworldrecords.com/world-records/404505-largest-prestressed-concrete-dome)
  - 120 m in part of the press (BD, e-architect, Gradnja). The research note thinks this is probably an error or an outer dimension. [Gradnja.rs, 2023-09-13](https://www.gradnja.rs/stanje-hale-beogradski-sajam-ims/)
  - Napomena: BD and e-architect are not in the source list. The reading of 120 m as an error is the note's inference.

### Beogradski hipodrom

- **Opened** (`origin.built`): The Hippodrome opened in 1914, and the First World War interrupted racing almost at once. Sources differ on the date: 27 May 1914 or Vidovdan, 28 June 1914, the day of the Sarajevo assassination. Most sources give Vidovdan.
  - Opened on 28 June 1914 (Vidovdan), according to most sources. *(bez izvora)*
  - Opened on 27 May 1914, according to at least one source. *(bez izvora)*
  - Napomena: The research note does not say which source gives which date. Both inputs say the Hippodrome opened “in June 1914”, which does not fit the 27 May variant.
- **Area** (`dimensions.area`): About 24 ha of city land (tracks and stables) is the figure most often given; other sources give 23, 26 or 27.4 ha.
  - About 24 ha, the figure most often given. *(bez izvora)*
  - 27.4 ha: the racecourse area kept in the winning scheme of the 2017 competition, within a 55 ha competition area. [N1, 2017](https://n1info.rs/biznis/a248857-Urbanisticko-arhitektonski-konkurs-za-podrucje-oko-Hipodroma/)
  - 23 ha and 26 ha in other sources. *(bez izvora)*
  - Napomena: The research note does not say which sources give 24, 23 or 26 ha.

### Stara šećerana

- **Who owns the buyer** (`ownership.structure`): The press gives two different ownership structures for Vrenje, and the later one does not add up to 100%.
  - Pan-alko sistem (Vlado Stanišić) two thirds, Konkord vest (Željko Drčelić) one third. [Danas, 2024-06-11](https://www.danas.rs/vesti/ekonomija/firma-sa-tri-zaposlena-kupila-staru-seceranu-ko-stoji-iza-vrenje-d-o-o-preduzeca-koje-je-kupilo-bivsu-fabriku-secera-sa-11-hektara-zemljista/)
  - Pan-alko 50%, Konkord vest 37%, Željko Drčelić personally 17% (a total of 104%), reported by Radar together with a mortgage on Drčelić's villa for a €6.65 million loan from AIK Banka. [Radar, 2024-06-26](https://radar.nova.rs/drustvo/neizvesna-sudbina-stare-secerane/)
  - Napomena: The research note attributes the second variant to Radar without naming the article; it is linked here to the Radar text in the source list. Treat the loan and mortgage as press reporting, not as an established fact.
- **Area** (`dimensions.area`): Published figures differ, depending on what is counted: the protected monument, the bankruptcy estate, or the estate together with the distillery plot Vrenje already held (2.5 ha).
  - 7.4 ha: the protected monument. [Wikipedia (English)](https://en.wikipedia.org/wiki/Sugar_Refinery,_%C4%8Cukarica)
  - 11 ha: the land sold in 2024, in the headline of Danas. [Danas, 2024-06-11](https://www.danas.rs/vesti/ekonomija/firma-sa-tri-zaposlena-kupila-staru-seceranu-ko-stoji-iza-vrenje-d-o-o-preduzeca-koje-je-kupilo-bivsu-fabriku-secera-sa-11-hektara-zemljista/)
  - 8.4 to 12 ha in other press reports; 12 ha in the City's 2022 announcement of a “space of culture”. *(bez izvora)*
  - About 10 ha, in the first summary made for the workshop. Not confirmed by any source. *(bez izvora)*
- **Number of buildings** (`dimensions.buildings`): Sources count different things: protected buildings, properties sold, or buildings standing.
  - Seven protected buildings. [Wikipedia (English)](https://en.wikipedia.org/wiki/Sugar_Refinery,_%C4%8Cukarica)
  - Eighteen properties sold in 2024, from 37 to 3,716 m². [Biznis i finansije, 2024-06](https://bif.rs/2024/06/stara-secerana-prodata-za-690-miliona-dinara-sta-sve-dobijaju-za-te-pare/)
  - “About fifteen buildings”, in Danas in 2020. [Danas, 2020-11-25](https://www.danas.rs/kultura/secerana-postaje-veliki-kulturni-centar/)
  - About 30 buildings, in the first summary made for the workshop. Not confirmed by any source. *(bez izvora)*

### Topovske šupe

- **Address** (`identity.address`): The site lies on Tabanovačka street at the Autokomanda interchange. Most sources give no. 1; the workshop brief lists no. 3.
  - Tabanovačka 1: the address of the interwar barracks and the one on the Centre for Public History information board. [Wikipedia (English)](https://en.wikipedia.org/wiki/Autokomanda)
  - Tabanovačka 3, in the workshop brief. Not confirmed by any source. *(bez izvora)*
  - Napomena: The information board is cited in the research note as a physical object on site, not as a published source.

## Nedostaje: poznate praznine

### Generalštab

- **Site area** (`dimensions.area`): The area of the site in hectares is not given in the research note. Only floor areas are known (see dimensions.floorArea).
- **Bill to repeal the special law** (`planning.repealBill`): Not known. No bill to repeal the special law was found; the note asks for a check on parlament.gov.rs before the workshop.
- **Fencing of the pavement** (`access.fence`): Not known. None of the sources read describes any current fence or closure of the pavement beside the damaged facades.
- **3D survey** (`fabric.survey3d`): No public 3D scan of the complex was found, and no DOCOMOMO Serbia dossier on it. Existing documentation includes B. Kovačević's monograph “Arhitektura zgrade Generalštaba” (2001) and 3D models of a maquette made for an exhibition on Dobrović by Professor Abadić's team.

### Hala 1 Beogradskog sajma

- **Competition, permit, budget and schedule of the opera** (`planning.operaTerms`): Not known. No competition, building permit, budget, capacity or deadline for the opera has been published.
- **Roof leaks and earlier repairs** (`condition.leaks`): Not known. No record of roof leaks or of repairs since 2000 was found in the sources.
- **Demolitions on the fairground** (`condition.demolitions`): Not known. Apart from the “Slikarnica” in July 2025, no confirmation was found that any hall had been demolished by 2 December 2026.

### Beogradski hipodrom

- **Designers** (`origin.authors`): Not known. No available source names the architect of the racecourse or of the main grandstand.
- **Stables and leases** (`use.tenure`): Not known. The legal status of many stables and leases is unclear, and unauthorised structures have been mentioned. The number of horses and stables in use today is not known.

### Stara šećerana

- **Legal basis of the theatre's stay** (`use.tenancy`): Not known. No lease or contract between KPGT and the private owner has been made public.
- **Owner's project** (`planning.ownerProject`): Not known. No published project, plan amendment or start of works was found for 2025 or 2026. Computer renderings by an unknown client circulated online in 2024.

### Topovske šupe

- **Builders** (`origin.authors`): Not known. No architect or builder of the sheds is recorded; the client was the Serbian Ministry of War.
- **Declaration as a cultural property** (`protection.culturalProperty`): Not known. No government decision declaring the site a cultural monument or landmark was found. Forbes and Nova ekonomija (January 2024) say any work needs the heritage institute's consent, but cite no act.

## Neprovereno: tvrdi se, izvor nije nađen ili nije zapisan

### Generalštab

- **Seismic design** (`fabric.seismicCode`): Designed before the seismic code of 1981, so the buildings do not meet current seismic requirements. — Marked as verified in the research note, but the source was not recorded.
- **Floor area** (`dimensions.floorArea`): Before 1999: building A (north) about 12,654 m², building B (south) about 36,581 m², together about 49,235 m². — Marked as verified by two or more sources in the research note, but the sources were not recorded. The guide text rounds the figures to 12,650 and 36,580 m².
- **Structural assessment** (`condition.assessment`): The last systematic study is the IMS Institute's of 2014. Cracks, and the need to replace all slabs in part of building A, were noted in 2015–16. No comprehensive public assessment has been made since; cores, reinforcement, cracks and slabs need investigation. — Marked as verified in the research note, but the source was not recorded.
- **Possible future partner** (`planning.eagleHills`): Eagle Hills has been mentioned as a possible future partner for the site. — Marked unconfirmed in the research note; no source recorded.
- **Owner** (`ownership.owner`): The State. The Ministry of Defence is named as owner and user. — Marked as verified in the research note, but the source was not recorded. No cadastre entry was read. The 2024 contract was a 99-year lease, not a sale.
- **In use by** (`use.current`): The Ministry of Defence uses the undamaged part of the complex (Birčaninova 5). — Marked as verified by two or more sources in the research note, but the sources were not recorded.

### Hala 1 Beogradskog sajma

- **Address** (`identity.address`): Bulevar vojvode Mišića 14, on the right bank of the Sava. — Given in the heading of the research note without a marker or source.
- **Owner** (`ownership.owner`): On 16 March 2023 the land and buildings of the Fair were transferred to the State and then to Belgrade Waterfront, in which Eagle Hills holds about two thirds. The contract and the price are not public. — Marked as verified in the research note, but the source was not recorded. The guide's summary line names “the State” as owner, while its fact list follows the note (State, then Belgrade Waterfront). No register entry was read.
- **Ceiling height** (`dimensions.ceilingHeight`): The greatest height to the ceiling is 30.78 m. — Marked as verified in the research note, but the source was not recorded.
- **Levels and envelope** (`fabric.layout`): The levels are a basement (offices, stores), the arena, a ground floor, a first and second gallery, and a link to the west wing, today Hall 4, of 1975. The outer walls are glazed from the floor to the dome. — Marked as verified in the research note, but the source was not recorded.
- **Prestressing system** (`fabric.prestressing`): Prestressing by cables of high-strength wire with IMS anchors, the Žeželj/IMS system. The same institute later developed the IMS-Žeželj precast skeleton system, used in New Belgrade, Cuba and Angola. — The note calls this general knowledge. The anchor detail for Hall 1 is not checked.
- **Critical voices** (`dispute.voices`): The loudest critics have been SANU, the initiative “Ansambl Generalštab”, Ministarstvo prostora, Beobuild and RERI (Ristanović). In 2025 the commission for the public review received 10,386 objections, two petitions and a letter from the SANU Committee for Architecture (B. Mitrović). No statement by DOCOMOMO Serbia was found. — Marked as verified in the research note, but the sources were not recorded. The SANU letter of 2025 is reported in vreme-2025-08-sanu-hale (see timeline).
- **The old fairground and the camp** (`memory.staroSajmiste`): The predecessor of the Fair is the old fairground (Staro sajmište) of 1937 on the left bank, which became the Sajmište camp in the Second World War. The word “sajam” (fair) carries that memory in Belgrade. — Marked as verified in the research note, but the source was not recorded.
- **Shared memory** (`memory.bookFairConcerts`): The Book Fair, held here for half a century and among the most visited cultural events in the country, the Gitarijada, concerts from 1966 to 2011 (Bijelo dugme, Riblja čorba, Iron Maiden, Deep Purple) and car shows. — From the workshop section of the note, without a marker or source. The guide text gives the concerts as “1960s–2010s”.
- **Surroundings** (`context.surroundings`): The right bank of the Sava, east of the Gazela bridge and the motorway interchange, with noise, pollution and thousands of drivers passing daily. Senjak and Topčidersko brdo lie to the south, the Hippodrome to the south-west, Belgrade Waterfront and Savski trg to the north, and New Belgrade and the old fairground across the river. Bulevar vojvode Mišića is a through road; the quay along the Sava exists but is broken. — Given in the research note without a marker or source.
- **Belgrade and its opera** (`context.operaHouse`): Belgrade has had no purpose-built opera house for more than 100 years. The Opera of the National Theatre and the Philharmonic have no adequate hall. — From the workshop section of the note, without a marker or source. The guide text says Belgrade “has never had” a purpose-built opera house.

### Beogradski hipodrom

- **Address** (`identity.address`): Paštrovićeva 2, Careva ćuprija, Čukarica. — Given in the title of the research note, without a marker or a source.
- **Protection of the grandstand itself** (`protection.grandstand`): Vreme describes the grandstand as a “protected cultural monument”. No protection act for the grandstand alone, separate from the Topčider ensemble, was found. — The note names Vreme without a date; the only Vreme text in its source list is the one of 2007. Confirmed is only that the grandstand is named among the ensemble's protected features.
- **Condition** (`condition.overall`): The grandstand roof, burned in the fire of 30 October 1999, had not been rebuilt by 2018–2021. No confirmation of the state in 2026 was found; it has to be checked on site. — Marked as verified in the research note, but the source was not recorded. The guide text (hipodrom.js) says “sources up to 2021”.
- **Last major renovation** (`fabric.grandstandRenovation`): The last major renovation of the grandstand was in the 1980s. — Stated only in the workshop section of the research note, without a marker or a source.
- **Stables and ground** (`fabric.stablesAndGround`): The stables are of timber and masonry. The ground is a sand track, a stone-dust track and a turf infield (pelouse). — From the workshop section of the research note, without a marker or a source. The track surfaces are confirmed under dimensions.tracks.
- **Public access** (`access.public`): The park is open daily. There is no racing in December; the season runs from April to October. Access to the tracks, stables and grandstand has to be arranged with JP “Hipodrom Beograd”. — The level applies to the park. The gate regime in December is not confirmed. Contact for visits: JP “Hipodrom Beograd”, +381 11 3571 851, info@hipodrombeograd.rs (marked as verified in the research note, but the source was not recorded).
- **Who uses the site, and what they have lived through** (`memory.users`): Users include grooms and a trainer's family who live beside the stables, jockeys, horse owners, recreational riders, children in hippotherapy, kindergartens, dog walkers, restaurant guests and old racegoers. They have lived through a year without races (2017), bankruptcy, the cutting off of electricity and water (2007), the fire and announcements of removal; a petition “Spasimo konje sa Hipodroma” (Save the Hippodrome's horses) also existed. — From the workshop section of the research note, without a marker or a source. The utility cut-off of 2007 and the horse-welfare petition appear nowhere else. Kindergarten and school visits are confirmed under use.park.
- **Social change around the site** (`context.social`): Stari Senjak, Careva ćuprija and Čukarica are turning into a zone of luxury building. Interest in racing and betting is declining, and Lutrija Srbije holds a monopoly on games of chance. — Marked as verified in the research note, but the source was not recorded. The note also flags the information as old ([S]).
- **Contaminated neighbouring ground** (`context.jugopetrolContamination`): The neighbouring Jugopetrol site, a former store for petroleum products, has contaminated ground. Remediation is a precondition for any use there. — Marked [P/I] in the research note, but the source was not recorded.

### Stara šećerana

- **Theatre spaces** (`fabric.theatreSpaces`): KPGT uses part of the halls, with “nine stages”. — Marked as verified in the research note, but the source of the quotation was not recorded.
- **Public access** (`access.public`): The gate is reliably open before evening performances. Whether the complex can be visited by day is not confirmed. The rest of the complex is private and derelict, with roof and chemical hazards. — The theatre's contact page gives a telephone number; nobody has called it.
- **Surroundings** (`context.surroundings`): The Ada Mall opened on 24 May 2019. A footbridge over Radnička street towards Ada Ciganlija was donated by GTC and built by Bauwesen from May 2020; its opening date is not confirmed. — Marked as verified in the research note, but the source was not recorded.
- **Film studios on the site** (`context.filmStudios`): No confirmation was found that film studios ever worked on the site. Only announcements of an art cinema and creative industries exist.

### Topovske šupe

- **Who ran the camp** (`memory.campCommand`): The camp was probably run by the Gestapo, with the participation of Nedić's gendarmerie. The exact command has not been established. — Marked [V/?] in the research note: the source itself says the command has not been established.
- **After 1945** (`use.postwar`): After 1945 the site was military again, used by the Yugoslav People's Army. The company “Autokomanda” was founded later, and parts of the complex served as warehouses and temporary buildings. No source confirms that Interexport or a transport company used the site after the war. A plaque of 1951 is dedicated to “fallen comrades” and does not mention the camp. — The JNA use, the company and the warehouses, and the 1951 plaque are marked as verified in the research note, but their sources (Pisari in Mašina; “in general”; none for the plaque) are not in its source list. The Interexport point is unconfirmed by any source.
- **Five-metre distance** (`protection.distanceRule`): The Ministry of Labour and Veterans' Affairs asked that new construction be at least 5 m from the ruins and the park. — Marked as verified in the research note, but the source was not recorded. The date is not recorded either; the [S] marker only places the source before December 2024, and 2007 (the first shopping-centre plan) is our lower bound.
- **Which plot each shed stands on** (`ownership.buildingsSplit`): One surviving building stands on Delta's plot, the other on city land. — Marked [V, en.wikipedia [?]] in the research note: only Wikipedia states it, and the note flags it as uncertain.
- **Design competition** (`planning.competition`): The competition announced in 2021 has not been held, as far as the research could find. — A negative finding within the limits of a web search. The research note marks it [?] in one place and as a verified negative in another.
- **Where the plaque is** (`fabric.plaqueLocation`): The memorial plaque is fixed to the boundary wall of one of the buildings. — Marked as verified in the research note, but the source was not recorded.
- **Roma organisations' consent** (`dispute.romaConsent`): Roma organisations reportedly gave consent to demolition. — Marked [V/?] in the research note. The date is not given; it is placed with the 2018 consent episode. Not to be repeated as fact.
- **The 2019 promise** (`dispute.promise2019`): In 2019 Aleksandar Vučić promised Efraim Zuroff of the Simon Wiesenthal Center a law that would prevent the shopping centre. — Marked as verified in the research note, citing JTA, but the JTA article is not in its source list.
- **Camp entrance** (`context.entrance`): The entrance to the camp was at today's Autokomanda roundabout. — Marked as verified in the research note, but the source was not recorded.
- **Pressure on the site** (`context.pressure`): The threat is forgetting, privatisation, missing funds and slow planning, not war. About 3.3 ha of high-value building land in Voždovac make the commercial pressure structural, not occasional. — Marked [V] and [V/I] in the research note's workshop section, without a recorded source; partly an assessment.

## Izvedeno: zaključak, ne navod izvora

### Generalštab

- **Structural system** (`fabric.structure`): Presumably a reinforced-concrete frame, which is typical for the period. None of the sources read describes the structure explicitly.
- **Protection** (`protection.status`): None. The complex was a cultural monument from 2005 until the Government removed it from the Central Register on 15 November 2024. A special law in force since 8 November 2025 declares the 2005 decision void, and it had not been repealed by 2 December 2026.
- **What the building stands for** (`memory.symbolism`): A memorial place of the 1999 bombing, a symbol of the Yugoslav People's Army and of Yugoslavia, and since 2024 a symbol of civic and student resistance.
- **Setting and users** (`context.setting`): The complex stands on Kneza Miloša, the government and diplomatic axis, on the slope down to the Sava and Belgrade Waterfront. The people around it include Ministry of Defence staff, people walking up from the railway station and Sava Square, and the conservators who refused to support the delisting.
- **Public access** (`access.public`): Exterior only, from public ground. The complex is military property, and in January 2026 the Ministry of Defence warned of a risk of further collapse onto pedestrians.

### Hala 1 Beogradskog sajma

- **Fate of the other halls** (`planning.otherHalls`): Halls 4 to 14 are intended for housing and commercial uses under the plan. A draft of May 2025 proposed demolishing everything except Hall 1 and building towers of 70–120 m.
- **Ground** (`condition.ground`): The settlement history of the columns points to the ground, the alluvium of the Sava, as the sensitive part. The riverbank is a floodplain.
- **Land of the fairground** (`dimensions.fairground`): The Fair and Hall 1 occupy about 16–24 ha of riverbank land.
- **Glazing and volume** (`fabric.glazingVolume`): Single glazing from the 1950s and an enclosed volume of roughly 200,000 m³.
- **Dispute** (`dispute.status`): The Fair is at the centre of the largest urban dispute in Serbia, over Belgrade Waterfront, its special law and EXPO. After the elections of October 2026 the fate of the Fair and of the opera is open. The research note records no court case.
- **Public access** (`access.public`): Outside events a group visit has to be arranged with the Fair (technical and rental service). Without that, the exterior, the link through Hall 4 and Hall 3 are realistically accessible.

### Beogradski hipodrom

- **Plan in force** (`planning.status`): The General Urban Plan of 2016 is still in force according to Beoland, and the draft General Urban Plan 2041 has not been adopted. No draft on public review was found up to December 2026. Relocation is a planning intention, not a decision.
- **Grandstand structure** (`fabric.grandstandStructure`): Judging by the period and type, the grandstand is probably reinforced concrete, with steel or timber in the roof. Neither the structure nor the designer is confirmed.
- **Dispute** (`dispute.status`): No court case is known. The relocation talk of 2017 met a petition and protests; relocation now appears in an unadopted draft plan, and towers are proposed on neighbouring land with an unknown client.
- **Surroundings** (`context.surroundings`): To the west are Radnička street and the inner ring road towards the Ada Bridge and Ada Ciganlija. To the north are the former Jugopetrol depot (Belgrade Waterfront), the Old Sugar Refinery (sold in 2024 to Vrenje d.o.o.) and the Belgrade Fair. To the south and east are Topčider park and railway station and the Topčiderska river, with the Sava embankment beyond.
- **EXPO 2027** (`context.expo2027`): EXPO 2027 takes place in Surčin (15 May–15 August 2027). No direct link to the Hippodrome was found; the link is indirect, through faster growth of Belgrade Waterfront and the Fair.
- **Terrain and ecology** (`context.landscape`): The site lies on the flat alluvial floor of the Sava and Topčiderska valleys near the embankment; flooding and high groundwater are likely factors. Its 24 ha of permeable ground and trees act as a cool island and a link in the corridor Ada – Sava embankment – Topčider – Košutnjak.

### Stara šećerana

- **Ground contamination** (`condition.contamination`): Contamination of the ground is likely, given the leaks reported in 2022. No soil survey was found.
- **Construction and materials** (`fabric.construction`): Load-bearing walls of solid brick with segmental arches, steel trusses and iron columns in the halls, timber roof trusses on the smaller buildings, and reinforced concrete in the additions after 1925 and 1945.
- **Dispute** (`dispute.status`): No court case is known. The 2024 sale was contested by activists, and in July 2026 the change of the theatre's director renewed public criticism. The owner has published nothing.

### Topovske šupe

- **Built** (`origin.built`): The year the surviving sheds were built was not found. A late-19th-century date, in the Kingdom of Serbia, is likely but unproven; the suggested 1890s is not confirmed.
- **Place in the Holocaust in Serbia** (`memory.roleInHolocaust`): Topovske šupe was the first phase: the men were killed in the autumn of 1941 in hostage shootings. Sajmište was the second: women and children were killed in a gas van in the spring of 1942. This is why one law binds both sites into one memorial system.
- **Construction and materials** (`fabric.construction`): No source describes the construction of the sheds. Brick in lime mortar, timber roof trusses and tile or sheet-metal roofing, with wide openings at the front for the guns, are typical of military sheds of this period in Belgrade.
- **Dispute** (`dispute.status`): The memorial question is stalled: no demolition, construction, adopted plan or competition was reported in 2025–2026, while Roma and Jewish organisations keep calling for a museum and for joint decisions. A compensation case over the expropriated parcels has been before the Second Basic Court since September 2023.
- **Today's users** (`context.users`): Today's users are the residents of the informal settlement, the company in the buildings, drivers, neighbours and football fans walking to the stadiums.

## Zastarelo: sadašnje stanje sa dokazom starijim od 18 meseci

### Generalštab

- **Structural assessment** (`condition.assessment`), dokaz iz 2014/2016: The last systematic study is the IMS Institute's of 2014. Cracks, and the need to replace all slabs in part of building A, were noted in 2015–16. No comprehensive public assessment has been made since; cores, reinforcement, cracks and slabs need investigation.

### Hala 1 Beogradskog sajma

- **Owner** (`ownership.owner`), dokaz iz 2023-03-16: On 16 March 2023 the land and buildings of the Fair were transferred to the State and then to Belgrade Waterfront, in which Eagle Hills holds about two thirds. The contract and the price are not public.
- **Fate of the other halls** (`planning.otherHalls`), dokaz iz 2025-05: Halls 4 to 14 are intended for housing and commercial uses under the plan. A draft of May 2025 proposed demolishing everything except Hall 1 and building towers of 70–120 m.
- **Condition** (`condition.overall`), dokaz iz 2023-09-13: The IMS Institute's assessment of 2023 rated Hall 1 4 on a scale of 6, “lightly damaged”: damaged concrete cover over cables and reinforcement, inadequate fire resistance of the ring, a crack in the lower zone of the box-section ring from uneven settlement and rotation of a column footing, and radial cracks through the full depth of the ground-floor slab. Of the V-columns, seven have stopped settling, five have settled less than 25 mm, one about 50 mm, and one 83 mm with no sign of stabilising.
- **Condition of Halls 2 and 3** (`condition.hallsTwoThree`), dokaz iz 2023-09-13: In the same IMS assessment of 2023, Hall 2 was rated 4 of 6 and Hall 3 3 of 6, with radial cracks of about 1 mm in the ring beams.
- **Ground** (`condition.ground`), dokaz iz 2023-09-13: The settlement history of the columns points to the ground, the alluvium of the Sava, as the sensitive part. The riverbank is a floodplain.

### Beogradski hipodrom

- **Relocation to Ovča in the draft GUP 2041** (`planning.gup2041`), dokaz iz 2022-06: The draft General Urban Plan 2041, on early public review in June 2022, proposes a new hippodrome at Ovča (Palilula, on the left bank of the Danube), on the grounds that the present one lacks the infrastructure for international races. The relocation exists only in this draft.
- **Rules of the Topčider ensemble** (`planning.topciderRules`), dokaz iz 2025-05-28: According to N1, a competition is compulsory within the Topčider ensemble, in cooperation with the Republic heritage institute; buildings may be at most 20 m high, and shopping centres and similar uses are prohibited. These rules are set out in the plan for the neighbouring Jugopetrol site.
- **Relation to Belgrade Waterfront** (`planning.belgradeWaterfront`), dokaz iz 2025-05-28: Belgrade Waterfront bought the Jugopetrol land, between the Old Sugar Refinery, the Hippodrome and the Ada Bridge, in 2021 for €27 million. Amendments to its spatial plan widened its area by about 327 ha, including the Belgrade Fair. The Hippodrome is formally outside the Belgrade Waterfront area, but is expected to be surrounded by it.
- **Tower renders, 2025** (`planning.towerRenders`), dokaz iz 2025-05-28: In May 2025 the visualisation studio CGI Kite published renders of four towers beside the approaches to the Ada Bridge, in two versions: the racecourse kept at its present size, or reduced by about 50%. The client is not known, and the plots belong to the City. N1 judges such towers hard to realise under the current Topčider rules.
- **Condition** (`condition.overall`), dokaz iz 2018/2021: The grandstand roof, burned in the fire of 30 October 1999, had not been rebuilt by 2018–2021. No confirmation of the state in 2026 was found; it has to be checked on site.
- **Condition of the stables** (`condition.stables`), dokaz iz 2007-03-22: Most stables were in poor condition, some improvised in the 1990s, according to a source of 2007. No newer survey was found.
- **Dispute** (`dispute.status`), dokaz iz 2025-05-28: No court case is known. The relocation talk of 2017 met a petition and protests; relocation now appears in an unadopted draft plan, and towers are proposed on neighbouring land with an unknown client.

### Stara šećerana

- **Owner** (`ownership.owner`), dokaz iz 2024-07-24: Vrenje d.o.o., which bought the complex at auction on 11 June 2024 for RSD 690 million (about €5.9 million) and was formally declared the buyer on 24 July 2024.
- **Who owns the buyer** (`ownership.structure`), dokaz iz 2024-06: The press gives two different ownership structures for Vrenje, and the later one does not add up to 100%.
- **Plan in force** (`planning.status`), dokaz iz 2024-06-26: The detailed regulation plan of 2016 assigns the complex to culture (museums, exhibition spaces, theatres, cinemas, libraries). It bars housing and industry and allows at most 20% commercial use. Any intervention needs conditions and consent from the city's heritage institute; demolition is not permitted, only adaptation.
- **Relation to Belgrade Waterfront** (`planning.belgradeWaterfront`), dokaz iz 2024-08-23: A Government decision of 5 April 2024 widened the Belgrade Waterfront area by 327 ha, and its map included the refinery plot. The draft amendments to the spatial plan, on early public review until 21 August 2024, leave the refinery out.
- **Condition** (`condition.overall`), dokaz iz 2022-08-04: In August 2022 the roof structure of the central hall was collapsing, the silos were rusted, a liquid resembling heavy fuel oil was leaking from barrels, there were traces of sulphur on tanks and a warning about leaking phosphoric acid. No newer survey was found.
- **Ground contamination** (`condition.contamination`), dokaz iz 2022-08-04: Contamination of the ground is likely, given the leaks reported in 2022. No soil survey was found.

### Topovske šupe

- **Protection** (`protection.status`), dokaz iz 2019: The City heritage institute's temporary protection existed by 2009 and was extended in May 2018 for three more years, the legal maximum, so it lapsed around May 2021. A procedure to declare a cultural monument was started. No government act declaring the site a cultural property was found.
- **Five-metre distance** (`protection.distanceRule`), dokaz iz 2007/2024: The Ministry of Labour and Veterans' Affairs asked that new construction be at least 5 m from the ruins and the park.
- **Plan in force** (`planning.status`), dokaz iz 2024-01-19: In January 2024 a new detailed regulation plan had been in preparation for about two years. The plan in force allows only roads on the expropriated parcels. Construction had not started.

## Presedani bez proverenog izvora

Centennial Hall (Hala Stulecia, Jahrhunderthalle) (Wrocław, PL); Center Rog (Ljubljana, SI); CNIT (Paris La Défense, FR); Dongdaemun Stadium and Dongdaemun Design Plaza (Seoul, KR); Elbphilharmonie (Hamburg, DE); Gas Works Park (Seattle, US); Hotel Jugoslavija (Belgrade, RS); Kaiser-Wilhelm-Gedächtniskirche (Berlin, DE); Kazerne Dossin (Mechelen, BE); Kincsem Park (Budapest, HU); Kineska četvrt (Chinese Quarter) (Novi Sad, RS); Matadero (Madrid, ES); Mémorial de la Shoah, Drancy (Drancy, FR); Old Bridge (Stari most) (Mostar, BA); Palazzo del Lavoro (Turin, IT); ParisLongchamp (Paris, FR); Reichstag (Berlin, DE); Royal Albert Hall (London, GB); Sewoon Sangga (Seoul, KR); Suikerfabriek (Suikerterrein) (Groningen, NL); Tempelhofer Feld (Berlin, DE); Tempodrom and Kraftwerk (Berlin, DE); Tobacco City (Plovdiv, BG); Topographie des Terrors (Berlin, DE); Torino Esposizioni (Nervi, Salone B) (Turin, IT); Vijećnica (Sarajevo, BA); Westerbork (Westerbork, NL); Westergasfabriek (Amsterdam, NL); Zagreb Fair (Zagrebački Velesajam) (Zagreb, HR); Zollverein (Essen, DE).

Potvrđenih presedana: 9 od 39.

## Akteri na više lokacija

- **Institute for the Protection of Cultural Monuments of the City of Belgrade** (`city-heritage-institute`): generalstab, hala-1, hipodrom, stara-secerana, topovske-supe
- **Ministry of Culture** (`ministry-of-culture`): generalstab, hala-1, stara-secerana, topovske-supe
- **Belgrade Waterfront d.o.o. (Eagle Hills and the Republic of Serbia)** (`belgrade-waterfront`): hala-1, hipodrom, stara-secerana
- **City of Belgrade** (`city-of-belgrade`): hipodrom, stara-secerana, topovske-supe
- **Republic Institute for the Protection of Cultural Monuments** (`republic-heritage-institute`): generalstab, hala-1, hipodrom
- **DOCOMOMO Serbia** (`docomomo-serbia`): generalstab, hala-1
- **Government of Serbia** (`government-of-serbia`): generalstab, hala-1
- **IMS Institute** (`ims-institute`): generalstab, hala-1
- **Ministarstvo prostora** (`ministarstvo-prostora`): hala-1, hipodrom
- **National Assembly** (`national-assembly`): generalstab, topovske-supe
- **RERI (Renewables and Environmental Regulatory Institute)** (`reri`): generalstab, hala-1
- **Serbian Academy of Sciences and Arts** (`sanu`): generalstab, hala-1
- **Student List (Studentska lista)** (`student-list`): generalstab, hala-1
- **Vrenje d.o.o.** (`vrenje`): hipodrom, stara-secerana

## Izvori koje deli više lokacija

- [CRTA: Konačni rezultati parlamentarnih izbora 2026](https://crta.plus/sr/updates/konacni-rezultati-parlamentarnih-izbora-2026/): generalstab, hala-1
