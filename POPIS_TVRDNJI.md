# Popis tvrdnji

Generisano iz `data/sites/*.json` komandom `node tools/index.js`. Stanje provere: 2026-12-02. Ne uređuje se ručno.

Status važi za tvrdnju, ne za lokaciju. „Potvrđeno“ znači da je istraživanje od 2. 12. 2026. uz tvrdnju navelo izvor; pri prevođenju beleški u dosijee izvori nisu ponovo otvarani.

## Zbir

| Lokacija | Tvrdnji | Potvrđeno | Sporno | Izvedeno | Neprovereno | Nedostaje | Zastarelo | Izvor pripisan po temi | Događaja | Izvora |
|---|---|---|---|---|---|---|---|---|---|---|
| Generalštab | 41 | 30 | 1 | 5 | 1 | 4 | 0 | 0 | 37 | 52 |
| Hala 1 Beogradskog sajma | 40 | 30 | 1 | 6 | 0 | 3 | 5 | 0 | 26 | 56 |
| Beogradski hipodrom | 42 | 29 | 2 | 6 | 3 | 2 | 7 | 0 | 34 | 53 |
| Stara šećerana | 33 | 28 | 0 | 3 | 0 | 2 | 5 | 0 | 30 | 49 |
| Topovske šupe | 46 | 36 | 0 | 6 | 2 | 2 | 5 | 0 | 35 | 32 |
| **Ukupno** | **202** | **153** | **4** | **26** | **6** | **13** | **22** | **0** | **162** | **241** |

- **Zastarelo:** tvrdnja o sadašnjem stanju čiji je najnoviji dokaz stariji od 18 meseci.
- **Izvor pripisan po temi:** potvrđena tvrdnja kojoj je izvor dodeljen sa spiska izvora lokacije jer pokriva temu; beleška nije zapisala vezu tvrdnje i izvora. To je prvi red za ponovnu proveru.
- **Nezavisno proverene tvrdnje:** `generalstab/dispute.investorContractEnded`, `hala-1/condition.overall`, `stara-secerana/use.management`.

## Sporno: izvori se ne slažu

### Generalštab

