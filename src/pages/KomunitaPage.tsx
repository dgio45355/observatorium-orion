import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BecomeAstronomerSection,
  BeginnerGearSection,
  CitizenScienceSection,
  ObservingMistakesSection,
  SafetyAndEthicsSection,
} from '../components/community/CommunityGuidesSections';
import {
  CommunityChallengesSection,
  CosmicRecordsSection,
  MythsVsFactsSection,
  ObjectOfMonthSection,
  WeeklyQuestionSection,
} from '../components/community/CommunityInteractiveSections';
import { OrionNetworkHub } from '../components/community/OrionNetworkHub';
import { OPTIC_EASE } from '../components/MotionPrimitives';
import { CommunitySubSection, NavigateFn } from '../types/navigation';

interface KomunitaPageProps {
  onNavigate: NavigateFn;
  activeSubSection?: CommunitySubSection;
  onSelectSubSection?: (section: CommunitySubSection) => void;
}

const COMMUNITY_NAV: {
  id: CommunitySubSection;
  number: string;
  label: string;
  desc: string;
  icon: string;
}[] = [
  { id: 'prehlad', number: '00', label: 'Prehľad tém', desc: 'Zoznam tém a sieť Orion', icon: 'dashboard' },
  { id: 'siet-pozorovatelov', number: '00', label: 'Sieť pozorovateľov', desc: 'Overené lokality, galéria snímok, Messierova výzva a podujatia', icon: 'hub' },
  { id: 'vyzvy', number: '01', label: 'Výzvy', desc: 'Jednoduché nočné úlohy bez techniky', icon: 'flag' },
  { id: 'objekt-mesiaca', number: '02', label: 'Objekt mesiaca', desc: 'Ukážková rubrika mesiaca (M42, M45)', icon: 'flare' },
  { id: 'otazka-tyzdna', number: '03', label: 'Otázka týždňa', desc: 'Krátky overovací kvíz (ukážka)', icon: 'quiz' },
  { id: 'rekordy', number: '04', label: 'Vesmírne rekordy', desc: 'Najväčšie a najjasnejšie extrémy', icon: 'public' },
  { id: 'myty-fakty', number: '05', label: 'Mýty a fakty', desc: 'Najčastejšie omyly na pravú mieru', icon: 'fact_check' },
  { id: 'chyby', number: '06', label: 'Časté chyby', desc: 'Rýchle riešenie problémov pod oblohou', icon: 'build' },
  { id: 'ako-zacat', number: '07', label: 'Ako začať', desc: '4 kroky od voľného oka k ďalekohľadu', icon: 'explore' },
  { id: 'vybava', number: '08', label: 'Výbava', desc: 'Čo naozaj treba a čomu sa vyhnúť', icon: 'tune' },
  { id: 'etika', number: '09', label: 'Bezpečnosť a etika', desc: 'Ochrana zraku, tmy a pokoj noci', icon: 'shield' },
  { id: 'obcianska-veda', number: '10', label: 'Pomoc výskumu', desc: 'Realistická občianska veda pre každého', icon: 'science' },
];

