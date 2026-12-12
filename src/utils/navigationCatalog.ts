import { AcademySectionId } from '../types/academy';
import {
  CommunitySubSection,
  MainPageId,
  NavigateOptions,
  ObservingSubSection,
  SkySubSection,
} from '../types/navigation';

export type NavGroupId = 'explore' | 'observatory' | 'community';

export interface NavPageEntry {
  id: MainPageId;
  label: string;
  shortLabel: string;
  description: string;
  icon: string;
  group: NavGroupId;
  keywords: string[];
}

export interface NavSearchTarget {
  id: string;
  label: string;
  breadcrumbLabel: string;
  description: string;
  icon: string;
  kind: 'page' | 'subsection' | 'action';
  page?: MainPageId;
  options?: NavigateOptions;
  action?: 'open-ai' | 'toggle-theme';
  keywords: string[];
}

export interface BreadcrumbItem {
  label: string;
  page?: MainPageId;
  options?: NavigateOptions;
  isCurrent?: boolean;
}

export interface BreadcrumbInput {
  currentPage: MainPageId;
  skySection?: SkySubSection;
  observingSection?: ObservingSubSection;
  communitySection?: CommunitySubSection;
  academySection?: AcademySectionId;
  lessonId?: number;
  encyclopediaHubMode?: 'catalog' | 'atlas' | 'science';
  encyclopediaCategory?: string;
  encyclopediaArticleId?: string;
  profileUsername?: string;
  magazineView?: NavigateOptions['magazineView'];
  magazineCategoryTitle?: string;
  magazineCategorySlug?: string;
  magazineArticleTitle?: string;
  magazineEventTitle?: string;
}

