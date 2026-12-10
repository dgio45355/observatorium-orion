import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { PlanetariumSimId } from '../../utils/orionPlanetariumCore';
import { MainPageId, NavigateOptions } from '../../types/navigation';

export interface OrionPlanetarium3DProps {
  initialSimId?: PlanetariumSimId;
  reducedMotion?: boolean;
  onToggleReducedMotion?: (next: boolean) => void;
  onNavigate?: (page: MainPageId, options?: NavigateOptions) => void;
  compact?: boolean;
}

interface SimulationSpec {
  id: PlanetariumSimId;
  badgeSk: string;
  titleSk: string;
  subtitleSk: string;
  phenomenonTitleSk: string;
  phenomenonBodySk: string;
  paramALabelSk: string;
  paramAMin: number;
  paramAMax: number;
  paramAStep: number;
  paramADefault: number;
  paramAUnit: string;
  paramBLabelSk: string;
  paramBMin: number;
  paramBMax: number;
  paramBStep: number;
  paramBDefault: number;
  paramBUnit: string;
  relatedEncyclopediaId: string;
}

export const PLANETARIUM_SIMULATIONS: SimulationSpec[] = [
  {
    id: 'solar-system',
    badgeSk: 'SIM 01 · KEPLEROVA DYNAMIKA',
    titleSk: 'Slnečná sústava a orbity planét',
    subtitleSk: 'Interaktívny 3D model Slnka, 8 planét, Saturnových prstencov a pásu asteroidov',
    phenomenonTitleSk: 'Čo sa deje v tomto jave: Keplerov 3. zákon',
    phenomenonBodySk:
      'Vnútorné planéty (Merkúr, Venuša, Zem, Mars) obiehajú rýchlejšie pre silnejšie gravitačné pole Slnka. Plynné a ľadové obry v chladnej vonkajšej zóne majú dlhšie obežné doby podľa vzťahu T² = a³.',
    paramALabelSk: 'Sklon roviny ekliptiky',
    paramAMin: 0,
    paramAMax: 35,
    paramAStep: 1,
    paramADefault: 7,
    paramAUnit: '°',
    paramBLabelSk: 'Excentricita dráh',
    paramBMin: 0,
    paramBMax: 0.45,
    paramBStep: 0.05,
    paramBDefault: 0.1,
    paramBUnit: 'e',
    relatedEncyclopediaId: 'slnko',
  },
  {
    id: 'earth-moon-eclipses',
    badgeSk: 'SIM 02 · ZATMENIA & FÁZY',
    titleSk: 'Zem, Mesiac, fázy a zatmenia',
    subtitleSk: 'Sklon mesačnej dráhy, tieňový kužeľ (umbra) a geometria zatmení',
    phenomenonTitleSk: 'Čo sa deje v tomto jave: Prečo nie je zatmenie každý mesiac',
    phenomenonBodySk:
      'Dráha Mesiaca je sklonená približne o 5,14° voči rovine ekliptiky. Zatmenie nastáva iba vtedy, keď sa nov alebo spln nachádza blízko lunárneho uzla a tieň dopadá na Zem alebo Mesiac.',
    paramALabelSk: 'Sklon dráhy Mesiaca',
    paramAMin: 0,
    paramAMax: 15,
    paramAStep: 0.5,
    paramADefault: 5.1,
    paramAUnit: '°',
    paramBLabelSk: 'Vzdialenosť Mesiaca',
    paramBMin: 356,
    paramBMax: 406,
    paramBStep: 5,
    paramBDefault: 384,
    paramBUnit: 'tis. km',
    relatedEncyclopediaId: 'mesiac',
  },
  {
    id: 'stellar-evolution',
    badgeSk: 'SIM 03 · VÝVOJ HVIEZD',
    titleSk: 'Život hviezd, červený obor a supernova',
    subtitleSk: 'Hmotnosť hviezdy, teplota fotosféry a expanzia obálky na konci života',
    phenomenonTitleSk: 'Čo sa deje v tomto jave: Osud určuje počiatočná hmotnosť',
    phenomenonBodySk:
      'Hviezdy ako Slnko (~1 M☉) po vyčerpaní vodíka opuchnú na červeného obra a odhodia planetárnu hmlovinu. Hviezdy nad ~8 M☉ končia kolapsom jadra a výbuchom supernovy.',
    paramALabelSk: 'Hmotnosť hviezdy',
    paramAMin: 0.5,
    paramAMax: 30,
    paramAStep: 0.5,
    paramADefault: 12,
    paramAUnit: 'M☉',
    paramBLabelSk: 'Fáza života hviezdy',
    paramBMin: 0,
    paramBMax: 100,
    paramBStep: 5,
    paramBDefault: 65,
    paramBUnit: '%',
    relatedEncyclopediaId: 'betelgeuse',
  },
  {
    id: 'galaxies-black-holes',
    badgeSk: 'SIM 04 · GALAXIE & ČIERNA DIERA',
    titleSk: 'Špirálové ramená a akréčny disk čiernej diery',
    subtitleSk: 'Horizont udalostí, fotónový prstenec, relativistické jety a hviezdne ramená',
    phenomenonTitleSk: 'Čo sa deje v tomto jave: Akrécia a polárne výtrysky',
    phenomenonBodySk:
      'Plyn špirálujúci k supermasívnej čiernej diere sa trením zohrieva na milióny kelvinov v akréčnom disku. Magnetické polia urýchľujú časť plazmy kolmo na disk v podobe relativistických jetov.',
    paramALabelSk: 'Rýchlosť rotácie jadra',
    paramAMin: 0.2,
    paramAMax: 3,
    paramAStep: 0.2,
    paramADefault: 1.4,
    paramAUnit: '×',
    paramBLabelSk: 'Aktivita polárnych jetov',
    paramBMin: 0,
    paramBMax: 100,
    paramBStep: 10,
    paramBDefault: 80,
    paramBUnit: '%',
    relatedEncyclopediaId: 'sagittarius-a',
  },
  {
    id: 'exoplanets',
    badgeSk: 'SIM 05 · TRANZITNÁ METÓDA',
    titleSk: 'Exoplanéty a svetelná krivka tranzitu',
    subtitleSk: 'Pokles jasnosti hviezdy pri prechode planéty popred hviezdny disk',
    phenomenonTitleSk: 'Čo sa deje v tomto jave: Ako lovíme svety pri iných hviezdach',
    phenomenonBodySk:
      'Keď exoplanéta prejde medzi materskou hviezdou a teleskopom (ako Kepler alebo TESS), celkový jas hviezdy nepatrne klesne úmerne pomeru plôch (Rp / R*)².',
    paramALabelSk: 'Polomer exoplanéty',
    paramAMin: 1,
    paramAMax: 15,
    paramAStep: 0.5,
    paramADefault: 6,
    paramAUnit: 'R⊕',
    paramBLabelSk: 'Vzdialenosť orbity',
    paramBMin: 4,
    paramBMax: 12,
    paramBStep: 0.5,
    paramBDefault: 7.5,
    paramBUnit: 'R*',
    relatedEncyclopediaId: 'proxima-b',
  },
  {
    id: 'gravity-relativity',
    badgeSk: 'SIM 06 · RELATIVITA & ROZPÍNANIE',
    titleSk: 'Zakrivenie časopriestoru a rozpínanie vesmíru',
    subtitleSk: 'Gravitačná jama podľa všeobecnej teórie relativity a geodetické dráhy',
    phenomenonTitleSk: 'Čo sa deje v tomto jave: Hmota zakrivuje časopriestor',
    phenomenonBodySk:
      'Podľa Einsteina nie je gravitácia neviditeľná šnúra, ale geometrické zakrivenie 4D časopriestoru. Hmotné telesá vytvárajú hlbšiu gravitačnú jamu, po ktorej sa telesá pohybujú po geodetikách.',
    paramALabelSk: 'Centrálna hmotnosť (zakrivenie)',
    paramAMin: 1,
    paramAMax: 10,
    paramAStep: 0.5,
    paramADefault: 5.5,
    paramAUnit: 'M',
    paramBLabelSk: 'Hubblovo rozpínanie',
    paramBMin: 0,
    paramBMax: 100,
    paramBStep: 10,
    paramBDefault: 40,
    paramBUnit: 'km/s/Mpc',
    relatedEncyclopediaId: 'velky-tresk',
  },
];

