import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CONCEPT_AREAS,
  CONCEPT_MAP_NODES,
  CONCEPT_NODE_BY_ID,
  RELATION_TYPES_META,
} from '../../data/academy/conceptMapData';
import { SimulationId } from './AcademyInteractiveSimulations';
import { ConceptMapDetailPanel } from './ConceptMapDetailPanel';
import { ConceptMapGraphCanvas } from './ConceptMapGraphCanvas';
import {
  ConceptAreaId,
  ConceptVisibilityMode,
  PathStep,
  RelationType,
} from '../../types/conceptMap';
import { NavigateFn } from '../../types/navigation';
import {
  PRESET_RELATIONSHIP_QUESTIONS,
  computeConceptGraphLayout,
  computeGraphDisplayState,
  findShortestConceptPath,
  resolveConceptSearchAndQuestions,
} from '../../utils/conceptMapEngine';

interface AcademyConceptMapSectionProps {
  initialConceptId?: string;
  onNavigate: NavigateFn;
  onOpenSimulation: (simId: SimulationId) => void;
}

const VISIBILITY_MODES: { id: ConceptVisibilityMode; labelSk: string }[] = [
  { id: 'all', labelSk: 'Celá sieť' },
  { id: 'direct', labelSk: 'Priame väzby' },
  { id: 'extended', labelSk: 'Širšia sieť' },
  { id: 'area', labelSk: 'Oblasť' },
  { id: 'path', labelSk: 'Cesta' },
];

