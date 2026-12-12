import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { FloatingOrionChat } from './components/ai/FloatingOrionChat';
import { OPTIC_EASE } from './components/MotionPrimitives';
import { StarfieldBackdrop } from './components/StarfieldBackdrop';
import { QuickNavModal } from './components/QuickNavModal';
import {
  BackToTopButton,
  BreadcrumbContextBar,
  ScrollProgressBar,
  SectionFlowBar,
  SkipToContentLink,
} from './components/NavigationChrome';
import { DEFAULT_WEATHER, WeatherState } from './data/observatoryData';
import {
  fetchOpenMeteoWeather,
  WEATHER_AUTO_REFRESH_MS,
} from './utils/weather';
import { AcademySectionId } from './types/academy';
import {
  CommunitySubSection,
  MainPageId,
  NavigateOptions,
  ObservingSubSection,
  ProgramId,
  SkySubSection,
} from './types/navigation';
import { buildAppHash, parseAppLocation } from './utils/appRouting';
import { buildBreadcrumbs, getPageSeoMetadata } from './utils/navigationCatalog';
import { buildArticleJsonLd } from './utils/magazineLogic';
import { MagazineArticle, MagazineCategory, MagazineViewMode } from './types/magazine';
import { AuthProvider } from './context/AuthContext';

const DomovPage = lazy(() =>
  import('./pages/DomovPage').then((m) => ({ default: m.DomovPage }))
);
const AktualneNaOblohePage = lazy(() =>
  import('./pages/AktualneNaOblohePage').then((m) => ({
    default: m.AktualneNaOblohePage,
  }))
);
const PozorovanieAstrofotografiaPage = lazy(() =>
  import('./pages/PozorovanieAstrofotografiaPage').then((m) => ({
    default: m.PozorovanieAstrofotografiaPage,
  }))
);
const KomunitaPage = lazy(() =>
  import('./pages/KomunitaPage').then((m) => ({ default: m.KomunitaPage }))
);
const ONasPage = lazy(() =>
  import('./pages/ONasPage').then((m) => ({ default: m.ONasPage }))
);
const ProgramPage = lazy(() =>
  import('./pages/ProgramPage').then((m) => ({ default: m.ProgramPage }))
);
const TechnikaPage = lazy(() =>
  import('./pages/TechnikaPage').then((m) => ({ default: m.TechnikaPage }))
);
const GaleriaPage = lazy(() =>
  import('./pages/GaleriaPage').then((m) => ({ default: m.GaleriaPage }))
);
const EncyklopediaPage = lazy(() =>
  import('./pages/EncyklopediaPage').then((m) => ({ default: m.EncyklopediaPage }))
);
const KontaktPage = lazy(() =>
  import('./pages/KontaktPage').then((m) => ({ default: m.KontaktPage }))
);
const PravidlaPage = lazy(() =>
  import('./pages/PravidlaPage').then((m) => ({ default: m.PravidlaPage }))
);
const ProfilePage = lazy(() =>
  import('./pages/ProfilePage').then((m) => ({ default: m.ProfilePage }))
);
const CommunityProfilesPage = lazy(() =>
  import('./pages/CommunityProfilesPage').then((m) => ({ default: m.CommunityProfilesPage }))
);
const MagazinPage = lazy(() =>
  import('./pages/MagazinPage').then((m) => ({ default: m.MagazinPage }))
);
const OrionAcademyPage = lazy(() =>
  import('./pages/OrionAcademyPage').then((m) => ({ default: m.OrionAcademyPage }))
);
const LessonDetailPage = lazy(() =>
  import('./pages/LessonDetailPage').then((m) => ({ default: m.LessonDetailPage }))
);
const LegalPage = lazy(() =>
  import('./pages/LegalPage').then((m) => ({ default: m.LegalPage }))
);

