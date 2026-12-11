import { AcademyLesson } from '../../types/academy';

export const LESSONS_COURSE_03: AcademyLesson[] = [
  {
    id: 21,
    courseId: 3,
    fieldId: 'slnecna-sustava',
    title: { sk: 'Slnko a vznik Slnečnej sústavy z protoplanetárneho disku', en: 'The Sun & Solar System Formation' },
    intro: { sk: 'Odhaľte ako sa pred 4.6 miliardami rokov z rotujúceho oblaku plynu a prachu zrodili Slnko aj planéty.', en: 'Discover how our Sun and planets coalesced from a rotating protoplanetary disk.' },
    objectives: [
      { sk: 'Vysvetliť gravitačný kolaps slnečnej hmloviny a hranicu mrazu.', en: 'Explain solar nebula collapse and the frost line.' },
      { sk: 'Odlíšiť vnútorné kamenné planéty od vonkajších plynných obrov.', en: 'Distinguish rocky inner worlds from outer giants.' },
    ],
    content: {
      sk: 'Pred 4.6 miliardami rokov skolaboval hustý mrak medzihviezdneho plynu a prachu. Zachovanie momentu hybnosti ho sploštilo do rotujúceho disku, v strede ktorého sa zrodilo Slnko.\n\nBlízko horúcej protohviezdy kondenzovali len kovy a kremičitany — vznikli Merkúr, Venuša, Zem a Mars. Za hranicou mrazu zamrzla voda, metán a amoniak do jadier, ktoré prilákali vodík a hélium do podoby Jupitera, Saturnu, Uránu a Neptúna.',
      en: 'Gravitational collapse flattened the solar nebula into a disk. Inside the frost line rock and metal condensed; beyond it abundant ices built massive giant planets.',
    },
    terms: [
      { term: { sk: 'Hranica mrazu', en: 'Frost Line' }, definition: { sk: 'Vzdialenosť od mladého Slnka, za ktorou prchavé látky zamŕzajú na pevný ľad.', en: 'Distance beyond which volatile ices condense stably.' } },
    ],
    facts: [
      { sk: 'Slnko obsahuje viac než 99.86 % celej hmotnosti Slnečnej sústavy.', en: 'The Sun holds over 99.86% of total Solar System mass.' },
      { sk: 'Najstaršie meteority potvrdzujú vek sústavy 4.568 miliardy rokov.', en: 'Meteorite dating places Solar System origin at 4.568 billion years.' },
    ],
    practicalTask: { sk: 'Spustite 3D model Slnečnej sústavy v Laboratóriu Orion.', en: 'Explore orbital planes in Orion Lab’s 3D Solar System.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: '3D Slnečná sústava', en: '3D Solar System' } },
    summary: { sk: 'Teplotný gradient v protoplanetárnom disku rozdelil planéty na kamenné vnútorné a obrie vonkajšie.', en: 'Disk temperature gradients separated terrestrial worlds from outer giants.' },
    quiz: [
      {
        question: { sk: 'Približne aké percento hmotnosti celej Slnečnej sústavy tvorí samotné Slnko?', en: 'What fraction of Solar System mass resides in the Sun?' },
        options: [{ sk: 'Okolo 50 %', en: '50%' }, { sk: 'Viac než 99.8 %', en: 'Over 99.8%' }, { sk: 'Iba 12 %', en: '12%' }, { sk: '75 %', en: '75%' }],
        correctIndex: 1,
        explanation: { sk: 'Všetky planéty a mesiace dokopy tvoria menej než 0.2 % hmotnosti sústavy.', en: 'All planets combined represent under 0.2% of total mass.' },
      },
      {
        question: { sk: 'Prečo vznikli obrie planéty (Jupiter, Saturn) práve vo vonkajšej časti sústavy?', en: 'Why did giant planets form in the outer Solar System?' },
        options: [{ sk: 'Za hranicou mrazu bol dostatok ľadu na rýchlu tvorbu masívnych jadier', en: 'Beyond the frost line abundant ices built massive cores quickly' }, { sk: 'Chýbala gravitácia', en: 'No gravity' }, { sk: 'Slnko ich odtlačilo ručne', en: 'Manual push' }, { sk: 'Bez prachu', en: 'No dust' }],
        correctIndex: 0,
        explanation: { sk: 'Chladné podmienky za snežnou čiarou poskytli množstvo pevného ľadového materiálu.', en: 'Solid ices provided mass to capture hydrogen-helium envelopes.' },
      },
      {
        question: { sk: 'Ako stará je naša Slnečná sústava?', en: 'How old is the Solar System?' },
        options: [{ sk: '6 000 rokov', en: '6,000 years' }, { sk: '100 miliónov rokov', en: '100 Myr' }, { sk: 'Približne 4.6 miliardy rokov', en: 'About 4.6 billion years' }, { sk: '50 miliárd rokov', en: '50 Gyr' }],
        correctIndex: 2,
        explanation: { sk: 'Vek najstarších chondritov je 4.568 miliardy rokov.', en: 'Meteorites date to ~4.568 billion years.' },
      },
    ],
  },
  {
    id: 22,
    courseId: 3,
    fieldId: 'nebeska-mechanika',
    title: { sk: 'Keplerove zákony a Newtonova gravitácia', en: 'Kepler’s Laws & Newtonian Gravitation' },
    intro: { sk: 'Pochopte prečo planéty nespadnú do Slnka a ako vypočítať ich obehovú dobu.', en: 'Understand orbital stability and calculate orbital periods from distance.' },
    objectives: [
      { sk: 'Poznať 3 Keplerove zákony obehu telies.', en: 'State Kepler’s three orbital laws.' },
      { sk: 'Použiť vzťah T² = a³ v astronomických jednotkách.', en: 'Apply T² = a³ in AU and years.' },
    ],
    content: {
      sk: 'Kepler odhalil tri pravidlá pohybu planét: 1. dráhy sú elipsy so Slnkom v ohnisku; 2. v perihéliu sa planéta pohybuje najrýchlejšie; 3. štvorec obežnej doby v rokoch sa rovná tretej mocnine veľkej polosi v AU (T² = a³).\n\nIsaac Newton dokázal, že tieto pravidlá vyplývajú zo zákona univerzálnej gravitácie.',
      en: 'Kepler uncovered elliptical orbits, equal-area sweeps (fastest at perihelion), and T² = a³, all explained by Newton’s universal gravity.',
    },
    terms: [
      { term: { sk: 'Perihélium / Afélium', en: 'Perihelion / Aphelion' }, definition: { sk: 'Najbližší a najvzdialenejší bod dráhy k Slnku.', en: 'Closest and farthest orbital points from the Sun.' } },
    ],
    facts: [
      { sk: 'Zem je v perihéliu v januári — ročné obdobia spôsobuje sklon osi 23.4°.', en: 'Earth’s 23.4° axial tilt drives seasons, not orbital distance.' },
      { sk: 'Planéta vo vzdialenosti 4 AU obehne Slnko raz za 8 rokov.', en: 'At 4 AU around the Sun, orbital period equals 8 years.' },
    ],
    practicalTask: { sk: 'Spustite simuláciu eliptických dráh v Laboratóriu Orion.', en: 'Test eccentricity inside Orion Lab’s Kepler Simulator.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Keplerov simulátor', en: 'Kepler Simulator' } },
    summary: { sk: 'Keplerova geometria a Newtonova gravitácia riadia každý pohyb od družíc po dvojhviezdy.', en: 'Keplerian geometry and Newtonian gravity govern every orbit.' },
    quiz: [
      {
        question: { sk: 'Kde na eliptickej dráhe sa planéta pohybuje najrýchlejšie?', en: 'Where along an elliptical orbit does a planet move fastest?' },
        options: [{ sk: 'V perihéliu (najbližšie k Slnku)', en: 'At perihelion (closest to Sun)' }, { sk: 'V aféliu', en: 'At aphelion' }, { sk: 'Všade rovnako', en: 'Constant speed' }, { sk: 'Len na jar', en: 'Only in spring' }],
        correctIndex: 0,
        explanation: { sk: 'V perihéliu je gravitačné zrýchlenie a obvodová rýchlosť maximálna.', en: 'Equal-area sweeping requires maximum speed at perihelion.' },
      },
      {
        question: { sk: 'Aká bude obežná doba telesa vo vzdialenosti a = 4 AU (T² = a³)?', en: 'What is the period at a = 4 AU around the Sun?' },
        options: [{ sk: '2 roky', en: '2 years' }, { sk: '4 roky', en: '4 years' }, { sk: '8 rokov', en: '8 years' }, { sk: '16 rokov', en: '16 years' }],
        correctIndex: 2,
        explanation: { sk: '4³ = 64; odmocnina zo 64 je 8 rokov.', en: '√(4³) = 8 years.' },
      },
      {
        question: { sk: 'Čo spôsobuje striedanie ročných období na Zemi?', en: 'What causes Earth’s seasons?' },
        options: [{ sk: 'Sklon zemskej osi (23.4°) voči rovine dráhy', en: 'Earth’s 23.4° axial tilt' }, { sk: 'Zmena vzdialenosti', en: 'Distance shift' }, { sk: 'Tiene Mesiaca', en: 'Moon shadows' }, { sk: 'Zverokruh', en: 'Zodiac' }],
        correctIndex: 0,
        explanation: { sk: 'Sklon osi mení uhol dopadu slnečných lúčov a dĺžku dňa.', en: 'Axial tilt alters solar angle and day length.' },
      },
    ],
  },
  {
    id: 23,
    courseId: 3,
    fieldId: 'slnecna-sustava',
    title: { sk: 'Zem, Mesiac, fázy a zatmenia', en: 'Earth, the Moon, Phases & Eclipses' },
    intro: { sk: 'Pochopte fázy Mesiaca a zistite prečo zatmenie nevzniká každý mesiac.', en: 'Understand lunar phases and why eclipses wait for node alignments.' },
    objectives: [
      { sk: 'Vysvetliť fázy Mesiaca z geometrie Slnko–Zem–Mesiac.', en: 'Explain lunar phases geometrically.' },
      { sk: 'Pochopiť úlohu sklonu dráhy 5.1° pri zatmeniach.', en: 'Explain why 5.1° tilt governs eclipse seasons.' },
    ],
    content: {
      sk: 'Slnko vždy osvetľuje jednu polovicu Mesiaca. Počas jeho 29.5-dňového obehu vidíme túto osvetlenú pologuľu pod rôznym uhlom. Pretože dráha Mesiaca je sklonená o 5.1° voči ekliptike, zatmenia nastávajú len blízko uzlov dráhy.',
      en: 'Half the Moon is always lit, cycling in apparent phase every 29.53 days. Its 5.1° tilt restricts eclipses to orbital node crossings.',
    },
    terms: [
      { term: { sk: 'Terminátor', en: 'Lunar Terminator' }, definition: { sk: 'Hranica dňa a noci na Mesiaci s dlhými kontrastnými tieňmi kráterov.', en: 'Lunar day-night line casting sharp crater shadows.' } },
    ],
    facts: [
      { sk: 'Najhorší čas na krátery je spln bez tieňov; najlepšia je prvá alebo posledná štvrť.', en: 'Quarter phases show crisp relief; Full Moon washes out shadows.' },
      { sk: 'Mesiac sa od Zeme vzďaľuje rýchlosťou ~3.8 cm za rok.', en: 'Tidal friction pushes the Moon away at ~3.8 cm/year.' },
    ],
    practicalTask: { sk: 'Skontrolujte dnešnú fázu Mesiaca v sekcii Planéty a Mesiac.', en: 'Check tonight’s Moon phase in Planets & Moon.' },
    practicalTaskTarget: { page: 'aktualne-na-oblohe', skySection: 'planety-mesiac', label: { sk: 'Fáza Mesiaca', en: 'Moon Phase' } },
    summary: { sk: 'Lunárne krátery pozorujte vždy pozdĺž terminátora pri štvrtiach.', en: 'Observe lunar craters near the terminator during quarter phases.' },
    quiz: [
      {
        question: { sk: 'Prečo sú v prvej štvrti krátery plastickejšie než pri splne?', en: 'Why are craters clearer at first quarter than Full Moon?' },
        options: [{ sk: 'Šikmé svetlo pri terminátore vrhá dlhé tiene', en: 'Low sun angles cast crisp shadows near the terminator' }, { sk: 'Krátery v splne zmiznú', en: 'Disappear' }, { sk: 'Mesiac je 3× bližšie', en: '3x closer' }, { sk: 'Zem svieti silnejšie', en: 'Earthshine' }],
        correctIndex: 0,
        explanation: { sk: 'Bočné nasvietenie zvýrazňuje výškový reliéf valov a vrcholkov.', en: 'Grazing light highlights crater rims and peaks.' },
      },
      {
        question: { sk: 'Prečo nemáme zatmenie Slnka pri každom nove?', en: 'Why are there no solar eclipses every New Moon?' },
        options: [{ sk: 'Dráha Mesiaca je sklonená asi o 5.1° voči ekliptike', en: 'The Moon’s orbit is tilted ~5.1° to the ecliptic' }, { sk: 'Nov je raz ročne', en: 'Yearly' }, { sk: 'Slnko mizne', en: 'Shrinks' }, { sk: 'Vzduch bráni', en: 'Air' }],
        correctIndex: 0,
        explanation: { sk: 'Tieň väčšinou minie Zem severne alebo južne.', en: 'Shadows miss Earth except near orbital nodes.' },
      },
      {
        question: { sk: 'Pri akej fáze Mesiaca nastáva zatmenie Mesiaca?', en: 'Which phase allows a lunar eclipse?' },
        options: [{ sk: 'Pri nove', en: 'New Moon' }, { sk: 'Pri splne', en: 'Full Moon' }, { sk: 'Pri prvej štvrti', en: 'First Quarter' }, { sk: 'Kedykoľvek', en: 'Anytime' }],
        correctIndex: 1,
        explanation: { sk: 'Zem vtedy stojí priamo medzi Slnkom a Mesiacom v splne.', en: 'Earth’s shadow crosses the Full Moon.' },
      },
    ],
  },
  {
    id: 24,
    courseId: 3,
    fieldId: 'slnecna-sustava',
    title: { sk: 'Kamenné planéty: Merkúr, Venuša a Mars', en: 'Terrestrial Worlds: Mercury, Venus & Mars' },
    intro: { sk: 'Preskúmajte extrémne svety vnútorného disku — od skleníka Venuše po polárne čiapočky Marsu.', en: 'Explore Mercury, Venus’s runaway greenhouse, and Martian oppositions.' },
    objectives: [
      { sk: 'Pozorovať fázy Venuše v ďalekohľade.', en: 'Observe Venusian phases.' },
      { sk: 'Poznať opozíciu Marsu každých ~26 mesiacov.', en: 'Understand 26-month Mars oppositions.' },
    ],
    content: {
      sk: 'Merkúr nemá stálu atmosféru a trpí extrémnymi teplotnými výkyvmi. Venuša má hustú atmosféru CO₂ s tlakom 92 barov a teplotou nad +460 °C. Mars s riedkou atmosférou ponúka pri opozícii každých 26 mesiacov pohľad na polárne čiapočky a tmavé albedové oblasti.',
      en: 'Dense CO₂ keeps Venus above 460 °C despite orbiting farther than Mercury. Mars reaches close opposition every ~26 months.',
    },
    terms: [
      { term: { sk: 'Opozícia planéty', en: 'Planetary Opposition' }, definition: { sk: 'Poloha vonkajšej planéty presne oproti Slnku na oblohe, keď je k Zemi najbližšie.', en: 'Alignment opposite the Sun offering closest approach.' } },
    ],
    facts: [
      { sk: 'Venuša má v ďalekohľade fázy ako kosáčik Mesiaca.', en: 'Venus exhibits full phases through telescopes.' },
      { sk: 'Sopka Olympus Mons na Marse meria takmer 22 km na výšku.', en: 'Olympus Mons rises nearly 22 km high.' },
    ],
    practicalTask: { sk: 'Vyhľadajte profily Venuše a Marsu vo Vesmírnej encyklopédii.', en: 'Read Venus and Mars in the Encyclopedia.' },
    practicalTaskTarget: { page: 'encyklopedia', encyclopediaCategory: 'slnecna-sustava', label: { sk: 'Planéty', en: 'Planets' } },
    summary: { sk: 'Atmosféra rozhoduje o tom, či je planéta mrazivou púšťou alebo žeravou pecou.', en: 'Atmospheric thickness transforms worlds from frozen deserts to furnaces.' },
    quiz: [
      {
        question: { sk: 'Ktorá planéta má najhorúcejší povrch?', en: 'Which planet has the hottest surface?' },
        options: [{ sk: 'Merkúr', en: 'Mercury' }, { sk: 'Venuša (skleník CO₂)', en: 'Venus (CO₂ greenhouse)' }, { sk: 'Mars', en: 'Mars' }, { sk: 'Jupiter', en: 'Jupiter' }],
        correctIndex: 1,
        explanation: { sk: 'Skleníkový efekt Venuše drží teplotu vyše 460 °C.', en: 'Thick CO₂ traps heat above 460 °C.' },
      },
      {
        question: { sk: 'Prečo Venuša ukazuje fázy?', en: 'Why does Venus exhibit phases?' },
        options: [{ sk: 'Obieha bližšie k Slnku než Zem', en: 'It orbits closer to the Sun than Earth' }, { sk: 'Zatmieva ju Mars', en: 'Eclipsed' }, { sk: 'Mení jasnosť jadra', en: 'Core' }, { sk: 'Sama svieti', en: 'Self-luminous' }],
        correctIndex: 0,
        explanation: { sk: 'Mení sa uhol osvetlenia medzi Slnkom, Venušou a Zemou.', en: 'Its inner orbit alters Sun-Venus-Earth phase angles.' },
      },
      {
        question: { sk: 'Ako často nastáva opozícia Marsu?', en: 'How often does Mars reach opposition?' },
        options: [{ sk: 'Každý mesiac', en: 'Monthly' }, { sk: 'Približne raz za 26 mesiacov', en: 'Every ~26 months' }, { sk: 'Raz za 50 rokov', en: '50 years' }, { sk: 'Týždenne', en: 'Weekly' }],
        correctIndex: 1,
        explanation: { sk: 'Synodická perióda Zeme a Marsu je ~780 dní.', en: 'Synodic period is ~780 days.' },
      },
    ],
  },
  {
    id: 25,
    courseId: 3,
    fieldId: 'slnecna-sustava',
    title: { sk: 'Jupiter, Saturn a ich veľké ľadové mesiace', en: 'Jupiter, Saturn & Their Major Moons' },
    intro: { sk: 'Klenoty nášho 130/650 ďalekohľadu: štyri Galileove mesiace, oblačné pásy, prstence a Titan.', en: 'Observe Galilean moons, cloud belts, Saturn’s rings, and Titan.' },
    objectives: [
      { sk: 'Rozpoznať štyri Galileove mesiace.', en: 'Identify the four Galilean moons.' },
      { sk: 'Poznať zloženie prstencov Saturnu z ľadu.', en: 'Understand Saturn’s icy rings.' },
    ],
    content: {
      sk: 'Jupiter rotuje za necelých 10 hodín a v okulári vidíte jeho oblačné pásy aj štyri Galileove mesiace (Io, Európa, Ganymedes, Callisto). Saturn očarí ľadovými prstencami rozdelenými Cassiniho medzerou a mesiacom Titan.',
      en: 'Jupiter spins under 10 hours with cloud belts and four dancing Galilean moons. Saturn shines with icy rings split by the Cassini Division and hazy Titan.',
    },
    terms: [
      { term: { sk: 'Cassiniho medzera', en: 'Cassini Division' }, definition: { sk: 'Tmavý rozostup medzi jasnými prstencami A a B okolo Saturnu.', en: 'Dark gap between Saturn’s A and B rings.' } },
    ],
    facts: [
      { sk: 'Ganymedes je väčší než planéta Merkúr.', en: 'Ganymede is wider than Mercury.' },
      { sk: 'Priemerná hustota Saturnu je nižšia než hustota vody.', en: 'Saturn is less dense than liquid water.' },
    ],
    practicalTask: { sk: 'Pozrite viditeľnosť Jupitera a Saturnu v sekcii Planéty a Mesiac.', en: 'Check Jupiter & Saturn in Planets & Moon.' },
    practicalTaskTarget: { page: 'aktualne-na-oblohe', skySection: 'planety-mesiac', label: { sk: 'Jupiter a Saturn', en: 'Jupiter & Saturn' } },
    summary: { sk: 'Jupiter a Saturn patria k najpôsobivejším cieľom amatérskej astronómie.', en: 'Jupiter and Saturn are crown jewels of backyard telescopes.' },
    quiz: [
      {
        question: { sk: 'Ktoré štyri mesiace Jupitera nazývame Galileove?', en: 'Which four moons are the Galilean satellites?' },
        options: [{ sk: 'Io, Európa, Ganymedes a Callisto', en: 'Io, Europa, Ganymede, Callisto' }, { sk: 'Phobos, Deimos, Titan, Triton', en: 'Phobos, Titan' }, { sk: 'Venuša a Merkúr', en: 'Venus' }, { sk: 'Vega a Rigel', en: 'Vega' }],
        correctIndex: 0,
        explanation: { sk: 'Galileo ich objavil v roku 1610.', en: 'Discovered by Galileo in 1610.' },
      },
      {
        question: { sk: 'Z čoho pozostávajú prstence Saturnu?', en: 'What makes up Saturn’s rings?' },
        options: [{ sk: 'Z pevného železa', en: 'Solid iron' }, { sk: 'Z miliárd úlomkov vodného ľadu a prachu', en: 'Billions of icy particles' }, { sk: 'Z lávy', en: 'Lava' }, { sk: 'Z plazmy', en: 'Plasma' }],
        correctIndex: 1,
        explanation: { sk: 'Ľadové čiastočky výborne odrážajú slnečné svetlo.', en: 'Icy particles reflect sunlight brightly.' },
      },
      {
        question: { sk: 'Ktorý mesiac Slnečnej sústavy je najväčší?', en: 'Which moon is largest?' },
        options: [{ sk: 'Náš Mesiac', en: 'Moon' }, { sk: 'Ganymedes', en: 'Ganymede' }, { sk: 'Phobos', en: 'Phobos' }, { sk: 'Enceladus', en: 'Enceladus' }],
        correctIndex: 1,
        explanation: { sk: 'Ganymedes má priemer 5 268 km.', en: 'Ganymede is 5,268 km across.' },
      },
    ],
  },
  {
    id: 26,
    courseId: 3,
    fieldId: 'slnecna-sustava',
    title: { sk: 'Ľadoví obri Urán, Neptún a trpasličie planéty', en: 'Ice Giants & Dwarf Planets' },
    intro: { sk: 'Spoznajte modrasté svety na okraji sústavy a pochopte kategóriu trpasličích planét.', en: 'Explore Uranus, Neptune, and Kuiper Belt dwarf planets.' },
    objectives: [
      { sk: 'Poznať úlohu metánu v modrej farbe Uránu a Neptúna.', en: 'Understand methane absorption.' },
      { sk: 'Poznať definíciu trpasličej planéty podľa IAU.', en: 'Explain dwarf planet classification.' },
    ],
    content: {
      sk: 'Urán a Neptún obsahujú plášte z vody, amoniaku a metánu pod obrovským tlakom. Metán pohlcuje červené svetlo a dáva im modrastú farbu. Za Neptúnom leží Kuiperov pás s Plutom a Eris.',
      en: 'Methane colors Uranus and Neptune blue. Beyond Neptune orbits the Kuiper Belt with dwarf planets Pluto and Eris.',
    },
    terms: [
      { term: { sk: 'Trpasličia planéta', en: 'Dwarf Planet' }, definition: { sk: 'Guľaté teleso na dráhe okolo Slnka, ktoré nevyčistilo svoje okolie.', en: 'Round solar-orbiting body sharing its zone with similar objects.' } },
    ],
    facts: [
      { sk: 'Os rotácie Uránu leží takmer na boku so sklonom 98°.', en: 'Uranus spins tipped at 98°.' },
      { sk: 'Neptún predpovedali najprv matematicky podľa odchýlok Uránu (1846).', en: 'Neptune was predicted mathematically before sighting.' },
    ],
    practicalTask: { sk: 'Preskúmajte Trpasličie planéty v encyklopédii.', en: 'Explore Dwarf Planets in the Encyclopedia.' },
    practicalTaskTarget: { page: 'encyklopedia', encyclopediaCategory: 'trpaslicie-planety', label: { sk: 'Trpasličie planéty', en: 'Dwarf Planets' } },
    summary: { sk: 'Vonkajšia sústava je ríšou metánových ľadových obrov a Kuiperovho pásu.', en: 'The outer system houses ice giants and Kuiper Belt worlds.' },
    quiz: [
      {
        question: { sk: 'Ktorý plyn spôsobuje modrú farbu Uránu a Neptúna?', en: 'Which gas tints Uranus and Neptune blue?' },
        options: [{ sk: 'Kyslík', en: 'Oxygen' }, { sk: 'Metán', en: 'Methane' }, { sk: 'Argón', en: 'Argon' }, { sk: 'Helium', en: 'Helium' }],
        correctIndex: 1,
        explanation: { sk: 'Metán pohlcuje červenú časť spektra.', en: 'Methane absorbs red wavelengths.' },
      },
      {
        question: { sk: 'Prečo Pluto nie je medzi 8 veľkými planétami?', en: 'Why is Pluto a dwarf planet?' },
        options: [{ sk: 'Nevyčistilo svoju obežnú zónu od iných telies', en: 'Has not cleared its orbital neighborhood' }, { sk: 'Nie je guľaté', en: 'Not round' }, { sk: 'Obieha Jupiter', en: 'Orbits Jupiter' }, { sk: 'Zmizlo', en: 'Gone' }],
        correctIndex: 0,
        explanation: { sk: 'Zdieľa dráhu s mnohými objektmi Kuiperovho pásu.', en: 'It shares its zone with Kuiper Belt objects.' },
      },
      {
        question: { sk: 'Ktorá planéta bola najprv predpovedaná výpočtom?', en: 'Which planet was mathematically predicted first?' },
        options: [{ sk: 'Mars', en: 'Mars' }, { sk: 'Neptún', en: 'Neptune' }, { sk: 'Merkúr', en: 'Mercury' }, { sk: 'Venuša', en: 'Venus' }],
        correctIndex: 1,
        explanation: { sk: 'Odchýlky Uránu odhalili polohu Neptúna.', en: 'Uranus perturbations revealed Neptune.' },
      },
    ],
  },
  {
    id: 27,
    courseId: 3,
    fieldId: 'slnecna-sustava',
    title: { sk: 'Asteroidy, kométy a meteorické roje', en: 'Asteroids, Comets & Meteor Showers' },
    intro: { sk: 'Rozlíšte kamenný asteroid od ľadovej kométy a zistite pôvod Perzeíd.', en: 'Distinguish asteroids from comets and trace meteor showers.' },
    objectives: [
      { sk: 'Poznať rozdiel medzi meteoroidom, meteorom a meteoritom.', en: 'Distinguish meteoroid, meteor, meteorite.' },
      { sk: 'Vysvetliť chvost kométy smerujúci od Slnka.', en: 'Explain comet tail orientation.' },
    ],
    content: {
      sk: 'Asteroidy sú kamenné zvyšky hlavne medzi Marsom a Jupiterom. Kométy tvoria ľad a prach; blízko Slnka im slnečný vietor vytvorí chvost smerujúci vždy od Slnka. Prachové prúdy komét spôsobujú každoročné meteorické roje.',
      en: 'Asteroids are rocky; comets are icy and grow tails pointing away from the Sun, leaving dust streams behind as meteor showers.',
    },
    terms: [
      { term: { sk: 'Meteor vs. Meteorit', en: 'Meteor vs. Meteorite' }, definition: { sk: 'Meteor je svetelný jav v atmosfére; meteorit je nájdený zvyšok na zemi.', en: 'Flash in air vs. rock on the ground.' } },
    ],
    facts: [
      { sk: 'Perzeidy pochádzajú z kométy 109P/Swift-Tuttle.', en: 'Perseids originate from comet 109P/Swift-Tuttle.' },
      { sk: 'Chvost kométy vždy mieri preč od Slnka.', en: 'Comet tails always point away from the Sun.' },
    ],
    practicalTask: { sk: 'Skontrolujte meteorické roje v sekcii Kométy a asteroidy.', en: 'Check meteor showers in Comets & Asteroids.' },
    practicalTaskTarget: { page: 'aktualne-na-oblohe', skySection: 'komety-asteroidy', label: { sk: 'Kométy a roje', en: 'Comets & Showers' } },
    summary: { sk: 'Prachové prúdy komét prinášajú na Zem každoročné meteorické predstavenia.', en: 'Comet dust streams fuel annual meteor displays.' },
    quiz: [
      {
        question: { sk: 'Aký je rozdiel medzi meteorom a meteoritom?', en: 'What separates a meteor from a meteorite?' },
        options: [{ sk: 'Meteor žiari v atmosfére, meteorit dopadne na zem', en: 'Meteor flashes in air; meteorite lands on ground' }, { sk: 'Žiadny', en: 'None' }, { sk: 'Meteor je planéta', en: 'Planet' }, { sk: 'Naopak', en: 'Reversed' }],
        correctIndex: 0,
        explanation: { sk: 'Meteorit je hmotný úlomok nájdený na povrchu.', en: 'Meteorites survive atmospheric entry.' },
      },
      {
        question: { sk: 'Kam smeruje iontový chvost kométy?', en: 'Where does a comet’s ion tail point?' },
        options: [{ sk: 'Vždy smerom OD Slnka', en: 'Directly away from the Sun' }, { sk: 'Na sever', en: 'North' }, { sk: 'K Zemi', en: 'Toward Earth' }, { sk: 'Dolu', en: 'Down' }],
        correctIndex: 0,
        explanation: { sk: 'Tlačí ho prúd častíc slnečného vetra.', en: 'Solar wind pushes ions radially outward.' },
      },
      {
        question: { sk: 'Čo spôsobuje augustové Perzeidy?', en: 'What causes the Perseids?' },
        options: [{ sk: 'Prelet prachovou stopou kométy 109P/Swift-Tuttle', en: 'Dust stream from comet 109P/Swift-Tuttle' }, { sk: 'Výbuch Mesiaca', en: 'Moon burst' }, { sk: 'Satelity', en: 'Satellites' }, { sk: 'Hviezdy', en: 'Stars' }],
        correctIndex: 0,
        explanation: { sk: 'Zrnká prachu zhoria trením vysoko v atmosfére.', en: 'Dust grains vaporize in upper air.' },
      },
    ],
  },
  {
    id: 28,
    courseId: 3,
    fieldId: 'slnecna-fyzika',
    title: { sk: 'Naša hviezda Slnko: Jadro, koróna a slnečné škvrny', en: 'Our Sun: Core, Corona & Sunspots' },
    intro: { sk: 'Spoznajte motor Slnka, pôvod škvŕn a mechanizmus polárnej žiary.', en: 'Explore solar fusion, magnetic sunspots, and auroras.' },
    objectives: [
      { sk: 'Poznať vrstvy Slnka a jadrovú fúziu.', en: 'Trace solar layers and core fusion.' },
      { sk: 'Vysvetliť 11-ročný cyklus slnečnej aktivity.', en: 'Understand the 11-year solar cycle.' },
    ],
    content: {
      sk: 'Slnko premieňa v jadre vodík na hélium pri ~15 mil. K. Na fotosfére (~5 770 K) tvoria silné magnetické polia tmavšie chladnejšie škvrny v 11-ročnom cykle. Výrony hmoty CME vyvolávajú polárne žiary.',
      en: 'Hydrogen fusion heats the core to 15M K. Magnetic fields cool spots on the 5,770 K photosphere across an 11-year cycle.',
    },
    terms: [
      { term: { sk: 'Slnečná škvrna', en: 'Sunspot' }, definition: { sk: 'Chladnejšia magnetická oblasť fotosféry (~3 800 K).', en: 'Cooler magnetic region on the photosphere.' } },
    ],
    facts: [
      { sk: 'Svetlo letí zo Slnka na Zem 8 minút 20 sekúnd.', en: 'Sunlight travels Earthward in 8m 20s.' },
      { sk: 'Pozorovanie Slnka vyžaduje predný filter OD 5.0.', en: 'Solar observing demands front OD 5.0 filters.' },
    ],
    practicalTask: { sk: 'Pozrite sekciu Slnko v Obloha dnes.', en: 'Visit Sky Tonight -> Sun.' },
    practicalTaskTarget: { page: 'aktualne-na-oblohe', skySection: 'slnko', label: { sk: 'Slnko dnes', en: 'Sun Section' } },
    summary: { sk: 'Slnko je magneticky živá hviezda poháňaná termojadrovou fúziou.', en: 'The Sun is a fusion-powered magnetic star.' },
    quiz: [
      {
        question: { sk: 'Akou reakciou vzniká energia v jadre Slnka?', en: 'Which reaction powers the Sun’s core?' },
        options: [{ sk: 'Termojadrovou fúziou vodíka na hélium', en: 'Fusion of hydrogen into helium' }, { sk: 'Horením uhlia', en: 'Combustion' }, { sk: 'Štiepením uránu', en: 'Fission' }, { sk: 'Trením', en: 'Friction' }],
        correctIndex: 0,
        explanation: { sk: 'Protón-protónová fúzia uvoľňuje obrovskú energiu.', en: 'Proton-proton fusion powers main-sequence stars.' },
      },
      {
        question: { sk: 'Prečo sú slnečné škvrny tmavšie než okolie?', en: 'Why do sunspots look dark?' },
        options: [{ sk: 'Diera do vákua', en: 'Hole' }, { sk: 'Silné magnetické polia ich ochladia z ~5 770 K na ~3 800 K', en: 'Magnetic fields cool them to ~3,800 K' }, { sk: 'Tieň Mesiaca', en: 'Shadow' }, { sk: 'Prach', en: 'Dust' }],
        correctIndex: 1,
        explanation: { sk: 'V kontraste s horúcim okolím vyzerajú tmavo.', en: 'Lower temperature appears dark in contrast.' },
      },
      {
        question: { sk: 'Ako dlho letí svetlo zo Slnka na Zem?', en: 'How long does sunlight take to reach Earth?' },
        options: [{ sk: 'Asi 8 minút 20 sekúnd', en: 'About 8 min 20 sec' }, { sk: '1 sekundu', en: '1 sec' }, { sk: '1 rok', en: '1 year' }, { sk: '24 hodín', en: '24 hours' }],
        correctIndex: 0,
        explanation: { sk: '1 AU / c ≈ 499 sekúnd.', en: '1 AU / c ≈ 499 s.' },
      },
    ],
  },
  {
    id: 29,
    courseId: 3,
    fieldId: 'slnecna-sustava',
    title: { sk: 'Slapové javy, rezonancie a viazaná rotácia', en: 'Tides, Resonances & Tidal Locking' },
    intro: { sk: 'Pochopte prečo vidíme stále tú istú stranu Mesiaca a ako vznikajú sopky na Io.', en: 'See why the Moon shows one face and why Io is volcanic.' },
    objectives: [
      { sk: 'Vysvetliť viazanú rotáciu Mesiaca.', en: 'Explain tidal locking.' },
      { sk: 'Poznať dráhovú rezonanciu 1:2:4.', en: 'Understand 1:2:4 Laplace resonance.' },
    ],
    content: {
      sk: 'Rozdiel gravitačného ťahu na blízkej a odvrátenej strane telesa vytvára slapovú silu. Tá spôsobila viazanú rotáciu Mesiaca a v systéme Jupitera cez rezonanciu 1:2:4 zohrieva sopky na Io a oceán pod ľadom Európy.',
      en: 'Differential gravity causes tidal locking of our Moon and powers volcanic heating on Io and Europa’s subsurface ocean via 1:2:4 resonance.',
    },
    terms: [
      { term: { sk: 'Viazaná rotácia', en: 'Tidal Locking' }, definition: { sk: 'Otočenie okolo osi za rovnaký čas ako obeh okolo planéty.', en: 'Spin period synchronized with orbital period.' } },
    ],
    facts: [
      { sk: 'Odvrátená strana Mesiaca má rovnako dňa aj noci ako privrátená.', en: 'The far side receives full sunlit days too.' },
      { sk: 'Io je vulkanicky najaktívnejšie teleso Slnečnej sústavy.', en: 'Io is our Solar System’s most volcanic world.' },
    ],
    practicalTask: { sk: 'Pozrite Európu a Io v encyklopédii.', en: 'Check Europa and Io in the Encyclopedia.' },
    practicalTaskTarget: { page: 'encyklopedia', encyclopediaCategory: 'slnecna-sustava', label: { sk: 'Mesiace', en: 'Moons' } },
    summary: { sk: 'Slapové sily roztápajú vnútro ľadových mesiacov ďaleko od Slnka.', en: 'Tidal flexing heats moons far beyond the frost line.' },
    quiz: [
      {
        question: { sk: 'Prečo vidíme stále rovnakú pologuľu Mesiaca?', en: 'Why do we see one lunar hemisphere?' },
        options: [{ sk: 'Mesiac vôbec nerotuje', en: 'No spin' }, { sk: 'Má viazanú rotáciu zhodnú s dobou obehu', en: 'Tidally locked rotation equals orbit' }, { sk: 'Druhá je neviditeľná', en: 'Invisible' }, { sk: 'Stojí na mieste', en: 'Fixed' }],
        correctIndex: 1,
        explanation: { sk: 'Jedna otočka trvá ~27.3 dňa ako obeh.', en: 'Spin matches sidereal period.' },
      },
      {
        question: { sk: 'Čo poháňa sopky na mesiaci Io?', en: 'What drives Io’s volcanism?' },
        options: [{ sk: 'Slnko', en: 'Sunlight' }, { sk: 'Slapové trenie z gravitácie Jupitera a rezonancie', en: 'Tidal flexing from Jupiter & resonance' }, { sk: 'Uhlík', en: 'Coal' }, { sk: 'Kométy', en: 'Comets' }],
        correctIndex: 1,
        explanation: { sk: 'Neustále naťahovanie kôry uvoľňuje obrovské teplo.', en: 'Gravitational kneading melts Io’s interior.' },
      },
      {
        question: { sk: 'Je na odvrátenej strane Mesiaca večná tma?', en: 'Is the lunar far side always dark?' },
        options: [{ sk: 'Nie, strieda sa tam deň a noc rovnako ako u nás', en: 'No, it gets full day-night cycles' }, { sk: 'Áno, navždy', en: 'Yes' }, { sk: 'Raz za sto rokov', en: 'Century' }, { sk: 'Vždy deň', en: 'Always day' }],
        correctIndex: 0,
        explanation: { sk: 'Pri našom nove tam svieti plný deň.', en: 'During New Moon, the far side is sunlit.' },
      },
    ],
  },
  {
    id: 30,
    courseId: 3,
    fieldId: 'slnecna-sustava',
    title: { sk: 'Mierky vzdialeností a sondy na okraji Slnečnej sústavy', en: 'Cosmic Scale & Voyager Probes' },
    intro: { sk: 'Získajte cit pre AU a medzihviezdnu priepasť za Neptúnom.', en: 'Grasp AU scaling and interstellar space beyond Neptune.' },
    objectives: [
      { sk: 'Prepočítať AU na kilometre a svetelný čas.', en: 'Convert AU to light-time.' },
      { sk: 'Poznať heliopauzu a misie Voyager.', en: 'Understand the heliopause and Voyagers.' },
    ],
    content: {
      sk: 'Jedna astronomická jednotka (1 AU ≈ 149.6 mil. km) delí Zem od Slnka. Neptún obieha v 30 AU, kde svetlo letí vyše 4 hodiny. Sonda Voyager 1 už preletela vyše 165 AU za heliopauzu do medzihviezdneho priestoru.',
      en: '1 AU (~149.6M km) separates Earth and Sun. Neptune orbits at 30 AU, while Voyager 1 operates past 165 AU in interstellar space.',
    },
    terms: [
      { term: { sk: 'Heliopauza', en: 'Heliopause' }, definition: { sk: 'Hranica, kde tlak slnečného vetra ustupuje medzihviezdnemu prostrediu.', en: 'Boundary of the solar wind bubble.' } },
    ],
    facts: [
      { sk: 'Najbližšia hviezda Proxima Centauri je vzdialená 4.24 ly (~268 770 AU).', en: 'Proxima Centauri is 4.24 ly away.' },
      { sk: 'Signál z Voyageru 1 letí na Zem vyše 22 hodín.', en: 'Voyager 1 signals take over 22 hours to reach Earth.' },
    ],
    practicalTask: { sk: 'Preveďte 30 AU a 4.24 ly v prevodníku Laboratória Orion.', en: 'Convert AU and ly in Orion Lab.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Prevodník vzdialeností', en: 'Distance Converter' } },
    summary: { sk: 'Medzihviezdne vzdialenosti sú tisíckrát väčšie než celá planetárna sústava.', en: 'Interstellar space dwarfs planetary orbits by thousands of times.' },
    quiz: [
      {
        question: { sk: 'Čomu sa rovná 1 AU?', en: 'What equals 1 AU?' },
        options: [{ sk: 'Vzdialenosti k Andromede', en: 'Andromeda' }, { sk: 'Strednej vzdialenosti Zeme od Slnka (~149.6 mil. km)', en: 'Mean Earth–Sun distance (~149.6M km)' }, { sk: 'Vzdialenosti k Mesiacu', en: 'Moon' }, { sk: '1 svetelný rok', en: '1 ly' }],
        correctIndex: 1,
        explanation: { sk: '1 AU = 149 597 870.7 km.', en: '1 AU is the mean Earth–Sun distance.' },
      },
      {
        question: { sk: 'Ktoré sondy prekročili heliopauzu do medzihviezdneho priestoru?', en: 'Which probes crossed the heliopause?' },
        options: [{ sk: 'Apollo 11', en: 'Apollo' }, { sk: 'Voyager 1 a Voyager 2', en: 'Voyager 1 & 2' }, { sk: 'Sputnik', en: 'Sputnik' }, { sk: 'Curiosity', en: 'Curiosity' }],
        correctIndex: 1,
        explanation: { sk: 'Obe sondy zo série Voyager vstúpili do medzihviezdnej plazmy.', en: 'Both Voyagers entered interstellar space.' },
      },
      {
        question: { sk: 'Ako dlho letí svetlo k Neptúnu (30 AU)?', en: 'How long does sunlight take to reach Neptune (30 AU)?' },
        options: [{ sk: 'Asi 4 hodiny', en: 'About 4 hours' }, { sk: '8 sekúnd', en: '8 sec' }, { sk: '2 dni', en: '2 days' }, { sk: '1 rok', en: '1 year' }],
        correctIndex: 0,
        explanation: { sk: '30 × 8.33 min ≈ 4.16 hodiny.', en: 'Roughly 4 hours.' },
      },
    ],
  },
];
