import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CALENDAR_EVENTS,
  IMAGES,
  OBSERVATION_SPOTS,
  SKY_HUB_SECTIONS,
  SKY_TONIGHT_OBJECTS,
  WeatherState,
} from '../data/observatoryData';
import { NavigateFn, SkySubSection } from '../types/navigation';
import { SmartImage } from '../components/SmartImage';
import { OPTIC_EASE, Reveal } from '../components/MotionPrimitives';
import { OrionSkyMonitor } from '../components/sky/OrionSkyMonitor';
import { OrionSkyIntelligence } from '../components/sky/OrionSkyIntelligence';
import { OrionInteractiveSkyMap } from '../components/sky/OrionInteractiveSkyMap';
import { OrionSolarSystem3D } from '../components/sky/OrionSolarSystem3D';
import { OrionTelescopeGuide } from '../components/sky/OrionTelescopeGuide';
import { OrionAstrophotographyPlanner } from '../components/sky/OrionAstrophotographyPlanner';
import { OrionJournalAndCatalog } from '../components/sky/OrionJournalAndCatalog';
import { OrionAIAssistant } from '../components/ai/OrionAIAssistant';
import { OrionAstroImageAnalyzer } from '../components/ai/OrionAstroImageAnalyzer';
import { OrionObservationReports } from '../components/observing/OrionObservationReports';
import { OrionStatsAndRecommendations } from '../components/ai/OrionStatsAndRecommendations';
import { OrionAstroCalendar } from '../components/sky/OrionAstroCalendar';
import { resolveEncyclopediaArticleId } from '../data/encyclopediaDatabase';
import { computeAstronomicalSnapshot } from '../utils/astronomy';

interface AktualneNaOblohePageProps {
  onNavigate: NavigateFn;
  activeSubSection: SkySubSection;
  onSelectSubSection: (section: SkySubSection) => void;
  weather: WeatherState;
  onRefreshWeather: () => void;
  targetArticleId?: string;
}

const PLANNER_LINKS: {
  id: SkySubSection;
  title: string;
  subtitle: string;
  icon: string;
}[] = [
  {
    id: 'kalendar',
    title: 'Kalendár úkazov',
    subtitle: 'Plán na najbližšie mesiace',
    icon: 'calendar_month',
  },
  {
    id: 'podmienky-pocasie',
    title: 'Podmienky a počasie',
    subtitle: 'Oblačnosť, seeing a teplota',
    icon: 'thermostat',
  },
  {
    id: 'kde-pozorovat',
    title: 'Kde pozorovať',
    subtitle: 'Pozorovacie miesta v Arnutovciach',
    icon: 'location_on',
  },
];

