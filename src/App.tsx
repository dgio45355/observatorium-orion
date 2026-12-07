import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { FloatingOrionChat } from './components/ai/FloatingOrionChat';
import { OPTIC_EASE } from './components/MotionPrimitives';
import { StarfieldBackdrop } from './components/StarfieldBackdrop';
import { DEFAULT_WEATHER, WeatherState } from './data/observatoryData';
import {
  fetchOpenMeteoWeather,
  WEATHER_AUTO_REFRESH_MS,
} from './utils/weather';
import {
  CommunitySubSection,
  MainPageId,
  NavigateOptions,
  ObservingSubSection,
  ProgramId,
  SkySubSection,
} from './types/navigation';
import { parseAppLocation } from './utils/appRouting';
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
const OrionAcademyPage = lazy(() =>
  import('./pages/OrionAcademyPage').then((m) => ({ default: m.OrionAcademyPage }))
);
const LessonDetailPage = lazy(() =>
  import('./pages/LessonDetailPage').then((m) => ({ default: m.LessonDetailPage }))
);
const ProfilePage = lazy(() =>
  import('./pages/ProfilePage').then((m) => ({ default: m.ProfilePage }))
);
const CommunityProfilesPage = lazy(() =>
  import('./pages/CommunityProfilesPage').then((m) => ({ default: m.CommunityProfilesPage }))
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
  'pravidla',
  'kontakt',
  'orion-academy',
  'lesson-detail',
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
  pravidla: 'Pravidlá pre návštevníkov',
  rezervacie: 'Kontakt',
  kontakt: 'Kontakt',
  'orion-academy': 'Akadémia Orion',
  'lesson-detail': 'Lekcia akadémie',
  profil: 'Používateľský profil',
  'komunita-profilov': 'Astronomická komunita',
};

const initialRoute = parseAppLocation();

export function App() {
  const [currentPage, setCurrentPage] = useState<MainPageId>(initialRoute.page);
  const [skySection, setSkySection] = useState<SkySubSection>('prehlad');
  const [observingSection, setObservingSection] =
    useState<ObservingSubSection>('prehlad');
  const [communitySection, setCommunitySection] =
    useState<CommunitySubSection>('prehlad');
  const [encyclopediaArticleId, setEncyclopediaArticleId] = useState<string | undefined>(
    undefined
  );
  const [encyclopediaHubMode, setEncyclopediaHubMode] = useState<
    'catalog' | 'atlas' | 'science' | undefined
  >(undefined);
  const [encyclopediaCategory, setEncyclopediaCategory] = useState<string | undefined>(undefined);
  const [skyTargetArticleId, setSkyTargetArticleId] = useState<string | undefined>(undefined);
  const [selectedProgram, setSelectedProgram] = useState<ProgramId | undefined>(undefined);
  const [lessonId, setLessonId] = useState<number | undefined>(initialRoute.lessonId);
  const [profileUsername, setProfileUsername] = useState<string | undefined>(initialRoute.username);
  const [weather, setWeather] = useState<WeatherState>(DEFAULT_WEATHER);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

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
    const label = PAGE_TITLES[currentPage] || 'Observatórium Orion';
    document.title =
      currentPage === 'domov'
        ? 'Observatórium Orion – Arnutovce | Digitálne planetárium, Akadémia & Encyklopédia'
        : `${label} · Observatórium Orion – Arnutovce`;
  }, [currentPage]);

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
      if (route.lessonId !== undefined) setLessonId(route.lessonId);
      if (route.username !== undefined) setProfileUsername(route.username);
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
      setCurrentPage(page);

      if (page === 'profil' && options?.username) {
        window.location.hash = `#profil/${options.username}`;
      } else if (page === 'lesson-detail' && options?.lessonId) {
        window.location.hash = `#lekcia/${options.lessonId}`;
      } else {
        window.location.hash = page;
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

      if (page === 'encyklopedia') {
        setEncyclopediaArticleId(options?.encyclopediaArticleId);
        setEncyclopediaHubMode(options?.encyclopediaHubMode);
        setEncyclopediaCategory(options?.encyclopediaCategory);
      } else {
        setEncyclopediaArticleId(undefined);
        setEncyclopediaHubMode(undefined);
        setEncyclopediaCategory(undefined);
      }

      if (page === 'lesson-detail') {
        setLessonId(options?.lessonId || 1);
      } else {
        setLessonId(undefined);
      }

      if (page === 'profil') {
        setProfileUsername(options?.username);
      } else {
        setProfileUsername(undefined);
      }

      if (options?.program) {
        setSelectedProgram(options.program);
      }

      if (options?.scrollToTop !== false && !options?.skyTargetArticleId) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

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
        <StarfieldBackdrop />

        <Header
          currentPage={currentPage}
          onNavigate={handleNavigate}
          weather={weather}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main className="relative z-10 w-full pt-16 bg-transparent flex-1">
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
            {currentPage !== 'domov' && (
              <motion.div
                key="breadcrumb-bar"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: OPTIC_EASE }}
                className="relative z-30 w-full bg-surface-container-lowest/90 border-b border-outline-variant/20 print:hidden"
              >
                <div className="max-w-7xl mx-auto px-margin py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <button
                      type="button"
                      onClick={() => handleNavigate('domov')}
                      className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer shrink-0"
                    >
                      Domov
                    </button>
                    <span className="text-outline" aria-hidden="true">
                      /
                    </span>
                    <span className="text-primary font-medium truncate">
                      {PAGE_TITLES[currentPage]}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleNavigate('domov')}
                    className="inline-flex items-center gap-1 text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer shrink-0 group"
                  >
                    <span className="material-symbols-outlined text-[15px] group-hover:-translate-x-0.5 transition-transform" aria-hidden="true">
                      arrow_back
                    </span>
                    <span>Späť na úvod</span>
                  </button>
                </div>
              </motion.div>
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
                    onSelectSubSection={setSkySection}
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
                    onSelectSubSection={setObservingSection}
                  />
                )}
                {currentPage === 'komunita' && (
                  <KomunitaPage
                    onNavigate={handleNavigate}
                    activeSubSection={communitySection}
                    onSelectSubSection={setCommunitySection}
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
                  />
                )}
                {currentPage === 'pravidla' && <PravidlaPage onNavigate={handleNavigate} />}
                {currentPage === 'kontakt' && (
                  <KontaktPage initialProgram={selectedProgram} onNavigate={handleNavigate} />
                )}
                {currentPage === 'orion-academy' && (
                  <OrionAcademyPage
                    onNavigate={handleNavigate}
                    onOpenLesson={(id) => handleNavigate('lesson-detail', { lessonId: id })}
                    weather={weather}
                  />
                )}
                {currentPage === 'lesson-detail' && (
                  <LessonDetailPage lessonId={lessonId} onNavigate={handleNavigate} />
                )}
                {currentPage === 'profil' && (
                  <ProfilePage username={profileUsername} onNavigate={handleNavigate} />
                )}
                {currentPage === 'komunita-profilov' && (
                  <CommunityProfilesPage onNavigate={handleNavigate} />
                )}
              </Suspense>
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} />
        <FloatingOrionChat weather={weather} onNavigate={handleNavigate} />
        <CookieConsentBanner />
      </motion.div>
      </MotionConfig>
    </AuthProvider>
  );
}

export default App;
