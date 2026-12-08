import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { IMAGES, WeatherState } from '../data/observatoryData';
import { MainPageId, NavigateFn } from '../types/navigation';
import { OPTIC_EASE } from './MotionPrimitives';

interface HeaderProps {
  currentPage: MainPageId;
  onNavigate: NavigateFn;
  weather?: WeatherState;
  theme?: 'dark' | 'light';
  onToggleTheme?: () => void;
}

const PRIMARY_NAV_ITEMS: { id: MainPageId; label: string }[] = [
  { id: 'domov', label: 'Domov' },
  { id: 'aktualne-na-oblohe', label: 'Obloha dnes' },
  { id: 'magazin', label: 'Magazín' },
  { id: 'orion-academy', label: 'Akadémia' },
  { id: 'encyklopedia', label: 'Encyklopédia' },
  { id: 'pozorovanie-astrofotografia', label: 'Pozorovanie' },
];

const SECONDARY_NAV_ITEMS: { id: MainPageId; label: string }[] = [
  { id: 'komunita', label: 'Komunita' },
  { id: 'program', label: 'Program pozorovaní' },
  { id: 'technika', label: 'Astronomická technika' },
  { id: 'galeria', label: 'Galéria' },
  { id: 'o-nas', label: 'O observatóriu' },
  { id: 'kontakt', label: 'Kontakt a návšteva' },
];