export const NAV_PAGE_CATALOG: NavPageEntry[] = [
  {
    id: 'domov',
    label: 'Domov',
    shortLabel: 'Domov',
    description: 'Úvod observatória, živé počasie a prehľad dnešnej noci',
    icon: 'home',
    group: 'explore',
    keywords: ['uvod', 'hlavna stranka', 'arnutovce', 'pocasie', 'home'],
  },
  {
    id: 'aktualne-na-oblohe',
    label: 'Obloha dnes',
    shortLabel: 'Obloha dnes',
    description: 'Interaktívna mapa oblohy, 3D slnečná sústava, planéty a počasie',
    icon: 'explore',
    group: 'explore',
    keywords: ['aktualne na oblohe', 'planety', 'mesiac', 'efemeridy', 'hviezdy', 'pocasie'],
  },
  {
    id: 'pozorovanie-astrofotografia',
    label: 'Pozorovanie a astrofotografia',
    shortLabel: 'Pozorovanie',
    description: 'Plánovač nocí, denník pozorovaní, svetelné znečistenie a lokality',
    icon: 'photo_camera',
    group: 'explore',
    keywords: ['astrofotografia', 'dennik', 'planovac', 'bortle', 'svetelne znecistenie', 'lokality'],
  },
  {
    id: 'encyklopedia',
    label: 'Vesmírna encyklopédia',
    shortLabel: 'Encyklopédia',
    description: '1 006 astronomických objektov, atlas 88 súhvezdí a vedecké dáta',
    icon: 'menu_book',
    group: 'explore',
    keywords: ['objekty', 'suhvezdia', 'atlas', 'galaxie', 'hmloviny', 'katalog'],
  },
  {
    id: 'magazin',
    label: 'Astronomický magazín',
    shortLabel: 'Magazín',
    description: 'Odborné články, objavy z kozmu a astronomické udalosti',
    icon: 'newspaper',
    group: 'explore',
    keywords: ['clanky', 'novinky', 'blog', 'udalosti', 'oblubene'],
  },
  {
    id: 'orion-academy',
    label: 'Akadémia Orion',
    shortLabel: 'Akadémia',
    description: '10 astronomických kurzov, 100 lekcií, vedecké laboratórium a Orion AI učiteľ',
    icon: 'school',
    group: 'explore',
    keywords: ['akademia', 'orion academy', 'kurzy', 'lekcie', 'laboratorium', 'testy', 'certifikaty'],
  },
  {
    id: 'komunita',
    label: 'Komunita a zážitok z astronómie',
    shortLabel: 'Komunita',
    description: 'Sieť pozorovateľov, výzvy, mýty a fakty, sprievodca pre začiatočníkov',
    icon: 'groups',
    group: 'community',
    keywords: ['vyzvy', 'rekordy', 'myty', 'ako zacat', 'obcianska veda', 'etika'],
  },
  {
    id: 'program',
    label: 'Program pozorovaní',
    shortLabel: 'Program',
    description: 'Večerné a denné pozorovania Slnka a nočnej oblohy v Arnutovciach',
    icon: 'event',
    group: 'observatory',
    keywords: ['slnecne pozorovanie', 'vecerne pozorovanie', 'navsteva', 'programy'],
  },
  {
    id: 'technika',
    label: 'Astronomická technika',
    shortLabel: 'Technika',
    description: 'Ďalekohľad Bresser Spica 130/650 EQ3, okuláre a príslušenstvo',
    icon: 'tune',
    group: 'observatory',
    keywords: ['bresser', 'dalekohlad', 'teleskop', 'okulary', 'barlow', 'vybava'],
  },
  {
    id: 'galeria',
    label: 'Galéria',
    shortLabel: 'Galéria',
    description: 'Výber najkrajších astronomických objektov a pohľadov na oblohu',
    icon: 'gallery_thumbnail',
    group: 'observatory',
    keywords: ['fotky', 'obrazky', 'snimky', 'vesmir'],
  },
  {
    id: 'o-nas',
    label: 'O observatóriu',
    shortLabel: 'O nás',
    description: 'Príbeh amatérskej pozorovateľne Orion v Arnutovciach na Spiši',
    icon: 'info',
    group: 'observatory',
    keywords: ['arnutovce', 'spis', 'pribeh', 'kto sme'],
  },
  {
    id: 'pravidla',
    label: 'Pravidlá návštevy',
    shortLabel: 'Pravidlá',
    description: 'Bezpečnosť pri ďalekohľade, ochrana zraku a nočný poriadok',
    icon: 'rule',
    group: 'observatory',
    keywords: ['bezpecnost', 'ochrana zraku', 'pokyny', 'navstevnici'],
  },
  {
    id: 'kontakt',
    label: 'Kontakt a návšteva',
    shortLabel: 'Kontakt',
    description: 'Adresa v Arnutovciach, dohoda návštevy a kontaktný formulár',
    icon: 'mail',
    group: 'observatory',
    keywords: ['rezervacia', 'email', 'adresa', 'mapa', 'spojenie'],
  },
  {
    id: 'profil',
    label: 'Môj profil a dáta',
    shortLabel: 'Môj profil',
    description: 'Osobný účet, postup v akadémii a správa uložených dát',
    icon: 'person',
    group: 'community',
    keywords: ['ucet', 'prihlasenie', 'nastavenia', 'data'],
  },
  {
    id: 'komunita-profilov',
    label: 'Astronomická komunita',
    shortLabel: 'Profily',
    description: 'Verejné profily pozorovateľov a prihlásenie cez Orion ID',
    icon: 'badge',
    group: 'community',
    keywords: ['orion id', 'použivatelia', 'clenovia', 'profily'],
  },
  {
    id: 'ochrana-osobnych-udajov',
    label: 'Zásady ochrany osobných údajov',
    shortTitle: undefined,
    shortLabel: 'GDPR & Ochrana údajov',
    description: 'Ako spracúvame osobné údaje podľa GDPR a zákona č. 18/2018 Z. z.',
    icon: 'privacy_tip',
    group: 'observatory',
    keywords: ['gdpr', 'ochrana osobnych udajov', 'sukromie', 'privacy', 'pravne'],
  } as NavPageEntry,
  {
    id: 'podmienky-pouzivania',
    label: 'Podmienky používania',
    shortLabel: 'Podmienky používania',
    description: 'Pravidlá používania digitálneho obsahu, Orion AI a dojednania návštev',
    icon: 'gavel',
    group: 'observatory',
    keywords: ['podmienky pouzivania', 'terms', 'pravidla webu', 'pravne'],
  },
  {
    id: 'zasady-cookies',
    label: 'Zásady používania cookies',
    shortLabel: 'Cookies',
    description: 'Prehľad cookies, localStorage a sessionStorage na webe observatória',
    icon: 'cookie',
    group: 'observatory',
    keywords: ['cookies', 'localstorage', 'sessionstorage', 'suhlas', 'pravne'],
  },
  {
    id: 'pravidla-zrusenia-rezervacie',
    label: 'Pravidlá zrušenia rezervácie',
    shortLabel: 'Zrušenie rezervácie',
    description: 'Zrušenie účasti, náhradný termín pri počasí a hotovostný príspevok',
    icon: 'event_busy',
    group: 'observatory',
    keywords: ['storno', 'zrusenie', 'rezervacia', 'platba', 'pocasie', 'pravne'],
  },
  {
    id: 'pristupnost',
    label: 'Informácie o prístupnosti',
    shortLabel: 'Prístupnosť',
    description: 'Digitálna prístupnosť WCAG 2.2 a úprimný opis terénu v Arnutovciach',
    icon: 'accessibility_new',
    group: 'observatory',
    keywords: ['pristupnost', 'wcag', 'bezbarierovy', 'accessibility', 'pravne'],
  },
  {
    id: 'identifikacia-prevadzkovatela',
    label: 'Údaje prevádzkovateľa',
    shortLabel: 'Prevádzkovateľ',
    description: 'Kontaktné a identifikačné údaje prevádzkovateľa observatória',
    icon: 'badge',
    group: 'observatory',
    keywords: ['prevadzkovatel', 'identifikacia', 'kontakt', 'pravne'],
  },
];

export const PAGE_ENTRY_MAP: Record<MainPageId, NavPageEntry> = NAV_PAGE_CATALOG.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {
    rezervacie: {
      id: 'kontakt',
      label: 'Kontakt a návšteva',
      shortLabel: 'Kontakt',
      description: 'Adresa v Arnutovciach, dohoda návštevy a kontaktný formulár',
      icon: 'mail',
      group: 'observatory',
      keywords: ['rezervacia', 'kontakt'],
    },
    'lesson-detail': {
      id: 'lesson-detail',
      label: 'Štúdium lekcie Akadémie Orion',
      shortLabel: 'Lekcia',
      description: 'Podrobný výklad lekcie v troch úrovniach, interaktívna schéma a test',
      icon: 'menu_book',
      group: 'explore',
      keywords: ['lekcia', 'studium', 'test'],
    },
  } as Record<MainPageId, NavPageEntry>
);

export const ORDERED_FLOW_PAGES: MainPageId[] = [
  'domov',
  'aktualne-na-oblohe',
  'pozorovanie-astrofotografia',
  'encyklopedia',
  'magazin',
  'orion-academy',
  'komunita',
  'program',
  'technika',
  'galeria',
  'o-nas',
  'pravidla',
  'kontakt',
];

