import { useMemo, useState } from 'react';
import { EncyclopediaArticle } from '../../types/encyclopedia';
import { ENCYCLOPEDIA_ARTICLES } from '../../data/encyclopediaDatabase';
import { computeSkyMapProjections } from '../../utils/skyMapProjection';
import { SmartImage } from '../../components/SmartImage';

interface OrionInteractiveSkyMapProps {
  onOpenArticle: (article: EncyclopediaArticle) => void;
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

export function OrionInteractiveSkyMap({ onOpenArticle, id = 'interactive-sky-map' }: OrionInteractiveSkyMapProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [timeOffsetHours, setTimeOffsetHours] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [hoveredArticle, setHoveredArticle] = useState<EncyclopediaArticle | null>(null);

  const targetDate = useMemo(() => {
    const d = new Date();
    d.setTime(d.getTime() + timeOffsetHours * 3600 * 1000);
    return d;
  }, [timeOffsetHours]);

  const mapWidth = 700;
  const mapHeight = 700;

  const projections = useMemo(
    () => computeSkyMapProjections(targetDate, mapWidth, mapHeight, selectedCategory),
    [targetDate, selectedCategory]
  );

  const filteredProjections = useMemo(() => {
    if (!searchQuery.trim()) return projections;
    const q = searchQuery.toLowerCase();
    return projections.filter(
      (p) =>
        p.article.name.sk.toLowerCase().includes(q) ||
        p.article.name.en.toLowerCase().includes(q) ||
        p.article.scientificDesignation.toLowerCase().includes(q)
    );
  }, [projections, searchQuery]);

  const formattedTime = targetDate.toLocaleString('sk-SK', {
    timeZone: 'Europe/Bratislava',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return (
    <section id={id} className="w-full py-12 bg-surface-container rounded-2xl p-6 lg:p-8 shadow-xl border border-outline-variant/20 flex flex-col gap-space-lg">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
        <div className="flex flex-col gap-space-xs max-w-2xl">
          <span className="font-label-sm text-label-sm text-primary uppercase">
            Interaktívna mapa oblohy · Stellarium režim
          </span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">
            Nočná obloha nad Arnutovcami naživo
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Topocentrická projekcia oblohy pre pozorovacie stanovište v Arnutovciach (48,99° N, 20,53° E).
            Stred mapy predstavuje nadhlavník (zenit), okraj ukazuje obzor (0°).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setTimeOffsetHours(0)}
            className={`px-3.5 py-2 rounded-lg font-label-sm text-label-sm transition-colors cursor-pointer ${
              timeOffsetHours === 0
                ? 'bg-primary text-on-primary'
                : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Teraz
          </button>
          <button
            type="button"
            onClick={() => setTimeOffsetHours((prev) => prev - 2)}
            className="px-3.5 py-2 rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-bright font-label-sm text-label-sm transition-colors cursor-pointer"
          >
            -2 hod.
          </button>
          <button
            type="button"
            onClick={() => setTimeOffsetHours((prev) => prev + 2)}
            className="px-3.5 py-2 rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-bright font-label-sm text-label-sm transition-colors cursor-pointer"
          >
            +2 hod.
          </button>
          <span className="font-mono text-xs text-primary bg-primary/10 px-3 py-2 rounded-lg">
            {formattedTime} (Europe/Bratislava)
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        {/* SVG Sky Map Canvas */}
        <div className="lg:col-span-8 bg-[#04060d] rounded-xl p-4 border border-outline-variant/30 flex flex-col items-center relative overflow-hidden shadow-2xl">
          <div className="w-full flex items-center justify-between pb-3 text-xs text-on-surface-variant font-mono">
            <span>S (Sever · 0°)</span>
            <span>V (Východ · 90°)</span>
            <span>J (Juh · 180°)</span>
            <span>Z (Západ · 270°)</span>
          </div>

          <svg
            viewBox={`0 0 ${mapWidth} ${mapHeight}`}
            className="w-full max-w-[620px] h-auto aspect-square select-none cursor-crosshair"
            aria-label="Interaktívna mapa nočnej oblohy nad Arnutovcami"
          >
            <defs>
              <radialGradient id="sky-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="70%" stopColor="#070a14" />
                <stop offset="100%" stopColor="#020408" />
              </radialGradient>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Sky background circle */}
            <circle cx={mapWidth / 2} cy={mapHeight / 2} r={mapWidth / 2 - 20} fill="url(#sky-glow)" stroke="#1e293b" strokeWidth="2" />

            {/* Altitude rings (75°, 45°, 15°, Horizon 0°) */}
            {[0.25, 0.5, 0.75, 1.0].map((ratio, idx) => {
              const r = (mapWidth / 2 - 20) * ratio;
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
                    fill="#64748b"
                    fontSize="9"
                    fontFamily="monospace"
                  >
                    {altLabel}°
                  </text>
                </g>
              );
            })}

            {/* Azimuth crosshair lines */}
            <line x1={mapWidth / 2} y1="20" x2={mapWidth / 2} y2={mapHeight - 20} stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="20" y1={mapHeight / 2} x2={mapWidth - 20} y2={mapHeight / 2} stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4" />

            <text x={mapWidth / 2 - 10} y="15" fill="#38bdf8" fontSize="11" fontFamily="sans-serif" fontWeight="bold">S</text>
            <text x={mapWidth - 15} y={mapHeight / 2 + 4} fill="#38bdf8" fontSize="11" fontFamily="sans-serif" fontWeight="bold">V</text>
            <text x={mapWidth / 2 - 8} y={mapHeight - 5} fill="#38bdf8" fontSize="11" fontFamily="sans-serif" fontWeight="bold">J</text>
            <text x="5" y={mapHeight / 2 + 4} fill="#38bdf8" fontSize="11" fontFamily="sans-serif" fontWeight="bold">Z</text>

            {/* Render projected celestial objects */}
            {filteredProjections.map((p) => {
              if (!p.isVisible) return null; // below horizon
              const isHighlighted = hoveredArticle?.id === p.article.id;
              const pointColor =
                p.article.category === 'slnecna-sustava'
                  ? '#f59e0b'
                  : p.article.category === 'galaxie'
                  ? '#ec4899'
                  : p.article.category === 'hmloviny'
                  ? '#38bdf8'
                  : '#e2e8f0';

              return (
                <g
                  key={p.article.id}
                  className="cursor-pointer group"
                  onClick={() => onOpenArticle(p.article)}
                  onMouseEnter={() => setHoveredArticle(p.article)}
                  onMouseLeave={() => setHoveredArticle(null)}
                >
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={isHighlighted ? 6 : p.article.category === 'slnecna-sustava' ? 5 : 3}
                    fill={pointColor}
                    filter="url(#glow)"
                  />
                  <text
                    x={p.x + 8}
                    y={p.y + 3}
                    fill={isHighlighted ? '#ffffff' : '#94a3b8'}
                    fontSize="10"
                    fontFamily="sans-serif"
                    className="transition-colors group-hover:fill-primary"
                  >
                    {p.article.name.sk}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="w-full flex flex-wrap items-center justify-between pt-3 text-xs text-on-surface-variant gap-2 border-t border-outline-variant/20 mt-3">
            <span>Zobrazených {filteredProjections.filter((p) => p.isVisible).length} objektov nad obzorom</span>
            <span>Kliknutím na objekt otvoríte jeho encyklopedický detail</span>
          </div>
        </div>

        {/* Controls & Selected Object Info Panel */}
        <div className="lg:col-span-4 flex flex-col gap-space-md">
          <div className="bg-surface-container-low rounded-xl p-5 border border-outline-variant/20 flex flex-col gap-3">
            <span className="font-label-sm text-label-sm text-primary uppercase">Filtrovať kategóriu</span>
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

            <div className="pt-2">
              <input
                type="text"
                placeholder="Hľadať objekt na mape (napr. Jupiter, M42)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3.5 py-2 text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          {hoveredArticle ? (
            <div className="bg-surface-container-low rounded-xl p-5 border border-primary/40 flex flex-col gap-3 shadow-lg">
              <div className="flex items-center justify-between">
                <span className="font-label-sm text-label-sm text-primary uppercase">{hoveredArticle.category}</span>
                <span className="font-mono text-xs text-on-surface-variant">{hoveredArticle.scientificDesignation}</span>
              </div>
              <h3 className="font-title-lg text-title-lg text-on-surface">{hoveredArticle.name.sk}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant line-clamp-3">{hoveredArticle.summary.sk}</p>
              <button
                type="button"
                onClick={() => onOpenArticle(hoveredArticle)}
                className="bg-primary text-on-primary hover:bg-primary-container font-title-sm text-title-sm py-2 px-4 rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer mt-1"
              >
                <span>Otvoriť encyklopédiu</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </button>
            </div>
          ) : (
            <div className="bg-surface-container-low rounded-xl p-5 border border-outline-variant/20 flex flex-col items-center justify-center text-center gap-2 text-on-surface-variant min-h-[160px]">
              <span className="material-symbols-outlined text-3xl text-primary">explore</span>
              <p className="font-body-md text-body-md">
                Prejdite myšou alebo kliknite na bod na mape oblohy pre zobrazenie detailu objektu.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
