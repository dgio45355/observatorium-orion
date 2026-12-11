import { LocalizedText } from '../../types/academy';

export type LibraryItemCategory = 'textbook' | 'study-material' | 'publication' | 'database' | 'worksheet';

export interface AcademyLibraryItem {
  id: string;
  category: LibraryItemCategory;
  authorOrSource: string;
  level: string;
  title: LocalizedText;
  summary: LocalizedText;
  worksheetPromptSk?: string;
  externalUrl?: string;
}

export interface AcademyFormulaItem {
  id: string;
  name: LocalizedText;
  formula: string;
  variablesSk: string;
  noteSk: string;
}

export interface AcademyGlossaryItem {
  id: string;
  term: LocalizedText;
  definition: LocalizedText;
}

export const ACADEMY_LIBRARY_ITEMS: AcademyLibraryItem[] = [
  {
    id: 'lib-openstax',
    category: 'textbook',
    authorOrSource: 'OpenStax Astronomy 2e',
    level: 'Vysokoškolský úvod',
    title: { sk: 'Astronomy 2e (Kompletná otvorená učebnica)', en: 'OpenStax Astronomy 2e' },
    summary: {
      sk: 'Recenzovaná bezplatná učebnica astronómie od nebeskej mechaniky po modernú kozmológiu.',
      en: 'Peer-reviewed open textbook covering orbits, stars, galaxies, and cosmology.',
    },
    externalUrl: 'https://openstax.org/details/books/astronomy-2e',
  },
  {
    id: 'lib-nasa-science',
    category: 'publication',
    authorOrSource: 'NASA Science',
    level: 'Všetky úrovne',
    title: { sk: 'NASA Universe & Solar System Exploration', en: 'NASA Science Portal' },
    summary: {
      sk: 'Overené vedecké prehľady planét, exoplanét, teleskopov Hubble/JWST a aktuálnych misií.',
      en: 'Authoritative NASA mission briefs, solar system profiles, and astrophysics news.',
    },
    externalUrl: 'https://science.nasa.gov/',
  },
  {
    id: 'lib-esa',
    category: 'publication',
    authorOrSource: 'ESA Science',
    level: 'Stredná – Expert',
    title: { sk: 'Európska vesmírna agentúra — Misie Gaia, Euclid & JWST', en: 'ESA Space Science' },
    summary: {
      sk: 'Výsledky najpresnejšej astrometrickej mapy Mliečnej cesty (Gaia) a kozmologických misií ESA.',
      en: 'Official European Space Agency resources on Gaia astrometry and cosmic surveys.',
    },
    externalUrl: 'https://www.esa.int/directorates/about-us/directorates/science',
  },
  {
    id: 'lib-simbad',
    category: 'database',
    authorOrSource: 'CDS Strasbourg',
    level: 'Odborný výskum',
    title: { sk: 'Astronomická databáza SIMBAD', en: 'SIMBAD Astronomical Database' },
    summary: {
      sk: 'Centrálny svetový register súradníc, paraláx, spektrálnych tried a bibliografie nebeských objektov.',
      en: 'Global astronomical object reference database for coordinates, parallax, and literature.',
    },
    externalUrl: 'https://simbad.cds.unistra.fr/',
  },
  {
    id: 'lib-jpl',
    category: 'database',
    authorOrSource: 'NASA JPL SSD',
    level: 'Výpočtová astronómia',
    title: { sk: 'NASA JPL Solar System Dynamics & Horizons', en: 'NASA JPL Horizons' },
    summary: {
      sk: 'Presné efemeridy planét, asteroidov a komét používané v observatóriách na celom svete.',
      en: 'High-precision ephemerides for planets, moons, asteroids, and comets.',
    },
    externalUrl: 'https://ssd.jpl.nasa.gov/',
  },
  {
    id: 'lib-eso',
    category: 'study-material',
    authorOrSource: 'ESO',
    level: 'Všetky úrovne',
    title: { sk: 'Európske južné observatórium (ESO) — Archív a materiály', en: 'European Southern Observatory' },
    summary: {
      sk: 'Vzdelávacie materiály z najväčších pozemných ďalekohľadov VLT, ALMA a EHT snímok čiernych dier.',
      en: 'Educational archives from VLT, ALMA, and the Event Horizon Telescope.',
    },
    externalUrl: 'https://www.eso.org/public/',
  },
  {
    id: 'lib-sheet-bresser',
    category: 'worksheet',
    authorOrSource: 'Akadémia Orion Arnutovce',
    level: 'Praktické cvičenie',
    title: { sk: 'Pracovný list: Kalibrácia a zväčšenie Newtona 130/650', en: 'Worksheet: 130/650 Telescope Calibration' },
    summary: {
      sk: 'Praktické výpočtové cvičenie pre okuláre 20 mm, 10 mm, 4 mm a 3× Barlow šošovku.',
      en: 'Hands-on optical calculations for 20 mm, 10 mm, and 4 mm eyepieces.',
    },
    worksheetPromptSk: 'Úloha: Vypočítajte výstupnú pupilu pre 10 mm okulár a overte, ktorý objekt dnešnej noci je najvhodnejší.',
  },
  {
    id: 'lib-sheet-transit',
    category: 'worksheet',
    authorOrSource: 'Akadémia Orion Arnutovce',
    level: 'Pokročilý list',
    title: { sk: 'Pracovný list: Odhad polomeru exoplanéty z hĺbky tranzitu', en: 'Worksheet: Exoplanet Radius from Transit Depth' },
    summary: {
      sk: 'Krok za krokom od fotometrického poklesu svetelného toku ΔF/F k pomeru polomerov Rp/R★.',
      en: 'Step-by-step calculation from photometric flux dip to planetary radius ratio.',
    },
    worksheetPromptSk: 'Úloha: Pri hviezde veľkosti Slnka spôsobil tranzit pokles jasu o 0.01 (1 %). Určite pomer Rp/R★.',
  },
];

