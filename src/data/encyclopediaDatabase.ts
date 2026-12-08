import {
  EncyclopediaArticle,
  EncyclopediaCategory,
  ScopeTargetRow,
} from '../types/encyclopedia';
import { SOLAR_AND_DWARF_ARTICLES } from './encyclopediaArticlesA';
import { DEEP_SPACE_AND_SCIENCE_ARTICLES } from './encyclopediaArticlesB';
import { MESSIER_ARTICLES } from './encyclopediaCatalogMessier';
import { CONSTELLATION_ARTICLES } from './encyclopediaCatalogConstellations';
import { DEEP_SKY_NGC_ARTICLES } from './encyclopediaCatalogDeepSkyNGC';
import { STARS_CATALOG_ARTICLES } from './encyclopediaCatalogStars';
import { EXOPLANETS_ARTICLES } from './encyclopediaCatalogExoplanets';
import { SOLAR_SYSTEM_EXTRA_ARTICLES } from './encyclopediaCatalogSolarSystem';
import { SPACE_SCIENCE_ARTICLES } from './encyclopediaCatalogSpaceAndScience';

export const ENCYCLOPEDIA_CATEGORIES: EncyclopediaCategory[] = [
  {
    id: 'slnecna-sustava',
    title: { sk: 'Slnečná sústava', en: 'Solar System' },
    contentSummary: { sk: 'Slnko, planéty, mesiace', en: 'Sun, planets, moons' },
    icon: 'public',
    targetPages: 20,
  },
  {
    id: 'trpaslicie-planety',
    title: { sk: 'Trpasličie planéty', en: 'Dwarf Planets' },
    contentSummary: { sk: 'Pluto, Eris, Ceres, Makemake', en: 'Pluto, Eris, Ceres, Makemake' },
    icon: 'circle',
    targetPages: 8,
  },
  {
    id: 'hviezdy',
    title: { sk: 'Hviezdy', en: 'Stars' },
    contentSummary: { sk: 'Typy, vývoj, vlastnosti', en: 'Types, evolution, properties' },
    icon: 'star',
    targetPages: 30,
  },
  {
    id: 'suhvezdia',
    title: { sk: 'Súhvezdia', en: 'Constellations' },
    contentSummary: { sk: 'Všetkých 88 súhvezdí', en: 'All 88 IAU constellations' },
    icon: 'polyline',
    targetPages: 88,
  },
  {
    id: 'galaxie',
    title: { sk: 'Galaxie', en: 'Galaxies' },
    contentSummary: { sk: 'Špirálové, eliptické, nepravidelné', en: 'Spiral, elliptical, irregular' },
    icon: 'cyclone',
    targetPages: 40,
  },
  {
    id: 'hmloviny',
    title: { sk: 'Hmloviny', en: 'Nebulae' },
    contentSummary: { sk: 'Emisné, reflexné, planetárne', en: 'Emission, reflection, planetary' },
    icon: 'cloud',
    targetPages: 40,
  },
  {
    id: 'hviezdokopy',
    title: { sk: 'Hviezdokopy', en: 'Star Clusters' },
    contentSummary: { sk: 'Guľové a otvorené', en: 'Globular and open clusters' },
    icon: 'grain',
    targetPages: 25,
  },
  {
    id: 'cierne-diery',
    title: { sk: 'Čierne diery', en: 'Black Holes' },
    contentSummary: { sk: 'Vznik, typy, vlastnosti', en: 'Formation, types, event horizons' },
    icon: 'donut_large',
    targetPages: 12,
  },
  {
    id: 'kozmologia',
    title: { sk: 'Kozmológia', en: 'Cosmology' },
    contentSummary: { sk: 'Vznik a vývoj vesmíru', en: 'Origin & evolution of the universe' },
    icon: 'all_inclusive',
    targetPages: 15,
  },
  {
    id: 'astronomicke-javy',
    title: { sk: 'Astronomické javy', en: 'Celestial Phenomena' },
    contentSummary: { sk: 'Zatmenia, supernovy, meteorické roje', en: 'Eclipses, supernovae, meteor showers' },
    icon: 'flare',
    targetPages: 30,
  },
  {
    id: 'kozmicke-telesa',
    title: { sk: 'Kozmické telesá', en: 'Small Bodies & Worlds' },
    contentSummary: { sk: 'Asteroidy, kométy, exoplanéty', en: 'Asteroids, comets, exoplanets' },
    icon: 'rocket',
    targetPages: 50,
  },
  {
    id: 'kozmonautika',
    title: { sk: 'Kozmonautika', en: 'Spaceflight' },
    contentSummary: { sk: 'Rakety, sondy, vesmírne stanice', en: 'Rockets, probes, space stations' },
    icon: 'rocket_launch',
    targetPages: 40,
  },
  {
    id: 'astronomicke-pristroje',
    title: { sk: 'Astronomické prístroje', en: 'Instruments' },
    contentSummary: { sk: 'Teleskopy, detektory, observatóriá', en: 'Telescopes, detectors, observatories' },
    icon: 'center_focus_strong',
    targetPages: 15,
  },
  {
    id: 'astrofyzika',
    title: { sk: 'Astrofyzika', en: 'Astrophysics' },
    contentSummary: { sk: 'Gravitácia, žiarenie, relativita', en: 'Gravity, radiation, relativity' },
    icon: 'science',
    targetPages: 15,
  },
];