function PageLoader() {
  return (
    <div
      className="min-h-[60vh] w-full flex flex-col items-center justify-center gap-4 px-margin py-space-xl"
      role="status"
      aria-live="polite"
    >
      <div className="relative flex items-center justify-center w-12 h-12">
        <span className="absolute inset-0 rounded-full border-2 border-primary/20" />
        <span className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary animate-spin" />
        <span className="w-2 h-2 rounded-full bg-primary" />
      </div>
      <span className="font-label-md text-label-md text-on-surface-variant tracking-wide">
        Načítavam sekciu observatória…
      </span>
    </div>
  );
}

const VALID_PAGES: MainPageId[] = [
  'domov',
  'aktualne-na-oblohe',
  'pozorovanie-astrofotografia',
  'komunita',
  'o-nas',
  'program',
  'technika',
  'galeria',
  'encyklopedia',
  'magazin',
  'orion-academy',
  'lesson-detail',
  'pravidla',
  'kontakt',
  'profil',
  'komunita-profilov',
];

const PAGE_TITLES: Record<MainPageId, string> = {
  domov: 'Domov',
  'aktualne-na-oblohe': 'Obloha dnes',
  'pozorovanie-astrofotografia': 'Pozorovanie a astrofotografia',
  komunita: 'Komunita a zážitok z astronómie',
  'o-nas': 'O nás',
  program: 'Program pozorovaní',
  technika: 'Technika',
  galeria: 'Galéria',
  encyklopedia: 'Vesmírna encyklopédia',
  magazin: 'Astronomický magazín',
  'orion-academy': 'Orion Academy',
  'lesson-detail': 'Lekcia Akadémie Orion',
  pravidla: 'Pravidlá pre návštevníkov',
  rezervacie: 'Kontakt',
  kontakt: 'Kontakt',
  profil: 'Používateľský profil',
  'komunita-profilov': 'Astronomická komunita',
  'ochrana-osobnych-udajov': 'Zásady ochrany osobných údajov',
  'podmienky-pouzivania': 'Podmienky používania',
  'zasady-cookies': 'Zásady používania cookies',
  'pravidla-zrusenia-rezervacie': 'Pravidlá zrušenia rezervácie',
  pristupnost: 'Informácie o prístupnosti',
  'identifikacia-prevadzkovatela': 'Údaje prevádzkovateľa',
};

const initialRoute = parseAppLocation();

