import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { IMAGES, WeatherState } from '../data/observatoryData';
import { MainPageId, NavigateFn } from '../types/navigation';
import { OPTIC_EASE } from './MotionPrimitives';

interface HeaderProps {
  currentPage: MainPageId;
  onNavigate: NavigateFn;
  weather?: WeatherState;
}

const SIMPLE_NAV_ITEMS: { id: MainPageId; label: string }[] = [
  { id: 'domov', label: 'Domov' },
  { id: 'aktualne-na-oblohe', label: 'Obloha dnes' },
  { id: 'pozorovanie-astrofotografia', label: 'Pozorovanie' },
  { id: 'komunita', label: 'Komunita' },
  { id: 'encyklopedia', label: 'Encyklopédia' },
  { id: 'program', label: 'Program' },
  { id: 'technika', label: 'Technika' },
  { id: 'galeria', label: 'Galéria' },
  { id: 'o-nas', label: 'O nás' },
  { id: 'kontakt', label: 'Kontakt' },
];

export function Header({ currentPage, onNavigate, weather }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: MainPageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/92 backdrop-blur-xl border-b border-outline-variant/25 shadow-[0_4px_20px_rgba(4,8,18,0.45)]">
      <div className="h-16 max-w-[1440px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => handleNav('domov')}
          className="flex items-center gap-2.5 text-left group shrink-0 cursor-pointer rounded-lg py-1"
        >
          <img
            src={IMAGES.brandLogo}
            alt="Logo Observatórium Orion Arnutovce"
            className="w-10 h-10 rounded-lg object-cover border border-primary/45 shadow-[0_0_10px_rgba(255,209,101,0.16)] shrink-0 group-hover:scale-105 transition-transform duration-200"
          />
          <div className="flex flex-col leading-none">
            <span className="font-headline-sm text-[15px] text-on-surface group-hover:text-primary transition-colors whitespace-nowrap tracking-tight">
              Observatórium Orion
            </span>
            <span className="text-[10px] font-mono uppercase tracking-[0.12em] text-primary/90 whitespace-nowrap mt-0.5">
              Arnutovce
            </span>
          </div>
        </motion.button>

        {/* Clean Single-Row Primary Navigation */}
        <nav
          aria-label="Hlavná navigácia"
          className="hidden lg:flex items-center gap-0.5 xl:gap-1"
        >
          {SIMPLE_NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNav(item.id)}
                className={`relative whitespace-nowrap shrink-0 px-2.5 xl:px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-primary font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/50'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="header-active-pill"
                    transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    className="absolute inset-0 rounded-lg bg-primary/15 border border-primary/25 pointer-events-none"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Actions: Subtle Sky Status + Reserve CTA + Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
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
              className="hidden sm:inline-flex lg:hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-surface-container/75 hover:bg-surface-container-high border border-outline-variant/20 text-[11px] font-mono text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer whitespace-nowrap"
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
            className={`font-title-md text-[13px] px-4 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              currentPage === 'kontakt'
                ? 'bg-primary-container text-on-primary-container'
                : 'bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container'
            }`}
          >
            Kontaktovať
          </motion.button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Zavrieť menu' : 'Otvoriť menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface flex items-center justify-center transition-colors cursor-pointer border border-outline-variant/25"
          >
            <span className="material-symbols-outlined text-[22px]">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Clean Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: OPTIC_EASE }}
            className="lg:hidden bg-surface-container-low/98 backdrop-blur-xl border-t border-outline-variant/25 px-4 py-4 shadow-2xl max-h-[82vh] overflow-y-auto"
          >
            <nav aria-label="Mobilná navigácia" className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {SIMPLE_NAV_ITEMS.map((item, idx) => {
                const isActive = currentPage === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.16, delay: idx * 0.015, ease: OPTIC_EASE }}
                    onClick={() => handleNav(item.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-primary/15 text-primary border border-primary/35 font-semibold'
                        : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {item.label}
                  </motion.button>
                );
              })}
              <button
                type="button"
                onClick={() => handleNav('pravidla')}
                className="col-span-1 w-full text-center px-3 py-3 rounded-lg text-sm font-semibold bg-surface-container-high text-primary border border-primary/30 mt-1 cursor-pointer"
              >
                Pravidlá návštevy
              </button>
              <button
                type="button"
                onClick={() => handleNav('kontakt')}
                className="col-span-1 sm:col-span-2 w-full text-center px-4 py-3 rounded-lg text-sm font-semibold bg-primary text-on-primary mt-1 cursor-pointer"
              >
                Napíšte nám · Kontakt
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
