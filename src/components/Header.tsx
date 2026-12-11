import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { IMAGES, WeatherState } from '../data/observatoryData';
import { MainPageId, NavigateFn, NavigateOptions } from '../types/navigation';
import { searchNavigationTargets } from '../utils/navigationCatalog';
import { OPTIC_EASE } from './MotionPrimitives';

interface HeaderProps {
  currentPage: MainPageId;
  onNavigate: NavigateFn;
  weather?: WeatherState;
  theme?: 'dark' | 'light';
  onToggleTheme?: () => void;
  onOpenQuickNav?: () => void;
}

const PRIMARY_NAV_ITEMS: { id: MainPageId; label: string }[] = [
  { id: 'domov', label: 'Domov' },
  { id: 'aktualne-na-oblohe', label: 'Obloha dnes' },
  { id: 'orion-academy', label: 'Akadémia' },
  { id: 'magazin', label: 'Magazín' },
  { id: 'encyklopedia', label: 'Encyklopédia' },
  { id: 'pozorovanie-astrofotografia', label: 'Pozorovanie' },
];

const OBSERVATORY_GROUP_ITEMS: { id: MainPageId; label: string; icon: string }[] = [
  { id: 'program', label: 'Program pozorovaní', icon: 'event' },
  { id: 'technika', label: 'Astronomická technika', icon: 'tune' },
  { id: 'galeria', label: 'Galéria', icon: 'gallery_thumbnail' },
  { id: 'o-nas', label: 'O observatóriu', icon: 'info' },
  { id: 'pravidla', label: 'Pravidlá návštevy', icon: 'rule' },
  { id: 'kontakt', label: 'Kontakt a návšteva', icon: 'mail' },
];

const COMMUNITY_GROUP_ITEMS: { id: MainPageId; label: string; icon: string }[] = [
  { id: 'komunita', label: 'Komunita a výzvy', icon: 'groups' },
  { id: 'komunita-profilov', label: 'Astronomická komunita', icon: 'badge' },
  { id: 'profil', label: 'Môj profil & dáta', icon: 'person' },
];

const SECONDARY_PAGE_IDS = new Set<MainPageId>([
  ...OBSERVATORY_GROUP_ITEMS.map((i) => i.id),
  ...COMMUNITY_GROUP_ITEMS.map((i) => i.id),
]);