export const ACADEMY_FORMULA_COLLECTION: AcademyFormulaItem[] = [
  {
    id: 'f-mag',
    name: { sk: 'Zväčšenie ďalekohľadu', en: 'Telescope Magnification' },
    formula: 'M = f_obj / f_ok',
    variablesSk: 'f_obj = ohnisková vzdialenosť objektívu [mm], f_ok = ohnisko okulára [mm]',
    noteSk: 'Pre Bresser 130/650 s 10 mm okulárom: M = 650 / 10 = 65×.',
  },
  {
    id: 'f-kepler3',
    name: { sk: '3. Keplerov zákon (zjednodušený)', en: 'Kepler’s Third Law' },
    formula: 'T² = a³ / M_★',
    variablesSk: 'T = obežná doba [roky], a = veľká polos dráhy [AU], M_★ = hmotnosť hviezdy [M☉]',
    noteSk: 'Platí presne pri M_planéty ≪ M_★.',
  },
  {
    id: 'f-wien',
    name: { sk: 'Wienov posunovací zákon', en: 'Wien’s Displacement Law' },
    formula: 'λ_max · T = 2.898 × 10⁻³ m·K',
    variablesSk: 'λ_max = vlnová dĺžka maxima vyžarovania [m], T = povrchová teplota [K]',
    noteSk: 'Horúce hviezdy (> 10 000 K) majú maximum v UV/modrej, chladné (< 4 000 K) v červenej/IR.',
  },
  {
    id: 'f-stefan',
    name: { sk: 'Stefanov-Boltzmannov zákon pre hviezdu', en: 'Stefan-Boltzmann Luminosity' },
    formula: 'L = 4π · R² · σ · T⁴',
    variablesSk: 'L = svietivosť [W], R = polomer hviezdy [m], σ = 5.67×10⁻⁸ W·m⁻²·K⁻⁴, T = teplota [K]',
    noteSk: 'Zdvojnásobenie teploty pri rovnakom polomere zvýši žiarivý výkon 16-násobne.',
  },
  {
    id: 'f-schwarzschild',
    name: { sk: 'Schwarzschildov polomer (horizont udalostí)', en: 'Schwarzschild Radius' },
    formula: 'R_s = 2 · G · M / c²',
    variablesSk: 'G = gravitačná konštanta, M = hmotnosť objektu [kg], c = rýchlosť svetla',
    noteSk: 'Pre hmotnosť Slnka je R_s ≈ 2.95 km; pre každú slnečnú hmotnosť pribudne ~2.95 km.',
  },
  {
    id: 'f-transit',
    name: { sk: 'Hĺbka tranzitu exoplanéty', en: 'Exoplanet Transit Depth' },
    formula: 'ΔF / F ≈ (R_p / R_★)²',
    variablesSk: 'ΔF/F = relatívny pokles jasnosti hviezdy, R_p = polomer planéty, R_★ = polomer hviezdy',
    noteSk: 'Pre Zem pred Slnkom je pokles len ~0.0084 % (84 ppm), pre Jupiter takmer 1 %.',
  },
];

