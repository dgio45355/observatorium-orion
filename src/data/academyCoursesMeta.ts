import { AcademyCourse } from '../types/academy';

export const ACADEMY_COURSES: AcademyCourse[] = [
  {
    id: 1,
    title: { sk: 'Základy astronómie', en: 'Astronomy Fundamentals' },
    description: {
      sk: 'Základné stavebné kamene vesmíru, rozdiel medzi telesami, svetlo, spektrum a kozmické vzdialenosti.',
      en: 'Fundamental building blocks of the universe, celestial bodies, light, spectra, and cosmic distance scales.',
    },
    difficulty: 'začiatočník',
    lessonsCount: 10,
    icon: 'flare',
  },
  {
    id: 2,
    title: { sk: 'Zem a nočná obloha', en: 'Earth and Night Sky' },
    description: {
      sk: 'Rotácia a obeh Zeme, ročné obdobia, súhvezdia, nebeské súradnice RA/Dec a svetelné znečistenie.',
      en: 'Earth’s rotation and orbit, seasons, constellations, RA/Dec celestial coordinates, and light pollution.',
    },
    difficulty: 'začiatočník',
    lessonsCount: 10,
    icon: 'public',
  },
  {
    id: 3,
    title: { sk: 'Slnečná sústava', en: 'Solar System' },
    description: {
      sk: 'Vznik sústavy, Slnko, terestriálne planéty, plynní a ľadoví obri, mesiace a malé telesá Kuiperovho pásu.',
      en: 'Formation of the Solar System, the Sun, terrestrial and giant planets, moons, and Kuiper Belt bodies.',
    },
    difficulty: 'začiatočník',
    lessonsCount: 10,
    icon: 'brightness_high',
  },
  {
    id: 4,
    title: { sk: 'Slnko a vesmírne počasie', en: 'Sun and Space Weather' },
    description: {
      sk: 'Vnútorná stavba Slnka, fotosféra, škvrny, erupcie, výrony koróny CME, polárne žiary a slnečná bezpečnosť.',
      en: 'Solar interior structure, photosphere, sunspots, flares, CMEs, auroras, and certified solar observing safety.',
    },
    difficulty: 'pokročilý',
    lessonsCount: 10,
    icon: 'wb_sunny',
  },
  {
    id: 5,
    title: { sk: 'Hviezdy a ich vývoj', en: 'Stellar Evolution' },
    description: {
      sk: 'Od molekulárnych oblakov a H-R diagramu cez hlavnú postupnosť po bielych trpaslíkov, supernovy a pulzary.',
      en: 'From molecular clouds and the H-R diagram through main-sequence fusion to white dwarfs, supernovae, and pulsars.',
    },
    difficulty: 'pokročilý',
    lessonsCount: 10,
    icon: 'auto_awesome',
  },
  {
    id: 6,
    title: { sk: 'Hlboký vesmír', en: 'Deep Space' },
    description: {
      sk: 'Emisné, reflexné a planetárne hmloviny, otvorené a guľové hviezdokopy, katalógy Messier/NGC a filtre.',
      en: 'Emission, reflection, and planetary nebulae, open and globular clusters, Messier/NGC catalogs, and filters.',
    },
    difficulty: 'pokročilý',
    lessonsCount: 10,
    icon: 'hub',
  },
  {
    id: 7,
    title: { sk: 'Galaxie a kozmológia', en: 'Galaxies and Cosmology' },
    description: {
      sk: 'Mliečna cesta, morfológia galaxií, kvazary, Hubblov zákon, červený posun, temná hmota a temná energia.',
      en: 'The Milky Way, galaxy morphology, quasars, Hubble law, redshift, dark matter, and dark energy.',
    },
    difficulty: 'expert',
    lessonsCount: 10,
    icon: 'explore',
  },
  {
    id: 8,
    title: { sk: 'Extrémny vesmír', en: 'Extreme Universe' },
    description: {
      sk: 'Všeobecná relativita, čierne diery, gravitačné vlny LIGO, gama záblesky, exoplanéty a astrobiológia.',
      en: 'General relativity, black holes, LIGO gravitational waves, gamma-ray bursts, exoplanets, and astrobiology.',
    },
    difficulty: 'expert',
    lessonsCount: 10,
    icon: 'psychology',
  },
  {
    id: 9,
    title: { sk: 'Praktická astronómia a ďalekohľady', en: 'Practical Astronomy & Telescopes' },
    description: {
      sk: 'Refraktory a Newtonove reflektory, EQ3/EQ5 montáže, polárne ustavenie, kolimácia, okuláre a astrofotografia.',
      en: 'Refractors and Newtonian reflectors, EQ mounts, polar alignment, collimation, eyepieces, and astrophotography.',
    },
    difficulty: 'pokročilý',
    lessonsCount: 10,
    icon: 'visibility',
  },
  {
    id: 10,
    title: { sk: 'Vesmírny výskum a technológie', en: 'Space Research & Technologies' },
    description: {
      sk: 'Raketová fyzika, Apollo, stanica ISS, teleskopy HST a JWST, sondy k vonkajším planétam, Artemis a orbitálny odpad.',
      en: 'Rocketry physics, Apollo, the ISS, Hubble and JWST, outer-planet probes, Artemis, and orbital debris.',
    },
    difficulty: 'začiatočník',
    lessonsCount: 10,
    icon: 'rocket_launch',
  },
];
