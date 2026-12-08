import { LocalizedText } from '../../types/academy';

export type LibraryItemCategory =
  | 'textbook'
  | 'study-material'
  | 'article'
  | 'publication'
  | 'database'
  | 'worksheet';

export interface AcademyLibraryItem {
  id: string;
  category: LibraryItemCategory;
  fieldId: string;
  title: LocalizedText;
  authorOrSource: string;
  level: 'Základná' | 'Rozšírená' | 'Odborná';
  summary: LocalizedText;
  externalUrl?: string;
  isVerifiedExternal?: boolean;
  worksheetPromptSk?: string;
}

export interface FormulaEntry {
  id: string;
  fieldId: string;
  name: LocalizedText;
  formula: string;
  variablesSk: string;
  noteSk: string;
}

export interface GlossaryEntry {
  id: string;
  fieldId: string;
  term: LocalizedText;
  definition: LocalizedText;
}

export const ACADEMY_LIBRARY_ITEMS: AcademyLibraryItem[] = [
  {
    id: 'lib-tb-1',
    category: 'textbook',
    fieldId: 'slnecna-sustava',
    title: { sk: 'Úvod do Slnečnej sústavy a planetárnej vedy', en: 'Introduction to the Solar System & Planetary Science' },
    authorOrSource: 'Akadémia Orion · Učebnica 01',
    level: 'Základná',
    summary: { sk: 'Prehľad terestriálnych planét, obrov, mesiacov, Keplerových zákonov a malých telies vrátane príkladov pozorovania.', en: 'Overview of terrestrial planets, giants, moons, Kepler laws, and small bodies.' },
  },
  {
    id: 'lib-tb-2',
    category: 'textbook',
    fieldId: 'astrofyzika',
    title: { sk: 'Základy astrofyziky: Žiarenie, spektrá a hviezdna štruktúra', en: 'Astrophysics Foundations: Radiation, Spectra & Stellar Structure' },
    authorOrSource: 'Akadémia Orion · Učebnica 02',
    level: 'Odborná',
    summary: { sk: 'Planckovo žiarenie, Wienov a Stefanov-Boltzmannov zákon, absorpčné spektrálne čiary a termojadrová rovnováha hviezd.', en: 'Blackbody radiation, spectral lines, and stellar hydrostatic equilibrium.' },
  },
  {
    id: 'lib-tb-3',
    category: 'textbook',
    fieldId: 'astronomicka-technika',
    title: { sk: 'Príručka pozorovateľa: Newton 130/650 EQ3 a optika v praxi', en: 'Observer Handbook: Newtonian 130/650 EQ3 Optics' },
    authorOrSource: 'Observatórium Orion – Arnutovce',
    level: 'Rozšírená',
    summary: { sk: 'Polárne ustavenie, kolimácia, výber okulárov, výstupná pupila, bezpečnosť Slnka a plánovanie nocí na Spiši.', en: 'Polar alignment, collimation, eyepiece selection, exit pupil, and solar safety.' },
  },
  {
    id: 'lib-mat-1',
    category: 'study-material',
    fieldId: 'kozmologia',
    title: { sk: 'Študijný text: Kozmologický červený posun a rozpínanie vesmíru', en: 'Study Guide: Cosmological Redshift & Expansion' },
    authorOrSource: 'Akadémia Orion · Kozmológia',
    level: 'Rozšírená',
    summary: { sk: 'Ako meriame vzdialenosť galaxií pomocou štandardných sviečok (cefeidy, supernovy Ia) a Hubblov zákon v = H₀ d.', en: 'Measuring galaxy distances with standard candles and Hubble expansion.' },
  },
  {
    id: 'lib-mat-2',
    category: 'study-material',
    fieldId: 'exoplanety',
    title: { sk: 'Tranzitná fotometria a radiálne rýchlosti exoplanét', en: 'Transit Photometry and Radial Velocity Methods' },
    authorOrSource: 'Akadémia Orion · Exoplanéty',
    level: 'Odborná',
    summary: { sk: 'Interpretácia svetelných kriviek z teleskopov TESS a Kepler, odhad polomeru Rp a vplyv sklonu dráhy.', en: 'Interpreting TESS/Kepler transit curves and Doppler wobbles.' },
  },
  {
    id: 'lib-pub-nasa',
    category: 'publication',
    fieldId: 'vesmirne-technologie',
    title: { sk: 'NASA Science – Universe, Planets & James Webb Space Telescope', en: 'NASA Science – Universe, Planets & JWST Portal' },
    authorOrSource: 'NASA Science (oficiálny portál)',
    level: 'Rozšírená',
    summary: { sk: 'Oficiálne vedecké materiály NASA o misiách, exoplanétach, Slnečnej sústave a infračervených pozorovaniach JWST.', en: 'Official NASA science materials on missions, exoplanets, Solar System, and JWST.' },
    externalUrl: 'https://science.nasa.gov/',
    isVerifiedExternal: true,
  },
  {
    id: 'lib-pub-esa',
    category: 'publication',
    fieldId: 'galakticka-astronomia',
    title: { sk: 'ESA Science & Exploration – Gaia, Euclid a slnečná fyzika', en: 'ESA Science & Exploration – Gaia, Euclid & Solar Physics' },
    authorOrSource: 'Európska vesmírna agentúra (ESA)',
    level: 'Odborná',
    summary: { sk: 'Vedecké zistenia misií Gaia (3D mapa Mliečnej cesty), Euclid (temný vesmír) a Solar Orbiter.', en: 'Scientific findings of Gaia, Euclid, and Solar Orbiter missions.' },
    externalUrl: 'https://www.esa.int/directorates/about-us/directorates/science',
    isVerifiedExternal: true,
  },
  {
    id: 'lib-pub-eso',
    category: 'publication',
    fieldId: 'cierne-diery',
    title: { sk: 'ESO – Event Horizon Telescope & VLT pozorovania čiernych dier', en: 'ESO – Event Horizon Telescope & VLT Science Releases' },
    authorOrSource: 'Európske južné observatórium (ESO)',
    level: 'Odborná',
    summary: { sk: 'Odborné tlačové správy a vzdelávacie podklady ESO o Sgr A*, M87*, exoplanétach a vysokohorských ďalekohľadoch.', en: 'ESO press releases and educational archives on black holes and exoplanets.' },
    externalUrl: 'https://www.eso.org/public/',
    isVerifiedExternal: true,
  },
  {
    id: 'lib-db-simbad',
    category: 'database',
    fieldId: 'analyza-dat',
    title: { sk: 'SIMBAD Astronomical Database (CDS Strasbourg)', en: 'SIMBAD Astronomical Database' },
    authorOrSource: 'Centre de Données astronomiques de Strasbourg',
    level: 'Odborná',
    summary: { sk: 'Celosvetový referenčný katalóg hviezd, galaxií, hmlovín a bibliografických údajov astronomických objektov.', en: 'Global reference database for stars, galaxies, nebulae, and coordinates.' },
    externalUrl: 'https://simbad.cds.unistra.fr/',
    isVerifiedExternal: true,
  },
  {
    id: 'lib-db-exo',
    category: 'database',
    fieldId: 'exoplanety',
    title: { sk: 'NASA Exoplanet Archive', en: 'NASA Exoplanet Archive' },
    authorOrSource: 'Caltech / IPAC / NASA',
    level: 'Odborná',
    summary: { sk: 'Overený katalóg potvrdených exoplanét s parametrami obežných dráh, hmotností a tranzitných hĺbok.', en: 'Verified archive of confirmed exoplanets, orbital periods, and transit parameters.' },
    externalUrl: 'https://exoplanetarchive.ipac.caltech.edu/',
    isVerifiedExternal: true,
  },
  {
    id: 'lib-db-jpl',
    category: 'database',
    fieldId: 'slnecna-sustava',
    title: { sk: 'JPL Solar System Dynamics & Horizons', en: 'JPL Solar System Dynamics & Horizons' },
    authorOrSource: 'NASA Jet Propulsion Laboratory',
    level: 'Odborná',
    summary: { sk: 'Presné efemeridy planét, asteroidov a komét pre výpočet polôh v reálnom čase.', en: 'High-precision ephemerides for planets, asteroids, and comets.' },
    externalUrl: 'https://ssd.jpl.nasa.gov/',
    isVerifiedExternal: true,
  },
  {
    id: 'lib-ws-1',
    category: 'worksheet',
    fieldId: 'pozorovacia-astronomia',
    title: { sk: 'Pracovný list: Nočné pozorovanie a záznamník jasnosti oblohy', en: 'Worksheet: Night Observing & Sky Darkness Log' },
    authorOrSource: 'Akadémia Orion · Tlačový / interaktívny list',
    level: 'Základná',
    summary: { sk: 'Štruktúrovaný záznam pre meranie limitnej magnitúdy, Bortleho stupňa a výber vhodného okulára.', en: 'Structured sheet for limiting magnitude, Bortle class, and eyepiece selection.' },
    worksheetPromptSk: 'Úloha 1: Zaznamenajte dátum, čas, oblačnosť a najtemnejšiu hviezdu viditeľnú voľným okom v Malom voze. Úloha 2: Vypočítajte použité zväčšenie M = 650 / f_okulára.',
  },
  {
    id: 'lib-ws-2',
    category: 'worksheet',
    fieldId: 'matematika-vypoctova',
    title: { sk: 'Pracovný list: Keplerove dráhy, paralaxa a magnitúdy', en: 'Worksheet: Kepler Orbits, Parallax & Magnitudes' },
    authorOrSource: 'Akadémia Orion · Cvičebnica výpočtov',
    level: 'Rozšírená',
    summary: { sk: 'Sada cvičných príkladov na výpočet obežnej doby planét, vzdialenosti z paralaxy a rozdielu jasnosti hviezd.', en: 'Practice problems on orbital periods, parallax distances, and flux ratios.' },
    worksheetPromptSk: 'Úloha 1: Hviezda má paralaxu p = 0.05". Určite jej vzdialenosť v parsekoch a svetelných rokoch. Úloha 2: Aký je rozdiel jasnosti medzi hviezdou +1 mag a +6 mag?',
  },
];

