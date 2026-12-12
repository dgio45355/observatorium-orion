import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { IMAGES, WeatherState } from '../data/observatoryData';
import { AcademySectionId } from '../types/academy';
import {
  MainPageId,
  NavigateFn,
  NavigateOptions,
  ObservingSubSection,
  SkySubSection,
} from '../types/navigation';
import { searchNavigationTargets } from '../utils/navigationCatalog';
import { OPTIC_EASE } from './MotionPrimitives';

interface HeaderProps {
  currentPage: MainPageId;
  skySection?: SkySubSection;
  observingSection?: ObservingSubSection;
  academySection?: AcademySectionId;
  encyclopediaHubMode?: 'catalog' | 'atlas' | 'science';
  magazineView?: NavigateOptions['magazineView'];
  onNavigate: NavigateFn;
  weather?: WeatherState;
  theme?: 'dark' | 'light';
  onToggleTheme?: () => void;
  onOpenQuickNav?: () => void;
}

interface HeaderMenuLeaf {
  id: string;
  label: string;
  icon: string;
  page?: MainPageId;
  options?: NavigateOptions;
  action?: 'open-ai';
  children?: HeaderMenuLeaf[];
}

interface HeaderTopCategory {
  id: string;
  label: string;
  page?: MainPageId;
  options?: NavigateOptions;
  alignRight?: boolean;
  items?: HeaderMenuLeaf[];
}