export const SKY_SUBSECTION_LABELS: Record<SkySubSection, { label: string; desc: string; icon: string }> = {
  prehlad: {
    label: 'Prehľad oblohy',
    desc: 'Aktuálny súhrn noci nad Arnutovcami, najjasnejšie ciele a astronomické okno',
    icon: 'dashboard',
  },
  slnko: {
    label: 'Slnko',
    desc: 'Východ, západ, slnečné poludnie, občiansky/nautický/astronomický súmrak a bezpečnosť',
    icon: 'wb_sunny',
  },
  mesiac: {
    label: 'Mesiac',
    desc: 'Aktuálna fáza, osvetlenie, vek Mesiaca, východy/západy a kalendár lunárnych fáz',
    icon: 'dark_mode',
  },
  planety: {
    label: 'Planéty',
    desc: 'Aktuálne súradnice Merkúra, Venuše, Marsu, Jupitera, Saturnu, Uránu a Neptúna + 3D model',
    icon: 'public',
  },
  'astronomicke-ukazy': {
    label: 'Astronomické úkazy',
    desc: 'Aktívne astronomické upozornenia, konjunkcie, opozície, zatmenia a slnovraty',
    icon: 'flare',
  },
  'pozorovacie-podmienky': {
    label: 'Pozorovacie podmienky',
    desc: 'Živá telemetria Open-Meteo, Seeing, priezračnosť oblohy a 7-dňová predpoveď',
    icon: 'thermostat',
  },
  suhvezdia: {
    label: 'Súhvezdia',
    desc: 'Súhvezdia viditeľné dnes večer nad Arnutovcami s atlasom najjasnejších objektov',
    icon: 'star',
  },
  'meteoricke-roje': {
    label: 'Meteorické roje',
    desc: 'Ročný katalóg hlavných meteorických rojov, ZHR, rýchlosti a podmienky podľa Mesiaca',
    icon: 'auto_awesome',
  },
  'astronomicky-kalendar': {
    label: 'Astronomický kalendár',
    desc: 'Mesačný lunárny kalendár a celoročný prehľad kľúčových úkazov na oblohe',
    icon: 'calendar_month',
  },
  'mapa-oblohy': {
    label: 'Interaktívna mapa oblohy',
    desc: 'Polárna a projekčná mapa oblohy nad Arnutovcami a odporúčania okulárov',
    icon: 'travel_explore',
  },
};

const OBSERVING_SUBSECTION_LABELS: Record<
  ObservingSubSection,
  { label: string; desc: string; icon: string }
> = {
  prehlad: { label: 'Prehľad pozorovania', desc: 'Rozcestník pozorovacích nástrojov', icon: 'dashboard' },
  dennik: { label: 'Denník pozorovaní', desc: 'Osobné záznamy nocí a poznámky k objektom', icon: 'edit_note' },
  'galeria-astro': { label: 'Galéria astrofoto', desc: 'Snímky, filtre a EXIF parametre', icon: 'photo_camera' },
  'svetelne-znecistenie': { label: 'Svetelné znečistenie', desc: 'Mapa Bortle triedy v okolí Arnutoviec', icon: 'tonality' },
  podmienky: { label: 'Pozorovacie podmienky', desc: 'Rosný bod, priezračnosť a fáza Mesiaca', icon: 'cloud_sync' },
  planovac: { label: 'Plánovač pozorovania', desc: 'Výber termínu, lokality a cieľových objektov', icon: 'event_upcoming' },
  sprievodca: { label: 'Sprievodca astrofoto', desc: 'Postup fotenia a kalkulačka zväčšenia', icon: 'auto_fix_high' },
  katalog: { label: 'Katalóg cieľov', desc: 'Pozorované a plánované objekty', icon: 'checklist' },
  lokality: { label: 'Lokality Arnutovce', desc: 'Vyšný kraj, Dolný kraj a Lúka pred domom', icon: 'location_on' },
};

const COMMUNITY_SUBSECTION_LABELS: Record<
  CommunitySubSection,
  { label: string; desc: string; icon: string }
> = {
  prehlad: { label: 'Prehľad tém', desc: 'Zoznam komunitných tém a siete Orion', icon: 'dashboard' },
  'siet-pozorovatelov': { label: 'Sieť pozorovateľov', desc: 'Overené lokality tmavej oblohy a Messierova výzva', icon: 'hub' },
  vyzvy: { label: 'Pozorovacie výzvy', desc: 'Jednoduché nočné úlohy aj bez techniky', icon: 'flag' },
  'objekt-mesiaca': { label: 'Objekt mesiaca', desc: 'Odporúčaný vesmírny objekt mesiaca', icon: 'flare' },
  'otazka-tyzdna': { label: 'Otázka týždňa', desc: 'Krátky overovací kvíz pre pozorovateľov', icon: 'quiz' },
  rekordy: { label: 'Vesmírne rekordy', desc: 'Najväčšie, najjasnejšie a najextrémnejšie javy', icon: 'public' },
  'myty-fakty': { label: 'Mýty a fakty', desc: 'Najčastejšie astronomické omyly na pravú mieru', icon: 'fact_check' },
  chyby: { label: 'Časté chyby', desc: 'Rýchle riešenie problémov pri ďalekohľade', icon: 'build' },
  'ako-zacat': { label: 'Ako začať s astronómiou', desc: '4 kroky od voľného oka po vlastný ďalekohľad', icon: 'explore' },
  vybava: { label: 'Výbava pre začiatočníka', desc: 'Čo naozaj treba a čomu sa vyhnúť', icon: 'tune' },
  etika: { label: 'Bezpečnosť a etika', desc: 'Ochrana zraku, nočného pokoja a prírody', icon: 'shield' },
  'obcianska-veda': { label: 'Pomoc výskumu', desc: 'Ako sa zapojiť do občianskej vedy', icon: 'science' },
};