export function Header({ currentPage, onNavigate, weather, theme = 'dark', onToggleTheme }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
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

  const handleNav = (page: MainPageId) => {
    setMobileOpen(false);
    setDropdownOpen(false);
    onNavigate(page);
  };

  const handleOpenOrionAi = () => {
    setMobileOpen(false);
    setDropdownOpen(false);
    window.dispatchEvent(new CustomEvent('orion-open-ai-chat'));
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-surface-container-lowest/92 backdrop-blur-xl border-b border-outline-variant/40 shadow-[0_4px_24px_rgba(2,6,18,0.55)]">
      <div className="h-16 max-w-[1440px] mx-auto px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-3">
        {/* Brand Logo */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => handleNav('domov')}
          className="flex items-center gap-2 sm:gap-2.5 text-left group shrink-0 cursor-pointer rounded-lg py-1"
        >
          <img
            src={IMAGES.brandLogo}
            alt="Logo Observatórium Orion Arnutovce"
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg object-cover border border-celestial-gold/55 shadow-[0_0_12px_rgba(212,175,55,0.2)] shrink-0 group-hover:scale-105 transition-transform duration-200"
          />
          <div className="flex flex-col leading-none">
            <span className="font-headline-sm text-[13px] sm:text-[15px] text-on-surface group-hover:text-primary transition-colors whitespace-nowrap tracking-tight">
              Observatórium Orion
            </span>
            <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.14em] text-celestial-gold whitespace-nowrap mt-0.5">
              Arnutovce
            </span>
          </div>
        </motion.button>

        {/* Clean Single-Line Primary Navigation + More Dropdown */}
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
                className={`relative whitespace-nowrap shrink-0 px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-primary font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/50'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="header-active-pill"
                    transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    className="absolute inset-0 rounded-lg bg-primary/15 border border-celestial-gold/35 pointer-events-none"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}

          {/* Viac sekcií */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={dropdownOpen}
              onClick={() => setDropdownOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors cursor-pointer ${
                dropdownOpen || SECONDARY_NAV_ITEMS.some((i) => i.id === currentPage)
                  ? 'text-primary font-semibold bg-primary/12 border border-celestial-gold/35'
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/50'
              }`}
            >
              <span>Viac sekcií</span>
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
                  className="absolute right-0 mt-2 w-64 bg-surface-container-low border border-outline-variant/60 rounded-2xl shadow-2xl py-2 z-50 flex flex-col gap-0.5 backdrop-blur-2xl"
                >
                  <div className="px-4 py-1.5 text-[10px] font-mono uppercase tracking-wider text-celestial-gold border-b border-outline-variant/30 mb-1">
                    Moduly observatória
                  </div>
                  {SECONDARY_NAV_ITEMS.map((item) => {
                    const isActive = currentPage === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleNav(item.id)}
                        className={`w-full text-left px-4 py-2 text-xs font-medium transition-colors flex items-center justify-between cursor-pointer ${
                          isActive
                            ? 'bg-primary/18 text-primary font-semibold'
                            : 'text-on-surface hover:bg-surface-container-high'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="material-symbols-outlined text-sm" aria-hidden="true">
                            check
                          </span>
                        )}
                      </button>
                    );
                  })}
                  <div className="border-t border-outline-variant/30 mt-1 pt-1 px-2 flex flex-col gap-0.5">
                    <button
                      type="button"
                      onClick={handleOpenOrionAi}
                      className="w-full text-left px-3 py-2 text-xs text-primary hover:bg-primary/12 transition-colors rounded-lg cursor-pointer flex items-center gap-2 font-medium"
                    >
                      <span className="material-symbols-outlined text-sm" aria-hidden="true">
                        auto_awesome
                      </span>
                      <span>Spustiť Orion AI</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNav('profil')}
                      className="w-full text-left px-3 py-2 text-xs text-on-surface hover:text-primary transition-colors rounded-lg cursor-pointer flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-sm" aria-hidden="true">
                        person
                      </span>
                      <span>Môj profil &amp; Lokálne dáta</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNav('pravidla')}
                      className="w-full text-left px-3 py-2 text-xs text-on-surface-variant hover:text-primary transition-colors rounded-lg cursor-pointer flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-sm" aria-hidden="true">
                        rule
                      </span>
                      <span>Pravidlá návštevy</span>
                    </button>
                    {onToggleTheme && (
                      <button
                        type="button"
                        onClick={() => {
                          setDropdownOpen(false);
                          onToggleTheme();
                        }}
                        className="w-full text-left px-3 py-2 text-xs text-on-surface hover:text-primary transition-colors rounded-lg cursor-pointer flex items-center gap-2 border-t border-outline-variant/20 mt-1 pt-1"
                      >
                        <span className="material-symbols-outlined text-sm" aria-hidden="true">
                          {theme === 'dark' ? 'light_mode' : 'dark_mode'}
                        </span>
                        <span>{theme === 'dark' ? 'Svetlý režim' : 'Tmavý režim'}</span>
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Actions: Subtle Sky Status + Orion AI / Contact CTA + Mobile Menu */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {weather && (
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() =>
                onNavigate('aktualne-na-oblohe', { skySection: 'podmienky-pocasie' })
              }
              title={
                weather.isFallback
                  ? 'Meteorologické údaje sú momentálne nedostupné (offline / výpadok Open-Meteo)'
                  : weather.isStale
                  ? `Zastarané meranie Open-Meteo · Aktualizované o ${weather.lastUpdated ?? '—'}`
                  : `Live Open-Meteo · Aktualizované o ${weather.lastUpdated ?? 'teraz'}`
              }
              className="hidden sm:inline-flex lg:hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-surface-container/85 hover:bg-surface-container-high border border-outline-variant/45 text-[11px] font-mono text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer whitespace-nowrap"
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  weather.isFallback
                    ? 'bg-error'
                    : weather.isStale
                    ? 'bg-tertiary'
                    : weather.isGood
                    ? 'bg-primary'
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
            className={`font-title-md text-xs sm:text-[13px] px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface flex items-center justify-center transition-colors cursor-pointer border border-outline-variant/45 shrink-0"
            >
              <span className="material-symbols-outlined text-[18px] sm:text-[20px]" aria-hidden="true">
                {theme === 'dark' ? 'light_mode' : 'dark_mode'}
              </span>
            </motion.button>
          )}

          <button
            type="button"
            aria-label={mobileOpen ? 'Zavrieť menu' : 'Otvoriť menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface flex items-center justify-center transition-colors cursor-pointer border border-outline-variant/45"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Collapsible Mobile & Tablet Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: OPTIC_EASE }}
            className="lg:hidden bg-surface-container-low/98 backdrop-blur-xl border-t border-outline-variant/40 px-4 py-4 shadow-2xl max-h-[82vh] overflow-y-auto"
          >
            <div className="text-[10px] font-mono uppercase tracking-wider text-celestial-gold mb-3 px-1">
              Navigácia observatória
            </div>
            <nav aria-label="Mobilná navigácia" className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[...PRIMARY_NAV_ITEMS, ...SECONDARY_NAV_ITEMS].map((item, idx) => {
                const isActive = currentPage === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.16, delay: idx * 0.012, ease: OPTIC_EASE }}
                    onClick={() => handleNav(item.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-primary/18 text-primary border border-celestial-gold/45 font-semibold'
                        : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {item.label}
                  </motion.button>
                );
              })}
              <button
                type="button"
                onClick={handleOpenOrionAi}
                className="col-span-2 sm:col-span-1 w-full text-center px-3 py-3 rounded-lg text-sm font-semibold bg-primary/15 text-primary border border-celestial-gold/40 mt-1 cursor-pointer inline-flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  auto_awesome
                </span>
                <span>Orion AI</span>
              </button>
              <button
                type="button"
                onClick={() => handleNav('profil')}
                className="col-span-1 w-full text-center px-3 py-3 rounded-lg text-sm font-semibold bg-surface-container-high text-on-surface border border-outline-variant/45 mt-1 cursor-pointer"
              >
                Môj profil
              </button>
              <button
                type="button"
                onClick={() => handleNav('pravidla')}
                className="col-span-1 w-full text-center px-3 py-3 rounded-lg text-sm font-semibold bg-surface-container-high text-on-surface-variant border border-outline-variant/45 mt-1 cursor-pointer"
              >
                Pravidlá
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