const HEADER_NAV_CATEGORIES: HeaderTopCategory[] = [
  {
    id: 'cat-domov',
    label: 'Domov',
    page: 'domov',
  },
  {
    id: 'cat-obloha',
    label: 'Obloha dnes',
    page: 'aktualne-na-oblohe',
    options: { skySection: 'prehlad' },
    items: [
      {
        id: 'sky-prehlad',
        label: 'Prehľad oblohy',
        icon: 'dashboard',
        page: 'aktualne-na-oblohe',
        options: { skySection: 'prehlad' },
      },
      {
        id: 'sky-slnko',
        label: 'Slnko',
        icon: 'wb_sunny',
        page: 'aktualne-na-oblohe',
        options: { skySection: 'slnko' },
      },
      {
        id: 'sky-mesiac',
        label: 'Mesiac',
        icon: 'dark_mode',
        page: 'aktualne-na-oblohe',
        options: { skySection: 'mesiac' },
      },
      {
        id: 'sky-planety',
        label: 'Planéty',
        icon: 'public',
        page: 'aktualne-na-oblohe',
        options: { skySection: 'planety' },
      },
      {
        id: 'sky-ukazy',
        label: 'Astronomické úkazy',
        icon: 'flare',
        page: 'aktualne-na-oblohe',
        options: { skySection: 'astronomicke-ukazy' },
        children: [
          {
            id: 'sky-ukazy-prehlad',
            label: 'Prehľad úkazov & výstrahy',
            icon: 'flare',
            page: 'aktualne-na-oblohe',
            options: { skySection: 'astronomicke-ukazy' },
          },
          {
            id: 'sky-ukazy-roje',
            label: 'Meteorické roje',
            icon: 'auto_awesome',
            page: 'aktualne-na-oblohe',
            options: { skySection: 'meteoricke-roje' },
          },
          {
            id: 'sky-ukazy-kalendar',
            label: 'Astronomický kalendár',
            icon: 'calendar_month',
            page: 'aktualne-na-oblohe',
            options: { skySection: 'astronomicky-kalendar' },
          },
          {
            id: 'sky-ukazy-magazin',
            label: 'Udalosti v magazíne',
            icon: 'event_available',
            page: 'magazin',
            options: { magazineView: 'events' },
          },
        ],
      },
      {
        id: 'sky-podmienky',
        label: 'Pozorovacie podmienky',
        icon: 'thermostat',
        page: 'aktualne-na-oblohe',
        options: { skySection: 'pozorovacie-podmienky' },
      },
      {
        id: 'sky-suhvezdia',
        label: 'Súhvezdia',
        icon: 'star',
        page: 'aktualne-na-oblohe',
        options: { skySection: 'suhvezdia' },
      },
      {
        id: 'sky-roje',
        label: 'Meteorické roje',
        icon: 'auto_awesome',
        page: 'aktualne-na-oblohe',
        options: { skySection: 'meteoricke-roje' },
      },
      {
        id: 'sky-kalendar',
        label: 'Astronomický kalendár',
        icon: 'calendar_month',
        page: 'aktualne-na-oblohe',
        options: { skySection: 'astronomicky-kalendar' },
      },
      {
        id: 'sky-mapa',
        label: 'Interaktívna mapa oblohy',
        icon: 'travel_explore',
        page: 'aktualne-na-oblohe',
        options: { skySection: 'mapa-oblohy' },
      },
    ],
  },
  {
    id: 'cat-pozorovanie',
    label: 'Pozorovanie',
    page: 'pozorovanie-astrofotografia',
    options: { observingSection: 'prehlad' },
    items: [
      {
        id: 'obs-prehlad',
        label: 'Prehľad pozorovania',
        icon: 'dashboard',
        page: 'pozorovanie-astrofotografia',
        options: { observingSection: 'prehlad' },
      },
      {
        id: 'obs-planovac',
        label: 'Plánovač pozorovania',
        icon: 'event_upcoming',
        page: 'pozorovanie-astrofotografia',
        options: { observingSection: 'planovac' },
      },
      {
        id: 'obs-podmienky',
        label: 'Podmienky & rosný bod',
        icon: 'cloud_sync',
        page: 'pozorovanie-astrofotografia',
        options: { observingSection: 'podmienky' },
      },
      {
        id: 'obs-dennik-sub',
        label: 'Denník & katalóg',
        icon: 'edit_note',
        page: 'pozorovanie-astrofotografia',
        options: { observingSection: 'dennik' },
        children: [
          {
            id: 'obs-dennik',
            label: 'Denník & hlásenia pozorovaní',
            icon: 'edit_note',
            page: 'pozorovanie-astrofotografia',
            options: { observingSection: 'dennik' },
          },
          {
            id: 'obs-katalog',
            label: 'Katalóg cieľov',
            icon: 'checklist',
            page: 'pozorovanie-astrofotografia',
            options: { observingSection: 'katalog' },
          },
          {
            id: 'obs-galeria',
            label: 'Galéria astrofotografií',
            icon: 'photo_camera',
            page: 'pozorovanie-astrofotografia',
            options: { observingSection: 'galeria-astro' },
          },
        ],
      },
      {
        id: 'obs-sprievodca',
        label: 'Sprievodca & analýza snímok',
        icon: 'auto_fix_high',
        page: 'pozorovanie-astrofotografia',
        options: { observingSection: 'sprievodca' },
      },
      {
        id: 'obs-lokality-sub',
        label: 'Lokality & mapa tmy',
        icon: 'location_on',
        page: 'pozorovanie-astrofotografia',
        options: { observingSection: 'lokality' },
        children: [
          {
            id: 'obs-lokality',
            label: 'Lokality v Arnutovciach',
            icon: 'location_on',
            page: 'pozorovanie-astrofotografia',
            options: { observingSection: 'lokality' },
          },
          {
            id: 'obs-bortle',
            label: 'Svetelné znečistenie (Bortle)',
            icon: 'tonality',
            page: 'pozorovanie-astrofotografia',
            options: { observingSection: 'svetelne-znecistenie' },
          },
        ],
      },
    ],
  },
  {
    id: 'cat-vzdelavanie',
    label: 'Vzdelávanie',
    page: 'orion-academy',
    items: [
      {
        id: 'edu-academy',
        label: 'Akadémia Orion',
        icon: 'school',
        page: 'orion-academy',
        children: [
          {
            id: 'acad-overview',
            label: 'Centrum Akadémie',
            icon: 'school',
            page: 'orion-academy',
            options: { academySection: 'overview' },
          },
          {
            id: 'acad-courses',
            label: '10 kurzov a 100 lekcií',
            icon: 'menu_book',
            page: 'orion-academy',
            options: { academySection: 'courses' },
          },
          {
            id: 'acad-concept-map',
            label: 'Pojmová mapa vesmíru',
            icon: 'hub',
            page: 'orion-academy',
            options: { academySection: 'concept-map' },
          },
          {
            id: 'acad-lab',
            label: 'Laboratórium Orion',
            icon: 'science',
            page: 'orion-academy',
            options: { academySection: 'lab' },
          },
          {
            id: 'acad-exams',
            label: 'Skúšky a testy',
            icon: 'quiz',
            page: 'orion-academy',
            options: { academySection: 'exams' },
          },
          {
            id: 'acad-ai-teacher',
            label: 'Orion AI učiteľ',
            icon: 'auto_awesome',
            page: 'orion-academy',
            options: { academySection: 'ai-teacher' },
          },
        ],
      },
      {
        id: 'edu-encyclopedia',
        label: 'Vesmírna encyklopédia',
        icon: 'menu_book',
        page: 'encyklopedia',
        children: [
          {
            id: 'enc-catalog',
            label: 'Katalóg 1 006 objektov',
            icon: 'menu_book',
            page: 'encyklopedia',
            options: { encyclopediaHubMode: 'catalog' },
          },
          {
            id: 'enc-atlas',
            label: 'Atlas 88 súhvezdí',
            icon: 'travel_explore',
            page: 'encyklopedia',
            options: { encyclopediaHubMode: 'atlas' },
          },
          {
            id: 'enc-science',
            label: 'Vedecké údaje a tabuľky',
            icon: 'query_stats',
            page: 'encyklopedia',
            options: { encyclopediaHubMode: 'science' },
          },
        ],
      },
      {
        id: 'edu-ai-chat',
        label: 'Spustiť Orion AI asistenta',
        icon: 'auto_awesome',
        action: 'open-ai',
      },
    ],
  },
  {
    id: 'cat-magazin',
    label: 'Magazín',
    page: 'magazin',
    alignRight: true,
    items: [
      {
        id: 'mag-root',
        label: 'Astronomický magazín',
        icon: 'newspaper',
        page: 'magazin',
        options: { magazineView: 'home' },
        children: [
          {
            id: 'mag-home',
            label: 'Úvod magazínu',
            icon: 'newspaper',
            page: 'magazin',
            options: { magazineView: 'home' },
          },
          {
            id: 'mag-events',
            label: 'Astronomické dianie',
            icon: 'event_available',
            page: 'magazin',
            options: { magazineView: 'events' },
          },
          {
            id: 'mag-favorites',
            label: 'Obľúbené články',
            icon: 'bookmark',
            page: 'magazin',
            options: { magazineView: 'favorites' },
          },
          {
            id: 'mag-admin',
            label: 'Redakčná administrácia',
            icon: 'admin_panel_settings',
            page: 'magazin',
            options: { magazineView: 'admin' },
          },
        ],
      },
      {
        id: 'mag-galeria',
        label: 'Galéria',
        icon: 'gallery_thumbnail',
        page: 'galeria',
      },
      {
        id: 'mag-komunita',
        label: 'Komunita & Profily',
        icon: 'groups',
        page: 'komunita',
        children: [
          {
            id: 'comm-hub',
            label: 'Komunita a výzvy',
            icon: 'groups',
            page: 'komunita',
          },
          {
            id: 'comm-profiles',
            label: 'Astronomická komunita (Orion ID)',
            icon: 'badge',
            page: 'komunita-profilov',
          },
          {
            id: 'comm-my-profile',
            label: 'Môj profil & dáta',
            icon: 'person',
            page: 'profil',
          },
        ],
      },
    ],
  },
  {
    id: 'cat-observatorium',
    label: 'Observatórium',
    page: 'o-nas',
    alignRight: true,
    items: [
      {
        id: 'obs-info-program',
        label: 'Program pozorovaní',
        icon: 'event',
        page: 'program',
      },
      {
        id: 'obs-info-technika',
        label: 'Astronomická technika',
        icon: 'tune',
        page: 'technika',
      },
      {
        id: 'obs-info-onas',
        label: 'O observatóriu',
        icon: 'info',
        page: 'o-nas',
      },
      {
        id: 'obs-info-pravidla',
        label: 'Pravidlá návštevy',
        icon: 'rule',
        page: 'pravidla',
      },
      {
        id: 'obs-info-kontakt',
        label: 'Kontakt a návšteva',
        icon: 'mail',
        page: 'kontakt',
      },
      {
        id: 'obs-info-pravne',
        label: 'Právne informácie & GDPR',
        icon: 'gavel',
        page: 'ochrana-osobnych-udajov',
        children: [
          {
            id: 'legal-gdpr',
            label: 'Ochrana osobných údajov (GDPR)',
            icon: 'privacy_tip',
            page: 'ochrana-osobnych-udajov',
          },
          {
            id: 'legal-terms',
            label: 'Podmienky používania',
            icon: 'gavel',
            page: 'podmienky-pouzivania',
          },
          {
            id: 'legal-cookies',
            label: 'Zásady používania cookies',
            icon: 'cookie',
            page: 'zasady-cookies',
          },
          {
            id: 'legal-cancel',
            label: 'Pravidlá zrušenia rezervácie',
            icon: 'event_busy',
            page: 'pravidla-zrusenia-rezervacie',
          },
          {
            id: 'legal-wcag',
            label: 'Prístupnosť webu (WCAG)',
            icon: 'accessibility_new',
            page: 'pristupnost',
          },
          {
            id: 'legal-operator',
            label: 'Údaje prevádzkovateľa',
            icon: 'badge',
            page: 'identifikacia-prevadzkovatela',
          },
        ],
      },
    ],
  },
];

