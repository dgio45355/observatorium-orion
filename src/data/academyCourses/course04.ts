import { AcademyLesson } from '../../types/academy';

export const LESSONS_COURSE_04: AcademyLesson[] = [
  {
    id: 31,
    courseId: 4,
    fieldId: 'hviezdna-evolucia',
    title: { sk: 'Zrod hviezd v molekulárnych mračnách', en: 'Star Birth in Molecular Clouds' },
    intro: { sk: 'Ako chladné prachoplynové hmloviny kolabujú do žiariacich protohviezd.', en: 'How cold molecular clouds collapse into luminous protostars.' },
    objectives: [
      { sk: 'Pochopiť Jeansovo kritérium gravitačného kolapsu.', en: 'Understand the Jeans criterion for collapse.' },
      { sk: 'Spojiť vznik hviezd s emisnými hmlovinami ako M42.', en: 'Connect star formation to nebulae like M42.' },
    ],
    content: {
      sk: 'Hviezdy sa rodia v chladných a hustých jadrách obrovských molekulárnych mračien. Keď hmotnosť zhluku presiahne Jeansovu medzu, gravitácia premôže tepelný tlak plynu.\n\nKolabujúci materiál vytvára akrečný disk a zohrieva jadro na milióny kelvinov, kým sa nespustí jadrová fúzia vodíka.',
      en: 'Stars form inside cold molecular clouds when gravity exceeds thermal pressure (Jeans mass), heating the core until hydrogen fusion ignites.',
    },
    terms: [
      { term: { sk: 'Protohviezda', en: 'Protostar' }, definition: { sk: 'Mladá hviezda v štádiu kontrakcie pred zapálením stabilnej fúzie.', en: 'Contracting young star prior to main-sequence hydrogen fusion.' } },
    ],
    facts: [
      { sk: 'Veľká hmlovina v Orióne (M42) je aktívna hviezdna pôrodnica vzdialená ~1 344 svetelných rokov.', en: 'The Orion Nebula (M42) is an active stellar nursery ~1,344 ly away.' },
      { sk: 'Hviezdokopy ako Plejády (M45) vznikli z jedného spoločného molekulárneho mračna.', en: 'Star clusters like the Pleiades formed from a single cloud.' },
    ],
    practicalTask: { sk: 'Vyhľadajte M42 a Plejády v Encyklopédii Orion.', en: 'Inspect M42 and Pleiades in the Orion Encyclopedia.' },
    practicalTaskTarget: { page: 'encyklopedia', encyclopediaCategory: 'hmloviny', label: { sk: 'Hmloviny v encyklopédii', en: 'Nebulae Encyclopedia' } },
    summary: { sk: 'Gravitačný kolaps premieňa potenciálnu energiu plynu na teplo potrebné pre fúziu.', en: 'Gravitational collapse heats gas cores to ignite nuclear fusion.' },
    quiz: [
      {
        question: { sk: 'Čo spúšťa kontrakciu molekulárneho mračna na protohviezdu?', en: 'What initiates molecular cloud collapse?' },
        options: [{ sk: 'Prevládnutie gravitácie nad vnútorným tlakom plynu', en: 'Gravity exceeding internal pressure' }, { sk: 'Slapové vlny Mesiaca', en: 'Lunar tides' }, { sk: 'Elektromagnetický výboj blesku', en: 'Lightning discharges' }, { sk: 'Zamrznutie vodíka na ľad', en: 'Solid hydrogen freezing' }],
        correctIndex: 0,
        explanation: { sk: 'Ak hmotnosť presiahne Jeansovu hmotnosť, mračno sa začne zrúcať vlastnou gravitáciou.', en: 'Above the Jeans mass, self-gravity drives collapse.' },
      },
      {
        question: { sk: 'Ktorý známy objekt zimnej oblohy je blízkou oblasťou zrodu nových hviezd?', en: 'Which winter sky object is a nearby star-forming region?' },
        options: [{ sk: 'Galaxia M31', en: 'M31 Galaxy' }, { sk: 'Hmlovina M42 v Orióne', en: 'Orion Nebula M42' }, { sk: 'Mesiac Európa', en: 'Europa moon' }, { sk: 'Krater Tycho', en: 'Tycho crater' }],
        correctIndex: 1,
        explanation: { sk: 'M42 obsahuje mladú trapezovú skupinu horúcich hviezd.', en: 'M42 hosts the young Trapezium OB stars.' },
      },
      {
        question: { sk: 'Ako sa nazýva objekt v počiatočnej fáze zmršťovania pred začiatkom vodíkovej fúzie?', en: 'What is a contracting pre-fusion star called?' },
        options: [{ sk: 'Biely trpaslík', en: 'White dwarf' }, { sk: 'Pulzar', en: 'Pulsar' }, { sk: 'Protohviezda', en: 'Protostar' }, { sk: 'Kvazar', en: 'Quasar' }],
        correctIndex: 2,
        explanation: { sk: 'Protohviezda ešte získava energiu najmä z gravitačnej kontrakcie.', en: 'Protostars are powered primarily by gravitational contraction.' },
      },
    ],
  },
  {
    id: 32,
    courseId: 4,
    fieldId: 'astrofyzika',
    title: { sk: 'Termojadrová fúzia a energia hviezd', en: 'Thermonuclear Fusion & Stellar Power' },
    intro: { sk: 'Prečo Slnko svieti miliardy rokov vďaka premene vodíka na hélium.', en: 'How proton-proton fusion powers stars for billions of years.' },
    objectives: [
      { sk: 'Poznať rovnicu E = Δm·c² v protón-protónovom cykle.', en: 'Connect E = Δm·c² to proton-proton fusion.' },
      { sk: 'Vysvetliť hydrostatickú rovnováhu hviezdy.', en: 'Explain stellar hydrostatic equilibrium.' },
    ],
    content: {
      sk: 'V jadre Slnka pri 15 miliónoch kelvinov sa štyri jadrá vodíka spájajú na jedno jadro hélia-4. Rozdiel hmotnosti Δm sa podľa E = Δm·c² mení na žiarenie.\n\nTlak žiarenia a plynu smerujúci von presne vyvažuje gravitáciu ťahajúcu hmotu dnu.',
      en: 'At 15 million K in the solar core, four protons fuse into Helium-4, converting lost mass Δm into energy via E = Δm·c², balancing gravity.',
    },
    terms: [
      { term: { sk: 'Hydrostatická rovnováha', en: 'Hydrostatic Equilibrium' }, definition: { sk: 'Rovnováha medzi gravitáciou smerujúcou do stredu a tlakom plynu a žiarenia smerujúcim von.', en: 'Balance between inward gravity and outward thermal/radiation pressure.' } },
    ],
    facts: [
      { sk: 'Slnko každú sekundu premení približne 600 miliónov ton vodíka na hélium.', en: 'The Sun fuses ~600 million tons of hydrogen into helium every second.' },
      { sk: 'Fotónu z jadra trvá státisíce rokov, kým prerazí hustou vrstvou až na fotosféru.', en: 'Core photons take ~100,000+ years to random-walk to the photosphere.' },
    ],
    practicalTask: { sk: 'Pozrite si fyzikálny model životnosti hviezd v Laboratóriu Orion.', en: 'Run the Stellar Life model in Orion Lab.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Život hviezd v Lab', en: 'Stellar Lab' } },
    summary: { sk: 'Fúzia v jadre drží hviezdy v dlhodobej stabilnej rovnováhe.', en: 'Core fusion keeps main-sequence stars in long-term equilibrium.' },
    quiz: [
      {
        question: { sk: 'Ktoré prvky sa priamo spájajú pri základnej fúzii na hlavnej postupnosti?', en: 'Which elements fuse on the main sequence?' },
        options: [{ sk: 'Vodík na hélium', en: 'Hydrogen into helium' }, { sk: 'Železo na zlato', en: 'Iron into gold' }, { sk: 'Uhlík na kremík', en: 'Carbon into silicon' }, { sk: 'Olovo na ortuť', en: 'Lead into mercury' }],
        correctIndex: 0,
        explanation: { sk: 'Hlavná postupnosť je definovaná stabilným spaľovaním vodíka na hélium v jadre.', en: 'Main-sequence stars fuse hydrogen into helium.' },
      },
      {
        question: { sk: 'Čo zabraňuje Slnku zrútiť sa pod vlastnou obrovskou gravitáciou?', en: 'What prevents the Sun from collapsing?' },
        options: [{ sk: 'Odstredivá sila planét', en: 'Planetary gravity' }, { sk: 'Vnútorný tlak horúceho plynu a žiarenia', en: 'Outward thermal & radiation pressure' }, { sk: 'Tuhé železné jadro', en: 'Solid iron core' }, { sk: 'Magnetické prstence', en: 'Magnetic rings' }],
        correctIndex: 1,
        explanation: { sk: 'Hydrostatická rovnováha drží hviezdu stabilnú.', en: 'Hydrostatic equilibrium balances gravity and pressure.' },
      },
      {
        question: { sk: 'Podľa akého známeho vzorca vzniká energia pri strate hmotnosti Δm?', en: 'Which relation governs energy release from mass defect?' },
        options: [{ sk: 'F = m·a', en: 'F = ma' }, { sk: 'T² = a³', en: 'T² = a³' }, { sk: 'E = Δm·c²', en: 'E = Δm·c²' }, { sk: 'V = I·R', en: 'V = IR' }],
        correctIndex: 2,
        explanation: { sk: 'Malá strata väzbovej hmotnosti uvoľňuje obrovskú energiu vďaka c².', en: 'Mass defect converts into energy multiplied by c².' },
      },
    ],
  },
  {
    id: 33,
    courseId: 4,
    fieldId: 'astrofyzika',
    title: { sk: 'Spektrá hviezd a klasifikácia OBAFGKM', en: 'Stellar Spectra & OBAFGKM Classification' },
    intro: { sk: 'Zistite, prečo majú hviezdy rôzne farby a ako spektrum odhaľuje ich teplotu.', en: 'Decode starlight color, surface temperature, and spectral absorption lines.' },
    objectives: [
      { sk: 'Zoradiť triedy O-B-A-F-G-K-M od najhorúcejších po najchladnejšie.', en: 'Order OBAFGKM classes from hottest to coolest.' },
      { sk: 'Vysvetliť Wienov posuvný zákon.', en: 'Explain Wien’s displacement law.' },
    ],
    content: {
      sk: 'Farba hviezdy prezrádza jej povrchovú teplotu. Najhorúcejšie modré hviezdy triedy O majú vyše 30 000 K, naše žlté Slnko (G2V) má ~5 772 K a chladné červené trpaslíky M pod 3 500 K.\n\nAbsorpčné čiary v atmosfére hviezdy prezrádzajú presné chemické zloženie.',
      en: 'Star color tracks photospheric temperature: hot blue O-stars (>30,000 K), yellow G2V Sun (~5,772 K), and cool red M-dwarfs (<3,500 K).',
    },
    terms: [
      { term: { sk: 'Spektrálna trieda', en: 'Spectral Class' }, definition: { sk: 'Zaradenie hviezdy podľa teploty a absorpčných čiar v poradí O-B-A-F-G-K-M.', en: 'Temperature/spectral sequence O-B-A-F-G-K-M.' } },
    ],
    facts: [
      { sk: 'Rigel v Orióne je modrý nadobor triedy B, zatiaľ čo Betelgeuse je červený nadobor triedy M.', en: 'Rigel is a blue B-type supergiant; Betelgeuse is a cool red M supergiant.' },
      { sk: 'Absorpčné čiary v spektre Slnka prvýkrát detailne zmeral Joseph von Fraunhofer.', en: 'Joseph von Fraunhofer cataloged dark solar absorption lines.' },
    ],
    practicalTask: { sk: 'Otestujte Planckovo spektrum pre rôzne teploty v Laboratóriu Orion.', en: 'Adjust stellar temperature in Orion Lab’s Planck spectrum.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Spektrum hviezd', en: 'Spectrum Lab' } },
    summary: { sk: 'Spektroskopia dokáže zistiť teplotu, zloženie aj radiálny pohyb vzdialených hviezd.', en: 'Spectroscopy reveals temperature, chemistry, and motion from starlight alone.' },
    quiz: [
      {
        question: { sk: 'Ktorá spektrálna trieda obsahuje najhorúcejšie modrobiele hviezdy?', en: 'Which spectral class contains the hottest blue stars?' },
        options: [{ sk: 'Trieda M', en: 'Class M' }, { sk: 'Trieda G', en: 'Class G' }, { sk: 'Trieda O', en: 'Class O' }, { sk: 'Trieda K', en: 'Class K' }],
        correctIndex: 2,
        explanation: { sk: 'Poradie od najhorúcejšej po najchladnejšiu je O-B-A-F-G-K-M.', en: 'O stars exceed 30,000 K at the top of OBAFGKM.' },
      },
      {
        question: { sk: 'Do akej spektrálnej triedy patrí naše Slnko?', en: 'What spectral class is our Sun?' },
        options: [{ sk: 'O1', en: 'O1' }, { sk: 'G2V', en: 'G2V' }, { sk: 'M8', en: 'M8' }, { sk: 'B0', en: 'B0' }],
        correctIndex: 1,
        explanation: { sk: 'Slnko je žltý trpaslík hlavnej postupnosti typu G2V.', en: 'The Sun is a G2V main-sequence star.' },
      },
      {
        question: { sk: 'Čo majú horúce modré hviezdy kratšie podľa Wienovho zákona?', en: 'What peaks at shorter wavelengths for hotter stars?' },
        options: [{ sk: 'Maximum vyžarovanej vlnovej dĺžky λ_max', en: 'Peak emission wavelength λ_max' }, { sk: 'Rýchlosť svetla', en: 'Speed of light' }, { sk: 'Počet mesiacov', en: 'Moon count' }, { sk: 'Vzdialenosť k Zemi', en: 'Distance to Earth' }],
        correctIndex: 0,
        explanation: { sk: 'Čím vyššia teplota T, tým kratšia vlnová dĺžka maxima (modré svetlo).', en: 'Higher temperature shifts λ_max toward blue/UV.' },
      },
    ],
  },
  {
    id: 34,
    courseId: 4,
    fieldId: 'hviezdna-evolucia',
    title: { sk: 'Hertzsprungov-Russellov (H-R) diagram', en: 'The Hertzsprung-Russell (H-R) Diagram' },
    intro: { sk: 'Najdôležitejšia mapa hviezdnej astrofyziky spájajúca teplotu a svietivosť.', en: 'Astro-evolution’s master map linking temperature and luminosity.' },
    objectives: [
      { sk: 'Identifikovať hlavnú postupnosť, obry, nadobry a biele trpaslíky.', en: 'Locate main sequence, giants, supergiants, and white dwarfs.' },
      { sk: 'Vysvetliť závislosť životnosti hviezdy od jej počiatočnej hmotnosti.', en: 'Relate stellar lifetime to initial mass.' },
    ],
    content: {
      sk: 'H-R diagram stavia do vzťahu povrchovú teplotu (zľava doprava od horúcich k chladným) a svietivosť zdola nahor. Približne 90 % hviezd leží na hlavnej postupnosti.\n\nHmotné hviezdy svietia desaťtisíce ráz silnejšie, ale zásoby paliva minú už za niekoľko miliónov rokov.',
      en: 'The H-R diagram plots luminosity vs descending temperature. Nearly 90% of stars occupy the main sequence; massive stars burn brightest and die fastest.',
    },
    terms: [
      { term: { sk: 'Hlavná postupnosť', en: 'Main Sequence' }, definition: { sk: 'Diagonálny pás H-R diagramu, kde hviezdy pokojne spaľujú vodík v jadre.', en: 'Diagonal band of core hydrogen-fusing stars.' } },
    ],
    facts: [
      { sk: 'Červený trpaslík (0.1 M☉) dokáže pokojne svietiť bilióny rokov — dlhšie než je doterajší vek vesmíru.', en: 'Low-mass red dwarfs burn fuel slowly enough to outlive the current age of the universe.' },
      { sk: 'Červené obry sú chladné na povrchu, no extrémne svietivé vďaka gigantickému polomeru.', en: 'Red giants are cool yet luminous due to enormous surface area.' },
    ],
    practicalTask: { sk: 'Zmeňte hmotnosť hviezdy od 0.2 po 40 M☉ v Laboratóriu Orion.', en: 'Vary stellar mass from 0.2 to 40 solar masses in Orion Lab.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'H-R a hmotnosť', en: 'Mass & Lifetime' } },
    summary: { sk: 'Hmotnosť pri narodení určuje miesto hviezdy na H-R diagrame aj jej celý osud.', en: 'Birth mass dictates stellar luminosity, lifespan, and remnant type.' },
    quiz: [
      {
        question: { sk: 'Ktoré hviezdy žijú najkratšie a vybuchnú už za pár miliónov rokov?', en: 'Which stars have the shortest lifetimes?' },
        options: [{ sk: 'Najmenej hmotné červené trpaslíky', en: 'Low-mass red dwarfs' }, { sk: 'Žlté hviezdy ako Slnko', en: 'Sun-like stars' }, { sk: 'Najhmotnejšie modré O/B hviezdy', en: 'Massive O/B stars' }, { sk: 'Bieli trpaslíci', en: 'White dwarfs' }],
        correctIndex: 2,
        explanation: { sk: 'Svietivosť rastie s M^3.5, preto najhmotnejšie hviezdy spotrebujú palivo extrémne rýchlo.', en: 'Luminosity scales steeply with mass, exhausting fuel rapidly.' },
      },
      {
        question: { sk: 'Kde na H-R diagrame ležia bieli trpaslíci?', en: 'Where are white dwarfs located on the H-R diagram?' },
        options: [{ sk: 'Vľavo dole (horúci, ale malí a málo svietiví)', en: 'Bottom-left (hot but faint due to tiny radius)' }, { sk: 'Vpravo hore', en: 'Top-right' }, { sk: 'Mimo vesmíru', en: 'Off diagram' }, { sk: 'Presne uprostred', en: 'Exact center' }],
        correctIndex: 0,
        explanation: { sk: 'Majú vysokú teplotu no veľkosť Zeme, preto majú nízku celkovú svietivosť.', en: 'Hot Earth-sized cores yield low total luminosity.' },
      },
      {
        question: { sk: 'Ktorý jediný parameter najviac určuje budúci vývoj osamelej hviezdy?', en: 'Which parameter primarily determines an isolated star’s evolution?' },
        options: [{ sk: 'Jej počiatočná hmotnosť', en: 'Its initial mass' }, { sk: 'Počet komét okolo nej', en: 'Comet count' }, { sk: 'Rýchlosť obehu v galaxii', en: 'Galactic speed' }, { sk: 'Názov súhvezdia', en: 'Constellation name' }],
        correctIndex: 0,
        explanation: { sk: 'Hmotnosť riadi centrálnu teplotu, rýchlosť fúzie aj konečný kolaps.', en: 'Initial mass controls core pressure, fusion rate, and end state.' },
      },
    ],
  },
  {
    id: 35,
    courseId: 4,
    fieldId: 'hviezdna-evolucia',
    title: { sk: 'Červené obry, planetárne hmloviny a bieli trpaslíci', en: 'Red Giants, Planetary Nebulae & White Dwarfs' },
    intro: { sk: 'Ako skončí naše Slnko a hviezdy s nízkou až strednou hmotnosťou.', en: 'The late evolutionary stages of low- to intermediate-mass stars like our Sun.' },
    objectives: [
      { sk: 'Opísať nafúknutie obálky po vyčerpaní vodíka v jadre.', en: 'Describe red-giant envelope expansion.' },
      { sk: 'Vysvetliť vznik planetárnej hmloviny (napr. M57) a bieleho trpaslíka.', en: 'Explain planetary nebulae and electron-degenerate white dwarfs.' },
    ],
    content: {
      sk: 'Keď hviezde typu Slnka dôjde vodík v jadre, jadro sa zmrští a obálka sa dramaticky nafúkne do červeného obra. Po zapálení hélia na uhlík a kyslík hviezda nakoniec odhodí vonkajšie vrstvy do vesmíru.\n\nObnažené horúce jadro rozžiari vyvrhnutý plyn ako farebnú planetárnu hmlovinu a ostane ako biely trpaslík.',
      en: 'After core hydrogen exhaustion, Sun-like stars swell into red giants, fuse helium, shed outer layers into a glowing planetary nebula, and leave a white dwarf.',
    },
    terms: [
      { term: { sk: 'Planetárna hmlovina', en: 'Planetary Nebula' }, definition: { sk: 'Žiarivá rozpínajúca sa plynová obálka odhodená umierajúcou hviezdou (nemá nič spoločné s planétami).', en: 'Glowing gas shell ejected by a dying low-mass star.' } },
    ],
    facts: [
      { sk: 'Prstencová hmlovina M57 v Lýre je učebnicová planetárna hmlovina viditeľná v 130/650 ďalekohľade.', en: 'The Ring Nebula (M57) in Lyra is a textbook planetary nebula visible in small scopes.' },
      { sk: 'Chandrasekharova medza maximálnej hmotnosti bieleho trpaslíka je približne 1.44 M☉.', en: 'The Chandrasekhar limit caps stable white dwarfs at ~1.44 M☉.' },
    ],
    practicalTask: { sk: 'Nájdite hmlovinu M57 alebo M27 Činka v Encyklopédii.', en: 'Look up M57 Ring Nebula and M27 Dumbbell in the Encyclopedia.' },
    practicalTaskTarget: { page: 'encyklopedia', encyclopediaCategory: 'hmloviny', label: { sk: 'Planetárne hmloviny', en: 'Planetary Nebulae' } },
    summary: { sk: 'Hviezdy pod 8 M☉ končia pokojne odhodením obálky a vytvorením bieleho trpaslíka.', en: 'Stars below ~8 solar masses end calmly as planetary nebulae and white dwarfs.' },
    quiz: [
      {
        question: { sk: 'Z čoho vznikne naše Slnko na samom konci svojho aktívneho života?', en: 'What remnant will our Sun leave behind?' },
        options: [{ sk: 'Z čiernej diery', en: 'Black hole' }, { sk: 'Z planetárnej hmloviny a bieleho trpaslíka', en: 'Planetary nebula and white dwarf' }, { sk: 'Z neutrónovej hviezdy', en: 'Neutron star' }, { sk: 'Z kvazaru', en: 'Quasar' }],
        correctIndex: 1,
        explanation: { sk: 'Hmotnosť Slnka (1 M☉) je pod limitom pre výbuch supernovy.', en: 'A 1 M☉ star lacks enough mass for core-collapse supernova.' },
      },
      {
        question: { sk: 'Aká je maximálna stabilná hmotnosť bieleho trpaslíka (Chandrasekharova medza)?', en: 'What is the Chandrasekhar mass limit for a white dwarf?' },
        options: [{ sk: '0.1 M☉', en: '0.1 M☉' }, { sk: 'Približne 1.44 M☉', en: '~1.44 M☉' }, { sk: '10 M☉', en: '10 M☉' }, { sk: '100 M☉', en: '100 M☉' }],
        correctIndex: 1,
        explanation: { sk: 'Nad ~1.44 M☉ elektrónový degenerovaný tlak nezvládne udržať gravitáciu.', en: 'Above 1.44 M☉ electron degeneracy pressure fails.' },
      },
      {
        question: { sk: 'Ktorý známy objekt v súhvezdí Lýry predstavuje prstencovú planetárnu hmlovinu?', en: 'Which Messier object in Lyra is a famous planetary nebula?' },
        options: [{ sk: 'M57', en: 'M57' }, { sk: 'M31', en: 'M31' }, { sk: 'M45', en: 'M45' }, { sk: 'M13', en: 'M13' }],
        correctIndex: 0,
        explanation: { sk: 'M57 je slávna Prstencová hmlovina.', en: 'M57 is the Ring Nebula.' },
      },
    ],
  },
  {
    id: 36,
    courseId: 4,
    fieldId: 'hviezdna-evolucia',
    title: { sk: 'Hmotné hviezdy a supernovy typu II', en: 'Massive Stars & Core-Collapse Supernovae' },
    intro: { sk: 'Prečo železo zastaví jadrovú fúziu a vytvorí najmohutnejšie hviezdne explózie.', en: 'Why iron halts fusion and triggers catastrophic Type II supernova explosions.' },
    objectives: [
      { sk: 'Pochopiť cibuľovú štruktúru vrstiev nadobra.', en: 'Understand concentric fusion shells up to iron.' },
      { sk: 'Spojiť explózie supernov s tvorbou ťažkých prvkov na Zemi.', en: 'Connect supernovae to heavy element nucleosynthesis.' },
    ],
    content: {
      sk: 'Hviezdy s hmotnosťou nad 8 M☉ prežívajú rýchlu fúziu až k železu v jadre. Fúzia železa však energiu pohlcuje namiesto jej uvoľňovania — jadro sa v zlomku sekundy zrúti.\n\nNárazová vlna rozmetá hviezdu ako supernovu typu II a rozoseje do galaxie kyslík, kremík, železo aj zlato.',
      en: 'Stars above 8 M☉ fuse elements sequentially up to iron, whose fusion absorbs energy. Sudden core collapse drives a Type II supernova dispersing heavy elements.',
    },
    terms: [
      { term: { sk: 'Supernova typu II', en: 'Type II Supernova' }, definition: { sk: 'Kataklizmatická explózia po gravitačnom kolapse železného jadra hmotnej hviezdy.', en: 'Core-collapse explosion of a massive star exceeding ~8 M☉.' } },
    ],
    facts: [
      { sk: 'Krabia hmlovina (M1) v Býkovi je zvyšok supernovy pozorovaný astronómami v roku 1054 n. l.', en: 'The Crab Nebula (M1) is the remnant of the 1054 AD supernova.' },
      { sk: 'Železo vo vašej krvi a vápnik v kostiach vznikli v dávnych umierajúcich hviezdach.', en: 'Iron in blood and calcium in bone were forged in ancient stars.' },
    ],
    practicalTask: { sk: 'Preskúmajte krivku jasu supernovy v Laboratóriu Orion.', en: 'Explore the Supernova light-curve lab in Orion Lab.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Supernovy v Lab', en: 'Supernova Lab' } },
    summary: { sk: 'Supernovy obohacujú vesmír o ťažké prvky pre nové generácie planét a života.', en: 'Supernovae seed the cosmos with heavy elements needed for rocky worlds.' },
    quiz: [
      {
        question: { sk: 'Ktorý prvok v jadre hmotnej hviezdy ukončí uvoľňovanie energie fúziou?', en: 'Which core element ends exothermic nuclear fusion?' },
        options: [{ sk: 'Hélium', en: 'Helium' }, { sk: 'Uhlík', en: 'Carbon' }, { sk: 'Železo', en: 'Iron' }, { sk: 'Kyslík', en: 'Oxygen' }],
        correctIndex: 2,
        explanation: { sk: 'Železo má najvyššiu väzbovú energiu na nukleón a ďalšia fúzia energiu odoberá.', en: 'Iron nuclei cannot fuse exothermically.' },
      },
      {
        question: { sk: 'Ktorý Messierov objekt (M1) je slávnym pozostatkom supernovy z roku 1054?', en: 'Which Messier object (M1) is the 1054 AD supernova remnant?' },
        options: [{ sk: 'Krabia hmlovina', en: 'Crab Nebula' }, { sk: 'Plejády', en: 'Pleiades' }, { sk: 'Andromeda', en: 'Andromeda' }, { sk: 'Hmlovina Heliks', en: 'Helix Nebula' }],
        correctIndex: 0,
        explanation: { sk: 'M1 v Býkovi je rozpínajúca sa Krabia hmlovina s pulzarom uprostred.', en: 'M1 in Taurus is the Crab Nebula housing a central pulsar.' },
      },
      {
        question: { sk: 'Aká je približná minimálna hmotnosť hviezdy pre kolaps na supernovu typu II?', en: 'Roughly what minimum mass is needed for a Type II supernova?' },
        options: [{ sk: '0.5 M☉', en: '0.5 M☉' }, { sk: '8 M☉', en: '8 M☉' }, { sk: '0.1 M☉', en: '0.1 M☉' }, { sk: '1.0 M☉', en: '1.0 M☉' }],
        correctIndex: 1,
        explanation: { sk: 'Hranica sa pohybuje okolo 8 hmotností Slnka.', en: 'Core-collapse occurs roughly above 8 solar masses.' },
      },
    ],
  },
  {
    id: 37,
    courseId: 4,
    fieldId: 'hviezdna-evolucia',
    title: { sk: 'Neutrónové hviezdy, pulzary a magnetary', en: 'Neutron Stars, Pulsars & Magnetars' },
    intro: { sk: 'Extrémne husté zvyšky po kolapse jadier veľkých hviezd.', en: 'Ultra-dense collapsed stellar cores packing solar masses into city-sized spheres.' },
    objectives: [
      { sk: 'Pochopiť zloženie a neuveriteľnú hustotu neutrónovej hviezdy.', en: 'Describe neutron-degenerate density.' },
      { sk: 'Vysvetliť majákový princíp rádiových a röntgenových pulzarov.', en: 'Explain lighthouse beams from spinning pulsars.' },
    ],
    content: {
      sk: 'Ak po výbuchu supernovy ostane jadro s hmotnosťou 1.4 až ~2.2 M☉, elektróny sú zatlačené do protónov a vznikne guľa neutrónov s priemerom len ~20 kilometrov.\n\nZachovanie momentu hybnosti ju roztočí na desiatky až stovky otáčok za sekundu a z magnetických pólov vysiela lúče ako kozmický maják (pulzar).',
      en: 'A remnant core of ~1.4–2.2 M☉ crushes protons and electrons into a ~20 km neutron star spinning rapidly and sweeping twin lighthouse pulsar beams.',
    },
    terms: [
      { term: { sk: 'Pulzar', en: 'Pulsar' }, definition: { sk: 'Rýchlo rotujúca magnetizovaná neutrónová hviezda vysielajúca pravidelné impulzy žiarenia.', en: 'Rapidly spinning magnetized neutron star emitting periodic beams.' } },
    ],
    facts: [
      { sk: 'Jedna čajová lyžička hmoty neutrónovej hviezdy váži stovky miliónov ton.', en: 'A teaspoon of neutron-star matter weighs hundreds of millions of tons.' },
      { sk: 'Prvý pulzar objavila Jocelyn Bell Burnellová v roku 1967.', en: 'Jocelyn Bell Burnell discovered the first pulsar in 1967.' },
    ],
    practicalTask: { sk: 'Vyhľadajte v Encyklopédii Krabiu hmlovinu M1 a jej pulzar.', en: 'Search for Crab Nebula M1 pulsar details in Encyclopedia.' },
    practicalTaskTarget: { page: 'encyklopedia', encyclopediaHubMode: 'catalog', label: { sk: 'Katalóg M1', en: 'M1 Catalog' } },
    summary: { sk: 'Neutrónové hviezdy spájajú jadrovú fyziku, silný magnetizmus a rýchlu rotáciu.', en: 'Neutron stars represent the densest observable matter outside black holes.' },
    quiz: [
      {
        question: { sk: 'Aký je typický priemer neutrónovej hviezdy hmotnej ako 1.5 Slnka?', en: 'What is the typical diameter of a neutron star?' },
        options: [{ sk: '1 400 000 km', en: '1,400,000 km' }, { sk: 'Okolo 20 km', en: 'About 20 km' }, { sk: '500 000 km', en: '500,000 km' }, { sk: '10 AU', en: '10 AU' }],
        correctIndex: 1,
        explanation: { sk: 'Hmotnosť väčšia než Slnko je stlačená do veľkosti jedného mesta (~20 km).', en: 'Solar-plus mass packed into a ~20 km city-sized sphere.' },
      },
      {
        question: { sk: 'Prečo vnímame pulzar ako pravidelne blikajúce pulzy?', en: 'Why do pulsars appear to pulse regularly?' },
        options: [{ sk: 'Hviezda zhasína a znova horí', en: 'Star turns off and on' }, { sk: 'Rotujúci lúč magnetických pólov prechádza naším smerom ako maják', en: 'Rotating polar beams sweep past Earth like a lighthouse' }, { sk: 'Planéta zakrýva signál', en: 'Planetary eclipse' }, { sk: 'Ide o mimozemský vysielač', en: 'Artificial beacon' }],
        correctIndex: 1,
        explanation: { sk: 'Os rotácie je odklonená od magnetickej osi.', en: 'Misaligned magnetic and spin axes sweep beams across space.' },
      },
      {
        question: { sk: 'Kto objavil prvý rádiový pulzar v roku 1967?', en: 'Who discovered the first pulsar in 1967?' },
        options: [{ sk: 'Edwin Hubble', en: 'Edwin Hubble' }, { sk: 'Jocelyn Bell Burnellová', en: 'Jocelyn Bell Burnell' }, { sk: 'Galileo Galilei', en: 'Galileo Galilei' }, { sk: 'Johannes Kepler', en: 'Johannes Kepler' }],
        correctIndex: 1,
        explanation: { sk: 'Jocelyn Bell Burnellová zachytila pravidelné 1.337 s rádiové pulzy.', en: 'Jocelyn Bell Burnell identified the periodic radio pulses.' },
      },
    ],
  },
  {
    id: 38,
    courseId: 4,
    fieldId: 'hviezdna-evolucia',
    title: { sk: 'Dvojhviezdy, premenné hviezdy a supernovy Ia', en: 'Binary Systems, Variable Stars & Type Ia' },
    intro: { sk: 'Ako si susedné hviezdy vymieňajú hmotu a slúžia ako kozmické štandardné sviečky.', en: 'Mass transfer in binaries, pulsing Cepheids, and Type Ia standard candles.' },
    objectives: [
      { sk: 'Odlíšiť optické a fyzické dvojhviezdy (napr. Alcor a Mizar, Albireo).', en: 'Distinguish optical doubles from physical binaries.' },
      { sk: 'Pochopiť úlohu cefeíd a supernov typu Ia pri meraní vzdialeností.', en: 'Understand Cepheids and Type Ia supernovae as distance candles.' },
    ],
    content: {
      sk: 'Približne polovica hviezd podobných Slnku tvorí dvojhviezdne či viacnásobné systémy. Ak biely trpaslík nasáva plyn zo sprievodnej hviezdy a prekročí Chandrasekharovu medzu 1.44 M☉, exploduje ako termojadrová supernova typu Ia.\n\nVďaka takmer jednotnému vrcholu jasnosti umožňujú tieto explózie merať vzdialenosti naprieč celým vesmírom.',
      en: 'Many stars live in binaries. When an accreting white dwarf exceeds 1.44 M☉, it detonates as a Type Ia supernova—a standard candle for cosmic distances.',
    },
    terms: [
      { term: { sk: 'Štandardná sviečka', en: 'Standard Candle' }, definition: { sk: 'Astronomický objekt so známou absolútnou svietivosťou na meranie veľkých vzdialeností.', en: 'Astronomical object of known intrinsic luminosity for distance measurement.' } },
    ],
    facts: [
      { sk: 'Albireo v Labuti ponúka v ďalekohľade nádherný farebný kontrast zlatej a zafírovej zložky.', en: 'Albireo in Cygnus displays vivid gold-and-blue double stars in small scopes.' },
      { sk: 'Henrietta Swan Leavittová objavila vzťah periódy a svietivosti cefeíd.', en: 'Henrietta Swan Leavitt discovered the Cepheid period-luminosity law.' },
    ],
    practicalTask: { sk: 'Porovnajte krivky supernov typu Ia a II v Laboratóriu Orion.', en: 'Compare Type Ia and Type II light curves in Orion Lab.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Typy Ia a II', en: 'Ia vs II Lab' } },
    summary: { sk: 'Dvojhviezdy sú prírodné váhy na meranie hmotností hviezd a kľúč ku kozmickej škále.', en: 'Binaries weigh stars and anchor cosmic distance ladders.' },
    quiz: [
      {
        question: { sk: 'Prečo sú supernovy typu Ia kľúčové pre kozmológiu?', en: 'Why are Type Ia supernovae vital in cosmology?' },
        options: [{ sk: 'Nastávajú iba v našej slnečnej sústave', en: 'Occur locally' }, { sk: 'Majú takmer rovnakú absolútnu svietivosť a merajú vzdialenosti galaxií', en: 'Uniform peak luminosity allows galactic distance measurement' }, { sk: 'Nikdy nevybuchujú', en: 'Never explode' }, { sk: 'Sú zdrojom gravitácie Zeme', en: 'Drive Earth tides' }],
        correctIndex: 1,
        explanation: { sk: 'Explózia pri konštantnej hmotnosti 1.44 M☉ dáva predvídateľnú jasnosť.', en: 'Detonating near 1.44 M☉ produces uniform peak brightness.' },
      },
      {
        question: { sk: 'Ktorá dvojhviezda letnej oblohy vyniká kontrastom oranžovej a modrej zložky?', en: 'Which summer double star shows stark gold and blue colors?' },
        options: [{ sk: 'Polárka', en: 'Polaris' }, { sk: 'Albireo (β Cygni)', en: 'Albireo (β Cygni)' }, { sk: 'Sírius', en: 'Sirius' }, { sk: 'Betelgeuse', en: 'Betelgeuse' }],
        correctIndex: 1,
        explanation: { sk: 'Albireo je vďačný cieľ pre každý amatérsky teleskop.', en: 'Albireo is a showpiece double star in Cygnus.' },
      },
      {
        question: { sk: 'Aký zákon objavila Henrietta Leavittová pri premenných hviezdach cefeidách?', en: 'What law did Henrietta Leavitt uncover for Cepheids?' },
        options: [{ sk: 'Vzťah medzi periódou pulzácií a ich svietivosťou', en: 'Period-luminosity relationship' }, { sk: 'Zákon zotrvačnosti', en: 'Law of inertia' }, { sk: 'Zákon zohrievania zrkadiel', en: 'Mirror heating rule' }, { sk: 'Tsiolkovského rovnicu', en: 'Rocket equation' }],
        correctIndex: 0,
        explanation: { sk: 'Dlhšia perióda pulzácie znamená vyššiu skutočnú svietivosť hviezdy.', en: 'Longer pulsation period corresponds to higher true luminosity.' },
      },
    ],
  },
  {
    id: 39,
    courseId: 4,
    fieldId: 'hviezdna-evolucia',
    title: { sk: 'Hviezdokopy ako laboratóriá veku hviezd', en: 'Star Clusters as Age Laboratories' },
    intro: { sk: 'Prečo otvorené a guľové hviezdokopy prezrádzajú presný vek celej skupiny hviezd.', en: 'How open and globular cluster turnoff points measure stellar ages.' },
    objectives: [
      { sk: 'Rozlíšiť mladé otvorené kopy (M45) od prastarých guľových kôp (M13).', en: 'Compare young open clusters (M45) to ancient globulars (M13).' },
      { sk: 'Pochopiť bod odbočenia (turnoff point) na H-R diagrame.', en: 'Interpret the H-R turnoff point.' },
    ],
    content: {
      sk: 'Všetky hviezdy v hviezdokope vznikli z rovnakého mračna v tom istom čase, líšia sa iba hmotnosťou. Otvorené kopy ako Plejády majú stovky mladých hviezd v disku galaxie.\n\nGuľové kopy ako M13 v Herkulovi obsahujú státisíce prastarých hviezd starých vyše 11 miliárd rokov.',
      en: 'Cluster stars share birth age and chemistry, differing only in mass. Young open clusters sit in the disk; ancient globulars like M13 exceed 11 billion years.',
    },
    terms: [
      { term: { sk: 'Bod odbočenia', en: 'Turnoff Point' }, definition: { sk: 'Miesto na H-R diagrame kopy, kde najhmotnejšie zostávajúce hviezdy práve opúšťajú hlavnú postupnosť.', en: 'H-R position where cluster stars are actively leaving the main sequence.' } },
    ],
    facts: [
      { sk: 'Veľká guľová hviezdokopa M13 v Herkulovi sústreďuje vyše 300 000 hviezd na priemere ~145 ly.', en: 'Globular cluster M13 packs over 300,000 stars within ~145 light-years.' },
      { sk: 'Plejády sú obklopené jemnou modrastou reflexnou hmlovinou rozptyľujúcou svetlo mladých hviezd.', en: 'Pleiades stars illuminate wisps of bluish reflection dust.' },
    ],
    practicalTask: { sk: 'Pozrite si sekciu Hviezdokopy na stránke Obloha dnes.', en: 'Explore the Star Clusters section on Sky Tonight.' },
    practicalTaskTarget: { page: 'aktualne-na-oblohe', skySection: 'hviezdokopy', label: { sk: 'Hviezdokopy', en: 'Star Clusters' } },
    summary: { sk: 'Poloha bodu odbočenia na H-R diagrame kopy je presnými kozmickými hodinami.', en: 'Cluster H-R turnoff points act as precise cosmic clocks.' },
    quiz: [
      {
        question: { sk: 'Čo je typické pre guľové hviezdokopy ako M13 v porovnaní s otvorenými kopami?', en: 'How do globular clusters differ from open clusters?' },
        options: [{ sk: 'Obsahujú státisíce veľmi starých hviezd a majú guľový tvar', en: 'Spherical swarms of hundreds of thousands of ancient stars' }, { sk: 'Majú iba 5 planét', en: 'Contain only 5 planets' }, { sk: 'Nachádzajú sa na Mesiaci', en: 'Located on the Moon' }, { sk: 'Vznikli minulý rok', en: 'Formed last year' }],
        correctIndex: 0,
        explanation: { sk: 'Guľové kopy patria medzi najstaršie útvary v našej galaxii.', en: 'Globular clusters date to early galactic history.' },
      },
      {
        question: { sk: 'Čo majú spoločné všetky hviezdy jednej hviezdokopy?', en: 'What do members of a star cluster share?' },
        options: [{ sk: 'Rovnaký vek a počiatočné chemické zloženie', en: 'Common birth age and initial composition' }, { sk: 'Rovnakú hmotnosť', en: 'Identical mass' }, { sk: 'Rovnaký polomer', en: 'Identical radius' }, { sk: 'Všetky sú červené obry', en: 'All red giants' }],
        correctIndex: 0,
        explanation: { sk: 'Spoločný pôvod z jedného molekulárneho mračna dáva rovnaký vek.', en: 'Co-formation yields equal age and initial metallicity.' },
      },
      {
        question: { sk: 'Ktorá z nasledujúcich hviezdokôp je známa aj ako „Sedem sestier“ (M45)?', en: 'Which open cluster is nicknamed the Seven Sisters (M45)?' },
        options: [{ sk: 'M13 v Herkulovi', en: 'M13' }, { sk: 'Plejády v Býkovi', en: 'Pleiades in Taurus' }, { sk: 'M31 Andromeda', en: 'Andromeda' }, { sk: 'Hmlovina Heliks', en: 'Helix Nebula' }],
        correctIndex: 1,
        explanation: { sk: 'Plejády sú jedným z najjasnejších objektov pre voľné oko aj triéder.', en: 'M45 Pleiades shines clearly to the naked eye.' },
      },
    ],
  },
  {
    id: 40,
    courseId: 4,
    fieldId: 'slnecna-fyzika',
    title: { sk: 'Aktivita hviezd, slnečný vietor a polárne žiary', en: 'Stellar Activity, Solar Wind & Aurorae' },
    intro: { sk: 'Ako magnetizmus Slnka ovplyvňuje magnetosféru Zeme a vytvára polárne žiary.', en: 'How solar magnetism and CMEs drive geomagnetic storms and mid-latitude aurorae.' },
    objectives: [
      { sk: 'Poznať 11-ročný cyklus slnečnej aktivity a slnečné škvrny.', en: 'Describe the 11-year solar sunspot cycle.' },
      { sk: 'Vysvetliť vznik zelenej a červenej polárnej žiary v atmosfére.', en: 'Explain green/red atmospheric oxygen auroral emissions.' },
    ],
    content: {
      sk: 'Magnetické polia bránia konvekcii na Slnku a vytvárajú chladnejšie tmavé škvrny (len ~4 000 K). Pri prepájaní magnetických siločiar vznikajú erupcie a výrony koronálnej hmoty (CME).\n\nKeď nabité častice zasiahnu zemskú magnetosféru, vzbudia atómy kyslíka a dusíka v hornej atmosfére a rozžiaria oblohu.',
      en: 'Magnetic flux inhibits solar convection to form cooler sunspots; magnetic reconnection drives CMEs that excite Earth’s upper-atmosphere oxygen into glowing aurorae.',
    },
    terms: [
      { term: { sk: 'CME (Výron koronálnej hmoty)', en: 'Coronal Mass Ejection' }, definition: { sk: 'Masívny oblak zmagnetizovanej plazmy vyvrhnutý zo Slnka do medziplanetárneho priestoru.', en: 'Massive cloud of magnetized solar plasma erupted into space.' } },
    ],
    facts: [
      { sk: 'Silné geomagnetické búrky (Kp ≥ 7) priniesli polárnu žiaru aj na Slovensko a nad Spiš.', en: 'Strong geomagnetic storms (Kp ≥ 7) bring visible aurorae down to Central Europe.' },
      { sk: 'Zelenú farbu žiary (~557.7 nm) vytvárajú atómy kyslíka vo výške ~100–150 km.', en: 'Green 557.7 nm auroral emission comes from atomic oxygen.' },
    ],
    practicalTask: { sk: 'Pozrite si monitor Slnka a kozmického počasia na stránke Obloha dnes.', en: 'Check live solar & space weather telemetry on Sky Tonight.' },
    practicalTaskTarget: { page: 'aktualne-na-oblohe', skySection: 'slnko', label: { sk: 'Slnko a aktivita', en: 'Solar Activity' } },
    summary: { sk: 'Kozmické počasie spája hviezdnu magnetohydrodynamiku s dianím v zemskej atmosfére.', en: 'Space weather directly couples solar plasma physics to Earth’s atmosphere.' },
    quiz: [
      {
        question: { sk: 'Prečo vyzerajú slnečné škvrny v porovnaní s okolitou fotosférou tmavé?', en: 'Why do sunspots appear dark against the solar photosphere?' },
        options: [{ sk: 'Sú to prázdne diery do vesmíru', en: 'Holes into empty space' }, { sk: 'Silné magnetické pole bráni prúdeniu tepla, takže sú chladnejšie (~4 000 K)', en: 'Strong magnetic fields suppress convection, making them cooler' }, { sk: 'Ide o tieň Venuše', en: 'Shadow of Venus' }, { sk: 'Sú pokryté čiernym uhlíkom', en: 'Covered in soot' }],
        correctIndex: 1,
        explanation: { sk: 'Škvrny svietia silno, len v kontraste s 5 772 K okolím pôsobia tmavo.', en: 'Sunspots glow intensely at ~4,000 K, darker only relative to 5,772 K.' },
      },
      {
        question: { sk: 'Aká je priemerná dĺžka hlavného cyklu slnečnej aktivity?', en: 'How long is the primary sunspot activity cycle?' },
        options: [{ sk: '1 rok', en: '1 year' }, { sk: 'Približne 11 rokov', en: 'About 11 years' }, { sk: '100 rokov', en: '100 years' }, { sk: '28 dní', en: '28 days' }],
        correctIndex: 1,
        explanation: { sk: 'Magnetické póly Slnka sa prepólujú každých ~11 rokov.', en: 'Solar polarity reverses every ~11-year cycle.' },
      },
      {
        question: { sk: 'Čo spôsobuje svetlo polárnej žiary vysoko v atmosfére Zeme?', en: 'What emits auroral light high in Earth’s atmosphere?' },
        options: [{ sk: 'Odraz svetla Mesiaca', en: 'Reflected moonlight' }, { sk: 'Zrážky nabitých častíc slnečného vetra s atómami kyslíka a dusíka', en: 'Charged solar particles exciting atmospheric oxygen and nitrogen' }, { sk: 'Spaľovanie meteoritov', en: 'Meteorite burning' }, { sk: 'Ozonové oblaky', en: 'Ozone clouds' }],
        correctIndex: 1,
        explanation: { sk: 'Navodené častice vyžarujú charakteristické zelené a červené fotóny.', en: 'Magnetospheric particles excite upper-air gas atoms.' },
      },
    ],
  },
];