export const SCOPE_TARGETS_393: ScopeTargetRow[] = [
  {
    area: { sk: 'Slnečná sústava (vrátane trpasličích planét)', en: 'Solar System (incl. Dwarf Planets)' },
    targetPages: 20,
    categories: ['slnecna-sustava', 'trpaslicie-planety'],
  },
  {
    area: { sk: 'Hviezdy', en: 'Stars' },
    targetPages: 30,
    categories: ['hviezdy'],
  },
  {
    area: { sk: 'Súhvezdia (kompletný katalóg IAU)', en: 'Constellations (Complete IAU Catalog)' },
    targetPages: 88,
    categories: ['suhvezdia'],
  },
  {
    area: { sk: 'Galaxie', en: 'Galaxies' },
    targetPages: 40,
    categories: ['galaxie'],
  },
  {
    area: { sk: 'Hmloviny', en: 'Nebulae' },
    targetPages: 40,
    categories: ['hmloviny'],
  },
  {
    area: { sk: 'Hviezdokopy', en: 'Star Clusters' },
    targetPages: 25,
    categories: ['hviezdokopy'],
  },
  {
    area: { sk: 'Kozmické telesá', en: 'Small Solar System Bodies & Exoplanets' },
    targetPages: 50,
    categories: ['kozmicke-telesa'],
  },
  {
    area: { sk: 'Kozmológia a astrofyzika (vrátane čiernych dier)', en: 'Cosmology & Astrophysics (incl. Black Holes)' },
    targetPages: 30,
    categories: ['kozmologia', 'astrofyzika', 'cierne-diery'],
  },
  {
    area: { sk: 'Kozmonautika a astronomické prístroje', en: 'Spaceflight & Astronomical Instruments' },
    targetPages: 40,
    categories: ['kozmonautika', 'astronomicke-pristroje'],
  },
  {
    area: { sk: 'Astronomické javy', en: 'Astronomical Phenomena' },
    targetPages: 30,
    categories: ['astronomicke-javy'],
  },
];

const RAW_ENCYCLOPEDIA_ARTICLES: EncyclopediaArticle[] = [
  ...SOLAR_AND_DWARF_ARTICLES,
  ...DEEP_SPACE_AND_SCIENCE_ARTICLES,
  ...MESSIER_ARTICLES,
  ...CONSTELLATION_ARTICLES,
  ...DEEP_SKY_NGC_ARTICLES,
  ...STARS_CATALOG_ARTICLES,
  ...EXOPLANETS_ARTICLES,
  ...SOLAR_SYSTEM_EXTRA_ARTICLES,
  ...SPACE_SCIENCE_ARTICLES,
];

