import { AcademyLesson } from '../../types/academy';

export const LESSONS_COURSE_06: AcademyLesson[] = [
  {
    id: 51,
    courseId: 6,
    fieldId: 'relativisticka-astrofyzika',
    title: { sk: 'Špeciálna relativita a dilatácia času', en: 'Special Relativity & Time Dilation' },
    intro: { sk: 'Prečo je rýchlosť svetla vo vákuu absolútna a prečo rýchlo letiace hodiny tikajú pomalšie.', en: 'Why the constant speed of light bends time and distance for fast travelers.' },
    objectives: [
      { sk: 'Poznať postuláty špeciálnej teórie relativity z roku 1905.', en: 'State Einstein’s 1905 special relativity postulates.' },
      { sk: 'Pochopiť dilatáciu času pri vysokých rýchlostiach.', en: 'Explain velocity time dilation.' },
    ],
    content: {
      sk: 'Albert Einstein ukázal, že rýchlosť svetla vo vákuu (c ≈ 299 792 km/s) je rovnaká pre každého pozorovateľa bez ohľadu na jeho pohyb.\n\nAby c ostalo rovnaké, plynutie času aj meraná dĺžka nie sú absolútne — pohybujúce sa hodiny plynú pomalšie (dilatácia času), čo overujú aj satelity GPS a častice kozmického žiarenia.',
      en: 'Light speed c is invariant for all observers, forcing moving clocks to tick slower (time dilation)—verified daily in cosmic-ray muons and GPS satellites.',
    },
    terms: [
      { term: { sk: 'Dilatácia času', en: 'Time Dilation' }, definition: { sk: 'Spomalenie plynutia času v rýchlo sa pohybujúcej alebo gravitačne hlbokej sústave.', en: 'Slowing of elapsed time from relative velocity or strong gravity.' } },
    ],
    facts: [
      { sk: 'Bez korekcie na špeciálnu aj všeobecnú relativitu by GPS navigácia nazbierala chybu vyše 10 km denne.', en: 'GPS clocks require relativistic corrections to avoid drifting ~11 km per day.' },
      { sk: 'Mióny z kozmického žiarenia doletia na povrch Zeme vďaka dilatácii vlastného času.', en: 'Fast cosmic-ray muons survive to ground level due to time dilation.' },
    ],
    practicalTask: { sk: 'Vypočítajte spomalenie času pri blízkej hmotnosti v Laboratóriu Orion.', en: 'Test time dilation inside Orion Lab’s Black Hole tool.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Relativita v Lab', en: 'Relativity Lab' } },
    summary: { sk: 'Rýchlosť svetla spája priestor a čas do jednotného štvorrozmerného časopriestoru.', en: 'Invariant light speed weaves space and time into unified spacetime.' },
    quiz: [
      {
        question: { sk: 'Čo platí pre rýchlosť svetla vo vákuu podľa špeciálnej teórie relativity?', en: 'What does special relativity state about the vacuum speed of light?' },
        options: [{ sk: 'Je rovnaká pre všetkých pozorovateľov bez ohľadu na rýchlosť zdroja', en: 'It is constant for all inertial observers' }, { sk: 'Mení sa s teplotou hviezdy', en: 'Varies with star temp' }, { sk: 'Zastaví sa v noci', en: 'Stops at night' }, { sk: 'Sčítava sa s rýchlosťou rakety', en: 'Adds to rocket speed' }],
        correctIndex: 0,
        explanation: { sk: 'Konštantnosť rýchlosti c = 299 792 km/s je základným pilierom fyziky.', en: 'Light speed invariance forces time and length to transform.' },
      },
      {
        question: { sk: 'Ako plynie čas pre kozmickú loď letiacu rýchlosťou blízkou c z pohľadu pozorovateľa na Zemi?', en: 'How does time pass aboard a near-lightspeed ship relative to Earth?' },
        options: [{ sk: 'Pomalšie', en: 'Slower' }, { sk: 'Rýchlejšie', en: 'Faster' }, { sk: 'Úplne identicky', en: 'Identically' }, { sk: 'Idú pozadu', en: 'Backwards' }],
        correctIndex: 0,
        explanation: { sk: 'Pohybujúce sa hodiny tikajú pomalšie o Lorentzov faktor γ.', en: 'Moving clocks run slow by Lorentz factor γ.' },
      },
      {
        question: { sk: 'Ktorý bežný technologický systém vyžaduje každodenné výpočty teórie relativity?', en: 'Which everyday technology relies on relativistic clock corrections?' },
        options: [{ sk: 'GPS satelitná navigácia', en: 'GPS satellite navigation' }, { sk: 'Kuchynská mikrovlnka', en: 'Kitchen microwave' }, { sk: 'Klasický ďalekohľad', en: 'Optical refractor' }, { sk: 'Kompas', en: 'Magnetic compass' }],
        correctIndex: 0,
        explanation: { sk: 'Hodiny na satelitoch sú ovplyvnené rýchlosťou aj slabšou gravitáciou na obežnej dráhe.', en: 'Both orbital speed and altitude gravity alter GPS clock rates.' },
      },
    ],
  },
  {
    id: 52,
    courseId: 6,
    fieldId: 'relativisticka-astrofyzika',
    title: { sk: 'Všeobecná relativita: zakrivený časopriestor a šošovky', en: 'General Relativity: Curved Spacetime & Lensing' },
    intro: { sk: 'Ako hmota ohýba samotný priestor a premieňa kopy galaxií na prírodné ďalekohľady.', en: 'How mass warps spacetime and turns galaxy clusters into natural telescopes.' },
    objectives: [
      { sk: 'Pochopiť gravitáciu ako geometrické zakrivenie časopriestoru.', en: 'View gravity as spacetime curvature.' },
      { sk: 'Vysvetliť gravitačné šošovky a Einsteinove prstence.', en: 'Explain gravitational lensing and Einstein rings.' },
    ],
    content: {
      sk: 'Vo všeobecnej relativite (1915) nie je gravitácia neviditeľným lanom, ale zakrivením časopriestoru okolo hmotných telies. „Hmota hovorí priestoru, ako sa má ohnúť, a priestor hovorí hmote, ako sa má hýbať.“\n\nAj svetlo bez pokojovej hmotnosti sleduje túto krivosť — ťažké kopy galaxií tak ohýbajú a zosilňujú svetlo objektov za nimi (gravitačná šošovka).',
      en: 'General relativity models gravity as spacetime curvature. Light follows curved geodesics past massive galaxies, acting as cosmic magnifying lenses.',
    },
    terms: [
      { term: { sk: 'Gravitačná šošovka', en: 'Gravitational Lensing' }, definition: { sk: 'Ohnutie a zosilnenie svetla vzdialeného objektu gravitačným poľom hmotnej galaxie pred ním.', en: 'Bending and magnification of distant light by foreground mass.' } },
    ],
    facts: [
      { sk: 'Prvý dôkaz ohybu svetla hviezd okolo Slnka získal Arthur Eddington pri zatmení v roku 1919.', en: 'Eddington’s 1919 eclipse expedition confirmed starlight deflection by the Sun.' },
      { sk: 'JWST a Hubble vďaka gravitačným šošovkám vidia galaxie inak príliš slabé na priame pozorovanie.', en: 'Clusters magnify early background galaxies up to tens of times.' },
    ],
    practicalTask: { sk: 'Pozrite si sekciu Relativita & čierne diery v študijných odboroch.', en: 'Inspect the Relativity field details in Academy Fields.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'fields', label: { sk: 'Odbory Relativita', en: 'Relativity Field' } },
    summary: { sk: 'Zakrivenie časopriestoru vysvetľuje periheliový posun Merkúra aj zosilnené obrazy dávnych galaxií.', en: 'Curved spacetime governs Mercury’s precession and cosmic lensing.' },
    quiz: [
      {
        question: { sk: 'Ako vysvetľuje gravitáciu všeobecná teória relativity?', en: 'How does general relativity explain gravity?' },
        options: [{ sk: 'Ako zakrivenie časopriestoru spôsobené hmotou a energiou', en: 'As curvature of spacetime by mass and energy' }, { sk: 'Ako magnetický tlak', en: 'Magnetic pressure' }, { sk: 'Ako trenie éteru', en: 'Aether drag' }, { sk: 'Ako tlak slnečného vetra', en: 'Solar wind' }],
        correctIndex: 0,
        explanation: { sk: 'Telesá sa pohybujú najkratšími krivkami (geodetikami) v zakrivenom priestore.', en: 'Free-falling bodies trace geodesics through curved spacetime.' },
      },
      {
        question: { sk: 'Čo vytvára tzv. „Einsteinove oblúky“ a prstence na snímkach hlbokého vesmíru?', en: 'What creates Einstein rings and arcs in deep-space images?' },
        options: [{ sk: 'Gravitačné šošovkovanie svetla vzdialených galaxií masívnou kopou v popredí', en: 'Gravitational lensing of background galaxies by foreground clusters' }, { sk: 'Škrabance na zrkadle Hubblea', en: 'Mirror scratches' }, { sk: 'Ľadové prstence Saturnu', en: 'Saturn rings' }, { sk: 'Hmla v atmosfére', en: 'Atmospheric mist' }],
        correctIndex: 0,
        explanation: { sk: 'Masívne kopy ohýbajú svetlo galaxií ležiacich za nimi.', en: 'Foreground clusters bend background galaxy light.' },
      },
      {
        question: { sk: 'Aký jav zmeral A. Eddington pri zatmení Slnka v roku 1919?', en: 'What phenomenon did Eddington measure during the 1919 solar eclipse?' },
        options: [{ sk: 'Posun zdanlivej polohy hviezd v dôsledku ohybu ich svetla Slnkom', en: 'Deflection of starlight grazing the Sun’s gravity' }, { sk: 'Teplotu Mesiaca', en: 'Lunar temperature' }, { sk: 'Prstence Merkúra', en: 'Mercury rings' }, { sk: 'Čiernu dieru v Orióne', en: 'Orion black hole' }],
        correctIndex: 0,
        explanation: { sk: 'Zmeraný uhol presne súhlasil s predpoveďou Einsteinovej rovnice.', en: 'Measured deflection matched Einstein’s prediction.' },
      },
    ],
  },
  {
    id: 53,
    courseId: 6,
    fieldId: 'relativisticka-astrofyzika',
    title: { sk: 'Čierne diery: horizont udalostí a fotónová sféra', en: 'Black Holes: Event Horizons & Photon Spheres' },
    intro: { sk: 'Fyzika extrémnej gravitácie, kde úniková rýchlosť presahuje rýchlosť svetla.', en: 'Explore the Schwarzschild radius, photon spheres, and gravitational time slowing.' },
    objectives: [
      { sk: 'Poznať vzorec Schwarzschildovho polomeru R_s = 2GM/c².', en: 'Apply the Schwarzschild radius R_s = 2GM/c².' },
      { sk: 'Odlíšiť horizont udalostí od fotónovej sféry (1.5 R_s).', en: 'Distinguish the event horizon from the 1.5 R_s photon sphere.' },
    ],
    content: {
      sk: 'Ak je hmota stlačená do polomeru menšieho než Schwarzschildov polomer R_s = 2GM/c², úniková rýchlosť dosiahne rýchlosť svetla. Hranica sa volá horizont udalostí — zvnútra neunikne ani svetlo.\n\nVo vzdialenosti 1.5 R_s leží fotónová sféra, kde fotóny obiehajú čiernu dieru po nestabilných kruhoch.',
      en: 'Inside R_s = 2GM/c², escape velocity exceeds light speed—this boundary is the event horizon. At 1.5 R_s, light can briefly orbit inside the photon sphere.',
    },
    terms: [
      { term: { sk: 'Horizont udalostí', en: 'Event Horizon' }, definition: { sk: 'Jednosmerná hranica časopriestoru okolo čiernej diery, spoza ktorej nemožno vyslať signál ani svetlo.', en: 'No-return spacetime boundary around a black hole.' } },
    ],
    facts: [
      { sk: 'Ak by sa Slnko stlačilo na čiernu dieru, jeho horizont by mal polomer iba ~2.95 km.', en: 'A solar-mass black hole would have a Schwarzschild radius of ~2.95 km.' },
      { sk: 'Čierne diery nevysávajú vesmír ako vysávač — ďaleko od horizontu fungujú ako bežná gravitácia rovnakej hmotnosti.', en: 'Far from the horizon, a black hole exerts ordinary Newtonian gravity.' },
    ],
    practicalTask: { sk: 'Spustite interaktívny model Čiernych dier v Laboratóriu Orion.', en: 'Adjust black hole mass and radius ratio in Orion Lab.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Čierne diery Lab', en: 'Black Hole Lab' } },
    summary: { sk: 'Čierne diery nie sú diery v plátne, ale najkompaktnejšie gravitačné objekty vesmíru.', en: 'Black holes are extreme relativistic spacetime geometries.' },
    quiz: [
      {
        question: { sk: 'Čo definuje horizont udalostí (Schwarzschildov polomer) čiernej diery?', en: 'What defines a black hole’s event horizon?' },
        options: [{ sk: 'Hranicu, kde úniková rýchlosť dosahuje rýchlosť svetla c', en: 'Boundary where escape speed equals c' }, { sk: 'Teplotu 0 °C', en: '0 °C boundary' }, { sk: 'Okraj slnečnej atmosféry', en: 'Solar corona' }, { sk: 'Miesto bez gravitácie', en: 'Zero-gravity point' }],
        correctIndex: 0,
        explanation: { sk: 'Zvnútra R_s nedokáže uniknúť žiadna častica ani žiarenie.', en: 'Nothing—not even photons—can escape from inside R_s.' },
      },
      {
        question: { sk: 'Čo by sa stalo s obežnou dráhou Zeme, ak by sa Slnko zázračne zmenilo na čiernu dieru rovnakej hmotnosti (1 M☉)?', en: 'What would happen to Earth’s orbit if the Sun instantaneously became a 1 M☉ black hole?' },
        options: [{ sk: 'Zem by bola okamžite vtiahnutá', en: 'Earth would be sucked in immediately' }, { sk: 'Obežná dráha Zeme by ostala nezmenená (zhaslo by len svetlo a teplo)', en: 'Earth’s orbit would remain unchanged, though cold and dark' }, { sk: 'Zem by odletela z galaxie', en: 'Earth would fly away' }, { sk: 'Mesiac by zmizol', en: 'Moon disappears' }],
        correctIndex: 1,
        explanation: { sk: 'Vo vzdialenosti 1 AU ostáva gravitačný potenciál pre 1 M☉ úplne rovnaký.', en: 'External gravitational field depends only on total mass at 1 AU.' },
      },
      {
        question: { sk: 'Kde sa okolo nerotujúcej čiernej diery nachádza tzv. fotónová sféra?', en: 'Where is the photon sphere around a non-rotating black hole?' },
        options: [{ sk: 'Vo vzdialenosti 1.5 R_s', en: 'At 1.5 R_s' }, { sk: 'Vnútri 0.1 R_s', en: 'At 0.1 R_s' }, { sk: 'Vo vzdialenosti 100 AU', en: 'At 100 AU' }, { sk: 'Na Zemi', en: 'On Earth' }],
        correctIndex: 0,
        explanation: { sk: 'Vo vzdialenosti 1.5 R_s môžu svetelné lúče kruhovo obiehať okolo čiernej diery.', en: 'Unstable circular photon orbits sit at r = 1.5 R_s.' },
      },
    ],
  },
  {
    id: 54,
    courseId: 6,
    fieldId: 'relativisticka-astrofyzika',
    title: { sk: 'Gravitačné vlny a počúvanie zrážok čiernych dier', en: 'Gravitational Waves: Hearing Cosmic Collisions' },
    intro: { sk: 'Vlnenie časopriestoru zachytené laserovými interferometrami LIGO a Virgo.', en: 'Space-time ripples from merging black holes and neutron stars detected by LIGO/Virgo.' },
    objectives: [
      { sk: 'Vysvetliť ako laserový interferometer meria zmeny menšie než priemer protónu.', en: 'Explain laser interferometry sensitivity.' },
      { sk: 'Poznať prvé detekcie GW150914 a multi-posolskú astronómiu.', en: 'Recall GW150914 and kilonova multi-messenger events.' },
    ],
    content: {
      sk: 'Keď sa po špirále spoja dve čierne diery alebo neutrónové hviezdy, rozvlnia samotnú metriku časopriestoru rýchlosťou svetla. Tieto gravitačné vlny predpovedal Einstein v roku 1916.\n\nV roku 2015 observatóriá LIGO prvýkrát priamo zachytili zrážku dvoch čiernych dier (GW150914) vzdialených 1.3 miliardy rokov.',
      en: 'Merging compact binaries radiate spacetime ripples at speed c. In 2015, LIGO lasers directly measured two coalescing black holes (GW150914).',
    },
    terms: [
      { term: { sk: 'Gravitačná vlna', en: 'Gravitational Wave' }, definition: { sk: 'Priečne rozkmitanie metriky časopriestoru šíriace sa rýchlosťou svetla od zrýchlených hmôt.', en: 'Traveling ripple in spacetime curvature generated by accelerating masses.' } },
    ],
    facts: [
      { sk: 'LIGO deteguje natiahnutie 4 km ramien menšie než 1/10 000 priemeru jediného protónu.', en: 'LIGO senses mirror shifts smaller than 1/10,000th a proton width.' },
      { sk: 'Zrážka neutrónových hviezd GW170817 sa zachytila gravitačnými vlnami aj opticky.', en: 'GW170817 united gravitational-wave and electromagnetic observations.' },
    ],
    practicalTask: { sk: 'Pozrite si sekciu Digitálna knižnica v Akadémii.', en: 'Browse recent physics notes in the Digital Library.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'library', label: { sk: 'Knižnica Akadémie', en: 'Academy Library' } },
    summary: { sk: 'Gravitačné vlny otvorili úplne nové „sluchové“ okno do vesmíru nezávislé od svetla.', en: 'Gravitational-wave astronomy lets humanity hear invisible cosmic mergers.' },
    quiz: [
      {
        question: { sk: 'Čo v skutočnosti rozozvučalo laserové ramená detektora LIGO v roku 2015 (GW150914)?', en: 'What produced the first direct LIGO detection GW150914?' },
        options: [{ sk: 'Zrážka a splynutie dvoch čiernych dier', en: 'Merger of two colliding black holes' }, { sk: 'Zemetrasenie v Atlantiku', en: 'Atlantic earthquake' }, { sk: 'Prelet kométy Halley', en: 'Halley’s comet' }, { sk: 'Zatmenie Mesiaca', en: 'Lunar eclipse' }],
        correctIndex: 0,
        explanation: { sk: 'Zrážka ~36 M☉ a ~29 M☉ čiernych dier vyžiarila ~3 M☉ energie do gravitačných vĺn.', en: 'Two ~30 M☉ black holes merged, radiating ~3 M☉ as spacetime ripples.' },
      },
      {
        question: { sk: 'Akou rýchlosťou sa šíria gravitačné vlny vákuom?', en: 'How fast do gravitational waves travel through space?' },
        options: [{ sk: 'Rýchlosťou zvuku', en: 'Speed of sound' }, { sk: 'Rýchlosťou svetla c', en: 'Speed of light c' }, { sk: '10 km/s', en: '10 km/s' }, { sk: 'Nekonečne rýchlo', en: 'Infinite' }],
        correctIndex: 1,
        explanation: { sk: 'Spoločne pozorovaná udalosť GW170817 potvrdila rovnakú rýchlosť c ako gama žiarenie.', en: 'GW170817 proved gravitational waves travel at speed c.' },
      },
      {
        question: { sk: 'Akým prístrojom zachytáva LIGO miniatúrne natiahnutie časopriestoru?', en: 'What device detects passing gravitational waves at LIGO?' },
        options: [{ sk: 'Dlhý laserový interferometer v tvare L', en: 'L-shaped laser interferometer' }, { sk: 'Mechanický barometer', en: 'Barometer' }, { sk: 'Rádiový magnet', en: 'Radio magnet' }, { sk: 'Šošovkový hľadáčik', en: 'Finder lens' }],
        correctIndex: 0,
        explanation: { sk: 'Porovnáva interferenciu laserových lúčov v dvoch 4-kilometrových kolmých ramenách.', en: 'Laser interference measures minute length changes between 4 km arms.' },
      },
    ],
  },
  {
    id: 55,
    courseId: 6,
    fieldId: 'kozmologia',
    title: { sk: 'Hubblov-Lemaîtrov zákon a rozpínanie vesmíru', en: 'Hubble-Lemaître Law & Cosmic Expansion' },
    intro: { sk: 'Prečo sa vzdialené galaxie vzďaľujú tým rýchlejšie, čím sú od nás ďalej.', en: 'How cosmic redshift reveals stretching space rather than galaxies flying through fixed voids.' },
    objectives: [
      { sk: 'Poznať vzťah v = H₀ · d a význam kozmologického červeného posunu.', en: 'Apply v = H₀·d and interpret cosmological redshift.' },
      { sk: 'Pochopiť, že rozpínanie nemá jediný geografický stred.', en: 'Explain why expansion has no unique center.' },
    ],
    content: {
      sk: 'Edwin Hubble a Georges Lemaître objavili, že spektrá vzdialených galaxií sú posunuté do červena úmerne ich vzdialenosti (v = H₀·d).\n\nNerozpínajú sa však galaxie „do prázdna“ z jedného bodu — zväčšuje sa samotná metrika priestoru medzi kopami galaxií všade naraz.',
      en: 'Receding galaxies follow v = H₀·d because spacetime itself expands everywhere, stretching photon wavelengths into cosmological redshift.',
    },
    terms: [
      { term: { sk: 'Kozmologický červený posun (z)', en: 'Cosmological Redshift' }, definition: { sk: 'Natiahnutie vlnovej dĺžky letiacich fotónov v dôsledku rozpínania samotného vesmíru.', en: 'Stretching of photon wavelengths by expanding spacetime.' } },
    ],
    facts: [
      { sk: 'Hodnota Hubblovej konštanty H₀ je približne 67 až 73 km/s na megaparsek.', en: 'Current H₀ measurements span ~67–73 km/s/Mpc.' },
      { sk: 'Vnútri Mliečnej cesty či našej Miestnej skupiny gravitácia víťazí nad rozpínaním vesmíru.', en: 'Local gravity overcomes cosmic expansion inside bound galaxies and clusters.' },
    ],
    practicalTask: { sk: 'Vypočítajte rýchlosť vzďaľovania galaxií v Laboratóriu Orion.', en: 'Explore Hubble constant & redshift in Orion Lab.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Hubblov zákon Lab', en: 'Hubble Lab' } },
    summary: { sk: 'Rozpínanie priestoru smerujúce späť v čase vedie k horúcemu hustému počiatku vesmíru.', en: 'Tracing cosmic expansion backward points to a hot dense early universe.' },
    quiz: [
      {
        question: { sk: 'Čo vyjadruje Hubblov-Lemaîtrov zákon v = H₀ · d?', en: 'What does the Hubble-Lemaître law v = H₀·d describe?' },
        options: [{ sk: 'Vzdialenejšie galaxie sa vzďaľujú úmerne väčšou rýchlosťou', en: 'Galaxies recede faster in proportion to their distance' }, { sk: 'Rýchlosť vetra na Jupitery', en: 'Jupiter wind speeds' }, { sk: 'Zmenu jasnosti Slnka', en: 'Solar brightness' }, { sk: 'Hmotnosť planét', en: 'Planet masses' }],
        correctIndex: 0,
        explanation: { sk: 'Rýchlosť vzďaľovania rastie lineárne so vzdialenosťou v menšom červenom posune.', en: 'Recession speed scales proportionally with proper distance.' },
      },
      {
        question: { sk: 'Prečo sa od nás galaxia Andromeda (M31) naopak približuje napriek rozpínaniu vesmíru?', en: 'Why is Andromeda approaching us despite cosmic expansion?' },
        options: [{ sk: 'Miestna vzájomná gravitácia v Miestnej skupine je silnejšia než rozpínanie na krátkej škále', en: 'Mutual gravity within the Local Group overcomes expansion locally' }, { sk: 'Ide o hviezdu', en: 'It is a star' }, { sk: 'Odrazila sa od Mesiaca', en: 'Bounced off Moon' }, { sk: 'Chyba merania', en: 'Error' }],
        correctIndex: 0,
        explanation: { sk: 'Kozmické rozpínanie prevláda až na veľkých vzdialenostiach mimo viazaných kôp.', en: 'Expansion dominates only beyond gravitationally bound groups.' },
      },
      {
        question: { sk: 'Kde vo vesmíre sa nachádza stred Veľkého tresku a rozpínania?', en: 'Where is the geometric center of cosmic expansion?' },
        options: [{ sk: 'V súhvezdí Strelca', en: 'In Sagittarius' }, { sk: 'Na Zemi', en: 'On Earth' }, { sk: 'Nikde konkrétne — rozpína sa každý bod priestoru rovnako', en: 'Everywhere—all space expands uniformly without a center' }, { sk: 'Za Saturnom', en: 'Past Saturn' }],
        correctIndex: 2,
        explanation: { sk: 'Každý pozorovateľ kdekoľvek vo vesmíre vidí vzdialené galaxie vzďaľovať sa rovnako.', en: 'Expansion is homogeneous with no privileged center.' },
      },
    ],
  },
  {
    id: 56,
    courseId: 6,
    fieldId: 'kozmologia',
    title: { sk: 'Veľký tresk a prvé minúty vesmíru', en: 'The Big Bang & Primordial Nucleosynthesis' },
    intro: { sk: 'Od kvark-gluónovej polievky po prvé jadrá vodíka a hélia za prvých 20 minút.', en: 'Tracing cosmic cooling from the hot early plasma through the first atomic nuclei.' },
    objectives: [
      { sk: 'Poznať základné etapy raného vesmíru (inflácia, nukleosyntéza, rekombinácia).', en: 'Outline inflation, nucleosynthesis, and recombination.' },
      { sk: 'Vysvetliť pôvod prvotných prvkov H, He a Li.', en: 'Explain primordial H, He, and trace Li abundances.' },
    ],
    content: {
      sk: 'Pred ~13.8 miliardami rokov bol pozorovateľný vesmír v extrémne horúcom a hustom stave (Veľký tresk). V prvých sekundách dominovala žiarivá plazma kvarkov a leptónov.\n\nMedzi 3. a 20. minútou klesla teplota natoľko, že sa sformovalo približne 75 % vodíka a 25 % hélia podľa hmotnosti — takmer presne to, čo dnes meriame v najstarších oblakoch.',
      en: 'Around 13.8 Gyr ago, the universe expanded and cooled from a hot dense plasma. Primordial nucleosynthesis (3–20 min) produced ~75% hydrogen and ~25% helium by mass.',
    },
    terms: [
      { term: { sk: 'Primordiálna nukleosyntéza', en: 'Big Bang Nucleosynthesis' }, definition: { sk: 'Vznik najľahších jadier (vodík, deutérium, hélium, lítium) v prvých minútach po Veľkom tresku.', en: 'Formation of light nuclei H, He, and Li during the first 20 cosmic minutes.' } },
    ],
    facts: [
      { sk: 'Ťažšie prvky ako uhlík, kyslík a železo nevznikli pri Veľkom tresku, ale až neskôr v hviezdach.', en: 'Carbon, oxygen, and iron formed millions of years later inside stars.' },
      { sk: 'Vek vesmíru 13.797 ± 0.023 miliardy rokov určila družica Planck.', en: 'Planck satellite measurements date the universe to ~13.8 billion years.' },
    ],
    practicalTask: { sk: 'Otvorte Digitálnu knižnicu pre prehľad kozmologických vzťahov.', en: 'Review cosmological equations in the Academy Library.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'library', label: { sk: 'Kozmologické vzorce', en: 'Cosmology Formulas' } },
    summary: { sk: 'Pomer 75 % vodíka a 25 % hélia je jedným z najsilnejších pilierov modelu Veľkého tresku.', en: 'Measured light-element ratios precisely confirm Big Bang predictions.' },
    quiz: [
      {
        question: { sk: 'Aký bol približný vek vesmíru od Veľkého tresku podľa súčasných meraní?', en: 'What is the measured age of the universe?' },
        options: [{ sk: '4.6 miliardy rokov', en: '4.6 Gyr' }, { sk: 'Približne 13.8 miliardy rokov', en: 'About 13.8 billion years' }, { sk: '100 miliónov rokov', en: '100 Myr' }, { sk: '50 miliárd rokov', en: '50 Gyr' }],
        correctIndex: 1,
        explanation: { sk: '4.6 mld. rokov má Slnečná sústava; samotný vesmír má ~13.8 mld. rokov.', en: 'Solar System is 4.6 Gyr; universe is ~13.8 Gyr.' },
      },
      {
        question: { sk: 'Ktoré dva prvky dominovali po prvých 20 minútach existencie vesmíru?', en: 'Which two elements dominated after the first 20 minutes?' },
        options: [{ sk: 'Železo a kremík', en: 'Iron and silicon' }, { sk: 'Vodík (~75 %) a hélium (~25 %)', en: 'Hydrogen (~75%) and Helium (~25%)' }, { sk: 'Kyslík a zlato', en: 'Oxygen and gold' }, { sk: 'Uhlík a dusík', en: 'Carbon and nitrogen' }],
        correctIndex: 1,
        explanation: { sk: 'Primordiálna nukleosyntéza vytvorila takmer výhradne vodík a hélium.', en: 'Light-element fusion yielded roughly 3:1 H-to-He mass ratio.' },
      },
      {
        question: { sk: 'Kde vznikla väčšina prvkov ťažších než lítium (uhlíka, kyslíka, železa)?', en: 'Where did elements heavier than lithium originate?' },
        options: [{ sk: 'Priamo počas Veľkého tresku', en: 'Big Bang' }, { sk: 'Až neskôr jadrovou fúziou vo hviezdach a pri supernovách', en: 'Later in stellar cores and supernovae' }, { sk: 'V zemskej kôre', en: 'Earth’s crust' }, { sk: 'Na prstencoch Saturnu', en: 'Saturn rings' }],
        correctIndex: 1,
        explanation: { sk: 'Rané ochladenie bolo prirýchle na tvorbu ťažkých jadier.', en: 'Rapid cosmic cooling halted primordial fusion after helium/lithium.' },
      },
    ],
  },
  {
    id: 57,
    courseId: 6,
    fieldId: 'kozmologia',
    title: { sk: 'Kozmické mikrovlnné pozadie (CMB): ozvena počiatku', en: 'Cosmic Microwave Background (CMB)' },
    intro: { sk: 'Najstaršie svetlo vo vesmíre uvoľnené 380 000 rokov po Veľkom tresku.', en: 'The universe’s baby picture released 380,000 years after the Big Bang.' },
    objectives: [
      { sk: 'Vysvetliť obdobie rekombinácie a sprehľadnenia vesmíru.', en: 'Explain recombination when neutral atoms formed.' },
      { sk: 'Poznať teplotu CMB (2.725 K) a význam drobných fluktuácií.', en: 'Interpret the 2.725 K blackbody spectrum and anisotropies.' },
    ],
    content: {
      sk: 'Prvých 380 000 rokov bol vesmír hustou nepriesvitnou hmlou voľných elektrónov a fotónov. Keď ochladol pod ~3 000 K, elektróny sa spojili s protónmi do neutrálneho vodíka a svetlo sa uvoľnilo.\n\nRozpínanie natiahlo toto svetlo do mikrovlnného pásma s teplotou iba 2.725 K.',
      en: 'At ~380,000 years (recombination, ~3,000 K), neutral atoms formed and freed trapped photons. Expansion cooled this glow to today’s 2.725 K microwave background.',
    },
    terms: [
      { term: { sk: 'CMB (Reliktné žiarenie)', en: 'Cosmic Microwave Background' }, definition: { sk: 'Tepelné žiarenie zostávajúce z éry rekombinácie s dnešnou teplotou 2.725 K.', en: 'Fossil 2.725 K thermal glow from recombination.' } },
    ],
    facts: [
      { sk: 'Teplotné rozdiely CMB na úrovni 1 ku 100 000 boli zárodkami budúcich galaxií.', en: 'Tiny ~10^-5 temperature ripples grew into today’s galaxies.' },
      { sk: 'CMB náhodne zachytili Arno Penzias a Robert Wilson v roku 1964.', en: 'Penzias and Wilson discovered the isotropic microwave glow in 1964.' },
    ],
    practicalTask: { sk: 'Vyskúšajte Planckovu krivku žiarenia v Laboratóriu Orion.', en: 'Inspect blackbody curves in Orion Lab’s Spectrum tool.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Planckova krivka', en: 'Planck Lab' } },
    summary: { sk: 'Mapa CMB je detailnou snímkou štruktúry raného vesmíru spred 13.8 miliárd rokov.', en: 'CMB anisotropies map density seeds in the infant cosmos.' },
    quiz: [
      {
        question: { sk: 'Akú približnú teplotu má dnes kozmické mikrovlnné pozadie (CMB)?', en: 'What is the present temperature of the CMB?' },
        options: [{ sk: '2.725 K (necelé tri kelviny nad absolútnou nulou)', en: '2.725 K' }, { sk: '5 800 K', en: '5,800 K' }, { sk: '300 K', en: '300 K' }, { sk: '1 000 000 K', en: '1,000,000 K' }],
        correctIndex: 0,
        explanation: { sk: 'Pôvodných ~3 000 K sa rozpínaním ochladilo asi 1 100-násobne na 2.725 K.', en: 'Expansion redshifted ~3,000 K light by z≈1100 down to 2.725 K.' },
      },
      {
        question: { sk: 'Čo sa stalo vo vesmíre vo veku ~380 000 rokov (rekombinácia)?', en: 'What occurred during recombination at ~380,000 years?' },
        options: [{ sk: 'Elektróny a protóny vytvorili neutrálny vodík a vesmír sa stal priehľadným pre svetlo', en: 'Neutral atoms formed, making the universe transparent to photons' }, { sk: 'Vznikla Zem', en: 'Earth formed' }, { sk: 'Vybuchli všetky čierne diery', en: 'Black holes vanished' }, { sk: 'Skončila gravitácia', en: 'Gravity ended' }],
        correctIndex: 0,
        explanation: { sk: 'Voľné fotóny odvtedy letia vesmírom ako CMB.', en: 'Decoupled photons have streamed freely ever since.' },
      },
      {
        question: { sk: 'Ktorú budúcu štruktúru predpovedali nepatrné teplotné fluktuácie v mape CMB?', en: 'What did tiny temperature fluctuations in the CMB seed?' },
        options: [{ sk: 'Rozloženie galaxií a kôp galaxií', en: 'Clusters and cosmic filaments' }, { sk: 'Počasie na Venuši', en: 'Venus weather' }, { sk: 'Fázy Mesiaca', en: 'Moon phases' }, { sk: 'Magnetizmus Zeme', en: 'Earth’s core' }],
        correctIndex: 0,
        explanation: { sk: 'Mierne hustejšie oblasti sa pôsobením gravitácie zhlukli do dnešných galaxií.', en: 'Slightly denser ripples collapsed into today’s galaxies.' },
      },
    ],
  },
  {
    id: 58,
    courseId: 6,
    fieldId: 'kozmologia',
    title: { sk: 'Tmavá energia a zrýchľujúce sa rozpínanie (ΛCDM)', en: 'Dark Energy & Accelerated Expansion (ΛCDM)' },
    intro: { sk: 'Prekvapivý objav z roku 1998: vesmír nielenže rastie, ale sa rozpína čoraz rýchlejšie.', en: 'Why cosmic expansion has been accelerating over the past ~5 billion years.' },
    objectives: [
      { sk: 'Poznať energetické zloženie vesmíru (~68 % tmavá energia, ~27 % tmavá hmota, ~5 % atómy).', en: 'Recall the cosmic energy budget (~68% dark energy, ~27% dark matter, ~5% baryons).' },
      { sk: 'Pochopiť prečo supernovy Ia odhalili zrýchlenie expanzie.', en: 'Understand how Type Ia supernovae revealed acceleration.' },
    ],
    content: {
      sk: 'Astronómovia dlho očakávali, že gravitácia hmoty bude rozpínanie vesmíru postupne brzdiť. Merania vzdialených supernov typu Ia v roku 1998 však ukázali opak — expanzia sa už vyše 5 miliárd rokov zrýchľuje.\n\nZodpovednú zložku nazývame tmavá energia (Λ).',
      en: 'Contrary to expectations of gravitational braking, distant Type Ia supernovae look dimmer than predicted, showing expansion accelerated under dark energy (~68% of cosmic energy).',
    },
    terms: [
      { term: { sk: 'Tmavá energia (Λ)', en: 'Dark Energy' }, definition: { sk: 'Vlastnosť priestoru s odpudivým efektom poháňajúca zrýchlenú expanziu vesmíru (~68 % energie vesmíru).', en: 'Unknown vacuum-like component driving accelerated expansion (~68%).' } },
    ],
    facts: [
      { sk: 'Všetka bežná hmota hviezd, planét a nás samých tvorí iba okolo 5 % energetického rozpočtu vesmíru.', en: 'Ordinary atomic matter contributes less than 5% of total cosmic energy.' },
      { sk: 'Teleskop Euclid (ESA) presne mapuje vplyv tmavej hmoty a tmavej energie na miliardách galaxií.', en: 'ESA’s Euclid mission maps dark energy across billions of galaxies.' },
    ],
    practicalTask: { sk: 'Preskúmajte študijný odbor Kozmológia v Akadémii.', en: 'Explore the Cosmology field card in Study Fields.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'fields', label: { sk: 'Odbor Kozmológia', en: 'Cosmology Field' } },
    summary: { sk: 'Model ΛCDM úspešne spája CMB, veľkorozmerovú štruktúru aj pozorovanú expanziu.', en: 'ΛCDM combines dark energy and cold dark matter to explain cosmic history.' },
    quiz: [
      {
        question: { sk: 'Približne aké percento energetickej bilancie vesmíru tvorí bežná atómová hmota?', en: 'Approximately what fraction of total cosmic energy is ordinary atomic matter?' },
        options: [{ sk: '95 %', en: '95%' }, { sk: 'Okolo 5 %', en: 'About 5%' }, { sk: '50 %', en: '50%' }, { sk: '0.001 %', en: '0.001%' }],
        correctIndex: 1,
        explanation: { sk: '~68 % tvorí tmavá energia, ~27 % tmavá hmota a iba ~5 % atómy.', en: 'Roughly 68% dark energy, 27% dark matter, and ~5% baryonic matter.' },
      },
      {
        question: { sk: 'Čo v roku 1998 prekvapujúco odhalili pozorovania vzdialených supernov typu Ia?', en: 'What surprise did 1998 Type Ia supernova surveys uncover?' },
        options: [{ sk: 'Rozpínanie vesmíru sa zrýchľuje', en: 'Expansion of the universe is accelerating' }, { sk: 'Vesmír sa zmršťuje', en: 'Universe is contracting' }, { sk: 'Svetlo sa zastavilo', en: 'Light stopped' }, { sk: 'Hviezdy sú nesmrteľné', en: 'Stars live forever' }],
        correctIndex: 0,
        explanation: { sk: 'Za objav zrýchlenej expanzie bola udelená Nobelova cena za fyziku (2011).', en: 'The discovery earned the 2011 Nobel Prize in Physics.' },
      },
      {
        question: { sk: 'Ako označujeme najrozšírenejší súčasný štandardný model kozmológie?', en: 'What is the standard cosmological model called?' },
        options: [{ sk: 'Geocentrický model', en: 'Geocentric model' }, { sk: 'ΛCDM (Lambda-CDM)', en: 'ΛCDM (Lambda Cold Dark Matter)' }, { sk: 'Plochý disk', en: 'Flat disk' }, { sk: 'Ptolemaiov cyklus', en: 'Ptolemaic cycle' }],
        correctIndex: 1,
        explanation: { sk: 'Λ zastupuje kozmologickú konštantu (tmavú energiu) a CDM studenú tmavú hmotu.', en: 'Λ represents dark energy; CDM represents cold dark matter.' },
      },
    ],
  },
  {
    id: 59,
    courseId: 6,
    fieldId: 'astrofyzika',
    title: { sk: 'Kvantová fyzika v srdci hviezd a degenerovaná hmota', en: 'Quantum Physics in Stars & Degenerate Matter' },
    intro: { sk: 'Prečo tunelový jav umožňuje fúziu na Slnku a čo drží bielych trpaslíkov pred kolapsom.', en: 'How quantum tunneling enables solar fusion and Pauli exclusion supports white dwarfs.' },
    objectives: [
      { sk: 'Vysvetliť kvantové tunelovanie protónov pri teplote Slnka.', en: 'Explain quantum tunneling through the Coulomb barrier.' },
      { sk: 'Rozlíšiť klasický tepelný tlak od degenerovaného elektrónového tlaku.', en: 'Distinguish thermal pressure from electron degeneracy pressure.' },
    ],
    content: {
      sk: 'Jadrová fúzia na Slnku by klasickou fyzikou pri 15 miliónoch K nenastala — protóny by sa odpudzovali. Kvantové tunelovanie im však dovoľuje preniknúť cez elektrickú bariéru.\n\nV bielych trpaslíkoch zase Pauliho vylučovací princíp bráni elektrónom obsadiť rovnaký kvantový stav a vytvára teplotne nezávislý degenerovaný tlak.',
      en: 'Protons fuse at solar temperatures via quantum tunneling. In white dwarfs, Pauli exclusion prevents electrons from sharing states, producing temperature-independent degeneracy pressure.',
    },
    terms: [
      { term: { sk: 'Kvantové tunelovanie', en: 'Quantum Tunneling' }, definition: { sk: 'Jav kvantovej mechaniky dovoľujúci častici preniknúť energetickou bariérou bez klasického prekonania.', en: 'Quantum traversal of a potential barrier insurmountable classically.' } },
    ],
    facts: [
      { sk: 'Kvantová mechanika vysvetľuje aj diskrétne absorpčné a emisné čiary chemických prvkov v spektre hviezd.', en: 'Atomic electron transitions produce discrete spectral fingerprints.' },
      { sk: 'Biely trpaslík sa pri strate hmoty zväčšuje a pri pribúdaní hmoty zmenšuje.', en: 'Adding mass causes a white dwarf to shrink in radius.' },
    ],
    practicalTask: { sk: 'Prečítajte si výklad pre expertnú úroveň v tejto lekcii.', en: 'Switch to Expert Depth at the top of this lesson to examine the physical equations.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'courses', label: { sk: 'Odborná úroveň', en: 'Expert Level' } },
    summary: { sk: 'Mikrosvet kvantovej mechaniky priamo riadi životný cyklus najväčších telies v galaxiách.', en: 'Microscopic quantum laws shape macroscopic stellar lifecycles.' },
    quiz: [
      {
        question: { sk: 'Ktorý kvantový jav umožňuje protónom v jadre Slnka spojiť sa napriek elektrickému odpudzovaniu?', en: 'Which quantum effect lets solar protons fuse despite electrical repulsion?' },
        options: [{ sk: 'Kvantové tunelovanie', en: 'Quantum tunneling' }, { sk: 'Optický lom', en: 'Refraction' }, { sk: 'Slapové trenie', en: 'Tidal friction' }, { sk: 'Dopplerov efekt', en: 'Doppler shift' }],
        correctIndex: 0,
        explanation: { sk: 'Vlnová povaha častíc im dáva nenulovú pravdepodobnosť preniknúť Coulombovou bariérou.', en: 'Matter-wave nature allows tunneling through the Coulomb barrier.' },
      },
      {
        question: { sk: 'Aký tlak drží bieleho trpaslíka pred zrútením aj po tom, čo vychladne?', en: 'What supports a white dwarf even after cooling?' },
        options: [{ sk: 'Tlak horúceho vodíka', en: 'Hot hydrogen gas' }, { sk: 'Elektrónový degenerovaný tlak (Pauliho princíp)', en: 'Electron degeneracy pressure (Pauli exclusion)' }, { sk: 'Odstredivá sila planét', en: 'Planetary spin' }, { sk: 'Slnečný vietor', en: 'Solar wind' }],
        correctIndex: 1,
        explanation: { sk: 'Elektróny nemôžu obsadiť rovnaký kvantový stav a tlačia proti gravitácii.', en: 'Degenerate electrons resist further compression.' },
      },
      {
        question: { sk: 'Čo v spektre hviezdy odhaľuje kvantové preskoky elektrónov medzi hladinami?', en: 'What spectral feature records electron transitions between atomic levels?' },
        options: [{ sk: 'Ostré emisné a absorpčné čiary prvkov', en: 'Discrete emission and absorption lines' }, { sk: 'Dúha na Mesiaci', en: 'Lunar halos' }, { sk: 'Slnko na obzore', en: 'Horizon flattening' }, { sk: 'Rozmazanie seeingom', en: 'Seeing blur' }],
        correctIndex: 0,
        explanation: { sk: 'Každý chemický prvok má jedinečné energetické hladiny a čiary.', en: 'Distinct orbital levels yield unique atomic spectral lines.' },
      },
    ],
  },
  {
    id: 60,
    courseId: 6,
    fieldId: 'kozmologia',
    title: { sk: 'Otvorené otázky kozmológie a budúcnosť vesmíru', en: 'Open Questions & The Fate of the Universe' },
    intro: { sk: 'Napätie Hubblovej konštanty, povaha temnej hmoty a ďaleké scenáre vývoja kozmu.', en: 'The Hubble tension, particle dark matter searches, and distant cosmic futures.' },
    objectives: [
      { sk: 'Poznať rozdiel medzi meraním H₀ zo skorého (CMB) a lokálneho vesmíru.', en: 'Understand the Hubble tension between early CMB and local distance ladders.' },
      { sk: 'Zhodnotiť vedeckú pokoru pri otvorených otázkach vedy.', en: 'Distinguish established measurements from active frontier hypotheses.' },
    ],
    content: {
      sk: 'Moderná veda otvorene priznáva, čo ešte presne nevieme: zloženie častíc tmavej hmoty, presný pôvod tmavej energie ani prečo hodnota H₀ zo CMB (~67.4) nesúhlasí celkom s lokálnymi cefeidami (~73).\n\nAk tmavá energia ostane stála, galaxie za našou Miestnou skupinou sa časom vzďalia za kozmický horizont (Tepelná smrť / Veľký chlad).',
      en: 'Active cosmology investigates dark matter particles, dark energy physics, and the H₀ tension (~67.4 early vs ~73 local). Under persistent Λ expansion, cosmic structures eventually freeze into Cold/Heat Death.',
    },
    uncertaintyNote: {
      sk: 'Modely ďalekej budúcnosti vesmíru aj podstata tmavej energie sú predmetom aktívneho vedeckého výskumu a budúcich meraní (JWST, Euclid, Vera Rubin Observatory).',
      en: 'Long-term cosmic evolution depends on whether dark energy remains constant or evolves.',
    },
    terms: [
      { term: { sk: 'Hubblovo napätie', en: 'Hubble Tension' }, definition: { sk: 'Štatisticky významný rozdiel medzi meraním expanzie z CMB a z blízkych štandardných sviečok.', en: 'Discrepancy between early-CMB and local-distance H₀ measurements.' } },
    ],
    facts: [
      { sk: 'Otvorené otázky neznamenajú, že veda zlyhala — naopak sú motorom nových objavov a misií.', en: 'Open discrepancies signal potential new physics waiting to be uncovered.' },
      { sk: 'Pravdivé označenie neistôt je základom vedeckej integrity v Akadémii Orion.', en: 'Explicitly separating confirmed facts from open questions defines scientific rigor.' },
    ],
    practicalTask: { sk: 'Vyskúšajte si zmenu H₀ od 55 do 85 v Laboratóriu Orion.', en: 'Compare different H₀ scenarios inside Orion Lab.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Test H₀ v Lab', en: 'H₀ Test Lab' } },
    summary: { sk: 'Kozmológia zostáva jednou z najvzrušujúcejších oblastí ľudskej zvedavosti.', en: 'Cosmology bridges precision data with humanity’s deepest questions.' },
    quiz: [
      {
        question: { sk: 'Čo vyjadruje pojem „Hubblovo napätie“ v dnešnej astrofyzike?', en: 'What is the "Hubble tension" in modern cosmology?' },
        options: [{ sk: 'Rozdiel medzi rýchlosťou rozpínania odvodenou z CMB (~67) a z miestnych galaxií (~73)', en: 'Discrepancy between CMB (~67) and local (~73) expansion measurements' }, { sk: 'Napätie elektriny na stanici ISS', en: 'ISS voltage' }, { sk: 'Ťah ďalekohľadu', en: 'Scope torque' }, { sk: 'Slapové napätie Mesiaca', en: 'Lunar tide' }],
        correctIndex: 0,
        explanation: { sk: 'Rozdiel presahuje meraciu neistotu a naznačuje buď skryté systematické vplyvy alebo novú fyziku.', en: 'The statistical mismatch drives fresh checks of distance ladders and early physics.' },
      },
      {
        question: { sk: 'Ktorý vývoj vesmíru je najpravdepodobnejší pri pretrvávaní konštantnej tmavej energie?', en: 'Which long-term fate follows a constant cosmological constant Λ?' },
        options: [{ sk: 'Pokračujúce zrýchľujúce rozpínanie a postupné ochladzovanie vesmíru', en: 'Continued accelerated expansion and gradual cooling' }, { sk: 'Zajtra sa vesmír zastaví', en: 'Immediate halt tomorrow' }, { sk: 'Slnko pohltí celú Mliečnu cestu', en: 'Sun swallows Milky Way' }, { sk: 'Okamžitý návrat do roku 1900', en: 'Time reversal' }],
        correctIndex: 0,
        explanation: { sk: 'Hviezdy postupne dohoria a vzdialené kopy uniknú za náš pozorovateľný horizont.', en: 'Distant galaxies drift beyond observability as stars slowly fade.' },
      },
      {
        question: { sk: 'Ako by mal vedec prezentovať model, ktorý zatiaľ nemáme plne potvrdený dátami?', en: 'How should scientific hypotheses be communicated when data remain incomplete?' },
        options: [{ sk: 'Jasne uviesť mieru neistoty a obmedzenia modelu', en: 'Explicitly state uncertainty ranges and model limits' }, { sk: 'Vydávať odhad za stopercentný fakt', en: 'Claim absolute certainty' }, { sk: 'Zatajiť chybové úsečky', en: 'Hide error bars' }, { sk: 'Nepoužívať žiadne merania', en: 'Avoid data' }],
        correctIndex: 0,
        explanation: { sk: 'Otvorené uvedenie neistôt je základom vedeckej metódy.', en: 'Transparently reporting uncertainty is essential to scientific honesty.' },
      },
    ],
  },
];
