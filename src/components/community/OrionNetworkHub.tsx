import { useMemo, useState } from 'react';
import { ENCYCLOPEDIA_ARTICLES } from '../../data/encyclopediaDatabase';
import { NavigateFn } from '../../types/navigation';
import {
  addJournalEntry,
  loadCatalogStatus,
  loadJournalEntries,
} from '../../utils/journalCatalog';
import {
  CommunityEventItem,
  CommunityGalleryPost,
  deriveMessierProgressFromRecords,
  formatBratislavaDateTime,
  MESSIER_CHALLENGE_CATALOG,
  MessierTarget,
  ObservingSite,
  paginateItems,
} from '../../utils/networkCommunity';
import { SmartImage } from '../SmartImage';

type NetworkTabId =
  | 'mapa-lokalit'
  | 'galeria-komunity'
  | 'messier-vyzva'
  | 'kalendar-udalosti'
  | 'sprava-obsahu';

interface OrionNetworkHubProps {
  onNavigate: NavigateFn;
}

const SLOVAKIA_MAP_BOUNDS = {
  minLat: 47.7,
  maxLat: 49.65,
  minLon: 16.8,
  maxLon: 22.6,
};

function projectToMapPercent(lat: number, lon: number): { x: number; y: number } {
  const clampedLat = Math.max(SLOVAKIA_MAP_BOUNDS.minLat, Math.min(SLOVAKIA_MAP_BOUNDS.maxLat, lat));
  const clampedLon = Math.max(SLOVAKIA_MAP_BOUNDS.minLon, Math.min(SLOVAKIA_MAP_BOUNDS.maxLon, lon));
  const x =
    ((clampedLon - SLOVAKIA_MAP_BOUNDS.minLon) /
      (SLOVAKIA_MAP_BOUNDS.maxLon - SLOVAKIA_MAP_BOUNDS.minLon)) *
    100;
  const y =
    (1 -
      (clampedLat - SLOVAKIA_MAP_BOUNDS.minLat) /
        (SLOVAKIA_MAP_BOUNDS.maxLat - SLOVAKIA_MAP_BOUNDS.minLat)) *
    100;
  return { x, y };
}

// Curated verified dark-sky sites across Slovakia managed by the observatory
const CURATED_OBSERVING_SITES: ObservingSite[] = [
  {
    id: 'site-arnutovce-main',
    ownerId: 'admin-orion',
    ownerHandle: 'orion_arnutovce',
    name: 'Observatórium Orion – Arnutovce',
    regionLabel: 'Spiš · okres Spišská Nová Ves',
    approxLat: 48.99,
    approxLon: 20.53,
    bortleClass: 4,
    horizonNotes: 'Vynikajúci južný a východný horizont, stabilný seeing pre planetárnu aj hlbokovesmírnu astronómiu.',
    isVisible: true,
    moderationStatus: 'approved',
    createdAt: '2026-01-10T18:00:00Z',
  },
  {
    id: 'site-cingov-raj',
    ownerId: 'admin-orion',
    ownerHandle: 'orion_arnutovce',
    name: 'Čingov – okolie Slovenského raja',
    regionLabel: 'Spiš / Slovenský raj',
    approxLat: 48.94,
    approxLon: 20.46,
    bortleClass: 4,
    horizonNotes: 'Chránené lesné údolie s minimálnym lokálnym osvetlením, čistý zenit pre Messierove objekty.',
    isVisible: true,
    moderationStatus: 'approved',
    createdAt: '2026-02-14T20:00:00Z',
  },
  {
    id: 'site-poloniny-darksky',
    ownerId: 'admin-orion',
    ownerHandle: 'orion_arnutovce',
    name: 'Park tmavej oblohy Poloniny (Nová Sedlica)',
    regionLabel: 'Horný Zemplín · Poloniny',
    approxLat: 49.05,
    approxLon: 22.51,
    bortleClass: 2,
    horizonNotes: 'Najtmavšia obloha na Slovensku (SQM 21.75). Mliečna cesta vrhá tiene, viditeľné zodiakálne svetlo aj protisvit.',
    isVisible: true,
    moderationStatus: 'approved',
    createdAt: '2026-03-01T21:00:00Z',
  },
  {
    id: 'site-kralova-hola',
    ownerId: 'admin-orion',
    ownerHandle: 'orion_arnutovce',
    name: 'Kráľova hoľa – Telgárt (1 946 m n. m.)',
    regionLabel: 'Nízke Tatry / Horehronie',
    approxLat: 48.88,
    approxLon: 20.14,
    bortleClass: 3,
    horizonNotes: 'Vysokohorský 360° horizont, pri teplotnej inverzii je mestský smog hlboko pod pozorovateľom.',
    isVisible: true,
    moderationStatus: 'approved',
    createdAt: '2026-04-12T19:30:00Z',
  },
  {
    id: 'site-muran-javorinka',
    ownerId: 'admin-orion',
    ownerHandle: 'orion_arnutovce',
    name: 'Sedlo Javorinka – Muránska planina',
    regionLabel: 'Gemer · Muránska planina',
    approxLat: 48.78,
    approxLon: 20.08,
    bortleClass: 3,
    horizonNotes: 'Odľahlá krasová plošina, tmavý južný obzor ideálny pre nízko položené objekty v Strelcovi a Škorpiónovi.',
    isVisible: true,
    moderationStatus: 'approved',
    createdAt: '2026-05-05T21:15:00Z',
  },
  {
    id: 'site-vratna-fatra',
    ownerId: 'admin-orion',
    ownerHandle: 'orion_arnutovce',
    name: 'Vrátna dolina – Starý Dvor',
    regionLabel: 'Malá Fatra · Žilinský kraj',
    approxLat: 49.23,
    approxLon: 19.04,
    bortleClass: 3,
    horizonNotes: 'Horský kotol tieniaci svetlá miest, výborný priezor na severný a zenitálny úsek oblohy.',
    isVisible: true,
    moderationStatus: 'approved',
    createdAt: '2026-06-18T22:00:00Z',
  },
  {
    id: 'site-beskydy-darksky',
    ownerId: 'admin-orion',
    ownerHandle: 'orion_arnutovce',
    name: 'Beskydská oblasť tmavej oblohy (Makov / Klokočov)',
    regionLabel: 'Kysuce · Česko-slovenské pohraničie',
    approxLat: 49.42,
    approxLon: 18.82,
    bortleClass: 3,
    horizonNotes: 'Medzinárodný park tmavej oblohy so zvýšenou ochranou nočného prostredia a nízkym rozptylom svetla.',
    isVisible: true,
    moderationStatus: 'approved',
    createdAt: '2026-07-22T21:45:00Z',
  },
];