- **Date of the termination agreement** (`dispute.contractTermination`): Sources give different dates for the signing of the termination agreement: 16 November 2026, according to the minister, or 23 October 2026, according to the document published by Nova.rs.
  - Signed on 16 November 2026: minister Aleksandra Sofronijević told Insajder that day in writing that the termination agreement “was signed today”. [Insajder, 2026-11-16](https://insajder.net/teme/sofronijevic-za-insajder-danas-potpisan-ugovor-o-raskidu-za-generalstab-ugovorne-strane-nemaju-nikakva-uzajamna-potrazivanja)
  - Signed on 23 October 2026, according to Nova.rs, which published the text of the agreement on 26 November 2026; signed by Sofronijević and by Chad Mizel for Atlantic Incubation Partners. [Nova.rs, 2026-11-26](https://nova.rs/vesti/biznis/otkrivamo-dokument-sta-pise-u-sporazumu-o-raskidu-ugovora-sa-firmom-trampovog-zeta-o-gradnji-kula-na-mestu-generalstaba)
  - Napomena: The old text gave the ministry's date as “around 16–17 November”; the minister's statement is of 16 November. 021.rs (26 November) describes the agreement but gives no date of signing, only that it took effect on the day of signing. No source found explains the difference: the document may carry an earlier date than the announced signing, but this is not confirmed.

### Hala 1 Beogradskog sajma

- **Largest dome in the world** (`identity.largestDome`): Sources differ on how long Hall 1 was the largest dome in the world.
  - From 1957 to 1965, according to the Wikipedia articles on Hall 1 (English and Serbian). [Wikipedia (English)](https://en.wikipedia.org/wiki/Belgrade_Fair_%E2%80%93_Hall_1), [Wikipedia (Serbian)](https://sr.wikipedia.org/sr-ec/%D0%A5%D0%B0%D0%BB%D0%B0_1_%D0%91%D0%B5%D0%BE%D0%B3%D1%80%D0%B0%D0%B4%D1%81%D0%BA%D0%BE%D0%B3_%D1%81%D0%B0%D1%98%D0%BC%D0%B0)
  - From 1957 to 1963, according to Wikipedia’s List of largest domes, which has the Assembly Hall at Urbana (122 m) taking the record in 1963. [Wikipedia (English)](https://en.wikipedia.org/wiki/List_of_largest_domes)
  - Napomena: No primary or scholarly source opened gives the end year. DOCOMOMO Serbia (and its 2023 memorandum) say only that Hall 1 still holds the world record as the prestressed dome with the largest span and the largest span in Europe. Searched: “najveća kupola na svetu do 1965”, list of largest domes. The list’s own chronology (Assembly Hall 1963) favours 1963.

### Beogradski hipodrom

- **Opened** (`origin.built`): The Hippodrome opened in 1914, and the First World War interrupted racing almost at once. Sources differ on the first race day: Vidovdan, 28 June 1914, the day of the Sarajevo assassination, or 27 May 1914, which one source specifies as Old Style (9 June New Style).
  - First race on Vidovdan 1914, the day of the Sarajevo assassination (28 June New Style). Telegraf (2017) and English Wikipedia (citing Politika, 26 June 2014). [Telegraf, 2017-09-21](https://www.telegraf.rs/vesti/beograd/2897586-da-li-znate-koji-je-najstariji-sportski-objekat-u-beogradu-foto), [Wikipedia (English)](https://en.wikipedia.org/wiki/Belgrade_Hippodrome)
  - Opened on 27 May 1914; the MPN Magazin text (2023) says this is Old Style, i.e. 9 June New Style. [Beogradske vesti (beogradskevesti.info)](https://beogradskevesti.info/hipodrom-u-beogradu/), [MPN Magazin (Substack), 2023-02-04](https://milanpecanikolic.substack.com/p/mara-resavkinja)
  - Napomena: Checked 2026-12-02. Neither variant cites a primary source. The two dates cannot be the same day in different calendars: Vidovdan 1914 is 15 June Old Style / 28 June New Style, while 27 May Old Style is 9 June New Style; both fall in June New Style, which explains the inputs' “June 1914”. Danas (2018) and Republika (2025) give only the year 1914. A search snippet of Politika (2017) also gives Vidovdan, and a cukaricavesti.rs snippet gives 27 May, but both pages returned 403/404. The probable settling source, Politika's “Galop u susret Velikom ratu” (N. Belić, 26 June 2014, politika.rs/sr/clanak/297465), returned 403; Politika's 1914 issues were not searched.
- **Grandstand capacity** (`dimensions.grandstandSeats`): The operator's pages disagree on the grandstand: “Resursi” gives 2,260 seats in the main grandstand, a King's box for VIP guests and two auxiliary stands with 860 seats; “Hipodrom danas” gives 960 seats and says the auxiliary stands were written off. Politika (2014) counted about 400 temporary plastic chairs on the remains of the burnt stand, against about 600 seats before the 1999 fire.
  - Main grandstand 2,260 seats, King's (VIP) box and two auxiliary stands with 860 seats (operator's “Resursi” page; also Serbo-Croatian Wikipedia). [JP Hipodrom Beograd](https://www.hipodrombeograd.rs/o-nama/resursi), [Wikipedia (Serbo-Croatian)](https://sh.wikipedia.org/wiki/Hipodrom_Beograd)
  - Main grandstand 960 seats and King's (VIP) box; the two auxiliary stands put up after the fire were written off (operator's “Hipodrom danas” page). HUG said in 2018 that they were sold as scrap metal. [JP Hipodrom Beograd](https://www.hipodrombeograd.rs/o-nama/hipodrom-danas), [Politika, 2018](https://www.politika.rs/sr/clanak/398725)
  - About 400 temporary plastic chairs on the remains of the stand in 2014, against about 600 seats before the 1999 fire. [Politika, 2014-06-26](https://www.politika.rs/sr/clanak/297465)
  - Napomena: Checked 2026-12-02. Vreme (2007) gives none of these figures and was dropped. The scrap-metal sale is HUG's claim as reported by Politika (20 February 2018); its date is not given.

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

- **Possible future partner** (`planning.eagleHills`): Eagle Hills has been mentioned as a possible future partner for the site. — Marked unconfirmed in the research note; no source recorded. Searched on 2 December 2026 (“Generalštab Eagle Hills 2026”, Serbian and English): no source names Eagle Hills as a future partner. Danas (December 2025) reports that Eagle Hills declined to comment on Kushner's withdrawal and that, according to Reuters, its chairman Alabbar had worked with Kushner on a possible investment at the site. On 16 November 2026 minister Sofronijević told Insajder that her ministry had no knowledge of a new partner and had received no such requests.

### Beogradski hipodrom

- **Protection of the grandstand itself** (`protection.grandstand`): Vreme (2007) writes that the grandstand “uživa status spomenika kulture” (enjoys the status of a cultural monument). No protection act for the grandstand alone, separate from the Topčider ensemble, was found. — Re-checked 2026-12-02: the Vreme wording is confirmed (it says “status of a cultural monument”, not “protected”), but no source for a separate act was found. Searched: Serbian queries on “spomenik kulture” + tribina/Kraljeva tribina; kultura.rs/objekat/2121 (connection refused); beogradskonasledje.rs Topčider entries (redirect to the homepage). A search snippet of the city institute's Topčider entry lists only “sportski objekti: hipodrom, strelište, sportski objekti nekadašnjeg DIF-a”; the blog source lists “Hipodrom sa starom tribinom”. So the grandstand is named within the ensemble, not separately protected as far as found.
- **Last major renovation** (`fabric.grandstandRenovation`): The last major renovation of the grandstand was in the 1980s. — Checked 2026-12-02. English Wikipedia says “Last major renovation occurred in the 1980s” of the Hippodrome as a whole, not of the grandstand, without its own citation. The operator's “Hipodrom danas” page dates only the present trotting track to the 1980s. No source naming a renovation of the grandstand was found (searched: tribina rekonstrukcija/renoviranje, Politika and operator pages).
- **Contaminated neighbouring ground** (`context.jugopetrolContamination`): The neighbouring Jugopetrol site, a former store for petroleum products, has contaminated ground. Remediation is a precondition for any use there. — Marked [P/I] in the research note, but the source was not recorded. Checked 2026-12-02: Serbian searches (Jugopetrol / Radnička / Careva ćuprija + zagađeno zemljište, kontaminacija, remedijacija, sanacija) found the site's history as Shell/Jugopetrol/NIS fuel tanks and its planning (2017 competition, Belgrade Waterfront plan amendments), but no source on soil contamination or a remediation requirement.

### Topovske šupe

- **Design competition** (`planning.competition`): No source reports that the competition announced in 2021 was held. In August 2026 the director of the Staro Sajmište Memorial Centre said the Centre still had no legal means to arrange the site. — A negative finding. Searched on 2 December 2026 (Serbian and English: “konkurs memorijal Topovske šupe”, “Topovske šupe 2026”, Javni servis 2025, Terraforming 2026, Politika 2026) and found no announcement or result. According to search snippets, the 2021 promise tied the competition to adoption of a detailed regulation plan; the N1 page is blocked (403) and was not reopened.
- **Roma organisations' consent** (`dispute.romaConsent`): English Wikipedia says that Roma organisations, whose consent was also needed, gave consent to the demolition of both buildings. The Politika article it cites says only that the heritage institute needed the consent of the National Council of the Roma National Minority (and of the Federation of Jewish Communities) to relocate the buildings, not that it was given. — Not to be repeated as fact. Opened: Politika of 25 and 30 January 2019, SJOS of 25 January 2019 and Glas Amerike of 24 January 2019, none of which reports Roma consent. The N1 articles of 28 January and 1 February 2019 cited by Wikipedia are blocked (403). The search “Nacionalni savet romske nacionalne manjine Topovske šupe” found no statement of consent.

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
- **Pressure on the site** (`context.pressure`): The site is threatened by neglect and forgetting, private ownership, lack of funds and a planning process that has not concluded, not by war. That about 3.3 ha of building land in Voždovac makes the commercial pressure structural is our assessment.
- **Today's users** (`context.users`): Today's users are the residents of the informal settlement, the company in the buildings, drivers, neighbours and football fans walking to the stadiums.

## Zastarelo: sadašnje stanje sa dokazom starijim od 18 meseci

### Hala 1 Beogradskog sajma

- **Fate of the other halls** (`planning.otherHalls`), dokaz iz 2025-05: Halls 4 to 14 are intended for housing and commercial uses under the plan. A draft of May 2025 proposed demolishing everything except Hall 1 and building towers of 70–120 m.
- **Condition** (`condition.overall`), dokaz iz 2023-09-13: The IMS Institute's assessment of 2023 rated Hall 1 4 on a scale of 1 (dangerous) to 6 (good), “less damaged”: damaged concrete cover down to the cables and reinforcement, inadequate fire resistance of the whole ring, a crack in the lower zone of the box-section ring from uneven settlement and rotation of a main column footing, and radial cracks through the full depth of the ground-floor slab. Of the main V-columns, settlement has stabilised at seven and still grows at one; five have settled no more than 25 mm, one tends to stop at about 50 mm, and one, at 83 mm, shows no sign of stopping.
- **Condition of Halls 2 and 3** (`condition.hallsTwoThree`), dokaz iz 2023-09-13: In the same IMS assessment of 2023, Hall 2 was rated 4 of 6, with damage of minor extent; Hall 3 was rated 3 of 6, with radial cracks about 1 mm wide on the underside of the circular ring slabs, between the middle and outer beams.
- **Ground** (`condition.ground`), dokaz iz 2023-09-13: The settlement history of the columns points to the ground, the alluvium of the Sava, as the sensitive part. The riverbank is a floodplain.
- **Belgrade and its opera** (`context.operaHouse`), dokaz iz 2024-02-14: Belgrade has never built a purpose-built opera house, which has been discussed since 1940, nor a concert hall; the Belgrade Philharmonic has had no adequate hall in its hundred years.

### Beogradski hipodrom

- **Relocation to Ovča in the draft GUP 2041** (`planning.gup2041`), dokaz iz 2022-06: The draft General Urban Plan 2041, put on early public review in June 2022, includes a “Hipodrom Ovča”; according to Nova.rs the Belgrade Hippodrome is to move from its present site to Ovča by 2041, the plan giving no details of the new facility.
- **Rules of the Topčider ensemble** (`planning.topciderRules`), dokaz iz 2025-05-28: According to N1, a competition is compulsory within the Topčider ensemble, in cooperation with the Republic heritage institute; buildings may be at most 20 m high, and shopping centres and similar uses are prohibited. These rules are set out in the plan for the neighbouring Jugopetrol site.
- **Relation to Belgrade Waterfront** (`planning.belgradeWaterfront`), dokaz iz 2025-05-28: Belgrade Waterfront bought the former Jugopetrol land, between the Old Sugar Refinery, the Hippodrome and the Ada Bridge, at a public auction in 2021 for €27 million. A decision amending its spatial plan, published in April 2024, widened the area by about 327 ha, including the Belgrade Fair and plots in Čukarica up to the Hippodrome. The Hippodrome itself is not included; N1 (2025) writes that the two are to become neighbours.
- **Tower renders, 2025** (`planning.towerRenders`), dokaz iz 2025-05-28: In May 2025 the visualisation studio CGI Kite published renders of four towers beside the approaches to the Ada Bridge, in two versions: the racecourse kept at its present size, or reduced by about 50%. The client is not known, and the plots belong to the City. N1 judges such towers hard to realise under the current Topčider rules.
- **Condition** (`condition.overall`), dokaz iz 2019-06-03: The main grandstand, whose seating and roof burned in the fire of 30 October 1999, had still not been reconstructed in June 2019. The operator's website (live in 2026, undated) still lists the reconstruction of the central grandstand as a priority and says the two auxiliary stands put up after the fire have been decommissioned. The state in December 2026 has to be checked on site.
- **Condition of the stables** (`condition.stables`), dokaz iz 2007-03-22: In 2007 most stables were in a wretched state; some newer ones had been put up in the 1990s in an ad hoc style, and the deputy mayor doubted they had permits. No newer survey was found.
- **Dispute** (`dispute.status`), dokaz iz 2025-05-28: No court case is known. The relocation talk of 2017 met a petition and protests; relocation now appears in an unadopted draft plan, and towers are proposed on neighbouring land with an unknown client.

### Stara šećerana

- **Owner** (`ownership.owner`), dokaz iz 2024-07-24: Vrenje d.o.o., which bought the complex at auction on 11 June 2024 for RSD 690 million (about €5.9 million). On 24 July 2024, after the State had not used its right of pre-emption, the Agency announced that the conditions were met to declare Vrenje the buyer.
- **Plan in force** (`planning.status`), dokaz iz 2024-06-26: The detailed regulation plan of 2016 assigns the complex to culture (museums, exhibition spaces, theatres, cinemas, libraries). It bars housing and industry and allows at most 20% commercial use. Any intervention needs conditions and consent from the city's heritage institute; demolition is not permitted, only adaptation.
- **Relation to Belgrade Waterfront** (`planning.belgradeWaterfront`), dokaz iz 2024-08-23: A Government decision of 5 April 2024 widened the Belgrade Waterfront area by 327 ha, and its map included the refinery plot. The draft amendments to the spatial plan, on early public review until 21 August 2024, leave the refinery out.
- **Condition** (`condition.overall`), dokaz iz 2022-08-04: In August 2022 the roof structure of the central hall was collapsing, the silos were rusted, a liquid resembling heavy fuel oil was leaking from barrels, there were traces of sulphur on tanks and a warning about leaking phosphoric acid. No newer survey was found.
- **Ground contamination** (`condition.contamination`), dokaz iz 2022-08-04: Contamination of the ground is likely, given the leaks reported in 2022. No soil survey was found.

### Topovske šupe

- **Protection** (`protection.status`), dokaz iz 2019: The City heritage institute's temporary protection existed by 2009 and was extended in May 2018 for three more years, the legal maximum, so it lapsed around May 2021. A procedure to declare a cultural monument was started. No government act declaring the site a cultural property was found.
- **Five-metre distance** (`protection.distanceRule`), dokaz iz 2017-11-18: In November 2017 the Ministry of Labour, Veteran and Social Affairs said that the investor must preserve the existing camp buildings and the memorial park with the plaque, and that the building line of any new building should be planned at least five metres from them. New buildings were allowed on the rest of the site.
- **Which plot each shed stands on** (`ownership.buildingsSplit`), dokaz iz 2019-01-30: In January 2019 one of the two surviving camp buildings, with the wall, stood on the parcel bought by Delta (“on the edge of our parcel”, Delta told Politika). The other stood on a different parcel, on the route of the planned inner ring road. English Wikipedia says that parcel is owned by the City; the Politika articles opened do not name its owner.
- **Plan in force** (`planning.status`), dokaz iz 2024-01-19: In January 2024 a new detailed regulation plan had been in preparation for about two years. The plan in force allows only roads on the expropriated parcels. Construction had not started.
- **Where the plaque is** (`fabric.plaqueLocation`), dokaz iz 2005/2019-05-02: The memorial to the Jewish and Roma victims, a bronze plaque in Serbian, Hebrew and English, was placed in 2005 on the boundary wall of the site. It was designed by architect Aleksandar Saša Nećak and made by JKP Zelenilo Beograd. That plaque was stolen in 2017, and a new one was unveiled on 2 May 2019. A separate 1951 plaque to fallen comrades is on one of the camp buildings.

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
