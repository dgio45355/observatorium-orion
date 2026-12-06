import { AcademyLesson } from '../../types/academy';
import { buildRichLesson } from '../academyLessonFactory';

export const COURSE_01_02_LESSONS: AcademyLesson[] = [
  // =========================================================================
  // KURZ 1: Základy astronómie (Lekcie 1 - 10)
  // =========================================================================
  buildRichLesson({
    id: 1,
    courseId: 1,
    titleSk: 'Čo je astronómia?',
    titleEn: 'What is Astronomy?',
    introSk: 'Astronómia je prírodná veda, ktorá skúma fyzikálnu podstatu, pohyb, zloženie a vývoj všetkých telies a polí mimo zemskej atmosféry.',
    introEn: 'Astronomy is the natural science examining the physical nature, motion, composition, and evolution of bodies and fields beyond Earth’s atmosphere.',
    objectivesSk: [
      'Odlíšiť pozorovaciu astronómiu, teoretickú astrofyziku a astrometriu.',
      'Pochopiť rozdiel medzi vedeckou astronómiou a historickou astrológiou.',
      'Identifikovať hlavné nástroje moderného výskumu naprieč elektromagnetickým spektrom.',
    ],
    objectivesEn: [
      'Distinguish observational astronomy, theoretical astrophysics, and astrometry.',
      'Separate empirical astronomy from non-scientific astrology.',
      'Identify core instruments across the electromagnetic spectrum.',
    ],
    contentSk: `Astronómia spája fyziku, chémiu a matematiku pri skúmaní objektov od medziplanetárneho prachu až po veľkorozmernú štruktúru vesmíru. Na rozdiel od laboratórnych vied astronómovia nemôžu hviezdu ani galaxiu premiestniť do laboratória; takmer všetky informácie získavajú pasívnou analýzou prichádzajúceho elektromagnetického žiarenia, neutrín, kozmického žiarenia a gravitačných vĺn.

Pozorovacia astronómia zbiera dáta pomocou pozemných a kozmických observatórií v rádiovom, infračervenom, optickom, ultrafialovom, röntgenovom a gama obore. Teoretická astrofyzika tieto dáta premieňa na fyzikálne modely a počítačové simulácie, ktoré testujeme ďalšími pozorovaniami. Dôležitou súčasťou je aj astrometria, ktorá s vysokou presnosťou určuje polohy a vlastné pohyby hviezd.`,
    contentEn: `Astronomy unifies physics, chemistry, and mathematics to study matter from interplanetary dust to cosmic filaments. Because celestial bodies cannot be brought into laboratories, astronomers decode incoming electromagnetic radiation, neutrinos, cosmic rays, and gravitational waves.

Observational astronomy acquires data using ground and space observatories across radio, infrared, optical, ultraviolet, X-ray, and gamma bands, while theoretical astrophysics builds testable mathematical models and numerical simulations. Astrometry measures precise positions and proper motions across the sky.`,
    terms: [
      {
        termSk: 'Pozorovacia astronómia',
        termEn: 'Observational Astronomy',
        defSk: 'Disciplína zameraná na zber empirických dát pomocou teleskopov a detektorov naprieč celým spektrom.',
        defEn: 'The branch focused on acquiring empirical measurements with telescopes and detectors across all wavelengths.',
      },
      {
        termSk: 'Astrofyzika',
        termEn: 'Astrophysics',
        defSk: 'Aplikácia zákonov fyziky a termodynamiky na vysvetlenie stavby, žiarenia a vývoja vesmírnych objektov.',
        defEn: 'The application of physical laws to explain the structure, radiation, and evolution of cosmic objects.',
      },
    ],
    factsSk: [
      'Vedecká astronómia sa opiera o reprodukovateľné merania a falzifikovateľné hypotézy, na rozdiel od astrológie.',
      'Slovo astronómia vychádza z gréckeho astron (hviezda) a nomos (zákon).',
    ],
    factsEn: [
      'Scientific astronomy relies on reproducible measurements and testable hypotheses, unlike astrology.',
      'The word astronomy derives from Greek astron (star) and nomos (law).',
    ],
    taskSk: 'Vyjdite pod večernú oblohu alebo otvorte sekciu Obloha dnes, identifikujte aspoň dve jasné hviezdy a zapíšte si ich odhadovanú farbu a smer nad obzorom.',
    taskEn: 'Step under the evening sky or open Sky Tonight, identify at least two bright stars, and note their color and compass bearing.',
    taskTarget: {
      page: 'aktualne-na-oblohe',
      skySection: 'prehlad',
      label: { sk: 'Otvoriť Obloha dnes', en: 'Open Sky Tonight' },
    },
    summarySk: 'Astronómia kombinuje presné pozorovania s fyzikálnymi zákonmi na pochopenie objektov mimo Zeme.',
    summaryEn: 'Astronomy unites precise observations with physical laws to understand phenomena beyond Earth.',
    nextSk: 'V ďalšej lekcii zistíte, ako tieto metódy odhalili pôvod a ranný vývoj nášho vesmíru.',
    nextEn: 'In the next lesson, see how these methods reveal the origin and early evolution of our universe.',
    quiz: [
      {
        qSk: 'Odkiaľ astronómovia získavajú drvivú väčšinu informácií o vzdialených hviezdach a galaxiách?',
        qEn: 'How do astronomers obtain almost all information about distant stars and galaxies?',
        correctSk: 'Analýzou elektromagnetického žiarenia, častíc a gravitačných vĺn prichádzajúcich z vesmíru',
        correctEn: 'By analyzing incoming electromagnetic radiation, particles, and gravitational waves',
        wrongSk: [
          'Priamym odberom vzoriek hornín z blízkych hviezd sondami',
          'Vytváraním miniatúrnych hviezd v pozemských chemických reaktoroch',
          'Meraním polohy planét vzhľadom na zverokruh na určenie osudu',
        ],
        wrongEn: [
          'Collecting physical rock samples from nearby stars with probes',
          'Creating miniature stars inside laboratory chemical flasks',
          'Charting zodiac alignments to predict human destiny',
        ],
        expSk: 'Keďže ku hviezdam nedokážeme doletieť, dekódujeme ich svetlo (spektrum), neutrína a gravitačné vlny.',
        expEn: 'Because stars are too distant to sample directly, we analyze their light spectra, neutrinos, and gravitational waves.',
      },
      {
        qSk: 'Ktorý odbor sa špecializuje na mimoriadne presné určovanie polôh a vlastných pohybov hviezd na oblohe?',
        qEn: 'Which branch specializes in high-precision measurements of star positions and proper motions?',
        correctSk: 'Astrometria',
        correctEn: 'Astrometry',
        wrongSk: ['Astrológia', 'Spektrálna chémia oceánov', 'Geodézia zemského jadra'],
        wrongEn: ['Astrology', 'Oceanic chemistry', 'Terrestrial core geodesy'],
        expSk: 'Astrometria (napr. misia ESA Gaia) meria presné súradnice, paralaxy a pohyby miliárd hviezd.',
        expEn: 'Astrometry (such as ESA’s Gaia mission) determines ultra-precise coordinates, parallaxes, and motions.',
      },
      {
        qSk: 'Čím sa líši teoretická astrofyzika od pozorovacej astronómie?',
        qEn: 'How does theoretical astrophysics differ from observational astronomy?',
        correctSk: 'Teoretická tvorí matematické modely a simulácie, pozorovacia zbiera merania z teleskopov',
        correctEn: 'Theoretical builds mathematical models and simulations; observational gathers telescope data',
        wrongSk: [
          'Pozorovacia skúma len Slnko a teoretická iba čierne diery',
          'Teoretická astrofyzika nepoužíva fyzikálne rovnice ani testy',
          'Pozorovacia astronómia sa vykonáva výlučne bez ďalekohľadov',
        ],
        wrongEn: [
          'Observational studies only the Sun while theoretical covers only black holes',
          'Theoretical astrophysics avoids mathematical equations and testing',
          'Observational astronomy never uses telescopes',
        ],
        expSk: 'Oba odbory sa dopĺňajú: pozorovania overujú teórie a teórie navrhujú nové pozorovacie testy.',
        expEn: 'Both branches complement each other: data validates models, and models guide new observations.',
      },
    ],
  }),

  buildRichLesson({
    id: 2,
    courseId: 1,
    titleSk: 'Ako vznikol vesmír?',
    titleEn: 'How Did the Universe Begin?',
    introSk: 'Štandardný kozmologický model (ΛCDM) opisuje vývoj vesmíru z mimoriadne horúceho a hustého stavu spred približne 13,8 miliardy rokov.',
    introEn: 'The standard ΛCDM cosmological model describes the universe evolving from an extremely hot, dense state about 13.8 billion years ago.',
    objectivesSk: [
      'Pochopiť tri empirické piliere modelu Veľkého tresku.',
      'Vysvetliť podstatu kozmického mikrovlnného reliktného žiarenia (CMB).',
      'Rozlíšiť overenú históriu od okamihu t = 0 a kozmickej inflácie.',
    ],
    objectivesEn: [
      'Understand the three empirical pillars of the Big Bang model.',
      'Explain the origin of the Cosmic Microwave Background (CMB).',
      'Distinguish established cosmic history from hypotheses about t = 0 and inflation.',
    ],
    contentSk: `Teória Veľkého tresku neopisuje výbuch do prázdneho priestoru, ale rozpínanie samotného priestoru zo stavu vysokej hustoty a teploty. Stojí na troch pevných pozorovacích pilieroch:
1. Rozpínanie vesmíru (Hubblov-Lemaîtrov zákon): vzdialené galaxie sa od nás vzďaľujú tým rýchlejšie, čím sú ďalej.
2. Reliktné žiarenie (CMB): mikrovlnná ozvena spred ~380 000 rokov po Veľkom tresku, keď sa vesmír ochladil natoľko, že sa protóny a elektróny spojili do neutrálnych atómov a svetlo sa mohlo voľne šíriť. Dnes má teplotu 2,725 K.
3. Primordiálna nukleosyntéza: v prvých minútach vzniklo približne 75 % vodíka a 25 % hélia (hmotnostne), čo presne zodpovedá pozorovaniam najstarších oblakov plynu.`,
    contentEn: `The Big Bang theory does not describe an explosion into empty space, but the expansion of space itself from a hot, dense early phase. It rests on three observational pillars: cosmic expansion (Hubble–Lemaître law), the Cosmic Microwave Background (CMB at ~2.725 K released ~380,000 years after the Big Bang during recombination), and primordial nucleosynthesis producing roughly 75% hydrogen and 25% helium by mass.`,
    uncertaintySk: 'Čo presne sa dialo v zlomku sekundy pri t = 0 (kvantová gravitácia) a aký fyzikálny mechanizmus poháňal kozmickú infláciu, zostáva predmetom aktívneho teoretického výskumu; rovnako skúmame tzv. Hubblovo napätie medzi dvoma metódami merania rýchlosti rozpínania.',
    uncertaintyEn: 'Physics at t = 0 (quantum gravity) and the exact mechanism driving cosmic inflation remain active open questions, alongside the current Hubble tension between early- and late-universe expansion measurements.',
    terms: [
      {
        termSk: 'Reliktné žiarenie (CMB)',
        termEn: 'Cosmic Microwave Background (CMB)',
        defSk: 'Najstaršie pozorovateľné elektromagnetické žiarenie vo vesmíre uvoľnené pri rekombinácii vodíka, s teplotou ~2,725 K.',
        defEn: 'The oldest observable electromagnetic radiation released during hydrogen recombination, now at ~2.725 K.',
      },
      {
        termSk: 'Primordiálna nukleosyntéza',
        termEn: 'Big Bang Nucleosynthesis',
        defSk: 'Vznik ľahkých jadier (vodík, deutérium, hélium, stopy lítia) v prvých ~20 minútach po Veľkom tresku.',
        defEn: 'Formation of light nuclei (hydrogen, deuterium, helium, trace lithium) within the first ~20 minutes.',
      },
    ],
    factsSk: [
      'Podľa meraní družice ESA Planck je vek vesmíru približne 13,787 ± 0,020 miliardy rokov.',
      'Mikrovlnné žiarenie CMB v roku 1965 náhodne zachytili Arno Penzias a Robert Wilson na rádiovej anténe v Holmdeli.',
    ],
    factsEn: [
      'Planck satellite measurements place the age of the universe at roughly 13.787 ± 0.020 billion years.',
      'Arno Penzias and Robert Wilson accidentally detected the CMB in 1965 using a horn antenna in New Jersey.',
    ],
    taskSk: 'V encyklopédii Observatória Orion otvorte kategóriu Kozmológia a porovnajte vek vesmíru s dobou vzniku prvých atómov (rekombinácia).',
    taskEn: 'Open the Cosmology section in the Orion Encyclopedia and compare the age of the universe with the epoch of recombination.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'kozmologia',
      label: { sk: 'Otvoriť sekciu Kozmológia', en: 'Open Cosmology Encyclopedia' },
    },
    summarySk: 'Horúci Veľký tresk potvrdzuje rozpínanie vesmíru, spektrum CMB a zastúpenie ľahkých prvkov.',
    summaryEn: 'The hot Big Bang is verified by cosmic expansion, the CMB blackbody spectrum, and light-element abundances.',
    nextSk: 'V lekcii 3 preskúmame prvé gravitačne viazané zdroje svetla, ktoré ukončili kozmický temný vek – hviezdy.',
    nextEn: 'In Lesson 3, we examine the first luminous gravitational engines that ended the cosmic dark ages: stars.',
    quiz: [
      {
        qSk: 'Ktoré tri pozorovania tvoria základné piliere potvrdenia teórie Veľkého tresku?',
        qEn: 'Which three observations form the core empirical pillars of the Big Bang theory?',
        correctSk: 'Rozpínanie vesmíru, reliktné žiarenie (CMB) a zastúpenie ľahkých prvkov (H, He)',
        correctEn: 'Cosmic expansion, the Cosmic Microwave Background (CMB), and light element abundances',
        wrongSk: [
          'Prstence Saturnu, slnečné škvrny a kráterovanie Mesiaca',
          'Morský príliv, striedanie ročných období a pasáty',
          'Výskyt meteoritov zo železa a niklu v zemskej kôre',
        ],
        wrongEn: [
          'Saturn rings, sunspots, and lunar cratering',
          'Ocean tides, Earth seasons, and trade winds',
          'Iron-nickel meteorites found in Earth’s crust',
        ],
        expSk: 'Všetky tri javy kvantitatívne predpovedal horúci model ranného vesmíru a nezávisle potvrdili merania.',
        expEn: 'All three were quantitatively predicted by the hot early-universe model and confirmed independently.',
      },
      {
        qSk: 'Čo bolo príčinou uvoľnenia reliktného žiarenia (CMB) približne 380 000 rokov po Veľkom tresku?',
        qEn: 'What physical event released the Cosmic Microwave Background ~380,000 years after the Big Bang?',
        correctSk: 'Ochladenie plazmy a spojenie elektrónov s protónmi do neutrálnych atómov (rekombinácia)',
        correctEn: 'Cooling plasma allowing electrons and protons to combine into neutral atoms (recombination)',
        wrongSk: [
          'Výbuch prvej supermasívnej čiernej diery v Mliečnej ceste',
          'Vznik planéty Zem a zrážka s telesom Theia',
          'Zapálenie jadrovej fúzie v jadre Slnka',
        ],
        wrongEn: [
          'The explosion of the Milky Way’s central black hole',
          'Earth’s formation and the Moon-forming impact',
          'Ignition of fusion in the Sun’s core',
        ],
        expSk: 'Voľné elektróny predtým neustále rozptyľovali fotóny; po vzniku neutrálneho vodíka sa vesmír stal priehľadným.',
        expEn: 'Before recombination, free electrons scattered photons continuously; neutral hydrogen rendered space transparent.',
      },
      {
        qSk: 'Čo v modernej kozmológii patrí medzi otvorené otázky mimo plne uzavretých meraní?',
        qEn: 'Which aspect of modern cosmology remains an open frontier of active research?',
        correctSk: 'Fyzika kvantovej gravitácie v okamihu t = 0 a presná príčina Hubblovho napätia',
        correctEn: 'Quantum gravity physics at t = 0 and the exact cause of the Hubble tension',
        wrongSk: [
          'Či je dnes teplota reliktného žiarenia približne 2,7 K',
          'Či svetlo prichádzajúce zo vzdialených galaxií vykazuje červený posun',
          'Či je vodík najrozšírenejším prvkom v najstaršom plyne',
        ],
        wrongEn: [
          'Whether the CMB currently has a temperature near 2.7 K',
          'Whether distant galaxies show cosmological redshift',
          'Whether hydrogen dominates primordial gas composition',
        ],
        expSk: 'Teplota CMB, červený posun a zastúpenie vodíka sú presne zmerané fakty; t = 0 a Hubblovo napätie sa aktívne skúmajú.',
        expEn: 'CMB temperature, redshift, and hydrogen dominance are measured facts; t = 0 and the Hubble tension remain under study.',
      },
    ],
  }),

  buildRichLesson({
    id: 3,
    courseId: 1,
    titleSk: 'Čo je hviezda?',
    titleEn: 'What is a Star?',
    introSk: 'Hviezda je guľové teleso z horúcej ionizovanej plazmy udržované pohromade vlastnou gravitáciou, ktoré vo svojom jadre uvoľňuje energiu termonukleárnou fúziou.',
    introEn: 'A star is a self-gravitating sphere of hot ionized plasma powered by thermonuclear fusion in its core.',
    objectivesSk: [
      'Vysvetliť mechanizmus hydrostatickej rovnováhy vo hviezdach.',
      'Pochopiť premenu vodíka na hélium v jadre a uvoľnenie energie podľa E = mc².',
      'Rozpoznať súvislosť medzi povrchovou teplotou hviezdy a jej farbou.',
    ],
    objectivesEn: [
      'Explain hydrostatic equilibrium inside stars.',
      'Understand core hydrogen fusion into helium and mass-energy conversion.',
      'Connect stellar surface temperature with observed star color.',
    ],
    contentSk: `Hviezdy predstavujú hlavné nukleárne reaktory vesmíru. Počas najdlhšej fázy života (hlavná postupnosť) hviezdy premieňajú v jadre štyri jadrá vodíka (protóny) na jedno jadro hélia-4. Hmotnosť výsledného jadra hélia je o ~0,7 % menšia než súčet hmotností štyroch pôvodných protónov – tento hmotnostný schodok sa podľa Einsteinovho vzťahu E = mc² mení na energiu žiarenia a kinetickú energiu častíc.

Stabilitu hviezdy zabezpečuje hydrostatická rovnováha: gravitácia priťahuje hmotu smerom do stredu, zatiaľ čo tlak horúcej plazmy a žiarenia tlačí obálku smerom von. Ak jadro vyprodukuje menej energie, mierne sa stlačí, zohreje a rýchlosť fúzie stúpne – ide o prirodzený termostat hviezdy. Povrchová teplota určuje farbu: najchladnejšie hviezdy (pod 3 500 K) sú červené, Slnko (~5 772 K) je bielo-žlté a najhorúcejšie obry nad 20 000 K žiaria modrobielo.`,
    contentEn: `Stars are the primary nuclear reactors of the cosmos. On the main sequence, stellar cores fuse four protons into a helium-4 nucleus. Roughly 0.7% of the fused mass converts into energy via E = mc², heating the plasma.

Hydrostatic equilibrium stabilizes the star: inward gravity is precisely balanced by outward gas and radiation pressure. If energy output dips, the core contracts slightly, heats up, and restores the fusion rate—acting as a natural thermostat. Surface temperature governs color, spanning cool red stars (<3,500 K), white-yellow stars like the Sun (~5,772 K), to blazing blue-white stars (>20,000 K).`,
    terms: [
      {
        termSk: 'Hydrostatická rovnováha',
        termEn: 'Hydrostatic Equilibrium',
        defSk: 'Dynamická rovnováha medzi dovnútra smerujúcou gravitáciou a von smerujúcim tlakom plazmy a žiarenia.',
        defEn: 'Dynamic balance between inward gravitational pull and outward thermal and radiation pressure.',
      },
      {
        termSk: 'Termonukleárna fúzia',
        termEn: 'Thermonuclear Fusion',
        defSk: 'Zlučovanie ľahkých atómových jadier za extrémnych teplôt a tlakov na ťažšie jadrá za uvoľnenia energie.',
        defEn: 'Merging light atomic nuclei into heavier nuclei under extreme core heat and pressure, releasing energy.',
      },
    ],
    factsSk: [
      'V jadre Slnka sa každú sekundu premení približne 600 miliónov ton vodíka na 596 miliónov ton hélia.',
      'Hoci z diaľky vnímame Slnko ako žlté kvôli rozptylu v atmosfére, jeho reálne spektrum mimo Zeme vyvracia žltý odtieň a pôsobí bielo.',
    ],
    factsEn: [
      'Every second, the solar core converts ~600 million metric tons of hydrogen into ~596 million tons of helium.',
      'Observed from outside Earth’s atmosphere, the Sun’s integrated white-hot spectrum appears crisp white rather than deep yellow.',
    ],
    taskSk: 'Na zimnej alebo jesennej oblohe (prípadne v katalógu hviezd) porovnajte farbu červenej hviezdy Betelgeuze s modrobielou hviezdou Rigel v Orióne.',
    taskEn: 'Compare the ruddy hue of Betelgeuse against blue-white Rigel in Orion using the sky guide or star catalog.',
    taskTarget: {
      page: 'aktualne-na-oblohe',
      skySection: 'hviezdy-suhvezdia',
      label: { sk: 'Pozrieť Hviezdy a súhvezdia', en: 'View Stars & Constellations' },
    },
    summarySk: 'Hviezda udržiava svoj tvar a jas rovnováhou gravitácie a jadrovej fúzie v jadre.',
    summaryEn: 'A star maintains structure and luminosity by balancing gravity against core nuclear fusion.',
    nextSk: 'V ďalšej lekcii sa pozrieme na chladnejšie telesá, ktoré hviezdy obiehajú – planéty.',
    nextEn: 'Next, we examine the cooler bodies orbiting stars—planets.',
    quiz: [
      {
        qSk: 'Aký mechanizmus bráni hviezde hlavnej postupnosti v okamžitom gravitačnom zrútení?',
        qEn: 'What prevents a main-sequence star from collapsing immediately under its own gravity?',
        correctSk: 'Tlak horúceho plynu a žiarenia z jadrovej fúzie v hydrostatickej rovnováhe',
        correctEn: 'Outward gas and radiation pressure from core fusion in hydrostatic equilibrium',
        wrongSk: [
          'Odstredivá sila obiehajúcich planét',
          'Pevná kremičitanová kôra obopínajúca jadro hviezdy',
          'Pôsobenie magnetického poľa najbližšej galaxie',
        ],
        wrongEn: [
          'Centrifugal pull from orbiting planets',
          'A solid silicate crust supporting the stellar core',
          'Magnetic repulsion from neighboring galaxies',
        ],
        expSk: 'Hydrostatická rovnováha vyrovnáva gravitačný ťah do stredu tlakom plazmy ohrievanej fúziou.',
        expEn: 'Hydrostatic equilibrium balances inward gravity with outward pressure sustained by core fusion.',
      },
      {
        qSk: 'Ktorá z uvedených povrchových teplôt zodpovedá najhorúcejšej, modrobielo žiariacej hviezde?',
        qEn: 'Which surface temperature corresponds to the hottest blue-white stars?',
        correctSk: 'Nad 20 000 K',
        correctEn: 'Above 20,000 K',
        wrongSk: ['Približne 2 900 K', 'Približne 3 500 K', 'Okolo 5 770 K'],
        wrongEn: ['Around 2,900 K', 'Around 3,500 K', 'Around 5,770 K'],
        expSk: 'Podľa Wienovho posunovacieho zákona sa maximum žiarenia horúcejších hviezd posúva ku kratším, modrým vlnovým dĺžkam.',
        expEn: 'By Wien’s displacement law, hotter blackbodies shift peak emission toward shorter blue wavelengths.',
      },
      {
        qSk: 'Prečo má vzniknuté jadro hélia-4 menšiu hmotnosť ako štyri pôvodné protóny?',
        qEn: 'Why is a newly fused helium-4 nucleus slightly lighter than the four original protons?',
        correctSk: 'Hmotnostný rozdiel sa premenil na uvoľnenú energiu podľa vzťahu E = mc²',
        correctEn: 'The mass difference converted directly into released energy according to E = mc²',
        wrongSk: [
          'Elektróny počas fúzie uniknú do medziplanetárneho priestoru rýchlosťou väčšou než c',
          'Protóny sa pri zrážke zmenia na pevný kov',
          'Hélium má v jadre zápornú hmotnosť',
        ],
        wrongEn: [
          'Electrons escape into space faster than the speed of light',
          'Protons chemically solidify into iron during fusion',
          'Helium nuclei possess negative gravitational mass',
        ],
        expSk: 'Väzbová energia jadra hélia-4 zodpovedá úbytku ~0,7 % pôvodnej hmotnosti protónov.',
        expEn: 'Helium-4 binding energy accounts for the ~0.7% mass deficit converted into photon and thermal energy.',
      },
    ],
  }),

  buildRichLesson({
    id: 4,
    courseId: 1,
    titleSk: 'Čo je planéta?',
    titleEn: 'What is a Planet?',
    introSk: 'Klasifikácia planét sa opiera o rezolúciu Medzinárodnej astronomickej únie (IAU) z roku 2006, ktorá presne oddelila planéty od trpasličích planét.',
    introEn: 'Planetary classification follows the 2006 International Astronomical Union (IAU) resolution separating planets from dwarf planets.',
    objectivesSk: [
      'Vymenovať všetky tri kritériá IAU pre definíciu planéty v Slnečnej sústave.',
      'Vysvetliť dôvod reklasifikácie Pluta na trpasličiu planétu.',
      'Porovnať hlavné kategórie planét a ich odlišnosti od exoplanét.',
    ],
    objectivesEn: [
      'Recite all three IAU criteria defining a planet in the Solar System.',
      'Explain why Pluto was reclassified as a dwarf planet.',
      'Distinguish terrestrial, gas giant, and ice giant worlds from exoplanets.',
    ],
    contentSk: `Podľa definície IAU z augusta 2006 je planétou v Slnečnej sústave teleso, ktoré spĺňa tri podmienky súčasne:
1. Obieha okolo Slnka (nie je mesiacom inej planéty).
2. Má dostatočnú hmotnosť, aby jeho vlastná gravitácia prekonala pevnosť materiálu a vytvarovala ho do takmer guľového tvaru (hydrostatická rovnováha).
3. Vyčistilo okolie svojej obežnej dráhy – teda vo svojej orbitálnej zóne gravitačne dominuje a pohltilo alebo rozptýlilo porovnateľné telesá.

Telesá, ktoré spĺňajú prvé dve podmienky, no nevyčistili okolie svojej dráhy, sa nazývajú trpasličie planéty (Pluto, Eris, Ceres, Haumea, Makemake). Napríklad Ceres zdieľa priestor s miliónmi telies pása asteroidov a Pluto s objektmi Kuiperovho pásu.`,
    contentEn: `Under the August 2006 IAU resolution, a Solar System planet must simultaneously satisfy three conditions: it orbits the Sun, possesses enough mass for self-gravity to pull it into a nearly round hydrostatic-equilibrium shape, and has cleared the neighborhood around its orbit.

Bodies satisfying the first two conditions without clearing their orbital zone are dwarf planets, including Pluto, Eris, Ceres, Haumea, and Makemake. Pluto shares the Kuiper Belt with countless icy bodies, whereas Ceres orbits amid the asteroid belt.`,
    uncertaintySk: 'Formálna definícia IAU z roku 2006 sa vzťahuje výlučne na našu Slnečnú sústavu; pri voľne putujúcich „túlavých planétach“ a exoplanétach astronómovia hranicu medzi hmotnou planétou a hnedým trpaslíkom (~13 hmotností Jupitera pre fúziu deutéria) naďalej spresňujú.',
    uncertaintyEn: 'The 2006 IAU wording formally applies only to our Solar System; for exoplanets and rogue planets, the boundary around ~13 Jupiter masses (deuterium burning vs. formation mechanism) remains actively debated.',
    terms: [
      {
        termSk: 'Vyčistenie obežnej dráhy',
        termEn: 'Clearing the Neighborhood',
        defSk: 'Stav, keď planéta predstavuje dominantnú hmotnosť vo svojej orbitálnej zóne a ostatné telesá buď pohltí, vymrští alebo uzamkne do rezonancií.',
        defEn: 'Condition where a planet dominates its orbital zone by accreting, scattering, or capturing neighboring bodies.',
      },
      {
        termSk: 'Trpasličia planéta',
        termEn: 'Dwarf Planet',
        defSk: 'Nebeské teleso obiehajúce Slnko s vlastnou gravitáciou tvarovaným guľatým tvarom, ktoré však nevyčistilo svoje okolie.',
        defEn: 'A round, Sun-orbiting celestial body that has not cleared its orbital neighborhood and is not a moon.',
      },
    ],
    factsSk: [
      'Hmotnosť Zeme tvorí vyše 1,7-miliónkrát väčší podiel na hmote jej orbitálnej zóny než u Pluta v jeho oblasti Kuiperovho pásu.',
      'Medzinárodná astronomická únia oficiálne uznáva päť trpasličích planét (Ceres, Pluto, Haumea, Makemake, Eris), no desiatky ďalších objektov sú kandidátmi.',
    ],
    factsEn: [
      'Earth outweighs all other debris in its orbit by more than a million times, whereas Pluto makes up only a fraction of its orbital zone’s mass.',
      'The IAU officially lists five dwarf planets, while dozens of distant trans-Neptunian worlds await formal classification.',
    ],
    taskSk: 'V Encyklopédii otvorte kategóriu Trpasličie planéty a porovnajte priemer Pluta, Eris a nášho Mesiaca.',
    taskEn: 'Open Dwarf Planets in the Encyclopedia and compare the diameters of Pluto, Eris, and Earth’s Moon.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'trpaslicie-planety',
      label: { sk: 'Otvoriť Trpasličie planéty', en: 'Open Dwarf Planets' },
    },
    summarySk: 'Planétu od trpasličej planéty odlišuje gravitačná dominancia a vyčistenie okolia jej dráhy.',
    summaryEn: 'Orbital dominance and clearing its neighborhood distinguish a full planet from a dwarf planet.',
    nextSk: 'V ďalšej lekcii si presne porovnáme vzťahy medzi hviezdami, planétami a prirodzenými mesiacmi.',
    nextEn: 'Next, we systematically compare stars, planets, and natural moons.',
    quiz: [
      {
        qSk: 'Ktorú z podmienok IAU z roku 2006 nesplnilo Pluto?',
        qEn: 'Which 2006 IAU criterion did Pluto fail to satisfy?',
        correctSk: 'Nevyčistilo okolie svojej obežnej dráhy v Kuiperovom páse',
        correctEn: 'It has not cleared the neighborhood around its orbit in the Kuiper Belt',
        wrongSk: [
          'Neobieha okolo Slnka',
          'Nemá dostatočnú hmotnosť na približne guľový tvar',
          'Je vlastne mesiacom planéty Neptún',
        ],
        wrongEn: [
          'It does not orbit the Sun',
          'It lacks enough gravity to be nearly round',
          'It is physically a moon orbiting Neptune',
        ],
        expSk: 'Pluto obieha Slnko a má guľový tvar, no delí sa o svoju zónu s množstvom telies Kuiperovho pásu.',
        expEn: 'Pluto orbits the Sun and is round, yet shares its orbital belt with numerous Kuiper Belt objects.',
      },
      {
        qSk: 'Ktorá z oficiálne uznaných trpasličích planét sa nachádza v hlavnom páse asteroidov medzi Marsom a Jupiterom?',
        qEn: 'Which officially recognized dwarf planet resides in the main asteroid belt between Mars and Jupiter?',
        correctSk: 'Ceres',
        correctEn: 'Ceres',
        wrongSk: ['Eris', 'Makemake', 'Ganymedes'],
        wrongEn: ['Eris', 'Makemake', 'Ganymede'],
        expSk: 'Ceres je najväčším telesom hlavného pásu asteroidov a jedinou trpasličou planétou vo vnútornej Slnečnej sústave.',
        expEn: 'Ceres is the largest body in the main asteroid belt and the only dwarf planet in the inner Solar System.',
      },
      {
        qSk: 'Prečo nie je Jupiterov mesiac Ganymedes klasifikovaný ako planéta, hoci je väčší ako Merkúr?',
        qEn: 'Why is Jupiter’s moon Ganymede not classified as a planet even though it is larger than Mercury?',
        correctSk: 'Pretože obieha okolo planéty Jupiter, a nie priamo okolo Slnka',
        correctEn: 'Because it orbits the planet Jupiter rather than directly orbiting the Sun',
        wrongSk: [
          'Pretože má nepravidelný tvar zemiaka',
          'Pretože vo svojom jadre generuje jadrovú fúziu',
          'Pretože sa nachádza mimo Slnečnej sústavy',
        ],
        wrongEn: [
          'Because it has an irregular potato-like shape',
          'Because it generates nuclear fusion in its core',
          'Because it orbits outside our Solar System',
        ],
        expSk: 'Veľkosť nestačí: ak je teleso primárne viazané gravitačne k planéte, ide o prirodzený satelit (mesiac).',
        expEn: 'Size alone does not determine planetary status; orbiting a planet makes Ganymede a natural satellite.',
      },
    ],
  }),

  buildRichLesson({
    id: 5,
    courseId: 1,
    titleSk: 'Rozdiel medzi hviezdou, planétou a mesiacom',
    titleEn: 'Difference Between Star, Planet, and Moon',
    introSk: 'Hoci na nočnej oblohe vyzerajú planéty aj jasné hviezdy ako svetlé body, ich fyzika, zdroj svetla a gravitačná hierarchia sú zásadne odlišné.',
    introEn: 'Although planets and bright stars both appear as luminous points in the night sky, their physics, light sources, and orbital hierarchy differ profoundly.',
    objectivesSk: [
      'Odlíšiť vlastné žiarenie hviezd od odrazeného slnečného svetla planét a mesiacov.',
      'Pozorovať zdanlivé rozdiely medzi hviezdou a planétou na oblohe (blikanie vs. pokojný svit).',
      'Pochopiť gravitačnú hierarchiu: hviezda → planéta → mesiac (satelit).',
    ],
    objectivesEn: [
      'Differentiate intrinsic stellar fusion light from reflected sunlight of planets and moons.',
      'Distinguish stars from planets visually (scintillation vs. steady glow).',
      'Understand gravitational hierarchy: star → planet → natural moon.',
    ],
    contentSk: `Základná hierarchia vesmírnych telies v sústavách sa riadi hmotnosťou a obežnou väzbou:
- Hviezdy sú najhmotnejšie telesá sústavy. Teploty a tlaky v ich centrách spúšťajú jadrovú fúziu, takže vyžarujú vlastné svetlo a teplo.
- Planéty obiehajú hviezdy, ich hmotnosť nestačí na fúziu vodíka a v optickom spektre ich vidíme výlučne vďaka odrazenému svetlu materskej hviezdy (charakterizovanému albedom).
- Mesiace (prirodzené satelity) obiehajú planéty alebo trpasličie planéty. Niektoré mesiace (Titan, Europa, Enceladus) sú geologicky mimoriadne aktívne vďaka slapovému ohrevu.

Aj voľným okom vieme planétu na oblohe odlíšiť: vzdialené hviezdy sú takmer bodovými zdrojmi a zemská atmosféra spôsobuje ich rýchle mihotanie (scintiláciu). Bližšie planéty majú zdanlivý kotúčik s väčším uhlovým priemerom, preto svietia výrazne pokojnejším svetlom a menia svoju polohu voči súhvezdiam.`,
    contentEn: `System hierarchy rests on mass and orbital binding: stars sustain core nuclear fusion and emit their own light; planets orbit stars without fusion and shine by reflected sunlight quantified by albedo; moons orbit planets or dwarf planets and may experience tidal heating.

Visually, distant point-like stars twinkle rapidly due to atmospheric turbulence (scintillation), whereas closer planets subtend tiny apparent disks that average out turbulence and shine steadily while drifting across the zodiac.`,
    terms: [
      {
        termSk: 'Scintilácia (mihotanie hviezd)',
        termEn: 'Stellar Scintillation (Twinkling)',
        defSk: 'Rýchle zmeny jasu a polohy bodového svetla hviezdy spôsobené prúdením vzduchu rôznej hustoty v atmosfére.',
        defEn: 'Rapid fluctuations in a star’s apparent brightness caused by turbulent pockets in Earth’s atmosphere.',
      },
      {
        termSk: 'Albedo',
        termEn: 'Albedo',
        defSk: 'Bezrozmerný pomer odrazeného žiarenia k dopadajúcemu žiareniu (0 = úplná absorpcia, 1 = dokonalý odraz).',
        defEn: 'The fraction of incident sunlight a surface reflects, ranging from 0 (perfect absorber) to 1 (perfect reflector).',
      },
    ],
    factsSk: [
      'Náš Mesiac má nízke priemerné albedo (~0,12, podobné tmavému asfaltu), no napriek tomu žiari jasne vďaka blízkosti k Zemi.',
      'Venuša má hustú oblačnú pokrývku s vysokým albedom (~0,76), vďaka čomu je po Slnku a Mesiaci najjasnejším objektom oblohy.',
    ],
    factsEn: [
      'Earth’s Moon has a low average albedo (~0.12, similar to dark asphalt) yet shines brightly because of its proximity.',
      'Venus’s thick sulfuric clouds yield an albedo near 0.76, making it the brightest celestial object after the Sun and Moon.',
    ],
    taskSk: 'V sekcii Obloha dnes – Planéty a Mesiac zistite, ktoré planéty sú dnes večer viditeľné, a porovnajte ich pokojný svit s blikaním blízkych hviezd.',
    taskEn: 'Check Sky Tonight – Planets & Moon to identify visible planets tonight and compare their steady light against twinkling stars.',
    taskTarget: {
      page: 'aktualne-na-oblohe',
      skySection: 'planety-mesiac',
      label: { sk: 'Pozrieť Planéty a Mesiac', en: 'Open Planets & Moon' },
    },
    summarySk: 'Hviezdy tvoria svetlo fúziou, kým planéty a mesiace iba odrážajú svetlo svojich hviezd a odlišujú sa aj hierarchiou dráh.',
    summaryEn: 'Stars generate fusion light whereas planets and moons reflect starlight and occupy lower tiers of orbital hierarchy.',
    nextSk: 'V lekcii 6 vystúpime na úroveň miliárd hviezd – k obrovským systémom zvaným galaxie.',
    nextEn: 'Next, in Lesson 6, we scale up to systems of billions of stars: galaxies.',
    quiz: [
      {
        qSk: 'Prečo planéty na nočnej oblohe zvyčajne nemihocú tak výrazne ako hviezdy?',
        qEn: 'Why do planets usually appear steadier and twinkle far less than stars?',
        correctSk: 'Majú malý, ale konečný zdanlivý kotúčik, ktorého svetlo priemeruje drobné turbulencie vzduchu',
        correctEn: 'They subtend a small finite apparent disk that averages out small-scale atmospheric turbulence',
        wrongSk: [
          'Svetlo planét prechádza mimo zemskej atmosféry',
          'Planéty vyžarujú iba rádiové vlny',
          'Hviezdy sa v skutočnosti každú sekundu rozsvecujú a zhasínajú',
        ],
        wrongEn: [
          'Planetary light bypasses Earth’s atmosphere',
          'Planets emit exclusively radio wavelengths',
          'Stars genuinely flash on and off every second',
        ],
        expSk: 'Hviezdy sú natoľko ďaleko, že sa javia ako jediný bod lúča ľahko rozhádzaného atmosférou, zatiaľ čo kotúčik planéty turbulencie vyhladzuje.',
        expEn: 'Stars behave as point sources easily disturbed by seeing cells, whereas finite planetary disks smooth fluctuations.',
      },
      {
        qSk: 'Čo vyjadruje Bondovo alebo geometrické albedo okolo hodnoty 0,12 pri našom Mesiaci?',
        qEn: 'What does the Moon’s low albedo of roughly 0.12 tell us about its surface?',
        correctSk: 'Mesačný regolit odráža len okolo 12 % dopadajúceho slnečného svetla a zvyšok pohlcuje',
        correctEn: 'Lunar regolith reflects only about 12% of incident sunlight and absorbs the rest',
        wrongSk: [
          'Mesiac generuje 12 % svojho svetla jadrovou fúziou',
          'Mesiac sa nachádza 0,12 svetelného roka od Zeme',
          'Atmosféra Mesiaca je tvorená z 12 % kyslíkom',
        ],
        wrongEn: [
          'The Moon generates 12% of its brightness via fusion',
          'The Moon sits 0.12 light-years away from Earth',
          'The Moon’s atmosphere consists of 12% oxygen',
        ],
        expSk: 'Tmavé bazaltové horniny na Mesiaci pohlcujú takmer 88 % slnečného žiarenia.',
        expEn: 'Dark basaltic lunar regolith absorbs nearly 88% of incoming solar photons.',
      },
      {
        qSk: 'Ktoré tvrdenie presne opisuje zdroj energie v planétach verzus hviezdach?',
        qEn: 'Which statement accurately contrasts energy emission in planets versus stars?',
        correctSk: 'Hviezdy vyžarujú vlastné optické svetlo z jadrovej fúzie; planéty vo viditeľnom svetle žiaria odrazom od hviezdy',
        correctEn: 'Stars emit visible light from nuclear fusion; planets shine visibly by reflecting stellar light',
        wrongSk: [
          'Obidva typy telies spaľujú uhľovodíky s atmosférickým kyslíkom',
          'Planéty vyrábajú viac viditeľného svetla ako ich materská hviezda',
          'Mesiace majú v jadre silnejšiu fúziu vodíka ako planéty',
        ],
        wrongEn: [
          'Both burn hydrocarbons with oxygen gas',
          'Planets produce more visible light than their parent stars',
          'Moons host stronger hydrogen fusion than stars',
        ],
        expSk: 'Hoci obrie planéty vyžarujú zbytkové infračervené teplo zo sťahovania, optické svetlo na oblohe pochádza z odrazu slnečných lúčov.',
        expEn: 'While giant planets radiate residual infrared heat, their visible light in our sky is reflected sunlight.',
      },
    ],
  }),

  buildRichLesson({
    id: 6,
    courseId: 1,
    titleSk: 'Čo sú galaxie?',
    titleEn: 'What are Galaxies?',
    introSk: 'Galaxie sú gigantické gravitačne viazané ostrovy hviezd, hviezdnych pozostatkov, medzihviezdneho plynu, prachu a temnej hmoty.',
    introEn: 'Galaxies are massive gravitationally bound ecosystems of stars, stellar remnants, interstellar gas, dust, and dark matter.',
    objectivesSk: [
      'Rozlíšiť zložky galaxie vrátane medzihviezdneho prostredia a temnej hmoty.',
      'Popísať základnú štruktúru našej Mliečnej cesty.',
      'Pochopiť úlohu supermasívnych čiernych dier v centrách veľkých galaxií.',
    ],
    objectivesEn: [
      'Identify galactic components including interstellar gas, dust, and dark matter halos.',
      'Describe the barred spiral architecture of the Milky Way.',
      'Understand the presence of supermassive black holes at galactic cores.',
    ],
    contentSk: `Jednotlivé hviezdy nevznikajú izolovane v prázdnom priestore – zhromažďujú sa v galaxiách obsahujúcich od niekoľkých miliónov (trpasličie galaxie) po viac ako bilión hviezd (obrie eliptické galaxie). Dôležitou zložkou je aj chladný plyn a kozmický prach, z ktorých sa rodia nové generácie hviezd, a neviditeľné halo temnej hmoty zabezpečujúce gravitačnú stabilitu rotujúceho disku.

Naša domovská galaxia – Mliečna cesta – je špirálová galaxia s priečkou (typ SBbc) s priemerom hviezdneho disku približne 100 000 až 120 000 svetelných rokov. Slnko leží blízko vnútorného okraja Ramena Orióna vo vzdialenosti zhruba 26 000 svetelných rokov od galaktického centra, kde sídli supermasívna čierna diera Sagittarius A* (~4,3 milióna hmotností Slnka).`,
    contentEn: `Stars are not scattered randomly; they assemble inside galaxies containing millions to over a trillion stars, alongside star-forming gas, cosmic dust, and dark matter halos that keep rotating disks bound.

Our Milky Way is a barred spiral galaxy spanning ~100,000–120,000 light-years across its stellar disk. The Solar System orbits near the Orion Spur roughly 26,000 light-years from the center, which hosts the ~4.3-million-solar-mass black hole Sagittarius A*.`,
    terms: [
      {
        termSk: 'Mliečna cesta',
        termEn: 'Milky Way',
        defSk: 'Naša domovská špirálová galaxia s priečkou obsahujúca odhadom 100 až 400 miliárd hviezd.',
        defEn: 'Our home barred spiral galaxy housing an estimated 100 to 400 billion stars.',
      },
      {
        termSk: 'Medzihviezdne prostredie (ISM)',
        termEn: 'Interstellar Medium (ISM)',
        defSk: 'Riedky plyn a mikroskopický prach vypĺňajúci priestor medzi hviezdami, surovina pre tvorbu nových hviezd.',
        defEn: 'Diffuse gas and microscopic dust grains filling the space between stars, serving as stellar nursery fuel.',
      },
    ],
    factsSk: [
      'Slnku trvá jeden celý obeh okolo centra Mliečnej cesty približne 225 až 250 miliónov rokov – tento interval nazývame galaktický rok.',
      'Najbližšia veľká špirálová galaxia Andromeda (M31) je vzdialená ~2,54 milióna svetelných rokov a vidno ju na tmavej oblohe voľným okom.',
    ],
    factsEn: [
      'The Sun takes ~225–250 million years to complete one orbit around the Milky Way center—one galactic year.',
      'Our nearest large spiral neighbor, Andromeda (M31), sits ~2.54 million light-years away and is visible to the naked eye under dark skies.',
    ],
    taskSk: 'Prepnite do sekcie Obloha dnes – Galaxie a hmloviny a zistite, kedy sú zo Slovenska najlepšie podmienky na pozorovanie Mliečnej cesty a galaxie M31.',
    taskEn: 'Open Sky Tonight – Galaxies & Nebulae to inspect visibility windows for the Milky Way core and Andromeda (M31).',
    taskTarget: {
      page: 'aktualne-na-oblohe',
      skySection: 'galaxie-hmloviny',
      label: { sk: 'Pozrieť Galaxie a hmloviny', en: 'Open Galaxies & Nebulae' },
    },
    summarySk: 'Galaxie sú komplexné gravitačné systémy hviezd, plynu, prachu a temnej hmoty.',
    summaryEn: 'Galaxies are complex gravitational systems combining stars, interstellar matter, and dark matter.',
    nextSk: 'V lekcii 7 a 8 sa naučíme, ako dokážeme takéto obrovské vzdialenosti v kozme vôbec zmerať.',
    nextEn: 'In Lessons 7 and 8, we learn how astronomers actually measure these staggering cosmic distances.',
    quiz: [
      {
        qSk: 'Aký morfologický typ galaxie predstavuje naša Mliečna cesta?',
        qEn: 'Which morphological galaxy type best describes our Milky Way?',
        correctSk: 'Špirálová galaxia s priečkou',
        correctEn: 'Barred spiral galaxy',
        wrongSk: [
          'Klasická guľová eliptická galaxia bez rotácie',
          'Malá nepravidelná satelitná galaxia bez disku',
          'Prstencová galaxia bez centrálneho jadra',
        ],
        wrongEn: [
          'Spherical elliptical galaxy without disk rotation',
          'Tiny irregular dwarf galaxy without structure',
          'Pure ring galaxy without a central bulge',
        ],
        expSk: 'Infračervené a rádiové mapovanie odhalilo výraznú centrálnu priečku, z ktorej vystupujú špirálové ramená.',
        expEn: 'Infrared and radio surveys reveal a prominent stellar bar feeding multiple spiral arms.',
      },
      {
        qSk: 'Približne ako ďaleko od centra Mliečnej cesty sa nachádza naša Slnečná sústava?',
        qEn: 'Roughly how far is our Solar System located from the center of the Milky Way?',
        correctSk: 'Okolo 26 000 svetelných rokov',
        correctEn: 'Around 26,000 light-years',
        wrongSk: [
          'Priamo v jadre vo vzdialenosti 10 svetelných rokov',
          'Na samotnom vonkajšom okraji vo vzdialenosti 10 miliónov ly',
          'Presne 150 miliónov kilometrov (1 AU)',
        ],
        wrongEn: [
          'Inside the core just 10 light-years out',
          'Far outside the disk at 10 million light-years',
          'Exactly 150 million km (1 AU)',
        ],
        expSk: 'Nachádzame sa približne v polovici polomeru hviezdneho disku, čo nás chráni pred extrémnou radiáciou jadra.',
        expEn: 'We reside roughly halfway out in the galactic disk, safely away from intense core radiation.',
      },
      {
        qSk: 'Akú úlohu zohráva medzihviezdny plyn a prach v živote galaxie?',
        qEn: 'What role does interstellar gas and dust play inside a galaxy?',
        correctSk: 'Poskytuje surovinu na gravitačný kolaps a vznik nových generácií hviezd a planét',
        correctEn: 'Provides the raw reservoir that collapses to form new generations of stars and planets',
        wrongSk: [
          'Zastavuje rozpínanie celého vesmíru',
          'Premieňa biele trpaslíky späť na obrie planéty',
          'Zabraňuje akémukoľvek pohybu hviezd v disku',
        ],
        wrongEn: [
          'Halts cosmic expansion across the entire universe',
          'Converts white dwarfs directly into gas giant planets',
          'Prevents stars from orbiting around the galactic center',
        ],
        expSk: 'Husté molekulárne oblaky medzihviezdneho plynu sú rodiskami nových hviezdnych sústav.',
        expEn: 'Cold, dense molecular clouds of interstellar gas collapse to birth new stars and planetary disks.',
      },
    ],
  }),

  buildRichLesson({
    id: 7,
    courseId: 1,
    titleSk: 'Ako meriame vzdialenosti vo vesmíre?',
    titleEn: 'How Do We Measure Cosmic Distances?',
    introSk: 'Keďže ku hviezdam nedokážeme natiahnuť meracie pásmo, astronómovia zostrojili kozmický rebrík vzdialeností, kde každý vyšší stupeň kalibruje ten predchádzajúci.',
    introEn: 'Because we cannot stretch tape measures to stars, astronomers built the cosmic distance ladder, calibrating each rung with the preceding one.',
    objectivesSk: [
      'Pochopiť geometrický princíp trigonometrickej paralaxy.',
      'Vysvetliť funkciu štandardných sviečok (cefeidy a supernovy typu Ia).',
      'Poznať význam misie ESA Gaia pre presnú mapu Mliečnej cesty.',
    ],
    objectivesEn: [
      'Understand the geometric principle of trigonometric parallax.',
      'Explain how standard candles (Cepheids and Type Ia supernovae) probe deeper distances.',
      'Recognize how ESA’s Gaia mission refined our Milky Way map.',
    ],
    contentSk: `Meranie hlbín vesmíru funguje ako štafeta nadväzujúcich metód:
1. Radarové merania v Slnečnej sústave presne určujú vzdialenosti planét a hodnotu astronomickej jednotky.
2. Trigonometrická paralaxa využíva obeh Zeme okolo Slnka ako základňu trojuholníka: blízka hviezda sa počas pol roka na pozadí veľmi vzdialených galaxií zdanlivo mierne posunie. Ide o priamu geometrickú metódu bez predpokladov o fyzike hviezdy.
3. Štandardné sviečky pre medzigalaktické diaľky: premenné hviezdy cefeidy (pri ktorých perióda pulzovania prezrádza ich skutočný žiarivý výkon) a supernovy typu Ia umožňujú zo zdanlivej jasnosti vypočítať vzdialenosť až na miliardy svetelných rokov.`,
    contentEn: `Measuring the cosmos works like a multi-rung relay:
1. Radar ranging nails down distances within our Solar System.
2. Trigonometric parallax uses Earth’s orbit diameter as a baseline: nearby stars shift slightly against background galaxies over six months, yielding pure geometry.
3. Standard candles extend across galaxies: Cepheid variables follow a strict period–luminosity relation discovered by Henrietta Swan Leavitt, while Type Ia supernovae peak at consistent intrinsic brightnesses billions of light-years away.`,
    terms: [
      {
        termSk: 'Trigonometrická paralaxa',
        termEn: 'Trigonometric Parallax',
        defSk: 'Uhol zodpovedajúci zdanlivému posunu blízkej hviezdy pri pohybe Zeme okolo Slnka na základni 1 AU.',
        defEn: 'The half-angle of a nearby star’s apparent annual shift across the background due to Earth’s 1 AU orbital baseline.',
      },
      {
        termSk: 'Štandardná sviečka',
        termEn: 'Standard Candle',
        defSk: 'Astronomický objekt so známou skutočnou svietivosťou, z ktorej porovnaním so zdanlivou jasnosťou určíme vzdialenosť.',
        defEn: 'An astronomical source of known intrinsic luminosity allowing distance calculation from observed apparent brightness.',
      },
    ],
    factsSk: [
      'Henrietta Swan Leavittová v roku 1912 objavila vzťah medzi periódou a svietivosťou cefeíd, čo umožnilo dokázať existenciu galaxií mimo Mliečnej cesty.',
      'Európsky satelit Gaia zmeral paralaxu takmer 2 miliárd hviezd s presnosťou na mikrooblúkové sekundy.',
    ],
    factsEn: [
      'In 1912, Henrietta Swan Leavitt discovered the Cepheid period–luminosity law, unlocking intergalactic distances.',
      'ESA’s Gaia spacecraft measured microarcsecond parallaxes for nearly 2 billion Milky Way stars.',
    ],
    taskSk: 'Vykonajte experiment s paralaxou: natiahnite ruku s palcom pred seba, striedavo zatvárajte ľavé a pravé oko a sledujte jeho zdanlivý posun oproti vzdialenému horizontu.',
    taskEn: 'Perform the thumb parallax experiment: hold a thumb at arm’s length, alternate closing each eye, and watch it shift against distant landmarks.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaHubMode: 'atlas',
      label: { sk: 'Otvoriť Astronomický atlas', en: 'Open Astronomical Atlas' },
    },
    summarySk: 'Kombinácia paralaxy, cefeíd a supernov typu Ia tvorí spoľahlivý rebrík kozmických vzdialeností.',
    summaryEn: 'Combining parallax, Cepheid variables, and Type Ia supernovae forms our cosmic distance ladder.',
    nextSk: 'V lekcii 8 si zavedieme presné jednotky, ktorými tieto výsledky zapisujeme: AU, svetelný rok a parsek.',
    nextEn: 'In Lesson 8, we examine the exact units astronomers use for these distances: AU, light-year, and parsec.',
    quiz: [
      {
        qSk: 'Ktorá metóda určuje vzdialenosti blízkych hviezd čisto geometricky na základe zmeny uhla pohľadu zo Zeme?',
        qEn: 'Which method determines nearby stellar distances purely geometrically from Earth’s orbital perspective?',
        correctSk: 'Trigonometrická paralaxa',
        correctEn: 'Trigonometric parallax',
        wrongSk: [
          'Meranie povrchovej teploty spektrálnou triedou',
          'Analýza slnečného vetra v atmosfére',
          'Kosmologický červený posun kvazarov',
        ],
        wrongEn: [
          'Surface temperature spectral typing',
          'Solar wind sampling in the upper atmosphere',
          'Quasar cosmological redshift',
        ],
        expSk: 'Paralaxa využíva známu základňu dráhy Zeme (1 AU) a uhol posunu hviezdy po 6 mesiacoch – bez fyzikálnych dohadov.',
        expEn: 'Parallax relies directly on trigonometry using the 1 AU baseline of Earth’s orbit.',
      },
      {
        qSk: 'Prečo sú premenné hviezdy cefeidy kľúčovou „štandardnou sviečkou“?',
        qEn: 'Why do Cepheid variable stars serve as crucial standard candles?',
        correctSk: 'Perióda ich pulzovania jednoznačne určuje ich skutočný žiarivý výkon (svietivosť)',
        correctEn: 'Their pulsation period directly reveals their true intrinsic luminosity',
        wrongSk: [
          'Vždy explodujú v rovnakej vzdialenosti od Zeme',
          'Všetky cefeidy majú presne rovnakú povrchovú teplotu 5 772 K',
          'Nachádzajú sa iba v Slnečnej sústave',
        ],
        wrongEn: [
          'They always explode at a fixed distance from Earth',
          'All Cepheids share the exact temperature of 5,772 K',
          'They only exist inside our Solar System',
        ],
        expSk: 'Keď poznáme skutočnú svietivosť z periódy a zmeriame zdanlivý jas ďalekohľadom, ľahko vypočítame vzdialenosť.',
        expEn: 'Knowing intrinsic luminosity from period and measuring apparent brightness gives distance via the inverse-square law.',
      },
      {
        qSk: 'Čím prispela európska vesmírna sonda Gaia k mapovaniu našej galaxie?',
        qEn: 'How did the European Gaia mission advance mapping of our Milky Way?',
        correctSk: 'Zmerala presné paralaxy, vzdialenosti a pohyby takmer 2 miliárd hviezd',
        correctEn: 'Measured high-precision parallaxes, distances, and motions of nearly 2 billion stars',
        wrongSk: [
          'Pristála na povrchu planéty Pluto a odobrala vzorky ľadu',
          'Zaznamenala prvé röntgenové záblesky z vnútra Zeme',
          'Zostrojila nový rebrík jednotiek teploty',
        ],
        wrongEn: [
          'Landed on Pluto to drill subsurface ice cores',
          'Recorded Earth’s internal X-ray emissions',
          'Replaced the Kelvin temperature scale',
        ],
        expSk: 'Gaia vytvorila doteraz najpresnejšiu trojrozmernú mapu nášho hviezdneho okolia.',
        expEn: 'Gaia produced the sharpest three-dimensional astrometric map of the Milky Way ever made.',
      },
    ],
  }),

  buildRichLesson({
    id: 8,
    courseId: 1,
    titleSk: 'Astronomické jednotky, svetelné roky a parseky',
    titleEn: 'Astronomical Units, Light-Years, and Parsecs',
    introSk: 'Bežné kilometre sú v kozme neprehľadné, preto astronómovia používajú tri základné škály jednotiek podľa typu vzdialenosti.',
    introEn: 'Kilometers become unwieldy beyond Earth, so astronomy uses three primary distance scales tailored to planetary, stellar, and cosmic domains.',
    objectivesSk: [
      'Presne definovať astronomickú jednotku (AU), svetelný rok (ly) a parsek (pc).',
      'Vypočítať čas letu svetla na vzdialenosť 1 AU.',
      'Prepočítať parseky a kiloparseky na svetelné roky.',
    ],
    objectivesEn: [
      'Define the Astronomical Unit (AU), light-year (ly), and parsec (pc).',
      'Calculate light travel time across 1 AU.',
      'Convert parsecs and kiloparsecs into light-years.',
    ],
    contentSk: `Každá oblasť astronómie má prirodzenú mierku vzdialenosti:
- Astronomická jednotka (1 AU) je od roku 2012 definovaná presnou hodnotou 149 597 870 700 metrov (~149,6 milióna km), čo zodpovedá strednej vzdialenosti Zeme od Slnka. Používa sa v Slnečnej sústave a pri opisoch blízkosti exoplanét k ich hviezdam.
- Svetelný rok (1 ly) je vzdialenosť, ktorú svetlo vo vákuu prekoná za jeden juliánsky rok (365,25 dňa) – teda približne 9,461 × 10¹² km (9,46 bilióna km). Pozor: ide o jednotku dĺžky, nie času!
- Parsek (1 pc) je profesionálna štandardná jednotka v astrofyzike. Označuje vzdialenosť, z ktorej má základňa 1 AU paralaxu presne jednej uhlovej sekundy (1″). Platí 1 pc ≈ 3,26156 svetelného roka (3,086 × 10¹³ km).`,
    contentEn: `Astronomers tailor units to scale:
- One Astronomical Unit (1 AU) is defined exactly as 149,597,870,700 meters (~149.6 million km), roughly the mean Earth–Sun separation.
- One light-year (1 ly) is the distance light travels in vacuum during one Julian year (365.25 days), about 9.461 × 10¹² km—a unit of distance, not time.
- One parsec (1 pc) is the distance at which 1 AU subtends a parallax angle of one arcsecond, equal to ~3.26156 light-years.`,
    terms: [
      {
        termSk: 'Astronomická jednotka (AU)',
        termEn: 'Astronomical Unit (AU)',
        defSk: 'Presne 149 597 870,7 km; základná jednotka merania vzdialeností v rámci planetárnych sústav.',
        defEn: 'Exactly 149,597,870.7 km; the primary distance scale inside planetary systems.',
      },
      {
        termSk: 'Parsek (pc)',
        termEn: 'Parsec (pc)',
        defSk: 'Vzdialenosť, pri ktorej má základňa 1 AU paralaxu 1 uhlovej sekundy (~3,26 svetelného roka).',
        defEn: 'Distance where 1 AU subtends 1 arcsecond of parallax, equal to roughly 3.26 light-years.',
      },
    ],
    factsSk: [
      'Svetlo zo Slnka prekoná vzdialenosť 1 AU na Zem za približne 8 minút a 19 sekúnd.',
      'Najbližšia hviezda k Slnku, červený trpaslík Proxima Centauri, leží vo vzdialenosti 4,246 ly, čo je približne 1,302 parseka.',
    ],
    factsEn: [
      'Sunlight traverses 1 AU from the Sun to Earth in approximately 8 minutes and 19 seconds.',
      'The nearest star beyond the Sun, Proxima Centauri, sits 4.246 light-years (1.302 parsecs) away.',
    ],
    taskSk: 'Vypočítajte, koľko sekúnd a minút letí svetlo k Marsu v opozícii (vzdialenosť od Zeme ~0,52 AU, teda ~78 miliónov km).',
    taskEn: 'Calculate how many minutes light takes to reach Mars near opposition (~0.52 AU or ~78 million km from Earth).',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaHubMode: 'science',
      label: { sk: 'Pozrieť Vedecké údaje', en: 'Open Scientific Data' },
    },
    summarySk: 'AU sa používa pre planéty, kým svetelné roky a parseky opisujú medzihviezdne a medzigalaktické škály.',
    summaryEn: 'AU measures planetary systems, whereas light-years and parsecs quantify interstellar and cosmic scales.',
    nextSk: 'V lekcii 9 zistíme, ktoré vlnové dĺžky svetla zo vzdialených telies vôbec dokážu prejsť našou atmosférou.',
    nextEn: 'Next, in Lesson 9, we examine which wavelengths of cosmic light actually reach Earth’s surface.',
    quiz: [
      {
        qSk: 'Akou fyzikálnou veličinou je jeden svetelný rok (ly)?',
        qEn: 'Which physical quantity does one light-year (ly) measure?',
        correctSk: 'Dĺžku (vzdialenosť, ktorú prejde svetlo vo vákuu za jeden juliánsky rok)',
        correctEn: 'Distance (how far light travels in vacuum over one Julian year)',
        wrongSk: [
          'Časový interval obehu Zeme okolo Mliečnej cesty',
          'Svietivosť Slnka počas jedného leta',
          'Hmotnosť medzihviezdneho oblaku plynu',
        ],
        wrongEn: [
          'Duration of Earth’s orbit around the Milky Way',
          'Total summer luminosity of the Sun',
          'Mass of an interstellar gas cloud',
        ],
        expSk: 'Napriek slovu „rok“ v názve ide výhradne o dĺžkovú jednotku rovnú ~9,46 bilióna km.',
        expEn: 'Despite the word “year,” a light-year strictly measures distance (~9.46 trillion km).',
      },
      {
        qSk: 'Koľko svetelných rokov približne zodpovedá jednému parseku (1 pc)?',
        qEn: 'Roughly how many light-years correspond to one parsec (1 pc)?',
        correctSk: 'Približne 3,26 svetelného roka',
        correctEn: 'Approximately 3.26 light-years',
        wrongSk: [
          'Presne 100 svetelných rokov',
          'Približne 0,15 svetelného roka',
          'Presne 1 astronomická jednotka',
        ],
        wrongEn: [
          'Exactly 100 light-years',
          'Roughly 0.15 light-years',
          'Exactly 1 astronomical unit',
        ],
        expSk: 'Geometricky z uhla jednej oblúkovej sekundy vyplýva 1 pc = 1 AU / tan(1″) ≈ 3,26156 ly.',
        expEn: 'From one arcsecond of parallax, geometry yields 1 pc = 1 AU / tan(1″) ≈ 3.26156 ly.',
      },
      {
        qSk: 'Približne ako dlho trvá svetlu prekonať vzdialenosť 1 AU zo Slnka na Zem?',
        qEn: 'Approximately how long does sunlight take to travel 1 AU to Earth?',
        correctSk: 'Okolo 8 minút a 19 sekúnd',
        correctEn: 'About 8 minutes and 19 seconds',
        wrongSk: [
          'Okolo 1,3 sekundy',
          'Takmer 4,2 roka',
          'Svetlo sa zo Slnka na Zem dostane okamžite bez oneskorenia',
        ],
        wrongEn: [
          'About 1.3 seconds',
          'Nearly 4.2 years',
          'Sunlight arrives instantaneously with zero delay',
        ],
        expSk: 'Delením 149 597 871 km rýchlosťou 299 792 km/s dostaneme ~499 sekúnd, čiže 8 minút 19 sekúnd.',
        expEn: 'Dividing 149,597,871 km by 299,792 km/s yields ~499 seconds, or 8 min 19 sec.',
      },
    ],
  }),

  buildRichLesson({
    id: 9,
    courseId: 1,
    titleSk: 'Prečo vidíme na oblohe rôzne objekty?',
    titleEn: 'Why Do We See Different Objects in the Sky?',
    introSk: 'Pozorovanie zo Zeme limituje priepustnosť našej atmosféry, citlivosť ľudského oka a vzdialenosť či zdanlivá veľkosť kozmických objektov.',
    introEn: 'What we see from Earth depends on atmospheric transmission windows, human eye sensitivity, and apparent brightness.',
    objectivesSk: [
      'Poznať optické a rádiové okno zemskej atmosféry.',
      'Pochopiť, prečo röntgenové, gama a veľkú časť infračerveného spektra skúmame z vesmíru.',
      'Vysvetliť stupnicu zdanlivej magnitúdy a limit voľného oka.',
    ],
    objectivesEn: [
      'Identify the optical and radio transparency windows of Earth’s atmosphere.',
      'Explain why X-ray, gamma-ray, and most infrared bands require space observatories.',
      'Understand the apparent magnitude scale and naked-eye limit.',
    ],
    contentSk: `Zemská atmosféra je pre život požehnaním, no pre pozemné observatóriá funguje ako selektívny filter. Prepúšťa najmä dve široké okná: optické okno (približne 300–1 100 nm, teda viditeľné svetlo a blízke IR/UV) a rádiové okno (milimetrové až metrové vlny). Vysokoenergetické gama a röntgenové lúče pohlcujú vrchné vrstvy plynu, UV žiarenie zachytáva ozón a tepelné infračervené lúče blokuje vodná para a CO₂ – preto teleskopy ako Hubble, Chandra či James Webb lietajú vo vesmíre.

Jasnosť objektov na oblohe vyjadrujeme zdanlivou magnitúdou (m), kde platí obrátená logaritmická škála: menšie číslo znamená jasnejší objekt. Slnko má magnitúdu -26,7, spln Mesiaca -12,7, Sírius -1,46 a najslabšie hviezdy viditeľné voľným okom na výnimočne tmavej oblohe dosahujú približne +6,5 mag.`,
    contentEn: `Earth’s atmosphere acts as a selective screen, transmitting mainly an optical window (~300–1,100 nm) and a broad radio window. Upper atmospheric gases, ozone, water vapor, and CO₂ block gamma rays, X-rays, most UV, and wide stretches of infrared—requiring orbital observatories like Hubble, Chandra, and JWST.

Apparent brightness is measured on the inverse logarithmic apparent magnitude scale: lower numbers are brighter. The Sun sits at -26.7, the full Moon at -12.7, Sirius at -1.46, and the faintest stars visible to dark-adapted eyes reach roughly +6.5 mag.`,
    terms: [
      {
        termSk: 'Optické a rádiové okno',
        termEn: 'Optical and Radio Windows',
        defSk: 'Dva rozsahy elektromagnetického spektra, ktoré dokážu prejsť zemskou atmosférou až na povrch bez úplného pohltenia.',
        defEn: 'Two spectral regions where electromagnetic waves penetrate Earth’s atmosphere down to ground telescopes.',
      },
      {
        termSk: 'Zdanlivá magnitúda (m)',
        termEn: 'Apparent Magnitude (m)',
        defSk: 'Logaritmická stupnica jasu objektu na oblohe; rozdiel 5 magnitúd zodpovedá presne 100-násobnému pomeru jasnosti.',
        defEn: 'Logarithmic brightness scale where a 5-magnitude step equals an exact factor of 100 in flux.',
      },
    ],
    factsSk: [
      'Každý pokles o 1 magnitúdu znamená, že hviezda je približne 2,512-krát jasnejšia.',
      'Vysokohorské observatóriá v Čile (napr. ALMA v púšti Atacama) sa stavajú nad 5 000 m n. m., aby minimalizovali vodnú paru blokujúcu submilimetrové vlny.',
    ],
    factsEn: [
      'Each 1-magnitude decrease makes a star approximately 2.512 times brighter.',
      'High-altitude facilities such as ALMA in Chile sit above 5,000 meters to rise above infrared-absorbing water vapor.',
    ],
    taskSk: 'V sekcii Svetelné znečistenie porovnajte hraničnú magnitúdu viditeľnú voľným okom v centre mesta oproti vidieckej oblohe v Arnutovciach.',
    taskEn: 'Check Light Pollution under Observing to compare naked-eye limiting magnitude in cities vs. rural skies like Arnutovce.',
    taskTarget: {
      page: 'pozorovanie-astrofotografia',
      observingSection: 'svetelne-znecistenie',
      label: { sk: 'Pozrieť Svetelné znečistenie', en: 'Open Light Pollution' },
    },
    summarySk: 'To, čo na oblohe vidíme, formuje priepustnosť atmosféry aj logaritmická citlivosť nášho zraku.',
    summaryEn: 'What we detect from the ground depends on atmospheric transparency windows and human visual sensitivity.',
    nextSk: 'V poslednej lekcii úvodného kurzu sa pozrieme na konečnú rýchlosť svetla – prečo je pohľad do vesmíru vždy pohľadom do minulosti.',
    nextEn: 'In the final lesson of Course 1, we study why finite light speed turns deep-space viewing into time travel.',
    quiz: [
      {
        qSk: 'Ktoré dve pásma spektra dokážeme efektívne pozorovať priamo z povrchu Zeme bez družíc?',
        qEn: 'Which two spectral bands penetrate to ground-based telescopes most effectively?',
        correctSk: 'Optické okno (viditeľné svetlo) a rádiové okno',
        correctEn: 'The optical window (visible light) and the radio window',
        wrongSk: [
          'Tvrdé gama lúče a röntgenové žiarenie',
          'Vzdialené ultrafialové a röntgenové žiarenie',
          'Výlučne neutrínové žiarenie bez optiky',
        ],
        wrongEn: [
          'Hard gamma rays and X-rays',
          'Extreme ultraviolet and X-rays',
          'Exclusively cosmic gamma rays',
        ],
        expSk: 'Zemská atmosféra je takmer priehľadná pre optické svetlo a rádiové vlny, kým ionizujúce a väčšinu IR vĺn pohlcuje.',
        expEn: 'Atmosphere is transparent mainly in optical and radio wavelengths while absorbing high-energy radiation.',
      },
      {
        qSk: 'Ktorá z uvedených hviezd má na stupnici zdanlivej magnitúdy najväčšiu zdanlivú jasnosť?',
        qEn: 'Which apparent magnitude value represents the brightest star on the sky?',
        correctSk: 'Sírius (-1,46 mag)',
        correctEn: 'Sirius (-1.46 mag)',
        wrongSk: ['Vega (+0,03 mag)', 'Polárka (+1,98 mag)', 'Hranica voľného oka (+6,5 mag)'],
        wrongEn: ['Vega (+0.03 mag)', 'Polaris (+1.98 mag)', 'Naked-eye limit (+6.5 mag)'],
        expSk: 'Na magnitúdovej škále znamenajú menšie a záporné čísla vyššiu jasnosť.',
        expEn: 'Lower and negative numbers on the magnitude scale correspond to brighter objects.',
      },
      {
        qSk: 'Prečo astronómovia umiestňujú infračervené a submilimetrové teleskopy do vesmíru alebo do vysokohorských púští?',
        qEn: 'Why are infrared and submillimeter observatories placed in space or high mountain deserts?',
        correctSk: 'Vodná para v nižších vrstvách atmosféry toto žiarenie silne pohlcuje',
        correctEn: 'Water vapor in the lower atmosphere strongly absorbs those wavelengths',
        wrongSk: [
          'Infračervené fotóny sa v teplejších oblastiach odpudzujú od Zeme',
          'V nížinách je zemská gravitácia príliš slabá na udržanie montáže',
          'Vo výškach neexistuje elektromagnetické spektrum',
        ],
        wrongEn: [
          'Infrared photons are repelled by warm lowland air',
          'Lowland gravity is insufficient to stabilize mounts',
          'Electromagnetic spectra disappear near sea level',
        ],
        expSk: 'Vodná para a CO₂ blokujú veľkú časť IR spektra; nadmorská výška alebo orbita tento závoj odstraňuje.',
        expEn: 'Atmospheric H₂O and CO₂ block infrared bands, so dry peaks and space orbits dramatically boost sensitivity.',
      },
    ],
  }),

  buildRichLesson({
    id: 10,
    courseId: 1,
    titleSk: 'Ako funguje svetlo vo vesmíre?',
    titleEn: 'How Light Works in Space',
    introSk: 'Elektromagnetické žiarenie sa vo vákuu šíri konečnou rýchlosťou c = 299 792 458 m/s a nesie informáciu o zložení, teplote aj pohybe objektu.',
    introEn: 'Electromagnetic radiation travels through vacuum at exact speed c = 299,792,458 m/s while encoding composition, temperature, and velocity.',
    objectivesSk: [
      'Pochopiť duálnu povahu svetla (vlna a fotón) a elektromagnetické spektrum.',
      'Vysvetliť dôsledok konečnej rýchlosti svetla: pohľad do diaľky je pohľadom do minulosti.',
      'Rozpoznať základy spektroskopie a Dopplerovho javu.',
    ],
    objectivesEn: [
      'Understand electromagnetic waves, photons, and the full spectrum.',
      'Explain why looking at distant objects means observing their past.',
      'Identify the basics of astronomical spectroscopy and the Doppler shift.',
    ],
    contentSk: `Svetlo je príčné elektromagnetické vlnenie tvorené kmitajúcim elektrickým a magnetickým poľom, ktoré sa na mikroúrovni prejavuje ako prúd častíc – fotónov. Krátke vlnové dĺžky (gama, röntgen, UV) nesú na jeden fotón oveľa viac energie ako dlhé rádiové či mikrovlnné fotóny.

Pretože rýchlosť svetla vo vákuu c je presne 299 792 458 m/s, žiadna informácia nemôže prejsť priestorom okamžite. Galaxiu Andromeda (M31) dnes na fotografiách vidíme tak, ako vyzerala pred 2,54 milióna rokov. Navyše keď toto svetlo prechádza cez teleskop na spektrograf, čiarové absorpčné a emisné spektrá prezrádzajú presné chemické prvky v atmosfére hviezdy a ich posun k červenej či modrej ukazuje rýchlosť pohybu objektu smerom k nám alebo od nás.`,
    contentEn: `Light is electromagnetic radiation characterized by wavelength, frequency, and quantized energy packets called photons. Shorter wavelengths carry higher photon energy than radio waves.

Because c = 299,792,458 m/s is finite, cosmic observation is inherently historical: we see the Sun 8.3 minutes in the past and Andromeda 2.54 million years ago. Furthermore, dispersing light into spectra unveils chemical absorption lines and Doppler velocity shifts.`,
    terms: [
      {
        termSk: 'Spektroskopia',
        termEn: 'Spectroscopy',
        defSk: 'Rozklad svetla na jednotlivé vlnové dĺžky (farby), ktorý odhaľuje chemické zloženie, teplotu a hustotu zdroja.',
        defEn: 'Dispersing light by wavelength to decode chemical elements, temperature, density, and motion.',
      },
      {
        termSk: 'Dopplerov jav',
        termEn: 'Doppler Effect',
        defSk: 'Posun spektrálnych čiar k modrej pri približovaní zdroja alebo k červenej pri jeho vzďaľovaní.',
        defEn: 'Shift of spectral lines toward blue when approaching and toward red when receding.',
      },
    ],
    factsSk: [
      'Sonda Voyager 1 je natoľko ďaleko (vyše 24 miliárd km), že jej rádiový signál letí rýchlosťou svetla na Zem viac ako 22 hodín.',
      'Každý chemický prvok má jedinečný „čiarový kód“ spektrálnych čiar, podľa ktorého bolo hélium objavené na Slnku skôr než na Zemi (1868).',
    ],
    factsEn: [
      'Voyager 1 is so distant (>24 billion km) that radio signals traveling at c take over 22 hours to reach Earth.',
      'Each element produces unique spectral fingerprints—allowing helium to be discovered in sunlight in 1868 before Earth isolation.',
    ],
    taskSk: 'Vypočítajte jednosmerné oneskorenie rádiového signálu k roveru Perseverance na Marse v čase najväčšieho priblíženia (~55 miliónov km) a v konjunkcii (~400 miliónov km).',
    taskEn: 'Calculate one-way radio light-time delay to Mars Perseverance at close approach (~55M km) vs. far conjunction (~400M km).',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'astrofyzika',
      label: { sk: 'Otvoriť sekciu Astrofyzika', en: 'Open Astrophysics Encyclopedia' },
    },
    summarySk: 'Svetlo šíriace sa rýchlosťou c prenáša v čase minulosť vesmíru aj detailné chemické podpisy telies.',
    summaryEn: 'Light propagating at finite speed c carries both cosmic history and detailed chemical signatures.',
    nextSk: 'Po zvládnutí základov sa v Kurze 2 presunieme na našu planétu Zem a orientáciu na skutočnej nočnej oblohe.',
    nextEn: 'With fundamentals complete, Course 2 turns to Earth’s motion and practical orientation on the night sky.',
    quiz: [
      {
        qSk: 'Čo znamenajú tmavé absorpčné čiary v spektre hviezdy?',
        qEn: 'What do dark absorption lines in a star’s spectrum reveal?',
        correctSk: 'Chemické prvky v chladnejšej atmosfére hviezdy, ktoré pohltili presné vlnové dĺžky svetla',
        correctEn: 'Chemical elements in the star’s cooler atmosphere absorbing specific wavelengths of light',
        wrongSk: [
          'Chyby výroby na zrkadle ďalekohľadu',
          'Počet planét obiehajúcich okolo danej hviezdy',
          'Miesta, kde prestala platiť rýchlosť svetla c',
        ],
        wrongEn: [
          'Scratches on the telescope mirror',
          'The exact count of orbiting planets',
          'Regions where the speed of light drops to zero',
        ],
        expSk: 'Atómy v hornej vrstve hviezdy pohlcujú presné energie fotónov, čo vytvorí jedinečný chemický odtlačok prvkov.',
        expEn: 'Atoms in stellar atmospheres absorb characteristic photon energies, creating a unique elemental fingerprint.',
      },
      {
        qSk: 'Ak pozorujeme vzdialenú galaxiu vo vzdialenosti 1 miliardy svetelných rokov, čo v skutočnosti vidíme?',
        qEn: 'When we photograph a galaxy 1 billion light-years away, what are we observing?',
        correctSk: 'Podobu galaxie spred 1 miliardy rokov v okamihu, keď z nej fotóny vyštartovali',
        correctEn: 'The galaxy as it appeared 1 billion years ago when those photons departed',
        wrongSk: [
          'Stav galaxie presne v tejto sekunde našej budúcnosti',
          'Odraz našej vlastnej Mliečnej cesty v čase',
          'Len ilúziu bez fyzikálnej existencie',
        ],
        wrongEn: [
          'The galaxy’s exact state right now',
          'A reflection of our own Milky Way',
          'An optical artifact with no physical reality',
        ],
        expSk: 'Cesta fotónov cez miliardu svetelných rokov trvá presne miliardu rokov, preto sa dívame hlboko do minulosti.',
        expEn: 'Photons crossing 1 billion light-years take 1 billion years in transit, giving us a snapshot from deep past.',
      },
      {
        qSk: 'Ktoré fotóny nesú na jednu časticu najvyššiu energiu?',
        qEn: 'Which photons carry the highest energy per individual photon?',
        correctSk: 'Gama žiarenie (najkratšia vlnová dĺžka a najvyššia frekvencia)',
        correctEn: 'Gamma rays (shortest wavelength and highest frequency)',
        wrongSk: [
          'Dlhé rádiové vlny',
          'Mikrovlnné reliktné žiarenie',
          'Červené viditeľné svetlo',
        ],
        wrongEn: [
          'Long-wavelength radio waves',
          'Microwave background photons',
          'Red visible light',
        ],
        expSk: 'Podľa Planckovho vzťahu E = h·f = h·c / λ je energia fotónu nepriamo úmerná vlnovej dĺžke.',
        expEn: 'By Planck’s relation E = hf = hc/λ, shorter wavelengths correspond to higher photon energies.',
      },
    ],
  }),

  // =========================================================================
  // KURZ 2: Zem a nočná obloha (Lekcie 11 - 20)
  // =========================================================================
  buildRichLesson({
    id: 11,
    courseId: 2,
    titleSk: 'Rotácia Zeme a striedanie dňa a noci',
    titleEn: 'Earth’s Rotation and the Day–Night Cycle',
    introSk: 'Zdanlivý pohyb Slnka, Mesiaca a hviezd od východu na západ je priamym dôsledkom rotácie Zeme okolo vlastnej osi od západu na východ.',
    introEn: 'The apparent east-to-west drift of the Sun, Moon, and stars results directly from Earth rotating west-to-east on its axis.',
    objectivesSk: [
      'Rozlíšiť slnečný deň (24 h) a hviezdny – siderický deň (~23 h 56 min).',
      'Vysvetliť smer rotácie Zeme a smer zdanlivého pohybu oblohy.',
      'Poznať dôsledky rotácie vrátane sploštenia Zeme a Coriolisovej sily.',
    ],
    objectivesEn: [
      'Contrast the 24-hour solar day with the ~23h 56m sidereal day.',
      'Explain Earth’s rotation direction vs. apparent sky motion.',
      'Understand rotational effects including equatorial bulge and the Coriolis force.',
    ],
    contentSk: `Pri pohľade nad severný pól rotuje Zem proti smeru hodinových ručičiek (zo západu na východ), preto na oblohe pozorujeme východ Slnka aj hviezd nad východným obzorom a ich západ nad západným. Na rovníku je obvodová rýchlosť rotácie okolo 1 670 km/h, zatiaľ čo na 49. rovnobežke (Slovensko) približne 1 095 km/h.

Jedno presné otočenie Zeme o 360° voči vzdialeným hviezdam trvá 23 hodín, 56 minút a 4 sekundy (siderický deň). Pretože sa však Zem medzitým posunula aj na svojej dráhe okolo Slnka o zhruba 1°, musí sa otočiť ešte o takmer 4 minúty dlhšie, aby Slnko znova kulminovalo nad rovnakým poludníkom – to dáva presne 24 hodín stredného slnečného dňa.`,
    contentEn: `Viewed from above the North Pole, Earth rotates counterclockwise (west to east), causing celestial bodies to rise in the east and set in the west.

One true 360° turn relative to distant stars takes 23h 56m 4s (one sidereal day). Because Earth advances ~1° along its solar orbit each day, it must rotate slightly farther (~4 extra minutes) for the Sun to return to local noon, yielding the 24-hour mean solar day.`,
    terms: [
      {
        termSk: 'Siderický (hviezdny) deň',
        termEn: 'Sidereal Day',
        defSk: 'Čas jednej celej rotácie Zeme o 360° voči vzdialeným hviezdam: 23 h 56 min 4 s.',
        defEn: 'Time for one true 360° Earth rotation relative to distant stars: 23h 56m 4s.',
      },
      {
        termSk: 'Slnečný deň',
        termEn: 'Solar Day',
        defSk: 'Čas medzi dvoma po sebe nasledujúcimi prechodmi Slnka cez miestny poludník (stredne 24 h 00 min).',
        defEn: 'Interval between successive solar meridian transits, averaging 24h 00m.',
      },
    ],
    factsSk: [
      'Rozdiel 4 minúty denne spôsobí, že rovnaká hviezda vyjde každý večer o 4 minúty skôr než predchádzajúci večer.',
      'Slapové trenie spôsobené Mesiacom pomaly spomaľuje rotáciu Zeme a predlžuje deň približne o 1,7 milisekundy za storočie.',
    ],
    factsEn: [
      'That 4-minute daily offset causes stars to rise roughly 4 minutes earlier each evening.',
      'Lunar tidal friction gradually slows Earth’s rotation, lengthening the day by ~1.7 milliseconds per century.',
    ],
    taskSk: 'Vyberte si jasnú hviezdu nad konkrétnym stromom alebo strechou a o hodinu sa vráťte na totožné miesto: pozorujte, o koľko (približne 15° za hodinu) sa obloha posunula na západ.',
    taskEn: 'Pick a bright star above a roofline or tree and recheck from the same spot an hour later to verify the ~15° westward drift.',
    taskTarget: {
      page: 'aktualne-na-oblohe',
      skySection: 'prehlad',
      label: { sk: 'Otvoriť Obloha dnes', en: 'Open Sky Tonight' },
    },
    summarySk: 'Zemská rotácia zo západu na východ vytvára striedanie dňa a noci aj 4-minútový rozdiel medzi siderickým a slnečným dňom.',
    summaryEn: 'Earth’s west-to-east rotation drives day/night cycles and the 4-minute sidereal-vs-solar offset.',
    nextSk: 'V lekcii 12 pridáme k rotácii naklonenú os obehu okolo Slnka a objasníme vznik ročných období.',
    nextEn: 'In Lesson 12, we combine rotation with axial tilt around the Sun to explain the seasons.',
    quiz: [
      {
        qSk: 'Prečo trvá slnečný deň (24 h) približne o 4 minúty dlhšie než hviezdny (siderický) deň?',
        qEn: 'Why is the 24-hour solar day ~4 minutes longer than the sidereal day?',
        correctSk: 'Zem sa za jeden deň posunie po dráhe okolo Slnka a musí sa ešte mierne dootočiť k Slnku',
        correctEn: 'Earth advances along its orbit each day and must turn ~1° extra to face the Sun again',
        wrongSk: [
          'Zem v noci spomaľuje rotáciu kvôli chladu',
          'Slnko obieha okolo Zeme rýchlejšie v lete',
          'Vzdialené hviezdy skutočne obiehajú okolo Zeme v opačnom smere',
        ],
        wrongEn: [
          'Earth slows down each night due to cooling',
          'The Sun accelerates in orbit during summer',
          'Distant stars physically orbit Earth in reverse',
        ],
        expSk: 'Posun Zeme po obežnej dráhe (~360° / 365,25 dňa ≈ 1°/deň) vyžaduje ~4 minúty rotácie navyše na návrat Slnka na poludník.',
        expEn: 'Orbital progress of ~1° per day demands nearly 4 extra minutes of spin for solar culmination.',
      },
      {
        qSk: 'V akom smere sa Zem otáča okolo svojej osi pri pohľade nad severný geografický pól?',
        qEn: 'In which direction does Earth spin when viewed from above the North Pole?',
        correctSk: 'Proti smeru hodinových ručičiek (zo západu na východ)',
        correctEn: 'Counterclockwise (from west to east)',
        wrongSk: [
          'V smere hodinových ručičiek (z východu na západ)',
          'Od severu na juh cez rovník',
          'Smer rotácie sa každé ročné obdobie obracia',
        ],
        wrongEn: [
          'Clockwise (from east to west)',
          'North-to-south across the equator',
          'Direction reverses every season',
        ],
        expSk: 'Rotácia zo západu na východ spôsobuje, že telesá na oblohe vychádzajú na východe a zapadajú na západe.',
        expEn: 'West-to-east spin makes celestial objects appear to rise in the east and set in the west.',
      },
      {
        qSk: 'O aký uhol sa zdanlivo posunú hviezdy po oblohe za jednu hodinu?',
        qEn: 'By roughly what angle do stars appear to drift across the sky per hour?',
        correctSk: 'Približne 15° smerom na západ',
        correctEn: 'Approximately 15° westward',
        wrongSk: ['Presne 1° smerom na východ', '90° smerom na sever', '0,5° smerom na juh'],
        wrongEn: ['Exactly 1° eastward', '90° northward', '0.5° southward'],
        expSk: 'Celých 360° rozdelených 24 hodinami dáva 15° za hodinu – preto aj motorčeky EQ montáží sledujú túto rýchlosť.',
        expEn: '360° divided by 24 hours equals ~15° per hour, matching equatorial tracking drive rates.',
      },
    ],
  }),

  buildRichLesson({
    id: 12,
    courseId: 2,
    titleSk: 'Obiehanie Zeme okolo Slnka a ročné obdobia',
    titleEn: 'Earth’s Orbit and the Seasons',
    introSk: 'Ročné obdobia nevznikajú meniacou sa vzdialenosťou Zeme od Slnka, ale stálym sklonom zemskej rotačnej osi o 23,44° voči rovine obehu.',
    introEn: 'Seasons do not arise from Earth’s changing distance to the Sun, but from the 23.44° tilt of Earth’s rotation axis relative to its orbital plane.',
    objectivesSk: [
      'Vyvrátiť mýtus o vzdialenosti Zeme od Slnka ako príčine leta a zimy.',
      'Vysvetliť význam slnovratov a rovnodenností pre dĺžku dňa a výšku Slnka.',
      'Pochopiť zmenu uhla dopadu slnečných lúčov na severnej a južnej pologuli.',
    ],
    objectivesEn: [
      'Refute the misconception that orbital distance causes summer and winter.',
      'Define solstices and equinoxes in terms of day length and solar altitude.',
      'Explain how axial tilt alters solar incidence angle and energy per unit area.',
    ],
    contentSk: `Dráha Zeme okolo Slnka je len mierne eliptická (excentricita e ≈ 0,0167). Paradoxne je Zem najbližšie k Slnku (perihélium, ~147,1 mil. km) začiatkom januára, keď máme na severnej pologuli zimu, a najďalej (afélium, ~152,1 mil. km) začiatkom júla.

Skutočnou príčinou ročných období je sklon osi otáčania Zeme o 23,44° oproti kolmici na rovinu ekliptiky. Keď je severná pologuľa priklonená k Slnku (júnový slnovrat), Slnko stúpa vysoko nad obzor, deň trvá vyše 16 hodín a rovnaké množstvo slnečnej energie dopadá na menšiu plochu zemského povrchu. O pol roka neskôr (decembrový slnovrat) je priklonená južná pologuľa a na Slovensku dopadajú lúče pod nízkym uhlom na väčšiu plochu.`,
    contentEn: `Earth’s orbit is nearly circular (e ≈ 0.0167): Earth actually reaches perihelion (~147.1M km) in early January during Northern winter and aphelion (~152.1M km) in early July.

Instead, Earth’s 23.44° axial obliquity relative to the ecliptic normal drives seasons. When the Northern Hemisphere tilts toward the Sun around the June solstice, solar rays strike steeper angles and stay above the horizon much longer, concentrating energy per square meter.`,
    terms: [
      {
        termSk: 'Sklon zemskej osi (oblikvita)',
        termEn: 'Axial Tilt (Obliquity)',
        defSk: 'Uhol ~23,44° medzi osou rotácie Zeme a kolmicou na rovinu jej obežnej dráhy (ekliptiku).',
        defEn: 'The ~23.44° angle between Earth’s spin axis and the perpendicular to the ecliptic plane.',
      },
      {
        termSk: 'Ekliptika',
        termEn: 'Ecliptic',
        defSk: 'Rovina obežnej dráhy Zeme okolo Slnka (zdanlivá ročná dráha Slnka po nebeskej sfére).',
        defEn: 'The plane of Earth’s orbit around the Sun and the Sun’s apparent annual path across the sky.',
      },
    ],
    factsSk: [
      'Zem prechádza perihéliom začiatkom januára, pričom rozdiel intenzity slnečného žiarenia medzi perihéliom a aféliom je len ~6,9 %.',
      'Na južnej pologuli majú Vianoce v polovici leta, pretože ročné obdobia sú na oboch pologuliach opačné.',
    ],
    factsEn: [
      'Earth passes perihelion every early January; total solar flux varies by only ~6.9% between perihelion and aphelion.',
      'Seasons are inverted between hemispheres—December brings summer to the Southern Hemisphere.',
    ],
    taskSk: 'V Astronomickom kalendári sekcie Obloha dnes vyhľadajte presné dátumy najbližšej rovnodennosti a slnovratu v tomto roku.',
    taskEn: 'Open the Astronomical Calendar in Sky Tonight and locate the exact dates of this year’s upcoming solstice and equinox.',
    taskTarget: {
      page: 'aktualne-na-oblohe',
      skySection: 'kalendar',
      label: { sk: 'Otvoriť Astronomický kalendár', en: 'Open Sky Calendar' },
    },
    summarySk: 'Ročné obdobia riadi stály 23,44° sklon zemskej osi meniaci výšku Slnka a dĺžku slnečného svitu.',
    summaryEn: 'Earth’s fixed 23.44° axial tilt governs solar elevation and day length, creating opposite seasons per hemisphere.',
    nextSk: 'V lekcii 13 sa pozrieme, ako tento pohyb mení polohu hviezd počas noci a ktoré súhvezdia u nás nikdy nezapadajú.',
    nextEn: 'In Lesson 13, we examine how stars circle the celestial pole and why circumpolar constellations never set.',
    quiz: [
      {
        qSk: 'Čo je hlavnou príčinou striedania štyroch ročných období na Zemi?',
        qEn: 'What is the primary physical cause of Earth’s four seasons?',
        correctSk: 'Sklon zemskej rotačnej osi o 23,44° voči kolmici na rovinu obehu okolo Slnka',
        correctEn: 'The 23.44° tilt of Earth’s rotation axis relative to its orbital plane',
        wrongSk: [
          'Výrazne bližšia poloha Zeme k Slnku v júli ako v januári',
          'Zmena intenzity jadrovej fúzie v Slnku každé tri mesiace',
          'Zacláňanie Slnka planétou Venuša v zime',
        ],
        wrongEn: [
          'Earth moving dramatically closer to the Sun in July than in January',
          'Solar core fusion output fluctuating every three months',
          'Venus blocking sunlight during winter',
        ],
        expSk: 'Sklon osi mení uhol dopadu slnečných lúčov a dĺžku dňa; vzdialenosť Zeme od Slnka je dokonca najmenšia v januári.',
        expEn: 'Axial tilt alters solar angle and day length; Earth is actually closest to the Sun in January.',
      },
      {
        qSk: 'Kedy je Zem na svojej eliptickej dráhe najbližšie k Slnku (v perihéliu)?',
        qEn: 'When does Earth reach perihelion, its closest point to the Sun?',
        correctSk: 'Začiatkom januára',
        correctEn: 'In early January',
        wrongSk: ['Presne 21. júna', 'V polovici augusta', 'Na jesennú rovnodennosť v septembri'],
        wrongEn: ['Exactly on June 21', 'Mid-August', 'At the September equinox'],
        expSk: 'Skutočnosť, že perihélium pripadá na január, priamo vyvracia mýtus o vzdialenosti ako príčine leta na severe.',
        expEn: 'January perihelion directly disproves distance as the driver of Northern Hemisphere summer.',
      },
      {
        qSk: 'Čo charakterizuje jarnú a jesennú rovnodennosť na celej Zemi?',
        qEn: 'What characterizes the March and September equinoxes across Earth?',
        correctSk: 'Slnko prechádza nebeským rovníkom a deň i noc majú takmer rovnakú dĺžku (~12 hodín)',
        correctEn: 'The Sun crosses the celestial equator, yielding nearly equal ~12-hour days and nights',
        wrongSk: [
          'Na celej Zemi je vtedy 24-hodinová polárna noc',
          'Slnko stojí presne nad obratníkom Raka',
          'Zem zastaví svoj obeh na 24 hodín',
        ],
        wrongEn: [
          'A 24-hour polar night covers the entire globe',
          'The Sun stands directly overhead at the Tropic of Cancer',
          'Earth pauses its orbital motion for 24 hours',
        ],
        expSk: 'Pri rovnodennosti zemská os nie je naklonená ani k Slnku, ani od neho, takže terminátor delí pologule rovnomerne.',
        expEn: 'At equinoxes Earth’s axis tilts neither toward nor away from the Sun, illuminating both hemispheres equally.',
      },
    ],
  }),

  buildRichLesson({
    id: 13,
    courseId: 2,
    titleSk: 'Pohyb hviezd na oblohe a cirkumpolárne súhvezdia',
    titleEn: 'Apparent Star Motion and Circumpolar Constellations',
    introSk: 'Všetky hviezdy zdanlivo krúžia okolo severného nebeského pólu, no časť severnej oblohy zo Slovenska nikdy nezapadá za obzor.',
    introEn: 'All stars appear to wheel around the celestial pole, and from Slovakia a dedicated northern set never drops below the horizon.',
    objectivesSk: [
      'Pochopiť geometriu zdanlivej rotácie oblohy okolo svetového pólu.',
      'Vypočítať podmienku cirkumpolárnosti pre zemepisnú šírku Slovenska (~49° s. š.).',
      'Vymenovať typické cirkumpolárne súhvezdia viditeľné počas celého roka.',
    ],
    objectivesEn: [
      'Understand apparent sky rotation centered on the celestial pole.',
      'Apply the circumpolar condition for Slovakia’s ~49° N latitude.',
      'Identify prominent year-round circumpolar constellations.',
    ],
    contentSk: `Predĺženie zemskej rotačnej osi mieri na severnej oblohe veľmi blízko hviezdy Polárka (α Ursae Minoris). Vďaka tomu všetky hviezdy z nášho pohľadu opisujú počas noci sústredné kružnice okolo tohto pevného bodu v smere proti hodinovým ručičkám.

Výška severného nebeského pólu nad obzorom sa vždy rovná našej zemepisnej šírke φ – v Arnutovciach (φ ≈ 48,95° s. š.) je teda Polárka takmer 49° vysoko nad severom. Každá hviezda, ktorej uhlová vzdialenosť od pólu (90° − δ) je menšia ako 49° (čiže jej deklinácia δ > +41°), nikdy neklesne pod obzor. Tieto nezapadajúce súhvezdia – Veľký voz (Veľká medvedica), Malý voz, Kasiopeja, Cefeus a Drak – nazývame cirkumpolárne a môžeme ich pozorovať každú jasnú noc v roku.`,
    contentEn: `Extending Earth’s spin axis northward points close to Polaris (α Ursae Minoris), so stars appear to trace counterclockwise circles centered on the North Celestial Pole.

Because the pole’s altitude equals the observer’s latitude φ (~48.95° N at Arnutovce), any star within 49° of the pole (declination δ > +41°) never dips below the horizon. These circumpolar constellations—including Ursa Major, Ursa Minor, Cassiopeia, Cepheus, and Draco—remain visible year-round.`,
    terms: [
      {
        termSk: 'Cirkumpolárne súhvezdia',
        termEn: 'Circumpolar Constellations',
        defSk: 'Súhvezdia ležiace tak blízko nebeského pólu, že z danej zemepisnej šírky nikdy nezapadajú za obzor.',
        defEn: 'Constellations close enough to a celestial pole that they never dip beneath a given latitude’s horizon.',
      },
      {
        termSk: 'Severný nebeský pól',
        termEn: 'North Celestial Pole',
        defSk: 'Priesečník predĺženej osi rotácie Zeme s nebeskou sférou, v blízkosti ktorého dnes svieti Polárka.',
        defEn: 'Intersection of Earth’s northward spin axis with the celestial sphere, currently marked closely by Polaris.',
      },
    ],
    factsSk: [
      'Z južnej pologule nie je Polárku vôbec vidieť, zato tamojší pozorovatelia majú južné cirkumpolárne súhvezdia ako Južný kríž (Crux).',
      'Z rovníka (φ = 0°) ležia oba nebeské póly priamo na obzore, takže tam neexistujú žiadne cirkumpolárne hviezdy a každá hviezda vychádza i zapadá.',
    ],
    factsEn: [
      'From the Southern Hemisphere, Polaris is invisible beneath the horizon while southern constellations like Crux turn circumpolar.',
      'At Earth’s equator (φ = 0°), both poles lie on the horizon, so every star rises and sets with zero circumpolar sky.',
    ],
    taskSk: 'Vyhľadajte v sekcii Hviezdy a súhvezdia polohu Kasiopeje (tvar W/M) a Veľkej medvedice a sledujte, ako ležia na opačných stranách od Polárky.',
    taskEn: 'Locate Cassiopeia (W/M shape) and Ursa Major under Stars & Constellations and verify they lie on opposite sides of Polaris.',
    taskTarget: {
      page: 'aktualne-na-oblohe',
      skySection: 'hviezdy-suhvezdia',
      label: { sk: 'Pozrieť Hviezdy a súhvezdia', en: 'Open Stars & Constellations' },
    },
    summarySk: 'Výška nebeského pólu nad obzorom sa rovná zemepisnej šírke a určuje, ktoré súhvezdia sú nezapadajúce.',
    summaryEn: 'Celestial pole altitude equals observer latitude and defines which constellations stay circumpolar.',
    nextSk: 'V lekcii 14 sa pozrieme na pôvod 88 oficiálnych súhvezdí a rozdiel medzi súhvezdím a asterizmom.',
    nextEn: 'In Lesson 14, we explore the 88 official IAU constellations and how they differ from asterisms.',
    quiz: [
      {
        qSk: 'Ak je pozorovateľ v Arnutovciach na zemepisnej šírke 49° s. š., v akej výške nad severným obzorom nájde severný nebeský pól?',
        qEn: 'At Arnutovce’s latitude of 49° N, at what altitude above the northern horizon sits the North Celestial Pole?',
        correctSk: 'Približne 49° nad severným obzorom',
        correctEn: 'Approximately 49° above the northern horizon',
        wrongSk: ['Presne v zenite (90°)', 'Priamo na obzore (0°)', 'Vždy 23,4° bez ohľadu na polohu'],
        wrongEn: ['At the zenith (90°)', 'Right on the horizon (0°)', 'Always 23.4° regardless of latitude'],
        expSk: 'Základné pravidlo sférickej astronómie hovorí, že výška pólu nad obzorom je rovná zemepisnej šírke miesta.',
        expEn: 'A core rule of spherical astronomy states that the altitude of the celestial pole equals observer latitude.',
      },
      {
        qSk: 'Ktoré zo súhvezdí patrí na Slovensku medzi cirkumpolárne (nikdy nezapadajúce)?',
        qEn: 'Which constellation is circumpolar (never sets) across Slovakia?',
        correctSk: 'Kasiopeja (Cassiopeia)',
        correctEn: 'Cassiopeia',
        wrongSk: ['Orión', 'Škorpión', 'Južný kríž (Crux)'],
        wrongEn: ['Orion', 'Scorpius', 'Crux (Southern Cross)'],
        expSk: 'Kasiopeja leží v oblasti vysokých severných deklinácií (okolo +60°), preto z 49° s. š. nikdy nezapadá.',
        expEn: 'Cassiopeia sits near +60° declination, keeping it permanently above the horizon from 49° N.',
      },
      {
        qSk: 'Kde na Zemi vychádzajú a zapadajú úplne všetky hviezdy oblohy (žiadna nie je cirkumpolárna)?',
        qEn: 'Where on Earth do all stars rise and set with zero circumpolar constellations?',
        correctSk: 'Na zemskom rovníku (φ = 0°)',
        correctEn: 'Along Earth’s equator (φ = 0°)',
        wrongSk: [
          'Na severnom geografickom póle (φ = +90°)',
          'V strednej Európe na 50. rovnobežke',
          'Na polárnom kruhu (φ = +66,5°)',
        ],
        wrongEn: [
          'At the North Pole (φ = +90°)',
          'In Central Europe at 50° N',
          'At the Arctic Circle (φ = +66.5°)',
        ],
        expSk: 'Na rovníku leží severný aj južný pól presne na obzore, takže celá nebeská sféra prechádza kolmo nad hlavou a zapadá.',
        expEn: 'At the equator both poles lie on the horizon, so every star circles vertically and dips below.',
      },
    ],
  }),

  buildRichLesson({
    id: 14,
    courseId: 2,
    titleSk: 'Čo sú súhvezdia a ich história',
    titleEn: 'What are Constellations and Their History',
    introSk: 'Pre moderného astronóma nie je súhvezdie len obrázok z čiar, ale presne vymedzený sektor nebeskej sféry z 88 oblastí schválených IAU.',
    introEn: 'For modern astronomy, a constellation is not merely a stick figure, but one of 88 precisely bounded sky regions defined by the IAU.',
    objectivesSk: [
      'Pochopiť, že hviezdy jedného súhvezdia spolu fyzicky nesúvisia v 3D priestore.',
      'Odlíšiť 88 oficiálnych súhvezdí IAU od neformálnych asterizmov (napr. Veľký voz).',
      'Spojiť historický pôvod (Ptolemaios, južní moreplavci) s moderným názvoslovím.',
    ],
    objectivesEn: [
      'Recognize that stars within a constellation rarely lie near one another in 3D space.',
      'Separate the 88 official IAU constellations from popular asterisms like the Big Dipper.',
      'Trace the historical origin from Ptolemy and southern navigators to modern boundaries.',
    ],
    contentSk: `Starovekí pozorovatelia spájali jasné hviezdy do mytologických obrazcov ako pomôcku pre navigáciu a poľnohospodársky kalendár. Hoci však dve hviezdy Orióna vyzerajú na plochej projekcii oblohy vedľa seba, jedna môže ležať vo vzdialenosti 240 ly a druhá 1 300 ly – ide čisto o perspektívny efekt z nášho uhla pohľadu.

V roku 1928–1930 belgický astronóm Eugène Delporte pre Medzinárodnú astronomickú úniu (IAU) rozdelil celú nebeskú sféru na presne 88 súhvezdí s pravouhlými hranicami pozdĺž súradníc rektascenzie a deklinácie (pre epochu 1875). Vďaka tomu patrí každý bod oblohy jednoznačne práve do jedného súhvezdia. Populárne obrazce ako Veľký voz (časť Veľkej medvedice) alebo Letný trojuholník nie sú oficiálnymi súhvezdiami, ale tzv. asterizmami.`,
    contentEn: `Ancient skywatchers grouped bright stars into mythological patterns for navigation and calendars, even though neighboring stars in a pattern often sit hundreds of light-years apart along our line of sight.

Between 1928 and 1930, the IAU adopted Eugène Delporte’s geometric division of the entire sky into 88 official constellations bounded by arcs of right ascension and declination. Every sky coordinate belongs to exactly one IAU constellation, whereas familiar patterns like the Big Dipper or Summer Triangle are informal asterisms.`,
    terms: [
      {
        termSk: 'Asterizmus',
        termEn: 'Asterism',
        defSk: 'Nápadné zoskupenie hviezd na oblohe, ktoré nie je oficiálnym súhvezdím IAU (napr. Veľký voz alebo Letný trojuholník).',
        defEn: 'A recognizable star pattern that is not an official IAU constellation (e.g., Big Dipper or Summer Triangle).',
      },
      {
        termSk: 'Bayerovo označenie',
        termEn: 'Bayer Designation',
        defSk: 'Systém pomenúvania jasných hviezd písmenami gréckej abecedy a genitívom názvu súhvezdia (napr. α Orionis).',
        defEn: 'Nomenclature naming bright stars with Greek letters plus the Latin genitive of their constellation (e.g., α Orionis).',
      },
    ],
    factsSk: [
      'Najväčším súhvezdím na oblohe je Hydra (1 303 štvorcových stupňov), najmenším je Južný kríž – Crux (len 68 štvorcových stupňov).',
      '48 zo 88 súhvezdí pochádza ešte zo starovekého katalógu Almagest od Klaudia Ptolemaia z 2. storočia n. l.',
    ],
    factsEn: [
      'Hydra is the largest IAU constellation (1,303 sq. deg.), whereas Crux is the smallest (68 sq. deg.).',
      '48 of today’s 88 constellations come directly from Ptolemy’s 2nd-century Almagest.',
    ],
    taskSk: 'V Astronomickom atlase Encyklopédie si vyfiltrujte súhvezdia Orión a Labuť (Cygnus) a preskúmajte ich hviezdy označené gréckymi písmenami α, β, γ.',
    taskEn: 'Open the Astronomical Atlas in the Encyclopedia, inspect Orion and Cygnus, and note their α, β, and γ Bayer-designated stars.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaHubMode: 'atlas',
      label: { sk: 'Preskúmať Atlas 88 súhvezdí', en: 'Explore 88-Constellation Atlas' },
    },
    summarySk: 'Dnešných 88 súhvezdí IAU tvorí presnú kartografickú mapu celej oblohy s jednoznačnými hranicami.',
    summaryEn: 'The 88 IAU constellations form a complete, unambiguous cartographic grid covering the entire celestial sphere.',
    nextSk: 'V lekcii 15 využijeme praktickú geometriu súhvezdí na spoľahlivé nájdenie Polárky a svetových strán.',
    nextEn: 'In Lesson 15, we use constellation geometry to reliably locate Polaris and cardinal directions.',
    quiz: [
      {
        qSk: 'Koľko oficiálnych súhvezdí s presnými hranicami uznáva Medzinárodná astronomická únia (IAU)?',
        qEn: 'How many official bounded constellations does the IAU recognize across the sky?',
        correctSk: '88 súhvezdí',
        correctEn: '88 constellations',
        wrongSk: ['12 zverokruhových súhvezdí', '48 Ptolemaiových súhvezdí', '110 súhvezdí Messierovho zoznamu'],
        wrongEn: ['12 zodiac signs', '48 Ptolemaic constellations', '110 Messier zones'],
        expSk: 'Celá severná i južná obloha je bez medzier a prekryvov rozdelená do 88 sektorov IAU.',
        expEn: 'The entire north and south sky is partitioned seamlessly into 88 official IAU sectors.',
      },
      {
        qSk: 'Prečo nie je „Veľký voz“ oficiálnym súhvezdím IAU?',
        qEn: 'Why is the Big Dipper not an official IAU constellation?',
        correctSk: 'Ide o asterizmus – len najjasnejších 7 hviezd zo súhvezdia Veľká medvedica (Ursa Major)',
        correctEn: 'It is an asterism formed by the 7 brightest stars inside the larger constellation Ursa Major',
        wrongSk: [
          'Leží na južnej pologuli mimo máp IAU',
          'Tvoria ho planéty, nie hviezdy',
          'Mení svoju polohu medzi inými súhvezdiami každý mesiac',
        ],
        wrongEn: [
          'It resides in uncharted southern sky',
          'It consists of planets rather than stars',
          'It shifts out of Ursa Major every month',
        ],
        expSk: 'Veľká medvedica obsahuje desiatky ďalších slabších hviezd a veľkú plochu oblohy nad rámec samotného voza.',
        expEn: 'Ursa Major encompasses a much larger bounded sky area beyond the seven Big Dipper stars.',
      },
      {
        qSk: 'Čo platí o troch hviezdach v páse Orióna (Alnitak, Alnilam, Mintaka) v reálnom 3D priestore?',
        qEn: 'What is true of Orion’s three Belt stars (Alnitak, Alnilam, Mintaka) in three-dimensional space?',
        correctSk: 'Na oblohe tvoria priamku len z nášho uhla pohľadu; ležia v rôznych vzdialenostiach od Zeme (~800 až 2 000 ly)',
        correctEn: 'They align only along our line of sight; their true distances from Earth differ substantially (~800 to 2,000 ly)',
        wrongSk: [
          'Sú od Zeme vzdialené na milimeter rovnako a spojené pevným mostom plynu',
          'Obiehajú okolo nášho Mesiaca',
          'Vznikli všetky pred 100 rokmi z jednej kométy',
        ],
        wrongEn: [
          'They stand at identical distances from Earth',
          'They orbit Earth’s Moon',
          'They formed 100 years ago from one comet',
        ],
        expSk: 'Alnilam je takmer dvakrát ďalej od Zeme než Mintaka či Alnitak – obrazce súhvezdí sú perspektívna projekcia.',
        expEn: 'Alnilam lies nearly twice as far away as Mintaka; constellation patterns are line-of-sight projections.',
      },
    ],
  }),

  buildRichLesson({
    id: 15,
    courseId: 2,
    titleSk: 'Ako nájsť Polárku a orientovať sa na oblohe',
    titleEn: 'Finding Polaris and Navigating the Night Sky',
    introSk: 'Polárka síce nie je najjasnejšou hviezdou oblohy, no vďaka svojej polohe blízko severného pólu je najspoľahlivejším kompasom pozorovateľa.',
    introEn: 'Polaris is far from the sky’s brightest star, yet its proximity to the North Celestial Pole makes it the ultimate celestial compass.',
    objectivesSk: [
      'Nájsť Polárku pomocou ukazovacích hviezd Veľkého voza (Dubhe a Merak).',
      'Využiť súhvezdie Kasiopeja ako záložnú orientáciu, keď je Veľký voz nízko pri obzore.',
      'Odhadovať uhlové vzdialenosti na oblohe pomocou vlastnej ruky na natiahnutej paži.',
    ],
    objectivesEn: [
      'Star-hop to Polaris using the Big Dipper pointer stars (Dubhe and Merak).',
      'Use Cassiopeia as a secondary guide when the Big Dipper sits low.',
      'Estimate angular separations on the sky using hand spans at arm’s length.',
    ],
    contentSk: `Mnohí začiatočníci sa mylne domnievajú, že Polárka je najjasnejšou hviezdou noci. V skutočnosti ide až o ~48. najjasnejšiu hviezdu (zdanlivá magnitúda +1,98, podobne jasná ako hlavné hviezdy Veľkého voza). Jej hodnota spočíva v tom, že leží iba ~0,65° od severného nebeského pólu, takže takmer nemení svoje miesto na severnej oblohe.

Ako ju nájsť:
1. Nájdite nápadný obrazec Veľkého voza.
2. Vezmite dve krajné hviezdy jeho „korby“ (zadné kolesá: Merak β UMa a Dubhe α UMa).
3. Predĺžte spojnicu od Meraka cez Dubhe približne 5-krát smerom hore/k stredu otáčania – privedie vás priamo k Polárke, ktorá tvorí špičku oja Malého voza.
Ak je Veľký voz nízko za stromami, pomôže vám Kasiopeja (písmeno W) na opačnej strane pólu: prostredná špička W mieri k Polárke. Na meranie uhlov poslúži ruka na natiahnutej paži: šírka malíčka ~1°, päsť ~10°, rozprestretá dlaň od malíčka po palec ~20°.`,
    contentEn: `Contrary to popular myth, Polaris is not the sky’s brightest star—it ranks roughly 48th at magnitude +1.98. Its value comes from standing within ~0.65° of the North Celestial Pole, keeping it virtually fixed above due north.

To locate it: connect the two end stars of the Big Dipper’s bowl (Merak to Dubhe) and extend that line ~5× onward to reach Polaris at the tip of the Little Dipper’s handle. When the Big Dipper sits low, the middle peak of Cassiopeia’s W points roughly across toward Polaris. Use arm’s-length hand rules to gauge sky angles: pinky width ≈ 1°, closed fist ≈ 10°, spread hand span ≈ 20°.`,
    terms: [
      {
        termSk: 'Star-hopping (skákanie po hviezdach)',
        termEn: 'Star-Hopping',
        defSk: 'Technika vyhľadávania slabších objektov na oblohe postupným presunom od jasných orientačných hviezd podľa geometrických tvarov.',
        defEn: 'Locating faint celestial objects by stepping sequentially from bright guide stars using geometric alignments.',
      },
      {
        termSk: 'Uhlová vzdialenosť',
        termEn: 'Angular Separation',
        defSk: 'Zdanlivý uhol na oblohe medzi dvoma objektmi meraný v stupňoch (°), uhlových minútach (′) a sekundách (″).',
        defEn: 'Apparent sky angle between two targets measured in degrees (°), arcminutes (′), and arcseconds (″).',
      },
    ],
    factsSk: [
      'Spln Mesiaca aj Slnko majú na našej oblohe uhlový priemer len približne 0,5° (30 uhlových minút), teda polovicu šírky natiahnutého malíčka.',
      'Polárka je v skutočnosti trojhviezda zložená z nadobra cefeidy Polaris Aa, sprievodcu Ab a vzdialenejšieho Polaris B.',
    ],
    factsEn: [
      'Both the full Moon and the Sun subtend only ~0.5° (30 arcminutes) in the sky—half the width of your pinky finger at arm’s length.',
      'Polaris is actually a triple star system dominated by a Cepheid supergiant.',
    ],
    taskSk: 'Natiahnutou rukou na oblohe zmerajte uhlovú vzdialenosť medzi Merakom a Dubhe (~5°) a overte 5-násobný krok (~28°) smerom k Polárke.',
    taskEn: 'At arm’s length under night sky, gauge the ~5° separation between Merak and Dubhe and trace ~5× that span to Polaris.',
    taskTarget: {
      page: 'pozorovanie-astrofotografia',
      observingSection: 'sprievodca',
      label: { sk: 'Otvoriť Pozorovacieho sprievodcu', en: 'Open Observing Guide' },
    },
    summarySk: 'Ukazovacie hviezdy Veľkého voza a odhad uhlov rukou umožnia spoľahlivú orientáciu na sever a presné zameranie montáže.',
    summaryEn: 'Big Dipper pointer stars and hand-angle rules give observers instant orientation toward true north.',
    nextSk: 'V lekcii 16 tento orientačný bod rozšírime na kompletný pojem nebeskej sféry, zenitu a poludníka.',
    nextEn: 'Next, in Lesson 16, we formalize the celestial sphere, zenith, and local meridian.',
    quiz: [
      {
        qSk: 'Ktoré tvrdenie o jasnosti Polárky je vedecky správne?',
        qEn: 'Which statement about Polaris’s apparent brightness is accurate?',
        correctSk: 'Nie je najjasnejšou hviezdou (má magnitúdu ~+2,0), vyniká však stálou polohou nad severom',
        correctEn: 'It is moderately bright (~+2.0 mag, ~48th brightest) and stands out for its fixed northern position',
        wrongSk: [
          'Je desaťkrát jasnejšia než Sírius i planéta Venuša',
          'Vidieť ju výlučne veľkým hvezdárskym ďalekohľadom',
          'Jej svetlo pochádza z odrazu zemskej atmosféry',
        ],
        wrongEn: [
          'It outshines Sirius and Venus tenfold',
          'It requires a large observatory telescope to detect',
          'Its glow is reflected light from Earth’s poles',
        ],
        expSk: 'Polárku si ľudia pletú s najjasnejšou hviezdou (Síriom), no na oblohe je ~48. v poradí.',
        expEn: 'People often confuse Polaris with Sirius, yet Polaris sits around 48th in apparent brightness.',
      },
      {
        qSk: 'Koľkonásobne musíte predĺžiť vzdialenosť medzi hviezdami Merak a Dubhe, aby ste narazili na Polárku?',
        qEn: 'How many times do you extend the Merak-to-Dubhe spacing to arrive at Polaris?',
        correctSk: 'Približne 5-krát smerom von z otvorenej časti voza',
        correctEn: 'Roughly 5 times outward from the open bowl',
        wrongSk: ['Presne 1-krát', 'Približne 25-krát', 'O 180° na opačnú stranu k južnému obzoru'],
        wrongEn: ['Exactly 1 time', 'About 25 times', '180° opposite toward the southern horizon'],
        expSk: 'Úsek Dubhe–Merak meria ~5,4°, päťnásobok ~27–28° vedie priamo k Polárke.',
        expEn: 'The ~5.4° gap multiplied fivefold covers the ~28° span straight to Polaris.',
      },
      {
        qSk: 'Aký uhol na oblohe približne pokrýva šírka malíčka na natiahnutej paži?',
        qEn: 'Roughly what angle on the sky is covered by your pinky finger held at arm’s length?',
        correctSk: 'Približne 1° (dvojnásobok priemeru splnu Mesiaca)',
        correctEn: 'Approximately 1° (twice the full Moon’s apparent diameter)',
        wrongSk: ['Približne 45°', 'Približne 0,01°', 'Celých 180°'],
        wrongEn: ['Approximately 45°', 'Approximately 0.01°', 'A full 180°'],
        expSk: 'Malíček zakryje ~1°, tri stredné prsty ~5° a zovretá päsť približne 10°.',
        expEn: 'Pinky width ≈ 1°, three middle fingers ≈ 5°, and a closed fist ≈ 10°.',
      },
    ],
  }),

  buildRichLesson({
    id: 16,
    courseId: 2,
    titleSk: 'Nebeská sféra a zenit',
    titleEn: 'The Celestial Sphere and Zenith',
    introSk: 'Pre ľahký opis smerov na oblohe si astronómovia predstavujú hviezdy premietnuté na obrovskú guľovú plochu okolo Zeme – nebeskú sféru.',
    introEn: 'To map directions effortlessly, astronomers project stars onto an imaginary vast sphere concentric with Earth—the celestial sphere.',
    objectivesSk: [
      'Definovať zenit, nadir, miestny horizont, miestny poludník a nebeský rovník.',
      'Vysvetliť horizontálne súradnice (azimut a výška nad obzorom).',
      'Pochopiť, prečo sú objekty v okolí zenitu najostrejšie pre pozorovanie ďalekohľadom.',
    ],
    objectivesEn: [
      'Define zenith, nadir, local horizon, local meridian, and celestial equator.',
      'Understand horizontal coordinates (azimuth and altitude).',
      'Explain why telescopic views are sharpest high near the zenith.',
    ],
    contentSk: `Nebeská sféra je užitočný geometrický model s ľubovoľne veľkým polomerom. Ak stojíte v Arnutovciach pod oblohou, nad vašou hlavou presne kolmo nahor sa nachádza zenit (výška h = +90°) a pod vašimi nohami na opačnej strane Zeme leží nadir (h = -90°).

Kružnica spájajúca severný bod obzoru, severný nebeský pól, zenit a južný bod obzoru sa nazýva miestny poludník (meridián). Keď planéta alebo hviezda prechádza miestnym poludníkom, dosahuje svoju najvyššiu výšku nad obzorom (kulminácia) a svetlo z nej prechádza cez najtenšiu možnú vrstvu zemskej atmosféry (najnižšia vzduchová hmota / airmass = 1 pri zenite, kým pri obzore je vzduchová hmota až ~38-krát hrubšia). Preto plánujeme fotenie a pozorovanie slabých galaxií vždy vysoko nad obzorom.`,
    contentEn: `The celestial sphere is a geometric projection framework centered on the observer or Earth. Directly overhead sits the zenith (altitude +90°), directly underfoot sits the nadir (-90°), and the great circle passing through north, zenith, and south forms the local meridian.

When an object crosses the local meridian (culmination), it attains maximum elevation and shines through the thinnest column of turbulent atmosphere (lowest airmass). Targets near the horizon suffer heavy extinction, reddening, and atmospheric dispersion.`,
    terms: [
      {
        termSk: 'Zenit a nadir',
        termEn: 'Zenith and Nadir',
        defSk: 'Zenit je bod priamo nad hlavou pozorovateľa (+90° výšky), nadir je opačný bod priamo pod nohami (-90°).',
        defEn: 'Zenith is the point directly overhead (+90° altitude); nadir is directly beneath (-90°).',
      },
      {
        termSk: 'Kulminácia',
        termEn: 'Meridian Transit / Culmination',
        defSk: 'Prechod nebeského telesa cez miestny poludník, kedy dosahuje najväčšiu výšku nad južným (resp. severným) obzorom.',
        defEn: 'Passage of a celestial object across the local meridian, reaching peak daily elevation.',
      },
    ],
    factsSk: [
      'Vzduchová hmota (airmass) rastie ako 1 / cos(z), kde z je uhlová vzdialenosť od zenitu – vo výške 30° nad obzorom už pozeráte cez dvojnásobne hrubú vrstvu vzduchu.',
      'Horizontálny systém (azimut 0°–360° a výška 0°–90°) je lokálny: dve mestá v tom istom okamihu namerajú tej istej hviezde iný azimut i výšku.',
    ],
    factsEn: [
      'Airmass scales roughly as 1/cos(zenith angle)—at 30° altitude you peer through twice the atmosphere as at zenith.',
      'Horizontal coordinates (azimuth and altitude) depend strictly on the observer’s location and time.',
    ],
    taskSk: 'V Plánovači pozorovaní vyberte dnešný objekt mesiaca a skontrolujte čas jeho kulminácie (najvyššej polohy nad obzorom).',
    taskEn: 'Open the Observing Planner and note the transit/culmination window when your selected target climbs highest.',
    taskTarget: {
      page: 'pozorovanie-astrofotografia',
      observingSection: 'planovac',
      label: { sk: 'Otvoriť Plánovač pozorovaní', en: 'Open Observing Planner' },
    },
    summarySk: 'Pozorovanie objektov pri kulminácii vysoko smerom k zenitu minimalizuje skreslenie zemskou atmosférou.',
    summaryEn: 'Observing targets near meridian culmination toward the zenith minimizes atmospheric distortion and extinction.',
    nextSk: 'Keďže horizontálne súradnice závisia od polohy a času, v lekcii 17 si predstavíme univerzálny rovníkový systém RA a Dec.',
    nextEn: 'Because horizontal coordinates vary with time and location, Lesson 17 introduces universal equatorial RA and Dec.',
    quiz: [
      {
        qSk: 'Prečo astronomické observatóriá prednostne snímajú galaxie v čase ich kulminácie vysoko nad obzorom?',
        qEn: 'Why do observatories prefer imaging faint galaxies near meridian culmination high above the horizon?',
        correctSk: 'Svetlo vtedy prechádza najtenšou vrstvou atmosféry s najmenším útlmom a turbulenciou',
        correctEn: 'Starlight traverses the thinnest atmospheric column, minimizing extinction and turbulence',
        wrongSk: [
          'V zenite prestáva pôsobiť gravitačná príťažlivosť Zeme na fotóny',
          'Galaxie vtedy žiaria v skutočnosti dvakrát silnejšie',
          'Pri obzore sú hviezdy bližšie ku Slnku',
        ],
        wrongEn: [
          'Earth’s gravity vanishes near the zenith',
          'Galaxies intrinsically double their luminosity at transit',
          'Stars near the horizon orbit closer to the Sun',
        ],
        expSk: 'Menšia vzduchová hmota znamená ostrejší obraz, vernejšie farby a výrazne menšie svetelné straty.',
        expEn: 'Lower airmass delivers sharper seeing, truer colors, and dramatically less atmospheric absorption.',
      },
      {
        qSk: 'Čo v sférickej astronómii označuje pojem „zenit“?',
        qEn: 'What does the term “zenith” refer to in spherical astronomy?',
        correctSk: 'Bod na nebeskej sfére kolmo nad hlavou pozorovateľa (výška +90°)',
        correctEn: 'The point on the celestial sphere directly overhead at +90° altitude',
        wrongSk: [
          'Najnižší bod za južným obzorom',
          'Miesto, kde ekliptika pretína severný pól',
          'Uhol medzi Polárkou a Mesiacom',
        ],
        wrongEn: [
          'The lowest point below the southern horizon',
          'Where the ecliptic intersects the North Pole',
          'The angle separating Polaris and the Moon',
        ],
        expSk: 'Zenit (+90°) tvorí najvyšší vrchol lokálneho obzoru pozorovateľa.',
        expEn: 'The zenith sits straight overhead at 90° elevation above the astronomical horizon.',
      },
      {
        qSk: 'Aký je hlavný nedostatok horizontálneho súradnicového systému (azimut a výška) pre hviezdne mapy?',
        qEn: 'What is the main limitation of horizontal coordinates (azimuth and altitude) for printed star charts?',
        correctSk: 'Súradnice každej hviezdy sa neustále menia s časom a polohou pozorovateľa na Zemi',
        correctEn: 'Every star’s coordinates continuously change with time and geographic location',
        wrongSk: [
          'Nedokáže zapísať výšku planét nad obzorom',
          'Funguje iba na južnej pologuli',
          'Výška nad obzorom sa meria v svetelných rokoch',
        ],
        wrongEn: [
          'It cannot express planetary altitudes',
          'It works exclusively in the Southern Hemisphere',
          'Altitude is measured in light-years',
        ],
        expSk: 'Preto katalógy objektov používajú pevné rovníkové súradnice RA a Dec pripútané k hviezdam.',
        expEn: 'Because alt-az values shift constantly, star catalogs rely on sky-fixed equatorial RA and Dec.',
      },
    ],
  }),

  buildRichLesson({
    id: 17,
    courseId: 2,
    titleSk: 'Súradnice rektascenzia (RA) a deklinácia (Dec)',
    titleEn: 'Right Ascension (RA) and Declination (Dec)',
    introSk: 'Rovníkové súradnice sú nebeskou obdobou zemepisnej dĺžky a šírky, vďaka ktorým má každá hviezda či hmlovina stálu adresu platnú kdekoľvek na Zemi.',
    introEn: 'Equatorial coordinates mirror terrestrial longitude and latitude on the sky, giving every star and nebula a universal address.',
    objectivesSk: [
      'Pochopiť význam rektascenzie (RA) v hodinách, minútach a sekundách (0h–24h).',
      'Pochopiť deklináciu (Dec) v stupňoch od nebeského rovníka (-90° až +90°).',
      'Aplikovať RA/Dec pri čítaní katalógov a nastavovaní montáže EQ3.',
    ],
    objectivesEn: [
      'Interpret Right Ascension (RA) in hours, minutes, and seconds (0h–24h).',
      'Interpret Declination (Dec) in degrees from the celestial equator (-90° to +90°).',
      'Apply RA/Dec when reading catalogs and operating equatorial mounts.',
    ],
    contentSk: `Aby mohli astronómovia v Arnutovciach aj v Čile zdieľať presnú polohu tej istej galaxie, premietame na nebeskú sféru rovník a póly Zeme:
- Deklinácia (Dec, δ) je nebeská obdoba zemepisnej šírky. Nebeský rovník má δ = 0°, severný nebeský pól +90° a južný pól -90°. Napríklad Veľká hmlovina v Orióne (M42) leží na δ ≈ -05° 23′.
- Rektascenzia (RA, α) je obdobou zemepisnej dĺžky, no namiesto stupňov sa vyjadruje v časových jednotkách od 0h do 24h smerom na východ (1 hodina RA = 15° na oblohe, pretože 360° / 24 h = 15°/h). Nultý bod (0h 00m) leží v jarnom bode – mieste, kde Slnko pri jarnej rovnodennosti prekračuje nebeský rovník na sever.`,
    contentEn: `Projecting Earth’s equator and poles onto the sky yields universal equatorial coordinates:
- Declination (Dec, δ) parallels latitude, spanning -90° (South Celestial Pole) through 0° (Celestial Equator) to +90° (North Celestial Pole).
- Right Ascension (RA, α) parallels longitude, measured eastward from the vernal equinox in hours, minutes, and seconds from 0h to 24h (1 hour RA = 15° along the equator).`,
    terms: [
      {
        termSk: 'Rektascenzia (RA / α)',
        termEn: 'Right Ascension (RA / α)',
        defSk: 'Nebeská uhlová súradnica meraná východne od jarného bodu v časovej miere 0h až 24h.',
        defEn: 'Celestial eastward angular coordinate measured from the vernal equinox in hours 0h to 24h.',
      },
      {
        termSk: 'Deklinácia (Dec / δ)',
        termEn: 'Declination (Dec / δ)',
        defSk: 'Uhlová vzdialenosť telesa severne (+) alebo južne (-) od nebeského rovníka (-90° až +90°).',
        defEn: 'Angular distance north (+) or south (-) of the celestial equator (-90° to +90°).',
      },
    ],
    factsSk: [
      'Jedna hodina rektascenzie zodpovedá na nebeskom rovníku presne 15°, avšak pri vysokých deklináciách sa kružnice zužujú faktorom cos(δ).',
      'Štandardné katalógy udávajú súradnice pre referenčnú epochu J2000.0 (stav osi Zeme z 1. januára 2000).',
    ],
    factsEn: [
      'One hour of RA spans 15° along the celestial equator, narrowing by cos(δ) toward the poles.',
      'Modern sky catalogs reference standard epoch J2000.0 (Earth’s axis orientation on Jan 1, 2000).',
    ],
    taskSk: 'V Astronomickom atlase skontrolujte presné súradnice RA a Dec hmloviny M42 (Orión) a galaxie M31 (Andromeda).',
    taskEn: 'Look up the exact J2000 RA and Dec coordinates of M42 (Orion Nebula) and M31 (Andromeda) in the Astronomical Atlas.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaHubMode: 'atlas',
      label: { sk: 'Otvoriť Atlas súradníc', en: 'Open Coordinate Atlas' },
    },
    summarySk: 'Rovníkové súradnice RA a Dec tvoria globálnu adresu objektov na oblohe, na ktorej pracujú všetky paralelné montáže a katalógy.',
    summaryEn: 'Equatorial RA and Dec form a universal celestial coordinate system underlying all sky catalogs and equatorial mounts.',
    nextSk: 'V lekcii 18 zistíme, prečo sa tieto súradnice predsa len pomaly posúvajú po tisícročia vplyvom precesie zemskej osi.',
    nextEn: 'In Lesson 18, we examine sidereal time and why axial precession slowly shifts these coordinates over millennia.',
    quiz: [
      {
        qSk: 'Koľkým uhlovým stupňom na nebeskom rovníku zodpovedá rozdiel 1 hodiny v rektascenzii (RA)?',
        qEn: 'How many angular degrees along the celestial equator equal 1 hour of Right Ascension?',
        correctSk: 'Presne 15°',
        correctEn: 'Exactly 15°',
        wrongSk: ['1°', '24°', '60°'],
        wrongEn: ['1°', '24°', '60°'],
        expSk: 'Plný kruh 360° rozdelený na 24 hodín rektascenzie dáva presne 15° na hodinu.',
        expEn: '360° divided across 24 hours of RA equals exactly 15° per hour.',
      },
      {
        qSk: 'Aký je povolený rozsah hodnôt pre deklináciu (Dec)?',
        qEn: 'What is the valid range of Declination (Dec) coordinates?',
        correctSk: 'Od -90° (južný nebeský pól) do +90° (severný nebeský pól)',
        correctEn: 'From -90° (South Celestial Pole) to +90° (North Celestial Pole)',
        wrongSk: ['Od 0 h do 24 h', 'Od 0° do 360°', 'Od -180° do +180°'],
        wrongEn: ['0h to 24h', '0° to 360°', '-180° to +180°'],
        expSk: 'Rovnako ako zemepisná šírka má rozsah -90° až +90°, pričom 0° je rovník.',
        expEn: 'Just like latitude, declination runs from -90° at the south pole through 0° to +90° north.',
      },
      {
        qSk: 'Prečo má Polárka deklináciu približne +89° 15′, no stále leží takmer na tom istom mieste oblohy?',
        qEn: 'What does Polaris’s declination of ~+89° 15′ signify?',
        correctSk: 'Nachádza sa menej než jeden stupeň od severného nebeského pólu (+90°)',
        correctEn: 'It lies less than one degree from the North Celestial Pole (+90°)',
        wrongSk: [
          'Leží priamo na rovníku oblohy',
          'Je viditeľná výlučne z južnej pologule',
          'Nachádza sa 89 svetelných rokov pod ekliptikou',
        ],
        wrongEn: [
          'It lies directly on the celestial equator',
          'It is only visible from southern latitudes',
          'It sits 89 light-years below the ecliptic',
        ],
        expSk: 'Deklinácia +89°15′ znamená vzdialenosť len 45 uhlových minút od pólu (+90°).',
        expEn: 'A declination of +89°15′ places it merely 45 arcminutes from the +90° pole.',
      },
    ],
  }),

  buildRichLesson({
    id: 18,
    courseId: 2,
    titleSk: 'Hviezdny čas a precesia zemskej osi',
    titleEn: 'Sidereal Time and Axial Precession',
    introSk: 'Zemská os nie je v priestore navždy zamrznutá – podobne ako roztočený vĺčik opisuje pomalý kužeľ s periódou 25 772 rokov.',
    introEn: 'Earth’s spin axis is not permanently frozen in space; like a spinning top, it traces a slow cone every 25,772 years.',
    objectivesSk: [
      'Definovať miestny hviezdny čas (LST) ako rektascenziu na miestnom poludníku.',
      'Vysvetliť príčinu a periódu lunisolárnej precesie zemskej osi.',
      'Uvedomiť si zmenu polárnej hviezdy v minulosti a budúcnosti (Thuban, Polárka, Vega).',
    ],
    objectivesEn: [
      'Define Local Sidereal Time (LST) as the RA currently transiting the meridian.',
      'Explain the gravitational cause and 25,772-year period of axial precession.',
      'Trace how the North Star shifts across millennia (Thuban, Polaris, Vega).',
    ],
    contentSk: `Miestny hviezdny čas (LST – Local Sidereal Time) sa priamo rovná rektascenzii hviezd, ktoré v danom okamihu práve kulminujú na miestnom poludníku. Ak je hviezdny čas 05h 35m, znamená to, že slávna hmlovina v Orióne (RA ≈ 05h 35m) stojí najvyššie nad južným obzorom!

Zem má v dôsledku rotácie mierne vypuklý rovník. Gravitačný ťah Slnka a Mesiaca na túto rovníkovú výduť vytvára krútiaci moment, ktorý spôsobuje tzv. precesiu zemskej osi – pomalý kužeľový pohyb osi so sklonom ~23,4° raz za 25 772 rokov (Platónsky rok). Preto sa jarný bod pomaly posúva a mení sa aj polárna hviezda: pred 4 500 rokmi bola polárkou hviezda Thuban v Drakovi, dnes je ňou Polárka a okolo roku 14 000 n. l. prevezme úlohu jasná hviezda Vega v Lýre.`,
    contentEn: `Local Sidereal Time (LST) equals the Right Ascension currently crossing the observer’s meridian: when LST reaches 05h 35m, the Orion Nebula (RA 05h 35m) culminates due south.

Meanwhile, solar and lunar gravity pulling on Earth’s equatorial bulge induces lunisolar axial precession—wobbling Earth’s tilted axis around a cone every ~25,772 years. Consequently, the vernal equinox drifts backward along the zodiac, shifting the North Star from Thuban (ancient Egypt) to Polaris today, and Vega around 14,000 CE.`,
    terms: [
      {
        termSk: 'Miestny hviezdny čas (LST)',
        termEn: 'Local Sidereal Time (LST)',
        defSk: 'Hodinový uhol jarného bodu; číselne sa rovná rektascenzii (RA) objektov práve prechádzajúcich miestnym poludníkom.',
        defEn: 'Hour angle of the vernal equinox, numerically equal to the Right Ascension transiting the local meridian.',
      },
      {
        termSk: 'Precesia zemskej osi',
        termEn: 'Axial Precession',
        defSk: 'Pomalý kužeľový pohyb zemskej rotačnej osi s periódou ~25 772 rokov vyvolaný gravitáciou Slnka a Mesiaca.',
        defEn: 'Slow ~25,772-year conical wobble of Earth’s rotation axis driven by solar and lunar tidal torques.',
      },
    ],
    factsSk: [
      'Jarný bod sa za posledných dvetisíc rokov precesiou posunul zo súhvezdia Barana (Aries) do súhvezdia Rýb (Pisces).',
      'Okrem hlavnej precesie os jemne kmitá s periódou 18,6 roka – tento jav nazývame nutácia.',
    ],
    factsEn: [
      'Over the past two millennia, precession shifted the vernal equinox out of Aries and into Pisces.',
      'Superimposed on precession is a smaller 18.6-year nodding wobble called nutation.',
    ],
    taskSk: 'V Encyklopédii vyhľadajte súhvezdie Lýra (Vega) a Drak (Thuban) a porovnajte ich polohu na severnej oblohe oproti Polárke.',
    taskEn: 'Check Lyra (Vega) and Draco (Thuban) in the Encyclopedia Atlas to trace the future and past North Stars relative to Polaris.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaHubMode: 'atlas',
      label: { sk: 'Pozrieť v Astronomickom atlase', en: 'Open in Astronomical Atlas' },
    },
    summarySk: 'Hviezdny čas určuje kulmináciu súradníc RA a precesia mení smerovanie zemskej osi v 25 772-ročnom cykle.',
    summaryEn: 'Sidereal time tracks meridian transits by RA while axial precession cycles Earth’s pole every ~25,772 years.',
    nextSk: 'Keď už vieme nájsť objekty v čase aj priestore, v lekcii 19 posúdime kvalitu oblohy pomocou Bortleovej stupnice.',
    nextEn: 'Now that we can pinpoint targets in time and sky coordinates, Lesson 19 evaluates sky darkness via the Bortle scale.',
    quiz: [
      {
        qSk: 'Čomu sa vždy rovná aktuálny miestny hviezdny čas (LST)?',
        qEn: 'What celestial coordinate directly equals the current Local Sidereal Time (LST)?',
        correctSk: 'Rektascenzii (RA) objektov, ktoré práve kulminujú na miestnom poludníku',
        correctEn: 'The Right Ascension (RA) currently transiting the local meridian',
        wrongSk: [
          'Deklinácii Mesiaca v daný deň',
          'Svetovému času UTC v Greenwichi',
          'Výške Slnka na južnom obzore',
        ],
        wrongEn: [
          'Current lunar Declination',
          'Greenwich Mean Time regardless of longitude',
          'Altitude of the Sun above the horizon',
        ],
        expSk: 'Pozorovateľ tak okamžite vie, ktoré objekty katalógu (podľa ich RA) sa práve nachádzajú v najlepšej polohe na juhu.',
        expEn: 'Knowing LST instantly tells an observer which RA strip of the catalog is culminating highest.',
      },
      {
        qSk: 'Ako dlho trvá jeden celý cyklus precesie zemskej osi (tzv. Platónsky rok)?',
        qEn: 'Roughly how long does one full cycle of Earth’s axial precession take?',
        correctSk: 'Približne 25 772 rokov',
        correctEn: 'Approximately 25,772 years',
        wrongSk: ['365,25 dňa', 'Približne 11 rokov', 'Presne 1 000 rokov'],
        wrongEn: ['365.25 days', 'Approximately 11 years', 'Exactly 1,000 years'],
        expSk: 'Kužeľový pohyb osi je pomalý, posunie jarný bod asi o 50,3 uhlovej sekundy za rok.',
        expEn: 'Precession advances slowly at ~50.3 arcseconds per year, completing a full circle in ~25,772 years.',
      },
      {
        qSk: 'Ktorá jasná hviezda bude v dôsledku precesie blízko severného nebeského pólu okolo roku 14 000 n. l.?',
        qEn: 'Which bright star will serve near the North Celestial Pole around 14,000 CE due to precession?',
        correctSk: 'Vega (α Lyrae)',
        correctEn: 'Vega (α Lyrae)',
        wrongSk: ['Sírius (α Canis Majoris)', 'Betelgeuze (α Orionis)', 'Aldebaran (α Tauri)'],
        wrongEn: ['Sirius (α Canis Majoris)', 'Betelgeuse (α Orionis)', 'Aldebaran (α Tauri)'],
        expSk: 'Kruh precesie s polomerom ~23,4° prechádza blízkosťou jasnej Vegy v Lýre.',
        expEn: 'The ~23.4° precession circle sweeps within a few degrees of bright Vega in Lyra.',
      },
    ],
  }),

  buildRichLesson({
    id: 19,
    courseId: 2,
    titleSk: 'Svetelné znečistenie a Bortleova stupnica',
    titleEn: 'Light Pollution and the Bortle Scale',
    introSk: 'Umelé osvetlenie rozptýlené v atmosfére vytvára svetelný závoj, ktorý prekrýva slabé galaxie a hmloviny.',
    introEn: 'Artificial illumination scattered by atmospheric aerosols creates skyglow that drowns out faint galaxies and nebulae.',
    objectivesSk: [
      'Rozlíšiť triedy 1 až 9 Bortleovej stupnice kvality nočnej oblohy.',
      'Pochopiť, prečo nesprávne tienené modrobiele LED svetlá škodia astronómii i prírode najviac.',
      'Zhodnotiť prínos tmavej vidieckej oblohy v lokalite ako Arnutovce oproti mestám.',
    ],
    objectivesEn: [
      'Distinguish classes 1 through 9 on the Bortle dark-sky scale.',
      'Explain why unshielded blue-rich LED lighting degrades skies and ecology most severely.',
      'Compare rural skies like Arnutovce against urban light domes.',
    ],
    contentSk: `John E. Bortle vytvoril v roku 2001 deväťstupňovú škálu kvality oblohy:
- Trieda 1–2 (vynikajúco tmavá obloha): zvieratníkové svetlo je zreteľné, Mliečna cesta vrhá jemné tiene na bielu plochu a voľným okom vidieť hviezdy do +7,1 mag (napr. Park tmavej oblohy Poloniny).
- Trieda 4 (vidiecka/prechodná obloha, typická pre čistejšie obce ako Arnutovce mimo svetelných kupol miest): viditeľnosť Mliečnej cesty je dobrá, limitná magnitúda okolo +6,0 až +6,4, pri obzore sú len vzdialené svetelné kupoly miest.
- Trieda 8–9 (stredy veľkomiest): vidieť len Mesiac, planéty a pár desiatok najjasnejších hviezd (limit pod +4,0 mag).

Fyzikálne najhoršie pôsobí studené modrobiele LED svetlo (nad 4000 K), pretože krátke modré vlnové dĺžky sa v atmosfére rozptyľujú Rayleighovým rozptylom omnoho silnejšie než teplé jantárové svetlo (2200–2700 K). Riešením je plné tienenie svietidiel smerom nadol, nižšia farebná teplota a časové stlmovanie.`,
    contentEn: `Introduced by John E. Bortle in 2001, the nine-level Bortle scale rates night-sky darkness:
- Class 1–2: pristine dark skies with zodiacal band visibility and naked-eye stars beyond +7.1 mag.
- Class 4 (rural/transition skies like quieter villages around Arnutovce): rich Milky Way structure overhead, limiting magnitude ~+6.0 to +6.4, faint city domes near the horizon.
- Class 8–9 (inner city): skyglow reduces visible stars to a few dozen.

Unshielded blue-rich LEDs (>4000 K) scatter dramatically stronger via Rayleigh scattering than warm shielded amber fixtures (<2700 K), harming dark adaptation, wildlife, and sky visibility.`,
    terms: [
      {
        termSk: 'Bortleova stupnica (Bortle 1–9)',
        termEn: 'Bortle Scale (1–9)',
        defSk: 'Deväťstupňová pozorovacia škála kvality tmavej oblohy od 1 (dokonale tmavá) po 9 (centrum veľkomesta).',
        defEn: 'Nine-step observational darkness scale from Class 1 (pristine dark sky) to Class 9 (inner-city core).',
      },
      {
        termSk: 'Rayleighov rozptyl',
        termEn: 'Rayleigh Scattering',
        defSk: 'Silný rozptyl krátkovlnného (modrého) svetla na molekulách plynov v atmosfére, príčina modrej dennej oblohy aj silného nočného svetelného závoja.',
        defEn: 'Preferential atmospheric scattering of short blue wavelengths, driving both blue daytime skies and intense urban skyglow.',
      },
    ],
    factsSk: [
      'Až 80 % populácie sveta a vyše 99 % obyvateľov USA a Európy žije pod svetelne znečistenou oblohou.',
      'Prechod zo starej pouličnej lampy na správne tienené LED s farebnou teplotou ≤ 2700 K výrazne znižuje svetelný smog nad obzorom.',
    ],
    factsEn: [
      'Over 80% of humanity—and >99% of Europe and the US—lives beneath light-polluted skies.',
      'Shielded, warm-spectrum (≤2700 K) lighting pointed strictly downward drastically cuts wasted skyglow.',
    ],
    taskSk: 'V sekcii Svetelné znečistenie si overte klasifikáciu Bortle pre okolie Arnutoviec a zistite tri jednoduché zásady správneho vonkajšieho svietenia.',
    taskEn: 'Open Light Pollution under Observing to check Bortle context around Arnutovce and review three dark-sky lighting practices.',
    taskTarget: {
      page: 'pozorovanie-astrofotografia',
      observingSection: 'svetelne-znecistenie',
      label: { sk: 'Otvoriť Svetelné znečistenie', en: 'Open Light Pollution' },
    },
    summarySk: 'Bortleova stupnica hodnotí tmavosť oblohy; tienené teplé svetlá vracajú hmloviny a Mliečnu cestu späť nad hlavu.',
    summaryEn: 'The Bortle scale quantifies darkness, while full shielding and warm spectra restore faint nebulae overhead.',
    nextSk: 'V poslednej lekcii Kurzu 2 pripravíme telo, zrak i techniku na prvé úspešné nočné pozorovanie.',
    nextEn: 'In the final lesson of Course 2, we prepare eyes, thermal adaptation, and gear for your first night session.',
    quiz: [
      {
        qSk: 'Ktoré osvetlenie vytvára v atmosfére najsilnejší rušivý svetelný závoj (skyglow)?',
        qEn: 'Which type of outdoor lighting produces the worst atmospheric skyglow?',
        correctSk: 'Netienené svietidlá so studeným modrobielym svetlom (4000 K – 6500 K) svietiace aj nad horizont',
        correctEn: 'Unshielded cool blue-white fixtures (4000K–6500K) emitting light above the horizon',
        wrongSk: [
          'Plne tienené teplé svietidlá s teplotou 2200 K mieriace iba k zemi',
          'Červené čelovky astronómov s najnižším výkonom',
          'Infračervené žiarenie ďalekohľadov',
        ],
        wrongEn: [
          'Fully shielded warm 2200K lights aimed strictly downward',
          'Dim red astronomer headlamps',
          'Infrared glow from telescope optics',
        ],
        expSk: 'Krátke modré vlny podliehajú silnému Rayleighovmu rozptylu a svetlo vysielané nahor priamo oslepuje oblohu.',
        expEn: 'Blue wavelengths scatter intensely and uplight goes straight into atmospheric aerosols.',
      },
      {
        qSk: 'Čo znamená trieda Bortle 1 na Bortleovej stupnici?',
        qEn: 'What does Bortle Class 1 represent?',
        correctSk: 'Najkvalitnejšia prírodne tmavá obloha bez svetelných kupol s Mliečnou cestou vrhajúcou jemné tiene',
        correctEn: 'Pristine natural dark sky with no light domes, where the Milky Way casts faint shadows',
        wrongSk: [
          'Najhoršie presvetlené centrum veľkomesta',
          'Stav úplne zamračenej oblohy pred dažďom',
          'Hodnota oblačnosti 10 %',
        ],
        wrongEn: [
          'Brightest inner-city core skyglow',
          'Overcast pre-rain sky condition',
          '10% cloud cover percentage',
        ],
        expSk: 'Bortle 1 je najtmavšia možná obloha; Bortle 9 je centrum veľkomesta.',
        expEn: 'Class 1 marks the darkest possible site while Class 9 represents inner-city skyglow.',
      },
      {
        qSk: 'Aké farebné spektrum osvetlenia je najšetrnejšie k nočnej oblohe aj ľudskému spánku?',
        qEn: 'Which lighting spectrum best protects both night skies and human circadian sleep?',
        correctSk: 'Teplé jantárové svetlo (pod 2700 K) so zakrytou hornou pologuľou',
        correctEn: 'Warm amber lighting (<2700 K) inside full-cutoff downward shields',
        wrongSk: [
          'Extrémne silné biele LED reflektory 6500 K bez krytu',
          'Ultrafialové výbojky na strechách budov',
          'Lasery smerované do zenitu',
        ],
        wrongEn: [
          'High-output unshielded 6500K floodlights',
          'Rooftop ultraviolet lamps',
          'Zenith-pointing laser arrays',
        ],
        expSk: 'Teplé jantárové svetlo potláča modrú zložku rozptyľujúcu sa v atmosfére a nenarušuje nočný zrak ani produkciu melatonínu.',
        expEn: 'Warm lighting minimizes blue Rayleigh scattering and preserves melatonin and night vision.',
      },
    ],
  }),

  buildRichLesson({
    id: 20,
    courseId: 2,
    titleSk: 'Ako sa pripraviť na prvé nočné pozorovanie',
    titleEn: 'Preparing for Your First Night Observation',
    introSk: 'Úspech pod hviezdami tvorí z 80 % príprava ešte pred zotmením: adaptácia zraku na tmu, teplotné vyrovnanie optiky a plán pozorovania.',
    introEn: 'Successful stargazing relies 80% on preparation before dark: dark adaptation, thermal equilibration of optics, and an observing plan.',
    objectivesSk: [
      'Pochopiť fyziológiu adaptácie oka na tmu (tyčinky, rodopsín a červené svetlo).',
      'Využiť techniku bočného videnia (averted vision) pri hľadaní slabých objektov.',
      'Pripraviť vrstvené teplé oblečenie, termálnu aklimatizáciu optiky a pozorovací denník.',
    ],
    objectivesEn: [
      'Understand retinal dark adaptation (rod cells, rhodopsin, and red light).',
      'Use averted vision to boost faint-object sensitivity.',
      'Plan warm layers, telescope cool-down, and observing log notes.',
    ],
    contentSk: `Ľudské oko využíva čapíky (pre farby a ostré detaily za dňa) a tyčinky (pre čiernobiele videnie za šera a tmy). Keď vyjdete z osvetlenej miestnosti do tmy, sietnica potrebuje 25 až 40 minút na plnú tvorbu zrakového pigmentu rodopsínu. Stačí jediný pohľad do bieleho displeja smartfónu alebo bielej baterky a chemická zásoba rodopsínu sa okamžite rozpadne! Preto používame iba slabé červené svetlo (okolo 630–660 nm), ktoré tyčinky takmer neregistrujú.

Skvelým trikom pokročilých pozorovateľov je bočné videnie (averted vision): stred sietnice (žltá škvrna) je plný čapíkov, ktoré sú v tme slepé. Ak sa pozriete mierne vedľa slabej hmloviny, jej svetlo dopadne na okraj sietnice bohatý na tyčinky a objekt zrazu zreteľne vynikne! Nezabudnite ani na teplejšie oblečenie než na bežnú prechádzku (v noci stojíte bez pohybu) a na vyloženie ďalekohľadu 30 minút pred pozorovaním, aby zrkadlo vychladlo na teplotu vzduchu.`,
    contentEn: `Human vision splits between color-sensitive cones and ultra-sensitive twilight/night rods. Full dark adaptation takes 25–40 minutes as rhodopsin builds in rod cells; a single glance at a white phone screen bleaches rhodopsin instantly, so observers stick exclusively to dim deep-red light.

Because the central fovea lacks rods, astronomers apply averted vision—looking slightly beside a faint nebula so photons land on rod-rich peripheral retina. Combine this with extra thermal clothing layers, a telescope cool-down period (~30 min), and a written logbook.`,
    terms: [
      {
        termSk: 'Bočné videnie (averted vision)',
        termEn: 'Averted Vision',
        defSk: 'Technika pozerania mierne vedľa slabého objektu, aby svetlo dopadlo na okraj sietnice s najvyššou hustotou citlivých tyčiniek.',
        defEn: 'Looking slightly off-target so faint light falls onto rod-dense peripheral retina rather than the central fovea.',
      },
      {
        termSk: 'Adaptácia na tmu',
        termEn: 'Dark Adaptation',
        defSk: 'Biochemický proces obnovy rodopsínu v tyčinkách sietnice trvajúci ~30 minút v tme, ničený bielym alebo modrým svetlom.',
        defEn: 'Biochemical regeneration of rhodopsin over ~30 minutes in darkness, rapidly ruined by white or blue light.',
      },
    ],
    factsSk: [
      'Po 30 minútach úplnej tmy sa citlivosť ľudského oka zvýši v porovnaní s denným svetlom viac než 10 000-krát.',
      'Prúdenie teplého vzduchu v nevytemperovanom tubuse ďalekohľadu dokáže úplne rozmazať jemné oblačné pásy Jupitera.',
    ],
    factsEn: [
      'After 30 minutes in complete darkness, human retinal sensitivity boosts more than 10,000-fold.',
      'Warm air currents inside an uncooled telescope tube easily smear fine planetary belts on Jupiter.',
    ],
    taskSk: 'Skontrolujte dnešnú predpoveď seeingu a oblačnosti pre Arnutovce v sekcii Podmienky a naplánujte si krátky 3-objektový zoznam na pozorovanie.',
    taskEn: 'Check tonight’s cloud cover and seeing conditions under Observing Conditions and draft a 3-target starter list.',
    taskTarget: {
      page: 'pozorovanie-astrofotografia',
      observingSection: 'podmienky',
      label: { sk: 'Pozrieť Pozorovacie podmienky', en: 'Open Observing Conditions' },
    },
    summarySk: 'Chránená adaptácia na tmu, červené svetlo, bočné videnie a vytemperovaný ďalekohľad tvoria základ dobrého pozorovania.',
    summaryEn: 'Protecting dark adaptation with red light, using averted vision, and cooling optics ensure a rewarding night.',
    nextSk: 'V kurze 3 opustíme Zem a prejdeme postupne všetky svety našej Slnečnej sústavy od Slnka po Kuiperov pás.',
    nextEn: 'In Course 3, we leave Earth for a complete planetary tour from the Sun out to the Kuiper Belt.',
    quiz: [
      {
        qSk: 'Prečo používajú pozorovatelia pri práci s mapou oblohy v noci slabé červené svetlo namiesto bieleho?',
        qEn: 'Why do observers read star charts under dim red light instead of white flashlights?',
        correctSk: 'Červené svetlo neničí chemický pigment rodopsín, čím chráni 30-minútovú adaptáciu tyčiniek na tmu',
        correctEn: 'Dim red light minimizes bleaching of rhodopsin, preserving 30-minute dark adaptation in rods',
        wrongSk: [
          'Červené svetlo sa neodráža od papiera smerom k ďalekohľadu',
          'Biele svetlo je na oblohe neviditeľné pre ľudské oko',
          'Červená farba opticky zväčšuje priemer objektívu',
        ],
        wrongEn: [
          'Red light never reflects off paper toward optics',
          'White light cannot stimulate human vision at night',
          'Red light optically magnifies telescope aperture',
        ],
        expSk: 'Tyčinky v oku sú najmenej citlivé na dlhovlnné červené svetlo, takže adaptácia na slabé hmloviny zostáva zachovaná.',
        expEn: 'Rod cells are far less sensitive to long-wavelength red light, sparing dark adaptation.',
      },
      {
        qSk: 'Ako funguje technika bočného videnia (averted vision)?',
        qEn: 'How does the averted vision technique work?',
        correctSk: 'Pozeráme mierne vedľa slabého objektu, čím jeho obraz nasmerujeme na citlivejšie tyčinky mimo stredu sietnice',
        correctEn: 'Looking slightly beside a faint target directs photons onto more sensitive peripheral rod cells',
        wrongSk: [
          'Otáčame ďalekohľad o 90° mimo pozorovaného súhvezdia',
          'Zavrieme obe oči a predstavujeme si objekt v pamäti',
          'Pozorujeme výlučne bez použitia okulára',
        ],
        wrongEn: [
          'Pointing the telescope 90° away from the constellation',
          'Closing both eyes to recall the object from memory',
          'Removing the eyepiece during high-power views',
        ],
        expSk: 'Centrum pohľadu (fovea) má prevažne čapíky necitlivé v tme; okraj sietnice má vysokú hustotu tyčiniek.',
        expEn: 'The central fovea contains cones that struggle in darkness, whereas surrounding retina abounds with rods.',
      },
      {
        qSk: 'Prečo treba zrkadlový ďalekohľad vyložiť von aspoň 20–30 minút pred samotným pozorovaním?',
        qEn: 'Why should a reflecting telescope sit outdoors for 20–30 minutes before viewing?',
        correctSk: 'Aby sa zrkadlo a vzduch v tubuse tepelne vyrovnali s okolím a zmizlo vnútorné vlnenie obrazu',
        correctEn: 'So the mirror and tube air reach thermal equilibrium, eliminating internal tube air currents',
        wrongSk: [
          'Aby zrkadlo stihlo absorbovať vlhkosť z rosy',
          'Aby sa zväčšila ohnisková vzdialenosť o polovicu',
          'Aby sa v noci nabilo slnečnou energiou',
        ],
        wrongEn: [
          'To allow dew to coat the mirror intentionally',
          'To double the effective focal length',
          'To solar-charge the glass substrate',
        ],
        expSk: 'Teplotný rozdiel vytvára v tubuse teplé stúpajúce prúdy, ktoré rozostrujú planéty a dvojhviezdy.',
        expEn: 'Temperature differences generate convective plumes inside the tube that severely blur fine details.',
      },
    ],
  }),
];
