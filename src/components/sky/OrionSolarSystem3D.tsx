import { useEffect, useRef, useState } from 'react';

interface PlanetBody {
  id: string;
  nameSk: string;
  distanceAu: number; // visual scale representation
  radiusPx: number;
  color: string;
  speed: number;
  orbitRadiusPx: number;
  detailsSk: string;
}

const PLANETS_DATA: PlanetBody[] = [
  { id: 'merkúr', nameSk: 'Merkúr', distanceAu: 0.39, radiusPx: 4, color: '#94a3b8', speed: 0.04, orbitRadiusPx: 60, detailsSk: 'Najbližšia planéta k Slnku, skalnatý povrch plný kráterov.' },
  { id: 'venuša', nameSk: 'Venuša', distanceAu: 0.72, radiusPx: 6, color: '#f59e0b', speed: 0.03, orbitRadiusPx: 95, detailsSk: 'Najjasnejšia planéta na oblohe, hustá atmosféra a skleníkový efekt.' },
  { id: 'zem', nameSk: 'Zem & Mesiac', distanceAu: 1.0, radiusPx: 7, color: '#38bdf8', speed: 0.02, orbitRadiusPx: 140, detailsSk: 'Naša domovská planéta s kvapalnou vodou a prirodzeným satelitom Mesiacom.' },
  { id: 'mars', nameSk: 'Mars', distanceAu: 1.52, radiusPx: 5, color: '#ef4444', speed: 0.015, orbitRadiusPx: 190, detailsSk: 'Červená planéta s polárnymi čiapočkami a vyhasnutou sopkou Olympus Mons.' },
  { id: 'jupiter', nameSk: 'Jupiter', distanceAu: 5.2, radiusPx: 14, color: '#d97706', speed: 0.008, orbitRadiusPx: 260, detailsSk: 'Najväčší plynný obor s oblačnými pásmi a 4 Galileovými mesiacmi.' },
  { id: 'saturn', nameSk: 'Saturn', distanceAu: 9.58, radiusPx: 12, color: '#fde047', speed: 0.005, orbitRadiusPx: 330, detailsSk: 'Kráľ prstencov zo zamrznutého ľadu a skál.' },
];

export function OrionSolarSystem3D({ id = 'solar-system-3d' }: { id?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selectedPlanet, setSelectedPlanet] = useState<PlanetBody>(PLANETS_DATA[2]); // Zem
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const angles: number[] = PLANETS_DATA.map(() => Math.random() * Math.PI * 2);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // Draw Sun
      const sunGradient = ctx.createRadialGradient(cx, cy, 2, cx, cy, 24);
      sunGradient.addColorStop(0, '#fef08a');
      sunGradient.addColorStop(0.5, '#f59e0b');
      sunGradient.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = sunGradient;
      ctx.beginPath();
      ctx.arc(cx, cy, 28, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(cx, cy, 14, 0, Math.PI * 2);
      ctx.fill();

      PLANETS_DATA.forEach((planet, idx) => {
        // Draw orbit ring
        ctx.strokeStyle = 'rgba(100, 116, 139, 0.25)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, planet.orbitRadiusPx, 0, Math.PI * 2);
        ctx.stroke();

        // Update angle
        if (isPlaying) {
          angles[idx] += planet.speed * 0.02 * speedMultiplier;
        }

        const px = cx + Math.cos(angles[idx]) * planet.orbitRadiusPx;
        const py = cy + Math.sin(angles[idx]) * planet.orbitRadiusPx;

        // Draw planet
        ctx.fillStyle = planet.color;
        ctx.beginPath();
        ctx.arc(px, py, planet.radiusPx, 0, Math.PI * 2);
        ctx.fill();

        // Highlight selected
        if (selectedPlanet.id === planet.id) {
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(px, py, planet.radiusPx + 4, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Draw label
        ctx.fillStyle = '#94a3b8';
        ctx.font = '10px monospace';
        ctx.fillText(planet.nameSk, px + planet.radiusPx + 4, py + 3);
      });

      if (isPlaying) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isPlaying, speedMultiplier, selectedPlanet]);

  return (
    <section id={id} className="w-full py-12 bg-surface-container rounded-2xl p-6 lg:p-8 shadow-xl border border-outline-variant/20 flex flex-col gap-space-lg">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
        <div className="flex flex-col gap-space-xs max-w-2xl">
          <span className="font-label-sm text-label-sm text-primary uppercase">
            3D simulácia slnečnej sústavy · Vizuálny model
          </span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">
            Orbita planét okolo Slnka
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Interaktívna simulácia obežných dráh vnútorných a vonkajších planét.
            Upozornenie: Vzdialenosti a veľkosti telies sú vizuálne komprimované pre prehľadnosť na obrazovke, nezodpovedajú reálnej mierke 1:1.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="px-4 py-2 rounded-lg bg-primary text-on-primary font-title-sm text-title-sm transition-colors cursor-pointer inline-flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-base">{isPlaying ? 'pause' : 'play_arrow'}</span>
            <span>{isPlaying ? 'Pauza' : 'Spustiť pohyb'}</span>
          </button>
          <select
            value={speedMultiplier}
            onChange={(e) => setSpeedMultiplier(Number(e.target.value))}
            className="bg-surface-container-high border border-outline-variant/30 rounded-lg px-3 py-2 text-sm text-on-surface focus:outline-none"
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
        <div className="lg:col-span-8 bg-[#04060d] rounded-xl p-4 border border-outline-variant/30 flex flex-col items-center justify-center relative overflow-hidden shadow-2xl min-h-[420px]">
          <canvas
            ref={canvasRef}
            width={700}
            height={420}
            className="w-full h-auto aspect-[700/420] select-none"
          />
          <span className="text-xs text-on-surface-variant font-mono mt-2">
            Kliknite na planétu v zozname pre detailné informácie
          </span>
        </div>

        {/* Planet Selector & Detail Card */}
        <div className="lg:col-span-4 flex flex-col gap-space-md">
          <div className="bg-surface-container-low rounded-xl p-5 border border-outline-variant/20 flex flex-col gap-3">
            <span className="font-label-sm text-label-sm text-primary uppercase">Výber planéty</span>
            <div className="grid grid-cols-2 gap-2">
              {PLANETS_DATA.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPlanet(p)}
                  className={`p-3 rounded-lg text-left transition-colors cursor-pointer flex items-center gap-2.5 ${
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

          <div className="bg-surface-container-low rounded-xl p-5 border border-outline-variant/20 flex flex-col gap-3 shadow-md">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm text-primary uppercase">Detail telesa</span>
              <span className="font-mono text-xs text-on-surface-variant">Vzdialenosť ~{selectedPlanet.distanceAu} AU</span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-on-surface">{selectedPlanet.nameSk}</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">{selectedPlanet.detailsSk}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