export function AcademyConceptMapSection({
  initialConceptId,
  onNavigate,
  onOpenSimulation,
}: AcademyConceptMapSectionProps) {
  const sectionWrapperRef = useRef<HTMLDivElement | null>(null);
  const layoutNodes = useMemo(() => computeConceptGraphLayout(), []);

  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    initialConceptId && CONCEPT_NODE_BY_ID[initialConceptId] ? initialConceptId : 'vesmir'
  );
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [focusSequence, setFocusSequence] = useState<number>(0);

  const [areaFilter, setAreaFilter] = useState<ConceptAreaId | 'all'>('all');
  const [relationFilter, setRelationFilter] = useState<RelationType | 'all'>('all');
  const [visibilityMode, setVisibilityMode] = useState<ConceptVisibilityMode>('all');

  const [searchQuery, setSearchQuery] = useState('');
  const [showPathfinderTools, setShowPathfinderTools] = useState(false);
  const [pathStartId, setPathStartId] = useState('slnko');
  const [pathEndId, setPathEndId] = useState('cierne-diery');
  const [activePathSteps, setActivePathSteps] = useState<PathStep[]>([]);
  const [pathSummary, setPathSummary] = useState<{
    summarySk: string;
    caveatSk?: string;
  } | null>(null);

  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (initialConceptId && CONCEPT_NODE_BY_ID[initialConceptId]) {
      setSelectedNodeId(initialConceptId);
      setFocusSequence((n) => n + 1);
    }
  }, [initialConceptId]);

  useEffect(() => {
    const handleFsChange = () => {
      if (typeof document !== 'undefined' && !document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('fullscreenchange', handleFsChange);
      window.removeEventListener('keydown', handleKey);
    };
  }, [isFullscreen]);

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      setIsFullscreen(true);
      if (sectionWrapperRef.current?.requestFullscreen) {
        sectionWrapperRef.current.requestFullscreen().catch(() => {
          // CSS fixed fullscreen fallback stays active in headless/iframe
        });
      }
    } else {
      setIsFullscreen(false);
      if (typeof document !== 'undefined' && document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  const queryResolution = useMemo(() => {
    if (!searchQuery.trim()) return null;
    return resolveConceptSearchAndQuestions(searchQuery);
  }, [searchQuery]);

  const searchMatchIds = useMemo(() => {
    if (!queryResolution || queryResolution.pathNodes.length > 0) return undefined;
    return new Set(queryResolution.matchedNodes.map((n) => n.id));
  }, [queryResolution]);

  const displayState = useMemo(
    () =>
      computeGraphDisplayState({
        selectedNodeId,
        areaFilter,
        relationFilter,
        visibilityMode,
        activePathSteps,
        searchMatchIds,
      }),
    [selectedNodeId, areaFilter, relationFilter, visibilityMode, activePathSteps, searchMatchIds]
  );

  const selectedNode = CONCEPT_NODE_BY_ID[selectedNodeId] || CONCEPT_NODE_BY_ID['vesmir'];

  const handleClearPath = () => {
    setActivePathSteps([]);
    setPathSummary(null);
    if (visibilityMode === 'path') {
      setVisibilityMode('all');
    }
  };

  const handleSelectNode = (nodeId: string, triggerFocus = false, clearExistingPath = false) => {
    if (!CONCEPT_NODE_BY_ID[nodeId]) return;
    if (clearExistingPath) {
      setActivePathSteps([]);
      setPathSummary(null);
      if (visibilityMode === 'path') setVisibilityMode('all');
    }
    setSelectedNodeId(nodeId);
    if (triggerFocus) {
      setFocusSequence((n) => n + 1);
    }
  };

  const handleComputePath = (fromId: string, toId: string, customSummary?: string) => {
    const steps = findShortestConceptPath(fromId, toId);
    if (steps.length === 0) return;
    setPathStartId(fromId);
    setPathEndId(toId);
    setActivePathSteps(steps);
    setVisibilityMode('path');
    setSelectedNodeId(fromId);
    setFocusSequence((n) => n + 1);

    const isSunBh =
      (fromId === 'slnko' && toId === 'cierne-diery') ||
      (fromId === 'cierne-diery' && toId === 'slnko');
    setPathSummary({
      summarySk:
        customSummary ||
        `Najkratšie vedecké prepojenie (${steps.length - 1} kroky): ${steps.map((s) => s.node.titleSk).join(' → ')}.`,
      caveatSk: isSunBh
        ? 'Dôležité vedecké spresnenie: Slnko má príliš malú hmotnosť (1 M☉), aby samo skolabovalo na čiernu dieru – na konci života vytvorí planetárnu hmlovinu a bieleho trpaslíka. Spája ich spoločná fyzika hviezd, gravitácie a hviezdneho vývoja.'
        : undefined,
    });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!queryResolution) return;
    if (queryResolution.pathSteps.length > 0) {
      const start = queryResolution.pathSteps[0].node.id;
      const end = queryResolution.pathSteps[queryResolution.pathSteps.length - 1].node.id;
      setPathStartId(start);
      setPathEndId(end);
      setActivePathSteps(queryResolution.pathSteps);
      setVisibilityMode('path');
      setSelectedNodeId(start);
      setFocusSequence((n) => n + 1);
      setPathSummary({
        summarySk: queryResolution.summarySk,
        caveatSk: queryResolution.scientificCaveatSk,
      });
    } else if (queryResolution.matchedNodes.length > 0) {
      const top = queryResolution.matchedNodes[0];
      handleSelectNode(top.id, true, true);
    }
  };

  const handleResetUniverse = () => {
    setSearchQuery('');
    setAreaFilter('all');
    setRelationFilter('all');
    setVisibilityMode('all');
    setActivePathSteps([]);
    setPathSummary(null);
    setSelectedNodeId('vesmir');
    setFocusSequence((n) => n + 1);
  };

  const sortedNodesForSelect = useMemo(
    () =>
      [...CONCEPT_MAP_NODES].sort((a, b) => a.titleSk.localeCompare(b.titleSk, 'sk')),
    []
  );

  return (
    <section
      ref={sectionWrapperRef}
      aria-label="Prepojená astronomická pojmová mapa"
      className={
        isFullscreen
          ? 'fixed inset-0 z-50 bg-[#060913] text-white p-3 sm:p-5 overflow-y-auto flex flex-col gap-3'
          : 'flex flex-col gap-4'
      }
    >
      {/* Compact Observatory Knowledge Console (keeps Graph Canvas prominent above the fold) */}
      <div className="bg-[#0D1323] border border-[#1E293B] rounded-2xl p-3.5 sm:p-4 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
            <h2 className="font-headline-md text-lg sm:text-xl text-white font-bold">
              Interaktívna pojmová mapa vesmíru
            </h2>
            <span className="text-[11px] font-mono text-[#F59E0B] uppercase tracking-wider">
              {CONCEPT_MAP_NODES.length} pojmov · 10 oblastí · 8 typov väzieb
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowPathfinderTools((v) => !v)}
              aria-expanded={showPathfinderTools}
              className={`px-3 py-1.5 min-h-[38px] rounded-xl border text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5 transition-colors ${
                showPathfinderTools || activePathSteps.length > 0
                  ? 'bg-[#10203A] border-[#38BDF8] text-[#38BDF8]'
                  : 'bg-[#060913] border-[#1E293B] text-slate-200 hover:border-[#38BDF8]/70'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">route</span>
              <span>Hľadač súvislostí & otázky</span>
            </button>
            <button
              type="button"
              onClick={handleResetUniverse}
              className="px-3 py-1.5 min-h-[38px] rounded-xl bg-[#060913] border border-[#F59E0B]/50 hover:border-[#F59E0B] text-xs font-semibold text-[#FBBF24] cursor-pointer inline-flex items-center gap-1.5 shrink-0"
            >
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">restart_alt</span>
              <span>VESMÍR</span>
            </button>
          </div>
        </div>

        {/* Row 1: Smart Search + Presets */}
        <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_auto] gap-2.5 items-center">
          <form onSubmit={handleSearchSubmit} className="flex flex-wrap sm:flex-nowrap gap-2">
            <div className="relative flex-1 min-w-[200px]">
              <span
                className="material-symbols-outlined text-[18px] text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="text"
                aria-label="Hľadať astronomický pojem alebo vzťah"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Hľadať pojem alebo položiť otázku (napr. Ako súvisí Slnko s čiernou dierou?)…"
                className="w-full min-h-[40px] bg-[#060913] border border-[#1E293B] focus:border-[#F59E0B] rounded-xl pl-9 pr-16 py-2 text-xs sm:text-sm text-white placeholder:text-slate-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    if (activePathSteps.length > 0) handleClearPath();
                  }}
                  aria-label="Vymazať vyhľadávanie"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-xs font-mono text-slate-400 hover:text-white cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>
            <button
              type="submit"
              className="min-h-[40px] px-4 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#FBBF24] text-[#060913] font-bold text-xs cursor-pointer transition-colors shrink-0"
            >
              Nájsť
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-1.5">
            {PRESET_RELATIONSHIP_QUESTIONS.slice(0, 2).map((preset) => (
              <button
                key={preset.query}
                type="button"
                onClick={() => {
                  setSearchQuery(preset.query);
                  const res = resolveConceptSearchAndQuestions(preset.query);
                  handleComputePath(preset.startId, preset.endId, res?.summarySk);
                }}
                className="px-2.5 py-1.5 rounded-lg bg-[#060913] border border-[#1E293B] hover:border-[#F59E0B]/70 text-[11px] text-slate-200 hover:text-[#FBBF24] cursor-pointer transition-colors"
              >
                {preset.labelSk}
              </button>
            ))}
          </div>
        </div>

        {/* Live Search Suggestions (for single-concept searches) */}
        {queryResolution && queryResolution.pathSteps.length === 0 && (
          <div className="flex flex-wrap items-center gap-2 text-xs pt-1">
            <span className="text-slate-300 font-mono">{queryResolution.summarySk}</span>
            {queryResolution.matchedNodes.slice(0, 8).map((node) => (
              <button
                key={node.id}
                type="button"
                onClick={() => handleSelectNode(node.id, true, true)}
                className={`px-2.5 py-1 rounded-lg border text-xs cursor-pointer transition-colors ${
                  node.id === selectedNodeId
                    ? 'bg-[#F59E0B] text-[#060913] border-[#F59E0B] font-semibold'
                    : 'bg-[#060913] text-slate-200 border-[#1E293B] hover:border-[#38BDF8]'
                }`}
              >
                {node.titleSk}
              </button>
            ))}
          </div>
        )}

        {/* Expandable Dual-Concept Pathfinder & More Preset Questions */}
        {showPathfinderTools && (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-3 pt-2.5 border-t border-white/10">
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                Všetky vzorové otázky súvislostí:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {PRESET_RELATIONSHIP_QUESTIONS.map((preset) => (
                  <button
                    key={preset.query}
                    type="button"
                    onClick={() => {
                      setSearchQuery(preset.query);
                      const res = resolveConceptSearchAndQuestions(preset.query);
                      handleComputePath(preset.startId, preset.endId, res?.summarySk);
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-[#060913] border border-[#1E293B] hover:border-[#F59E0B]/70 text-xs text-slate-200 hover:text-[#FBBF24] cursor-pointer transition-colors"
                  >
                    {preset.labelSk}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                Vypočítať vedeckú cestu medzi dvoma pojmami:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Počiatočný pojem cesty"
                  value={pathStartId}
                  onChange={(e) => setPathStartId(e.target.value)}
                  className="flex-1 min-w-[135px] min-h-[38px] bg-[#060913] border border-[#1E293B] rounded-lg px-2.5 py-1.5 text-xs text-white"
                >
                  {sortedNodesForSelect.map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.titleSk}
                    </option>
                  ))}
                </select>
                <span className="text-[#F59E0B] font-mono text-xs" aria-hidden="true">→</span>
                <select
                  aria-label="Cieľový pojem cesty"
                  value={pathEndId}
                  onChange={(e) => setPathEndId(e.target.value)}
                  className="flex-1 min-w-[135px] min-h-[38px] bg-[#060913] border border-[#1E293B] rounded-lg px-2.5 py-1.5 text-xs text-white"
                >
                  {sortedNodesForSelect.map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.titleSk}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => handleComputePath(pathStartId, pathEndId)}
                  className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#10203A] border border-[#38BDF8]/55 hover:border-[#38BDF8] text-xs font-semibold text-[#38BDF8] cursor-pointer"
                >
                  Vypočítať cestu
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Active Path Synthesis Banner */}
        {activePathSteps.length > 0 && pathSummary && (
          <div
            role="status"
            className="bg-[#060913] border border-[#F59E0B]/55 rounded-xl p-3 flex flex-col gap-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#FBBF24]">{pathSummary.summarySk}</span>
              <button
                type="button"
                onClick={handleClearPath}
                className="text-[11px] font-mono text-slate-300 hover:text-white cursor-pointer"
              >
                Skryť cestu ✕
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {activePathSteps.map((step, idx) => (
                <React.Fragment key={step.node.id}>
                  {idx > 0 && step.viaRelation && (
                    <span className="text-[10px] font-mono text-[#38BDF8] px-1">
                      — {RELATION_TYPES_META[step.viaRelation.type].shortLabelSk} →
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleSelectNode(step.node.id, true)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                      step.node.id === selectedNodeId
                        ? 'bg-[#F59E0B] text-[#060913] border-[#F59E0B]'
                        : 'bg-[#0D1323] text-white border-[#F59E0B]/40 hover:border-[#F59E0B]'
                    }`}
                  >
                    {step.node.titleSk}
                  </button>
                </React.Fragment>
              ))}
            </div>
            {pathSummary.caveatSk && (
              <p className="text-xs text-amber-100/95 bg-[#1A160B] border border-[#F59E0B]/35 rounded-lg p-2.5 leading-relaxed">
                {pathSummary.caveatSk}
              </p>
            )}
          </div>
        )}

        {/* Row 2: Compact View Modes + Filters */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-white/10">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Režim zobrazenia mapy">
            {VISIBILITY_MODES.map((m) => {
              const disabled = m.id === 'path' && activePathSteps.length === 0;
              const isActive = visibilityMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => setVisibilityMode(m.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    disabled
                      ? 'opacity-40 cursor-not-allowed bg-[#060913] border-[#1E293B] text-slate-500'
                      : isActive
                        ? 'bg-[#F59E0B] text-[#060913] border-[#F59E0B] font-semibold cursor-pointer'
                        : 'bg-[#060913] text-slate-200 border-[#1E293B] hover:border-[#38BDF8]/60 cursor-pointer'
                  }`}
                >
                  {m.labelSk}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter podľa oblasti astronómie"
              value={areaFilter}
              onChange={(e) => {
                const val = e.target.value as ConceptAreaId | 'all';
                setAreaFilter(val);
                if (val !== 'all' && visibilityMode === 'path') {
                  setVisibilityMode('area');
                }
              }}
              className="min-h-[36px] bg-[#060913] border border-[#1E293B] rounded-lg px-2.5 py-1 text-xs text-white"
            >
              <option value="all">Všetkých 10 oblastí + VESMÍR</option>
              {CONCEPT_AREAS.filter((a) => a.id !== 'vesmir').map((area) => (
                <option key={area.id} value={area.id}>
                  {area.titleSk}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter podľa typu vedeckého vzťahu"
              value={relationFilter}
              onChange={(e) => setRelationFilter(e.target.value as RelationType | 'all')}
              className="min-h-[36px] bg-[#060913] border border-[#1E293B] rounded-lg px-2.5 py-1 text-xs text-white"
            >
              <option value="all">Všetkých 8 typov vzťahov</option>
              {Object.values(RELATION_TYPES_META).map((rm) => (
                <option key={rm.id} value={rm.id}>
                  {rm.labelSk}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Split Stage: Interactive Canvas + Scientific Side Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_400px] gap-4 items-start">
        <ConceptMapGraphCanvas
          nodes={layoutNodes}
          displayState={displayState}
          selectedNodeId={selectedNodeId}
          hoveredNodeId={hoveredNodeId}
          focusSequence={focusSequence}
          isFullscreen={isFullscreen}
          onSelectNode={(id) => handleSelectNode(id, false)}
          onHoverNode={setHoveredNodeId}
          onResetToUniverse={handleResetUniverse}
          onToggleFullscreen={toggleFullscreen}
        />

        <ConceptMapDetailPanel
          node={selectedNode}
          onSelectNode={(id) => handleSelectNode(id, true)}
          onOpenSimulation={onOpenSimulation}
          onNavigate={onNavigate}
        />
      </div>
    </section>
  );
}
