import { AcademyLesson } from '../../types/academy';

export const LESSONS_COURSE_09: AcademyLesson[] = [
  {
    id: 81,
    courseId: 9,
    fieldId: 'kozmicky-vyskum',
    title: { sk: 'Tsiolkovského raketová rovnica a pohon v kozme', en: 'Tsiolkovsky Rocket Equation & Space Propulsion' },
    intro: { sk: 'Fyzika reaktívneho pohybu vo vákuu a prečo musí raketa niesť takmer všetko svoje palivo.', en: 'How momentum conservation drives rockets in vacuum and limits delta-v.' },
    objectives: [
      { sk: 'Poznať význam Δv, špecifického impulzu I_sp a hmotnostného pomeru m₀/m_f.', en: 'Relate Δv, specific impulse I_sp, and propellant mass ratio.' },
      { sk: 'Vysvetliť prečo existujú viacstupňové rakety.', en: 'Explain why staging sheds dead structural mass.' },
    ],
    content: {
      sk: 'Rakety sa vo vesmíre neodrážajú od vzduchu, ale od vlastných spalín na základe zákona zachovania hybnosti. Konštantín Tsiolkovskij v roku 1903 zapísal vzťah Δv = I_sp·g₀·ln(m₀/m_f).\n\nPre logaritmickú závislosť preto nosné rakety odhadzujú prázdne stupne, aby ďalší stupeň nemusel urýchľovať prázdne nádrže.',
      en: 'Rockets accelerate via momentum conservation expelling exhaust mass. Tsiolkovsky’s Δv = I_sp·g₀·ln(m₀/m_f) forces multi-stage designs to drop empty tanks.',
    },
    terms: [
      { term: { sk: 'Delta-v (Δv)', en: 'Delta-v (Δv)' }, definition: { sk: 'Celková zmena rýchlosti, ktorú dokáže kozmická loď vykonať svojím pohonom.', en: 'Total velocity-change budget achievable by a spacecraft.' } },
    ],
    facts: [
      { sk: 'Na dosiahnutie nízkej obežnej dráhy Zeme (LEO) treba približne Δv ≈ 9.4 km/s (vrátane odporu vzduchu a gravitácie).', en: 'Reaching Low Earth Orbit requires ~9.4 km/s Δv including drag and gravity losses.' },
      { sk: 'Iónové motory majú vysoký špecifický impulz, takže minú málo paliva, no poskytujú jemný ťah.', en: 'Electric ion thrusters achieve ultra-high efficiency over long thrust arcs.' },
    ],
    practicalTask: { sk: 'Vyskúšajte gravitačné rýchlosti v Laboratóriu Orion.', en: 'Compute orbital & escape speeds in Orion Lab’s Gravity tool.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Kozmické rýchlosti', en: 'Rocket Velocities' } },
    summary: { sk: 'Raketová rovnica diktuje hmotnosť každej sondy od paliva až po poslednú skrutku.', en: 'The rocket equation dictates spacecraft staging, fuel ratios, and mission architecture.' },
    quiz: [
      {
        question: { sk: 'Ako sa poháňa kozmická raketa v úplnom vákuu mimo atmosféry Zeme?', en: 'How does a rocket accelerate in the vacuum of space?' },
        options: [{ sk: 'Odrazením od hviezdneho prachu', en: 'Pushing dust' }, { sk: 'Reaktívnym účinkom vyvrhovania spalín na základe zachovania hybnosti', en: 'Conservation of momentum from expelling high-speed exhaust' }, { sk: 'Nasávaním kyslíka v kozme', en: 'Intake of air' }, { sk: 'Slnečným teplom na krídlach', en: 'Wing lift' }],
        correctIndex: 1,
        explanation: { sk: 'Akcia výtoku spalín dozadu vyvolá rovnako veľkú reakciu posúvajúcu raketu dopredu.', en: 'Newton’s third law works cleanly without external air.' },
      },
      {
        question: { sk: 'Prečo používajú nosné rakety viac stupňov, ktoré sa postupne odpájajú?', en: 'Why do orbital launch vehicles discard stages mid-flight?' },
        options: [{ sk: 'Aby ďalší motor nemusel urýchľovať zbytočnú mŕtvu hmotnosť prázdnych nádrží', en: 'To avoid accelerating dead empty tank structural mass' }, { sk: 'Pre pekný ohňostroj', en: 'Visual show' }, { sk: 'Kvôli dažďu', en: 'Rain safety' }, { sk: 'Znižujú tým gravitáciu', en: 'Lowers Earth mass' }],
        correctIndex: 0,
        explanation: { sk: 'Znížením konečnej hmotnosti m_f stúpa pomer m₀/m_f v Tsiolkovského rovnici.', en: 'Dropping dead mass raises the propellant ratio for remaining stages.' },
      },
      {
        question: { sk: 'Akú hodnotu Δv približne spotrebuje štart zo Zeme na nízku obežnú dráhu (LEO)?', en: 'Roughly how much Δv is required to reach Low Earth Orbit?' },
        options: [{ sk: '1 km/s', en: '1 km/s' }, { sk: 'Približne 9.4 km/s', en: 'About 9.4 km/s' }, { sk: '50 km/s', en: '50 km/s' }, { sk: '0.2 km/s', en: '0.2 km/s' }],
        correctIndex: 1,
        explanation: { sk: '7.8 km/s je kruhová rýchlosť a zvyšok sa stratí na prekonanie gravitácie a vzduchu.', en: 'Includes 7.8 km/s orbital speed plus gravity and atmospheric drag losses.' },
      },
    ],
  },
  {
    id: 82,
    courseId: 9,
    fieldId: 'nebeska-mechanika',
    title: { sk: 'Kruhová, úniková rýchlosť a mikrogravitácia na ISS', en: 'Orbital & Escape Velocities & Microgravity' },
    intro: { sk: 'Prečo astronauti na ISS nevznášajú preto, že by tam nebola gravitácia — jednoducho neustále padajú okolo Zeme.', en: 'Why ISS astronauts float in perpetual orbital free fall.' },
    objectives: [
      { sk: 'Poznať 1. (~7.9 km/s) a 2. (~11.2 km/s) kozmickú rýchlosť Zeme.', en: 'Calculate first (7.9 km/s) and second (11.2 km/s) cosmic velocities.' },
      { sk: 'Vysvetliť mikrogravitáciu ako stav trvalého voľného pádu.', en: 'Explain weightlessness as continuous orbital free fall.' },
    ],
    content: {
      sk: 'Vo výške 400 km nad Zemou, kde lieta ISS, pôsobí takmer 90 % zemskej príťažlivosti! Astronauti v nej neplávajú preto, že by boli mimo gravitácie, ale preto, že stanica letí bokom rýchlosťou ~7.66 km/s — presne tak rýchlo, že krivka jej pádu kopíruje zakrivenie Zeme.\n\nNa úplný únik z gravitačnej studne Zeme treba 11.2 km/s.',
      en: 'At ISS altitude (400 km), Earth’s gravity is still ~89% surface strength; astronauts float because the station moves sideways at ~7.66 km/s, continuously falling around curved Earth.',
    },
    terms: [
      { term: { sk: 'Úniková rýchlosť', en: 'Escape Velocity' }, definition: { sk: 'Minimálna rýchlosť na opustenie gravitačného poľa telesa bez ďalšieho pohonu (Zem ≈ 11.2 km/s).', en: 'Minimum unpowered speed needed to escape a body’s gravity.' } },
    ],
    facts: [
      { sk: 'Na povrchu Zeme je 1. kozmická rýchlosť ~7.91 km/s (kruhová dráha) a na ISS vo výške 400 km ~7.66 km/s.', en: 'Low Earth orbital speed is ~7.66–7.91 km/s.' },
      { sk: 'Geostacionárne meteorologické družice (35 786 km) obehnú Zem presne za jeden hviezdny deň (23 h 56 min).', en: 'Geostationary satellites match Earth’s spin at 35,786 km altitude.' },
    ],
    practicalTask: { sk: 'Nastavte rôzne hmotnosti a polomery v experimente Gravitácia v Laboratóriu.', en: 'Calculate circular and escape speeds in Orion Lab.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Experiment Gravitácia', en: 'Gravity Experiment' } },
    summary: { sk: 'Obežná dráha znamená padať smerom k planéte takou veľkou bočnou rýchlosťou, že planétu vždy miniete.', en: 'Orbiting is continuously falling sideways fast enough to miss the planet.' },
    quiz: [
      {
        question: { sk: 'Prečo astronauti na stanici ISS (400 km vysoko) pociťujú stav beztiaže?', en: 'Why are ISS astronauts weightless at 400 km altitude?' },
        options: [{ sk: 'Vo výške 400 km už vôbec neexistuje žiadna gravitácia', en: 'Gravity vanishes at 400 km' }, { sk: 'Stanica aj astronauti sú v neustálom voľnom páde okolo Zeme rýchlosťou ~7.7 km/s', en: 'Both station and crew are in continuous orbital free fall' }, { sk: 'Magnetické podlahy vypínajú hmotnosť', en: 'Magnetic floors' }, { sk: 'Vnútri je vákuum', en: 'Vacuum' }],
        correctIndex: 1,
        explanation: { sk: 'Zemská gravitácia drží ISS na dráhe (~89 % sily na povrchu), no všetko padá spolu.', en: 'Gravity holds ISS in orbit while everything inside falls together.' },
      },
      {
        question: { sk: 'Aká je približná 2. kozmická (úniková) rýchlosť zo Zeme?', en: 'What is Earth’s escape velocity?' },
        options: [{ sk: '1.2 km/s', en: '1.2 km/s' }, { sk: '11.2 km/s', en: '11.2 km/s' }, { sk: '300 km/s', en: '300 km/s' }, { sk: '7.9 km/s', en: '7.9 km/s' }],
        correctIndex: 1,
        explanation: { sk: 'v_esc = √2 · v_orb ≈ 1.414 × 7.9 ≈ 11.2 km/s.', en: 'Escape speed is √2 times circular surface velocity.' },
      },
      {
        question: { sk: 'V akej výške nad rovníkom sa nachádzajú geostacionárne televízne a meteorologické satelity?', en: 'At what altitude do geostationary satellites orbit?' },
        options: [{ sk: '400 km', en: '400 km' }, { sk: '35 786 km', en: '35,786 km' }, { sk: '384 400 km', en: '384,400 km' }, { sk: '100 km', en: '100 km' }],
        correctIndex: 1,
        explanation: { sk: 'V tejto výške trvá obeh presne jeden siderický deň a satelit „visí“ nad jedným bodom rovníka.', en: 'At 35,786 km, orbital period equals Earth’s sidereal rotation.' },
      },
    ],
  },
  {
    id: 83,
    courseId: 9,
    fieldId: 'kozmicky-vyskum',
    title: { sk: 'Hohmannove dráhy a gravitačné praky (Slingshot)', en: 'Hohmann Transfers & Gravity Assists' },
    intro: { sk: 'Ako sondy Voyager a Cassini ušetrili obrovské množstvo paliva preletmi okolo Jupiteru a Venuše.', en: 'Orbiting economically using Hohmann ellipses and planetary gravity assists.' },
    objectives: [
      { sk: 'Pochopiť úsporný Hohmannov prechod dvoch zážihov k Marsu.', en: 'Diagram a two-burn Hohmann transfer ellipse.' },
      { sk: 'Vysvetliť ako prelet okolo planéty mení rýchlosť sondy v sústave Slnka.', en: 'Explain planetary gravity assists stealing tiny orbital momentum.' },
    ],
    content: {
      sk: 'Cesta k Marsu či Jupiteru nevedie priamou čiarou, ale po polovičnej elipse dotýkajúcej sa dráhy Zeme v perihéliu a cieľa v aféliu (Hohmannova dráha).\n\nPri ceste k vonkajším obrom navyše sondy využívajú gravitačný prak — blízky prelet okolo planéty urýchli sondu zadarmo na úkor nepatrnej energie pohybu planéty.',
      en: 'Interplanetary flight rides fuel-saving Hohmann transfer ellipses and boosts speed with planetary gravity assists—how Voyager 2 toured all four giant planets.',
    },
    terms: [
      { term: { sk: 'Gravitačný prak', en: 'Gravity Assist' }, definition: { sk: 'Zmena smeru a rýchlosti sondy v sústave Slnka pomocou gravitácie pohybujúcej sa planéty.', en: 'Momentum exchange during a planetary flyby accelerating/redirecting a probe.' } },
    ],
    facts: [
      { sk: 'Štartovacie okno k Marsu po Hohmannovej dráhe sa otvára približne každých 26 mesiacov.', en: 'Earth–Mars Hohmann launch windows open roughly every 26 months.' },
      { sk: 'Sonda Parker Solar Probe využila sedem gravitačných brzdacích preletov okolo Venuše na priblíženie k Slnku.', en: 'Parker Solar Probe used seven Venus gravity assists to shed angular momentum.' },
    ],
    practicalTask: { sk: 'Preskúmajte eliptickú dráhu v Keplerovej simulácii v Laboratóriu.', en: 'Model elliptical transfer geometry in Orion Lab.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Prechodové dráhy', en: 'Transfer Orbits' } },
    summary: { sk: 'Chytrá nebeská mechanika nahrádza hrubú silu rakiet pri letoch naprieč Slnečnou sústavou.', en: 'Clever orbital mechanics makes outer-system exploration feasible.' },
    quiz: [
      {
        question: { sk: 'Prečo sondy k Marsu neletia najkratšou priamkou, ale po predĺženej oblúkovej dráhe (Hohmannovej elipse)?', en: 'Why do Mars probes follow curved Hohmann ellipses instead of straight lines?' },
        options: [{ sk: 'Je to energeticky najúspornejší spôsob prechodu s minimálnou spotrebou paliva Δv', en: 'It requires minimum fuel Δv between circular orbits' }, { sk: 'V priamke je stena', en: 'Wall in space' }, { sk: 'Aby obehli Jupiter', en: 'Visit Jupiter' }, { sk: 'Kamery nevidia dopredu', en: 'Camera limit' }],
        correctIndex: 0,
        explanation: { sk: 'Dva krátke zážihy využívajú prirodzený pohyb okolo Slnka zadarmo.', en: 'Two tangential burns leverage solar gravity naturally.' },
      },
      {
        question: { sk: 'Ako funguje „gravitačný prak“ pri prelete sondy okolo Jupiteru?', en: 'How does a planetary gravity assist boost a spacecraft’s heliocentric speed?' },
        options: [{ sk: 'Sonda si „ukradne“ nepatrný zlomok obežnej hybnosti planéty pohybujúcej sa okolo Slnka', en: 'The craft borrows a tiny fraction of the moving planet’s orbital momentum' }, { sk: 'Planéta vybuchne', en: 'Planet explodes' }, { sk: 'Sonda natankuje vodík', en: 'Refuels hydrogen' }, { sk: 'Využíva magnet z Zeme', en: 'Earth magnet' }],
        correctIndex: 0,
        explanation: { sk: 'Zatiaľ čo sonda získa niekoľko km/s, planéta spomalí o biliontiny milimetra za rok.', en: 'Momentum conservation gives huge probe acceleration at imperceptible planet cost.' },
      },
      {
        question: { sk: 'Ako často sa približne opakuje výhodné štartovacie okno na let zo Zeme k Marsu?', en: 'Roughly how often do Earth–Mars Hohmann launch windows recur?' },
        options: [{ sk: 'Každý týždeň', en: 'Weekly' }, { sk: 'Každých ~26 mesiacov', en: 'Every ~26 months' }, { sk: 'Raz za 100 rokov', en: 'Once a century' }, { sk: 'Kedykoľvek rovnako', en: 'Always identical' }],
        correctIndex: 1,
        explanation: { sk: 'Ide o synodickú periódu vzájomnej polohy Zeme a Marsu (~780 dní).', en: 'The synodic Earth–Mars alignment repeats every ~780 days.' },
      },
    ],
  },
  {
    id: 84,
    courseId: 9,
    fieldId: 'kozmicky-vyskum',
    title: { sk: 'Lagrangeove body (L1–L5) a parkovanie teleskopov', en: 'Lagrange Points (L1–L5) & Telescope Orbits' },
    intro: { sk: 'Prečo kozmické observatóriá JWST, Gaia a SOHO mieria práve do bodov L1 a L2.', en: 'Gravitationally balanced vantage points 1.5 million km from Earth.' },
    objectives: [
      { sk: 'Poznať polohu piatich Lagrangeových bodov sústavy Slnko–Zem.', en: 'Locate the five Sun–Earth Lagrange points.' },
      { sk: 'Vysvetliť výhody bodu L2 pre infračervené teleskopy (JWST, Euclid).', en: 'Explain why infrared observatories orbit Sun–Earth L2.' },
    ],
    content: {
      sk: 'V sústave dvoch obiehajúcich telies (napr. Slnko a Zem) existuje päť bodov L1 až L5, kde sa ich gravitácia a odstredivá sila vyrovnávajú tak, že malé teleso ostáva synchronizované so Zemou.\n\nBod L1 (1.5 mil. km pred Zemou) stráži Slnko (SOHO/DSCOVR); v nočnom tieni za Zemou v bode L2 pracujú JWST, Gaia aj Euclid.',
      en: 'At five Sun–Earth Lagrange points, gravitational and centrifugal forces balance so spacecraft stay aligned with Earth. L1 watches the Sun continuously; anti-sunward L2 hosts JWST, Gaia, and Euclid.',
    },
    terms: [
      { term: { sk: 'Lagrangeov bod L2', en: 'Lagrange Point L2' }, definition: { sk: 'Bod rovnováhy ~1.5 milióna km za Zemou v smere od Slnka, ideálny pre tepelne tienené vesmírne ďalekohľady.', en: 'Equilibrium point ~1.5M km sun-opposite Earth, ideal for cold IR observatories.' } },
    ],
    facts: [
      { sk: 'V bode L2 môže slnečný štít JWST naraz cloniť teplo Slnka, Zeme aj Mesiaca z jednej strany.', en: 'From L2, JWST’s sunshield keeps Sun, Earth, and Moon all on the warm side.' },
      { sk: 'V stabilných bodoch L4 a L5 okolo Jupiteru obiehajú tisíce planétok známych ako Trójania.', en: 'Thousands of Trojan asteroids occupy Jupiter’s stable L4 and L5 points.' },
    ],
    practicalTask: { sk: 'Pozrite si prehľad misie JWST a Lagrangeových bodov v odboroch Akadémie.', en: 'Check Spaceflight & Deep-Space Missions in Study Fields.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'fields', label: { sk: 'Kozmonautika odbor', en: 'Spaceflight Field' } },
    summary: { sk: 'Lagrangeove body poskytujú stabilné a tepelne čisté stanovištia ďaleko od zemského ruchu.', en: 'Lagrange points provide stable deep-space stations clear of Earth’s glow.' },
    quiz: [
      {
        question: { sk: 'Prečo bol vesmírny ďalekohľad Jamesa Webba (JWST) umiestnený okolo bodu L2 ~1.5 mil. km za Zemou?', en: 'Why does JWST orbit around Sun–Earth L2?' },
        options: [{ sk: 'Jeho veľký slnečný štít môže naraz blokovať teplo Slnka, Zeme aj Mesiaca jedným smerom', en: 'Its sunshield blocks heat from Sun, Earth, and Moon from one side continuously' }, { sk: 'Je tam vzduch pre ventilátory', en: 'Air cooling' }, { sk: 'Je bližšie než ISS na opravu astronautmi', en: 'Shuttle servicing' }, { sk: 'Obieha okolo Marsu', en: 'Orbits Mars' }],
        correctIndex: 0,
        explanation: { sk: 'Zrkadlá ostávajú pasívne vychladené pod −220 °C na detekciu slabého IR žiarenia.', en: 'Single-sided shielding passively cools IR instruments below 50 K.' },
      },
      {
        question: { sk: 'Ktorý Lagrangeov bod medzi Slnkom a Zemou slúži na nepretržité sledovanie slnečných erupcií (SOHO)?', en: 'Which Lagrange point sits between the Sun and Earth for continuous solar monitoring?' },
        options: [{ sk: 'L1', en: 'L1' }, { sk: 'L3', en: 'L3' }, { sk: 'LEO', en: 'LEO' }, { sk: 'GEO', en: 'GEO' }],
        correctIndex: 0,
        explanation: { sk: 'L1 má neprerušený výhľad na Slnko a včas hlási nárazy slnečného vetra.', en: 'L1 enjoys an uninterrupted solar view and early CME warning.' },
      },
      {
        question: { sk: 'Aké telesá sa prirodzene hromadia v stabilných bodoch L4 a L5 Jupiterovej dráhy?', en: 'What natural bodies gather in Jupiter’s stable L4 and L5 points?' },
        options: [{ sk: 'Asteroidy zvané Trójania', en: 'Trojan asteroids' }, { sk: 'Všetky kométy Oortovho oblaku', en: 'Oort comets' }, { sk: 'Bieli trpaslíci', en: 'White dwarfs' }, { sk: 'Umelé stanice', en: 'Space stations' }],
        correctIndex: 0,
        explanation: { sk: 'Sonda NASA Lucy priamo navštevuje Jupiterových Trójanov.', en: 'NASA’s Lucy mission is currently visiting Jupiter’s Trojans.' },
      },
    ],
  },
  {
    id: 85,
    courseId: 9,
    fieldId: 'kozmicky-vyskum',
    title: { sk: 'Vesmírne teleskopy: Hubble, JWST, Gaia a Euclid', en: 'Space Observatories: HST, JWST, Gaia & Euclid' },
    intro: { sk: 'Prečo musíme stavať obrie ďalekohľady na obežnej dráhe mimo vplyvu zemskej atmosféry.', en: 'Why orbital observatories outperform ground glass in sharpness, UV, and infrared.' },
    objectives: [
      { sk: 'Poznať hlavné zameranie teleskopov Hubble, JWST, Gaia a Euclid.', en: 'Match HST, JWST, Gaia, and Euclid to their core science goals.' },
      { sk: 'Vysvetliť úlohu presnej 3D mapy galaxie zo sondy Gaia.', en: 'Describe Gaia’s billion-star 3D astrometry.' },
    ],
    content: {
      sk: 'Mimo atmosféry neexistuje chvenie vzduchu (seeing), svetelný smog ani mraky. Hubble (2.4 m, UV–viditeľné–blízke IR) ukázal ostré galaxie od roku 1990. JWST (6.5 m, IR) nazerá do prachu zrodu hviezd a k prvým galaxiám.\n\nEurópska sonda Gaia vytvorila 3D mapu vyše 1.8 miliardy hviezd Mliečnej cesty.',
      en: 'Orbit eliminates atmospheric blur, clouds, and IR absorption. Hubble excels in UV/visible; JWST peers through dust in mid-IR; Gaia mapped >1.8 billion Milky Way stars in 3D.',
    },
    terms: [
      { term: { sk: 'Sonda Gaia (ESA)', en: 'ESA Gaia Mission' }, definition: { sk: 'Astrometrická misia Európskej vesmírnej agentúry merajúca presné polohy, paralaxy a pohyby 1.8 mld. hviezd.', en: 'ESA astrometric observatory charting 3D positions and motions of >1.8B stars.' } },
    ],
    facts: [
      { sk: 'Segmentované beryliové zrkadlo JWST potiahnuté tenkou vrstvou zlata výborne odráža infračervené svetlo.', en: 'Gold coatings on JWST’s 18 segments maximize infrared reflectivity.' },
      { sk: 'Katalógy Gaia DR3 sú verejne dostupné všetkým astronómom aj občianskym vedcom.', en: 'Gaia DR3 data are openly accessible to scientists and enthusiasts worldwide.' },
    ],
    practicalTask: { sk: 'Pozrite si prepojenia na verejné archívy ESA/NASA v Digitálnej knižnici.', en: 'Explore verified ESA & NASA archive links in Digital Library.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'library', label: { sk: 'Knižnica & Archívy', en: 'Library Archives' } },
    summary: { sk: 'Vesmírne ďalekohľady dopĺňajú pozemské observatóriá v pásmach blokovaných vzduchom.', en: 'Space observatories complement ground scopes across atmosphere-blocked bands.' },
    quiz: [
      {
        question: { sk: 'Aký je hlavný prínos európskej misie Gaia (ESA) pre modernú astronómiu?', en: 'What is the main achievement of ESA’s Gaia observatory?' },
        options: [{ sk: 'Najpresnejšia 3D mapa polôh, vzdialeností a pohybov takmer 2 miliárd hviezd Mliečnej cesty', en: '3D astrometric map of positions, distances, and motions for ~2 billion stars' }, { sk: 'Pristátie na Marse', en: 'Mars landing' }, { sk: 'Snímanie povrchu Pluta', en: 'Pluto flyby' }, { sk: 'Oprava ISS', en: 'ISS repair' }],
        correctIndex: 0,
        explanation: { sk: 'Meraním paralaxy s presnosťou mikrooblúkových sekúnd zmerala štruktúru našej galaxie.', en: 'Microarcsecond parallaxes revolutionized Milky Way cartography.' },
      },
      {
        question: { sk: 'Prečo má zrkadlo JWST zlatý povrch namiesto klasického strieborného alebo hliníkového?', en: 'Why are JWST’s mirror segments coated in gold?' },
        options: [{ sk: 'Zlato odráža takmer 99 % infračerveného žiarenia na rozdiel od modrého svetla', en: 'Gold maximizes reflectivity in infrared wavelengths' }, { sk: 'Aby bolo ťažšie', en: 'Heavier' }, { sk: 'Len kvôli luxusu', en: 'Luxury' }, { sk: 'Odráža gama lúče', en: 'Gamma rays' }],
        correctIndex: 0,
        explanation: { sk: 'Zlato pohlcuje časť modrej, ale v červenej a IR oblasti je špičkový reflektor.', en: 'Thin microscopic gold maximizes mid- and near-infrared throughput.' },
      },
      {
        question: { sk: 'Čo úplne chýba vesmírnym ďalekohľadom oproti najväčším ďalekohľadom na Zemi?', en: 'What limitation vanishes completely for orbital space telescopes?' },
        options: [{ sk: 'Rozmazanie atmosférickým seeingom, oblaky a pohlcovanie IR/UV atmosférou', en: 'Atmospheric seeing blur, weather, and IR/UV absorption' }, { sk: 'Potreba zrkadla', en: 'Mirrors' }, { sk: 'Optická difrakcia', en: 'Diffraction' }, { sk: 'Teplota', en: 'Temperature' }],
        correctIndex: 0,
        explanation: { sk: 'Optika vo vákuu dosahuje čistý difrakčný limit a vidí UV/IR bez strát.', en: 'Space optics hit pure diffraction limits free of atmospheric absorption.' },
      },
    ],
  },
  {
    id: 86,
    courseId: 9,
    fieldId: 'kozmicky-vyskum',
    title: { sk: 'Výskum Mesiaca a planét: Apollo, Artemis a rovery na Marse', en: 'Moon & Mars Exploration: Apollo, Artemis & Rovers' },
    intro: { sk: 'Od stôp na Mesiaci po geologické laboratóriá Curiosity a Perseverance v kráteroch Marsu.', en: 'Comparing lunar exploration programs and robotic Martian geologists.' },
    objectives: [
      { sk: 'Rozlíšiť program Apollo a moderný medzinárodný návrat Artemis na južný pól Mesiaca.', en: 'Contrast Apollo equatorial landings with Artemis south-pole ice targets.' },
      { sk: 'Poznať prácu roverov na Marse (hľadanie dávnych jazier a delty Jezero).', en: 'Understand rover discoveries in ancient Martian lakebeds.' },
    ],
    content: {
      sk: 'Program Apollo (1969–1972) priniesol vyše 380 kg mesačných hornín a potvrdil zhodné izotopové zloženie so Zemskou kôrou. Moderný program Artemis cieli na trvalo zatienené krátery južného pólu Mesiaca bohaté na vodný ľad.\n\nNa Marse rovery Curiosity (Gale) a Perseverance (Jezero) skúmajú ílovce dávnych jazier.',
      en: 'Apollo returned 382 kg of rocks confirming Earth-Moon kinship; Artemis targets water-ice-bearing south-polar craters; Mars rovers Perseverance and Curiosity sample ancient delta sediments.',
    },
    terms: [
      { term: { sk: 'Kráter Jezero', en: 'Jezero Crater' }, definition: { sk: '45 km kráter na Marse s zachovanou riečnou deltou dávneho jazera skúmaný roverom Perseverance.', en: 'Ancient Martian river delta crater explored by NASA’s Perseverance rover.' } },
    ],
    facts: [
      { sk: 'Vrtuľníček Ingenuity vykonal na Marse v extrémne riedkom vzduchu (1 % tlaku Zeme) až 72 úspešných letov.', en: 'Ingenuity completed 72 powered flights in Mars’s thin 1% atmosphere.' },
      { sk: 'Komunikačné oneskorenie rádiového signálu k Marsu trvá 4 až 24 minút jedným smerom, preto rovery musia jazdiť autonómne.', en: '4–24 minute one-way light delay requires autonomous rover hazard avoidance.' },
    ],
    practicalTask: { sk: 'Pozrite si aktuálnu polohu Mesiaca a Marsu na stránke Obloha dnes.', en: 'Check Moon and Mars visibility tonight in Planets & Moon.' },
    practicalTaskTarget: { page: 'aktualne-na-oblohe', skySection: 'planety-mesiac', label: { sk: 'Mesiac & Mars dnes', en: 'Moon & Mars Tonight' } },
    summary: { sk: 'Robotické laboratóriá pripravujú vedeckú aj technickú cestu budúcej ľudskej výprave.', en: 'Robotic rovers lay the geological and operational groundwork for human voyages.' },
    quiz: [
      {
        question: { sk: 'Prečo sa program Artemis sústreďuje na oblasť južného pólu Mesiaca namiesto rovníka ako Apollo?', en: 'Why does Artemis target the lunar south pole rather than Apollo equatorial sites?' },
        options: [{ sk: 'V trvalo zatienených polárnych kráteroch sa nachádzajú zásoby vodného ľadu', en: 'Permanently shadowed craters preserve usable water ice deposits' }, { sk: 'Južný pól má hustý kyslík', en: 'Dense oxygen' }, { sk: 'Je tam teplejšie leto', en: 'Warm summers' }, { sk: 'Rovníkom prechádzajú mraky', en: 'Clouds' }],
        correctIndex: 0,
        explanation: { sk: 'Vodný ľad poskytuje pitnú vodu, kyslík aj vodíkové raketové palivo.', en: 'Water ice can be processed into breathing oxygen, water, and propellant.' },
      },
      {
        question: { sk: 'Prečo nemôže operátor na Zemi riadiť rover Perseverance na Marse v reálnom čase joystickom?', en: 'Why cannot Earth operators drive Mars rovers live with a joystick?' },
        options: [{ sk: 'Rádiový signál letí rýchlosťou svetla medzi Zemou a Marsom 4 až vyše 20 minút jedným smerom', en: 'One-way light-time radio lag spans 4 to 24 minutes' }, { sk: 'Mars blokuje rádiové vlny', en: 'Mars blocks radio' }, { sk: 'Rover nemá kolesá', en: 'No wheels' }, { sk: 'Internet na Marse je vypnutý', en: 'Offline' }],
        correctIndex: 0,
        explanation: { sk: 'Každý príkaz sa posiela v denných dávkach a rover sa sám vyhýba kameňom.', en: 'Autonomy handles local terrain while Earth uplinks daily drive plans.' },
      },
      {
        question: { sk: 'Čo dokázal experimentálny dron Ingenuity na povrchu Marsu?', en: 'What milestone did the Ingenuity helicopter prove on Mars?' },
        options: [{ sk: 'Prvý riadený motorový aerodynamický let na inej planéte', en: 'First controlled powered flight on another planet' }, { sk: 'Pristátie na Slnku', en: 'Solar landing' }, { sk: 'Navŕtanie 10 km do jadra', en: '10 km drill' }, { sk: 'Záchranu sondy Voyager', en: 'Voyager rescue' }],
        correctIndex: 0,
        explanation: { sk: 'Rýchlo rotujúce karbónové rotory dokázali vytvoriť vztlak aj v riedkom CO₂.', en: 'High-RPM blades generated lift in Mars’s tenuous atmosphere.' },
      },
    ],
  },
  {
    id: 87,
    courseId: 9,
    fieldId: 'kozmicky-vyskum',
    title: { sk: 'Sondy za okrajom sústavy: Voyager, Cassini, Juno a JUICE', en: 'Outer Solar System Probes: Voyager to JUICE' },
    intro: { sk: 'Ako jadrové batérie (RTG) a veľké parabolické antény poháňajú misie v tme za Jupiterom.', en: 'Exploring giant planets and icy moons beyond weak sunlight using RTGs and deep-space antennas.' },
    objectives: [
      { sk: 'Poznať prečo sondy k Saturnu a Plutu nepoužívajú bežné malé solárne panely (1/r²).', en: 'Apply the 1/r² solar flux drop beyond Jupiter.' },
      { sk: 'Poznať kľúčové ciele sond Voyager, Cassini, Juno a európskej JUICE.', en: 'Match Voyager, Cassini, Juno, and JUICE to their missions.' },
    ],
    content: {
      sk: 'Vo vzdialenosti Saturnu (9.5 AU) dopadá skoro 100-krát menej slnečnej energie než na Zemi. Preto sondy Voyager 1/2, Cassini a New Horizons využívajú rádioizotopové termoelektrické generátory (RTG).\n\nVoyager 1 je dnes najvzdialenejší človekom vytvorený objekt v medzihviezdnom priestore (> 160 AU).',
      en: 'At Saturn (9.5 AU), sunlight is ~90x dimmer than at Earth, so outer-system probes use RTG power or massive solar wings like Juno and ESA’s JUICE.',
    },
    terms: [
      { term: { sk: 'Heliopauza', en: 'Heliopause' }, definition: { sk: 'Hranica, kde slnečný vietor ustupuje tlaku medzihviezdneho plynu Galaxie (Voyager 1 ju prekročil v r. 2012).', en: 'Boundary where solar wind merges with interstellar medium.' } },
    ],
    facts: [
      { sk: 'Sondy Voyager nesú Zlatú platňu so zvukmi Zeme, pozdravmi v 55 jazykoch a astronomickou mapou.', en: 'Both Voyagers carry Golden Records containing Earth sounds, music, and pulsar maps.' },
      { sk: 'Európska misia ESA JUICE skúma trojicu ľadových mesiacov Jupiteru: Ganymedes, Kalisto a Európu.', en: 'ESA’s JUICE mission targets Jupiter’s ocean-bearing moons Ganymede, Callisto, and Europa.' },
    ],
    practicalTask: { sk: 'Pozrite si vzdialenosti vonkajších planét v Encyklopédii.', en: 'Inspect outer-planet facts in Orion Encyclopedia.' },
    practicalTaskTarget: { page: 'encyklopedia', encyclopediaCategory: 'slnecna-sustava', label: { sk: 'Vonkajšia sústava', en: 'Outer Solar System' } },
    summary: { sk: 'Prelety ďaleko od Slnka preverujú inžinierstvo spoľahlivosti po celé desaťročia.', en: 'Outer-planet probes require decade-long engineering reliability and extreme sensitivity.' },
    quiz: [
      {
        question: { sk: 'Prečo misie k Saturnu, Uránu a Plutu nemôžu ľahko používať bežné malé solárne panely?', en: 'Why did outer probes like Voyager and Cassini avoid small solar panels?' },
        options: [{ sk: 'Intenzita slnečného žiarenia klesá so štvorcom vzdialenosti (1/r²) a pri Saturne je takmer 100× slabšia', en: 'Sunlight drops as 1/r², shrinking nearly 100x by Saturn’s 9.5 AU' }, { sk: 'Solárne panely zamrznú na prach', en: 'Panels shatter' }, { sk: 'Vesmír je bez fotónov', en: 'No photons' }, { sk: 'Saturn tieni celé Slnko', en: 'Saturn shades Sun' }],
        correctIndex: 0,
        explanation: { sk: 'Pri Plute (40 AU) je svetlo Slnka ~1 600-násobne slabšie než na Zemi.', en: 'At 40 AU sunlight is 1,600x weaker than at 1 AU.' },
      },
      {
        question: { sk: 'Ktorá misia Európskej vesmírnej agentúry (ESA) smeruje k ľadovým mesiacom Jupiteru (Ganymedes, Európa, Kalisto)?', en: 'Which ESA mission targets Jupiter’s icy ocean moons?' },
        options: [{ sk: 'JUICE (Jupiter Icy Moons Explorer)', en: 'JUICE' }, { sk: 'Apollo 11', en: 'Apollo 11' }, { sk: 'TESS', en: 'TESS' }, { sk: 'Kepler', en: 'Kepler' }],
        correctIndex: 0,
        explanation: { sk: 'JUICE odštartovala v roku 2023 a k Jupiteru dorazí v roku 2031.', en: 'Launched in 2023, JUICE arrives at Jupiter in 2031.' },
      },
      {
        question: { sk: 'Ktoré dve sondy už prekročili heliopauzu a posielajú dáta priamo z medzihviezdneho priestoru?', en: 'Which two spacecraft have crossed the heliopause into interstellar space?' },
        options: [{ sk: 'Voyager 1 a Voyager 2', en: 'Voyager 1 & Voyager 2' }, { sk: 'Hubble a JWST', en: 'HST & JWST' }, { sk: 'Curiosity a Juno', en: 'Curiosity & Juno' }, { sk: 'ISS a Starlink', en: 'ISS & Starlink' }],
        correctIndex: 0,
        explanation: { sk: 'Štartovali v roku 1977 a stále komunikujú cez sieť Deep Space Network.', en: 'Launched in 1977, both still transmit via NASA’s Deep Space Network.' },
      },
    ],
  },
  {
    id: 88,
    courseId: 9,
    fieldId: 'kozmicky-vyskum',
    title: { sk: 'Planetárna obrana a ochrana pred asteroidmi (DART)', en: 'Planetary Defense & Asteroid Deflection (DART)' },
    intro: { sk: 'Ako observatóriá strážia blízkozemské asteroidy (NEA) a prvá úspešná zmena dráhy telesa.', en: 'Tracking Near-Earth Asteroids and kinetic deflection proven by NASA’s DART.' },
    objectives: [
      { sk: 'Poznať definíciu potenciálne nebezpečného asteroidu (PHA).', en: 'Define Near-Earth and Potentially Hazardous Asteroids.' },
      { sk: 'Opísať historický test kinetického impaktora DART na mesiaci Dimorphos.', en: 'Describe NASA’s DART deflection of Dimorphos.' },
    ],
    content: {
      sk: 'Naša planéta nie je izolovaná — telesá veľkosti Čeľabinska (~20 m) či Tunguzky pripomínajú potrebu včasného objavu blízkozemských asteroidov (NEA).\n\nV roku 2022 sonda NASA DART zámerne narazila rýchlosťou 6.1 km/s do asteroidného mesiaca Dimorphos a skrátila jeho obeh okolo Didymosu o celých 33 minút.',
      en: 'Sky surveys catalog Potentially Hazardous Asteroids early. In 2022, NASA’s DART spacecraft slammed into moonlet Dimorphos at 6.1 km/s, shifting its orbit period by 33 minutes.',
    },
    terms: [
      { term: { sk: 'Kinetický impaktor', en: 'Kinetic Impactor' }, definition: { sk: 'Spôsob planetárnej obrany spočívajúci v cielenom náraze rýchlej sondy na miernu zmenu dráhy asteroidu.', en: 'Deflecting a hazardous asteroid by impacting it at high velocity.' } },
    ],
    facts: [
      { sk: 'Európska sonda ESA Hera teraz skúma presný kráter a zloženie Dimorphosu po náraze DART.', en: 'ESA’s Hera spacecraft inspects Dimorphos’s crater and momentum transfer factor.' },
      { sk: 'Kľúčom k záchrane je včasné zistenie roky vopred — stačí potom nepatrná odchýlka rýchlosti o mm/s.', en: 'Years of advance warning turn a millimeter-per-second nudge into an Earth miss.' },
    ],
    practicalTask: { sk: 'Pozrite si sekciu Kométy a asteroidy na stránke Obloha dnes.', en: 'Browse Comets & Asteroids on Sky Tonight.' },
    practicalTaskTarget: { page: 'aktualne-na-oblohe', skySection: 'komety-asteroidy', label: { sk: 'Kométy a asteroidy', en: 'Comets & Asteroids' } },
    summary: { sk: 'Včasná detekcia oblohy a kinetický zásah robia z planetárnej obrany riešiteľnú výzvu.', en: 'Early sky surveys paired with kinetic impactors make asteroid risk manageable.' },
    quiz: [
      {
        question: { sk: 'Čo v praxi dokázala misia NASA DART v roku 2022 pri sústave Didymos–Dimorphos?', en: 'What did NASA’s 2022 DART mission successfully prove?' },
        options: [{ sk: 'Že náraz rýchlej sondy dokáže merateľne zmeniť obežnú dráhu reálneho asteroidu', en: 'Kinetic spacecraft impact can measurably alter an asteroid’s orbit' }, { sk: 'Rozbíjanie komét laserom z Mesiaca', en: 'Lunar lasers' }, { sk: 'Presun Mesiaca', en: 'Moved Moon' }, { sk: 'Ochladenie Venuše', en: 'Cooled Venus' }],
        correctIndex: 0,
        explanation: { sk: 'Obežná doba Dimorphosu sa skrátila o ~33 minút, viac než minimálne očakávaných 73 sekúnd.', en: 'Dimorphos’s 11h55m orbit shrank by ~33 minutes.' },
      },
      {
        question: { sk: 'Prečo je objavenie potenciálne nebezpečného asteroidu desiatky rokov vopred najdôležitejšie?', en: 'Why is discovering hazardous asteroids decades ahead critical?' },
        options: [{ sk: 'Umožní nepatrnej zmene rýchlosti (pár mm/s) časom narásť na tisíce kilometrov odchýlky od Zeme', en: 'Allows a tiny early nudge (mm/s) to grow into a large miss distance over years' }, { sk: 'Aby stihli odletieť k Jupiteru', en: 'Go to Jupiter' }, { sk: 'Lebo asteroidy časom zmiznú', en: 'Vanish' }, { sk: 'Pre lepšie farby fotiek', en: 'Better colors' }],
        correctIndex: 0,
        explanation: { sk: 'Malá zmena rýchlosti aplikovaná v predstihu urobí z kolízie bezpečné minutie.', en: 'Lead time magnifies gentle Δv pushes into planetary-scale misses.' },
      },
      {
        question: { sk: 'Ktorá európska sonda (ESA) skúma detailné následky a kráter po náraze misie DART?', en: 'Which ESA mission inspects the aftermath of DART at Didymos?' },
        options: [{ sk: 'Hera', en: 'Hera' }, { sk: 'Rosetta', en: 'Rosetta' }, { sk: 'Huygens', en: 'Huygens' }, { sk: 'Gaia', en: 'Gaia' }],
        correctIndex: 0,
        explanation: { sk: 'Hera odštartovala v roku 2024 na podrobný prieskum sústavy Didymos–Dimorphos.', en: 'ESA Hera assesses Dimorphos’s mass, crater, and ejecta recoil.' },
      },
    ],
  },
  {
    id: 89,
    courseId: 9,
    fieldId: 'kozmicky-vyskum',
    title: { sk: 'Vesmírny odpad, satelity a ochrana nočnej oblohy', en: 'Space Debris, Mega-Constellations & Dark Skies' },
    intro: { sk: 'Výzvy preplnených obežných dráh LEO, Kesslerov syndróm a vplyv družíc na pozemské observatóriá.', en: 'Orbital debris mitigation, Kessler syndrome, and protecting astronomical observations.' },
    objectives: [
      { sk: 'Vysvetliť Kesslerov syndróm reťazových zrážok na obežnej dráhe.', en: 'Explain Kessler syndrome cascade risks.' },
      { sk: 'Poznať pravidlá deorbitácie družíc a znižovania jasnosti satelitov.', en: 'Identify satellite de-orbiting and dark-sky mitigation.' },
    ],
    content: {
      sk: 'Na obežnej dráhe Zeme krúžia tisíce nefunkčných družíc a milióny úlomkov pri rýchlosti ~28 000 km/h. Pri kritickej hustote môže jediná zrážka vyvolať reťazovú reakciu nových úlomkov (Kesslerov syndróm).\n\nMegakonštelácie družíc navyše zanechávajú jasné svetelné stopy v citlivých snímkach profesionálnych aj amatérskych teleskopov.',
      en: 'Orbital debris travels at ~7.8 km/s; unchecked collisions could cascade into Kessler syndrome, while bright satellite constellations streak across sensitive deep-sky surveys.',
    },
    terms: [
      { term: { sk: 'Kesslerov syndróm', en: 'Kessler Syndrome' }, definition: { sk: 'Scenár reťazových kolízií vesmírneho odpadu na LEO vytvárajúcich obálku úlomkov blokujúcu štarty.', en: 'Self-sustaining cascade of orbital debris collisions.' } },
    ],
    facts: [
      { sk: 'Aj 1 cm úlomok hliníka pri rýchlosti 10 km/s nesie kinetickú energiu porovnateľnú s nákladným vozidlom v mestskej rýchlosti.', en: 'Even a 1 cm orbital bolt at 10 km/s carries devastating impact energy.' },
      { sk: 'Prvá slovenská družica skCUBE odštartovala v roku 2017 a nasledujúce CubeSaty ako GRBAlpha skúmajú gama záblesky.', en: 'Slovakia’s skCUBE and GRBAlpha CubeSats demonstrate compact astrophysical research in orbit.' },
    ],
    practicalTask: { sk: 'Prečítajte si etiku ochrany nočnej oblohy v sekcii Komunita.', en: 'Explore dark-sky ethics in the Community section.' },
    practicalTaskTarget: { page: 'komunita', communitySection: 'etika', label: { sk: 'Etika & Tmavá obloha', en: 'Dark-Sky Ethics' } },
    summary: { sk: 'Zodpovedné nakladanie s obežnými dráhami chráni astronautov, komunikáciu aj pohľad na hviezdy.', en: 'Sustainable orbit stewardship protects spaceflight and pristine night skies alike.' },
    quiz: [
      {
        question: { sk: 'Čo opisuje tzv. „Kesslerov syndróm“?', en: 'What does Kessler syndrome describe?' },
        options: [{ sk: 'Reťazovú kaskádu zrážok vesmírneho odpadu, kde každá kolízia vytvorí stovky nových nebezpečných úlomkov', en: 'Self-sustaining cascade of orbital debris collisions multiplying fragments' }, { sk: 'Zánik Slnka', en: 'Solar death' }, { sk: 'Vznik prstencov Marsu', en: 'Mars rings' }, { sk: 'Stratu Mesiaca', en: 'Moon drift' }],
        correctIndex: 0,
        explanation: { sk: 'Preto nové pravidlá požadujú bezpečný zánik družíc v atmosfére po skončení misie.', en: 'Modern regulations mandate post-mission de-orbit within years.' },
      },
      {
        question: { sk: 'Aký problém spôsobujú tisíce nízko letiacich komunikačných družíc pre astronómov?', en: 'How do large LEO satellite constellations affect astronomy?' },
        options: [{ sk: 'Zanechávajú jasné čiary odrážaného slnečného svetla v hlbokých expozíciách oblohy', en: 'Bright sunlit satellite streaks contaminate deep astronomical exposures' }, { sk: 'Vytvárajú búrky a mraky', en: 'Make rain' }, { sk: 'Spomaľujú rotáciu Zeme', en: 'Slow Earth spin' }, { sk: 'Zhasínajú Polárku', en: 'Dim Polaris' }],
        correctIndex: 0,
        explanation: { sk: 'Inžinieri a astronómovia spolupracujú na tmavých náteroch, clonách a predpovediach preletov.', en: 'Engineers deploy dark coatings and shields to curb optical glare.' },
      },
      {
        question: { sk: 'Ako sa volala historicky prvá slovenská družica vypustená do vesmíru v roku 2017?', en: 'What was the name of Slovakia’s first satellite launched in 2017?' },
        options: [{ sk: 'skCUBE', en: 'skCUBE' }, { sk: 'Sputnik-SK', en: 'Sputnik-SK' }, { sk: 'Apollo-Tatry', en: 'Apollo-Tatry' }, { sk: 'Orion-100', en: 'Orion-100' }],
        correctIndex: 0,
        explanation: { sk: 'Malý CubeSat 1U navrhnutý na Slovensku otestoval vlastné palubné experimenty a rádioamatérsky prenos.', en: 'skCUBE was a 1U Slovak student/engineering CubeSat.' },
      },
    ],
  },
  {
    id: 90,
    courseId: 9,
    fieldId: 'kozmicky-vyskum',
    title: { sk: 'Budúcnosť kozmonautiky: teleskopické roje a návrat vzoriek', en: 'Future Spaceflight: Sample Return & Interferometer Swarms' },
    intro: { sk: 'Od návratu vzoriek z asteroidov (OSIRIS-REx, Hayabusa2) po plány observatórií na odvrátenej strane Mesiaca.', en: 'Sample return breakthroughs and ambitious radio arrays on the lunar far side.' },
    objectives: [
      { sk: 'Poznať prínos návratu nedotknutých vzoriek z asteroidov Bennu a Ryugu.', en: 'Understand why asteroid sample-return beats weathered meteorites.' },
      { sk: 'Vysvetliť prečo je odvrátená strana Mesiaca ideálna pre rádiovú astronómiu.', en: 'Explain radio quietness on the lunar far side.' },
    ],
    content: {
      sk: 'Návrat kapsúl so vzorkami z planétok Ryugu (Hayabusa2) a Bennu (OSIRIS-REx) priniesol na Zem čistý materiál zo zrodu sústavy neznečistený preletom atmosférou ani pozemskou vodou.\n\nDo budúcnosti lákajú vedcov rádiové antény v tichu odvrátenej strany Mesiaca aj planetárne misie ako Dragonfly k Titanu.',
      en: 'Sample-return capsules from Ryugu and Bennu delivered uncontaminated early-solar organic molecules. Future frontiers include radio telescopes shielded on the lunar far side and Dragonfly exploring Titan.',
    },
    terms: [
      { term: { sk: 'Odvrátená strana Mesiaca', en: 'Lunar Far Side' }, definition: { sk: 'Pologuľa Mesiaca trvalo otočená od Zeme — najrádiovejšie tiché miesto v blízkom vesmíre.', en: 'Earth-shielded hemisphere offering unmatched radio silence.' } },
    ],
    facts: [
      { sk: 'Vo vzorkách z Bennu našli laboratóriá vodu viazanú v íloch, uhlík aj stavebné kamene organickej chémie.', en: 'OSIRIS-REx samples of asteroid Bennu contain hydrated clays and rich organic molecules.' },
      { sk: 'Masa samotného Mesiaca blokuje na odvrátenej strane všetko rádiové rušenie pozemskej civilizácie.', en: 'The Moon’s bulk blocks all terrestrial radio interference on the far side.' },
    ],
    practicalTask: { sk: 'Naplánujte si dlhší výskumný cieľ v sekcii Moje štúdium.', en: 'Add a research exploration goal in My Study.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'my-study', label: { sk: 'Študijný plán', en: 'Study Plan' } },
    summary: { sk: 'Každá úspešná misia spája zvedavosť astronómie s presnosťou techniky.', en: 'Modern spaceflight unites bold engineering with fundamental planetary science.' },
    quiz: [
      {
        question: { sk: 'Prečo sú vzorky dovezené priamo z asteroidov Bennu a Ryugu cennejšie než náhodné meteority nájdené na Zemi?', en: 'Why are returned asteroid samples superior to weathered Earth meteorites?' },
        options: [{ sk: 'Neboli spálené v atmosfére ani kontaminované zemskou vodou a baktériami', en: 'They avoided atmospheric entry heating and terrestrial contamination' }, { sk: 'Majú 10-krát väčšiu hmotnosť než Mesiac', en: 'Moon mass' }, { sk: 'Obsahujú zlato namiesto kameňa', en: 'Pure gold' }, { sk: 'Svietia v tme', en: 'Glow in dark' }],
        correctIndex: 0,
        explanation: { sk: 'Hermetické kapsuly uchovali krehké prchavé zlúčeniny a prach z raného disku.', en: 'Sealed canisters preserve delicate volatiles and pre-solar grains.' },
      },
      {
        question: { sk: 'Čím je odvrátená strana Mesiaca výnimočná pre plánované dlhovlnné rádioteleskopy?', en: 'Why is the lunar far side ideal for low-frequency radio telescopes?' },
        options: [{ sk: 'Samotné teleso Mesiaca ju úplne tieni od pozemského rádiového rušenia a mobilných sietí', en: 'The Moon’s bulk shields it completely from Earth’s radio interference' }, { sk: 'Nikdy tam nedopadá svetlo hviezd', en: 'No starlight' }, { sk: 'Je tam hustá atmosféra', en: 'Thick air' }, { sk: 'Má 10× silnejšiu gravitáciu', en: '10x gravity' }],
        correctIndex: 0,
        explanation: { sk: 'Umožní zachytiť ultradlhovlnné signály z kozmického „temného veku“ pred vznikom prvých hviezd.', en: 'Radio silence permits probing the cosmic Dark Ages 21 cm signal.' },
      },
      {
        question: { sk: 'Na ktorý mesiac Saturnu smeruje lietajúca nukleárna misia NASA Dragonfly?', en: 'Which Saturnian moon will NASA’s Dragonfly rotorcraft explore?' },
        options: [{ sk: 'Titan (s hustou atmosférou a jazerami uhľovodíkov)', en: 'Titan (with dense nitrogen air and hydrocarbon lakes)' }, { sk: 'Io', en: 'Io' }, { sk: 'Fobos', en: 'Phobos' }, { sk: 'Triton', en: 'Triton' }],
        correctIndex: 0,
        explanation: { sk: 'Hustá atmosféra Titanu a slabá gravitácia dovoľujú lietadlu prelietať desiatky kilometrov medzi dunami.', en: 'Titan’s thick air and low gravity allow multi-site rotorcraft flights.' },
      },
    ],
  },
];