export function App() {
  const [currentPage, setCurrentPage] = useState<MainPageId>(initialRoute.page);
  const [skySection, setSkySection] = useState<SkySubSection>(
    initialRoute.skySection || 'prehlad'
  );
  const [observingSection, setObservingSection] = useState<ObservingSubSection>(
    initialRoute.observingSection || 'prehlad'
  );
  const [communitySection, setCommunitySection] = useState<CommunitySubSection>(
    initialRoute.communitySection || 'prehlad'
  );
  const [academySection, setAcademySection] = useState<AcademySectionId | undefined>(
    initialRoute.academySection
  );
  const [academyConceptId, setAcademyConceptId] = useState<string | undefined>(
    initialRoute.academyConceptId
  );
  const [lessonId, setLessonId] = useState<number | undefined>(initialRoute.lessonId);
  const [encyclopediaArticleId, setEncyclopediaArticleId] = useState<string | undefined>(
    initialRoute.encyclopediaArticleId
  );
  const [encyclopediaHubMode, setEncyclopediaHubMode] = useState<
    'catalog' | 'atlas' | 'science' | undefined
  >(initialRoute.encyclopediaHubMode);
  const [encyclopediaCategory, setEncyclopediaCategory] = useState<string | undefined>(
    initialRoute.encyclopediaCategory
  );
  const [skyTargetArticleId, setSkyTargetArticleId] = useState<string | undefined>(
    initialRoute.skyTargetArticleId
  );
  const [selectedProgram, setSelectedProgram] = useState<ProgramId | undefined>(
    initialRoute.program
  );
  const [profileUsername, setProfileUsername] = useState<string | undefined>(initialRoute.username);
  const [magazineView, setMagazineView] = useState<MagazineViewMode | undefined>(
    initialRoute.magazineView
  );
  const [magazineSlug, setMagazineSlug] = useState<string | undefined>(initialRoute.magazineSlug);
  const [magazineCategorySlug, setMagazineCategorySlug] = useState<string | undefined>(
    initialRoute.magazineCategorySlug
  );
  const [magazineEventSlug, setMagazineEventSlug] = useState<string | undefined>(
    initialRoute.magazineEventSlug
  );
  const [activeMagArticle, setActiveMagArticle] = useState<MagazineArticle | null>(null);
  const [activeMagCategory, setActiveMagCategory] = useState<MagazineCategory | undefined>(
    undefined
  );
  const [weather, setWeather] = useState<WeatherState>(DEFAULT_WEATHER);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [quickNavOpen, setQuickNavOpen] = useState(false);
  const [navHistory, setNavHistory] = useState<{ page: MainPageId; options?: NavigateOptions }[]>(
    []
  );
  const currentRouteRef = useRef<{ page: MainPageId; options?: NavigateOptions }>({
    page: initialRoute.page,
    options: {
      skySection: initialRoute.skySection,
      skyTargetArticleId: initialRoute.skyTargetArticleId,
      observingSection: initialRoute.observingSection,
      communitySection: initialRoute.communitySection,
      academySection: initialRoute.academySection,
      lessonId: initialRoute.lessonId,
      encyclopediaArticleId: initialRoute.encyclopediaArticleId,
      encyclopediaHubMode: initialRoute.encyclopediaHubMode,
      encyclopediaCategory: initialRoute.encyclopediaCategory,
      program: initialRoute.program,
      username: initialRoute.username,
      magazineView: initialRoute.magazineView,
      magazineSlug: initialRoute.magazineSlug,
      magazineCategorySlug: initialRoute.magazineCategorySlug,
      magazineEventSlug: initialRoute.magazineEventSlug,
    },
  });
  const skipNextHistoryPushRef = useRef(false);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  useEffect(() => {
    const handleToggleEvent = () => {
      toggleTheme();
    };
    window.addEventListener('orion-toggle-theme', handleToggleEvent);
    return () => window.removeEventListener('orion-toggle-theme', handleToggleEvent);
  }, [toggleTheme]);

  useEffect(() => {
    const onGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setQuickNavOpen((prev) => !prev);
        return;
      }
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const target = e.target as HTMLElement | null;
        const tag = target?.tagName?.toLowerCase();
        if (
          tag === 'input' ||
          tag === 'textarea' ||
          tag === 'select' ||
          target?.isContentEditable
        ) {
          return;
        }
        e.preventDefault();
        setQuickNavOpen(true);
      }
    };
    window.addEventListener('keydown', onGlobalKeyDown);
    return () => window.removeEventListener('keydown', onGlobalKeyDown);
  }, []);

  useEffect(() => {
    const upsertMeta = (attr: 'name' | 'property', key: string, value: string) => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    const upsertCanonical = (href: string) => {
      let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = href;
    };

    const existingJsonLd = document.getElementById('orion-dynamic-jsonld');
    const currentUrl = `${window.location.origin}${window.location.pathname}${window.location.hash || ''}`;
    const isAdminRoute = currentPage === 'magazin' && magazineView === 'admin';
    upsertMeta('name', 'robots', isAdminRoute ? 'noindex, nofollow' : 'index, follow');

    if (currentPage === 'magazin' && activeMagArticle) {
      const seoTitle = activeMagArticle.seo.seoTitle || activeMagArticle.title;
      const seoDesc = activeMagArticle.seo.metaDescription || activeMagArticle.intro;
      const seoImg = activeMagArticle.seo.ogImage || activeMagArticle.heroImage;
      const canonical = activeMagArticle.seo.canonicalUrl || currentUrl;

      document.title = seoTitle;
      upsertMeta('name', 'description', seoDesc);
      upsertMeta('property', 'og:title', seoTitle);
      upsertMeta('property', 'og:description', seoDesc);
      upsertMeta('property', 'og:url', canonical);
      if (seoImg) {
        upsertMeta('property', 'og:image', seoImg);
      }
      upsertMeta('property', 'og:type', 'article');
      upsertMeta('name', 'twitter:title', seoTitle);
      upsertMeta('name', 'twitter:description', seoDesc);
      upsertCanonical(canonical);

      const script = existingJsonLd || document.createElement('script');
      script.id = 'orion-dynamic-jsonld';
      script.setAttribute('type', 'application/ld+json');
      script.textContent = buildArticleJsonLd(activeMagArticle, activeMagCategory);
      if (!existingJsonLd) document.head.appendChild(script);
    } else {
      const seoMeta = getPageSeoMetadata({
        currentPage,
        skySection,
        observingSection,
        communitySection,
        academySection,
        lessonId,
        encyclopediaHubMode,
        encyclopediaCategory,
        encyclopediaArticleId,
        profileUsername,
        magazineView,
        magazineCategoryTitle: activeMagCategory?.title,
        magazineCategorySlug,
        magazineEventTitle: magazineEventSlug,
      });

      document.title = seoMeta.title;
      upsertMeta('name', 'description', seoMeta.description);
      upsertMeta('property', 'og:title', seoMeta.title);
      upsertMeta('property', 'og:description', seoMeta.description);
      upsertMeta('property', 'og:url', currentUrl);
      upsertMeta('property', 'og:type', 'website');
      upsertMeta('name', 'twitter:title', seoMeta.title);
      upsertMeta('name', 'twitter:description', seoMeta.description);
      upsertCanonical(currentUrl);
      if (existingJsonLd) existingJsonLd.remove();
    }
  }, [
    currentPage,
    skySection,
    observingSection,
    communitySection,
    academySection,
    lessonId,
    encyclopediaHubMode,
    encyclopediaCategory,
    encyclopediaArticleId,
    profileUsername,
    magazineView,
    magazineCategorySlug,
    magazineEventSlug,
    activeMagArticle,
    activeMagCategory,
  ]);

  const fetchLiveWeather = useCallback(async (forceRefresh = false) => {
    let snapshot: WeatherState | undefined;
    setWeather((prev) => {
      snapshot = prev;
      return { ...prev, loading: true };
    });

    const nextWeather = await fetchOpenMeteoWeather({
      forceRefresh,
      previousState: snapshot,
    });
    setWeather(nextWeather);
  }, []);

  useEffect(() => {
    void fetchLiveWeather(false);
    const intervalId = window.setInterval(() => {
      void fetchLiveWeather(true);
    }, WEATHER_AUTO_REFRESH_MS);
    return () => window.clearInterval(intervalId);
  }, [fetchLiveWeather]);

  useEffect(() => {
    const onLocationChange = () => {
      const route = parseAppLocation();
      setCurrentPage(route.page);
      setSkySection(route.skySection || 'prehlad');
      setSkyTargetArticleId(route.skyTargetArticleId);
      setObservingSection(route.observingSection || 'prehlad');
      setCommunitySection(route.communitySection || 'prehlad');
      setAcademySection(route.academySection);
      setAcademyConceptId(route.academyConceptId);
      setLessonId(route.lessonId);
      setEncyclopediaArticleId(route.encyclopediaArticleId);
      setEncyclopediaHubMode(route.encyclopediaHubMode);
      setEncyclopediaCategory(route.encyclopediaCategory);
      setSelectedProgram(route.program);
      setProfileUsername(route.username);
      setMagazineView(route.magazineView);
      setMagazineSlug(route.magazineSlug);
      setMagazineCategorySlug(route.magazineCategorySlug);
      setMagazineEventSlug(route.magazineEventSlug);
    };
    window.addEventListener('hashchange', onLocationChange);
    window.addEventListener('popstate', onLocationChange);
    return () => {
      window.removeEventListener('hashchange', onLocationChange);
      window.removeEventListener('popstate', onLocationChange);
    };
  }, []);

  const handleNavigate = useCallback(
    (rawPage: MainPageId, options?: NavigateOptions) => {
      const page = ((rawPage as string) === 'rezervacie' ? 'kontakt' : rawPage) as MainPageId;
      const nextHash = buildAppHash(page, options);
      const prevHash = buildAppHash(currentRouteRef.current.page, currentRouteRef.current.options);

      if (!skipNextHistoryPushRef.current && prevHash !== nextHash) {
        const snapshot = currentRouteRef.current;
        setNavHistory((prev) => [...prev.slice(-24), snapshot]);
      }
      skipNextHistoryPushRef.current = false;
      currentRouteRef.current = { page, options };

      setCurrentPage(page);

      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }

      if (page === 'magazin') {
        setMagazineView(options?.magazineView || 'home');
        setMagazineSlug(options?.magazineSlug);
        setMagazineCategorySlug(options?.magazineCategorySlug);
        setMagazineEventSlug(options?.magazineEventSlug);
      }

      if (page === 'aktualne-na-oblohe') {
        setSkySection(options?.skySection || 'prehlad');
        setSkyTargetArticleId(options?.skyTargetArticleId);
      } else {
        setSkySection('prehlad');
        setSkyTargetArticleId(undefined);
      }

      if (page === 'pozorovanie-astrofotografia') {
        setObservingSection(options?.observingSection || 'prehlad');
      } else {
        setObservingSection('prehlad');
      }

      if (page === 'komunita') {
        setCommunitySection(options?.communitySection || 'prehlad');
      } else {
        setCommunitySection('prehlad');
      }

      if (page === 'orion-academy') {
        setAcademySection(options?.academySection);
        setAcademyConceptId(options?.academyConceptId);
      } else {
        setAcademySection(undefined);
        setAcademyConceptId(undefined);
      }

      if (page === 'lesson-detail') {
        setLessonId(options?.lessonId ?? 1);
      } else {
        setLessonId(undefined);
      }

      if (page === 'encyklopedia') {
        setEncyclopediaArticleId(options?.encyclopediaArticleId);
        setEncyclopediaHubMode(options?.encyclopediaHubMode);
        setEncyclopediaCategory(options?.encyclopediaCategory);
      } else {
        setEncyclopediaArticleId(undefined);
        setEncyclopediaHubMode(undefined);
        setEncyclopediaCategory(undefined);
      }


      if (page === 'profil') {
        setProfileUsername(options?.username);
      } else {
        setProfileUsername(undefined);
      }

      if (page === 'kontakt') {
        setSelectedProgram(options?.program);
      } else {
        setSelectedProgram(undefined);
      }

      if (options?.scrollToTop !== false && !options?.skyTargetArticleId) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  const handleSelectSkySubSection = useCallback((section: SkySubSection) => {
    setSkySection(section);
    setSkyTargetArticleId(undefined);
    const nextHash = buildAppHash('aktualne-na-oblohe', { skySection: section });
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
  }, []);

  const handleSelectObservingSubSection = useCallback((section: ObservingSubSection) => {
    setObservingSection(section);
    const nextHash = buildAppHash('pozorovanie-astrofotografia', { observingSection: section });
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
  }, []);

  const handleSelectCommunitySubSection = useCallback((section: CommunitySubSection) => {
    setCommunitySection(section);
    const nextHash = buildAppHash('komunita', { communitySection: section });
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
  }, []);

  const handleSelectAcademySection = useCallback((section?: AcademySectionId) => {
    setAcademySection(section);
    const nextHash = buildAppHash('orion-academy', section ? { academySection: section } : undefined);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
  }, []);

  const handleSyncEncyclopediaRoute = useCallback(
    (opts: {
      encyclopediaArticleId?: string;
      encyclopediaHubMode?: 'catalog' | 'atlas' | 'science';
      encyclopediaCategory?: string;
    }) => {
      setEncyclopediaArticleId(opts.encyclopediaArticleId);
      setEncyclopediaHubMode(opts.encyclopediaHubMode);
      setEncyclopediaCategory(opts.encyclopediaCategory);
      const nextHash = buildAppHash('encyklopedia', opts);
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
    },
    []
  );

  const breadcrumbs = useMemo(
    () =>
      buildBreadcrumbs({
        currentPage,
        skySection,
        observingSection,
        communitySection,
        academySection,
        lessonId,
        encyclopediaHubMode,
        encyclopediaCategory,
        encyclopediaArticleId,
        profileUsername,
        magazineView,
        magazineCategoryTitle: activeMagCategory?.title,
        magazineCategorySlug,
        magazineArticleTitle: activeMagArticle?.title,
        magazineEventTitle: magazineEventSlug,
      }),
    [
      currentPage,
      skySection,
      observingSection,
      communitySection,
      academySection,
      lessonId,
      encyclopediaHubMode,
      encyclopediaCategory,
      encyclopediaArticleId,
      profileUsername,
      magazineView,
      activeMagCategory?.title,
      magazineCategorySlug,
      activeMagArticle?.title,
      magazineEventSlug,
    ]
  );

  const handleGoBack = useCallback(() => {
    if (navHistory.length > 0) {
      const previous = navHistory[navHistory.length - 1];
      setNavHistory((prev) => prev.slice(0, -1));
      skipNextHistoryPushRef.current = true;
      handleNavigate(previous.page, previous.options);
      return;
    }
    const parentCrumb =
      breadcrumbs.length >= 3 ? breadcrumbs[breadcrumbs.length - 2] : undefined;
    if (parentCrumb?.page) {
      handleNavigate(parentCrumb.page, parentCrumb.options);
      return;
    }
    handleNavigate('domov');
  }, [navHistory, breadcrumbs, handleNavigate]);

  return (
    <AuthProvider>
      <MotionConfig reducedMotion="user">
      <motion.div
        key={theme}
        initial={{ opacity: 0.75 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35, ease: OPTIC_EASE }}
        className="min-h-screen flex flex-col bg-surface text-on-surface font-body-md relative transition-colors duration-300"
      >
        <SkipToContentLink />
        <ScrollProgressBar />
        <StarfieldBackdrop />

        <Header
          currentPage={currentPage}
          skySection={skySection}
          observingSection={observingSection}
          academySection={academySection}
          encyclopediaHubMode={encyclopediaHubMode}
          magazineView={magazineView}
          onNavigate={handleNavigate}
          weather={weather}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenQuickNav={() => setQuickNavOpen(true)}
        />

        <main
          id="main-content"
          tabIndex={-1}
          className="relative z-10 w-full pt-16 bg-transparent flex-1 focus:outline-none"
        >
          <div
            role="note"
            className="relative z-30 w-full bg-amber-950/75 backdrop-blur-md border-b border-amber-500/30 text-amber-200 text-xs print:hidden"
          >
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-2 flex items-center justify-center gap-2 text-center">
              <span className="material-symbols-outlined text-[15px] text-amber-300 shrink-0" aria-hidden="true">
                construction
              </span>
              <span>
                <strong>Projekt Observatórium Orion je ešte vo vývoji.</strong> Web, funkcie a vzdelávacie programy priebežne rozširujeme a testujeme.
              </span>
            </div>
          </div>

          <AnimatePresence>
            {currentPage !== 'domov' && !(currentPage === 'orion-academy' && !academySection) && (
              <BreadcrumbContextBar
                breadcrumbs={breadcrumbs}
                canGoBackInHistory={navHistory.length > 0}
                onGoBack={handleGoBack}
                onNavigate={handleNavigate}
                onOpenQuickNav={() => setQuickNavOpen(true)}
              />
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: OPTIC_EASE }}
              className="w-full"
            >
              <Suspense fallback={<PageLoader />}>
                {currentPage === 'domov' && (
                  <DomovPage
                    onNavigate={handleNavigate}
                    weather={weather}
                    onRefreshWeather={() => void fetchLiveWeather(true)}
                  />
                )}
                {currentPage === 'aktualne-na-oblohe' && (
                  <AktualneNaOblohePage
                    onNavigate={handleNavigate}
                    activeSubSection={skySection}
                    onSelectSubSection={handleSelectSkySubSection}
                    targetArticleId={skyTargetArticleId}
                    weather={weather}
                    onRefreshWeather={() => void fetchLiveWeather(true)}
                  />
                )}
                {currentPage === 'pozorovanie-astrofotografia' && (
                  <PozorovanieAstrofotografiaPage
                    onNavigate={handleNavigate}
                    weather={weather}
                    onRefreshWeather={() => void fetchLiveWeather(true)}
                    activeSubSection={observingSection}
                    onSelectSubSection={handleSelectObservingSubSection}
                  />
                )}
                {currentPage === 'komunita' && (
                  <KomunitaPage
                    onNavigate={handleNavigate}
                    activeSubSection={communitySection}
                    onSelectSubSection={handleSelectCommunitySubSection}
                  />
                )}
                {currentPage === 'o-nas' && <ONasPage onNavigate={handleNavigate} />}
                {currentPage === 'program' && <ProgramPage onNavigate={handleNavigate} />}
                {currentPage === 'technika' && <TechnikaPage onNavigate={handleNavigate} />}
                {currentPage === 'galeria' && <GaleriaPage onNavigate={handleNavigate} />}
                {currentPage === 'encyklopedia' && (
                  <EncyklopediaPage
                    onNavigate={handleNavigate}
                    weather={weather}
                    initialArticleId={encyclopediaArticleId}
                    initialHubMode={encyclopediaHubMode}
                    initialCategory={encyclopediaCategory}
                    onSyncRoute={handleSyncEncyclopediaRoute}
                  />
                )}
                {currentPage === 'magazin' && (
                  <MagazinPage
                    onNavigate={handleNavigate}
                    initialView={magazineView || 'home'}
                    initialArticleSlug={magazineSlug}
                    initialCategorySlug={magazineCategorySlug}
                    initialEventSlug={magazineEventSlug}
                    onActiveArticleChange={(art, cat) => {
                      setActiveMagArticle(art);
                      setActiveMagCategory(cat);
                    }}
                  />
                )}
                {currentPage === 'orion-academy' && (
                  <OrionAcademyPage
                    onNavigate={handleNavigate}
                    initialSection={academySection}
                    initialConceptId={academyConceptId}
                    onSelectSection={handleSelectAcademySection}
                    weather={weather}
                  />
                )}
                {currentPage === 'lesson-detail' && (
                  <LessonDetailPage
                    lessonId={lessonId}
                    onNavigate={handleNavigate}
                  />
                )}
                {currentPage === 'pravidla' && <PravidlaPage onNavigate={handleNavigate} />}
                {currentPage === 'kontakt' && (
                  <KontaktPage initialProgram={selectedProgram} onNavigate={handleNavigate} />
                )}
                {currentPage === 'profil' && (
                  <ProfilePage username={profileUsername} onNavigate={handleNavigate} />
                )}
                {currentPage === 'komunita-profilov' && (
                  <CommunityProfilesPage onNavigate={handleNavigate} />
                )}
                {(currentPage === 'ochrana-osobnych-udajov' ||
                  currentPage === 'podmienky-pouzivania' ||
                  currentPage === 'zasady-cookies' ||
                  currentPage === 'pravidla-zrusenia-rezervacie' ||
                  currentPage === 'pristupnost' ||
                  currentPage === 'identifikacia-prevadzkovatela') && (
                  <LegalPage pageId={currentPage} onNavigate={handleNavigate} />
                )}
              </Suspense>
            </motion.div>
          </AnimatePresence>
        </main>

        <SectionFlowBar
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onOpenQuickNav={() => setQuickNavOpen(true)}
        />
        <Footer onNavigate={handleNavigate} />
        <BackToTopButton />
        <FloatingOrionChat weather={weather} onNavigate={handleNavigate} />
        <QuickNavModal
          isOpen={quickNavOpen}
          onClose={() => setQuickNavOpen(false)}
          onNavigate={handleNavigate}
          onToggleTheme={toggleTheme}
        />
        <CookieConsentBanner currentPage={currentPage} onNavigate={handleNavigate} />
      </motion.div>
      </MotionConfig>
    </AuthProvider>
  );
}

export default App;
