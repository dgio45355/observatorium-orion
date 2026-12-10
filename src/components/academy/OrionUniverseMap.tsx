import React, { useMemo, useState } from 'react';
import { ENCYCLOPEDIA_ARTICLES } from '../../data/encyclopediaDatabase';
import {
  ENCYCLOPEDIA_TOTAL_OBJECTS,
  PlanetariumSimId,
  searchPlanetariumUnified,
  UNIVERSE_SCALE_LAYERS,
  UniverseScaleLayer,
} from '../../utils/orionPlanetariumCore';
import { MainPageId, NavigateOptions } from '../../types/navigation';

export interface OrionUniverseMapProps {
  onOpenSim3D: (simId: PlanetariumSimId) => void;
  onOpenLesson: (lessonId: number) => void;
  onNavigate?: (page: MainPageId, options?: NavigateOptions) => void;
}

export function OrionUniverseMap({
  onOpenSim3D,
  onOpenLesson,
  onNavigate,
}: OrionUniverseMapProps) {
  const [activeLayerId, setActiveLayerId] = useState<UniverseScaleLayer['id']>('solar-system');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterBresserOnly, setFilterBresserOnly] = useState(false);

  const activeLayer =
    UNIVERSE_SCALE_LAYERS.find((l) => l.id === activeLayerId) || UNIVERSE_SCALE_LAYERS[2];

  const scaleArticles = useMemo(() => {
    const matched = ENCYCLOPEDIA_ARTICLES.filter((art) => {
      if (!activeLayer.categories.includes(art.category)) return false;
      if (filterBresserOnly && !art.visibleInBresser130) return false;
      return true;
    });
    return matched.slice(0, 18);
  }, [activeLayer, filterBresserOnly]);

  const unifiedHits = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return searchPlanetariumUnified(searchQuery, 20);
  }, [searchQuery]);

  return (
    <div data-testid="orion-universe-map" className="flex flex-col gap-5">
      {/* Unified Search & Natural Language Filter Strip */}
      <div className="bg-[#0D1323] border border-outline-variant/25 rounded-2xl p-5 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-mono text-electric uppercase tracking-wider">
              Interaktívna Mapa vesmíru 2D/3D · {ENCYCLOPEDIA_TOTAL_OBJECTS} objektov Encyklopédie
            </span>
            <h2 className="font-headline-sm text-xl text-on-surface font-semibold">
              Kozmická mierka a jednotné vyhľadávanie naprieč vesmírom
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenSim3D(activeLayer.simId)}
            className="px-4 py-2 rounded-xl bg-primary text-on-primary text-xs font-semibold cursor-pointer"
          >
            Otvoriť vrstvu v 3D Planetáriu
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-on-surface-variant" aria-hidden="true">
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Vyhľadaj objekt, kurz, lekciu, vzorec alebo otázku (napr. Andromeda, Mars, čierna diera, Kepler)..."
              aria-label="Jednotné vyhľadávanie v Mape vesmíru"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#060913] border border-outline-variant/30 text-sm text-on-surface focus:outline-none focus:border-primary"
            />
          </div>

          <label className="flex items-center gap-2 text-xs text-on-surface-variant cursor-pointer px-3 py-2 rounded-xl bg-[#060913] border border-outline-variant/25">
            <input
              type="checkbox"
              checked={filterBresserOnly}
              onChange={(e) => setFilterBresserOnly(e.target.checked)}
              className="accent-primary"
            />
            <span>Viditeľné v Bresser 130/650</span>
          </label>
        </div>

        {/* Smart Natural Query Quick Chips */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-on-surface-variant font-mono">Rýchle dopyty:</span>
          {['Mesiac', 'Saturn', 'Orion M42', 'Andromeda M31', 'Sagittarius A*', 'Kepler'].map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => setSearchQuery(sample)}
              className="px-2.5 py-1 rounded-lg bg-[#060913] border border-outline-variant/25 text-electric hover:border-electric cursor-pointer font-mono text-[11px]"
            >
              {sample}
            </button>
          ))}
        </div>

        {unifiedHits.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-2 border-t border-outline-variant/20">
            {unifiedHits.map((hit) => (
              <div
                key={hit.id}
                className="p-3 rounded-xl bg-[#060913] border border-outline-variant/25 flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono text-primary uppercase">{hit.badgeSk}</span>
                  </div>
                  <div className="text-xs font-semibold text-on-surface mt-0.5">{hit.titleSk}</div>
                  <p className="text-[11px] text-on-surface-variant line-clamp-2 mt-0.5">{hit.subtitleSk}</p>
                </div>
                {hit.lessonId && (
                  <button
                    type="button"
                    onClick={() => onOpenLesson(hit.lessonId!)}
                    className="text-left text-[11px] font-mono text-electric hover:underline cursor-pointer"
                  >
                    Otvoriť lekciu →
                  </button>
                )}
                {hit.encyclopediaId && onNavigate && (
                  <button
                    type="button"
                    onClick={() => onNavigate('encyklopedia', { encyclopediaArticleId: hit.encyclopediaId })}
                    className="text-left text-[11px] font-mono text-electric hover:underline cursor-pointer"
                  >
                    Detail v Encyklopédii →
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 5 Multi-Scale Cosmic Layers Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
        {UNIVERSE_SCALE_LAYERS.map((layer) => {
          const isCurrent = layer.id === activeLayerId;
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => setActiveLayerId(layer.id)}
              className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                isCurrent
                  ? 'bg-primary text-on-primary border-primary font-semibold'
                  : 'bg-[#0D1323] text-on-surface border-outline-variant/25 hover:border-electric/50'
              }`}
            >
              <div className="text-xs font-semibold">{layer.titleSk}</div>
              <div className={`text-[11px] font-mono mt-1 ${isCurrent ? 'text-on-primary/90' : 'text-electric'}`}>
                {layer.scaleLabel}
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive Radial 2D Perspective Star Map for Selected Cosmic Scale */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 items-stretch">
        <div className="xl:col-span-2 bg-[#060913] border border-outline-variant/30 rounded-2xl p-5 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-on-surface">{activeLayer.titleSk}</h3>
              <p className="text-xs text-on-surface-variant">{activeLayer.descriptionSk}</p>
            </div>
            <span className="text-xs font-mono text-amber-300">{activeLayer.scaleLabel}</span>
          </div>

          <div className="relative h-[320px] rounded-xl bg-[#040710] border border-outline-variant/20 overflow-hidden flex items-center justify-center">
            {/* Concentric scale rings */}
            {[1, 2, 3].map((ring) => (
              <div
                key={ring}
                className="absolute rounded-full border border-sky-500/20 pointer-events-none"
                style={{
                  width: `${ring * 120}px`,
                  height: `${ring * 85}px`,
                }}
              />
            ))}
            <div className="w-4 h-4 rounded-full bg-amber-400 z-10 shadow-[0_0_20px_rgba(245,158,11,0.5)]" title="Stred mierky" />

            {scaleArticles.slice(0, 10).map((art, idx) => {
              const angle = (idx / Math.min(10, scaleArticles.length)) * Math.PI * 2;
              const rx = 24 + (idx % 3) * 10;
              const ry = 22 + (idx % 3) * 10;
              const leftPct = 50 + Math.cos(angle) * rx;
              const topPct = 50 + Math.sin(angle) * ry;
              return (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => onNavigate?.('encyklopedia', { encyclopediaArticleId: art.id })}
                  style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 px-2 py-1 rounded-lg bg-[#0D1323] border border-outline-variant/35 hover:border-primary text-[11px] text-on-surface cursor-pointer flex items-center gap-1.5"
                >
                  <span className="w-2 h-2 rounded-full bg-sky-400 shrink-0" />
                  <span className="truncate max-w-[115px]">{art.name.sk}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scale Catalog List */}
        <div className="bg-[#0D1323] border border-outline-variant/25 rounded-2xl p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold text-on-surface">Objekty v tejto mierke</h4>
            <span className="text-xs font-mono text-electric">{scaleArticles.length} ukážok</span>
          </div>
          <div className="flex flex-col gap-2 max-h-[310px] overflow-y-auto pr-1">
            {scaleArticles.map((art) => (
              <button
                key={art.id}
                type="button"
                onClick={() => onNavigate?.('encyklopedia', { encyclopediaArticleId: art.id })}
                className="p-2.5 rounded-xl bg-[#060913] border border-outline-variant/25 hover:border-primary/50 text-left cursor-pointer transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-on-surface">{art.name.sk}</span>
                  <span className="text-[10px] font-mono text-electric">{art.distanceLabel.sk}</span>
                </div>
                <div className="text-[11px] text-on-surface-variant truncate mt-0.5">
                  {art.objectType.sk} · {art.scientificDesignation}
                </div>
              </button>
            ))}
          </div>
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('encyklopedia', { encyclopediaHubMode: 'atlas' })}
              className="w-full py-2 px-3 rounded-xl bg-[#060913] border border-outline-variant/30 text-xs font-semibold text-primary hover:border-primary cursor-pointer"
            >
              Prejsť na plný 3D Atlas & 1 006 objektov →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
