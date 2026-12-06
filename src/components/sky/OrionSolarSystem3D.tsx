import { useEffect, useRef, useState } from 'react';

interface PlanetBody {
  id: string;
  nameSk: string;
  distanceAu: number;
  orbitalPeriodDays: number;
  meanLongitudeJ2000Deg: number;
  radiusPx: number;
  color: string;
  speed: number;
  orbitRadiusPx: number;
  detailsSk: string;
}

const PLANETS_DATA: PlanetBody[] = [
  {
    id: 'merkur',
    nameSk: 'Merkúr',
    distanceAu: 0.39,
    orbitalPeriodDays: 87.97,
    meanLongitudeJ2000Deg: 252.25,
    radiusPx: 4,
    color: '#94a3b8',
    speed: 0.042,
    orbitRadiusPx: 46,
    detailsSk: 'Najbližšia planéta k Slnku s kráterovaným povrchom a extrémnymi teplotnými rozdielmi.',
  },
  {
    id: 'venusa',
    nameSk: 'Venuša',
    distanceAu: 0.72,
    orbitalPeriodDays: 224.7,
    meanLongitudeJ2000Deg: 181.98,
    radiusPx: 6,
    color: '#f59e0b',
    speed: 0.03,
    orbitRadiusPx: 72,
    detailsSk: 'Najjasnejšia planéta na oblohe, hustá atmosféra CO₂ a silný skleníkový efekt.',
  },
  {
    id: 'zem',
    nameSk: 'Zem & Mesiac',
    distanceAu: 1.0,
    orbitalPeriodDays: 365.256,
    meanLongitudeJ2000Deg: 100.46,
    radiusPx: 6.5,
    color: '#38bdf8',
    speed: 0.02,
    orbitRadiusPx: 102,
    detailsSk: 'Naša domovská planéta s kvapalnou vodou a prirodzeným satelitom Mesiacom.',
  },
  {
    id: 'mars',
    nameSk: 'Mars',
    distanceAu: 1.52,
    orbitalPeriodDays: 686.98,
    meanLongitudeJ2000Deg: 355.45,
    radiusPx: 5,
    color: '#ef4444',
    speed: 0.015,
    orbitRadiusPx: 132,
    detailsSk: 'Červená planéta s polárnymi čiapočkami a najvyššou sopkou sústavy Olympus Mons.',
  },
  {
    id: 'jupiter',
    nameSk: 'Jupiter',
    distanceAu: 5.2,
    orbitalPeriodDays: 4332.59,
    meanLongitudeJ2000Deg: 34.4,
    radiusPx: 12,
    color: '#d97706',
    speed: 0.008,
    orbitRadiusPx: 175,
    detailsSk: 'Najväčší plynný obor sústavy s oblačnými pásmi a 4 Galileovými mesiacmi viditeľnými v našom ďalekohľade.',
  },
  {
    id: 'saturn',
    nameSk: 'Saturn',
    distanceAu: 9.58,
    orbitalPeriodDays: 10759.22,
    meanLongitudeJ2000Deg: 49.94,
    radiusPx: 10,
    color: '#fde047',
    speed: 0.005,
    orbitRadiusPx: 215,
    detailsSk: 'Kráľ prstencov zo zamrznutého vodného ľadu a skalných úlomkov a mesiacom Titan.',
  },
  {
    id: 'uran',
    nameSk: 'Urán',
    distanceAu: 19.19,
    orbitalPeriodDays: 30685.4,
    meanLongitudeJ2000Deg: 313.23,
    radiusPx: 8,
    color: '#67e8f9',
    speed: 0.0032,
    orbitRadiusPx: 252,
    detailsSk: 'Ľadový obor rotujúci na boku so sklonom osi 97,8° a jemným systémom prstencov.',
  },
  {
    id: 'neptun',
    nameSk: 'Neptún',
    distanceAu: 30.07,
    orbitalPeriodDays: 60189.0,
    meanLongitudeJ2000Deg: 304.88,
    radiusPx: 8,
    color: '#60a5fa',
    speed: 0.0022,
    orbitRadiusPx: 288,
    detailsSk: 'Najvzdialenejšia planéta slnečnej sústavy so silnými nadzvukovými vetrami a mesiacom Triton.',
  },
];

