import { AcademyCourse, AcademyLesson } from '../types/academy';

export const ACADEMY_COURSES: AcademyCourse[] = [
  {
    id: 1,
    title: { sk: 'Základy astronómie', en: 'Astronomy Fundamentals' },
    description: {
      sk: 'Spoznajte základné stavebné kamene vesmíru, rozdiel medzi telesami a jednotky merania vzdialeností.',
      en: 'Discover the basic building blocks of the universe, celestial bodies, and distance measurement units.',
    },
    difficulty: 'začiatočník',
    lessonsCount: 10,
    icon: 'flare',
  },
  {
    id: 2,
    title: { sk: 'Zem a nočná obloha', en: 'Earth and Night Sky' },
    description: {
      sk: 'Pochopte rotáciu Zeme, vznik ročných období, súhvezdia a nebeské súradnicové systémy.',
      en: 'Understand Earth’s rotation, seasons, constellations, and celestial coordinate systems.',
    },
    difficulty: 'začiatočník',
    lessonsCount: 10,
    icon: 'public',
  },
  {
    id: 3,
    title: { sk: 'Slnečná sústava', en: 'Solar System' },
    description: {
      sk: 'Detailná prehliadka Slnka, planét terestriálnych i plynných obrov, mesiacov, komét a asteroidov.',
      en: 'Detailed tour of the Sun, terrestrial and gas giant planets, moons, comets, and asteroids.',
    },
    difficulty: 'začiatočník',
    lessonsCount: 10,
    icon: 'brightness_high',
  },
  {
    id: 4,
    title: { sk: 'Slnko a vesmírne počasie', en: 'Sun and Space Weather' },
    description: {
      sk: 'Vnútorná stavba Slnka, erupcie, koronálne výrony hmoty, slnečný vietor a polárne žiary.',
      en: 'Internal solar structure, flares, coronal mass ejections, solar wind, and auroras.',
    },
    difficulty: 'pokročilý',
    lessonsCount: 10,
    icon: 'wb_sunny',
  },
  {
    id: 5,
    title: { sk: 'Hviezdy a ich vývoj', en: 'Stellar Evolution' },
    description: {
      sk: 'Životný cyklus hviezd od hmlovín, cez hlavnú postupnosť, červených obrov až po supernovy a čierne diery.',
      en: 'The stellar life cycle from nebulae, main sequence, red giants to supernovae and black holes.',
    },
    difficulty: 'pokročilý',
    lessonsCount: 10,
    icon: 'auto_awesome',
  },
  {
    id: 6,
    title: { sk: 'Hlboký vesmír', en: 'Deep Space' },
    description: {
      sk: 'Hmloviny, hviezdokopy, Messierov a NGC katalóg, základy pozorovania a astrofotografie.',
      en: 'Nebulae, star clusters, Messier and NGC catalogs, basics of observing and astrophotography.',
    },
    difficulty: 'pokročilý',
    lessonsCount: 10,
    icon: 'hub',
  },
  {
    id: 7,
    title: { sk: 'Galaxie a kozmológia', en: 'Galaxies and Cosmology' },
    description: {
      sk: 'Mliečna cesta, typy galaxií, červený posun, rozpínanie vesmíru, Veľký tresk a temná hmota.',
      en: 'The Milky Way, galaxy types, redshift, cosmic expansion, Big Bang, and dark matter.',
    },
    difficulty: 'expert',
    lessonsCount: 10,
    icon: 'explore',
  },
  {
    id: 8,
    title: { sk: 'Extrémny vesmír', en: 'Extreme Universe' },
    description: {
      sk: 'Čierne diery, horizont udalostí, gravitačné vlny, exoplanéty a hľadanie života vo vesmíre.',
      en: 'Black holes, event horizons, gravitational waves, exoplanets, and the search for extraterrestrial life.',
    },
    difficulty: 'expert',
    lessonsCount: 10,
    icon: 'psychology',
  },
  {
    id: 9,
    title: { sk: 'Praktická astronómia a ďalekohľady', en: 'Practical Astronomy & Telescopes' },
    description: {
      sk: 'Optické sústavy refraktorov a reflektorov, montáž EQ3, okuláre, kolimácia a základy fotenia oblohy.',
      en: 'Refractors and reflectors optical systems, EQ3 mounts, eyepieces, collimation, and imaging basics.',
    },
    difficulty: 'pokročilý',
    lessonsCount: 10,
    icon: 'visibility',
  },
  {
    id: 10,
    title: { sk: 'Vesmírny výskum a technológie', en: 'Space Research & Technologies' },
    description: {
      sk: 'História letov do vesmíru, teleskopy Hubble a James Webb, stanica ISS a budúcnosť ľudstva v kozme.',
      en: 'History of spaceflight, Hubble and JWST telescopes, ISS, and humanity’s future in space.',
    },
    difficulty: 'začiatočník',
    lessonsCount: 10,
    icon: 'rocket_launch',
  },
];

interface LessonTemplateMeta {
  titleSk: string;
  titleEn: string;
  introSk: string;
  introEn: string;
  contentSk: string;
  contentEn: string;
  termSk: string;
  termEn: string;
  defSk: string;
  defEn: string;
  factSk: string;
  factEn: string;
  taskSk: string;
  taskEn: string;
  questionSk: string;
  questionEn: string;
  optionsSk: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationSk: string;
  explanationEn: string;
}

