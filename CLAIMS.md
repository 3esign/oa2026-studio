# Claims register

Generated from `data/sites/*.json` by `node tools/index.js`. Last checked: 2026-12-03. Do not edit by hand.

A status belongs to a claim, not to a site. Statuses were first carried over from the research notes of 2 December 2026. The sources were then opened and read in five rounds of checking (2–3 December 2026): unverified and disputed claims, confirmed claims whose source had been assigned by topic, every timeline event, stale claims about the present state, and finally precedents and conclusions. “Confirmed” means that an opened source says so. A “matched” link means the source was assigned by topic and the link between claim and source was not recorded.

## Summary

| Site | Claims | Confirmed | Disputed | Inferred | Unverified | Missing | Stale | Source matched by topic | Events | Sources |
|---|---|---|---|---|---|---|---|---|---|---|
| General Staff and Ministry of Defence complex | 41 | 30 | 1 | 5 | 1 | 4 | 0 | 0 | 37 | 61 |
| Belgrade Fair, Hall 1 | 41 | 31 | 2 | 5 | 0 | 3 | 3 | 0 | 27 | 85 |
| Belgrade Hippodrome | 42 | 29 | 2 | 6 | 3 | 2 | 3 | 0 | 36 | 63 |
| The Old Sugar Refinery | 33 | 28 | 0 | 3 | 0 | 2 | 3 | 0 | 33 | 69 |
| The Artillery Sheds | 46 | 36 | 0 | 6 | 2 | 2 | 3 | 0 | 35 | 37 |
| **Total** | **203** | **154** | **5** | **25** | **6** | **13** | **12** | **0** | **168** | **313** |

- **Stale:** a claim about the present state whose newest evidence is more than 18 months old.
- **Source matched by topic:** a claim whose source was taken from the site’s source list because it covers the topic, without a recorded link between the claim and the source. These are the first to recheck.
- **Independently cross-checked claims:** `generalstab/dispute.investorContractEnded`, `hala-1/condition.overall`, `stara-secerana/use.management`.

## Disputed: the sources disagree

### General Staff and Ministry of Defence complex