export function Header({
  currentPage,
  onNavigate,
  weather,
  theme = 'dark',
  onToggleTheme,
  onOpenQuickNav,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileFilter, setMobileFilter] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dropdownOpen) return;
    const onMouseDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [dropdownOpen]);

  useEffect(() => {
    if (!mobileOpen) {
      setMobileFilter('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const mobileSearchResults = useMemo(() => {
    if (!mobileFilter.trim()) return [];
    return searchNavigationTargets(mobileFilter, 10);
  }, [mobileFilter]);

  const handleNav = (page: MainPageId, options?: NavigateOptions) => {
    setMobileOpen(false);
    setDropdownOpen(false);
    onNavigate(page, options);
  };

  const handleOpenOrionAi = () => {
    setMobileOpen(false);
    setDropdownOpen(false);
    window.dispatchEvent(new CustomEvent('orion-open-ai-chat'));
  };

  const isSecondaryActive = SECONDARY_PAGE_IDS.has(currentPage) && currentPage !== 'kontakt';

  return (
    <header className="fixed top-0 w-full z-50 bg-surface-container-lowest/94 backdrop-blur-xl border-b border-outline-variant/40 shadow-[0_4px_24px_rgba(2,6,18,0.45)] print:hidden">
      <div className="h-16 max-w-[1440px] mx-auto px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-3">
        {/* Crisp Single-Line Brand Link */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => handleNav('domov')}
          className="flex items-center gap-2 sm:gap-2.5 text-left group shrink-0 cursor-pointer rounded-lg py-1 min-h-[40px]"
        >
          <img
            src={IMAGES.brandLogo}
            alt="Logo Observatórium Orion Arnutovce"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg object-cover border border-celestial-gold/55 shadow-[0_0_12px_rgba(212,175,55,0.2)] shrink-0 group-hover:scale-105 transition-transform duration-200"
          />
          <span className="font-headline-sm text-[13.5px] sm:text-[15px] text-on-surface group-hover:text-on-surface/80 transition-colors whitespace-nowrap truncate max-w-[165px] sm:max-w-none tracking-tight">
            Observatórium Orion
          </span>
        </motion.button>

        {/* Clean Single-Line Primary Navigation + Structured Mega-Menu */}
        <nav
          aria-label="Hlavná navigácia"
          className="hidden lg:flex items-center gap-1 xl:gap-1.5"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive =
              currentPage === item.id ||
              (item.id === 'orion-academy' && currentPage === 'lesson-detail');
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNav(item.id)}
                className={`relative whitespace-nowrap shrink-0 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-primary text-on-primary font-semibold shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/55'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          {/* Preskúmať Mega-Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={dropdownOpen}
              onClick={() => setDropdownOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                dropdownOpen || isSecondaryActive
                  ? 'bg-surface-container-high text-on-surface font-semibold border border-celestial-gold/55'
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/55 border border-transparent'
              }`}
            >
              <span>Preskúmať</span>
              <span
                className={`material-symbols-outlined text-[16px] transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.15, ease: OPTIC_EASE }}
                  className="absolute right-0 mt-2 w-[440px] bg-surface-container-low border border-outline-variant/60 rounded-2xl shadow-2xl p-4 z-50 backdrop-blur-2xl"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <div className="px-2 pb-1.5 text-[10px] font-mono uppercase tracking-wider text-on-surface-variant border-b border-outline-variant/30 mb-1">
                        Observatórium
                      </div>
                      {OBSERVATORY_GROUP_ITEMS.map((item) => {
                        const isActive = currentPage === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleNav(item.id)}
                            className={`w-full text-left px-2.5 py-2 rounded-lg text-xs font-medium transition-colors flex items-center gap-2 cursor-pointer ${
                              isActive
                                ? 'bg-primary text-on-primary font-semibold'
                                : 'text-on-surface hover:bg-surface-container-high'
                            }`}
                          >
                            <span
                              className="material-symbols-outlined text-[16px] shrink-0"
                              aria-hidden="true"
                            >
                              {item.icon}
                            </span>
                            <span className="truncate">{item.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex flex-col gap-1">
                      <div className="px-2 pb-1.5 text-[10px] font-mono uppercase tracking-wider text-on-surface-variant border-b border-outline-variant/30 mb-1">
                        Komunita &amp; Nástroje
                      </div>
                      {COMMUNITY_GROUP_ITEMS.map((item) => {
                        const isActive = currentPage === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleNav(item.id)}
                            className={`w-full text-left px-2.5 py-2 rounded-lg text-xs font-medium transition-colors flex items-center gap-2 cursor-pointer ${
                              isActive
                                ? 'bg-primary text-on-primary font-semibold'
                                : 'text-on-surface hover:bg-surface-container-high'
                            }`}
                          >
                            <span
                              className="material-symbols-outlined text-[16px] shrink-0"
                              aria-hidden="true"
                            >
                              {item.icon}
                            </span>
                            <span className="truncate">{item.label}</span>
                          </button>
                        );
                      })}

                      <div className="border-t border-outline-variant/30 mt-1 pt-2 flex flex-col gap-1">
                        <button
                          type="button"
                          onClick={handleOpenOrionAi}
                          className="w-full text-left px-2.5 py-2 rounded-lg text-xs font-semibold bg-primary/15 text-on-surface hover:bg-primary/25 transition-colors flex items-center gap-2 cursor-pointer border border-celestial-gold/35"
                        >
                          <span
                            className="material-symbols-outlined text-[16px] text-celestial-gold shrink-0"
                            aria-hidden="true"
                          >
                            auto_awesome
                          </span>
                          <span>Spustiť Orion AI</span>
                        </button>
                        {onOpenQuickNav && (
                          <button
                            type="button"
                            onClick={() => {
                              setDropdownOpen(false);
                              onOpenQuickNav();
                            }}
                            className="w-full text-left px-2.5 py-2 rounded-lg text-xs font-medium text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors flex items-center justify-between gap-2 cursor-pointer"
                          >
                            <span className="inline-flex items-center gap-2">
                              <span
                                className="material-symbols-outlined text-[16px] shrink-0"
                                aria-hidden="true"
                              >
                                search
                              </span>
                              <span>Rýchly skok</span>
                            </span>
                            <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-surface-container-lowest border border-outline-variant/40">
                              ⌘K
                            </kbd>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Right Actions: Quick Jump, Weather Status, Contact CTA, Theme, Mobile Menu */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {onOpenQuickNav && (
            <button
              type="button"
              onClick={onOpenQuickNav}
              aria-label="Rýchla navigácia a vyhľadávanie sekcií (Ctrl+K)"
              title="Rýchly skok (Ctrl+K)"
              className="h-10 px-2.5 xl:px-3 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface border border-outline-variant/45 inline-flex items-center gap-1.5 text-xs transition-colors cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                search
              </span>
              <span className="hidden xl:inline font-medium">Hľadať</span>
              <kbd className="hidden xl:inline text-[10px] font-mono px-1.5 py-0.5 rounded bg-surface-container-lowest border border-outline-variant/40">
                ⌘K
              </kbd>
            </button>
          )}

          {weather && (
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() =>
                handleNav('aktualne-na-oblohe', { skySection: 'podmienky-pocasie' })
              }
              title={
                weather.isFallback
                  ? 'Meteorologické údaje sú momentálne nedostupné (offline / výpadok Open-Meteo)'
                  : weather.isStale
                  ? `Zastarané meranie Open-Meteo · Aktualizované o ${weather.lastUpdated ?? '—'}`
                  : `Live Open-Meteo · Aktualizované o ${weather.lastUpdated ?? 'teraz'}`
              }
              className="hidden xl:inline-flex items-center gap-1.5 h-10 px-2.5 rounded-lg bg-surface-container/85 hover:bg-surface-container-high border border-outline-variant/45 text-[11px] font-mono text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer whitespace-nowrap"
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  weather.isFallback
                    ? 'bg-error'
                    : weather.isStale
                    ? 'bg-tertiary'
                    : weather.isGood
                    ? 'bg-emerald-400'
                    : 'bg-electric'
                }`}
              />
              <span>
                {weather.isFallback
                  ? 'Offline'
                  : weather.isStale
                  ? `Zastarané · ${weather.clouds}`
                  : weather.clouds}
              </span>
            </motion.button>
          )}

          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.15, ease: OPTIC_EASE }}
            onClick={() => handleNav('kontakt')}
            className={`hidden sm:inline-flex items-center font-title-md text-[13px] h-10 px-4 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              currentPage === 'kontakt'
                ? 'bg-primary-container text-on-primary-container'
                : 'bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container'
            }`}
          >
            Kontaktovať
          </motion.button>

          {onToggleTheme && (
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={onToggleTheme}
              title={theme === 'dark' ? 'Prepnúť na svetlý režim' : 'Prepnúť na tmavý režim'}
              aria-label={theme === 'dark' ? 'Prepnúť na svetlý režim' : 'Prepnúť na tmavý režim'}
              className="w-10 h-10 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface flex items-center justify-center transition-colors cursor-pointer border border-outline-variant/45 shrink-0"
            >
              <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                {theme === 'dark' ? 'light_mode' : 'dark_mode'}
              </span>
            </motion.button>
          )}

          <button
            type="button"
            aria-label={mobileOpen ? 'Zavrieť menu' : 'Otvoriť menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface flex items-center justify-center transition-colors cursor-pointer border border-outline-variant/45 shrink-0"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Upgraded Mobile & Tablet Drawer with Instant Search & Grouped Touch Targets (>=44px) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: OPTIC_EASE }}
            className="lg:hidden bg-surface-container-low/98 backdrop-blur-xl border-t border-outline-variant/40 px-4 py-4 shadow-2xl max-h-[82dvh] overflow-y-auto flex flex-col gap-4"
          >
            {/* Inline Mobile Quick-Filter */}
            <div className="flex items-center gap-2 bg-surface-container-lowest border border-outline-variant/45 rounded-xl px-3 min-h-[44px]">
              <span
                className="material-symbols-outlined text-[19px] text-on-surface-variant shrink-0"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="text"
                inputMode="search"
                value={mobileFilter}
                onChange={(e) => setMobileFilter(e.target.value)}
                placeholder="Filtrovať sekcie alebo nástroje (napr. planéty, plánovač)…"
                aria-label="Filtrovať sekcie v mobilnom menu"
                className="flex-1 min-w-0 bg-transparent text-sm text-on-surface placeholder:text-on-surface-variant/75 focus:outline-none py-2"
              />
              {mobileFilter && (
                <button
                  type="button"
                  onClick={() => setMobileFilter('')}
                  aria-label="Vymazať filter"
                  className="text-xs font-mono text-on-surface-variant px-2 py-1 cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>

            {mobileFilter.trim() ? (
              <div className="flex flex-col gap-1.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-on-surface-variant px-1">
                  Výsledky ({mobileSearchResults.length})
                </div>
                {mobileSearchResults.length === 0 ? (
                  <p className="text-sm text-on-surface-variant px-2 py-4">
                    Žiadna sekcia nezodpovedá hľadaniu „{mobileFilter}“.
                  </p>
                ) : (
                  mobileSearchResults.map((res) => (
                    <button
                      key={res.id}
                      type="button"
                      onClick={() => {
                        if (res.kind === 'action') {
                          if (res.action === 'open-ai') handleOpenOrionAi();
                          else if (res.action === 'toggle-theme') {
                            setMobileOpen(false);
                            onToggleTheme?.();
                          }
                        } else if (res.page) {
                          handleNav(res.page, res.options);
                        }
                      }}
                      className="w-full text-left px-3.5 py-2.5 min-h-[44px] rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface flex items-center gap-3 cursor-pointer"
                    >
                      <span
                        className="material-symbols-outlined text-[19px] text-on-surface shrink-0"
                        aria-hidden="true"
                      >
                        {res.icon}
                      </span>
                      <div className="flex flex-col min-w-0">
                        <span className="text-sm font-medium truncate">{res.label}</span>
                        <span className="text-[11px] text-on-surface-variant truncate">
                          {res.breadcrumbLabel}
                        </span>
                      </div>
                    </button>
                  ))
                )}
              </div>
            ) : (
              <nav aria-label="Mobilná navigácia" className="flex flex-col gap-4">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-on-surface-variant mb-2 px-1">
                    Hlavné sekcie
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {PRIMARY_NAV_ITEMS.map((item) => {
                      const isActive =
                        currentPage === item.id ||
                        (item.id === 'orion-academy' && currentPage === 'lesson-detail');
                      return (
                        <button
                          key={item.id}
                          type="button"
                          aria-current={isActive ? 'page' : undefined}
                          onClick={() => handleNav(item.id)}
                          className={`w-full text-left px-3.5 py-2.5 min-h-[44px] rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-primary text-on-primary font-semibold'
                              : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-on-surface-variant mb-2 px-1">
                    Observatórium &amp; Návšteva
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {OBSERVATORY_GROUP_ITEMS.map((item) => {
                      const isActive = currentPage === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          aria-current={isActive ? 'page' : undefined}
                          onClick={() => handleNav(item.id)}
                          className={`w-full text-left px-3 py-2.5 min-h-[44px] rounded-xl text-sm font-medium transition-colors cursor-pointer flex items-center gap-2 ${
                            isActive
                              ? 'bg-primary text-on-primary font-semibold'
                              : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                          }`}
                        >
                          <span
                            className="material-symbols-outlined text-[17px] shrink-0"
                            aria-hidden="true"
                          >
                            {item.icon}
                          </span>
                          <span className="truncate">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-on-surface-variant mb-2 px-1">
                    Komunita &amp; Nástroje
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {COMMUNITY_GROUP_ITEMS.map((item) => {
                      const isActive = currentPage === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          aria-current={isActive ? 'page' : undefined}
                          onClick={() => handleNav(item.id)}
                          className={`w-full text-left px-3 py-2.5 min-h-[44px] rounded-xl text-sm font-medium transition-colors cursor-pointer flex items-center gap-2 ${
                            isActive
                              ? 'bg-primary text-on-primary font-semibold'
                              : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                          }`}
                        >
                          <span
                            className="material-symbols-outlined text-[17px] shrink-0"
                            aria-hidden="true"
                          >
                            {item.icon}
                          </span>
                          <span className="truncate">{item.label}</span>
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      onClick={handleOpenOrionAi}
                      className="col-span-2 sm:col-span-1 w-full text-center px-3 py-2.5 min-h-[44px] rounded-xl text-sm font-semibold bg-primary/15 text-on-surface border border-celestial-gold/45 cursor-pointer inline-flex items-center justify-center gap-1.5"
                    >
                      <span
                        className="material-symbols-outlined text-base text-celestial-gold"
                        aria-hidden="true"
                      >
                        auto_awesome
                      </span>
                      <span>Spustiť Orion AI</span>
                    </button>
                  </div>
                </div>
              </nav>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
