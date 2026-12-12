import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  COSMIC_ATLAS_OBJECTS,
  COSMIC_SCALE_CATEGORIES,
} from '../../data/academy/cosmicAtlasData';
import {
  AcademyLanguage,
  CosmicAtlasObject,
  CosmicScaleCategory,
  GraphicQualityPreference,
} from '../../types/academy';
import { pickText } from '../../data/academy/i18n';
import {
  attachFenceSyncTick,
  createBandedPlanetTexture,
  createGlowSpriteTexture,
  createRockyPlanetTexture,
  createSaturnRingTexture,
  detectWebglCapabilities,
} from './three/webglUtils';

interface AcademyUniverse3DProps {
  mode: 'atlas' | 'planetarium';
  language: AcademyLanguage;
  qualityMode: GraphicQualityPreference;
  onChangeQuality: (mode: GraphicQualityPreference) => void;
  collectedObjectIds: string[];
  onCollectObject: (obj: CosmicAtlasObject) => void;
  onOpenObservatory?: (objectId?: string) => void;
}

export function AcademyUniverse3D({
  mode,
  language,
  qualityMode,
  onChangeQuality,
  collectedObjectIds,
  onCollectObject,
  onOpenObservatory,
}: AcademyUniverse3DProps) {
  const isEn = language === 'en';
  const hostRef = useRef<HTMLDivElement>(null);

  const [activeScale, setActiveScale] = useState<'all' | CosmicScaleCategory>(
    mode === 'planetarium' ? 'stars-constellations' : 'all'
  );
  const [selectedId, setSelectedId] = useState<string>(
    mode === 'planetarium' ? 'sirius' : 'saturn'
  );
  const [timeSpeed, setTimeSpeed] = useState(1);
  const [paused, setPaused] = useState(false);

  const capabilities = useMemo(() => detectWebglCapabilities(), []);
  const shouldUse2d = !capabilities.supported || qualityMode === 'fallback-2d';

  const visibleObjects = useMemo(() => {
    if (activeScale === 'all') return COSMIC_ATLAS_OBJECTS;
    return COSMIC_ATLAS_OBJECTS.filter((o) => o.scale === activeScale);
  }, [activeScale]);

  const selectedObject = useMemo(
    () =>
      visibleObjects.find((o) => o.id === selectedId) ||
      COSMIC_ATLAS_OBJECTS.find((o) => o.id === selectedId) ||
      visibleObjects[0] ||
      COSMIC_ATLAS_OBJECTS[0],
    [visibleObjects, selectedId]
  );

  const timeSpeedRef = useRef(timeSpeed);
  const pausedRef = useRef(paused);
  const targetFocusRef = useRef<[number, number, number]>(selectedObject.position3d);

  useEffect(() => {
    timeSpeedRef.current = timeSpeed;
  }, [timeSpeed]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    targetFocusRef.current = selectedObject.position3d;
  }, [selectedObject]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container || shouldUse2d) return;

    const isEco = qualityMode === 'eco' || (qualityMode === 'auto' && capabilities.isSoftwareGl);
    const width = container.clientWidth || 880;
    const height = container.clientHeight || 470;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isEco,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(isEco ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x060913);

      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;

      const camera = new THREE.PerspectiveCamera(48, width / height, 0.2, 420);
      camera.position.set(0, 18, 42);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = !isEco;
      controls.dampingFactor = 0.06;
      controls.minDistance = 4;
      controls.maxDistance = 120;

      // Ambient & key illumination
      scene.add(new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.95));
      const keyLight = new THREE.DirectionalLight(0xfffbeb, 2.3);
      keyLight.position.set(22, 24, 18);
      scene.add(keyLight);

      // Deep background starfield + constellation wireframe shell in planetarium mode
      const starTotal = isEco ? 600 : 1400;
      const starGeo = new THREE.BufferGeometry();
      const starPositions = new Float32Array(starTotal * 3);
      for (let i = 0; i < starTotal; i++) {
        const theta = (i * 2.399963) % (Math.PI * 2);
        const u = ((i * 1.618033) % 2) - 1;
        const r = 110 + (i % 60);
        const s = Math.sqrt(Math.max(0, 1 - u * u));
        starPositions[i * 3] = r * s * Math.cos(theta);
        starPositions[i * 3 + 1] = r * u;
        starPositions[i * 3 + 2] = r * s * Math.sin(theta);
      }
      starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
      scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xe2e8f0, size: 0.32 })));

      if (mode === 'planetarium') {
        const domeGrid = new THREE.Mesh(
          new THREE.SphereGeometry(56, 24, 14),
          new THREE.MeshBasicMaterial({
            color: 0x1e293b,
            wireframe: true,
            transparent: true,
            opacity: 0.28,
          })
        );
        scene.add(domeGrid);
      }

      const glowTex = createGlowSpriteTexture('#38bdf8', 'rgba(56,189,248,0.12)');
      const rockyTex = createRockyPlanetTexture('#94a3b8', '#475569');
      const bandedTex = createBandedPlanetTexture('#d97706', '#fde68a', '#92400e');
      const ringTex = createSaturnRingTexture();

      const clickableGroups: THREE.Object3D[] = [];
      const animatedNodes: { group: THREE.Group; kind: CosmicAtlasObject['visualKind'] }[] = [];

      visibleObjects.forEach((obj) => {
        const group = new THREE.Group();
        group.position.set(obj.position3d[0], obj.position3d[1], obj.position3d[2]);
        group.userData = { objectId: obj.id };
        scene.add(group);

        const baseColor = new THREE.Color(obj.colorHex);
        const r = obj.radius3d;

        if (obj.visualKind === 'black-hole') {
          const core = new THREE.Mesh(
            new THREE.SphereGeometry(r * 0.62, 24, 24),
            new THREE.MeshBasicMaterial({ color: 0x020617 })
          );
          core.userData = { objectId: obj.id };
          group.add(core);
          clickableGroups.push(core);

          const disk = new THREE.Mesh(
            new THREE.TorusGeometry(r * 1.15, r * 0.2, 16, 48),
            new THREE.MeshStandardMaterial({
              color: 0xf97316,
              emissive: 0xea580c,
              emissiveIntensity: 1.4,
              roughness: 0.3,
            })
          );
          disk.rotation.x = Math.PI * 0.38;
          disk.userData = { objectId: obj.id };
          group.add(disk);

          const lensRing = new THREE.Mesh(
            new THREE.TorusGeometry(r * 0.85, r * 0.06, 12, 36),
            new THREE.MeshBasicMaterial({ color: 0xfde68a })
          );
          group.add(lensRing);
        } else if (obj.visualKind === 'spiral-galaxy') {
          const core = new THREE.Mesh(
            new THREE.SphereGeometry(r * 0.35, 18, 18),
            new THREE.MeshBasicMaterial({ color: 0xfef3c7 })
          );
          core.userData = { objectId: obj.id };
          group.add(core);
          clickableGroups.push(core);

          const armPts = isEco ? 240 : 480;
          const galGeo = new THREE.BufferGeometry();
          const posArr = new Float32Array(armPts * 3);
          for (let i = 0; i < armPts; i++) {
            const arm = i % 2;
            const t = i / armPts;
            const angle = t * Math.PI * 4.5 + arm * Math.PI;
            const dist = 0.4 + t * r * 1.4;
            const spread = (1 - t * 0.5) * 0.35;
            posArr[i * 3] = Math.cos(angle) * dist + (((i * 13) % 10) / 10 - 0.5) * spread;
            posArr[i * 3 + 1] = (((i * 7) % 10) / 10 - 0.5) * 0.3;
            posArr[i * 3 + 2] = Math.sin(angle) * dist + (((i * 19) % 10) / 10 - 0.5) * spread;
          }
          galGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
          const galPoints = new THREE.Points(
            galGeo,
            new THREE.PointsMaterial({ color: baseColor, size: 0.25, transparent: true, opacity: 0.9 })
          );
          group.add(galPoints);
          group.rotation.x = 0.45;
        } else if (obj.visualKind === 'ringed-giant') {
          const planet = new THREE.Mesh(
            new THREE.SphereGeometry(r, 28, 28),
            new THREE.MeshStandardMaterial({ map: bandedTex, color: baseColor, roughness: 0.55 })
          );
          planet.userData = { objectId: obj.id };
          group.add(planet);
          clickableGroups.push(planet);

          const ringGeo = new THREE.RingGeometry(r * 1.35, r * 2.35, 48);
          const ringMat = new THREE.MeshBasicMaterial({
            map: ringTex,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.88,
          });
          const ring = new THREE.Mesh(ringGeo, ringMat);
          ring.rotation.x = Math.PI * 0.38;
          group.add(ring);
        } else if (obj.visualKind === 'neutron-star') {
          const core = new THREE.Mesh(
            new THREE.SphereGeometry(r * 0.45, 20, 20),
            new THREE.MeshBasicMaterial({ color: 0xecfeff })
          );
          core.userData = { objectId: obj.id };
          group.add(core);
          clickableGroups.push(core);

          const jetMat = new THREE.MeshBasicMaterial({
            color: 0x34d399,
            transparent: true,
            opacity: 0.48,
          });
          const jetTop = new THREE.Mesh(new THREE.ConeGeometry(r * 0.45, r * 2.8, 16, 1, true), jetMat);
          jetTop.position.y = r * 1.4;
          jetTop.rotation.x = Math.PI;
          const jetBot = new THREE.Mesh(new THREE.ConeGeometry(r * 0.45, r * 2.8, 16, 1, true), jetMat);
          jetBot.position.y = -r * 1.4;
          group.add(jetTop, jetBot);
          group.rotation.z = 0.35;
        } else {
          const isEmissive = obj.visualKind === 'star' || obj.visualKind === 'nebula' || obj.visualKind === 'cluster';
          const sphere = new THREE.Mesh(
            new THREE.SphereGeometry(r, 24, 24),
            isEmissive
              ? new THREE.MeshBasicMaterial({ color: baseColor })
              : new THREE.MeshStandardMaterial({
                  map: obj.visualKind === 'gas-giant' ? bandedTex : rockyTex,
                  color: baseColor,
                  roughness: 0.6,
                })
          );
          sphere.userData = { objectId: obj.id };
          group.add(sphere);
          clickableGroups.push(sphere);

          const halo = new THREE.Sprite(
            new THREE.SpriteMaterial({
              map: glowTex,
              color: baseColor,
              transparent: true,
              opacity: isEmissive ? 0.78 : 0.32,
              depthWrite: false,
              blending: THREE.AdditiveBlending,
            })
          );
          halo.scale.set(r * 3.4, r * 3.4, 1);
          group.add(halo);
        }

        animatedNodes.push({ group, kind: obj.visualKind });
      });

      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();
      const onClick = (ev: MouseEvent) => {
        const rect = renderer!.domElement.getBoundingClientRect();
        pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(clickableGroups, false);
        if (hits.length > 0) {
          const hitId = hits[0].object.userData.objectId as string | undefined;
          if (hitId) setSelectedId(hitId);
        }
      };
      renderer.domElement.addEventListener('click', onClick);

      // Keyboard fly navigation (WASD / Arrow keys)
      const pressedKeys = new Set<string>();
      const onKeyDown = (e: KeyboardEvent) => {
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(e.key)) {
          pressedKeys.add(e.key.toLowerCase());
        }
      };
      const onKeyUp = (e: KeyboardEvent) => pressedKeys.delete(e.key.toLowerCase());
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('keyup', onKeyUp);

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || width;
        const h = container.clientHeight || height;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', onResize);

      const desiredTarget = new THREE.Vector3(...targetFocusRef.current);

      const stopLoop = attachFenceSyncTick(renderer, capabilities.isSoftwareGl, isEco ? 24 : 50, (dt) => {
        const [tx, ty, tz] = targetFocusRef.current;
        desiredTarget.set(tx, ty, tz);
        controls.target.lerp(desiredTarget, 0.08);

        const moveSpeed = 14 * dt;
        if (pressedKeys.has('w') || pressedKeys.has('arrowup')) camera.position.z -= moveSpeed;
        if (pressedKeys.has('s') || pressedKeys.has('arrowdown')) camera.position.z += moveSpeed;
        if (pressedKeys.has('a') || pressedKeys.has('arrowleft')) camera.position.x -= moveSpeed;
        if (pressedKeys.has('d') || pressedKeys.has('arrowright')) camera.position.x += moveSpeed;

        if (!pausedRef.current) {
          const mult = timeSpeedRef.current;
          animatedNodes.forEach(({ group, kind }) => {
            const spinRate = kind === 'neutron-star' ? 1.8 : kind === 'black-hole' ? 0.8 : 0.25;
            group.rotation.y += dt * spinRate * mult;
          });
        }

        controls.update();
        renderer!.render(scene, camera);
      });

      return () => {
        stopLoop();
        window.removeEventListener('resize', onResize);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
        renderer?.domElement.removeEventListener('click', onClick);
        controls.dispose();
        glowTex.dispose();
        rockyTex.dispose();
        bandedTex.dispose();
        ringTex.dispose();
        envTex.dispose();
        pmrem.dispose();
        renderer?.dispose();
      };
    } catch {
      renderer?.dispose();
    }
  }, [shouldUse2d, qualityMode, capabilities.isSoftwareGl, visibleObjects, mode]);

  const epistemicBadge = (origin: CosmicAtlasObject['dataOrigin']) => {
    if (origin === 'verified-scientific') {
      return {
        label: isEn ? 'Verified Scientific Data' : 'Overené vedecké dáta',
        cls: 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300',
      };
    }
    if (origin === 'simplified-model') {
      return {
        label: isEn ? 'Simplified Physics Model' : 'Zjednodušený model',
        cls: 'bg-amber-500/15 border-amber-400/40 text-amber-300',
      };
    }
    return {
      label: isEn ? 'Educational Visualization' : 'Umelecké / vzdelávacie zobrazenie',
      cls: 'bg-purple-500/15 border-purple-400/40 text-purple-300',
    };
  };

  const badge = epistemicBadge(selectedObject.dataOrigin);
  const isCollected = collectedObjectIds.includes(selectedObject.id);

  return (
    <div className="space-y-5" data-testid={`academy-${mode}-view`}>
      {/* Header Controls & Scale Filters */}
      <div className="rounded-3xl border border-slate-700/70 bg-[#0D1323] p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-sky-400">
              {mode === 'planetarium'
                ? isEn
                  ? '3D DIGITAL PLANETARIUM & SKY NAVIGATION'
                  : '3D DIGITÁLNE PLANETÁRIUM & ORIENTÁCIA'
                : isEn
                ? 'INTERACTIVE 3D UNIVERSE ATLAS (12 COSMIC SCALES)'
                : 'INTERAKTÍVNY 3D ATLAS VESMÍRU (12 ŠKÁL KOZMU)'}
            </p>
            <h2 className="text-2xl font-extrabold text-white mt-1">
              {mode === 'planetarium'
                ? isEn
                  ? 'Spatial Starry Sky, Constellations & Bright Targets'
                  : 'Priestorová obloha, hviezdy a jasné orientačné ciele'
                : isEn
                ? 'Voyage from Earth & Moon to Galaxies, Black Holes & Exoplanets'
                : 'Cesta od Zeme a Mesiaca až po galaxie, čierne diery a exoplanéty'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 hover:border-sky-400 cursor-pointer"
            >
              {paused ? (isEn ? 'Resume' : 'Spustiť pohyb') : isEn ? 'Pause' : 'Pozastaviť'}
            </button>
            <button
              type="button"
              onClick={() => setTimeSpeed((s) => (s === 1 ? 2.5 : s === 2.5 ? 0.4 : 1))}
              className="px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-bold text-sky-300 hover:border-sky-400 cursor-pointer"
            >
              {isEn ? `Speed ${timeSpeed}×` : `Čas ${timeSpeed}×`}
            </button>
            <button
              type="button"
              onClick={() => onChangeQuality(shouldUse2d ? 'auto' : 'fallback-2d')}
              className="px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-400/40 text-xs font-bold text-amber-200 hover:bg-amber-500/25 cursor-pointer"
            >
              {shouldUse2d ? (isEn ? 'Switch to 3D' : 'Prepnúť do 3D') : isEn ? '2D Interactive Map' : '2D interaktívna mapa'}
            </button>
          </div>
        </div>

        {/* All 12 Scale Filter Pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setActiveScale('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              activeScale === 'all'
                ? 'bg-amber-500 text-slate-950 border-amber-400'
                : 'bg-slate-900/80 border-slate-700/80 text-slate-300 hover:text-white'
            }`}
          >
            {isEn ? `All 12 Scales (${COSMIC_ATLAS_OBJECTS.length})` : `Všetkých 12 škál (${COSMIC_ATLAS_OBJECTS.length})`}
          </button>
          {COSMIC_SCALE_CATEGORIES.map((cat) => {
            const active = activeScale === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveScale(cat.id);
                  const first = COSMIC_ATLAS_OBJECTS.find((o) => o.scale === cat.id);
                  if (first) setSelectedId(first.id);
                }}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-sky-500/25 border-sky-400 text-white'
                    : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-600'
                }`}
              >
                {pickText(cat.label, language)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: 3D/2D Viewport + Scientific Inspection Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-3xl border border-slate-700/70 bg-[#060913] overflow-hidden flex flex-col">
          <div className="relative h-[380px] sm:h-[460px] w-full">
            {!shouldUse2d ? (
              <div ref={hostRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
            ) : (
              <div className="relative w-full h-full bg-[#060913] p-4 overflow-hidden">
                <svg viewBox="-36 -22 72 44" className="w-full h-full">
                  <rect x="-36" y="-22" width="72" height="44" fill="#060913" />
                  <circle cx="0" cy="0" r="10" fill="none" stroke="#1E293B" strokeWidth="0.2" strokeDasharray="0.6 0.6" />
                  <circle cx="0" cy="0" r="22" fill="none" stroke="#1E293B" strokeWidth="0.2" strokeDasharray="0.6 0.6" />
                  {visibleObjects.map((obj) => {
                    const active = obj.id === selectedObject.id;
                    const x = Math.max(-32, Math.min(32, obj.position3d[0]));
                    const y = Math.max(-18, Math.min(18, -obj.position3d[1] * 0.8 + obj.position3d[2] * 0.2));
                    return (
                      <g
                        key={obj.id}
                        className="cursor-pointer"
                        onClick={() => setSelectedId(obj.id)}
                      >
                        <circle
                          cx={x}
                          cy={y}
                          r={active ? 2.4 : 1.5}
                          fill={obj.colorHex}
                          stroke={active ? '#FFFFFF' : 'none'}
                          strokeWidth="0.35"
                        />
                        <text
                          x={x}
                          y={y + 3.2}
                          textAnchor="middle"
                          fill={active ? '#F8FAFC' : '#94A3B8'}
                          fontSize="1.65"
                          fontWeight="bold"
                        >
                          {pickText(obj.name, language)}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            )}
            <div className="pointer-events-none absolute bottom-3 left-3 rounded-xl bg-[#0D1323]/92 border border-slate-700/80 px-3 py-1.5 text-[11px] text-slate-300">
              {shouldUse2d
                ? isEn
                  ? '2D Spatial Map Mode · Click any celestial marker to inspect'
                  : '2D priestorová mapa · Kliknite na ľubovoľný objekt'
                : isEn
                ? 'Drag to orbit · Scroll to zoom · Click object or WASD/Arrows to navigate'
                : 'Ťahaním otáčate · Kolieskom približujete · Klik na objekt alebo šípky/WASD'}
            </div>
          </div>

          {/* Quick Object Strip */}
          <div className="p-3 bg-[#0D1323] border-t border-slate-800 flex flex-wrap gap-1.5">
            {visibleObjects.map((obj) => (
              <button
                key={obj.id}
                type="button"
                onClick={() => setSelectedId(obj.id)}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 cursor-pointer ${
                  obj.id === selectedObject.id
                    ? 'bg-sky-500/20 border-sky-400 text-white'
                    : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-slate-600'
                }`}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: obj.colorHex }} />
                <span>{pickText(obj.name, language)}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Scientific Object Inspector Drawer */}
        <aside className="lg:col-span-5 rounded-3xl border border-slate-700/70 bg-[#0D1323] p-5 sm:p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold ${badge.cls}`}>
                {badge.label}
              </span>
              <span className="text-[11px] text-slate-400">
                {selectedObject.sourceLabel} ({selectedObject.updateYear})
              </span>
            </div>

            <div>
              <h3 className="text-2xl font-extrabold text-white">
                {pickText(selectedObject.name, language)}
              </h3>
              <p className="text-xs font-semibold text-amber-300 mt-0.5">
                {selectedObject.designation}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <p className="text-[11px] text-slate-400">{isEn ? 'Distance' : 'Vzdialenosť'}</p>
                <p className="font-bold text-slate-100 mt-0.5">{pickText(selectedObject.distanceLabel, language)}</p>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <p className="text-[11px] text-slate-400">{isEn ? 'Physical Scale' : 'Veľkosť / Polomer'}</p>
                <p className="font-bold text-slate-100 mt-0.5">{pickText(selectedObject.sizeLabel, language)}</p>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <p className="text-[11px] text-slate-400">{isEn ? 'Mass / Brightness' : 'Hmotnosť / Jasnosť'}</p>
                <p className="font-bold text-slate-100 mt-0.5">{pickText(selectedObject.massOrMagnitude, language)}</p>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3">
                <p className="text-[11px] text-slate-400">{isEn ? 'Classification' : 'Typ / Spektrum'}</p>
                <p className="font-bold text-slate-100 mt-0.5">{pickText(selectedObject.spectralOrType, language)}</p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-slate-200">
              {pickText(selectedObject.summary, language)}
            </p>

            <div className="rounded-2xl bg-sky-950/35 border border-sky-500/30 p-3.5 text-xs text-sky-100 space-y-1">
              <p className="font-bold text-sky-300">
                {isEn ? 'Astrophysics & Visual Context' : 'Fyzikálne vysvetlenie'}
              </p>
              <p>{pickText(selectedObject.physicsExplanation, language)}</p>
            </div>

            <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-3.5 text-xs text-slate-300 space-y-1">
              <p className="font-bold text-amber-300">
                {isEn ? 'Epistemic Note & Model Uncertainty' : 'Poznámka k presnosti a modelu'}
              </p>
              <p>{pickText(selectedObject.uncertaintyNote, language)}</p>
              <a
                href={selectedObject.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sky-300 hover:text-sky-200 underline pt-1"
              >
                <span>{selectedObject.sourceLabel}</span>
                <span className="material-symbols-outlined text-[14px]">open_in_new</span>
              </a>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onCollectObject(selectedObject)}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                isCollected
                  ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-200'
                  : 'bg-amber-500 text-slate-950 hover:bg-amber-400'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">
                {isCollected ? 'check_circle' : 'bookmark_add'}
              </span>
              <span>
                {isCollected
                  ? isEn
                    ? 'Saved in Discovery Collection'
                    : 'Uložené v Zbierke objavov'
                  : isEn
                  ? 'Add to Discovery Collection (+30 XP)'
                  : 'Pridať do Zbierky objavov (+30 XP)'}
              </span>
            </button>

            {onOpenObservatory && (
              <button
                type="button"
                onClick={() => onOpenObservatory(selectedObject.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200 hover:border-sky-400 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">visibility</span>
                <span>{isEn ? 'Virtual Scope' : 'Virtuálny ďalekohľad'}</span>
              </button>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
