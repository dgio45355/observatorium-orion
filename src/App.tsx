import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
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
};

function parseHashRoute(): MainPageId {
  const hash = window.location.hash.replace('#', '').trim();
  if (hash === 'rezervacie') return 'kontakt';
  return VALID_PAGES.includes(hash as MainPageId) ? (hash as MainPageId) : 'domov';
}

export function App() {
  const [currentPage, setCurrentPage] = useState<MainPageId>(parseHashRoute);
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
  const [selectedProgram, setSelectedProgram] = useState<ProgramId | undefined>(undefined);
  const [weather, setWeather] = useState<WeatherState>(DEFAULT_WEATHER);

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
    const onHashChange = () => {
      setCurrentPage(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback(
    (rawPage: MainPageId, options?: NavigateOptions) => {
      const page = ((rawPage as string) === 'rezervacie' ? 'kontakt' : rawPage) as MainPageId;
      setCurrentPage(page);
      window.location.hash = page;

      if (page === 'aktualne-na-oblohe') {
        setSkySection(options?.skySection || 'prehlad');
      } else {
        setSkySection('prehlad');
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

      if (options?.program) {
        setSelectedProgram(options.program);
      }

      if (options?.scrollToTop !== false) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body-md relative">
        <StarfieldBackdrop />

        <Header currentPage={currentPage} onNavigate={handleNavigate} weather={weather} />

        <main className="relative z-10 w-full pt-16 bg-transparent flex-1">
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
                    <span className="material-symbols-outlined text-[15px] group-hover:-translate-x-0.5 transition-transform">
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
              </Suspense>
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} />
        <FloatingOrionChat weather={weather} />
      </div>
    </MotionConfig>
  );
}

export default App;