export function KomunitaPage({
  onNavigate,
  activeSubSection = 'prehlad',
  onSelectSubSection,
}: KomunitaPageProps) {
  const [focusedSection, setFocusedSection] =
    useState<CommunitySubSection>(activeSubSection);
  const [showAllAtOnce, setShowAllAtOnce] = useState(false);

  useEffect(() => {
    setFocusedSection(activeSubSection);
  }, [activeSubSection]);

  const jumpToSection = (sectionId: CommunitySubSection) => {
    setFocusedSection(sectionId);
    onSelectSubSection?.(sectionId);
    window.setTimeout(() => {
      const anchor = document.getElementById('community-content-anchor');
      if (anchor && sectionId !== 'prehlad') {
        anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 60);
  };

  const activeIndex = COMMUNITY_NAV.findIndex((s) => s.id === focusedSection);
  const prevTopic = activeIndex > 1 ? COMMUNITY_NAV[activeIndex - 1] : null;
  const nextTopic =
    activeIndex >= 1 && activeIndex < COMMUNITY_NAV.length - 1
      ? COMMUNITY_NAV[activeIndex + 1]
      : null;

  const showSection = (id: CommunitySubSection) =>
    showAllAtOnce || focusedSection === id;

  return (
    <div className="flex flex-col w-full bg-surface">
      {/* Compact Page Title Header */}
      <section className="w-full pt-10 pb-8 bg-surface-container-lowest border-b border-outline-variant/20">
        <div className="max-w-7xl mx-auto px-margin flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="flex flex-col gap-2.5 max-w-2xl">
            <span className="telemetry-label text-primary">
              Komunita a zážitok z astronómie · Arnutovce
            </span>
            <h1 className="font-headline-lg text-headline-lg text-on-surface astro-heading-shadow">
              {focusedSection === 'prehlad' || showAllAtOnce
                ? 'Komunita a zážitok z astronómie'
                : `${COMMUNITY_NAV[activeIndex]?.number} · ${COMMUNITY_NAV[activeIndex]?.label}`}
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant astro-prose">
              Prehliadajte overenú sieť pozorovateľov alebo si vyberte jednu zo vzdelávacích tém
              zo záložiek nižšie.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {focusedSection !== 'prehlad' && !showAllAtOnce && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => jumpToSection('prehlad')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface telemetry-label cursor-pointer"
              >
                <span className="material-symbols-outlined text-base">grid_view</span>
                <span>Prehľad všetkých 10 tém</span>
              </motion.button>
            )}
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => setShowAllAtOnce((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface-container border border-outline-variant/25 text-on-surface-variant hover:text-electric telemetry-label cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm">
                {showAllAtOnce ? 'tab' : 'view_agenda'}
              </span>
              <span>{showAllAtOnce ? 'Prepnúť na záložky' : 'Zobraziť všetko naraz'}</span>
            </motion.button>
          </div>
        </div>
      </section>

      {/* Single Clean Sticky Tab Bar */}
      <nav
        aria-label="Témy sekcie Komunita"
        className="md:sticky md:top-16 z-30 bg-surface-container-low/95 backdrop-blur-xl border-b border-outline-variant/25"
      >
        <div className="max-w-7xl mx-auto px-margin py-2 flex items-center gap-1.5 overflow-x-auto">
          {COMMUNITY_NAV.map((sec) => {
            const isActive = !showAllAtOnce && focusedSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => {
                  if (showAllAtOnce) setShowAllAtOnce(false);
                  jumpToSection(sec.id);
                }}
                className={`relative px-3 py-2 min-h-[38px] rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-on-primary font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/60'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="community-active-tab"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                    className="absolute inset-0 rounded-lg bg-primary pointer-events-none"
                  />
                )}
                <span className="relative z-10">
                  {sec.number === '00' ? sec.label : `${sec.number}. ${sec.label}`}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Main Content Area */}
      <div
        id="community-content-anchor"
        className="scroll-mt-32 max-w-7xl w-full mx-auto px-margin py-10 flex flex-col gap-16"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={showAllAtOnce ? 'all' : focusedSection}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: OPTIC_EASE }}
            className="flex flex-col gap-16"
          >
            {/* Clean Overview Directory when 'prehlad' is active */}
            {!showAllAtOnce && focusedSection === 'prehlad' && (
              <div className="flex flex-col gap-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {COMMUNITY_NAV.slice(1).map((item, idx) => (
                    <motion.button
                      key={item.id}
                      type="button"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.24, delay: idx * 0.025, ease: OPTIC_EASE }}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => jumpToSection(item.id)}
                      className="text-left p-5 rounded-xl bg-surface-container hover:bg-surface-container-high border border-outline-variant/20 hover:border-primary/45 transition-colors flex items-start gap-3.5 cursor-pointer group"
                    >
                      <span className="material-symbols-outlined text-electric group-hover:text-primary text-2xl mt-0.5 shrink-0 transition-colors">
                        {item.icon}
                      </span>
                      <div className="flex flex-col gap-1 min-w-0">
                        <span className="telemetry-label text-primary">Téma {item.number}</span>
                        <span className="font-title-lg text-title-lg text-on-surface">
                          {item.label}
                        </span>
                        <span className="text-sm text-on-surface-variant">{item.desc}</span>
                      </div>
                    </motion.button>
                  ))}
                </div>

                <div className="bg-surface-container-low rounded-xl p-5 border border-primary/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-xs text-on-surface-variant astro-prose">
                    <strong className="text-primary block mb-1">
                      Overená sieť pozorovateľov Orion
                    </strong>
                    Prehliadajte overenú sieť: mapu overených lokalít tmavej oblohy na Slovensku,
                    galériu astrofotografií, Messierovu výzvu (110 objektov) a kalendár podujatí
                    Observatória Orion.
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToSection('siet-pozorovatelov')}
                    className="px-4 py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container font-title-sm text-xs whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Otvoriť sieť pozorovateľov →
                  </button>
                </div>
              </div>
            )}

            {/* Active Single Section (or all sections when showAllAtOnce is toggled) */}
            {showSection('siet-pozorovatelov') && <OrionNetworkHub onNavigate={onNavigate} />}
            {showSection('vyzvy') && <CommunityChallengesSection onNavigate={onNavigate} />}
            {showSection('objekt-mesiaca') && <ObjectOfMonthSection onNavigate={onNavigate} />}
            {showSection('otazka-tyzdna') && <WeeklyQuestionSection onNavigate={onNavigate} />}
            {showSection('rekordy') && <CosmicRecordsSection onNavigate={onNavigate} />}
            {showSection('myty-fakty') && <MythsVsFactsSection onNavigate={onNavigate} />}
            {showSection('chyby') && <ObservingMistakesSection onNavigate={onNavigate} />}
            {showSection('ako-zacat') && <BecomeAstronomerSection onNavigate={onNavigate} />}
            {showSection('vybava') && <BeginnerGearSection onNavigate={onNavigate} />}
            {showSection('etika') && <SafetyAndEthicsSection onNavigate={onNavigate} />}
            {showSection('obcianska-veda') && <CitizenScienceSection onNavigate={onNavigate} />}
          </motion.div>
        </AnimatePresence>

        {/* Prev / Next Topic Pager inside focused tab mode */}
        {!showAllAtOnce && focusedSection !== 'prehlad' && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-outline-variant/20">
            <div>
              {prevTopic ? (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => jumpToSection(prevTopic.id)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface text-sm font-medium cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base">arrow_back</span>
                  <span>
                    {prevTopic.number}. {prevTopic.label}
                  </span>
                </motion.button>
              ) : (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => jumpToSection('prehlad')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface text-sm font-medium cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base">arrow_back</span>
                  <span>Späť na prehľad</span>
                </motion.button>
              )}
            </div>

            {nextTopic && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => jumpToSection(nextTopic.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container text-sm font-semibold cursor-pointer"
              >
                <span>
                  Ďalšia: {nextTopic.number}. {nextTopic.label}
                </span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </motion.button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