export const ACADEMY_FORMULA_COLLECTION: FormulaEntry[] = [
  { id: 'f-kepler3', fieldId: 'slnecna-sustava', name: { sk: '3. Keplerov zákon', en: 'Kepler’s Third Law' }, formula: 'T² = a³ / M_★', variablesSk: 'T v rokoch, a v AU, M_★ v hmotnostiach Slnka (M☉)', noteSk: 'Presný tvar zahŕňa 4π² / G(M₁ + M₂) v jednotkách SI.' },
  { id: 'f-newton', fieldId: 'astrofyzika', name: { sk: 'Newtonov gravitačný zákon', en: 'Newtonian Gravity' }, formula: 'F = G · m₁ · m₂ / r²', variablesSk: 'G = 6.6743×10⁻¹¹ N·m²/kg², hmotnosti v kg, r v m', noteSk: 'Platí v nerelativistickom limite slabých polí.' },
  { id: 'f-escape', fieldId: 'vesmirne-technologie', name: { sk: '2. kozmická (úniková) rýchlosť', en: 'Escape Velocity' }, formula: 'v_esc = √(2GM / R)', variablesSk: 'M hmotnosť telesa [kg], R polomer [m]', noteSk: 'Pre Zem na povrchu ≈ 11.186 km/s.' },
  { id: 'f-rs', fieldId: 'cierne-diery', name: { sk: 'Schwarzschildov polomer', en: 'Schwarzschild Radius' }, formula: 'R_s = 2GM / c²', variablesSk: 'c = 2.99792×10⁸ m/s, M hmotnosť [kg]', noteSk: 'Hranica horizontu udalostí nerotujúcej čiernej diery.' },
  { id: 'f-dilation', fieldId: 'cierne-diery', name: { sk: 'Gravitačná dilatácia času', en: 'Gravitational Time Dilation' }, formula: 'Δt_local = Δt_∞ · √(1 - R_s / r)', variablesSk: 'r vzdialenosť od stredu (r > R_s)', noteSk: 'V blízkosti horizontu plynie vlastný čas pomalšie.' },
  { id: 'f-wien', fieldId: 'astrofyzika', name: { sk: 'Wienov posunovací zákon', en: 'Wien’s Displacement Law' }, formula: 'λ_max · T = 2.8978 × 10⁻³ m·K', variablesSk: 'λ_max v metroch, teplota T v Kelvinoch', noteSk: 'Slnko (5 772 K) má maximum pri ~502 nm (zelenomodré svetlo).' },
  { id: 'f-sb', fieldId: 'hviezdna-astronomia', name: { sk: 'Stefanov-Boltzmannov zákon', en: 'Stefan-Boltzmann Law' }, formula: 'L = 4π R² σ T⁴', variablesSk: 'σ = 5.6704×10⁻⁸ W·m⁻²·K⁻⁴', noteSk: 'Žiarivý výkon hviezdy závisí od plochy a 4. mocniny teploty.' },
  { id: 'f-hubble', fieldId: 'kozmologia', name: { sk: 'Hubblov-Lemaîtrov zákon', en: 'Hubble-Lemaître Law' }, formula: 'v = H₀ · d', variablesSk: 'H₀ ≈ 70 km·s⁻¹·Mpc⁻¹, d v Mpc', noteSk: 'Platí pre malé červené posuny z ≪ 1.' },
  { id: 'f-transit', fieldId: 'exoplanety', name: { sk: 'Hĺbka tranzitu exoplanéty', en: 'Exoplanet Transit Depth' }, formula: 'ΔF / F = (R_p / R_★)²', variablesSk: 'R_p polomer planéty, R_★ polomer hviezdy', noteSk: 'Zanedbáva okrajové stmavnutie disku hviezdy.' },
  { id: 'f-mag', fieldId: 'astronomicka-technika', name: { sk: 'Zväčšenie a Dawesov limit teleskopu', en: 'Telescope Magnification & Dawes Limit' }, formula: 'M = f_obj / f_ok  |  θ_D = 116" / D(mm)', variablesSk: 'f ohniská v mm, D priemer objektívu v mm', noteSk: 'Pre 130 mm zrkadlo je Dawesov teoretický limit 0.89".' },
  { id: 'f-parallax', fieldId: 'matematika-vypoctova', name: { sk: 'Trigonometrická paralaxa a modul vzdialenosti', en: 'Parallax & Distance Modulus' }, formula: 'd(pc) = 1 / p(")  |  m - M = 5 log₁₀(d) - 5', variablesSk: 'p v uhlových sekundách, d v parsekoch', noteSk: '1 parsek ≈ 3.26156 svetelného roka.' },
  { id: 'f-pogson', fieldId: 'analyza-dat', name: { sk: 'Pogsonova rovnica jasností', en: 'Pogson Magnitude Formula' }, formula: 'm₁ - m₂ = -2.5 log₁₀(F₁ / F₂)', variablesSk: 'm magnitúda, F žiarivý tok', noteSk: 'Rozdiel 5 magnitúd zodpovedá presne 100-násobku jasu.' },
];