- **Date of the termination agreement** (`dispute.contractTermination`): Sources give different dates for the signing of the termination agreement: 16 November 2026, according to the minister, or 23 October 2026, according to the document published by Nova.rs.
  - Signed on 16 November 2026: minister Aleksandra Sofronijević told Insajder that day in writing that the termination agreement “was signed today”. [Insajder, 2026-11-16](https://insajder.net/teme/sofronijevic-za-insajder-danas-potpisan-ugovor-o-raskidu-za-generalstab-ugovorne-strane-nemaju-nikakva-uzajamna-potrazivanja)
  - Signed on 23 October 2026, according to Nova.rs, which published the text of the agreement on 26 November 2026; signed by Sofronijević and by Chad Mizel for Atlantic Incubation Partners. [Nova.rs, 2026-11-26](https://nova.rs/vesti/biznis/otkrivamo-dokument-sta-pise-u-sporazumu-o-raskidu-ugovora-sa-firmom-trampovog-zeta-o-gradnji-kula-na-mestu-generalstaba)
  - Note: The old text gave the ministry's date as “around 16–17 November”; the minister's statement is of 16 November. 021.rs (26 November) describes the agreement but gives no date of signing, only that it took effect on the day of signing. No source found explains the difference: the document may carry an earlier date than the announced signing, but this is not confirmed.

### Belgrade Fair, Hall 1

- **Largest dome in the world** (`identity.largestDome`): Sources differ on how long Hall 1 was the largest dome in the world.
  - From 1957 to 1965, according to the Wikipedia articles on Hall 1 (English and Serbian). [Wikipedia (English)](https://en.wikipedia.org/wiki/Belgrade_Fair_%E2%80%93_Hall_1), [Wikipedia (Serbian)](https://sr.wikipedia.org/sr-ec/%D0%A5%D0%B0%D0%BB%D0%B0_1_%D0%91%D0%B5%D0%BE%D0%B3%D1%80%D0%B0%D0%B4%D1%81%D0%BA%D0%BE%D0%B3_%D1%81%D0%B0%D1%98%D0%BC%D0%B0)
  - From 1957 to 1963, according to Wikipedia’s List of largest domes, which has the Assembly Hall at Urbana (122 m) taking the record in 1963. [Wikipedia (English)](https://en.wikipedia.org/wiki/List_of_largest_domes)
  - Note: No primary or scholarly source opened gives the end year. DOCOMOMO Serbia (and its 2023 memorandum) say only that Hall 1 still holds the world record as the prestressed dome with the largest span and the largest span in Europe. Searched: “najveća kupola na svetu do 1965”, list of largest domes. The list’s own chronology (Assembly Hall 1963) favours 1963.
- **Design competition** (`origin.competition`): The design competition for the new Fair closed on 21 April 1954 and was won by Vladeta Maksimović and Milorad Pantović. Sources differ on when it was announced: in May 1953, or shortly after the site conditions of 24 November 1953.
  - Announced in May 1953 (Politika, 2007); Gradnja.rs (2023) and Nova.rs (2021) also date the call to 1953, and Nova.rs says the winner was chosen in 1954. [Politika, 2007-10-07](https://www.politika.rs/sr/clanak/5286/Kupola-kao-nebeska), [Gradnja.rs, 2023-02-24](https://www.gradnja.rs/rusenje-beogradski-sajam-beograd-na-vodi/), [Nova.rs, 2021-03-20](https://nova.rs/auto/mesecautomobila/beograd-preko-milion-ljudi-videlo-cuda-prvog-sajma-tehnike/)
  - Announced shortly after the site conditions drawn up by the Urban Planning Institute on 24 November 1953, with entries due by 21 April 1954 (DOCOMOMO Serbia, citing the call published in Čovjek i prostor 1954/1). [DOCOMOMO Srbija](https://docomomo.rs/code/uploads/2024/05/COM-RS-011-b-0002-BEogradski-sajam.pdf)
  - Note: Added on 2026-12-03 to settle an internal contradiction: origin.authors said “1953 competition”, origin.constructionStart said the competition was held in 1954. The sources agree that it was judged in 1954; only the date of the call differs. If DOCOMOMO’s “shortly after” fell in early 1954, the call itself would be 1954, which no source states.

### Belgrade Hippodrome

- **Opened** (`origin.built`): The Hippodrome opened in 1914, and the First World War interrupted racing almost at once. Sources differ on the first race day: Vidovdan, 28 June 1914, the day of the Sarajevo assassination, or 27 May 1914, which one source specifies as Old Style (9 June New Style).
  - First race on Vidovdan 1914, the day of the Sarajevo assassination (28 June New Style). Telegraf (2017) and English Wikipedia (citing Politika, 26 June 2014). [Telegraf, 2017-09-21](https://www.telegraf.rs/vesti/beograd/2897586-da-li-znate-koji-je-najstariji-sportski-objekat-u-beogradu-foto), [Wikipedia (English)](https://en.wikipedia.org/wiki/Belgrade_Hippodrome)
  - Opened on 27 May 1914; the MPN Magazin text (2023) says this is Old Style, i.e. 9 June New Style. [Beogradske vesti (beogradskevesti.info)](https://beogradskevesti.info/hipodrom-u-beogradu/), [MPN Magazin (Substack), 2023-02-04](https://milanpecanikolic.substack.com/p/mara-resavkinja)
  - Note: Checked 2026-12-02. Neither variant cites a primary source. The two dates cannot be the same day in different calendars: Vidovdan 1914 is 15 June Old Style / 28 June New Style, while 27 May Old Style is 9 June New Style; both fall in June New Style, which explains the inputs' “June 1914”. Danas (2018) and Republika (2025) give only the year 1914. A search snippet of Politika (2017) also gives Vidovdan, and a cukaricavesti.rs snippet gives 27 May, but both pages returned 403/404. The probable settling source, Politika's “Galop u susret Velikom ratu” (N. Belić, 26 June 2014, politika.rs/sr/clanak/297465), returned 403; Politika's 1914 issues were not searched.
- **Grandstand capacity** (`dimensions.grandstandSeats`): The operator's pages disagree on the grandstand: “Resursi” gives 2,260 seats in the main grandstand, a King's box for VIP guests and two auxiliary stands with 860 seats; “Hipodrom danas” gives 960 seats and says the auxiliary stands were written off. Politika (2014) counted about 400 temporary plastic chairs on the remains of the burnt stand, against about 600 seats before the 1999 fire.
  - Main grandstand 2,260 seats, King's (VIP) box and two auxiliary stands with 860 seats (operator's “Resursi” page; also Serbo-Croatian Wikipedia). [JP Hipodrom Beograd](https://www.hipodrombeograd.rs/o-nama/resursi), [Wikipedia (Serbo-Croatian)](https://sh.wikipedia.org/wiki/Hipodrom_Beograd)
  - Main grandstand 960 seats and King's (VIP) box; the two auxiliary stands put up after the fire were written off (operator's “Hipodrom danas” page). HUG said in 2018 that they were sold as scrap metal. [JP Hipodrom Beograd](https://www.hipodrombeograd.rs/o-nama/hipodrom-danas), [Politika, 2018](https://www.politika.rs/sr/clanak/398725)
  - About 400 temporary plastic chairs on the remains of the stand in 2014, against about 600 seats before the 1999 fire. [Politika, 2014-06-26](https://www.politika.rs/sr/clanak/297465)
  - Note: Checked 2026-12-02. Vreme (2007) gives none of these figures and was dropped. The scrap-metal sale is HUG's claim as reported by Politika (20 February 2018); its date is not given.

## Missing: known gaps

### General Staff and Ministry of Defence complex

- **Site area** (`dimensions.area`): The area of the site in hectares is not given in the research note. Only floor areas are known (see dimensions.floorArea).
- **Bill to repeal the special law** (`planning.repealBill`): Not known. No bill to repeal the special law was found; the note asks for a check on parlament.gov.rs before the workshop.
- **Fencing of the pavement** (`access.fence`): Not known. None of the sources read describes any current fence or closure of the pavement beside the damaged facades.
- **3D survey** (`fabric.survey3d`): No public 3D scan of the complex was found, and no DOCOMOMO Serbia dossier on it. Existing documentation includes B. Kovačević's monograph “Arhitektura zgrade Generalštaba” (2001) and 3D models of a maquette made for an exhibition on Dobrović by Professor Abadić's team.

### Belgrade Fair, Hall 1

- **Competition, permit, budget and schedule of the opera** (`planning.operaTerms`): Not known. No competition, building permit, budget, capacity or deadline for the opera has been published.
- **Roof leaks and earlier repairs** (`condition.leaks`): Not known. No record of roof leaks or of repairs since 2000 was found in the sources.
- **Demolitions on the fairground** (`condition.demolitions`): Not known. Apart from the “Slikarnica” in July 2025, no confirmation was found that any hall had been demolished by 2 December 2026.

### Belgrade Hippodrome

- **Designers** (`origin.authors`): Not known. No available source names the architect of the racecourse or of the main grandstand.
- **Stables and leases** (`use.tenure`): Not known. The legal status of many stables and leases is unclear, and unauthorised structures have been mentioned. The number of horses and stables in use today is not known.

### The Old Sugar Refinery

- **Legal basis of the theatre's stay** (`use.tenancy`): Not known. No lease or contract between KPGT and the private owner has been made public.
- **Owner's project** (`planning.ownerProject`): Not known. No published project, plan amendment or start of works was found for 2025 or 2026. Computer renderings by an unknown client circulated online in 2024.

### The Artillery Sheds

- **Builders** (`origin.authors`): Not known. No architect or builder of the sheds is recorded; the client was the Serbian Ministry of War.
- **Declaration as a cultural property** (`protection.culturalProperty`): Not known. No government decision declaring the site a cultural monument or landmark was found. Forbes and Nova ekonomija (January 2024) say any work needs the heritage institute's consent, but cite no act.

## Unverified: claimed, no source found or recorded

### General Staff and Ministry of Defence complex

- **Possible future partner** (`planning.eagleHills`): Eagle Hills has been mentioned as a possible future partner for the site. — Marked unconfirmed in the research note; no source recorded. Searched on 2 December 2026 (“Generalštab Eagle Hills 2026”, Serbian and English): no source names Eagle Hills as a future partner. Danas (December 2025) reports that Eagle Hills declined to comment on Kushner's withdrawal and that, according to Reuters, its chairman Alabbar had worked with Kushner on a possible investment at the site. On 16 November 2026 minister Sofronijević told Insajder that her ministry had no knowledge of a new partner and had received no such requests.

### Belgrade Hippodrome

- **Protection of the grandstand itself** (`protection.grandstand`): Vreme (2007) writes that the grandstand “uživa status spomenika kulture” (enjoys the status of a cultural monument). No protection act for the grandstand alone, separate from the Topčider ensemble, was found. — Re-checked 2026-12-02: the Vreme wording is confirmed (it says “status of a cultural monument”, not “protected”), but no source for a separate act was found. Searched: Serbian queries on “spomenik kulture” + tribina/Kraljeva tribina; kultura.rs/objekat/2121 (connection refused); beogradskonasledje.rs Topčider entries (redirect to the homepage). A search snippet of the city institute's Topčider entry lists only “sportski objekti: hipodrom, strelište, sportski objekti nekadašnjeg DIF-a”; the blog source lists “Hipodrom sa starom tribinom”. So the grandstand is named within the ensemble, not separately protected as far as found.
- **Last major renovation** (`fabric.grandstandRenovation`): The last major renovation of the grandstand was in the 1980s. — Checked 2026-12-02. English Wikipedia says “Last major renovation occurred in the 1980s” of the Hippodrome as a whole, not of the grandstand, without its own citation. The operator's “Hipodrom danas” page dates only the present trotting track to the 1980s. No source naming a renovation of the grandstand was found (searched: tribina rekonstrukcija/renoviranje, Politika and operator pages).
- **Contaminated neighbouring ground** (`context.jugopetrolContamination`): The neighbouring Jugopetrol site, a former store for petroleum products, has contaminated ground. Remediation is a precondition for any use there. — Marked [P/I] in the research note, but the source was not recorded. Checked 2026-12-02: Serbian searches (Jugopetrol / Radnička / Careva ćuprija + zagađeno zemljište, kontaminacija, remedijacija, sanacija) found the site's history as Shell/Jugopetrol/NIS fuel tanks and its planning (2017 competition, Belgrade Waterfront plan amendments), but no source on soil contamination or a remediation requirement.

### The Artillery Sheds

- **Design competition** (`planning.competition`): No source reports that the competition announced in 2021 was held. In August 2026 the director of the Staro Sajmište Memorial Centre said the Centre still had no legal means to arrange the site. — A negative finding. Searched on 2 December 2026 (Serbian and English: “konkurs memorijal Topovske šupe”, “Topovske šupe 2026”, Javni servis 2025, Terraforming 2026, Politika 2026) and found no announcement or result. According to search snippets, the 2021 promise tied the competition to adoption of a detailed regulation plan; the N1 page is blocked (403) and was not reopened.
- **Roma organisations' consent** (`dispute.romaConsent`): English Wikipedia says that Roma organisations, whose consent was also needed, gave consent to the demolition of both buildings. The Politika article it cites says only that the heritage institute needed the consent of the National Council of the Roma National Minority (and of the Federation of Jewish Communities) to relocate the buildings, not that it was given. — Not to be repeated as fact. Opened: Politika of 25 and 30 January 2019, SJOS of 25 January 2019 and Glas Amerike of 24 January 2019, none of which reports Roma consent. The N1 articles of 28 January and 1 February 2019 cited by Wikipedia are blocked (403). The search “Nacionalni savet romske nacionalne manjine Topovske šupe” found no statement of consent.

## Inferred: a conclusion, not a statement of a source

### General Staff and Ministry of Defence complex

- **Structural system** (`fabric.structure`): Presumably a reinforced-concrete frame, which is typical for the period. None of the sources read describes the structure explicitly.
- **Protection** (`protection.status`): None. The complex was a cultural monument from 2005 until the Government decided on 14 November 2024 to remove it from the register (Official Gazette 90/2024 of 15 November; in effect on 23 November according to Wikipedia). A special law has been in force since 8 November 2025, and on 18 November 2026 the Student List was still asking the new Assembly to repeal it.
- **What the building stands for** (`memory.symbolism`): A memorial place of the 1999 bombing, a symbol of the Yugoslav People's Army and of Yugoslavia, and since 2024 a symbol of civic and student resistance.
- **Setting and users** (`context.setting`): The complex stands on Kneza Miloša, the government and diplomatic axis, on the slope down to the Sava and Belgrade Waterfront. The people around it include Ministry of Defence staff, people walking up from the railway station and Sava Square, and the conservators who refused to support the delisting.
- **Public access** (`access.public`): Exterior only, from public ground. The Ministry of Defence still uses part of the complex, a soldier stopped a press crew from photographing it in May 2025, and in January 2026 the ministry wrote that further collapse could endanger traffic and the lives of passers-by.

### Belgrade Fair, Hall 1

- **Ground** (`condition.ground`): The ground is the sensitive part: when the hall was built it was a heterogeneous “young fill”, some 50 years old, on the site of the former Bara Venecija, which led to uneven settlement under each column, and the General Urban Plan marks the area as alluvial plain threatened by high groundwater and surface water. In 2023 one main V-column was still settling.
- **Land of the fairground** (`dimensions.fairground`): The Fair and Hall 1 occupy about 16–24 ha of riverbank land.
- **Glazing and volume** (`fabric.glazingVolume`): Single glazing from the 1950s and an enclosed volume of roughly 200,000 m³.
- **Dispute** (`dispute.status`): The Fair is caught between Belgrade Waterfront, which is to spread onto it under the special law of 2015, and EXPO 2027, to whose halls at Surčin the fair is to move. After the elections of 25 October 2026 the Student List announced the suspension of the special laws or their alignment with ordinary law and a thorough review of the EXPO contracts; Danas writes that the change of government has reopened the question of the Fair’s future.
- **Public access** (`access.public`): Hall 1 is open to the public during events held in it: the 64th New Year’s Fair is scheduled there from 11 to 30 December 2026, with free entry. The Fair publishes no visiting hours for Hall 1 outside events, and its contact page lists the managers of Hall 1, so a visit has to be arranged with the Fair.

### Belgrade Hippodrome

- **Plan in force** (`planning.status`): Beoland still lists the General Urban Plan adopted on 7 March 2016 as Belgrade’s GUP, while Ministarstvo prostora wrote in February 2026 that Belgrade has no GUP, since a new one was due in 2021. GUP 2041, with a new hippodrome at Ovča in its June 2022 early public review, had not reappeared in public or been adopted by February 2026. Relocation is a planning intention, not a decision.
- **Grandstand structure** (`fabric.grandstandStructure`): Judging by the period and type, the grandstand is probably reinforced concrete, with steel or timber in the roof. Neither the structure nor the designer is confirmed.
- **Dispute** (`dispute.status`): The 2017 talk of closing or moving the Hippodrome met a petition and, in February 2018, a protest with horses before the City Assembly. A new hippodrome at Ovča appears in the GUP 2041 material put to early public review in June 2022; that plan had still not been adopted in February 2026. In May 2025 a visualisation studio published renders of four towers by the Hippodrome, beside the Ada Bridge approaches, one version with the racecourse reduced by perhaps half; the client is not known. In December 2025 the Government decided to amend the Belgrade Waterfront plan, including the area between Radnička Street, the Old Sugar Factory complex, the Hippodrome and the Radnička interchange, to raise the share of housing.
- **Surroundings** (`context.surroundings`): To the west are Radnička street and the inner ring road towards the Ada Bridge and Ada Ciganlija. To the north are the former Jugopetrol depot (Belgrade Waterfront), the Old Sugar Refinery (sold in 2024 to Vrenje d.o.o.) and the Belgrade Fair. To the south and east are Topčider park and railway station and the Topčiderska river, with the Sava embankment beyond.
- **EXPO 2027** (`context.expo2027`): EXPO 2027 takes place in Surčin (15 May–15 August 2027). No direct link to the Hippodrome was found; the link is indirect, through faster growth of Belgrade Waterfront and the Fair.
- **Terrain and ecology** (`context.landscape`): The site lies on the flat alluvial floor of the Sava and Topčiderska valleys near the embankment; flooding and high groundwater are likely factors. Its 24 ha of permeable ground and trees act as a cool island and a link in the corridor Ada – Sava embankment – Topčider – Košutnjak.

### The Old Sugar Refinery

- **Ground contamination** (`condition.contamination`): Contamination of the ground is likely, given the leaks reported in 2022. No soil survey was found.
- **Construction and materials** (`fabric.construction`): Load-bearing walls of solid brick with segmental arches, steel trusses and iron columns in the halls, timber roof trusses on the smaller buildings, and reinforced concrete in the additions after 1925 and 1945.
- **Dispute** (`dispute.status`): No court case was found in the sources checked. Before the 2024 sale a civic group appealed to the Government to stop it; in July 2026, when Ljubiša Ristić was moved from KPGT to Atelje 212, the sale of the complex together with the theatre was publicly criticised again, and by then nothing had been carried out on the site.

### The Artillery Sheds

- **Built** (`origin.built`): The year the surviving sheds were built was not found. A late-19th-century date, in the Kingdom of Serbia, is likely but unproven; the suggested 1890s is not confirmed.
- **Place in the Holocaust in Serbia** (`memory.roleInHolocaust`): Topovske šupe was the first phase: the men were killed in the autumn of 1941 in hostage shootings. Sajmište was the second: women and children were killed in a gas van in the spring of 1942. This is why one law binds both sites into one memorial system.
- **Construction and materials** (`fabric.construction`): No source describes the construction of the sheds. Brick in lime mortar, timber roof trusses and tile or sheet-metal roofing, with wide openings at the front for the guns, are typical of military sheds of this period in Belgrade.
- **Dispute** (`dispute.status`): The memorial question looks stalled: in August–September 2026 the surviving buildings were described as neglected, semi-ruined, privately owned and largely inaccessible, and Terraforming’s director called for a museum on Roma suffering and for Roma and Jewish communities to share decision-making. A procedure over compensation for parcels expropriated from the Delta Planet developer was filed with the Second Basic Court in late September 2023 and was unresolved in January 2024.
- **Pressure on the site** (`context.pressure`): The site is threatened by neglect and forgetting, private ownership, lack of funds and a planning process that has not concluded, not by war. That about 3.3 ha of building land in Voždovac makes the commercial pressure structural is our assessment.
- **Today's users** (`context.users`): Today's users are the residents of the informal settlement, the company in the buildings, drivers, neighbours and football fans walking to the stadiums.

## Stale: present state with evidence older than 18 months

### Belgrade Fair, Hall 1

- **Condition** (`condition.overall`), evidence from 2023-09-13: The IMS Institute's assessment of 2023 rated Hall 1 4 on a scale of 1 (dangerous) to 6 (good), “less damaged”: damaged concrete cover down to the cables and reinforcement, inadequate fire resistance of the whole ring, a crack in the lower zone of the box-section ring from uneven settlement and rotation of a main column footing, and radial cracks through the full depth of the ground-floor slab. Of the main V-columns, settlement has stabilised at seven and still grows at one; five have settled no more than 25 mm, one tends to stop at about 50 mm, and one, at 83 mm, shows no sign of stopping.
- **Condition of Halls 2 and 3** (`condition.hallsTwoThree`), evidence from 2023-09-13: In the same IMS assessment of 2023, Hall 2 was rated 4 of 6, with damage of minor extent; Hall 3 was rated 3 of 6, with radial cracks about 1 mm wide on the underside of the circular ring slabs, between the middle and outer beams.
- **Ground** (`condition.ground`), evidence from 2023-09-13: The ground is the sensitive part: when the hall was built it was a heterogeneous “young fill”, some 50 years old, on the site of the former Bara Venecija, which led to uneven settlement under each column, and the General Urban Plan marks the area as alluvial plain threatened by high groundwater and surface water. In 2023 one main V-column was still settling.

### Belgrade Hippodrome

- **Tower renders, 2025** (`planning.towerRenders`), evidence from 2025-05-28: In May 2025 the visualisation studio CGI Kite published renders of four towers beside the approaches to the Ada Bridge, in two versions: the racecourse kept at its present size, or reduced by about 50%. The client is not known, and the plots belong to the City. N1 judges such towers hard to realise under the current Topčider rules.
- **Condition** (`condition.overall`), evidence from 2019-06-03: The main grandstand, whose seating and roof burned in the fire of 30 October 1999, had still not been reconstructed in June 2019. The operator's website (live in 2026, undated) still lists the reconstruction of the central grandstand as a priority and says the two auxiliary stands put up after the fire have been decommissioned. The state in December 2026 has to be checked on site.
- **Condition of the stables** (`condition.stables`), evidence from 2007-03-22: In 2007 most stables were in a wretched state; some newer ones had been put up in the 1990s in an ad hoc style, and the deputy mayor doubted they had permits. No newer survey was found.

### The Old Sugar Refinery

- **Plan in force** (`planning.status`), evidence from 2024-06-26: The detailed regulation plan of 2016 assigns the complex to culture (museums, exhibition spaces, theatres, cinemas, libraries). It bars housing and industry and allows at most 20% commercial use. Any intervention needs conditions and consent from the city's heritage institute; demolition is not permitted, only adaptation.
- **Condition** (`condition.overall`), evidence from 2022-08-04: In August 2022 the roof structure of the central hall was collapsing, the silos were rusted, a liquid resembling heavy fuel oil was leaking from barrels, there were traces of sulphur on tanks and a warning about leaking phosphoric acid. No newer survey was found.
- **Ground contamination** (`condition.contamination`), evidence from 2022-08-04: Contamination of the ground is likely, given the leaks reported in 2022. No soil survey was found.

### The Artillery Sheds

- **Protection** (`protection.status`), evidence from 2019: The City heritage institute's temporary protection existed by 2009 and was extended in May 2018 for three more years, the legal maximum, so it lapsed around May 2021. A procedure to declare a cultural monument was started. No government act declaring the site a cultural property was found.
- **Five-metre distance** (`protection.distanceRule`), evidence from 2017-11-18: In November 2017 the Ministry of Labour, Veteran and Social Affairs said that the investor must preserve the existing camp buildings and the memorial park with the plaque, and that the building line of any new building should be planned at least five metres from them. New buildings were allowed on the rest of the site.
- **Which plot each shed stands on** (`ownership.buildingsSplit`), evidence from 2019-01-30: In January 2019 one of the two surviving camp buildings, with the wall, stood on the parcel bought by Delta (“on the edge of our parcel”, Delta told Politika). The other stood on a different parcel, on the route of the planned inner ring road. English Wikipedia says that parcel is owned by the City; the Politika articles opened do not name its owner.

## Precedents without a checked source

None.

Confirmed precedents: 39 of 39.

## Actors at more than one site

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

## Sources shared by more than one site

- [CRTA: Konačni rezultati parlamentarnih izbora 2026](https://crta.plus/sr/updates/konacni-rezultati-parlamentarnih-izbora-2026/): generalstab, hala-1
- [Forbes Srbija (N1): Gotovo je, Beograd na vodi sada i zvanično može da se širi na Sajam, Novi Beograd, Terazije…](https://forbes.n1info.rs/biznis/propisi/gotovo-je-beograd-na-vodi-sada-i-zvanicno-moze-da-se-siri-na-sajam-novi-beograd-terazije/): hipodrom, stara-secerana
