import { AcademyLesson } from '../../types/academy';

export const LESSONS_COURSE_07: AcademyLesson[] = [
  {
    id: 61,
    courseId: 7,
    fieldId: 'exoplanety',
    title: { sk: 'Prvé objavy exoplanét a horúce Jupitery', en: 'First Exoplanet Discoveries & Hot Jupiters' },
    intro: { sk: 'Od 51 Pegasi b v roku 1995 k vyše 5 700 potvrdeným svetom mimo Slnečnej sústavy.', en: 'From 51 Pegasi b in 1995 to over 5,700 confirmed exoplanets.' },
    objectives: [
      { sk: 'Poznať prelomový objav 51 Pegasi b (Mayor & Queloz).', en: 'Recall 51 Pegasi b and its 4.2-day orbit.' },
      { sk: 'Vysvetliť prečo existujú plynné obry bližšie než Merkúr (planetárna migrácia).', en: 'Explain planetary migration creating hot Jupiters.' },
    ],
    content: {
      sk: 'Dlho sa vedci domnievali, že iné planetárne sústavy budú presnými kópiami našej. Objav exoplanéty 51 Pegasi b v roku 1995 všetko zmenil — obrovský plynný obr obieha svoju hviezdu za pouhé 4.2 dňa.\n\nDnes vieme, že mladé planéty dokážu v protoplanetárnom disku migrovať smerom k hviezde.',
      en: 'In 1995 Mayor and Queloz discovered 51 Pegasi b, a Jupiter-mass planet orbiting in just 4.2 days—revealing inward planetary migration.',
    },
    terms: [
      { term: { sk: 'Exoplanéta', en: 'Exoplanet' }, definition: { sk: 'Planéta obiehajúca inú hviezdu mimo našej Slnečnej sústavy.', en: 'Planet orbiting a star other than our Sun.' } },
    ],
    facts: [
      { sk: 'Prvé planéty mimo Slnečnej sústavy (1992) našli Aleksander Wolszczan a Dale Frail okolo pulzaru PSR B1257+12.', en: 'The very first exoplanets confirmed (1992) orbited a millisecond pulsar.' },
      { sk: 'Michel Mayor a Didier Queloz získali za 51 Pegasi b Nobelovu cenu za fyziku (2019).', en: 'Mayor and Queloz won the 2019 Physics Nobel for 51 Pegasi b.' },
    ],
    practicalTask: { sk: 'Preskúmajte modul Exoplanéty v Laboratóriu Orion.', en: 'Explore the Exoplanets simulator in Orion Lab.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Exoplanéty Lab', en: 'Exoplanets Lab' } },
    summary: { sk: 'Objavovanie exoplanét ukázalo ohromujúcu rozmanitosť svetov v našej galaxii.', en: 'Exoplanet surveys prove planetary systems come in startlingly diverse architectures.' },
    quiz: [
      {
        question: { sk: 'Prečo bol objav 51 Pegasi b v roku 1995 takým šokom pre astronómov?', en: 'Why did 51 Pegasi b shock astronomers in 1995?' },
        options: [{ sk: 'Išlo o plynného obra veľkosti Jupitera na extrémne tesnej 4-dňovej dráhe', en: 'A Jupiter-sized gas giant orbiting in just ~4 days' }, { sk: 'Bola vyrobená zo zlata', en: 'Made of gold' }, { sk: 'Obiehala Slnko', en: 'Orbited our Sun' }, { sk: 'Nemala žiadnu hmotnosť', en: 'Massless' }],
        correctIndex: 0,
        explanation: { sk: 'Modely vzniku ukazovali, že obry musia vznikať za mrazovou líniou a potom migrovať.', en: 'Giant planets form beyond the frost line and can migrate inward.' },
      },
      {
        question: { sk: 'Kto objavil prvú exoplanétu pri hviezde podobnej Slnku (51 Pegasi b)?', en: 'Who discovered 51 Pegasi b around a Sun-like star?' },
        options: [{ sk: 'Michel Mayor a Didier Queloz', en: 'Michel Mayor & Didier Queloz' }, { sk: 'Isaac Newton', en: 'Isaac Newton' }, { sk: 'Edwin Hubble', en: 'Edwin Hubble' }, { sk: 'Mikuláš Kopernik', en: 'Copernicus' }],
        correctIndex: 0,
        explanation: { sk: 'Objav ohlásili zo Ženevskej univerzity pomocou Dopplerovej spektroskopie.', en: 'Mayor and Queloz used radial-velocity precision spectroscopy.' },
      },
      {
        question: { sk: 'Čo znamená pojem „horúci Jupiter“?', en: 'What is a "hot Jupiter"?' },
        options: [{ sk: 'Slnko počas leta', en: 'Summer Sun' }, { sk: 'Plynná obria planéta veľmi blízko materskej hviezdy s vysokou teplotou', en: 'Gas giant orbiting close to its host star' }, { sk: 'Čierna diera', en: 'Black hole' }, { sk: 'Kométa v aféliu', en: 'Comet' }],
        correctIndex: 1,
        explanation: { sk: 'Tesná dráha zahrieva hornú atmosféru týchto obrov na vyše 1 000 K.', en: 'Tight orbits roast their atmospheres above 1,000 K.' },
      },
    ],
  },
  {
    id: 62,
    courseId: 7,
    fieldId: 'exoplanety',
    title: { sk: 'Tranzitná fotometria: ako nájsť svet cez tieň', en: 'Transit Photometry: Finding Worlds via Mini-Eclipses' },
    intro: { sk: 'Keď planéta prejde popred disk hviezdy, jej jas mierne klesne — základ misií Kepler a TESS.', en: 'How symmetric brightness dips reveal exoplanet radius and orbital period.' },
    objectives: [
      { sk: 'Použiť vzťah hĺbky tranzitu ΔF/F = (R_p / R_★)².', en: 'Calculate transit depth ΔF/F = (R_p / R_★)².' },
      { sk: 'Poznať geometrickú podmienku zarovnania dráhy.', en: 'Recognize inclination limits of transits.' },
    ],
    content: {
      sk: 'Ak rovina dráhy exoplanéty mieri takmer presne na Zem, každým obehom zakryje drobnú časť kotúča svojej hviezdy. Hĺbka poklesu ΔF/F priamo prezrádza polomer planéty (R_p/R_★)².\n\nKozmické teleskopy Kepler a TESS týmto spôsobom objavili tisíce planét vrátane sústavy TRAPPIST-1.',
      en: 'Edge-on exoplanets block a tiny fraction (R_p/R_★)² of starlight each orbit. Kepler and TESS uncovered thousands of worlds from periodic transit dips.',
    },
    terms: [
      { term: { sk: 'Tranzitná hĺbka (ΔF/F)', en: 'Transit Depth' }, definition: { sk: 'Relatívny pokles jasnosti hviezdy počas prechodu planéty úmerný štvorcu pomeru polomerov.', en: 'Fractional drop in stellar flux proportional to (R_p/R_★)².' } },
    ],
    facts: [
      { sk: 'Zem pred Slnkom spôsobí tranzitný pokles jasnosti len o ~0.0084 % (84 ppm).', en: 'An Earth-sized transit across the Sun dims starlight by only ~84 parts per million.' },
      { sk: 'Jupiter pred Slnkom vytvorí pokles zhruba 1 % (10 000 ppm), merateľný aj amatérskym teleskopom.', en: 'A Jupiter transit creates a ~1% dip detectable with amateur CCD cameras.' },
    ],
    practicalTask: { sk: 'Otestujte zmenu polomeru planéty a pokles jasu v simulácii Exoplanéty.', en: 'Adjust planet radius in Orion Lab’s transit curve.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Tranzitná krivka Lab', en: 'Transit Curve Lab' } },
    summary: { sk: 'Tranzitná metóda meria polomer a obežnú dobu planéty z presnej fotometrie hviezdy.', en: 'Transit photometry measures orbital periods and planetary radii.' },
    quiz: [
      {
        question: { sk: 'Akú fyzikálnu veličinu exoplanéty najpriamejšie zistíme z hĺbky jej tranzitu?', en: 'Which planetary property is measured directly from transit depth?' },
        options: [{ sk: 'Jej polomer (veľkosť) vzhľadom na veľkosť hviezdy', en: 'Its radius relative to the host star' }, { sk: 'Farbu oceánov', en: 'Ocean color' }, { sk: 'Počet kráterov', en: 'Crater count' }, { sk: 'Magnetické pole', en: 'Magnetic field' }],
        correctIndex: 0,
        explanation: { sk: 'Pokles ΔF/F = (R_p / R_★)² závisí priamo od pomeru prierezových plôch.', en: 'Flux drop equals the area ratio (R_p / R_★)².' },
      },
      {
        question: { sk: 'Ktorá geometrická podmienka musí byť splnená, aby sme tranzit vôbec videli?', en: 'What orbital alignment is required to observe a transit?' },
        options: [{ sk: 'Rovina dráhy planéty musí byť naklonená takmer hranou smerom k Zemi', en: 'Orbit must be nearly edge-on along our line of sight' }, { sk: 'Hviezda musí byť červený obor', en: 'Red giant host' }, { sk: 'Planéta musí mať prstence', en: 'Rings needed' }, { sk: 'Musí byť spln', en: 'Full Moon' }],
        correctIndex: 0,
        explanation: { sk: 'Väčšina planetárnych dráh je naklonená inak a z nášho pohľadu hviezdu nezakrýva.', en: 'Only properly aligned orbits cross the stellar disk from Earth.' },
      },
      {
        question: { sk: 'Ako hlboký pokles jasnosti hviezdy vytvorí planéta s polomerom 0.1 R_★?', en: 'What transit depth does a planet of radius 0.1 R_★ create?' },
        options: [{ sk: '50 %', en: '50%' }, { sk: 'Približne 1 % (0.01)', en: 'About 1% (0.01)' }, { sk: '0.0001 %', en: '0.0001%' }, { sk: '10 %', en: '10%' }],
        correctIndex: 1,
        explanation: { sk: '(0.1)² = 0.01 = 1 % poklesu jasu.', en: '0.1 squared equals 0.01 (1%).' },
      },
    ],
  },
  {
    id: 63,
    courseId: 7,
    fieldId: 'exoplanety',
    title: { sk: 'Metóda radiálnych rýchlostí a hmotnosť planét', en: 'Radial Velocity (Doppler Wobble) Method' },
    intro: { sk: 'Ako nepatrné kývanie hviezdy prezradí hmotnosť neviditeľnej planéty.', en: 'Measuring tiny stellar Doppler shifts to weigh unseen planets.' },
    objectives: [
      { sk: 'Pochopiť spoločné ťažisko (barycentrum) hviezdy a planéty.', en: 'Explain orbital motion around the shared barycenter.' },
      { sk: 'Spojiť tranzit (polomer) + radiálne rýchlosti (hmotnosť) → hustota planéty.', en: 'Combine radius and mass to compute bulk density.' },
    ],
    content: {
      sk: 'Planéta neobieha presne stred hviezdy — obe telesá krúžia okolo spoločného ťažiska. Aj keď je hviezda tisíckrát ťažšia, trochu sa kolíše.\n\nSpektrografy (ako HARPS či ESPRESSO) merajú tieto posuny čiar k modrej a červenej farbe s presnosťou pod 1 m/s a určujú hmotnosť planéty.',
      en: 'Stars wobble slightly around the star-planet barycenter. High-precision spectrographs track periodic Doppler blueshifts and redshifts to weigh the orbiting planet.',
    },
    terms: [
      { term: { sk: 'Radiálna rýchlosť', en: 'Radial Velocity' }, definition: { sk: 'Zložka pohybu hviezdy smerom k pozorovateľovi alebo od neho meraná Dopplerovým posunom.', en: 'Line-of-sight stellar velocity component measured via Doppler shifts.' } },
    ],
    facts: [
      { sk: 'Spojením hmotnosti (z Dopplerovej metódy) a polomeru (z tranzitov) získame priemernú hustotu — zistíme, či ide o skalu alebo plyn.', en: 'Combining transit radius with Doppler mass yields bulk density (rocky vs gaseous).' },
      { sk: 'Jupiter rozkýva Slnko rýchlosťou približne 12.5 m/s, Zem len o 0.09 m/s.', en: 'Jupiter induces a ~12.5 m/s solar wobble; Earth induces ~9 cm/s.' },
    ],
    practicalTask: { sk: 'Porovnajte hmotnosti a hustoty exoplanét v Encyklopédii.', en: 'Compare rocky vs gaseous exoplanets in the Encyclopedia.' },
    practicalTaskTarget: { page: 'encyklopedia', encyclopediaCategory: 'exoplanety', label: { sk: 'Katalóg exoplanét', en: 'Exoplanet Catalog' } },
    summary: { sk: 'Kombinácia tranzitov a radiálnych rýchlostí odhaľuje vnútornú stavbu vzdialených svetov.', en: 'Radius plus mass reveals whether an exoplanet is rocky, watery, or gaseous.' },
    quiz: [
      {
        question: { sk: 'Čo priamo meria metóda radiálnych rýchlostí na svetle materskej hviezdy?', en: 'What does the radial velocity method measure in starlight?' },
        options: [{ sk: 'Periodický Dopplerov posun spektrálnych čiar hviezdy', en: 'Periodic Doppler shift of stellar spectral lines' }, { sk: 'Zmenu farby planéty v infračervenej oblasti', en: 'Planet IR color' }, { sk: 'Teplotu prstencov', en: 'Ring temperature' }, { sk: 'Elektrický náboj hviezdy', en: 'Stellar charge' }],
        correctIndex: 0,
        explanation: { sk: 'Kývanie hviezdy striedavo posúva spektrálne čiary do modrej a červenej.', en: 'Motion toward/away from Earth shifts spectral lines blueward and redward.' },
      },
      {
        question: { sk: 'Akú základnú vlastnosť planéty určíme, ak poznáme jej hmotnosť (z kývania) aj polomer (z tranzitu)?', en: 'Combining mass and radius lets us calculate what key physical property?' },
        options: [{ sk: 'Priemernú objemovú hustotu (rozlíšenie skaly vs plynu)', en: 'Mean bulk density (rocky vs gaseous composition)' }, { sk: 'Jej názov v latinčine', en: 'Latin name' }, { sk: 'Počet kontinentov', en: 'Continents' }, { sk: 'Ročné obdobia', en: 'Seasons' }],
        correctIndex: 0,
        explanation: { sk: 'Hustota ρ = M / V okamžite odlíši kamenný svet (~5.5 g/cm³) od plynného (~1 g/cm³).', en: 'Density immediately distinguishes dense rock from puffy gas envelopes.' },
      },
      {
        question: { sk: 'Približne akou rýchlosťou rozkolíše naša Zem Slnko pri svojom obehu?', en: 'Roughly how much wobble does Earth induce on the Sun?' },
        options: [{ sk: '100 km/s', en: '100 km/s' }, { sk: 'Len asi 0.09 m/s (tempo pomalej chôdze slimáka)', en: 'About 0.09 m/s (9 cm/s)' }, { sk: '50 m/s', en: '50 m/s' }, { sk: '0 km/s', en: 'Exactly zero' }],
        correctIndex: 1,
        explanation: { sk: 'Detekcia Zeme okolo iných sĺnk vyžaduje spektrografy na hranici centimetrov za sekundu.', en: 'Detecting Earth analogs requires extreme ~10 cm/s precision.' },
      },
    ],
  },
  {
    id: 64,
    courseId: 7,
    fieldId: 'exoplanety',
    title: { sk: 'Priame zobrazovanie a gravitačná mikrošošovka', en: 'Direct Imaging & Gravitational Microlensing' },
    intro: { sk: 'Ako vyfotografovať planétu priamo vedľa oslepujúcej hviezdy alebo ju nájsť cez krátky záblesk gravitácie.', en: 'Coronagraph direct imaging of young giants and microlensing detection of distant worlds.' },
    objectives: [
      { sk: 'Poznať princíp koronografu na zakrytie hviezdy.', en: 'Explain stellar coronagraphy.' },
      { sk: 'Pochopiť ako gravitačná mikrošošovka nájde chladné planéty ďaleko od hviezd.', en: 'Understand microlensing sensitivity to wide/free-floating planets.' },
    ],
    content: {
      sk: 'Vidieť planétu priamo vedľa hviezdy je ako snažiť sa rozoznať svätojánsku mušku vedľa reflektoru štadióna. Koronograf blokuje priame svetlo hviezdy a v infračervenej oblasti tak možno priamo vyfotografovať mladé horúce planéty (napr. sústavu HR 8799).\n\nGravitačná mikrošošovka zase odhaľuje planéty podľa krátkeho zosilnenia jasu náhodne zosúladenej hviezdy v pozadí.',
      en: 'Coronagraphs block glare to image young IR planets like HR 8799, while microlensing spots distant/cold worlds via brief gravitational brightness spikes.',
    },
    terms: [
      { term: { sk: 'Koronograf', en: 'Coronagraph' }, definition: { sk: 'Optická maska v ďalekohľade blokujúca oslepujúci kotúč hviezdy, aby vynikli blízke slabé planéty.', en: 'Optical mask suppressing host starlight to reveal faint nearby planets.' } },
    ],
    facts: [
      { sk: 'Sústava HR 8799 má štyri obrie planéty zachytené v časozbernom pohybe okolo hviezdy.', en: 'HR 8799’s four giant planets have been filmed orbiting in multi-year sequences.' },
      { sk: 'Mikrošošovka dokáže zachytiť aj tzv. bludné planéty (rogue planets) putujúce bez vlastnej hviezdy.', en: 'Microlensing is uniquely sensitive to free-floating rogue planets.' },
    ],
    practicalTask: { sk: 'Vyhľadajte exoplanéty v Encyklopédii a porovnajte metódy objavu.', en: 'Browse Exoplanets in the Encyclopedia to compare discovery methods.' },
    practicalTaskTarget: { page: 'encyklopedia', encyclopediaCategory: 'exoplanety', label: { sk: 'Metódy objavu', en: 'Discovery Methods' } },
    summary: { sk: 'Každá detekčná metóda najlepšie vidí iný typ exoplanét v rôznych vzdialenostiach.', en: 'Different exoplanet detection techniques complement one another across orbital separations.' },
    quiz: [
      {
        question: { sk: 'Akú funkciu plní koronograf pri priamom fotografovaní exoplanét?', en: 'What is the role of a coronagraph in direct exoplanet imaging?' },
        options: [{ sk: 'Zacláňa jasný obraz materskej hviezdy, aby neprežiarila slabú planétu', en: 'Blocks glaring host starlight so faint nearby planets appear' }, { sk: 'Meria rýchlosť vetra', en: 'Measures wind' }, { sk: 'Pridáva umelé farby', en: 'Adds colors' }, { sk: 'Zväčšuje Mesiac', en: 'Magnifies Moon' }],
        correctIndex: 0,
        explanation: { sk: 'Bez potlačenia svetla hviezdy by bol signál planéty úplne utopený v odlesku.', en: 'Without starlight suppression, planetary photons drown in diffraction glare.' },
      },
      {
        question: { sk: 'Aký typ telies dokáže objaviť gravitačná mikrošošovka na rozdiel od tranzitov?', en: 'What unique exoplanets can microlensing find?' },
        options: [{ sk: 'Aj veľmi chladné vzdialené alebo bludné planéty bez hviezdy', en: 'Cold wide-orbit planets and free-floating rogue planets' }, { sk: 'Iba vnútorné kométy', en: 'Inner comets' }, { sk: 'Len Mesiac', en: 'Only the Moon' }, { sk: 'Iba Slnko', en: 'Only the Sun' }],
        correctIndex: 0,
        explanation: { sk: 'Zosilnenie závisí iba od hmotnosti telesa, nie od jeho svetla či blízkosti hviezdy.', en: 'Gravitational magnification needs no light from the lensing planet.' },
      },
      {
        question: { sk: 'Ktoré planéty sa najľahšie fotografujú priamo koronografom?', en: 'Which planets are easiest to directly image?' },
        options: [{ sk: 'Mladé, stále horúce obrie planéty obiehajúce ďaleko od hviezdy v IR pásme', en: 'Young, still-warm giant planets on wide orbits in infrared' }, { sk: 'Studené malé planétky tesne pri Slnku', en: 'Cold rocks touching stars' }, { sk: 'Čierne diery veľkosti atómu', en: 'Micro black holes' }, { sk: 'Kremíkový prach', en: 'Dust' }],
        correctIndex: 0,
        explanation: { sk: 'V infračervenom svetle mladé obry žiaria teplom zo svojho vzniku a sú uhlovo ďalej od hviezdy.', en: 'Young wide-separation giants glow warmly in infrared light.' },
      },
    ],
  },
  {
    id: 65,
    courseId: 7,
    fieldId: 'exoplanety',
    title: { sk: 'Obývateľná zóna (Zlatovláskina zóna) hviezd', en: 'The Circumstellar Habitable Zone' },
    intro: { sk: 'Kde okolo hviezdy môže na povrchu kamennej planéty existovať tekutá voda.', en: 'Calculating where stellar flux supports stable surface liquid water.' },
    objectives: [
      { sk: 'Poznať závislosť obývateľnej zóny od svietivosti materskej hviezdy.', en: 'Scale habitable zone distances with stellar luminosity.' },
      { sk: 'Zvážiť úlohu skleníkového efektu a atmosféry (Venuša vs Mars).', en: 'Factor in greenhouse atmospheres and tidal locking.' },
    ],
    content: {
      sk: 'Konzervatívna obývateľná zóna vymedzuje pás vzdialeností, kde pri vhodnom tlaku atmosféry môže na povrchu planéty dlhodobo existovať kvapalná voda (~0.95 až ~1.67 AU okolo Slnka).\n\nPri chladných červených trpaslíkoch leží zóna tak blízko, že planéty sú často gravitačne viazané jednou pologuľou k hviezde.',
      en: 'The habitable zone marks where surface liquid water can persist given a suitable atmosphere (~0.95–1.67 AU around the Sun, much closer around cool M dwarfs).',
    },
    terms: [
      { term: { sk: 'Obývateľná zóna', en: 'Habitable Zone' }, definition: { sk: 'Rozsah vzdialeností od hviezdy umožňujúci prítomnosť kvapalnej vody na povrchu planéty.', en: 'Orbital band where stellar irradiance allows stable surface liquid water.' } },
    ],
    facts: [
      { sk: 'Venuša dostáva priveľa tepla a jej silný skleníkový efekt CO₂ udržuje ~465 °C.', en: 'Venus’s dense CO₂ greenhouse drives temperatures to ~465 °C.' },
      { sk: 'Viac než jedna planéta sústavy TRAPPIST-1 leží v jej kompaktnej obývateľnej zóne.', en: 'Several Earth-sized TRAPPIST-1 planets sit inside its habitable zone.' },
    ],
    practicalTask: { sk: 'Skontrolujte podmienku obývateľnej zóny v simulátore Exoplanét.', en: 'Test habitable zone boundaries in Orion Lab’s Exoplanet simulator.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Obývateľná zóna', en: 'HZ Simulator' } },
    summary: { sk: 'Obývateľná zóna je nevyhnutnou, nie však jedinou podmienkou pre vznik života.', en: 'Habitable zone location is a helpful starting point, not a guarantee of life.' },
    quiz: [
      {
        question: { sk: 'Čo definuje klasickú „obývateľnú zónu“ okolo hviezdy?', en: 'What defines the classic circumstellar habitable zone?' },
        options: [{ sk: 'Vzdialenosť, kde teplota dovoľuje existenciu tekutej vody na povrchu kamennej planéty', en: 'Orbital zone permitting stable surface liquid water' }, { sk: 'Zónu výskytu zelených lesov', en: 'Forest zone' }, { sk: 'Oblasť bez meteoritov', en: 'Meteorite-free zone' }, { sk: 'Miesto s nulovou gravitáciou', en: 'Zero gravity' }],
        correctIndex: 0,
        explanation: { sk: 'Kvapalná voda je kľúčovým rozpúšťadlom pre známu biochémiu.', en: 'Liquid water is the foundational solvent for life as we know it.' },
      },
      {
        question: { sk: 'Kde leží obývateľná zóna chladného červeného trpaslíka (napr. Proxima Centauri) v porovnaní so Slnkom?', en: 'Where is a cool red dwarf’s habitable zone relative to the Sun’s?' },
        options: [{ sk: 'Oveľa bližšie k hviezde (často už vo vzdialenosti menšej než dráha Merkúra)', en: 'Much closer to the star, often inside Mercury’s distance' }, { sk: 'Až za Plutom', en: 'Past Pluto' }, { sk: 'V rovnakej vzdialenosti 1 AU', en: 'Always 1 AU' }, { sk: 'Nemá ju', en: 'None exists' }],
        correctIndex: 0,
        explanation: { sk: 'Nízka svietivosť hviezdy vyžaduje bližšiu dráhu na zachovanie príjemnej teploty.', en: 'Faint stellar output brings the temperate zone inward.' },
      },
      {
        question: { sk: 'Prečo môže mať planéta vnútri obývateľnej zóny nehostinný povrch?', en: 'Why can a planet inside the habitable zone still be uninhabitable?' },
        options: [{ sk: 'Chýbajúca alebo extrémne hustá skleníková atmosféra či časté erupcie hviezdy', en: 'Stripped atmosphere, runaway greenhouse, or violent stellar flares' }, { sk: 'Príliš rýchlo svieti', en: 'Shines too bright' }, { sk: 'Nemá krátery', en: 'No craters' }, { sk: 'Je guľatá', en: 'Spherical shape' }],
        correctIndex: 0,
        explanation: { sk: 'Atmosféra, magnetické pole a stabilita hviezdy sú rovnako rozhodujúce.', en: 'Atmosphere retention and host-star stability matter hugely.' },
      },
    ],
  },
  {
    id: 66,
    courseId: 7,
    fieldId: 'exoplanety',
    title: { sk: 'Super-Zeme, mini-Neptúny a exotické svety', en: 'Super-Earths, Mini-Neptunes & Exotic Worlds' },
    intro: { sk: 'Najbežnejšie typy planét v našej galaxii, ktoré v Slnečnej sústave chýbajú.', en: 'Exploring the most common planet sizes in the Milky Way.' },
    objectives: [
      { sk: 'Poznať polomerovú priepasť (~1.5–2 R_Zeme) medzi skalami a vodíkovými obálkami.', en: 'Recognize the Fulton radius gap (~1.5–2 R⊕).' },
      { sk: 'Opísať lávové svety a vodné oceánske planéty.', en: 'Describe lava worlds and potential hycean/ocean worlds.' },
    ],
    content: {
      sk: 'Štatistika družice Kepler priniesla prekvapenie: najčastejšie známe exoplanéty majú veľkosť medzi Zemou a Neptúnom (1.2 až 3.5 R⊕), hoci v našej sústave sa nevyskytuje ani jediná.\n\nKamenné planéty do ~1.6 R⊕ označujeme ako super-Zeme, väčšie s hrubou plynovou obálkou ako mini-Neptúny.',
      en: 'Kepler revealed planets sized between Earth and Neptune are the galaxy’s most common types—rocky Super-Earths below ~1.6 R⊕ and volatile-rich Mini-Neptunes above.',
    },
    terms: [
      { term: { sk: 'Super-Zem', en: 'Super-Earth' }, definition: { sk: 'Exoplanéta s hmotnosťou väčšou než Zem (zvyčajne 1.2–10 M⊕), ale menšou než ľadoví obri.', en: 'Exoplanet more massive than Earth yet smaller/lighter than Neptune.' } },
    ],
    facts: [
      { sk: 'Na planéte 55 Cancri e blízko hviezdy dosahuje teplota dennej strany cez 2 000 K (oceány magmy).', en: '55 Cancri e’s dayside exceeds 2,000 K—a likely molten-lava world.' },
      { sk: 'Medzera vo veľkosti okolo 1.7 R⊕ (Fultonova priepasť) súvisí s odfúknutím plynového obalu hviezdnym žiarením.', en: 'Photoevaporation carves a radius valley around ~1.7 Earth radii.' },
    ],
    practicalTask: { sk: 'Nájdite v Encyklopédii 55 Cancri e alebo K2-18b.', en: 'Inspect 55 Cancri e and K2-18b in Orion Encyclopedia.' },
    practicalTaskTarget: { page: 'encyklopedia', encyclopediaCategory: 'exoplanety', label: { sk: 'Svet exoplanét', en: 'Exotic Worlds' } },
    summary: { sk: 'Naša Slnečná sústava nemá planéty medzi Zemou a Uránom, hoci inde v galaxii prevládajú.', en: 'Super-Earths and Mini-Neptunes dominate galactic demographics.' },
    quiz: [
      {
        question: { sk: 'Ktorá trieda planét chýba v našej Slnečnej sústave, no patrí medzi najčastejšie v okolí iných hviezd?', en: 'Which common exoplanet size class is absent from our Solar System?' },
        options: [{ sk: 'Super-Zeme a mini-Neptúny (veľkosť medzi Zemou a Neptúnom)', en: 'Super-Earths and Mini-Neptunes' }, { sk: 'Kamenné mesiace', en: 'Moons' }, { sk: 'Plynní obri typu Jupitera', en: 'Jupiter-sized giants' }, { sk: 'Trpasličie planéty', en: 'Dwarf planets' }],
        correctIndex: 0,
        explanation: { sk: 'Medzi 1 R⊕ (Zem) a 3.9 R⊕ (Neptún) u nás neleží žiadna planéta.', en: 'Our Solar System jumps cleanly from Earth (1 R⊕) to Uranus/Neptune (~4 R⊕).' },
      },
      {
        question: { sk: 'Čo spôsobuje úbytok plynných obálok menších planét tesne pri hviezde (Fultonova medzera)?', en: 'What sculpts the ~1.7 R⊕ radius valley between Super-Earths and Mini-Neptunes?' },
        options: [{ sk: 'Fotoevaporácia — intenzívne žiarenie hviezdy odfúkne ľahkú vodíkovú atmosféru', en: 'Photoevaporation stripping light H/He envelopes' }, { sk: 'Slnečné zatmenia', en: 'Eclipses' }, { sk: 'Dopad asteroidov z Marsu', en: 'Mars asteroids' }, { sk: 'Zmrznutie oceánov', en: 'Freezing oceans' }],
        correctIndex: 0,
        explanation: { sk: 'Silné röntgenové a UV žiarenie mladej hviezdy odparí tenšie obálky.', en: 'Young stellar XUV irradiation blows off lightweight gas envelopes.' },
      },
      {
        question: { sk: 'Ako by sme zhruba charakterizovali typickú „Super-Zem“?', en: 'How is a typical Super-Earth defined?' },
        options: [{ sk: 'Kamenný alebo oceánsky svet o niečo väčší a hmotnejší než Zem', en: 'Rocky or water-rich planet larger/heavier than Earth' }, { sk: 'Hviezda typu Slnka', en: 'Sun-like star' }, { sk: 'Plynná hmlovina', en: 'Nebula' }, { sk: 'Červený obr', en: 'Red giant' }],
        correctIndex: 0,
        explanation: { sk: 'Hmotnosť je zvyčajne 1.5 až 8 hmotností Zeme bez obrej vodíkovej atmosféry.', en: 'Mass roughly ~1.5–8 M⊕, predominantly dense rock/water.' },
      },
    ],
  },
  {
    id: 67,
    courseId: 7,
    fieldId: 'exoplanety',
    title: { sk: 'Transmisná spektroskopia atmosfér (JWST)', en: 'Atmospheric Transmission Spectroscopy (JWST)' },
    intro: { sk: 'Ako svetlo prechádzajúce tenkým okrajom atmosféry prezrádza molekuly vodnej pary, CO₂ a metánu.', en: 'Decoding exoplanet atmospheric chemistry during starlight transit.' },
    objectives: [
      { sk: 'Pochopiť princíp transmisnej spektroskopie počas tranzitu.', en: 'Explain how starlight filtering through planet limbs imprints absorption lines.' },
      { sk: 'Poznať prvé objavy CO₂, SO₂ a CH₄ ďalekohľadom JWST.', en: 'Recall JWST molecular detections like CO₂ and SO₂.' },
    ],
    content: {
      sk: 'Počas tranzitu prenikne nepatrný zlomok hviezdneho svetla prstencom atmosféry okolo okraja planéty. Rôzne molekuly (H₂O, CO₂, CH₄, Na) pohlcujú konkrétne infračervené vlnové dĺžky, takže planéta vyzerá v danej farbe nepatrne väčšia.\n\nJWST takto odhalil oxid uhličitý a oxid siričitý v atmosfére WASP-39b.',
      en: 'During transit, starlight filters through the planet’s limb. Molecular absorption makes the planet appear fractionally larger at resonant wavelengths—allowing JWST to detect H₂O, CO₂, CH₄, and SO₂.',
    },
    terms: [
      { term: { sk: 'Transmisná spektroskopia', en: 'Transmission Spectroscopy' }, definition: { sk: 'Analýza absorpčných čiar v svetle hviezdy prefiltrovanom cez atmosféru tranzitujúcej planéty.', en: 'Measuring wavelength-dependent transit depth caused by planetary atmospheric absorption.' } },
    ],
    facts: [
      { sk: 'Chemické zloženie atmosféry exoplanét zisťujeme priamo z ich spektrálnych otlačkov bez posielania sond.', en: 'Spectroscopy analyzes alien atmospheres remotely across tens or hundreds of light-years.' },
      { sk: 'Sondy JWST pomohli zachytiť fotochemickú reakciu tvorby SO₂ na WASP-39b.', en: 'JWST detected photochemical sulfur dioxide on hot Saturn WASP-39b.' },
    ],
    practicalTask: { sk: 'Pozrite si analýzu spektier v Laboratóriu Orion.', en: 'Explore blackbody & absorption spectroscopy in Orion Lab.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Spektrá v Lab', en: 'Spectra Lab' } },
    summary: { sk: 'Spektroskopia s JWST mení exoplanéty z bodiek v dátach na svety so skutočným počasím a chémiou.', en: 'Transmission spectroscopy transforms exoplanets from dots into chemical worlds.' },
    quiz: [
      {
        question: { sk: 'Ako zisťujeme prítomnosť vody alebo CO₂ v atmosfére tranzitujúcej exoplanéty?', en: 'How do astronomers identify water or CO₂ in a transiting exoplanet atmosphere?' },
        options: [{ sk: 'Podľa toho, ktoré vlnové dĺžky svetla atmosféra pohlcuje počas prechodu pred hviezdou', en: 'By wavelength-specific light absorption during transit' }, { sk: 'Optickým zoomom na stromy', en: 'Optical zoom' }, { sk: 'Poslaním rakety za 100 rokov', en: 'Rockets' }, { sk: 'Podľa tvaru súhvezdia', en: 'Constellation shape' }],
        correctIndex: 0,
        explanation: { sk: 'Plyny v okrajovej vrstve atmosféry selektívne blokujú určité infračervené farby.', en: 'Atmospheric molecules selectively absorb characteristic IR wavelengths.' },
      },
      {
        question: { sk: 'Ktorý vesmírny ďalekohľad je dnes kľúčový pre citlivú infračervenú spektroskopiu atmosfér exoplanét?', en: 'Which space telescope currently leads IR exoplanet atmospheric spectroscopy?' },
        options: [{ sk: 'Vesmírny ďalekohľad Jamesa Webba (JWST)', en: 'James Webb Space Telescope (JWST)' }, { sk: 'Sputnik 1', en: 'Sputnik 1' }, { sk: 'Bresser 130/650', en: 'Bresser 130/650' }, { sk: 'Voyager 1', en: 'Voyager 1' }],
        correctIndex: 0,
        explanation: { sk: 'Veľké 6.5 m zlaté zrkadlo a IR spektrografy JWST odhaľujú molekuly s nebývalou citlivosťou.', en: 'JWST’s 6.5 m IR mirror and spectrographs reveal atmospheric molecules.' },
      },
      {
        question: { sk: 'Prečo vyzerá planéta pri určitých vlnových dĺžkach ako o čosi väčšia počas tranzitu?', en: 'Why does a planet’s apparent transit radius increase slightly at certain wavelengths?' },
        options: [{ sk: 'Atmosférické plyny sú pri daných vlnových dĺžkach nepriehľadné a pridávajú sa k tieňu planéty', en: 'Atmospheric gases become opaque at absorption bands, casting a larger shadow' }, { sk: 'Planéta fyzicky rastie', en: 'Planet grows physically' }, { sk: 'Zväčšuje sa Mesiac', en: 'Moon grows' }, { sk: 'Chyba batérie', en: 'Battery error' }],
        correctIndex: 0,
        explanation: { sk: 'Pohlcujúca atmosféra rozširuje efektívny priemer tieňa pri svojej rezonančnej farbe.', en: 'Opaque gas layers effectively enlarge the occulting disk at those bands.' },
      },
    ],
  },
  {
    id: 68,
    courseId: 7,
    fieldId: 'astrobiologia',
    title: { sk: 'Astrobiológia a podpovrchové oceány našej sústavy', en: 'Astrobiology & Subsurface Oceans' },
    intro: { sk: 'Prečo život nemusí žiť len na povrchu planét, ale aj v temných oceánoch pod ľadom Európy či Enceladu.', en: 'Exploring tidal-heated liquid oceans beneath icy moons Europa and Enceladus.' },
    objectives: [
      { sk: 'Poznať príklady extrémofilov na Zemi ako analógy vesmírneho života.', en: 'Connect terrestrial extremophiles to alien habitats.' },
      { sk: 'Vysvetliť slapový ohrev oceánov na mesiaci Európa a Enceladus.', en: 'Explain tidal heating maintaining icy moon oceans.' },
    ],
    content: {
      sk: 'Moderná astrobiológia rozšírila hľadanie života aj za klasickú obývateľnú zónu. Pod hrubým ľadom Jupiterovho mesiaca Európa a Saturnovho mesiaca Enceladus udržiavajú slapové sily obrovské globálne oceány slanej kvapalnej vody.\n\nSonda Cassini dokonca preletela priamo cez vodné gejzíry Enceladu a našla v nich organické molekuly a vodík.',
      en: 'Tidal flexing heats liquid oceans beneath icy crusts on Europa and Enceladus. Cassini flew through Enceladus’s water plumes, detecting salts and organic molecules.',
    },
    terms: [
      { term: { sk: 'Slapový ohrev', en: 'Tidal Heating' }, definition: { sk: 'Vnútorné zohrievanie telesa deformáciou hornín pri eliptickom obehu v silnej gravitácii.', en: 'Internal friction generated by orbital tidal flexing.' } },
    ],
    facts: [
      { sk: 'Misia NASA Europa Clipper skúma hrúbku ľadovej kôry a chemické zloženie oceánu Európy.', en: 'NASA’s Europa Clipper investigates Europa’s ice shell and subsurface ocean habitability.' },
      { sk: 'Na Zemi pri hlbokomorských sopečných prieduchoch žijú ekosystémy úplne bez slnečného svetla (chemosyntéza).', en: 'Deep-sea hydrothermal vents sustain thriving ecosystems without sunlight.' },
    ],
    practicalTask: { sk: 'Preštudujte si odbor Astrobiológia v sekcii Študijné odbory.', en: 'Inspect the Astrobiology field profile in Study Fields.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'fields', label: { sk: 'Odbor Astrobiológia', en: 'Astrobiology Field' } },
    summary: { sk: 'Voda, zdroj energie a organické prvky sa nachádzajú na viacerých miestach našej sústavy.', en: 'Liquid water, chemistry, and geothermal energy coexist inside icy outer moons.' },
    quiz: [
      {
        question: { sk: 'Aký zdroj energie udržuje tekutý oceán pod ľadom mesiacov Európa a Enceladus ďaleko od Slnka?', en: 'What keeps subsurface oceans liquid on Europa and Enceladus far from the Sun?' },
        options: [{ sk: 'Slapové sily (slapový ohrev) pri obehu okolo obrov Jupiteru a Saturnu', en: 'Tidal flexing and friction from orbiting giant planets' }, { sk: 'Silný skleníkový efekt zo Slnka', en: 'Solar heating' }, { sk: 'Horenie kyslíka na povrchu', en: 'Surface fire' }, { sk: 'Laser zo Zeme', en: 'Earth lasers' }],
        correctIndex: 0,
        explanation: { sk: 'Gravitačné ťahanie v rezonančných eliptických dráhach neustále miesi vnútro mesiacov.', en: 'Resonant eccentric orbits flex interiors and generate geothermal heat.' },
      },
      {
        question: { sk: 'Čo dokázala sonda Cassini priamo v gejzíroch striekajúcich z mesiaca Enceladus?', en: 'What did the Cassini probe sample inside Enceladus’s plumes?' },
        options: [{ sk: 'Vodný ľad, soli, molekulárny vodík a jednoduché organické látky', en: 'Water ice, salts, molecular hydrogen, and organic compounds' }, { sk: 'Živé ryby', en: 'Fish' }, { sk: 'Tekuté železo', en: 'Molten iron' }, { sk: 'Atmosféru Marsu', en: 'Martian air' }],
        correctIndex: 0,
        explanation: { sk: 'Prítomnosť H₂ a solí naznačuje hydrotermálnu aktivitu na morskom dne.', en: 'Salts and H₂ point to active seafloor hydrothermal reactions.' },
      },
      {
        question: { sk: 'Čo sú tzv. extrémofily na Zemi z pohľadu astrobiológie?', en: 'Why are terrestrial extremophiles important for astrobiology?' },
        options: [{ sk: 'Mikroorganizmy prežívajúce extrémny tlak, mráz, žiarenie či absenciu svetla', en: 'Organisms thriving in extreme cold, pressure, radiation, or darkness' }, { sk: 'Obrie ryby v rieke', en: 'River fish' }, { sk: 'Špeciálny druh ďalekohľadu', en: 'Telescope class' }, { sk: 'Prach v prstencoch', en: 'Ring dust' }],
        correctIndex: 0,
        explanation: { sk: 'Ukazujú, aké široké spektrum prostredí dokáže hostiť život.', en: 'Extremophiles broaden the range of potentially habitable cosmic niches.' },
      },
    ],
  },
  {
    id: 69,
    courseId: 7,
    fieldId: 'astrobiologia',
    title: { sk: 'Biosignatúry a rovnováha atmosférických plynov', en: 'Biosignatures & Atmospheric Disequilibrium' },
    intro: { sk: 'Ako vedecky rozoznať biologickú stopu od bežnej neživej geochémie na planéte.', en: 'Distinguishing genuine atmospheric biosignatures from abiotic geological mimics.' },
    objectives: [
      { sk: 'Poznať pojem chemická nerovnováha (napr. O₂ + CH₄ súčasne).', en: 'Recognize atmospheric chemical disequilibrium (O₂ + CH₄).' },
      { sk: 'Vysvetliť riziko falošne pozitívnych signálov kyslíka.', en: 'Critically evaluate abiotic false-positive oxygen.' },
    ],
    content: {
      sk: 'Biosignatúra je merateľný plyn, štruktúra alebo jav, ktorého najpresvedčivejším vysvetlením je prítomnosť života. Na Zemi koexistujú kyslík (O₂) a metán (CH₄) — bez neustáleho biologického dopĺňania by sa navzájom rýchlo zničili.\n\nVeda však musí starostlivo vylúčiť aj neživé falošné poplachy.',
      en: 'A biosignature points robustly toward biology—such as simultaneous atmospheric O₂ and CH₄ in chemical disequilibrium—after carefully ruling out abiotic photochemical mimics.',
    },
    uncertaintyNote: {
      sk: 'Žiadny mimozemský život ani jednoznačná biosignatúra mimo Zeme neboli dodnes vedecky potvrdené — každé predbežné zistenie si vyžaduje nezávislé overenie.',
      en: 'No extraterrestrial life or confirmed biosignature has yet been verified beyond Earth.',
    },
    terms: [
      { term: { sk: 'Biosignatúra', en: 'Biosignature' }, definition: { sk: 'Prvok, molekula alebo spektrálny podpis, ktorého prítomnosť svedčí o biologických procesoch.', en: 'Observable gas, surface feature, or spectrum indicative of life.' } },
    ],
    facts: [
      { sk: 'Samotný kyslík môže vzácne vzniknúť aj rozkladom vody intenzívnym UV žiarením bez rastlín.', en: 'Abiotic UV water photolysis can sometimes accumulate false-positive O₂.' },
      { sk: 'Kombinácia viacerých plynov (napr. O₂ + N₂O + CH₄) znižuje riziko omylu.', en: 'Concurrent detection of multiple disequilibrium gases lowers false-positive risk.' },
    ],
    practicalTask: { sk: 'Navrhnite hypotézu detekcie biosignatúr v sekcii Vedecké projekty.', en: 'Draft a biosignature hypothesis in Research Projects.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'projects', label: { sk: 'Vedecký projekt', en: 'Research Project' } },
    summary: { sk: 'Mimoriadne tvrdenia o živote vo vesmíre vyžadujú mimoriadne spoľahlivé viackanálové dôkazy.', en: 'Detecting alien life demands stringent exclusion of abiotic alternatives.' },
    quiz: [
      {
        question: { sk: 'Prečo je súčasná prítomnosť kyslíka (O₂) a metánu (CH₄) v atmosfére Zeme silnou biosignatúrou?', en: 'Why is simultaneous O₂ and CH₄ a strong atmospheric biosignature?' },
        options: [{ sk: 'Oba plyny spolu rýchlo reagujú, takže ich musí neustále dopĺňať život', en: 'They destroy each other rapidly unless replenished continuously by life' }, { sk: 'Vytvárajú dážď', en: 'Make rain' }, { sk: 'Neovplyvňujú spektrum', en: 'No spectrum effect' }, { sk: 'Vznikajú len v sopečnej láve', en: 'Volcanic only' }],
        correctIndex: 0,
        explanation: { sk: 'Chemická nerovnováha dvoch navzájom reaktívnych plynov ukazuje aktívne biologické zdroje.', en: 'Persistent chemical disequilibrium signals active biological fluxes.' },
      },
      {
        question: { sk: 'Prečo samotné zistenie kyslíka na vzdialenej planéte nemusí automaticky znamenať život?', en: 'Why might O₂ alone be a false-positive biosignature?' },
        options: [{ sk: 'UV žiarenie hviezdy môže rozštiepiť molekuly vody a uvoľniť kyslík bez života', en: 'Intense UV photolysis of water can build O₂ abiotically' }, { sk: 'Kyslík je neviditeľný v spektroskope', en: 'Invisible' }, { sk: 'Planéty nemajú atmosféru', en: 'No air' }, { sk: 'Kyslík prilieta z čiernej diery', en: 'From black holes' }],
        correctIndex: 0,
        explanation: { sk: 'Ľahký vodík unikne do vesmíru a zostane neživý kyslík.', en: 'Hydrogen escapes to space leaving abiotic residual oxygen behind.' },
      },
      {
        question: { sk: 'Potvrdila súčasná veda už jednoznačnú prítomnosť mimozemského života mimo Zeme?', en: 'Has science confirmed unambiguous life outside Earth so far?' },
        options: [{ sk: 'Áno, na Mesiaci', en: 'Yes, on the Moon' }, { sk: 'Nie, zatiaľ skúmame obývateľné prostredia a hľadáme prvé spoľahlivé dôkazy', en: 'No—active searches continue for verified evidence' }, { sk: 'Áno, na Jupiteri v roku 1980', en: 'Yes, 1980' }, { sk: 'Život nemôže existovať nikde vo vesmíre', en: 'Impossible anywhere' }],
        correctIndex: 1,
        explanation: { sk: 'Zatiaľ poznáme množstvo priaznivých svetov, no bez potvrdeného objavu života.', en: 'Many habitable candidates exist, yet life elsewhere remains unconfirmed.' },
      },
    ],
  },
  {
    id: 70,
    courseId: 7,
    fieldId: 'astrobiologia',
    title: { sk: 'Drakeova rovnica, Fermiho paradox a rádiové hľadanie SETI', en: 'Drake Equation, Fermi Paradox & SETI' },
    intro: { sk: 'Ako odhadnúť počet komunikujúcich civilizácií v Mliečnej ceste a prečo sme zatiaľ nezachytili žiadny signál.', en: 'Estimating technological civilizations and examining radio/optical SETI.' },
    objectives: [
      { sk: 'Poznať faktory Drakeovej rovnice ako štruktúrovaný rámec odhadu.', en: 'Understand the Drake equation as a heuristic framework.' },
      { sk: 'Vysvetliť Fermiho paradox a metódy rádiového/optického SETI.', en: 'Discuss the Fermi Paradox and SETI searches.' },
    ],
    content: {
      sk: 'Frank Drake v roku 1961 zapísal rovnicu, ktorá násobí mieru tvorby hviezd, podiel hviezd s planétami, podiel obývateľných svetov a neisté faktory vzniku života, inteligencie a technológie.\n\nFermiho paradox sa pýta: ak je galaxia obrovská a stará, prečo zatiaľ nevidíme zjavné technosignatúry?',
      en: 'Drake’s equation frames factors from star formation to technological longevity, while Fermi’s Paradox highlights the quiet sky despite billions of habitable worlds.',
    },
    terms: [
      { term: { sk: 'Technosignatúra', en: 'Technosignature' }, definition: { sk: 'Merateľný vedecký dôkaz prítomnosti vyspelej technológie (úzkopásmový rádiový signál, laserové pulzy).', en: 'Detectable sign of distant technology such as narrowband radio signals.' } },
    ],
    facts: [
      { sk: 'Z prvých faktorov Drakeovej rovnice dnes už poznáme presné štatistiky planét vďaka misii Kepler.', en: 'Kepler transformed the first planetary factors of Drake’s equation into solid data.' },
      { sk: 'Rádiové signály ľudstva zatiaľ stihli doletieť len do vzdialenosti ~100 svetelných rokov — zlomku galaxie.', en: 'Earth’s radio bubble spans ~100 ly—a tiny dot inside our 105,000-ly Milky Way.' },
    ],
    practicalTask: { sk: 'Opýtajte sa Orion AI učiteľa na aktuálne technosignatúry v astronómii.', en: 'Ask Orion AI Tutor about modern technosignature searches.' },
    practicalTaskTarget: { page: 'orion-academy', academySection: 'ai-teacher', label: { sk: 'Spýtať sa AI učiteľa', en: 'Ask AI Tutor' } },
    summary: { sk: 'Medzihviezdne vzdialenosti a časové škály sú obrovské — hľadanie si žiada vedeckú trpezlivosť.', en: 'Cosmic distances and timescales make patient, rigorous SETI essential.' },
    quiz: [
      {
        question: { sk: 'Aký je hlavný vedecký význam Drakeovej rovnice?', en: 'What is the main scientific purpose of the Drake equation?' },
        options: [{ sk: 'Systematicky rozdeľuje zložité otázky od vzniku hviezd až po trvanie civilizácií', en: 'Organizes factors influencing detectable civilizations into distinct research questions' }, { sk: 'Presne vypočíta dátum kontaktu s presnosťou na deň', en: 'Predicts exact contact date' }, { sk: 'Určuje zväčšenie teleskopu', en: 'Calculates magnification' }, { sk: 'Je to recept na raketové palivo', en: 'Rocket fuel formula' }],
        correctIndex: 0,
        explanation: { sk: 'Neslúži na presné číslo, ale ako zoznam vedeckých problémov od exoplanét po biológiu.', en: 'Many later parameters remain unconstrained; it structures research disciplines.' },
      },
      {
        question: { sk: 'Na aký rozpor poukazuje tzv. Fermiho paradox?', en: 'What question sits at the heart of the Fermi Paradox?' },
        options: [{ sk: 'Rozpor medzi miliardami rokov a biliónmi planét na jednej strane a tichom na druhej strane', en: 'High number of potential worlds vs lack of observed contact/signals' }, { sk: 'Teplotu Merkúra a Neptúna', en: 'Mercury vs Neptune temps' }, { sk: 'Jasnosť M42 a M31', en: 'M42 vs M31 brightness' }, { sk: 'Hmotnosť neutrónu a protónu', en: 'Neutron mass' }],
        correctIndex: 0,
        explanation: { sk: 'Existujú desiatky vedeckých vysvetlení: veľkosť vesmíru, krátke technické fázy či nezachytenie signálu.', en: 'Explanations range from rarity of intelligence to vast galactic distances.' },
      },
      {
        question: { sk: 'Ktorý typ signálu hľadajú projekty rádiového SETI, keďže sa v prírode takmer nevyskytuje?', en: 'What radio feature do SETI searches target as artificial?' },
        options: [{ sk: 'Extrémne úzkopásmové súvislé rádiové vysielanie (len pár Hz široké)', en: 'Ultra-narrowband radio signals' }, { sk: 'Širokopásmový tepelný šum hviezd', en: 'Broadband thermal noise' }, { sk: 'Rádiové búrky Slnka', en: 'Solar bursts' }, { sk: 'CMB 2.7 K žiarenie', en: 'CMB noise' }],
        correctIndex: 0,
        explanation: { sk: 'Prírodné astrofyzikálne procesy vyžarujú širokopásmovo; úzky nosný signál je umelý.', en: 'Natural astrophysical sources emit broadly; narrowband carriers imply technology.' },
      },
    ],
  },
];
