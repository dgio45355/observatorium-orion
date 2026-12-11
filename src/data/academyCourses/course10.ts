import { AcademyLesson } from '../../types/academy';

export const LESSONS_COURSE_10: AcademyLesson[] = [
  {
    id: 91,
    courseId: 10,
    fieldId: 'vedecky-vyskum',
    title: { sk: 'Vedecká metóda, hypotézy a falzifikovateľnosť', en: 'Scientific Method, Hypotheses & Falsifiability' },
    intro: { sk: 'Čo odlišuje testovateľnú astronomickú teóriu od neoveriteľných tvrdení a pseudovedy.', en: 'Distinguishing falsifiable scientific hypotheses from unfalsifiable claims.' },
    objectives: [
      { sk: 'Formulovať merateľnú a vyvrátiteľnú vedeckú hypotézu.', en: 'Formulate testable and falsifiable hypotheses.' },
      { sk: 'Rozlíšiť koreláciu od príčinnej súvislosti (kauzality).', en: 'Distinguish statistical correlation from causation.' },
    ],
    content: {
      sk: 'Každý vedecký pokrok začína pozorovaním, vytvorením hypotézy a predpoveďou, ktorú možno nezávislým meraním potvrdiť alebo vyvrátiť (falzifikovateľnosť podľa Karla Poppera).\n\nAstronómovia navyše dôsledne odlišujú náhodnú zhodu dvoch grafov (koreláciu) od fyzikálneho dôkazu príčiny.',
      en: 'Science progresses by making risky, falsifiable predictions checked by independent measurements, rigorously separating correlation from physical causation.',
    },
    terms: [
      { term: { sk: 'Falzifikovateľnosť', en: 'Falsifiability' }, definition: { sk: 'Vlastnosť vedeckého tvrdenia, pri ktorom existuje možný experiment alebo meranie schopné ho vyvrátiť.', en: 'Property of a hypothesis that allows an empirical test capable of refuting it.' } },
    ],
    facts: [
      { sk: 'Keď astronómia predpovedala zatmenia či návrat Halleyho kométy s presnosťou na deň, dokázala silu fyzikálnych zákonov.', en: 'Exact eclipse and comet return predictions proved orbital mechanics.' },
      { sk: 'Slepé porovnanie (blind analysis) zabraňuje vedcovi podvedome prispôsobiť výsledok očakávaniu.', en: 'Blind data analysis prevents confirmation bias.' },
    ],
    practicalTask: { sk: 'Založte si vlastnú vedeckú hypotézu v sekcii Vedecké projekty Akadémie.', en: 'Create a structured scientific hypothesis in Research Projects.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'projects', label: { sk: 'Nový projekt', en: 'New Project' } },
    summary: { sk: 'Otvorenosť voči oprave chýb na základe nových dát je najsilnejšou vlastnosťou vedy.', en: 'Self-correction via reproducible observation is science’s greatest strength.' },
    quiz: [
      {
        question: { sk: 'Čo znamená požiadavka „falzifikovateľnosti“ vedeckej hypotézy?', en: 'What does falsifiability mean for a scientific hypothesis?' },
        options: [{ sk: 'Musí byť formulovaná tak, aby ju bolo možné experimentom alebo pozorovaním potenciálne vyvrátiť', en: 'It must permit an observation or experiment that could prove it wrong' }, { sk: 'Musí byť vždy nepravdivá', en: 'Always false' }, { sk: 'Nesmie obsahovať čísla', en: 'No numbers' }, { sk: 'Platí iba v nedeľu', en: 'Sundays only' }],
        correctIndex: 0,
        explanation: { sk: 'Tvrdenie, ktoré nemožno nijako otestovať ani vyvrátiť, nepatrí do prírodných vied.', en: 'Untestable claims lie outside empirical science.' },
      },
      {
        question: { sk: 'Ako rozlíšime skutočnú vedeckú príčinnosť od náhodnej korelácie dvoch veličín?', en: 'How do researchers separate true causation from spurious correlation?' },
        options: [{ sk: 'Overením fyzikálneho mechanizmu, opakovanými meraniami a kontrolou skrytých premenných', en: 'Verifying physical mechanisms, repeatability, and confounding factors' }, { sk: 'Čím väčší titulok v správach, tým väčšia pravda', en: 'Louder headlines' }, { sk: 'Hodením mince', en: 'Coin flip' }, { sk: 'Zmazaním nepohodlných dát', en: 'Deleting outliers' }],
        correctIndex: 0,
        explanation: { sk: 'Dve veci môžu rásť súčasne aj bez toho, aby jedna spôsobovala druhú.', en: 'Correlation alone never proves causation without physical testing.' },
      },
      {
        question: { sk: 'Prečo používajú tímy vo fyzike a astrofyzike tzv. „zaslepenú analýzu“ (blind analysis)?', en: 'Why use blind analysis when measuring subtle astronomical effects?' },
        options: [{ sk: 'Aby vedec podvedome neovplyvnil výber dát smerom k očakávanému výsledku', en: 'To prevent subconscious confirmation bias in parameter tuning' }, { sk: 'Aby sa nepoužívali oči pri ďalekohľade', en: 'Eyes closed' }, { sk: 'Pre úsporu elektriny', en: 'Save power' }, { sk: 'Bez dôvodu', en: 'No reason' }],
        correctIndex: 0,
        explanation: { sk: 'Výsledok sa odhalí až po úplnom schválení metodiky a filtrovania šumu.', en: 'Analysis pipelines are frozen before revealing the final measured value.' },
      },
    ],
  },
  {
    id: 92,
    courseId: 10,
    fieldId: 'vedecky-vyskum',
    title: { sk: 'Chyby merania, neistoty a smerodajná odchýlka (σ)', en: 'Measurement Errors, Uncertainties & Standard Deviation' },
    intro: { sk: 'Prečo každé číslo vo vede bez údaja ± neistoty nemá plnú výpovednú hodnotu.', en: 'Reporting error bars, systematic bias vs random scatter, and σ/√N.' },
    objectives: [
      { sk: 'Rozlíšiť náhodné chyby (zmenšiteľné priemerovaním) a systematické chyby (kalibrácia).', en: 'Distinguish random scatter from systematic calibration bias.' },
      { sk: 'Vypočítať chybu priemeru σ_mean = σ / √N.', en: 'Compute standard error of the mean σ / √N.' },
    ],
    content: {
      sk: 'Žiadne meranie nie je nekonečne presné. Náhodné odchýlky kolíšu okolo správnej hodnoty a potlačíme ich opakovaným meraním (chyba priemeru klesá ako σ/√N). Systematické chyby (napr. zle nakalibrované hodiny alebo posunutá stupnica) však posúvajú všetky výsledky rovnakým smerom.',
      en: 'Random scatter shrinks as 1/√N across repeated measurements, whereas systematic bias shifts every point uniformly until the instrument is calibrated.',
    },
    terms: [
      { term: { sk: 'Systematická chyba', en: 'Systematic Error' }, definition: { sk: 'Opakujúca sa jednosmerná odchýlka spôsobená chybnou kalibráciou prístroja alebo metodiky.', en: 'Consistent directional offset from faulty calibration or modeling.' } },
    ],
    facts: [
      { sk: 'V časticovej fyzike a astrofyzike sa objav vyhlasuje spravidla pri 5-sigma (šanca náhody menšia než 1 ku 3.5 miliónu).', en: 'The 5-sigma threshold keeps false discovery probability under 1 in 3.5 million.' },
      { sk: 'Uvedenie „vzdialenosť 100 ± 5 ly“ je vedecky oveľa poctivejšie než falošne presné „100.241 ly“.', en: 'Honest error bars communicate confidence far better than spurious decimal places.' },
    ],
    practicalTask: { sk: 'Pozrite si sekciu Kalkulačka neistôt alebo Digitálna knižnica.', en: 'Review uncertainty equations in the Digital Library.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'library', label: { sk: 'Vzorce neistôt', en: 'Uncertainty Formulas' } },
    summary: { sk: 'Meranie je kompletné až vtedy, keď udáme hodnotu, jednotku aj interval spoľahlivosti ±.', en: 'A measurement is incomplete without units and realistic uncertainty bounds.' },
    quiz: [
      {
        question: { sk: 'Čím sa líši systematická chyba od náhodnej chyby merania?', en: 'How does systematic bias differ from random measurement error?' },
        options: [{ sk: 'Systematická posúva všetky merania jedným smerom (napr. zlá kalibrácia) a neodstráni sa spriemerovaním', en: 'Systematic bias shifts all readings consistently and cannot be averaged away' }, { sk: 'Systematická zmizne pri druhom pokuse', en: 'Disappears' }, { sk: 'Náhodná chyba neexistuje', en: 'Random absent' }, { sk: 'Sú identické', en: 'Identical' }],
        correctIndex: 0,
        explanation: { sk: 'Tisíc meraní posunutým pravítkom stále dáva posunutý priemer.', en: 'Averaging 1,000 measurements with a miscalibrated ruler still gives a biased mean.' },
      },
      {
        question: { sk: 'Koľkokrát treba opakovať nezávislé merania, aby sa náhodná neistota priemeru zmenšila 3-násobne (σ/√N)?', en: 'How many independent measurements reduce random error of the mean by 3x?' },
        options: [{ sk: '3 merania', en: '3' }, { sk: '9 meraní (√9 = 3)', en: '9 (√9 = 3)' }, { sk: '27 meraní', en: '27' }, { sk: '100 meraní', en: '100' }],
        correctIndex: 1,
        explanation: { sk: 'Presnosť priemeru rastie s odmocninou počtu opakovaní.', en: 'Standard error scales inversely with √N.' },
      },
      {
        question: { sk: 'Čo znamená v grafe astronomických meraní vertikálna čiarka pri každom bode („error bar“)?', en: 'What do vertical error bars on plotted astronomical data indicate?' },
        options: [{ sk: 'Rozsah neistoty daného merania (± σ)', en: 'Uncertainty range (± σ) around each measured point' }, { sk: 'Prúd elektriny', en: 'Current' }, { sk: 'Ozdobu grafu', en: 'Decoration' }, { sk: 'Dráhu kométy', en: 'Comet path' }],
        correctIndex: 0,
        explanation: { sk: 'Chybové úsečky okamžite ukazujú, či odchýlka od krivky je štatisticky významná.', en: 'Error bars show whether deviations from a theoretical curve are significant.' },
      },
    ],
  },
  {
    id: 93,
    courseId: 10,
    fieldId: 'vedecky-vyskum',
    title: { sk: 'Formát FITS, hlavičky dát a práca s CSV tabuľkami', en: 'FITS Files, Metadata Headers & CSV Analysis' },
    intro: { sk: 'Štandardný vedecký formát snímok FITS a štruktúrované analýzy v tabuľkách.', en: 'How FITS headers preserve scientific metadata and how to inspect CSV catalogs.' },
    objectives: [
      { sk: 'Poznať štruktúru súboru FITS (hlavička + nekomprimované dátové pole).', en: 'Understand FITS header-data structure.' },
      { sk: 'Analyzovať CSV/JSON tabuľky jasnosti pomocou Orion AI analytika.', en: 'Inspect CSV/JSON astronomical tables.' },
    ],
    content: {
      sk: 'Na rozdiel od JPEG používajú observatóriá od roku 1981 štandard FITS (Flexible Image Transport System). Obsahuje plné 16- alebo 32-bitové číselné hodnoty pixelov spolu s textovou hlavičkou (dátum UTC, dĺžka expozície, filter, teplota senzora, súradnice RA/Dec WCS).\n\nPozorovacie tabuľky zas často zdieľame ako CSV alebo JSON.',
      en: 'Observatories rely on lossless 16/32-bit FITS files pairing raw pixel arrays with rich UTC/WCS headers, alongside CSV catalogs for photometry tables.',
    },
    terms: [
      { term: { sk: 'Formát FITS', en: 'FITS Format' }, definition: { sk: 'Medzinárodný vedecký formát astronomických dát uchovávajúci nekomprimované merania aj podrobné hlavičky.', en: 'Standard lossless astronomical image and table format with embedded metadata.' } },
    ],
    facts: [
      { sk: 'Súbory FITS archivované v NASA a ESO zo 70. rokov možno bez problémov otvoriť aj o sto rokov.', en: 'FITS guarantees permanent backward readability across decades.' },
      { sk: 'V sekcii Orion AI Učiteľ môžete priamo nahrať vlastný súbor .csv/.json na štatistickú analýzu.', en: 'Orion AI Analyst parses uploaded CSV/JSON observation tables directly.' },
    ],
    practicalTask: { sk: 'Vyskúšajte režim Analytik v sekcii Orion AI učiteľ.', en: 'Explore the Data Analyst mode inside Orion AI Tutor.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'ai-teacher', label: { sk: 'Orion AI Analytik', en: 'AI Data Analyst' } },
    summary: { sk: 'Kvalitné vedecké dáta sú bezstratové, opatrené presným časom UTC a jasnými jednotkami.', en: 'Lossless pixel values plus accurate UTC/WCS metadata make images reusable science.' },
    quiz: [
      {
        question: { sk: 'Prečo profesionálna astronómia používa namiesto JPEG formát FITS?', en: 'Why do observatories store scientific observations as FITS instead of JPEG?' },
        options: [{ sk: 'Zachováva nekomprimované 16/32-bitové lineárne hodnoty a kompletnú hlavičku metadát (čas, filter, súradnice)', en: 'Preserves lossless 16/32-bit counts and embedded UTC/filter/WCS metadata' }, { sk: 'FITS súbory majú menšiu veľkosť 1 KB', en: 'Smaller 1 KB size' }, { sk: 'JPEG nevie zobraziť hviezdy', en: 'Cannot show stars' }, { sk: 'FITS robí 3D hologram', en: '3D hologram' }],
        correctIndex: 0,
        explanation: { sk: 'JPEG ničí linearitu fotónových počtov a orezáva dynamický rozsah.', en: 'JPEG destroys photometric linearity and dynamic range.' },
      },
      {
        question: { sk: 'Ktorý časový štandard sa takmer výlučne zapisuje do vedeckých hlavičiek a pozorovacích logov?', en: 'Which time standard is universally recorded in astronomical FITS headers?' },
        options: [{ sk: 'Miestny letný čas', en: 'Local summer time' }, { sk: 'UTC (Koordinovaný svetový čas) alebo Juliánsky dátum (JD/BJD)', en: 'UTC (Coordinated Universal Time) or Julian Date' }, { sk: 'Náhodné minúty', en: 'Random time' }, { sk: 'Čas na slnečných hodinách', en: 'Sundial' }],
        correctIndex: 1,
        explanation: { sk: 'UTC a BJD umožňujú bezchybne spojiť merania observatórií zo všetkých kontinentov.', en: 'UTC and BJD unify timestamps cleanly across continents and Earth’s orbit.' },
      },
      {
        question: { sk: 'Aký formát súradníc zapísaný v FITS hlavičke (WCS) dovoľuje zmeniť každý pixel snímky na presné RA/Dec?', en: 'What metadata system maps pixel coordinates directly to sky RA/Dec inside FITS?' },
        options: [{ sk: 'WCS (World Coordinate System)', en: 'WCS (World Coordinate System)' }, { sk: 'RGB', en: 'RGB' }, { sk: 'HTML', en: 'HTML' }, { sk: 'MP3', en: 'MP3' }],
        correctIndex: 0,
        explanation: { sk: 'WCS ukladá presnú astrometrickú projekciu snímky priamo do hlavičky.', en: 'World Coordinate System stores sky projection transforms inside FITS.' },
      },
    ],
  },
  {
    id: 94,
    courseId: 10,
    fieldId: 'vedecky-vyskum',
    title: { sk: 'Diferenciálna fotometria a zostavenie svetelnej krivky', en: 'Differential Photometry & Light Curves' },
    intro: { sk: 'Ako amatéri merajú zmenu jasnosti premenných hviezd a tranzity exoplanét s presnosťou na milimagnitúdy.', en: 'Tracking variable stars and exoplanet transits via comparison stars.' },
    objectives: [
      { sk: 'Pochopiť prečo porovnávame cieľovú hviezdu s nehybnou porovnávacou hviezdou na tej istej snímke.', en: 'Compare target stars against steady comparison stars in the same field.' },
      { sk: 'Zostaviť základnú svetelnú krivku jasnosť vs čas.', en: 'Interpret brightness vs time light curves.' },
    ],
    content: {
      sk: 'Keby sme merali jasnosť jedinej hviezdy celú noc, riedka vysoká oblačnosť alebo zmena výšky nad obzorom by jej jas zdanlivo znižovali.\n\nPri diferenciálnej fotometrii meriame pomer toku cieľovej hviezdy k toku stálych referenčných hviezd v tom istom zábere — ten istý mrak stlmí obe rovnako, takže ich pomer odhalí skutočnú zmenu cieľa.',
      en: 'Differential photometry ratios a variable star or transit host against constant comparison stars in the same frame, canceling thin clouds and airmass changes.',
    },
    terms: [
      { term: { sk: 'Diferenciálna fotometria', en: 'Differential Photometry' }, definition: { sk: 'Relatívne meranie jasnosti objektu voči nepremenlivým porovnávacím hviezdam na rovnakých snímkach.', en: 'Measuring target brightness relative to constant reference stars in the same field.' } },
    ],
    facts: [
      { sk: 'Amatérski pozorovatelia v sieti AAVSO a Exoplanet Watch prispievajú tisícmi svetelných kriviek pre profesionálne misie (TESS/JWST).', en: 'Amateur differential photometry actively refines TESS and JWST transit schedules.' },
      { sk: 'Pri fotometrii nesmú byť pixely hviezdy saturované (pretečené na maximum) — stratila by sa linearita.', en: 'Never saturate target or comparison stars during photometric exposures.' },
    ],
    practicalTask: { sk: 'Skontrolujte krivku tranzitu v Laboratóriu Orion.', en: 'Inspect differential flux dips in Orion Lab’s Exoplanet simulator.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Svetelná krivka', en: 'Light Curve Lab' } },
    summary: { sk: 'Relatívne porovnanie s referenčnými hviezdami robí presné merania dostupné aj z malého dvora.', en: 'Comparison-star ratios make precision photometry possible even under changing skies.' },
    quiz: [
      {
        question: { sk: 'Prečo pri diferenciálnej fotometrii vždy porovnávame cieľovú hviezdu so stabilnou referenčnou hviezdou na tej istej snímke?', en: 'Why compare the target against steady comparison stars in the same frame?' },
        options: [{ sk: 'Vplyv meniacej sa výšky nad obzorom a riedkej hmly pôsobí na obe rovnako a v pomere sa vyruší', en: 'Airmass extinction and thin haze dim both equally and cancel out in their ratio' }, { sk: 'Pre krajšiu kompozíciu', en: 'Composition' }, { sk: 'Aby hviezda svietila modro', en: 'Blue tint' }, { sk: 'Netreba ďalekohľad', en: 'No scope' }],
        correctIndex: 0,
        explanation: { sk: 'Zostane len skutočná zmena jasnosti skúmanej hviezdy alebo tranzit exoplanéty.', en: 'Only genuine astrophysical variation survives the differential ratio.' },
      },
      {
        question: { sk: 'Na čo si musíme dať pozor pri nastavovaní dĺžky expozície pre vedeckú fotometriu?', en: 'What critical exposure flaw ruins photometric accuracy?' },
        options: [{ sk: 'Preexponovanie (saturácia) pixelov cieľovej alebo porovnávacej hviezdy', en: 'Saturating peak pixels of target or comparison stars' }, { sk: 'Použitie statívu', en: 'Using tripod' }, { sk: 'Vypnutie blesku', en: 'Flash off' }, { sk: 'Zápis v UTC', en: 'UTC logging' }],
        correctIndex: 0,
        explanation: { sk: 'Pretečený pixel nedokáže spočítať ďalšie dopadajúce fotóny a meranie zlyhá.', en: 'Saturated wells clip real photon counts non-linearly.' },
      },
      {
        question: { sk: 'Ktorá známa medzinárodná organizácia združuje pozorovateľov premenných hviezd?', en: 'Which global organization coordinates variable-star observer data?' },
        options: [{ sk: 'AAVSO (American Association of Variable Star Observers)', en: 'AAVSO' }, { sk: 'FIFA', en: 'FIFA' }, { sk: 'UNESCO', en: 'UNESCO' }, { sk: 'GPS', en: 'GPS' }],
        correctIndex: 0,
        explanation: { sk: 'Databáza AAVSO zhromažďuje vyše storočie meraní amatérov aj profesionálov.', en: 'AAVSO maintains over a century of global variable-star photometry.' },
      },
    ],
  },
  {
    id: 95,
    courseId: 10,
    fieldId: 'vedecky-vyskum',
    title: { sk: 'Práca s katalógmi SIMBAD, VizieR a Gaia DR3', en: 'Working with SIMBAD, VizieR & Gaia DR3' },
    intro: { sk: 'Ako nájsť overené odborné parametre, súradnice J2000 a vedecké články ku každému objektu.', en: 'Querying verified J2000 coordinates, radial velocities, and literature in SIMBAD & Gaia.' },
    objectives: [
      { sk: 'Poznať databázu SIMBAD pre identifikáciu objektov a zhodné označenia.', en: 'Use SIMBAD to cross-match object identifiers.' },
      { sk: 'Vysvetliť epochu súradníc J2000.0 a vlastný pohyb hviezd.', en: 'Explain J2000.0 epochs and stellar proper motion.' },
    ],
    content: {
      sk: 'Každá hviezda má často desať mien v rôznych katalógoch (napr. Betelgeuse = α Ori = HD 39801 = HIP 27989). Profesionálna databáza SIMBAD (CDS Strasbourg) spája všetky identifikátory, súradnice J2000.0, paralaxy z Gaie aj odkazy na recenzované články.\n\nV našej Encyklopédii staviame na takto overených verejných údajoch.',
      en: 'Stars hold dozens of catalog IDs. SIMBAD and Gaia DR3 cross-match identifiers, standardized J2000.0 coordinates, parallaxes, and peer-reviewed literature.',
    },
    terms: [
      { term: { sk: 'Epocha J2000.0', en: 'J2000.0 Epoch' }, definition: { sk: 'Štandardný referenčný systém nebeských súradníc ukotvený ku polohe zemskej osi k 1. 1. 2000.', en: 'Standard celestial coordinate reference frame fixed to Jan 1, 2000.' } },
    ],
    facts: [
      { sk: 'Databázy CDS (SIMBAD, VizieR, Aladin) sú bezplatne otvorené pre vedcov, študentov aj amatérskych astronómov.', en: 'CDS services (SIMBAD, VizieR, Aladin) are freely accessible worldwide.' },
      { sk: 'Barnardova šípka má taký veľký vlastný pohyb (~10.3"/rok), že sa medzi mapami za pár desaťročí viditeľne presunie.', en: 'Barnard’s Star’s 10.3"/yr proper motion noticeably shifts its position across decades.' },
    ],
    practicalTask: { sk: 'Overte odkaz na databázu SIMBAD v Digitálnej knižnici.', en: 'Inspect SIMBAD & Gaia links inside the Digital Library.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'library', label: { sk: 'Knižnica & SIMBAD', en: 'SIMBAD Library' } },
    summary: { sk: 'Otvorené astronomické databázy sprístupňujú profesionálne dáta priamo do rúk študentov.', en: 'Open astronomical archives bring research-grade catalogs to every student.' },
    quiz: [
      {
        question: { sk: 'Na čo slúži celosvetová astronomická databáza SIMBAD (CDS Strasbourg)?', en: 'What is the SIMBAD database used for?' },
        options: [{ sk: 'Spája všetky katalógové názvy, J2000 súradnice, spektrálne údaje a odbornú literatúru k objektom', en: 'Cross-references object names, J2000 coordinates, measurements, and papers' }, { sk: 'Predpovedá horoskopy', en: 'Horoscopes' }, { sk: 'Predáva ďalekohľady', en: 'Sells scopes' }, { sk: 'Meria oblačnosť v Arnutovciach', en: 'Clouds' }],
        correctIndex: 0,
        explanation: { sk: 'SIMBAD umožňuje jedným vyhľadaním zjednotiť HD, HIP, Messier aj NGC označenia.', en: 'SIMBAD unifies cross-catalog IDs and verified measurements.' },
      },
      {
        question: { sk: 'Prečo astronomické katalógy uvádzajú pri súradniciach RA/Dec aj epochu (najčastejšie J2000.0)?', en: 'Why must sky coordinates specify an epoch like J2000.0?' },
        options: [{ sk: 'Precesia zemskej osi a vlastný pohyb hviezd postupne menia presné súradnice v priebehu desaťročí', en: 'Earth’s axial precession and stellar proper motion slowly shift coordinates' }, { sk: 'Mení sa počet minút v hodine', en: 'Hour length changes' }, { sk: 'Iba ako sériové číslo tlačiarne', en: 'Printer ID' }, { sk: 'Kvôli počasiu', en: 'Weather' }],
        correctIndex: 0,
        explanation: { sk: '25 772-ročný precesný kužeľ pomaly posúva jarný bod a súradnicovú sieť.', en: 'Earth’s 25,772-year precession steadily shifts the celestial coordinate grid.' },
      },
      {
        question: { sk: 'Ktorá vesmírna misia poskytla najpresnejšie vzdialenosti (paralaxy) a vlastné pohyby hviezd do moderných katalógov?', en: 'Which mission supplied today’s benchmark stellar parallaxes and proper motions?' },
        options: [{ sk: 'ESA Gaia (katalóg DR3)', en: 'ESA Gaia (DR3)' }, { sk: 'Sputnik 1', en: 'Sputnik 1' }, { sk: 'Apollo 11', en: 'Apollo 11' }, { sk: 'Voyager 2', en: 'Voyager 2' }],
        correctIndex: 0,
        explanation: { sk: 'Gaia DR3 obsahuje 3D údaje pre takmer dve miliardy hviezd.', en: 'Gaia DR3 tracks 3D positions and kinematics for ~1.8 billion stars.' },
      },
    ],
  },
  {
    id: 96,
    courseId: 10,
    fieldId: 'vedecky-vyskum',
    title: { sk: 'Meranie krátera, uhlových rozmerov a tieňov na Mesiaci', en: 'Measuring Lunar Crater Depths & Angular Sizes' },
    intro: { sk: 'Jednoduchý geometrický výpočet výšky mesačných hôr a hĺbky kráterov z jediného záberu cez 130/650.', en: 'Trigonometrically calculating lunar mountain heights from terminator shadow lengths.' },
    objectives: [
      { sk: 'Použiť uhlový výpočet d = θ(rad) · D na určenie kilometrovej veľkosti útvaru.', en: 'Convert arcseconds into kilometers via d = θ(rad)·D.' },
      { sk: 'Odhadnúť výšku valu krátera z dĺžky jeho tieňa a výšky Slnka nad obzorom.', en: 'Estimate crater rim height from shadow length and solar elevation.' },
    ],
    content: {
      sk: 'Už Galileo Galilei dokázal vypočítať výšku mesačných hôr z dĺžky ich tieňov pri terminátore. Keď poznáme vzdialenosť Mesiaca D (~384 400 km) a uhlový rozmer pixelu našej kamery v oblúkových sekundách, premeníme dĺžku tieňa v pixeloch na kilometre a pomocou uhla Slnka vypočítame výšku steny v metroch!',
      en: 'Galileo measured lunar mountain heights from terminator shadows. Knowing lunar distance D and camera plate scale in arcsec/pixel turns shadow pixel lengths into real crater depths in meters.',
    },
    terms: [
      { term: { sk: 'Mierka pixelu (Plate Scale)', en: 'Image Scale' }, definition: { sk: 'Uhlová veľkosť oblohy pripadajúca na jeden pixel snímača v oblúkových sekundách na pixel ("/px).', en: 'Arcseconds of sky subtended per sensor pixel.' } },
    ],
    facts: [
      { sk: 'Tento reálny projekt môžete ľahko uskutočniť z dvora s ďalekohľadom Bresser 130/650 počas prvej štvrte.', en: 'Crater-shadow height measurement works cleanly at First Quarter with small amateur scopes.' },
      { sk: 'Hĺbka krátera Tycho je približne 4 700 metrov od dna po vrchol okrajového valu.', en: 'Tycho crater drops ~4,700 meters from rim peak to floor.' },
    ],
    practicalTask: { sk: 'Otvorte výpočet skutočnej veľkosti z uhlového rozmeru v Laboratóriu Orion.', en: 'Calculate physical diameter from angular size in Orion Lab.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Výpočet veľkosti', en: 'Angular Size Lab' } },
    summary: { sk: 'Z obyčajného obrázku Mesiaca a základnej trigonometrie vznikne presný fyzikálny projekt.', en: 'Trigonometry transforms lunar terminator photos into quantitative elevation studies.' },
    quiz: [
      {
        question: { sk: 'Ktoré dve veličiny musíme poznať, aby sme z uhlového rozmeru krátera θ["] vypočítali jeho skutočný priemer v km?', en: 'Which two values convert angular size θ["] into physical crater width in km?' },
        options: [{ sk: 'Uhlový priemer v radiánoch a vzdialenosť Mesiaca v km (d = θ · D)', en: 'Angular diameter in radians and lunar distance D in km' }, { sk: 'Hmotnosť a farbu Slnka', en: 'Solar mass' }, { sk: 'Teplotu vzduchu v izbe', en: 'Room temperature' }, { sk: 'Rýchlosť zvuku', en: 'Sound speed' }],
        correctIndex: 0,
        explanation: { sk: 'Malý uhol v radiánoch vynásobený vzdialenosťou dáva priamo lineárny rozmer.', en: 'Small-angle approximation d ≈ θ_rad · D gives physical size directly.' },
      },
      {
        question: { sk: 'Kedy sú tiene mesačných kráterov najdlhšie a najvhodnejšie na meranie výšky ich valov?', en: 'When are lunar crater shadows longest for measuring rim heights?' },
        options: [{ sk: 'Keď kráter leží tesne pri hranici svetla a tmy (terminátore), napr. v prvej štvrti', en: 'When the crater lies near the terminator (e.g., First Quarter)' }, { sk: 'Počas úplného splnu presne napoludnie Mesiaca', en: 'Full Moon' }, { sk: 'V nove', en: 'New Moon' }, { sk: 'Počas dažďa', en: 'During rain' }],
        correctIndex: 0,
        explanation: { sk: 'Pri nízkom uhle dopadu slnečných lúčov pri terminátore vrhajú valy dlhé ostré tiene.', en: 'Low grazing sunlight near the terminator casts long measurable shadows.' },
      },
      {
        question: { sk: 'Ako sa nazýva údaj v "/px vyjadrujúci koľko oblúkových sekúnd oblohy zachytí jeden pixel kamery?', en: 'What is arcseconds per sensor pixel called?' },
        options: [{ sk: 'Uhlová mierka pixelu (Image / Plate Scale)', en: 'Image / Plate Scale' }, { sk: 'Excentricita', en: 'Eccentricity' }, { sk: 'Albedo', en: 'Albedo' }, { sk: 'Magnitúda', en: 'Magnitude' }],
        correctIndex: 0,
        explanation: { sk: 'Počíta sa približne ako 206.265 × veľkosť_pixelu_µm / ohnisko_mm.', en: 'Scale ["/px] ≈ 206.265 · pixel_µm / focal_mm.' },
      },
    ],
  },
  {
    id: 97,
    courseId: 10,
    fieldId: 'vedecky-vyskum',
    title: { sk: 'Analýza spektier a určenie rýchlosti Dopplerovým posunom', en: 'Spectral Analysis & Measuring Velocity via Doppler' },
    intro: { sk: 'Ako z malého posunu spektrálnej čiary vypočítať rýchlosť hviezd, galaxií či rotácie prstencov.', en: 'Using Δλ / λ₀ = v / c to weigh radial motion across cosmic scales.' },
    objectives: [
      { sk: 'Použiť nerelativistický Dopplerov vzorec v = c · (Δλ / λ₀).', en: 'Apply v = c · (Δλ / λ₀) cleanly.' },
      { sk: 'Odlíšiť červený posun (vzďaľovanie) od modrého posunu (približovanie).', en: 'Distinguish redshift (receding) from blueshift (approaching).' },
    ],
    content: {
      sk: 'Ak je laboratórna poloha vodíkovej čiary Hα presne λ₀ = 656.28 nm, no v spektre vzdialenej hviezdy ju nameriame na λ = 656.50 nm (posun do dlhších, červenších vĺn), zdroj sa od nás vzďaľuje.\n\nZ nerelativistického vzťahu Δλ/λ₀ = v/c okamžite vypočítame rýchlosť pohybu pozdĺž smeru pohľadu.',
      en: 'Comparing measured line wavelength λ against rest wavelength λ₀ gives radial velocity via Δλ/λ₀ ≈ v/c—blueshifted when approaching, redshifted when receding.',
    },
    terms: [
      { term: { sk: 'Dopplerov posun', en: 'Doppler Shift' }, definition: { sk: 'Zmena pozorovanej vlnovej dĺžky v dôsledku vzájomného pohybu zdroja a pozorovateľa.', en: 'Wavelength shift caused by relative line-of-sight motion.' } },
    ],
    facts: [
      { sk: 'Galaxia Andromeda (M31) má mierny modrý posun, pretože sa k Mliečnej ceste približuje rýchlosťou ~110 km/s.', en: 'M31 shows a slight blueshift because it approaches the Milky Way at ~110 km/s.' },
      { sk: 'Dopplerov efekt v spektre dvojhviezd odhaľuje ich obiehanie aj keď v ďalekohľade splynú do jediného bodu.', en: 'Spectroscopic binaries reveal unseen companions via rhythmic line splitting.' },
    ],
    practicalTask: { sk: 'Otestujte sekciu Kalkulačky v ORION ASTRONOMY LAB.', en: 'Inspect spectroscopy & redshift modules in Orion Lab.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Spektrálny modul', en: 'Spectra Module' } },
    summary: { sk: 'Každá posunutá spektrálna čiara je rýchlomerom vesmíru pracujúcim naprieč miliardami rokov.', en: 'Spectral shifts serve as cosmic speedometers across billions of light-years.' },
    quiz: [
      {
        question: { sk: 'Čo znamená, ak sú absorpčné čiary v spektre hviezdy posunuté k kratším (modrým) vlnovým dĺžkam (modrý posun)?', en: 'What does a spectral blueshift indicate?' },
        options: [{ sk: 'Hviezda sa k nám približuje v smere zorného lúča', en: 'The star is approaching Earth along the line of sight' }, { sk: 'Hviezda sa vzďaľuje', en: 'Receding' }, { sk: 'Hviezda mrzne', en: 'Freezing' }, { sk: 'Ide o modrý oblak na Zemi', en: 'Cloud' }],
        correctIndex: 0,
        explanation: { sk: 'Približovanie stláča svetelné vlny k vyššej frekvencii a kratšej vlnovej dĺžke.', en: 'Approaching motion compresses wave crests toward shorter blue wavelengths.' },
      },
      {
        question: { sk: 'Aký vzorec prepočítava malý posun vlnovej dĺžky Δλ/λ₀ na rýchlosť v (pre v ≪ c)?', en: 'Which formula computes slow radial velocity v ≪ c from spectral shift Δλ/λ₀?' },
        options: [{ sk: 'v = c · (Δλ / λ₀)', en: 'v = c · (Δλ / λ₀)' }, { sk: 'v = G · M', en: 'v = G·M' }, { sk: 'v = a²', en: 'v = a²' }, { sk: 'v = λ₀ · T', en: 'v = λ₀·T' }],
        correctIndex: 0,
        explanation: { sk: 'Relatívny posun vlnovej dĺžky sa rovná pomeru rýchlosti k rýchlosti svetla.', en: 'Fractional wavelength shift equals velocity divided by speed of light c.' },
      },
      {
        question: { sk: 'Ako meriame pohyb galaxií naozaj ďaleko za hranicou Miestnej skupiny?', en: 'What spectral shift dominates galaxies far beyond the Local Group?' },
        options: [{ sk: 'Kozmologický červený posun v dôsledku rozpínania vesmíru', en: 'Cosmological redshift from expanding space' }, { sk: 'Vždy modrý posun', en: 'Always blueshift' }, { sk: 'Radarom zo Zeme', en: 'Earth radar' }, { sk: 'Nulový posun', en: 'Zero shift' }],
        correctIndex: 0,
        explanation: { sk: 'Rozpínanie priestoru posúva všetky vzdialené galaxie smerom k červenej až IR oblasti.', en: 'Universal expansion stretches wavelengths of all distant galaxies.' },
      },
    ],
  },
  {
    id: 98,
    courseId: 10,
    fieldId: 'vedecky-vyskum',
    title: { sk: 'Občianska veda (Citizen Science): ako prispieť z domu', en: 'Citizen Science: Contributing to Real Astronomy' },
    intro: { sk: 'Projekty Exoplanet Watch, Galaxy Zoo, TESS Planet Hunters a hlásenie meteorov na Slovensku.', en: 'Joining Exoplanet Watch, Galaxy Zoo, TESS Planet Hunters, and meteor networks.' },
    objectives: [
      { sk: 'Poznať overené projekty občianskej vedy pre amatérov.', en: 'Identify credible astronomical citizen-science portals.' },
      { sk: 'Pochopiť prečo ľudský zrak a dobrovoľníci stále pomáhajú algoritmom AI.', en: 'Explain why human pattern recognition complements AI.' },
    ],
    content: {
      sk: 'Moderné prehliadky oblohy generujú milióny snímok a svetelných kriviek, ktoré nestíhajú ani veľké vedecké tímy. Dobrovoľníci z celého sveta prostredníctvom platforiem Zooniverse (Galaxy Zoo, Planet Hunters TESS) či Exoplanet Watch pomáhajú klasifikovať galaxie, nachádzať nezvyčajné tranzity aj objavovať asteroidy.\n\nNa Slovensku môžete navyše hlásiť jasné bolidy (meteory) do vedeckej databázy.',
      en: 'Sky surveys produce millions of alerts. Citizen scientists via Zooniverse (Galaxy Zoo, Planet Hunters TESS), Exoplanet Watch, and local meteor reporting directly co-author real discoveries.',
    },
    terms: [
      { term: { sk: 'Občianska veda (Citizen Science)', en: 'Citizen Science' }, definition: { sk: 'Zapojenie dobrovoľníkov a amatérskych pozorovateľov do zberu alebo klasifikácie reálnych vedeckých dát.', en: 'Public collaboration contributing real data or analysis to peer-reviewed science.' } },
    ],
    facts: [
      { sk: 'Stovky amatérskych objaviteľov sú dnes spoluautormi vedeckých článkov v prestížnych časopisoch.', en: 'Amateur citizen scientists routinely co-author peer-reviewed discovery papers.' },
      { sk: 'Pre účasť v Galaxy Zoo či Planet Hunters TESS nepotrebujete ani vlastný ďalekohľad — stačí počítač.', en: 'Data-classification projects need only a browser and sharp eyes—no scope required.' },
    ],
    practicalTask: { sk: 'Preskúmajte sekciu Občianska veda na stránke Komunita.', en: 'Check the Citizen Science section inside Community.' },
    practicalTaskTarget: { page: 'komunita', communitySection: 'obcianska-veda', label: { sk: 'Občianska veda', en: 'Citizen Science' } },
    summary: { sk: 'Zvedavý študent s presnou metodikou môže prispieť ku skutočnému astronomickému výskumu.', en: 'Disciplined enthusiasts contribute meaningful measurements to global science.' },
    quiz: [
      {
        question: { sk: 'V ktorom známom projekte občianskej vedy pomáhajú dobrovoľníci hľadať neobjavené tranzity exoplanét v dátach družice?', en: 'Which citizen-science project searches TESS spacecraft curves for new exoplanets?' },
        options: [{ sk: 'Planet Hunters TESS (Zooniverse)', en: 'Planet Hunters TESS' }, { sk: 'Sudoku 24', en: 'Sudoku' }, { sk: 'TikTok Stars', en: 'Social media' }, { sk: 'Offline Mapa', en: 'Offline Map' }],
        correctIndex: 0,
        explanation: { sk: 'Ľudské oko si často všimne neobvyklé jednotlivé alebo nepravidelné tranzity skôr než automat.', en: 'Human reviewers catch irregular or single-transit worlds missed by automated pipelines.' },
      },
      {
        question: { sk: 'Čo je potrebné urobiť, ak nad Slovenskom spozorujete jasný bolid (ohňovú guľu meteoru)?', en: 'What scientific contribution can you make after witnessing a bright bolide fireball?' },
        options: [{ sk: 'Zaznamenať presný čas, smer, výšku a nahlásiť ho do siete pozorovaní meteorov (IMO / observatóriá)', en: 'Record exact time, direction, and duration for IMO / observatory meteor networks' }, { sk: 'Hľadať ho magnetom v studni', en: 'Search with magnet' }, { sk: 'Zatajiť to', en: 'Keep secret' }, { sk: 'Zavolať hasičom na Mesiac', en: 'Call Moon' }],
        correctIndex: 0,
        explanation: { sk: 'Viacnásobné hlásenia a bolidové kamery pomôžu vypočítať dráhu telesa a miesto prípadného pádu meteoritu.', en: 'Triangulated observer logs help reconstruct fireball trajectories and strewn fields.' },
      },
      {
        question: { sk: 'Potrebujete vlastný drahý ďalekohľad, aby ste sa zapojili do občianskej vedy v astronómii?', en: 'Do all astronomical citizen-science projects require owning an expensive telescope?' },
        options: [{ sk: 'Nie, mnohé kľúčové projekty (Galaxy Zoo, hľadanie hnedých trpaslíkov) analyzujú verejné archívy prehliadok', en: 'No—archival classification projects work directly from public observatory data' }, { sk: 'Áno, min. 5-metrový', en: 'Yes, 5 m minimum' }, { sk: 'Musíte byť astronaut', en: 'Must be astronaut' }, { sk: 'Iba z Južného pólu', en: 'South Pole only' }],
        correctIndex: 0,
        explanation: { sk: 'Každý môže triediť galaxie alebo hľadať tranzity priamo cez webový prehliadač.', en: 'Web portals make telescope archival data accessible to everyone.' },
      },
    ],
  },
  {
    id: 99,
    courseId: 10,
    fieldId: 'vedecky-vyskum',
    title: { sk: 'Vedenie pozorovacieho denníka a písanie výskumnej správy', en: 'Observing Logs & Writing a Scientific Report' },
    intro: { sk: 'Ako premeniť nočné poznámky pri ďalekohľade na prehľadnú vedeckú správu hodnú publikácie.', en: 'Turning field observing notes into reproducible scientific lab reports.' },
    objectives: [
      { sk: 'Zapisovať povinné polia každého pozorovania (čas UTC, lokalita, seeing, technika, výsledok).', en: 'Include mandatory fields: UTC time, site, seeing, optics, and outcome.' },
      { sk: 'Štruktúrovať správu: Cieľ → Hypotéza → Metóda → Dáta → Diskusia chýb → Záver.', en: 'Structure reports: Abstract, Hypothesis, Method, Data, Errors, Conclusion.' },
    ],
    content: {
      sk: 'Pozorovanie, ktoré nikto nezapísal, je pre vedu stratené. Správny denník obsahuje presný dátum a čas UTC, miesto (napr. Arnutovce, Bortle 4), podmienky (seeing, priezračnosť, Mesiac), použitý ďalekohľad + okulár a samotný opis alebo náčrt.\n\nVedecká správa potom oddelí objektívne namerané dáta od vlastnej interpretácie a neistôt.',
      en: 'An unrecorded observation is lost to science. Complete logs record UTC timestamp, site Bortle/seeing, optics/eyepiece, and honest notes—forming clear scientific reports with explicit uncertainties.',
    },
    terms: [
      { term: { sk: 'Seeing vs Priezračnosť', en: 'Seeing vs Transparency' }, definition: { sk: 'Seeing je pokojnosť vzduchu (ostrosť detailov), priezračnosť je čistota oblohy bez oparu/dymu (dosah magnitúdy).', en: 'Seeing tracks atmospheric steadiness; transparency tracks sky clarity and extinction.' } },
    ],
    facts: [
      { sk: 'Historické kresby a denníky Galilea, Messiera či Williama Herschela dodnes slúžia vedcom na overovanie dávnych udalostí.', en: 'Centuries-old observing logs by Galileo and Herschel still yield astrophysical insights.' },
      { sk: 'Náš web obsahuje vlastný Denník pozorovaní aj modul Vedecké projekty pre uloženie vašich pozorovaní.', en: 'Observatórium Orion includes built-in Observing Logs and Academy Research Projects.' },
    ],
    practicalTask: { sk: 'Otvorte si Denník pozorovaní v sekcii Pozorovanie alebo projekt v Akadémii.', en: 'Create an entry in your Observing Log or Academy Research Projects.' },
    practicalTaskTarget: { page: 'pozorovanie-astrofotografia', observingSection: 'dennik', label: { sk: 'Denník pozorovaní', en: 'Observing Log' } },
    summary: { sk: 'Dôsledný záznam učí vedeckému mysleniu a umožňuje porovnávať noci naprieč rokmi.', en: 'Disciplined logging builds scientific clarity and year-over-year comparison.' },
    quiz: [
      {
        question: { sk: 'Aký je rozdiel medzi pojmami „seeing“ a „priezračnosť oblohy“ v pozorovacom denníku?', en: 'How does "seeing" differ from "transparency" in an observing log?' },
        options: [{ sk: 'Seeing označuje pokojnosť obrazu (turbulenciu), priezračnosť čistotu oblohy bez oparu a vlhkosti', en: 'Seeing measures atmospheric steadiness; transparency measures clarity from haze' }, { sk: 'Oba pojmy znamenajú teplotu v °C', en: 'Both temperature' }, { sk: 'Seeing je iba cez deň', en: 'Daytime only' }, { sk: 'Priezračnosť je farba tubusu', en: 'Tube color' }],
        correctIndex: 0,
        explanation: { sk: 'Môžete mať výborný seeing pri jemnom opare (skvelé pre planéty) alebo naopak.', en: 'Steady hazy nights suit planets well; crisp turbulent nights suit wide-field clusters.' },
      },
      {
        question: { sk: 'Čo patrí vždy medzi objektívne údaje v prvej časti výskumnej správy?', en: 'What belongs in the Methods & Data sections of a scientific report?' },
        options: [{ sk: 'Presný čas UTC, opis prístrojov, surové namerané hodnoty a odhad chýb', en: 'UTC timestamps, instrumentation details, raw readings, and error estimates' }, { sk: 'Iba subjektívny názor bez čísel', en: 'Opinion without data' }, { sk: 'Opravené čísla, ktoré nesedeli hypotéze', en: 'Fabricated numbers' }, { sk: 'Recept na kávu', en: 'Coffee recipe' }],
        correctIndex: 0,
        explanation: { sk: 'Každý ďalší pozorovateľ musí podľa opisu dokázať vaše meranie zopakovať.', en: 'Independent reproducibility requires complete instrument and measurement logging.' },
      },
      {
        question: { sk: 'Prečo v závere vedeckej správy uvádzame aj obmedzenia a možné chyby nášho pokusu?', en: 'Why disclose limitations and uncertainty in a scientific conclusion?' },
        options: [{ sk: 'Zabezpečuje to vedeckú poctivosť a ukazuje smer pre presnejšie budúce merania', en: 'Preserves scientific integrity and guides future improvements' }, { sk: 'Aby správu nikto nečítal', en: 'Hide report' }, { sk: 'Znižuje známku', en: 'Lowers score' }, { sk: 'Je to len formalita bez významu', en: 'Empty ritual' }],
        correctIndex: 0,
        explanation: { sk: 'Priznanie limitov optiky a počasia je znakom zrelého výskumníka.', en: 'Recognizing instrument and sky constraints marks true scientific maturity.' },
      },
    ],
  },
  {
    id: 100,
    courseId: 10,
    fieldId: 'vedecky-vyskum',
    title: { sk: 'Záverečná syntéza Akadémie Orion: od zvedavosti k objavom', en: 'Orion Academy Capstone: From Curiosity to Discovery' },
    intro: { sk: 'Prepojenie všetkých 10 kurzov od orientácie pod spišskou oblohou po astrofyziku a prax.', en: 'Synthesizing all 100 lessons from backyard stargazing to quantitative astrophysics.' },
    objectives: [
      { sk: 'Spojiť pozorovaciu astronómiu, optiku, astrofyziku a analýzu dát do jednotného pohľadu.', en: 'Unite skywatching, telescope optics, astrophysics, and data literacy.' },
      { sk: 'Pripraviť sa na komplexnú záverečnú skúšku Akadémie Orion a vlastné pozorovania.', en: 'Prepare for the Comprehensive Orion Academy Final Exam and field projects.' },
    ],
    content: {
      sk: 'Gratulujeme k dosiahnutiu 100. lekcie Akadémie Orion! Prešli ste cestu od prvých súhvezdí nad Arnutovcami, cez optiku ďalekohľadu 130/650 a bezpečnosť Slnka, cez planéty, hviezdy a hlboký vesmír až po čierne diery, exoplanéty, kozmonautiku a analýzu dát.\n\nVeda nie je zbierka hotových poučiek, ale spôsob, akým kladieme otázky prírode a poctivo overujeme odpovede.',
      en: 'Congratulations on reaching Lesson 100! You have journeyed from night-sky constellations and 130/650 telescope optics through stellar astrophysics, relativity, exoplanets, spaceflight, and data rigor.',
    },
    terms: [
      { term: { sk: 'Vesmír bez hraníc', en: 'Universe Without Borders' }, definition: { sk: 'Prepojenie praktického pozorovania pod nočnou oblohou s fyzikou a vedeckou metódou.', en: 'Uniting hands-on night-sky observation with astrophysics and scientific curiosity.' } },
    ],
    facts: [
      { sk: 'V sekcii „Testy a skúšky“ na vás čaká Komplexná skúška obsahujúca všetkých 10 typov interaktívnych otázok.', en: 'Visit Tests & Exams for the 10-format Comprehensive Orion Academy Exam.' },
      { sk: 'Po zložení skúšky nad 70 % si môžete vygenerovať interný certifikát v sekcii „Certifikáty“.', en: 'Scoring ≥ 70% unlocks an internal completion certificate in Certificates.' },
    ],
    practicalTask: { sk: 'Prejdite na Komplexnú skúšku Akadémie Orion a overte svoje vedomosti.', en: 'Take the Comprehensive Exam in the Academy Exams hub.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'exams', label: { sk: 'Komplexná skúška', en: 'Comprehensive Exam' } },
    summary: { sk: 'Jasnú oblohu, pokojný seeing a neutíchajúcu vedeckú zvedavosť pod hviezdami!', en: 'Clear skies, steady seeing, and enduring scientific curiosity!' },
    quiz: [
      {
        question: { sk: 'Ktoré pravidlo patrí medzi úplne najdôležitejšie zásady bezpečnosti v celej Akadémii Orion?', en: 'Which rule ranks as the absolute non-negotiable safety principle of Orion Academy?' },
        options: [{ sk: 'Nikdy sa nepozerať na Slnko bez certifikovaného predného filtra (AstroSolar OD 5.0) a zakrytého hľadáčika', en: 'Never view the Sun without a certified front-aperture filter and capped finderscope' }, { sk: 'Používať len červený ďalekohľad', en: 'Red scope only' }, { sk: 'Pozorovať iba v lete', en: 'Summer only' }, { sk: 'Nikdy nepozerať na Mesiac', en: 'Skip Moon' }],
        correctIndex: 0,
        explanation: { sk: 'Ochrana zraku má vždy absolútnu prednosť pred akýmkoľvek pozorovaním.', en: 'Protecting eyesight always comes strictly first.' },
      },
      {
        question: { sk: 'Čo spája amatérskeho pozorovateľa s 130 mm ďalekohľadom a veľké vesmírne observatórium ako JWST?', en: 'What unites a backyard 130 mm telescope observer and orbital teams like JWST?' },
        options: [{ sk: 'Dodržiavanie vedeckej metódy: poctivé záznamy, pochopenie limitov optiky a radosť z poznania', en: 'Scientific discipline: careful logging, optical limits awareness, and curiosity' }, { sk: 'Rovnaká hmotnosť zrkadla', en: 'Mirror mass' }, { sk: 'Oba obiehajú v bode L2', en: 'Both at L2' }, { sk: 'Oba vážia 6 ton', en: 'Same weight' }],
        correctIndex: 0,
        explanation: { sk: 'Každý krok poznania od kráterov na Mesiaci po hlboký vesmír stojí na rovnakých fyzikálnych zákonoch.', en: 'The same laws of optics, gravity, and honest evidence apply at every scale.' },
      },
      {
        question: { sk: 'Ako pokračovať po dokončení všetkých 100 lekcií Akadémie Orion?', en: 'What is the ideal next step after completing all 100 Orion Academy lessons?' },
        options: [{ sk: 'Zložiť Komplexnú skúšku (≥ 70 %), vyskúšať experimenty v Laboratóriu a pozorovať skutočnú oblohu vonku', en: 'Pass the Comprehensive Exam, explore Orion Lab simulations, and observe the real sky' }, { sk: 'Zahodiť ďalekohľad', en: 'Discard scope' }, { sk: 'Zabudnúť všetky rovnice', en: 'Forget math' }, { sk: 'Vypnúť zvedavosť', en: 'Stop learning' }],
        correctIndex: 0,
        explanation: { sk: 'Akadémia Orion je odrazovým mostíkom k celoživotnému objavovaniu vesmíru.', en: 'Orion Academy launches lifelong skywatching and scientific exploration.' },
      },
    ],
  },
];