// Curated verified astrophotographs from the observatory & collaborating astronomers
const CURATED_GALLERY_POSTS: CommunityGalleryPost[] = [
  {
    id: 'gal-m42-orion',
    authorId: 'admin-orion',
    authorHandle: 'orion_arnutovce',
    title: 'Veľká hmlovina v Orióne (M42 / NGC 1976)',
    description:
      'Emisná a reflexná hmlovina v súhvezdí Orióna vzdialená ~1 344 ly. Detail Trapéza a prachových vlákien, stack 45 snímok po 120 s.',
    linkedArticleId: 'm42-orion',
    observedAt: '2026-11-28',
    equipment: 'Bresser Spica 130/650 EQ3 + astro-mod CMOS snímač',
    storageBucket: 'community-public',
    storagePath: 'admin/orion-m42.webp',
    imageUrl: 'https://images.unsplash.com/photo-1543722530-d2c3201371e7?auto=format&fit=crop&w=1200&q=80',
    exifStripped: true,
    visibility: 'public',
    moderationStatus: 'approved',
    createdAt: '2026-11-28T21:15:00Z',
  },
  {
    id: 'gal-m31-andromeda',
    authorId: 'admin-orion',
    authorHandle: 'orion_arnutovce',
    title: 'Galaxia v Androméde (M31) a satelity M32 & M110',
    description:
      'Najbližšia veľká špirálová galaxia vzdialená 2,5 milióna ly. Jasne viditeľné prachové ramená a jasné hviezdne jadro.',
    linkedArticleId: 'm31-andromeda',
    observedAt: '2026-10-14',
    equipment: 'ED Apo refraktor 80/480 + rovnač poľa + chladená kamera',
    storageBucket: 'community-public',
    storagePath: 'admin/andromeda-m31.webp',
    imageUrl: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=1200&q=80',
    exifStripped: true,
    visibility: 'public',
    moderationStatus: 'approved',
    createdAt: '2026-10-14T20:45:00Z',
  },
  {
    id: 'gal-m45-pleiades',
    authorId: 'admin-orion',
    authorHandle: 'orion_arnutovce',
    title: 'Hviezdokopa Plejády (M45) v Býkovi',
    description:
      'Mladá otvorená hviezdokopa obklopená modrou reflexnou hmlovinou, rozptyľujúcou svetlo horúcich hviezd spektrálnej triedy B.',
    linkedArticleId: 'pleiades-m45',
    observedAt: '2026-11-05',
    equipment: 'Newton 130/650 + CLS filter proti svetelnému smogu',
    storageBucket: 'community-public',
    storagePath: 'admin/pleiades-m45.webp',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
    exifStripped: true,
    visibility: 'public',
    moderationStatus: 'approved',
    createdAt: '2026-11-05T22:30:00Z',
  },
  {
    id: 'gal-saturn-rings',
    authorId: 'admin-orion',
    authorHandle: 'orion_arnutovce',
    title: 'Planéta Saturn a Cassiniho delenie prstencov',
    description:
      'Lucky imaging planéty Saturn pri priaznivom seeingu. Zložených 3 500 ostrých snímok z 10 000 nasnímaných frejmov.',
    linkedArticleId: 'saturn',
    observedAt: '2026-09-12',
    equipment: 'Bresser Spica 130/650 + 3x Barlow šošovka + planetárna CMOS',
    storageBucket: 'community-public',
    storagePath: 'admin/saturn-lucky.webp',
    imageUrl: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?auto=format&fit=crop&w=1200&q=80',
    exifStripped: true,
    visibility: 'public',
    moderationStatus: 'approved',
    createdAt: '2026-09-12T20:10:00Z',
  },
  {
    id: 'gal-jupiter-grs',
    authorId: 'admin-orion',
    authorHandle: 'orion_arnutovce',
    title: 'Jupiter, Veľká červená škvrna a tranzit Europy',
    description:
      'Detail oblačných pásov najväčšej planéty Slnečnej sústavy s prechodom tieňa mesiaca Europa cez rovníkovú zónu.',
    linkedArticleId: 'jupiter',
    observedAt: '2026-10-22',
    equipment: 'Dobson 200/1200 + planetárna vysokorýchlostná kamera',
    storageBucket: 'community-public',
    storagePath: 'admin/jupiter-grs.webp',
    imageUrl: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=1200&q=80',
    exifStripped: true,
    visibility: 'public',
    moderationStatus: 'approved',
    createdAt: '2026-10-22T21:40:00Z',
  },
  {
    id: 'gal-moon-tycho',
    authorId: 'admin-orion',
    authorHandle: 'orion_arnutovce',
    title: 'Kráter Tycho a južná vysočina Mesiaca',
    description:
      'Impaktný kráter Tycho s priemerom 85 km a centrálnym vrcholom. Detailne viditeľný rozsiahly lúčový systém vyvrhnutého materiálu.',
    linkedArticleId: 'moon-luna',
    observedAt: '2026-11-18',
    equipment: 'Bresser Spica 130/650 + zelený mesačný filter',
    storageBucket: 'community-public',
    storagePath: 'admin/moon-tycho.webp',
    imageUrl: 'https://images.unsplash.com/photo-1522030299830-16b8d3d049fe?auto=format&fit=crop&w=1200&q=80',
    exifStripped: true,
    visibility: 'public',
    moderationStatus: 'approved',
    createdAt: '2026-11-18T19:25:00Z',
  },
];