interface PlanetNode {
  nameSk: string;
  orbitR: number;
  size: number;
  speed: number;
  color: number;
  hasRing?: boolean;
}

const SOLAR_PLANETS: PlanetNode[] = [
  { nameSk: 'Merkúr', orbitR: 3.3, size: 0.3, speed: 4.1, color: 0x94a3b8 },
  { nameSk: 'Venuša', orbitR: 4.7, size: 0.45, speed: 1.6, color: 0xfbbf24 },
  { nameSk: 'Zem', orbitR: 6.4, size: 0.5, speed: 1.0, color: 0x38bdf8 },
  { nameSk: 'Mars', orbitR: 8.2, size: 0.38, speed: 0.53, color: 0xef4444 },
  { nameSk: 'Jupiter', orbitR: 11.4, size: 1.15, speed: 0.084, color: 0xfdba74 },
  { nameSk: 'Saturn', orbitR: 14.8, size: 0.96, speed: 0.034, color: 0xfde68a, hasRing: true },
  { nameSk: 'Urán', orbitR: 18.0, size: 0.68, speed: 0.012, color: 0x67e8f9 },
  { nameSk: 'Neptún', orbitR: 21.0, size: 0.66, speed: 0.006, color: 0x3b82f6 },
];

export function OrionPlanetarium3D({
  initialSimId = 'solar-system',
  reducedMotion = false,
  onToggleReducedMotion,
  onNavigate,
  compact = false,
}: OrionPlanetarium3DProps) {
  const activeSimSpec =
    PLANETARIUM_SIMULATIONS.find((s) => s.id === initialSimId) || PLANETARIUM_SIMULATIONS[0];

  const [simId, setSimId] = useState<PlanetariumSimId>(initialSimId);
  const spec = PLANETARIUM_SIMULATIONS.find((s) => s.id === simId) || activeSimSpec;

  const [speedMult, setSpeedMult] = useState(1.2);
  const [paused, setPaused] = useState(false);
  const [paramA, setParamA] = useState<number>(spec.paramADefault);
  const [paramB, setParamB] = useState<number>(spec.paramBDefault);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [showPhenomenon, setShowPhenomenon] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [webglError, setWebglError] = useState(false);
  const [stepSignal, setStepSignal] = useState(0);
  const [resetCamSignal, setResetCamSignal] = useState(0);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const liveReadoutRef = useRef<HTMLSpanElement>(null);

  const updateLiveReadout = (text: string) => {
    if (liveReadoutRef.current && liveReadoutRef.current.textContent !== text) {
      liveReadoutRef.current.textContent = text;
    }
  };

  const speedRef = useRef(speedMult);
  const pausedRef = useRef(paused);
  const reducedMotionRef = useRef(reducedMotion);
  const paramARef = useRef(paramA);
  const paramBRef = useRef(paramB);
  const needsRenderRef = useRef(true);

  useEffect(() => {
    setSimId(initialSimId);
  }, [initialSimId]);

  useEffect(() => {
    const nextSpec = PLANETARIUM_SIMULATIONS.find((s) => s.id === simId) || PLANETARIUM_SIMULATIONS[0];
    setParamA(nextSpec.paramADefault);
    setParamB(nextSpec.paramBDefault);
    needsRenderRef.current = true;
  }, [simId]);

  useEffect(() => {
    speedRef.current = speedMult;
    needsRenderRef.current = true;
  }, [speedMult]);

  useEffect(() => {
    pausedRef.current = paused;
    needsRenderRef.current = true;
  }, [paused]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
    needsRenderRef.current = true;
  }, [reducedMotion]);

  useEffect(() => {
    paramARef.current = paramA;
    needsRenderRef.current = true;
  }, [paramA]);

  useEffect(() => {
    paramBRef.current = paramB;
    needsRenderRef.current = true;
  }, [paramB]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const handleToggleFullscreen = async () => {
    const el = wrapperRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement && el.requestFullscreen) {
        await el.requestFullscreen();
      } else if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
      } else {
        setIsFullscreen((v) => !v);
      }
    } catch {
      setIsFullscreen((v) => !v);
    }
  };

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let disposed = false;

    const cleanupDisposables: (() => void)[] = [];

    try {
      const probe = document.createElement('canvas');
      const glProbe = probe.getContext('webgl2') || probe.getContext('webgl');
      if (!glProbe) {
        setWebglError(true);
        return;
      }

      const dbg = glProbe.getExtension('WEBGL_debug_renderer_info');
      const rendererName = dbg ? glProbe.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : '';
      const isSoftwareGl =
        typeof rendererName === 'string' &&
        /SwiftShader|llvmpipe|Software Rasterizer|Apple Paravirtual/i.test(rendererName);

      const width = host.clientWidth || 840;
      const height = host.clientHeight || 460;

      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      host.innerHTML = '';
      host.appendChild(renderer.domElement);

      const onContextLost = (e: Event) => {
        e.preventDefault();
        setWebglError(true);
      };
      const onContextRestored = () => {
        setWebglError(false);
        needsRenderRef.current = true;
      };
      renderer.domElement.addEventListener('webglcontextlost', onContextLost);
      renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x060913);

      const pmrem = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      const envTex = pmrem.fromScene(roomEnv, 0.04).texture;
      scene.environment = envTex;
      cleanupDisposables.push(() => {
        envTex.dispose();
        pmrem.dispose();
        roomEnv.dispose();
      });

      const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 400);
      const setDefaultCamera = () => {
        if (simId === 'solar-system') camera.position.set(0, 15, 28);
        else if (simId === 'earth-moon-eclipses') camera.position.set(0, 6.5, 16);
        else if (simId === 'stellar-evolution') camera.position.set(0, 3.5, 13);
        else if (simId === 'galaxies-black-holes') camera.position.set(0, 9.5, 17);
        else if (simId === 'exoplanets') camera.position.set(0, 4.2, 14.5);
        else camera.position.set(0, 10, 17);
      };
      setDefaultCamera();

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = !isSoftwareGl;
      controls.dampingFactor = 0.06;
      controls.minDistance = 4;
      controls.maxDistance = 80;
      controls.addEventListener('change', () => {
        needsRenderRef.current = true;
      });
      cleanupDisposables.push(() => controls.dispose());

      // Shared deep space starfield
      const starGeo = new THREE.BufferGeometry();
      const starCount = isSoftwareGl ? 550 : 1100;
      const starPos = new Float32Array(starCount * 3);
      for (let i = 0; i < starCount; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const r = 70 + Math.random() * 55;
        starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        starPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        starPos[i * 3 + 2] = r * Math.cos(phi);
      }
      starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
      const starMat = new THREE.PointsMaterial({ color: 0xe2e8f0, size: 0.24, sizeAttenuation: true });
      scene.add(new THREE.Points(starGeo, starMat));
      cleanupDisposables.push(() => {
        starGeo.dispose();
        starMat.dispose();
      });

      const ambLight = new THREE.AmbientLight(0x94a3b8, 0.5);
      scene.add(ambLight);

      let updateFrame: (dt: number, totalT: number) => void = () => {};

      if (simId === 'solar-system') {
        const eclipticGroup = new THREE.Group();
        scene.add(eclipticGroup);

        const sunGeo = new THREE.SphereGeometry(1.75, 28, 28);
        const sunMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
        eclipticGroup.add(new THREE.Mesh(sunGeo, sunMat));
        const sunLight = new THREE.PointLight(0xfff1c9, 4.5, 160, 0.2);
        eclipticGroup.add(sunLight);

        const baseSphere = new THREE.SphereGeometry(1, 22, 22);
        const ringGeo = new THREE.RingGeometry(1.3, 2.05, 32);
        const handles: { node: PlanetNode; mesh: THREE.Mesh; angle: number }[] = [];

        SOLAR_PLANETS.forEach((p, idx) => {
          const pts: THREE.Vector3[] = [];
          for (let i = 0; i < 64; i++) {
            const a = (i / 64) * Math.PI * 2;
            pts.push(new THREE.Vector3(Math.cos(a) * p.orbitR, 0, Math.sin(a) * p.orbitR));
          }
          const orbGeo = new THREE.BufferGeometry().setFromPoints(pts);
          const orbMat = new THREE.LineBasicMaterial({ color: 0x334155, transparent: true, opacity: 0.7 });
          const orbLoop = new THREE.LineLoop(orbGeo, orbMat);
          eclipticGroup.add(orbLoop);

          const pMat = new THREE.MeshStandardMaterial({ color: p.color, roughness: 0.55, metalness: 0.1 });
          const mesh = new THREE.Mesh(baseSphere, pMat);
          mesh.scale.setScalar(p.size);
          if (p.hasRing) {
            const rMat = new THREE.MeshStandardMaterial({
              color: 0xfde68a,
              side: THREE.DoubleSide,
              transparent: true,
              opacity: 0.8,
            });
            const ring = new THREE.Mesh(ringGeo, rMat);
            ring.rotation.x = Math.PI / 2.4;
            mesh.add(ring);
            cleanupDisposables.push(() => rMat.dispose());
          }
          eclipticGroup.add(mesh);
          handles.push({ node: p, mesh, angle: idx * 0.9 });
          cleanupDisposables.push(() => {
            orbGeo.dispose();
            orbMat.dispose();
            pMat.dispose();
          });
        });
        cleanupDisposables.push(() => {
          sunGeo.dispose();
          sunMat.dispose();
          baseSphere.dispose();
          ringGeo.dispose();
        });

        updateFrame = (dt) => {
          eclipticGroup.rotation.x = THREE.MathUtils.degToRad(paramARef.current);
          const ecc = paramBRef.current;
          for (const h of handles) {
            h.angle += dt * h.node.speed * speedRef.current * 0.5;
            const bScale = Math.sqrt(Math.max(0.2, 1 - ecc * ecc));
            h.mesh.position.set(
              Math.cos(h.angle) * h.node.orbitR + ecc * h.node.orbitR * 0.5,
              0,
              Math.sin(h.angle) * h.node.orbitR * bScale
            );
            h.mesh.rotation.y += dt * 0.6;
          }
          updateLiveReadout(`Sklon ekliptiky ${paramARef.current}° · Excentricita e=${ecc.toFixed(2)}`);
        };
      } else if (simId === 'earth-moon-eclipses') {
        const sunLight = new THREE.DirectionalLight(0xfffbeb, 3.4);
        sunLight.position.set(-18, 2, 0);
        scene.add(sunLight);

        const sunBeaconGeo = new THREE.SphereGeometry(0.9, 20, 20);
        const sunBeaconMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
        const sunBeacon = new THREE.Mesh(sunBeaconGeo, sunBeaconMat);
        sunBeacon.position.set(-14, 0, 0);
        scene.add(sunBeacon);

        const earthGeo = new THREE.SphereGeometry(1.7, 32, 32);
        const earthMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.45 });
        const earthMesh = new THREE.Mesh(earthGeo, earthMat);
        earthMesh.rotation.z = THREE.MathUtils.degToRad(23.4);
        scene.add(earthMesh);

        // Umbra cone behind Earth
        const umbraGeo = new THREE.ConeGeometry(1.68, 9.5, 28, 1, true);
        const umbraMat = new THREE.MeshBasicMaterial({
          color: 0x0f172a,
          transparent: true,
          opacity: 0.48,
          side: THREE.DoubleSide,
        });
        const umbraMesh = new THREE.Mesh(umbraGeo, umbraMat);
        umbraMesh.rotation.z = Math.PI / 2;
        umbraMesh.position.set(4.75, 0, 0);
        scene.add(umbraMesh);

        const orbitGroup = new THREE.Group();
        scene.add(orbitGroup);

        const moonOrbitPts: THREE.Vector3[] = [];
        for (let i = 0; i < 64; i++) {
          const a = (i / 64) * Math.PI * 2;
          moonOrbitPts.push(new THREE.Vector3(Math.cos(a) * 5.8, 0, Math.sin(a) * 5.8));
        }
        const mOrbGeo = new THREE.BufferGeometry().setFromPoints(moonOrbitPts);
        const mOrbMat = new THREE.LineBasicMaterial({ color: 0x64748b });
        orbitGroup.add(new THREE.LineLoop(mOrbGeo, mOrbMat));

        const moonGeo = new THREE.SphereGeometry(0.48, 24, 24);
        const moonMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.85 });
        const moonMesh = new THREE.Mesh(moonGeo, moonMat);
        orbitGroup.add(moonMesh);

        cleanupDisposables.push(() => {
          sunBeaconGeo.dispose();
          sunBeaconMat.dispose();
          earthGeo.dispose();
          earthMat.dispose();
          umbraGeo.dispose();
          umbraMat.dispose();
          mOrbGeo.dispose();
          mOrbMat.dispose();
          moonGeo.dispose();
          moonMat.dispose();
        });

        let moonAng = 0.6;
        updateFrame = (dt) => {
          const tiltRad = THREE.MathUtils.degToRad(paramARef.current);
          orbitGroup.rotation.z = tiltRad;
          const distScale = paramBRef.current / 384;
          const r = 5.8 * distScale;
          moonAng += dt * 0.9 * speedRef.current;
          moonMesh.position.set(Math.cos(moonAng) * r, 0, Math.sin(moonAng) * r);
          earthMesh.rotation.y += dt * 0.45;
          const phaseDeg = Math.round((((moonAng % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) * (180 / Math.PI));
          const eclipseHint =
            Math.abs(paramARef.current) <= 5.5 && (phaseDeg < 18 || phaseDeg > 342 || Math.abs(phaseDeg - 180) < 18)
              ? 'Možná línia zatmenia!'
              : 'Bežná lunárna fáza';
          updateLiveReadout(`Uhol fázy ${phaseDeg}° · Vzdialenosť ${paramBRef.current} tis. km · ${eclipseHint}`);
        };
      } else if (simId === 'stellar-evolution') {
        const starGeo = new THREE.SphereGeometry(1, 32, 32);
        const starMat = new THREE.MeshStandardMaterial({
          color: 0xfef08a,
          emissive: 0xf59e0b,
          emissiveIntensity: 0.75,
          roughness: 0.35,
        });
        const starMesh = new THREE.Mesh(starGeo, starMat);
        scene.add(starMesh);

        const shellGeo = new THREE.SphereGeometry(1, 24, 24);
        const shellMat = new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          wireframe: true,
          transparent: true,
          opacity: 0.25,
        });
        const shellMesh = new THREE.Mesh(shellGeo, shellMat);
        scene.add(shellMesh);

        const glowLight = new THREE.PointLight(0xfbbf24, 4, 80);
        scene.add(glowLight);

        cleanupDisposables.push(() => {
          starGeo.dispose();
          starMat.dispose();
          shellGeo.dispose();
          shellMat.dispose();
        });

        updateFrame = (dt, totalT) => {
          const mass = paramARef.current;
          const phase = paramBRef.current;
          const isMassive = mass >= 8;
          let radius = 1.6;
          let starColor = 0xfef08a;
          let shellScale = 1.2;
          let stageSk = 'Hlavná postupnosť (fúzia H -> He)';

          if (phase < 25) {
            radius = 1.0 + (mass / 30) * 0.9;
            starColor = mass > 8 ? 0x60a5fa : 0xfde047;
            shellScale = radius + 0.5;
            stageSk = 'Mladá hviezda hlavnej postupnosti';
          } else if (phase < 70) {
            radius = 2.0 + ((phase - 25) / 45) * 2.2;
            starColor = isMassive ? 0xef4444 : 0xf97316;
            shellScale = radius * 1.15;
            stageSk = isMassive ? 'Červený nadobor' : 'Červený obor';
          } else {
            radius = isMassive ? 0.55 : 0.45;
            starColor = 0xe0f2fe;
            shellScale = 2.6 + ((phase - 70) / 30) * 3.8 + Math.sin(totalT * 2) * 0.08;
            stageSk = isMassive
              ? mass >= 20
                ? 'Supernova & kolaps na čiernu dieru'
                : 'Supernova & neutrónová hviezda'
              : 'Planetárna hmlovina & biely trpaslík';
          }

          starMesh.scale.setScalar(radius);
          starMat.color.setHex(starColor);
          starMat.emissive.setHex(starColor);
          shellMesh.scale.setScalar(shellScale);
          shellMat.opacity = phase >= 70 ? 0.45 : 0.16;
          starMesh.rotation.y += dt * 0.5 * speedRef.current;
          shellMesh.rotation.y -= dt * 0.25 * speedRef.current;
          updateLiveReadout(`${mass} M☉ · Štádium: ${stageSk}`);
        };
      } else if (simId === 'galaxies-black-holes') {
        const bhGeo = new THREE.SphereGeometry(1.25, 28, 28);
        const bhMat = new THREE.MeshBasicMaterial({ color: 0x020409 });
        const bhMesh = new THREE.Mesh(bhGeo, bhMat);
        scene.add(bhMesh);

        // Photon ring
        const photonGeo = new THREE.RingGeometry(1.32, 1.55, 48);
        const photonMat = new THREE.MeshBasicMaterial({
          color: 0xfde68a,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.9,
        });
        const photonRing = new THREE.Mesh(photonGeo, photonMat);
        scene.add(photonRing);

        // Spiral particle accretion disk
        const diskCount = isSoftwareGl ? 650 : 1500;
        const diskGeo = new THREE.BufferGeometry();
        const diskPos = new Float32Array(diskCount * 3);
        const diskCols = new Float32Array(diskCount * 3);
        for (let i = 0; i < diskCount; i++) {
          const arm = i % 2;
          const r = 1.9 + Math.pow(Math.random(), 0.9) * 8.0;
          const angle = r * 0.72 + arm * Math.PI + (Math.random() - 0.5) * 0.6;
          diskPos[i * 3] = Math.cos(angle) * r;
          diskPos[i * 3 + 1] = (Math.random() - 0.5) * (0.45 / (r * 0.35 + 0.5));
          diskPos[i * 3 + 2] = Math.sin(angle) * r;

          const t = Math.min(1, (r - 1.9) / 7.5);
          diskCols[i * 3] = 0.96 - t * 0.6;
          diskCols[i * 3 + 1] = 0.62 + t * 0.12;
          diskCols[i * 3 + 2] = 0.1 + t * 0.85;
        }
        diskGeo.setAttribute('position', new THREE.BufferAttribute(diskPos, 3));
        diskGeo.setAttribute('color', new THREE.BufferAttribute(diskCols, 3));
        const diskMat = new THREE.PointsMaterial({ size: 0.16, vertexColors: true });
        const diskPoints = new THREE.Points(diskGeo, diskMat);
        scene.add(diskPoints);

        // Relativistic polar jets
        const jetGeo = new THREE.ConeGeometry(0.55, 8.5, 20, 1, true);
        const jetMat = new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.4,
          side: THREE.DoubleSide,
        });
        const jetNorth = new THREE.Mesh(jetGeo, jetMat);
        jetNorth.position.y = 4.6;
        jetNorth.rotation.x = Math.PI;
        const jetSouth = new THREE.Mesh(jetGeo, jetMat);
        jetSouth.position.y = -4.6;
        scene.add(jetNorth, jetSouth);

        cleanupDisposables.push(() => {
          bhGeo.dispose();
          bhMat.dispose();
          photonGeo.dispose();
          photonMat.dispose();
          diskGeo.dispose();
          diskMat.dispose();
          jetGeo.dispose();
          jetMat.dispose();
        });

        updateFrame = (dt) => {
          const rotSpeed = paramARef.current * speedRef.current;
          diskPoints.rotation.y += dt * 0.55 * rotSpeed;
          photonRing.lookAt(camera.position);
          const jetScale = paramBRef.current / 100;
          jetNorth.visible = jetScale > 0.05;
          jetSouth.visible = jetScale > 0.05;
          jetMat.opacity = 0.12 + jetScale * 0.45;
          jetNorth.scale.set(0.6 + jetScale * 0.5, 0.4 + jetScale * 0.8, 0.6 + jetScale * 0.5);
          jetSouth.scale.set(0.6 + jetScale * 0.5, 0.4 + jetScale * 0.8, 0.6 + jetScale * 0.5);
          updateLiveReadout(`Rotácia disku ${paramARef.current.toFixed(1)}× · Polárne jety ${paramBRef.current} %`);
        };
      } else if (simId === 'exoplanets') {
        const starGeo = new THREE.SphereGeometry(2.1, 32, 32);
        const starMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
        const starMesh = new THREE.Mesh(starGeo, starMat);
        scene.add(starMesh);

        const starLight = new THREE.PointLight(0xfde68a, 4.5, 90);
        scene.add(starLight);

        const exoGeo = new THREE.SphereGeometry(1, 24, 24);
        const exoMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.5 });
        const exoMesh = new THREE.Mesh(exoGeo, exoMat);
        scene.add(exoMesh);

        cleanupDisposables.push(() => {
          starGeo.dispose();
          starMat.dispose();
          exoGeo.dispose();
          exoMat.dispose();
        });

        let exoAngle = 0.25;
        updateFrame = (dt) => {
          const planetRRe = paramARef.current;
          const orbR = paramBRef.current;
          exoMesh.scale.setScalar(0.16 + (planetRRe / 15) * 0.62);
          exoAngle += dt * 0.9 * speedRef.current;
          const x = Math.cos(exoAngle) * orbR;
          const z = Math.sin(exoAngle) * orbR;
          exoMesh.position.set(x, 0, z);
          const inTransit = z > 0 && Math.abs(x) < 2.1;
          const transitDepthPct = Math.pow(planetRRe / 109, 2) * 100;
          updateLiveReadout(
            `Polomer ${planetRRe} R⊕ · Hĺbka tranzitu ΔF = ${transitDepthPct.toFixed(3)} % · ${
              inTransit ? 'PREBIEHA TRANZIT' : 'Mimo zákrytu'
            }`
          );
        };
      } else {
        // gravity-relativity
        const gridGeo = new THREE.PlaneGeometry(24, 24, 34, 34);
        gridGeo.rotateX(-Math.PI / 2);
        const origPos = (gridGeo.attributes.position as THREE.BufferAttribute).array.slice() as Float32Array;
        const gridMat = new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          wireframe: true,
          transparent: true,
          opacity: 0.45,
        });
        const gridMesh = new THREE.Mesh(gridGeo, gridMat);
        scene.add(gridMesh);

        const massGeo = new THREE.SphereGeometry(1.1, 28, 28);
        const massMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.2 });
        const massMesh = new THREE.Mesh(massGeo, massMat);
        scene.add(massMesh);

        const probeGeo = new THREE.SphereGeometry(0.32, 16, 16);
        const probeMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0x38bdf8, emissiveIntensity: 0.4 });
        const probeMesh = new THREE.Mesh(probeGeo, probeMat);
        scene.add(probeMesh);

        // Expansion clusters
        const clusterMeshes: { mesh: THREE.Mesh; dir: THREE.Vector3; baseDist: number }[] = [];
        const clGeo = new THREE.OctahedronGeometry(0.28, 0);
        const clMat = new THREE.MeshBasicMaterial({ color: 0xc084fc });
        for (let i = 0; i < 8; i++) {
          const ang = (i / 8) * Math.PI * 2;
          const m = new THREE.Mesh(clGeo, clMat);
          scene.add(m);
          clusterMeshes.push({ mesh: m, dir: new THREE.Vector3(Math.cos(ang), 0.25, Math.sin(ang)).normalize(), baseDist: 9.2 });
        }

        cleanupDisposables.push(() => {
          gridGeo.dispose();
          gridMat.dispose();
          massGeo.dispose();
          massMat.dispose();
          probeGeo.dispose();
          probeMat.dispose();
          clGeo.dispose();
          clMat.dispose();
        });

        let pAng = 0;
        updateFrame = (dt) => {
          const gravityWell = paramARef.current;
          const posAttr = gridGeo.attributes.position as THREE.BufferAttribute;
          for (let i = 0; i < posAttr.count; i++) {
            const ox = origPos[i * 3];
            const oz = origPos[i * 3 + 2];
            const d = Math.sqrt(ox * ox + oz * oz);
            const dip = -gravityWell * 0.72 / (Math.sqrt(d * d + 1.4));
            posAttr.setY(i, dip);
          }
          posAttr.needsUpdate = true;

          massMesh.position.y = -gravityWell * 0.14;
          massMesh.scale.setScalar(0.85 + gravityWell * 0.08);

          pAng += dt * (0.65 + gravityWell * 0.12) * speedRef.current;
          const r = 5.4;
          const yDip = (-gravityWell * 0.72) / Math.sqrt(r * r + 1.4) + 0.35;
          probeMesh.position.set(Math.cos(pAng) * r, yDip, Math.sin(pAng) * r);

          const hFactor = paramBRef.current / 100;
          clusterMeshes.forEach((cm) => {
            const dist = cm.baseDist * (1 + hFactor * 0.45);
            cm.mesh.position.copy(cm.dir).multiplyScalar(dist);
          });

          updateLiveReadout(`Zakrivenie ${gravityWell.toFixed(1)} M · Kozmické rozpínanie +${Math.round(hFactor * 45)} %`);
        };
      }

      const onResize = () => {
        if (!host || !renderer) return;
        const w = host.clientWidth || 840;
        const h = host.clientHeight || 460;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        needsRenderRef.current = true;
      };
      window.addEventListener('resize', onResize);

      const glCtx = renderer.getContext();
      const afterDraw = () => {
        if (!isSoftwareGl) return Promise.resolve();
        return new Promise<void>((resolve) => {
          const wgl2 = glCtx as WebGL2RenderingContext;
          const sync = typeof wgl2.fenceSync === 'function' ? wgl2.fenceSync(wgl2.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
          if (!sync) {
            setTimeout(resolve, 65);
            return;
          }
          const check = () => {
            const st = wgl2.clientWaitSync(sync, 0, 0);
            if (st === wgl2.CONDITION_SATISFIED || st === wgl2.ALREADY_SIGNALED) {
              wgl2.deleteSync(sync);
              setTimeout(resolve, 85);
            } else {
              setTimeout(check, 20);
            }
          };
          check();
        });
      };

      // Initial render guarantees instant visual even under paused / reduced motion
      updateFrame(0.016, 0);
      controls.update();
      renderer.render(scene, camera);

      let lastTime = performance.now();
      let totalTime = 0;
      let idleTimer: ReturnType<typeof setTimeout> | null = null;
      let rafId = 0;

      const tick = async () => {
        if (disposed || !renderer) return;
        const now = performance.now();
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        const animateContinuous = !pausedRef.current && !reducedMotionRef.current;
        if (animateContinuous || needsRenderRef.current) {
          if (animateContinuous) {
            totalTime += dt;
            updateFrame(dt, totalTime);
          } else if (needsRenderRef.current) {
            updateFrame(0, totalTime);
          }
          controls.update();
          renderer.render(scene, camera);
          needsRenderRef.current = false;
          await afterDraw();
        }

        if (!disposed) {
          if (animateContinuous) {
            rafId = requestAnimationFrame(() => {
              void tick();
            });
          } else {
            idleTimer = setTimeout(() => {
              void tick();
            }, 120);
          }
        }
      };

      void tick();

      return () => {
        disposed = true;
        if (rafId) cancelAnimationFrame(rafId);
        if (idleTimer) clearTimeout(idleTimer);
        window.removeEventListener('resize', onResize);
        renderer?.domElement.removeEventListener('webglcontextlost', onContextLost);
        renderer?.domElement.removeEventListener('webglcontextrestored', onContextRestored);
        cleanupDisposables.forEach((fn) => fn());
        renderer?.dispose();
      };
    } catch {
      setWebglError(true);
      renderer?.dispose();
    }
  }, [simId, resetCamSignal, stepSignal]);

  return (
    <div
      ref={wrapperRef}
      data-testid="orion-planetarium-3d"
      data-sim-id={simId}
      className={`rounded-2xl border border-outline-variant/30 bg-[#060913] text-on-surface flex flex-col gap-4 ${
        isFullscreen ? 'p-4 sm:p-6 min-h-screen overflow-y-auto' : 'p-4 sm:p-5'
      }`}
    >
      {/* Top 6-Simulation Switcher */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-mono tracking-wider text-electric uppercase">{spec.badgeSk}</span>
            <h3 className="font-headline-sm text-lg sm:text-xl text-on-surface font-semibold">
              {spec.titleSk}
            </h3>
            <p className="text-xs text-on-surface-variant">{spec.subtitleSk}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onToggleReducedMotion && (
              <button
                type="button"
                onClick={() => onToggleReducedMotion(!reducedMotion)}
                aria-pressed={reducedMotion}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono border cursor-pointer transition-colors ${
                  reducedMotion
                    ? 'bg-primary text-on-primary border-primary font-semibold'
                    : 'bg-[#0D1323] text-on-surface-variant border-outline-variant/30 hover:text-on-surface'
                }`}
              >
                {reducedMotion ? 'Animácie obmedzené' : 'Obmedziť animácie'}
              </button>
            )}
            <button
              type="button"
              onClick={() => setResetCamSignal((n) => n + 1)}
              className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[#0D1323] border border-outline-variant/30 text-on-surface hover:border-electric/60 cursor-pointer"
            >
              Reset kamery
            </button>
            <button
              type="button"
              onClick={() => void handleToggleFullscreen()}
              className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[#0D1323] border border-outline-variant/30 text-on-surface hover:border-primary/60 cursor-pointer flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                {isFullscreen ? 'fullscreen_exit' : 'fullscreen'}
              </span>
              {isFullscreen ? 'Ukončiť celú obrazovku' : 'Celá obrazovka'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2" role="tablist" aria-label="6 vedeckých 3D simulácií">
          {PLANETARIUM_SIMULATIONS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={simId === item.id}
              onClick={() => setSimId(item.id)}
              className={`px-3 py-2 rounded-xl text-left text-xs border transition-colors cursor-pointer ${
                simId === item.id
                  ? 'bg-primary text-on-primary border-primary font-semibold'
                  : 'bg-[#0D1323] text-on-surface-variant border-outline-variant/25 hover:border-primary/40 hover:text-on-surface'
              }`}
            >
              <div className="font-mono text-[10px] opacity-80">Simulácia {idx + 1}</div>
              <div className="truncate font-medium">{item.titleSk.split(' a ')[0]}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Main 3D Stage */}
      <div className="relative rounded-2xl border border-outline-variant/30 overflow-hidden bg-[#060913]">
        {webglError ? (
          <div className="h-[360px] flex flex-col items-center justify-center p-6 text-center gap-3">
            <span className="material-symbols-outlined text-3xl text-primary" aria-hidden="true">3d_rotation</span>
            <p className="text-sm text-on-surface-variant max-w-md">
              3D WebGL kontext nie je v tomto zariadení dostupný. Parametre javu môžete ďalej skúmať v paneli nižšie alebo v 4 laboratóriách.
            </p>
          </div>
        ) : (
          <div
            ref={canvasHostRef}
            data-testid="planetarium-canvas-host"
            aria-label={`Interaktívna 3D scéna: ${spec.titleSk}`}
            className={`w-full ${compact ? 'h-[340px]' : 'h-[400px] sm:h-[470px]'} cursor-grab active:cursor-grabbing`}
          />
        )}

        {/* Lightweight HUD Telemetry Overlay (no backdrop-blur over WebGL canvas) */}
        <div className="px-4 py-2.5 bg-[#0D1323] border-t border-outline-variant/25 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
          <span ref={liveReadoutRef} className="text-electric tabular-nums">Scéna pripravená</span>
          <span className="text-on-surface-variant">
            Ovládanie: ťahanie myši/prsta = rotácia · koliesko = priblíženie · {reducedMotion ? 'Režim šetrný k očiam' : 'Plynulé 3D'}
          </span>
        </div>
      </div>

      {/* Collapsible Controls & Parameter Dock */}
      <div className="bg-[#0D1323] rounded-xl border border-outline-variant/25 p-4 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="px-3.5 py-1.5 rounded-lg bg-primary text-on-primary text-xs font-semibold cursor-pointer flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                {paused ? 'play_arrow' : 'pause'}
              </span>
              {paused ? 'Spustiť simuláciu' : 'Pozastaviť'}
            </button>
            {(paused || reducedMotion) && (
              <button
                type="button"
                onClick={() => setStepSignal((n) => n + 1)}
                className="px-3 py-1.5 rounded-lg bg-surface-container-highest text-on-surface text-xs font-mono cursor-pointer hover:text-primary"
              >
                + Posunúť snímku
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setDockCollapsed((c) => !c)}
            className="text-xs font-mono text-on-surface-variant hover:text-on-surface cursor-pointer"
          >
            {dockCollapsed ? 'Rozbaliť fyzikálne parametre' : 'Zbaliť parametre'}
          </button>
        </div>

        {!dockCollapsed && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-outline-variant/20">
            <label className="flex flex-col gap-1.5 text-xs">
              <div className="flex justify-between font-mono text-on-surface-variant">
                <span>Rýchlosť času</span>
                <span className="text-primary tabular-nums">{speedMult.toFixed(1)}×</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="5"
                step="0.2"
                value={speedMult}
                onChange={(e) => setSpeedMult(Number(e.target.value))}
                className="accent-primary cursor-pointer"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-xs">
              <div className="flex justify-between font-mono text-on-surface-variant">
                <span>{spec.paramALabelSk}</span>
                <span className="text-electric tabular-nums">
                  {paramA} {spec.paramAUnit}
                </span>
              </div>
              <input
                type="range"
                min={spec.paramAMin}
                max={spec.paramAMax}
                step={spec.paramAStep}
                value={paramA}
                onChange={(e) => setParamA(Number(e.target.value))}
                className="accent-sky-400 cursor-pointer"
              />
            </label>

            <label className="flex flex-col gap-1.5 text-xs">
              <div className="flex justify-between font-mono text-on-surface-variant">
                <span>{spec.paramBLabelSk}</span>
                <span className="text-electric tabular-nums">
                  {paramB} {spec.paramBUnit}
                </span>
              </div>
              <input
                type="range"
                min={spec.paramBMin}
                max={spec.paramBMax}
                step={spec.paramBStep}
                value={paramB}
                onChange={(e) => setParamB(Number(e.target.value))}
                className="accent-sky-400 cursor-pointer"
              />
            </label>
          </div>
        )}
      </div>

      {/* Scientific Explanation Card */}
      <div className="bg-[#0D1323] rounded-xl border border-outline-variant/25 p-4 flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setShowPhenomenon((v) => !v)}
            className="text-sm font-semibold text-primary text-left cursor-pointer hover:underline"
          >
            {spec.phenomenonTitleSk}
          </button>
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('encyklopedia', { encyclopediaArticleId: spec.relatedEncyclopediaId })}
              className="text-xs font-mono text-electric hover:underline cursor-pointer"
            >
              Otvoriť súvisiaci článok v Encyklopédii →
            </button>
          )}
        </div>
        {showPhenomenon && (
          <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">{spec.phenomenonBodySk}</p>
        )}
      </div>
    </div>
  );
}
