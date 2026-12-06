import { AcademyLesson } from '../../types/academy';
import { buildRichLesson } from '../academyLessonFactory';

export const COURSE_07_08_LESSONS: AcademyLesson[] = [
  // =========================================================================
  // KURZ 7: Galaxie a kozmológia (Lekcie 61 - 70)
  // =========================================================================
  buildRichLesson({
    id: 61,
    courseId: 7,
    titleSk: 'Mliečna cesta a jej špirálové ramená',
    titleEn: 'The Milky Way and Its Spiral Arms',
    introSk: 'Naša domovská galaxia je dynamická špirálová štruktúra s priečkou, v ktorej sa ramená neotáčajú ako pevné lúče kolesa, ale ako hustotné vlny.',
    introEn: 'Our home Milky Way is a barred spiral ecosystem whose arms are not rigid spokes, but luminous density waves sweeping through orbiting gas and stars.',
    objectivesSk: [
      'Popísať hlavné časti Mliečnej cesty: centrálna priečka a výduť, tenký a hrubý disk, špirálové ramená a sférické halo.',
      'Vysvetliť teóriu hustotných vĺn pre pretrvávanie špirálových ramien bez ich navinutia.',
      'Identifikovať hlavné ramená (Perzeovo, Štít–Kentaur a lokálne rameno Orióna).',
    ],
    objectivesEn: [
      'Map major Milky Way components: central bar and bulge, thin/thick disks, spiral arms, and halo.',
      'Explain spiral density-wave theory solving the winding problem.',
      'Locate the Perseus Arm, Scutum–Centaurus Arm, and our local Orion Spur.',
    ],
    contentSk: `Mliečna cesta je veľká špirálová galaxia s priečkou (typ SBbc) s odhadovaným počtom 100 až 400 miliárd hviezd. Z boku vyzerá ako plochý disk s centrálnou výduťou a tenkým prachovým pásom uprostred, obklopený sférickým halom starých hviezd a guľových kôp. Slnko sa pohybuje po približne kruhovej dráhe rýchlosťou ~220–230 km/s vo vzdialenosti ~26 000 svetelných rokov od centra (jeden obeh = ~225–250 miliónov rokov).

Prečo sa ramená galaxie pri miliardách rokov rotácie pevne nezvinuli ako špagát na cievke? Podľa teórie hustotných vĺn (Lin a Shu) ramená nie sú trvalou skupinou tých istých hviezd, ale miestami pomalšej gravitačnej premávky – ako dopravná zápcha na diaľnici! Keď do hustejšej vlny vstúpia chladné oblaky plynu, stlačia sa a bleskovo tam zapália nové krátkožijúce modré O a B hviezdy a emisné hmloviny, ktoré rameno jasne osvetlia skôr, než hviezdy odputujú ďalej. Dve hlavné ramená (Perzeovo a Štít–Kentaur) vybiehajú z koncov centrálnej priečky; Slnko sídli v menšom úseku zvanom Rameno Orióna.`,
    contentEn: `The Milky Way is a large barred spiral galaxy (SBbc) housing 100–400 billion stars. Edge-on, it spans a thin star-and-dust disk, central bulge, and extended spherical halo. Our Sun orbits at ~220–230 km/s roughly 26,000 light-years out, taking ~225–250 million years per galactic orbit.

Rather than rigid rotating spokes that would quickly wind tightly, spiral arms behave as gravitational density waves—cosmic traffic jams. As interstellar clouds enter a density wave, compression sparks bursts of luminous short-lived O and B stars and glowing H II nebulae that illuminate the spiral crest before stars exit onward. Two primary arms (Perseus and Scutum–Centaurus) anchor at the central bar, while our Solar System travels inside the Orion Spur.`,
    terms: [
      {
        termSk: 'Hustotná vlna (Density Wave)',
        termEn: 'Spiral Density Wave',
        defSk: 'Gravitačná vlna stlačeného plynu a hviezd v galaktickom disku, ktorá vyvoláva vznik jasných mladých modrých hviezd pozdĺž špirálových ramien.',
        defEn: 'Gravitational compression wave propagating through a galactic disk, triggering bright newborn stars along spiral crests.',
      },
      {
        termSk: 'Rameno Orióna',
        termEn: 'Orion Spur (Local Arm)',
        defSk: 'Menšie špirálové rameno (~10 000 ly dlhé) medzi hlavným ramenom Perzea a ramenom Strelca, v ktorom sa nachádza Slnko.',
        defEn: 'Minor spiral arm bridging the Perseus and Sagittarius arms where our Solar System resides.',
      },
    ],
    factsSk: [
      'Rádiové merania veľmi dlhou základňou (VLBI) a dáta zo sondy ESA Gaia ukázali, že Rameno Orióna je mohutnejšie a dlhšie, než sa v starších učebniciach predpokladalo.',
      'Pretože prach v rovine disku blokuje viditeľné svetlo z jadra v Strelcovi, tvar priečky a zadnej strany Mliečnej cesty mapujeme hlavne rádiovo (čiarou vodíka 21 cm) a infračerveno.',
    ],
    factsEn: [
      'ESA Gaia astrometry and VLBI radio parallax revealed the local Orion Spur is substantially larger and longer than earlier maps thought.',
      'Dense disk dust obscures visible light from the core, forcing astronomers to map Milky Way arms via 21 cm radio hydrogen and infrared.',
    ],
    taskSk: 'V sekcii Obloha dnes – Galaxie a hmloviny alebo Encyklopédii – Galaxie skontrolujte orientáciu jadra Mliečnej cesty v súhvezdí Strelec (Sagittarius) na letnej oblohe.',
    taskEn: 'Check Milky Way core orientation toward Sagittarius in Sky Tonight – Galaxies & Nebulae or the Galaxies Encyclopedia.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'galaxie',
      label: { sk: 'Otvoriť sekciu Galaxie', en: 'Open Galaxies Encyclopedia' },
    },
    summarySk: 'Špirálové ramená Mliečnej cesty udržujú hustotné vlny spúšťajúce zrod jasných modrých hviezd v disku s priečkou.',
    summaryEn: 'Density waves sustain the Milky Way’s spiral arms by triggering glowing star formation along its rotating disk.',
    nextSk: 'V lekcii 62 vystúpime mimo našu galaxiu a klasifikujeme všetky druhy galaxií podľa Hubblovej ladičky.',
    nextEn: 'In Lesson 62, we step outside the Milky Way to explore galaxy morphologies across the Hubble tuning fork.',
    quiz: [
      {
        qSk: 'Čím sú z fyzikálneho hľadiska špirálové ramená galaxie podľa teórie hustotných vĺn?',
        qEn: 'According to density-wave theory, what physically defines a galaxy’s spiral arms?',
        correctSk: 'Oblasťami gravitačného zhustenia („vesmírnej dopravnej zápchy“), kde sa plyn stláča a rodí jasné krátkožijúce modré hviezdy',
        correctEn: 'Gravitational compression crests (“cosmic traffic jams”) where passing gas condenses into bright young blue stars',
        wrongSk: [
          'Pevnými kovovými nosníkmi spájajúcimi jadro s okrajom',
          'Stopami po zrážkach planét Merkúr',
          'Oblasťami, kde sa nenachádza vôbec žiaden plyn ani prach',
        ],
        wrongEn: [
          'Rigid solid spokes spinning identically everywhere',
          'Trails carved by stray inner planets',
          'Empty regions completely devoid of gas or dust',
        ],
        expSk: 'Hoci hviezdy ramenom priebežne prechádzajú, práve krátkožijúce svietivé modré obry vznikajú v zhustení a zafarbia tvar špirály.',
        expEn: 'Stars enter and leave spiral crests, yet bright newborn OB stars glow prominently right inside the compression zone.',
      },
      {
        qSk: 'Ktoré pozorovacie metódy umožňujú astronómom mapovať špirálovú štruktúru za hustým prachovým centrom Mliečnej cesty?',
        qEn: 'Which spectral windows let astronomers map spiral arms behind the Milky Way’s dusty core?',
        correctSk: 'Rádiová čiara neutrálneho vodíka (21 cm) a infračervené žiarenie',
        correctEn: 'Neutral hydrogen 21-cm radio waves and infrared wavelengths',
        wrongSk: [
          'Iba obyčajné modré optické filtre',
          'Tvrdé UV lúče blokované každým zrnkom prachu',
          'Meranie hladiny prílivu na Zemi',
        ],
        wrongEn: [
          'Narrow blue optical filters only',
          'Short UV light completely blocked by dust',
          'Terrestrial ocean tide gauges',
        ],
        expSk: 'Dlhé rádiové (21 cm) a infračervené vlny prechádzajú medzihviezdnym prachom takmer bez pohltenia.',
        expEn: 'Long 21-cm radio and infrared waves pass cleanly through dust lanes that block visible photons.',
      },
      {
        qSk: 'V ktorej špirálovej štruktúre Mliečnej cesty leží naše Slnko a Zem?',
        qEn: 'Which spiral feature of the Milky Way hosts our Solar System?',
        correctSk: 'V lokálnom Ramene Orióna (Orion Spur)',
        correctEn: 'The local Orion Spur (Orion Arm)',
        wrongSk: [
          'Priamo v centre supermasívnej čiernej diery Sgr A*',
          'V galaxii Andromeda M31',
          'Mimo Mliečnej cesty v prázdnom priestore',
        ],
        wrongEn: [
          'Inside central Sagittarius A*',
          'Inside the Andromeda Galaxy M31',
          'Detached far outside the galactic disk',
        ],
        expSk: 'Nachádzame sa približne na vnútornom okraji Ramena Orióna vo vzdialenosti ~26 000 ly od jadra.',
        expEn: 'Our Solar System resides near the inner edge of the Orion Spur ~26,000 ly from the galactic center.',
      },
    ],
  }),

  buildRichLesson({
    id: 62,
    courseId: 7,
    titleSk: 'Morfologické typy galaxií podľa Hubbla',
    titleEn: 'Hubble Morphological Classification of Galaxies',
    introSk: 'V roku 1926 Edwin Hubble utriedil rozmanité tvary galaxií do známej schémy „ladičky“ – od eliptických cez šošovkovité po špirálové a nepravidelné.',
    introEn: 'In 1926, Edwin Hubble organized galaxy shapes onto his famous “tuning fork” diagram—spanning ellipticals, lenticulars, spirals, and irregulars.',
    objectivesSk: [
      'Rozlíšiť eliptické (E0–E7), šošovkovité (S0), normálne špirálové (Sa–Sc), priečkové špirálové (SBa–SBc) a nepravidelné (Irr) galaxie.',
      'Porovnať populáciu hviezd, obsah plynu a tvorbu nových hviezd medzi eliptickými a špirálovými galaxiami.',
      'Rozptýliť historický omyl tzv. „raných“ a „neskorých“ typov (nejde o časovú evolúciu zľava doprava!).',
    ],
    objectivesEn: [
      'Identify Ellipticals (E0–E7), Lenticulars (S0), Spirals (Sa–Sc / SBa–SBc), and Irregulars (Irr).',
      'Compare star age, cold gas content, and star formation rates across morphologies.',
      'Correct the misconception that Hubble’s “early/late” labels imply direct linear evolution.',
    ],
    contentSk: `Hubblova ladička rozdeľuje veľké galaxie do štyroch hlavných tried:
1. Eliptické galaxie (E0 takmer guľové po E7 sploštené): hladké zhluky prevažne starých žltočervených hviezd s minimom chladného plynu a prachu – nová tvorba hviezd v nich takmer ustala. Zahŕňajú aj najhmotnejšie obrie galaxie vesmíru (napr. M87).
2. Šošovkovité galaxie (S0): prechodný tvar s centrálnou výduťou a diskom, no bez výrazných špirálových ramien a bez zásob plynu.
3. Špirálové galaxie – horné rameno bez priečky (Sa, Sb, Sc) a dolné rameno s priečkou (SBa, SBb, SBc): písmeno a → c vyjadruje menšiu centrálnu výduť, voľnejšie ramená a vyšší podiel plynu i mladých modrých hviezd (M31 je Sb/SA(s)b, Mliečna cesta SBbc).
4. Nepravidelné galaxie (Irr): bez symetrického jadra a disku, plné plynu a búrlivej tvorby hviezd, často narušené gravitačnými interakciami (napr. Magellanove oblaky).`,
    contentEn: `Hubble’s tuning fork sorts galaxies into four primary morphological families:
1. Ellipticals (E0 circular to E7 elongated): smooth swarms of older yellow-red stars with minimal cold gas and almost no ongoing star formation—including cosmic giants like M87.
2. Lenticulars (S0): hybrid galaxies with a bulge and disk yet lacking distinct spiral arms or active star-forming gas.
3. Spirals—ordinary (Sa–Sc) and barred (SBa–SBc): running from tight arms and huge bulges (Sa/SBa) to loose dusty arms and rich young OB populations (Sc/SBc).
4. Irregulars (Irr): asymmetric, gas-rich systems bursting with star formation, often sculpted by tidal interactions (like the Magellanic Clouds).`,
    terms: [
      {
        termSk: 'Eliptická galaxia (E0–E7)',
        termEn: 'Elliptical Galaxy (E0–E7)',
        defSk: 'Galaxia hladkého elipsoidného tvaru chudobná na chladný plyn, tvorená prevažne starými hviezdami s náhodnými dráhami v 3D.',
        defEn: 'Smooth ellipsoidal galaxy poor in cold gas, dominated by older stars orbiting in random 3D directions.',
      },
      {
        termSk: 'Šošovkovitá galaxia (S0)',
        termEn: 'Lenticular Galaxy (S0)',
        defSk: 'Galaxia na rozhraní eliptických a špirálových typov s diskom a výduťou, ale bez výrazných špirálových ramien.',
        defEn: 'Transitional galaxy featuring a disk and central bulge without prominent spiral star-forming arms.',
      },
    ],
    factsSk: [
      'Hubble nazval eliptické galaxie „raný typ“ a špirálové „neskorý typ“ čisto ako tvarovú konvenciu; dnes vieme, že veľké eliptické galaxie často vznikajú naopak Neskôr splynutím dvoch špirálových galaxií!',
      'Okrem veľkých typov existuje vo vesmíre obrovská väčšina trpasličích eliptických a trpasličích nepravidelných galaxií, ktoré pre nízky jas unikajú na veľké vzdialenosti.',
    ],
    factsEn: [
      'Hubble’s “early” and “late” terminology is purely historical notation; giant ellipticals frequently assemble later from spiral mergers.',
      'Dwarf galaxies outnumber giants enormously across every galaxy group in the observable universe.',
    ],
    taskSk: 'V Encyklopédii – Galaxie porovnajte snímky eliptickej M87 v Panne a veľkolepej špirálovej M51 (Vírová galaxia) a všimnite si farebný rozdiel jadier a ramien.',
    taskEn: 'Contrast elliptical giant M87 with grand-design spiral M51 (Whirlpool) in the Galaxies Encyclopedia to see color vs. structure differences.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'galaxie',
      label: { sk: 'Porovnať typy galaxií', en: 'Open Galaxies Encyclopedia' },
    },
    summarySk: 'Hubblova ladička kategorizuje eliptické, šošovkovité, špirálové a nepravidelné galaxie líšiace sa obsahom plynu a tempom zrodu hviezd.',
    summaryEn: 'Hubble’s sequence distinguishes ellipticals, lenticulars, spirals, and irregulars by disk structure, gas reservoirs, and star birth.',
    nextSk: 'V lekcii 63 uvidíme, ako sa tieto morfologické typy menia pri zrážkach a gravitačných tancoch galaxií.',
    nextEn: 'Next, Lesson 63 explores how galaxy collisions transform spiral disks into giant ellipticals.',
    quiz: [
      {
        qSk: 'Čím sa zásadne líšia obrie eliptické galaxie (napr. M87) od špirálových galaxií typu Sc alebo nepravidelných?',
        qEn: 'How do giant elliptical galaxies like M87 fundamentally differ from Sc spirals or irregulars?',
        correctSk: 'Majú minimum chladného plynu a prachu, takmer žiadnu novú tvorbu hviezd a dominujú im staršie červenožlté hviezdy',
        correctEn: 'They contain minimal cold gas/dust, practically no ongoing star formation, and predominantly older yellow-red stars',
        wrongSk: [
          'Sú zložené výhradne z mladých modrých O hviezd mladších ako milión rokov',
          'Majú najtenší možný plochý disk s výraznými ramenami',
          'Nikdy neobsahujú čierne diery',
        ],
        wrongEn: [
          'They consist purely of million-year-old blue O stars',
          'They display razor-thin flat disks with vivid spiral arms',
          'They never host supermassive black holes',
        ],
        expSk: 'Po minulých zrážkach a hviezdnych víchriciach stratili chladný plyn, takže svietia už len dlhoveké hviezdy.',
        expEn: 'Having exhausted or heated their cold gas, ellipticals glow primarily with long-lived low-mass stars.',
      },
      {
        qSk: 'Čo znamená skratka „SBb“ na dolnom ramene Hubblovej ladičky (napr. pre galaxie podobné Mliečnej ceste)?',
        qEn: 'What does the classification “SBb” signify along the lower prong of Hubble’s tuning fork?',
        correctSk: 'Špirálová galaxia s centrálnou priečkou (B = barred) a stredne otvorenými ramenami (b)',
        correctEn: 'A barred spiral galaxy (B = Barred) with moderately wound spiral arms and medium bulge (b)',
        wrongSk: [
          'Nepravidelná trpasličia galaxia bez jadra',
          'Guľová eliptická galaxia bez rotácie',
          'Planetárna hmlovina v Strelcovi',
        ],
        wrongEn: [
          'Irregular dwarf galaxy lacking a core',
          'Non-rotating spherical elliptical',
          'Planetary nebula in Sagittarius',
        ],
        expSk: 'Veľké B označuje „barred“ (priečková), písmeno b udáva stredný pomer výdute a rozvinutia ramien.',
        expEn: 'Capital B denotes a central stellar bar, while “b” indicates intermediate bulge size and arm winding.',
      },
      {
        qSk: 'Ako interpretuje moderná astrofyzika pôvodné Hubblove výrazy „rané“ (eliptické) a „neskoré“ (špirálové) typy?',
        qEn: 'How does modern astrophysics interpret Hubble’s historical “early-type” (elliptical) vs. “late-type” (spiral) labels?',
        correctSk: 'Ide iba o tvarové označenie pozície v diagrame; veľké eliptické galaxie v skutočnosti často vznikajú neskôr zlúčením špirálových',
        correctEn: 'They are purely morphological labels; massive ellipticals often assemble later via mergers of spiral galaxies',
        wrongSk: [
          'Eliptické galaxie sa všetky narodili v roku 1926',
          'Každá eliptická galaxia sa po čase roztočí na špirálovú',
          'Špirálové galaxie sú vždy staršie než vesmír',
        ],
        wrongEn: [
          'Ellipticals all formed in 1926',
          'Every elliptical spins out into a spiral later',
          'Spirals are older than the Big Bang',
        ],
        expSk: 'V hierarchickom modeli tvorby štruktúr splynutie dvoch diskových galaxií premieša dráhy hviezd a zrodí elipsoid.',
        expEn: 'Hierarchical galaxy mergers scramble ordered spiral disks into dynamically hot elliptical galaxies.',
      },
    ],
  }),

  buildRichLesson({
    id: 63,
    courseId: 7,
    titleSk: 'Galaktické zrážky a spájanie galaxií',
    titleEn: 'Galaxy Collisions and Cosmic Mergers',
    introSk: 'Keď sa zrazia dve galaxie, samotné hviezdy sa navzájom takmer nikdy nezrazia – no ich plyn sa zrazí prudko a vyvolá explóziu zrodu nových hviezd.',
    introEn: 'When galaxies collide, individual stars virtually never strike one another, yet gas clouds smash together to unleash fierce starbursts.',
    objectivesSk: [
      'Pochopiť prečo pri zrážke galaxií takmer nedochádza k priamym zrážkam jednotlivých hviezd.',
      'Vysvetliť vznik slapových chvostov (napr. Tykadlá NGC 4038/4039) a spúšťanie hviezdotvorby (starburst).',
      'Poznať predpovedanú budúcu interakciu Mliečnej cesty a galaxie Andromeda (M31).',
    ],
    objectivesEn: [
      'Calculate why direct star-to-star collisions remain vanishingly rare during galaxy mergers.',
      'Explain tidal tails (such as the Antennae NGC 4038/39) and collision-triggered starbursts.',
      'Examine the predicted future Milky Way–Andromeda encounter (and recent Gaia uncertainties).',
    ],
    contentSk: `Hoci v galaxii svietia stovky miliárd hviezd, priemerná vzdialenosť medzi dvoma susednými hviezdami je mnohomiliónkrát väčšia než ich priemer (ako dva hrášky od seba stovky kilometrov). Keď teda do seba narazia dve galaxie, ich hviezdy preletia jedna popri druhej bez priameho nárazu. Zároveň však obrovská vzájomná gravitácia rozťahá hviezdne prúdy do dlhých slapových chvostov (ako v slávnej dvojici Tykadlá NGC 4038/4039) a vráža do seba obrovské oblaky chladného vodíka, čo spustí búrlivú vlnu zrodu hviezd (starburst) a po niekoľkých preletoch vyústi do zlúčenia do jednej veľkej eliptickej galaxie („Milkomeda“).

Zaujímavá vedecká aktualizácia: Naša Mliečna cesta a Andromeda (M31) sa k sebe približujú rýchlosťou ~110 km/s a dlho sa bralo za isté, že čelne splynú o ~4,5 miliardy rokov. Najnovšie dáta z Hubblovho teleskopu a Gaia (2024–2025) však zdôrazňujú vplyv Veľkého Magellanovho oblaku a M33 na priečnu rýchlosť M31 – šanca priamej zrážky do 10 miliárd rokov sa podľa týchto modelov odhaduje zhruba na ~50 %, kým v ostatných scenároch dôjde k tesným preletom bez okamžitého splynutia.`,
    contentEn: `Although galaxies hold billions of stars, stars sit millions of diameters apart—like marbles separated by hundreds of kilometers. Consequently, merging galaxies pass through each other with essentially zero stellar collisions. Yet mutual gravity yanks stars into sweeping tidal tails (e.g., the Antennae Galaxies) and slams giant gas clouds together, igniting intense starbursts before dynamical friction merges both systems into a giant elliptical.

Important scientific update: While the Milky Way and Andromeda (M31) approach at ~110 km/s, updated Gaia and HST proper-motion analyses accounting for the Large Magellanic Cloud and Triangulum (M33) estimate roughly ~50% probability of a direct merger within 10 billion years—reminding us how sensitive long-term orbital dynamics are to transverse velocities.`,
    uncertaintySk: 'Dlho sa prezentovala čelná zrážka Mliečnej cesty a Andromedy o ~4,5 miliardy rokov ako stopercentná istota; nové trojrozmerné merania pohybu vrátane gravitácie LMC a M33 ukazujú výraznú neistotu v priečnej zložke rýchlosti M31 (približne 50 % šanca priameho splynutia v horizonťe 10 mld. rokov).',
    uncertaintyEn: 'Whereas earlier models treated a Milky Way–Andromeda collision in ~4.5 Gyr as certain, recent 2024–2025 analyses incorporating LMC and M33 gravitational tugs estimate closer to ~50% merger odds over 10 billion years due to transverse velocity uncertainties.',
    terms: [
      {
        termSk: 'Slapové chvosty (Tidal Tails)',
        termEn: 'Galactic Tidal Tails',
        defSk: 'Dlhé oblúky hviezd a plynu vytiahnuté von z pôvodných diskov vzájomnými gravitačnými slapmi počas blízkeho preletu dvoch galaxií.',
        defEn: 'Sweeping streams of stars and gas torn outward by mutual tidal gravity during close galactic encounters.',
      },
      {
        termSk: 'Hviezdny výbuch (Starburst)',
        termEn: 'Starburst Galaxy',
        defSk: 'Fáza extrémne zrýchlenej tvorby nových hviezd vyvolaná stlačením molekulárnych oblakov pri zrážke galaxií.',
        defEn: 'Episode of dramatically elevated star-formation rates driven by shocked gas compression during mergers.',
      },
    ],
    factsSk: [
      'Samotná Mliečna cesta práve teraz pohlcuje menšiu Trpasličiu eliptickú galaxiu v Strelcovi (Sagittarius Dwarf), ktorej slapový prúd obtáča našu galaxiu.',
      'Pri splynutí galaxií zvyčajne neklesne riziko zrážky nášho Slnka s inou hviezdou pod zlomok percenta – Slnečná sústava ako celok len zmení obežnú dráhu okolo nového spoločného centra.',
    ],
    factsEn: [
      'The Milky Way is actively shredding the Sagittarius Dwarf galaxy today, wrapping its stellar stream across our sky.',
      'Even in a full merger, the odds of our Sun physically hitting another star stay negligibly tiny.',
    ],
    taskSk: 'V Encyklopédii – Galaxie vyhľadajte dvojicu M51 (Vírová galaxia) s jej sprievodcom NGC 5195 alebo Tykadlá (NGC 4038/4039) a všimnite si gravitačné slapové mosty.',
    taskEn: 'Inspect interacting galaxies M51/NGC 5195 or the Antennae (NGC 4038/39) in the Galaxies Encyclopedia to trace tidal bridges.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'galaxie',
      label: { sk: 'Pozrieť interagujúce galaxie', en: 'Open Galaxies Encyclopedia' },
    },
    summarySk: 'Zrážky galaxií nechávajú hviezdy preletieť bez nárazov, ale spúšťajú slapové chvosty, starburst a prestavbu tvaru galaxie.',
    summaryEn: 'Galactic mergers spare individual stars while sculpting tidal tails, fueling starbursts, and reshaping morphology.',
    nextSk: 'V lekcii 64 sa pozrieme na najjasnejšie majáky v ďalekom vesmíre živené padajúcim plynom z takýchto zrážok – aktívne galaktické jadrá a kvazary.',
    nextEn: 'In Lesson 64, we explore what happens when merger gas floods galactic cores—igniting active nuclei and quasars.',
    quiz: [
      {
        qSk: 'Prečo sa pri vzájomnom prieniku dvoch galaxií (každá s miliardami hviezd) takmer nikdy fyzicky nezrazia jednotlivé hviezdy?',
        qEn: 'Why do individual stars virtually never collide physically when two galaxies merge?',
        correctSk: 'Vzdialenosti medzi hviezdami sú v porovnaní s ich rozmermi miliónkrát väčšie – galaxie sú z hľadiska hviezd takmer prázdny priestor',
        correctEn: 'Distances between neighboring stars are millions of times larger than stellar radii, leaving vast empty space',
        wrongSk: [
          'Hviezdy majú na povrchu odpudivú antigravitáciu',
          'Zrážke bránia prstence planét',
          'Galaxie sú úplne pevné disky',
        ],
        wrongEn: [
          'Stars exert repulsive antigravity on contact',
          'Planetary rings bounce stars away',
          'Galactic disks are solid granite shields',
        ],
        expSk: 'Kým samotné hviezdy preletia popri sebe bez dotyku, obrovské riedke plynové mraky zaberajú veľký objem a narazia na seba.',
        expEn: 'Compact stars pass harmlessly in vast space, whereas diffuse interstellar gas clouds collide and trigger starbursts.',
      },
      {
        qSk: 'Čo naopak nastáva vo veľkom meradle pri náraze plynových oblakov dvoch zrážajúcich sa galaxií?',
        qEn: 'What dramatic astrophysical event occurs when interstellar gas clouds smash together during a galaxy collision?',
        correctSk: 'Stlačenie plynu vyvolá prudkú vlnu vzniku tisícov nových horúcich hviezd (starburst)',
        correctEn: 'Shock compression ignites an intense wave of massive star formation (starburst)',
        wrongSk: [
          'Plyn okamžite zamrzne na sklenené planéty',
          'Všetky staré hviezdy sa zmenia na kométy',
          'Galaxia prestane vyžarovať svetlo na 1 miliardu rokov',
        ],
        wrongEn: [
          'Gas immediately freezes into glass',
          'All stars crumble into comets',
          'Light emission drops to zero for a billion years',
        ],
        expSk: 'Rázové vlny prekonajú Jeansovu hranicu naraz v tisíckach molekulárnych oblakov.',
        expEn: 'Shocks push countless giant molecular clouds past the Jeans collapse limit simultaneously.',
      },
      {
        qSk: 'Aký je súčasný vedecký pohľad (2024–2025) na budúce stretnutie Mliečnej cesty a galaxie Andromeda?',
        qEn: 'What does updated proper-motion research (2024–2025) indicate regarding the future Milky Way–Andromeda encounter?',
        correctSk: 'Pri započítaní priečneho pohybu a vplyvu LMC/M33 má priame splynutie v horizonte 10 mld. rokov približne 50 % pravdepodobnosť',
        correctEn: 'Factoring in transverse motion and perturbations from the LMC and M33 gives roughly ~50% odds of direct merger within 10 Gyr',
        wrongSk: [
          'Galaxie sa zrazia už v priebehu budúceho roka',
          'Andromeda sa od Mliečnej cesty vzďaľuje rýchlosťou svetla',
          'Medzi Mliečnou cestou a Andromedou nie je žiadna gravitácia',
        ],
        wrongEn: [
          'Collision happens next year',
          'Andromeda recedes faster than light',
          'Zero gravitational attraction acts between them',
        ],
        expSk: 'Priečna zložka rýchlosti M31 a gravitačné pôsobenie satelitných galaxií vnášajú reálnu neistotu oproti starším jednoznačným predpovediam.',
        expEn: 'Accounting for transverse velocity uncertainties and M33/LMC pulls trims certainty from 100% down toward ~50%.',
      },
    ],
  }),

  buildRichLesson({
    id: 64,
    courseId: 7,
    titleSk: 'Aktívne galaktické jadrá a kvazary',
    titleEn: 'Active Galactic Nuclei (AGN) and Quasars',
    introSk: 'Kvazar je najžiarivejším stálym majákom vo vesmíre – maličké jadro vzdialenej galaxie, kde supermasívna čierna diera prehĺta plyn a žiari jasnejšie než bilión Sĺnk.',
    introEn: 'A quasar is the universe’s brightest steady beacon—a compact galaxy core where a feeding supermassive black hole outshines a trillion suns.',
    objectivesSk: [
      'Rozpoznať jednotný model AGN (supermasívna čierna diera, akrečný disk, prachový torus, relativistický výtrysk).',
      'Vysvetliť rozdiel medzi Seyfertovými galaxiami, blazarmi a kvazarmi ako otázkou orientácie pohľadu a výkonu.',
      'Pochopiť prečo bolo kvazarov omnoho viac v mladom vesmíre spred ~10 miliárd rokov.',
    ],
    objectivesEn: [
      'Outline the unified AGN architecture: central SMBH, accretion disk, dusty torus, and relativistic jets.',
      'Connect Seyfert galaxies, radio galaxies, quasars, and blazars via viewing angle and accretion rate.',
      'Explain why quasars peaked ~10 billion years ago in the gas-rich early universe.',
    ],
    contentSk: `V roku 1963 Maarten Schmidt rozlúštil záhadu „kvázihviezdnych rádiových zdrojov“ (quasarov) – bodových objektov s dovtedy nevídaným červeným posunom, ktorý ich umiestnil miliardy svetelných rokov ďaleko. Aby sme takýto zdroj videli cez polovicu vesmíru, oblasť menšia ako naša Slnečná sústava musí produkovať viac energie než tisíc celých galaxií dohromady!

Jediným známym motorom s dostatočnou účinnosťou je akrečný disk okolo supermasívnej čiernej diery (milióny až miliardy M☉): padajúca hmota premení na žiarenie až ~10–40 % svojej pokojovej hmotnostnej energie (E = mc²) – mnohonásobne efektívnejšie než jadrová fúzia vo hviezdach (0,7 %)! Podľa toho, pod akým uhlom sa na prachový torus a magnetický relativistický výtrysk pozeráme (zjednotený model AGN), pozorujeme Seyfertovu galaxiu, rádiovú galaxiu, kvazar alebo oslepujúci blazar, keď výtrysk mieri priamo na Zem.`,
    contentEn: `In 1963, Maarten Schmidt decoded the baffling spectrum of 3C 273, proving “quasi-stellar radio sources” (quasars) sit billions of light-years away. To shine across half the observable cosmos from a region smaller than our Solar System, a quasar outshines a thousand Milky Ways.

Only gravitational accretion onto a supermassive black hole delivers such efficiency, converting ~10–40% of infalling rest mass into radiation—far outpacing nuclear fusion’s 0.7%. Under the unified AGN model, viewing angle relative to an obscuring dusty torus and twin relativistic plasma jets sorts the same physical engine into Seyferts, radio galaxies, quasars, or head-on blazars.`,
    terms: [
      {
        termSk: 'Kvazar (Quasar)',
        termEn: 'Quasar (QSO)',
        defSk: 'Extrémne svietivé aktívne galaktické jadro poháňané rýchlym pádom plynu na supermasívnu čiernu dieru, pozorovateľné naprieč miliardami svetelných rokov.',
        defEn: 'Ultra-luminous active galactic nucleus powered by rapid gas accretion onto a supermassive black hole across cosmic distances.',
      },
      {
        termSk: 'Blazar',
        termEn: 'Blazar',
        defSk: 'Typ aktívneho jadra galaxie, ktorého úzky relativistický plazmový výtrysk mieri takmer presne smerom k pozorovateľovi na Zemi.',
        defEn: 'Active galactic nucleus whose collimated relativistic jet points nearly straight toward Earth, boosting apparent brightness.',
      },
    ],
    factsSk: [
      'Najjasnejší z bežných amatérskych kvazarov – 3C 273 v Panne (magnitúda +12,9) vo vzdialenosti ~2,4 miliardy svetelných rokov – je za tmavej noci v dosahu stredne veľkých amatérskych ďalekohľadov.',
      'Naša vlastná Mliečna cesta nie je dnes aktívna (Sagittarius A* len slabo „pôstne“ pohlcuje plyn), no obrovské bubliny gama žiarenia (Fermi bubbles) svedčia o tom, že pred pár miliónmi rokov zažila aktívnu epizódu.',
    ],
    factsEn: [
      'Quasar 3C 273 in Virgo shines at +12.9 magnitude despite sitting ~2.4 billion light-years away, placing it within reach of mid-sized backyard telescopes.',
      'Giant Fermi gamma-ray bubbles towering above and below the Milky Way plane hint that Sagittarius A* erupted as an AGN a few million years ago.',
    ],
    taskSk: 'V Encyklopédii – Čierne diery alebo Galaxie vyhľadajte kvazar 3C 273 a porovnajte jeho energetickú účinnosť (~10 %) s jadrovou fúziou hviezd (~0,7 %).',
    taskEn: 'Look up quasar 3C 273 in the Encyclopedia and compare black-hole accretion efficiency (~10% mc²) with stellar nuclear fusion (0.7%).',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'cierne-diery',
      label: { sk: 'Pozrieť Kvazary a AGN', en: 'Open Black Holes Encyclopedia' },
    },
    summarySk: 'Kvazary a AGN poháňa akrecia plynu na supermasívne čierne diery; rôzne triedy odrážajú uhol pohľadu voči disku, toru a výtryskom.',
    summaryEn: 'SMBH accretion powers quasars and AGN, with viewing geometry separating Seyferts, quasars, and blazars.',
    nextSk: 'V lekcii 65 sa pozrieme priamo na samotné obrie motory v centrách všetkých veľkých galaxií – supermasívne čierne diery.',
    nextEn: 'Next, Lesson 65 zooms straight into galactic cores to weigh supermassive black holes including Sgr A* and M87*.',
    quiz: [
      {
        qSk: 'Čo fyzikálne poháňa nesmierny žiarivý výkon kvazaru schopný prežiariť stovky celých galaxií?',
        qEn: 'What physical engine generates a quasar’s staggering luminosity surpassing hundreds of galaxies?',
        correctSk: 'Pád a trenie obrovského množstva plynu v akrečnom disku okolo aktívnej supermasívnej čiernej diery',
        correctEn: 'Intense viscous heating of massive gas flows spiraling through an accretion disk onto a supermassive black hole',
        wrongSk: [
          'Zrážka dvoch miliónov komét za sekundu',
          'Odraz svetla našej Mliečnej cesty od okraja vesmíru',
          'Horenie uhlia v obriom červenom obrovi',
        ],
        wrongEn: [
          'Two million comets striking Earth per second',
          'Mirror reflection of the Milky Way',
          'Chemical combustion inside a giant star',
        ],
        expSk: 'Gravitačná energia uvoľnená pádom hmoty do hlbokého potenciálu čiernej diery premieňa vyše 10 % hmotnosti na žiarenie.',
        expEn: 'Relativistic accretion onto a supermassive black hole converts >10% of rest-mass energy into electromagnetic output.',
      },
      {
        qSk: 'Čo podľa zjednoteného modelu odlišuje tzv. „blazar“ od bežného kvazaru alebo Seyfertovej galaxie?',
        qEn: 'Under the unified AGN model, what viewing geometry defines a “blazar”?',
        correctSk: 'Úzky relativistický plazmový výtrysk (jet) z okolia čiernej diery smeruje takmer presne na Zem',
        correctEn: 'Its narrow relativistic plasma jet points almost straight along our line of sight toward Earth',
        wrongSk: [
          'Blazar nemá žiadnu centrálnu čiernu dieru',
          'Nachádza sa v našej Slnečnej sústave za Neptúnom',
          'Má vždy teplotu pod 10 kelvinov',
        ],
        wrongEn: [
          'Blazars lack a central black hole',
          'Blazars orbit just past Neptune',
          'Blazars stay frozen below 10 K',
        ],
        expSk: 'Relativistický Dopplerov lúč (beaming) smerom k nám dramaticky zosilní jas a rýchlu premenlivosť blazaru.',
        expEn: 'Relativistic beaming directly down our line of sight dramatically amplifies brightness and rapid variability.',
      },
      {
        qSk: 'Prečo nachádzame výrazne viac veľmi jasných kvazarov vo vzdialenom vesmíre (miliardy svetelných rokov ďaleko) než v našom dnešnom blízkom okolí?',
        qEn: 'Why are luminous quasars far more common billions of light-years away (cosmic noon) than in today’s nearby universe?',
        correctSk: 'Mladý vesmír bol bohatší na chladný plyn a časté zrážky galaxií, ktoré čierne diery výdatne kŕmili',
        correctEn: 'The young universe held richer cold gas supplies and frequent galaxy mergers feeding rapid black-hole growth',
        wrongSk: [
          'Čierne diery v dnešných galaxiách sa všetky rozpadli na prach',
          'Svetlo blízkych kvazarov ešte nestihlo vyletieť',
          'Zemská atmosféra zakrýva len blízke kvazary',
        ],
        wrongEn: [
          'Nearby SMBHs evaporated completely',
          'Light from nearby quasars travels backwards',
          'Atmosphere blocks only nearby AGN',
        ],
        expSk: 'Dnes väčšina veľkých galaxií už spotrebovala alebo rozfúkala plyn zo svojho centra, takže ich čierne diery zväčša „spia“.',
        expEn: 'Most massive local galaxies depleted or blew out central cold gas reservoirs, leaving dormant central SMBHs.',
      },
    ],
  }),

  buildRichLesson({
    id: 65,
    courseId: 7,
    titleSk: 'Supermasívne čierne diery v stredoch galaxií',
    titleEn: 'Supermassive Black Holes in Galactic Centers',
    introSk: 'Takmer každá veľká galaxia nesie vo svojom jadre supermasívnu čiernu dieru s hmotnosťou od miliónov po desiatky miliárd Sĺnk.',
    introEn: 'Nearly every massive galaxy anchors a central supermassive black hole (SMBH) weighing millions to tens of billions of solar masses.',
    objectivesSk: [
      'Poznať dôkaz existencie Sagittarius A* sledovaním dráh S-hviezd (najmä S2) v centre Mliečnej cesty.',
      'Vysvetliť techniku rádiovej interferometrie VLBI siete Event Horizon Telescope (EHT) pri snímkach M87* a Sgr A*.',
      'Pochopiť záhadnú ko-evolúciu hmotnosti čiernej diery s centrálnou výduťou celej galaxie (vzťah M–σ).',
    ],
    objectivesEn: [
      'Trace stellar orbital measurements (star S2) proving the ~4.3 million M☉ mass of Sagittarius A*.',
      'Understand Earth-sized VLBI imaging by the Event Horizon Telescope for M87* and Sgr A*.',
      'Explore SMBH–host galaxy co-evolution and the open puzzle of early-universe SMBH seeding.',
    ],
    contentSk: `Ako vieme, že v srdci našej Mliečnej cesty skutočne sedí čierna diera Sgr A*, keď ju zatieňujú husté prachové mračná? Tímy Reinharda Genzela a Andrey Ghezovej (Nobelova cena za fyziku 2020) vyše 25 rokov pomocou adaptívnej optiky v blízkom infračervenom svetle sledovali pohyb jednotlivých hviezd obiehajúcich neviditeľný stred. Najznámejšia hviezda S2 obehne toto prázdne miesto každých ~16 rokov, pričom pri najväčšom priblížení (~120 AU) letí rýchlosťou ~7 650 km/s (~2,5 % c) – Keplerove zákony jednoznačne určili koncentráciu ~4,3 milióna hmotností Slnka v priestore menšom než obežná dráha Merkúra!

V rokoch 2019 a 2022 kolaborácia Event Horizon Telescope (EHT) prepojila rádioteleskopy naprieč celou zemeguľou do virtuálneho teleskopu veľkosti Zeme a zverejnila prvé priame snímky tieňa čiernych dier M87* (~6,5 miliardy M☉) a Sgr A*, obklopených žiarivým prstencom ohybu svetla.`,
    contentEn: `Despite thick galactic dust blocking visible light, infrared adaptive-optics teams led by Reinhard Genzel and Andrea Ghez (2020 Physics Nobel) tracked stars orbiting our Milky Way’s invisible center for over 25 years. Star S2 orbits every ~16 years, whipping past pericenter (~120 AU) at ~7,650 km/s (~2.5% c)—pinpointing ~4.3 million solar masses packed smaller than Mercury’s orbit around Sagittarius A*.

In 2019 and 2022, the Event Horizon Telescope linked radio dishes across Earth into a planet-wide interferometer to directly image the glowing photon rings around the shadows of M87* (~6.5 billion M☉) and Sgr A*.`,
    uncertaintySk: 'Teleskop Jamesa Webba objavil miliardové čierne diery už menej ako 500–700 miliónov rokov po Veľkom tresku. Ako dokázali tak rýchlo narásť („ľahké zárodky“ z prvých hviezd vs. „ťažké zárodky“ priamym kolapsom plynových oblakov alebo primordiálne diery), zostáva jednou z najživších otázok modernej astrofyziky.',
    uncertaintyEn: 'JWST has uncovered surprisingly massive SMBHs already in place <500–700 Myr after the Big Bang; whether they grew from super-Eddington stellar seeds or direct-collapse heavy seeds remains an active research frontier.',
    terms: [
      {
        termSk: 'Sagittarius A* (Sgr A*)',
        termEn: 'Sagittarius A* (Sgr A*)',
        defSk: 'Supermasívna čierna diera v centre Mliečnej cesty s hmotnosťou ~4,3 milióna Sĺnk vo vzdialenosti ~26 700 ly.',
        defEn: 'Our Milky Way’s central ~4.3-million-solar-mass supermassive black hole ~26,700 light-years away.',
      },
      {
        termSk: 'Event Horizon Telescope (EHT)',
        termEn: 'Event Horizon Telescope (EHT)',
        defSk: 'Globálna sieť milimetrových rádioteleskopov pracujúca ako jeden virtuálny interferometrický ďalekohľad priemeru Zeme.',
        defEn: 'Global VLBI network linking millimeter radio dishes into an Earth-sized virtual telescope to resolve black hole shadows.',
      },
    ],
    factsSk: [
      'Hmotnosť centrálnej čiernej diery tesne koreluje s rýchlosťou rozptylu hviezd v centrálnej výduti galaxie (vzťah M–σ), hoci samotná čierna diera ovláda gravitačne len centrálnych pár svetelných rokov.',
      'Hviezda S2 pri prelete najbližšie k Sgr A* presne preukázala všeobecno-relativistický červený posun aj Schwarzschildovu precesiu svojej dráhy presne podľa Einsteinových rovníc.',
    ],
    factsEn: [
      'SMBH mass tightly tracks host galaxy bulge properties (the M–σ relation) even though the hole’s direct gravity dominates only a few inner light-years.',
      'Star S2 exhibits exact general-relativistic gravitational redshift and orbital precession predicted by Einstein.',
    ],
    taskSk: 'V Encyklopédii – Čierne diery porovnajte prvé dve fotografie tieňov EHT: stabilný prstenec obrej M87* a rýchlo sa meniacu Sgr A*.',
    taskEn: 'Compare the EHT shadow images of M87* and Sagittarius A* in the Black Holes Encyclopedia.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'cierne-diery',
      label: { sk: 'Pozrieť M87* a Sgr A*', en: 'Open Black Holes Encyclopedia' },
    },
    summarySk: 'Orbity S-hviezd i globálna interferometria EHT priamo potvrdili existenciu supermasívnych čiernych dier v centrách galaxií.',
    summaryEn: 'S-star orbits and Earth-scale EHT interferometry confirm supermassive black holes anchoring galactic nuclei.',
    nextSk: 'V lekcii 66 sa posunieme k najväčšiemu dynamickému objavu 20. storočia – Hubblovmu zákonu rozpínania celého vesmíru.',
    nextEn: 'Next, Lesson 66 traces Edwin Hubble’s discovery of universal cosmic expansion.',
    quiz: [
      {
        qSk: 'Akým priamym pozorovaním vedci presne zmerali hmotnosť čiernej diery Sgr A* (~4,3 milióna M☉) v centre Mliečnej cesty?',
        qEn: 'How did teams led by Genzel and Ghez precisely measure the ~4.3 million M☉ mass of Sagittarius A*?',
        correctSk: 'Dlhodobým infračerveným sledovaním Keplerových dráh blízkych hviezd (najmä S2) obiehajúcich neviditeľný stred',
        correctEn: 'Multi-decade near-infrared tracking of individual stars (such as S2) orbiting the invisible central point',
        wrongSk: [
          'Zoslaním sondy s teplomerom priamo do jadra galaxie',
          'Vážením celej Mliečnej cesty na oblohe pomocou tieňa Mesiaca',
          'Meraním teploty planéty Saturn',
        ],
        wrongEn: [
          'Flying a probe directly into the galactic center',
          'Weighing the Milky Way from lunar eclipses',
          'Sampling Saturn’s atmospheric rings',
        ],
        expSk: 'Perióda 16 rokov a veľká poloos eliptickej dráhy hviezdy S2 po dosadení do 3. Keplerovho zákona presne prezradia hmotnosť centrálneho telesa.',
        expEn: 'Measuring S2’s 16-year period and orbital size feeds straight into Kepler’s third law to weigh Sgr A*.',
      },
      {
        qSk: 'Ako dokázal tím Event Horizon Telescope (EHT) dosiahnuť uhlové rozlíšenie dostatočné na odfotografovanie tieňa M87* a Sgr A*?',
        qEn: 'How did the Event Horizon Telescope achieve sharp enough angular resolution to image M87* and Sgr A*?',
        correctSk: 'Prepojením viacerých rádioteleskopov po celom svete pomocou VLBI interferometrie do virtuálnej apertúry veľkosti Zeme',
        correctEn: 'Synchronizing radio observatories worldwide via VLBI into a virtual Earth-sized interferometer',
        wrongSk: [
          'Vypustením jediného pevného skleneného zrkadla s priemerom 12 700 km na obežnú dráhu',
          'Použitím obyčajnej zrkadlovky s 300 mm objektívom',
          'Digitálnym priblížením snímky z mobilného telefónu',
        ],
        wrongEn: [
          'Launching a solid 12,700 km glass mirror into orbit',
          'Using a standard 300 mm camera lens',
          'Digitally zooming smartphone images',
        ],
        expSk: 'Veľmi dlhá základňová interferometria (VLBI) spája dáta synchronizované atómovými hodinami z Antarktídy, Čile, Európy a Ameriky.',
        expEn: 'Atomic-clock-synchronized millimeter VLBI achieves virtual resolving power matching Earth’s diameter.',
      },
      {
        qSk: 'Akú novú záhadu otvoril vesmírny teleskop Jamesa Webba (JWST) v súvislosti so supermasívnymi čiernymi dierami?',
        qEn: 'What new puzzle did JWST sharpen regarding early supermassive black holes?',
        correctSk: 'Objavil veľmi hmotné čierne diery už pár sto miliónov rokov po Veľkom tresku, rýchlejšie, než zvládne pomalý rast zo stelárnych zárodkov',
        correctEn: 'Detecting billion-solar-mass black holes just ~500 Myr after the Big Bang—faster than standard stellar-seed Eddington growth predicts',
        wrongSk: [
          'Dokázal, že v galaxiách nie sú žiadne čierne diery',
          'Potvrdil, že všetky čierne diery vznikli v roku 1990',
          'Našiel v jadre Sgr A* povrchovú vodu a stromy',
        ],
        wrongEn: [
          'Proving black holes do not exist anywhere',
          'Showing all black holes formed in 1990',
          'Finding surface oceans inside Sgr A*',
        ],
        expSk: 'Mechanizmus vzniku raných „ťažkých zárodkov“ (priamy kolaps plynu) alebo super-Eddingtonova akrecia sa intenzívne skúmajú.',
        expEn: 'Astronomers actively test heavy direct-collapse seeds vs. bursts of super-Eddington accretion.',
      },
    ],
  }),

  buildRichLesson({
    id: 66,
    courseId: 7,
    titleSk: 'Rozpínanie vesmíru a Hubblov zákon',
    titleEn: 'Cosmic Expansion and the Hubble–Lemaître Law',
    introSk: 'V roku 1929 Edwin Hubble spolu s prácou Georgesa Lemaîtra preukázali, že vzdialené galaxie sa od nás vzďaľujú rýchlosťou úmernou ich vzdialenosti.',
    introEn: 'In the late 1920s, Georges Lemaître and Edwin Hubble demonstrated that distant galaxies recede from us at speeds proportional to their distance.',
    objectivesSk: [
      'Zapísať a vysvetliť Hubblov-Lemaîtrov zákon v = H₀ × d.',
      'Pochopiť rozdiel medzi metrickým rozpínaním samotného priestoru a letom galaxií v statickom priestore.',
      'Vysvetliť súčasné tzv. „Hubblovo napätie“ (H₀ ≈ 67,4 vs. ~73 km/s/Mpc) ako živý vedecký problém.',
    ],
    objectivesEn: [
      'Interpret the Hubble–Lemaître law v = H₀ × d.',
      'Explain why cosmic expansion stretches space between unbound clusters without expanding planets or galaxies.',
      'Understand the current Hubble tension (~67.4 vs. ~73 km/s/Mpc) as an active cosmological puzzle.',
    ],
    contentSk: `Pozorovaním cefeíd v iných galaxiách a spektrálneho posunu (Vesto Slipher, Edwin Hubble, Georges Lemaître 1927–1929) sa ukázalo, že takmer všetky vzdialené galaxie sa od nás vzďaľujú a ich zdanlivá rýchlosť rastie priamo úmerne so vzdialenosťou: v = H₀ × d, kde H₀ je Hubblova konštanta (vyjadrená v km/s na megaparsek). Znamená to, že pred 13,8 miliardami rokov boli všetky body vesmíru oveľa bližšie pri sebe!

Dôležité objasnenie: NEROZPÍNA sa Zem, Slnko, Mliečna cesta ani atomové väzby! Elektromagnetické, jadrové i lokálne gravitačné sily držia planéty, hviezdy aj miestnu skupinu galaxií (Mliečna cesta + Andromeda) pevne pohromade. Rozpína sa len samotná metrika priestoru vo veľkých kozmických prázdnotách medzi vzdialenými kupami galaxií.`,
    contentEn: `Combining Cepheid distances with galactic redshifts, Georges Lemaître (1927) and Edwin Hubble (1929) uncovered cosmic expansion: v = H₀ × d, where recession speed scales proportionally with distance via the Hubble constant H₀ (km/s per megaparsec). Reversing expansion points directly back ~13.8 billion years.

Crucial distinction: atoms, Earth, our Solar System, and bound galaxies like the Milky Way and Andromeda do NOT expand—local nuclear, electromagnetic, and gravitational forces keep them tightly bound while space stretches across vast intercluster voids.`,
    uncertaintySk: 'Jednou z najväčších moderných záhad kozmológie je „Hubblovo napätie“ (Hubble tension): meranie H₀ z reliktného žiarenia ranného vesmíru (Planck: ~67,4 km/s/Mpc) sa štatisticky výrazne líši od priameho rebríka cefeíd a supernov Ia v neskorom vesmíre (SH0ES: ~73 km/s/Mpc). Príčina – či skrytá systematika, alebo nová fyzika – zatiaľ nie je vyriešená.',
    uncertaintyEn: 'Today’s “Hubble tension” is a top cosmological mystery: early-universe CMB extrapolations (Planck: ~67.4 km/s/Mpc) disagree beyond 5σ with local distance-ladder measurements (SH0ES: ~73 km/s/Mpc), leaving unknown systematics vs. new physics unresolved.',
    terms: [
      {
        termSk: 'Hubblov-Lemaîtrov zákon',
        termEn: 'Hubble–Lemaître Law',
        defSk: 'Vzťah v = H₀ · d hovoriaci, že rýchlosť kozmologického vzďaľovania galaxií je priamo úmerná ich vzdialenosti.',
        defEn: 'Cosmological law v = H₀ · d stating distant galaxy recession velocities scale proportionally with distance.',
      },
      {
        termSk: 'Hubblovo napätie (Hubble Tension)',
        termEn: 'Hubble Tension',
        defSk: 'Rozpor medzi hodnotou expanzie H₀ meranou z ranného vesmíru (CMB ~67,4) a z blízkych supernov (~73 km/s/Mpc).',
        defEn: 'Persistent discrepancy between H₀ inferred from early CMB (~67.4) vs. late-time distance-ladder supernovae (~73 km/s/Mpc).',
      },
    ],
    factsSk: [
      'Rozpínanie nemá žiadne špeciálne „stredové miesto“ – pozorovateľ v akejkoľvek inej galaxii by videl všetky ostatné kopy vzďaľovať sa od seba rovnakým zákonom (analógia rovnomerne kysnúceho hrozienkového koláča).',
      'V roku 2018 Medzinárodná astronomická únia (IAU) odhlasovala premenovanie „Hubblovho zákona“ na „Hubblov-Lemaîtrov zákon“ na uznanie skoršej práce Belgičana Georgesa Lemaîtra z roku 1927.',
    ],
    factsEn: [
      'Expansion has no spatial center; observers in any galaxy see distant clusters receding symmetrically like raisins in rising dough.',
      'In 2018, the IAU voted to rename the relation the Hubble–Lemaître Law honoring Georges Lemaître’s 1927 derivation.',
    ],
    taskSk: 'V Encyklopédii – Kozmológia skontrolujte rozdiel medzi Hubblovou konštantou zo sondy Planck (67,4) a meraním z teleskopu Hubble/JWST (~73 km/s/Mpc).',
    taskEn: 'Check the Cosmology Encyclopedia to compare Planck’s H₀ (~67.4) against local Cepheid/supernova measurements (~73 km/s/Mpc).',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'kozmologia',
      label: { sk: 'Otvoriť Kozmológiu', en: 'Open Cosmology' },
    },
    summarySk: 'Vesmír sa rozpína v súlade s v = H₀ · d medzi neviazanými kupami galaxií, pričom napätie v presnej hodnote H₀ zostáva živou záhadou.',
    summaryEn: 'Cosmic space expands across unbound galaxy clusters following v = H₀ · d, while the Hubble tension remains a frontier puzzle.',
    nextSk: 'V lekcii 67 sa pozrieme na fyzikálny mechanizmus, ktorým toto rozpínanie zmeriame v spektre – kozmologický červený posun.',
    nextEn: 'Next, Lesson 67 explains how astronomers actually measure expansion through cosmological redshift.',
    quiz: [
      {
        qSk: 'Čo podľa Hubblovho-Lemaîtrovho zákona platí o vzdialenosti a rýchlosti vzďaľovania neviazaných galaxií?',
        qEn: 'What relationship does the Hubble–Lemaître law state for distant unbound galaxies?',
        correctSk: 'Čím ďalej od nás galaxia leží, tým väčšou rýchlosťou sa od nás vplyvom rozpínania priestoru vzďaľuje',
        correctEn: 'The farther away a galaxy lies, the faster it recedes from us due to metric expansion of space',
        wrongSk: [
          'Všetky galaxie stoja na jednom mieste bez pohybu',
          'Vzdialenejšie galaxie sa k nám blížia rýchlejšie',
          'Spolu s vesmírom sa každým rokom zdvojnásobuje priemer planéty Zem',
        ],
        wrongEn: [
          'All distant galaxies stand stationary',
          'Distant galaxies rush toward us faster with distance',
          'Earth’s solid diameter doubles alongside cosmic expansion',
        ],
        expSk: 'Vzťah v = H₀ × d znamená priamu úmeru rýchlosti a vzdialenosti vo veľkých kozmických mierkach.',
        expEn: 'Recession speed scales linearly with distance across large cosmological scales via v = H₀ · d.',
      },
      {
        qSk: 'Prečo sa pri rozpínaní vesmíru nerozpína aj naša Zem, Slnečná sústava alebo celá Mliečna cesta?',
        qEn: 'Why do Earth, the Solar System, and the Milky Way NOT expand with the rest of the universe?',
        correctSk: 'Lokálne chemické, elektromagnetické a gravitačné väzby sú na malých mierkach oveľa silnejšie než kozmická expanzia',
        correctEn: 'Local atomic, electromagnetic, and gravitational forces easily overwhelm cosmic expansion on small bound scales',
        wrongSk: [
          'Zem leží mimo vesmíru',
          'Expanzia pôsobí iba v pondelok a v stredu',
          'Zemská atmosféra bráni rozťahovaniu metriky',
        ],
        wrongEn: [
          'Earth sits outside spacetime',
          'Expansion skips bound days',
          'Earth’s atmosphere blocks spacetime stretching',
        ],
        expSk: 'Gravitačne viazané sústavy a kopy galaxií sú oddelené od globálneho rozpínania voľného priestoru medzi kupami.',
        expEn: 'Gravitationally bound systems decouple cleanly from cosmic Hubble flow.',
      },
      {
        qSk: 'Čo vyjadruje súčasné tzv. „Hubblovo napätie“ (Hubble tension) v kozmológii?',
        qEn: 'What does the current cosmological “Hubble tension” describe?',
        correctSk: 'Štatisticky významný nesúlad medzi hodnotou H₀ (~67,4) odvodenou z CMB a hodnotou (~73 km/s/Mpc) meranou lokálnymi supernovami',
        correctEn: 'A statistically significant mismatch between H₀ inferred from the early CMB (~67.4) vs. local supernovae (~73 km/s/Mpc)',
        wrongSk: [
          'Napätie v elektrických rozvodoch Hubblovho teleskopu',
          'Spor o to, či má Mliečna cesta 8 planét',
          'Zastavenie rozpínania vesmíru pred sto rokmi',
        ],
        wrongEn: [
          'Electrical voltage issues aboard HST',
          'Debate over how many planets orbit the Sun',
          'Complete halt of expansion last century',
        ],
        expSk: 'Ani merania teleskopom Jamesa Webba zatiaľ tento ~8 % rozdiel neuzavreli, takže ide o otvorenú výzvu pre štandardný model.',
        expEn: 'Both CMB precision and JWST local distance checks maintain this discrepancy, making it a top open problem.',
      },
    ],
  }),

  buildRichLesson({
    id: 67,
    courseId: 7,
    titleSk: 'Kozmologický červený posun',
    titleEn: 'Cosmological Redshift and Lookback Time',
    introSk: 'Keď svetlo putuje miliardy rokov cez rozpínajúci sa priestor, jeho vlnová dĺžka sa naťahuje spolu s priestorom smerom k červenej a infračervenej oblasti.',
    introEn: 'As light journeys for billions of years through expanding space, its wavelength stretches alongside space toward red and infrared bands.',
    objectivesSk: [
      'Odlíšiť kozmologický červený posun z od klasického Dopplerovho posunu z rýchleho pohybu hviezdy v lokálnom priestore.',
      'Vypočítať faktor natiahnutia vlnovej dĺžky aj veľkosti vesmíru (1 + z = λ_obs / λ_emit).',
      'Pochopiť prečo teleskop JWST pozoruje najstaršie galaxie s vysokým z v infračervenom svetle.',
    ],
    objectivesEn: [
      'Differentiate cosmological redshift (metric stretching) from local Doppler velocity shifts.',
      'Apply 1 + z = λ_obs / λ_emit to quantify wavelength expansion and cosmic scale factor.',
      'Explain why high-z early galaxies shift ultraviolet light into JWST infrared bands.',
    ],
    contentSk: `Mnohí študenti si kozmologický červený posun zamieňajú s bežným Dopplerovým javom od sirény sanitky. Hoci pre malé vzdialenosti dávajú podobné výsledky, na veľkých mierkach nejde o rýchlosť galaxie letiacej cez statický priestor – samotný priestor sa natiahol počas času, kým fotón letel k nám!

Definícia červeného posunu z znie:
z = (λ_pozorovaná − λ_vyžiarená) / λ_vyžiarená, čiže 1 + z = λ_pozorovaná / λ_vyžiarená.
Ak mala galaxia v okamihu vyslania svetla faktor mierky 1 / (1 + z), vesmír bol pri z = 1 presne polovičný ako dnes, pri z = 9 desaťkrát menší a reliktné žiarenie CMB (z ≈ 1 090) vzniklo v čase, keď bol vesmír ~1 090-krát menší a teplejší (~3 000 K → dnes 2,725 K)! Práve preto vidíme ultrafialové svetlo prvých galaxií (z > 10) natiahnuté vyše 11-násobne až do infračervenej oblasti teleskopu JWST.`,
    contentEn: `Unlike a local ambulance siren Doppler shift through static air, cosmological redshift stretches photons continuously because space itself expands while light is in transit:
1 + z = λ_observed / λ_emitted.

Because scale factor scales inversely as 1/(1 + z), at z = 1 the universe was half today’s linear size; at z = 9 it was one-tenth as wide; and the CMB (z ≈ 1,090) stretched 1,090× from ~3,000 K hot plasma down to 2.725 K microwaves! That same stretching shifts ultraviolet starlight from z > 10 galaxies straight into James Webb’s infrared detectors.`,
    terms: [
      {
        termSk: 'Červený posun z (Redshift)',
        termEn: 'Cosmological Redshift (z)',
        defSk: 'Bezrozmerná veličina udávajúca pomerné natiahnutie vlnovej dĺžky svetla rozpínaním vesmíru: 1 + z = λ_obs / λ_emit.',
        defEn: 'Dimensionless ratio measuring fractional stretching of photon wavelengths due to expanding space: 1 + z = λ_obs / λ_emit.',
      },
      {
        termSk: 'Galaxia s vysokým z (High-z)',
        termEn: 'High-Redshift Galaxy',
        defSk: 'Extrémne vzdialená a mladá galaxia pozorovaná z prvých stoviek miliónov rokov po Veľkom tresku (z > 6–14).',
        defEn: 'Extremely distant young galaxy seen within the first few hundred million years after the Big Bang (z > 6–14).',
      },
    ],
    factsSk: [
      'Jedna z doteraz najvzdialenejších spektroskopicky potvrdených galaxií, JADES-GS-z14-0 (objavená JWST), má červený posun z = 14,32 – vidíme ju len ~290 miliónov rokov po Veľkom tresku.',
      'Pre blízke objekty, ktoré sa k nám približujú (napr. galaxia Andromeda M31), platí lokálny Dopplerov posun smerom k modrej (blueshift, z ≈ -0,001), pretože lokálna gravitácia v Miestnej skupine premáha Hubbleov tok.',
    ],
    factsEn: [
      'Spectroscopically confirmed galaxy JADES-GS-z14-0 sits at redshift z = 14.32, showing starlight emitted ~290 million years after the Big Bang.',
      'Nearby Andromeda exhibits a slight blueshift (z ≈ -0.001) because mutual gravity in our Local Group overcomes expansion.',
    ],
    taskSk: 'Vypočítajte pozorovanú vlnovú dĺžku čiarky vodíka Lyman-alfa (vyžiarená λ_emit = 121,6 nm v UV) prichádzajúcej z galaxie na z = 10 a overte, do ktorého spektra spadne.',
    taskEn: 'Calculate the observed wavelength of ultraviolet Lyman-alpha (λ_emit = 121.6 nm) coming from a galaxy at z = 10.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'kozmologia',
      label: { sk: 'Pozrieť Kozmologický posun', en: 'Open Cosmology Encyclopedia' },
    },
    summarySk: 'Kozmologický červený posun priamo odmeriava faktor roztiahnutia priestoru od okamihu vyslania svetla až po dnes.',
    summaryEn: 'Cosmological redshift directly quantifies how much cosmic space stretched since those ancient photons began traveling.',
    nextSk: 'Keď zmeriame pohyb galaxií i ich gravitáciu, v lekcii 68 narazíme na neviditeľnú zložku tvoriacu väčšinu hmoty vesmíru – temnú hmotu.',
    nextEn: 'Next, Lesson 68 uncovers invisible mass holding spinning galaxies and cosmic clusters together—dark matter.',
    quiz: [
      {
        qSk: 'Ak zachytíme spektrálnu čiaru s pôvodnou vlnovou dĺžkou 100 nm z galaxie s červeným posunom z = 9, na akej vlnovej dĺžke ju deteguje teleskop?',
        qEn: 'If a 100 nm UV line arrives from a galaxy at cosmological redshift z = 9, at what wavelength do we detect it?',
        correctSk: '1 000 nm (v blízkom infračervenom svetle, pretože λ_obs = (1 + 9) × 100 nm)',
        correctEn: '1,000 nm in near-infrared light, since λ_obs = (1 + 9) × 100 nm',
        wrongSk: ['10 nm v röntgenovom svetle', '109 nm v UV pásme', '900 cm v rádiovom pásme'],
        wrongEn: ['10 nm X-rays', '109 nm UV', '900 cm radio waves'],
        expSk: 'Vzťah 1 + z = λ_obs / λ_emit znamená, že pri z = 9 sa vlnová dĺžka natiahla presne 10-násobne (1 + 9 = 10).',
        expEn: 'Using λ_obs = λ_emit × (1 + z), z = 9 stretches wavelengths by a factor of 1 + 9 = 10×.',
      },
      {
        qSk: 'Prečo vykazuje blízka galaxia Andromeda (M31) malý MODRÝ posun namiesto červeného?',
        qEn: 'Why does nearby Andromeda (M31) display a small blueshift rather than a cosmological redshift?',
        correctSk: 'Gravitácia medzi Mliečnou cestou a Andromedou je v Miestnej skupine silnejšia než rozpínanie priestoru, takže sa k sebe približujú',
        correctEn: 'Local mutual gravity inside our Local Group overwhelms cosmic expansion, pulling M31 and the Milky Way together',
        wrongSk: [
          'Andromeda má mladšie modré hviezdy bez červeného posunu',
          'Andromeda sa rozpína rýchlejšie než svetlo',
          'Dopplerov jav funguje len za hranicou 5 miliárd ly',
        ],
        wrongEn: [
          'Andromeda holds blue stars incapable of redshifting',
          'Andromeda expands faster than c',
          'Doppler shifts fail under 5 billion ly',
        ],
        expSk: 'Kozmologické rozpínanie prevláda až na veľkých vzdialenostiach mimo gravitačne viazaných skupín galaxií.',
        expEn: 'Hubble expansion dominates beyond gravitationally bound groups; locally, peculiar velocities pull Andromeda toward us.',
      },
      {
        qSk: 'Prečo potrebuje vesmírny teleskop Jamesa Webba veľké zlaté zrkadlo a infračervené detektory na lov prvých galaxií po Veľkom tresku?',
        qEn: 'Why must JWST observe in infrared light to study the universe’s earliest galaxies?',
        correctSk: 'Rozpínanie vesmíru natiahlo ich pôvodné UV a viditeľné svetlo pri z > 8–14 do infračerveného oboru',
        correctEn: 'High redshifts (z > 8–14) stretch their originally UV and optical starlight cleanly into infrared wavelengths',
        wrongSk: [
          'Prvé galaxie svietili iba rádioaktívnym teplom pri 20 K',
          'Zlaté zrkadlo nevie odrážať žiadne iné svetlo než mikrovlnné',
          'Modré svetlo sa zničilo vo vnútri Mesiaca',
        ],
        wrongEn: [
          'First galaxies shone solely as 20 K dust',
          'Gold mirrors cannot bounce radio waves',
          'Blue photons evaporated near the Moon',
        ],
        expSk: 'Aby sme videli mladé hviezdy ranných galaxií, musíme ladiť detektor na ich natiahnutú infračervenú podobu.',
        expEn: 'Infrared sensitivity catches redshifted Lyman-break starlight emitted over 13 billion years ago.',
      },
    ],
  }),

  buildRichLesson({
    id: 68,
    courseId: 7,
    titleSk: 'Temná hmota a rotačné krivky galaxií',
    titleEn: 'Dark Matter and Galaxy Rotation Curves',
    introSk: 'Vonkajšie hviezdy v špirálových galaxiách obiehajú príliš rýchlo na to, aby ich udržala len viditeľná hmota – chýbajúcu gravitáciu vysvetľujeme neviditeľnou temnou hmotou.',
    introEn: 'Outer stars in spiral galaxies orbit far too fast to stay bound by visible stars and gas alone—requiring invisible halos of dark matter.',
    objectivesSk: [
      'Vysvetliť ploché rotačné krivky galaxií (Vera Rubinová) a merania hmotnosti kôp galaxií (Fritz Zwicky).',
      'Poznať nezávislé dôkazy temnej hmoty: gravitačné šošovkovanie (Zrážková kopa Bullet Cluster) a štruktúru CMB.',
      'Jasne oddeliť pevné gravitačné dôkazy od otvorenej otázky mikroskopickej podstaty častíc temnej hmoty.',
    ],
    objectivesEn: [
      'Read flat galactic rotation curves (Vera Rubin) and galaxy cluster velocity dispersions (Fritz Zwicky).',
      'Cite independent evidence from strong/weak gravitational lensing (Bullet Cluster) and CMB acoustic peaks.',
      'Separate strong gravitational evidence from open unknowns regarding dark matter particle identity.',
    ],
    contentSk: `Podľa Newtonovej gravitácie a Keplerových zákonov by rýchlosť obežného pohybu hviezd na vonkajšom okraji galaxie mala s rastúcou vzdialenosťou od hustého jadra klesať (podobne ako Neptún obieha pomalšie než Merkúr). Keď však koncom 70. rokov Vera Rubinová a Kent Ford presne zmerali rotačné krivky desiatok špirálových galaxií, rýchlosti na okrajoch neklesali – zostávali ploché až ďaleko za hranicou viditeľného svetla!

Ďalšie tri nezávislé stopy mieria k rovnakému záveru: vysoké rýchlosti galaxií v kupách (Fritz Zwicky 1933), silné gravitačné šošovkovanie svetla v kope Bullet Cluster (kde centrum hmotnosti leží mimo hlavnej hmotnosti röntgenového horúceho plynu) a akustické kmity v mape CMB (Planck), podľa ktorých bežná atómová (baryónová) hmota tvorí iba ~5 % energetickej hustoty vesmíru, zatiaľ čo nežiariaca chladná temná hmota asi ~27 % (~85 % všetkej hmoty).`,
    contentEn: `By Newtonian mechanics, outer stars far from a galaxy’s bright core should orbit slower with radius, just as Neptune lags Mercury. Yet Vera Rubin and Kent Ford’s precision spectroscopy in the late 1970s revealed flat rotation curves—outer stars speed around galaxies just as fast as inner stars.

Independent confirmations mount from Fritz Zwicky’s cluster velocities, gravitational lensing in the colliding Bullet Cluster (where mass maps trace collisionless dark matter rather than X-ray gas), and Planck CMB acoustic peaks—revealing ordinary baryonic matter makes up ~5% of cosmic energy density vs. ~27% non-baryonic dark matter (~85% of total matter).`,
    uncertaintySk: 'Zatiaľ čo gravitačný podpis chýbajúcej hmoty je podložený viacerými nezávislými metódami, samotná mikroskopická identita temnej hmoty zostáva JEDNOU Z NAJVÄČŠÍCH NEVYRIEŠENÝCH ZÁHAD FYZIKY: priame laboratórne detektory zatiaľ nepotvrdili ani WIMP častice, ani axióny, ani primordiálne čierne diery; menšina teoretikov skúma aj modifikácie gravitácie (MOND).',
    uncertaintyEn: 'While gravitational anomalies across galaxies, lensing clusters, and the CMB are robustly observed, dark matter’s microscopic identity remains UNSOLVED: laboratory searches have yet to detect WIMPs, axions, or primordial black holes directly, while modified-gravity proposals (MOND/TeVeS) remain actively tested.',
    terms: [
      {
        termSk: 'Plochá rotačná krivka galaxie',
        termEn: 'Flat Galaxy Rotation Curve',
        defSk: 'Pozorovaná závislosť obežnej rýchlosti hviezd a vodíka, ktorá s rastúcou vzdialenosťou od jadra neklesá, ale zostáva konštantná v dôsledku hala temnej hmoty.',
        defEn: 'Observed flat orbital-speed profile across outer galactic radii indicating an extended invisible dark-matter halo.',
      },
      {
        termSk: 'Baryónová vs. temná hmota',
        termEn: 'Baryonic vs. Non-Baryonic Matter',
        defSk: 'Baryónová je bežná atómová hmota z protónov a neutrónov (~5 % vesmíru); chladná temná hmota (~27 %) neinteraguje elektromagneticky.',
        defEn: 'Ordinary atomic matter (~5% of cosmic budget) vs. non-luminous dark matter (~27%) interacting purely via gravity.',
      },
    ],
    factsSk: [
      'Temná hmota nielenže drží rotujúce galaxie pohromade, ale jej gravitačné jamy v rannom vesmíre umožnili bežnému plynu zhluknúť sa do prvých galaxií tak rýchlo po Veľkom tresku.',
      'Pretože temná hmota neabsorbuje ani nevyžaruje fotóny (nezapája sa do elektromagnetickej sily), prechádza bez prekážok i cez iné častice temnej hmoty – pri zrážkach kôp galaxií ako Bullet Cluster tak halá preletia skrz seba bez trenia, zatiaľ čo horúci plyn sa zrazí v strede.',
    ],
    factsEn: [
      'Dark-matter potential wells seeded the rapid gravitational collapse of ordinary gas into early galaxies after recombination.',
      'In the colliding Bullet Cluster, X-ray-emitting normal gas slowed at the center while dark-matter halos passed cleanly through.',
    ],
    taskSk: 'V Encyklopédii – Kozmológia skontrolujte graf zloženia vesmíru (5 % bežná hmota, 27 % temná hmota, 68 % temná energia) a zoznámte sa so snímkou kopy Bullet Cluster.',
    taskEn: 'Review the cosmic energy budget (5% normal matter, 27% dark matter, 68% dark energy) and the Bullet Cluster lensing map in Cosmology.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'kozmologia',
      label: { sk: 'Pozrieť Temnú hmotu', en: 'Open Cosmology Encyclopedia' },
    },
    summarySk: 'Ploché rotačné krivky, gravitačné šošovkovanie a CMB dokazujú prítomnosť nežiariacej hmoty, ktorej časticovú podstatu veda naďalej hľadá.',
    summaryEn: 'Flat rotation curves, gravitational lensing, and CMB spectra demonstrate unseen gravitating mass whose exact particle identity remains under active search.',
    nextSk: 'V lekcii 69 preskúmame druhú, ešte záhadnejšiu neviditeľnú zložku vesmíru (~68 %), ktorá jeho rozpínanie dokonca urýchľuje – temnú energiu.',
    nextEn: 'Next, Lesson 69 examines the largest, most mysterious cosmic ingredient (~68%) driving accelerating expansion—dark energy.',
    quiz: [
      {
        qSk: 'Čo odhalili merania rýchlostí hviezd a vodíkového plynu na okrajoch špirálových galaxií (Vera Rubinová)?',
        qEn: 'What surprising feature did Vera Rubin’s spectroscopy uncover in the outer disks of spiral galaxies?',
        correctSk: 'Obežné rýchlosti s rastúcou vzdialenosťou od jadra neklesajú podľa Keplerových zákonov, ale zostávajú takmer rovnaké (plochá krivka)',
        correctEn: 'Orbital velocities stay nearly constant out to large radii rather than falling off as predicted from visible mass alone',
        wrongSk: [
          'Hviezdy na okraji galaxií stoja nehybne na mieste',
          'Všetky hviezdy sa otáčajú v opačnom smere k jadru',
          'Galaxie na okrajoch dosahujú rýchlosť väčšiu než svetlo',
        ],
        wrongEn: [
          'Outer stars stand completely stationary',
          'Outer rings spin backward against the bulge',
          'Disk edges surpass light speed',
        ],
        expSk: 'Plochá krivka naznačuje, že galaxiu obklopuje obrovské neviditeľné halo s hmotnosťou oveľa väčšou než svietiace hviezdy.',
        expEn: 'Sustained outer velocities imply massive, extended dark-matter halos enveloping luminous disks.',
      },
      {
        qSk: 'Aký je v súčasnosti presný vedecký stav ohľadom časticovej podstaty temnej hmoty?',
        qEn: 'What is the accurate scientific status of dark matter’s fundamental particle identity today?',
        correctSk: 'Gravitačný účinok je silne potvrdený viacerými pozorovaniami, no konkrétna častica (napr. WIMP či axión) zatiaľ nebola priamo detegovaná',
        correctEn: 'Gravitational evidence is compelling across multiple probes, while no dark-matter particle (e.g., WIMP or axion) has yet been directly detected in labs',
        wrongSk: [
          'Častice temnej hmoty sa bežne predávajú v pozemských laboratóriách ako kryštály',
          'Temná hmota je dokázaná zmes vodného ľadu a uhlia',
          'Všetky podzemné detektory už pred 30 rokmi potvrdili axióny',
        ],
        wrongEn: [
          'Dark-matter crystals are synthesized routinely in chemistry labs',
          'Dark matter was confirmed to be frozen carbon soot',
          'Axions were conclusively bottled 30 years ago',
        ],
        expSk: 'Vo vede je kľúčové priznať tento rozdiel: vieme, ako sa temná hmota gravitačne správa na veľkých mierkach, ale nepoznáme jej kvantovú časticu.',
        expEn: 'Cosmology tightly measures dark matter’s gravitational budget, yet direct particle discovery remains an open frontier.',
      },
      {
        qSk: 'Prečo kopa galaxií Bullet Cluster poskytuje jeden z najsilnejších argumentov v prospech časticovej temnej hmoty?',
        qEn: 'Why does the colliding Bullet Cluster provide strong evidence favoring collisionless dark matter?',
        correctSk: 'Mapa gravitačného šošovkovania ukazuje ťažisko hmoty tam, kde bez kolízie preletela temná hmota, oddelene od horúceho plynu zrazeného v strede',
        correctEn: 'Gravitational lensing maps locate peak mass centered on the galaxies/dark-matter halos rather than the shocked X-ray gas left in the middle',
        wrongSk: [
          'Pretože obsahuje iba jednu hviezdu veľkosti Mesiaca',
          'Pretože v nej vôbec neexistuje röntgenový plyn',
          'Pretože leží priamo v našej Slnečnej sústave',
        ],
        wrongEn: [
          'Because it holds only one Moon-sized star',
          'Because zero X-ray gas resides in galaxy clusters',
          'Because it passes between Earth and Mars',
        ],
        expSk: 'Hlavnú časť normálnej hmoty v kopách tvorí horúci plyn, ktorý sa pri zrážke zbrzdil, kým gravitačná hmotnosť ho predbieha spolu s galaxiami.',
        expEn: 'In clusters, normal baryonic mass sits primarily in hot X-ray gas; observing peak gravity offset from that gas points to collisionless dark mass.',
      },
    ],
  }),

  buildRichLesson({
    id: 69,
    courseId: 7,
    titleSk: 'Temná energia a zrýchľovanie rozpínania',
    titleEn: 'Dark Energy and Accelerating Cosmic Expansion',
    introSk: 'Namiesto spomaľovania gravitáciou hmoty sa rozpínanie nášho vesmíru posledných ~5 miliárd rokov naopak ZRÝCHĽUJE – poháňa ho záhadná temná energia.',
    introEn: 'Rather than slowing under matter’s gravitational pull, cosmic expansion has been ACCELERATING for the past ~5 billion years—driven by dark energy.',
    objectivesSk: [
      'Poznať objav zrýchľovania expanzie v roku 1998 na základe vzdialených supernov typu Ia (Nobelova cena 2011).',
      'Pochopiť úlohu kozmologickej konštanty Λ v štandardnom modeli ΛCDM (~68 % energetického obsahu vesmíru).',
      'Rozlíšiť hypotézu konštantnej energie vákua od dynamickej temnej energie (kvintesencie/DESI náznaky).',
    ],
    objectivesEn: [
      'Recount the 1998 Type Ia supernova discovery of cosmic acceleration (2011 Physics Nobel).',
      'Explain the cosmological constant Λ accounting for ~68% of the ΛCDM energy budget.',
      'Contrast static vacuum energy against evolving dynamical dark energy under ongoing DESI and Euclid tests.',
    ],
    contentSk: `Koncom 90. rokov očakávali dve nezávislé vedecké skupiny (Saul Perlmutter, Brian Schmidt, Adam Riess), že meraním vzdialených supernov typu Ia zmerajú, ako veľmi gravitácia všetkých galaxií spomaľuje rozpínanie vesmíru. Výsledok z roku 1998 však šokoval celý svet: vzdialené supernovy boli približne o 20–25 % slabšie (teda ďalej!), než predpovedal model spomaľujúceho vesmíru. Expanzia sa v posledných ~5 miliardách rokov zrýchľuje!

Najjednoduchším popisom tohto javu v Einsteinových rovniciach je kozmologická konštanta Λ (Lambda) – energia samotného prázdneho priestoru (vákua), ktorá si pri rozpínaní udržiava stálu hustotu, zatiaľ čo hustota normálnej i temnej hmoty riedením klesá. Podľa meraní Planck tvorí temná energia dnes ~68 % celkového obsahu vesmíru. Prvé mapy projektu DESI a európskej misie Euclid práve overujú, či je hustota temnej energie prísne konštantná, alebo sa v čase pomaly mení.`,
    contentEn: `In 1998, two competing supernova teams (led by Saul Perlmutter, Brian Schmidt, and Adam Riess) set out to measure how fast matter’s gravity slows cosmic expansion. Instead, distant Type Ia supernovae appeared ~20–25% dimmer—meaning farther away—revealing that cosmic expansion began accelerating roughly 5 billion years ago!

In standard ΛCDM cosmology, this acceleration arises from Einstein’s cosmological constant Λ (~68% of cosmic energy today): an intrinsic vacuum energy whose constant density outlasts diluting matter as volume grows. Next-generation surveys like DESI and ESA’s Euclid are currently testing whether dark energy density stays truly constant or slowly evolves over cosmic epochs.`,
    uncertaintySk: 'Čo je temná energia z hľadiska základnej kvantovej fyziky (prečo je pozorovaná energia vákua o ~120 rádov menšia než naivné kvantové predpovede), prípadne či je konštantná alebo mierne dynamická (ako naznačujú niektoré nedávne merania BAO z projektu DESI), patrí k najhlbším otvoreným otázkam vedy.',
    uncertaintyEn: 'Why quantum vacuum estimates exceed observed Λ by ~120 orders of magnitude—and whether dark energy is strictly constant or mildly dynamic as recent DESI BAO data hints—remain open mysteries.',
    terms: [
      {
        termSk: 'Temná energia (Λ)',
        termEn: 'Dark Energy (Λ)',
        defSk: 'Rozpínajúca zložka vesmíru (~68 % dnešnej hustoty energie) spôsobujúca zrýchlenú expanziu časopriestoru.',
        defEn: 'Repulsive cosmic energy component (~68% of today’s universe) driving late-time accelerating expansion.',
      },
      {
        termSk: 'Štandardný model ΛCDM',
        termEn: 'ΛCDM Standard Model',
        defSk: 'Aktuálne najúspešnejší kozmologický model spájajúci kozmologickú konštantu Λ (temná energia) a chladnú temnú hmotu (Cold Dark Matter).',
        defEn: 'Standard concordance cosmology combining a cosmological constant (Λ) and Cold Dark Matter (CDM).',
      },
    ],
    factsSk: [
      'Až do obdobia spred približne 5 miliárd rokov viedla v súboji gravitácia hmoty a vesmír sa spomaľoval; odkedy hustota hmoty riedením klesla pod hustotu temnej energie, prevládlo zrýchľovanie.',
      'Európsky vesmírny ďalekohľad Euclid vypustený v roku 2023 mapuje miliardy galaxií s cieľom presne zmerať geometriu temnej energie a rast štruktúr.',
    ],
    factsEn: [
      'Cosmic matter dominated gravity and slowed expansion until ~5 billion years ago, when diluting matter density fell below dark energy density.',
      'ESA’s Euclid space telescope (launched 2023) surveys billions of galaxies to pin down dark energy’s behavior.',
    ],
    taskSk: 'V Encyklopédii – Kozmológia preskúmajte úlohu supernov typu Ia v objave temnej energie a prínos európskej družice Euclid.',
    taskEn: 'Check Type Ia supernovae and ESA’s Euclid mission inside the Cosmology Encyclopedia.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'kozmologia',
      label: { sk: 'Pozrieť Temnú energiu', en: 'Open Cosmology Encyclopedia' },
    },
    summarySk: 'Temná energia (~68 % vesmíru) spôsobuje zrýchľovanie kozmickej expanzie v posledných miliardách rokov; jej fundamentálna podstata je naďalej predmetom výskumu.',
    summaryEn: 'Dark energy (~68% of cosmic energy) accelerates expansion today, with its microscopic nature and possible evolution under intense study.',
    nextSk: 'V záverečnej lekcii Kurzu 7 sa na základe zmeraného zloženia opýtame, aký dlhodobý osud čaká náš vesmír.',
    nextEn: 'In Lesson 70, we trace how the balance of matter and dark energy governs the ultimate fate of our universe.',
    quiz: [
      {
        qSk: 'Akým pozorovaním v roku 1998 astronómovia objavili, že rozpínanie vesmíru sa v súčasnosti zrýchľuje?',
        qEn: 'Which key observation in 1998 revealed that cosmic expansion is accelerating rather than slowing down?',
        correctSk: 'Vzdialené supernovy typu Ia boli slabšie (teda ležali ďalej), než predpovedal model spomaľovaného vesmíru',
        correctEn: 'Distant Type Ia supernovae appeared dimmer (and thus farther away) than decelerating models predicted',
        wrongSk: [
          'Meraním prílivu oceánov na Marse',
          'Pozorovaním spomalenia rotácie Mesiaca',
          'Fotografovaním slnečných škvŕn počas dňa',
        ],
        wrongEn: [
          'Measuring tidal heights on Mars',
          'Tracking slight lunar spin slowdown',
          'Daytime sunspot sketching',
        ],
        expSk: 'Slabší jas pri rovnakom červenom posune znamenal, že za ten čas vesmír narástol o čosi viac, pretože expanzia zrýchlila.',
        expEn: 'Fainter apparent brightness at a given redshift proved expansion accelerated during the photons’ transit.',
      },
      {
        qSk: 'Čo vyjadruje skratka „ΛCDM“ pre súčasný štandardný model kozmológie?',
        qEn: 'What two dominant ingredients are named in our standard “ΛCDM” cosmological model?',
        correctSk: 'Kozmologickú konštantu Λ (temnú energiu) a chladnú temnú hmotu (Cold Dark Matter)',
        correctEn: 'A cosmological constant Λ (dark energy) and Cold Dark Matter (CDM)',
        wrongSk: [
          'Ľadové kométy a dym v atmosfére',
          'Laserovú komunikáciu s Marsom',
          'Statický nekonečný vesmír bez Veľkého tresku',
        ],
        wrongEn: [
          'Lunar comets and dark meteors',
          'Laser communication arrays',
          'A static timeless cosmos without a Big Bang',
        ],
        expSk: 'Približne 68 % tvorí Λ, 27 % CDM a iba ~5 % viditeľná atómová hmota.',
        expEn: 'The model balances ~68% Λ, ~27% cold dark matter, and ~5% baryonic matter.',
      },
      {
        qSk: 'Ktorá historická zmena v dynamike vesmíru nastala pred približne 5 miliardami rokov?',
        qEn: 'What cosmic transition occurred roughly 5 billion years ago?',
        correctSk: 'Hustota zriedenej hmoty klesla pod úroveň temnej energie a expanzia prešla zo spomaľovania do zrýchľovania',
        correctEn: 'Diluting matter density dropped below dark energy density, flipping expansion from deceleration to acceleration',
        wrongSk: [
          'Vtedy došlo k Veľkému tresku',
          'Vtedy zmizli všetky hviezdy z Mliečnej cesty',
          'Vtedy prestali svietiť všetky kvazary v jednom týždni',
        ],
        wrongEn: [
          'The Big Bang occurred 5 billion years ago',
          'All stars vanished from the Milky Way',
          'Every quasar shut off in one week',
        ],
        expSk: 'Ako sa objem vesmíru zväčšoval, hustota hmoty klesala s treťou mocninou, kým vákuová energia Λ zostávala približne stála.',
        expEn: 'Because matter dilutes as 1/a³ while Λ remains roughly constant, dark energy inevitably took over late in cosmic time.',
      },
    ],
  }),

  buildRichLesson({
    id: 70,
    courseId: 7,
    titleSk: 'Osud vesmíru: Veľké ochladnutie či Veľké roztrhnutie',
    titleEn: 'Ultimate Fate of the Universe',
    introSk: 'Konečný scenár budúcnosti kozmu závisí od súboja medzi gravitáciou hmoty a povahou temnej energie – od večného chladnutia (Big Freeze) po Big Rip či Big Crunch.',
    introEn: 'The long-term fate of the cosmos hangs on dark energy’s equation of state—spanning eternal cooling (Big Freeze), Big Rip, or Big Crunch.',
    objectivesSk: [
      'Porovnať tri hlavné kozmologické scenáre: Veľké ochladnutie (Big Freeze), Veľké roztrhnutie (Big Rip) a Veľký krach (Big Crunch).',
      'Vysvetliť význam stavového parametra temnej energie w (w = -1 pre Λ vs. w < -1 pre fantómovú energiu).',
      'Opísať dlhodobý výhľad hviezdnej éry, éry degenerovaných pozostatkov a tepelnej smrti v ďalekej budúcnosti.',
    ],
    objectivesEn: [
      'Compare Big Freeze (Heat Death), Big Rip, and Big Crunch scenarios.',
      'Explain dark energy’s equation-of-state parameter w (w = -1 vs. w < -1 vs. evolving w > -1).',
      'Outline the far future from stellar exhaustion through black hole evaporation.',
    ],
    contentSk: `Budúci vývoj celého vesmíru určuje stavová rovnica temnej energie w (pomer jej tlaku k hustote energie):
- Ak platí čistá kozmologická konštanta Λ (w = -1), čo najlepšie zodpovedá súčasným meraniam: nastáva „Veľké ochladnutie“ (Big Freeze / Tepelná smrť). Vzdialené neviazané kopy galaxií sa zrýchlene vzdialia za náš kozmický horizont, plyn na tvorbu nových hviezd sa za stovky miliárd rokov vyčerpá, hviezdy vyhasnú na chladných bielych trpaslíkov a čierne diery sa za nepredstaviteľné éry (10⁶⁷–10¹⁰⁰ rokov) vyparia Hawkingovým žiarením.
- Ak by bola temná energia „fantómová“ (w < -1), jej hustota by časom rástla a v konečnom čase by roztrhla najprv kopy, potom Mliečnu cestu, planéty a nakoniec samotné atómy – „Veľké roztrhnutie“ (Big Rip).
- Ak by sa naopak temná energia rozpadla alebo obrátila (w > -1 či záporná konštanta), gravitácia by zastavila expanziu a obrátila vesmír do horúceho zmrštenia – „Veľký krach“ (Big Crunch).`,
    contentEn: `Cosmic destiny pivots on dark energy’s pressure-to-density ratio w:
- Pure cosmological constant (w = -1, favored by current data): leads to the Big Freeze (Heat Death). Unbound galaxy clusters accelerate beyond visibility, star formation halts over hundreds of billions of years, stellar embers cool dark, and black holes slowly evaporate over ~10⁶⁷–10¹⁰⁰ years.
- Phantom energy (w < -1): growing vacuum repulsion eventually unbinds galaxies, stars, planets, and atoms in a catastrophic Big Rip.
- Decaying or sign-flipping dark energy: could halt expansion and trigger gravitational collapse into a hot Big Crunch.`,
    uncertaintySk: 'Hoci pri súčasnej hodnote w ≈ -1 jednoznačne dominuje scenár večnej zrýchlenej expanzie (Veľké ochladnutie), extrapolácia na stovky miliárd rokov predpokladá stabilitu vákua a povahy temnej energie, ktorú aktívne overujú projekty Euclid a DESI.',
    uncertaintyEn: 'While w ≈ -1 currently favors the Big Freeze, projecting trillions of years assumes dark energy never evolves or undergoes a vacuum phase transition—an assumption actively tested by Euclid and DESI.',
    terms: [
      {
        termSk: 'Veľké ochladnutie (Big Freeze)',
        termEn: 'Big Freeze (Heat Death)',
        defSk: 'Scenár nekonečného rozpínania pri w = -1, kde sa vyčerpá plyn pre nové hviezdy a vesmír sa asymptoticky priblíži k maximálnej entropii a absolútnej nule.',
        defEn: 'Perpetual expansion scenario (w ≈ -1) where star formation ends and the universe cools toward maximum entropy.',
      },
      {
        termSk: 'Veľké roztrhnutie (Big Rip)',
        termEn: 'Big Rip',
        defSk: 'Hypotetický zánik vyvolaný silnejúcou fantómovou temnou energiou (w < -1), ktorá postupne roztrhá galaxie, hviezdy, planéty i atómy.',
        defEn: 'Hypothetical catastrophe under w < -1 phantom energy whose rising repulsion sequentially unbinds galaxies, stars, and atoms.',
      },
    ],
    factsSk: [
      'Aj pri scenári Veľkého ochladnutia zostane naša Miestna skupina galaxií (Mliečna cesta, Andromeda a ich satelity) gravitačne viazaná pohromade – zmiznú „len“ všetky vzdialené galaxie mimo nej za kozmickým horizontom.',
      'Pre porovnanie s 13,8 miliardami rokov doterajšej histórie sa posledné červené trpaslíky dožijú takmer 10 biliónov (10¹³) rokov – z hviezdnej éry vesmíru sme zažili len úplný začiatok!',
    ],
    factsEn: [
      'Even in a Big Freeze, our Local Group stays bound together as a single island galaxy while all distant unbound clusters slip past the cosmic horizon.',
      'At ~13.8 billion years old, the universe has barely started its stellar era—longest-lived red dwarfs will burn for ~10 trillion years.',
    ],
    taskSk: 'V Encyklopédii – Kozmológia skontrolujte časovú os ďalekej budúcnosti vesmíru a odhadnite, ako dlho ešte potrvá aktívne vznikání nových hviezd v galaxiách.',
    taskEn: 'Explore the cosmic far-future timeline inside the Cosmology Encyclopedia and compare the stellar era against cosmic age today.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'kozmologia',
      label: { sk: 'Pozrieť budúcnosť vesmíru', en: 'Open Cosmology Encyclopedia' },
    },
    summarySk: 'Dnešné merania najbližšie podporujú scenár Veľkého ochladnutia, hoci presné vlastnosti temnej energie naďalej overujeme.',
    summaryEn: 'Present observations favor an eternal Big Freeze expansion, while surveys test whether dark energy evolves over time.',
    nextSk: 'V kurze 8 zostúpime do najextrémnejších oblastí fyziky – k horizontu udalostí čiernych dier, gravitačným vlnám a hľadaniu života vo vesmíre.',
    nextEn: 'Course 8 dives into extreme physics: general relativity, event horizons, gravitational waves, exoplanets, and astrobiology.',
    quiz: [
      {
        qSk: 'Ktorý scenár budúcnosti vesmíru najlepšie zodpovedá súčasným meraniam (w ≈ -1, kladná konštanta Λ)?',
        qEn: 'Which long-term cosmic fate aligns best with current ΛCDM measurements (w ≈ -1)?',
        correctSk: 'Veľké ochladnutie (Big Freeze) – trvalé zrýchľované rozpínanie, postupné vyhasnutie hviezd a pokles teploty k nule',
        correctEn: 'The Big Freeze (Heat Death)—perpetual accelerating expansion until star formation ceases and remnants cool',
        wrongSk: [
          'Zrážka Slnka s Andromedou do budúceho roka',
          'Návrat do Veľkého krachu už o milión rokov',
          'Okamžité zmiznutie gravitácie na Zemi',
        ],
        wrongEn: [
          'Solar–Andromeda collision next year',
          'Big Crunch collapse within one million years',
          'Sudden disappearance of gravity on Earth',
        ],
        expSk: 'Pri w ≈ -1 expanzia nezastaví; galaxie mimo Miestnej skupiny sa stratia za horizontom a hviezdotvorba časom skončí.',
        expEn: 'With w ≈ -1, unbound clusters drift beyond visibility and remaining gas exhausts into a cold dark future.',
      },
      {
        qSk: 'Čím sa líši hypotetické „Veľké roztrhnutie“ (Big Rip) od pokojného Veľkého ochladnutia?',
        qEn: 'How would a hypothetical Big Rip differ from the gradual Big Freeze?',
        correctSk: 'Hustota fantómovej energie (w < -1) by časom rástla až do sily schopnej v konečnom čase roztrhnúť i jednotlivé hviezdy a atómy',
        correctEn: 'Growing phantom energy density (w < -1) would intensify until it tears apart galaxies, planets, and even atomic nuclei',
        wrongSk: [
          'Big Rip znamená návrat všetkého späť do horúceho bodu',
          'Pri Big Rip sa vesmír prestane hýbať a zohreje sa na 10 miliónov K',
          'Ide o názov vzniku Mesiaca',
        ],
        wrongEn: [
          'Big Rip collapses everything back into a hot singularity',
          'Big Rip stops motion and heats space to 10 million K',
          'Big Rip names the lunar impact origin',
        ],
        expSk: 'Kým kozmologická konštanta w = -1 nikdy neroztrhá viazané sústavy (atómy, Zeme), rastúca fantómová energia áno.',
        expEn: 'Constant Λ leaves bound planets and atoms intact, whereas diverging phantom repulsion breaks every scale.',
      },
      {
        qSk: 'Prečo nie sú budúce osudové predpovede kozmológie považované za stopercentne nemennú dogmu na bilióny rokov dopredu?',
        qEn: 'Why must far-future cosmological projections explicitly note remaining theoretical uncertainties?',
        correctSk: 'Stále testujeme, či sa hustota temnej energie v čase mení a či je kvantové vákuum nášho vesmíru dlhodobo stabilné',
        correctEn: 'Cosmologists are still verifying whether dark energy density evolves over time or if the vacuum state is metastable',
        wrongSk: [
          'Lebo ďalekohľady ešte nikdy neodmerali žiadnu galaxiu',
          'Pretože Slnko sa točí z východu na západ',
          'Lebo rýchlosť svetla sa mení každý piatok',
        ],
        wrongEn: [
          'Because telescopes have never photographed another galaxy',
          'Because the Sun orbits Earth backward',
          'Because vacuum light speed shifts weekly',
        ],
        expSk: 'Nové mapy BAO z projektov DESI a Euclid preverujú práve stabilitu temnej energie v rôznych obdobiach.',
        expEn: 'Precision surveys like Euclid and DESI directly probe whether dark energy stayed static across cosmic epochs.',
      },
    ],
  }),

  // =========================================================================
  // KURZ 8: Extrémny vesmír (Lekcie 71 - 80)
  // =========================================================================
  buildRichLesson({
    id: 71,
    courseId: 8,
    titleSk: 'Všeobecná teória relativity a zakrivenie časopriestoru',
    titleEn: 'General Relativity and Curved Spacetime',
    introSk: 'Albert Einstein v roku 1915 prepísal naše chápanie gravitácie: nie je to neviditeľné lano ťahajúce hmotu naprieč prázdnom, ale zakrivenie štvorrozmerného časopriestoru.',
    introEn: 'In 1915, Albert Einstein reframed gravity not as an invisible tether across flat void, but as curvature of four-dimensional spacetime itself.',
    objectivesSk: [
      'Vysvetliť John Wheelerovu vetu: „Časopriestor hovorí hmote, ako sa má pohybovať; hmota hovorí časopriestoru, ako sa má zakriviť.“',
      'Poznať tri klasické testy všeobecnej relativity (precesia Merkúra, ohyb svetla pri zatmení 1919, gravitačná dilatácia času).',
      'Pochopiť každodenný význam relativity pre presnosť navigácie GPS/Galileo.',
    ],
    objectivesEn: [
      'Articulate Wheeler’s principle linking spacetime geometry and mass-energy.',
      'Summarize classic tests: Mercury’s perihelion shift, 1919 starlight bending, and gravitational time dilation.',
      'Explain why GPS/Galileo satellites require relativistic clock corrections daily.',
    ],
    contentSk: `Podľa Newtona sa gravitácia prejavovala ako okamžitá príťažlivá sila medzi hmotami v absolútnom nemennom priestore a čase. Einsteinova Všeobecná teória relativity (1915) však zjednotila priestor a čas do pružnej štruktúry – časopriestoru. Hmotnosť a energia toto plátno ohýbajú a všetky telesá vrátane bezhmotných fotónov svetla nasledujú najrovnejšie možné dráhy (geodetiky) v tomto zakrivenom priestore.

Relativita nie je len abstraktná teória:
1. Vysvetlila nevysvetliteľné posúvanie perihélia Merkúra o 43″ za storočie.
2. Arthur Eddington počas úplného zatmenia Slnka v roku 1919 zmeral zdanlivé posunutie hviezd tesne pri okraji Slnka – dôkaz ohybu svetla gravitáciou (gravitačná šošovka).
3. Gravitačná dilatácia času znamená, že hodiny v silnejšej gravitácii (na povrchu Zeme) tikajú pomalšie než hodiny vo výške 20 200 km na družiciach GPS – bez korekcie o +38 mikrosekúnd denne (kombinácia všeobecnej a špeciálnej relativity) by sa navigácia GPS mýlila o viac ako 10 kilometrov každý deň!`,
    contentEn: `Whereas Newton modeled gravity as instantaneous force across rigid space and absolute time, Einstein’s General Relativity (1915) showed mass-energy curves dynamic four-dimensional spacetime, and freely falling bodies and photons follow curved geodesics within it.

General Relativity passed rigorous tests:
1. Explaining Mercury’s extra 43″-per-century orbital precession.
2. Confirming starlight deflection around the Sun during the 1919 eclipse (foundation of gravitational lensing).
3. Verifying gravitational time dilation: clocks deeper in Earth’s gravity well tick slower than orbital clocks. Without applying the net +38 microsecond/day relativistic correction, GPS positioning would drift by over 10 kilometers per day!`,
    terms: [
      {
        termSk: 'Gravitačná dilatácia času',
        termEn: 'Gravitational Time Dilation',
        defSk: 'Fyzikálny jav všeobecnej relativity, pri ktorom plynie čas pomalšie v silnejšom gravitačnom poli než v slabšom poli ďalej od hmotného telesa.',
        defEn: 'Relativistic slowing of clocks located deeper within a stronger gravitational potential compared to distant clocks.',
      },
      {
        termSk: 'Gravitačná šošovka',
        termEn: 'Gravitational Lensing',
        defSk: 'Ohyb dráhy svetelných lúčov okolo masívnych telies (galaxií či čiernych dier) v dôsledku zakrivenia časopriestoru, fungujúci ako prírodný kozmický ďalekohľad.',
        defEn: 'Deflection of distant starlight by curved spacetime around massive foreground galaxies or black holes.',
      },
    ],
    factsSk: [
      'Dokonca aj na Zemi je rozdiel medzi poschodiami merateľný – atómové hodiny položené o 1 meter vyššie tikajú o nepatrný zlomok rýchlejšie než hodiny na podlahe!',
      'Silné gravitačné šošovky kôp galaxií zosilňujú svetlo galaxií z čias prvých 500 miliónov rokov vesmíru až desiatkykrát, čo umožnilo JWST zachytiť hviezdy ako Earendel.',
    ],
    factsEn: [
      'Optical atomic clocks detect gravitational time dilation across vertical height differences of mere centimeters on Earth.',
      'Massive foreground galaxy clusters act as natural gravitational lenses magnifying infant galaxies tens of times for JWST.',
    ],
    taskSk: 'V Encyklopédii – Astrofyzika alebo Čierne diery vyhľadajte princíp gravitačnej šošovky (Einsteinove prstence) a význam korekcií v satelitnej navigácii.',
    taskEn: 'Look up gravitational lensing (Einstein rings) and relativistic GPS timekeeping in the Astrophysics Encyclopedia.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'astrofyzika',
      label: { sk: 'Otvoriť sekciu Astrofyzika', en: 'Open Astrophysics Encyclopedia' },
    },
    summarySk: 'Gravitácia je zakrivením štvorrozmerného časopriestoru, ktoré ohýba dráhu svetla a mení tempo plynutia času.',
    summaryEn: 'Gravity manifests as curved four-dimensional spacetime, bending light paths and altering clock rates with potential depth.',
    nextSk: 'V lekcii 72 posunieme Einsteinove rovnice do ich najextrémnejšieho riešenia – ku Schwarzschildovmu polomeru a čiernej diere.',
    nextEn: 'In Lesson 72, we push Einstein’s field equations to their most extreme exact solution—black holes and the Schwarzschild radius.',
    quiz: [
      {
        qSk: 'Čo musia neustále započítavať atómové hodiny na družiciach GPS/Galileo, aby navigácia na mobile nepochybila o vyše 10 km denne?',
        qEn: 'Why must GPS and Galileo navigation satellites continuously apply Einsteinian relativistic clock corrections?',
        correctSk: 'Hodiny na obežnej dráhe v slabšej gravitácii a pri orbitálnej rýchlosti tikajú iným tempom než hodiny na povrchu Zeme',
        correctEn: 'Orbital clocks run faster in weaker gravity (minus smaller velocity slowing), totaling ~38 microseconds daily offset',
        wrongSk: [
          'Zemská atmosféra spomaľuje rádiové vlny na rýchlosť chôdze',
          'Družice menia každú minútu svoju hmotnosť na nulu',
          'Svetlo vo vákuu má nulovú rýchlosť',
        ],
        wrongEn: [
          'Air slows GPS radio waves to walking speed',
          'Satellites swap mass to zero each minute',
          'Vacuum light speed vanishes in orbit',
        ],
        expSk: 'Kombinácia gravitačného zrýchlenia (+45 μs/deň) a rýchlostného spomalenia (-7 μs/deň) dáva ~+38 μs/deň – čo pri rýchlosti svetla predstavuje chybu ~11 km/deň!',
        expEn: 'Gravitational time speedup (+45 μs/day) minus kinematic slowing (-7 μs/day) yields ~38 μs/day—~11 km/day of drift if uncorrected.',
      },
      {
        qSk: 'Aký jav pozoroval Arthur Eddington počas úplného zatmenia Slnka v máji 1919 na potvrdenie Einsteinovej relativity?',
        qEn: 'What phenomenon did Arthur Eddington measure during the May 1919 total solar eclipse to confirm General Relativity?',
        correctSk: 'Zdanlivý posun polohy hviezd v tesnej blízkosti okraja Slnka v dôsledku ohybu ich svetla zakriveným časopriestorom',
        correctEn: 'Apparent angular shifts of stars near the Sun’s limb caused by starlight bending in curved solar spacetime',
        wrongSk: [
          'Prechod kométy Halley cez povrch Venuše',
          'Zastavenie rotácie Slnka počas zatmenia',
          'Objavenie desiatej planéty medzi Slnkom a Merkúrom',
        ],
        wrongEn: [
          'Halley’s Comet impacting Venus',
          'The Sun halting its axial spin during totality',
          'A tenth planet between Mercury and the Sun',
        ],
        expSk: 'Ohyb lúčov bol presne dvojnásobný oproti naivnému newtonovskému odhadu, v dokonalom súlade s Einsteinovým výpočtom.',
        expEn: 'Measured deflection (~1.75″) matched Einstein’s exact prediction—twice the Newtonian value.',
      },
      {
        qSk: 'Prečo dokážu aj bezhmotné fotóny svetla meniť svoj smer v blízkosti hmotnej galaxie (gravitačná šošovka)?',
        qEn: 'Why are massless light photons deflected near massive galaxies despite having zero rest mass?',
        correctSk: 'Fotóny nasledujú najpriamejšiu cestu (geodetiku) cez časopriestor, ktorý hmota galaxie fyzicky zakrivila',
        correctEn: 'Photons travel along geodesics through spacetime that massive galaxies physically curve',
        wrongSk: [
          'Fotóny sú zložené z ťažkých kamenných zŕn',
          'Svetlo sa odráža od atmosféry galaxie ako od zrkadla',
          'Fotóny spomaľujú na nulu v blízkosti hviezd',
        ],
        wrongEn: [
          'Photons carry solid silicate rest mass',
          'Galactic air reflects photons like aluminum glass',
          'Photons drop to zero speed near stars',
        ],
        expSk: 'Zakrivenie časopriestoru ovplyvňuje trajektóriu všetkého, čo sa ním pohybuje – bez ohľadu na pokojovú hmotnosť.',
        expEn: 'Curved spacetime geometry bends trajectories of both massive particles and massless radiation.',
      },
    ],
  }),

  buildRichLesson({
    id: 72,
    courseId: 8,
    titleSk: 'Čo je čierna diera a Schwarzschildov polomer',
    titleEn: 'Black Holes and the Schwarzschild Radius',
    introSk: 'Karl Schwarzschild už pár týždňov po zverejnení Einsteinových rovníc našiel presné riešenie opisujúce oblasť časopriestoru, z ktorej niet návratu.',
    introEn: 'Within weeks of Einstein publishing General Relativity, Karl Schwarzschild derived its first exact solution—defining the boundary of no return.',
    objectivesSk: [
      'Vypočítať a pochopiť význam Schwarzschildovho polomeru Rs = 2GM / c².',
      'Rozlíšiť horizont udalostí od centrálnej singularity a objasniť neplatnosť mýtu o „kozmickom vysávači“.',
      'Vysvetliť slapový jav „špagetizácie“ pri páde k menším vs. supermasívnym čiernym dieram.',
    ],
    objectivesEn: [
      'Apply Rs = 2GM / c² to calculate the Schwarzschild radius of any mass.',
      'Debunk the cosmic vacuum-cleaner myth and contrast stellar vs. supermassive tidal forces.',
      'Explain tidal spaghettification gradients near black holes.',
    ],
    contentSk: `Čierna diera je oblasť časopriestoru s takou koncentrovanou hmotnosťou v malom objeme, že úniková rýchlosť na jej hranici dosahuje rýchlosť svetla c. Polomer takejto hranice pre nerotujúce sférické teleso vypočítal v roku 1916 Karl Schwarzschild:
Rs = 2 G M / c² (pre Slnko je to ~2,95 km, pre Zem iba ~8,9 milimetra!).

Dva časté mýty:
1. Čierna diera NIE JE všemocný „kozmický vysávač“: keby sa Slnko zrazu magicky stlačilo do 3-kilometrovej čiernej diery s rovnakou hmotnosťou, gravitácia na obežnej dráhe Zeme vo vzdialenosti 1 AU by sa vôbec nezmenila – Zem by pokojne obiehala ďalej (len v tme a chlade)! Extrémne gravitačné rozdiely nastávajú až veľmi blízko pri horizonte.
2. Špagetizácia (roztrhanie obrovským rozdielom gravitácie medzi hlavou a nohami padajúceho telesa) vás roztrhá dávno pred horizontom pri malej 10 M☉ čiernej diere, no pri obrej supermasívnej čiernej diere (miliardy M☉) sú slapové sily na horizonte takmer neciteľné a horizont by ste prekročili bez poškodenia – kým by vás vnútri neodvrátiteľne nestrhla centrálna oblasť.`,
    contentEn: `A black hole forms when mass concentrates within its Schwarzschild radius Rs = 2GM/c², where escape velocity hits the speed of light c—about ~2.95 km for the Sun or ~8.9 millimeters for Earth!

Two crucial truths shatter pop-culture myths:
1. Black holes are NOT cosmic vacuum cleaners: if the Sun instantly collapsed into a 3-km black hole of identical mass, Earth’s 1 AU orbit would continue completely unchanged (just dark and freezing). Extreme gravity strikes only very close to the horizon.
2. Tidal stretching (“spaghettification”) shreds objects well outside a 10 M☉ stellar black hole, yet at the horizon of a billion-solar-mass supermassive black hole, tidal gradients are gentle enough to cross alive before reaching the inner core.`,
    terms: [
      {
        termSk: 'Schwarzschildov polomer (Rs)',
        termEn: 'Schwarzschild Radius (Rs)',
        defSk: 'Polomer sférického horizontu udalostí nerotujúcej čiernej diery daný vzťahom Rs = 2GM/c².',
        defEn: 'Radius of a non-rotating black hole’s spherical event horizon given by Rs = 2GM/c².',
      },
      {
        termSk: 'Špagetizácia',
        termEn: 'Spaghettification',
        defSk: 'Extrémne natiahnutie objektu v smere pádu a stlačenie po stranách vplyvom obrovského gradientu slapovej gravitácie blízko malej čiernej diery.',
        defEn: 'Extreme vertical stretching and horizontal compression caused by steep radial tidal gradients near compact black holes.',
      },
    ],
    factsSk: [
      'Hoci priemerná hustota čiernej diery hmotnosti Zeme (priemer 1,8 cm) je nepredstaviteľná, pri najväčších supermasívnych čiernych dierach (~50 miliárd M☉) je priemerná „hustota“ vnútri ich obrovského horizontu nižšia než hustota vzduchu!',
      'Príčina je jednoduchá: polomer Rs rastie lineárne s hmotnosťou M, no objem s treťou mocninou R³, preto priemerná hustota klesá ako 1 / M².',
    ],
    factsEn: [
      'Because Rs scales linearly with mass while enclosed volume grows as R³, the average interior density inside ultra-massive black holes (>10¹⁰ M☉) is actually less than Earth’s air!',
      'Karl Schwarzschild derived this solution while serving on the artillery front during World War I in late 1915.',
    ],
    taskSk: 'Vypočítajte pomocou pomeru ~3 km × (M / M☉) polomer horizontu udalostí pre stelárnu čiernu dieru 10 M☉ aj pre Sagittarius A* (4,3 milióna M☉).',
    taskEn: 'Using Rs ≈ 3 km × (M / M☉), calculate horizon radii for a 10 M☉ stellar hole and Sagittarius A* (4.3 million M☉).',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'cierne-diery',
      label: { sk: 'Pozrieť Čierne diery', en: 'Open Black Holes Encyclopedia' },
    },
    summarySk: 'Schwarzschildov polomer určuje veľkosť horizontu; ďaleko od neho pôsobí čierna diera rovnakou gravitáciou ako bežná hviezda tej istej hmotnosti.',
    summaryEn: 'Rs sets horizon scale; far away, a black hole exerts identical Newtonian gravity to any normal star of equal mass.',
    nextSk: 'V lekcii 73 preskúmame vlastnosti samotného horizontu udalostí a rotujúcu ergosféru reálnych Kerrových čiernych dier.',
    nextEn: 'Next, Lesson 73 explores rotating Kerr black holes, event horizons, and energy-extracting ergospheres.',
    quiz: [
      {
        qSk: 'Čo by sa okamžite stalo s obežnou dráhou Zeme, keby sa naše Slnko práve teraz zmenilo na čiernu dieru s PRESNE ROVNAKOU hmotnosťou 1 M☉?',
        qEn: 'What would happen to Earth’s orbit if the Sun instantaneously turned into a black hole of the EXACT same 1 M☉ mass?',
        correctSk: 'Obežná dráha Zeme by zostala úplne nezmenená (len by na Zemi nastala tma a mráz)',
        correctEn: 'Earth’s orbital path would remain completely unchanged (though Earth would turn dark and freeze)',
        wrongSk: [
          'Zem by bola okamžite vtiahnutá dovnútra za 5 minút',
          'Zem by odletela von zo Slnečnej sústavy',
          'Mesiac by sa rozpadol na prstenec',
        ],
        wrongEn: [
          'Earth would get sucked inside within 5 minutes',
          'Earth would fling out into deep space',
          'The Moon would immediately shatter',
        ],
        expSk: 'Mimo pôvodného polomeru Slnka je gravitačné pole určené iba celkovou hmotnosťou M; čierna diera nemá žiadnu „extra saciu silu“.',
        expEn: 'Outside the original stellar radius, gravity depends purely on mass M—black holes exert no extra suction at 1 AU.',
      },
      {
        qSk: 'Približne aký polomer by mala Zem, keby sme celú jej hmotnosť stlačili pod Schwarzschildov polomer?',
        qEn: 'Roughly how large is Earth’s Schwarzschild radius if its entire mass were compressed into a black hole?',
        correctSk: 'Iba okolo 9 milimetrov (veľkosť guľôčky alebo arašidu)',
        correctEn: 'Only around 9 millimeters (marble-sized)',
        wrongSk: ['Okolo 6 371 kilometrov', 'Približne 300 metrov', 'Vyše 150 miliónov kilometrov'],
        wrongEn: ['Around 6,371 kilometers', 'Roughly 300 meters', 'Over 150 million kilometers'],
        expSk: 'Dosadením hmotnosti Zeme 5,97×10²⁴ kg do vzorca 2GM/c² vyjde ~8,87 mm.',
        expEn: 'Plugging Earth’s mass into 2GM/c² yields ~8.87 millimeters.',
      },
      {
        qSk: 'Kde sú slapové sily roztrhávajúce padajúce teleso („špagetizácia“) tesne na horizonte udalostí NAJMENEJ extrémne?',
        qEn: 'Where are tidal spaghettification gradients right at the event horizon GENTLEST?',
        correctSk: 'Pri obrích supermasívnych čiernych dierach (miliardy M☉), pretože ich horizont leží ďaleko od stredu',
        correctEn: 'At supermassive black holes (billions of M☉) because their event horizon lies vastly farther from the center',
        wrongSk: [
          'Pri miniatúrnych primordiálnych čiernych dierach veľkosti protónu',
          'Pri ľahkých 3 M☉ stelárnych čiernych dierach',
          'Špagetizácia na Zemi trhá všetky hory',
        ],
        wrongEn: [
          'At proton-sized micro black holes',
          'At lightweight 3 M☉ stellar holes',
          'Equally lethal at every mass scale',
        ],
        expSk: 'Slapový gradient na horizonte je nepriamo úmerný M² – veľká supermasívna diera má na okraji veľmi mierny gradient.',
        expEn: 'Surface tidal force scales inversely with M², leaving billion-solar-mass horizons surprisingly gentle to cross.',
      },
    ],
  }),

  buildRichLesson({
    id: 73,
    courseId: 8,
    titleSk: 'Horizont udalostí a ergosféra',
    titleEn: 'Event Horizons and Rotating Ergospheres',
    introSk: 'Reálne čierne diery vo vesmíre takmer vždy rýchlo rotujú – okolo ich horizontu vzniká skrútená oblasť zvaná ergosféra, ktorá strháva samotný časopriestor.',
    introEn: 'Real cosmic black holes spin rapidly, dragging surrounding spacetime into a twisted outer region called the ergosphere.',
    objectivesSk: [
      'Pochopiť charakteristiku horizontu udalostí ako jednosmernej hranice časopriestoru.',
      'Vysvetliť Kerrovu rotujúcu čiernu dieru, strhávanie sústavy (frame-dragging) a oblasť ergosféry.',
      'Poznať Penroseov proces a Blandfordov-Znajekov mechanizmus napájania relativistických výtryskov.',
    ],
    objectivesEn: [
      'Define the event horizon as a one-way causal boundary in spacetime.',
      'Describe Kerr black holes, Lense–Thirring frame dragging, and the ergosphere.',
      'Explain how Penrose and Blandford–Znajek mechanisms extract black-hole spin energy.',
    ],
    contentSk: `Zatiaľ čo Schwarzschildova čierna diera je idealizovaný nerotujúci model, skutočné hviezdy i galaktické jadrá majú veľký moment hybnosti – preto takmer každá čierna diera vo vesmíre rotuje (Kerrovo riešenie, Roy Kerr 1963).

Horizont udalostí je jednosmerná kauzálna membrána: vnútri neho smerujú všetky budúce svetelné dráhy dovnútra k stredu, takže informácia ani fotón nemôžu preniknúť späť von. Pri rotujúcej Kerrovej čiernej diere vzniká navyše VONKU nad horizontom sploštená oblasť zvaná ergosféra. V ergosfére rotujúca čierna diera strháva samotný časopriestor (Lenseov-Thirringov jav / frame-dragging) rýchlejšie než c voči vzdialenému pozorovateľovi – žiadny objekt tam nedokáže stáť nehybne a musí obiehať v smere rotácie diery! Keďže ergosféra leží ešte VONKU pred horizontom, možno z nej pomocou Penroseovho procesu alebo magnetických polí (Blandfordov-Znajekov jav) vyťažiť až ~29 % rotačnej energie diery a poháňať tak obrie výtrysky kvazarov!`,
    contentEn: `While Schwarzschild idealized a stationary mass, collapsing stars retain spin, creating rotating Kerr black holes (solved by Roy Kerr in 1963).

Inside the event horizon, all future light cones tilt strictly inward—no signal can escape. Outside a spinning Kerr horizon lies a flattened zone called the ergosphere, where rotating mass drags spacetime itself (frame-dragging) so powerfully that nothing can stay stationary relative to distant stars—everything must co-rotate. Because the ergosphere sits OUTSIDE the horizon, the Penrose process and magnetic Blandford–Znajek fields can tap up to ~29% of spin energy to launch relativistic AGN jets!`,
    terms: [
      {
        termSk: 'Ergosféra',
        termEn: 'Ergosphere',
        defSk: 'Oblasť mimo horizontu udalostí rotujúcej Kerrovej čiernej diery, kde je časopriestor strhávaný do rotácie a odkiaľ možno čerpať rotačnú energiu.',
        defEn: 'Region outside a spinning black hole’s horizon where spacetime is dragged into forced rotation, permitting spin-energy extraction.',
      },
      {
        termSk: 'Strhávanie časopriestoru (Frame-dragging)',
        termEn: 'Frame-Dragging',
        defSk: 'Relativistický jav, pri ktorom rotujúce hmotné teleso otáča samotnou geometriou okolitého časopriestoru (overený aj na obežnej dráhe Zeme sondou Gravity Probe B).',
        defEn: 'Twisting of local inertial frames by a spinning massive body, verified around Earth by Gravity Probe B.',
      },
    ],
    factsSk: [
      'Podľa teorémy „bez vlasov“ (no-hair theorem) je každá klasická stacionárna čierna diera vo vesmíre úplne popísaná iba troma číslami: hmotnosťou, momentom hybnosti (spinom) a elektrickým nábojom.',
      'Roger Penrose ukázal, že ak do ergosféry vletí teleso a rozdelí sa tak, že jedna časť spadne dnu po záporno-energetickej dráhe, druhá časť vyletí von s väčšou energiou na úkor spomalenia rotácie čiernej diery.',
    ],
    factsEn: [
      'By the no-hair theorem, any stationary astrophysical black hole is fully described by just three traits: mass, spin, and electric charge.',
      'Spacecraft satellite Gravity Probe B confirmed Earth’s subtle frame-dragging effect using ultra-precise cryogenic gyroscopes.',
    ],
    taskSk: 'V Encyklopédii – Čierne diery si pozrite schému Kerrovej čiernej diery (horizont udalostí, statický limit ergosféry a polárne výtrysky).',
    taskEn: 'Examine the rotating Kerr black hole diagram (horizon, ergosphere boundary, and polar jets) in the Black Holes Encyclopedia.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'cierne-diery',
      label: { sk: 'Pozrieť Kerrove čierne diery', en: 'Open Black Holes Encyclopedia' },
    },
    summarySk: 'Horizont je bod bez návratu, kým vonkajšia ergosféra rotujúcej čiernej diery strháva priestor a poháňa mocné kozmické výtrysky.',
    summaryEn: 'Event horizons seal causality, while spinning black-hole ergospheres drag spacetime and power relativistic jets.',
    nextSk: 'Keď sa dve takéto čierne diery spoja, rozochvejú samotnú tkaninu priestoru v lekcii 74 – gravitačnými vlnami v LIGO.',
    nextEn: 'When two black holes spiral together, they ring spacetime itself in Lesson 74—detected by LIGO gravitational waves.',
    quiz: [
      {
        qSk: 'Prečo možno z oblasti „ergosféry“ okolo rotujúcej čiernej diery stále získať energiu alebo uniknúť von?',
        qEn: 'Why can particles or energy still escape back out to space from inside the ergosphere?',
        correctSk: 'Ergosféra sa rozprestiera EŠTE VONKU mimo horizontu udalostí (medzi horizontom a statickým limitom)',
        correctEn: 'Because the ergosphere lies OUTSIDE the event horizon, between the horizon and the static limit',
        wrongSk: [
          'V ergosfére nefunguje rýchlosť svetla',
          'Ergosféra je priamo uprostred singularity',
          'Rotačná energia vychádza tunelom cez Mesiac',
        ],
        wrongEn: [
          'The speed of light exceeds c inside it',
          'The ergosphere is buried at the central singularity',
          'Wormholes eject light out past the Moon',
        ],
        expSk: 'Hoci v ergosfére nedokážete stáť voči hviezdam nehybne, stále sa nachádzate nad horizontom udalostí a raketa alebo fotón môže odletieť von.',
        expEn: 'Though you cannot remain stationary against frame-dragging, escape paths outward still exist above the event horizon.',
      },
      {
        qSk: 'Ktorými troma jedinými makroskopickými parametrami možno podľa teorémy „bez vlasov“ úplne opísať klasickú čiernu dieru?',
        qEn: 'According to the “no-hair theorem,” which three quantities completely specify an astrophysical black hole?',
        correctSk: 'Hmotnosťou, momentom hybnosti (rotáciou) a elektrickým nábojom',
        correctEn: 'Mass, angular momentum (spin), and electric charge',
        wrongSk: [
          'Farbou, teplotou povrchu a počtom kráterov',
          'Chemickým zastúpením železa, uhlíka a zlata',
          'Vekom, polohou v súhvezdí a počtom mesiacov',
        ],
        wrongEn: [
          'Surface color, craters, and cloud cover',
          'Iron, carbon, and gold chemical ratios',
          'Age, constellation label, and ring count',
        ],
        expSk: 'Všetky podrobnosti o tom, z čoho sa diera sformovala (hviezda či oblak plynu), sa za horizontom vymažú okrem týchto troch veličín.',
        expEn: 'Once matter crosses the horizon, all compositional details vanish, leaving solely mass, spin, and charge.',
      },
      {
        qSk: 'Čo znamená jav „strhávania sústavy“ (frame-dragging) v blízkosti rotujúcej čiernej diery?',
        qEn: 'What physical effect does “frame-dragging” describe near a spinning black hole?',
        correctSk: 'Rotujúca hmota unáša samotnú štruktúru časopriestoru so sebou v smere svojej rotácie',
        correctEn: 'The spinning black hole drags surrounding spacetime geometry itself along in its direction of rotation',
        wrongSk: [
          'Zrkadlá ďalekohľadu sa samy otáčajú na statíve',
          'Čas plynie pozadu do minulosti',
          'Planéty menia svoju hmotnosť podľa farby svetla',
        ],
        wrongEn: [
          'Telescope frames vibrate mechanically',
          'Time flows backward into the past',
          'Color alters planetary mass',
        ],
        expSk: 'V ergosfére je toto unášanie také silné, že lokálne svetelné kužele sú naklonené v smere rotácie diery.',
        expEn: 'Frame-dragging tilts local light cones forcefully in the spin direction inside the ergosphere.',
      },
    ],
  }),

  buildRichLesson({
    id: 74,
    courseId: 8,
    titleSk: 'Gravitačné vlny a ich detekcia observatóriom LIGO',
    titleEn: 'Gravitational Waves and LIGO Detection',
    introSk: 'Keď v septembri 2015 laserové ramená LIGO prvýkrát zachytili chvenie priestoru z dvoch zrážajúcich sa čiernych dier, ľudstvo prvýkrát „počulo“ samotnú hudbu časopriestoru.',
    introEn: 'In September 2015, LIGO’s laser arms captured faint ripples from two colliding black holes—opening gravitational-wave astronomy.',
    objectivesSk: [
      'Vysvetliť podstatu gravitačných vĺn ako priečneho naťahovania a stláčania priestoru šíriaceho sa rýchlosťou c.',
      'Pochopiť princíp Michelsonovho laserového interferometra v LIGO (ramená 4 km, citlivosť 10⁻¹⁸ m – zlomok šírky protónu!).',
      'Poznať prelomovú mnohokánálovú udalosť GW170817 (splynutie neutrónových hviezd – kilonova).',
    ],
    objectivesEn: [
      'Describe gravitational waves as transverse quadrupole spacetime ripples traveling at light speed c.',
      'Understand how 4-km LIGO laser interferometers detect sub-proton arm-length strains (~10⁻²¹).',
      'Explain multi-messenger astronomy unlocked by neutron-star merger GW170817.',
    ],
    contentSk: `Pred sto rokmi Einstein predpovedal, že zrýchlené pohyby nesymetrických hmotných objektov (napr. tesná dvojica obiehajúcich čiernych dier) musia vysielať zvlnenie samotného priestoru – gravitačné vlny – letiace rýchlosťou svetla c. Keď vlna preletí cez Zem, priestor v jednom smere o zlomok natiahne a v kolmom smere o zlomok stlačí.

Problém bol rozmer tohto efektu: zmena dĺžky 4-kilometrových vákuových ramien detektorov LIGO (USA) a Virgo (Taliansko) pri zrážke čiernych dier vzdialenej vyše miliardu svetelných rokov predstavovala menej než tisícinu priemeru jediného protónu (~10⁻¹⁸ metra)! Prelom prišiel 14. septembra 2015 (udalosť GW150914), keď splynutie dvoch čiernych dier (~36 a 29 M☉) premenilo asi 3 hmotnosti Slnka za zlomok sekundy na čistú energiu gravitačných vĺn. V auguste 2017 udalosť GW170817 zachytila súčasne gravitačné vlny aj gama a optický záblesk (kilonovu) zo zrážky neutrónových hviezd – dôkaz vzniku zlata a platiny!`,
    contentEn: `Einstein predicted that accelerating asymmetric masses—such as inspiraling black holes—radiate transverse ripples of curved spacetime traveling at c. Passing waves alternately stretch one axis while squeezing the perpendicular axis.

The measurement challenge was staggering: across LIGO’s 4-km perpendicular laser arms, a black-hole merger over a billion light-years away shifts length by less than a thousandth of a proton’s diameter (~10⁻¹⁸ m)! On September 14, 2015 (GW150914), LIGO captured two ~36 and ~29 M☉ black holes merging and radiating ~3 solar masses purely as spacetime ripples. In August 2017, GW170817 launched multi-messenger astronomy by catching gravitational waves alongside gamma rays and optical kilonova light from colliding neutron stars—confirming cosmic r-process creation of gold and platinum.`,
    terms: [
      {
        termSk: 'Gravitačná vlna',
        termEn: 'Gravitational Wave',
        defSk: 'Priečne zvlnenie geometrie časopriestoru vyvolané zrýchleným pohybom hmotných nesymetrických sústav, šíriace sa rýchlosťou svetla.',
        defEn: 'Transverse ripple of spacetime strain generated by accelerating asymmetric masses, propagating at light speed c.',
      },
      {
        termSk: 'Kilonova (GW170817)',
        termEn: 'Kilonova (GW170817)',
        defSk: 'Prechodné rádioaktívne zjasnenie po zrážke dvoch neutrónových hviezd, pri ktorom sa uvoľnia ťažké prvky ako zlato a platina.',
        defEn: 'Radioactive optical/infrared afterglow of two colliding neutron stars forging heavy r-process elements like gold and platinum.',
      },
    ],
    factsSk: [
      'Počas finálneho zlomku sekundy splynutia GW150914 uvoľnili čierne diery vo forme gravitačných vĺn na krátko viac výkonu než všetky svietiace hviezdy pozorovateľného vesmíru dohromady.',
      'Európska vesmírna agentúra ESA pripravuje trojicu družíc LISA s laserovými ramenami dlhými 2,5 milióna km vo vesmíre na zachytenie zrážok supermasívnych čiernych dier.',
    ],
    factsEn: [
      'During the final milliseconds of GW150914, gravitational-wave power briefly outshone all stars across the entire observable universe combined.',
      'ESA’s upcoming space interferometer LISA will span 2.5-million-km laser arms to hear colliding supermassive black holes.',
    ],
    taskSk: 'V Encyklopédii – Astrofyzika vyhľadajte udalosti GW150914 a GW170817 a porovnajte signál „chirp“ s narastajúcou frekvenciou pred splynutím.',
    taskEn: 'Inspect GW150914 and GW170817 multi-messenger detections in the Astrophysics Encyclopedia.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'astrofyzika',
      label: { sk: 'Pozrieť Gravitačné vlny', en: 'Open Astrophysics Encyclopedia' },
    },
    summarySk: 'Laserová interferometria LIGO/Virgo meria zvlnenie priestoru menšie než protón a odhaľuje zrážky čiernych dier i kilonovy.',
    summaryEn: 'LIGO/Virgo interferometers measure sub-proton spacetime strain, probing black-hole mergers and gold-forging kilonovae.',
    nextSk: 'Kým klasická relativita predpovedá dokonale čierne diery, v lekcii 75 spojíme gravitáciu s kvantovou fyzikou – Hawkingovo žiarenie.',
    nextEn: 'Next, Lesson 75 blends quantum field theory with gravity to explore Hawking radiation and black hole evaporation.',
    quiz: [
      {
        qSk: 'Akou rýchlosťou sa cez vesmír šíria gravitačné vlny podľa teórie relativity a priameho merania GW170817?',
        qEn: 'At what speed do gravitational waves propagate across the universe, as confirmed directly by GW170817?',
        correctSk: 'Rýchlosťou svetla vo vákuu c (približne 299 792 km/s)',
        correctEn: 'At the vacuum speed of light c (~299,792 km/s)',
        wrongSk: [
          'Rýchlosťou zvuku 340 m/s',
          'Nekonečnou rýchlosťou okamžite bez oneskorenia',
          'Desaťkrát pomalšie než svetlo',
        ],
        wrongEn: [
          'Speed of sound at 340 m/s',
          'Instantaneously at infinite speed',
          'Ten times slower than light',
        ],
        expSk: 'Pri udalosti GW170817 dorazili gravitačné vlny aj gama fotóny po 130 miliónoch rokov letu v rozmedzí iba ~1,7 sekundy!',
        expEn: 'Gravitational waves and gamma photons from GW170817 arrived within 1.7 seconds of one another after a 130-Mly journey.',
      },
      {
        qSk: 'Aký kľúčový objav priniesla koordinovaná detekcia gravitačných vĺn i svetla z udalosti GW170817?',
        qEn: 'What landmark astrophysical proof emerged from observing both gravitational waves and light from GW170817?',
        correctSk: 'Zrážky dvoch neutrónových hviezd (kilonovy) sú hlavným miestom vzniku ťažkých prvkov ako zlato, platina a urán',
        correctEn: 'Binary neutron-star mergers (kilonovae) are prime cosmic forges for heavy r-process elements like gold and platinum',
        wrongSk: [
          'Že neutrónové hviezdy sú zložené z vody',
          'Že na Zemi vzniká zlato vo vnútri stromov',
          'Že gama záblesky vznikajú na Mesiaci',
        ],
        wrongEn: [
          'Neutron stars are made of water ice',
          'Gold forms inside terrestrial oceans',
          'Gamma rays originate on the Moon',
        ],
        expSk: 'Spektrum kilonovy priamo odhalilo čerstvo vykované ťažké jadrá lantanoidov a ťažkých kovov v oblaku r-procesu.',
        expEn: 'Reddish kilonova spectra directly verified freshly forged lanthanides and heavy elements.',
      },
      {
        qSk: 'Čo presne pri prechode gravitačnej vlny zaznamenávajú kolmé 4 km ramená lasera v LIGO?',
        qEn: 'What physical quantity do LIGO’s perpendicular 4-km laser arms directly measure when a wave passes?',
        correctSk: 'Nepatrné striedavé natiahnutie jedného ramena a skrátenie druhého ramena samotným časopriestorom (~10⁻¹⁸ m)',
        correctEn: 'Microscopic alternating stretching of one arm and squeezing of the perpendicular arm via spacetime strain (~10⁻¹⁸ m)',
        wrongSk: [
          'Rádioaktívny prach prilietajúci zo Slnka',
          'Teplotu atmosféry v Spojených štátoch',
          'Zmenu farby Mesiaca v splne',
        ],
        wrongEn: [
          'Solar radioactive dust grains',
          'Atmospheric air temperature fluctuations',
          'Color changes on the Full Moon',
        ],
        expSk: 'Laserový interferometrický systém porovnáva fázu lúčov z dvoch kolmých tunelov s citlivosťou menšou ako zlomok protónu.',
        expEn: 'Laser interference tracks sub-proton phase shifts between two orthogonal ultra-high-vacuum beam tubes.',
      },
    ],
  }),

  buildRichLesson({
    id: 75,
    courseId: 8,
    titleSk: 'Hawkingovo žiarenie a vyparovanie čiernych dier',
    titleEn: 'Hawking Radiation and Black Hole Evaporation',
    introSk: 'V roku 1974 Stephen Hawking spojil kvantovú teóriu polí so zakriveným časopriestorom a ukázal prekvapivý dôsledok: čierne diery nie sú úplne čierne.',
    introEn: 'In 1974, Stephen Hawking merged quantum field theory with curved spacetime near event horizons—discovering black holes slowly glow and evaporate.',
    objectivesSk: [
      'Pochopiť teoretický vznik Hawkingovho žiarenia na hranici horizontu udalostí.',
      'Vysvetliť vzťah teploty a hmotnosti: menšie čierne diery sú teplejšie a vyparujú sa rýchlejšie než obrie.',
      'Poznať informačný paradox čiernych dier a rozlíšiť túto pevnú teoretickú predpoveď od chýbajúceho priameho astronomického merania.',
    ],
    objectivesEn: [
      'Outline Hawking’s quantum-field mechanism at event horizons.',
      'Explain why smaller black holes have higher Hawking temperatures and evaporate far faster.',
      'Recognize the black hole information paradox and distinguish robust theory from missing direct astrophysical observation.',
    ],
    contentSk: `Podľa klasickej Einsteinovej relativity nemôže z čiernej diery uniknúť nič. Keď však Stephen Hawking aplikoval kvantovú mechaniku (kvantové fluktuácie vákua) na okraj horizontu udalostí, dospel k prekvapivému výsledku: horizont narúša vákuové módy tak, že pre vzdialeného pozorovateľa diera pomaly vyžaruje slabé tepelné spektrum – Hawkingovo žiarenie – čím pomaly stráca svoju hmotnosť a energiu.

Teplota žiarenia je nepriamo úmerná hmotnosti diery: obria čierna diera hmotnosti Slnka má teplotu iba ~60 miliardtín kelvina (6 × 10⁻⁸ K) – oveľa chladnejšiu než reliktné žiarenie (2,7 K), takže dnes z okolitého vesmíru viac energie prijíma než vyžiari a vyparovať sa začne až v ďalekej budúcnosti (10⁶⁷ rokov!). Naopak, hypotetická mikroskopická diera hmotnosti veľkej hory by žiarila ako žeravá pec a vybuchla zábleskom žiarenia.`,
    contentEn: `Classical General Relativity seals black holes permanently. Yet applying quantum field theory near curved event horizons led Stephen Hawking in 1974 to predict thermal blackbody emission—Hawking radiation—slowly draining mass and energy over vast timescales.

Hawking temperature scales inversely with black hole mass: a 1 M☉ black hole glows at a frigid ~60 billionths of a kelvin (~6 × 10⁻⁸ K), absorbing far more CMB heat (2.7 K) today than it emits, and needing ~10⁶⁷ years to evaporate! Hypothetical tiny mountain-mass primordial black holes, by contrast, would blaze fiercely and end in gamma-ray bursts.`,
    uncertaintySk: 'Hawkingovo žiarenie je teoreticky veľmi široko uznávaným výsledkom poloklasickej kvantovej gravitácie (potvrdeným v akustických analógoch), no vzhľadom na extrémnu slabosť astrofyzikálnych dier zatiaľ NEBOLO priamo pozorované na skutočnej vesmírnej čiernej diere. Rozuzlenie informačného paradoxu čiernych dier je takisto aktívnou témou kvantovej gravitácie.',
    uncertaintyEn: 'Hawking radiation is a cornerstone prediction of quantum field theory in curved spacetime (tested in lab sonic analogs), yet remains UNDETECTED directly from real cosmic black holes due to vanishingly low brightness. The black hole information paradox also remains under intense theoretical study.',
    terms: [
      {
        termSk: 'Hawkingovo žiarenie',
        termEn: 'Hawking Radiation',
        defSk: 'Teoreticky predpovedané slabé tepelné žiarenie unikajúce z okolia horizontu udalostí v dôsledku kvantových javov v silnej gravitácii.',
        defEn: 'Predicted weak thermal radiation emitted just outside black hole horizons due to quantum field effects in curved spacetime.',
      },
      {
        termSk: 'Informačný paradox',
        termEn: 'Black Hole Information Paradox',
        defSk: 'Hlboký spor medzi kvantovou mechanikou (informácia sa nesmie stratiť) a úplným tepelným vyparovaním čiernej diery bez stopy po tom, čo do nej padlo.',
        defEn: 'Tension between quantum unitarity (information preservation) and thermal black hole evaporation seemingly erasing infalling states.',
      },
    ],
    factsSk: [
      'Čím menšia je čierna diera, tým je jej Hawkingova teplota vyššia a záver vyparovania je čoraz rýchlejší a explozívnejší.',
      'Bežné stelárne ani supermasívne čierne diery sa dnes nevyparujú – pohlcujú 2,7 K fotóny z reliktného žiarenia rýchlejšie, než strácajú energiu.',
    ],
    factsEn: [
      'Smaller black holes glow hotter and accelerate exponentially toward an explosive final evaporation.',
      'Every known stellar and supermassive black hole absorbs far more energy from the 2.7 K CMB today than it loses via Hawking emission.',
    ],
    taskSk: 'V Encyklopédii – Čierne diery skontrolujte porovnanie času vyparovania 1 M☉ čiernej diery (~10⁶⁷ rokov) s doterajším vekom vesmíru (~1,38 × 10¹⁰ rokov).',
    taskEn: 'Compare the ~10⁶⁷-year evaporation timescale of a 1 M☉ black hole against cosmic age (~1.38 × 10¹⁰ yrs) in the Black Holes Encyclopedia.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'cierne-diery',
      label: { sk: 'Pozrieť Hawkingovo žiarenie', en: 'Open Black Holes Encyclopedia' },
    },
    summarySk: 'Kvantové efekty pri horizonte predpovedajú pomalé tepelné vyparovanie čiernych dier, na priame astronomické potvrdenie však zatiaľ čakáme.',
    summaryEn: 'Quantum horizon effects predict slow black hole evaporation, though direct astronomical observation awaits future breakthroughs.',
    nextSk: 'V lekcii 76 preskúmame najjasnejšie skutočné explózie pozorované dnes v ďalekom vesmíre – gama záblesky (GRB).',
    nextEn: 'Next, Lesson 76 explores the brightest observed blasts since the Big Bang—gamma-ray bursts (GRBs).',
    quiz: [
      {
        qSk: 'Ako závisí teplota Hawkingovho žiarenia čiernej diery od jej hmotnosti?',
        qEn: 'How does a black hole’s Hawking temperature depend on its mass?',
        correctSk: 'Nepriamo úmerne: menšie čierne diery sú teplejšie a vyparujú sa omnoho rýchlejšie než obrie',
        correctEn: 'Inversely: smaller black holes glow hotter and evaporate vastly faster than massive ones',
        wrongSk: [
          'Priamo úmerne: obrie čierne diery sa vyparia za pár sekúnd',
          'Všetky čierne diery majú teplotu presne 5 772 K',
          'Teplota vôbec nezávisí od hmotnosti',
        ],
        wrongEn: [
          'Directly: supermassive holes evaporate within seconds',
          'All black holes glow at 5,772 K',
          'Temperature is completely independent of mass',
        ],
        expSk: 'Veľké galaktické čierne diery majú teplotu zlomkov miliardtín kelvina a žijú takmer večne; miniatúrne diery by boli extrémne horúce.',
        expEn: 'Because surface gravity at the horizon decreases with larger radius, massive holes are ultra-frigid while tiny holes burn fiercely.',
      },
      {
        qSk: 'Prečo sa dnešné známe hviezdne čierne diery (napr. Cygnus X-1) v skutočnosti ešte nezmenšujú vyparovaním?',
        qEn: 'Why are known astrophysical black holes like Cygnus X-1 currently gaining rather than losing energy?',
        correctSk: 'Ich Hawkingova teplota (~10⁻⁹ K) je oveľa nižšia než teplota okolitého reliktného žiarenia (2,7 K), takže pohlcujú viac, než vyžiaria',
        correctEn: 'Their ~10⁻⁹ K Hawking temperature is far colder than the surrounding 2.7 K CMB, so they absorb more heat than they emit',
        wrongSk: [
          'Hawkingovo žiarenie začína fungovať iba vnútri Slnečnej sústavy',
          'Okolo nich nie je žiadne vákuum',
          'Každá hviezdna diera má teplotu 1 milión K',
        ],
        wrongEn: [
          'Hawking effects occur only near planets',
          'No quantum fields exist around stars',
          'Stellar black holes glow at 1 million K',
        ],
        expSk: 'Až keď rozpínanie vesmíru ochladí reliktné žiarenie pod nanokelviny, preváži čistý únik energie.',
        expEn: 'Net evaporation begins only trillions of years from now once cosmic expansion cools the CMB below nanokelvins.',
      },
      {
        qSk: 'Aký je experimentálny a pozorovací status Hawkingovho žiarenia vo vesmírnej astronómii?',
        qEn: 'What is the current empirical observational status of astrophysical Hawking radiation?',
        correctSk: 'Je teoreticky silne podložené (a napodobnené v laboratórnych analógoch), no zo skutočnej kozmickej čiernej diery zatiaľ nebolo priamo zachytené',
        correctEn: 'Theoretically robust (and echoed in lab analog systems), yet never directly detected from a real cosmic black hole',
        wrongSk: [
          'Bežne ho fotografujeme každú noc z okna mobilným telefónom',
          'Misia Apollo 11 odobrala jeho vzorku na Mesiaci',
          'Bolo matematicky vyvrátené v roku 1975',
        ],
        wrongEn: [
          'Photographed nightly with smartphone cameras',
          'Collected directly by Apollo 11',
          'Disproved mathematically in 1975',
        ],
        expSk: 'Slabosť signálu (~10⁻⁸ K oproti 2,7 K šumu) zatiaľ bráni priamemu zmeraniu pri hviezdnych ani galaktických čiernych dierach.',
        expEn: 'Astrophysical Hawking flux lies orders of magnitude beneath cosmic background and telescope noise.',
      },
    ],
  }),

  buildRichLesson({
    id: 76,
    courseId: 8,
    titleSk: 'Gama záblesky (GRB) – najsilnejšie explózie vo vesmíre',
    titleEn: 'Gamma-Ray Bursts (GRBs) – Cosmic Megablasts',
    introSk: 'Gama záblesky dokážu za niekoľko sekúnd uvoľniť toľko energie, koľko Slnko vyžiari za celých 10 miliárd rokov svojho života.',
    introEn: 'Gamma-ray bursts release in mere seconds as much focused energy as our Sun emits across its entire 10-billion-year lifetime.',
    objectivesSk: [
      'Odlíšiť dlhé GRB (>2 s – kolaps rýchlo rotujúcej hmotnej hviezdy / hypernova) od krátkych GRB (<2 s – splynutie neutrónových hviezd).',
      'Vysvetliť úlohu úzkych relativistických výtryskov (beaming) pri zdanlivej obrovskej svietivosti GRB.',
      'Poznať náhodný objav GRB studenovojnovými družicami Vela a dnešné observatóriá Swift a Fermi.',
    ],
    objectivesEn: [
      'Contrast long GRBs (>2 s, collapsars/hypernovae) from short GRBs (<2 s, neutron-star mergers).',
      'Explain relativistic jet collimation (beaming) behind their extreme observed luminosity.',
      'Recall their accidental 1967 discovery by Vela satellites and monitoring via Swift and Fermi.',
    ],
    contentSk: `Koncom 60. rokov americké vojenské satelity Vela monitorujúce zakázané jadrové testy v atmosfére zachytili prudké záblesky gama lúčov prichádzajúce nie zo Zeme, ale z hlbokého vesmíru! Dnes gama teleskopy Swift a Fermi detekujú zhruba jeden GRB každý deň naprieč miliardami svetelných rokov.

Delia sa na dve hlavné rodiny:
1. Dlhé gama záblesky (>2 sekundy, až minúty): zrod novej čiernej diery alebo magnetaru pri kolapse veľmi hmotnej, rýchlo rotujúcej hviezdy („kolapsar / hypernova“).
2. Krátke gama záblesky (<2 sekundy, niekedy milisekundy): splynutie dvoch neutrónových hviezd (alebo neutrónovej hviezdy a čiernej diery), presne ako potvrdila udalosť GW170817.
Kľúč k nepredstaviteľnému jasu spočíva v úzkych lúčoch (relativistický beaming): energia nevybuchuje rovnomerne do všetkých strán ako žiarovka, ale je sústredená do dvoch úzkych výtryskov letiacich 99,99 % rýchlosti svetla. Zbadáme len tie, ktorých lúč náhodou mieri smerom k Zemi.`,
    contentEn: `In the late 1960s, U.S. Vela military satellites watching for banned nuclear tests unexpectedly detected cosmic gamma-ray flashes from deep space. Today, NASA’s Swift and Fermi observatories catch roughly one GRB per day across billions of light-years.

Two primary channels generate GRBs:
- Long GRBs (>2 seconds): core collapse of rapidly spinning massive stars (collapsars/hypernovae) birthing a black hole or magnetar.
- Short GRBs (<2 seconds): mergers of binary neutron stars (verified alongside GW170817).
Their staggering apparent brilliance relies on tight jet beaming: rather than glowing spherically, focused jets at >99.9% c funnel energy cleanly along twin narrow cones—we detect only bursts aimed nearly toward Earth.`,
    terms: [
      {
        termSk: 'Gama záblesk (GRB)',
        termEn: 'Gamma-Ray Burst (GRB)',
        defSk: 'Najenergetickejší krátkodobý elektromagnetický výbuch vo vesmíre (milisekundy až minúty), po ktorom nasleduje dosvit v röntgenovom a optickom svetle.',
        defEn: 'Most luminous known electromagnetic explosions, flashing in gamma rays before fading through X-ray and optical afterglows.',
      },
      {
        termSk: 'Kolapsar (Collapsar)',
        termEn: 'Collapsar',
        defSk: 'Rýchlo rotujúca extrémne hmotná hviezda chudobná na vodíkovú obálku, ktorej jadro skolabuje na čiernu dieru s výtryskami dlhého GRB.',
        defEn: 'Rapidly spinning massive star whose core collapse forms an accreting black hole launching relativistic long-GRB jets.',
      },
    ],
    factsSk: [
      'V októbri 2022 zasiahol Zemi rekordný blízky dlhý záblesk GRB 221009A (prezývaný BOAT – „Brightest Of All Time“), ktorý bol natoľko silný, že merateľne narušil elektrické vlastnosti hornej ionosféry Zeme zo vzdialenosti 2 miliárd ly!',
      'Napriek sile GRB je zemská atmosféra spoľahlivý štít – povrch planéty by mohol ohroziť len priamy zásah lúča z veľmi blízkej hviezdy v našej galaxii namierenej presne na nás (čoho riziko v dohľadnom čase je mimoriadne nízke).',
    ],
    factsEn: [
      'GRB 221009A (“BOAT” – Brightest Of All Time, Oct 2022) momentarily perturbed Earth’s upper ionosphere despite exploding ~2 billion light-years away.',
      'Only a Galactic GRB aimed strictly head-on within a few thousand light-years could threaten Earth’s ozone—an extraordinarily rare alignment.',
    ],
    taskSk: 'V Encyklopédii – Astronomické javy alebo Astrofyzika vyhľadajte záznam o GRB 221009A a porovnajte dlhé a krátke gama záblesky.',
    taskEn: 'Check GRB 221009A and short vs. long GRB origins in the Encyclopedia.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'astronomicke-javy',
      label: { sk: 'Pozrieť Gama záblesky', en: 'Open Astronomical Phenomena' },
    },
    summarySk: 'Dlhé GRB rodia kolapsary hmotných hviezd, krátke splynutia neutrónových hviezd; úzky lúč beaming násobí ich zdanlivý jas.',
    summaryEn: 'Collapsars spark long GRBs while neutron-star mergers drive short GRBs, focused brightly into narrow relativistic beams.',
    nextSk: 'Po energetických explóziách sa v lekcii 77 obrátime k mierumilovnejším svetom okolo iných hviezd – tisíckam objavených exoplanét.',
    nextEn: 'Turning from cosmic blasts, Lesson 77 explores thousands of discovered worlds orbiting distant suns—exoplanets.',
    quiz: [
      {
        qSk: 'Čo je hlavnou príčinou vzniku KRÁTKYCH gama zábleskov (< 2 sekundy)?',
        qEn: 'What catastrophic cosmic event primarily triggers SHORT gamma-ray bursts (<2 seconds)?',
        correctSk: 'Zrážka a splynutie dvoch neutrónových hviezd (prípadne neutrónovej hviezdy s čiernou dierou)',
        correctEn: 'Inspiral and merger of two neutron stars (or a neutron star with a black hole)',
        wrongSk: [
          'Zrážka dvoch asteroidov pri Marse',
          'Pokojné chladnutie bieleho trpaslíka',
          'Jarná rovnodennosť na Zemi',
        ],
        wrongEn: [
          'Main-belt asteroid collisions',
          'Quiet cooling of white dwarfs',
          'Equinox alignment at Earth',
        ],
        expSk: 'Tento scenár definitívne potvrdilo súbežné zachytenie gravitačných vĺn a krátkeho záblesku pri GW170817.',
        expEn: 'GW170817 paired a short GRB directly with binary neutron-star gravitational waves.',
      },
      {
        qSk: 'Prečo nepozorujeme gama záblesk z každej hmotnej supernovy, ale iba zo zlomku takýchto kolapsov?',
        qEn: 'Why do we detect a GRB from only a small fraction of massive stellar collapses?',
        correctSk: 'Energia je sústredená do dvoch úzkych relativistických výtryskov a záblesk vidíme len vtedy, ak jeden lúč mieri smerom na Zem',
        correctEn: 'Energy channels into twin tight relativistic jets, making bursts detectable only when a beam aims near Earth',
        wrongSk: [
          'Gama fotóny dokážu letieť iba na vzdialenosť 10 AU',
          'Teleskop Swift sleduje oblohu len cez deň',
          'Väčšina hviezd nie je v našom vesmíre',
        ],
        wrongEn: [
          'Gamma rays vanish past 10 AU',
          'Swift observes solely at daytime',
          'Most supernovae lack photons',
        ],
        expSk: 'Relativistický beaming zároveň vysvetľuje obrovský zdanlivý jas na miliardy svetelných rokov bez potreby nerealistickej celkovej energie.',
        expEn: 'Narrow beaming explains huge apparent isotropic brightness without unphysical total energy budgets.',
      },
      {
        qSk: 'Aký historický pôvod mal samotný náhodný objav gama zábleskov koncom 60. rokov 20. storočia?',
        qEn: 'How were cosmic gamma-ray bursts unexpectedly discovered in the late 1960s?',
        correctSk: 'Americké družice Vela hľadajúce zakázané pozemské jadrové skúšky zachytili záblesky prichádzajúce z hlbokého vesmíru',
        correctEn: 'U.S. Vela satellites monitoring for banned terrestrial nuclear tests detected flashes arriving from deep space',
        wrongSk: [
          'Objavil ich Galileo Galilei ďalekohľadom v roku 1610',
          'Zachytili ich prvé ponorky pod Antarktídou',
          'Predpovedali ich astronómovia ako signál z planéty Venuša',
        ],
        wrongEn: [
          'Spotted visually by Galileo in 1610',
          'Recorded by Antarctic submarines',
          'Tracked solely from Venus',
        ],
        expSk: 'Na základe časového posunu príletu medzi viacerými družicami Vela Ray Klebesadel vylúčil Zem i Slnko ako zdroj.',
        expEn: 'Timing arrivals across multiple Vela spacecraft ruled out Earth and the Sun, proving extrasolar origins.',
      },
    ],
  }),

  buildRichLesson({
    id: 77,
    courseId: 8,
    titleSk: 'Exoplanéty a metódy ich objavovania',
    titleEn: 'Exoplanets and Detection Methods',
    introSk: 'Od prvého potvrdeného objavu okolo hviezdy podobnej Slnku (51 Pegasi b, 1995) dnes poznáme vyše 5 700 potvrdených planét mimo Slnečnej sústavy.',
    introEn: 'Since 51 Pegasi b in 1995, astronomers have confirmed more than 5,700 exoplanets orbiting distant stars—revealing worlds utterly unlike our own.',
    objectivesSk: [
      'Pochopiť metódu tranzitnej fotometrie (Kepler, TESS) a určovanie polomeru planéty z hĺbky poklesu jasu.',
      'Vysvetliť metódu radiálnych rýchlostí (Dopplerovo kývanie hviezdy) a určovanie minimálnej hmotnosti.',
      'Poznať priame zobrazovanie koronagrafom a transmisnú spektroskopiu atmosfér pomocou JWST.',
    ],
    objectivesEn: [
      'Explain transit photometry (Kepler/TESS) yielding planetary radius from dip depth.',
      'Explain radial-velocity Doppler spectroscopy yielding planetary mass.',
      'Describe direct coronagraph imaging and JWST atmospheric transmission spectroscopy.',
    ],
    contentSk: `Pozorovať malú tmavú planétu priamo vedľa miliardkrát jasnejšej hviezdy je ako hľadať svätojánsku mušku vedľa prístavného reflektora z druhého konca štadióna. Preto astronómovia využívajú najmä dve dômyselné nepriame metódy:
1. Tranzitná metóda (Kepler, TESS): ak rovina dráhy exoplanéty leží v línii nášho pohľadu, planéta pri každom obehu prejde pred hviezdou a nepatrne stlmí jej svetlo (pri Zemi pred Slnkom len o ~0,008 %, pri horúcom Jupiteri ~1 %). Z veľkosti poklesu určíme polomer planéty a opakované prechody dajú obežnú dobu. Navyše pri prechode časť svetla hviezdy prefiltruje atmosféra planéty – JWST z toho číta prítomnosť vodnej pary, CO₂ či metánu!
2. Metóda radiálnych rýchlostí (Michel Mayor a Didier Queloz 1995, Nobelova cena 2019): neviditeľná planéta gravitačne ťahá materskú hviezdu k sebe a od seba okolo spoločného ťažiska, čo sa v spektre hviezdy prejaví ako pravidelný Dopplerov posun čiar k modrej a červenej – z neho vypočítame hmotnosť planéty!`,
    contentEn: `Spotting a dim planet beside a star a billion times brighter resembles catching a firefly beside a stadium searchlight. Hence two dominant indirect techniques lead discovery:
1. Transit photometry (Kepler, TESS): when an orbit aligns edge-on, a planet dims starlight briefly—~1% for a gas giant, ~0.008% for Earth—revealing radius and orbital period. During transits, starlight skimming the planet’s atmosphere allows JWST transmission spectroscopy to detect H₂O, CO₂, CH₄, or clouds.
2. Radial velocity (Mayor & Queloz 1995): orbiting planets tug host stars subtly toward and away from Earth around their shared barycenter, yielding periodic Doppler wobbles that measure planetary mass.`,
    terms: [
      {
        termSk: 'Tranzitná metóda',
        termEn: 'Transit Photometry',
        defSk: 'Meranie drobného pravidelného poklesu jasnosti hviezdy pri prechode exoplanéty pred jej diskom; určuje polomer a periódu obehu.',
        defEn: 'Detecting periodic tiny dips in a star’s brightness as an aligned exoplanet crosses its disk, revealing radius and period.',
      },
      {
        termSk: 'Metóda radiálnych rýchlostí',
        termEn: 'Radial Velocity (Doppler) Method',
        defSk: 'Sledovanie periodického Dopplerovho posunu spektrálnych čiar hviezdy spôsobeného gravitačným kývaním okolo spoločného ťažiska s planétou.',
        defEn: 'Measuring periodic Doppler shifts in a star’s spectrum caused by its gravitational tug from an orbiting planet.',
      },
    ],
    factsSk: [
      'Najrozšírenejším typom planét v našej galaxii sú podľa dát Kepler a TESS tzv. „superzeme“ a „subneptúny“ (veľkosťou medzi Zemou a Neptúnom) – paradoxne taký typ planéty v našej Slnečnej sústave vôbec nemáme!',
      'Spojením tranzitného polomeru a hmotnosti z radiálnych rýchlostí získame priemernú hustotu exoplanéty a odlíšime kamenný svet od nadýchaného plynného obra.',
    ],
    factsEn: [
      'Kepler surveys showed “super-Earths” and “sub-Neptunes” (1–4 Earth radii) are the Milky Way’s most common planets—yet absent from our own Solar System.',
      'Combining transit radius with radial-velocity mass yields bulk density, separating rocky worlds from puffy gas envelopes.',
    ],
    taskSk: 'V Encyklopédii – Kozmické telesá alebo Astrofyzika vyhľadajte sústavu 7 skalnatých planét TRAPPIST-1 a pozrite si, koľko z nich prechádza pred svojou hviezdou.',
    taskEn: 'Look up the seven-planet TRAPPIST-1 system in the Encyclopedia to compare its compact resonant transits against our Solar System.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'kozmicke-telesa',
      label: { sk: 'Pozrieť Exoplanéty', en: 'Open Celestial Bodies' },
    },
    summarySk: 'Tranzitná fotometria a radiálne rýchlosti spoločne odhaľujú veľkosť, hmotnosť, hustotu a zloženie atmosfér tisícov exoplanét.',
    summaryEn: 'Transits and radial velocities work hand in hand to reveal sizes, masses, densities, and atmospheric chemistry across thousands of worlds.',
    nextSk: 'Keď nájdeme kamennú exoplanétu, v lekcii 78 preveríme, či leží v správnej vzdialenosti pre tekutú vodu – v obývateľnej zóne.',
    nextEn: 'Next, Lesson 78 evaluates whether rocky exoplanets sit at the right distance for liquid water—inside the circumstellar habitable zone.',
    quiz: [
      {
        qSk: 'Aký kľúčový parameter exoplanéty dokážeme zmerať kombináciou tranzitnej metódy (polomer) a radiálnych rýchlostí (hmotnosť)?',
        qEn: 'What fundamental physical property of an exoplanet emerges by combining transit radius with radial-velocity mass?',
        correctSk: 'Priemernú hustotu planéty (či ide o kamennú planétu, ľadový svet alebo plynovú guľu)',
        correctEn: 'Bulk mean density—revealing whether the planet is rocky, ice/water-rich, or gas-dominated',
        wrongSk: [
          'Meno jej objaviteľa v starogréčtine',
          'Presný počet stromov na povrchu',
          'Vzdialenosť od stredu Andromedy',
        ],
        wrongEn: [
          'The ancient Greek name of its galaxy',
          'Total forest tree count',
          'Distance from Andromeda’s center',
        ],
        expSk: 'Polomer dá objem (4/3 πR³) a hmotnosť vydelená objemom okamžite ukáže hustotu v g/cm³.',
        expEn: 'Radius sets volume and mass divided by volume yields bulk density in g/cm³.',
      },
      {
        qSk: 'Prečo misie Kepler a TESS odhalili tranzitom iba zlomok z celkového počtu skutočných planét okolo sledovaných hviezd?',
        qEn: 'Why do transit missions like Kepler and TESS detect only a small geometric fraction of existing planets?',
        correctSk: 'Pretože rovina dráhy exoplanéty musí byť z nášho pohľadu natočená takmer presne hranou, aby planéta prekryla kotúč hviezdy',
        correctEn: 'Because the planet’s orbital plane must align nearly edge-on from Earth’s line of sight to cross the star’s disk',
        wrongSk: [
          'Väčšina planét vo vesmíre je priehľadná ako vzduch',
          'Teleskop Kepler fungoval len 2 hodiny',
          'Ostatné hviezdy žiadne planéty nikdy netvoria',
        ],
        wrongEn: [
          'Most planets are completely transparent',
          'Kepler operated for only two hours',
          'Other stars cannot host planets',
        ],
        expSk: 'Pravdepodobnosť náhodnej geometrickej zhody pre obežnú dráhu typu Zeme okolo Slnka je len asi 0,5 %!',
        expEn: 'For an Earth-like orbit around a Sun-like star, random geometric transit probability is merely ~0.5%.',
      },
      {
        qSk: 'Ktoré planéty sú štatisticky najčastejším typom objaveným okolo hviezd v našom okolí, hoci v Slnečnej sústave chýbajú?',
        qEn: 'Which exoplanet size category turned out to be the Milky Way’s most common despite being absent from our Solar System?',
        correctSk: 'Superzeme a subneptúny (veľkosťou približne medzi Zemou a Neptúnom)',
        correctEn: 'Super-Earths and sub-Neptunes (roughly between Earth and Neptune in radius)',
        wrongSk: [
          'Hnedé trpaslíky veľkosti Slnka',
          'Kockaté planéty z čistého železa',
          'Dvojnásobne väčšie svety než Slnko',
        ],
        wrongEn: [
          'Sun-sized brown dwarfs',
          'Cubic iron worlds',
          'Rocky worlds larger than the Sun',
        ],
        expSk: 'Prehliadky Kepler ukázali výrazný populačný vrchol planét medzi 1,3 a 3,5 polomeru Zeme.',
        expEn: 'Kepler’s completeness-corrected statistics show planets between 1.3 and 3.5 Earth radii dominate.',
      },
    ],
  }),

  buildRichLesson({
    id: 78,
    courseId: 8,
    titleSk: 'Obývateľné zóny okolo hviezd (Goldilocks zone)',
    titleEn: 'Circumstellar Habitable Zones',
    introSk: 'Obývateľná zóna je pásmo vzdialeností od hviezdy, v ktorom môže mať skalnatá planéta so správnou atmosférou na povrchu stabilnú tekutú vodu.',
    introEn: 'The habitable zone marks the orbital belt around a star where a rocky planet with suitable atmospheric pressure can sustain liquid surface water.',
    objectivesSk: [
      'Vysvetliť vnútornú (odparovací skleník) a vonkajšiu (mrznutie CO₂) hranicu obývateľnej zóny.',
      'Porovnať polohu a šírku obývateľnej zóny pri chladných červených trpaslíkoch (viazaná rotácia, erupcie) vs. hviezdach typu Slnka.',
      'Pochopiť prečo samotná poloha v zóne ešte nezaručuje obývateľnosť (príklad Venuše a Marsu) a koncept podpovrchových oceánov mimo nej.',
    ],
    objectivesEn: [
      'Define inner (runaway greenhouse) and outer (CO₂ condensation) habitable zone edges.',
      'Compare habitable-zone challenges around M dwarfs (tidal locking, superflares) vs. G-type stars.',
      'Explain why HZ location alone does not guarantee life, while icy moons extend habitability outward.',
    ],
    contentSk: `Klasická cirkumstelárna obývateľná zóna („zóna Zlatovlásky“ / Goldilocks zone) vymedzuje pásmo, v ktorom dopadá na planétu také množstvo hviezdneho tepla, že voda pri primeranom atmosférickom tlaku ani nevyvrie do skleníkovej pary, ani navždy nezamrzne na ľad. V Slnečnej sústave sa do nej vo všeobecnosti radí dráha Zeme (a okrajovo dávny Mars alebo Venuša), pričom jej hranice závisia od zloženia atmosféry a oblačnosti.

Veľká pozornosť sa dnes upiera na početné malé červené trpaslíky (trieda M, napr. Proxima Centauri b alebo TRAPPIST-1). Keďže sú oveľa chladnejšie než Slnko, ich obývateľná zóna leží tesne pri hviezde (už vo vzdialenosti ~0,03–0,1 AU, kratšej ako Merkúr!). To však prináša dve vážne prekážky: slapové sily planétu rýchlo uzamknú do viazanej rotácie (večný deň na jednej strane, večná noc na druhej) a mladé M-trpaslíky vystreľujú extrémne UV erupcie schopné odfúknuť atmosféry. Navyše, objavy podpovrchových oceánov na Europe a Encelade ukazujú, že tekutá voda môže existovať aj ďaleko za klasickou obývateľnou zónou vďaka slapovému ohrevu.`,
    contentEn: `The circumstellar habitable zone defines the orbital ring where a rocky planet with sufficient atmospheric pressure avoids runaway ocean boil-off on the inside and permanent global glaciation on the outside.

Because cool red M dwarfs outnumber Sun-like stars tenfold, their close-in habitable zones (~0.03–0.1 AU, as in Proxima b or TRAPPIST-1) are intensely studied—and easily spotted via transits! Yet close proximity triggers tidal locking (permanent day/night hemispheres) and blasts planets with harsh stellar flares during their long active youth. Meanwhile, tidal heating inside Europa and Enceladus proves liquid oceans also thrive far outside classic stellar habitable zones.`,
    uncertaintySk: 'Zatiaľ nevieme jednoznačne rozhodnúť, či si skalnaté planéty okolo aktívnych červených trpaslíkov (napr. TRAPPIST-1 b–g) dokážu dlhodobo udržať atmosféry proti hviezdnym erupciám, alebo sa premenia na bezvzduché skaly ako Merkúr – aktívne to testujú spektrá JWST.',
    uncertaintyEn: 'Whether rocky planets orbiting flaring M dwarfs like TRAPPIST-1 retain thick atmospheres against early stellar UV/wind erosion remains an active open empirical test with JWST.',
    terms: [
      {
        termSk: 'Obývateľná zóna (Goldilocks zone)',
        termEn: 'Circumstellar Habitable Zone',
        defSk: 'Rozsah vzdialeností od hviezdy, v ktorom môže na povrchu terestriálnej planéty s atmosférou existovať tekutá voda.',
        defEn: 'Orbital zone around a star where an Earth-like atmosphere can sustain stable liquid water on a rocky planet’s surface.',
      },
      {
        termSk: 'Podpovrchový oceán',
        termEn: 'Subsurface Ocean',
        defSk: 'Globálna vrstva tekutej vody pod ľadovou kôrou mesiaca (Europa, Enceladus) udržiavaná slapovým alebo geotermálnym teplom mimo klasickej HZ.',
        defEn: 'Liquid ocean beneath a moon’s icy crust sustained by tidal or radiogenic heating well beyond the classic HZ.',
      },
    ],
    factsSk: [
      'Zem aj Mesiac ležia v rovnakej vzdialenosti od Slnka uprostred obývateľnej zóny – rozdiel medzi živou modrou planétou a vyprahnutým Mesiacom robí hmotnosť Zeme, atmosféra, magnetické pole a geodynamo.',
      'Prvé merania tepelnej emisie najbližšej kamennej planéty TRAPPIST-1 b teleskopom JWST naznačili takmer holý horúci povrch bez hustej atmosféry CO₂; teraz sa testujú chladnejšie planéty sústavy (d, e, f).',
    ],
    factsEn: [
      'Earth and the Moon sit at the exact same 1 AU distance, proving planetary mass, atmosphere, and magnetic shielding matter just as much as orbital distance.',
      'JWST thermal measurements of inner TRAPPIST-1 b point toward bare dark rock; attention now focuses closely on cooler TRAPPIST-1 d, e, and f.',
    ],
    taskSk: 'V Encyklopédii – Slnečná sústava porovnajte podmienky na Venuši (vnútorný okraj), Zemi a Marse (vonkajší okraj) z hľadiska prítomnosti tekutej vody.',
    taskEn: 'Contrast Venus, Earth, and Mars across the inner and outer edges of our Solar System’s habitable zone in the Encyclopedia.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'slnecna-sustava',
      label: { sk: 'Pozrieť planéty v HZ', en: 'Open Solar System' },
    },
    summarySk: 'Obývateľná zóna je len štartovacia podmienka; skutočnú obývateľnosť spoluvytvára udržaná atmosféra, magnetické pole a stabilný ohrev.',
    summaryEn: 'Orbital distance inside the habitable zone is only a starting criterion; retained atmospheres, magnetospheres, and tidal or internal heat govern habitability.',
    nextSk: 'V lekcii 79 zistíme, aké konkrétne chemické stopy (biomarkery a technosignatúry) hľadá astrobiológia v atmosférach takýchto svetov.',
    nextEn: 'In Lesson 79, we inspect the spectral fingerprints astrobiologists seek in exoplanet atmospheres—biosignatures.',
    quiz: [
      {
        qSk: 'Podľa akého hlavného kritéria sa tradične definuje tzv. „obývateľná zóna“ okolo hviezdy?',
        qEn: 'What primary physical condition defines the classic circumstellar habitable zone?',
        correctSk: 'Vzdialenosť, v ktorej môže mať skalnatá planéta s primeranou atmosférou na povrchu stabilnú tekutú vodu',
        correctEn: 'The orbital belt where a rocky planet with adequate atmospheric pressure can sustain liquid surface water',
        wrongSk: [
          'Oblasť, kde už zaručene žijú inteligentné civilizácie',
          'Miesto bez akejkoľvek gravitácie hviezdy',
          'Vzdialenosť bližšia ako povrch fotosféry hviezdy',
        ],
        wrongEn: [
          'Regions guaranteed to host intelligent civilizations',
          'Zones completely free of stellar gravity',
          'Orbits inside the star’s photosphere',
        ],
        expSk: 'Tekutá voda je univerzálne polárne rozpúšťadlo potrebné pre známu pozemskú biochémiu.',
        expEn: 'Liquid surface water serves as the universal baseline solvent for detectable biosphere chemistry.',
      },
      {
        qSk: 'Aké dve hlavné riziká ohrozujú obývateľnosť planét v tesnej obývateľnej zóne okolo chladných červených trpaslíkov (triedy M)?',
        qEn: 'Which two major hazards challenge habitability inside the close-in habitable zone of red M dwarfs?',
        correctSk: 'Viazaná (synchrónna) rotácia s večným dňom/nocou a silné UV erupcie mladej hviezdy erodujúce atmosféru',
        correctEn: 'Tidal locking creating permanent day/night sides, plus fierce young M-dwarf UV flares stripping atmospheres',
        wrongSk: [
          'Príliš rýchla vzdialenosť nad 1 000 AU a absolútna tma',
          'Planéty okolo červených trpaslíkov sa vždy zmenia na kométy za 2 dni',
          'Červené trpaslíky neprodukujú žiadne fotóny',
        ],
        wrongEn: [
          'Orbits beyond 1,000 AU in pitch dark',
          'Immediate conversion into comets within 2 days',
          'Zero photon emission from red dwarfs',
        ],
        expSk: 'Tesná vzdialenosť 0,05 AU vystavuje atmosféry planét intenzívnym hviezdnym vetrom a slapovému uzamknutiu.',
        expEn: 'Sitting just ~0.05 AU from an active flare star subjects thin atmospheres to fierce erosion and tidal lock.',
      },
      {
        qSk: 'Ktoré telesá v našej Slnečnej sústave dokazujú, že tekutá voda môže existovať aj ďaleko ZA vonkajším okrajom klasickej obývateľnej zóny?',
        qEn: 'Which Solar System bodies prove vast liquid water oceans can persist far OUTSIDE the classic habitable zone?',
        correctSk: 'Ľadové mesiace ako Europa (pri Jupiteri) a Enceladus (pri Saturne) zohrievané slapovými silami',
        correctEn: 'Icy moons such as Europa and Enceladus kept molten beneath ice shells by tidal heating',
        wrongSk: [
          'Slnko a Merkúr',
          'Planétka Ceres bez vody',
          'Kométy priamo na povrchu fotosféry Slnka',
        ],
        wrongEn: [
          'Mercury and the Sun',
          'Completely dry metallic asteroids',
          'Comets melting inside the solar photosphere',
        ],
        expSk: 'Podpovrchové slané oceány poháňané slapovým ohrevom zásadne rozšírili predstavu o miestach možného života v kozme.',
        expEn: 'Tidally heated subsurface oceans expand potential astrobiology habitats deep into outer planetary systems.',
      },
    ],
  }),

  buildRichLesson({
    id: 79,
    courseId: 8,
    titleSk: 'Astrobiológia a hľadanie biomarkerov',
    titleEn: 'Astrobiology and Searching for Biosignatures',
    introSk: 'Ako rozpoznáme život na exoplanéte vzdialenej stovky svetelných rokov? Hľadáme chemickú nerovnováhu v atmosfére – biomarkery ako spoločný výskyt kyslíka/ozónu a metánu.',
    introEn: 'How can astronomers detect life across light-years without landing? By reading atmospheric disequilibrium—biosignature pairs like oxygen/ozone alongside methane.',
    objectivesSk: [
      'Definovať astrobiológiu a prírodné biomarkery (biosignatúry) v transmisných spektrách.',
      'Vysvetliť prečo súčasná kombinácia O₂/O₃ + CH₄ poukazuje na aktívny biologický proces (chemická nerovnováha), no prečo samotný kyslík môže mať aj abiotický pôvod.',
      'Rozlíšiť overenú organickú chémiu (aminokyseliny v meteoritoch, PAH) od nepotvrdených tvrdení o mimozemskom živote.',
    ],
    objectivesEn: [
      'Define astrobiology and remote atmospheric biosignatures in transmission spectra.',
      'Explain why coexisting O₂/O₃ + CH₄ signals biological disequilibrium, whereas single gases carry abiotic false positives.',
      'Separate confirmed prebiotic organics in meteorites/ISM from unconfirmed claims of extraterrestrial life.',
    ],
    contentSk: `Astrobiológia skúma vznik, vývoj a rozšírenie života vo vesmíre. Na Zemi vieme, že základné stavebné kamene života (voda, uhlíkové zlúčeniny, aminokyseliny objavené napríklad v uhlíkatých chondritoch ako meteorit Murchison či vo vzorkách z asteroidov Ryugu a Bennu) sú vo vesmíre prekvapivo bežné – život na Zemi vznikol geologicky veľmi skoro (pred >3,7–4 miliardami rokov). Napriek tomu sme doteraz NIKDE mimo Zeme nepotvrdili žiadny živý organizmus ani biologickú fosíliu.

Pri vzdialených exoplanétach hľadajú spektrografy (JWST a plánované HWO – Habitable Worlds Observatory) tzw. biomarkery: predovšetkým chemickú nerovnováhu, keď v atmosfére súčasne koexistuje oxidačný kyslík/ozón (O₂/O₃) a redukčný metán (CH₄) či oxid dusný (N₂O). Keby sa metán a kyslík priebežne nedopĺňali (na Zemi fotosyntézou a metanogénnymi mikroorganizmami), chemicky by sa navzájom rýchlo zničili. Vedci však prísne overujú aj tzv. falošné pozitíva: UV fotolýza vody na planéte bez života totiž tiež dokáže nahromadiť kyslík!`,
    contentEn: `Astrobiology studies the origin and distribution of life in the cosmos. Prebiotic ingredients—liquid water, complex organics, and amino acids verified in meteorites like Murchison and samples returned from asteroids Ryugu and Bennu—are widespread across space, yet ZERO extraterrestrial life has been confirmed to date.

For distant exoplanets, JWST and future concepts like the Habitable Worlds Observatory search transmission and reflection spectra for atmospheric biosignatures—especially thermodynamic disequilibrium like coexisting oxygen/ozone (O₂/O₃) and methane (CH₄). Left alone without continuous biological replenishment, CH₄ and O₂ destroy each other rapidly. However, careful interpretation checks abiotic false positives, since strong stellar UV can also leave leftover O₂ from lost oceans.`,
    uncertaintySk: 'Doposiaľ NEBOL mimo Zeme potvrdený žiadny dôkaz minulého ani súčasného mimozemského života. Dokonca aj prípadné náznaky plynov (ako predbežné a diskutované signály DMS na exoplanéte K2-18 b či fosfín na Venuši) prechádzajú prísnou nezávislou verifikáciou predtým, než by bolo možné hovoriť o biomarkeri.',
    uncertaintyEn: 'ZERO conclusive evidence of extraterrestrial life—past or present—has been confirmed anywhere beyond Earth. Any tentative atmospheric hints (such as disputed claims of phosphine on Venus or DMS on K2-18 b) remain unconfirmed pending rigorous independent verification.',
    terms: [
      {
        termSk: 'Biomarker (Biosignatúra)',
        termEn: 'Atmospheric Biosignature',
        defSk: 'Merateľný chemický prvok, zlúčenina alebo spektrálny podpis (napr. nerovnováha O₂/O₃ + CH₄), ktorého stabilnú prítomnosť ťažko vysvetliť bez života.',
        defEn: 'Measurable gas, molecule pair (e.g., O₂/O₃ + CH₄ disequilibrium), or surface edge best explained by biological metabolism.',
      },
      {
        termSk: 'Prebiotická chémia',
        termEn: 'Prebiotic Chemistry',
        defSk: 'Neživá tvorba základných organických molekúl (aminokyseliny, nukleové bázy) v medzihviezdnych oblakoch, kométach a na raných planétach.',
        defEn: 'Abiotic synthesis of life’s building blocks (amino acids, nucleobases) in molecular clouds, asteroids, and young planetary surfaces.',
      },
    ],
    factsSk: [
      'Vzorky prinesené sondami Hayabusa2 (asteroid Ryugu) a OSIRIS-REx (Bennu) potvrdili v pôvodných telesách Slnečnej sústavy prítomnosť vyše 20 rôznych aminokyselín a všetkých piatich nukleových báz DNA/RNA!',
      'Ak sa pozrieme na spektrum Zeme z inej hviezdy, výrazný skok odrazivosti okolo 700 nm spôsobený chlorofylom rastlín nazývame „červená hrana vegetácie“ (vegetation red edge).',
    ],
    factsEn: [
      'Samples returned from asteroids Ryugu and Bennu contain over 20 amino acids and all five nucleobases used in terrestrial DNA/RNA.',
      'Chlorophyll creates a sharp infrared jump near 700 nm across Earth’s continents known as the vegetation red edge.',
    ],
    taskSk: 'V Encyklopédii – Kozmické telesá alebo Astrofyzika vyhľadajte výsledky návratu vzoriek sond OSIRIS-REx (Bennu) a overte, čo sa v nich skutočne našlo (prebiotická chémia vs. živé bunky).',
    taskEn: 'Check OSIRIS-REx Bennu sample findings in the Encyclopedia to distinguish confirmed abiotic organics from living biology.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'kozmicke-telesa',
      label: { sk: 'Pozrieť Astrobiológiu', en: 'Open Celestial Bodies' },
    },
    summarySk: 'Astrobiológia hľadá v spektrách chemickú nerovnováhu (O₂+CH₄) s prísnou kontrolou falošných abiotických zdrojov; život mimo Zeme zatiaľ potvrdený nie je.',
    summaryEn: 'Astrobiology seeks atmospheric disequilibrium biosignatures while strictly filtering abiotic false positives; no off-Earth life is yet confirmed.',
    nextSk: 'V lekcii 80 uzavrieme Kurz 8 najznámejšou otázkou vesmírneho hľadania – Fermiho paradoxom a vedeckým programom SETI.',
    nextEn: 'Next, Lesson 80 ends Course 8 with the ultimate cosmic riddle—the Fermi Paradox and scientific SETI searches.',
    quiz: [
      {
        qSk: 'Prečo astronómovia v spektre exoplanéty považujú súčasnú prítomnosť kyslíka/ozónu (O₂/O₃) a metánu (CH₄) za oveľa silnejší biomarker než samotný kyslík?',
        qEn: 'Why do astronomers consider coexisting O₂/O₃ and CH₄ a stronger biosignature than oxygen alone?',
        correctSk: 'Kyslík a metán spolu rýchlo chemicky reagujú; ich spoločná prítomnosť dokazuje neustále aktívne dopĺňanie (na Zemi životom)',
        correctEn: 'Oxygen and methane rapidly destroy one another chemically, so sustained coexistence requires active continuous replenishment',
        wrongSk: [
          'Samotný kyslík sa vo vesmíre nevyskytuje ani vo hviezdach',
          'Metán vzniká výlučne v jadrách čiernych dier',
          'Ozón blokuje gravitačné vlny',
        ],
        wrongEn: [
          'Oxygen atoms never exist anywhere outside Earth',
          'Methane originates solely inside black holes',
          'Ozone shields blackbody heat completely',
        ],
        expSk: 'Samotný O₂ môže niekedy vzniknúť abioticky rozkladom vody tvrdým UV žiarením; pár O₂ + CH₄ však udržuje silná nerovnováha.',
        expEn: 'Photochemical water loss can yield false-positive abiotic O₂, whereas simultaneous CH₄ + O₂ requires high constant flux.',
      },
      {
        qSk: 'Čo v skutočnosti potvrdili analýzy vzoriek prinesených zo starobylých asteroidov Ryugu a Bennu?',
        qEn: 'What did laboratory analyses actually confirm inside returned samples from asteroids Ryugu and Bennu?',
        correctSk: 'Abiotickú prítomnosť komplexných organických látok vrátane aminokyselín a nukleových báz – nie však živé organizmy',
        correctEn: 'Abiotic prebiotic organics including amino acids and nucleobases—NOT living organisms or fossils',
        wrongSk: [
          'Živé baktérie a fosílie cudzích stavovcov',
          'Dôkaz o zaniknutej civilizácii na Bennu',
          'Že asteroidy neobsahujú žiaden uhlík',
        ],
        wrongEn: [
          'Living microbes and vertebrate fossils',
          'Tools from an extinct asteroid civilization',
          'Zero carbon compounds anywhere in space',
        ],
        expSk: 'Prebiotické stavebné kamene sú vo vesmíre hojné bez potreby biológie; samotný život mimo Zeme doteraz nájdený nebol.',
        expEn: 'Organics assemble abiotically across the Solar System, demonstrating widespread raw ingredients without proving extraterrestrial life.',
      },
      {
        qSk: 'Aký vedecký postup je správny, keď nejaká štúdia ohlási predbežný náznak molekuly biomarkeru na exoplanéte alebo Marse?',
        qEn: 'What is the proper scientific approach whenever a preliminary hint of a potential biosignature is reported?',
        correctSk: 'Dôkladná nezávislá replikácia dát a vylúčenie všetkých možných neživých (geologických, fotochemických) a prístrojových vysvetlení',
        correctEn: 'Strict independent replication and exhaustive elimination of all abiotic photochemical, geological, and instrumental explanations',
        wrongSk: [
          'Okamžité vyhlásenie kontaktu bez overenia ďalším meraním',
          'Úmyselné zatajenie výsledku pred inými observatóriami',
          'Vypnutie ďalekohľadu JWST',
        ],
        wrongEn: [
          'Immediate declaration of alien life without follow-up checks',
          'Withholding spectral data from peer review',
          'Shutting down JWST operations',
        ],
        expSk: 'Mimoriadne tvrdenia vyžadujú mimoriadne nezávislé dôkazy (Carl Sagan) a elimináciu falošných pozitív.',
        expEn: 'Extraordinary claims require independent replication and ruling out abiotic false positives.',
      },
    ],
  }),

  buildRichLesson({
    id: 80,
    courseId: 8,
    titleSk: 'Fermiho paradox a hľadanie mimozemskej inteligencie',
    titleEn: 'The Fermi Paradox and Search for Technosignatures',
    introSk: 'Ak sú v Mliečnej ceste miliardy planét a galaxia existuje vyše 13 miliárd rokov, „Kde všetci sú?“ – slávna otázka Enrica Fermiho z roku 1950.',
    introEn: 'If the Milky Way holds billions of worlds and has spanned over 13 billion years, “Where is everybody?”—Enrico Fermi’s enduring 1950 question.',
    objectivesSk: [
      'Formulovať logiku Fermiho paradoxu a premenné Drakeovej rovnice ako heuristického nástroja.',
      'Porovnať hlavné vedecké hypotézy riešenia paradoxu (vzácny prechod na komplexný život / Veľký filter, krátka životnosť civilizácií, obmedzenosť nášho hľadania).',
      'Poznať moderné vedecké programy SETI v rádiovom i optickom spektre (technosignatúry).',
    ],
    objectivesEn: [
      'State the Fermi Paradox and interpret the Drake equation as an uncertainty framework.',
      'Compare proposed scientific resolutions: Great Filter bottlenecks, rare complex life, brief technological lifespans, and our tiny search fraction.',
      'Describe modern radio and optical technosignature surveys (SETI / Breakthrough Listen).',
    ],
    contentSk: `V lete 1950 položil fyzik Enrico Fermi kolegom z Los Alamos jednoduchú otázku: vzhľadom na ~100–400 miliárd hviezd v Mliečnej ceste, miliardy rokov náskoku mnohých hviezd pred Slnkom a relatívne krátky čas (pár desiatok miliónov rokov), za aký by pomalá medzihviezdna expanzia mohla preletieť celú galaxiu, prečo nevidíme žiadne nespochybniteľné stopy mimozemskej techniky?

Na štruktúrovanie našej nevedomosti vytvoril Frank Drake v roku 1961 Drakeovu rovnicu: N = R* · f_p · n_e · f_l · f_i · f_c · L. Prvé tri členy (zrod hviezd, výskyt planét ~100 %, počet svetov v obývateľnej zóne) dnes vďaka Kepleru a TESS už pomerne dobre poznáme! Zvyšné štyri biologické a civilizačné faktory (pravdepodobnosť vzniku života f_l, inteligencie f_i, komunikácie f_c a doba trvania civilizácie L) sú však úplne neznáme (od jednej v galaxii po tisíce). Moderné vedecké SETI (Breakthrough Listen, Allen Telescope Array) pátra po úzkopásmových rádiových signáloch či laserových zábleskoch (technosignatúrach), pričom dodnes prehľadalo iba nepatrný zlomok „kozmickej kopy sena“.`,
    contentEn: `Over lunch at Los Alamos in 1950, Enrico Fermi asked: given hundreds of billions of Milky Way stars—many billions of years older than our Sun—why do we see zero indisputable artifacts or beacons from spacefaring civilizations?

Frank Drake’s 1961 heuristic equation (N = R* · f_p · n_e · f_l · f_i · f_c · L) maps what we know vs. what remains unknown. Astrophysics (Kepler/TESS) has largely measured the first three terms—confirming rocky habitable-zone planets are plentiful! Yet the biological and sociological terms (origin of life, complex multicellular intelligence, communicative span L) carry vast uncertainty. Meanwhile, scientific SETI projects like Breakthrough Listen scan for narrowband radio and laser technosignatures across what remains a tiny searched slice of parameter space.`,
    uncertaintySk: 'Ako samotná Drakeova rovnica tak riešenia Fermiho paradoxu (hypotéza Vzácnej Zeme, Veľký filter v minulosti pri vzniku eukaryotov či v budúcnosti pri zániku civilizácií, alebo jednoducho neprehľadaný kozmický priestor) sú otvorené vedecké hypotézy – dodnes nemáme žiadny potvrdený príklad mimozemskej technosignatúry.',
    uncertaintyEn: 'Both the Drake equation’s late factors and resolutions to Fermi’s paradox (Rare Earth, Great Filter bottlenecks, finite civilization lifespans, or incomplete sky coverage) remain open scientific hypotheses with zero verified technosignature detections to date.',
    terms: [
      {
        termSk: 'Technosignatúra',
        termEn: 'Technosignature',
        defSk: 'Akýkoľvek vedecky merateľný signál alebo stopa technológie mimo Zeme (úzkopásmový rádiový vysielač, laserový impulz, umelé priemyselné plyny v atmosfére).',
        defEn: 'Any measurable empirical signature of technology beyond Earth, such as narrowband radio signals, laser pulses, or megastructure heat.',
      },
      {
        termSk: 'Veľký filter (Great Filter)',
        termEn: 'The Great Filter',
        defSk: 'Koncepcia mimoriadne nepravdepodobného evolučného alebo technologického prahu medzi neživou hmotou a dlhovekou galaktickou civilizáciou.',
        defEn: 'Concept of one or more extraordinarily improbable evolutionary or survival bottlenecks preventing widespread galactic civilizations.',
      },
    ],
    factsSk: [
      'Prvé vedecké rádiové hľadanie mimozemských signálov (Projekt Ozma) spustil Frank Drake už v apríli 1960 na hviezdy Tau Ceti a Epsilon Eridani.',
      'Ak by bol niekto vo vesmíre vzdialený len 200 svetelných rokov, naše najstaršie rádiové vysielania zo Zeme k nemu ešte iba letia alebo dorazia práve v tomto storočí – bublina našich najsilnejších vysielaní pokrýva zanedbateľný zlomok promile objemu Mliečnej cesty.',
    ],
    factsEn: [
      'Frank Drake launched Project Ozma in 1960 as astronomy’s first targeted radio SETI search toward Tau Ceti and Epsilon Eridani.',
      'Earth’s century-old radio leakage has crossed only ~100 light-years—a tiny pinpoint bubble inside our 100,000-light-year galaxy.',
    ],
    taskSk: 'V Encyklopédii – Kozmológia alebo Astrofyzika zhodnoťte, ktoré tri premenné Drakeovej rovnice už moderná astronómia odmerala a ktoré zostávajú otvorené.',
    taskEn: 'Review the Drake equation in the Encyclopedia and distinguish the three astronomically measured factors from the four open unknowns.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'astrofyzika',
      label: { sk: 'Pozrieť SETI a Drakeovu rovnicu', en: 'Open Astrophysics' },
    },
    summarySk: 'Fermiho paradox upozorňuje na kontrast medzi hojnosťou planét a doterajším tichom vesmíru; SETI systematicky testuje hypotézy technosignatúr.',
    summaryEn: 'The Fermi Paradox contrasts abundant exoplanets with cosmic silence, while modern SETI tests empirical technosignatures.',
    nextSk: 'Po vesmírnych extrémoch sa v Kurze 9 vrátime pevne na zem k optike, montážam a praktickému umeniu pozorovania a astrofotografie.',
    nextEn: 'After touring extreme astrophysics, Course 9 brings us back down to practical optics, mounts, collimation, and astrophotography.',
    quiz: [
      {
        qSk: 'Ktorú časť Drakeovej rovnice dokázala moderná astronómia (najmä misie Kepler a TESS) za posledné dve desaťročia už pomerne spoľahlivo zmerať?',
        qEn: 'Which factors in Drake’s equation have Kepler and TESS empirically constrained in recent decades?',
        correctSk: 'Rýchlosť vzniku hviezd, podiel hviezd s planétami (f_p ≈ 1) a výskyt kamenných planét v obývateľnej zóne (n_e)',
        correctEn: 'Star formation rate, fraction of stars hosting planets (f_p ~ 1), and terrestrial worlds in habitable zones (n_e)',
        wrongSk: [
          'Priemernú životnosť mimozemských rádiových civilizácií L na minútu presne',
          'Podiel planét, na ktorých žijú inteligentné bytosti f_i',
          'Ani jediný faktor Drakeovej rovnice dodnes nepoznáme ani približne',
        ],
        wrongEn: [
          'Exact lifespans L of communicating technological societies',
          'The fraction f_i developing intelligence',
          'Zero terms in the equation have been constrained astronomically',
        ],
        expSk: 'Astronomické členy rovnice sú dnes podložené pozorovaniami; neistota leží takmer celá v biologických (f_l, f_i) a civilizačných členoch (f_c, L).',
        expEn: 'Planetary demographics are now well measured; giant uncertainty remains inside biological and societal terms.',
      },
      {
        qSk: 'Čo v programe vedeckého SETI (napr. Breakthrough Listen) znamená pojem „technosignatúra“?',
        qEn: 'What does a “technosignature” refer to in modern SETI research?',
        correctSk: 'Fyzikálne merateľnú stopu umelej technológie mimo Zeme (napr. extrémne úzkopásmový rádiový signál alebo laserový impulz)',
        correctEn: 'Any empirically measurable evidence of non-natural technology beyond Earth, such as narrowband radio signals or pulsed lasers',
        wrongSk: [
          'Podpis kozmonauta na skafandri Apollo',
          'Prirodzené pulzovanie magnetického poľa neutrónovej hviezdy',
          'Slnečné škvrny na fotosfére Slnka',
        ],
        wrongEn: [
          'Astronaut signatures on lunar plaques',
          'Natural pulsar lighthouse beams',
          'Magnetic sunspot pairs on the Sun',
        ],
        expSk: 'Prírodné zdroje vysielajú rádiové vlny naprieč širokým pásmom; úzky hertzový kanál či nanosekundový laser nemožno vyrobiť prirodzeným termálnym žiarením.',
        expEn: 'Natural astrophysical sources span broad bandwidths; razor-thin Hz-wide radio or nanosecond lasers stand out artificially.',
      },
      {
        qSk: 'Prečo doterajší „neúspech“ rádiového SETI neznamená definitívny dôkaz neprítomnosti žiadneho života v galaxii?',
        qEn: 'Why does the lack of verified SETI signals so far NOT conclusively rule out life across the Milky Way?',
        correctSk: 'Doteraz bol preskúmaný iba nepatrný zlomok kombinácií smerov oblohy, frekvencií a citlivosti; navyše život môže byť prevažne mikrobiálny bez techniky',
        correctEn: 'Only a tiny slice of directions, frequencies, and sensitivities has been searched, and alien life may mostly be microbial rather than broadcasting',
        wrongSk: [
          'Pretože Mliečna cesta má len 10 hviezd',
          'Rádiové vlny nedokážu letieť mimo atmosféry',
          'Všetky ostatné hviezdy majú iba 100 rokov',
        ],
        wrongEn: [
          'Because the Milky Way holds just 10 stars',
          'Radio waves cannot travel through vacuum',
          'All other stars are only 100 years old',
        ],
        expSk: 'Ako prirovnala Jill Tarterová: zatiaľ sme z kozmického oceánu nabrali sotva jeden pohár vody.',
        expEn: 'As Jill Tarter noted, SETI has searched roughly a single glass of water out of Earth’s entire cosmic ocean.',
      },
    ],
  }),
];