import {
  CuratedImageData,
  EXACT_OBJECT_IMAGES,
  FEATURED_TOP_100_IDS as RAW_FEATURED_TOP_100_IDS,
} from './encyclopediaCuratedImages';
import { VERIFIED_ENCYCLOPEDIA_MEDIA } from './encyclopediaVerifiedMedia';

export const ARTICLE_ID_ALIASES: Record<string, string> = {
  m13: 'm13-hercules',
  m31: 'm31-andromeda',
  m42: 'm42-orion',
  m45: 'pleiades-m45',
  'm45-plejady': 'pleiades-m45',
  geminids: 'phen-geminids',
  'crab-nebula-m1': 'm1',
  'm1-crab': 'm1',
  'constellation-ori': 'orion-constellation',
  slnko: 'sun',
  merkur: 'mercury',
  venusa: 'venus',
  'zem-a-mesiac': 'earth',
  mesiac: 'moon-luna',
  moon: 'moon-luna',
  fobos: 'phobos',
  io: 'moon-io',
  ganymedes: 'moon-ganymede',
  kallisto: 'moon-callisto',
  enceladus: 'moon-enceladus',
  mimas: 'moon-mimas',
  uran: 'uranus',
  neptun: 'neptune',
  triton: 'moon-triton',
  'kometa-hale-bopp': 'comet-hale-bopp',
  'kometa-neowise': 'comet-neowise',
  'kometa-67p': 'comet-67p',
  'bh-sgra': 'sgr-a-star',
  'bh-cyg-x1': 'cygnus-x1',
  'inst-hst': 'inst-hubble',
  'inst-jwst': 'jwst',
  'sonda-voyager-1': 'mis-voyager-1',
  'stanica-iss': 'mis-iss',
  'alfa-centauri': 'alpha-centauri-toliman',
  'ngc-869': 'ngc-869-884',
  'ngc-884': 'ngc-869-884',
};

export function resolveEncyclopediaArticleId(id: string): string {
  return ARTICLE_ID_ALIASES[id] ?? id;
}

const CANONICAL_CURATED_IMAGES: Record<string, CuratedImageData> = {};
for (const [key, value] of Object.entries(EXACT_OBJECT_IMAGES)) {
  const canonicalId = resolveEncyclopediaArticleId(key);
  if (!CANONICAL_CURATED_IMAGES[canonicalId]) {
    CANONICAL_CURATED_IMAGES[canonicalId] = value;
  }
}

const seenArticleIds = new Set<string>();
const DEDUPED_ARTICLES: EncyclopediaArticle[] = RAW_ENCYCLOPEDIA_ARTICLES.filter(
  (article) => {
    if (seenArticleIds.has(article.id)) return false;
    seenArticleIds.add(article.id);
    return true;
  }
);

const validArticleIds = new Set(DEDUPED_ARTICLES.map((a) => a.id));

const NEUTRAL_PLACEHOLDER_ATTRIBUTION = {
  status: 'neutral_placeholder' as const,
  sourceName: 'Observatórium Orion – Arnutovce',
  sourcePageUrl: '',
  author: 'Neutrálny zástupný prvok / Neutral Placeholder',
  license: 'Bez externého obrázka',
  originalDescription:
    'No verified object-specific photograph or scientific visualization from a trusted archive is currently assigned to this entry.',
};

const NEUTRAL_PLACEHOLDER_CAPTION = {
  sk: 'Neutrálny zástupný symbol — overený autentický záber z dôveryhodného zdroja pre túto položku zatiaľ nie je priradený.',
  en: 'Neutral placeholder — no verified institutional photograph or visualization is currently assigned to this entry.',
};