export function Header({
  currentPage,
  skySection = 'prehlad',
  observingSection = 'prehlad',
  academySection,
  encyclopediaHubMode,
  magazineView,
  onNavigate,
  weather,
  theme = 'dark',
  onToggleTheme,
  onOpenQuickNav,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileFilter, setMobileFilter] = useState('');
  const [expandedMobileCatId, setExpandedMobileCatId] = useState<string | null>(null);
  const [expandedMobileSubId, setExpandedMobileSubId] = useState<string | null>(null);

  const [openCategoryId, setOpenCategoryId] = useState<string | null>(null);
  const [openSubItemId, setOpenSubItemId] = useState<string | null>(null);

  const navContainerRef = useRef<HTMLElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);
  const topButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const clearHoverTimer = useCallback(() => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  }, []);

  const closeAllDesktopMenus = useCallback(() => {
    clearHoverTimer();
    setOpenCategoryId(null);
    setOpenSubItemId(null);
  }, [clearHoverTimer]);

  useEffect(() => {
    if (!openCategoryId) return;
    const onMouseDown = (e: MouseEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target as Node)) {
        closeAllDesktopMenus();
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        const currentCat = openCategoryId;
        closeAllDesktopMenus();
        if (currentCat) {
          topButtonRefs.current[currentCat]?.focus();
        }
      }
    };
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [openCategoryId, closeAllDesktopMenus]);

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

  const handleNav = useCallback(
    (page: MainPageId, options?: NavigateOptions) => {
      setMobileOpen(false);
      closeAllDesktopMenus();
      onNavigate(page, options);
    },
    [closeAllDesktopMenus, onNavigate]
  );

  const handleOpenOrionAi = useCallback(() => {
    setMobileOpen(false);
    closeAllDesktopMenus();
    window.dispatchEvent(new CustomEvent('orion-open-ai-chat'));
  }, [closeAllDesktopMenus]);

  const isLeafActive = useCallback(
    (leaf: HeaderMenuLeaf): boolean => {
      if (leaf.action) return false;
      if (leaf.page === 'aktualne-na-oblohe' && currentPage === 'aktualne-na-oblohe') {
        if (leaf.options?.skySection) {
          return skySection === leaf.options.skySection;
        }
        return true;
      }
      if (
        leaf.page === 'pozorovanie-astrofotografia' &&
        currentPage === 'pozorovanie-astrofotografia'
      ) {
        if (leaf.options?.observingSection) {
          return observingSection === leaf.options.observingSection;
        }
        return true;
      }
      if (leaf.page === 'orion-academy') {
        if (currentPage === 'lesson-detail') {
          return leaf.options?.academySection === 'courses' || !leaf.options?.academySection;
        }
        if (currentPage !== 'orion-academy') return false;
        if (leaf.options?.academySection) {
          return (academySection || 'overview') === leaf.options.academySection;
        }
        return true;
      }
      if (leaf.page === 'encyklopedia' && currentPage === 'encyklopedia') {
        if (leaf.options?.encyclopediaHubMode) {
          return (encyclopediaHubMode || 'catalog') === leaf.options.encyclopediaHubMode;
        }
        return true;
      }
      if (leaf.page === 'magazin' && currentPage === 'magazin') {
        if (leaf.options?.magazineView) {
          return (magazineView || 'home') === leaf.options.magazineView;
        }
        return true;
      }
      if (leaf.children?.some((c) => isLeafActive(c))) return true;
      return Boolean(leaf.page && currentPage === leaf.page);
    },
    [
      currentPage,
      skySection,
      observingSection,
      academySection,
      encyclopediaHubMode,
      magazineView,
    ]
  );

  const isCategoryActive = useCallback(
    (cat: HeaderTopCategory): boolean => {
      if (cat.id === 'cat-domov') return currentPage === 'domov';
      if (cat.items?.some((item) => isLeafActive(item))) return true;
      return Boolean(cat.page && currentPage === cat.page);
    },
    [currentPage, isLeafActive]
  );

  const scheduleClose = () => {
    clearHoverTimer();
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenCategoryId(null);
      setOpenSubItemId(null);
    }, 160);
  };

  const handleTopTriggerKeyDown = (e: React.KeyboardEvent, cat: HeaderTopCategory) => {
    const hasMenu = Boolean(cat.items && cat.items.length > 0);
    if (!hasMenu) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      clearHoverTimer();
      setOpenCategoryId(cat.id);
      setOpenSubItemId(null);
      requestAnimationFrame(() => {
        const menuEl = document.getElementById(`menu-${cat.id}`);
        const firstBtn = menuEl?.querySelector<HTMLButtonElement>('[role="menuitem"]');
        firstBtn?.focus();
      });
    } else if (e.key === 'Escape' && openCategoryId === cat.id) {
      e.preventDefault();
      closeAllDesktopMenus();
    }
  };

  const handleLevel2KeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    cat: HeaderTopCategory,
    item: HeaderMenuLeaf,
    index: number,
    total: number
  ) => {
    const menuEl = document.getElementById(`menu-${cat.id}`);
    const items = Array.from(
      menuEl?.querySelectorAll<HTMLButtonElement>(':scope > li > button[role="menuitem"]') || []
    );

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = items[(index + 1) % total];
      next?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = items[(index - 1 + total) % total];
      prev?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      items[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      items[total - 1]?.focus();
    } else if (e.key === 'ArrowRight' && item.children?.length) {
      e.preventDefault();
      setOpenSubItemId(item.id);
      requestAnimationFrame(() => {
        const subEl = document.getElementById(`submenu-${item.id}`);
        const firstSub = subEl?.querySelector<HTMLButtonElement>('[role="menuitem"]');
        firstSub?.focus();
      });
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      closeAllDesktopMenus();
      topButtonRefs.current[cat.id]?.focus();
    }
  };

  const handleLevel3KeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    catId: string,
    parentId: string,
    index: number,
    total: number
  ) => {
    const subEl = document.getElementById(`submenu-${parentId}`);
    const items = Array.from(
      subEl?.querySelectorAll<HTMLButtonElement>('button[role="menuitem"]') || []
    );

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      items[(index + 1) % total]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      items[(index - 1 + total) % total]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setOpenSubItemId(null);
      const parentBtn = document.getElementById(`menuitem-btn-${parentId}`);
      parentBtn?.focus();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeAllDesktopMenus();
      topButtonRefs.current[catId]?.focus();
    }
  };

  const executeLeafAction = (leaf: HeaderMenuLeaf) => {
    if (leaf.action === 'open-ai') {
      handleOpenOrionAi();
      return;
    }
    if (leaf.page) {
      handleNav(leaf.page, leaf.options);
    }
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-surface-container-lowest/96 dark:bg-[#060913]/95 backdrop-blur-xl border-b border-outline-variant/45 shadow-[0_4px_24px_rgba(2,6,18,0.5)] print:hidden">
      <div className="h-16 max-w-[1440px] mx-auto px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-3">
        {/* Brand Identity */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => handleNav('domov')}
          className="flex items-center gap-2 sm:gap-2.5 text-left group shrink-0 cursor-pointer rounded-lg py-1 min-h-[40px]"
        >
          <img
            src={IMAGES.brandLogo}
            alt="Logo Observatórium Orion Arnutovce"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg object-cover border border-amber-500/55 shadow-[0_0_14px_rgba(245,158,11,0.25)] shrink-0 group-hover:scale-105 transition-transform duration-200"
          />
          <span className="font-headline-sm text-[13.5px] sm:text-[15px] text-on-surface group-hover:text-[#F59E0B] transition-colors whitespace-nowrap truncate max-w-[165px] sm:max-w-none tracking-tight">
            Observatórium Orion
          </span>
        </motion.button>

        {/* SPŠT-Inspired Desktop Multi-Level Dropdown Navigation */}
        <nav
          ref={navContainerRef}
          aria-label="Hlavná navigácia"
          className="hidden lg:flex items-center gap-0.5 xl:gap-1"
          onMouseLeave={scheduleClose}
        >
          {HEADER_NAV_CATEGORIES.map((cat) => {
            const hasMenu = Boolean(cat.items && cat.items.length > 0);
            const isOpen = openCategoryId === cat.id;
            const isActive = isCategoryActive(cat);

            if (!hasMenu) {
              return (
                <button
                  key={cat.id}
                  ref={(el) => {
                    topButtonRefs.current[cat.id] = el;
                  }}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onMouseEnter={closeAllDesktopMenus}
                  onClick={() => cat.page && handleNav(cat.page, cat.options)}
                  className={`relative whitespace-nowrap shrink-0 px-2.5 xl:px-3 py-2 rounded-lg text-[12.5px] xl:text-[13px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#F59E0B] text-[#060913] font-semibold shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/55'
                  }`}
                >
                  {cat.label}
                </button>
              );
            }

            return (
              <div
                key={cat.id}
                className="relative"
                onMouseEnter={() => {
                  clearHoverTimer();
                  setOpenCategoryId(cat.id);
                  setOpenSubItemId(null);
                }}
              >
                <button
                  ref={(el) => {
                    topButtonRefs.current[cat.id] = el;
                  }}
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={isOpen}
                  aria-controls={`menu-${cat.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onKeyDown={(e) => handleTopTriggerKeyDown(e, cat)}
                  onClick={() => {
                    clearHoverTimer();
                    if (isOpen) {
                      setOpenCategoryId(null);
                      setOpenSubItemId(null);
                    } else {
                      setOpenCategoryId(cat.id);
                      setOpenSubItemId(null);
                    }
                  }}
                  className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 px-2.5 xl:px-3 py-2 rounded-lg text-[12.5px] xl:text-[13px] font-medium transition-colors cursor-pointer border ${
                    isActive
                      ? 'bg-[#F59E0B] text-[#060913] font-semibold border-[#F59E0B] shadow-sm'
                      : isOpen
                      ? 'bg-surface-container-high dark:bg-[#0D1323] text-on-surface border-amber-500/45'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/55 border-transparent'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`material-symbols-outlined text-[16px] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>

                <AnimatePresence>
                  {isOpen && cat.items && (
                    <motion.div
                      key={`dropdown-${cat.id}`}
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.12, ease: OPTIC_EASE }}
                      className={`absolute top-full pt-2 z-50 ${
                        cat.alignRight ? 'right-0' : 'left-0'
                      }`}
                    >
                      <ul
                        id={`menu-${cat.id}`}
                        role="menu"
                        aria-label={cat.label}
                        className="w-72 rounded-2xl bg-surface-container-low dark:bg-[#0D1323] border border-outline-variant/60 dark:border-amber-500/25 shadow-2xl p-2 flex flex-col gap-0.5"
                      >
                        {cat.items.map((item, idx) => {
                          const hasChildren = Boolean(item.children && item.children.length > 0);
                          const itemActive = isLeafActive(item);
                          const subOpen = openSubItemId === item.id;

                          return (
                            <li
                              key={item.id}
                              role="none"
                              className="relative"
                              onMouseEnter={() => {
                                clearHoverTimer();
                                setOpenSubItemId(hasChildren ? item.id : null);
                              }}
                              onMouseMove={() => {
                                if (hasChildren && openSubItemId !== item.id) {
                                  clearHoverTimer();
                                  setOpenSubItemId(item.id);
                                }
                              }}
                            >
                              <button
                                id={`menuitem-btn-${item.id}`}
                                type="button"
                                role="menuitem"
                                aria-haspopup={hasChildren ? 'menu' : undefined}
                                aria-expanded={hasChildren ? subOpen : undefined}
                                onKeyDown={(e) =>
                                  handleLevel2KeyDown(e, cat, item, idx, cat.items!.length)
                                }
                                onClick={() => executeLeafAction(item)}
                                className={`w-full text-left px-3 py-2.5 rounded-xl text-[13px] font-medium transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                                  itemActive
                                    ? 'bg-[#F59E0B]/18 text-[#F59E0B] font-semibold border border-[#F59E0B]/40'
                                    : subOpen
                                    ? 'bg-surface-container-high text-on-surface'
                                    : 'text-on-surface hover:bg-surface-container-high/80'
                                }`}
                              >
                                <span className="flex items-center gap-2.5 min-w-0">
                                  <span
                                    className={`material-symbols-outlined text-[17px] shrink-0 ${
                                      itemActive ? 'text-[#F59E0B]' : 'text-on-surface-variant'
                                    }`}
                                    aria-hidden="true"
                                  >
                                    {item.icon}
                                  </span>
                                  <span className="truncate">{item.label}</span>
                                </span>
                                {hasChildren && (
                                  <span
                                    className={`material-symbols-outlined text-[16px] shrink-0 transition-transform ${
                                      cat.alignRight ? 'rotate-180' : ''
                                    } ${subOpen ? 'text-[#F59E0B]' : 'text-on-surface-variant'}`}
                                    aria-hidden="true"
                                  >
                                    chevron_right
                                  </span>
                                )}
                              </button>

                              {/* Level 3 Nested Submenu with zero-gap hover bridge */}
                              {hasChildren && subOpen && item.children && (
                                <div
                                  className={`absolute top-0 z-50 ${
                                    cat.alignRight ? 'right-full pr-1.5' : 'left-full pl-1.5'
                                  }`}
                                >
                                  <motion.ul
                                    id={`submenu-${item.id}`}
                                    role="menu"
                                    aria-label={item.label}
                                    initial={{ opacity: 0, x: cat.alignRight ? 4 : -4 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.12, ease: OPTIC_EASE }}
                                    className="w-[272px] rounded-2xl bg-surface-container-low dark:bg-[#0D1323] border border-outline-variant/60 dark:border-amber-500/25 shadow-2xl p-2 flex flex-col gap-0.5"
                                  >
                                    <li
                                      role="none"
                                      className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-on-surface-variant border-b border-outline-variant/25 mb-1"
                                    >
                                      {item.label}
                                    </li>
                                    {item.children.map((child, cIdx) => {
                                      const childActive = isLeafActive(child);
                                      return (
                                        <li key={child.id} role="none">
                                          <button
                                            type="button"
                                            role="menuitem"
                                            onKeyDown={(e) =>
                                              handleLevel3KeyDown(
                                                e,
                                                cat.id,
                                                item.id,
                                                cIdx,
                                                item.children!.length
                                              )
                                            }
                                            onClick={() => executeLeafAction(child)}
                                            className={`w-full text-left px-3 py-2 rounded-xl text-[12.5px] font-medium transition-colors flex items-center gap-2.5 cursor-pointer ${
                                              childActive
                                                ? 'bg-[#F59E0B] text-[#060913] font-semibold'
                                                : 'text-on-surface hover:bg-surface-container-high/80'
                                            }`}
                                          >
                                            <span
                                              className={`material-symbols-outlined text-[16px] shrink-0 ${
                                                childActive
                                                  ? 'text-[#060913]'
                                                  : 'text-on-surface-variant'
                                              }`}
                                              aria-hidden="true"
                                            >
                                              {child.icon}
                                            </span>
                                            <span className="truncate">{child.label}</span>
                                          </button>
                                        </li>
                                      );
                                    })}
                                  </motion.ul>
                                </div>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {onOpenQuickNav && (
            <button
              type="button"
              onClick={onOpenQuickNav}
              aria-label="Rýchla navigácia a vyhľadávanie sekcií (Ctrl+K)"
              title="Rýchly skok (Ctrl+K)"
              className="h-10 px-2.5 xl:px-3 rounded-lg bg-surface-container dark:bg-[#0D1323] hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface border border-outline-variant/45 inline-flex items-center gap-1.5 text-xs transition-colors cursor-pointer shrink-0"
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
                handleNav('aktualne-na-oblohe', { skySection: 'pozorovacie-podmienky' })
              }
              title={
                weather.isFallback
                  ? 'Meteorologické údaje sú momentálne nedostupné'
                  : weather.isStale
                  ? `Zastarané meranie Open-Meteo · Aktualizované o ${weather.lastUpdated ?? '—'}`
                  : `Live Open-Meteo · Aktualizované o ${weather.lastUpdated ?? 'teraz'}`
              }
              className="hidden 2xl:inline-flex items-center gap-1.5 h-10 px-2.5 rounded-lg bg-surface-container/85 dark:bg-[#0D1323] hover:bg-surface-container-high border border-outline-variant/45 text-[11px] font-mono text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer whitespace-nowrap"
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
            className={`hidden sm:inline-flex items-center font-title-md text-[13px] h-10 px-3.5 xl:px-4 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              currentPage === 'kontakt'
                ? 'bg-[#F59E0B] text-[#060913] font-semibold'
                : 'bg-primary text-on-primary hover:bg-[#F59E0B] hover:text-[#060913]'
            }`}
          >
            Kontakt
          </motion.button>

          {onToggleTheme && (
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={onToggleTheme}
              title={theme === 'dark' ? 'Prepnúť na svetlý režim' : 'Prepnúť na tmavý režim'}
              aria-label={theme === 'dark' ? 'Prepnúť na svetlý režim' : 'Prepnúť na tmavý režim'}
              className="w-10 h-10 rounded-lg bg-surface-container dark:bg-[#0D1323] hover:bg-surface-container-high text-on-surface flex items-center justify-center transition-colors cursor-pointer border border-outline-variant/45 shrink-0"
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
            className="lg:hidden w-10 h-10 rounded-lg bg-surface-container dark:bg-[#0D1323] hover:bg-surface-container-high text-on-surface flex items-center justify-center transition-colors cursor-pointer border border-outline-variant/45 shrink-0"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Multi-Level Accordion Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: OPTIC_EASE }}
            className="lg:hidden bg-surface-container-low/98 dark:bg-[#060913]/98 backdrop-blur-xl border-t border-outline-variant/40 px-4 py-4 shadow-2xl max-h-[84dvh] overflow-y-auto flex flex-col gap-3"
          >
            {/* Mobile Quick Search Filter */}
            <div className="flex items-center gap-2 bg-surface-container-lowest dark:bg-[#0D1323] border border-outline-variant/45 rounded-xl px-3 min-h-[44px]">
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
                placeholder="Hľadať sekciu (napr. planéty, slnko, akadémia)…"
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
                      className="w-full text-left px-3.5 py-2.5 min-h-[44px] rounded-xl bg-surface-container dark:bg-[#0D1323] hover:bg-surface-container-high text-on-surface flex items-center gap-3 cursor-pointer"
                    >
                      <span
                        className="material-symbols-outlined text-[19px] text-[#F59E0B] shrink-0"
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
              <nav aria-label="Mobilná navigácia" className="flex flex-col gap-2">
                {HEADER_NAV_CATEGORIES.map((cat) => {
                  const hasItems = Boolean(cat.items && cat.items.length > 0);
                  const catActive = isCategoryActive(cat);
                  const catExpanded = expandedMobileCatId === cat.id;

                  if (!hasItems) {
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        aria-current={catActive ? 'page' : undefined}
                        onClick={() => cat.page && handleNav(cat.page, cat.options)}
                        className={`w-full text-left px-4 py-3 min-h-[46px] rounded-xl text-sm font-semibold flex items-center justify-between cursor-pointer ${
                          catActive
                            ? 'bg-[#F59E0B] text-[#060913]'
                            : 'bg-surface-container dark:bg-[#0D1323] text-on-surface'
                        }`}
                      >
                        <span>{cat.label}</span>
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          arrow_forward
                        </span>
                      </button>
                    );
                  }

                  return (
                    <div
                      key={cat.id}
                      className="rounded-xl bg-surface-container dark:bg-[#0D1323] border border-outline-variant/35 overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={catExpanded}
                        onClick={() =>
                          setExpandedMobileCatId((prev) => (prev === cat.id ? null : cat.id))
                        }
                        className={`w-full text-left px-4 py-3 min-h-[46px] text-sm font-semibold flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                          catActive
                            ? 'text-[#F59E0B]'
                            : 'text-on-surface hover:bg-surface-container-high/50'
                        }`}
                      >
                        <span>{cat.label}</span>
                        <span
                          className={`material-symbols-outlined text-[20px] transition-transform duration-200 ${
                            catExpanded ? 'rotate-180 text-[#F59E0B]' : ''
                          }`}
                          aria-hidden="true"
                        >
                          expand_more
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {catExpanded && cat.items && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.18, ease: OPTIC_EASE }}
                            className="border-t border-outline-variant/25 px-2 py-2 flex flex-col gap-1 bg-surface-container-lowest/45"
                          >
                            {cat.items.map((item) => {
                              const hasChildren = Boolean(item.children && item.children.length > 0);
                              const itemActive = isLeafActive(item);
                              const subExpanded = expandedMobileSubId === item.id;

                              if (!hasChildren) {
                                return (
                                  <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => executeLeafAction(item)}
                                    className={`w-full text-left px-3 py-2.5 min-h-[44px] rounded-lg text-[13px] font-medium flex items-center gap-2.5 cursor-pointer ${
                                      itemActive
                                        ? 'bg-[#F59E0B] text-[#060913] font-semibold'
                                        : 'text-on-surface hover:bg-surface-container-high/60'
                                    }`}
                                  >
                                    <span
                                      className="material-symbols-outlined text-[17px] shrink-0"
                                      aria-hidden="true"
                                    >
                                      {item.icon}
                                    </span>
                                    <span>{item.label}</span>
                                  </button>
                                );
                              }

                              return (
                                <div key={item.id} className="flex flex-col gap-1">
                                  <button
                                    type="button"
                                    aria-expanded={subExpanded}
                                    onClick={() =>
                                      setExpandedMobileSubId((prev) =>
                                        prev === item.id ? null : item.id
                                      )
                                    }
                                    className={`w-full text-left px-3 py-2.5 min-h-[44px] rounded-lg text-[13px] font-medium flex items-center justify-between gap-2 cursor-pointer ${
                                      itemActive
                                        ? 'text-[#F59E0B] font-semibold bg-[#F59E0B]/10'
                                        : 'text-on-surface hover:bg-surface-container-high/60'
                                    }`}
                                  >
                                    <span className="flex items-center gap-2.5 min-w-0">
                                      <span
                                        className="material-symbols-outlined text-[17px] shrink-0"
                                        aria-hidden="true"
                                      >
                                        {item.icon}
                                      </span>
                                      <span className="truncate">{item.label}</span>
                                    </span>
                                    <span
                                      className={`material-symbols-outlined text-[18px] transition-transform ${
                                        subExpanded ? 'rotate-180 text-[#F59E0B]' : ''
                                      }`}
                                      aria-hidden="true"
                                    >
                                      expand_more
                                    </span>
                                  </button>

                                  {subExpanded && item.children && (
                                    <div className="pl-5 pr-1 pb-1 flex flex-col gap-1 border-l-2 border-[#F59E0B]/35 ml-4">
                                      {item.children.map((child) => {
                                        const childActive = isLeafActive(child);
                                        return (
                                          <button
                                            key={child.id}
                                            type="button"
                                            onClick={() => executeLeafAction(child)}
                                            className={`w-full text-left px-3 py-2 min-h-[42px] rounded-lg text-xs font-medium flex items-center gap-2 cursor-pointer ${
                                              childActive
                                                ? 'bg-[#F59E0B] text-[#060913] font-semibold'
                                                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/60'
                                            }`}
                                          >
                                            <span
                                              className="material-symbols-outlined text-[15px] shrink-0"
                                              aria-hidden="true"
                                            >
                                              {child.icon}
                                            </span>
                                            <span>{child.label}</span>
                                          </button>
                                        );
                                      })}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}

                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleNav('kontakt')}
                    className="w-full px-4 py-3 min-h-[46px] rounded-xl text-sm font-semibold bg-[#F59E0B] text-[#060913] cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      mail
                    </span>
                    <span>Kontakt a návšteva</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleOpenOrionAi}
                    className="w-full px-4 py-3 min-h-[46px] rounded-xl text-sm font-semibold bg-surface-container dark:bg-[#0D1323] text-on-surface border border-[#F59E0B]/40 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span
                      className="material-symbols-outlined text-[18px] text-[#F59E0B]"
                      aria-hidden="true"
                    >
                      auto_awesome
                    </span>
                    <span>Spustiť Orion AI</span>
                  </button>
                </div>
              </nav>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