// Curated verified events from the observatory
const CURATED_COMMUNITY_EVENTS: CommunityEventItem[] = [
  {
    id: 'evt-orion-stargazing-weekly',
    creatorId: 'admin-orion',
    creatorHandle: 'orion_arnutovce',
    title: 'Nočné pozorovanie oblohy v Observatóriu Arnutovce',
    description:
      'Pravidelné piatkové verejné pozorovanie hviezdnej oblohy ďalekohľadmi observatória. Výklad astronóma, pozorovanie hmloviny M42 v Orióne, galaxií a planét. Podujatie sa koná len za jasného počasia.',
    eventType: 'spolocne-pozorovanie',
    startsAtIso: '2026-12-18T19:30:00+01:00',
    endsAtIso: '2026-12-18T22:30:00+01:00',
    timezone: 'Europe/Bratislava',
    approxLocation: 'Observatórium Orion – Arnutovce (areál observatória)',
    visibility: 'public',
    moderationStatus: 'approved',
  },
  {
    id: 'evt-geminidy-peak',
    creatorId: 'admin-orion',
    creatorHandle: 'orion_arnutovce',
    title: 'Meteorický roj Geminidy – Spoločné počítanie meteorov',
    description:
      'Pozorovanie maxima najaktívnejšieho meteorického roja roka s očakávanou frekvenciou až 120 meteorov za hodinu. Odporúčame teplé oblečenie a červené svetlo.',
    eventType: 'spolocne-pozorovanie',
    startsAtIso: '2026-12-13T21:00:00+01:00',
    endsAtIso: '2026-12-14T02:00:00+01:00',
    timezone: 'Europe/Bratislava',
    approxLocation: 'Čingov / Slovenský raj (lúka pri parkovisku)',
    visibility: 'public',
    moderationStatus: 'approved',
  },
  {
    id: 'evt-workshop-astrofoto',
    creatorId: 'admin-orion',
    creatorHandle: 'orion_arnutovce',
    title: 'Workshop: Základy astrofotografie zrkadlovkou a mobilom',
    description:
      'Praktický workshop pre začiatočníkov: polárne ustavenie montáže, manuálne zaostrenie na hviezdy, expozície bez pointácie a základy stackovania v programe Siril/DeepSkyStacker.',
    eventType: 'workshop',
    startsAtIso: '2027-01-09T17:00:00+01:00',
    endsAtIso: '2027-01-09T20:30:00+01:00',
    timezone: 'Europe/Bratislava',
    approxLocation: 'Prednášková sála Observatória Orion – Arnutovce',
    visibility: 'public',
    moderationStatus: 'approved',
  },
  {
    id: 'evt-jupiter-opposition',
    creatorId: 'admin-orion',
    creatorHandle: 'orion_arnutovce',
    title: 'Pozorovanie planét: Opozícia Jupitera a prstence Saturnu',
    description:
      'Špeciálny pozorovací večer venovaný Slnečnej sústave s vysokým zväčšením. Sledovanie atmosférických búrok na Jupiteri a Galileových mesiacov.',
    eventType: 'spolocne-pozorovanie',
    startsAtIso: '2027-01-23T18:30:00+01:00',
    endsAtIso: '2027-01-23T21:30:00+01:00',
    timezone: 'Europe/Bratislava',
    approxLocation: 'Observatórium Orion – Arnutovce',
    visibility: 'public',
    moderationStatus: 'approved',
  },
];