export const ALL_NAV_SEARCH_TARGETS: NavSearchTarget[] = [
  ...NAV_PAGE_CATALOG.map<NavSearchTarget>((p) => ({
    id: `page:${p.id}`,
    label: p.label,
    breadcrumbLabel: p.shortLabel,
    description: p.description,
    icon: p.icon,
    kind: 'page',
    page: p.id,
    keywords: [p.id, p.shortLabel, ...p.keywords],
  })),
  ...(Object.keys(SKY_SUBSECTION_LABELS) as SkySubSection[])
    .filter((k) => k !== 'prehlad')
    .map<NavSearchTarget>((sec) => ({
      id: `sky:${sec}`,
      label: SKY_SUBSECTION_LABELS[sec].label,
      breadcrumbLabel: `Obloha dnes · ${SKY_SUBSECTION_LABELS[sec].label}`,
      description: SKY_SUBSECTION_LABELS[sec].desc,
      icon: SKY_SUBSECTION_LABELS[sec].icon,
      kind: 'subsection',
      page: 'aktualne-na-oblohe',
      options: { skySection: sec },
      keywords: ['obloha', 'dnes', sec],
    })),
  ...(Object.keys(OBSERVING_SUBSECTION_LABELS) as ObservingSubSection[])
    .filter((k) => k !== 'prehlad')
    .map<NavSearchTarget>((sec) => ({
      id: `obs:${sec}`,
      label: OBSERVING_SUBSECTION_LABELS[sec].label,
      breadcrumbLabel: `Pozorovanie · ${OBSERVING_SUBSECTION_LABELS[sec].label}`,
      description: OBSERVING_SUBSECTION_LABELS[sec].desc,
      icon: OBSERVING_SUBSECTION_LABELS[sec].icon,
      kind: 'subsection',
      page: 'pozorovanie-astrofotografia',
      options: { observingSection: sec },
      keywords: ['pozorovanie', 'astrofoto', sec],
    })),
  ...(Object.keys(COMMUNITY_SUBSECTION_LABELS) as CommunitySubSection[])
    .filter((k) => k !== 'prehlad')
    .map<NavSearchTarget>((sec) => ({
      id: `comm:${sec}`,
      label: COMMUNITY_SUBSECTION_LABELS[sec].label,
      breadcrumbLabel: `Komunita · ${COMMUNITY_SUBSECTION_LABELS[sec].label}`,
      description: COMMUNITY_SUBSECTION_LABELS[sec].desc,
      icon: COMMUNITY_SUBSECTION_LABELS[sec].icon,
      kind: 'subsection',
      page: 'komunita',
      options: { communitySection: sec },
      keywords: ['komunita', sec],
    })),
  {
    id: 'enc:atlas',
    label: 'Astronomický atlas (88 súhvezdí)',
    breadcrumbLabel: 'Encyklopédia · Atlas',
    description: 'Súradnicový atlas RA/Dec a všetky oficiálne súhvezdia IAU',
    icon: 'travel_explore',
    kind: 'subsection',
    page: 'encyklopedia',
    options: { encyclopediaHubMode: 'atlas' },
    keywords: ['atlas', '88 suhvezdi', 'ra', 'dec', 'suradnice'],
  },
  {
    id: 'enc:science',
    label: 'Vedecké údaje encyklopédie',
    breadcrumbLabel: 'Encyklopédia · Vedecké údaje',
    description: 'Vedecké tabuľky, štatistiky a štruktúra katalógu',
    icon: 'query_stats',
    kind: 'subsection',
    page: 'encyklopedia',
    options: { encyclopediaHubMode: 'science' },
    keywords: ['veda', 'vedecké údaje', 'tabulky'],
  },
  {
    id: 'mag:events',
    label: 'Astronomické dianie (udalosti)',
    breadcrumbLabel: 'Magazín · Udalosti',
    description: 'Nadchádzajúce zatmenia, opozície planét a roje v magazíne',
    icon: 'event_available',
    kind: 'subsection',
    page: 'magazin',
    options: { magazineView: 'events' },
    keywords: ['magazin', 'udalosti', 'kalendar', 'dianie'],
  },
  {
    id: 'mag:favorites',
    label: 'Obľúbené články v magazíne',
    breadcrumbLabel: 'Magazín · Obľúbené',
    description: 'Vaše uložené astronomické články',
    icon: 'bookmark',
    kind: 'subsection',
    page: 'magazin',
    options: { magazineView: 'favorites' },
    keywords: ['oblubene', 'zalozky', 'magazin'],
  },
  {
    id: 'mag:admin',
    label: 'Redakčná administrácia magazínu',
    breadcrumbLabel: 'Magazín · Administrácia',
    description: 'Správa článkov, schvaľovanie a synchronizácia so Supabase',
    icon: 'admin_panel_settings',
    kind: 'subsection',
    page: 'magazin',
    options: { magazineView: 'admin' },
    keywords: ['admin', 'administracia', 'redakcia', 'magazin'],
  },
  {
    id: 'academy:concept-map',
    label: 'Akadémia · Pojmová mapa vesmíru',
    breadcrumbLabel: 'Akadémia · Pojmová mapa',
    description: 'Prepojená sieť 83 astronomických pojmov, 8 typov väzieb a hľadač vedeckých súvislostí',
    icon: 'hub',
    kind: 'subsection',
    page: 'orion-academy',
    options: { academySection: 'concept-map' },
    keywords: ['pojmova mapa', 'mapa', 'siet', 'prepojenia', 'gravitacia', 'cierne diery', 'vztahy'],
  },
  {
    id: 'academy:courses',
    label: 'Akadémia · 10 kurzov a 100 lekcií',
    breadcrumbLabel: 'Akadémia · Kurzy a lekcie',
    description: 'Kompletný študijný program od základov oblohy po relativitu',
    icon: 'menu_book',
    kind: 'subsection',
    page: 'orion-academy',
    options: { academySection: 'courses' },
    keywords: ['kurzy', 'lekcie', 'akademia', 'studium'],
  },
  {
    id: 'academy:lab',
    label: 'Akadémia · Laboratórium Orion',
    breadcrumbLabel: 'Akadémia · Laboratórium',
    description: 'Interaktívne fyzikálne simulácie dráh, optiky, exoplanét a čiernych dier',
    icon: 'science',
    kind: 'subsection',
    page: 'orion-academy',
    options: { academySection: 'lab' },
    keywords: ['laboratorium', 'simulacie', 'kepler', 'optika', 'kalkulacka'],
  },
  {
    id: 'academy:exams',
    label: 'Akadémia · Skúšky a testy',
    breadcrumbLabel: 'Akadémia · Skúšky',
    description: 'Záverečná skúška akadémie s 10 typmi úloh a kurzové testy',
    icon: 'quiz',
    kind: 'subsection',
    page: 'orion-academy',
    options: { academySection: 'exams' },
    keywords: ['skusky', 'testy', 'kviz', 'certifikat'],
  },
  {
    id: 'academy:ai-teacher',
    label: 'Akadémia · Orion AI učiteľ',
    breadcrumbLabel: 'Akadémia · AI Učiteľ',
    description: 'Individuálne vysvetľovanie astrofyziky, postupov a kontrola riešení',
    icon: 'auto_awesome',
    kind: 'subsection',
    page: 'orion-academy',
    options: { academySection: 'ai-teacher' },
    keywords: ['ai ucitel', 'tutor', 'pomoc', 'orion ai'],
  },
  {
    id: 'action:open-ai',
    label: 'Spustiť Orion AI asistenta',
    breadcrumbLabel: 'Nástroj · Orion AI',
    description: 'Otvoriť rýchly astronomický chat so 7 režimami a analýzou snímok',
    icon: 'auto_awesome',
    kind: 'action',
    action: 'open-ai',
    keywords: ['ai', 'asistent', 'chat', 'orion ai', 'kalkulacka'],
  },
  {
    id: 'action:toggle-theme',
    label: 'Prepnúť farebný režim (tmavý / svetlý)',
    breadcrumbLabel: 'Vzhľad · Téma stránky',
    description: 'Okamžite prepnúť medzi nočným a denným režimom webu',
    icon: 'contrast',
    kind: 'action',
    action: 'toggle-theme',
    keywords: ['tema', 'svetly', 'tmavy', 'režim', 'dark', 'light'],
  },
];