export const ACADEMY_GLOSSARY_ITEMS: GlossaryEntry[] = [
  { id: 'g-au', fieldId: 'slnecna-sustava', term: { sk: 'Astronomická jednotka (AU)', en: 'Astronomical Unit (AU)' }, definition: { sk: 'Definovaná vzdialenosť 149 597 870.7 km, približne stredná vzdialenosť Zeme od Slnka.', en: 'Exactly 149,597,870.7 km, roughly the average Earth–Sun distance.' } },
  { id: 'g-parsec', fieldId: 'matematika-vypoctova', term: { sk: 'Parsek (pc)', en: 'Parsec (pc)' }, definition: { sk: 'Vzdialenosť, z ktorej má polomer zemskej dráhy (1 AU) uhlový rozmer 1 uhlovej sekundy (≈ 3.26 ly).', en: 'Distance at which 1 AU subtends 1 arcsecond (~3.26 light-years).' } },
  { id: 'g-seeing', fieldId: 'pozorovacia-astronomia', term: { sk: 'Astronomický seeing', en: 'Astronomical Seeing' }, definition: { sk: 'Miera pokoja zemskej atmosféry; turbulencie rozmazávajú jemné detaily planét a dvojhviezd.', en: 'Atmospheric steadiness affecting fine angular resolution.' } },
  { id: 'g-bortle', fieldId: 'pozorovacia-astronomia', term: { sk: 'Bortleho stupnica (1–9)', en: 'Bortle Dark-Sky Scale' }, definition: { sk: 'Deväťstupňová škála miery svetelného znečistenia nočnej oblohy od dokonalých prírodných oblastí (1) po centrá veľkomiest (9).', en: 'Nine-level numeric scale measuring night sky brightness and light pollution.' } },
  { id: 'g-hr', fieldId: 'hviezdna-astronomia', term: { sk: 'H-R diagram', en: 'Hertzsprung-Russell Diagram' }, definition: { sk: 'Graf vzťahu medzi povrchovou teplotou (farbou/spektrálnou triedou) a svietivosťou hviezd.', en: 'Scatter plot of stars comparing surface temperature against luminosity.' } },
  { id: 'g-roche', fieldId: 'planetarna-veda', term: { sk: 'Rocheova medza', en: 'Roche Limit' }, definition: { sk: 'Minimálna vzdialenosť od planéty, v ktorej súdržná gravitácia mesiaca ešte odolá slapovým silám.', en: 'Minimum distance a body can approach a massive primary before tidal forces disrupt it.' } },
  { id: 'g-hz', fieldId: 'astrobiologia', term: { sk: 'Obývateľná zóna (HZ)', en: 'Habitable Zone' }, definition: { sk: 'Pásmo vzdialeností okolo hviezdy, kde môže na povrchu kamennej planéty s atmosférou existovať kvapalná voda.', en: 'Orbital region around a star where liquid water could persist on a rocky planet’s surface.' } },
  { id: 'g-event-horizon', fieldId: 'cierne-diery', term: { sk: 'Horizont udalostí', en: 'Event Horizon' }, definition: { sk: 'Hranica v časopriestore okolo čiernej diery, spoza ktorej nemôže uniknúť ani svetlo.', en: 'Spacetime boundary around a black hole from which nothing, including light, can escape.' } },
  { id: 'g-cmb', fieldId: 'kozmologia', term: { sk: 'Reliktné žiarenie (CMB)', en: 'Cosmic Microwave Background' }, definition: { sk: 'Najstaršie elektromagnetické žiarenie vo vesmíre uvoľnené ~380 000 rokov po Veľkom tresku (dnes ~2.725 K).', en: 'Thermal remnant radiation from ~380,000 years after the Big Bang (~2.725 K today).' } },
  { id: 'g-snr', fieldId: 'astronomicka-fotografia', term: { sk: 'Pomer signálu k šumu (SNR)', en: 'Signal-to-Noise Ratio (SNR)' }, definition: { sk: 'Kľúčová metrika kvality astrofotografie a fotometrie vyjadrujúca čistotu užitočného signálu oproti šumu pozadia a senzora.', en: 'Ratio comparing desired astronomical signal to noise variance.' } },
];
