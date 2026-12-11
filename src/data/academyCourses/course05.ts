import { AcademyLesson } from '../../types/academy';

export const LESSONS_COURSE_05: AcademyLesson[] = [
  {
    id: 41,
    courseId: 5,
    fieldId: 'galaxie-a-vesmir',
    title: { sk: 'Medzihviezdny priestor a typy hmlovín', en: 'The Interstellar Medium & Nebulae Types' },
    intro: { sk: 'Spoznajte rozdiely medzi emisnými, reflexnými a tmavými prachovými hmlovinami.', en: 'Distinguish emission, reflection, and dark absorption nebulae.' },
    objectives: [
      { sk: 'Vysvetliť červenú emisnú čiaru Hα a modrý rozptyl svetla.', en: 'Explain Hα emission vs Rayleigh-like blue dust scattering.' },
      { sk: 'Poznať základné vizuálne príklady na nočnej oblohe.', en: 'Identify signature nebulae targets.' },
    ],
    content: {
      sk: 'Priestor medzi hviezdami tvorí riedky plyn (~99 %) a mikroskopický prach (~1 %). Emisné hmloviny svietia vlastným ionizovaným vodíkom a kyslíkom (M42, Lagúna M8).\n\nReflexné hmloviny iba rozptyľujú modré svetlo blízkych hviezd (Plejády) a tmavé hmloviny ako Konská hlava svetlo pozadia blokujú.',
      en: 'Interstellar matter is ~99% gas and 1% dust. Emission nebulae fluoresce under UV light; reflection nebulae scatter blue starlight; dark clouds block background stars.',
    },
    terms: [
      { term: { sk: 'Emisná hmlovina', en: 'Emission Nebula' }, definition: { sk: 'Oblak ionizovaného plynu vyžarujúci špecifické vlnové dĺžky (Hα, [O III]).', en: 'Ionized gas cloud emitting discrete Hα and [O III] spectral lines.' } },
    ],
    facts: [
      { sk: 'Filter UHC alebo OIII výrazne zvýši kontrast emisných hmlovín v okulári 130/650.', en: 'UHC/OIII filters isolate emission lines and suppress skyglow.' },
      { sk: 'Prach pohlcuje modré svetlo viac než červené, preto ďaleké hviezdy vyzerajú červenšie.', en: 'Interstellar reddening scatters short blue wavelengths more than red.' },
    ],
    practicalTask: { sk: 'Otvorte kategóriu Hmloviny v Encyklopédii Orion.', en: 'Browse the Nebulae category in Orion Encyclopedia.' },
    practicalTaskTarget: { page: 'encyklopedia', encyclopediaCategory: 'hmloviny', label: { sk: 'Atlas hmlovín', en: 'Nebulae Atlas' } },
    summary: { sk: 'Hmloviny sú súčasne kolískou nových hviezd aj pamäťou hviezd zosnulých.', en: 'Nebulae recycle gas between stellar generations.' },
    quiz: [
      {
        question: { sk: 'Prečo má reflexná hmlovina okolo Plejád charakteristickú modrú farbu?', en: 'Why are reflection nebulae typically bluish?' },
        options: [{ sk: 'Prach účinnejšie rozptyľuje krátke modré vlnové dĺžky svetla', en: 'Dust grains scatter short blue wavelengths efficiently' }, { sk: 'Obsahuje modrý ľad dusíka', en: 'Blue nitrogen ice' }, { sk: 'Zakrivenie priestoru', en: 'Space curvature' }, { sk: 'Chyba kamery', en: 'Camera artifact' }],
        correctIndex: 0,
        explanation: { sk: 'Podobný rozptyl ako na našej dennej modrej oblohe zvýrazní modré fotóny.', en: 'Fine interstellar grains scatter blue photons preferentially.' },
      },
      {
        question: { sk: 'Aký filter pomáha najlepšie pri pozorovaní emisných hmlovín v prímestskom svetle?', en: 'Which filter boosts visual contrast on emission nebulae?' },
        options: [{ sk: 'Tmavočervený fotografický filter', en: 'Deep red filter' }, { sk: 'Úzkopásmový filter UHC alebo [O III]', en: 'UHC or [O III] nebula filter' }, { sk: 'Fólia AstroSolar', en: 'AstroSolar foil' }, { sk: 'Polarizačný filter na okuliare', en: 'Sunglasses polarizer' }],
        correctIndex: 1,
        explanation: { sk: 'UHC prepúšťa Hβ a [O III] a blokuje svetlo pouličných lámp.', en: 'UHC transmits nebula lines while blocking city glow.' },
      },
      {
        question: { sk: 'Čo vytvára siluetu tmavej hmloviny ako Konská hlava (Barnard 33)?', en: 'What makes a dark nebula appear black?' },
        options: [{ sk: 'Prachová diera do prázdna', en: 'Empty void' }, { sk: 'Hustý studený prach pohlcujúci svetlo za ňou', en: 'Dense dust absorbing background light' }, { sk: 'Čierna diera v strede', en: 'Central black hole' }, { sk: 'Studený kyslík', en: 'Cold oxygen' }],
        correctIndex: 1,
        explanation: { sk: 'Hustý prach tieni svietiacu emisnú hmlovinu v pozadí.', en: 'Opaque dust silhouettes against glowing background gas.' },
      },
    ],
  },
  {
    id: 42,
    courseId: 5,
    fieldId: 'galaxie-a-vesmir',
    title: { sk: 'Anatómia našej galaxie Mliečnej cesty', en: 'Anatomy of Our Milky Way Galaxy' },
    intro: { sk: 'Disk, jadro, špirálové ramená a supermasívna čierna diera Sagittarius A*.', en: 'Explore the disk, central bar, halo, and Sagittarius A*.' },
    objectives: [
      { sk: 'Poznať polohu Slnka v ramene Orióna ~26 000 ly od centra.', en: 'Locate the Sun ~26,000 ly out in the Orion Spur.' },
      { sk: 'Opísať jadro galaxie a obrie molekulárne pásy.', en: 'Describe the galactic bulge, bar, and dust lanes.' },
    ],
    content: {
      sk: 'Mliečna cesta je paličková špirálová galaxia s priemerom zhruba 105 000 svetelných rokov a stovkami miliárd hviezd. Naše Slnko obieha centrum v ramene Orióna rýchlosťou ~220 km/s.\n\nV samom strede v súhvezdí Strelca leží supermasívna čierna diera Sagittarius A* (4 milióny M☉).',
      en: 'Our Milky Way is a barred spiral ~105,000 ly across; the Sun orbits ~26,000 ly out at ~220 km/s around central Sagittarius A* (4 million M☉).',
    },
    terms: [
      { term: { sk: 'Sagittarius A*', en: 'Sagittarius A*' }, definition: { sk: 'Supermasívna čierna diera v strede Mliečnej cesty (~4 milióny hmotností Slnka).', en: 'Supermassive black hole at the Milky Way core (~4 million M☉).' } },
    ],
    facts: [
      { sk: 'Jeden galaktický rok — jeden obeh Slnka okolo stredu galaxie — trvá ~230 miliónov rokov.', en: 'One galactic year for the Sun takes ~230 million years.' },
      { sk: 'Tím Event Horizon Telescope zachytil priamy obraz tieňa Sgr A* v roku 2022.', en: 'The EHT imaged Sagittarius A*’s shadow directly in 2022.' },
    ],
    practicalTask: { sk: 'Pozrite si sekciu Galaxie a hmloviny na stránke Obloha dnes.', en: 'Inspect Galaxies & Nebulae on Sky Tonight.' },
    practicalTaskTarget: { page: 'aktualne-na-oblohe', skySection: 'galaxie-hmloviny', label: { sk: 'Mliečna cesta & objekty', en: 'Milky Way & Deep Sky' } },
    summary: { sk: 'Pás Mliečnej cesty na letnej oblohe je pohľadom zvnútra na rovinu nášho galaktického disku.', en: 'The summer Milky Way arch is our edge-on view through the galactic disk.' },
    quiz: [
      {
        question: { sk: 'Približne aký typ galaxie tvorí naša Mliečna cesta?', en: 'What morphology best describes our Milky Way?' },
        options: [{ sk: 'Paličková špirálová galaxia', en: 'Barred spiral galaxy' }, { sk: 'Malá eliptická guľa', en: 'Dwarf elliptical' }, { sk: 'Prázdna prstencová', en: 'Ring galaxy' }, { sk: 'Jediná hviezda', en: 'Single star' }],
        correctIndex: 0,
        explanation: { sk: 'Infračervené pozorovania potvrdili centrálnu hviezdnu priečku (paličku) a špirálové ramená.', en: 'Infrared surveys reveal a prominent central bar and spiral arms.' },
      },
      {
        question: { sk: 'Čo leží v samom dynamickom centre našej galaxie v Strelcovi?', en: 'What occupies the Milky Way’s dynamic center?' },
        options: [{ sk: 'Supermasívna čierna diera Sagittarius A*', en: 'Supermassive black hole Sagittarius A*' }, { sk: 'Planéta Jupiter', en: 'Jupiter' }, { sk: 'Biely trpaslík Sírius B', en: 'Sirius B' }, { sk: 'Hmlovina M42', en: 'M42 Nebula' }],
        correctIndex: 0,
        explanation: { sk: 'Obeh blízkych hviezd (S2) presne zmeral hmotnosť ~4 mil. M☉ v malom objeme.', en: 'S-star orbits constrain a 4-million-solar-mass compact core.' },
      },
      {
        question: { sk: 'Ako dlho približne trvá Slnku jeden celý obeh okolo centra Mliečnej cesty?', en: 'How long is one Sun orbit around the Milky Way?' },
        options: [{ sk: '1 rok', en: '1 year' }, { sk: '230 miliónov rokov', en: '230 million years' }, { sk: '100 000 rokov', en: '100,000 years' }, { sk: '50 miliárd rokov', en: '50 Gyr' }],
        correctIndex: 1,
        explanation: { sk: 'Ide o takzvaný kozmický / galaktický rok.', en: 'Known as one cosmic/galactic year.' },
      },
    ],
  },
  {
    id: 43,
    courseId: 5,
    fieldId: 'galaxie-a-vesmir',
    title: { sk: 'Klasifikácia galaxií: Hubblova sekvencia', en: 'Galaxy Classification: The Hubble Sequence' },
    intro: { sk: 'Eliptické, špirálové, šošovkovité a nepravidelné galaxie.', en: 'Understand elliptical, spiral, lenticular, and irregular galaxy families.' },
    objectives: [
      { sk: 'Rozpoznať znaky eliptických (E), špirálových (S/SB) a nepravidelných (Irr) galaxií.', en: 'Classify E, S, SB, and Irr galaxy morphologies.' },
      { sk: 'Spojiť farbu galaxie so zastúpením mladých a starých hviezd.', en: 'Link galaxy color to stellar population age.' },
    ],
    content: {
      sk: 'Edwin Hubble rozdelil galaxie podľa vzhľadu na eliptické (E0–E7, bohaté na staré červené hviezdy a bez plynu), špirálové (S/SB, s mladými modrými ramenami a prachom) a nepravidelné (Irr, často narušené gravitáciou susedov).',
      en: 'Hubble classified elliptical (old, gas-poor), spiral/barred-spiral (star-forming disks), lenticular (S0), and irregular (tidally disturbed) galaxies.',
    },
    terms: [
      { term: { sk: 'Eliptická galaxia', en: 'Elliptical Galaxy' }, definition: { sk: 'Galaxia sférického alebo elipsoidného tvaru s minimom plynu a starou hviezdnou populáciou.', en: 'Gas-poor spheroidal galaxy dominated by older stars.' } },
    ],
    facts: [
      { sk: 'Veľký a Malý Magellanov oblak sú nepravidelné satelitné galaxie našej Mliečnej cesty.', en: 'The Magellanic Clouds are irregular satellites of the Milky Way.' },
      { sk: 'Šošovkovité galaxie (S0) tvoria prechod: majú disk bez výrazných špirálových ramien.', en: 'Lenticular S0 galaxies possess disks without prominent spiral arms.' },
    ],
    practicalTask: { sk: 'Vyhľadajte v Encyklopédii galaxie M31, M87 a M51.', en: 'Compare M31, M87, and M51 in Orion Encyclopedia.' },
    practicalTaskTarget: { page: 'encyklopedia', encyclopediaCategory: 'galaxie', label: { sk: 'Katalóg galaxií', en: 'Galaxies Catalog' } },
    summary: { sk: 'Tvar a farba galaxie prezrádzajú jej zásoby plynu a minulosť zrážok.', en: 'Galaxy morphology traces gas supply and merger history.' },
    quiz: [
      {
        question: { sk: 'Čím sa vyznačujú obrí eliptické galaxie ako M87 v Panne?', en: 'What characterizes giant elliptical galaxies like M87?' },
        options: [{ sk: 'Majú málo chladného plynu a tvoria ich najmä staré žltočervené hviezdy', en: 'Low cold gas and predominantly old yellow-red stars' }, { sk: 'Tvoria každú hodinu tisíce modrých hviezd', en: 'Constant blue star formation' }, { sk: 'Nemajú jadro', en: 'Lack cores' }, { sk: 'Obsahujú len planéty', en: 'Planets only' }],
        correctIndex: 0,
        explanation: { sk: 'Eliptické galaxie často vznikli splynutím viacerých galaxií po vyčerpaní plynu.', en: 'Ellipticals exhausted cold gas during past mergers.' },
      },
      {
        question: { sk: 'Kde v špirálových galaxiách sa najaktívnejšie rodia nové horúce hviezdy?', en: 'Where is star formation concentrated in spiral galaxies?' },
        options: [{ sk: 'V špirálových ramenách disku bohatých na plyn a prach', en: 'Along gas-rich spiral arms in the disk' }, { sk: 'Vo vonkajšom vákuu mimo galaxie', en: 'Outside in intergalactic space' }, { sk: 'Iba na južnom póle', en: 'Only at the south pole' }, { sk: 'V guľových hviezdokopách hala', en: 'In halo globulars' }],
        correctIndex: 0,
        explanation: { sk: 'Hustotné vlny v špirálových ramenách stláčajú plyn a spúšťajú vznik hviezd.', en: 'Spiral density waves compress interstellar gas.' },
      },
      {
        question: { sk: 'Ako označujeme galaxie bez pravidelného tvaru (napr. Magellanove oblaky)?', en: 'How are galaxies lacking regular symmetry classified?' },
        options: [{ sk: 'E0', en: 'E0' }, { sk: 'S0', en: 'S0' }, { sk: 'Nepravidelné (Irr)', en: 'Irregular (Irr)' }, { sk: 'SBc', en: 'SBc' }],
        correctIndex: 2,
        explanation: { sk: 'Písmeno Irr označuje nepravidelné galaxie.', en: 'Irr designates irregular galaxies.' },
      },
    ],
  },
  {
    id: 44,
    courseId: 5,
    fieldId: 'galaxie-a-vesmir',
    title: { sk: 'Galaxia Andromeda (M31) a Miestna skupina', en: 'Andromeda (M31) & The Local Group' },
    intro: { sk: 'Najbližšia veľká špirálová suseda viditeľná pod tmavou oblohou aj voľným okom.', en: 'Our closest giant spiral neighbor and the gravitational family of the Local Group.' },
    objectives: [
      { sk: 'Nájsť M31 na jesennej oblohe pomocou Pegasa a Kasiopeje.', en: 'Star-hop to M31 using Pegasus and Cassiopeia.' },
      { sk: 'Poznať budúce splynutie Mliečnej cesty a Andromedy.', en: 'Understand the upcoming Milky Way–M31 merger.' },
    ],
    content: {
      sk: 'Galaxia M31 v Andromede leží ~2.54 milióna svetelných rokov od nás a je najvzdialenejším objektom bežne viditeľným voľným okom mimo Mliečnej cesty.\n\nSpoločne s galaxiou M33 v Trojuholníku a desiatkami trpasličích galaxií tvoria Miestnu skupinu. O ~4.5 miliardy rokov sa M31 a Mliečna cesta gravitačne spoja.',
      en: 'At ~2.54 million ly, Andromeda (M31) anchors the Local Group alongside our Milky Way and M33. Gravity is drawing M31 and our galaxy toward a merger in ~4.5 Gyr.',
    },
    terms: [
      { term: { sk: 'Miestna skupina galaxií', en: 'Local Group' }, definition: { sk: 'Gravitačne viazaná skupina vyše 80 galaxií v okruhu ~10 mil. ly na čele s Mliečnou cestou a M31.', en: 'Bound group of 80+ galaxies led by Milky Way and Andromeda.' } },
    ],
    facts: [
      { sk: 'Pri zrážke dvoch galaxií sa takmer žiadne jednotlivé hviezdy fyzicky nezrazia.', en: 'During galaxy mergers, individual stars almost never collide physically.' },
      { sk: 'M31 má uhlový rozmer na oblohe vyše 3° — je širšia než šesť splnov Mesiaca vedľa seba.', en: 'M31 spans ~3° across Earth’s sky, over six full-Moon widths.' },
    ],
    practicalTask: { sk: 'Otestujte simulátor zrážok galaxií v Laboratóriu Orion.', en: 'Run the Galaxy Collision simulator in Orion Lab.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Zrážky galaxií Lab', en: 'Galaxy Merger Lab' } },
    summary: { sk: 'M31 nám dovoľuje vidieť svetlo, ktoré vyštartovalo v čase predchádzajúcom moderným ľuďom.', en: 'Andromeda shows us light emitted 2.5 million years ago.' },
    quiz: [
      {
        question: { sk: 'Ako ďaleko od Zeme sa nachádza galaxia v Andromede (M31)?', en: 'How distant is the Andromeda Galaxy (M31)?' },
        options: [{ sk: '1 300 ly', en: '1,300 ly' }, { sk: 'Približne 2.54 milióna ly', en: 'About 2.54 million ly' }, { sk: '1 AU', en: '1 AU' }, { sk: '13 miliárd ly', en: '13 billion ly' }],
        correctIndex: 1,
        explanation: { sk: 'Svetlo z M31 letí na Zem približne 2.54 milióna rokov.', en: 'M31 sits ~2.54 million light-years away.' },
      },
      {
        question: { sk: 'Čo sa stane s jednotlivými hviezdami pri budúcej zrážke Mliečnej cesty a M31?', en: 'What happens to individual stars during the Milky Way–M31 collision?' },
        options: [{ sk: 'Všetky do seba narazia', en: 'All collide directly' }, { sk: 'Prejdú popri sebe bez fyzickej zrážky vďaka obrovským medzihviezdnym vzdialenostiam', en: 'Pass past each other safely due to vast spacing' }, { sk: 'Okamžite vybuchnú', en: 'Explode simultaneously' }, { sk: 'Zmenia sa na kométy', en: 'Turn into comets' }],
        correctIndex: 1,
        explanation: { sk: 'Priemerné vzdialenosti medzi hviezdami sú v miliónoch polomerov hviezd.', en: 'Stellar diameters are tiny compared to interstellar distances.' },
      },
      {
        question: { sk: 'Ktorá je tretia najväčšia špirálová galaxia v našej Miestnej skupine?', en: 'Which is the third-largest spiral in the Local Group?' },
        options: [{ sk: 'Galaxia M33 v Trojuholníku', en: 'Triangulum Galaxy (M33)' }, { sk: 'M42 Orión', en: 'M42 Orion' }, { sk: 'Saturn', en: 'Saturn' }, { sk: 'M1 Krab', en: 'M1 Crab' }],
        correctIndex: 0,
        explanation: { sk: 'M33 tvorí trojicu najväčších špirál Miestnej skupiny spolu s M31 a Mliečnou cestou.', en: 'M33 (Triangulum) ranks third behind M31 and the Milky Way.' },
      },
    ],
  },
  {
    id: 45,
    courseId: 5,
    fieldId: 'galaxie-a-vesmir',
    title: { sk: 'Rotačné krivky galaxií a dôkaz tmavej hmoty', en: 'Galaxy Rotation Curves & Dark Matter Evidence' },
    intro: { sk: 'Prečo okrajové hviezdy galaxií obiehajú príliš rýchlo a ako Vera Rubinová odhalila neviditeľnú hmotu.', en: 'How flat outer galactic velocities proved vast halos of invisible dark matter.' },
    objectives: [
      { sk: 'Porovnať očakávanú Keplerovu krivku s pozorovanou plochou krivkou.', en: 'Contrast Keplerian decline against flat rotation curves.' },
      { sk: 'Poznať prínos Very Rubinovej pre modernú astrofyziku.', en: 'Recognize Vera Rubin’s observational breakthrough.' },
    ],
    content: {
      sk: 'Ak by galaxie obsahovali len svietiace hviezdy a plyn, rýchlosť obehu na ich okraji by podľa Keplerových zákonov prudko klesala.\n\nVera Rubinová v 70. rokoch zmerala, že okrajové hviezdy obiehajú takmer rovnako rýchlo ako tie bližšie k stredu. Vysvetlením je obrovské sférické halo neviditeľnej tmavej hmoty držiace galaxiu pohromade.',
      en: 'If only visible stars existed, outer orbital speeds would fall off like Keplerian planets. Vera Rubin showed flat rotation curves instead, pointing to massive dark matter halos.',
    },
    terms: [
      { term: { sk: 'Tmavá hmota', en: 'Dark Matter' }, definition: { sk: 'Nebaryónová hmota nevydávajúca ani nepohlcujúca svetlo, ktorá pôsobí gravitáciou.', en: 'Non-luminous matter detected through gravitational pull.' } },
    ],
    facts: [
      { sk: 'Tmavá hmota tvorí približne 85 % všetkej hmoty vo vesmíre (zvyšnú ~15 % tvorí bežná atómová hmota).', en: 'Dark matter makes up ~85% of total cosmic matter.' },
      { sk: 'Gravitačné šošovkovanie kôp galaxií nezávisle potvrdzuje rozloženie tmavej hmoty.', en: 'Gravitational lensing independently maps dark matter in clusters.' },
    ],
    practicalTask: { sk: 'Pozrite si galaktické profily a štatistiky v Encyklopédii.', en: 'Inspect galaxy profiles in Orion Encyclopedia.' },
    practicalTaskTarget: { page: 'encyklopedia', encyclopediaCategory: 'galaxie', label: { sk: 'Galaxie & Hmota', en: 'Galaxies & Mass' } },
    summary: { sk: 'Ploché rotačné krivky dokazujú, že svietiaca galaxia je len vrcholkom ľadovca v hale tmavej hmoty.', en: 'Visible stars trace only a fraction of each galaxy’s gravitational mass.' },
    quiz: [
      {
        question: { sk: 'Čo ukázali merania rýchlosti okrajových hviezd špirálových galaxií (Vera Rubinová)?', en: 'What did Vera Rubin’s galaxy rotation curves demonstrate?' },
        options: [{ sk: 'Hviezdy na okraji sa takmer vôbec nehýbu', en: 'Outer stars remain stationary' }, { sk: 'Rýchlosť neklesá podľa Keplerovho poklesu, ale ostáva vysoká vďaka tmavej hmote', en: 'Velocities stay flat instead of dropping, requiring dark matter' }, { sk: 'Galaxie vôbec nerotujú', en: 'Galaxies do not rotate' }, { sk: 'Slnko ovláda všetky galaxie', en: 'Sun controls all galaxies' }],
        correctIndex: 1,
        explanation: { sk: 'Vysoká rýchlosť si vyžaduje prítomnosť veľkého množstva neviditeľnej hmoty.', en: 'High outer speeds require unseen gravitational mass.' },
      },
      {
        question: { sk: 'Ako môžeme existenciu tmavej hmoty priamo odmerať?', en: 'How do astronomers detect dark matter?' },
        options: [{ sk: 'Z jej gravitačného vplyvu na pohyb hviezd a ohýbanie svetla (šošovky)', en: 'Via gravitational dynamics and gravitational lensing' }, { sk: 'Mikroskopom', en: 'Optical microscope' }, { sk: 'Rádiovým odrazom od nej', en: 'Radar bounce' }, { sk: 'Nikdy sa nezistila', en: 'Never detected' }],
        correctIndex: 0,
        explanation: { sk: 'Tmavá hmota síce nesvieti, no deformuje dráhy hviezd aj trajektóriu fotónov.', en: 'Gravity shapes orbits and bends distant light paths.' },
      },
      {
        question: { sk: 'Približne aký podiel hmoty (okrem tmavej energie) tvorí bežná „svietiaca“ atómová hmota vs tmavá hmota?', en: 'Roughly how much of cosmic matter (excluding dark energy) is dark matter?' },
        options: [{ sk: 'Okolo 85 % tmavá hmota a 15 % bežná hmota', en: '~85% dark matter, ~15% ordinary matter' }, { sk: '100 % bežná hmota', en: '100% ordinary' }, { sk: '50 % vodík, 50 % zlato', en: '50/50 hydrogen/gold' }, { sk: '1 % tmavá hmota', en: '1% dark' }],
        correctIndex: 0,
        explanation: { sk: 'Kozmologické merania CMB aj dynamika kôp určujú pomer ~5 : 1.', en: 'CMB and cluster studies yield roughly a 5:1 dark-to-baryonic ratio.' },
      },
    ],
  },
  {
    id: 46,
    courseId: 5,
    fieldId: 'galaxie-a-vesmir',
    title: { sk: 'Aktívne galaktické jadrá a kvazary', en: 'Active Galactic Nuclei & Quasars' },
    intro: { sk: 'Ako supermasívne čierne diery napájané plynom prežiaria celé bilióny hviezd.', en: 'How accreting supermassive black holes outshine entire host galaxies.' },
    objectives: [
      { sk: 'Pochopiť mechanizmus akrečného disku a relativistických výtryskov.', en: 'Explain accretion heating and relativistic polar jets.' },
      { sk: 'Vysvetliť prečo vidíme kvazary najmä v ranom vzdialenom vesmíre.', en: 'Explain why luminous quasars peaked in the early universe.' },
    ],
    content: {
      sk: 'Keď do supermasívnej čiernej diery v centre galaxie dopadá veľké množstvo plynu, trenie v akrečnom disku ho zohreje na extrémne teploty. Časť plazmy uniká pozdĺž magnetickej osi v podobe relativistických výtryskov.\n\nTakéto jadro nazývame kvazar — dokáže žiariť tisíckrát silnejšie než celá hostiteľská galaxia.',
      en: 'Rapid gas infall heats accretion disks around central black holes and launches relativistic jets, creating quasars able to outshine trillions of stars.',
    },
    terms: [
      { term: { sk: 'Kvazar', en: 'Quasar' }, definition: { sk: 'Mimoriadne jasné aktívne jadro vzdialenej galaxie napájané akrečným diskom supermasívnej čiernej diery.', en: 'Hyper-luminous active galactic nucleus powered by black hole accretion.' } },
    ],
    facts: [
      { sk: 'Prvý identifikovaný kvazar 3C 273 v Panne je vzdialený ~2.4 miliardy ly a je viditeľný už v 130 mm ďalekohľade.', en: 'Quasar 3C 273 at ~2.4 billion ly is bright enough (~12.9 mag) for modest amateur scopes.' },
      { sk: 'Obria galaxia M87 vyvrhuje z jadra modrastý prúd plazmy dlhý vyše 5 000 svetelných rokov.', en: 'M87 launches a 5,000-light-year relativistic jet from its core.' },
    ],
    practicalTask: { sk: 'Preskúmajte modul Čierne diery v Laboratóriu Orion.', en: 'Inspect Black Hole & Accretion geometry in Orion Lab.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Čierne diery Lab', en: 'Black Holes Lab' } },
    summary: { sk: 'Energia kvazarov nevychádza spoza horizontu, ale z horúceho plynu padajúceho k nemu.', en: 'Quasar radiance comes from superheated infalling gas outside the event horizon.' },
    quiz: [
      {
        question: { sk: 'Odkiaľ pochádza obrovská žiarivá energia kvazarov?', en: 'What powers the intense luminosity of a quasar?' },
        options: [{ sk: 'Z trenia a zahrievania plynu v akrečnom disku okolo supermasívnej čiernej diery', en: 'Friction and heating in an accretion disk around a supermassive black hole' }, { sk: 'Z horenia uhlia', en: 'Burning coal' }, { sk: 'Z jednej planéty typu Jupitera', en: 'Single gas planet' }, { sk: 'Z odrazu Slnka', en: 'Solar reflection' }],
        correctIndex: 0,
        explanation: { sk: 'Premena gravitačnej potenciálnej energie na teplo pri akreácii je účinnejšia než jadrová fúzia.', en: 'Gravitational accretion converts up to ~10–40% of mass into radiation.' },
      },
      {
        question: { sk: 'Prečo dnes v našom blízkom okolí pozorujeme len málo jasných kvazarov?', en: 'Why are few bright quasars seen nearby today?' },
        options: [{ sk: 'Rané galaxie mali oveľa viac voľného plynu na kŕmenie jadier', en: 'Early galaxies had far more cold gas to fuel central black holes' }, { sk: 'Kvazary neexistovali v minulosti', en: 'None existed earlier' }, { sk: 'Zem blokuje ich svetlo', en: 'Earth blocks them' }, { sk: 'Vesmír sa zmenšil', en: 'Universe shrank' }],
        correctIndex: 0,
        explanation: { sk: 'Dnes je plyn v jadrách veľkých galaxií z veľkej časti spotrebovaný alebo odfúknutý.', en: 'Modern galaxies have largely depleted central fuel reservoirs.' },
      },
      {
        question: { sk: 'Ktorá slávna eliptická galaxia v kope Panny vystreľuje obrovský plazmový výtrysk a bola odfotená EHT?', en: 'Which giant Virgo elliptical hosts an imaged black hole and huge jet?' },
        options: [{ sk: 'M87', en: 'M87' }, { sk: 'M45', en: 'M45' }, { sk: 'M1', en: 'M1' }, { sk: 'M57', en: 'M57' }],
        correctIndex: 0,
        explanation: { sk: 'Supermasívna čierna diera M87* bola prvou priamo zobrazenou čiernou dierou (2019).', en: 'M87* was the first black hole shadow imaged by EHT in 2019.' },
      },
    ],
  },
  {
    id: 47,
    courseId: 5,
    fieldId: 'galaxie-a-vesmir',
    title: { sk: 'Interakcie, slapové chvosty a splynutia galaxií', en: 'Galaxy Mergers, Tidal Tails & Starbursts' },
    intro: { sk: 'Ako gravitačné zrážky tvarujú vesmír, vytvárajú „Tykadlá“ a spúšťajú búrky zrodu hviezd.', en: 'How galactic encounters strip tidal tails and ignite massive starbursts.' },
    objectives: [
      { sk: 'Vysvetliť vznik dlhých slapových chvostov plynu a hviezd.', en: 'Explain tidal tails drawn out during close passes.' },
      { sk: 'Pochopiť prečo zrážky menia špirálové galaxie na eliptické.', en: 'Understand how major mergers build elliptical galaxies.' },
    ],
    content: {
      sk: 'Pri blízkom prelete dvoch galaxií rozdielna gravitačná sila vyťahuje obrovské prúdy hviezd a plynu známe ako slapové chvosty (napr. galaxia Vírivka M51 alebo Tykadlá NGC 4038/4039).\n\nStlačené oblaky plynu spúšťajú rýchly zrod tisícok mladých modrých hviezdokôp (starburst).',
      en: 'Close galactic encounters pull out long tidal tails of gas and stars (like M51 or the Antennae) and compress gas into intense starburst episodes.',
    },
    terms: [
      { term: { sk: 'Starburst galaxia', en: 'Starburst Galaxy' }, definition: { sk: 'Galaxia s extrémne zrýchlenou tvorbou nových hviezd vyvolanou interakciou.', en: 'Galaxy experiencing an exceptionally high star-formation rate.' } },
    ],
    facts: [
      { sk: 'Galaxia M82 Cigar vo Veľkej medvedici zažíva starburst po tesnom prelete okolo M81.', en: 'M82 undergoes starburst activity triggered by tidal passage past M81.' },
      { sk: 'Galaxia Vírivka M51 demonštruje jasný most spájajúci veľkú špirálu s jej sprievodcom.', en: 'Whirlpool M51 shows a clear bridge to its smaller companion NGC 5195.' },
    ],
    practicalTask: { sk: 'Posúvajte priebeh zrážky galaxií v Laboratóriu Orion.', en: 'Sweep merger stages inside Orion Lab’s Galaxy Collision tool.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Simulátor zrážok', en: 'Merger Simulator' } },
    summary: { sk: 'Galaxie nie sú statické ostrovy, ale vyvíjajú sa prostredníctvom splynutí a slapových väzieb.', en: 'Galaxies grow hierarchically through interactions and mergers.' },
    quiz: [
      {
        question: { sk: 'Čo spúšťa intenzívny vznik nových hviezd (starburst) pri stretnutí galaxií?', en: 'What triggers a starburst during a galaxy encounter?' },
        options: [{ sk: 'Stlačenie obrovských plynových mračien slapovými vlnami', en: 'Tidal compression of giant interstellar gas clouds' }, { sk: 'Ochladenie Slnkom', en: 'Solar cooling' }, { sk: 'Strata všetkého vodíka', en: 'Total gas loss' }, { sk: 'Zrážky asteroidov', en: 'Asteroid impacts' }],
        correctIndex: 0,
        explanation: { sk: 'Gravitačné poruchy stlačia molekulárne mračná za Jeansovu hranicu.', en: 'Tidal torques shock gas clouds into rapid collapse.' },
      },
      {
        question: { sk: 'Aký výsledný typ galaxie často vzniká po úplnom splynutí dvoch rovnocenných špirálových galaxií?', en: 'What final morphology often results from a major merger of two equal spirals?' },
        options: [{ sk: 'Kométa', en: 'Comet' }, { sk: 'Eliptická galaxia', en: 'Elliptical galaxy' }, { sk: 'Planetárna hmlovina', en: 'Planetary nebula' }, { sk: 'Červený trpaslík', en: 'Red dwarf' }],
        correctIndex: 1,
        explanation: { sk: 'Chaos dráh zničí plochý disk a premieša hviezdy do sférickej eliptickej formy.', en: 'Violent relaxation scrambles disks into a spheroidal elliptical.' },
      },
      {
        question: { sk: 'Ktorá dvojica galaxií v Poľovných psoch je slávnym príkladom zrážajúceho sa páru v amatérskom ďalekohľade?', en: 'Which famous interacting Messier pair lies in Canes Venatici?' },
        options: [{ sk: 'M51 (Vírivka)', en: 'M51 (Whirlpool)' }, { sk: 'M42', en: 'M42' }, { sk: 'M57', en: 'M57' }, { sk: 'M45', en: 'M45' }],
        correctIndex: 0,
        explanation: { sk: 'M51 tvorí špirála spojená ramenom so satelitom NGC 5195.', en: 'M51 visibly links a grand spiral to companion NGC 5195.' },
      },
    ],
  },
  {
    id: 48,
    courseId: 5,
    fieldId: 'galaxie-a-vesmir',
    title: { sk: 'Kopy galaxií, vlákna a nadkopa Laniakea', en: 'Galaxy Clusters, Cosmic Filaments & Laniakea' },
    intro: { sk: 'Najväčšie štruktúry vesmíru usporiadané do gigantickej trojrozmernej kozmickej siete.', en: 'Explore galaxy clusters, cosmic voids, and our Laniakea supercluster.' },
    objectives: [
      { sk: 'Poznať hierarchiu: galaxia → skupina → kopa → nadkopa.', en: 'Order cosmic hierarchy from galaxies to superclusters.' },
      { sk: 'Vysvetliť pojem kozmické prázdnoty a vlákna.', en: 'Describe cosmic web filaments and voids.' },
    ],
    content: {
      sk: 'Miestna skupina galaxií leží na okraji bohatej kopy Panny (Virgo Cluster) s vyše 1 300 galaxiami a patrí do gigantickej nadkopy Laniakea širokej vyše 500 miliónov svetelných rokov.\n\nV najväčšom meradle tvorí hmota vo vesmíre penovitú kozmickú sieť vlákien obklopujúcich prázdnoty.',
      en: 'Our Local Group sits near the Virgo Cluster inside the 500-million-ly Laniakea Supercluster. On largest scales, galaxies trace filaments around cosmic voids.',
    },
    terms: [
      { term: { sk: 'Kozmická sieť', en: 'Cosmic Web' }, definition: { sk: 'Najväčšia štruktúra vesmíru tvorená vláknami galaxií a tmavej hmoty okolo kozmických prázdnot.', en: 'Filamentary large-scale structure of matter surrounding cosmic voids.' } },
    ],
    facts: [
      { sk: 'V smere súhvezdia Vlasy Bereniky (Coma Cluster) leží vyše 1 000 veľkých galaxií v jedinej kope.', en: 'The Coma Cluster holds over 1,000 galaxies ~320 million ly away.' },
      { sk: 'Medzigalaktický plyn v kopách má milióny stupňov a žiari v röntgenovom spektre.', en: 'Hot intracluster plasma glows brightly in X-rays.' },
    ],
    practicalTask: { sk: 'Preskúmajte katalóg galaxií v Encyklopédii.', en: 'Review galaxy catalog entries in the Encyclopedia.' },
    practicalTaskTarget: { page: 'encyklopedia', encyclopediaCategory: 'galaxie', label: { sk: 'Kopy a galaxie', en: 'Clusters & Galaxies' } },
    summary: { sk: 'Gravitácia tmavej hmoty splieta galaxie do kozmických vlákien naprieč miliardami rokov.', en: 'Dark matter scaffolding weaves galaxies into cosmic filaments.' },
    quiz: [
      {
        question: { sk: 'Do ktorej veľkej nadkopy galaxií patrí naša Miestna skupina spolu s kopou Panny?', en: 'Which supercluster hosts our Local Group and the Virgo Cluster?' },
        options: [{ sk: 'Laniakea', en: 'Laniakea' }, { sk: 'Oortov oblak', en: 'Oort Cloud' }, { sk: 'Kuiperov pás', en: 'Kuiper Belt' }, { sk: 'Trapézium', en: 'Trapezium' }],
        correctIndex: 0,
        explanation: { sk: 'Laniakea („nesmierne nebo“) zahŕňa aj našu Miestnu skupinu.', en: 'Laniakea encompasses our Local Group and Virgo.' },
      },
      {
        question: { sk: 'Ako sú galaxie rozložené vo vesmíre v meradle stoviek miliónov svetelných rokov?', en: 'How are galaxies distributed across hundreds of millions of light-years?' },
        options: [{ sk: 'V rovnomernej mriežke kociek', en: 'Uniform grid' }, { sk: 'V štruktúre kozmickej siete vlákien okolo rozsiahlych prázdnot', en: 'Cosmic web of filaments surrounding vast voids' }, { sk: 'Všetky v jednom bode', en: 'Single point' }, { sk: 'Len okolo Slnka', en: 'Only around the Sun' }],
        correctIndex: 1,
        explanation: { sk: 'Počítačové simulácie aj prehliadky (SDSS) odhalili vlákna a prázdnoty.', en: 'Redshift surveys trace cosmic filaments and voids.' },
      },
      {
        question: { sk: 'Ktorá bohatá kopa galaxií (~54 mil. ly) leží najbližšie k našej Miestnej skupine?', en: 'Which rich galaxy cluster (~54 Mly) sits closest to us?' },
        options: [{ sk: 'Kopa Panny (Virgo Cluster)', en: 'Virgo Cluster' }, { sk: 'Plejády', en: 'Pleiades' }, { sk: 'M13', en: 'M13' }, { sk: 'Centaurus A', en: 'Centaurus A' }],
        correctIndex: 0,
        explanation: { sk: 'Markarianova retiazka v Panne je jadro tejto kopy.', en: 'Markarian’s Chain sits at the heart of the Virgo Cluster.' },
      },
    ],
  },
  {
    id: 49,
    courseId: 5,
    fieldId: 'galaxie-a-vesmir',
    title: { sk: 'Pozorovanie objektov hlbokého vesmíru (Messier a NGC)', en: 'Observing Deep-Sky Objects (Messier & NGC)' },
    intro: { sk: 'Praktické zásady lovu slabých galaxií a hmlovín v amatérskom ďalekohľade.', en: 'Practical visual strategies like averted vision and exit pupils for Messier & NGC targets.' },
    objectives: [
      { sk: 'Používať bočné videnie pre citlivejšie tyčinky sietnice.', en: 'Use averted vision to detect faint nebula edges.' },
      { sk: 'Vybrať správny okulár (veľkú výstupnú pupilu) pre slabé galaxie.', en: 'Choose low/medium magnification for extended faint objects.' },
    ],
    content: {
      sk: 'Na rozdiel od jasných planét sú objekty hlbokého vesmíru (DSO) plošne veľmi slabé. Vyžadujú adaptáciu očí na tmu (aspoň 25 minút bez bieleho svetla) a nízke až stredné zväčšenie.\n\nTechnika bočného videnia smeruje obraz mierne vedľa žltej škvrny na tyčinky sietnice citlivé v tme.',
      en: 'Faint deep-sky objects require dark-adapted eyes (~25 min), moderate magnification with larger exit pupils, and averted vision toward sensitive retinal rods.',
    },
    terms: [
      { term: { sk: 'Bočné videnie', en: 'Averted Vision' }, definition: { sk: 'Technika pozerania mierne bokom od slabého objektu, aby svetlo dopadlo na citlivejšie tyčinky.', en: 'Looking slightly aside from faint targets to engage light-sensitive rods.' } },
    ],
    facts: [
      { sk: 'Charles Messier zostavil katalóg 110 jasných objektov, aby si ich neplietol s kométami.', en: 'Charles Messier cataloged bright nebulae/galaxies so comet hunters wouldn’t confuse them.' },
      { sk: 'Tmavá obloha v Arnutovciach (Bortle 4) dovoľuje uvidieť desiatky Messierových objektov v 130 mm ďalekohľade.', en: 'Bortle 4 skies show dozens of Messier targets cleanly in a 130 mm scope.' },
    ],
    practicalTask: { sk: 'Otvorte Katalóg objektov v sekcii Pozorovanie.', en: 'Explore the Observing Catalog in the Observing section.' },
    practicalTaskTarget: { page: 'pozorovanie-astrofotografia', observingSection: 'katalog', label: { sk: 'Katalóg pozorovaní', en: 'Observing Catalog' } },
    summary: { sk: 'Tma, červené svetlo, bočné videnie a vhodný okulár odhalia aj milióny rokov vzdialené galaxie.', en: 'Dark adaptation, averted vision, and proper exit pupils unlock deep-sky observing.' },
    quiz: [
      {
        question: { sk: 'Ako technika „bočného videnia“ pomáha vidieť slabé hmloviny?', en: 'How does averted vision reveal faint nebulae?' },
        options: [{ sk: 'Využíva citlivejšie tyčinky mimo centra zorného poľa oka', en: 'Engages sensitive peripheral rod cells' }, { sk: 'Zvyšuje jasnosť Slnka', en: 'Brightens Sun' }, { sk: 'Zdvojnásobí zväčšenie', en: 'Doubles power' }, { sk: 'Znižuje prúdenie vzduchu', en: 'Calms air' }],
        correctIndex: 0,
        explanation: { sk: 'Čapíky v strede oka potrebujú veľa svetla; tyčinky na okraji reagujú aj na slabé fotóny.', en: 'Cones lack low-light sensitivity compared to peripheral rods.' },
      },
      {
        question: { sk: 'Prečo vznikol slávny Messierov katalóg 110 objektov?', en: 'Why did Charles Messier compile his famous catalog?' },
        options: [{ sk: 'Ako zoznam stálych objektov, aby ich lovci komét neplietli s novými kométami', en: 'To list fixed fuzzy objects distinct from comets' }, { sk: 'Ako cenník ďalekohľadov', en: 'Telescope catalog' }, { sk: 'Na výpočet prílivu', en: 'Tide table' }, { sk: 'Len pre planéty', en: 'Planets only' }],
        correctIndex: 0,
        explanation: { sk: 'Messier hľadal kométy a hmlisté objekty ho rušili.', en: 'Messier marked stationary fuzzy targets to avoid false comet alerts.' },
      },
      {
        question: { sk: 'Koľko minút trvá približne plná adaptácia ľudského oka na astronomickú tmu?', en: 'How long does full human dark adaptation take?' },
        options: [{ sk: '10 sekúnd', en: '10 seconds' }, { sk: '20 až 30 minút bez bieleho svetla', en: '20 to 30 minutes away from white light' }, { sk: '3 dni', en: '3 days' }, { sk: 'Nie je potrebná', en: 'Unnecessary' }],
        correctIndex: 1,
        explanation: { sk: 'Obnovenie rodopsínu v tyčinkách trvá ~25 minút a jediný pohľad do telefónu ho zruší.', en: 'Rhodopsin buildup takes ~20–30 minutes without bright screens.' },
      },
    ],
  },
  {
    id: 50,
    courseId: 5,
    fieldId: 'galaxie-a-vesmir',
    title: { sk: 'Hlboké polia Hubble a JWST: pohľad do mladého vesmíru', en: 'Hubble & JWST Deep Fields: Seeing the Early Universe' },
    intro: { sk: 'Ako dlhé expozície prázdnych miest oblohy odhalili prvé galaxie pár stoviek miliónov rokov po Veľkom tresku.', en: 'How deep exposures uncover infant galaxies across billions of light-years.' },
    objectives: [
      { sk: 'Pochopiť prepojenie vzdialenosti a pohľadu do minulosti (lookback time).', en: 'Connect distance to lookback time.' },
      { sk: 'Vysvetliť prečo JWST používa infračervené spektrum pre najvzdialenejšie galaxie.', en: 'Explain why JWST uses infrared for high-redshift galaxies.' },
    ],
    content: {
      sk: 'Konečná rýchlosť svetla robí z vesmírnych teleskopov stroje času. Keď HST a JWST namierili na maličkú „prázdnu“ plôšku oblohy na celé dni, vynorili sa tisíce mladých galaxií.\n\nRozpínanie vesmíru posunulo ich ultrafialové svetlo až do infračerveného pásma, kde ich dnes zachytáva JWST.',
      en: 'Finite light speed makes telescopes time machines. Cosmological expansion stretches early galaxy starlight into the infrared where JWST excels.',
    },
    terms: [
      { term: { sk: 'Lookback time (Pohľad späť v čase)', en: 'Lookback Time' }, definition: { sk: 'Čas potrebný na to, aby svetlo zo vzdialeného objektu dorazilo na Zem.', en: 'Time elapsed while light traveled from an astronomical object to Earth.' } },
    ],
    facts: [
      { sk: 'Galaxia JADES-GS-z14-0 pozorovaná JWST existovala už necelých 300 miliónov rokov po Veľkom tresku.', en: 'JWST observed galaxy JADES-GS-z14-0 under 300 Myr after the Big Bang.' },
      { sk: 'Pozorovanie hlbokých polí potvrdilo, že rané galaxie boli menšie a nepravidelnejšie než dnešné.', en: 'Deep fields show early galaxies were smaller and clumpier than today’s spirals.' },
    ],
    practicalTask: { sk: 'Preskúmajte modul Rozpínanie vesmíru v Laboratóriu Orion.', en: 'Launch the Cosmic Expansion lab in Orion Lab.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Rozpínanie v Lab', en: 'Expansion Lab' } },
    summary: { sk: 'Hlboké polia menia mapovanie priestoru na priame čítanie histórie kozmu.', en: 'Deep fields turn spatial depth directly into cosmic history.' },
    quiz: [
      {
        question: { sk: 'Prečo vidíme vzdialené galaxie v stave, v akom boli pred miliardami rokov?', en: 'Why do distant galaxies appear as they were billions of years ago?' },
        options: [{ sk: 'Svetlo sa šíri konečnou rýchlosťou c', en: 'Light travels at a finite speed c' }, { sk: 'Galaxie nestarnú', en: 'Galaxies never age' }, { sk: 'Dalekohľady spomaľujú čas', en: 'Scopes slow time' }, { sk: 'Atmosféra ukladá staré obrázky', en: 'Air caches light' }],
        correctIndex: 0,
        explanation: { sk: 'Každý miliarda svetelných rokov vzdialenosti znamená pohľad o miliardu rokov späť.', en: 'Distance corresponds directly to light-travel delay.' },
      },
      {
        question: { sk: 'V akom spektre pozoruje teleskop JWST najvzdialenejšie prvé galaxie?', en: 'In which waveband does JWST detect the earliest galaxies?' },
        options: [{ sk: 'V infračervenom pásme (pre kozmologický červený posun)', en: 'Infrared (due to cosmological redshift)' }, { sk: 'V gama lúčoch', en: 'Gamma rays' }, { sk: 'Ultrazvukom', en: 'Ultrasound' }, { sk: 'Iba modrým filtrom', en: 'Blue only' }],
        correctIndex: 0,
        explanation: { sk: 'Rozpínanie priestoru natiahlo ich pôvodné UV/viditeľné svetlo do IR pásma.', en: 'Cosmic expansion stretches UV starlight into infrared wavelengths.' },
      },
      {
        question: { sk: 'Ako vyzerali najrannejšie pozorované galaxie v porovnaní s dnešnou Andromedou?', en: 'How did early infant galaxies compare to modern Andromeda?' },
        options: [{ sk: 'Boli spravidla menšie, menej pravidelné a veľmi aktívne tvorili hviezdy', en: 'Smaller, clumpier, and undergoing rapid star formation' }, { sk: 'Boli 100× väčšie', en: '100x larger' }, { sk: 'Obsahovali len biele trpaslíky', en: 'Only white dwarfs' }, { sk: 'Mali tvar dokonalej kocky', en: 'Cubic shape' }],
        correctIndex: 0,
        explanation: { sk: 'Veľké dnešné galaxie vyrástli postupným spájaním menších proto-galaxií.', en: 'Giant spirals assembled hierarchically from smaller precursors.' },
      },
    ],
  },
];