export const ENCYCLOPEDIA_ARTICLES: EncyclopediaArticle[] = DEDUPED_ARTICLES.map(
  (article) => {
    const verified = VERIFIED_ENCYCLOPEDIA_MEDIA[article.id];
    const curated = CANONICAL_CURATED_IMAGES[article.id];
    const normalizedRelatedIds = Array.from(
      new Set(
        article.relatedIds
          .map((relId) => resolveEncyclopediaArticleId(relId))
          .filter((relId) => relId !== article.id && validArticleIds.has(relId))
      )
    );

    if (verified) {
      const caption =
        curated?.caption ??
        verified.caption ??
        (article.category === 'suhvezdia'
          ? {
              sk: `Oficiálna hviezdna mapa a hranice súhvezdia ${article.name.sk} (${verified.attribution.sourceName}).`,
              en: `Official star chart and boundaries of ${article.name.en} (${verified.attribution.sourceName}).`,
            }
          : {
              sk: `${article.name.sk} – ${
                verified.attribution.status === 'artistic_representation'
                  ? 'umelecká predstava (nejde o skutočnú fotografiu)'
                  : verified.attribution.status === 'scientific_visualization'
                    ? 'overená vedecká ilustrácia'
                    : 'overený archívny záber'
              } (${verified.attribution.sourceName}).`,
              en: `${article.name.en} – ${
                verified.attribution.status === 'artistic_representation'
                  ? 'artist’s impression (not a real photograph)'
                  : verified.attribution.status === 'scientific_visualization'
                    ? 'verified scientific illustration'
                    : 'verified archival image'
              } (${verified.attribution.sourceName}).`,
            });

      return {
        ...article,
        image: verified.image,
        imageCaption: caption,
        imageAttribution: verified.attribution,
        relatedIds: normalizedRelatedIds,
      };
    }

    return {
      ...article,
      image: '',
      imageCaption: NEUTRAL_PLACEHOLDER_CAPTION,
      imageAttribution: NEUTRAL_PLACEHOLDER_ATTRIBUTION,
      relatedIds: normalizedRelatedIds,
    };
  }
);

export const FEATURED_TOP_100_IDS: string[] = Array.from(
  new Set(
    RAW_FEATURED_TOP_100_IDS.map((id) => {
      if (id === 'ast-vesta' || id === 'kometa-halley') return 'vesta-halley';
      return resolveEncyclopediaArticleId(id);
    }).filter((id) => validArticleIds.has(id))
  )
);

export const VERIFIABLE_SOURCES = [
  {
    code: 'NASA',
    name: { sk: 'NASA – Národný úrad pre letectvo a vesmír', en: 'NASA – Space Exploration & Science' },
    desc: { sk: 'Planetárne faktografické listy, dáta misií Mars, Juno, JWST a HST.', en: 'Planetary fact sheets and mission data from Mars, Juno, JWST, and HST.' },
    url: 'https://science.nasa.gov/',
  },
  {
    code: 'ESA',
    name: { sk: 'ESA – Európska vesmírna agentúra', en: 'ESA – European Space Agency' },
    desc: { sk: 'Astrometria Gaia, kozmológia Planck, Mars Express, JUICE a Huygens.', en: 'Gaia astrometry, Planck cosmology, Mars Express, JUICE, and Huygens.' },
    url: 'https://www.esa.int/directorates/about-us/directorates/science',
  },
  {
    code: 'ESO',
    name: { sk: 'ESO – Európske južné observatórium', en: 'ESO – European Southern Observatory' },
    desc: { sk: 'Pozorovania VLT, EHT čiernej diery Sgr A* a vývoj ďalekohľadu ELT.', en: 'VLT imaging, EHT Sgr A* observations, and ELT optics.' },
    url: 'https://www.eso.org/public/',
  },
  {
    code: 'SIMBAD',
    name: { sk: 'SIMBAD – Databáza astronomických objektov', en: 'SIMBAD – Astronomical Object Database' },
    desc: { sk: 'Presné ekvatoriálne súradnice RA/Dec, magnitúdy a spektrálne triedy hviezd a DSO.', en: 'Authoritative RA/Dec coordinates, magnitudes, and spectral types.' },
    url: 'https://simbad.cds.unistra.fr/',
  },
  {
    code: 'NED',
    name: { sk: 'NED – NASA/IPAC Extragalactic Database', en: 'NED – NASA/IPAC Extragalactic Database' },
    desc: { sk: 'Katalógové údaje galaxií, červených posunov a extragalaktických vzdialeností.', en: 'Extragalactic distances, redshifts, and galaxy classifications.' },
    url: 'https://ned.ipac.caltech.edu/',
  },
];