const CURATED_DEFAULT_IDS = [
  'page:aktualne-na-oblohe',
  'sky:pozorovacie-podmienky',
  'sky:planety',
  'sky:mapa-oblohy',
  'obs:planovac',
  'page:encyklopedia',
  'enc:atlas',
  'page:magazin',
  'page:orion-academy',
  'page:technika',
  'page:kontakt',
  'action:open-ai',
];

export function normalizeNavText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function searchNavigationTargets(query: string, limit = 10): NavSearchTarget[] {
  const normalizedQuery = normalizeNavText(query);
  if (!normalizedQuery) {
    const byId = new Map(ALL_NAV_SEARCH_TARGETS.map((item) => [item.id, item]));
    return CURATED_DEFAULT_IDS.map((id) => byId.get(id))
      .filter((item): item is NavSearchTarget => Boolean(item))
      .slice(0, limit);
  }

  const tokens = normalizedQuery.split(' ').filter(Boolean);
  const scored: { item: NavSearchTarget; score: number }[] = [];

  for (const item of ALL_NAV_SEARCH_TARGETS) {
    const labelNorm = normalizeNavText(item.label);
    const breadcrumbNorm = normalizeNavText(item.breadcrumbLabel);
    const descNorm = normalizeNavText(item.description);
    const keywordsNorm = normalizeNavText(item.keywords.join(' '));
    const combined = `${labelNorm} ${breadcrumbNorm} ${keywordsNorm} ${descNorm}`;

    const matchesAllTokens = tokens.every((tok) => combined.includes(tok));
    if (!matchesAllTokens) continue;

    let score = 0;
    if (labelNorm === normalizedQuery) score += 120;
    else if (labelNorm.startsWith(normalizedQuery)) score += 90;
    else if (labelNorm.includes(normalizedQuery)) score += 65;

    if (breadcrumbNorm.includes(normalizedQuery)) score += 30;
    if (keywordsNorm.includes(normalizedQuery)) score += 25;
    if (descNorm.includes(normalizedQuery)) score += 10;
    if (item.kind === 'page') score += 8;

    scored.push({ item, score });
  }

  scored.sort((a, b) => b.score - a.score || a.item.label.localeCompare(b.item.label, 'sk'));
  return scored.slice(0, limit).map((s) => s.item);
}