export function AktualneNaOblohePage({
  onNavigate,
  activeSubSection,
  onSelectSubSection,
  weather,
  onRefreshWeather,
  targetArticleId,
}: AktualneNaOblohePageProps) {
  const [skyFilter, setSkyFilter] = useState<'all' | 'planets' | 'deepsky'>('all');
  const [focusedMapArticleId, setFocusedMapArticleId] = useState<string | undefined>(
    targetArticleId
  );

  useEffect(() => {
    if (!targetArticleId) return;
    setFocusedMapArticleId(targetArticleId);
    const timer = window.setTimeout(() => {
      const mapEl = document.getElementById('interactive-sky-map');
      mapEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 180);
    return () => window.clearTimeout(timer);
  }, [targetArticleId]);

  useEffect(() => {
    if (targetArticleId) return;
    if (activeSubSection === 'podmienky-pocasie') {
      const monitor = document.getElementById('orion-sky-monitor');
      monitor?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (activeSubSection !== 'prehlad') {
      const panel = document.getElementById('sky-subsection-detail');
      panel?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [activeSubSection, targetArticleId]);

  const astroSnapshot = useMemo(() => computeAstronomicalSnapshot(new Date()), []);
  const moonInfo = astroSnapshot.moonPhase;

  const filteredObjects = SKY_TONIGHT_OBJECTS.filter(
    (obj) => skyFilter === 'all' || obj.category === skyFilter
  );

  const rawSelectedHub = SKY_HUB_SECTIONS.find((s) => s.id === activeSubSection);
  const selectedHub = useMemo(() => {
    if (!rawSelectedHub) return undefined;
    if (rawSelectedHub.id !== 'planety-mesiac') return rawSelectedHub;
    return {
      ...rawSelectedHub,
      highlights: rawSelectedHub.highlights.map((h, idx) =>
        idx === 0
          ? {
              ...h,
              name: `Mesiac · ${moonInfo.illuminationPct} % osvetlenia`,
              detail: `${moonInfo.phaseNameSk} — ${moonInfo.observingDetailSk}`,
            }
          : h
      ),
    };
  }, [rawSelectedHub, moonInfo]);

  const scrollToTonight = () => {
    const el = document.getElementById('dnes-vecer');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full py-14 md:py-20 overflow-hidden">
        <SmartImage
          src={IMAGES.skyTonightHero}
          alt="Hmlovina v Orióne a zimná nočná obloha nad Spišom"
          fallbackTitle="Aktuálne na oblohe"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-surface/85 via-surface/75 to-surface" />
        <div className="absolute inset-0 bg-gradient-to-r from-surface/95 via-surface/65 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-end">
            <div className="lg:col-span-7 flex flex-col gap-space-md">
              <span className="font-label-sm text-label-sm text-primary uppercase tabular-nums">
                Arnutovce · Spiš · 48.99° N, 20.53° E
              </span>
              <h1 className="font-display-lg text-display-lg text-starlight-white">
                Aktuálne na oblohe
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
                {weather.isFallback
                  ? `Aktuálne živé dáta oblačnosti sú momentálne nedostupné, efemeridy pre Arnutovce však pracujú naživo (${moonInfo.phaseNameSk}, ${moonInfo.illuminationPct} % osvetlenia Mesiaca).`
                  : weather.isGood
                  ? `Aktuálne podmienky nad Spišom sú priaznivé (${weather.statusLabel}, oblačnosť ${weather.clouds}, ${weather.temperature}). Ideálny čas pre ďalekohľad Bresser Spica 130/650 EQ3.`
                  : `Aktuálny stav oblohy nad Arnutovcami: ${weather.statusLabel} (oblačnosť ${weather.clouds}, ${weather.temperature}). Prehľad cieľov nižšie vám pomôže naplánovať pozorovanie na najbližšiu jasnú dieru v oblačnosti.`}
              </p>

              <div className="flex flex-wrap items-center gap-space-md pt-space-sm">
                <button
                  type="button"
                  onClick={scrollToTonight}
                  className="bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container font-title-md text-title-md px-6 py-3 rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Čo pozorovať dnes večer</span>
                  <span className="material-symbols-outlined text-lg">arrow_downward</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('pozorovanie-astrofotografia')}
                  className="bg-surface-container-high/85 backdrop-blur-md text-electric border border-electric/30 hover:bg-surface-bright font-title-md text-title-md px-6 py-3 rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg">photo_camera</span>
                  <span>Pozorovanie a astrofotografia</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectSubSection('podmienky-pocasie')}
                  className="bg-surface-container-high/85 backdrop-blur-md text-on-surface hover:bg-surface-bright font-title-md text-title-md px-6 py-3 rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-primary text-lg">cloud_queue</span>
                  <span>Podrobná predpoveď</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('orion-sky-intelligence');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-primary/20 text-primary border border-primary/40 hover:bg-primary/30 font-title-md text-title-md px-6 py-3 rounded-lg transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg">auto_awesome</span>
                  <span>Sky Intelligence</span>
                </button>
              </div>
            </div>

            {/* Quick Night Overview Card */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.12, ease: OPTIC_EASE }}
              className="lg:col-span-5"
            >
              <div className="bg-surface-container/85 backdrop-blur-xl rounded-xl p-6 shadow-xl flex flex-col gap-space-md">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label-sm text-label-sm text-primary uppercase">
                    Rýchly prehľad dnešnej noci
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Europe/Bratislava
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-space-sm">
                  <div className="bg-surface-container-low rounded-lg p-3.5 flex flex-col gap-1">
                    <span className="material-symbols-outlined text-primary text-xl">
                      dark_mode
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant uppercase mt-1">
                      Fáza Mesiaca
                    </span>
                    <span className="font-title-md text-title-md text-on-surface">
                      {moonInfo.shortPhaseSk}
                    </span>
                    <span className="font-label-sm text-label-sm text-primary tabular-nums">
                      {moonInfo.illuminationPct} % osvetlenia
                    </span>
                  </div>

                  <div className="bg-surface-container-low rounded-lg p-3.5 flex flex-col gap-1">
                    <span className="material-symbols-outlined text-tertiary text-xl">
                      wb_twilight
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant uppercase mt-1">
                      Západ Slnka
                    </span>
                    <span className="font-title-md text-title-md text-on-surface tabular-nums">
                      {astroSnapshot.sunEvents.sunsetFormatted}
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant tabular-nums">
                      {astroSnapshot.sunEvents.hasAstronomicalNight
                        ? `Tma od ${astroSnapshot.sunEvents.astronomicalDuskFormatted}`
                        : 'Letný súmrak'}
                    </span>
                  </div>

                  <div className="bg-surface-container-low rounded-lg p-3.5 flex flex-col gap-1">
                    <span className="material-symbols-outlined text-secondary text-xl">
                      visibility
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant uppercase mt-1">
                      Oblačnosť oblohy
                    </span>
                    <span className="font-title-md text-title-md text-on-surface tabular-nums">
                      {weather.isFallback ? 'Nedostupná' : `${weather.clouds} oblakov`}
                    </span>
                    <span className="font-label-sm text-label-sm text-primary tabular-nums">
                      {weather.isFallback
                        ? 'Bortle 4 · Spiš'
                        : weather.isStale
                        ? `Zastarané (${weather.lastUpdated ?? '—'})`
                        : weather.temperature}
                    </span>
                  </div>
                </div>

                <div className="bg-surface-container-low rounded-lg p-4 flex items-center justify-between gap-4">
                  <div className="flex flex-col">
                    <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                      Okno astronomickej tmy
                    </span>
                    <span className="font-title-md text-title-md text-on-surface tabular-nums">
                      {astroSnapshot.sunEvents.hasAstronomicalNight
                        ? `${astroSnapshot.sunEvents.astronomicalDuskFormatted} – ${astroSnapshot.sunEvents.astronomicalDawnFormatted}`
                        : astroSnapshot.sunEvents.astronomicalNightFormatted}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        const el = document.getElementById('orion-sky-monitor');
                        el?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-electric hover:text-primary uppercase transition-colors cursor-pointer"
                    >
                      <span>Sky Monitor</span>
                      <span className="material-symbols-outlined text-base">arrow_downward</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const el = document.getElementById('orion-sky-intelligence');
                        el?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-primary hover:text-primary-container uppercase transition-colors cursor-pointer"
                    >
                      <span>Intelligence</span>
                      <span className="material-symbols-outlined text-base">auto_awesome</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Rozcestník */}
      <section className="w-full py-space-xl bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
            <div className="flex flex-col gap-space-xs">
              <span className="font-label-sm text-label-sm text-primary uppercase">
                Rozcestník
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Preskúmajte sekcie oblohy
              </h2>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
              Vyberte si kategóriu, ktorá vás dnes zaujíma – od aktuálnych planét až po podmienky
              pozorovania v okolí Slovenského raja.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SKY_HUB_SECTIONS.map((sec) => {
              const isSelected = activeSubSection === sec.id;
              const iconBg =
                sec.tone === 'tertiary'
                  ? 'bg-tertiary/15 text-tertiary group-hover:bg-tertiary group-hover:text-on-tertiary'
                  : sec.tone === 'secondary'
                  ? 'bg-secondary/15 text-secondary group-hover:bg-secondary group-hover:text-on-secondary'
                  : 'bg-primary/15 text-primary group-hover:bg-primary group-hover:text-on-primary';

              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => onSelectSubSection(isSelected ? 'prehlad' : sec.id)}
                  className={`group text-left rounded-xl p-5 transition-all duration-200 flex items-start gap-4 shadow-md cursor-pointer ${
                    isSelected
                      ? 'bg-surface-container-high ring-1 ring-primary'
                      : 'bg-surface-container hover:bg-surface-container-high'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${iconBg}`}
                  >
                    <span className="material-symbols-outlined">{sec.icon}</span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span
                      className={`font-title-md text-title-md transition-colors ${
                        isSelected
                          ? 'text-primary'
                          : 'text-on-surface group-hover:text-primary'
                      }`}
                    >
                      {sec.title}
                    </span>
                    <span className="font-body-md text-body-md text-on-surface-variant line-clamp-2">
                      {sec.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PLANNER_LINKS.map((item) => {
              const isSelected = activeSubSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectSubSection(isSelected ? 'prehlad' : item.id)}
                  className={`group text-left rounded-xl p-5 transition-colors flex items-center justify-between gap-4 cursor-pointer ${
                    isSelected
                      ? 'bg-surface-container-high ring-1 ring-primary'
                      : 'bg-surface-container-high/60 hover:bg-surface-container-high'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">{item.icon}</span>
                    <div className="flex flex-col">
                      <span className="font-title-md text-title-md text-on-surface">
                        {item.title}
                      </span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        {item.subtitle}
                      </span>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">
                    arrow_forward
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interactive Sub-section Detail Panel */}
          <AnimatePresence mode="wait">
            {activeSubSection !== 'prehlad' && (
              <motion.div
                key={activeSubSection}
                id="sky-subsection-detail"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: OPTIC_EASE }}
                className="bg-surface-container rounded-xl p-6 lg:p-8 shadow-xl border border-outline-variant/25 flex flex-col gap-space-md mt-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="font-label-sm text-label-sm text-primary uppercase">
                      Vybraná sekcia oblohy
                    </span>
                    <h3 className="font-headline-md text-headline-md text-on-surface">
                      {selectedHub?.title ||
                        PLANNER_LINKS.find((p) => p.id === activeSubSection)?.title}
                    </h3>
                  </div>
                <button
                  type="button"
                  onClick={() => onSelectSubSection('prehlad')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-surface-container-high hover:bg-surface-bright text-on-surface font-label-md text-label-md transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base">close</span>
                  <span>Zavrieť detail</span>
                </button>
              </div>

              {selectedHub && (
                <>
                  <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl">
                    {selectedHub.summary}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                    {selectedHub.highlights.map((h) => (
                      <div
                        key={h.name}
                        className="bg-surface-container-low rounded-lg p-5 flex flex-col justify-between gap-3"
                      >
                        <div className="flex flex-col gap-1">
                          <span className="font-title-md text-title-md text-on-surface">
                            {h.name}
                          </span>
                          <p className="font-body-md text-body-md text-on-surface-variant">
                            {h.detail}
                          </p>
                        </div>
                        <span className="font-label-sm text-label-sm text-primary uppercase">
                          {h.eyepiece}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {activeSubSection === 'kalendar' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  {CALENDAR_EVENTS.map((ev) => (
                    <div
                      key={ev.title}
                      className="bg-surface-container-low rounded-lg p-5 flex flex-col gap-2"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-primary font-label-sm uppercase">
                        <span>{ev.date}</span>
                        <span>{ev.type}</span>
                      </div>
                      <h4 className="font-title-lg text-title-lg text-on-surface">{ev.title}</h4>
                      <p className="font-body-md text-body-md text-on-surface-variant">{ev.note}</p>
                      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tabular-nums pt-1">
                        Pozorovacie okno: {ev.window}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {activeSubSection === 'podmienky-pocasie' && (
                <div className="flex flex-col gap-space-md pt-2">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-col gap-1">
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        {weather.isFallback
                          ? 'Dáta počasia nedostupné (Open-Meteo offline)'
                          : weather.isStale
                          ? `Zastarané údaje Open-Meteo (posledná aktualizácia ${weather.lastUpdated ?? '—'})`
                          : `Open-Meteo · Arnutovce (aktualizované o ${weather.lastUpdated ?? 'teraz'})`}{' '}
                        · Stav:{' '}
                        <strong
                          className={
                            weather.isFallback
                              ? 'text-error'
                              : weather.isStale
                              ? 'text-tertiary'
                              : weather.isGood
                              ? 'text-primary'
                              : 'text-error'
                          }
                        >
                          {weather.statusLabel}
                        </strong>
                      </p>
                      {weather.error && (
                        <p className="text-xs text-error font-body-md">{weather.error}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={onRefreshWeather}
                      disabled={weather.loading}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-on-primary hover:bg-primary-container font-label-md text-label-md transition-colors cursor-pointer disabled:opacity-50"
                    >
                      <span className="material-symbols-outlined text-base">refresh</span>
                      <span>{weather.loading ? 'Načítavam...' : 'Aktualizovať počasie'}</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                    <div className="bg-surface-container-low rounded-lg p-4">
                      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                        Teplota
                      </span>
                      <div className="font-headline-sm text-headline-sm text-on-surface tabular-nums mt-1">
                        {weather.temperature}
                      </div>
                    </div>
                    <div className="bg-surface-container-low rounded-lg p-4">
                      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                        Oblačnosť
                      </span>
                      <div className="font-headline-sm text-headline-sm text-primary tabular-nums mt-1">
                        {weather.clouds}
                      </div>
                    </div>
                    <div className="bg-surface-container-low rounded-lg p-4">
                      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                        Vlhkosť
                      </span>
                      <div className="font-headline-sm text-headline-sm text-on-surface tabular-nums mt-1">
                        {weather.humidity}
                      </div>
                    </div>
                    <div className="bg-surface-container-low rounded-lg p-4">
                      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                        Vietor
                      </span>
                      <div className="font-headline-sm text-headline-sm text-on-surface tabular-nums mt-1">
                        {weather.wind}
                      </div>
                    </div>
                    <div className="bg-surface-container-low rounded-lg p-4">
                      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                        Tlak
                      </span>
                      <div className="font-headline-sm text-headline-sm text-on-surface tabular-nums mt-1">
                        {weather.pressure}
                      </div>
                    </div>
                    <div className="bg-surface-container-low rounded-lg p-4">
                      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                        Viditeľnosť
                      </span>
                      <div className="font-headline-sm text-headline-sm text-on-surface tabular-nums mt-1">
                        {weather.visibility}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeSubSection === 'kde-pozorovat' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                  {OBSERVATION_SPOTS.map((spot) => (
                    <div
                      key={spot.name}
                      className="bg-surface-container-low rounded-lg p-5 flex flex-col gap-2"
                    >
                      <span className="font-label-sm text-label-sm text-primary uppercase tabular-nums">
                        {spot.bortle}
                      </span>
                      <h4 className="font-title-lg text-title-lg text-on-surface">{spot.name}</h4>
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        {spot.desc}
                      </p>
                      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase pt-1">
                        {spot.horizon}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
          </AnimatePresence>
        </div>
      </section>

      {/* Orion Sky Monitor (Etapa 1) */}
      <OrionSkyMonitor
        id="orion-sky-monitor"
        weather={weather}
        onRefreshWeather={onRefreshWeather}
      />

      {/* Orion Sky Intelligence (Etapa 2) */}
      <OrionSkyIntelligence
        id="orion-sky-intelligence"
        weather={weather}
        onRefreshWeather={onRefreshWeather}
        onNavigate={onNavigate}
      />

      {/* Stage 3: Orion Astro Observatory Advanced Modules */}
      <div className="max-w-7xl mx-auto px-margin py-space-xl flex flex-col gap-12 w-full">
        <OrionInteractiveSkyMap
          highlightedArticleId={focusedMapArticleId}
          onOpenArticle={(art) => onNavigate('encyklopedia', { encyclopediaArticleId: art.id })}
        />
        <OrionSolarSystem3D />
        <OrionTelescopeGuide
          onOpenArticle={(art) => onNavigate('encyklopedia', { encyclopediaArticleId: art.id })}
        />
        <OrionAstrophotographyPlanner weather={weather} />
        <OrionJournalAndCatalog
          onOpenArticle={(art) => onNavigate('encyklopedia', { encyclopediaArticleId: art.id })}
        />
        <OrionAIAssistant weather={weather} onNavigate={onNavigate} />
        <OrionAstroImageAnalyzer />
        <OrionObservationReports />
        <OrionStatsAndRecommendations
          onOpenArticle={(art) => onNavigate('encyklopedia', { encyclopediaArticleId: art.id })}
        />
        <OrionAstroCalendar />
      </div>

      {/* Odporúčania pre ďalekohľad */}
      <Reveal className="w-full py-space-xl">
        <section id="dnes-vecer">
        <div className="max-w-7xl mx-auto px-margin flex flex-col gap-space-lg">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
            <div className="flex flex-col gap-space-xs">
              <span className="font-label-sm text-label-sm text-primary uppercase">
                Odporúčania pre ďalekohľad
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Čo je dnes večer najlepšie viditeľné
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
                Výber objektov optimalizovaný pre náš reflektor{' '}
                <span className="text-on-surface font-title-md">Bresser Spica 130/650 EQ3</span> s
                ohniskovou vzdialenosťou 650 mm.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { key: 'all' as const, label: 'Všetky objekty' },
                { key: 'planets' as const, label: 'Planéty a Mesiac' },
                { key: 'deepsky' as const, label: 'Hlboký vesmír' },
              ].map((tab) => {
                const active = skyFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setSkyFilter(tab.key)}
                    className={`relative px-4 py-2 rounded-lg font-label-sm text-label-sm uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'text-on-primary'
                        : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="sky-filter-pill"
                        transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                        className="absolute inset-0 rounded-lg bg-primary pointer-events-none"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {filteredObjects.map((obj) => {
              const badgeColor =
                obj.badgeTone === 'tertiary'
                  ? 'text-tertiary'
                  : obj.badgeTone === 'secondary'
                  ? 'text-secondary'
                  : 'text-primary';

              return (
                <motion.article
                  key={obj.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, ease: OPTIC_EASE }}
                  whileHover={{ y: -3 }}
                  className="bg-surface-container rounded-xl overflow-hidden shadow-lg flex flex-col justify-between group"
                >
                  <div className="relative h-52 overflow-hidden">
                    <SmartImage
                      src={obj.image}
                      alt={obj.title}
                      fallbackTitle={obj.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent" />
                    <span
                      className={`absolute top-4 left-4 px-3 py-1 rounded-lg bg-surface/85 backdrop-blur-md font-label-sm text-label-sm uppercase ${badgeColor}`}
                    >
                      {obj.badge}
                    </span>
                  </div>

                  <div className="p-6 flex flex-col gap-space-sm flex-1 justify-between">
                    <div className="flex flex-col gap-space-xs">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-headline-md text-headline-md text-on-surface">
                          {obj.title}
                        </h3>
                        <span className="font-label-sm text-label-sm text-primary tabular-nums shrink-0">
                          {obj.timeWindow}
                        </span>
                      </div>
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        {obj.desc}
                      </p>
                    </div>

                    <div className="bg-surface-container-low rounded-lg p-3 flex flex-wrap items-center justify-between mt-2 gap-2">
                      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                        {obj.eyepiece}
                      </span>
                      <div className="flex items-center gap-3 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            const resolved = resolveEncyclopediaArticleId(obj.id);
                            setFocusedMapArticleId(resolved);
                            const mapEl = document.getElementById('interactive-sky-map');
                            mapEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }}
                          className="font-label-sm text-label-sm text-electric hover:underline uppercase cursor-pointer"
                        >
                          Mapa
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate('encyklopedia', {
                              encyclopediaArticleId: resolveEncyclopediaArticleId(obj.id),
                            })
                          }
                          className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary uppercase cursor-pointer"
                        >
                          Encyklopédia
                        </button>
                        <button
                          type="button"
                          onClick={() => onSelectSubSection(obj.targetPath)}
                          className="font-label-sm text-label-sm text-primary hover:underline uppercase cursor-pointer"
                        >
                          Detail
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}

            {/* Live Observation Booking Card */}
            <div className="bg-surface-container-high/60 rounded-xl p-6 flex flex-col justify-between gap-space-md">
              <div className="flex flex-col gap-space-sm">
                <span className="font-label-sm text-label-sm text-primary uppercase">
                  Pozorovanie naživo
                </span>
                <h3 className="font-headline-md text-headline-md text-on-surface">
                  Chcete tieto objekty vidieť vlastnými očami?
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Dohodnite si návštevu v Arnutovciach. Pripravíme Bresser Spica
                  130/650 EQ3 a teplý čaj.
                </p>
              </div>
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('kontakt')}
                className="bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container font-title-md text-title-md px-5 py-3 rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Kontaktovať nás</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </motion.button>
            </div>
          </div>
        </div>
        </section>
      </Reveal>
    </div>
  );
}