function computeInitialMeanLongitudeRad(periodDays: number, l0Deg: number): number {
  const daysSinceJ2000 = (Date.now() - Date.UTC(2000, 0, 1, 12, 0, 0)) / 86_400_000;
  const deg = (l0Deg + (360 / periodDays) * daysSinceJ2000) % 360;
  return (deg * Math.PI) / 180;
}

export function OrionSolarSystem3D({ id = 'solar-system-3d' }: { id?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const anglesRef = useRef<number[]>(
    PLANETS_DATA.map((p) => computeInitialMeanLongitudeRad(p.orbitalPeriodDays, p.meanLongitudeJ2000Deg))
  );
  const hitRegionsRef = useRef<{ id: string; x: number; y: number; r: number }[]>([]);

  const [selectedPlanet, setSelectedPlanet] = useState<PlanetBody>(PLANETS_DATA[2]);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);
  const [focusInnerOnly, setFocusInnerOnly] = useState<boolean>(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const scale = focusInnerOnly ? 1.52 : 0.7;

      // Subtle background gradient
      const bgGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, canvas.width * 0.55);
      bgGrad.addColorStop(0, '#0f172a');
      bgGrad.addColorStop(1, '#04060d');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Sun
      const sunGradient = ctx.createRadialGradient(cx, cy, 2, cx, cy, 26);
      sunGradient.addColorStop(0, '#fef08a');
      sunGradient.addColorStop(0.5, '#f59e0b');
      sunGradient.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = sunGradient;
      ctx.beginPath();
      ctx.arc(cx, cy, 26, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fef9c3';
      ctx.beginPath();
      ctx.arc(cx, cy, 11, 0, Math.PI * 2);
      ctx.fill();

      const nextHits: { id: string; x: number; y: number; r: number }[] = [];

      PLANETS_DATA.forEach((planet, idx) => {
        if (focusInnerOnly && idx > 3) return;
        const rOrbit = planet.orbitRadiusPx * scale;

        ctx.strokeStyle =
          selectedPlanet.id === planet.id ? 'rgba(212, 175, 55, 0.55)' : 'rgba(148, 163, 184, 0.22)';
        ctx.lineWidth = selectedPlanet.id === planet.id ? 1.5 : 1;
        ctx.beginPath();
        ctx.arc(cx, cy, rOrbit, 0, Math.PI * 2);
        ctx.stroke();

        if (isPlaying) {
          anglesRef.current[idx] += planet.speed * 0.02 * speedMultiplier;
        }

        const angle = anglesRef.current[idx];
        const px = cx + Math.cos(angle) * rOrbit;
        const py = cy + Math.sin(angle) * rOrbit;

        // Saturn rings
        if (planet.id === 'saturn') {
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(-0.35);
          ctx.strokeStyle = 'rgba(253, 224, 71, 0.7)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(0, 0, planet.radiusPx + 8, planet.radiusPx * 0.45, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        ctx.fillStyle = planet.color;
        ctx.beginPath();
        ctx.arc(px, py, planet.radiusPx, 0, Math.PI * 2);
        ctx.fill();

        // Moon orbiting Earth
        if (planet.id === 'zem') {
          const moonAngle = angle * 12.3;
          ctx.fillStyle = '#e2e8f0';
          ctx.beginPath();
          ctx.arc(px + Math.cos(moonAngle) * 12, py + Math.sin(moonAngle) * 12, 2, 0, Math.PI * 2);
          ctx.fill();
        }

        if (selectedPlanet.id === planet.id) {
          ctx.strokeStyle = '#F5CD58';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(px, py, planet.radiusPx + 5, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.fillStyle = selectedPlanet.id === planet.id ? '#F5CD58' : '#cbd5e1';
        ctx.font = selectedPlanet.id === planet.id ? '600 11px sans-serif' : '10px monospace';
        ctx.fillText(planet.nameSk, px + planet.radiusPx + 6, py + 3);

        nextHits.push({ id: planet.id, x: px, y: py, r: Math.max(16, planet.radiusPx + 10) });
      });

      hitRegionsRef.current = nextHits;

      if (isPlaying) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isPlaying, speedMultiplier, selectedPlanet, focusInnerOnly]);

  const handleCanvasClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const clickX = (event.clientX - rect.left) * scaleX;
    const clickY = (event.clientY - rect.top) * scaleY;

    for (const hit of hitRegionsRef.current) {
      const dist = Math.hypot(clickX - hit.x, clickY - hit.y);
      if (dist <= hit.r) {
        const found = PLANETS_DATA.find((p) => p.id === hit.id);
        if (found) setSelectedPlanet(found);
        break;
      }
    }
  };

  return (
    <section
      id={id}
      className="w-full py-10 bg-surface-container rounded-2xl p-6 lg:p-8 shadow-xl border border-outline-variant/25 flex flex-col gap-space-lg"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
        <div className="flex flex-col gap-space-xs max-w-2xl">
          <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
            Simulácia slnečnej sústavy · Všetkých 8 planét
          </span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">
            Orbita planét okolo Slnka
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Počiatočné polohy vychádzajú z aktuálnych stredných heliocentrických dĺžok (epoch J2000).
            Vzdialenosti a veľkosti sú vizuálne škálované pre prehľadnosť na obrazovke.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFocusInnerOnly((prev) => !prev)}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
              focusInnerOnly
                ? 'bg-primary/15 text-primary border-primary/40'
                : 'bg-surface-container-high text-on-surface-variant border-outline-variant/25'
            }`}
          >
            {focusInnerOnly ? 'Zobraziť všetkých 8 planét' : 'Priblížiť vnútorné (Merkúr–Mars)'}
          </button>

          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="px-4 py-2 rounded-lg bg-primary text-on-primary font-title-sm text-title-sm transition-colors cursor-pointer inline-flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              {isPlaying ? 'pause' : 'play_arrow'}
            </span>
            <span>{isPlaying ? 'Pauza' : 'Spustiť pohyb'}</span>
          </button>

          <select
            aria-label="Rýchlosť simulácie obežných dráh"
            value={speedMultiplier}
            onChange={(e) => setSpeedMultiplier(Number(e.target.value))}
            className="bg-surface-container-high border border-outline-variant/30 rounded-lg px-3 py-2 text-sm text-on-surface focus:outline-none cursor-pointer"
          >
            <option value={0.5}>0.5× Rýchlosť</option>
            <option value={1}>1× Normálna</option>
            <option value={2}>2× Rýchla</option>
            <option value={5}>5× Zrýchlená</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
        {/* Canvas Display */}
        <div className="lg:col-span-8 bg-[#050812] rounded-xl p-4 border border-outline-variant/30 flex flex-col items-center justify-center relative overflow-hidden shadow-2xl min-h-[420px]">
          <canvas
            ref={canvasRef}
            width={700}
            height={440}
            onClick={handleCanvasClick}
            className="w-full h-auto aspect-[700/440] select-none cursor-pointer"
          />
          <span className="text-xs text-on-surface-variant font-mono mt-2">
            Kliknite na planétu priamo na simulácii alebo v paneli vpravo
          </span>
        </div>

        {/* Planet Selector & Detail Card */}
        <div className="lg:col-span-4 flex flex-col gap-space-md">
          <div className="bg-surface-container-low rounded-xl p-5 border border-outline-variant/20 flex flex-col gap-3">
            <span className="font-label-sm text-label-sm text-primary uppercase">Výber planéty (8)</span>
            <div className="grid grid-cols-2 gap-2">
              {PLANETS_DATA.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setSelectedPlanet(p);
                    if (PLANETS_DATA.indexOf(p) > 3 && focusInnerOnly) {
                      setFocusInnerOnly(false);
                    }
                  }}
                  className={`p-2.5 rounded-lg text-left transition-colors cursor-pointer flex items-center gap-2 ${
                    selectedPlanet.id === p.id
                      ? 'bg-primary/20 border border-primary text-on-surface'
                      : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface border border-transparent'
                  }`}
                >
                  <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: p.color }} />
                  <span className="font-title-sm text-title-sm truncate">{p.nameSk}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-surface-container-low rounded-xl p-5 border border-outline-variant/20 flex flex-col gap-2.5 shadow-md">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label-sm text-label-sm text-primary uppercase">Detail telesa</span>
              <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                {selectedPlanet.distanceAu} AU · {Math.round(selectedPlanet.orbitalPeriodDays)} dní
              </span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">{selectedPlanet.nameSk}</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">{selectedPlanet.detailsSk}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