export function buildBreadcrumbs(input: BreadcrumbInput): BreadcrumbItem[] {
  if (input.currentPage === 'domov') {
    return [{ label: 'Domov', isCurrent: true }];
  }

  const trail: BreadcrumbItem[] = [{ label: 'Domov', page: 'domov' }];


  if (input.currentPage === 'komunita-profilov') {
    trail.push({ label: 'Komunita', page: 'komunita' });
    trail.push({ label: 'Astronomická komunita', isCurrent: true });
    return trail;
  }

  const pageEntry = PAGE_ENTRY_MAP[input.currentPage];
  const baseLabel = pageEntry?.shortLabel || 'Sekcia';

  if (
    input.currentPage === 'aktualne-na-oblohe' &&
    input.skySection &&
    input.skySection !== 'prehlad'
  ) {
    trail.push({
      label: baseLabel,
      page: 'aktualne-na-oblohe',
      options: { skySection: 'prehlad' },
    });
    trail.push({
      label: SKY_SUBSECTION_LABELS[input.skySection]?.label || input.skySection,
      isCurrent: true,
    });
    return trail;
  }

  if (
    input.currentPage === 'pozorovanie-astrofotografia' &&
    input.observingSection &&
    input.observingSection !== 'prehlad'
  ) {
    trail.push({
      label: baseLabel,
      page: 'pozorovanie-astrofotografia',
      options: { observingSection: 'prehlad' },
    });
    trail.push({
      label:
        OBSERVING_SUBSECTION_LABELS[input.observingSection]?.label || input.observingSection,
      isCurrent: true,
    });
    return trail;
  }

  if (
    input.currentPage === 'komunita' &&
    input.communitySection &&
    input.communitySection !== 'prehlad'
  ) {
    trail.push({
      label: baseLabel,
      page: 'komunita',
      options: { communitySection: 'prehlad' },
    });
    trail.push({
      label:
        COMMUNITY_SUBSECTION_LABELS[input.communitySection]?.label || input.communitySection,
      isCurrent: true,
    });
    return trail;
  }

  if (input.currentPage === 'encyklopedia') {
    const hasSub =
      Boolean(input.encyclopediaArticleId) ||
      Boolean(input.encyclopediaCategory && input.encyclopediaCategory !== 'all') ||
      input.encyclopediaHubMode === 'atlas' ||
      input.encyclopediaHubMode === 'science';

    if (hasSub) {
      trail.push({
        label: baseLabel,
        page: 'encyklopedia',
        options: { encyclopediaHubMode: 'catalog' },
      });

      if (input.encyclopediaArticleId) {
        trail.push({
          label: input.encyclopediaArticleId,
          isCurrent: true,
        });
      } else if (input.encyclopediaCategory && input.encyclopediaCategory !== 'all') {
        trail.push({
          label: `Kategória: ${input.encyclopediaCategory}`,
          isCurrent: true,
        });
      } else if (input.encyclopediaHubMode === 'atlas') {
        trail.push({ label: 'Astronomický atlas', isCurrent: true });
      } else if (input.encyclopediaHubMode === 'science') {
        trail.push({ label: 'Vedecké údaje', isCurrent: true });
      }
      return trail;
    }
  }

  if (input.currentPage === 'magazin' && input.magazineView && input.magazineView !== 'home') {
    trail.push({
      label: baseLabel,
      page: 'magazin',
      options: { magazineView: 'home' },
    });

    if (input.magazineView === 'category') {
      trail.push({
        label: input.magazineCategoryTitle || input.magazineCategorySlug || 'Kategória',
        isCurrent: true,
      });
      return trail;
    }

    if (input.magazineView === 'article') {
      if (input.magazineCategoryTitle && input.magazineCategorySlug) {
        trail.push({
          label: input.magazineCategoryTitle,
          page: 'magazin',
          options: {
            magazineView: 'category',
            magazineCategorySlug: input.magazineCategorySlug,
          },
        });
      }
      trail.push({
        label: input.magazineArticleTitle || 'Článok magazínu',
        isCurrent: true,
      });
      return trail;
    }

    if (input.magazineView === 'events') {
      trail.push({ label: 'Astronomické dianie', isCurrent: true });
      return trail;
    }

    if (input.magazineView === 'event-detail') {
      trail.push({
        label: 'Astronomické dianie',
        page: 'magazin',
        options: { magazineView: 'events' },
      });
      trail.push({
        label: input.magazineEventTitle || 'Detail udalosti',
        isCurrent: true,
      });
      return trail;
    }

    if (input.magazineView === 'favorites') {
      trail.push({ label: 'Obľúbené články', isCurrent: true });
      return trail;
    }

    if (input.magazineView === 'admin') {
      trail.push({ label: 'Redakčná administrácia', isCurrent: true });
      return trail;
    }
  }

  if (input.currentPage === 'orion-academy' && input.academySection) {
    const ACADEMY_SECTION_LABELS: Record<AcademySectionId, string> = {
      overview: 'Centrum Akadémie',
      'space-station': '3D Stanica Orion',
      planetarium: '3D Planetárium',
      'universe-atlas': '3D Atlas vesmíru',
      observatory: 'Virtuálne observatórium',
      modules: '30 učebných modulov',
      missions: 'Misie a výzvy',
      journal: 'Astronomický denník',
      collection: 'Zbierka objavov',
      'concept-map': 'Pojmová mapa vesmíru',
      fields: 'Odbory astronómie',
      courses: 'Kurzy a lekcie',
      'my-study': 'Moje štúdium',
      exams: 'Skúšky a testy',
      lab: 'Laboratórium Orion',
      practical: 'Praktické úlohy',
      library: 'Knižnica & Zbierka',
      'ai-teacher': 'Orion AI učiteľ',
      projects: 'Vedecké projekty',
      certificates: 'Certifikáty',
      achievements: 'Úspechy & odznaky',
      settings: 'Nastavenia & Export',
    };
    trail.push({ label: baseLabel, page: 'orion-academy' });
    trail.push({
      label: ACADEMY_SECTION_LABELS[input.academySection] || input.academySection,
      isCurrent: true,
    });
    return trail;
  }

  if (input.currentPage === 'lesson-detail') {
    trail.push({ label: 'Akadémia Orion', page: 'orion-academy', options: { academySection: 'courses' } });
    trail.push({ label: `Lekcia ${input.lessonId ?? 1}`, isCurrent: true });
    return trail;
  }

  if (input.currentPage === 'profil' && input.profileUsername) {
    trail.push({ label: baseLabel, page: 'profil' });
    trail.push({ label: `@${input.profileUsername}`, isCurrent: true });
    return trail;
  }

  trail.push({ label: pageEntry?.label || baseLabel, isCurrent: true });
  return trail;
}

