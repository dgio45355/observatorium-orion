import { AcademyCourse } from '../types/academy';

export const ACADEMY_COURSES: AcademyCourse[] = [
  {
    id: 1,
    title: { sk: 'Základy astronómie a nočná obloha', en: 'Foundations of Astronomy & Night Sky' },
    description: {
      sk: 'Orientácia podľa súhvezdí, svetové súradnice, pohyb Zeme a základy pozorovania bez prístrojov.',
      en: 'Constellation orientation, celestial coordinates, Earth motions, and naked-eye observing.',
    },
    difficulty: 'začiatočník',
    lessonsCount: 10,
    icon: 'explore',
    fieldId: 'pozorovacia-astronomia',
  },
  {
    id: 2,
    title: { sk: 'Ďalekohľady, optika a práca v teréne', en: 'Telescopes, Optics & Field Work' },
    description: {
      sk: 'Optika ďalekohľadu Bresser Spica 130/650 EQ3, okuláre, zväčšenie, kolimácia a bezpečnosť Slnka.',
      en: 'Newtonian 130/650 telescope optics, eyepieces, magnification limits, collimation, and solar safety.',
    },
    difficulty: 'začiatočník',
    lessonsCount: 10,
    icon: 'visibility',
    fieldId: 'optika-a-pristroje',
  },
  {
    id: 3,
    title: { sk: 'Slnečná sústava a pohyb planét', en: 'The Solar System & Planetary Motion' },
    description: {
      sk: 'Od Slnka cez kamenné planéty a plynné obry až po kométy, zatmenia a Keplerove zákony.',
      en: 'From the Sun and rocky worlds to gas giants, comets, eclipses, and Kepler orbital laws.',
    },
    difficulty: 'začiatočník',
    lessonsCount: 10,
    icon: 'public',
    fieldId: 'slnecna-sustava',
  },
  {
    id: 4,
    title: { sk: 'Hviezdy, spektrá a životný cyklus', en: 'Stars, Spectra & Stellar Lifecycle' },
    description: {
      sk: 'Ako hviezdy žiaria, Hertzsprungov-Russellov diagram, obri, supernovy a kompaktné zvyšky.',
      en: 'Nuclear fusion, spectral classes, the H-R diagram, supernovae, and white dwarfs.',
    },
    difficulty: 'pokročilý',
    lessonsCount: 10,
    icon: 'star',
    fieldId: 'hviezdna-evolucia',
  },
  {
    id: 5,
    title: { sk: 'Hmloviny, galaxie a hlboký vesmír', en: 'Nebulae, Galaxies & Deep Sky' },
    description: {
      sk: 'Emisné hmloviny ako M42, guľové hviezdokopy, Mliečna cesta, Andromeda M31 a kopy galaxií.',
      en: 'Emission nebulae like M42, globular clusters, the Milky Way, M31 Andromeda, and galaxy clusters.',
    },
    difficulty: 'pokročilý',
    lessonsCount: 10,
    icon: 'cyclone',
    fieldId: 'galaxie-a-vesmir',
  },
  {
    id: 6,
    title: { sk: 'Astrofyzika, relativita a kozmológia', en: 'Astrophysics, Relativity & Cosmology' },
    description: {
      sk: 'Čierne diery, zakrivenie časopriestoru, Hubblovo rozpínanie, CMB žiarenie, tmavá hmota a energia.',
      en: 'Black holes, spacetime curvature, cosmic expansion, CMB, dark matter, and dark energy.',
    },
    difficulty: 'expert',
    lessonsCount: 10,
    icon: 'science',
    fieldId: 'kozmologia',
  },
  {
    id: 7,
    title: { sk: 'Exoplanéty a hľadanie života vo vesmíre', en: 'Exoplanets & Astrobiology' },
    description: {
      sk: 'Tranzitná metóda, obývateľná zóna, atmosféry vzdialených svetov a základy astrobiológie.',
      en: 'Transit detection, radial velocities, habitable zones, exoplanet atmospheres, and biosignatures.',
    },
    difficulty: 'pokročilý',
    lessonsCount: 10,
    icon: 'planet',
    fieldId: 'exoplanety',
  },
  {
    id: 8,
    title: { sk: 'Astrofotografia a digitálne spracovanie', en: 'Astrophotography & Image Processing' },
    description: {
      sk: 'Snímanie nočnej oblohy, pravidlo 500, kalibračné snímky, stackovanie a potlačenie svetelného smogu.',
      en: 'Night-sky imaging, rule of 500, dark/flat calibration, stacking, and light-pollution mitigation.',
    },
    difficulty: 'pokročilý',
    lessonsCount: 10,
    icon: 'photo_camera',
    fieldId: 'astrofotografia',
  },
  {
    id: 9,
    title: { sk: 'Kozmonautika a prieskum vesmíru', en: 'Spaceflight & Space Exploration' },
    description: {
      sk: 'Orbitálne manévre, Tsiolkovského rovnica, teleskopy Hubble a JWST a misie k vonkajším planétam.',
      en: 'Orbital mechanics, rocket equation, space observatories, and deep-space robotic missions.',
    },
    difficulty: 'pokročilý',
    lessonsCount: 10,
    icon: 'rocket_launch',
    fieldId: 'kozmicky-vyskum',
  },
  {
    id: 10,
    title: { sk: 'Vedecká metóda a analýza astronomických dát', en: 'Scientific Method & Astronomical Data' },
    description: {
      sk: 'Vyhodnocovanie neistôt, svetelné krivky, práca s databázami SIMBAD/Gaia a občianska veda.',
      en: 'Error propagation, photometric curves, SIMBAD/Gaia catalogs, and citizen-science projects.',
    },
    difficulty: 'expert',
    lessonsCount: 10,
    icon: 'biotech',
    fieldId: 'vedecky-vyskum',
  },
];