export function OrionNetworkHub({ onNavigate }: OrionNetworkHubProps) {
  const [activeTab, setActiveTab] = useState<NetworkTabId>('mapa-lokalit');
  const [selectedMapSite, setSelectedMapSite] = useState<ObservingSite | null>(
    CURATED_OBSERVING_SITES[0]
  );
  const [siteRegionFilter, setSiteRegionFilter] = useState<string>('all');

  // Gallery pagination & filter
  const [galleryPage, setGalleryPage] = useState(1);
  const [gallerySearch, setGallerySearch] = useState('');

  // Messier challenge state linked to local journal
  const [journalEntries, setJournalEntries] = useState(() => loadJournalEntries());
  const [catalogMap] = useState(() => loadCatalogStatus());
  const [messierFilter, setMessierFilter] = useState<'all' | 'done' | 'todo'>('all');
  const [messierSearch, setMessierSearch] = useState('');
  const [journalSuccessMessage, setJournalSuccessMessage] = useState<string | null>(null);

  // Filtered sites
  const visibleSites = useMemo(() => {
    if (siteRegionFilter === 'all') return CURATED_OBSERVING_SITES;
    return CURATED_OBSERVING_SITES.filter((s) => s.regionLabel.toLowerCase().includes(siteRegionFilter.toLowerCase()));
  }, [siteRegionFilter]);

  // Filtered gallery
  const filteredGallery = useMemo(() => {
    if (!gallerySearch.trim()) return CURATED_GALLERY_POSTS;
    const q = gallerySearch.toLowerCase();
    return CURATED_GALLERY_POSTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.equipment.toLowerCase().includes(q)
    );
  }, [gallerySearch]);

  const galleryPaged = useMemo(
    () => paginateItems(filteredGallery, galleryPage, 4),
    [filteredGallery, galleryPage]
  );

  // Messier challenge progress
  const messierState = useMemo(
    () => deriveMessierProgressFromRecords(journalEntries, catalogMap),
    [journalEntries, catalogMap]
  );

  const visibleMessierTargets = useMemo(() => {
    return MESSIER_CHALLENGE_CATALOG.filter((target) => {
      const claim = messierState.verifiedClaimsByKey[target.challengeKey];
      if (messierFilter === 'done' && !claim) return false;
      if (messierFilter === 'todo' && claim) return false;
      if (!messierSearch.trim()) return true;
      const q = messierSearch.toLowerCase();
      return (
        target.code.toLowerCase().includes(q) ||
        target.titleSk.toLowerCase().includes(q) ||
        target.objectTypeSk.toLowerCase().includes(q) ||
        target.constellationSk.toLowerCase().includes(q)
      );
    });
  }, [messierFilter, messierSearch, messierState]);

  const handleLogMessierObservation = (target: MessierTarget) => {
    const now = new Date();
    addJournalEntry({
      dateLabel: now.toLocaleDateString('sk-SK'),
      timeLabel: now.toLocaleTimeString('sk-SK', { hour: '2-digit', minute: '2-digit' }),
      siteName: 'Observatórium Orion – Arnutovce',
      objectName: `${target.code} (${target.titleSk})`,
      equipmentUsed: 'Bresser Spica 130/650 EQ3',
      seeingQuality: 'Veľmi dobrý (Pickering 7)',
      transparency: 'Výborná',
      ratingScore: 5,
      notes: `Pozorovanie objektu ${target.code} v súhvezdí ${target.constellationSk}. Typ objektu: ${target.objectTypeSk}. Zaznamenané cez Messierovu výzvu.`,
      weatherSummary: 'Jasná noc, stabilné podmienky',
    });
    setJournalEntries(loadJournalEntries());
    setJournalSuccessMessage(`Objekt ${target.code} bol úspešne zapísaný do vášho lokálneho denníka!`);
    setTimeout(() => setJournalSuccessMessage(null), 4000);
  };

  return (
    <section aria-labelledby="heading-orion-network" className="flex flex-col gap-8 w-full">
      {/* Curated Administration Notice Banner */}
      <div className="rounded-2xl p-6 bg-surface-container-low border border-primary/30 flex flex-col lg:flex-row lg:items-center justify-between gap-5 relative overflow-hidden">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
            <span className="material-symbols-outlined text-2xl">verified</span>
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <span className="telemetry-label text-primary">
                Sieť pozorovateľov · Observatórium Orion Arnutovce
              </span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-primary/15 text-primary border border-primary/30">
                Kurátorovaný obsah
              </span>
            </div>
            <h2 id="heading-orion-network" className="font-headline-md text-xl sm:text-2xl text-on-surface">
              Astronomická komunita a overené pozorovacie záznamy
            </h2>
            <p className="text-sm text-on-surface-variant max-w-3xl leading-relaxed">
              Všetky lokality, fotografie a podujatia sú overované a publikované administrátormi Observatória Orion.
              Návštevníci môžu prezerať celý publikovaný obsah, prepájať objekty s encyklopédiou a zapisovať si
              pozorovania do vlastného lokálneho denníka.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('pozorovanie-astrofotografia', { observingSection: 'dennik' })}
            className="px-4 py-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high border border-outline-variant/30 text-xs font-semibold text-on-surface transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-base text-electric">menu_book</span>
            <span>Môj denník</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('profil')}
            className="px-4 py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-base">manage_accounts</span>
            <span>Môj profil & dáta</span>
          </button>
        </div>
      </div>

      {/* Success Banner */}
      {journalSuccessMessage && (
        <div className="rounded-xl px-4 py-3 bg-primary/15 border border-primary/40 text-on-surface text-sm flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-base">check_circle</span>
            <span>{journalSuccessMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setJournalSuccessMessage(null)}
            className="text-xs text-on-surface-variant hover:text-on-surface cursor-pointer"
          >
            Zavrieť
          </button>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-outline-variant/20 pb-4">
        {(
          [
            { id: 'mapa-lokalit', label: 'Overené lokality (Spiš & SR)', icon: 'map' },
            { id: 'galeria-komunity', label: 'Kurátorovaná galéria', icon: 'photo_library' },
            { id: 'messier-vyzva', label: 'Messierova výzva (110)', icon: 'emoji_events' },
            { id: 'kalendar-udalosti', label: 'Astronomické podujatia', icon: 'event' },
            { id: 'sprava-obsahu', label: 'Publikačný proces & Kontakt', icon: 'info' },
          ] as { id: NetworkTabId; label: string; icon: string }[]
        ).map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'bg-surface-container text-on-surface-variant hover:text-on-surface border border-outline-variant/20'
              }`}
            >
              <span className="material-symbols-outlined text-base">{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. OVERENÉ POZOROVACIE LOKALITY */}
      {activeTab === 'mapa-lokalit' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-surface-container rounded-2xl p-6 border border-outline-variant/25 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="telemetry-label text-electric">
                  Geografická mapa overených lokalít (Slovensko & Spiš)
                </span>
                <h3 className="font-headline-sm text-lg sm:text-xl text-on-surface">
                  Miesta s nízkym svetelným znečistením (Bortle 2 – 4)
                </h3>
              </div>
              <span className="text-xs font-mono text-primary font-bold">
                {visibleSites.length} overených lokalít
              </span>
            </div>

            {/* SVG Geographic Map of Slovakia with Pins */}
            <div className="relative w-full aspect-[16/9] rounded-xl bg-surface-container-lowest border border-outline-variant/25 overflow-hidden">
              <svg viewBox="0 0 100 56" className="w-full h-full">
                <defs>
                  <pattern id="mapGrid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(221,226,246,0.08)" strokeWidth="0.3" />
                  </pattern>
                </defs>
                <rect width="100" height="56" fill="url(#mapGrid)" />
                <text x="4" y="8" fill="rgba(221,226,246,0.45)" fontSize="2.5" fontFamily="monospace">
                  49.6° N · 16.8° E — 22.6° E (Slovensko)
                </text>
                {CURATED_OBSERVING_SITES.map((site) => {
                  const pt = projectToMapPercent(site.approxLat, site.approxLon);
                  const cy = (pt.y / 100) * 56;
                  const isSelected = selectedMapSite?.id === site.id;
                  return (
                    <g
                      key={site.id}
                      onClick={() => setSelectedMapSite(site)}
                      className="cursor-pointer group"
                    >
                      <circle
                        cx={pt.x}
                        cy={cy}
                        r={isSelected ? 3.2 : 2.2}
                        fill={isSelected ? '#ffd165' : '#38bdf8'}
                        opacity={isSelected ? '0.45' : '0.25'}
                      />
                      <circle
                        cx={pt.x}
                        cy={cy}
                        r={isSelected ? 1.5 : 1.1}
                        fill={isSelected ? '#ffd165' : '#38bdf8'}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Selected site detail box */}
            {selectedMapSite && (
              <div className="bg-surface-container-low rounded-xl p-5 border border-primary/35 flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-xl">location_on</span>
                    <strong className="text-on-surface text-base">{selectedMapSite.name}</strong>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-primary/10 text-primary text-xs font-mono font-semibold border border-primary/20">
                    Bortle {selectedMapSite.bortleClass}
                  </span>
                </div>
                <span className="text-xs text-electric font-mono">
                  {selectedMapSite.regionLabel} · {selectedMapSite.approxLat.toFixed(2)}° N, {selectedMapSite.approxLon.toFixed(2)}° E
                </span>
                <p className="text-xs text-on-surface-variant leading-relaxed pt-1">
                  {selectedMapSite.horizonNotes}
                </p>
              </div>
            )}
          </div>

          {/* List of curated sites */}
          <div className="lg:col-span-5 bg-surface-container rounded-2xl p-6 border border-outline-variant/25 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="telemetry-label text-primary">Zoznam overených lokalít</span>
              <select
                aria-label="Filtrovať overené lokality podľa regiónu"
                value={siteRegionFilter}
                onChange={(e) => setSiteRegionFilter(e.target.value)}
                className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-2.5 py-1.5 text-xs text-on-surface"
              >
                <option value="all">Všetky regióny</option>
                <option value="Spiš">Spiš & Slovenský raj</option>
                <option value="Poloniny">Poloniny</option>
                <option value="Tatry">Tatry & Horehronie</option>
                <option value="Fatra">Malá Fatra</option>
              </select>
            </div>

            <div className="flex flex-col gap-3 max-h-[500px] overflow-y-auto pr-1">
              {visibleSites.map((site) => {
                const isSelected = selectedMapSite?.id === site.id;
                return (
                  <button
                    key={site.id}
                    type="button"
                    onClick={() => setSelectedMapSite(site)}
                    className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col gap-1.5 ${
                      isSelected
                        ? 'bg-primary/10 border-primary/50'
                        : 'bg-surface-container-low hover:bg-surface-container-high border-outline-variant/20'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-primary font-semibold">{site.name}</span>
                      <span className="text-on-surface-variant">Bortle {site.bortleClass}</span>
                    </div>
                    <span className="text-xs text-electric">{site.regionLabel}</span>
                    <p className="text-[11px] text-on-surface-variant line-clamp-2">
                      {site.horizonNotes}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/20 text-xs text-on-surface-variant leading-relaxed">
              <strong className="text-primary block mb-1">Overené pozorovacie lokality:</strong>
              Lokality sú zostavené na základe satelitných meraní svetelného znečistenia a praktických meraní SQM observatória. Nové lokality overuje a pridáva administrátor.
            </div>
          </div>
        </div>
      )}

      {/* 2. KURÁTOROVANÁ ASTRONOMICKÁ GALÉRIA */}
      {activeTab === 'galeria-komunity' && (
        <div className="flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="telemetry-label text-primary">
                Astrofotografie · Observatórium Orion Arnutovce
              </span>
              <h3 className="font-headline-sm text-lg sm:text-xl text-on-surface">
                Kurátorované snímky vesmíru a objektov hlbokého neba
              </h3>
            </div>
            <input
              type="text"
              value={gallerySearch}
              onChange={(e) => {
                setGallerySearch(e.target.value);
                setGalleryPage(1);
              }}
              placeholder="Hľadať hmlovinu, planétu, techniku…"
              aria-label="Hľadať v kurátorovanej galérii"
              className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-2 text-xs text-on-surface max-w-xs w-full"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {galleryPaged.items.map((post) => (
              <article
                key={post.id}
                className="bg-surface-container rounded-2xl overflow-hidden border border-outline-variant/20 flex flex-col justify-between hover:border-primary/40 transition-colors shadow-sm"
              >
                <div className="relative h-56 bg-surface-container-lowest">
                  <SmartImage
                    src={post.imageUrl}
                    alt={post.title}
                    fallbackTitle={post.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-surface/90 backdrop-blur-sm text-[11px] font-mono text-primary border border-primary/20">
                    Overená snímka
                  </span>
                </div>
                <div className="p-5 flex flex-col gap-2.5">
                  <div className="flex items-center justify-between text-xs font-mono text-on-surface-variant">
                    <span>Autor: @{post.authorHandle}</span>
                    <span>{post.observedAt}</span>
                  </div>
                  <h4 className="font-title-lg text-lg text-on-surface font-semibold">{post.title}</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">{post.description}</p>
                  <div className="p-2.5 rounded-lg bg-surface-container-low text-[11px] text-electric font-mono">
                    Technika: {post.equipment}
                  </div>
                  {post.linkedArticleId && (
                    <div className="pt-2 border-t border-outline-variant/15 flex justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate('encyklopedia', {
                            encyclopediaArticleId: post.linkedArticleId,
                          })
                        }
                        className="text-xs text-primary font-semibold hover:underline cursor-pointer flex items-center gap-1"
                      >
                        <span>Otvoriť objekt v Encyklopédii</span>
                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                      </button>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          {galleryPaged.totalPages > 1 && (
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                disabled={galleryPaged.page <= 1}
                onClick={() => setGalleryPage((p) => Math.max(1, p - 1))}
                className="px-4 py-2 rounded-xl bg-surface-container-high text-xs font-medium text-on-surface disabled:opacity-40 cursor-pointer"
              >
                Predchádzajúca
              </button>
              <span className="text-xs font-mono text-on-surface-variant">
                Strana {galleryPaged.page} z {galleryPaged.totalPages}
              </span>
              <button
                type="button"
                disabled={galleryPaged.page >= galleryPaged.totalPages}
                onClick={() => setGalleryPage((p) => p + 1)}
                className="px-4 py-2 rounded-xl bg-surface-container-high text-xs font-medium text-on-surface disabled:opacity-40 cursor-pointer"
              >
                Ďalšia
              </button>
            </div>
          )}
        </div>
      )}

      {/* 3. MESSIEROVA VÝZVA (110 OBJEKTOV) */}
      {activeTab === 'messier-vyzva' && (
        <div className="bg-surface-container rounded-2xl p-6 sm:p-8 border border-outline-variant/25 flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <span className="telemetry-label text-primary">
                Messierov katalóg (110 objektov) · Prepojené s vaším lokálnym denníkom
              </span>
              <h3 className="font-headline-sm text-xl sm:text-2xl text-on-surface mt-1">
                Splnené objekty: {messierState.completedCount} z {messierState.totalTargets} ({messierState.progressPct} %)
              </h3>
              <p className="text-xs text-on-surface-variant mt-1 max-w-2xl leading-relaxed">
                Progres sa automaticky počíta z vašich skutočných záznamov v astronomickom denníku alebo z označených objektov v Encyklopédii.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={messierSearch}
                onChange={(e) => setMessierSearch(e.target.value)}
                placeholder="Hľadať M42, M31, M45…"
                aria-label="Hľadať objekt v Messierovej výzve"
                className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-3.5 py-2 text-xs text-on-surface"
              />
              {(['all', 'done', 'todo'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setMessierFilter(f)}
                  className={`px-3.5 py-2 rounded-xl text-xs cursor-pointer font-medium ${
                    messierFilter === f
                      ? 'bg-primary text-on-primary font-bold'
                      : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {f === 'all' ? 'Všetky (110)' : f === 'done' ? 'Pozorované' : 'Čakajúce'}
                </button>
              ))}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-3 rounded-full bg-surface-container-lowest overflow-hidden border border-outline-variant/20">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${messierState.progressPct}%` }}
            />
          </div>

          {/* Messier targets grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 max-h-[540px] overflow-y-auto pr-1">
            {visibleMessierTargets.map((target) => {
              const claim = messierState.verifiedClaimsByKey[target.challengeKey];
              return (
                <div
                  key={target.challengeKey}
                  className={`rounded-xl p-4 border flex flex-col justify-between gap-3 transition-colors ${
                    claim
                      ? 'bg-primary/10 border-primary/45'
                      : 'bg-surface-container-low border-outline-variant/20 hover:border-outline-variant/40'
                  }`}
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-primary font-bold text-sm">{target.code}</span>
                      <span className="text-on-surface-variant">{target.constellationSk}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('encyklopedia', { encyclopediaArticleId: target.articleId })
                      }
                      className="text-left font-title-sm text-sm text-on-surface hover:text-primary transition-colors cursor-pointer"
                    >
                      {target.titleSk}
                    </button>
                    <span className="text-[11px] text-on-surface-variant">{target.objectTypeSk}</span>
                  </div>

                  {claim ? (
                    <span className="text-xs font-mono text-primary font-semibold flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">check_circle</span>
                      Pozorované ({claim.observedAt})
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleLogMessierObservation(target)}
                      className="px-3 py-1.5 rounded-lg bg-surface-container-high hover:bg-primary hover:text-on-primary text-xs font-medium cursor-pointer transition-colors flex items-center justify-center gap-1"
                    >
                      <span className="material-symbols-outlined text-sm">edit_note</span>
                      <span>+ Zapísať do lokálneho denníka</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. ASTRONOMICKÉ PODUJATIA */}
      {activeTab === 'kalendar-udalosti' && (
        <div className="flex flex-col gap-6">
          <div className="bg-surface-container-low rounded-xl p-4 border border-outline-variant/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-on-surface-variant">
            <span>
              Astronomické podujatia a pozorovacie noci organizuje a zverejňuje Observatórium Orion Arnutovce.
              Termíny závisia od priaznivého nočného počasia.
            </span>
            <button
              type="button"
              onClick={() => onNavigate('aktualne-na-oblohe', { skySection: 'astronomicky-kalendar' })}
              className="text-electric hover:underline cursor-pointer shrink-0 font-medium"
            >
              Pozrieť efemeridy v Oblohe dnes →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CURATED_COMMUNITY_EVENTS.map((ev) => (
              <article
                key={ev.id}
                className="bg-surface-container rounded-2xl p-6 border border-outline-variant/25 flex flex-col justify-between gap-4 shadow-sm"
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <span className="text-primary font-semibold">
                      {formatBratislavaDateTime(ev.startsAtIso)} (Europe/Bratislava)
                    </span>
                    <span className="px-2 py-0.5 rounded bg-electric/10 text-electric border border-electric/25">
                      {ev.eventType}
                    </span>
                  </div>
                  <h4 className="font-headline-sm text-lg text-on-surface font-semibold">{ev.title}</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">{ev.description}</p>
                </div>

                <div className="pt-3 border-t border-outline-variant/15 flex items-center justify-between text-xs text-on-surface-variant">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-sm text-primary">location_on</span>
                    <span>{ev.approxLocation}</span>
                  </div>
                  <span className="font-mono text-primary font-medium">Overené podujatie</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* 5. PUBLIKAČNÝ PROCES & KONTAKT */}
      {activeTab === 'sprava-obsahu' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-surface-container rounded-2xl p-6 sm:p-8 border border-outline-variant/25 flex flex-col gap-4">
            <span className="telemetry-label text-primary">
              Redakčná správa & Publikačný proces
            </span>
            <h3 className="font-headline-sm text-xl text-on-surface">
              Bezpečný, overený a odborne garantovaný obsah
            </h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              V súlade s pravidlami odbornej astronomickej platformy a bezpečnosti návštevníkov je komunitný obsah
              spravovaný výhradne administrátormi Observatória Orion – Arnutovce. Návštevníci webu nemusia vytvárať účty
              ani sa obávať úniku osobných údajov.
            </p>

            <div className="flex flex-col gap-3 pt-2">
              <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/20 flex flex-col gap-1 text-xs">
                <strong className="text-on-surface">1. Pozorovacie lokality:</strong>
                <span className="text-on-surface-variant">
                  Každé publikované miesto prechádza posúdením svetelného smogu, prístupnosti terénu a ochrany prírody.
                </span>
              </div>
              <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/20 flex flex-col gap-1 text-xs">
                <strong className="text-on-surface">2. Astrofotografie:</strong>
                <span className="text-on-surface-variant">
                  Publikujeme iba skutočné astrofotografie s technickými parametrami expozície a optiky bez generovaného AI odpadu.
                </span>
              </div>
              <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/20 flex flex-col gap-1 text-xs">
                <strong className="text-on-surface">3. Astronomické podujatia:</strong>
                <span className="text-on-surface-variant">
                  Podujatia sú koordinované priamo lektormi a astronómami observatória s certifikovaným vybavením.
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface-container-low rounded-2xl p-6 sm:p-8 border border-outline-variant/25 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-3">
              <span className="telemetry-label text-electric">Chcete navrhnúť novú lokalitu alebo snímku?</span>
              <h4 className="font-title-lg text-lg text-on-surface">
                Kontaktujte tím Observatória Orion
              </h4>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Ak poznáte výnimočné pozorovacie miesto s tmavou oblohou na Slovensku, alebo máte vlastné kalibrované astrofotografie, pošlite nám podklady na redakčné posúdenie.
              </p>
            </div>

            <div className="flex flex-col gap-2.5 pt-4 border-t border-outline-variant/20">
              <button
                type="button"
                onClick={() => onNavigate('kontakt')}
                className="w-full py-3 rounded-xl bg-primary text-on-primary font-title-sm text-xs font-semibold hover:bg-primary-container transition-colors cursor-pointer text-center"
              >
                Kontaktovať observatórium
              </button>
              <button
                type="button"
                onClick={() => onNavigate('encyklopedia')}
                className="w-full py-3 rounded-xl bg-surface-container hover:bg-surface-container-high border border-outline-variant/30 text-xs font-semibold text-on-surface transition-colors cursor-pointer text-center"
              >
                Prehľadávať encyklopédiu objektov
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