export function getAdjacentFlowPages(currentPage: MainPageId): {
  prev?: NavPageEntry;
  next?: NavPageEntry;
} {
  if (currentPage === 'komunita-profilov') {
    return {
      prev: PAGE_ENTRY_MAP['komunita'],
      next: PAGE_ENTRY_MAP['program'],
    };
  }
  const idx = ORDERED_FLOW_PAGES.indexOf(currentPage);
  if (idx === -1) return {};
  const prevId = idx > 0 ? ORDERED_FLOW_PAGES[idx - 1] : undefined;
  const nextId =
    idx < ORDERED_FLOW_PAGES.length - 1 ? ORDERED_FLOW_PAGES[idx + 1] : undefined;
  return {
    prev: prevId ? PAGE_ENTRY_MAP[prevId] : undefined,
    next: nextId ? PAGE_ENTRY_MAP[nextId] : undefined,
  };
}

export interface PageSeoMetadata {
  title: string;
  description: string;
}

const ACADEMY_SECTION_SEO: Record<AcademySectionId, { label: string; desc: string }> = {
  overview: {
    label: 'Centrum Akadémie Orion',
    desc: 'Komplexná astronomická akadémia s 10 kurzami, pojmovou mapou vesmíru, 3D simuláciami a testami.',
  },
  'space-station': {
    label: '3D Vesmírna stanica Orion',
    desc: 'Interaktívna 3D vesmírna stanica s riadiacimi modulmi a orbitálnym výhľadom na Zem.',
  },
  planetarium: {
    label: '3D Planetárium Orion',
    desc: 'Priestorové planetárium s reálnymi súhvezdiami, hviezdami a pohľadmi z nočnej oblohy.',
  },
  'universe-atlas': {
    label: '3D Atlas vesmíru',
    desc: 'Interaktívny 3D atlas pokrývajúci 12 kozmických škál od Zeme po čierne diery.',
  },
  observatory: {
    label: 'Virtuálne observatórium Bresser',
    desc: 'Simulácia pozorovania cez Bresser 130/650 EQ3 s reálnou atmosférou a seeingom nad Arnutovcami.',
  },
  modules: {
    label: '30 učebných modulov',
    desc: 'Kompletný 3-úrovňový plán 30 modulov astronómie od nočnej oblohy po analýzu dát.',
  },
  missions: {
    label: 'Astronomické misie',
    desc: 'Príbehové, vedecké a objaviteľské výpravy s odmenami XP a odznakmi.',
  },
  journal: {
    label: 'Astronomický denník',
    desc: 'Osobný pozorovací denník s fotodokumentáciou a vyhodnotením cez Orion AI.',
  },
  collection: {
    label: 'Zbierka objavov',
    desc: 'Osobná galéria preskúmaných vesmírnych objektov s poznámkami a overenými zdrojmi.',
  },
  'concept-map': {
    label: 'Pojmová mapa vesmíru',
    desc: 'Interaktívna sieť 83 astronomických pojmov a vedeckých väzieb v Akadémii Orion.',
  },
  fields: {
    label: 'Odbory astronómie',
    desc: 'Prehľad odborov astronómie a astrofyziky v Akadémii Orion.',
  },
  courses: {
    label: 'Kurzy a lekcie (100 lekcií)',
    desc: 'Štruktúrovaných 10 astronomických kurzov od orientácie na oblohe po relativitu.',
  },
  'my-study': {
    label: 'Moje štúdium',
    desc: 'Osobný študijný pokrok, rozčítané lekcie a splnené úlohy v Akadémii Orion.',
  },
  exams: {
    label: 'Skúšky a testy',
    desc: 'Kurzové testy a záverečná skúška Akadémie Orion.',
  },
  lab: {
    label: 'Laboratórium Orion',
    desc: 'Interaktívne fyzikálne a optické simulácie ďalekohľadov, dráh a exoplanét.',
  },
  practical: {
    label: 'Praktické pozorovacie úlohy',
    desc: 'Úlohy spájajúce teóriu Akadémie Orion s reálnym pozorovaním oblohy.',
  },
  library: {
    label: 'Študijná knižnica & Zbierka',
    desc: 'Odborné materiály, vzorce a referenčná zbierka objektov Akadémie Orion.',
  },
  'ai-teacher': {
    label: 'Orion AI učiteľ',
    desc: 'Osobný astronomický AI mentor pre vysvetlenie postupov a astrofyziky.',
  },
  projects: {
    label: 'Vedecké projekty',
    desc: 'Študentské a pozorovateľské projekty v Akadémii Orion.',
  },
  certificates: {
    label: 'Certifikáty Akadémie',
    desc: 'Prehľad a overenie získaných certifikátov Akadémie Orion.',
  },
  achievements: {
    label: 'Úspechy a odznaky',
    desc: 'Prehľad splnených míľnikov a odznakov v Akadémii Orion.',
  },
  settings: {
    label: 'Nastavenia & Export',
    desc: 'Nastavenia vzdelávania, grafického režimu a lokálna záloha štúdia.',
  },
};

