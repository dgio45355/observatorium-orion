import { AcademyLesson } from '../../types/academy';
import { buildRichLesson } from '../academyLessonFactory';

export const COURSE_03_04_LESSONS: AcademyLesson[] = [
  // =========================================================================
  // KURZ 3: Slnečná sústava (Lekcie 21 - 30)
  // =========================================================================
  buildRichLesson({
    id: 21,
    courseId: 3,
    titleSk: 'Vznik a vývoj Slnečnej sústavy',
    titleEn: 'Formation and Evolution of the Solar System',
    introSk: 'Pred približne 4,57 miliardy rokov sa časť obrovského molekulárneho oblaku zrútila do protoplanetárneho disku okolo rodiaceho sa Slnka.',
    introEn: 'Roughly 4.57 billion years ago, a fragment of a giant molecular cloud collapsed into a spinning protoplanetary disk around the young Sun.',
    objectivesSk: [
      'Popísať hmlovinovú (nebulárnu) hypotézu vzniku Slnka a protoplanetárneho disku.',
      'Vysvetliť úlohu snežnej čiary pri oddelení kamenných planét od plynných obrov.',
      'Pochopiť význam migrácie obrov a neskorého ťažkého bombardovania v rannom období.',
    ],
    objectivesEn: [
      'Describe the nebular collapse forming the Sun and protoplanetary disk.',
      'Explain how the frost line separated rocky inner worlds from outer giants.',
      'Understand planetary migration and early impact bombardment history.',
    ],
    contentSk: `Slnečná sústava vznikla z rotujúceho molekulárneho oblaku plynu a prachu pred ~4,568 miliardy rokov (datované podľa najstarších inklúzií CAI v meteoritoch). Vplyvom zachovania momentu hybnosti sa padajúca hmota sploštila do rýchlo rotujúceho protoplanetárneho disku s horúcim centrom – proto-Slnkom.

Kľúčovou hranicou disku bola tzv. snežná čiara (~2,7 až 3 AU od Slnka). Vnútri bolo priteplo na zamrznutie vody či metánu, preto sa tu zhlukovali najmä kovy a silikáty do menších terestriálnych planét. Za snežnou čiarou voda, amoniak a metán zamrzli na prachové zrnká, čo umožnilo rýchlo sformovať masívne ľadovo-kamenné jadrá (10+ hmotností Zeme), ktoré gravitáciou strhli obrovské množstvo okolitého vodíka a hélia.`,
    contentEn: `Our Solar System condensed ~4.568 billion years ago from a rotating interstellar cloud, as dated by calcium–aluminum-rich inclusions in primitive meteorites. Angular momentum flattened the infalling gas into a protoplanetary disk centered on the proto-Sun.

Across the frost line (~2.7–3 AU), temperature dictated composition: inside it, only metals and silicates stayed solid, growing rocky terrestrial worlds. Beyond it, water, ammonia, and methane froze into abundant ices, rapidly building massive cores that captured thick hydrogen–helium envelopes as gas giants.`,
    uncertaintySk: 'Presná časová postupnosť migrácie Jupitera a Saturnu (model Grand Tack / Nice model) a to, či k neskorému ťažkému bombardovaniu došlo ako k prudkej epizóde alebo pozvoľnému útlmu dopadov, sú aktívnou oblasťou planetárneho modelovania.',
    uncertaintyEn: 'The exact timeline of Jupiter and Saturn orbital migration (Grand Tack and Nice models) and whether the Late Heavy Bombardment was a sharp spike or smooth decline remain active topics of planetary modeling.',
    terms: [
      {
        termSk: 'Snežná čiara (Frost line)',
        termEn: 'Frost Line',
        defSk: 'Vzdialenosť v protoplanetárnom disku, od ktorej je teplota dostatočne nízka na kondenzáciu vody a prchavých zlúčenín do ľadu.',
        defEn: 'Radial distance in a protoplanetary disk beyond which water and volatiles freeze into solid ice grains.',
      },
      {
        termSk: 'Planetezimály',
        termEn: 'Planetesimals',
        defSk: 'Kilometrové zárodky planét vzniknuté zrážaním prachu a ľadu v disku okolo mladej hviezdy.',
        defEn: 'Kilometer-scale building blocks formed by dust and ice accretion inside a young stellar disk.',
      },
    ],
    factsSk: [
      'Vyše 99,86 % celej hmotnosti Slnečnej sústavy je sústredených v samotnom Slnku.',
      'Všetky veľké planéty obiehajú okolo Slnka rovnakým smerom a takmer v jednej rovine ako dedičstvo pôvodnej rotácie disku.',
    ],
    factsEn: [
      'Over 99.86% of the entire Solar System’s mass resides inside the Sun itself.',
      'All eight planets orbit the Sun in the same prograde direction and nearly coplanar disk plane.',
    ],
    taskSk: 'V Encyklopédii – Slnečná sústava porovnajte hustotu kamenných planét (Zem ~5,5 g/cm³) s plynnými obrami (Saturn ~0,69 g/cm³).',
    taskEn: 'Compare average densities of rocky worlds (Earth ~5.5 g/cm³) vs. gas giants (Saturn ~0.69 g/cm³) in the Solar System Encyclopedia.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'slnecna-sustava',
      label: { sk: 'Otvoriť Slnečnú sústavu', en: 'Open Solar System' },
    },
    summarySk: 'Nebulárny kolaps a teplotná snežná čiara prirodzene vysvetľujú usporiadanie kamenných a plynných planét.',
    summaryEn: 'Nebular collapse and the frost line explain why rocky inner worlds and giant outer worlds occupy separate zones.',
    nextSk: 'V lekcii 22 spoznáme samotný stred nášho systému – Slnko – vrátane pravidiel bezpečného pozorovania.',
    nextEn: 'In Lesson 22, we examine the Sun at the center of our system—alongside strict solar observing safety.',
    quiz: [
      {
        qSk: 'Prečo vznikli obrovské plynné planéty (Jupiter, Saturn) práve za tzv. snežnou čiarou?',
        qEn: 'Why did huge gas giants (Jupiter, Saturn) form specifically beyond the frost line?',
        correctSk: 'Bolo tam dostatok zamrznutých ľadov na rýchle vytvorenie veľkých jadier schopných pripútať vodík a hélium',
        correctEn: 'Abundant frozen ices built massive solid cores quickly enough to gravitationally trap hydrogen and helium',
        wrongSk: [
          'Vo vnútornej sústave sa vôbec nevyskytoval vodík ani gravitácia',
          'Planéty za snežnou čiarou vznikli z odtrhnutých komét po vyhasnutí Slnka',
          'Teplota za snežnou čiarou bola nad 5 000 °C',
        ],
        wrongEn: [
          'Neither hydrogen nor gravity existed in the inner disk',
          'Outer giants formed long after the Sun burned out',
          'Temperatures beyond the frost line exceeded 5,000 °C',
        ],
        expSk: 'Ľady poskytli podstatne viac pevnej hmoty než samotné kremičitany, takže jadrá obrov narástli pred rozptýlením plynového disku.',
        expEn: 'Frozen volatiles added abundant solid mass, letting giant cores grow rapidly before disk gas dispersed.',
      },
      {
        qSk: 'Aký podiel na celkovej hmotnosti celej Slnečnej sústavy tvorí samotné Slnko?',
        qEn: 'What fraction of the entire Solar System’s total mass is contained inside the Sun?',
        correctSk: 'Približne 99,86 %',
        correctEn: 'Approximately 99.86%',
        wrongSk: ['Okolo 50 %', 'Približne 75 %', 'Menej než 10 %'],
        wrongEn: ['Roughly 50%', 'Around 75%', 'Less than 10%'],
        expSk: 'Zvyšných 0,14 % tvoria všetky planéty (najmä Jupiter), mesiace, planétky a kométy dohromady.',
        expEn: 'All planets, moons, asteroids, and comets combined account for merely ~0.14%.',
      },
      {
        qSk: 'Prečo sa všetky planéty pohybujú okolo Slnka približne v jednej rovine a rovnakým smerom?',
        qEn: 'Why do all eight planets orbit the Sun in nearly the same flat plane and direction?',
        correctSk: 'Zachovali moment hybnosti rotujúceho protoplanetárneho disku, z ktorého vznikli',
        correctEn: 'They inherited the angular momentum of the flattened protoplanetary disk',
        wrongSk: [
          'Slnko ich priťahuje len pozdĺž svojho magnetického rovníka',
          'Planéty zachytilo Slnko z okolitých galaxií náhodne v jednom týždni',
          'Ostatné dráhy by porušili rýchlosť svetla',
        ],
        wrongEn: [
          'Solar magnetism restricts orbits solely to the equator',
          'The Sun captured rogue planets from another galaxy simultaneously',
          'Inclined orbits violate the speed of light',
        ],
        expSk: 'Kolaps rotujúceho oblaku prirodzene vytvára plochý disk, v ktorom sa zrážkami vyrovná smer obehu.',
        expEn: 'Collapsing rotating clouds flatten into disks whose shared spin persists in planetary orbits.',
      },
    ],
  }),

  buildRichLesson({
    id: 22,
    courseId: 3,
    titleSk: 'Slnko ako centrálne teleso sústavy',
    titleEn: 'The Sun as Central Body of Our System',
    introSk: 'Slnko je žltý trpaslík spektrálnej triedy G2V, ktorého žiarenie poháňa atmosféru, oceány aj život na Zemi – a jeho pozorovanie si vždy vyžaduje certifikovanú ochranu.',
    introEn: 'The Sun is a G2V main-sequence star whose radiation drives Earth’s climate and biosphere—and viewing it always demands certified eye protection.',
    objectivesSk: [
      'Poznať základné parametre Slnka (hmotnosť, polomer, vek, povrchová teplota).',
      'Vysvetliť dominantnú úlohu Slnka v gravitačnej a energetickej bilancii sústavy.',
      'Osvojiť si absolútne pravidlo bezpečnosti pri pozorovaní Slnka.',
    ],
    objectivesEn: [
      'Know fundamental solar parameters (mass, radius, age, photospheric temperature).',
      'Explain solar gravitational and radiative dominance across the system.',
      'Master non-negotiable safety protocols before any solar observation.',
    ],
    contentSk: `Slnko je typická hviezda hlavnej postupnosti triedy G2V vo veku ~4,6 miliardy rokov (približne v polovici svojej ~10-miliardovej hlavnej fázy života). Jeho priemer ~1,392 milióna km je 109-krát väčší než priemer Zeme – do objemu Slnka by sa zmestilo približne 1,3 milióna Zemí.

Povrchová vrstva, z ktorej k nám prichádza väčšina viditeľného svetla (fotosféra), má efektívnu teplotu ~5 772 K, kým v termonukleárnom jadre dosahuje ~15 miliónov kelvinov. Gravitácia Slnka udržiava všetky planéty na obežných dráhach až po Oortov oblak a jeho žiarenie poskytuje Zemi solárnu konštantu zhruba 1 361 W/m² vo vzdialenosti 1 AU.

BEZPEČNOSŤ NA PRVOM MIESTE: Nikdy sa nepozerajte na Slnko ani voľným okom, ani cez ďalekohľad, hľadáčik či fotoaparát bez špeciálneho certifikovaného celoappertúrneho slnečného filtra (ISO 12312-2 / AstroSolar OD 5.0) pevne nasadeného PRED objektívom.`,
    contentEn: `Our Sun is a G2V main-sequence star ~4.6 billion years old, roughly halfway through its ~10-billion-year hydrogen-burning lifespan. Its 1.392-million-km diameter spans 109 Earths, delivering ~1,361 W/m² solar irradiance at 1 AU.

Its visible photosphere radiates at ~5,772 K while the fusion core reaches ~15 million K. Because telescope optics concentrate intense visible, UV, and infrared heat onto a focal point, NEVER view or image the Sun without a certified full-aperture solar filter mounted securely IN FRONT of the primary objective.`,
    isSolarSafetyRequired: true,
    terms: [
      {
        termSk: 'Spektrálna trieda G2V',
        termEn: 'G2V Spectral Class',
        defSk: 'Klasifikácia Slnka ako žltobielej hviezdy hlavnej postupnosti (trpaslíka V) s teplotou ~5 772 K.',
        defEn: 'Classification of the Sun as a main-sequence (luminosity class V) dwarf star at ~5,772 K.',
      },
      {
        termSk: 'Solárna konštanta',
        termEn: 'Solar Constant',
        defSk: 'Priemerný výkon slnečného žiarenia dopadajúci kolmo na 1 m² plochy na hornom okraji atmosféry pri 1 AU (~1 361 W/m²).',
        defEn: 'Average solar electromagnetic power crossing 1 m² above Earth’s atmosphere at 1 AU (~1,361 W/m²).',
      },
    ],
    factsSk: [
      'Hoci Slnko patrí medzi bežné trpasličie hviezdy, v skutočnosti je hmotnejšie a jasnejšie než približne 85 % všetkých hviezd v našom okolí (väčšinu tvoria červené trpaslíky).',
      'Bezpečný celoappertúrny filter zachytí viac než 99,999 % dopadajúceho slnečného svetla ešte skôr, než vôbec vstúpi do tubusu ďalekohľadu.',
    ],
    factsEn: [
      'Even as a “dwarf” star, the Sun outweighs and outshines roughly 85% of stars in our Milky Way neighborhood, which are mostly red dwarfs.',
      'Certified OD 5.0 full-aperture filters block >99.999% of solar flux before light enters the telescope tube.',
    ],
    taskSk: 'Navštívte sekciu Obloha dnes – Slnko a prečítajte si bezpečnostný protokol Observatória Orion pre pozorovanie slnečných škvŕn s certifikovaným filtrom.',
    taskEn: 'Visit Sky Tonight – Sun and review Orion Observatory’s strict safety protocol for observing sunspots with certified front filters.',
    taskTarget: {
      page: 'aktualne-na-oblohe',
      skySection: 'slnko',
      label: { sk: 'Otvoriť sekciu Slnko a bezpečnosť', en: 'Open Sun & Safety Section' },
    },
    summarySk: 'Slnko je G2V motorom celej sústavy a každé jeho priame pozorovanie vyžaduje certifikovaný filter pred objektívom.',
    summaryEn: 'The Sun is our system’s G2V engine, and observing it requires a certified front-mounted solar filter without exception.',
    nextSk: 'V lekcii 23 zamierime k najbližšej planéte k Slnku – extrémnemu Merkúru.',
    nextEn: 'Next, Lesson 23 visits the innermost world of our system—extreme Mercury.',
    quiz: [
      {
        qSk: 'Kam sa musí správne upevniť certifikovaný slnečný filter (napr. AstroSolar OD 5.0) pri pozorovaní Slnka ďalekohľadom?',
        qEn: 'Where must a certified OD 5.0 solar filter always be mounted on a telescope?',
        correctSk: 'Pevne PRED hlavný vstupný objektív/otvor tubusu (celoappertúrne) a hľadáčik sa musí zakryť',
        correctEn: 'Securely IN FRONT of the primary front aperture, with the finderscope capped',
        wrongSk: [
          'Zaskrutkovať do okulára pri oku pozorovateľa bez predného filtra',
          'Stačí si nasadiť obyčajné tmavé slnečné okuliare k okuláru',
          'Položiť čierny fotografický film za sekundárne zrkadlo',
        ],
        wrongEn: [
          'Screwed solely into the eyepiece without any front filter',
          'Wearing standard dark sunglasses behind the eyepiece',
          'Placing black camera film near the focuser',
        ],
        expSk: 'Okulárové filtre koncentrované svetlo okamžite rozohreje až k prasknutiu a oslepnutiu; bezpečný filter blokuje žiarenie pred vstupom do optiky.',
        expEn: 'Concentrated sunlight shatters rear eyepiece filters instantly; light must be attenuated before entering the tube.',
      },
      {
        qSk: 'Do akej spektrálnej a svietivostnej triedy patrí naše Slnko?',
        qEn: 'What spectral and luminosity classification applies to our Sun?',
        correctSk: 'G2V (hviezda hlavnej postupnosti)',
        correctEn: 'G2V (main-sequence star)',
        wrongSk: ['M9 červený nadobor', 'O3 modrý hyperobor', 'Biely trpaslík typu DA'],
        wrongEn: ['M9 red supergiant', 'O3 blue hypergiant', 'DA white dwarf'],
        expSk: 'Trieda G2 zodpovedá ~5 772 K a rímska V označuje stabilnú fázu hlavnej postupnosti.',
        expEn: 'G2 denotes ~5,772 K surface temperature and V identifies stable main-sequence burning.',
      },
      {
        qSk: 'V akom štádiu života sa dnes naše Slnko nachádza?',
        qEn: 'Where does the Sun stand in its overall stellar lifespan?',
        correctSk: 'Približne v polovici stabilného života na hlavnej postupnosti (vek ~4,6 z ~10 miliárd rokov)',
        correctEn: 'Roughly halfway through its stable main-sequence phase (~4.6 of ~10 billion years)',
        wrongSk: [
          'Na konci života tesne pred výbuchom supernovy typu II',
          'Je to novorodená protohviezda spred 10 miliónov rokov',
          'Už vyčerpalo všetok vodík v jadre',
        ],
        wrongEn: [
          'Weeks away from a Type II supernova',
          'A 10-million-year-old protostar',
          'Already depleted of all core hydrogen',
        ],
        expSk: 'Slnko má v jadre zásoby vodíka ešte na približne 5 miliárd rokov stabilného svietenia.',
        expEn: 'The solar core retains enough hydrogen for roughly 5 billion additional years.',
      },
    ],
  }),

  buildRichLesson({
    id: 23,
    courseId: 3,
    titleSk: 'Merkúr – extrémne teploty a krátery',
    titleEn: 'Mercury – Extreme Temperatures and Craters',
    introSk: 'Najmenšia a Slnku najbližšia planéta takmer nemá atmosféru, čo vytvára najväčšie teplotné rozdiely medzi dňom a nocou v celej Slnečnej sústave.',
    introEn: 'The smallest, innermost planet practically lacks an atmosphere, producing the widest day-to-night temperature swings in the Solar System.',
    objectivesSk: [
      'Vysvetliť dráhovú a rotačnú rezonanciu 3:2 planéty Merkúr.',
      'Pochopiť extrémne teplotné kontrasty (-180 °C až +430 °C) a prítomnosť polárneho ľadu.',
      'Poznať nezvyčajne veľké kovové jadro Merkúra a misie Mariner 10, MESSENGER a BepiColombo.',
    ],
    objectivesEn: [
      'Explain Mercury’s 3:2 spin–orbit resonance.',
      'Connect the tenuous exosphere with ±600°C temperature swings and permanently shadowed polar ice.',
      'Describe Mercury’s oversized iron core and missions Mariner 10, MESSENGER, and BepiColombo.',
    ],
    contentSk: `Merkúr obieha Slnko vo vzdialenosti len ~0,39 AU za 88 pozemských dní. Dlho sa myslelo, že má viazanú rotáciu 1:1, no radarové merania v roku 1965 odhalili unikátnu rezonanciu 3:2: Merkúr sa otočí okolo osi trikrát za každé dva obehy okolo Slnka (hviezdna rotácia trvá 58,6 dňa, no jeden slnečný deň na Merkúre až 176 pozemských dní).

Pretože Merkúr nemá ochrannú atmosféru (len extrémne riedku exosféru), rovník sa cez deň rozhorúči na +430 °C a v noci klesne na -180 °C. Napriek blízkosti Slnka potvrdila sonda NASA MESSENGER v trvalo zatienených kráteroch pri póloch zásoby vodného ľadu. Nezvyčajne veľké železné jadro tvorí až ~85 % polomeru planéty.`,
    contentEn: `Orbiting at ~0.39 AU every 88 days, Mercury is locked in a rare 3:2 spin–orbit resonance: it spins three times on its axis for every two solar orbits (a 58.6-day sidereal rotation, giving a 176-day solar day).

Without an insulating atmosphere—only an ultra-thin exosphere—equatorial surfaces swing from +430 °C at noon to -180 °C at night. Surprisingly, NASA’s MESSENGER confirmed water ice hiding inside permanently shadowed polar craters. An unusually huge iron-rich core occupies ~85% of Mercury’s radius.`,
    terms: [
      {
        termSk: 'Rezonancia 3:2',
        termEn: '3:2 Spin–Orbit Resonance',
        defSk: 'Stav, keď Merkúr vykoná presne tri otočenia okolo svojej osi za každé dva obehy okolo Slnka.',
        defEn: 'State where Mercury completes three axial rotations for every two orbits around the Sun.',
      },
      {
        termSk: 'Exosféra',
        termEn: 'Exosphere',
        defSk: 'Extrémne riedky plynný obal, v ktorom sa atómy takmer nezrážajú medzi sebou, ale odrážajú sa priamo od povrchu.',
        defEn: 'Ultra-tenuous atmosphere where atoms rarely collide and follow ballistic arcs above the surface.',
      },
    ],
    factsSk: [
      'Európsko-japonská misia BepiColombo smeruje na obežnú dráhu Merkúra s viacerými gravitačnými preletmi okolo planét.',
      'Najväčšou impaktnou panvou Merkúra je Caloris Planitia s priemerom vyše 1 550 km.',
    ],
    factsEn: [
      'ESA and JAXA’s joint BepiColombo spacecraft is en route to enter Mercury orbit after multiple planetary flybys.',
      'Caloris Basin spans more than 1,550 km, ranking among the largest impact basins in the Solar System.',
    ],
    taskSk: 'V Encyklopédii skontrolujte zdanlivú uhlovú vzdialenosť (elongáciu) Merkúra od Slnka a zistite, prečo ho pozorujeme vždy len krátko po západe alebo pred východom Slnka.',
    taskEn: 'Check Mercury’s maximum elongation in the Encyclopedia and note why it stays visible only near twilight.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'slnecna-sustava',
      label: { sk: 'Pozrieť Merkúr v Encyklopédii', en: 'Open Solar System' },
    },
    summarySk: 'Merkúr spája rezonanciu 3:2, masívne železné jadro a extrémne teplotné skoky v neprítomnosti hustej atmosféry.',
    summaryEn: 'Mercury combines a 3:2 resonance, giant metallic core, and harsh airless temperature extremes.',
    nextSk: 'V lekcii 24 sa pozrieme na Venušu – dôkaz, prečo je hustota a zloženie atmosféry dôležitejšie pre teplotu než samotná blízkosť Slnka.',
    nextEn: 'Next, Lesson 24 explores Venus—proving why atmospheric composition outweighs distance for planetary surface heat.',
    quiz: [
      {
        qSk: 'Čo spôsobuje extrémny rozdiel teplôt na Merkúre medzi dňom (+430 °C) a nocou (-180 °C)?',
        qEn: 'What causes Mercury’s extreme +430 °C day to -180 °C night temperature swing?',
        correctSk: 'Planéta takmer nemá atmosféru, ktorá by teplo rozvádzala a v noci udržala',
        correctEn: 'Mercury lacks a dense atmosphere to redistribute daytime heat or trap thermal radiation at night',
        wrongSk: [
          'Merkúr mení svoju vzdialenosť od Slnka na dráhe až za Jupiter',
          'Povrch je pokrytý tekutým oceánom dusíka',
          'Slnečná fúzia každých 88 dní úplne prestáva',
        ],
        wrongEn: [
          'Its eccentric orbit carries it past Jupiter',
          'Liquid nitrogen oceans freeze and boil weekly',
          'Solar fusion pauses every 88 days',
        ],
        expSk: 'Bez hustej atmosféry a skleníkových plynov teplo po západe Slnka okamžite vyžiari do vesmíru.',
        expEn: 'Without an atmosphere to retain infrared heat, surface temperatures plummet immediately after sunset.',
      },
      {
        qSk: 'Kde sa na takom horúcom telese ako Merkúr podarilo potvrdiť existenciu vodného ľadu?',
        qEn: 'Where did NASA’s MESSENGER mission confirm water ice on scorching Mercury?',
        correctSk: 'Na dnách trvalo zatienených kráterov pri severnom a južnom póle',
        correctEn: 'Inside permanently shadowed crater floors near the north and south poles',
        wrongSk: [
          'V rovníkovej panve Caloris na poludnie',
          'V mrakoch kyseliny sírovej nad obzorom',
          'V tekutých riekach pod vulkanickým prúdom',
        ],
        wrongEn: [
          'Inside equatorial Caloris Basin at noon',
          'Suspended inside sulfuric acid clouds',
          'In flowing liquid rivers near volcanoes',
        ],
        expSk: 'Merkúr má takmer nulový sklon osi (~0,03°), takže dná hlbokých polárnych kráterov nikdy neosvieti Slnko.',
        expEn: 'Mercury’s tiny ~0.03° axial tilt leaves deep polar crater floors in perpetual shadow.',
      },
      {
        qSk: 'Čo znamená rotačno-obežná rezonancia 3:2 pri Merkúre?',
        qEn: 'What does Mercury’s 3:2 spin–orbit resonance describe?',
        correctSk: 'Merkúr vykoná presne tri otočenia okolo svojej osi za každé dva obehy okolo Slnka',
        correctEn: 'Mercury completes exactly three axial spins for every two orbits around the Sun',
        wrongSk: [
          'Merkúr má tri mesiace a dva prstence',
          'Otáča sa vždy rovnakou stranou k Slnku ako náš Mesiac k Zemi',
          'Má trikrát menšiu hmotnosť ako Mars',
        ],
        wrongEn: [
          'It hosts three moons and two rings',
          'It is locked 1:1 with one face always toward the Sun',
          'It has 3/2 the mass of Mars',
        ],
        expSk: 'Dve obehy trvajú 176 dní a tri siderické rotácie 3 × 58,65 dňa = 176 dní.',
        expEn: 'Two 88-day orbits match three 58.65-day rotations almost identically.',
      },
    ],
  }),

  buildRichLesson({
    id: 24,
    courseId: 3,
    titleSk: 'Venuša – skleníkový efekt a vulkanizmus',
    titleEn: 'Venus – Runaway Greenhouse Effect and Volcanism',
    introSk: 'Hoci je Venuša od Slnka takmer dvakrát ďalej ako Merkúr, je najhorúcejšou planétou Slnečnej sústavy vďaka drvivému skleníkovému efektu.',
    introEn: 'Though nearly twice as far from the Sun as Mercury, Venus is the Solar System’s hottest planet due to an extreme runaway greenhouse effect.',
    objectivesSk: [
      'Pochopiť mechanizmus uväznenia infračerveného tepla hustou atmosférou z CO₂.',
      'Poznať extrémne povrchové podmienky na Venuši (~465 °C, tlak ~92 barov) a retrográdnu rotáciu.',
      'Oboznámiť sa s vulkanickým povrchom a budúcimi misiami VERITAS a EnVision.',
    ],
    objectivesEn: [
      'Explain how a thick CO₂ atmosphere traps outgoing infrared heat.',
      'Recall Venus’s ~465 °C surface, ~92 bar pressure, and slow retrograde spin.',
      'Connect radar surface mapping (Magellan) with upcoming VERITAS and EnVision missions.',
    ],
    contentSk: `Venuša sa rozmermi a hmotnosťou veľmi podobá Zemi (~95 % polomeru Zeme), no jej vývoj nabral opačný smer. Atmosféru tvorí z vyše 96,5 % oxid uhličitý (CO₂) s tlakom na povrchu ~92-krát vyšším ako na Zemi (ako 900 metrov pod hladinou oceánu) a oblačnou vrstvou s kvapôčkami kyseliny sírovej. Tento hrubý príkrov zachytáva infračervené tepelné žiarenie a udržiava teplotu ~464 °C vo dne aj v noci na póloch i rovníku – teplejšie ako bod topenia olova.

Zvláštnosťou je aj jej retrográdna rotácia: Venuša sa točí okolo osi v opačnom smere než väčšina planét (Slnko na nej vychádza na západe) a veľmi pomaly (243 pozemských dní). Radarové mapovanie sondy Magellan a najnovšie reanalýzy dát odhalili rozsiahle lávové pláne a náznaky súčasného vulkanizmu.`,
    contentEn: `Often called Earth’s twin in size (~95% Earth’s radius), Venus diverged catastrophically. Its atmosphere is ~96.5% CO₂ at ~92 bars surface pressure, topped by opaque sulfuric-acid clouds. This blanket traps outgoing infrared radiation so effectively that temperatures hover near ~464 °C everywhere—day, night, equator, and poles.

Venus also spins slowly backward (retrograde, 243 Earth days), so the Sun rises in the west. Radar maps from Magellan reveal vast volcanic plains and recent reanalyses point to ongoing volcanic activity.`,
    uncertaintySk: 'Hoci v roku 2023 priniesla reanalýza radarových snímok Magellan silné indície nedávnej sopečnej aktivity, miera súčasného aktívneho vulkanizmu a prípadné podmienky v oblačnej vrstve sú predmetom chystaných misií NASA DAVINCI, VERITAS a ESA EnVision.',
    uncertaintyEn: 'While Magellan radar reanalyses in 2023 revealed surface vents suggesting recent eruptions, the rate of present-day volcanism and cloud-layer chemistry await direct confirmation from DAVINCI, VERITAS, and EnVision.',
    terms: [
      {
        termSk: 'Skleníkový efekt (runaway)',
        termEn: 'Runaway Greenhouse Effect',
        defSk: 'Mechanizmus, pri ktorom atmosféra prepúšťa časť prichádzajúceho svetla, ale blokuje odchod tepelného infračerveného žiarenia.',
        defEn: 'Process where an atmosphere admits sunlight yet strongly absorbs outgoing infrared thermal emission, driving surface heat.',
      },
      {
        termSk: 'Retrográdna rotácia',
        termEn: 'Retrograde Rotation',
        defSk: 'Otáčanie planéty okolo vlastnej osi v opačnom zmysle, než obieha okolo Slnka (Slnko vychádza na západe).',
        defEn: 'Spinning on an axis opposite the orbital direction around the Sun, causing sunrise in the west.',
      },
    ],
    factsSk: [
      'Sovietske sondy Venera 7 až Venera 14 v 70. a 80. rokoch prežili na žeravom povrchu len desiatky minút až dve hodiny, no poslali jediné fotografie z povrchu Venuše.',
      'Vďaka vysokej odrazivosti mrakov (~0,76) dosahuje Venuša na našej oblohe jasnosť až -4,7 mag a v tme dokáže za priaznivých podmienok vrhať slabý tieň.',
    ],
    factsEn: [
      'Soviet Venera landers survived up to ~2 hours under crushing 92-bar heat to snap our only surface photos of Venus.',
      'Bright sulfuric clouds give Venus a 0.76 albedo, making it shine up to -4.7 mag in Earth’s twilight skies.',
    ],
    taskSk: 'V sekcii Obloha dnes – Planéty a Mesiac zistite aktuálnu fázu a elongáciu Venuše – ako vnútorná planéta ukazuje fázy od tenkého kosáčika po takmer plný kotúčik rovnako ako Mesiac.',
    taskEn: 'Check Venus in Sky Tonight – Planets & Moon to inspect its current phase and elongation as an inner planet.',
    taskTarget: {
      page: 'aktualne-na-oblohe',
      skySection: 'planety-mesiac',
      label: { sk: 'Pozrieť polohu a fázy Venuše', en: 'Open Planets & Moon' },
    },
    summarySk: 'Extrémna atmosféra CO₂ robí z Venuše najhorúcejšiu planétu sústavy s tlakom 92 atmosfér a retrográdnou rotáciou.',
    summaryEn: 'A massive CO₂ greenhouse atmosphere makes Venus the hottest planet despite orbiting farther than Mercury.',
    nextSk: 'V lekcii 25 sa vrátime domov – k unikátnej sústave Zem a Mesiac ako gravitačnej dvojitej planéte.',
    nextEn: 'In Lesson 25, we examine our home world and Moon as an interdependent double-planet system.',
    quiz: [
      {
        qSk: 'Prečo je povrchová teplota na Venuši (~465 °C) vyššia než denné maximum na bližšom Merkúre?',
        qEn: 'Why is Venus’s surface (~465 °C) hotter than Mercury’s daytime peak despite orbiting farther out?',
        correctSk: 'Hustá atmosféra tvorená z vyše 96 % CO₂ bráni úniku tepelného infračerveného žiarenia do vesmíru',
        correctEn: 'Venus’s massive >96% CO₂ atmosphere traps outgoing infrared heat via a runaway greenhouse effect',
        wrongSk: [
          'Venuša je k Slnku v skutočnosti dvakrát bližšie než Merkúr',
          'Venuša má vo svojom jadre funkčný fúzny reaktor ako hviezda',
          'Na Venuši sú nepretržité polárne žiary ohrievajúce skaly',
        ],
        wrongEn: [
          'Venus actually orbits closer to the Sun than Mercury',
          'Venus sustains core hydrogen fusion',
          'Continuous auroras bake the basalt crust',
        ],
        expSk: 'Tepelná kapacita a pohlcovanie infračervených lúčov molekulami CO₂ udržujú rovnomernú pec na celej planéte.',
        expEn: 'CO₂ infrared absorption traps thermal energy efficiently across all latitudes day and night.',
      },
      {
        qSk: 'Akým smerom rotuje Venuša okolo svojej osi v porovnaní so Zemou a ostatnými planétami?',
        qEn: 'How does Venus’s axial rotation compare with Earth and most Solar System planets?',
        correctSk: 'Rotuje retrográdne (opačne) a veľmi pomaly – Slnko na nej vychádza na západe',
        correctEn: 'It spins very slowly in retrograde (clockwise), making the Sun rise in the west',
        wrongSk: [
          'Otočí sa okolo osi každých 10 hodín rovnako ako Jupiter',
          'Vôbec nerotuje ani neobehne Slnko',
          'Otáča sa tým istým smerom a rýchlosťou ako Zem (24 hodín)',
        ],
        wrongEn: [
          'It rotates every 10 hours like Jupiter',
          'It neither spins nor orbits',
          'It matches Earth’s exact 24-hour prograde spin',
        ],
        expSk: 'Jedna hviezdna rotácia Venuše trvá 243 pozemských dní a prebieha proti smeru väčšiny planét.',
        expEn: 'Venus takes 243 Earth days per retrograde rotation.',
      },
      {
        qSk: 'Ktoré telesá ukázalo Galileo Galilei v roku 1610 s plnou sériou fáz ako dôkaz heliocentrizmu?',
        qEn: 'Which planet’s full cycle of telescopic phases helped Galileo confirm the heliocentric model in 1610?',
        correctSk: 'Venušu (keďže jej dráha leží medzi Zemou a Slnkom)',
        correctEn: 'Venus (because it orbits inside Earth’s orbit around the Sun)',
        wrongSk: ['Neptún', 'Saturn', 'Pluto'],
        wrongEn: ['Neptune', 'Saturn', 'Pluto'],
        expSk: 'Kompletná sada fáz od tenkého kosáčika po takmer plný kotúč je možná len vtedy, ak Venuša obieha okolo Slnka vnútri dráhy Zeme.',
        expEn: 'Full gibbous-to-crescent phase progression requires Venus orbiting the Sun interior to Earth.',
      },
    ],
  }),

  buildRichLesson({
    id: 25,
    courseId: 3,
    titleSk: 'Zem a Mesiac ako dvojitá planéta',
    titleEn: 'Earth and Moon as a Double-Planet System',
    introSk: 'Náš Mesiac je v pomere k svojej planéte nezvyčajne veľký a jeho vznik i slapové sily hlboko ovplyvnili vývoj života na Zemi.',
    introEn: 'Relative to its host planet, Earth’s Moon is unusually large, and both its violent origin and tidal pull shaped Earth’s evolution.',
    objectivesSk: [
      'Vysvetliť teóriu veľkého nárazu (Theia) pri vzniku Mesiaca.',
      'Pochopiť viazanú rotáciu Mesiaca, jeho fázy a vznik morského prílivu/odlivu.',
      'Rozpoznať stabilizačný vplyv Mesiaca na sklon zemskej osi.',
    ],
    objectivesEn: [
      'Explain the Giant Impact hypothesis (Theia) for lunar formation.',
      'Connect synchronous rotation with lunar phases and ocean tides.',
      'Understand how the Moon helps stabilize Earth’s 23.4° axial tilt.',
    ],
    contentSk: `Mesiac má priemer 3 474 km – viac ako štvrtinu priemeru Zeme (27 %), čo je medzi veľkými planétami rekordný pomer. Najlepšie podloženým scenárom jeho zrodu je teória veľkého impaktu: asi 4,5 miliardy rokov dozadu sa mladá Zem šikmo zrazila s protoplanétou veľkosti Marsu (označovanou ako Theia). Z vyvrhnutého horúceho materiálu na obežnej dráhe sa počas niekoľkých desaťročí či storočí zhlukol Mesiac (čo vysvetľuje zhodu izotopov kyslíka s pozemským plášťom aj malé železné jadro Mesiaca).

V dôsledku silných slapových síl Zeme má Mesiac tzv. viazanú (synchrónnu) rotáciu: otočí sa okolo svojej osi presne za rovnaký čas, za aký obehne Zem (27,3 dňa), preto z Zeme vždy vidíme privrátenú stranu. Naopak, Mesačné slapy na Zemi dvíhajú prílivové vydutiny v oceánoch a dlhodobo stabilizujú 23,4° sklon zemskej osi pred chaotickými výkyvmi.`,
    contentEn: `Spanning 3,474 km—more than a quarter of Earth’s diameter—the Moon is remarkably large relative to its planet. Under the leading Giant Impact hypothesis, a Mars-sized protoplanet (Theia) struck proto-Earth ~4.5 billion years ago, ejecting mantle-derived debris that accreted into the Moon—matching terrestrial oxygen isotopes and explaining the Moon’s small iron core.

Earth’s tidal torque locked the Moon into synchronous rotation (equal 27.3-day spin and orbital period), keeping one hemisphere facing Earth. Conversely, lunar tides drive ocean bulges and help prevent wild chaotic swings in Earth’s 23.4° axial tilt.`,
    terms: [
      {
        termSk: 'Viazaná (synchrónna) rotácia',
        termEn: 'Tidal Locking (Synchronous Rotation)',
        defSk: 'Stav, keď doba rotácie mesiaca okolo vlastnej osi je presne rovná dobe jeho obehu okolo planéty.',
        defEn: 'Orbital state where a moon’s spin period matches its orbital period, always showing the same side.',
      },
      {
        termSk: 'Terminátor',
        termEn: 'Lunar Terminator',
        defSk: 'Hranica medzi osvetlenou a neosvetlenou časťou Mesiaca; najlepšie miesto na pozorovanie tieňov kráterov a pohorí.',
        defEn: 'Boundary dividing illuminated day from dark night on the Moon, casting dramatic shadows inside craters.',
      },
    ],
    factsSk: [
      'Laserové odrazníky zanechané na Mesiaci misiami Apollo dokazujú, že sa Mesiac od Zeme každoročne vzďaľuje o približne 3,8 centimetra.',
      '„Odvrátená strana“ Mesiaca nie je „temná strana“ – počas novu je naplno osvetlená Slnkom rovnako dlho ako privrátená.',
    ],
    factsEn: [
      'Apollo laser retroreflectors show the Moon receding from Earth at ~3.8 centimeters per year due to tidal energy transfer.',
      'The lunar far side receives just as much sunlight as the near side—it is lit fully whenever we see a New Moon.',
    ],
    taskSk: 'Pri najbližšej prvej alebo poslednej štvrti Mesiaca sledujte v ďalekohľade alebo triédri krátery presne pozdĺž terminátora, kde šikmé tiene odhalia ich plastickú hĺbku.',
    taskEn: 'Observe the Moon near First or Last Quarter and examine craters along the terminator where low sunlight throws crisp shadows.',
    taskTarget: {
      page: 'aktualne-na-oblohe',
      skySection: 'planety-mesiac',
      label: { sk: 'Pozrieť aktuálnu fázu Mesiaca', en: 'Check Current Moon Phase' },
    },
    summarySk: 'Mesiac zrodený z obrovského nárazu udržiava slapy oceánov a pomáha stabilizovať podnebie Zeme.',
    summaryEn: 'Formed in a giant early collision, the Moon drives ocean tides and helps stabilize Earth’s climate tilt.',
    nextSk: 'V lekcii 26 zamierime k červenému susedovi – Marsu – a dôkazom jeho dávnych riek a jazier.',
    nextEn: 'Next, Lesson 26 visits Mars to trace evidence of its ancient rivers, lakes, and lost atmosphere.',
    quiz: [
      {
        qSk: 'Ktorá teória dnes najlepšie vysvetľuje vznik nášho Mesiaca aj podobnosť jeho hornín so zemským plášťom?',
        qEn: 'Which scientific model best accounts for the Moon’s formation and matching mantle isotopes?',
        correctSk: 'Teória veľkého impaktu – zrážka ranej Zeme s protoplanétou veľkosti Marsu (Theia)',
        correctEn: 'The Giant Impact hypothesis involving a Mars-sized protoplanet (Theia) colliding with early Earth',
        wrongSk: [
          'Zachytávanie hotového Mesiaca z pásu asteroidov bez zrážky',
          'Vystrelenie Mesiaca výbuchom sopky Krakatoa pred miliónom rokov',
          'Kondenzácia z morského ľadu počas doby ľadovej',
        ],
        wrongEn: [
          'Intact gravitational capture of a wandering main-belt asteroid',
          'Ejection by a terrestrial volcano one million years ago',
          'Condensation from polar ice during the last Ice Age',
        ],
        expSk: 'Veľký náraz vysvetľuje chýbajúce prchavé prvky, malé železné jadro Mesiaca aj izotopovú zhodu hornín.',
        expEn: 'A giant impact explains volatile depletion, the Moon’s small iron core, and isotopic match with Earth.',
      },
      {
        qSk: 'Prečo zo Zeme vidíme stále približne tú istú pologuľu Mesiaca?',
        qEn: 'Why do Earth-based observers always see nearly the same hemisphere of the Moon?',
        correctSk: 'Mesiac má viazanú (synchrónnu) rotáciu – otočí sa okolo osi za rovnaký čas, ako obehne Zem',
        correctEn: 'Tidal locking keeps its spin period equal to its orbital period around Earth',
        wrongSk: [
          'Mesiac sa okolo svojej osi vôbec neotáča',
          'Odvrátená strana Mesiaca vôbec neodráža slnečné svetlo',
          'Zem obieha rýchlejšie ako svetlo',
        ],
        wrongEn: [
          'The Moon has zero axial spin relative to stars',
          'The far side never reflects sunlight',
          'Earth’s shadow hides the far side permanently',
        ],
        expSk: 'Pretože sa za 27,3 dňa otočí raz okolo osi a raz obehne Zem, smeruje k nám stále rovnaká strana (okrem malej librácie).',
        expEn: 'Rotating once per 27.3-day orbit keeps one face pointed toward Earth (aside from slight libration).',
      },
      {
        qSk: 'V ktorej fáze Mesiaca sú na pozorovanie kráterov ďalekohľadom najostrejšie tiene a reliéf?',
        qEn: 'During which lunar phase do shadows best highlight dramatic crater walls and mountains?',
        correctSk: 'Okolo prvej alebo poslednej štvrte (pozdĺž čiary terminátora)',
        correctEn: 'Around First or Last Quarter along the day–night terminator',
        wrongSk: [
          'Presne počas splnu pri kolmom osvetlení',
          'Presne v okamihu novu bez osvetlenia',
          'Iba počas úplného zatmenia Slnka',
        ],
        wrongEn: [
          'During Full Moon under flat overhead illumination',
          'At New Moon with zero illumination',
          'Only during total solar eclipses',
        ],
        expSk: 'Pri splne svieti Slnko na stred kotúča takmer kolmo a tiene zmiznú; šikmé lúče pri terminátore kreslia úžasný 3D reliéf.',
        expEn: 'Overhead sunlight at Full Moon erases shadows, whereas grazing light at the terminator carves high relief.',
      },
    ],
  }),

  buildRichLesson({
    id: 26,
    courseId: 3,
    titleSk: 'Mars – hľadanie vody a história atmosféry',
    titleEn: 'Mars – Search for Water and Atmospheric History',
    introSk: 'Červená planéta bola pred viac ako 3,5 miliardami rokov teplejším svetom s tekutými riekami a jazerami, kým stratila väčšinu atmosféry.',
    introEn: 'More than 3.5 billion years ago, Mars hosted liquid rivers and lakes before losing its thick magnetic shield and dense atmosphere.',
    objectivesSk: [
      'Rozpoznať geologické rekordy Marsu (Olympus Mons, Valles Marineris) a dôkazy dávnej tekutej vody.',
      'Vysvetliť stratu globálneho magnetického poľa a odnášanie atmosféry slnečným vetrom.',
      'Poznať ciele súčasných roverov Curiosity a Perseverance v kráteroch Gale a Jezero.',
    ],
    objectivesEn: [
      'Identify Martian extremes (Olympus Mons, Valles Marineris) and ancient fluvial deltas.',
      'Explain how losing a global dipole magnetic field allowed solar wind stripping.',
      'Summarize missions of Curiosity (Gale) and Perseverance (Jezero).',
    ],
    contentSk: `Mars je približne polovičný oproti Zemi (polomer ~3 390 km) s dňom trvajúcim 24 hodín 39 minút a sklonom osi ~25,2°, takže má ročné obdobia podobne ako Zem. Jeho červenú farbu spôsobuje prach bohatý na oxidy železa (hrdza). Práve na Marse stoja najextrémejšie útvary kamenných planét: štítová sopka Olympus Mons vysoká ~21,9 km a obrovský kaňon Valles Marineris dlhý cez 4 000 km.

Hoci dnešný atmosférický tlak je len ~0,6 % pozemského (95 % CO₂), čo nedovoľuje stabilnú tekutú vodu na povrchu, sondy našli vyschnuté riečne delty, okruhliaky obrúsené prúdom aj ílovité minerály. Sonda MAVEN ukázala, že po vychladnutí jadra a zániku globálneho magnetického poľa pred ~4 miliardami rokov slnečný vietor postupne odfúkol pôvodnú hustejšiu atmosféru. Dnes rover Perseverance skúma vyschnutú riečnu deltu v kráteri Jezero a ukladá vzorky hornín na prípadný návrat na Zem.`,
    contentEn: `Roughly half Earth’s diameter with a 24h 39m solar day and 25.2° axial tilt, Mars displays seasonal polar caps and iron-oxide rusty dust. It boasts Olympus Mons (~21.9 km tall) and the >4,000 km Valles Marineris rift system.

Today’s ~6-millibar CO₂ air cannot stabilize surface liquid water, yet orbiters and rovers map ancient lakebeds, clay minerals, and deltaic gravels. NASA’s MAVEN confirmed that once Mars’s early dynamo waned, solar wind stripped away much of its thicker atmosphere. Now Perseverance samples the Jezero Crater river delta for potential Earth sample return.`,
    terms: [
      {
        termSk: 'Kráter Jezero',
        termEn: 'Jezero Crater',
        defSk: '45 km široký impaktný kráter na Marse s výraznou zachovanou riečnou deltou starou ~3,7 miliardy rokov, skúmaný roverom Perseverance.',
        defEn: 'A 45-km Martian impact crater preserving a ~3.7-billion-year-old river delta explored by Perseverance.',
      },
      {
        termSk: 'Olympus Mons',
        termEn: 'Olympus Mons',
        defSk: 'Najväčšia známa sopka v Slnečnej sústave vysoká ~21,9 km; narástla do rekordnej výšky vďaka absencii pohyblivých tektonických dosiek.',
        defEn: 'Tallest planetary shield volcano known (~21.9 km), built over a stationary hot spot lacking plate tectonics.',
      },
    ],
    factsSk: [
      'Mars má dva malé, pravdepodobne zachytené mesiace nepravidelného tvaru: Phobos a Deimos.',
      'Vďaka nižšej gravitácii (~38 % pozemskej) a chýbajúcej doskovej tektonike zostal magmatický kozub pod Olympus Mons na jednom mieste stovky miliónov rokov.',
    ],
    factsEn: [
      'Mars hosts two tiny irregularly shaped moons: Phobos and Deimos.',
      'Without plate tectonics dragging the crust away, Olympus Mons accumulated lava above a stationary mantle plume.',
    ],
    taskSk: 'V Encyklopédii skontrolujte vzdialenosti a veľkosť oboch mesiacov Marsu a zistite, kedy nastáva najbližšia priaznivá opozícia Marsu.',
    taskEn: 'Inspect Mars’s moons and upcoming opposition geometry in the Solar System Encyclopedia.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'slnecna-sustava',
      label: { sk: 'Pozrieť Mars v Encyklopédii', en: 'Open Solar System' },
    },
    summarySk: 'Dávny vlhký Mars prišiel o magnetický štít a väčšinu atmosféry, zanechal však bohaté geologické stopy po vode.',
    summaryEn: 'Early wet Mars lost its magnetic shield and thick atmosphere, leaving clear sedimentary records for rovers to read.',
    nextSk: 'Za pásom asteroidov v lekcii 27 vstúpime do ríše najväčšej planéty – Jupitera a jeho oceánskych mesiacov.',
    nextEn: 'Across the asteroid belt, Lesson 27 enters the domain of giant Jupiter and its subsurface ocean moons.',
    quiz: [
      {
        qSk: 'Čo podľa meraní sondy NASA MAVEN prispelo k strate pôvodnej hustej atmosféry Marsu?',
        qEn: 'According to NASA’s MAVEN measurements, what drove the loss of Mars’s ancient thick atmosphere?',
        correctSk: 'Zánik globálneho magnetického poľa umožnil slnečnému vetru postupne odfúknuť plynné častice do kozmu',
        correctEn: 'Shutdown of its global magnetic dynamo allowed the solar wind to strip away atmospheric ions',
        wrongSk: [
          'Zrážka s prstencami Saturnu',
          'Spotrebovanie atmosféry na rast obrovských dažďových pralesov',
          'Vytvorenie atmosféry len na mesiaci Deimos',
        ],
        wrongEn: [
          'Collision with Saturn’s rings',
          'Rapid absorption by Martian rainforests',
          'Migration of air strictly onto Deimos',
        ],
        expSk: 'Menšie jadro Marsu rýchlejšie vychladlo, zoslablo magnetické pole a nabité častice zo Slnka erodovali atmosféru.',
        expEn: 'As Mars’s smaller core cooled, magnetic shielding collapsed and solar particles sputtered gases to space.',
      },
      {
        qSk: 'Prečo mohla sopka Olympus Mons narásť až do výšky ~21,9 kilometra?',
        qEn: 'Why was Olympus Mons able to grow to ~21.9 km high on Mars?',
        correctSk: 'Mars nemá aktívnu doskovú tektoniku, takže kôra zostala nad magmatickým zdrojom na jednom mieste',
        correctEn: 'Mars lacks Earth-like plate tectonics, so lava piled up repeatedly over a stationary magma plume',
        wrongSk: [
          'Na Marse je 10-krát silnejšia gravitácia než na Zemi',
          'Vytvorili ju iba meteority z ľadu',
          'Nachádza sa pod tekutým oceánom dusíka',
        ],
        wrongEn: [
          'Gravity on Mars is ten times stronger than on Earth',
          'Ice meteorites stacked it up',
          'It formed beneath liquid nitrogen oceans',
        ],
        expSk: 'Na Zemi pohybujúca sa tektonická platňa vytvorí reťazec menších sopiek (napr. Havajské ostrovy), na Marse rástol jediný obor.',
        expEn: 'Moving Earth plates generate chains like Hawaii, whereas stationary crust on Mars builds colossal shield mountains.',
      },
      {
        qSk: 'Prečo vedci vyslali rover Perseverance práve do krátera Jezero?',
        qEn: 'Why did scientists select Jezero Crater as Perseverance’s landing site?',
        correctSk: 'Zachovala sa tam staroveká riečna delta a jazerné sedimenty schopné uchovať prípadné stopy dávneho mikrobiálneho života',
        correctEn: 'It preserves an ancient river delta and lakebed clays ideal for recording potential ancient biosignatures',
        wrongSk: [
          'Nachádzajú sa tam živé borovicové lesy',
          'Leží presne na vrchole Olympus Mons',
          'Je to jediný kráter bez kamenistých vrstiev',
        ],
        wrongEn: [
          'Living pine forests grow along its rim',
          'It crowns the summit of Olympus Mons',
          'It lacks any layered sedimentary rock',
        ],
        expSk: 'Delta z doby spred 3,7 miliardy rokov predstavuje ideálnu geologickú pascu pre organické látky a ílové minerály.',
        expEn: 'The ~3.7-billion-year-old delta concentrates clay sediments known to preserve organic signatures on Earth.',
      },
    ],
  }),

  buildRichLesson({
    id: 27,
    courseId: 3,
    titleSk: 'Jupiter – kráľ planét a jeho mesiace',
    titleEn: 'Jupiter – King of Planets and the Galilean Moons',
    introSk: 'Najhmotnejšia planéta Slnečnej sústavy pôsobí ako gravitačný architekt systému a jej štyri veľké Galileove mesiace odhaľujú fascinujúce svety od vulkanickej Io po ľadovú Europu.',
    introEn: 'The most massive Solar System planet acts as a gravitational shepherd, while its four Galilean moons span volcanic Io to ocean-bearing Europa.',
    objectivesSk: [
      'Opísať zloženie Jupitera (vodík, hélium, kovový vodík v hĺbke) a Veľkú červenú škvrnu.',
      'Odlíšiť štyri Galileove mesiace: Io, Europa, Ganymedes a Callisto.',
      'Vysvetliť slapový ohrev poháňajúci sopečnú činnosť Io a podpovrchový oceán Europy.',
    ],
    objectivesEn: [
      'Describe Jupiter’s hydrogen–helium interior, metallic hydrogen dynamo, and Great Red Spot.',
      'Distinguish the four Galilean moons: Io, Europa, Ganymede, and Callisto.',
      'Explain tidal heating powering Io’s volcanoes and Europa’s subsurface ocean.',
    ],
    contentSk: `Jupiter má 2,5-krát väčšiu hmotnosť než všetky ostatné planéty dokopy (~318 hmotností Zeme) a otočí sa okolo osi za menej než 10 hodín, čo vytvára výrazné pruhy pasátov, zón a obrovskú anticyklonálnu búrku – Veľkú červenú škvrnu. Hlboko pod mrakmi vytvára extrémny tlak tekutý kovový vodík, zdroj najsilnejšej planetárnej magnetosféry v sústave.

Už malý ďalekohľad alebo triéder vám každú jasnú noc ukáže štyri veľké mesiace, ktoré v roku 1610 objavil Galileo Galilei:
- Io: vulkanicky najaktívnejšie teleso v sústave, nepretržite deformované slapmi Jupitera v Laplaceovej rezonancii 1:2:4 s Europou a Ganymedom.
- Europa: pod popukanou ľadovou kôrou ukrýva globálny slaný oceán tekutej vody, ktorý preskúmajú misie NASA Europa Clipper a ESA JUICE.
- Ganymedes: najväčší mesiac v celej Slnečnej sústave (väčší ako planéta Merkúr) a jediný mesiac s vlastným magnetickým poľom.
- Callisto: najstarší, silne kráterovaný povrch zmesi skál a ľadu.`,
    contentEn: `Outweighing all other planets 2.5-fold (~318 Earth masses) and spinning in under 10 hours, Jupiter displays vivid cloud belts and the Great Red Spot anticyclone. Deep inside, crushing pressure turns hydrogen electrically conductive (metallic hydrogen), generating a huge magnetosphere.

Even small binoculars reveal its four Galilean moons discovered in 1610: Io (most volcanically active world, heated by tidal flexing in a 1:2:4 resonance), Europa (harboring a vast subsurface saltwater ocean targeted by Europa Clipper and JUICE), Ganymede (the largest moon in the Solar System, outsizing Mercury), and ancient, heavily cratered Callisto.`,
    terms: [
      {
        termSk: 'Galileove mesiace',
        termEn: 'Galilean Moons',
        defSk: 'Štyri najväčšie mesiace Jupitera (Io, Europa, Ganymedes, Callisto) objavené Galileom v januári 1610.',
        defEn: 'Jupiter’s four largest moons (Io, Europa, Ganymede, Callisto) discovered by Galileo in 1610.',
      },
      {
        termSk: 'Slapový ohrev (Tidal heating)',
        termEn: 'Tidal Heating',
        defSk: 'Zahrievanie vnútra mesiaca vnútorným trením pri jeho naťahovaní gravitáciou obrej planéty pozdĺž mierne výstrednej dráhy.',
        defEn: 'Internal friction heating generated as a moon flexes under shifting gravitational pull along an eccentric orbit.',
      },
    ],
    factsSk: [
      'Vďačíme sčasti aj obriemu Jupiteru a Saturnu za stabilizáciu našej oblasti a vychyľovanie mnohých kometárnych telies, no zároveň jeho rezonancie občas usmernia asteroidy smerom do vnútornej sústavy.',
      'Ganymedes je jediným známym mesiacom s vlastným vnútorným magnetickým poľom.',
    ],
    factsEn: [
      'Ganymede is the only known moon generating an intrinsic dipole magnetic field.',
      'Jupiter completes one rotation in roughly 9 hours 55 minutes—fastest of any major planet.',
    ],
    taskSk: 'V sekcii Planéty a Mesiac zistite večernú viditeľnosť Jupitera a pri pohľade ďalekohľadom alebo dobrým triédrom spočítajte Galileove mesiace zoradené do jednej priamky po stranách kotúčika.',
    taskEn: 'Check Jupiter’s evening visibility in Planets & Moon and count how many Galilean moons align beside its disk through binoculars or a scope.',
    taskTarget: {
      page: 'aktualne-na-oblohe',
      skySection: 'planety-mesiac',
      label: { sk: 'Pozrieť polohu Jupitera', en: 'Open Planets & Moon' },
    },
    summarySk: 'Jupiter dominuje hmotnosťou i magnetickým poľom a jeho rezonančné mesiace patria medzi najdôležitejšie astrobiologické ciele.',
    summaryEn: 'Jupiter dominates by mass and magnetism, while its resonant moons rank among the premier astrobiology targets.',
    nextSk: 'V lekcii 28 preskúmame majstra prstencov a metánových morí na Titane – planétu Saturn.',
    nextEn: 'Next, Lesson 28 explores Saturn’s icy ring dynamics and Titan’s liquid hydrocarbon seas.',
    quiz: [
      {
        qSk: 'Čo poháňa extrémny vulkanizmus na mesiaci Io napriek tomu, že leží ďaleko od Slnka?',
        qEn: 'What powers intense volcanism on Io so far from solar warmth?',
        correctSk: 'Slapový ohrev vyvolaný gravitačným naťahovaním Jupitera v orbitálnej rezonancii s Europou a Ganymedom',
        correctEn: 'Tidal flexing caused by Jupiter’s gravity combined with orbital resonance with Europa and Ganymede',
        wrongSk: [
          'Blízkosť k Slnku vo vzdialenosti 0,2 AU',
          'Termonukleárna fúzia vodíka v strede Io',
          'Silný skleníkový efekt hustej kyslíkovej atmosféry',
        ],
        wrongEn: [
          'Close proximity to the Sun at 0.2 AU',
          'Core hydrogen fusion inside Io',
          'Runaway greenhouse heating in a thick oxygen sky',
        ],
        expSk: 'Neustále zmeny gravitačnej deformácie vnútra Io vytvárajú obrovské trecie teplo topiace horniny na sírnatú lávu.',
        expEn: 'Continuous tidal squeezing generates immense internal friction melting silicate rock.',
      },
      {
        qSk: 'Ktorý Jupiterov mesiac je najväčším mesiacom celej Slnečnej sústavy (väčším ako planéta Merkúr)?',
        qEn: 'Which moon of Jupiter is the largest natural satellite in our entire Solar System?',
        correctSk: 'Ganymedes',
        correctEn: 'Ganymede',
        wrongSk: ['Europa', 'Io', 'Phobos'],
        wrongEn: ['Europa', 'Io', 'Phobos'],
        expSk: 'Ganymedes s priemerom ~5 268 km prevyšuje Merkúr aj Pluto a ako jediný mesiac má vlastné magnetické pole.',
        expEn: 'At ~5,268 km across, Ganymede exceeds Mercury and carries an intrinsic magnetosphere.',
      },
      {
        qSk: 'Prečo misie NASA Europa Clipper a ESA JUICE cielia predovšetkým na mesiac Europa (a Ganymedes)?',
        qEn: 'Why do NASA’s Europa Clipper and ESA’s JUICE missions prioritize icy moons like Europa?',
        correctSk: 'Pod hrubou ľadovou krustou obsahujú rozsiahle globálne oceány tekutej slanej vody v kontakte so skalnatým dnom',
        correctEn: 'Beneath their icy shells lie global saltwater oceans potentially in contact with rocky seabeds',
        wrongSk: [
          'Pretože na povrchu Europy rastú prvé pozemské rastliny',
          'Pretože sa tam nachádzajú najvyššie tehlové pyramídy',
          'Pretože Europa má teplejší povrch ako Venuša',
        ],
        wrongEn: [
          'Because pine vegetation grows on Europa’s ice',
          'Because liquid oceans boil at +400 °C on its surface',
          'Because Europa orbits inside Mercury’s track',
        ],
        expSk: 'Tekutá voda, chemické živiny a geotermálna energia tvoria tri kľúčové predpoklady pre obývateľnosť.',
        expEn: 'Liquid water, chemical nutrients, and tidal heat make ocean worlds prime habitability laboratories.',
      },
    ],
  }),

  buildRichLesson({
    id: 28,
    courseId: 3,
    titleSk: 'Saturn a jeho systém prstencov',
    titleEn: 'Saturn and Its Iconic Ring System',
    introSk: 'Saturn očaruje prstencami z miliárd kusov vodného ľadu, no skrýva aj mesiace Titan a Enceladus – kľúčové svety pre výskum organickej chémie.',
    introEn: 'Saturn captivates with rings of countless water-ice fragments while hosting Titan and Enceladus—key worlds for prebiotic chemistry.',
    objectivesSk: [
      'Poznať zloženie a tenkosť Saturnových prstencov a úlohu Rocheovej medze.',
      'Vysvetliť vznik Cassiniho delenia orbitálnou rezonanciou s mesiacom Mimas.',
      'Odlíšiť unikátne vlastnosti mesiacov Titan (hustá dusíková atmosféra, metánové jazerá) a Enceladus (gejzíry vody).',
    ],
    objectivesEn: [
      'Describe the icy composition, razor-thin profile, and Roche-limit origin of Saturn’s rings.',
      'Explain the Cassini Division via orbital resonance with Mimas.',
      'Compare Titan’s nitrogen haze and methane seas against Enceladus’s water plumes.',
    ],
    contentSk: `Saturn je druhým najväčším plynným obrom s priemernou hustotou len 0,687 g/cm³ – nižšou ako hustota vody. Jeho hlavné prstence (A, B, C) sa tiahnu naprieč státisícmi kilometrov, no v priemere sú hrubé iba 10 až 30 metrov! Skladajú sa takmer výhradne (90–95 %) z kúskov čistého vodného ľadu rôznej veľkosti od zŕn prachu po niekoľkometrové balvany. Ležia vnútri tzv. Rocheovej medze, kde slapové sily Saturnu bránia ich zlúčeniu do väčšieho mesiaca. Výraznú tmavú medzeru medzi prstencami A a B (Cassiniho delenie) vyčistila 2:1 gravitačná rezonancia s mesiacom Mimas.

Misia NASA/ESA Cassini–Huygens odhalila dva výnimočné mesiace:
- Titan má hustejšiu dusíkovú atmosféru ako Zem a na jeho povrchu (-179 °C) prší tekutý metán a etán vytvárajúci skutočné rieky a moria (Kraken Mare).
- Enceladus strieľa cez trhliny na južnom póle kryovulkanické gejzíry vodnej pary, solí a jednoduchých organických molekúl priamo z globálneho podpovrchového oceánu.`,
    contentEn: `Saturn’s mean density of 0.687 g/cm³ is lower than liquid water. Its iconic rings span hundreds of thousands of kilometers yet average only ~10–30 meters thick, composed >90% of water-ice particles orbiting inside the Roche limit where tidal forces prevent moon accretion. Mimas carves the dark Cassini Division via a 2:1 orbital resonance.

Cassini–Huygens revealed extraordinary satellites: Titan sustains a thick nitrogen atmosphere and liquid methane/ethane seas at -179 °C, while tiny Enceladus vents water-ice plumes containing salts and organics from a warm global subsurface ocean.`,
    terms: [
      {
        termSk: 'Rocheova medza',
        termEn: 'Roche Limit',
        defSk: 'Kritická vzdialenosť od planéty, v ktorej jej slapové sily roztrhajú teleso držané len vlastnou gravitáciou, prípadne zabránia vzniku mesiaca.',
        defEn: 'Critical orbital radius within which planetary tidal forces exceed a satellite’s self-gravity, preventing moon formation.',
      },
      {
        termSk: 'Cassiniho delenie',
        termEn: 'Cassini Division',
        defSk: 'Najvýraznejšia ~4 800 km široká medzera medzi Saturnovými prstencami A a B vyčistená rezonanciou s mesiacom Mimas.',
        defEn: 'Prominent ~4,800 km gap separating Saturn’s A and B rings sculpted by a 2:1 resonance with Mimas.',
      },
    ],
    factsSk: [
      'Na južnom póle Saturnovej atmosféry sa nachádza stabilná šesťuholníková (hexagonálna) búrková štruktúra prúdenia s priemerom takmer 30 000 km.',
      'Prstence Saturnu sa každých ~15 rokov z pohľadu zo Zeme naklonia „na hranu“ a na pár dní zdanlivo takmer zmiznú.',
    ],
    factsEn: [
      'Saturn’s north polar jet stream maintains a stable ~30,000-km six-sided hexagonal wave pattern.',
      'Every ~15 years, Saturn’s rings cross edge-on as viewed from Earth and briefly appear hairline thin.',
    ],
    taskSk: 'V Encyklopédii skontrolujte zloženie prstencov a zistite, ktoré tri misie pripravujú návrat k Saturnu alebo výskum Titanu (napr. dron NASA Dragonfly).',
    taskEn: 'Check Saturn’s ring mechanics and upcoming Titan rotorcraft mission Dragonfly in the Encyclopedia.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'slnecna-sustava',
      label: { sk: 'Pozrieť Saturn a Titan', en: 'Open Solar System' },
    },
    summarySk: 'Saturnove prstence sú extrémne tenké ľadové disky pod Rocheovou medzou, sprevádzané unikátnymi mesiacmi Titan a Enceladus.',
    summaryEn: 'Saturn’s razor-thin icy rings sit within the Roche limit alongside prebiotic laboratories Titan and Enceladus.',
    nextSk: 'V lekcii 29 preskúmame chladných ľadových obrov na okraji hlavnej planetárnej zóny – Urán a Neptún.',
    nextEn: 'In Lesson 29, we travel to the outer solar frontier to study ice giants Uranus and Neptune.',
    quiz: [
      {
        qSk: 'Z čoho sú z viac ako 90 % zložené hlavné prstence planéty Saturn?',
        qEn: 'What material constitutes over 90% of Saturn’s main rings?',
        correctSk: 'Z nespočetného množstva úlomkov a zrniek takmer čistého vodného ľadu',
        correctEn: 'Billions of particles and boulders of nearly pure water ice',
        wrongSk: [
          'Z jedného súvislého pevného prstenca z tekutého železa',
          'Z hustého oblaku žeravej sírovej lávy',
          'Výlučne z plynných oblakov vodíka',
        ],
        wrongEn: [
          'A single rigid solid ring of molten iron',
          'Clouds of glowing silicate lava',
          'Pure uncondensed hydrogen gas',
        ],
        expSk: 'Prstence nie sú jednoliaty kus; tvoria ich miliardy individuálne obiehajúcich kúskov ľadu s prímesou prachu.',
        expEn: 'Each icy shard orbits Saturn independently inside the ring plane.',
      },
      {
        qSk: 'Čím sa mesiac Titan odlišuje od všetkých ostatných mesiacov Slnečnej sústavy?',
        qEn: 'How is Saturn’s moon Titan unique among all Solar System satellites?',
        correctSk: 'Má hustú dusíkovú atmosféru a na jeho povrchu sa nachádzajú rieky a jazerá z tekutého metánu a etánu',
        correctEn: 'It has a dense nitrogen atmosphere and surface rivers and seas of liquid methane and ethane',
        wrongSk: [
          'Je pokrytý aktívnymi lávovými oceánmi teploty 1 000 °C',
          'Obieha Slnko vo vnútri dráhy Merkúra',
          'Skladá sa výlučne z kryštalického uhlíka',
        ],
        wrongEn: [
          'It hosts glowing 1,000 °C lava oceans',
          'It orbits inside Mercury’s track',
          'It is composed purely of crystalline diamond',
        ],
        expSk: 'Titan je jediný známy svet mimo Zeme so stabilnými kvapalnými moriami na povrchu – len miesto vody tam prší metán.',
        expEn: 'Titan is the only world besides Earth with stable surface liquid bodies, running a hydrocarbon cycle instead of water.',
      },
      {
        qSk: 'Prečo gejzíry mesiaca Enceladus tak zaujali astrobiológov misie Cassini?',
        qEn: 'Why did Enceladus’s south-polar plumes excite astrobiologists during the Cassini mission?',
        correctSk: 'Preletom cez gejzíry sonda priamo zachytila vodnú paru, soli a organické zlúčeniny z podpovrchového oceánu',
        correctEn: 'Flying through the plumes allowed direct sampling of water vapor, salts, and organics from its subsurface ocean',
        wrongSk: [
          'Gejzíry potvrdili existenciu atmosféry bohatej na kvapalný neón',
          'Umožnili sonde pristáť v mori horúcej lávy',
          'Zastavili pohyb prstencov Saturnu',
        ],
        wrongEn: [
          'The plumes proved a liquid neon atmosphere',
          'They melted a path to an iron ocean',
          'They halted Saturn’s rings from spinning',
        ],
        expSk: 'Analýza prúdu z Encelada dokonca detegovala molekulárny vodík a fosforečnany – kľúčové chemické živiny.',
        expEn: 'Plume measurements detected molecular hydrogen and phosphates—key chemical building blocks for habitability.',
      },
    ],
  }),

  buildRichLesson({
    id: 29,
    courseId: 3,
    titleSk: 'Urán a Neptún – ľadoví obri',
    titleEn: 'Uranus and Neptune – The Ice Giants',
    introSk: 'Na rozdiel od plynných obrov Jupitera a Saturnu tvorí väčšinu hmotnosti Uránu a Neptúna hustý plášť vysokotlakových „ľadov“ vody, amoniaku a metánu.',
    introEn: 'Unlike hydrogen-dominated gas giants, Uranus and Neptune consist mainly of hot, high-pressure “ices” of water, ammonia, and methane.',
    objectivesSk: [
      'Odlíšiť vnútornú stavbu ľadových obrov od plynných obrov.',
      'Vysvetliť extrémny ~98° sklon rotačnej osi Uránu a sezónne dôsledky.',
      'Poznať búrlivé vetry Neptúna a retrográdnu dráhu jeho mesiaca Triton.',
    ],
    objectivesEn: [
      'Contrast ice-giant interiors with gas-giant compositions.',
      'Explain Uranus’s ~97.8° axial tilt and resulting extreme 42-year seasons.',
      'Describe Neptune’s supersonic winds and captured moon Triton.',
    ],
    contentSk: `Urán (19,2 AU) a Neptún (30,1 AU) sú často označované ako ľadoví obri: vodík a hélium tvoria len vrchných ~15–20 % hmotnosti, zatiaľ čo pod nimi sa rozprestiera mohutný teplý plášť pod extrémnym tlakom stlačenej vody, čpavku a metánu. Stopový metán v hornej atmosfére pohlcuje červené zložky slnečného svetla, čo im prepožičiava bledomodrozelený až sýtomodrý odtieň (novšia rekalibrácia snímok Voyageru 2 ukázala, že Urán a Neptún majú si podobnejšiu bledomodrú farbu, než pôvodne naznačovali kontrastné snímky Neptúna).

Urán je unikátny sklonom osi až 97,77° – akoby sa po svojej obežnej dráhe „kotúľal na boku“ (pravdepodobný dôsledok obrovskej kolízie v ranných dejinách sústavy). Každý jeho pól tak zažíva 42 rokov nepretržitého slnečného svitu a následne 42 rokov zimy. Neptún naopak vyžaruje 2,6-krát viac vnútorného tepla, než koľko dostáva od vzdialeného Slnka, čo poháňa najrýchlejšie vetry planét až cez 2 000 km/h. Jeho najväčší mesiac Triton obieha retrográdne, preto je zrejme zachyteným objektom Kuiperovho pásu.`,
    contentEn: `Orbiting at 19.2 AU and 30.1 AU, Uranus and Neptune are ice giants: hydrogen and helium account for only ~15–20% of mass above deep supercritical mantles of water, ammonia, and methane. Atmospheric methane absorbs red photons, leaving pale cyan-blue hues (recent color recalibration shows Neptune is closer to Uranus’s pale blue than heavily enhanced early Voyager prints suggested).

Uranus rolls nearly sideways with a 97.77° axial tilt—likely from a giant early collision—subjecting poles to 42-year summers and winters. Neptune radiates ~2.6× more internal heat than it receives from the Sun, driving winds exceeding 2,000 km/h, while its large moon Triton orbits backward as a likely captured Kuiper Belt world.`,
    terms: [
      {
        termSk: 'Ľadový obor',
        termEn: 'Ice Giant',
        defSk: 'Veľká vonkajšia planéta tvorená prevažne prvkami ťažšími ako vodík a hélium (najmä vodou, amoniakom a metánom pod vysokým tlakom).',
        defEn: 'Giant planet composed predominantly of volatiles heavier than H/He—water, ammonia, and methane—under intense pressure.',
      },
      {
        termSk: 'Sklon osi Uránu (97,8°)',
        termEn: 'Uranian Extreme Tilt (97.8°)',
        defSk: 'Takmer vodorovné uloženie rotačnej osi v rovine obehu spôsobujúce extrémne striedanie dňa a noci na póloch po 42 rokoch.',
        defEn: 'Near-horizontal spin axis lying close to its orbital plane, producing 42-year polar days and nights.',
      },
    ],
    factsSk: [
      'Neptún bol prvou planétou objavenou najskôr na papieri matematickými výpočtami gravitačných odchýlok Uránu (U. Le Verrier, J. C. Adams) predtým, než ho v roku 1846 zbadal Johann Galle ďalekohľadom.',
      'Jedinou kozmickou sondou, ktorá zblízka preletela okolo Uránu (1986) a Neptúna (1989), bola dodnes legendárna sonda Voyager 2.',
    ],
    factsEn: [
      'Neptune became the first planet predicted mathematically from gravitational perturbations on Uranus before Galle telescopically verified it in 1846.',
      'NASA’s Voyager 2 remains the sole spacecraft to have visited Uranus (1986) and Neptune (1989).',
    ],
    taskSk: 'V Encyklopédii porovnajte zloženie Neptúna a Uránu so Saturnom a zistite, prečo vedecká komunita navrhuje misiu Uranus Orbiter and Probe.',
    taskEn: 'Compare Uranus and Neptune against Saturn in the Encyclopedia and review proposed future missions to Uranus.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'slnecna-sustava',
      label: { sk: 'Pozrieť Urán a Neptún', en: 'Open Solar System' },
    },
    summarySk: 'Urán a Neptún sa líšia vnútorným zložením z „ľadov“, extrémnym sklonom Uránu, silnými vetrami Neptúna a zachyteným Tritonom.',
    summaryEn: 'Uranus and Neptune are ice-mantle giants distinct in composition, sideways tilt, supersonic winds, and Triton’s capture.',
    nextSk: 'V záverečnej lekcii Kurzu 3 zamierime za dráhu Neptúna – do Kuiperovho pásu, ku kométam a k Oortovmu oblaku.',
    nextEn: 'In the final lesson of Course 3, we cross Neptune’s orbit into the Kuiper Belt, comets, and Oort Cloud.',
    quiz: [
      {
        qSk: 'Čím sa „ľadoví obri“ (Urán, Neptún) odlišujú od „plynných obrov“ (Jupiter, Saturn)?',
        qEn: 'How do ice giants (Uranus, Neptune) differ internally from gas giants (Jupiter, Saturn)?',
        correctSk: 'Väčšinu ich hmotnosti tvorí horúci plášť vody, amoniaku a metánu pod tlakom, nie kovový vodík',
        correctEn: 'Their mass is dominated by high-pressure water, ammonia, and methane mantles rather than metallic hydrogen',
        wrongSk: [
          'Sú menšie ako Merkúr a majú pevný povrch bez atmosféry',
          'Obiehajú Slnko bližšie než Venuša',
          'Neobsahujú v atmosfére žiaden metán',
        ],
        wrongEn: [
          'They are smaller than Mercury and completely airless',
          'They orbit closer to the Sun than Venus',
          'Their atmospheres contain zero methane',
        ],
        expSk: 'Kým Jupiter a Saturn pozostávajú prevažne z H a He, Urán a Neptún majú hlavne ťažšie prchavé zložky (planetologicky zvané „ľady“).',
        expEn: 'Gas giants are mostly H/He, whereas Uranus and Neptune hold ~80% water–ammonia–methane planetary “ices”.',
      },
      {
        qSk: 'Aký nezvyčajný jav je spôsobený sklonom osi Uránu o ~97,8°?',
        qEn: 'What extreme consequence follows from Uranus’s ~97.8° axial tilt?',
        correctSk: 'Planéta akoby leží na boku a každý jej pól je osvetlený 42 rokov v kuse, po ktorých nasleduje 42 rokov tmy',
        correctEn: 'It effectively spins sideways, exposing each pole to 42 years of continuous sunlight followed by 42 years of winter darkness',
        wrongSk: [
          'Urán nemá žiadne prstence ani mesiace',
          'Deň a noc sa na póloch striedajú každých 10 minút',
          'Urán je najteplejšia planéta Slnečnej sústavy',
        ],
        wrongEn: [
          'Uranus possesses zero rings or moons',
          'Poles alternate day and night every 10 minutes',
          'Uranus is hotter than Venus',
        ],
        expSk: 'Obeh Uránu trvá 84 pozemských rokov, z čoho polovicu smeruje k Slnku severná pologuľa a druhú južná.',
        expEn: 'Across an 84-year orbit, one pole faces daylight for 42 years before plunging into 42 years of winter.',
      },
      {
        qSk: 'Prečo sa astronómovia domnievajú, že Neptúnov veľký mesiac Triton nevznikol spolu s Neptúnom, ale bol zachytený?',
        qEn: 'Why do planetary scientists conclude Neptune’s large moon Triton is a captured body?',
        correctSk: 'Obieha retrográdne (proti smeru rotácie Neptúna) a zložením sa veľmi podobá na Pluto z Kuiperovho pásu',
        correctEn: 'It orbits in retrograde opposite Neptune’s rotation and closely resembles Kuiper Belt object Pluto in composition',
        wrongSk: [
          'Je celý vyrobený z tekutého zlata',
          'Obieha okolo Zeme každé dva mesiace',
          'Nemá vôbec žiadne krátery ani dusíkový ľad',
        ],
        wrongEn: [
          'It is composed of pure molten gold',
          'It orbits Earth every two months',
          'It lacks any nitrogen ice or craters',
        ],
        expSk: 'Mesiace sformované v rovníkovom disku planéty obiehajú prográdne; retrográdna dráha je podpisom gravitačného zachytenia.',
        expEn: 'Moons formed in-situ orbit prograde; a massive inclined retrograde satellite points strongly to capture.',
      },
    ],
  }),

  buildRichLesson({
    id: 30,
    courseId: 3,
    titleSk: 'Trpasličie planéty, Kuiperov pás a Oortov oblak',
    titleEn: 'Dwarf Planets, Kuiper Belt, and the Oort Cloud',
    introSk: 'Za dráhou Neptúna sa rozprestiera rozľahlý rezervoár ľadových telies uchovávajúcich pôvodný materiál zo vzniku Slnečnej sústavy.',
    introEn: 'Beyond Neptune lies a vast frozen frontier preserving primordial relics from the birth of the Solar System.',
    objectivesSk: [
      'Poznať štruktúru hlavného pásu asteroidov, Kuiperovho pásu a hypotetického Oortovho oblaku.',
      'Vysvetliť rozdiel medzi asteroidom a kométou vrátane mechanizmu vzniku dvoch chvostov kométy.',
      'Pochopiť prínos misií New Horizons (Pluto/Arrokoth) a Rosetta (67P).',
    ],
    objectivesEn: [
      'Compare the Main Asteroid Belt, Kuiper Belt, and theoretical Oort Cloud.',
      'Contrast rocky asteroids with icy comets and explain ion vs. dust comet tails.',
      'Summarize breakthroughs from New Horizons and Rosetta.',
    ],
    contentSk: `Slnečná sústava sa nekončí Neptúnom (30 AU):
- Pás asteroidov (medzi Marsom a Jupiterom, 2,1–3,3 AU) obsahuje prevažne kamenné a kovové zvyšky planetezimál (vrátane trpasličej planéty Ceres), ktorým gravitácia Jupitera zabránila spojiť sa do planéty.
- Kuiperov pás (30–55 AU) tvorí prstenec ľadových telies vrátane Pluta, Eris, Haumey a Makemake – zdroj krátkoperiodických komét (perióda < 200 rokov). Misia New Horizons v roku 2015 ukázala na Plute aktívne ľadovce z tuhého dusíka a vodno-ľadové pohoria.
- Oortov oblak (odhady ~2 000 až 100 000 AU) je obrovský guľový zásobník biliónov ľadových jadier na samom gravitačnom okraji sústavy, odkiaľ prichádzajú dlhoperiodické kométy.

Keď sa kométa priblíži k Slnku, jej prchavé ľady sublimujú a tvoria kómu a dva chvosty: rovný modrý iónový (odtláčaný slnečným vetrom priamo od Slnka) a zahnutý žltkastý prachový (tlačený tlakom slnečného žiarenia pozdĺž zakrivenej dráhy).`,
    contentEn: `The Solar System extends far beyond Neptune (30 AU):
- The Main Asteroid Belt (2.1–3.3 AU) stores rocky/metallic remnants including Ceres prevented by Jupiter from accreting into a planet.
- The Kuiper Belt (30–55 AU) hosts Pluto, Eris, Haumea, Makemake, and countless icy relics feeding short-period comets; New Horizons revealed nitrogen glaciers and water-ice mountains on Pluto in 2015.
- The distant spherical Oort Cloud (~2,000–100,000 AU) supplies long-period comets.

Approaching the Sun, sublimating ices build a comet’s glowing coma and dual tails: a straight bluish ion tail pushed radially by solar wind, and a curved dusty tail driven by sunlight pressure.`,
    uncertaintySk: 'Existence vonkajšieho Oortovho oblaku sa odvodzuje nepriamo z dráh dlhoperiodických komét (priame zobrazenie tak malých a vzdialených telies zatiaľ nie je možné). Rovnako hypotetická „Planéta 9“, navrhovaná pre vysvetlenie zoskupovania dráh niektorých vzdialených objektov, zatiaľ nebola priamo pozorovaná ani potvrdená.',
    uncertaintyEn: 'The distant Oort Cloud is inferred indirectly from long-period comet orbits rather than directly imaged; similarly, a hypothetical distant “Planet Nine” invoked to explain orbital clustering remains unconfirmed and actively debated.',
    terms: [
      {
        termSk: 'Kuiperov pás',
        termEn: 'Kuiper Belt',
        defSk: 'Rozsiahly disk ľadových a skalnatých telies za dráhou Neptúna (cca 30–55 AU), domov Pluta a Arrokothu.',
        defEn: 'Broad outer disk of icy remnants extending beyond Neptune (~30–55 AU), home to Pluto and Arrokoth.',
      },
      {
        termSk: 'Iónový a prachový chvost kométy',
        termEn: 'Cometary Ion & Dust Tails',
        defSk: 'Iónový (rovný, namodralý) ukazuje vždy presne od Slnka vplyvom slnečného vetra; prachový je mierne zahnutý pozdĺž dráhy kométy.',
        defEn: 'Straight blue ion tail pushed radially away by solar wind, vs. curved pale dust tail pushed by radiation pressure.',
      },
    ],
    factsSk: [
      'Chvost kométy nikdy „nevlaje za kométou ako šál“ – keď sa kométa od Slnka vzďaľuje, jej iónový chvost smeruje pred ňou preč od Slnka!',
      'Európska sonda Rosetta v roku 2014 prvýkrát v histórii zaparkovala na dráhe okolo jadra kométy 67P/Čurjumov-Gerasimenko a vysadila modul Philae.',
    ],
    factsEn: [
      'A comet’s tail always points away from the Sun—meaning an outbound comet actually travels behind its own ion tail.',
      'ESA’s Rosetta became the first mission to orbit a comet nucleus (67P) and deploy a surface lander (Philae) in 2014.',
    ],
    taskSk: 'V sekcii Kométy a asteroidy si overte, ktoré známe meteorické roje (Perzeidy, Geminidy) pochádzajú z rozpadnutých komét či asteroidov.',
    taskEn: 'Open Comets & Asteroids in Sky Tonight to link annual meteor showers (Perseids, Geminids) to their parent comets or asteroids.',
    taskTarget: {
      page: 'aktualne-na-oblohe',
      skySection: 'komety-asteroidy',
      label: { sk: 'Pozrieť Kométy a asteroidy', en: 'Open Comets & Asteroids' },
    },
    summarySk: 'Asteroidy, objekty Kuiperovho pásu a kométy sú zamrznuté kroniky prapočiatkov našej Slnečnej sústavy.',
    summaryEn: 'Asteroids, Kuiper Belt worlds, and comets serve as pristine time capsules of Solar System formation.',
    nextSk: 'V kurze 4 sa priblížime späť k Slnku a do detailov preskúmame jeho jadro, erupcie, polárnu žiaru a prísne pravidlá ochrany zraku.',
    nextEn: 'In Course 4, we dive deep into solar physics, flares, auroras, space weather, and solar observing safety.',
    quiz: [
      {
        qSk: 'Kam vždy smeruje rovný modrý iónový chvost kométy v blízkosti Slnka?',
        qEn: 'In which direction does a comet’s straight blue ion tail always point?',
        correctSk: 'Priamo preč od Slnka v smere prúdenia slnečného vetra (aj keď kométa letí preč od Slnka)',
        correctEn: 'Directly away from the Sun along the solar wind flow, even while receding from perihelion',
        wrongSk: [
          'Vždy presne za smerom pohybu kométy ako dym za lietadlom',
          'Vždy smerom k planéte Jupiter',
          'Kolmo nad rovinu ekliptiky k Polárke',
        ],
        wrongEn: [
          'Always trailing behind the direction of orbital travel',
          'Always toward the planet Jupiter',
          'Perpendicular to the ecliptic toward Polaris',
        ],
        expSk: 'Nabitý plyn strhávajú magnetické polia slnečného vetra rýchlosťou stoviek km/s vždy radiálne preč od Slnka.',
        expEn: 'Solar wind magnetic fields sweep ionized gas radially outward at hundreds of kilometers per second.',
      },
      {
        qSk: 'Odkiaľ prichádza väčšina dlhoperiodických komét s extrémne natiahnutými dráhami a náhodným sklonom k ekliptike?',
        qEn: 'Where do most long-period comets with highly inclined, elongated orbits originate?',
        correctSk: 'Z ďalekého guľového Oortovho oblaku na okraji gravitačného vplyvu Slnka',
        correctEn: 'From the distant spherical Oort Cloud at the outer boundary of solar gravity',
        wrongSk: [
          'Z vnútra zemského Mesiaca',
          'Z medzery medzi Merkúrom a Venušou',
          'Zo Saturnovho mesiaca Enceladus',
        ],
        wrongEn: [
          'From beneath Earth’s lunar crust',
          'Between Mercury and Venus',
          'From Saturn’s moon Enceladus',
        ],
        expSk: 'Na rozdiel od plochého Kuiperovho pásu je Oortov oblak zhruba guľový, preto dlhoperiodické kométy prilietajú zo všetkých smerov oblohy.',
        expEn: 'Unlike the disk-like Kuiper Belt, the spherical Oort Cloud injects comets from every inclination.',
      },
      {
        qSk: 'Ktoré tvrdenie presne odlišuje existenciu hypotetickej „Planéty 9“ od vedecky potvrdeného Kuiperovho pásu?',
        qEn: 'What accurately distinguishes the hypothetical “Planet Nine” from the established Kuiper Belt?',
        correctSk: 'Kuiperov pás je priamo pozorovaný s tisíckami telies, kým Planéta 9 je zatiaľ nepotvrdená gravitačná hypotéza',
        correctEn: 'The Kuiper Belt is directly observed with thousands of objects, whereas Planet Nine remains an unconfirmed hypothesis',
        wrongSk: [
          'Planéta 9 bola už dávno navštívená sondou Apollo 11',
          'Kuiperov pás je len neoverená legenda bez jediného objektu',
          'Planéta 9 obieha bližšie než Merkúr',
        ],
        wrongEn: [
          'Apollo 11 already landed on Planet Nine',
          'The Kuiper Belt has zero observed objects',
          'Planet Nine orbits inside Mercury’s track',
        ],
        expSk: 'Vo vede jasne rozlišujeme tisíce priamo zmeraných objektov Kuiperovho pásu od dynamických hypotéz vysvetľujúcich ich dráhy.',
        expEn: 'Science cleanly separates thousands of directly observed Kuiper Belt objects from unverified dynamical hypotheses.',
      },
    ],
  }),

  // =========================================================================
  // KURZ 4: Slnko a vesmírne počasie (Lekcie 31 - 40)
  // =========================================================================
  buildRichLesson({
    id: 31,
    courseId: 4,
    titleSk: 'Vnútorná stavba Slnka: jadro, radiačná a konvektívna zóna',
    titleEn: 'Solar Interior: Core, Radiative, and Convective Zones',
    introSk: 'Energia vytvorená hlboko v jadre Slnka putuje k jeho povrchu cez vrstvy s odlišným spôsobom prenosu tepla desaťtisíce až státisíce rokov.',
    introEn: 'Energy forged deep in the solar core journeys to the surface through distinct radiative and convective layers over tens to hundreds of thousands of years.',
    objectivesSk: [
      'Pochopiť priebeh p-p reťazca v jadre Slnka a rýchlosť úniku neutrín oproti fotónom.',
      'Rozlíšiť prenos energie žiarením v radiačnej zóne od prúdenia hmoty v konvektívnej zóne.',
      'Poznať základnú úlohu helioseizmológie pri skúmaní vnútra Slnka.',
    ],
    objectivesEn: [
      'Trace the proton–proton chain in the solar core and contrast neutrino vs. photon escape.',
      'Distinguish radiative photon diffusion from convective plasma transport.',
      'Recognize how helioseismology probes the Sun’s opaque interior.',
    ],
    contentSk: `Hoci cez vnútro Slnka nedovidíme opticky, akustické vlny (helioseizmológia) a detekcia slnečných neutrín odhalili tri hlavné vnútorné zóny:
1. Jadro (do ~0,25 R☉): teplota ~15 miliónov K a tlak ~250 miliárd atmosfér umožňujú fúziu vodíka na hélium tzv. protón-protónovým (p-p) reťazcom. Okrem gama fotónov vznikajú neutrína, ktoré opustia jadro prakticky rýchlosťou svetla za 2 sekundy.
2. Radiačná zóna (~0,25 až 0,70 R☉): plazma je natoľko hustá, že fotón preletí len zlomok milimetra, kým ho elektróny a ióny opäť rozptýlia a vyžiaria s nižšou energiou. Náhodný „opitý krok“ fotónov cez túto vrstvu trvá okolo 100 000 rokov!
3. Konvektívna zóna (0,70 až 1,0 R☉): teplota klesá pod ~2 milióny K, ióny čiastočne zachytávajú elektróny a plazma sa stáva menej priehľadnou – preto sa teplo prenáša výstupnými prúdmi horúcej plazmy (konvekciou) až na fotosféru.

Pripomienka bezpečnosti: Slnko vždy študujte buď cez vesmírne observatóriá (SDO/SOHO), alebo s certifikovaným celoappertúrnym slnečným filtrom pred objektívom.`,
    contentEn: `Although sunlight cannot emerge directly from the interior, helioseismology (tracking solar acoustic oscillations) and solar neutrino detectors map three zones:
1. Core (0–0.25 R☉, ~15 million K): proton–proton fusion generates gamma photons and ghostly neutrinos that escape straight to Earth in seconds.
2. Radiative zone (0.25–0.70 R☉): dense plasma absorbs and re-emits photons billions of times, delaying photon diffusion by roughly ~100,000 years.
3. Convective zone (0.70–1.0 R☉): cooler, more opaque plasma transports heat upward via giant boiling convection cells.

Solar Safety Reminder: Never observe the Sun without a certified full-aperture solar filter mounted in front of the primary optics.`,
    isSolarSafetyRequired: true,
    terms: [
      {
        termSk: 'Helioseizmológia',
        termEn: 'Helioseismology',
        defSk: 'Výskum vnútorného zloženia, teploty a rotácie Slnka pomocou merania akustických oscilácií (zvukových vĺn) na jeho povrchu.',
        defEn: 'Studying the Sun’s interior temperature, rotation, and composition by tracking surface acoustic waves.',
      },
      {
        termSk: 'Slnečné neutrína',
        termEn: 'Solar Neutrinos',
        defSk: 'Elektricky neutrálne takmer bezhmotnostné častice vznikajúce pri p-p fúzii v jadre Slnka, ktoré hmotou Slnka preletia bez pohltenia.',
        defEn: 'Electrically neutral particles born during core fusion that zip unimpeded out of the Sun at near light speed.',
      },
    ],
    factsSk: [
      'Kým fotón zo slnečného jadra blúdi na povrch približne 100 000 rokov, neutríno zo tej istej fúznej reakcie vyletí zo Slnka za ~2,3 sekundy.',
      'Prechod medzi rovnomerne rotujúcou radiačnou zónou a diferencovane rotujúcou konvektívnou zónou sa nazýva tachoklína – rodisko slnečného magnetického poľa.',
    ],
    factsEn: [
      'While photons take ~100,000 years to diffuse out of the Sun, fusion neutrinos exit in ~2.3 seconds.',
      'The shear boundary layer (tachocline) between radiative and convective zones generates the Sun’s magnetic dynamo.',
    ],
    taskSk: 'V sekcii Obloha dnes – Slnko si pozrite najnovšie snímky slnečného disku z observatórií SDO a zistite časový posun fotónov oproti neutrínam.',
    taskEn: 'View live/reference solar observatory data in Sky Tonight – Sun and review why neutrinos verify real-time solar core fusion.',
    taskTarget: {
      page: 'aktualne-na-oblohe',
      skySection: 'slnko',
      label: { sk: 'Otvoriť sekciu Slnko', en: 'Open Sun Section' },
    },
    summarySk: 'Slnko prenáša energiu z p-p jadra cez pomalú radiačnú zónu a búrlivú konvektívnu vrstvu k fotosfére.',
    summaryEn: 'Solar energy transitions from core p–p fusion through radiative diffusion and convective upwelling to the photosphere.',
    nextSk: 'V lekcii 32 uvidíme horné vyústenie týchto konvekčných prúdov priamo na fotosfére vo forme granulácie.',
    nextEn: 'In Lesson 32, we inspect where those convective plumes break through the photosphere as solar granulation.',
    quiz: [
      {
        qSk: 'Ktoré častice zo slnečného jadra opúšťajú Slnko prakticky okamžite za ~2 sekundy a priamo potvrdzujú prebiehajúcu fúziu?',
        qEn: 'Which core fusion particles escape the Sun within ~2 seconds, providing real-time proof of solar fusion?',
        correctSk: 'Slnečné neutrína',
        correctEn: 'Solar neutrinos',
        wrongSk: ['Gama fotóny', 'Kovové ióny železa', 'Molekuly prachu'],
        wrongEn: ['Gamma photons', 'Heavy iron ions', 'Silicate dust grains'],
        expSk: 'Neutrína interagujú len slabou jadrovou silou, takže hustým vnútrom Slnka preletia bez rozptylu.',
        expEn: 'Neutrinos interact only via the weak nuclear force and pass straight through the Sun almost untouched.',
      },
      {
        qSk: 'Ako sa mení hlavný spôsob prenosu tepla pri prechode z radiačnej zóny do vonkajšej konvektívnej zóny?',
        qEn: 'How does heat transport shift when crossing from the radiative zone into the outer convective zone?',
        correctSk: 'Z pomalej difúzie rozptyľovaných fotónov na výstupné a zostupné prúdenie samotnej plazmy',
        correctEn: 'From photon radiative diffusion to rising and sinking bulk plasma convection currents',
        wrongSk: [
          'Z chemického horenia uhlia na rádioaktívny rozpad',
          'Z vedenia tepla v pevnom železe na zvukové vlny vo vákuu',
          'V konvektívnej zóne sa neprenáša žiadna energia',
        ],
        wrongEn: [
          'From coal burning to nuclear fission',
          'From solid-iron conduction to vacuum sound waves',
          'Zero energy moves inside the convective zone',
        ],
        expSk: 'Chladnejšia plazma vo vonkajších 30 % polomeru pohlcuje fotóny účinnejšie, čo vyvolá vriacu konvekciu.',
        expEn: 'Cooler plasma in the outer 30% becomes opaque, triggering boiling convective plumes.',
      },
      {
        qSk: 'Približne ako dlho trvá svetelnej energii vzniknutej v jadre Slnka prejsť radiačnou zónou na povrch?',
        qEn: 'Roughly how long does photon energy take to work its way through the dense solar interior to the surface?',
        correctSk: 'Okolo desiatok tisíc až 100 000 rokov',
        correctEn: 'Tens of thousands to ~100,000 years',
        wrongSk: ['Presne 8 minút 19 sekúnd', '24 hodín', 'Menej ako 1 mikrosekundu'],
        wrongEn: ['Exactly 8 minutes 19 seconds', '24 hours', 'Under 1 microsecond'],
        expSk: '8 minút 19 sekúnd trvá let už uvoľneného svetla vákuom zo Slnka na Zem; cesta vnútrom Slnka trvá vyše stotisíc rokov.',
        expEn: '8m 19s is the surface-to-Earth flight; escaping the dense radiative interior takes ~100,000 years.',
      },
    ],
  }),

  buildRichLesson({
    id: 32,
    courseId: 4,
    titleSk: 'Slnečná fotosféra a granulácia',
    titleEn: 'The Solar Photosphere and Granulation',
    introSk: 'Fotosféra je tenká ~400 km vrstva, z ktorej uniká optické svetlo Slnka do vesmíru a na ktorej v ďalekohľadoch s certifikovaným filtrom vidíme granuláciu a okrajové stmavnutie.',
    introEn: 'The photosphere is the ~400-km surface layer where sunlight escapes into space, revealing boiling granules and limb darkening under certified solar filters.',
    objectivesSk: [
      'Definovať fotosféru, chromosféru a korónu ako tri hlavné vrstvy slnečnej atmosféry.',
      'Vysvetliť vznik slnečných granúl (bunky ~1 000 km) a okrajového stmavnutia disku.',
      'Rozumieť použitiu filtrov bieleho svetla vs. H-alfa filtrov pri bezpečnom pozorovaní.',
    ],
    objectivesEn: [
      'Distinguish the photosphere, chromosphere, and corona.',
      'Explain ~1,000-km convective granules and solar limb darkening.',
      'Contrast safe white-light full-aperture filters against narrowband H-alpha viewing.',
    ],
    contentSk: `Hoci Slnko nemá pevný povrch, z nášho pohľadu vytvára ostrý okraj nazývaný fotosféra (~5 772 K). Jej hrúbka je len niekoľko stoviek kilometrov: nad ňou je už plazma priehľadná a pod ňou nepriehľadná. Pri vysokom rozlíšení s bezpečným filtrom pripomína povrch kypiacu „ryžovú štruktúru“ – tzv. granuláciu. Každá jasná granula široká ~1 000 km (ako veľký európsky štát) je vrchol stúpajúcej horúcej plazmy, ktorá sa v tmavších chladnejších okrajoch po 8 až 15 minútach opäť prepadáva dnu.

Na okraji slnečného disku si všimneme okrajové stmavnutie (limb darkening): pri pohľade šikmo k okraju hľadíme do vyšších, chladnejších (a preto menej jasných) vrstiev fotosféry než v strede kotúča. Nad fotosférou leží červenkastá chromosféra (viditeľná H-alfa filtrami alebo počas zatmenia) a miliónstupňová koróna. BEZPEČNOSTNÉ UPOZORNENIE: Každý optický zásah smerom k Slnku vyžaduje certifikovaný predný filter ISO 12312-2 / OD 5.0 alebo dedikovaný bezpečný H-alfa ďalekohľad.`,
    contentEn: `Though entirely gaseous, the Sun displays a crisp optical surface called the photosphere (~400 km thick, ~5,772 K). At high resolution through certified filters, it shows boiling granulation: ~1,000-km bright cells of rising hot plasma bordered by darker sinking lanes, turning over every ~8–15 minutes.

Edges appear dimmer and redder (limb darkening) because oblique lines of sight stop higher in cooler upper photospheric gas. Above lie the chromosphere (seen safely via dedicated H-alpha solar scopes) and the million-degree corona. Safety Rule: Never bypass certified full-aperture OD 5.0 filters.`,
    isSolarSafetyRequired: true,
    terms: [
      {
        termSk: 'Slnečná granulácia',
        termEn: 'Solar Granulation',
        defSk: 'Mozaika ~1 000 km širokých konvekčných buniek na fotosfére so životnosťou ~10 minút.',
        defEn: 'Mosaic of ~1,000-km convective plasma cells on the photosphere lasting roughly 10 minutes each.',
      },
      {
        termSk: 'Okrajové stmavnutie (Limb darkening)',
        termEn: 'Limb Darkening',
        defSk: 'Optický jav, pri ktorom je stred slnečného kotúča jasnejší a belší ako jeho okraje v dôsledku klesajúcej teploty s výškou vo fotosfére.',
        defEn: 'Center-to-limb drop in solar surface brightness caused by shallower, cooler viewing angles near the disk edge.',
      },
    ],
    factsSk: [
      'Na celom povrchu Slnka sa v každom okamihu nachádzajú zhruba 4 milióny aktívnych konvekčných granúl.',
      'Paradoxne je vonkajšia koróna Slnka tisíckrát horúcejšia (1–3 milióny K) než fotosféra (~5 772 K); presný mechanizmus ohrevu koróny magnetickými vlnami a nanovzplanutiami sa stále skúma.',
    ],
    factsEn: [
      'Roughly 4 million convective granules cover the visible solar photosphere at any instant.',
      'The outer corona reaches 1–3 million K—far hotter than the 5,772 K photosphere beneath; coronal heating mechanisms remain an active astrophysics puzzle.',
    ],
    taskSk: 'Na aktuálnej snímke z družice SDO v sekcii Obloha dnes – Slnko overte prítomnosť okrajového stmavnutia medzi stredom a okrajom slnečného disku.',
    taskEn: 'Inspect live SDO white-light imagery in Sky Tonight – Sun to observe limb darkening from center to edge.',
    taskTarget: {
      page: 'aktualne-na-oblohe',
      skySection: 'slnko',
      label: { sk: 'Pozrieť snímky fotosféry', en: 'Open Sun Imagery' },
    },
    summarySk: 'Fotosféra odhaľuje dynamické vrcholky konvekcie v granulácii a teplotný profil v okrajovom stmavnutí.',
    summaryEn: 'The photosphere exposes solar convection tops as granules and reveals temperature depth via limb darkening.',
    nextSk: 'V lekcii 33 preskúmame miesta na fotosfére, kde silné magnetické polia konvekciu pribrzdia a vzniknú slnečné škvrny.',
    nextEn: 'In Lesson 33, we examine locations where intense magnetic fields choke granulation to create sunspots.',
    quiz: [
      {
        qSk: 'Čo fyzikálne predstavujú jednotlivé svetlé „zrnká“ slnečnej granulácie na fotosfére?',
        qEn: 'What physical structures form the bright cells of solar granulation on the photosphere?',
        correctSk: 'Vrcholky stúpajúcich prúdov horúcej plazmy z konvektívnej zóny s priemerom ~1 000 km',
        correctEn: 'Tops of rising ~1,000-km plumes of hot plasma from the convective zone below',
        wrongSk: [
          'Krátery vyhĺbené dopadom asteroidov na Slnko',
          'Chladné pevné ľadové kryhy na povrchu',
          'Odrazy oblakov zemskej atmosféry',
        ],
        wrongEn: [
          'Impact craters carved by asteroids',
          'Floating solid icebergs',
          'Reflected terrestrial clouds',
        ],
        expSk: 'Horúca plazma stúpa stredom svetlej granuly, ochladzuje sa a klesá späť v tmavších úzkych kanáloch okolo.',
        expEn: 'Hot rising gas shines brightly at cell centers before cooling and sinking down darker intergranular lanes.',
      },
      {
        qSk: 'Prečo sa okraje slnečného disku javia tmavšie a červenšie než jeho stred (okrajové stmavnutie)?',
        qEn: 'Why does the Sun’s outer limb look dimmer and redder than the center of its disk?',
        correctSk: 'Pri pohľade na okraj nazeráme pod šikmým uhlom do vyšších a chladnejších vrstiev fotosféry',
        correctEn: 'Viewing near the edge probes shallower, cooler upper layers of the photosphere',
        wrongSk: [
          'Okraj Slnka zakrýva tieň planéty Merkúr',
          'V strede Slnka horia iné chemické prvky ako na okraji',
          'Svetlo z okraja je pomalšie než svetlo zo stredu',
        ],
        wrongEn: [
          'Mercury’s shadow always rims the disk',
          'Different elements burn at the edge',
          'Light from the limb travels slower than center light',
        ],
        expSk: 'Optická hĺbka sa vyčerpá v chladnejšom plyne bližšie k povrchu, ktorý podľa Stefanovho-Boltzmannovho zákona vyžaruje slabšie.',
        expEn: 'Line of sight stops in cooler outer gas that radiates less flux according to the Stefan–Boltzmann law.',
      },
      {
        qSk: 'Ktoré tvrdenie o ochrane zraku pri pozorovaní slnečnej granulácie je bezpodmienečne správne?',
        qEn: 'Which solar observing safety rule is non-negotiable when viewing granulation?',
        correctSk: 'Použiť výlučne certifikovaný celoappertúrny filter (OD 5.0 / ISO 12312-2) pevne nasadený pred objektívom',
        correctEn: 'Always mount a certified OD 5.0 / ISO 12312-2 solar filter securely over the front aperture',
        wrongSk: [
          'Krátke pozretie cez hľadáčik bez filtra na pár sekúnd neškodí',
          'Stačí zmenšiť zväčšenie v okulári',
          'Zváračské sklo č. 5 stačí do veľkého ďalekohľadu',
        ],
        wrongEn: [
          'Quickly peeking through an unfiltered finder is safe',
          'Lowering eyepiece magnification prevents eye injury',
          'Shade 5 welding glass suffices inside a telescope focuser',
        ],
        expSk: 'Zrak dokáže poškodiť i zlomok sekundy cez sústredený zväzok slnečných lúčov; filter musí stáť vždy pred optikou.',
        expEn: 'Focused sunlight can cause instant permanent retinal burns; filtration must precede all magnifying optics.',
      },
    ],
  }),

  buildRichLesson({
    id: 33,
    courseId: 4,
    titleSk: 'Slnečné škvrny a magnetický cyklus',
    titleEn: 'Sunspots and the Solar Magnetic Cycle',
    introSk: 'Slnečné škvrny nie sú diery v Slnku, ale magnetické ostrovy chladnejšej plazmy, ktorých počet pravidelne kolíše v 11-ročnom cykle.',
    introEn: 'Sunspots are not holes in the Sun, but intense magnetic islands of cooler plasma waxing and waning in an 11-year cycle.',
    objectivesSk: [
      'Vysvetliť magnetický pôvod tmavej umbry (~4 000 K) a polotieňa penumbry.',
      'Pochopiť 11-ročný cyklus aktivity a 22-ročný Haleov cyklus polarity.',
      'Vysvetliť „motýlikový diagram“ (Spörerov zákon) šírenia škvŕn k rovníku.',
    ],
    objectivesEn: [
      'Explain how concentrated magnetic fields cool sunspot umbra (~4,000 K) and penumbra.',
      'Connect the 11-year sunspot cycle with the 22-year magnetic polarity flip (Hale cycle).',
      'Read the Maunder butterfly diagram showing sunspot migration toward the equator.',
    ],
    contentSk: `Slnečná škvrna vzniká v miestach, kde cez fotosféru prerazia mimoriadne silné zväzky magnetického poľa (0,1 až 0,4 tesla – tisíckrát silnejšie než zemské pole). Magnetický tlak zabrzdí výstup horúcej konvektívnej plazmy z hĺbky, takže stred škvrny (umbra) sa ochladí z 5 772 K na približne 3 700–4 200 K. Preto v kontraste s okolím pôsobí takmer čierno – v skutočnosti by však osamotená svietila jasnejšie než oblúková lampa. Okolo tmavej umbry sa vytvára vláknitá šedá penumbra.

Počet škvŕn (Wolfovo relatívne číslo) kolíše približne každých 11 rokov medzi slnečným minimom a maximom (aktuálne prebieha 25. slnečný cyklus s vrcholom okolo rokov 2024–2026). Každých 11 rokov si pritom magnetické póly Slnka vymenia polaritu, takže kompletný magnetický cyklus (Haleov cyklus) trvá 22 rokov. Bezpečnosť: Škvrny pozorujte výhradne nepriamou projekciou na biele tienidlo alebo s predným certifikovaným filtrom OD 5.0.`,
    contentEn: `Sunspots mark intense magnetic flux tubes (0.1–0.4 tesla—thousands of times Earth’s field) piercing the photosphere. Magnetic pressure suppresses convective heat upwelling, cooling the central umbra to ~3,700–4,200 K beneath a filamentary penumbra. Though glowing brightly on their own, sunspots look dark against the 5,772 K background.

Sunspot counts follow an ~11-year solar cycle (Solar Cycle 25 peaking around 2024–2026), while global dipole magnetic polarity flips each peak, making the full magnetic Hale cycle 22 years long. Safety: Observe sunspots strictly through certified OD 5.0 front filters or safe white-screen projection.`,
    isSolarSafetyRequired: true,
    terms: [
      {
        termSk: 'Umbra a penumbra',
        termEn: 'Umbra and Penumbra',
        defSk: 'Najtmavší, najchladnejší stred slnečnej škvrny (~4 000 K) obklopený vláknitým polotieňom penumbry (~5 000 K).',
        defEn: 'Coolest, darkest magnetic core of a sunspot (~4,000 K) ringed by a brighter filamentary penumbra (~5,000 K).',
      },
      {
        termSk: 'Haleov cyklus (22 rokov)',
        termEn: '22-Year Hale Cycle',
        defSk: 'Kompletný magnetický cyklus Slnka zahŕňajúci dve 11-ročné maximá škvŕn až po návrat do pôvodnej magnetickej polarity.',
        defEn: 'Complete solar magnetic cycle spanning two 11-year sunspot cycles until polarities return to their starting state.',
      },
    ],
    factsSk: [
      'V rokoch 1645 – 1715 nastalo tzv. Maunderovo minimum, keď na Slnku na celé desaťročia takmer zmizli slnečné škvrny.',
      'Veľké skupiny slnečných škvŕn často presahujú priemer celej planéty Zem (12 742 km) a vidno ich aj bez zväčšenia cez bezpečné zatmenie/okuliare ISO 12312-2.',
    ],
    factsEn: [
      'From 1645 to 1715 (the Maunder Minimum), sunspots nearly vanished for decades.',
      'Large sunspot groups routinely span wider than Earth and are sometimes discernible naked-eye through certified ISO 12312-2 eclipse viewers.',
    ],
    taskSk: 'Skontrolujte aktuálne skupiny slnečných škvŕn v sekcii Obloha dnes – Slnko a porovnajte číslo prebiehajúceho 25. cyklu s dlhodobou aktivitou.',
    taskEn: 'Check active sunspot groups in Sky Tonight – Sun and track current Solar Cycle 25 activity.',
    taskTarget: {
      page: 'aktualne-na-oblohe',
      skySection: 'slnko',
      label: { sk: 'Pozrieť slnečné škvrny dnes', en: 'Check Sunspots Today' },
    },
    summarySk: 'Slnečné škvrny sú magneticky ochladené oblasti fotosféry sledujúce 11-ročný početný a 22-ročný polaritný cyklus.',
    summaryEn: 'Sunspots are magnetically cooled photospheric islands tracking an 11-year count cycle and 22-year magnetic cycle.',
    nextSk: 'V lekcii 34 uvidíme, čo sa stane, keď sa tieto siločiary v okolí škvŕn prekrížia a uvoľnia energiu v slnečných erupciách.',
    nextEn: 'In Lesson 34, we study what happens when tangled magnetic lines above sunspots snap to trigger solar flares.',
    quiz: [
      {
        qSk: 'Prečo vyzerajú slnečné škvrny na fotosfére Slnka tmavo?',
        qEn: 'Why do sunspots appear dark on the solar photosphere?',
        correctSk: 'Silné magnetické pole brzdí výstup horúceho plynu, preto je umbra asi o 1 500 až 2 000 K chladnejšia než okolie',
        correctEn: 'Concentrated magnetic fields inhibit convective heat flow, cooling the umbra ~1,500–2,000 K below surrounding gas',
        wrongSk: [
          'Sú to priezory do tmavého prázdneho priestoru bez plynu',
          'Tvoria ich tiene planét Venuše a Merkúra',
          'Majú teplotu len 0 °C a tvorí ich vodný ľad',
        ],
        wrongEn: [
          'They are empty tunnels straight through the solar core',
          'Shadows cast by Mercury and Venus',
          'Ice islands frozen at 0 °C',
        ],
        expSk: 'Teplota okolo 4 000 K svieti menej než okolie o teplote 5 772 K, takže ľudské oko a snímače škvrnu vnímajú ako tmavú.',
        expEn: 'At ~4,000 K, sunspots radiate far less intensity per area than 5,772 K photosphere, creating high contrast.',
      },
      {
        qSk: 'Aká je približná perióda opakovania maxím počtu slnečných škvŕn (Schwabeho cyklus)?',
        qEn: 'What is the approximate period between successive sunspot maxima (the Schwabe cycle)?',
        correctSk: 'Približne 11 rokov',
        correctEn: 'Approximately 11 years',
        wrongSk: ['Presne 27 dní', 'Okolo 365 dní', '1 000 rokov'],
        wrongEn: ['Exactly 27 days', 'About 365 days', '1,000 years'],
        expSk: 'Počet škvŕn pulzuje v priemernom ~11-ročnom rytme (rozsah ~9–14 rokov), kým magnetická polarita sa vráti po ~22 rokoch.',
        expEn: 'Sunspot numbers peak roughly every 11 years, while magnetic polarity flips require two cycles (22 years) to repeat.',
      },
      {
        qSk: 'Ktorú bezpečnú metódu môžeme okrem predného filtra OD 5.0 použiť pri sledovaní väčších škvŕn s jednoduchým refraktorom?',
        qEn: 'Besides a certified front OD 5.0 filter, what secondary safe technique works with simple refractors?',
        correctSk: 'Nepriamu projekciu obrazu Slnka cez ďalekohľad na biele papierové tienidlo bez pohľadu do okulára',
        correctEn: 'Indirect optical projection onto a white screen without anyone looking into the eyepiece',
        wrongSk: [
          'Priamy pohľad do okulára cez zrkadlovku bez akéhokoľvek filtra',
          'Zakrytie polovice objektívu rukou a priamy pohľad druhým okom',
          'Pozorovanie cez farebný mesačný filter v okulári',
        ],
        wrongEn: [
          'Peeking straight through an unfiltered DSLR viewfinder',
          'Covering half the lens with your hand',
          'Using an internal green moon eyepiece filter',
        ],
        expSk: 'Projekcia na tienidlo mimo optickej osi neohrozuje zrak (pozor len na zahrievanie lepených plastových okulárov a zakrytý hľadáčik).',
        expEn: 'Projection onto a shaded card keeps eyes away from the beam, though plastic eyepieces and finderscopes still need care.',
      },
    ],
  }),

  buildRichLesson({
    id: 34,
    courseId: 4,
    titleSk: 'Slnečné erupcie a ich klasifikácia',
    titleEn: 'Solar Flares and Their X-Ray Classification',
    introSk: 'Keď sa zamotané magnetické siločiary nad aktívnymi oblasťami skratujú magnetickou rekonexiou, uvoľní sa v priebehu minút obrovský záblesk žiarenia.',
    introEn: 'When twisted magnetic loops above sunspot groups snap via magnetic reconnection, intense bursts of radiation erupt across the spectrum in minutes.',
    objectivesSk: [
      'Vysvetliť fyzikálny mechanizmus magnetickej rekonexie pri vzniku erupcie.',
      'Prečítať logaritmickú klasifikáciu erupcií tried A, B, C, M a X podľa satelitov GOES.',
      'Poznať okamžitý vplyv röntgenového žiarenia na zemskú ionosféru a krátkovlnné rádio.',
    ],
    objectivesEn: [
      'Explain magnetic reconnection as the energy trigger behind solar flares.',
      'Read the logarithmic GOES flare scale: A, B, C, M, and X classes.',
      'Describe immediate ionospheric radio blackouts triggered 8 minutes after X-class flares.',
    ],
    contentSk: `Diferenciálna rotácia Slnka (rovník rotuje za ~25 dní, póly za ~35 dní) postupne stáča a napína magnetické siločiary ako gumičky. Nad zložitými skupinami škvŕn sa nakopí obrovská magnetická energia, ktorá sa náhle uvoľní procesom magnetickej rekonexie – siločiary sa prepájajú do pokojnejšej konfigurácie a uvoľnia energiu ekvivalentnú miliónom vodíkových bômb.

Slnečná erupcia (flare) je prudký záblesk elektromagnetického žiarenia (najmä röntgenového a extrémneho UV). Satelity GOES ich merajú v pásme mäkkého röntgenového žiarenia v logaritmických triedach A, B, C, M a X – každé vyššie písmeno znamená 10-násobne silnejší špičkový tok energie (napr. M1 je 10× silnejšia než C1 a X1 je 10× silnejšia než M1). Pretože ide o elektromagnetické fotóny, dorazia k Zemi za 8 minút 19 sekúnd a dokážu okamžite ionizovať spodnú ionosféru (výpadky vysokofrekvenčného rádia na dennej pologuli). Bezpečnosť: Erupcie v H-alfa pozorujte výhradne cez špecializované solárne ďalekohľady.`,
    contentEn: `Differential solar rotation (~25 days at equator vs. ~35 near poles) twists magnetic flux loops into unstable tangles. Sudden magnetic reconnection snaps lines into simpler loops, blasting electromagnetic energy from radio waves to X-rays.

NOAA GOES satellites classify flares by peak X-ray flux into logarithmic tiers A, B, C, M, and X—each letter marks a 10× jump in intensity (X1 = 10× M1 = 100× C1). Arriving in just 8 minutes 19 seconds, intense X-class photons over-ionize Earth’s sunlit D-layer ionosphere, triggering immediate HF radio blackouts. Safety Note: Inspect flares via SDO space feeds or dedicated certified solar filters.`,
    isSolarSafetyRequired: true,
    terms: [
      {
        termSk: 'Magnetická rekonexia',
        termEn: 'Magnetic Reconnection',
        defSk: 'Náhle preusporiadanie protichodných magnetických siločiar v plazme sprevádzané okamžitou premenou magnetickej energie na teplo a urýchlené častice.',
        defEn: 'Rapid reconfiguration of oppositely directed magnetic field lines in plasma, converting magnetic tension into heat and particle acceleration.',
      },
      {
        termSk: 'Triedy erupcií (C, M, X)',
        termEn: 'GOES Flare Scale (C, M, X)',
        defSk: 'Logaritmická stupnica röntgenovej intenzity slnečných erupcií; trieda X je 10-krát silnejšia než M a 100-krát silnejšia než C.',
        defEn: 'Logarithmic X-ray flux classification where X-class flares exceed M-class 10-fold and C-class 100-fold.',
      },
    ],
    factsSk: [
      'Najsilnejšia prístrojovo zmeraná erupcia modernej éry z novembra 2003 presiahla rozsah senzorov GOES a bola odhadnutá približne na triedu X28 až X45.',
      'Erupcia triedy M5 je presne 50-krát silnejšia než erupcia triedy C1.',
    ],
    factsEn: [
      'The November 2003 extreme solar flare saturated GOES detectors and was estimated around X28–X45.',
      'An M5 flare delivers 50 times the peak X-ray flux of a C1 flare.',
    ],
    taskSk: 'V sekcii Obloha dnes – Slnko skontrolujte aktuálnu GOES röntgenovú krivku za posledných 24 hodín a vyhľadajte prípadné erupcie triedy C, M alebo X.',
    taskEn: 'Check the recent solar activity readout in Sky Tonight – Sun to note whether C-, M-, or X-class flares occurred recently.',
    taskTarget: {
      page: 'aktualne-na-oblohe',
      skySection: 'slnko',
      label: { sk: 'Pozrieť röntgenovú aktivitu Slnka', en: 'Check Solar Flare Activity' },
    },
    summarySk: 'Slnečné erupcie tried C, M a X vznikajú magnetickou rekonexiou a zasahujú ionosféru Zeme rýchlosťou svetla za 8 minút.',
    summaryEn: 'Magnetic reconnection drives C, M, and X flares whose X-rays strike Earth’s ionosphere at light speed in 8 minutes.',
    nextSk: 'V lekcii 35 oddelíme svetelný záblesk erupcie od pomalšieho, ale hmotného mraku plazmy – koronálneho výronu hmoty (CME).',
    nextEn: 'Next, Lesson 35 distinguishes electromagnetic flares from massive plasma clouds—coronal mass ejections (CMEs).',
    quiz: [
      {
        qSk: 'O koľkokrát je na röntgenovej stupnici GOES silnejšia slnečná erupcia triedy X1 v porovnaní s triedou C1?',
        qEn: 'How many times more intense in peak X-ray flux is an X1 flare compared to a C1 flare?',
        correctSk: '100-krát silnejšia (pretože stupnica je dekadicky logaritmická: C → M → X)',
        correctEn: '100 times stronger (logarithmic decades: C → M → X)',
        wrongSk: ['2-krát silnejšia', '10-krát silnejšia', 'Presne rovnaká intenzita'],
        wrongEn: ['2 times stronger', '10 times stronger', 'Identical peak flux'],
        expSk: 'Každý krok (A → B → C → M → X) zvyšuje tok žiarenia desaťnásobne; medzi C a X sú dva kroky, teda 10 × 10 = 100.',
        expEn: 'Each letter scales by 10×; moving two letters from C to X multiplies flux by 100×.',
      },
      {
        qSk: 'Za aký čas zasiahne röntgenové žiarenie silnej erupcie hornú atmosféru Zeme?',
        qEn: 'How quickly do X-rays from a strong solar flare strike Earth’s upper atmosphere?',
        correctSk: 'Približne za 8 minút a 19 sekúnd (rýchlosťou svetla)',
        correctEn: 'In about 8 minutes 19 seconds (traveling at the speed of light)',
        wrongSk: ['Až po 2 až 4 dňoch', 'Za 300 rokov', 'Nikdy nepreletí vákuom'],
        wrongEn: ['After 2 to 4 days', 'After 300 years', 'X-rays cannot traverse vacuum'],
        expSk: 'Na rozdiel od mrakov plazmy (CME), fotóny erupcie cestujú rýchlosťou c.',
        expEn: 'Unlike slower plasma CMEs, flare photons race across 1 AU at the speed of light.',
      },
      {
        qSk: 'Aký fyzikálny jav spúšťa uvoľnenie obrovskej energie pri vzniku slnečnej erupcie?',
        qEn: 'What magnetic process rapidly releases stored energy during a solar flare?',
        correctSk: 'Magnetická rekonexia skrížených magnetických siločiar nad aktívnou oblasťou',
        correctEn: 'Magnetic reconnection of stressed magnetic field lines above active regions',
        wrongSk: [
          'Zrážka planéty Merkúr s fotosférou',
          'Okamžité zmrznutie slnečného jadra',
          'Dopad oceánskych prílivových vĺn na korónu',
        ],
        wrongEn: [
          'Mercury grazing the photosphere',
          'Sudden freezing of the solar core',
          'Ocean tidal feedback hitting the corona',
        ],
        expSk: 'Diferenciálna rotácia natiahne magnetické slučky až k bodu zlomu, kde sa rekonexiou energia uvoľní do žiarenia a častíc.',
        expEn: 'Differential spin twists magnetic loops until reconnection converts stored magnetic energy into radiation.',
      },
    ],
  }),

  buildRichLesson({
    id: 35,
    courseId: 4,
    titleSk: 'Koronálne výrony hmoty (CME)',
    titleEn: 'Coronal Mass Ejections (CMEs)',
    introSk: 'Koronálny výron hmoty je gigantický oblak zmagnetizovanej plazmy vyvrhnutý zo slnečnej koróny do medziplanetárneho priestoru rýchlosťou až tisíce kilometrov za sekundu.',
    introEn: 'A Coronal Mass Ejection (CME) is a massive bubble of magnetized plasma hurled from the solar corona into space at hundreds to thousands of km/s.',
    objectivesSk: [
      'Odlíšiť CME (mrak hmoty a magnetického poľa) od slnečnej erupcie (záblesk svetla).',
      'Poznať typickú dobu letu CME k Zemi (1 až 4 dni) a význam „Halo CME“.',
      'Vysvetliť kľúčovú úlohu južnej orientácie magnetického poľa Bz pri vzniku geomagnetickej búrky.',
    ],
    objectivesEn: [
      'Contrast a plasma-rich CME from an electromagnetic solar flare.',
      'Understand CME transit times (1–4 days) and the geometry of Halo CMEs.',
      'Explain why southward magnetic orientation (negative Bz) drives strong geomagnetic storms.',
    ],
    contentSk: `Mnohí si pletú slnečnú erupciu s koronálnym výronom hmoty (CME). Erupcia je záblesk žiarenia letiaci 8 minút. CME je naproti tomu vyvrhnutie miliárd ton skutočných nabitých častíc (najmä protónov a elektrónov) zabalených v silnom magnetickom poli. Hoci rýchle CME vyštartujú tempom 1 000 až 3 000 km/s, na prekonanie 150 miliónov km k Zemi potrebujú 15 hodín až 4 dni – čo poskytuje predpovedným centrám čas na varovanie.

Keď koronagrafy (napr. LASCO na družici SOHO) zachytia „Halo CME“, výron sa rozširuje okolo celého obvodu zakrytého Slnka – mieri teda buď presne k Zemi, alebo presne od nej. Skutočnú silu zásahu rozhoduje orientácia medziplanetárneho magnetického poľa v oblaku (zložka Bz): ak smeruje na juh (záporné Bz), ľahko sa spojí s poľom Zeme (smerujúcim na sever) a vpustí obrovské prúdy energie do magnetosféry. Bezpečnosť: Korónu a CME pozorujú výlučne špecializované koronagrafy mimo očí pozorovateľa.`,
    contentEn: `While flares are bursts of photons arriving in 8 minutes, a CME ejects billions of tons of magnetized plasma into interplanetary space. Even fast CMEs traveling 1,000–3,000 km/s take ~15 hours to 4 days to cross 1 AU, giving space-weather forecasters advance warning.

When coronagraphs like SOHO/LASCO record a “Halo CME” ringing the entire occulting disk, the cloud is heading either directly toward or directly away from Earth. Storm severity hinges on the cloud’s magnetic orientation (Bz): a southward Bz reconnects smoothly with Earth’s northward field, unleashing powerful geomagnetic storms. Safety: Always use space-based coronagraph data or certified full-aperture solar filters.`,
    isSolarSafetyRequired: true,
    terms: [
      {
        termSk: 'Koronálny výron hmoty (CME)',
        termEn: 'Coronal Mass Ejection (CME)',
        defSk: 'Rozsiahle vyvrhnutie miliárd ton magnetizovanej slnečnej plazmy z koróny do medziplanetárneho priestoru.',
        defEn: 'Massive expulsion of billions of tons of magnetized plasma from the solar corona into interplanetary space.',
      },
      {
        termSk: 'Južná orientácia Bz',
        termEn: 'Southward Bz Orientation',
        defSk: 'Smerovanie magnetického poľa v prichádzajúcom CME na juh (opačne voči pozemskému poľu), ktoré spúšťa silnú geomagnetickú búrku.',
        defEn: 'Southward-pointing magnetic field inside an arriving CME, enabling efficient magnetic reconnection with Earth’s magnetosphere.',
      },
    ],
    factsSk: [
      'V máji 2024 séria niekoľkých zjednotených Halo CME vyvolala najsilnejšiu geomagnetickú búrku triedy G5 za vyše 20 rokov – polárnu žiaru bolo zreteľne vidieť aj z celého Slovenska.',
      'Prístroj LASCO na sonde SOHO používa kovový krycí terčík (koronagraf), ktorý vytvára umelé zatmenie na odhalenie riedkych oblakov CME.',
    ],
    factsEn: [
      'In May 2024, successive merging Halo CMEs triggered the strongest G5 geomagnetic storm in over 20 years, painting vivid auroras across Slovakia.',
      'SOHO’s LASCO coronagraph uses an occulting disk to block the bright photosphere and trace faint CME clouds.',
    ],
    taskSk: 'Pozrite si sekciu Obloha dnes – Slnko alebo predpoveď Kp indexu a sledujte rozdiel medzi röntgenovou erupciou a príchodom mraku CME.',
    taskEn: 'Check Solar & Kp activity under Sky Tonight – Sun to distinguish instant flare arrival from multi-day CME transit.',
    taskTarget: {
      page: 'aktualne-na-oblohe',
      skySection: 'slnko',
      label: { sk: 'Otvoriť Vesmírne počasie', en: 'Open Space Weather' },
    },
    summarySk: 'CME sú hmotné oblaky plazmy letiace 1–4 dni; v spojení so záporným Bz spúšťajú silné geomagnetické búrky.',
    summaryEn: 'CMEs are massive plasma clouds taking 1–4 days to arrive, triggering intense geomagnetic storms when Bz points southward.',
    nextSk: 'V lekcii 36 preskúmame nepretržitý prúd častíc vanúci zo Slnka každý deň – slnečný vietor a obrovskú bublinu heliosféry.',
    nextEn: 'Next, Lesson 36 tracks the continuous outflow surrounding all planets—the solar wind and heliosphere.',
    quiz: [
      {
        qSk: 'Aký je zásadný rozdiel medzi slnečnou erupciou (flare) a koronálnym výronom hmoty (CME)?',
        qEn: 'What is the fundamental physical difference between a solar flare and a CME?',
        correctSk: 'Erupcia je záblesk žiarenia (letí ~8 min), kým CME je oblak hmotnej plazmy s magnetickým poľom (letí 1–4 dni)',
        correctEn: 'A flare is a flash of electromagnetic radiation (~8 min transit), whereas a CME is an ejected cloud of magnetized plasma (1–4 days)',
        wrongSk: [
          'Erupcie nastávajú len v noci, CME len cez deň',
          'CME dorazí na Zem skôr než rýchlosť svetla',
          'Medzi týmito dvoma javmi nie je žiaden rozdiel',
        ],
        wrongEn: [
          'Flares occur at night while CMEs happen at noon',
          'CMEs arrive faster than light',
          'They are identical names for sunspots',
        ],
        expSk: 'Erupcia je fotónová vlna; CME je hmotná plazma z koróny schopná výrazne stlačiť magnetosféru Zeme.',
        expEn: 'Flares carry photons at light speed; CMEs carry billions of tons of slower moving plasma.',
      },
      {
        qSk: 'Prečo príchod CME s južnou orientáciou magnetického poľa (záporné Bz) vyvoláva najsilnejšie geomagnetické búrky?',
        qEn: 'Why does a southward magnetic orientation (negative Bz) inside an arriving CME trigger intense storms?',
        correctSk: 'Je opačná k severnému smeru zemského magnetického poľa, čo umožňuje ľahkú rekonexiu a vtok energie do magnetosféry',
        correctEn: 'It opposes Earth’s northward field, unlocking efficient magnetic reconnection and energy entry',
        wrongSk: [
          'Pretože na južnom póle nie je žiadna atmosféra',
          'Pretože záporné Bz okamžite zastaví rotáciu Zeme',
          'Pretože zvyšuje teplotu Slnka o milión kelvinov',
        ],
        wrongEn: [
          'Because Earth lacks southern atmosphere',
          'Because negative Bz freezes Earth’s rotation',
          'Because it heats Earth’s core directly',
        ],
        expSk: 'Opačne orientované siločiary sa rozpoja a prepoja (Dungeyho cyklus), čím otvárajú bránu do pozemskej magnetosféry.',
        expEn: 'Antiparallel magnetic fields reconnect cleanly, pumping solar wind plasma into Earth’s magnetotail.',
      },
      {
        qSk: 'Čo v praxi pre pozorovateľa znamená pojem „Halo CME“ v snímke koronagrafu?',
        qEn: 'What does a “Halo CME” seen in space coronagraphs signify geometrically?',
        correctSk: 'Vyvrhnutý mrak sa rozprestiera okolo celého disku, čo znamená, že letí buď priamo k Zemi, alebo presne od nej',
        correctEn: 'The expanding cloud circles the occulting disk, indicating motion directly toward or directly away from Earth',
        wrongSk: [
          'Okolo Mesiaca sa vytvoril ľadový prstenec z rosy',
          'Slnečné škvrny úplne zhasli na 50 rokov',
          'Výron smeruje výlučne kolmo nahor mimo všetky planéty',
        ],
        wrongEn: [
          'Ice crystals formed a halo around the Moon',
          'All sunspots extinguished for 50 years',
          'The eruption exited purely perpendicular to the ecliptic',
        ],
        expSk: 'Kombináciou koronagrafu s čelnou kamerou (napr. SDO EUV) určíme, či k erupcii došlo na privrátenej alebo odvrátenej strane Slnka.',
        expEn: 'Cross-checking solar disk EUV imagery confirms whether a halo CME erupted on the Earth-facing side.',
      },
    ],
  }),

  buildRichLesson({
    id: 36,
    courseId: 4,
    titleSk: 'Slnečný vietor a heliosféra',
    titleEn: 'Solar Wind and the Heliosphere',
    introSk: 'Aj počas pokojných dní bez erupcií vyfukuje horúca slnečná koróna nepretržitý nadzvukový prúd častíc, ktorý vyfukuje ochrannú bublinu heliosféry ďaleko za dráhu Pluta.',
    introEn: 'Even on quiet days, the scorching corona drives a supersonic solar wind that inflates the protective heliosphere far beyond Pluto.',
    objectivesSk: [
      'Pochopiť vznik pomalého (~400 km/s) a rýchleho (~750 km/s) slnečného vetra z koronálnych dier.',
      'Opísať hranice heliosféry (terminačná vlna, heliopauza) a merania sond Voyager 1 a 2.',
      'Vysvetliť ochranný vplyv heliosféry proti galaktickému kozmickému žiareniu.',
    ],
    objectivesEn: [
      'Distinguish slow (~400 km/s) solar wind from fast streams (~750 km/s) out of coronal holes.',
      'Define the termination shock and heliopause traversed by Voyager 1 and 2.',
      'Explain how the heliosphere shields planets from galactic cosmic rays.',
    ],
    contentSk: `Koróna Slnka je taká horúca (1–3 milióny K), že ani obrovská gravitácia Slnka ju nedokáže celú udržať. Najvyššie vrstvy preto nepretržite expandujú do priestoru ako nadzvukový slnečný vietor (Eugene Parker, 1958). Poznáme dve zložky: pomalý vietor (~350–450 km/s) z rovníkových oblastí a rýchly prúd (~700–800 km/s) prýštiaci z tzv. koronálnych dier (otvorených magnetických oblastí koróny).

Tento tok vytvára okolo celej Slnečnej sústavy obrovskú magnetickú bublinu – heliosféru. Vo vzdialenosti ~85–95 AU slnečný vietor náhle spomalí pod rýchlosť zvuku (terminačná rázová vlna) a okolo ~120 AU na heliopauze sa vyrovná s tlakom medzihviezdneho plynu Mliečnej cesty. Heliosféra tak pohlcuje až ~70 % vysokoenergetického galaktického kozmického žiarenia. Bezpečnosť: Samotnú korónu s koronálnymi dierami sledujte výhradne zo snímok sond (SDO/Parker Solar Probe), nie okom cez optiku bez úplnej ochrany.`,
    contentEn: `The million-degree solar corona escapes solar gravity as Eugene Parker’s supersonic solar wind—splitting into slow equatorial streams (~400 km/s) and fast streams (~750 km/s) pouring from dark, open-field coronal holes.

This outflow inflates a giant protective bubble called the heliosphere. Around ~85–95 AU, the wind slows abruptly at the termination shock, and near ~120 AU at the heliopause it meets interstellar plasma—shielding the Solar System from ~70% of galactic cosmic rays. Safety Reminder: Coronal features are observed through spacecraft EUV monitors, never direct optical viewing without certified solar gear.`,
    isSolarSafetyRequired: true,
    terms: [
      {
        termSk: 'Koronálna diera',
        termEn: 'Coronal Hole',
        defSk: 'Chladnejšia, redšia oblasť slnečnej koróny s otvorenými magnetickými siločiarami, kadiaľ uniká rýchly slnečný vietor (~750 km/s).',
        defEn: 'Darker, cooler region of open magnetic field lines in the solar corona acting as a high-speed solar wind nozzle.',
      },
      {
        termSk: 'Heliopauza',
        termEn: 'Heliopause',
        defSk: 'Vonkajšia hranica heliosféry (~120 AU), kde tlak slnečného vetra ustupuje medzihviezdnemu prostrediu Mliečnej cesty.',
        defEn: 'Outer boundary of the heliosphere (~120 AU) where solar wind pressure balances the local interstellar medium.',
      },
    ],
    factsSk: [
      'Sonda NASA Parker Solar Probe preletela ako vôbec prvý ľudský výtvor priamo cez slnečnú korónu pod Alfvénovu kritickú hladinu.',
      'Sondy Voyager 1 (2012) a Voyager 2 (2018) prekročili heliopauzu vo vzdialenosti zhruba 121 a 119 AU a vstúpili do medzihviezdneho priestoru.',
    ],
    factsEn: [
      'NASA’s Parker Solar Probe became the first spacecraft to physically dip inside the Sun’s corona across the Alfvén surface.',
      'Voyager 1 (2012) and Voyager 2 (2018) crossed the heliopause near ~120 AU to sample interstellar space directly.',
    ],
    taskSk: 'V Encyklopédii – Slnečná sústava alebo Kozmonautika vyhľadajte misie Voyager 1 a Parker Solar Probe a porovnajte ich extrémne vzdialenosti od Slnka.',
    taskEn: 'Look up Voyager 1 and Parker Solar Probe in the Encyclopedia to compare their opposite extremes—outer heliopause vs. inner corona.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'kozmonautika',
      label: { sk: 'Otvoriť sekciu Kozmonautika', en: 'Open Astronautics' },
    },
    summarySk: 'Slnečný vietor vyfukuje heliosféru s hranicou heliopauzy na ~120 AU, ktorá chráni planéty pred medzihviezdnym žiarením.',
    summaryEn: 'Solar wind carves the heliosphere out to the ~120 AU heliopause, shielding planets from galactic cosmic rays.',
    nextSk: 'V lekcii 37 spojíme rotáciu Slnka s cyklom dynamo mechanizmu, ktorý tieto magnetické javy poháňa.',
    nextEn: 'Next, Lesson 37 dives into the solar dynamo and 11-year magnetic field generation.',
    quiz: [
      {
        qSk: 'Odkiaľ prýšti tzv. rýchly slnečný vietor (~700–800 km/s), ktorý aj bez CME dokáže vyvolať menšie geomagnetické búrky?',
        qEn: 'From which solar structures do high-speed solar wind streams (~700–800 km/s) escape?',
        correctSk: 'Z koronálnych dier – oblastí koróny s otvorenými siločiarami do priestoru',
        correctEn: 'From coronal holes where open magnetic field lines funnel plasma outward',
        wrongSk: [
          'Výlučne z mesačných kráterov',
          'Z tmavých stredov planét Urán a Neptún',
          'Z chladného stredu Zemského jadra',
        ],
        wrongEn: [
          'Exclusively from lunar crater floors',
          'From Uranus and Neptune’s cloud decks',
          'From Earth’s solid iron core',
        ],
        expSk: 'V koronálnych dierach nie je plazma uväznená uzavretými slučkami, takže môže voľne akcelerovať pozdĺž otvorených siločiar.',
        expEn: 'Open magnetic geometry inside coronal holes lets plasma stream unimpeded into interplanetary space.',
      },
      {
        qSk: 'Čo presne označuje pojem „heliopauza“?',
        qEn: 'What physical boundary does the term “heliopause” define?',
        correctSk: 'Hranicu vo vzdialenosti ~120 AU, kde sa tlak slnečného vetra zastaví v súboji s medzihviezdnym prostredím',
        correctEn: 'The boundary around ~120 AU where solar wind pressure is balanced and halted by interstellar plasma',
        wrongSk: [
          'Chladný stred slnečnej škvrny',
          'Obežnú dráhu planéty Venuša',
          'Čas, keď Slnko v noci zhasne',
        ],
        wrongEn: [
          'Cool core of a sunspot',
          'Orbit of the planet Venus',
          'Midnight pause in solar fusion',
        ],
        expSk: 'Za heliopauzou merajú sondy Voyager 1 a 2 už hustejšiu a chladnejšiu plazmu medzihviezdneho priestoru.',
        expEn: 'Beyond the heliopause, Voyagers measure colder, denser interstellar plasma instead of solar wind.',
      },
      {
        qSk: 'Akú ochrannú úlohu plní bublina heliosféry pre vnútorné planéty vrátane Zeme?',
        qEn: 'What protective shield does the heliosphere provide for planets like Earth?',
        correctSk: 'Odkláňa veľkú časť vysokoenergetického galaktického kozmického žiarenia prichádzajúceho z hlbokého vesmíru',
        correctEn: 'It deflects a large fraction of energetic galactic cosmic rays arriving from outside the Solar System',
        wrongSk: [
          'Zastavuje príchod viditeľného slnečného svetla na Zem',
          'Chráni Mars pred pádom meteoritov menších ako 10 km',
          'Vytvára ozónovú vrstvu nad Arktídou',
        ],
        wrongEn: [
          'Blocks visible sunlight from reaching Earth',
          'Prevents meteoroids from striking Mars',
          'Produces atmospheric ozone directly',
        ],
        expSk: 'Zmagnetizovaný slnečný vietor rozptyľuje vysokoenergetické nabité častice z vybuchnutých supernov v galaxii.',
        expEn: 'Heliospheric magnetic fields deflect substantial incoming galactic cosmic-ray flux.',
      },
    ],
  }),

  buildRichLesson({
    id: 37,
    courseId: 4,
    titleSk: 'Magnetické pole Slnka a Schwabeho cyklus',
    titleEn: 'Solar Magnetic Dynamo and Schwabe Cycle',
    introSk: 'Prečo má Slnko pravidelný rytmus aktivity? Za všetkým stojí slnečné dynamo meniace poloidálne pole na toroidálne cez diferenciálnu rotáciu.',
    introEn: 'What drives the Sun’s steady activity rhythm? A deep magnetic dynamo winds poloidal field lines into toroidal belts via differential spin.',
    objectivesSk: [
      'Pochopiť diferenciálnu rotáciu tekutého Slnka medzi rovníkom a pólmi.',
      'Vysvetliť omega-efekt a alfa-efekt slnečného dynama.',
      'Rozumieť prepólovaniu slnečného magnetického poľa na vrchole každého cyklu.',
    ],
    objectivesEn: [
      'Explain differential rotation between the solar equator and poles.',
      'Outline the omega-effect and alpha-effect inside the solar dynamo.',
      'Understand polar field reversal near each solar maximum.',
    ],
    contentSk: `Zem rotuje ako pevné teleso, no Slnko ako plazmová guľa vykazuje výraznú diferenciálnu rotáciu: rovníková oblasť obehne za ~25,4 dňa, kým oblasti pri póloch potrebujú až ~34–35 dní. Ak na začiatku cyklu (v minime) vedú magnetické siločiary jednoducho od severného pólu k južnému (poloidálne pole), rýchlejší rovník ich postupne natiahne do tesne obtočených rovnobežkových pásov (omega-efekt / toroidálne pole).

Keď toto husté zmagnetizované klbko vzpláva smerom k povrchu a vplyvom rotácie sa pretočí (alfa-efekt), vznikajú bipolárne skupiny škvŕn naklonené podľa Joyovho zákona. Napokon sa po 11 rokoch (Schwabeho cyklus) polarity na póloch znegujú a obrátia – severný magnetický pól sa stane južným. Predpovedanie presnej amplitúdy budúcich cyklov zostáva jedným z najťažších problémov slnečnej fyziky. Bezpečnosť: Štúdium magnetogramov prebieha cez online družicové magnetogramy SDO HMI alebo certifikované solárne observatóriá.`,
    contentEn: `Unlike solid Earth, the plasma Sun rotates differentially: ~25.4 days at the equator vs. ~34–35 days near the poles. Starting from a clean north–south poloidal dipole at solar minimum, faster equatorial spin wraps magnetic lines horizontally around the Sun (the omega-effect) into toroidal flux ropes.

Buoyant magnetic ropes rise through the convection zone and twist (the alpha-effect), erupting as tilted sunspot pairs that ultimately cancel and flip the global polar dipole every ~11 years (Schwabe cycle). Safety Rule: View solar magnetism via SDO HMI magnetograms or certified full-aperture solar setups.`,
    isSolarSafetyRequired: true,
    uncertaintySk: 'Hoci mechanizmus α–Ω dynama dobre vysvetľuje cyklickosť, presná predpoveď sily budúceho slnečného cyklu (ako ukázal prekvapivo silný 25. cyklus) zostáva predmetom intenzívneho výskumu a nie je úplne deterministická.',
    uncertaintyEn: 'Although α–Ω dynamo models capture cyclic flips well, predicting exact peak amplitudes of upcoming cycles (like stronger-than-forecast Cycle 25) remains imperfect.',
    terms: [
      {
        termSk: 'Diferenciálna rotácia',
        termEn: 'Differential Rotation',
        defSk: 'Rotácia plynného telesa rôznou uhlovou rýchlosťou v rôznych zemepisných/heliografických šírkach (rovník rýchlejšie než póly).',
        defEn: 'Faster equatorial spin rate compared to higher latitudes across a gaseous sphere like the Sun or Jupiter.',
      },
      {
        termSk: 'Magnetogram',
        termEn: 'Solar Magnetogram',
        defSk: 'Mapa intenzity a polarity magnetického poľa na fotosfére získaná meraním Zeemanovho štiepenia spektrálnych čiar.',
        defEn: 'Map of magnetic polarity and field strength across the photosphere using Zeeman spectral line splitting.',
      },
    ],
    factsSk: [
      'Heinrich Schwabe v roku 1843 objavil ~11-ročný cyklus až po 17 rokoch trpezlivého denného kreslenia slnečných škvŕn, pôvodne pri hľadaní hypotetickej planéty Vulkán.',
      'George Ellery Hale v roku 1908 prvýkrát dokázal magnetickú podstatu slnečných škvŕn pomocou Zeemanovho javu.',
    ],
    factsEn: [
      'Heinrich Schwabe discovered the ~11-year cycle in 1843 after 17 years of daily sunspot drawings while hunting an inner planet.',
      'George Ellery Hale proved sunspots are intensely magnetic in 1908 via Zeeman spectral splitting.',
    ],
    taskSk: 'Pozrite si dnešný SDO HMI magnetogram v sekcii Obloha dnes – Slnko a všimnite si dvojice opačných čiernych a bielych polarít v každej aktívnej oblasti.',
    taskEn: 'Examine a solar magnetogram in Sky Tonight – Sun to spot paired opposite polarities in every active sunspot group.',
    taskTarget: {
      page: 'aktualne-na-oblohe',
      skySection: 'slnko',
      label: { sk: 'Pozrieť slnečnú aktivitu', en: 'View Solar Activity' },
    },
    summarySk: 'Diferenciálna rotácia Slnka napína magnetické siločiary a cez cyklus dynama každých 11 rokov preklápa jeho póly.',
    summaryEn: 'Solar differential spin winds magnetic lines through a convective dynamo that reverses global polarity every ~11 years.',
    nextSk: 'V lekcii 38 sa presunieme do zemských pólov a stredných šírok za najkrajším viditeľným prejavom vesmírneho počasia – polárnou žiarou.',
    nextEn: 'In Lesson 38, we see how solar plasma paints Earth’s skies—the physics of the Aurora Borealis.',
    quiz: [
      {
        qSk: 'Čo spôsobuje postupné navíjanie a napínanie magnetických siločiar vovnútri Slnka?',
        qEn: 'What stretches and winds the Sun’s north–south magnetic lines around its interior?',
        correctSk: 'Diferenciálna rotácia – rovník Slnka sa otáča o vyše týždeň rýchlejšie než oblasti pri póloch',
        correctEn: 'Differential rotation—the solar equator spins faster than polar latitudes',
        wrongSk: [
          'Prílivová sila nášho Mesiaca na Slnko',
          'Zrážky komét na južnom póle Slnka',
          'Gravitácia planéty Merkúr',
        ],
        wrongEn: [
          'Lunar tidal pulls on the Sun',
          'Comet impacts at the solar south pole',
          'Mercury’s gravitational drag',
        ],
        expSk: 'Rýchlejší rovník strháva siločiary so sebou a vytvára toroidálne magnetické pásy.',
        expEn: 'Faster equatorial plasma drags magnetic lines horizontally into stressed toroidal flux ropes.',
      },
      {
        qSk: 'Čo sa stane s globálnymi magnetickými pólmi Slnka približne na vrchole každého 11-ročného cyklu?',
        qEn: 'What happens to the Sun’s global magnetic poles near each 11-year solar maximum?',
        correctSk: 'Vymenia si polaritu – severný magnetický pól sa prepóluje na južný a naopak',
        correctEn: 'They reverse polarity—magnetic north flips to south and vice versa',
        wrongSk: [
          'Magnetické pole Slnka navždy zanikne',
          'Otočia sa kolmo smerom k Saturnu',
          'Slnko prestane rotovať na jeden mesiac',
        ],
        wrongEn: [
          'Solar magnetism disappears permanently',
          'Poles tilt sideways permanently toward Saturn',
          'Solar spin freezes for one month',
        ],
        expSk: 'Dve takéto prepólovania každých 11 rokov tvoria jeden úplný 22-ročný Haleov cyklus.',
        expEn: 'Two 11-year polarity reversals complete one full 22-year Hale magnetic cycle.',
      },
      {
        qSk: 'Ktoré tvrdenie o predpovedaní sily budúcich slnečných cyklov je vedecky presné?',
        qEn: 'Which statement accurately describes modern predictions of future solar cycle strength?',
        correctSk: 'Cyklickosť je bezpečne potvrdená, no presnú silu budúceho maxima stále nevieme predpovedať so 100 % istotou',
        correctEn: 'Cyclic periodicity is firmly established, while forecasting exact future peak amplitude retains significant uncertainty',
        wrongSk: [
          'Slnko má presne na deň rovnaký počet škvŕn každý máj',
          'Astronómovia vedia vypočítať každú jednotlivú škvrnu na 500 rokov dopredu',
          'Slnečný cyklus neovplyvňuje množstvo erupcií',
        ],
        wrongEn: [
          'Sunspot counts repeat identically down to the day',
          'Astronomers predict exact sunspots 500 years ahead',
          'Solar cycles have zero correlation with flare counts',
        ],
        expSk: 'Vďaka nelineárnej povahe konvekčného dynama sa predpovede postupne aktualizujú s pozorovaniami.',
        expEn: 'Turbulent convective dynamos exhibit intrinsic variability that limits multi-year precision.',
      },
    ],
  }),

  buildRichLesson({
    id: 38,
    courseId: 4,
    titleSk: 'Polárna žiara (Aurora Borealis)',
    titleEn: 'Aurora Borealis and Magnetospheric Physics',
    introSk: 'Polárna žiara je obrovské prírodné neónové divadlo vo výškach 100–400 km, keď urýchlené elektróny z magnetosféry rozžiaria atómy kyslíka a dusíka.',
    introEn: 'Auroras light up altitudes of 100–400 km when accelerated magnetospheric electrons collide with upper atmospheric oxygen and nitrogen.',
    objectivesSk: [
      'Pochopiť reťazec vzniku polárnej žiary od CME cez magnetochvost až po atmosféru.',
      'Priradiť zelenú, červenú a fialovú farbu žiary konkrétnym plynom a výškam atmosféry.',
      'Prečítať indexy Kp a Bz pri predpovedi šance na polárnu žiaru aj na Slovensku.',
    ],
    objectivesEn: [
      'Trace auroral energy flow from CMEs through Earth’s magnetotail into polar ovals.',
      'Match green, red, and violet auroral emissions to atomic oxygen and nitrogen altitudes.',
      'Interpret Kp index and Bz values to assess mid-latitude aurora odds in Slovakia.',
    ],
    contentSk: `Po príchode silného slnečného vetra alebo CME so zápornou zložkou Bz sa v magnetickom chvoste Zeme nahromadia elektróny a ióny, ktoré sú po siločiarach urýchlené smerom k polárnym oválom. Vo výškach 90 až 400 km narážajú do riedkych atómov a molekúl zemskej atmosféry. Zrážky vzbudia elektróny v atómoch na vyššie hladiny a pri ich návrate späť sa vyžiaria charakteristické farby:
- Zelená (557,7 nm): excitovaný atómový kyslík vo výške ~100–150 km (najbežnejšia a očami najjasnejšia zložka).
- Karmínovočervená (630,0 nm): atómový kyslík vyššie (~200–400 km) v redšom prostredí – práve túto vysokú červenú žiaru často vidíme zo Slovenska nad severným obzorom!
- Fialová a modrá (~427,8 nm): ionizovaný molekulárny dusík N₂⁺ nižšie (~90–110 km).

Pre naše zemepisné šírky (~49° s. š.) signalizuje prítomnosť žiary zvyčajne index geomagnetickej aktivity Kp ≥ 6–7 (búrky G2–G5), jasná severná obloha bez svetelného smogu a priame merania družíc v bode L1 (DSCOVR/ACE). Bezpečnosť: Auroru pozorujte v noci voľným okom, no nezabudnite pri dennom sledovaní jej zdroja na Slnku na certifikovaný filter OD 5.0.`,
    contentEn: `When solar wind or a southward-Bz CME loads Earth’s magnetotail, accelerated electrons spiral down polar field lines into the upper atmosphere (90–400 km). Colliding with atmospheric atoms excites specific spectral emissions:
- Vivid green (557.7 nm): atomic oxygen around ~100–150 km.
- Deep red (630.0 nm): atomic oxygen high up (~200–400 km)—the lofty crimson glow frequently seen above Slovakia’s northern horizon during strong storms.
- Violet/blue (~427.8 nm): ionized nitrogen N₂⁺ lower down (~90–110 km).

At ~49° N latitude, visible auroras typically require Kp ≥ 6–7 (G2–G5 storms), dark northern horizons, and real-time L1 solar wind alerts. Safety: While night auroras need no eye filters, observing their solar source by day demands a certified OD 5.0 filter.`,
    isSolarSafetyRequired: true,
    terms: [
      {
        termSk: 'Planetárny Kp index',
        termEn: 'Planetary Kp Index',
        defSk: 'Kvázi-logaritmický globálny index porúch magnetického poľa Zeme od 0 (pokoj) po 9 (extrémna búrka G5).',
        defEn: 'Global quasi-logarithmic scale (0 quiet to 9 extreme G5 storm) measuring geomagnetic disturbance.',
      },
      {
        termSk: 'Červená kyslíková emisia (630 nm)',
        termEn: '630 nm Oxygen Red Emission',
        defSk: 'Vysokohorské červené žiarenie excitovaného kyslíka vo výškach 200–400 km, viditeľné aj zo strednej Európy z veľkej diaľky.',
        defEn: 'High-altitude (200–400 km) crimson atomic oxygen glow often visible far south over Central Europe.',
      },
    ],
    factsSk: [
      'Červená čiara kyslíka 630 nm potrebuje na vyžiarenie takmer celú sekundu („zakázaný prechod“); v nižších hustejších vrstvách sa atóm skôr zrazí s iným a vyžiari menej, preto červená dominuje veľmi vysoko.',
      'Polárna žiara nastáva súčasne okolo severného pólu (Aurora Borealis) aj južného pólu (Aurora Australis) v zrkadlových ováloch.',
    ],
    factsEn: [
      'Atomic oxygen’s 630 nm red state has a slow ~1-second lifetime, surviving collisions only in tenuous upper altitudes above 200 km.',
      'Auroras flare concurrently around both north (Aurora Borealis) and south (Aurora Australis) geomagnetic ovals.',
    ],
    taskSk: 'V sekcii Pozorovacie podmienky alebo Slnko skontrolujte aktuálny Kp index a napíšte si podmienky, kedy má zmysel vyraziť na severný horizont v Arnutovciach.',
    taskEn: 'Check current Kp and northern-horizon conditions in Sky Tonight – Sun to note when mid-latitude aurora alerts trigger.',
    taskTarget: {
      page: 'aktualne-na-oblohe',
      skySection: 'slnko',
      label: { sk: 'Pozrieť Kp a podmienky žiary', en: 'Open Solar & Aurora Data' },
    },
    summarySk: 'Zelené, červené a fialové záclony polárnej žiary odhaľujú výšku a zloženie atmosféry pri zrážkach elektrónov zo Slnka.',
    summaryEn: 'Green, crimson, and violet auroral curtains reveal atmospheric composition and height where solar-driven electrons collide.',
    nextSk: 'V lekcii 39 si ukážeme praktickú stránku tých istých geomagnetických búrok – riziká pre družice, GPS a elektrické rozvody.',
    nextEn: 'Next, Lesson 39 examines technological impacts of space weather on satellites, GPS, aviation, and power grids.',
    quiz: [
      {
        qSk: 'Ktorý plyn v atmosfére vo výške 100–400 km vytvára najcharakteristickejšiu zelenú (557,7 nm) a vysokú červenú (630 nm) polárnu žiaru?',
        qEn: 'Which upper-atmospheric gas generates both classic green (557.7 nm) and high red (630 nm) auroras?',
        correctSk: 'Atómový kyslík (O)',
        correctEn: 'Atomic oxygen (O)',
        wrongSk: ['Hélium', 'Vodná para', 'Argón'],
        wrongEn: ['Helium', 'Water vapor', 'Argon'],
        expSk: 'Kyslík dáva jasnú zelenú okolo 100–150 km a vysokú červenú nad 200 km; dusík pridáva fialovo-modré lemy nižšie.',
        expEn: 'Atomic oxygen emits green (~100–150 km) and high red (>200 km), while ionized nitrogen adds violet lower borders.',
      },
      {
        qSk: 'Prečo zo Slovenska (~49° s. š.) vidíme pri silných geomagnetických búrkach nad severom často najmä červené vrcholky žiary?',
        qEn: 'Why do Central European observers (~49° N) often notice crimson upper auroral pillars first?',
        correctSk: 'Z veľkej vzdialenosti je spodná zelená vrstva pod obzorom a nad horizont vyčnieva práve najvyššia červená vrstva (200–400 km)',
        correctEn: 'Earth’s curvature hides lower green bands below the northern horizon while high 200–400 km red rays rise into view',
        wrongSk: [
          'Nad Slovenskom nie je vo vzduchu žiaden kyslík',
          'Zelená žiara existuje iba na južnom póle',
          'Fotoaparáty vidia iba červenú vlnovú dĺžku',
        ],
        wrongEn: [
          'Oxygen disappears above Slovakia',
          'Green emissions occur solely in Antarctica',
          'Cameras cannot capture green light',
        ],
        expSk: 'Ovál žiary leží stovky kilometrov severne nad Škandináviou či Baltom – ponad zakrivenie Zeme tak vyčnievajú najvyššie červené lúče.',
        expEn: 'Looking northward across hundreds of kilometers, curvature masks ~100 km layers while exposing lofty 300 km crimson tops.',
      },
      {
        qSk: 'Aká hodnota indexu Kp už spravidla prináša reálnu šancu zachytiť polárnu žiaru zo Slovenska mimo miest?',
        qEn: 'Which planetary Kp index typically indicates real potential to spot aurora from dark Slovak skies?',
        correctSk: 'Kp 6 až Kp 9 (silné búrky G2 až G5) za priaznivého záporného Bz',
        correctEn: 'Kp 6 through Kp 9 (G2–G5 storms) paired with sustained southward Bz',
        wrongSk: ['Kp 0 alebo Kp 1', 'Kp 2', 'Kp nezávisí od magnetických búrok'],
        wrongEn: ['Kp 0 or 1', 'Kp 2', 'Kp is unrelated to geomagnetic storms'],
        expSk: 'Pri bežnom Kp 1–3 zostáva polárny ovál vysoko na severe nad polárnym kruhom.',
        expEn: 'During quiet Kp 1–3 intervals, the auroral oval remains confined near the Arctic Circle.',
      },
    ],
  }),

  buildRichLesson({
    id: 39,
    courseId: 4,
    titleSk: 'Vplyv slnečnej aktivity na pozemské technológie',
    titleEn: 'Space Weather Impacts on Modern Technology',
    introSk: 'Od Carringtonovej udalosti roku 1859 sa naša spoločnosť stala vysoko závislou od elektrických rozvodov, družíc a GPS – práve tie sú voči silným búrkam najzraniteľnejšie.',
    introEn: 'Since the 1859 Carrington Event, society has become deeply reliant on power grids, satellites, and GNSS—all vulnerable to extreme space weather.',
    objectivesSk: [
      'Vysvetliť mechanizmus geomagneticky indukovaných prúdov (GIC) v diaľkových elektrických vedeniach.',
      'Pochopiť vplyv búrok na družice LEO (atmosférický odpor), elektroniku a presnosť GPS/Galileo.',
      'Poznať systém varovania NOAA/ESA z družíc v bode L1.',
    ],
    objectivesEn: [
      'Explain how Geomagnetically Induced Currents (GIC) stress long-distance power grids.',
      'Understand space-weather effects on satellite drag, electronics upsets, and GNSS accuracy.',
      'Describe real-time L1 solar wind warning systems.',
    ],
    contentSk: `Historická Carringtonova super-búrka z 1.–2. septembra 1859 rozžiarila polárne žiary až v trópoch a zapálila telegrafné stanice indukovaným prúdom. Dnes by podobný zásah mal vážne technologické dôsledky v štyroch oblastiach:
1. Energetické siete: rýchle zmeny magnetického poľa Zeme indukujú v dlhých vysokonapäťových vedeniach jednosmerné geomagneticky indukované prúdy (GIC), ktoré môžu prehriať a poškodiť veľké transformátory (ako v Quebecu v roku 1989).
2. Družice na nízkej dráhe (LEO): počas búrky sa horná termosféra zohreje a napuchne, čím stúpne odpor vzduchu a družice (vrátane ISS či Starlinkov) strácajú výšku.
3. Rádio a navigácia (GPS/Galileo): poruchy v ionosfére skresľujú fázovú rýchlosť signálu (chyby polohy o desiatky metrov) a silné erupcie blokujú krátkovlnné spojenie lietadiel nad pólmi.
4. Letectvo a astronauti: riziko radiačnej dávky pri polárnych letoch a na Mesiaci či Marse. Bezpečnosť: Ak v rámci štúdia týchto udalostí sledujete samotné Slnko, vždy dodržujte bezpečnú filtráciu OD 5.0.`,
    contentEn: `The historic September 1859 Carrington Event ignited telegraph equipment and sparked tropical auroras. Today, an extreme storm threatens four pillars:
1. Power grids: rapid magnetic fluctuations induce Geomagnetically Induced Currents (GIC) along long high-voltage lines, threatening transformer saturation (as in Quebec, 1989).
2. Low-Earth-orbit spacecraft: heated, expanded upper atmosphere boosts aerodynamic drag, accelerating orbital decay.
3. GNSS & HF radio: ionospheric scintillation degrades GPS/Galileo precision and disrupts transpolar aviation communications.
4. Astronaut radiation risks outside Earth’s magnetosphere. Safety Note: Viewing active solar regions directly always requires certified OD 5.0 front filters.`,
    isSolarSafetyRequired: true,
    terms: [
      {
        termSk: 'Geomagneticky indukované prúdy (GIC)',
        termEn: 'Geomagnetically Induced Currents (GIC)',
        defSk: 'Nízkofrekvenčné elektrické prúdy vyvolané rýchlymi zmenami magnetosféry v dlhých vodivých systémoch (vedenia VVN, potrubia).',
        defEn: 'Quasi-DC currents driven into long power lines and pipelines by rapid geomagnetic field variations.',
      },
      {
        termSk: 'Carringtonova udalosť (1859)',
        termEn: 'Carrington Event (1859)',
        defSk: 'Najintenzívnejšia zdokumentovaná geomagnetická búrka modernej histórie, sprevádzaná erupciou v bielom svetle pozorovanou R. Carringtonom.',
        defEn: 'Most intense documented geomagnetic storm of the historical era, linked to Richard Carrington’s white-light solar flare.',
      },
    ],
    factsSk: [
      'Počas geomagnetickej búrky v marci 1989 skolabovala rozvodná sieť Hydro-Québec v Kanade za 90 sekúnd a bez elektriny zostalo 6 miliónov ľudí na 9 hodín.',
      'V februári 2022 spôsobila aj mierna geomagnetická búrka taký nárast hustoty termosféry, že 38 z 49 čerstvo vypustených satelitov nedosiahlo operačnú dráhu a zhorelo v atmosfére.',
    ],
    factsEn: [
      'In March 1989, GIC currents tripped the Hydro-Québec grid in 90 seconds, blacking out 6 million people for 9 hours.',
      'In February 2022, a moderate storm expanded upper atmospheric drag enough to deorbit 38 newly launched LEO satellites.',
    ],
    taskSk: 'V sekcii Obloha dnes – Slnko zistite, ako družice v bode L1 dávajú energetikom 30 až 60 minút finálneho varovania pred nárazom rázovej vlny CME.',
    taskEn: 'Check Sky Tonight – Sun to see how L1 spacecraft provide 30–60 minutes of precise warning before CME shock arrival.',
    taskTarget: {
      page: 'aktualne-na-oblohe',
      skySection: 'slnko',
      label: { sk: 'Pozrieť Vesmírne počasie', en: 'Open Space Weather' },
    },
    summarySk: 'Vesmírne počasie vyvoláva indukované prúdy v sieťach, odpor pre družice LEO a chyby navigácie; L1 varovania pomáhajú chrániť infraštruktúru.',
    summaryEn: 'Space weather induces grid GICs, raises satellite drag, and perturbs GNSS, making L1 alerts crucial for resilience.',
    nextSk: 'V lekcii 40 uzavrieme celý solárny kurz najdôležitejšou praktickou zručnosťou – metódami stopercentne bezpečného pozorovania Slnka.',
    nextEn: 'In Lesson 40, we conclude Course 4 by reviewing every safe, certified method to observe the Sun.',
    quiz: [
      {
        qSk: 'Akým mechanizmom dokáže silná geomagnetická búrka poškodiť transformátory v elektrickej prenosovej sústave?',
        qEn: 'How can a severe geomagnetic storm damage high-voltage power transformers?',
        correctSk: 'Rýchle zmeny magnetického poľa indukujú v dlhých vedeniach jednosmerné prúdy GIC, ktoré prehrejú jadrá transformátorov',
        correctEn: 'Rapid magnetic changes induce quasi-DC GIC currents in long transmission lines, saturating and overheating transformers',
        wrongSk: [
          'Svetlo polárnej žiary priamo spáli izolátory na stožiaroch',
          'Slnečné škvry odoberú elektrinu zo zásuviek bezdrôtovo',
          'Slnečný vietor fúka priamo do elektrární rýchlosťou 2 000 km/h',
        ],
        wrongEn: [
          'Auroral light physically melts overhead wires',
          'Sunspots wirelessly drain substations',
          'Solar wind blows down power towers physically',
        ],
        expSk: 'Na základe Faradayovho zákona elektromagnetickej indukcie rýchle kolísanie B indukuje napätie v rozľahlej sieti vodičov.',
        expEn: 'By Faraday’s law, rapid dB/dt induces strong currents across conductive grids anchored in high-resistivity bedrock.',
      },
      {
        qSk: 'Prečo musia operátori družíc na nízkej obežnej dráhe (LEO) počas geomagnetických búrok často korigovať ich výšku?',
        qEn: 'Why must LEO satellite operators frequently boost altitude during geomagnetic storms?',
        correctSk: 'Ohriatie vrchnej atmosféry ju napuchne do väčších výšok, čím výrazne stúpne aerodynamický odpor a brzdenie družíc',
        correctEn: 'Storm heating expands the upper thermosphere outward, raising aerodynamic drag and orbital decay',
        wrongSk: [
          'Magnetické búrky zdvojnásobujú hmotnosť družíc',
          'Gravitácia Slnka obráti smer obehu ISS',
          'Kozmické prachové mraky tlačia družice nahor do hlbokého vesmíru',
        ],
        wrongEn: [
          'Storms double satellite mass',
          'Solar gravity reverses ISS orbit',
          'Dust clouds fling LEO craft outward',
        ],
        expSk: 'Vyššia hustota vzduchu vo výške 300–500 km brzdí satelity omnoho rýchlejšie než počas pokojného Slnka.',
        expEn: 'Higher gas density at 300–500 km altitudes accelerates orbital deceleration.',
      },
      {
        qSk: 'Kde sú umiestnené družice včasného varovania (napr. DSCOVR, ACE), ktoré zmerajú rýchlosť a orientáciu Bz prichádzajúceho CME skôr než dorazí k Zemi?',
        qEn: 'Where do operational early-warning monitors like DSCOVR and ACE sample arriving CME speed and Bz first?',
        correctSk: 'V Lagrangeovom bode L1 asi 1,5 milióna km pred Zemou smerom k Slnku',
        correctEn: 'At the Sun–Earth L1 Lagrange point ~1.5 million km upstream toward the Sun',
        wrongSk: [
          'Na odvrátenej strane mesiaca Io',
          'Vo vnútri zemskej kôry 10 km hlboko',
          'V bode L2 za Zemou v zemskom tieni',
        ],
        wrongEn: [
          'Behind Jupiter’s moon Io',
          '10 km underground in Earth’s crust',
          'At L2 permanently behind Earth',
        ],
        expSk: 'Bod L1 leží presne medzi Zemou a Slnkom, takže mrak plazmy ním preletí zhruba 15–60 minút pred zásahom Zeme.',
        expEn: 'Sitting upstream at L1 lets satellites measure real solar-wind Bz ~15–60 minutes before Earth impact.',
      },
    ],
  }),

  buildRichLesson({
    id: 40,
    courseId: 4,
    titleSk: 'Metódy bezpečného pozorovania Slnka',
    titleEn: 'Methods of Safe Solar Observation',
    introSk: 'Slnko je jediná hviezda, na ktorej vidíme povrchové detaily v reálnom čase – ale jediná chyba v ochrane zraku spôsobuje nevratné poškodenie sietnice.',
    introEn: 'The Sun is the only star whose surface details unfold in real time—yet a single lapse in solar eye protection risks irreversible retinal damage.',
    objectivesSk: [
      'Vymenovať certifikované metódy pozorovania (ISO 12312-2 okuliare, AstroSolar OD 5.0, Herschel hranol, H-alfa).',
      'Identifikovať smrteľne nebezpečné mýty a zakázané improvizované filtre.',
      'Vykonávať kontrolu neporušenosti fólie a zabezpečenie hľadáčika pred každým pozorovaním.',
    ],
    objectivesEn: [
      'List approved solar viewing methods (ISO 12312-2 glasses, OD 5.0 front filters, Herschel wedges, H-alpha scopes).',
      'Reject dangerous improvised filters (sunglasses, smoked glass, rear eyepiece solar filters).',
      'Inspect filter integrity and cap optical finderscopes before every session.',
    ],
    contentSk: `Ľudské oko nemá v sietnici receptory bolesti – pri pohľade nechráneným ďalekohľadom alebo nevhodným filtrom dochádza k tepelnému i fotochemickému popáleniu skôr, než pocítite akékoľvek pichnutie! Šošovka alebo zrkadlo 130 mm ďalekohľadu sústredí do ohniska energiu schopnú okamžite zapáliť papier či roztopiť plast.

Schválené bezpečné metódy v Observatóriu Orion:
1. Certifikovaný celoappertúrny filter (napr. Baader AstroSolar Safety Film OD 5.0) v pevnej objímke NASADENEJ PRED OBJEKTÍVOM ďalekohľadu (prepustí len 0,001 % svetla, blokuje aj UV a IR). Pred každým použitím fóliu skontrolujte proti oblohe na dierky či natrhnutia a zaistite proti zafúknutiu vetrom!
2. Hľadáčik vždy zložte alebo natrvalo zakryte prednou i zadnou krytkou!
3. Nepriama projekcia cez jednoduchý refraktor na tienidlo (nepoužívajte pri katadioptrikoch alebo drahých lepených okulároch kvôli prehriatiu).
4. Dedikované H-alfa slnečné ďalekohľady (blokujúce na vstupe i cez etalón) alebo Herschelův hranol výlučne na refraktoroch.
NIKDY NEPOUŽÍVAJTE: slnečné okuliare, začmudené sklo, vyvolaný film, CD/DVD, záchrannú termofóliu ani skrutkovacie „SUN“ filtre do okulára!`,
    contentEn: `Human retinas have zero pain receptors—concentrated solar heat and UV/IR radiation cause permanent blindness before you feel discomfort. A 130 mm telescope collects hundreds of times more sunlight than the human pupil.

Strict Safe Methods:
1. Certified full-aperture solar filter (e.g., Baader AstroSolar OD 5.0 or glass ISO 12312-2 equivalent) secured tightly OVER THE FRONT APERTURE. Always inspect the foil against sky for pinholes or tears and tape/lock the cell against wind.
2. Remove or permanently cap the optical finderscope.
3. Indirect projection via simple refractors onto a shaded screen—never look near the eyepiece.
4. Purpose-built H-alpha solar scopes or Herschel wedges (refractors only).
NEVER USE: sunglasses, smoked glass, film negatives, Mylar emergency blankets, CDs, or screw-in rear “SUN” eyepiece filters.`,
    isSolarSafetyRequired: true,
    terms: [
      {
        termSk: 'Optická hustota OD 5.0',
        termEn: 'Optical Density OD 5.0',
        defSk: 'Faktor útlmu filtra prepúšťajúci len 1/100 000 (0,001 %) dopadajúceho svetla v celom rozsahu UV, viditeľného aj IR spektra.',
        defEn: 'Attenuation factor transmitting just 0.001% (10⁻⁵) of incident UV, visible, and infrared solar flux.',
      },
      {
        termSk: 'H-alfa (656,28 nm)',
        termEn: 'H-Alpha (656.28 nm)',
        defSk: 'Úzka spektrálna čiara vodíka umožňujúca v špecializovanom slnečnom ďalekohľade bezpečne sledovať chromosféru, protuberancie a erupcie.',
        defEn: 'Ultra-narrow hydrogen spectral band revealing chromospheric filaments, prominences, and flares in dedicated solar scopes.',
      },
    ],
    factsSk: [
      'Filter s optickou hustotou OD 5.0 (používaný na vizuálne pozorovanie) zoslabí svetlo 100 000-krát; fotografické fólie OD 3.8 NIE SÚ bezpečné na pohľad okom!',
      'Staré skrutkovacie filtre s nápisom „SUN“ dodávané kedysi k lacným ďalekohľadom sa pod sústredeným teplom v okulári zahrejú na stovky stupňov a prasknú v zlomku sekundy.',
    ],
    factsEn: [
      'Visual OD 5.0 film attenuates light by 100,000×, whereas brighter OD 3.8 imaging film is UNSAFE for direct visual viewing.',
      'Outdated screw-in “SUN” eyepiece filters placed at the hot focal plane crack under intense heat without warning.',
    ],
    taskSk: 'Vykonajte predletovú kontrolu bezpečnosti podľa postupu v sekcii Obloha dnes – Slnko: skontrolujte označenie vizuálneho filtra (OD 5.0 / ISO 12312-2), odmontovanie hľadáčika a postup kontroly fólie na dierky.',
    taskEn: 'Complete the pre-session solar safety checklist in Sky Tonight – Sun: verify visual OD 5.0 / ISO 12312-2 rating, capped finder, and pinhole check.',
    taskTarget: {
      page: 'aktualne-na-oblohe',
      skySection: 'slnko',
      label: { sk: 'Overiť bezpečnostný protokol', en: 'Verify Solar Safety Protocol' },
    },
    summarySk: 'Bezpečné pozorovanie Slnka existuje iba s nepoškodeným celoappertúrnym vizuálnym filtrom OD 5.0 pred objektívom a zakrytým hľadáčikom.',
    summaryEn: 'Safe solar observation relies strictly on an intact OD 5.0 full-aperture front filter and a capped or removed finderscope.',
    nextSk: 'V kurze 5 opustíme naše Slnko a porovnáme životné príbehy miliónov ďalších hviezd v H-R diagrame.',
    nextEn: 'In Course 5, we step beyond our Sun to trace the diverse lives and deaths of stars on the H–R diagram.',
    quiz: [
      {
        qSk: 'Aký je kritický rozdiel medzi vizuálnou slnečnou fóliou OD 5.0 a fotografickou fóliou OD 3.8?',
        qEn: 'What critical safety distinction separates OD 5.0 visual solar film from OD 3.8 photographic film?',
        correctSk: 'OD 5.0 blokuje 99,999 % svetla a je pre oko bezpečná; OD 3.8 prepúšťa 16-krát viac žiarenia a NESMIE sa používať na priamy pohľad okom',
        correctEn: 'OD 5.0 blocks 99.999% for safe visual use; OD 3.8 passes ~16× more light and must NEVER be viewed directly by eye',
        wrongSk: [
          'OD 3.8 je silnejšia a lepšia pre deti',
          'Obe majú presne rovnakú priepustnosť len iný názov',
          'OD 5.0 slúži len na pozorovanie Mesiaca v splne',
        ],
        wrongEn: [
          'OD 3.8 provides thicker protection for eyes',
          'Both have identical light transmission',
          'OD 5.0 is meant solely for Full Moon viewing',
        ],
        expSk: 'Každý pokles OD o 1 zvyšuje priepustnosť 10-krát; OD 3.8 je určená výhradne pre krátkoexpozičné fotoaparáty so snímačmi.',
        expEn: 'Each 1.0 drop in optical density multiplies transmitted flux tenfold; OD 3.8 is strictly for camera sensors.',
      },
      {
        qSk: 'Prečo musíte pred nasadením ďalekohľadu na Slnko vždy zložiť alebo pevne zakryť aj malý optický hľadáčik?',
        qEn: 'Why must the optical finderscope always be removed or capped during solar observing?',
        correctSk: 'Nezakrytý hľadáčik by na zadnom okulári sústredil lúč schopný popáliť ruku, obočie alebo oko v blízkosti okulára',
        correctEn: 'An uncapped finder projects a hot focal beam onto its rear eyepiece capable of burning skin, clothing, or eyes',
        wrongSk: [
          'Hľadáčik by vtedy odtlačil primárne zrkadlo',
          'Znížilo by to kontrast planéty Mars',
          'Hľadáčik nefunguje cez deň kvôli modrej oblohe',
        ],
        wrongEn: [
          'It physically shifts the primary mirror',
          'It lowers Mars opposition contrast',
          'Optical finders stop refracting during daylight',
        ],
        expSk: 'Aj malá 30 mm či 50 mm šošovka hľadáčika sústreďuje slnečnú energiu do nebezpečného horúceho bodu.',
        expEn: 'Even a 30 mm or 50 mm finder lens concentrates dangerous heat at its focal plane.',
      },
      {
        qSk: 'Ktorú z uvedených pomôcok je ABSOLÚTNE ZAKÁZANÉ použiť ako ochranu očí pred Slnkom?',
        qEn: 'Which item is STRICTLY UNSAFE and forbidden as solar eye protection?',
        correctSk: 'Klasické tmavé slnečné okuliare, začmudené sklo, záchranná termofólia alebo okulárový „SUN“ filter',
        correctEn: 'Regular sunglasses, smoked glass, emergency Mylar blankets, or rear screw-in “SUN” eyepiece filters',
        wrongSk: [
          'Neporušené okuliare certifikované podľa normy ISO 12312-2',
          'Celoappertúrny filter AstroSolar OD 5.0 pred objektívom',
          'Špecializovaný H-alfa solárny ďalekohľad výrobcu Lunt/Coronado',
        ],
        wrongEn: [
          'Intact ISO 12312-2 certified eclipse glasses',
          'Front-mounted AstroSolar OD 5.0 filter cell',
          'Dedicated H-alpha solar telescope',
        ],
        expSk: 'Bežné okuliare či začmudené sklo prepúšťajú neviditeľné infračervené lúče, ktoré sietnicu bezbolestne spália.',
        expEn: 'Everyday dark materials often leak hazardous infrared and ultraviolet radiation straight into the retina.',
      },
    ],
  }),
];