export const ACADEMY_GLOSSARY_ITEMS: AcademyGlossaryItem[] = [
  {
    id: 'g-au',
    term: { sk: 'Astronomická jednotka (AU)', en: 'Astronomical Unit (AU)' },
    definition: { sk: 'Stredná vzdialenosť Zeme od Slnka, presne definovaná ako 149 597 870.7 km.', en: 'Mean Earth–Sun distance, defined as 149,597,870.7 km.' },
  },
  {
    id: 'g-ly',
    term: { sk: 'Svetelný rok (ly)', en: 'Light-Year (ly)' },
    definition: { sk: 'Jednotka vzdialenosti (nie času!), ktorú svetlo vo vákuu prejde za jeden juliánsky rok (~9.461 × 10¹² km).', en: 'Unit of distance light travels in vacuum in one Julian year (~9.461 × 10¹² km).' },
  },
  {
    id: 'g-parsec',
    term: { sk: 'Parsek (pc)', en: 'Parsec (pc)' },
    definition: { sk: 'Vzdialenosť, z ktorej má polomer zemskej dráhy (1 AU) uhlový rozmer 1 oblúkovej sekundy (≈ 3.2616 ly).', en: 'Distance at which 1 AU subtends 1 arcsecond (≈ 3.2616 ly).' },
  },
  {
    id: 'g-bortle',
    term: { sk: 'Bortleova stupnica', en: 'Bortle Scale' },
    definition: { sk: 'Deväťstupňová stupnica svetelného znečistenia nočnej oblohy (1 = najtmavšia prírodná obloha, 9 = centrum veľkomesta; Arnutovce ≈ trieda 4).', en: 'Nine-level numeric scale measuring night sky darkness from 1 (darkest) to 9 (inner city).' },
  },
  {
    id: 'g-seeing',
    term: { sk: 'Atmosférický seeing', en: 'Atmospheric Seeing' },
    definition: { sk: 'Miera pokoja a optickej stability zemskej atmosféry, ktorá určuje ostrosť detailov planét a Mesiaca v teleskope.', en: 'Optical steadiness of Earth’s atmosphere limiting sharp planetary detail.' },
  },
  {
    id: 'g-pupil',
    term: { sk: 'Výstupná pupila', en: 'Exit Pupil' },
    definition: { sk: 'Priemer svetelného zväzku vystupujúceho z okulára (D / M). Pre maximálne využitie svetla v noci nemá presiahnuť ~7 mm.', en: 'Diameter of the beam leaving the eyepiece (D / M).' },
  },
  {
    id: 'g-hr',
    term: { sk: 'H-R diagram', en: 'H-R Diagram' },
    definition: { sk: 'Hertzsprungov-Russellov graf závislosti svietivosti hviezd od ich povrchovej teploty či spektrálnej triedy.', en: 'Plot of stellar luminosity against surface temperature.' },
  },
  {
    id: 'g-redshift',
    term: { sk: 'Kozmologický červený posun (z)', en: 'Cosmological Redshift' },
    definition: { sk: 'Predĺženie vlnovej dĺžky svetla zo vzdialených galaxií spôsobené rozpínaním samotného priestoru.', en: 'Stretching of light wavelength due to expansion of spacetime.' },
  },
];