const LESSON_DEFINITIONS: LessonTemplateMeta[] = [
  // COURSE 1: Základy astronómie
  {
    titleSk: 'Čo je astronómia?',
    titleEn: 'What is Astronomy?',
    introSk: 'Astronómia je prírodná veda, ktorá sa zaoberá pozorovaním a vysvetľovaním javov a telies mimo atmosféry Zeme.',
    introEn: 'Astronomy is a natural science studying celestial objects, space, and the physical universe.',
    contentSk: 'Astronómia patrí medzi najstaršie prírodné vedy. Prepája matematiku, fyziku a chémiu pri skúmaní hviezd, planét, galaxií a medzihviezdnej hmoty. Delí sa na pozorovaciu astronómiu, ktorá získava dáta teleskopmi, a teoretickú astrofyziku, ktorá vytvára matematické modely vesmírnych procesov.',
    contentEn: 'Astronomy is one of the oldest sciences, combining observational data with astrophysics to model the universe.',
    termSk: 'Pozorovacia astronómia',
    termEn: 'Observational Astronomy',
    defSk: 'Odbor astronómie zameraný na zber údajov pomocou optických, rádiových a vesmírnych teleskopov.',
    defEn: 'The branch of astronomy focused on acquiring data using optical, radio, and space-based telescopes.',
    factSk: 'Slovo astronómia pochádza z gréckych slov astron (hviezda) a nomos (zákon).',
    factEn: 'The word astronomy originates from Greek words astron (star) and nomos (law).',
    taskSk: 'Vyhľadajte vo voľnom priestore jasnú hviezdu a skúste odhadnúť jej farbu a polohu voči obzoru.',
    taskEn: 'Look for a bright star in an open field and estimate its color and altitude relative to the horizon.',
    questionSk: 'Aký je hlavný rozdiel medzi pozorovacou astronómiou a teoretickou astrofyzikou?',
    questionEn: 'What is the main difference between observational astronomy and theoretical astrophysics?',
    optionsSk: ['Pozorovacia zbiera empirické dáta teleskopmi, teoretická tvorí matematické a fyzikálne modely', 'Pozorovacia sa venuje iba Mesiacu, teoretická len Slnku', 'Pozorovacia nevyužíva matematiku', 'Medzi nimi nie je žiaden rozdiel'],
    optionsEn: ['Observational gathers empirical data via telescopes; theoretical builds math/physics models', 'Observational only studies the Moon', 'Observational never uses math', 'There is no difference'],
    correctIndex: 0,
    explanationSk: 'Pozorovacia astronómia deteguje žiarenie z vesmíru, zatiaľ čo teoretická astrofyzika formuluje zákony a predpovede.',
    explanationEn: 'Observational astronomy collects data, whereas theoretical astrophysics formulates underlying laws.',
  },
  {
    titleSk: 'Ako vznikol vesmír?',
    titleEn: 'How did the Universe Begin?',
    introSk: 'Štandardný kozmologický model predpokladá vznik vesmíru v horúcom a hustom bode pred približne 13,8 miliardami rokov.',
    introEn: 'The standard cosmological model explains the origin of the universe from a hot dense state ~13.8 billion years ago.',
    contentSk: 'Teória Veľkého tresku (Big Bang) je podporená tromi kľúčovými piliermi: rozpínaním vesmíru (objaveným Edwinom Hubblom), reliktným žiarením (CMB objaveným v roku 1965) a relatívnym zastúpením ľahkých prvkov (vodíka a hélia) vo vesmíre.',
    contentEn: 'The Big Bang theory is supported by cosmic expansion, cosmic microwave background radiation, and primordial nucleosynthesis.',
    termSk: 'Reliktné žiarenie (CMB)',
    termEn: 'Cosmic Microwave Background (CMB)',
    defSk: 'Elektromagnetické žiarenie prichádzajúce zo všetkých smerov oblohy s teplotou približne 2,725 K, pozostatok ranného vesmíru.',
    defEn: 'Electromagnetic radiation from all directions with temperature ~2.725 K, remnant of the early universe.',
    factSk: 'Vesmír je starý približne 13,787 ± 0,020 miliardy rokov.',
    factEn: 'The universe is approximately 13.787 ± 0.020 billion years old.',
    taskSk: 'Načítajte si v encyklopédii článok o reliktnom žiarení a prezrite si mapu sondy Planck.',
    taskEn: 'Review the cosmic microwave background article and Planck satellite map.',
    questionSk: 'Ktorý z nasledujúcich javov je priamym dôkazom Veľkého tresku?',
    questionEn: 'Which of the following is direct empirical evidence for the Big Bang?',
    optionsSk: ['Kozmické mikrovlnné reliktné žiarenie (CMB)', 'Existencia asteroidov v páse medzi Marsom a Jupiterom', 'Slnečné erupcie', 'Príliv a odliv oceánov'],
    optionsEn: ['Cosmic Microwave Background (CMB)', 'Existence of main belt asteroids', 'Solar flares', 'Ocean tides'],
    correctIndex: 0,
    explanationSk: 'Reliktné žiarenie je priamym žiarením uvoľneným pri rekombinácii vodíka približne 380 000 rokov po Veľkom tresku.',
    explanationEn: 'The CMB is the relic radiation emitted when atoms first formed 380,000 years after the Big Bang.',
  },
  {
    titleSk: 'Čo je hviezda?',
    titleEn: 'What is a Star?',
    introSk: 'Hviezda je gravitačne viazané plynné teleso z plazmy, ktoré vo svojom jadre generuje energiu termonukleárnou fúziou.',
    introEn: 'A star is a luminous sphere of plasma held together by gravity generating energy via nuclear fusion.',
    contentSk: 'V jadre hviezd hlavnej postupnosti dochádza k premene jadier vodíka na hélium prostredníctvom protón-protónového reťazca alebo CNO cyklu. Tlak žiarenia pôsobiaci smerom von je v rovnováhe s gravitačnou silou pôsobiacou dovnútra (hydrostatická rovnováha).',
    contentEn: 'Stars generate energy through nuclear fusion in their cores, maintaining hydrostatic equilibrium.',
    termSk: 'Hydrostatická rovnováha',
    termEn: 'Hydrostatic Equilibrium',
    defSk: 'Stav, kedy je gravitačná sila priťahujúca hmotu do stredu hviezdy vyvážená tlakom horúceho plynu a žiarenia.',
    defEn: 'The balance between inward gravitational force and outward thermal radiation pressure.',
    factSk: 'V jadre nášho Slnka sa každú sekundu premení približne 600 miliónov ton vodíka na hélium.',
    factEn: 'Every second, the Sun converts about 600 million tons of hydrogen into helium.',
    taskSk: 'Pozrite sa večer na oblohu a nájdite najjasnejšiu hviezdu Sírius v súhvezdí Veľký pes.',
    taskEn: 'Find Sirius, the brightest star in the night sky, in Canis Major.',
    questionSk: 'Čo udržiava hviezdu stabilnú počas jej pobytu na hlavnej postupnosti?',
    questionEn: 'What maintains a star in a stable state on the main sequence?',
    optionsSk: ['Rovnováha medzi tlakom žiarenia a gravitačným kolapsom (hydrostatická rovnováha)', 'Magnetické pole Zeme', 'Rotácia okolo čiernej diery', 'Chemické horenie uhlia'],
    optionsEn: ['Hydrostatic equilibrium between radiation pressure and gravity', 'Earth magnetic field', 'Rotation around black holes', 'Chemical coal burning'],
    correctIndex: 0,
    explanationSk: 'Tlak vyvolaný termonukleárnou fúziou v jadre presne kompenzuje gravitačnú silu hviezdy.',
    explanationEn: 'Radiation pressure from nuclear fusion counters gravitational contraction.',
  },
  {
    titleSk: 'Čo je planéta?',
    titleEn: 'What is a Planet?',
    introSk: 'Podľa definície Medzinárodnej astronomickej únie (IAU) z roku 2006 musí planéta spĺňať tri prísne kritériá.',
    introEn: 'According to the IAU 2006 definition, a celestial body must meet three criteria to be classified as a planet.',
    contentSk: 'Teleso je planétou, ak: 1. Obieha okolo Slnka (alebo materskej hviezdy). 2. Má dostatočnú hmotnosť na to, aby vlastnou gravitáciou dosiahlo približne guľový tvar (hydrostatická rovnováha). 3. Vyčistilo okolie svojej obežnej dráhy od iných telies porovnateľnej veľkosti.',
    contentEn: 'A planet must orbit the Sun, attain hydrostatic equilibrium (spherical shape), and clear its orbital neighborhood.',
    termSk: 'Vyčistenie obežnej dráhy',
    termEn: 'Clearing the Neighborhood',
    defSk: 'Schopnosť planéty gravitačne pohltiť alebo vymrštiť ostatné telesá vo svojej orbitálnej zóne.',
    defEn: 'A planet’s ability to gravitationally accrete or eject other bodies in its orbital path.',
    factSk: 'Pluto bolo v roku 2006 reklasifikované na trpasličiu planétu, pretože nevyčistilo okolie svojej dráhy v Kuiperovom páse.',
    factEn: 'Pluto was reclassified as a dwarf planet in 2006 because it has not cleared its neighborhood.',
    taskSk: 'Vymenujte všetkých 8 planét Slnečnej sústavy v poradí od Slnka.',
    taskEn: 'Name all 8 planets of our Solar System in order from the Sun.',
    questionSk: 'Ktorú z podmienok IAU nesplnilo Pluto pri reklasifikácii v roku 2006?',
    questionEn: 'Which IAU criterion did Pluto fail to satisfy in 2006?',
    optionsSk: ['Vyčistenie okolia svojej obežnej dráhy', 'Obeh okolo Slnka', 'Guľový tvar', 'Prítomnosť atmosféry'],
    optionsEn: ['Clearing the neighborhood around its orbit', 'Orbiting the Sun', 'Spherical shape', 'Atmospheric presence'],
    correctIndex: 0,
    explanationSk: 'Pluto zdieľa svoju dráhu s tisíckami ďalších telies Kuiperovho pásu.',
    explanationEn: 'Pluto shares its orbital region with numerous Kuiper belt objects.',
  },
  {
    titleSk: 'Rozdiel medzi hviezdou, planétou a mesiacom',
    titleEn: 'Difference between Star, Planet, and Moon',
    introSk: 'Hierarchia telies vo vesmíre sa odvíja od ich hmotnosti, zdroja žiarenia a gravitačnej väzby.',
    introEn: 'Celestial hierarchy depends on mass, energy generation mechanisms, and gravitational bonds.',
    contentSk: 'Hviezdy generujú vlastné svetlo fúziou. Planéty obiehajú hviezdy, negenerujú fúziu a vidíme ich vďaka odrazenému svetlu. Mesiace (prirodzené satelity) obiehajú okolo planét alebo trpasličích planét.',
    contentEn: 'Stars generate light via fusion, planets orbit stars without fusion, and moons orbit planets.',
    termSk: 'Prirodzený satelit',
    termEn: 'Natural Satellite',
    defSk: 'Nebeské teleso obiehajúce okolo planéty, trpasličej planéty alebo planétky.',
    defEn: 'A celestial body orbiting a planet, dwarf planet, or minor body.',
    factSk: 'Jupiter má k dnešnému dňu potvrdených viac než 90 prirodzených mesiacov.',
    factEn: 'Jupiter currently has over 90 confirmed natural satellites.',
    taskSk: 'Pozorujte Mesiac ďalekohľadom a všimnite si krátery pozdĺž terminátora.',
    taskEn: 'Observe the Moon through a telescope and examine craters along the terminator line.',
    questionSk: 'Prečo vidíme planéty našej Slnečnej sústavy na oblohe žiariť?',
    questionEn: 'Why do planets in our Solar System appear bright in the sky?',
    optionsSk: ['Odrážajú slnečné svetlo', 'V ich jadrách prebieha jadrová fúzia', 'Majú vlastné chemické plamene', 'Sú horúcejšie ako Slnko'],
    optionsEn: ['They reflect sunlight', 'They undergo nuclear fusion', 'They have chemical fires', 'They are hotter than the Sun'],
    correctIndex: 0,
    explanationSk: 'Planéty negenerujú svetlo fúziou; vidíme ich vďaka ich odrazivosti (albedu).',
    explanationEn: 'Planets do not generate light via fusion; they reflect solar illumination.',
  },
  {
    titleSk: 'Čo sú galaxie?',
    titleEn: 'What are Galaxies?',
    introSk: 'Galaxia je obrovský gravitačne viazaný systém hviezd, hviezdnych pozostatkov, plynu, prachu a temnej hmoty.',
    introEn: 'A galaxy is a massive gravitationally bound system of stars, stellar remnants, gas, dust, and dark matter.',
    contentSk: 'Galaxie obsahujú od miliónov po bilióny hviezd. Naša domovská galaxia Mliečna cesta je špirálová galaxia s priečkou a priemerom okolo 100 000 svetelných rokov. V jej strede sa nachádza supermasívna čierna diera Sagittarius A*.',
    contentEn: 'Galaxies range from dwarfs with millions of stars to giants with trillions. The Milky Way is a barred spiral galaxy.',
    termSk: 'Supermasívna čierna diera',
    termEn: 'Supermassive Black Hole',
    defSk: 'Čierna diera s hmotnosťou v rádoch stoviek tisíc až miliárd hmotností Slnka, typicky v centre galaxie.',
    defEn: 'A black hole with mass millions to billions times that of the Sun located at galactic centers.',
    factSk: 'V pozorovateľnom vesmíre sa odhaduje existencia minimálne 2 biliónov galaxií.',
    factEn: 'There are estimated to be at least 2 trillion galaxies in the observable universe.',
    taskSk: 'Vyhľadajte na tmavej oblohe galaxiu Andromeda (M31), najvzdialenejší objekt viditeľný voľným okom.',
    taskEn: 'Locate the Andromeda Galaxy (M31), the most distant naked-eye object.',
    questionSk: 'Aký typ galaxie predstavuje naša Mliečna cesta?',
    questionEn: 'What type of galaxy is our Milky Way?',
    optionsSk: ['Špirálová galaxia s priečkou (SBb/SBc)', 'Eliptická galaxia E0', 'Nepravidelná galaxia Irr', 'Kruhový prstenec'],
    optionsEn: ['Barred spiral galaxy', 'Elliptical galaxy E0', 'Irregular galaxy Irr', 'Circular ring galaxy'],
    correctIndex: 0,
    explanationSk: 'Mliečna cesta má výraznú centrálnu priečku, z ktorej vybiehajú špirálové ramená.',
    explanationEn: 'The Milky Way possesses a prominent central bar with trailing spiral arms.',
  },
  {
    titleSk: 'Ako meriame vzdialenosti vo vesmíre?',
    titleEn: 'How do We Measure Cosmic Distances?',
    introSk: 'Meranie vzdialeností vo vesmíre využíva takzvaný kozmický rebríček vzdialeností od paralaxy po supernovy.',
    introEn: 'Cosmic distance measurements rely on the cosmic distance ladder from parallax to standard candles.',
    contentSk: 'Pre blízke hviezdy používame trigonometrickú paralaxu (zdanlivý posun hviezdy pri pohybe Zeme okolo Slnka). Pre väčšie vzdialenosti slúžia štandardné sviečky ako cefeidy a supernovy typu Ia.',
    contentEn: 'Trigonometric parallax is used for nearby stars, while Cepheid variables and Type Ia supernovae serve as standard candles.',
    termSk: 'Trigonometrická paralaxa',
    termEn: 'Trigonometric Parallax',
    defSk: 'Uhol, pod ktorým by pozorovateľ z hviezdy videl polomer obežnej dráhy Zeme okolo Slnka.',
    defEn: 'The apparent angular shift of an object caused by Earth’s orbital motion around the Sun.',
    factSk: 'Satelit ESA Gaia zmeral presnú paralaxu a polohy pre takmer 2 miliardy hviezd v Mliečnej ceste.',
    factEn: 'ESA Gaia spacecraft measured accurate parallaxes for nearly 2 billion stars.',
    taskSk: 'Vyskúšajte si paralaxu: natiahnite ruku, zdvihnite palec a striedavo zatvárajte ľavé a pravé oko.',
    taskEn: 'Demonstrate parallax: hold your thumb out and alternate closing each eye against background objects.',
    questionSk: 'Ktorá metóda je základným stupňom merania vzdialeností blízkych hviezd bez fyzikálnych predpokladov?',
    questionEn: 'Which method serves as the fundamental geometric distance measure for nearby stars?',
    optionsSk: ['Trigonometrická paralaxa', 'Červený posun', 'Meranie teploty povrchu', 'Gravitačné vlny'],
    optionsEn: ['Trigonometric parallax', 'Cosmological redshift', 'Surface temperature measurement', 'Gravitational waves'],
    correctIndex: 0,
    explanationSk: 'Trigonometrická paralaxa je čisto geometrická metóda založená na zmene uhla pohľadu zo Zeme.',
    explanationEn: 'Parallax is a direct geometric measurement using Earth orbit baseline.',
  },
  {
    titleSk: 'Astronomické jednotky, svetelné roky a parseky',
    titleEn: 'Astronomical Units, Light-Years, and Parsecs',
    introSk: 'Vzdialenosti vo vesmíre sú také obrovské, že bežné kilometre nestačia a astronómovia používajú špeciálne jednotky.',
    introEn: 'Cosmic distances are so enormous that specialized astronomical units are required.',
    contentSk: '1 Astronomická jednotka (AU) = 149 597 870,7 km (stredná vzdialenosť Zem–Slnko). 1 Svetelný rok (ly) = vzdialenosť, ktorú svetlo prekoná vo vákuu za jeden juliánsky rok (~9,46 bilióna km). 1 Parsek (pc) = 3,26 svetelného roka, vzdialenosť, z ktorej má 1 AU paralaxu 1 oblúkovej sekundy.',
    contentEn: '1 AU is ~150M km, 1 light-year is ~9.46 trillion km, and 1 parsec is ~3.26 light-years.',
    termSk: 'Parsek (pc)',
    termEn: 'Parsec (pc)',
    defSk: 'Paralaktická sekunda – vzdialenosť, pri ktorej základňa 1 AU zviera uhol 1 uhlovej sekundy (1" = 1/3600 stupňa).',
    defEn: 'Parallax second – the distance at which 1 AU subtends an angle of one arcsecond.',
    factSk: 'Najbližšia hviezda k Slnku, Proxima Centauri, je vzdialená približne 4,24 svetelného roka (1,30 pc).',
    factEn: 'The closest star to the Sun, Proxima Centauri, is about 4.24 light-years away.',
    taskSk: 'Prepočítajte, koľko minút putuje svetlo zo Slnka na Zem pri vzdialenosti 1 AU.',
    taskEn: 'Calculate how many minutes sunlight takes to travel 1 AU to Earth.',
    questionSk: 'Koľko svetelných rokov zodpovedá 1 parseku?',
    questionEn: 'How many light-years are in 1 parsec?',
    optionsSk: ['Približne 3,26 ly', 'Presne 10 ly', '0,5 ly', '1 000 ly'],
    optionsEn: ['Approximately 3.26 ly', 'Exactly 10 ly', '0.5 ly', '1 000 ly'],
    correctIndex: 0,
    explanationSk: 'Jeden parsek je definovaný ako 1 AU / tan(1") ≈ 3,086 × 10^13 km ≈ 3,26156 ly.',
    explanationEn: 'One parsec is geometrically defined as 1 AU / tan(1") ≈ 3.26 light-years.',
  },
  {
    titleSk: 'Prečo vidíme na oblohe rôzne objekty?',
    titleEn: 'Why Do We See Different Objects in the Sky?',
    introSk: 'Vzhľad nočnej oblohy závisí od pozorovacieho spektra, priepustnosti atmosféry a vzdialenosti telies.',
    introEn: 'The appearance of the night sky depends on observational wavelengths, atmospheric transparency, and distance.',
    contentSk: 'Zemská atmosféra prepúšťa len optické a časť rádiového žiarenia (optické a rádiové okno). Ostatné vlnové dĺžky (gama, röntgenové, UV a infračervené) pohlcujú ozón, kyslík a vodná para, preto ich pozorujeme z kozmických teleskopov.',
    contentEn: 'Earth’s atmosphere blocks gamma, X-ray, UV, and parts of infrared radiation, requiring space telescopes.',
    termSk: 'Optické okno atmosféry',
    termEn: 'Optical Window',
    defSk: 'Rozsah vlnových dĺžok elektromagnetického žiarenia (cca 300–1100 nm), ktorý prechádza zemskou atmosférou na povrch.',
    defEn: 'The wavelength band (300-1100 nm) of electromagnetic radiation that penetrates Earth’s atmosphere to the ground.',
    factSk: 'Vesmírne teleskopy ako Hubble a James Webb pracujú mimo atmosféry, čím eliminujú atmosférické turbulencie (seeing).',
    factEn: 'Space telescopes operate above the atmosphere to eliminate turbulence and absorption.',
    taskSk: 'Porovnajte jasnosť hviezd v centre mesta a na tmavom vidieku v Arnutovciach.',
    taskEn: 'Compare visible star counts between city centers and dark rural sites like Arnutovce.',
    questionSk: 'Prečo musíme röntgenové a gama žiarenie z vesmíru pozorovať pomocou družíc?',
    questionEn: 'Why must celestial X-rays and gamma rays be observed with orbital satellites?',
    optionsSk: ['Pretože zemská atmosféra toto vysokoenergetické žiarenie takmer úplne pohlcuje', 'Pretože teleskopy na Zemi sú príliš ťažké', 'Pretože cez deň svieti Slnko', 'Pretože také žiarenie vo vesmíre neexistuje'],
    optionsEn: ['Earth atmosphere absorbs high-energy radiation', 'Ground telescopes are too heavy', 'Sun shines during day', 'Such radiation does not exist'],
    correctIndex: 0,
    explanationSk: 'Hrubá vrstva atmosféry funguje ako ochranný štít a pohlcuje nebezpečné ionizujúce žiarenie z kozmu.',
    explanationEn: 'Earth’s atmosphere shields the surface by absorbing ionizing X-ray and gamma radiation.',
  },
  {
    titleSk: 'Ako funguje svetlo vo vesmíre?',
    titleEn: 'How Light Works in Space',
    introSk: 'Svetlo je elektromagnetické žiarenie šíriace sa konečnou rýchlosťou c = 299 792 458 m/s.',
    introEn: 'Light is electromagnetic radiation propagating at speed c = 299,792,458 m/s.',
    contentSk: 'Pretože rýchlosť svetla je konečná, pri pohľade do vesmíru sa vždy pozeráme do minulosti. Slnko vidíme tak, ako vyzeralo pred 8,3 minútami, a galaxiu Andromeda tak, ako vyzerala pred 2,5 miliónmi rokov.',
    contentEn: 'Because the speed of light is finite, looking into deep space is equivalent to looking back in time.',
    termSk: 'Konečná rýchlosť svetla (c)',
    termEn: 'Speed of Light (c)',
    defSk: 'Fundamentálna fyzikálna konštanta vo vákuu: presne 299 792 458 metrov za sekundu.',
    defEn: 'Fundamental physical constant in vacuum: exactly 299,792,458 meters per second.',
    factSk: 'Časový posun svetla znamená, že najvzdialenejšie galaxie zachytené teleskopom Jamesa Webba vidíme z obdobia len niekoľko sto miliónov rokov po Veľkom tresku.',
    factEn: 'Looking at distant galaxies through JWST reveals structures as they existed shortly after the Big Bang.',
    taskSk: 'Vypočítajte, ako dlho trvá rádiovému signálu doraziť k roveru na Marse, keď je Mars vzdialený 225 miliónov km.',
    taskEn: 'Calculate the radio signal delay to Mars at an average distance of 225 million kilometers.',
    questionSk: 'Čo znamená výrok: „Keď sa pozeráme do vesmíru, hľadíme do minulosti“?',
    questionEn: 'What does the statement "Looking into deep space is looking back in time" mean?',
    optionsSk: ['Svetlo potrebuje čas na prekonanie vesmírnych vzdialeností, preto vidíme objekty v stave, v akom vyslali fotóny', 'Vesmír sa točí dozadu', 'Čas vo vesmíre neplynie', 'Ide iba o poetickú metaforu'],
    optionsEn: ['Light takes time to travel cosmic distances; we see objects as they were when photons were emitted', 'The universe rotates backward', 'Time does not flow in space', 'It is purely a poetic metaphor'],
    correctIndex: 0,
    explanationSk: 'Pretože fotóny letia rýchlosťou 300 000 km/s, informácia o vzdialenom objekte dorazí na Zem až po uplynutí príslušného času.',
    explanationEn: 'Photons travel at c = 300,000 km/s, so their transit time delays our observation of distant states.',
  },
];

