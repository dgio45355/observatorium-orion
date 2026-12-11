import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { GALLERY_ITEMS, GalleryItem } from '../data/observatoryData';
import { SmartImage } from '../components/SmartImage';
import { OPTIC_EASE, Reveal } from '../components/MotionPrimitives';
import { NavigateFn } from '../types/navigation';

type GalleryCategory = 'all' | 'hmloviny' | 'planety' | 'mesiac' | 'hviezdokopy';

const FILTERS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'Všetko' },
  { id: 'hmloviny', label: 'Hmloviny' },
  { id: 'planety', label: 'Planéty' },
  { id: 'mesiac', label: 'Mesiac' },
  { id: 'hviezdokopy', label: 'Hviezdokopy' },
];

const GALLERY_TO_ENCYCLOPEDIA: Record<string, string> = {
  m42: 'm42-orion',
  mesiac: 'moon-luna',
  saturn: 'saturn',
  plejady: 'pleiades-m45',
  jupiter: 'jupiter',
  'mliecna-draha': 'milky-way',
};

interface GaleriaPageProps {
  onNavigate?: NavigateFn;
}

export function GaleriaPage({ onNavigate }: GaleriaPageProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
  const [featured, setFeatured] = useState<GalleryItem>(GALLERY_ITEMS[0]);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const lightboxCloseBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const visibleItems = GALLERY_ITEMS.filter(
    (item) => activeFilter === 'all' || item.category === activeFilter
  );

  useEffect(() => {
    if (!lightboxOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => {
      lightboxCloseBtnRef.current?.focus();
    }, 30);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setLightboxOpen(false);
      } else if (e.key === 'Tab' && lightboxRef.current) {
        const focusable = Array.from(
          lightboxRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      } else if (e.key === 'ArrowRight') {
        const idx = visibleItems.findIndex((i) => i.id === featured.id);
        const next = visibleItems[(idx + 1) % visibleItems.length];
        if (next) setFeatured(next);
      } else if (e.key === 'ArrowLeft') {
        const idx = visibleItems.findIndex((i) => i.id === featured.id);
        const prev =
          visibleItems[(idx - 1 + visibleItems.length) % visibleItems.length];
        if (prev) setFeatured(prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKey);
      previousFocusRef.current?.focus();
    };
  }, [lightboxOpen, featured, visibleItems]);

  const handleSelectCard = (item: GalleryItem) => {
    setFeatured(item);
    const el = document.getElementById('featured-highlight');
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const featuredEncId = GALLERY_TO_ENCYCLOPEDIA[featured.id];

  return (
    <div className="flex flex-col w-full">
      {/* Header & Filter Section */}
      <section className="w-full max-w-7xl mx-auto px-margin pt-space-xl pb-space-lg">
        <div className="flex flex-col gap-space-md">
          <div className="flex items-center gap-space-sm">
            <span className="material-symbols-outlined text-electric text-title-md">
              auto_awesome
            </span>
            <span className="font-mono text-xs tracking-wider text-electric uppercase">
              ARNUTOVCE · SPIŠ · ASTROFOTOGRAFIA
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-lg">
            <div className="flex flex-col gap-space-sm max-w-2xl">
              <h1 className="font-display-lg text-display-lg text-on-surface">
                Galéria nočnej oblohy
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Výber astronomických objektov, ktoré sledujeme z nášho dvora na Spiši. Pri každej
                snímke uvádzame úprimne, či ide o ilustračnú fotografiu alebo pohľad zachytený
                amatérskou technikou.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto shrink-0">
              <div className="flex items-center gap-space-sm text-on-surface-variant bg-surface-container-low border border-outline-variant/20 px-4 py-2.5 rounded-lg">
                <span className="material-symbols-outlined text-primary text-title-md">
                  photo_camera
                </span>
                <span className="font-mono text-xs tracking-wider uppercase">
                  Bresser Spica 130/650 EQ3
                </span>
              </div>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('pozorovanie-astrofotografia', {
                      observingSection: 'galeria-astro',
                    })
                  }
                  className="inline-flex items-center gap-1.5 border border-electric/35 text-electric hover:bg-electric/10 px-4 py-2.5 rounded-lg font-label-md text-label-md uppercase transition-colors cursor-pointer"
                >
                  <span>Astrofoto sekcia</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
              )}
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap items-center gap-space-sm pt-space-md border-b border-outline-variant/15 pb-4">
            {FILTERS.map((f) => {
              const active = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveFilter(f.id)}
                  className={`relative font-label-md text-label-md px-5 py-2 rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-on-primary border-primary font-semibold'
                      : 'bg-surface-container border-outline-variant/20 text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="gallery-filter-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                      className="absolute inset-0 rounded-lg bg-primary pointer-events-none"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Lightbox-Style Highlight */}
      <Reveal className="w-full max-w-7xl mx-auto px-margin pb-space-xl">
        <section id="featured-highlight">
        <div className="relative bg-surface-container-low border border-outline-variant/20 rounded-xl overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12">
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Zväčšiť snímku: ${featured.title}`}
            className="lg:col-span-7 relative min-h-80 lg:min-h-96 overflow-hidden group cursor-pointer text-left block focus-visible:outline-2 focus-visible:outline-primary"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={featured.id}
                initial={{ opacity: 0.35, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.35 }}
                transition={{ duration: 0.25, ease: OPTIC_EASE }}
                className="w-full h-full"
              >
                <SmartImage
                  src={featured.image}
                  alt={featured.title}
                  fallbackTitle={featured.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/85 via-surface-container-lowest/15 to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 pointer-events-none">
              <span className="font-mono text-xs tracking-wider text-primary uppercase">
                VYBRANÁ SNÍMKA · {featured.catLabel}
              </span>
              <span className="bg-surface/90 backdrop-blur-md border border-outline-variant/25 group-hover:bg-primary group-hover:text-on-primary group-hover:border-primary text-on-surface px-4 py-2 rounded-lg flex items-center gap-2 transition-colors shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">zoom_in</span>
                <span className="font-label-sm text-label-sm uppercase">Zväčšiť</span>
              </span>
            </div>
          </button>

          <div className="lg:col-span-5 p-space-lg flex flex-col justify-between gap-space-lg bg-surface-container-low border-t lg:border-t-0 lg:border-l border-outline-variant/15">
            <div className="flex flex-col gap-space-md">
              <div className="flex items-center justify-between gap-2 text-xs font-mono uppercase">
                <span className="text-electric">{featured.catLabel}</span>
                <span className="text-on-surface-variant">{featured.honest}</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                {featured.title}
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">{featured.desc}</p>
            </div>

            <div className="flex flex-col gap-space-md bg-surface-container/75 border border-outline-variant/15 p-4 rounded-lg">
              <div className="grid grid-cols-2 gap-space-md">
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                    Vzdialenosť
                  </span>
                  <span className="font-mono text-base font-medium text-on-surface tabular-nums">
                    {featured.distance}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                    Pozorovateľnosť
                  </span>
                  <span className="font-title-md text-title-md text-electric">
                    {featured.visibility}
                  </span>
                </div>
              </div>
              <p className="font-mono text-[11px] tracking-wider text-primary/90 uppercase">
                {featured.note}
              </p>

              {onNavigate && featuredEncId && (
                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('encyklopedia', { encyclopediaArticleId: featuredEncId })
                    }
                    className="flex-1 inline-flex items-center justify-between gap-2 bg-surface-container-high hover:bg-primary hover:text-on-primary border border-outline-variant/25 hover:border-primary text-on-surface px-4 py-2.5 rounded-lg font-label-md text-label-md uppercase transition-colors cursor-pointer"
                  >
                    <span>Otvoriť v encyklopédii</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">menu_book</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('aktualne-na-oblohe', { skyTargetArticleId: featuredEncId })
                    }
                    className="inline-flex items-center justify-center gap-1.5 bg-surface-container-high hover:bg-surface-container-highest border border-electric/35 text-electric px-3.5 py-2.5 rounded-lg font-label-md text-label-md uppercase transition-colors cursor-pointer shrink-0"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">public</span>
                    <span>Mapa oblohy</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
        </section>
      </Reveal>

      {/* Bento Photo Gallery Grid */}
      <section className="w-full max-w-7xl mx-auto px-margin pb-space-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter">
          {visibleItems.map((item) => {
            const isActive = featured.id === item.id;
            const encId = GALLERY_TO_ENCYCLOPEDIA[item.id];
            if (item.horizontal) {
              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, ease: OPTIC_EASE }}
                  whileHover={{ y: -3 }}
                  className={`${item.colSpan} bg-surface-container border rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-colors group grid grid-cols-1 lg:grid-cols-12 ${
                    isActive
                      ? 'border-primary/70 ring-1 ring-primary/40'
                      : 'border-outline-variant/15 hover:border-electric/40'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectCard(item)}
                    aria-label={`Zobraziť v náhľade: ${item.title}`}
                    className="lg:col-span-8 relative h-72 lg:h-80 overflow-hidden cursor-pointer block text-left"
                  >
                    <SmartImage
                      src={item.image}
                      alt={item.title}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-surface-container hidden lg:block pointer-events-none" />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-container/80 via-transparent to-transparent lg:hidden pointer-events-none" />
                  </button>
                  <div className="lg:col-span-4 p-space-lg flex flex-col justify-center gap-space-sm">
                    <span className="font-mono text-xs tracking-wider text-electric uppercase">
                      {item.catLabel} · {item.visibility}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectCard(item)}
                      className="text-left cursor-pointer"
                    >
                      <h3 className="font-headline-md text-headline-md text-on-surface group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                    </button>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      {item.desc}
                    </p>
                    <p className="font-mono text-[11px] tracking-wider text-on-surface-variant uppercase pt-space-xs">
                      {item.subtitle}
                    </p>
                    {onNavigate && encId && (
                      <div className="flex flex-wrap items-center gap-4 pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate('encyklopedia', { encyclopediaArticleId: encId })
                          }
                          className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-primary hover:text-electric uppercase cursor-pointer"
                        >
                          <span>Detail objektu</span>
                          <span className="material-symbols-outlined text-[15px]" aria-hidden="true">arrow_forward</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onNavigate('aktualne-na-oblohe', { skyTargetArticleId: encId })
                          }
                          className="inline-flex items-center gap-1 font-label-sm text-label-sm text-electric hover:text-primary uppercase cursor-pointer"
                        >
                          <span>Mapa</span>
                        </button>
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            }

            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, ease: OPTIC_EASE }}
                whileHover={{ y: -3 }}
                className={`${item.colSpan} bg-surface-container border rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-colors group flex flex-col ${
                  isActive
                    ? 'border-primary/70 ring-1 ring-primary/40'
                    : 'border-outline-variant/15 hover:border-electric/40'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleSelectCard(item)}
                  aria-label={`Zobraziť v náhľade: ${item.title}`}
                  className={`relative ${item.heightClass} overflow-hidden cursor-pointer block text-left w-full`}
                >
                  <SmartImage
                    src={item.image}
                    alt={item.title}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-surface-container/15 to-transparent pointer-events-none" />
                </button>
                <div className="p-space-lg flex flex-col gap-space-xs flex-1 justify-between">
                  <div className="flex flex-col gap-space-xs">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] tracking-wider uppercase">
                      <span className="text-electric">{item.catLabel}</span>
                      <span className="text-on-surface-variant tabular-nums">{item.distance}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectCard(item)}
                      className="text-left cursor-pointer"
                    >
                      <h3 className="font-headline-md text-headline-md text-on-surface group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                    </button>
                    <p className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                      {item.subtitle}
                    </p>
                  </div>
                  {onNavigate && encId && (
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate('encyklopedia', { encyclopediaArticleId: encId })
                        }
                        className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-primary hover:text-electric uppercase cursor-pointer"
                      >
                        <span>Encyklopédia</span>
                        <span className="material-symbols-outlined text-[15px]" aria-hidden="true">arrow_forward</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate('aktualne-na-oblohe', { skyTargetArticleId: encId })
                        }
                        className="inline-flex items-center gap-1 font-label-sm text-label-sm text-electric hover:text-primary uppercase cursor-pointer"
                      >
                        <span>Mapa</span>
                      </button>
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            ref={lightboxRef}
            role="dialog"
            aria-modal="true"
            aria-label={featured.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-surface-container-lowest/95 backdrop-blur-xl p-margin"
          >
            <button
              ref={lightboxCloseBtnRef}
              type="button"
              aria-label="Zavrieť lightbox"
              onClick={() => setLightboxOpen(false)}
              className="absolute top-6 right-6 bg-surface-container border border-outline-variant/25 hover:bg-primary hover:text-on-primary text-on-surface w-12 h-12 rounded-full flex items-center justify-center transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined" aria-hidden="true">close</span>
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 6 }}
              transition={{ duration: 0.22, ease: OPTIC_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full flex flex-col gap-space-md"
            >
              <div className="relative rounded-xl overflow-hidden bg-surface-container-low border border-outline-variant/20 shadow-xl max-h-[75vh] flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={featured.id}
                    initial={{ opacity: 0.35 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.35 }}
                    transition={{ duration: 0.18 }}
                    className="w-full flex items-center justify-center"
                  >
                    <SmartImage
                      src={featured.image}
                      alt={featured.title}
                      fallbackTitle={featured.title}
                      className="w-full h-full max-h-[75vh] object-contain"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm px-2">
                <div>
                  <h3 className="font-headline-md text-headline-md text-on-surface">
                    {featured.title}
                  </h3>
                  <p className="font-mono text-xs tracking-wider text-primary uppercase">
                    {featured.note}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                  {onNavigate && featuredEncId && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setLightboxOpen(false);
                          onNavigate('encyklopedia', { encyclopediaArticleId: featuredEncId });
                        }}
                        className="inline-flex items-center gap-1.5 bg-surface-container border border-primary/35 hover:bg-primary/10 text-primary px-3.5 py-2 rounded-lg font-label-sm text-label-sm uppercase cursor-pointer transition-colors"
                      >
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">menu_book</span>
                        <span>Encyklopédia</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setLightboxOpen(false);
                          onNavigate('aktualne-na-oblohe', { skyTargetArticleId: featuredEncId });
                        }}
                        className="inline-flex items-center gap-1.5 bg-surface-container border border-electric/35 hover:bg-electric/10 text-electric px-3.5 py-2 rounded-lg font-label-sm text-label-sm uppercase cursor-pointer transition-colors"
                      >
                        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">public</span>
                        <span>Mapa</span>
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      const idx = visibleItems.findIndex((i) => i.id === featured.id);
                      const prev =
                        visibleItems[(idx - 1 + visibleItems.length) % visibleItems.length];
                      if (prev) setFeatured(prev);
                    }}
                    aria-label="Predchádzajúca snímka"
                    className="w-10 h-10 rounded-lg bg-surface-container border border-outline-variant/20 hover:bg-surface-container-high text-on-surface flex items-center justify-center cursor-pointer"
                  >
                    <span className="material-symbols-outlined">chevron_left</span>
                  </button>
                  <span className="font-mono text-xs tracking-wider text-on-surface-variant uppercase bg-surface-container border border-outline-variant/15 px-4 py-2 rounded-lg">
                    {featured.catLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const idx = visibleItems.findIndex((i) => i.id === featured.id);
                      const next = visibleItems[(idx + 1) % visibleItems.length];
                      if (next) setFeatured(next);
                    }}
                    aria-label="Nasledujúca snímka"
                    className="w-10 h-10 rounded-lg bg-surface-container border border-outline-variant/20 hover:bg-surface-container-high text-on-surface flex items-center justify-center cursor-pointer"
                  >
                    <span className="material-symbols-outlined">chevron_right</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