export function getPageSeoMetadata(input: BreadcrumbInput): PageSeoMetadata {
  const suffix = 'Observatórium Orion – Arnutovce';

  if (input.currentPage === 'domov') {
    return {
      title: 'Observatórium Orion – Arnutovce | Digitálne planetárium, Akadémia & Encyklopédia',
      description:
        'Amatérske observatórium v Arnutovciach na Spiši: aktuálna obloha dnes, pozorovacie podmienky, Vesmírna encyklopédia, Akadémia Orion a odborný magazín.',
    };
  }

  if (input.currentPage === 'aktualne-na-oblohe') {
    const sec = input.skySection || 'prehlad';
    const meta = SKY_SUBSECTION_LABELS[sec];
    return {
      title: `${meta.label} · Obloha dnes · ${suffix}`,
      description: `${meta.desc} – výpočty pre Arnutovce (48.99° N, 20.53° E).`,
    };
  }

  if (input.currentPage === 'pozorovanie-astrofotografia') {
    const sec = input.observingSection || 'prehlad';
    const meta = OBSERVING_SUBSECTION_LABELS[sec];
    return {
      title:
        sec === 'prehlad'
          ? `Pozorovanie a astrofotografia · ${suffix}`
          : `${meta.label} · Pozorovanie · ${suffix}`,
      description: meta.desc,
    };
  }

  if (input.currentPage === 'komunita') {
    const sec = input.communitySection || 'prehlad';
    const meta = COMMUNITY_SUBSECTION_LABELS[sec];
    return {
      title:
        sec === 'prehlad'
          ? `Komunita a zážitok z astronómie · ${suffix}`
          : `${meta.label} · Komunita · ${suffix}`,
      description: meta.desc,
    };
  }

  if (input.currentPage === 'orion-academy') {
    const sec = input.academySection || 'overview';
    const meta = ACADEMY_SECTION_SEO[sec] || ACADEMY_SECTION_SEO.overview;
    return {
      title: `${meta.label} · Akadémia Orion · ${suffix}`,
      description: meta.desc,
    };
  }

  if (input.currentPage === 'lesson-detail') {
    const num = input.lessonId ?? 1;
    return {
      title: `Lekcia ${num} · Akadémia Orion · ${suffix}`,
      description: `Študijná lekcia č. ${num} z kurzu Akadémie Orion s tromi úrovňami výkladu, pojmami a overovacím kvízom.`,
    };
  }

  if (input.currentPage === 'encyklopedia') {
    if (input.encyclopediaArticleId) {
      return {
        title: `${input.encyclopediaArticleId} · Vesmírna encyklopédia · ${suffix}`,
        description: `Encyklopedický profil vesmírneho objektu (${input.encyclopediaArticleId}) s parametrami pre amatérske pozorovanie.`,
      };
    }
    if (input.encyclopediaHubMode === 'atlas') {
      return {
        title: `Astronomický atlas (88 súhvezdí) · Vesmírna encyklopédia · ${suffix}`,
        description: 'Súradnicový atlas oblohy RA/Dec a prehľad všetkých 88 oficiálnych súhvezdí IAU.',
      };
    }
    if (input.encyclopediaHubMode === 'science') {
      return {
        title: `Vedecké údaje a tabuľky · Vesmírna encyklopédia · ${suffix}`,
        description: 'Fyzikálne tabuľky, štatistiky katalógu a odborné referencie objektov.',
      };
    }
    if (input.encyclopediaCategory && input.encyclopediaCategory !== 'all') {
      return {
        title: `Kategória ${input.encyclopediaCategory} · Vesmírna encyklopédia · ${suffix}`,
        description: `Objekty kategórie ${input.encyclopediaCategory} vo Vesmírnej encyklopédii Observatória Orion.`,
      };
    }
  }

  if (input.currentPage === 'magazin') {
    if (input.magazineView === 'events') {
      return {
        title: `Astronomické dianie a udalosti · Magazín · ${suffix}`,
        description: 'Overené astronomické udalosti, zatmenia, opozície planét a pozorovacie termíny.',
      };
    }
    if (input.magazineView === 'favorites') {
      return {
        title: `Obľúbené články · Astronomický magazín · ${suffix}`,
        description: 'Vami uložené články z Astronomického magazínu Observatória Orion.',
      };
    }
    if (input.magazineView === 'admin') {
      return {
        title: `Redakčná administrácia · Astronomický magazín · ${suffix}`,
        description: 'Interná redakčná správa článkov Astronomického magazínu.',
      };
    }
    if (input.magazineView === 'category' && input.magazineCategoryTitle) {
      return {
        title: `${input.magazineCategoryTitle} · Astronomický magazín · ${suffix}`,
        description: `Odborné články z rubriky ${input.magazineCategoryTitle} v Astronomickom magazíne Observatória Orion.`,
      };
    }
    if (input.magazineView === 'event-detail' && input.magazineEventTitle) {
      return {
        title: `${input.magazineEventTitle} · Udalosti · ${suffix}`,
        description: `Podrobnosti astronomickej udalosti ${input.magazineEventTitle} a podmienky viditeľnosti na Spiši.`,
      };
    }
    return {
      title: `Astronomický magazín · ${suffix}`,
      description:
        'Objavuj vesmír, spoznávaj najnovšie astronomické objavy a sleduj fascinujúce príbehy z kozmu v Astronomickom magazíne Observatória Orion.',
    };
  }

  if (input.currentPage === 'profil' && input.profileUsername) {
    return {
      title: `Profil @${input.profileUsername} · ${suffix}`,
      description: `Verejný pozorovateľský profil člena @${input.profileUsername} v komunite Observatória Orion.`,
    };
  }

  const entry = PAGE_ENTRY_MAP[input.currentPage];
  if (entry) {
    return {
      title: `${entry.label} · ${suffix}`,
      description: entry.description,
    };
  }

  return {
    title: suffix,
    description:
      'Amatérske observatórium, Akadémia Orion, astronomická encyklopédia a virtuálne planetárium v Arnutovciach na Spiši.',
  };
}