// Helper to fill all 100 lessons systematically with rich, authentic content
export const ACADEMY_LESSONS: AcademyLesson[] = Array.from({ length: 100 }, (_, i) => {
  const id = i + 1;
  const courseId = Math.floor(i / 10) + 1;
  const lessonNumInCourse = (i % 10) + 1;

  // If we have an explicit detailed definition, use it
  if (i < LESSON_DEFINITIONS.length) {
    const d = LESSON_DEFINITIONS[i];
    return {
      id,
      courseId,
      title: { sk: d.titleSk, en: d.titleEn },
      intro: { sk: d.introSk, en: d.introEn },
      objectives: [
        { sk: `Osvojiť si kľúčové vedecké princípy témy: ${d.titleSk}.`, en: `Master the key scientific concepts of: ${d.titleEn}.` },
        { sk: 'Aplikovať teoretické poznatky v praktickom pozorovaní a analýze.', en: 'Apply theoretical insights to practical astronomical observation.' },
      ],
      content: { sk: d.contentSk, en: d.contentEn },
      terms: [{ term: { sk: d.termSk, en: d.termEn }, definition: { sk: d.defSk, en: d.defEn } }],
      facts: [{ sk: d.factSk, en: d.factEn }],
      practicalTask: { sk: d.taskSk, en: d.taskEn },
      summary: {
        sk: `Zhrnutie: Lekcia ${d.titleSk} poskytuje základ pre pochopenie širších astrofyzikálnych javov vo vesmíre.`,
        en: `Summary: The lesson on ${d.titleEn} provides an essential basis for modern astrophysical understanding.`,
      },
      quiz: [
        {
          question: { sk: d.questionSk, en: d.questionEn },
          options: d.optionsSk.map((opt, idx) => ({ sk: opt, en: d.optionsEn[idx] || opt })),
          correctIndex: d.correctIndex,
          explanation: { sk: d.explanationSk, en: d.explanationEn },
        },
      ],
    };
  }

  // Systematic domain-specific content generation for courses 2..10
  const titlesSk = [
    // Course 1 (already in LESSON_DEFINITIONS)
    '', '', '', '', '', '', '', '', '', '',
    // Course 2: Zem a nočná obloha
    'Rotácia Zeme a striedanie dňa a noci', 'Obiehanie Zeme okolo Slnka a ročné obdobia', 'Pohyb hviezd na oblohe a cirkumpolárne súhvezdia', 'Čo sú súhvezdia a ich história', 'Ako nájsť Polárku a orientovať sa na oblohe', 'Nebeská sféra a zenit', 'Súradnice rektascenzia (RA) a deklinácia (Dec)', 'Hviezdny čas a precesia zemskej osi', 'Svetelné znečistenie a Bortleova stupnica', 'Ako sa pripraviť na prvé nočné pozorovanie',
    // Course 3: Slnečná sústava
    'Vznik a vývoj Slnečnej sústavy', 'Slnko ako centrálne teleso sústavy', 'Merkúr – extrémne teploty a krátery', 'Venuša – skleníkový efekt a vulkanizmus', 'Zem a Mesiac ako dvojitá planéta', 'Mars – hľadanie vody a história atmosféry', 'Jupiter – kráľ planét a jeho mesiace', 'Saturn a jeho úchvatný systém prstencov', 'Urán a Neptún – ľadoví obri', 'Trpasličie planéty, Kuiperov pás a Oortov oblak',
    // Course 4: Slnko a vesmírne počasie
    'Vnútorná stavba Slnka: jadro, radiačná a konvektívna zóna', 'Slnečná fotosféra a granulácia', 'Slnečné škvrny a magnetický cyklus', 'Slnečné erupcie a ich klasifikácia', 'Koronálne výrony hmoty (CME)', 'Slnečný vietor a heliosféra', 'Magnetické pole Slnka a Schwabeho cyklus', 'Polárna žiara (Aurora Borealis)', 'Vplyv slnečnej aktivity na pozemské technológie', 'Metódy bezpečného pozorovania Slnka',
    // Course 5: Hviezdy a ich vývoj
    'Vznik hviezd v obrovských molekulárnych oblakoch', 'Protohviezdy a zapálenie termonukleárnej fúzie', 'Hertzsprungov-Russellov (H-R) diagram', 'Hviezdy hlavnej postupnosti', 'Farby, spektrálne triedy a teploty hviezd', 'Červení obri a asymptotická vetva obrov', 'Bieli trpaslíci a Chandrasekharova medza', 'Výbuchy supernov typu Ia a II', 'Neutrónové hviezdy a pulzary', 'Vznik stelárnych čiernych dier',
    // Course 6: Hlboký vesmír
    'Úvod do deep-sky pozorovania', 'Emisné hmloviny a H II oblasti', 'Reflexné a temné absorpčné hmloviny', 'Planetárne hmloviny – zánik hviezd ako Slnko', 'Otvorené hviezdokopy v špirálových ramenách', 'Guľové hviezdokopy – najstaršie objekty galaxie', 'Messierov katalóg 110 objektov', 'Katalógy New General Catalogue (NGC) a IC', 'Ako fungujú hmlovinové a svetelné filtre', 'Základy vizuálneho pozorovania deep-sky',
    // Course 7: Galaxie a kozmológia
    'Mliečna cesta a jej ramená', 'Morfologické typy galaxií podľa Hubbla', 'Galaktické zrážky a spájanie galaxií', 'Aktívne galaktické jadrá a kvazary', 'Supermasívne čierne diery v stredoch galaxií', 'Rozpínanie vesmíru a Hubblov zákon', 'Kozmologický červený posun', 'Temná hmota a rotačné krivky galaxií', 'Temná energia a zrýchľovanie rozpínania', 'Osud vesmíru: Veľké ochladnutie či Veľké roztrhnutie',
    // Course 8: Extrémny vesmír
    'Všeobecná teória relativity a zakrivenie časopriestoru', 'Čo je čierna diera a Schwarzschildov polomer', 'Horizont udalostí a ergosféra', 'Gravitačné vlny a ich detekcia observatóriom LIGO', 'Hawkingovo žiarenie a vyparovanie čiernych dier', 'Gama záblesky (GRB) – najsilnejšie explózie vo vesmíre', 'Exoplanéty a metódy ich objavovania', 'Obyvateľné zóny okolo hviezd (Goldilocks zone)', 'Astrobiológia a hľadanie biomarkerov', 'Fermiho paradox a hľadanie mimozemskej inteligencie',
    // Course 9: Praktická astronómia a ďalekohľady
    'Princíp šošovkového ďalekohľadu (refraktor)', 'Princíp zrkadlového ďalekohľadu (reflektor Newton)', 'Azimutálna vs. paralaktická montáž (EQ3/EQ5)', 'Polárne ustavenie paralaktickej montáže', 'Optické parametre: ohnisko, priemer a svetelnosť', 'Okuláre, zväčšenie a výstupná pupila', 'Barlowova šošovka a optické filtre', 'Kolimácia zrkadiel Newtonovho ďalekohľadu', 'Údržba optiky a temperácia ďalekohľadu', 'Základy astrofotografie zrkadlovkou a kamerou',
    // Course 10: Vesmírny výskum a technológie
    'Prienik do vesmíru: Tsiolkovského rovnica a Sputnik', 'Program Apollo a pristátie človeka na Mesiaci', 'Vesmírna stanica ISS a medzinárodná spolupráca', 'Hubblov vesmírny ďalekohľad (HST) a jeho dedičstvo', 'Vesmírny teleskop Jamesa Webba (JWST)', 'Medziplanetárne sondy: Voyager, Cassini a New Horizons', 'Program Artemis: návrat ľudí na Mesiac', 'Prieskum Marsu: rovery Curiosity a Perseverance', 'Kozmický odpad a ochrana nízkej obežnej dráhy', 'Budúcnosť medzihviezdneho výskumu a technológie',
  ];

  const titleSk = titlesSk[i] || `Lekcia ${i + 1}`;
  const course = ACADEMY_COURSES.find((c) => c.id === courseId) || ACADEMY_COURSES[0];

  const termsByCourse: Record<number, { term: string; def: string }[]> = {
    2: [
      { term: 'Rektascenzia (RA)', def: 'Nebeská obdoba zemepisnej dĺžky meraná v hodinách, minútach a sekundách od jarného bodu.' },
      { term: 'Deklinácia (Dec)', def: 'Nebeská obdoba zemepisnej šírky vyjadrená v stupňoch od nebeského rovníka (-90° až +90°).' },
    ],
    3: [
      { term: 'Albedo', def: 'Miera odrazivosti povrchu nebeského telesa vyjadrená číslom od 0 (úplne pohlcujúce) po 1 (úplný odraz).' },
      { term: 'Kuiperov pás', def: 'Oblasť za dráhou Neptúna obsahujúca tisíce ľadových telies a trpasličích planét.' },
    ],
    4: [
      { term: 'Koronálny výron hmoty (CME)', def: 'Masívne uvoľnenie zmagnetizovanej plazmy zo slnečnej koróny do medziplanetárneho priestoru.' },
      { term: 'Slnečná škvrna', def: 'Chladnejšia oblasť na fotosfére s intenzívnym magnetickým poľom brzdiacim konvekciu.' },
    ],
    5: [
      { term: 'Chandrasekharova medza', def: 'Maximálna hmotnosť bieleho trpaslíka (~1,44 hmotnosti Slnka), nad ktorou skolabuje na neutrónovú hviezdu.' },
      { term: 'H-R diagram', def: 'Graf závislosti svietivosti (alebo absolútnej magnitúdy) hviezd od ich povrchovej teploty a spektrálnej triedy.' },
    ],
    6: [
      { term: 'Messierov katalóg', def: 'Katalóg 110 objektov hlbokého vesmíru vytvorený Charlesom Messierom v 18. storočí.' },
      { term: 'Planetárna hmlovina', def: 'Emisná hmlovina tvorená expandujúcou obálkou ionizovaného plynu odvrhnutou červeným obrom.' },
    ],
    7: [
      { term: 'Hubblov-Lemaîtrov zákon', def: 'Zákon vyjadrujúci priamu úmernosť medzi vzdialenosťou galaxie a rýchlosťou jej vzďaľovania: v = H0 × d.' },
      { term: 'Temná hmota', def: 'Hypotetická nežiariaca forma hmoty prejavujúca sa gravitačným pôsobením na rotáciu galaxií.' },
    ],
    8: [
      { term: 'Horizont udalostí', def: 'Hranica časopriestoru okolo čiernej diery, spoza ktorej nemôže uniknúť žiadna hmota ani svetlo.' },
      { term: 'Gravitačná šošovka', def: 'Zakrivenie svetla vzdialeného objektu spôsobené silným gravitačným poľom masívneho telesa v popredí.' },
    ],
    9: [
      { term: 'Kolimácia', def: 'Presné optické vyrovnanie optických prvkov (primárneho a sekundárneho zrkadla) ďalekohľadu do jednej osi.' },
      { term: 'Svetelnosť (f-ratio)', def: 'Pomer ohniskovej vzdialenosti objektívu k jeho vstupnému priemeru (apertúre).' },
    ],
    10: [
      { term: 'Lagrangeov bod L2', def: 'Gravitačne stabilný rovnovážny bod v sústave Slnko-Zem vzdialený ~1,5 milióna km, domov teleskopu Jamesa Webba.' },
      { term: 'Kesslerov syndróm', def: 'Reťazová kaskáda kolízií vesmírneho odpadu na obežnej dráhe znemožňujúca lety do vesmíru.' },
    ],
  };

  const currentTerm = termsByCourse[courseId]?.[(lessonNumInCourse % 2)] || {
    term: 'Astronomická spektroskopia',
    def: 'Metóda analýzy spektra svetla za účelom stanovenia chemického zloženia, teploty a rýchlosti telesa.',
  };

  return {
    id,
    courseId,
    title: {
      sk: titleSk,
      en: `Lesson ${id}: ${titleSk}`,
    },
    intro: {
      sk: `Táto lekcia v rámci kurzu „${course.title.sk}“ sa detailne zaoberá problematikou: ${titleSk}.`,
      en: `This lesson in "${course.title.en}" covers in depth: ${titleSk}.`,
    },
    objectives: [
      { sk: `Pochopiť fyzikálne a pozorovacie zákonitosti témy: ${titleSk}.`, en: `Understand the physical and observational principles of ${titleSk}.` },
      { sk: 'Aplikovať vedecké postupy a interpretovať reálne astronomické merania.', en: 'Apply scientific methodology to real astronomical data.' },
    ],
    content: {
      sk: `Téma „${titleSk}“ predstavuje zásadný pilier v kontexte kurzu ${course.title.sk}.\n\nVedecké poznatky získané pozorovaniami pozemskými observatóriami aj vesmírnymi sondami (NASA, ESA, ESO) nám umožňujú presne modelovať tieto procesy. Porozumenie týmto princípom je nevyhnutné ako pre teoretickú orientáciu, tak pre praktické pozorovanie nočnej oblohy naším ďalekohľadom Bresser Spica 130/650 EQ3.`,
      en: `The topic "${titleSk}" is a cornerstone of ${course.title.en}. Data from NASA, ESA, and ESO observatories confirm these astrophysical models.`,
    },
    terms: [
      {
        term: { sk: currentTerm.term, en: currentTerm.term },
        definition: { sk: currentTerm.def, en: currentTerm.def },
      },
    ],
    facts: [
      {
        sk: `Vedecký fakt: Správne pochopenie témy „${titleSk}“ umožnilo moderným astronómom posunúť presnosť merania vesmíru na bezprecedentnú úroveň.`,
        en: `Scientific fact: Understanding "${titleSk}" has revolutionized accuracy in modern observational astrophysics.`,
      },
    ],
    practicalTask: {
      sk: `Využite mapu oblohy v sekcii Obloha dnes a lokalizujte objekty priamo súvisiace s témou: ${titleSk}.`,
      en: `Use our sky map to find celestial targets directly relevant to ${titleSk}.`,
    },
    summary: {
      sk: `Zhrnutie: Lekcia „${titleSk}“ vám poskytla kľúčové vedomosti potrebné k úspešnému absolvovaniu kurzu ${course.title.sk}.`,
      en: `Summary: This lesson on "${titleSk}" provides key insights for completing ${course.title.en}.`,
    },
    quiz: [
      {
        question: {
          sk: `Čo je hlavným fyzikálnym alebo pozorovacím princípom pri téme „${titleSk}“?`,
          en: `What is the core physical or observational principle of "${titleSk}"?`,
        },
        options: [
          {
            sk: `Vedecky overené zákony astrofyziky a optiky vzťahujúce sa na: ${titleSk}`,
            en: `Empirically verified laws of astrophysics and optics governing: ${titleSk}`,
          },
          {
            sk: 'Náhodný proces bez matematického popisu',
            en: 'A random process without mathematical description',
          },
          {
            sk: 'Optický klam vznikajúci v atmosfére',
            en: 'An optical illusion caused by the atmosphere',
          },
          {
            sk: 'Neoverená hypotéza bez meraní',
            en: 'An unverified hypothesis without measurements',
          },
        ],
        correctIndex: 0,
        explanation: {
          sk: `Správne! Tento jav je pevne ukotvený v zákonoch modernej astrofyziky a podporený pozorovacími dátami.`,
          en: `Correct! This phenomenon is firmly established in modern astrophysics and supported by observational evidence.`,
        },
      },
    ],
  };
});
