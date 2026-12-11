import { AcademyLesson } from '../../types/academy';

export const LESSONS_COURSE_08: AcademyLesson[] = [
  {
    id: 71,
    courseId: 8,
    fieldId: 'astrofotografia',
    title: { sk: 'Nočná krajina zo statívu a pravidlo 500', en: 'Tripod Nightscapes & The Rule of 500' },
    intro: { sk: 'Ako zachytiť Mliečnu cestu obyčajným fotoaparátom bez paralaktickej montáže.', en: 'Capture crisp Milky Way photos on a simple tripod without star trails.' },
    objectives: [
      { sk: 'Vypočítať bezpečný expozičný čas t ≈ 500 / (ohnisko · crop faktor).', en: 'Calculate untrailed shutter speed via t ≈ 500 / (focal · crop).' },
      { sk: 'Nastaviť manuálne ostrenie na jasnú hviezdu cez Live View.', en: 'Focus manually on bright stars using zoomed Live View.' },
    ],
    content: {
      sk: 'Na prvé astrofotografie stačí fotoaparát s manuálnym režimom a pevný statív. Pretože sa Zem otáča, príliš dlhá expozícia rozmaže hviezdy do čiarky.\n\nOrientačné pravidlo 500 (príp. presnejšie pravidlo NPF pre husté snímače) určí maximálnu dobu expozície v sekundách, kým hviezdy zostanú bodové.',
      en: 'A DSLR/mirrorless camera on a sturdy tripod captures rich Milky Way nightscapes. Dividing 500 (or NPF) by effective focal length prevents noticeable star trailing.',
    },
    terms: [
      { term: { sk: 'Pravidlo 500', en: 'Rule of 500' }, definition: { sk: 'Orientačný výpočet maximálneho expozičného času bez sledovania oblohy: t_max = 500 / (f · crop).', en: 'Approximate maximum untrailed shutter speed: 500 / (focal length · crop).' } },
    ],
    facts: [
      { sk: 'Pre 24 mm objektív na APS-C (crop 1.5) je orientačný limit ~13.9 sekundy (v praxi 10–13 s).', en: 'For 24 mm on 1.5x APS-C, Rule of 500 gives ~13.9 seconds.' },
      { sk: 'Autofokus v noci nefunguje — vždy prepnite objektív na MF a zaostrite manuálne na 10× zväčšený náhľad jasnej hviezdy.', en: 'Turn autofocus off in the dark and focus manually at 10x Live View magnification.' },
    ],
    practicalTask: { sk: 'Vypočítajte limit pre svoj objektív v ORION ASTRONOMY LAB.', en: 'Compute Rule of 500 in Orion Astronomy Lab.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Pravidlo 500 Lab', en: 'Rule of 500 Lab' } },
    summary: { sk: 'Statív, manuálne zaostrenie na nekonečno, clona f/2.8 a krátka expozícia sú vstupnou bránou do astrofoto.', en: 'Manual focus, wide aperture, tripod stability, and timed shutter yield sharp nightscapes.' },
    quiz: [
      {
        question: { sk: 'Aký je približný maximálny expozičný čas podľa pravidla 500 pre 20 mm objektív na plnoformáte (crop 1.0)?', en: 'What shutter limit does Rule of 500 give for a 20 mm lens on full frame?' },
        options: [{ sk: '1 sekunda', en: '1 s' }, { sk: '25 sekúnd', en: '25 seconds' }, { sk: '120 sekúnd', en: '120 s' }, { sk: '5 milisekúnd', en: '5 ms' }],
        correctIndex: 1,
        explanation: { sk: '500 / (20 × 1.0) = 25 sekúnd.', en: '500 / 20 = 25 seconds.' },
      },
      {
        question: { sk: 'Ako správne zaostriť fotoaparát na hviezdy v úplnej tme?', en: 'How should you focus on stars at night?' },
        options: [{ sk: 'Prepnúť na manuálne ostrenie (MF) a cez zväčšený Live View zmenšiť jasnú hviezdu na najmenší bod', en: 'Switch to MF and minimize star size under zoomed Live View' }, { sk: 'Zapnúť blesk a autofokus', en: 'Use flash and AF' }, { sk: 'Nastaviť makro režim', en: 'Macro mode' }, { sk: 'Zaostriť cez okno izby', en: 'Inside window' }],
        correctIndex: 0,
        explanation: { sk: 'Značka ∞ na objektíve býva nepresná; vizuálne zaostrenie cez Live View (alebo Bahtinovovu masku) je presné.', en: 'Lens infinity marks are approximate; zoomed Live View ensures pinpoint stars.' },
      },
      {
        question: { sk: 'Prečo používame pri širokouhlej fotografii Mliečnej cesty formát RAW namiesto JPEG?', en: 'Why shoot RAW instead of JPEG for Milky Way photography?' },
        options: [{ sk: 'Zachováva plnú 12–14-bitovú hĺbku dát bez stratovej kompresie na vyťahovanie slabých detailov', en: 'Retains full uncompressed bit depth for stretching faint nebulosity' }, { sk: 'Zmenší súbory na 10 KB', en: 'Tiny files' }, { sk: 'Netreba statív', en: 'Skips tripod' }, { sk: 'Maže mraky', en: 'Erases clouds' }],
        correctIndex: 0,
        explanation: { sk: 'JPEG zahadzuje väčšinu dynamického rozsahu tmy.', en: 'JPEG compression destroys subtle shadow gradients needed for stretching.' },
      },
    ],
  },
  {
    id: 72,
    courseId: 8,
    fieldId: 'astrofotografia',
    title: { sk: 'Paralaktická montáž, polárne ustavenie a sledovanie', en: 'Equatorial Tracking, Polar Alignment & Guiding' },
    intro: { sk: 'Ako motoricky kompenzovať rotáciu Zeme pre minútové expozície hmlovín a galaxií.', en: 'Compensating Earth’s rotation for long-exposure deep-sky imaging.' },
    objectives: [
      { sk: 'Rozlíšiť montáž EQ od AZ pri dlhých expozíciách (rotácia poľa).', en: 'Understand field rotation on alt-az vs equatorial mounts.' },
      { sk: 'Poznať význam presného polárneho ustavenia a autoguidingu.', en: 'Explain polar alignment and PHD2 autoguiding.' },
    ],
    content: {
      sk: 'Aby bolo možné snímať slabé hmloviny 60 až 300 sekúnd bez čiarkovania hviezd, potrebujeme rovníkovú (paralaktickú) montáž s osou RA namierenou rovnobežne s osou Zeme k Polárke.\n\nPri dlhších ohniskách pomáha sekundárna pointačná kamera (autoguiding) korigovať drobné mechanické nepresnosti prevodov.',
      en: 'Long exposures need an equatorial mount aligned to the celestial pole to eliminate field rotation, often paired with an autoguider camera tracking a guide star.',
    },
    terms: [
      { term: { sk: 'Autoguiding (Pointácia)', en: 'Autoguiding' }, definition: { sk: 'Spätnoväzbové sledovanie referenčnej hviezdy malým ďalekohľadom pre plynulú korekciu pohonu montáže.', en: 'Real-time feedback corrections using a secondary guide star.' } },
    ],
    facts: [
      { sk: 'Azimutálna montáž aj pri presnom sledovaní spôsobuje pri dlhých expozíciách tzv. rotáciu zorného poľa.', en: 'Alt-az mounts introduce field rotation over multi-minute exposures.' },
      { sk: 'Už chyba polárneho ustavenia o niekoľko stupňov vytvorí stáčaný posun v dlhej expozícii.', en: 'Poor polar alignment causes drift in Declination.' },
    ],
    practicalTask: { sk: 'Prečítajte si Sprievodcu astrofotografiou v sekcii Pozorovanie.', en: 'Check the Astrophotography Guide in the Observing section.' },
    practicalTaskTarget: { page: 'pozorovanie-astrofotografia', observingSection: 'sprievodca', label: { sk: 'Sprievodca astrofoto', en: 'Astrophoto Guide' } },
    summary: { sk: 'Dobrá stabilná montáž a polárne ustavenie sú pre dlhé expozície dôležitejšie než samotný fotoaparát.', en: 'Mount precision and polar alignment matter more than camera megapixels.' },
    quiz: [
      {
        question: { sk: 'Aký problém vzniká pri dlhých niekoľkominútových expozíciách na azimutálnej (AZ) montáži oproti rovníkovej (EQ)?', en: 'What artifact hampers multi-minute exposures on alt-az mounts?' },
        options: [{ sk: 'Rotácia zorného poľa okolo stredu obrazu', en: 'Field rotation across the frame' }, { sk: 'Zmiznutie farby', en: 'Color loss' }, { sk: 'Zväčšenie objektívu', en: 'Lens growth' }, { sk: 'Vznik zatmenia', en: 'Eclipse' }],
        correctIndex: 0,
        explanation: { sk: 'Rovníková montáž otáča tubus presne s nebeskou sférou okolo osi RA.', en: 'Equatorial RA tracking mirrors Earth’s axis without rotating the field.' },
      },
      {
        question: { sk: 'Ku ktorému bodu oblohy smerujeme polárnu os EQ montáže na severnej pologuli?', en: 'Where do northern observers align an equatorial mount’s polar axis?' },
        options: [{ sk: 'K severnému svetovému pólu (blízko Polárky)', en: 'North Celestial Pole (near Polaris)' }, { sk: 'Presne do zenitu', en: 'Zenith' }, { sk: 'K planéte Mars', en: 'Mars' }, { sk: 'K rovníku', en: 'Horizon' }],
        correctIndex: 0,
        explanation: { sk: 'Polárka je vzdialená necelý 0.7° od skutočného severného nebeského pólu.', en: 'Polaris lies within ~0.7° of the true North Celestial Pole.' },
      },
      {
        question: { sk: 'Čo rieši systém autoguidingu (pointácie) pri teleskopoch?', en: 'What does autoguiding correct during long exposures?' },
        options: [{ sk: 'Drobné periodické chyby šnekového prevodu montáže a polárneho driftu', en: 'Periodic gear error and polar drift' }, { sk: 'Oblačnosť na oblohe', en: 'Clouds' }, { sk: 'Kalený obraz vo dne', en: 'Daylight' }, { sk: 'Teplotu zrkadla v továrni', en: 'Factory heat' }],
        correctIndex: 0,
        explanation: { sk: 'Software každú sekundu odmeria posun pointačnej hviezdy a jemne koriguje motory.', en: 'Sub-pixel guide pulses keep stars pinpoint over multi-minute frames.' },
      },
    ],
  },
  {
    id: 73,
    courseId: 8,
    fieldId: 'astrofotografia',
    title: { sk: 'Šum, signál a čarovná moc stackovania (SNR ∝ √N)', en: 'Signal-to-Noise & Stacking Magic (SNR ∝ √N)' },
    intro: { sk: 'Prečo skladanie desiatok kratších snímok odhalí hmloviny neviditeľné na jednom zábere.', en: 'Why stacking N aligned subframes multiplies faint nebulosity clarity.' },
    objectives: [
      { sk: 'Poznať pomer signálu k šumu (SNR) rastúci s √N.', en: 'Explain SNR scaling with √N.' },
      { sk: 'Pochopiť prečo sa signál objektu sčíta, kým náhodný šum sa spriemeruje.', en: 'Understand signal reinforcement vs random noise cancellation.' },
    ],
    content: {
      sk: 'Jedna snímka nočnej oblohy býva zašumená tepelným a fotónovým šumom. Ak však vyfotografujete a počítačovo zarovnáte (stackujete) desiatky rovnakých expozícií (Light frames), skutočné svetlo hmloviny je na tom istom mieste vždy, no náhodný šum kolíše.\n\nPri 100 snímkach stúpne pomer signálu k šumu (SNR) až 10-násobne (√100 = 10).',
      en: 'Aligning and averaging N subframes reinforces consistent object light while random noise partially cancels out, boosting signal-to-noise by √N (100 frames → 10x cleaner SNR).',
    },
    terms: [
      { term: { sk: 'Stackovanie (Skladanie snímok)', en: 'Image Stacking' }, definition: { sk: 'Softvérové zarovnanie a štatistické spriemerovanie viacerých expozícií na zosilnenie slabého signálu a potlačenie šumu.', en: 'Aligning and integrating multiple frames to elevate SNR.' } },
    ],
    facts: [
      { sk: 'Medzi populárne bezplatné programy na stackovanie patria DeepSkyStacker a Siril.', en: 'Siril and DeepSkyStacker are widely used free calibration and stacking tools.' },
      { sk: 'Celkový integračný čas (napr. 60 × 30 s = 30 minút) určuje dosiahnutú hĺbku detailov.', en: 'Total integration time governs faint nebula visibility.' },
    ],
    practicalTask: { sk: 'Pozrite si Astrofotografiu & analýzu snímok v sekcii Pozorovanie.', en: 'Check the Astro Photo Analyzer in the Observing section.' },
    practicalTaskTarget: { page: 'pozorovanie-astrofotografia', observingSection: 'galeria-astro', label: { sk: 'Astrofoto & Analýza', en: 'Photo Analysis' } },
    summary: { sk: 'Skladanie viacerých snímok porazí obmedzenia senzora aj mestského šumu lepšie než drahší fotoaparát.', en: 'Integration across stacked frames outweighs camera body upgrades.' },
    quiz: [
      {
        question: { sk: 'O koľko vzrastie pomer signálu k šumu (SNR) po zložení 25 rovnakých snímok oproti jednej snímke?', en: 'By how much does SNR improve after stacking 25 identical frames?' },
        options: [{ sk: '5-násobne (√25)', en: '5x (√25)' }, { sk: '25-násobne', en: '25x' }, { sk: '625-násobne', en: '625x' }, { sk: 'Nezmení sa', en: 'No change' }],
        correctIndex: 0,
        explanation: { sk: 'Zlepšenie SNR rastie s druhou odmocninou počtu snímok N.', en: 'Ideal SNR scales proportionally to √N.' },
      },
      {
        question: { sk: 'Prečo stackovanie dokáže potlačiť náhodný šum pozadia bez straty detailov hmloviny?', en: 'Why does stacking suppress random noise while preserving nebula structure?' },
        options: [{ sk: 'Signál hmloviny je stály a rovnaký v každej snímke, kým šum náhodne skáče nahor a nadol', en: 'Nebula photons stay fixed in position while random noise fluctuates above and below zero' }, { sk: 'Program namaľuje hmlovinu z internetu', en: 'Downloads from internet' }, { sk: 'Zmaže všetky pixely', en: 'Deletes pixels' }, { sk: 'Spomalí čas', en: 'Slows time' }],
        correctIndex: 0,
        explanation: { sk: 'Priemerovanie zachová stáli signál a zmenší náhodnú odchýlku.', en: 'Averaging isolates coherent signal from uncorrelated pixel noise.' },
      },
      {
        question: { sk: 'Ako nazývame surové fotografie samotného astronomického objektu pred kalibráciou?', en: 'What are raw object exposures called in astrophotography?' },
        options: [{ sk: 'Light frames (Svetelné snímky)', en: 'Light frames' }, { sk: 'Dark frames', en: 'Dark frames' }, { sk: 'Flat frames', en: 'Flat frames' }, { sk: 'Blur frames', en: 'Blur frames' }],
        correctIndex: 0,
        explanation: { sk: 'Light frames zachytávajú oblohu, zatiaľ čo Darks/Flats/Bias slúžia na odstránenie vád.', en: 'Light frames hold target sky data; calibration frames fix sensor flaws.' },
      },
    ],
  },
  {
    id: 74,
    courseId: 8,
    fieldId: 'astrofotografia',
    title: { sk: 'Kalibračné snímky: Dark, Flat a Bias', en: 'Calibration Frames: Darks, Flats & Bias' },
    intro: { sk: 'Ako odstrániť horúce pixely, vinetáciu objektívu a smietky prachu na senzore.', en: 'Eliminating thermal noise, optical vignetting, and dust motes scientifically.' },
    objectives: [
      { sk: 'Poznať účel snímok Dark, Flat a Bias (Dark Flat).', en: 'State the roles of Darks, Flats, and Bias frames.' },
      { sk: 'Vedieť kedy a ako každú kalibračnú sériu nafotiť.', en: 'Shoot calibration frames accurately.' },
    ],
    content: {
      sk: 'Aby sme z Light snímok dostali čisté vedecké aj estetické dáta, aplikujeme tri korekcie:\n• Bias (najkratší čas s krytkou) meria čítací signál elektroniky.\n• Dark (rovnaký čas a teplota s krytkou) odčíta tepelný signál a horúce pixely.\n• Flat (rovnomerné biele pole v rovnakom zaostrení) vyrovná tmavé rohy (vinetáciu) a krúžky prachu.',
      en: 'Calibration removes sensor artifacts: Bias captures read offset; Dark (matching duration & temperature) subtracts hot pixels; Flat (uniform twilight/panel at fixed focus) fixes vignetting and dust.',
    },
    terms: [
      { term: { sk: 'Flat frame (Ploché pole)', en: 'Flat Frame' }, definition: { sk: 'Kalibračná snímka rovnomerne osvetlenej plochy na korekciu vinetácie a prachových zrniek optiky.', en: 'Uniform illumination image correcting vignetting and optical dust shadows.' } },
    ],
    facts: [
      { sk: 'Pri snímaní Flat snímok nesmiete meniť zaostrenie ani pootočiť kamerou v okulárovom výťahu.', en: 'Flats must be taken at the exact focus and camera rotation used for Light frames.' },
      { sk: 'Rovnaké kalibračné kroky používajú aj profesionálne observatóriá pred meraním jasnosti hviezd.', en: 'Professional observatories apply Bias, Dark, and Flat corrections before all photometry.' },
    ],
    practicalTask: { sk: 'Vytvorte si kontrolný zoznam kalibračných snímok v sekcii Poznámky/Projekty.', en: 'Save a calibration workflow checklist in Projects.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'projects', label: { sk: 'Uložiť postup', en: 'Save Workflow' } },
    summary: { sk: 'Kalibrácia čistí dáta od optických a elektronických chýb ešte pred spracovaním.', en: 'Proper calibration produces clean, photometry-ready master frames.' },
    quiz: [
      {
        question: { sk: 'Ktorá kalibračná snímka slúži na odstránenie tmavých rohov (vinetácie) a tieňov prachu na optike?', en: 'Which calibration frame removes lens vignetting and dust donuts?' },
        options: [{ sk: 'Dark frame', en: 'Dark frame' }, { sk: 'Flat frame', en: 'Flat frame' }, { sk: 'Bias frame', en: 'Bias frame' }, { sk: 'RAW frame', en: 'RAW frame' }],
        correctIndex: 1,
        explanation: { sk: 'Delenie Master Flatom vyrovná nerovnomerné osvetlenie poľa.', en: 'Dividing by a normalized master Flat flattens optical illumination.' },
      },
      {
        question: { sk: 'Akú podmienku treba bezpodmienečne dodržať pri snímaní Dark frames?', en: 'What settings must Dark frames match relative to Light frames?' },
        options: [{ sk: 'Rovnaký expozičný čas, citlivosť (ISO/Gain), teplotu senzora a nasadenú krytku', en: 'Same exposure time, ISO/Gain, sensor temperature, with lens cap on' }, { sk: 'Mieriť na M42 bez krytky', en: 'Point at M42' }, { sk: 'Použiť 1/4000 s čas', en: 'Use 1/4000s' }, { sk: 'Zažiariť baterkou do tubusu', en: 'Shine flashlight' }],
        correctIndex: 0,
        explanation: { sk: 'Tepelný prúd senzora rastie s dĺžkou expozície a teplotou čipu.', en: 'Dark current and hot pixels depend critically on exposure time and temperature.' },
      },
      {
        question: { sk: 'Čo zachytáva Bias frame nasnímaný s najkratšou možnou uzávierkou (napr. 1/4000 s) v tme?', en: 'What does a zero-exposure Bias frame measure?' },
        options: [{ sk: 'Elektronický čítací šum a základnú hladinu senzora', en: 'Electronic readout offset and pattern noise' }, { sk: 'Rotáciu Mliečnej cesty', en: 'Galactic spin' }, { sk: 'Teplotu Slnka', en: 'Solar temp' }, { sk: 'Prstence Saturna', en: 'Saturn rings' }],
        correctIndex: 0,
        explanation: { sk: 'Krátka uzávierka vylúči svetlo aj tepelný prúd, ostáva iba elektronika vyčítania.', en: 'Minimum exposure isolates read electronics without light or dark current.' },
      },
    ],
  },
  {
    id: 75,
    courseId: 8,
    fieldId: 'astrofotografia',
    title: { sk: 'Lineárny obraz, histogram a nelineárny strečing', en: 'Linear Data, Histograms & Non-Linear Stretching' },
    intro: { sk: 'Prečo surová zložená snímka vyzerá takmer čierna a ako ju prebudiť k životu bez prepálenia jadier.', en: 'Why raw stacks appear nearly pitch-black and how curves reveal hidden nebulae.' },
    objectives: [
      { sk: 'Rozumieť lineárnym dátam a rozdeleniu pixelov na histograme.', en: 'Read an astrophotography shadow histogram.' },
      { sk: 'Poznať základné kroky: odstránenie gradientu → kalibrácia farieb → strečing.', en: 'Follow background extraction, color calibration, and stretching.' },
    ],
    content: {
      sk: 'Po zložení (stackovaní) leží 99 % detailov hmlovín celkom vľavo pri čiernom okraji histogramu — snímka je „lineárna“ a ľudskému oku pôsobí takmer prázdno.\n\nV lineárnej fáze najprv odstránime gradient svetelného smogu a vyvážime farby hviezd, až potom nelineárne natiahneme stredné tóny (histogram stretch).',
      en: 'A freshly stacked master image is linear—nearly black to the eye. Subtract skyglow gradients and calibrate star colors while linear, then stretch faint midtones gently.',
    },
    terms: [
      { term: { sk: 'Strečing histogramu', en: 'Histogram Stretching' }, definition: { sk: 'Nelineárne zosilnenie slabých tieňov a stredných tónov pri ochrane jasných jadier hviezd pred prepalom.', en: 'Non-linear tonal mapping elevating faint dust without clipping star cores.' } },
    ],
    facts: [
      { sk: 'Pozadie oblohy v spracovanej astrofotografii nemá byť čiste čierne (0,0,0), ale tmavosivé (~20/255), aby nezmizli slabé prachové vlákna.', en: 'Never clip sky background to pure black; dark charcoal preserves faint dust wisps.' },
      { sk: 'Odstránenie hviezd (napr. StarNet++) uľahčuje nezávislé doostrenie hmloviny bez halo efektu.', en: 'Star-separation workflows let nebulae stretch cleanly without bloating bright stars.' },
    ],
    practicalTask: { sk: 'Skontrolujte kvalitu snímok v Astro Photo Analyzeri v sekcii Pozorovanie.', en: 'Inspect an astro image histogram in Photo Analysis.' },
    practicalTaskTarget: { page: 'pozorovanie-astrofotografia', observingSection: 'galeria-astro', label: { sk: 'Analyzátor snímok', en: 'Photo Analyzer' } },
    summary: { sk: 'Správne poradie spracovania zachová prirodzenú farbu hviezd a jemné vlákna hmlovín.', en: 'Disciplined linear cleanup before stretching retains rich star color and dust detail.' },
    quiz: [
      {
        question: { sk: 'Prečo vyzerá surová výsledná snímka ihneď po stackovaní takmer úplne čierna iba s niekoľkými bodmi hviezd?', en: 'Why is a freshly stacked linear master image almost pitch-black?' },
        options: [{ sk: 'Dáta sú lineárne a jemný signál hmlovín leží úplne na ľavom okraji histogramu', en: 'Linear sensor counts compress faint nebulae at the far left of the histogram' }, { sk: 'Senzor sa pokazil', en: 'Broken sensor' }, { sk: 'Program vymazal hmlovinu', en: 'Deleted signal' }, { sk: 'Bola noc', en: 'Nighttime' }],
        correctIndex: 0,
        explanation: { sk: 'Naše oči vnímajú jas logaritmicky; až strečing prevedie lineárne dáta do viditeľnej podoby.', en: 'Non-linear stretching maps subtle linear counts into human contrast.' },
      },
      {
        question: { sk: 'Prečo by sme nemali orezať pozadie oblohy úplne na čistú čiernu hodnotu 0?', en: 'Why avoid clipping the sky background down to pure black zero?' },
        options: [{ sk: 'Odstránili by sme najjemnejšie okraje hmlovín a prachových ramien a obraz by pôsobil umelo', en: 'Clipping erases faint outer nebulosity and dusty structures' }, { sk: 'Súbor by bol príliš veľký', en: 'Huge file' }, { sk: 'Zmizli by všetky hviezdy', en: 'Stars disappear' }, { sk: 'Zvýšil by sa šum', en: 'Raises noise' }],
        correctIndex: 0,
        explanation: { sk: 'Tmavosivé pozadie zachováva hladké prechody bez straty dát.', en: 'Leaving dark-gray headroom protects faint outer structure.' },
      },
      {
        question: { sk: 'Ktorý krok patrí medzi prvé úpravy ešte pred natiahnutím kriviek (strečingom)?', en: 'Which step belongs in the linear phase before stretching?' },
        options: [{ sk: 'Odstránenie gradientu svetelného znečistenia a kalibrácia farieb', en: 'Background skyglow gradient removal and color calibration' }, { sk: 'Pridanie nápisu a rámčeka', en: 'Watermarks' }, { sk: 'Orezanie rozlíšenia na 100 px', en: 'Downsampling' }, { sk: 'Zmena formátu na GIF', en: 'GIF export' }],
        correctIndex: 0,
        explanation: { sk: 'Matematické odčítanie gradientu funguje presne len na neskreslených lineárnych hodnotách.', en: 'Linear gradient modeling removes additive skyglow accurately before curves.' },
      },
    ],
  },
  {
    id: 76,
    courseId: 8,
    fieldId: 'astrofotografia',
    title: { sk: 'Planetárne „Lucky Imaging“ a snímanie Mesiaca', en: 'Planetary Lucky Imaging & Lunar Video Stacking' },
    intro: { sk: 'Ako stovky krátkych snímok za minútu prekonajú chvenie atmosféry (seeing).', en: 'Freezing atmospheric turbulence via high-frame-rate video capture and sharpest-frame selection.' },
    objectives: [
      { sk: 'Vysvetliť princíp Lucky Imaging pri jasných planétach.', en: 'Explain lucky imaging selection during calm seeing moments.' },
      { sk: 'Poznať postup: video (SER/AVI) → AutoStakkert → doostrenie Waveletmi.', en: 'Outline capture, stacking best 10–25%, and wavelet sharpening.' },
    ],
    content: {
      sk: 'Na rozdiel od hmlovín sú Jupiter, Saturn a Mesiac extrémne jasné — hlavným nepriateľom nie je šum, ale rozmazanie nepokojným vzduchom (seeing).\n\nPri Lucky Imaging nahráme vysokorýchlostné nekomprimované video s tisíckami políčok (napr. 10 ms expozície). Softvér vyberie len najostrejších 10–25 % záberov v okamihoch pokojného vzduchu, zloží ich a jemne doostrí.',
      en: 'Bright planets battle atmospheric turbulence rather than faintness. Shooting high-FPS uncompressed video freezes seeing pockets; stacking the sharpest 10–25% of frames reveals crisp cloud belts and Cassini divisions.',
    },
    terms: [
      { term: { sk: 'Lucky Imaging', en: 'Lucky Imaging' }, definition: { sk: 'Technika záznamu veľkého počtu milisekundových expozícií a výberu iba momentov najpokojnejšieho seeingu.', en: 'Capturing rapid frames and keeping only lucky moments of steady air.' } },
    ],
    facts: [
      { sk: 'Na Jupiteri by video nemalo presiahnuť ~2–3 minúty, pretože planéta sa otočí za menej než 10 hodín a detaily by sa rozmazali rotáciou.', en: 'Keep Jupiter videos under ~2–3 minutes or its rapid 9.9 h rotation smears cloud details.' },
      { sk: 'Predlžovací Barlow 2× alebo 3× pri Bresser 130/650 prispôsobí vzorkovanie planét pixelom kamery.', en: 'A 2x–3x Barlow matches planetary angular size nicely to CMOS pixels.' },
    ],
    practicalTask: { sk: 'Prepočítajte si ohniskovú vzdialenosť s Barlow 2×/3× v Laboratóriu Orion.', en: 'Test Barlow magnification in Orion Astronomy Lab.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Barlow & Optika', en: 'Barlow Optics' } },
    summary: { sk: 'Lucky Imaging dokáže z amatérskeho 130 mm ďalekohľadu vytiahnuť detaily oblačných pásov Jupitera.', en: 'High-FPS planetary stacking breaks through seeing limits on amateur scopes.' },
    quiz: [
      {
        question: { sk: 'Prečo pri fotografovaní Jupitera a Saturnu nahrávame krátke video tisícok snímok namiesto jednej 10-sekundovej fotky?', en: 'Why record thousands of rapid frames on planets instead of one long exposure?' },
        options: [{ sk: 'Aby sme zmrazili chvenie atmosféry a vybrali len okamihy najčistejšieho seeingu', en: 'To freeze atmospheric seeing and keep only the sharpest frames' }, { sk: 'Aby sa Jupiter zväčšil', en: 'Magnifies Jupiter' }, { sk: 'Planéty sú príliš tmavé', en: 'Planets are too dim' }, { sk: 'Fotoaparát nevie fotiť fotky', en: 'Camera limit' }],
        correctIndex: 0,
        explanation: { sk: 'Krátke milisekundové snímky zachytia prchavé zlomky sekundy úplne pokojného vzduchu.', en: 'Millisecond frames freeze turbulent air distortion.' },
      },
      {
        question: { sk: 'Prečo nesmieme pri Jupiteri natáčať jedno nepretržité video dlhšie ako zhruba 3 minúty?', en: 'Why limit single Jupiter capture videos to ~2–3 minutes?' },
        options: [{ sk: 'Jupiter sa otáča tak rýchlo (~9.9 h), že by sa oblačné pásy rozmazali vlastnou rotáciou', en: 'Jupiter spins in ~9.9 h, causing rotational blurring over longer videos' }, { sk: 'Vyhorí monitor', en: 'Screen burn' }, { sk: 'Planéta zapadne za 3 minúty', en: 'Sets in 3 minutes' }, { sk: 'Zmizne jej atmosféra', en: 'Air vanishes' }],
        correctIndex: 0,
        explanation: { sk: 'Dlhé zábery možno kombinovať iba pomocou softvéru WinJUPOS na derotáciu.', en: 'Longer runs require derotation tools like WinJUPOS.' },
      },
      {
        question: { sk: 'Aký nástroj optiky sa bežne používa medzi tubus a planetárnu kameru na zväčšenie kotúča planéty?', en: 'Which optical accessory boosts planetary focal length for CMOS cameras?' },
        options: [{ sk: 'Barlowova šošovka (2× alebo 3×)', en: '2x or 3x Barlow lens' }, { sk: 'Fólia AstroSolar', en: 'AstroSolar foil' }, { sk: 'Slnečný projektor', en: 'Solar projector' }, { sk: 'Červená čelovka', en: 'Red headlamp' }],
        correctIndex: 0,
        explanation: { sk: 'Predlžuje efektívne ohnisko (napr. 650 mm → 1 950 mm pri 3× Barlow).', en: 'Multiplies effective focal length for fine planetary sampling.' },
      },
    ],
  },
  {
    id: 77,
    courseId: 8,
    fieldId: 'astrofotografia',
    title: { sk: 'Úzkopásmové filtre a svetelné znečistenie', en: 'Narrowband Filters & Light Pollution Mitigation' },
    intro: { sk: 'Ako snímať hmloviny aj z mesta či pod mesačným svitom pomocou Hα, [O III] a dual-band filtrov.', en: 'Shooting crisp emission nebulae through urban skyglow using narrowband passes.' },
    objectives: [
      { sk: 'Porovnať širokopásmové RGB spektrum s čiarami Hα (656 nm) a [O III] (501 nm).', en: 'Compare broadband RGB against Hα (656 nm) and [O III] (501 nm).' },
      { sk: 'Poznať účel dual-narrowband filtrov pre farebné CMOS kamery.', en: 'Explain dual-band filters for color CMOS sensors.' },
    ],
    content: {
      sk: 'Pouličné LED lampy zaplavujú nočnú oblohu širokým spojitým svetlom, ktoré dusí slabé objekty. Emisné hmloviny však vyžarujú 90 % energie iba na niekoľkých extrémne úzkych vlnových dĺžkach (Hα 656.3 nm, [O III] 500.7 nm, [S II] 672.4 nm).\n\nÚzkopásmové filtre prepúšťajú len týchto pár nanometrov spektra a zablokujú mestský smog.',
      en: 'LED city lights span wide spectra, while emission nebulae radiate sharply at Hα (656 nm) and [O III] (501 nm). Narrowband filters isolate those exact lines, rejecting urban glare.',
    },
    terms: [
      { term: { sk: 'H-alfa (Hα) čiara', en: 'H-alpha (Hα) Line' }, definition: { sk: 'Tmavočervená emisná vlnová dĺžka 656.28 nm vyžarovaná ionizovaným vodíkom v hmlovinách.', en: 'Deep-red 656.28 nm emission line from glowing hydrogen gas.' } },
    ],
    facts: [
      { sk: 'Úzkopásmové filtre NEPOMÁHAJÚ na galaxie a hviezdokopy — tie svietia spojitým svetlom všetkých farieb.', en: 'Narrowband filters dim galaxies and reflection nebulae, which emit broadband starlight.' },
      { sk: 'Slávna Hubbleova paleta (SHO) mapuje S II na červenú, Hα na zelenú a O III na modrú.', en: 'The Hubble SHO palette maps Sulfur-Hydrogen-Oxygen to Red-Green-Blue.' },
    ],
    practicalTask: { sk: 'Pozrite si mapu svetelného znečistenia v sekcii Pozorovanie.', en: 'Inspect Light Pollution & Bortle zones in Observing.' },
    practicalTaskTarget: { page: 'pozorovanie-astrofotografia', observingSection: 'svetelne-znecistenie', label: { sk: 'Svetelné znečistenie', en: 'Light Pollution Map' } },
    summary: { sk: 'Správny filter vždy závisí od fyzikálneho spektra objektu: čiary pre hmloviny, tma bez filtrov pre galaxie.', en: 'Match filters to source physics: narrowband for emission gas, dark skies for galaxies.' },
    quiz: [
      {
        question: { sk: 'Na aký typ objektov sú určené úzkopásmové filtre (Hα / [O III] / dual-band)?', en: 'Which deep-sky objects benefit most from narrowband Hα/[O III] filters?' },
        options: [{ sk: 'Emisné a planetárne hmloviny vyžarujúce konkrétne plynové čiary', en: 'Emission and planetary nebulae radiating discrete gas lines' }, { sk: 'Širokopásmové špirálové galaxie ako M31', en: 'Broadband spiral galaxies' }, { sk: 'Reflexné prachové hmloviny', en: 'Reflection dust' }, { sk: 'Biele trpaslíky v knihe', en: 'Textbooks' }],
        correctIndex: 0,
        explanation: { sk: 'Galaxie svietia miliardami hviezd cez celé spektrum, takže úzky filter by odfiltroval väčšinu ich svetla.', en: 'Galaxies emit full-spectrum starlight; narrowband blocks most of it.' },
      },
      {
        question: { sk: 'Akú vlnovú dĺžku má červená emisná čiara vodíka H-alfa?', en: 'What is the wavelength of the hydrogen-alpha (Hα) emission line?' },
        options: [{ sk: '656.3 nm (červená)', en: '656.3 nm (red)' }, { sk: '400 nm (fialová)', en: '400 nm' }, { sk: '21 cm (rádiová)', en: '21 cm' }, { sk: '1 nm (röntgen)', en: '1 nm' }],
        correctIndex: 0,
        explanation: { sk: 'Prechod elektrónu z hladiny n=3 na n=2 vo vodíku uvoľňuje fotón 656.28 nm.', en: 'Balmer transition n=3→2 produces 656.28 nm red photons.' },
      },
      {
        question: { sk: 'Čo zostáva stále najlepším „filtrom“ na slabé galaxie a prachové hmloviny?', en: 'What remains the single best "filter" for galaxies and dark nebulae?' },
        options: [{ sk: 'Cesta pod skutočne tmavú oblohu (nižšia Bortle trieda mimo miest)', en: 'Traveling to genuine dark skies away from city glow' }, { sk: 'Použitie 5× digitálneho zoomu', en: 'Digital zoom' }, { sk: 'Fotením cez poludnie', en: 'Noon imaging' }, { sk: 'Silný blesk fotoaparátu', en: 'Camera flash' }],
        correctIndex: 0,
        explanation: { sk: 'Tmavá vidiecka obloha (napr. Bortle 4 v okolí Arnutoviec alebo parky tmavej oblohy) je nenahraditeľná.', en: 'Nothing replaces genuinely dark rural skies for broadband targets.' },
      },
    ],
  },
  {
    id: 78,
    courseId: 8,
    fieldId: 'astrofotografia',
    title: { sk: 'Plate Solving a presná astrometria snímok', en: 'Plate Solving & Precision Astrometry' },
    intro: { sk: 'Ako softvér za sekundu zistí presné súradnice stredu snímky podľa trojuholníkov hviezd.', en: 'Automated pattern-matching solving sky coordinates RA/Dec on any astrophoto.' },
    objectives: [
      { sk: 'Vysvetliť ako astrometrické riešenie (plate solving) identifikuje pole hviezd.', en: 'Explain geometric triangle pattern matching on starfields.' },
      { sk: 'Poznať prínos pri orientácii ďalekohľadu (GoTo) a označovaní objektov.', en: 'Apply plate solving to GoTo framing and catalog annotation.' },
    ],
    content: {
      sk: 'Moderné observatóriá už nehľadajú slabé galaxie naslepo. Po urobení 2-sekundovej skúšobnej snímky porovná počítač geometrické trojuholníky hviezd s katalógom Gaia a za zlomok sekundy určí presnú polohu (RA, Dec), uhol otočenia kamery aj mierku pixelu.\n\nTento proces sa nazýva Plate Solving.',
      en: 'Plate solving compares geometric star patterns on a test shot against Gaia catalogs to determine exact sky coordinates (RA/Dec), rotation, and image scale in seconds.',
    },
    terms: [
      { term: { sk: 'Plate Solving', en: 'Plate Solving' }, definition: { sk: 'Automatická astrometrická identifikácia súradníc hviezdneho poľa porovnaním vzorov s katalógom.', en: 'Automated coordinate matching between image stars and reference catalogs.' } },
    ],
    facts: [
      { sk: 'Názov pochádza z éry sklenených fotografických platní, kde sa polohy merali ručne mikrometrom.', en: 'Named after historic glass photographic astrometric plates.' },
      { sk: 'Verejná služba Astrometry.net dokáže vyriešiť súradnice takmer akejkoľvek fotografie oblohy bez znalosti ohniska.', en: 'Astrometry.net solves arbitrary night-sky photos blindly.' },
    ],
    practicalTask: { sk: 'Otvorte náš Astro Photo Analyzer v sekcii Pozorovanie a otestujte snímku.', en: 'Analyze a night-sky photo in the Observing Photo Analyzer.' },
    practicalTaskTarget: { page: 'pozorovanie-astrofotografia', observingSection: 'galeria-astro', label: { sk: 'Otvoriť analyzátor', en: 'Open Photo Analyzer' } },
    summary: { sk: 'Plate Solving premenil hľadanie neviditeľných cieľov na presnú navigáciu pod hviezdami.', en: 'Plate solving gives both amateur and professional scopes pinpoint framing.' },
    quiz: [
      {
        question: { sk: 'Čo robí algoritmus Plate Solving s fotografiou nočnej oblohy?', en: 'What does plate solving determine from a starfield photo?' },
        options: [{ sk: 'Podľa vzorov hviezd presne určí súradnice RA/Dec, orientáciu a mierku snímky', en: 'Matches star geometry to catalogs to solve RA/Dec, rotation, and scale' }, { sk: 'Zmení počasie', en: 'Changes weather' }, { sk: 'Vyčistí objektív od prachu', en: 'Cleans dust' }, { sk: 'Prepočíta vek Zeme', en: 'Dates Earth' }],
        correctIndex: 0,
        explanation: { sk: 'Pomery vzdialeností v trojuholníkoch hviezd jednoznačne identifikujú konkrétnu oblasť oblohy.', en: 'Scale-invariant star polygon ratios identify any region of sky.' },
      },
      {
        question: { sk: 'Prečo pomáha Plate Solving pri návrate na tú istú hmlovinu počas viacerých nocí?', en: 'How does plate solving help multi-night imaging projects?' },
        options: [{ sk: 'Zabezpečí namierenie ďalekohľadu na rovnaký bod s presnosťou na niekoľko oblúkových sekúnd', en: 'Re-centers the exact framing within arcseconds across separate nights' }, { sk: 'Zvýši zväčšenie 100×', en: '100x zoom' }, { sk: 'Zastaví pohyb Mesiaca', en: 'Stops Moon' }, { sk: 'Uloží snímky na Mars', en: 'Saves to Mars' }],
        correctIndex: 0,
        explanation: { sk: 'Dáta z viacerých nocí potom na seba hladko pasujú s minimálnym orezom okrajov.', en: 'Multi-night frames align cleanly without heavy edge cropping.' },
      },
      {
        question: { sk: 'Odkiaľ pochádza historický názov „Plate Solving“?', en: 'Where does the term "plate" in plate solving originate?' },
        options: [{ sk: 'Z historických sklenených fotografických platní používaných v observatóriách', en: 'From early observatory glass photographic plates' }, { sk: 'Z tanierov na obed', en: 'Dinner plates' }, { sk: 'Zo slnečných filtrov', en: 'Solar filters' }, { sk: 'Z plochých monitorov', en: 'Flat monitors' }],
        correctIndex: 0,
        explanation: { sk: 'Pred čipmi CCD astronómovia exponovali emulzie na krehkých sklenených doskách.', en: 'Astronomers once captured astrometric surveys on glass emulsion plates.' },
      },
    ],
  },
  {
    id: 79,
    courseId: 8,
    fieldId: 'radiova-astronomia',
    title: { sk: 'Viacpásmová a rádiová astronómia (od 21 cm po gama)', en: 'Multi-Wavelength & Radio Astronomy' },
    intro: { sk: 'Viditeľné svetlo je iba úzky štrbinový pohľad — čo odhaľujú rádioteleskopy ALMA či röntgenová Chandra.', en: 'Seeing cold hydrogen at 21 cm, dust-shrouded cores in IR, and violent accretion in X-rays.' },
    objectives: [
      { sk: 'Poznať atmosféru ako filter: ktoré vlnové dĺžky prechádzajú na zem a ktoré musia do kozmu.', en: 'Identify Earth’s optical and radio atmospheric windows.' },
      { sk: 'Vysvetliť princíp interferometrie veľkej základne (VLBI / EHT).', en: 'Understand interferometric resolution θ ≈ λ / B.' },
    ],
    content: {
      sk: 'Naša atmosféra prepúšťa len dve široké okná: viditeľné svetlo a rádiové vlny. Infračervené, ultrafialové a röntgenové žiarenie vyžadujú vysoko položené alebo vesmírne teleskopy.\n\nSpájaním signálov vzdialených rádioteleskopov (interferometria) dosiahneme rozlíšenie virtuálnej antény veľkosti celej Zeme (EHT).',
      en: 'Earth’s atmosphere admits mainly optical and radio waves, sending IR, UV, and X-ray scopes to space. Radio interferometry links dishes globally for Earth-sized resolution.',
    },
    terms: [
      { term: { sk: 'Interferometria (VLBI)', en: 'Interferometry (VLBI)' }, definition: { sk: 'Synchronizované spájanie viacerých vzdialených antén na dosiahnutie rozlíšenia daného ich vzájomnou vzdialenosťou B.', en: 'Combining signals from spaced antennas to achieve baseline-scale angular resolution.' } },
    ],
    facts: [
      { sk: 'Neutrálny vodík medzi hviezdami vyžaruje slávnu rádiovú čiaru s vlnovou dĺžkou 21.1 cm.', en: 'Neutral atomic hydrogen emits the landmark 21.1 cm radio line.' },
      { sk: 'Rádioteleskopy dokážu mapovať chladný plyn aj cez husté prachové pásy stredu galaxie.', en: 'Radio waves penetrate interstellar dust effortlessly.' },
    ],
    practicalTask: { sk: 'Prečítajte si odbor Viacpásmová & rádiová astronómia.', en: 'Explore the Multi-Wavelength Astronomy field in Study Fields.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'fields', label: { sk: 'Rádiová astronómia', en: 'Radio Field' } },
    summary: { sk: 'Spojením všetkých pásem elektromagnetického spektra získavame úplný fyzikálny obraz kozmu.', en: 'Multi-wavelength views uncover cold gas, stars, and million-degree plasma together.' },
    quiz: [
      {
        question: { sk: 'Ktoré dve hlavné elektromagnetické „okná“ prechádzajú zo vesmíru priamo cez zemskú atmosféru na povrch?', en: 'Which two main wavelength windows reach Earth’s surface through the atmosphere?' },
        options: [{ sk: 'Viditeľné svetlo a časť rádiových vĺn', en: 'Visible optical light and radio waves' }, { sk: 'Gama žiarenie a röntgen', en: 'Gamma and X-rays' }, { sk: 'Ďaleké ultrafialové lúče', en: 'Extreme UV' }, { sk: 'Všetko rovnako', en: 'All equally' }],
        correctIndex: 0,
        explanation: { sk: 'Atmosféra nás chráni pred nebezpečným röntgenovým, gama a UV žiarením.', en: 'Ozone and air molecules absorb destructive UV, X-ray, and gamma bands.' },
      },
      {
        question: { sk: 'Ako rádioteleskopy siete EHT dosiahli rozlíšenie na odfotenie tieňa čiernej diery M87*?', en: 'How did the Event Horizon Telescope achieve resolution sharp enough for M87*?' },
        options: [{ sk: 'Interferometrickým prepojením antén naprieč celou Zemeguľou (VLBI)', en: 'Interferometrically linking radio dishes across the Earth (VLBI)' }, { sk: 'Postavením jedného zrkadla veľkého ako Mesiac', en: 'Moon-sized mirror' }, { sk: 'Zmenšením rýchlosti svetla', en: 'Slowing light' }, { sk: 'Pozorovaním pod vodou', en: 'Underwater' }],
        correctIndex: 0,
        explanation: { sk: 'Základňa interferometra sa rovnala priemeru Zeme (~12 000 km).', en: 'Virtual aperture diameter equaled Earth’s width.' },
      },
      {
        question: { sk: 'Akú vlnovú dĺžku má základná rádiová emisná čiara neutrálneho medzihviezdneho vodíka?', en: 'What is the signature radio wavelength of neutral hydrogen gas?' },
        options: [{ sk: '21 cm (1420 MHz)', en: '21 cm (1420 MHz)' }, { sk: '1 km', en: '1 km' }, { sk: '550 nm', en: '550 nm' }, { sk: '0.01 nm', en: '0.01 nm' }],
        correctIndex: 0,
        explanation: { sk: '21 cm čiara zmapovala špirálové ramená našej Mliečnej cesty.', en: '21 cm mapping traced the Milky Way’s spiral structure.' },
      },
    ],
  },
  {
    id: 80,
    courseId: 8,
    fieldId: 'astrofotografia',
    title: { sk: 'Etika digitálneho spracovania vs vedecká vernosť', en: 'Processing Ethics & Scientific Fidelity' },
    intro: { sk: 'Kde končí legitímne zosilnenie reálnych dát a začína generovanie vymyslených detailov.', en: 'Distinguishing authentic enhancement of real photons from synthetic hallucinations.' },
    objectives: [
      { sk: 'Rozlíšiť kalibráciu a strečing od umelého pridávania neexistujúcich štruktúr.', en: 'Separate legitimate deconvolution/stretching from invented structures.' },
      { sk: 'Viesť čestnú dokumentáciu expozícií a filtrov pri zverejnení snímok.', en: 'Document optical gear, exposures, and processing transparently.' },
    ],
    content: {
      sk: 'Každá astrofotografia prechádza úpravou kontrastu, no existuje jasná etická hranica: do snímky nesmieme prikresľovať hviezdy, vkladať cudziu Mliečnu cestu nad krajinu bez priznania zloženej montáže ani nechávať AI generovať neexistujúce štruktúry v jadre galaxie.\n\nVždy poctivo uveďte použitý ďalekohľad, kameru a celkový čas expozície.',
      en: 'While contrast stretching reveals real faint photons, ethical astrophotographers never invent false structures, composite mismatched skies without disclosure, or pass off generative textures as observation.',
    },
    terms: [
      { term: { sk: 'Kompozitná montáž', en: 'Composite Image' }, definition: { sk: 'Snímka spájajúca zábery z rôznych časov, miest alebo ohnísk — musí byť vždy jasne označená.', en: 'Blended photo across different times/locations/focal lengths; requires clear disclosure.' } },
    ],
    facts: [
      { sk: 'Príliš agresívne AI doostrovanie dokáže vytvoriť falošné hviezdičky či vlákna z obyčajného šumu.', en: 'Over-aggressive AI sharpening can hallucinate fake stars out of sensor noise.' },
      { sk: 'Vedecké súťaže a publikácie vyžadujú na overenie surové kalibrované FITS/RAW dáta.', en: 'Astrophotography awards often inspect raw unstretched frames to verify authenticity.' },
    ],
    practicalTask: { sk: 'Navštívte Galériu a komunitné pozorovania pre inšpiráciu s uvedenými metadátami.', en: 'Visit the Observatory Gallery to inspect documented image setups.' },
    practicalTaskTarget: { page: 'galeria', label: { sk: 'Galéria observatória', en: 'Observatory Gallery' } },
    summary: { sk: 'Čestne zdokumentovaná astrofotografia uchováva krásu vesmíru aj dôveru pozorovateľov.', en: 'Honest metadata and faithful processing honor real night-sky observations.' },
    quiz: [
      {
        question: { sk: 'Ktorá úprava astrofotografie sa považuje za štandardnú a vedecky korektnú?', en: 'Which astrophotography processing step is standard and scientifically faithful?' },
        options: [{ sk: 'Kalibrácia (Dark/Flat), stackovanie reálnych dát a strečing histogramu', en: 'Calibration, integrating real subframes, and histogram stretching' }, { sk: 'Generatívne dokreslenie neexistujúcej supernovy', en: 'Painting a fake supernova' }, { sk: 'Vloženie Mliečnej cesty fotenej na juhu nad hrad na Spiši bez označenia ako kompozitu', en: 'Undisclosed mismatched sky swap' }, { sk: 'Prepísanie súradníc hviezd', en: 'Faking coordinates' }],
        correctIndex: 0,
        explanation: { sk: 'Kalibrácia a strečing len zviditeľňujú skutočne zachytené fotóny.', en: 'Calibration and stretching reveal only real captured signal.' },
      },
      {
        question: { sk: 'Čo musíte urobiť pri zdieľaní snímky, kde ste spojili popredie z večera a hmlovinu z teleskopu z inej noci?', en: 'How should a blended foreground + tracked sky photo be labeled?' },
        options: [{ sk: 'Označiť fotografiu čestne ako kompozitnú montáž s uvedením techniky', en: 'Explicitly disclose it as a composite with capture details' }, { sk: 'Tvrdiť, že vznikla na jedinú cvaknutú fotku z mobilu', en: 'Claim single handheld shot' }, { sk: 'Zamlčať ohniskovú vzdialenosť', en: 'Hide focal lengths' }, { sk: 'Vymazať všetky detaily', en: 'Delete EXIF' }],
        correctIndex: 0,
        explanation: { sk: 'Transparentnosť oddeľuje dokumentárnu astrofotografiu od výtvarných montáží.', en: 'Transparency builds credibility in astronomical imaging.' },
      },
      {
        question: { sk: 'Aké riziko prináša prehnané použitie automatických nástrojov redukcie šumu a „rekonštrukcie“?', en: 'What danger lurks in extreme AI denoising/sharpening of noisy stacks?' },
        options: [{ sk: 'Môžu zo šumu vytvoriť falošné hviezdy a vymyslené štruktúry (artefakty)', en: 'They can hallucinate artificial textures and fake stars out of noise' }, { sk: 'Zničia statív', en: 'Break tripod' }, { sk: 'Predĺžia expozíciu na 2 dni', en: 'Extend shutter' }, { sk: 'Zmenia RAW na zvuk', en: 'Convert to audio' }],
        correctIndex: 0,
        explanation: { sk: 'Úpravy vždy kontrolujte na detailnom priblížení 1:1 oproti surovému stacku.', en: 'Always compare 1:1 zoomed details against the unsharpened linear stack.' },
      },
    ],
  },
];
