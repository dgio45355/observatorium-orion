import { useEffect, useMemo, useState } from 'react';
import { EncyclopediaArticle } from '../../types/encyclopedia';
import { resolveEncyclopediaArticleId } from '../../data/encyclopediaDatabase';
import {
  SKY_OBSERVING_SITES,
  computeConstellationStickLines,
  computeSkyMapProjections,
} from '../../utils/skyMapProjection';
import { normalizeTextForSearch } from '../../utils/orionAiKnowledge';

interface OrionInteractiveSkyMapProps {
  onOpenArticle: (article: EncyclopediaArticle) => void;
  highlightedArticleId?: string;
  id?: string;
}

const CATEGORY_OPTIONS = [
  { id: 'all', label: 'Všetky objekty' },
  { id: 'slnecna-sustava', label: 'Slnečná sústava' },
  { id: 'galaxie', label: 'Galaxie' },
  { id: 'hmloviny', label: 'Hmloviny' },
  { id: 'hviezdokopy', label: 'Hviezdokopy' },
  { id: 'hviezdy', label: 'Jasné hviezdy' },
  { id: 'suhvezdia', label: 'Súhvezdia' },
];

type BrightnessFilter = 'all' | 'naked' | 'bresser';

function toLocalDateTimeInputValue(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function OrionInteractiveSkyMap({
  onOpenArticle,
  highlightedArticleId,
  id = 'interactive-sky-map',
}: OrionInteractiveSkyMapProps) {
  const [selectedSiteId, setSelectedSiteId] = useState<string>('arnutovce');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [brightnessFilter, setBrightnessFilter] = useState<BrightnessFilter>('all');
  const [baseDate, setBaseDate] = useState<Date>(() => new Date());
  const [timeOffsetHours, setTimeOffsetHours] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [showConstellations, setShowConstellations] = useState<boolean>(true);

  const selectedSite = useMemo(
    () => SKY_OBSERVING_SITES.find((s) => s.id === selectedSiteId) ?? SKY_OBSERVING_SITES[0],
    [selectedSiteId]
  );

  // Sync external target highlight (e.g. from Encyclopedia or Sky Tonight cards)
  useEffect(() => {
    if (!highlightedArticleId) return;
    const resolved = resolveEncyclopediaArticleId(highlightedArticleId);
    setSelectedCategory('all');
    setBrightnessFilter('all');
    setSearchQuery('');
    setSelectedId(resolved);
    setZoomLevel(1.6);
  }, [highlightedArticleId]);

  const targetDate = useMemo(() => {
    const d = new Date(baseDate.getTime());
    d.setTime(d.getTime() + timeOffsetHours * 3600 * 1000);
    return d;
  }, [baseDate, timeOffsetHours]);

  const mapWidth = 700;
  const mapHeight = 700;

  const projections = useMemo(
    () =>
      computeSkyMapProjections(
        targetDate,
        mapWidth,
        mapHeight,
        selectedCategory,
        selectedSite.latitude,
        selectedSite.longitude
      ),
    [targetDate, selectedCategory, selectedSite.latitude, selectedSite.longitude]
  );

  const constellationLines = useMemo(
    () =>
      showConstellations
        ? computeConstellationStickLines(
            targetDate,
            mapWidth,
            mapHeight,
            selectedSite.latitude,
            selectedSite.longitude
          )
        : [],
    [showConstellations, targetDate, selectedSite.latitude, selectedSite.longitude]
  );

  const filteredProjections = useMemo(() => {
    const q = normalizeTextForSearch(searchQuery);
    return projections.filter((p) => {
      if (brightnessFilter === 'naked' && !p.article.nakedEyeVisible) return false;
      if (brightnessFilter === 'bresser' && !p.article.visibleInBresser130) return false;
      if (!q) return true;
      return (
        normalizeTextForSearch(p.article.name.sk).includes(q) ||
        normalizeTextForSearch(p.article.name.en).includes(q) ||
        normalizeTextForSearch(p.article.scientificDesignation).includes(q) ||
        normalizeTextForSearch(p.article.constellationName?.sk || '').includes(q)
      );
    });
  }, [projections, searchQuery, brightnessFilter]);

  const visibleCount = useMemo(
    () => filteredProjections.filter((p) => p.isVisible).length,
    [filteredProjections]
  );

  // Label clutter prevention: always allow solar system, active/hovered, search matches (<=35),
  // and top brightest objects with apparentMag <= 3.0 (capped at 26).
  const labeledIds = useMemo(() => {
    const set = new Set<string>();
    if (selectedId) set.add(selectedId);
    if (hoveredId) set.add(hoveredId);

    const visible = filteredProjections.filter((p) => p.isVisible);
    if (searchQuery.trim().length > 0) {
      visible.slice(0, 35).forEach((p) => set.add(p.article.id));
      return set;
    }

    for (const p of visible) {
      if (p.article.category === 'slnecna-sustava') {
        set.add(p.article.id);
      }
    }

    const brightSorted = [...visible]
      .filter((p) => typeof p.article.apparentMag === 'number' && p.article.apparentMag <= 3.0)
      .sort((a, b) => (a.article.apparentMag ?? 99) - (b.article.apparentMag ?? 99));

    let count = 0;
    for (const p of brightSorted) {
      if (count >= 24) break;
      set.add(p.article.id);
      count += 1;
    }

    return set;
  }, [filteredProjections, hoveredId, selectedId, searchQuery]);

  const activeProjection = useMemo(() => {
    const focusId = hoveredId ?? selectedId;
    if (!focusId) return null;
    return (
      projections.find((p) => p.article.id === focusId) ??
      computeSkyMapProjections(
        targetDate,
        mapWidth,
        mapHeight,
        'all',
        selectedSite.latitude,
        selectedSite.longitude
      ).find((p) => p.article.id === focusId) ??
      null
    );
  }, [hoveredId, selectedId, projections, targetDate, selectedSite.latitude, selectedSite.longitude]);

  // Compute SVG viewBox to support centered or target-focused zoom without clipping controls
  const viewBoxStr = useMemo(() => {
    if (zoomLevel <= 1) return `0 0 ${mapWidth} ${mapHeight}`;
    const vw = mapWidth / zoomLevel;
    const vh = mapHeight / zoomLevel;
    const targetPoint =
      selectedId && activeProjection?.article.id === selectedId && activeProjection.isVisible
        ? activeProjection
        : { x: mapWidth / 2, y: mapHeight / 2 };
    const vx = Math.max(0, Math.min(mapWidth - vw, targetPoint.x - vw / 2));
    const vy = Math.max(0, Math.min(mapHeight - vh, targetPoint.y - vh / 2));
    return `${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`;
  }, [zoomLevel, selectedId, activeProjection]);

  const formattedTime = targetDate.toLocaleString('sk-SK', {
    timeZone: 'Europe/Bratislava',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const handleResetToNow = () => {
    setBaseDate(new Date());
    setTimeOffsetHours(0);
  };

  return (
    <section
      id={id}
      className="w-full py-10 bg-surface-container rounded-2xl p-6 lg:p-8 shadow-xl border border-outline-variant/25 flex flex-col gap-space-lg"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
        <div className="flex flex-col gap-space-xs max-w-2xl">
          <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
            Interaktívna mapa oblohy · Virtuálne planetárium
          </span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">
            Nočná obloha naživo ({selectedSite.nameSk.split('·')[0].trim()})
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Topocentrická projekcia nebeskej sféry pre{' '}
            <strong className="text-on-surface">
              {selectedSite.latitude.toFixed(2)}° N, {selectedSite.longitude.toFixed(2)}° E
            </strong>{' '}
            ({selectedSite.bortleClass}). Stred mapy je zenit (90°), vonkajší kruh predstavuje obzor (0°).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleResetToNow}
            className={`px-3.5 py-2 rounded-lg font-label-sm text-label-sm transition-colors cursor-pointer ${
              timeOffsetHours === 0
                ? 'bg-primary text-on-primary font-semibold'
                : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Teraz
          </button>
          <button
            type="button"
            onClick={() => setTimeOffsetHours((prev) => Math.max(-12, prev - 2))}
            className="px-3 py-2 rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-bright font-label-sm text-label-sm transition-colors cursor-pointer"
          >
            -2 h
          </button>
          <button
            type="button"
            onClick={() => setTimeOffsetHours((prev) => Math.min(12, prev + 2))}
            className="px-3 py-2 rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-bright font-label-sm text-label-sm transition-colors cursor-pointer"
          >
            +2 h
          </button>
          <input
            type="datetime-local"
            aria-label="Zvoliť dátum a čas pozorovania"
            value={toLocalDateTimeInputValue(targetDate)}
            onChange={(e) => {
              if (!e.target.value) return;
              const parsed = new Date(e.target.value);
              if (!Number.isNaN(parsed.getTime())) {
                setBaseDate(parsed);
                setTimeOffsetHours(0);
              }
            }}
            className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-2.5 py-1.5 text-xs font-mono text-on-surface focus:outline-none focus:border-primary"
          />
          <span className="font-mono text-xs text-primary bg-primary/10 border border-primary/25 px-3 py-2 rounded-lg">
            {formattedTime}
          </span>
        </div>
      </div>

      {/* Time slider & quick toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-surface-container-low/80 border border-outline-variant/20 rounded-xl px-4 py-3">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <label
            htmlFor="sky-time-slider"
            className="font-label-sm text-label-sm text-on-surface-variant uppercase whitespace-nowrap"
          >
            Posun času ({timeOffsetHours >= 0 ? `+${timeOffsetHours}` : timeOffsetHours} h):
          </label>
          <input
            id="sky-time-slider"
            type="range"
            min={-12}
            max={12}
            step={1}
            value={timeOffsetHours}
            onChange={(e) => setTimeOffsetHours(Number(e.target.value))}
            className="w-full max-w-xs accent-[#D4AF37] cursor-pointer"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="sky-site-select" className="sr-only">
            Pozorovacie stanovište
          </label>
          <select
            id="sky-site-select"
            value={selectedSiteId}
            onChange={(e) => setSelectedSiteId(e.target.value)}
            className="bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 py-1.5 text-xs text-on-surface focus:outline-none focus:border-primary cursor-pointer"
          >
            {SKY_OBSERVING_SITES.map((site) => (
              <option key={site.id} value={site.id}>
                {site.nameSk}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setShowConstellations((prev) => !prev)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer border ${
              showConstellations
                ? 'bg-primary/15 text-primary border-primary/40'
                : 'bg-surface-container-high text-on-surface-variant border-outline-variant/25'
            }`}
          >
            Súhvezdia
          </button>

          <div className="inline-flex rounded-lg bg-surface-container-lowest border border-outline-variant/25 p-0.5">
            {[1, 1.6, 2.4].map((z) => (
              <button
                key={z}
                type="button"
                onClick={() => setZoomLevel(z)}
                className={`px-2.5 py-1 rounded-md text-xs font-mono cursor-pointer transition-colors ${
                  zoomLevel === z
                    ? 'bg-primary text-on-primary font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {z}×
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        {/* SVG Sky Map Canvas */}
        <div className="lg:col-span-8 bg-[#050812] rounded-xl p-4 border border-outline-variant/30 flex flex-col items-center relative overflow-hidden shadow-2xl">
          <div className="w-full flex items-center justify-between pb-3 text-xs text-on-surface-variant font-mono">
            <span>S (Sever · 0°)</span>
            <span>V (Východ · 90°)</span>
            <span>J (Juh · 180°)</span>
            <span>Z (Západ · 270°)</span>
          </div>

          <svg
            viewBox={viewBoxStr}
            className="w-full max-w-[620px] h-auto aspect-square select-none cursor-crosshair transition-all duration-300"
            aria-label={`Interaktívna mapa nočnej oblohy pre lokalitu ${selectedSite.nameSk}`}
          >
            <defs>
              <radialGradient id="sky-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="70%" stopColor="#070c1b" />
                <stop offset="100%" stopColor="#03060f" />
              </radialGradient>
              <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Sky background circle */}
            <circle
              cx={mapWidth / 2}
              cy={mapHeight / 2}
              r={mapWidth / 2 - 40}
              fill="url(#sky-glow)"
              stroke="#334155"
              strokeWidth="2"
            />

            {/* Altitude rings (67.5°, 45°, 22.5°, Horizon 0°) */}
            {[0.25, 0.5, 0.75, 1.0].map((ratio, idx) => {
              const r = (mapWidth / 2 - 40) * ratio;
              const altLabel = 90 - idx * 22.5;
              return (
                <g key={idx}>
                  <circle
                    cx={mapWidth / 2}
                    cy={mapHeight / 2}
                    r={r}
                    fill="none"
                    stroke="#1e293b"
                    strokeWidth={idx === 3 ? '2' : '1'}
                    strokeDasharray={idx === 3 ? undefined : '3 3'}
                  />
                  <text
                    x={mapWidth / 2 + 6}
                    y={mapHeight / 2 - r + 12}
                    fill="#94a3b8"
                    fontSize={9 / Math.sqrt(zoomLevel)}
                    fontFamily="monospace"
                  >
                    {altLabel}°
                  </text>
                </g>
              );
            })}

            {/* Azimuth crosshair lines */}
            <line
              x1={mapWidth / 2}
              y1="40"
              x2={mapWidth / 2}
              y2={mapHeight - 40}
              stroke="#1e293b"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <line
              x1="40"
              y1={mapHeight / 2}
              x2={mapWidth - 40}
              y2={mapHeight / 2}
              stroke="#1e293b"
              strokeWidth="1"
              strokeDasharray="4 4"
            />

            <text x={mapWidth / 2 - 4} y="24" fill="#D4AF37" fontSize="12" fontFamily="sans-serif" fontWeight="bold">
              S
            </text>
            <text x={mapWidth - 26} y={mapHeight / 2 + 4} fill="#D4AF37" fontSize="12" fontFamily="sans-serif" fontWeight="bold">
              V
            </text>
            <text x={mapWidth / 2 - 4} y={mapHeight - 16} fill="#D4AF37" fontSize="12" fontFamily="sans-serif" fontWeight="bold">
              J
            </text>
            <text x="16" y={mapHeight / 2 + 4} fill="#D4AF37" fontSize="12" fontFamily="sans-serif" fontWeight="bold">
              Z
            </text>

            {/* Constellation asterism stick-lines */}
            {constellationLines.map((line, i) => (
              <line
                key={`${line.constellationId}-${i}`}
                x1={line.x1}
                y1={line.y1}
                x2={line.x2}
                y2={line.y2}
                stroke="#38bdf8"
                strokeOpacity="0.32"
                strokeWidth={1.1 / Math.sqrt(zoomLevel)}
              />
            ))}

            {/* Render projected celestial objects */}
            {filteredProjections.map((p) => {
              if (!p.isVisible) return null;
              const isSelected = selectedId === p.article.id;
              const isHovered = hoveredId === p.article.id;
              const isHighlighted = isSelected || isHovered;
              const showLabel = labeledIds.has(p.article.id);
              const pointColor =
                p.article.category === 'slnecna-sustava'
                  ? '#F5CD58'
                  : p.article.category === 'galaxie'
                  ? '#ec4899'
                  : p.article.category === 'hmloviny'
                  ? '#38bdf8'
                  : p.article.category === 'hviezdokopy'
                  ? '#a78bfa'
                  : '#e2e8f0';

              const baseRadius =
                p.article.category === 'slnecna-sustava'
                  ? 4.6
                  : typeof p.article.apparentMag === 'number' && p.article.apparentMag < 2
                  ? 3.4
                  : 2.3;

              return (
                <g
                  key={p.article.id}
                  className="cursor-pointer group"
                  onClick={() => setSelectedId(p.article.id)}
                  onDoubleClick={() => onOpenArticle(p.article)}
                  onMouseEnter={() => setHoveredId(p.article.id)}
                  onMouseLeave={() => setHoveredId((prev) => (prev === p.article.id ? null : prev))}
                >
                  {isSelected && (
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={11 / Math.sqrt(zoomLevel)}
                      fill="none"
                      stroke="#F5CD58"
                      strokeWidth={1.5 / Math.sqrt(zoomLevel)}
                      strokeDasharray="3 2"
                    />
                  )}
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={(isHighlighted ? baseRadius + 2.2 : baseRadius) / Math.sqrt(zoomLevel)}
                    fill={pointColor}
                    filter={isHighlighted || p.article.category === 'slnecna-sustava' ? 'url(#glow)' : undefined}
                  />
                  {showLabel && (
                    <text
                      x={p.x + 7 / Math.sqrt(zoomLevel)}
                      y={p.y + 3 / Math.sqrt(zoomLevel)}
                      fill={isHighlighted ? '#F5CD58' : '#cbd5e1'}
                      fontSize={(isHighlighted ? 11.5 : 9.5) / Math.sqrt(zoomLevel)}
                      fontWeight={isHighlighted ? '600' : '400'}
                      fontFamily="sans-serif"
                      className="transition-colors pointer-events-none"
                    >
                      {p.article.name.sk}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>

          <div className="w-full flex flex-wrap items-center justify-between pt-3 text-xs text-on-surface-variant gap-2 border-t border-outline-variant/20 mt-3">
            <span>
              Nad obzorom: <strong className="text-on-surface tabular-nums">{visibleCount}</strong> objektov
            </span>
            <span>Kliknutím označíte objekt · Dvojklikom otvoríte článok</span>
          </div>
        </div>

        {/* Controls & Selected Object Info Panel */}
        <div className="lg:col-span-4 flex flex-col gap-space-md">
          <div className="bg-surface-container-low rounded-xl p-5 border border-outline-variant/20 flex flex-col gap-3">
            <span className="font-label-sm text-label-sm text-primary uppercase">
              Filtre objektov
            </span>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORY_OPTIONS.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-primary text-on-primary font-semibold'
                      : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-1.5 pt-1">
              {(
                [
                  { id: 'all', label: 'Všetky' },
                  { id: 'naked', label: 'Voľné oko' },
                  { id: 'bresser', label: 'Bresser 130' },
                ] as const
              ).map((bf) => (
                <button
                  key={bf.id}
                  type="button"
                  onClick={() => setBrightnessFilter(bf.id)}
                  className={`px-2 py-1.5 rounded-lg text-xs transition-colors cursor-pointer border ${
                    brightnessFilter === bf.id
                      ? 'bg-primary/15 text-primary border-primary/40 font-semibold'
                      : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant/20 hover:text-on-surface'
                  }`}
                >
                  {bf.label}
                </button>
              ))}
            </div>

            <div className="pt-1 relative">
              <input
                type="text"
                placeholder="Hľadať objekt (napr. Andromeda, M42, Jupiter)..."
                aria-label="Hľadať objekt na mape oblohy"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3.5 py-2 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          {activeProjection ? (
            <div className="bg-surface-container-low rounded-xl p-5 border border-primary/45 flex flex-col gap-3 shadow-lg">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label-sm text-label-sm text-primary uppercase">
                  {activeProjection.article.objectType.sk}
                </span>
                <span className="font-mono text-xs text-on-surface-variant">
                  {activeProjection.article.scientificDesignation}
                </span>
              </div>
              <h3 className="font-title-lg text-title-lg text-on-surface">
                {activeProjection.article.name.sk}
              </h3>

              <div className="grid grid-cols-3 gap-2 bg-surface-container-lowest/90 rounded-lg p-2.5 border border-outline-variant/20 text-xs font-mono tabular-nums">
                <div>
                  <span className="block text-[10px] text-on-surface-variant uppercase">Výška</span>
                  <span className={activeProjection.isVisible ? 'text-primary font-semibold' : 'text-error font-semibold'}>
                    {activeProjection.altitudeDeg}°
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] text-on-surface-variant uppercase">Azimut</span>
                  <span className="text-on-surface">
                    {activeProjection.azimuthDeg}° ({activeProjection.compassSk})
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] text-on-surface-variant uppercase">Stav</span>
                  <span className={activeProjection.isVisible ? 'text-emerald-300' : 'text-error'}>
                    {activeProjection.isVisible ? 'Nad obzorom' : 'Pod obzorom'}
                  </span>
                </div>
              </div>

              {!activeProjection.isVisible && (
                <p className="text-xs text-amber-200/90 bg-amber-500/10 border border-amber-400/25 rounded-lg p-2.5">
                  Tento objekt je vo zvolenom čase pod obzorom ({activeProjection.altitudeDeg}°). Skúste posunúť časový posuvník.
                </p>
              )}

              <p className="font-body-md text-body-md text-on-surface-variant line-clamp-3">
                {activeProjection.article.summary.sk}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenArticle(activeProjection.article)}
                  className="flex-1 bg-primary text-on-primary hover:bg-primary-container font-title-sm text-title-sm py-2.5 px-4 rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Otvoriť encyklopédiu</span>
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
                {selectedId && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedId(null);
                      setZoomLevel(1);
                    }}
                    className="px-3 py-2.5 rounded-lg bg-surface-container-high text-on-surface-variant hover:text-on-surface text-xs cursor-pointer"
                  >
                    Zrušiť výber
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-surface-container-low rounded-xl p-5 border border-outline-variant/20 flex flex-col items-center justify-center text-center gap-2 text-on-surface-variant min-h-[160px]">
              <span className="material-symbols-outlined text-3xl text-primary" aria-hidden="true">
                explore
              </span>
              <p className="font-body-md text-body-md">
                Prejdite myšou alebo kliknite na objekt na mape pre zobrazenie výšky, azimutu a priameho prepojenia do encyklopédie.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
