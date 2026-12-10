import React, { useMemo, useState } from 'react';
import {
  ACADEMY_LEARNING_LEVELS,
  buildKnowledgeMapNodes,
  computeStudentLearningLevelStatus,
  getCourseMissionMeta,
  KnowledgeMapNode,
  PlanetariumSimId,
} from '../../utils/orionPlanetariumCore';
import { AcademyV2State } from '../../types/academy';
import { MainPageId, NavigateOptions } from '../../types/navigation';

export interface OrionKnowledgeMapProps {
  completedLessonIds: number[];
  v2State: AcademyV2State;
  onSelectCourse: (courseId: number) => void;
  onOpenSim3D: (simId: PlanetariumSimId) => void;
  onNavigate?: (page: MainPageId, options?: NavigateOptions) => void;
}

export function OrionKnowledgeMap({
  completedLessonIds,
  v2State,
  onSelectCourse,
  onOpenSim3D,
  onNavigate,
}: OrionKnowledgeMapProps) {
  const [selectedLevelFilter, setSelectedLevelFilter] = useState<number | 'all'>('all');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [selectedNodeId, setSelectedNodeId] = useState<string>('node-course-1');

  const nodes = useMemo(
    () => buildKnowledgeMapNodes(completedLessonIds, v2State.examHistory),
    [completedLessonIds, v2State.examHistory]
  );

  const levelStatus = useMemo(
    () => computeStudentLearningLevelStatus(completedLessonIds, v2State.examHistory),
    [completedLessonIds, v2State.examHistory]
  );

  const selectedNode: KnowledgeMapNode =
    nodes.find((n) => n.id === selectedNodeId) || nodes[0];
  const selectedMission = getCourseMissionMeta(selectedNode.courseId);

  const handleNudgePan = (dx: number, dy: number) => {
    setPan((prev) => ({
      x: Math.max(-180, Math.min(180, prev.x + dx)),
      y: Math.max(-120, Math.min(120, prev.y + dy)),
    }));
  };

  return (
    <div data-testid="orion-knowledge-map" className="flex flex-col gap-5">
      {/* Level Header & 5 Stages Strip */}
      <div className="bg-[#0D1323] border border-outline-variant/25 rounded-2xl p-5 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-mono text-electric uppercase tracking-wider">
              Vizuálna mapa vedomostí & 5 vzdelávacích úrovní
            </span>
            <h2 className="font-headline-sm text-xl text-on-surface font-semibold">
              Hviezdna cesta astronóma: {levelStatus.astronomicalRankTitleSk}
            </h2>
          </div>
          <div className="text-right font-mono">
            <div className="text-xs text-on-surface-variant">Celkové zvládnutie</div>
            <div className="text-lg font-bold text-primary tabular-nums">{levelStatus.overallMasteryPct} %</div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {ACADEMY_LEARNING_LEVELS.map((lvl) => {
            const isUnlocked = levelStatus.unlockedLevels.includes(lvl.level);
            const isActive = selectedLevelFilter === lvl.level;
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => setSelectedLevelFilter(isActive ? 'all' : lvl.level)}
                className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-primary text-on-primary border-primary'
                    : isUnlocked
                    ? 'bg-[#060913] text-on-surface border-outline-variant/30 hover:border-primary/60'
                    : 'bg-[#060913]/60 text-on-surface-variant border-outline-variant/20 opacity-75'
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-xs font-semibold">
                  <span>{lvl.nameSk}</span>
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                    {isUnlocked ? 'verified' : 'lock'}
                  </span>
                </div>
                <p className={`text-[11px] mt-1 line-clamp-2 ${isActive ? 'text-on-primary/90' : 'text-on-surface-variant'}`}>
                  {lvl.subtitleSk}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Constellation Canvas + Node Inspector */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 items-stretch">
        <div className="xl:col-span-2 bg-[#060913] border border-outline-variant/30 rounded-2xl p-4 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-mono text-on-surface-variant">
              Kliknite na hviezdny uzol pre detaily misie a prerekvizít
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
                className="px-2.5 py-1 rounded-lg bg-[#0D1323] border border-outline-variant/30 text-xs font-mono cursor-pointer hover:text-primary"
                aria-label="Oddialiť mapu vedomostí"
              >
                −
              </button>
              <span className="px-2 text-xs font-mono tabular-nums text-electric">{Math.round(zoom * 100)} %</span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
                className="px-2.5 py-1 rounded-lg bg-[#0D1323] border border-outline-variant/30 text-xs font-mono cursor-pointer hover:text-primary"
                aria-label="Priblížiť mapu vedomostí"
              >
                +
              </button>
              <button
                type="button"
                onClick={() => handleNudgePan(40, 0)}
                className="px-2 py-1 rounded-lg bg-[#0D1323] border border-outline-variant/30 text-xs font-mono cursor-pointer"
                aria-label="Posunúť doľava"
              >
                ◀
              </button>
              <button
                type="button"
                onClick={() => handleNudgePan(-40, 0)}
                className="px-2 py-1 rounded-lg bg-[#0D1323] border border-outline-variant/30 text-xs font-mono cursor-pointer"
                aria-label="Posunúť doprava"
              >
                ▶
              </button>
              <button
                type="button"
                onClick={() => {
                  setZoom(1);
                  setPan({ x: 0, y: 0 });
                  setSelectedLevelFilter('all');
                }}
                className="px-2.5 py-1 rounded-lg bg-[#0D1323] border border-outline-variant/30 text-xs font-mono cursor-pointer hover:text-electric"
              >
                Reset pohľadu
              </button>
            </div>
          </div>

          <div className="relative h-[400px] sm:h-[440px] rounded-xl border border-outline-variant/20 overflow-hidden bg-[#040710]">
            <div
              className="w-full h-full relative transition-transform duration-300"
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                transformOrigin: 'center center',
              }}
            >
              {/* Connecting Prerequisite Constellations SVG */}
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none">
                {nodes.map((node) =>
                  node.prerequisites.map((preId) => {
                    const parent = nodes.find((p) => p.courseId === preId);
                    if (!parent) return null;
                    const activeEdge =
                      selectedNode.courseId === node.courseId || selectedNode.courseId === parent.courseId;
                    return (
                      <line
                        key={`${parent.id}-${node.id}`}
                        x1={parent.xPct}
                        y1={parent.yPct}
                        x2={node.xPct}
                        y2={node.yPct}
                        stroke={activeEdge ? '#F59E0B' : '#334155'}
                        strokeWidth={activeEdge ? '0.65' : '0.35'}
                        strokeDasharray={node.unlocked ? undefined : '1.4 1.2'}
                      />
                    );
                  })
                )}
              </svg>

              {/* Star Nodes */}
              {nodes.map((node) => {
                const dimmed =
                  selectedLevelFilter !== 'all' && node.level !== selectedLevelFilter;
                const isSelected = selectedNode.id === node.id;
                const pct = Math.round((node.doneLessons / Math.max(1, node.totalLessons)) * 100);
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    style={{ left: `${node.xPct}%`, top: `${node.yPct}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 cursor-pointer transition-opacity ${
                      dimmed ? 'opacity-30' : 'opacity-100'
                    }`}
                  >
                    <span
                      className={`w-11 h-11 rounded-full border-2 flex flex-col items-center justify-center font-mono text-[11px] font-bold transition-transform ${
                        isSelected ? 'scale-110 ring-4 ring-primary/30' : 'hover:scale-105'
                      } ${
                        node.examPassed
                          ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200'
                          : node.unlocked
                          ? 'bg-[#0D1323] border-primary text-primary'
                          : 'bg-[#0D1323] border-outline-variant/40 text-on-surface-variant'
                      }`}
                    >
                      {node.courseId}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#0D1323]/95 border border-outline-variant/25 text-[10px] font-medium text-on-surface max-w-[130px] truncate shadow-sm">
                      {node.titleSk} ({pct}%)
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected Node Details */}
        <div className="bg-[#0D1323] border border-outline-variant/25 rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 text-xs font-mono">
              <span className="text-electric">{selectedMission.missionCode}</span>
              <span className="text-primary">Úroveň {selectedNode.level}</span>
            </div>
            <h3 className="font-title-lg text-lg text-on-surface font-semibold">
              Kurz {selectedNode.courseId}: {selectedNode.titleSk}
            </h3>
            <p className="text-xs font-semibold text-amber-300">{selectedMission.missionTitleSk}</p>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              {selectedMission.missionBriefSk}
            </p>

            <div className="p-3 rounded-xl bg-[#060913] border border-outline-variant/20 flex flex-col gap-1.5 text-xs">
              <div className="flex justify-between font-mono">
                <span className="text-on-surface-variant">Dokončené lekcie</span>
                <span className="text-on-surface tabular-nums">
                  {selectedNode.doneLessons} / {selectedNode.totalLessons}
                </span>
              </div>
              <div className="flex justify-between font-mono">
                <span className="text-on-surface-variant">Záverečná skúška (75 %+)</span>
                <span className={selectedNode.examPassed ? 'text-emerald-300' : 'text-amber-300'}>
                  {selectedNode.examPassed ? 'Úspešne zložená' : 'Čaká na splnenie'}
                </span>
              </div>
              <div className="flex justify-between font-mono">
                <span className="text-on-surface-variant">Čas štúdia</span>
                <span className="text-on-surface">
                  ~{selectedMission.recommendedMinutesPerLesson * 10} min
                </span>
              </div>
            </div>

            {selectedMission.featuredEncyclopediaIds.length > 0 && onNavigate && (
              <div className="flex flex-col gap-1.5">
                <span className="text-[11px] font-mono text-on-surface-variant">Súvisiace objekty Encyklopédie:</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedMission.featuredEncyclopediaIds.map((encId) => (
                    <button
                      key={encId}
                      type="button"
                      onClick={() => onNavigate('encyklopedia', { encyclopediaArticleId: encId })}
                      className="px-2.5 py-1 rounded-lg bg-[#060913] border border-outline-variant/30 text-[11px] font-mono text-electric hover:border-electric cursor-pointer"
                    >
                      {encId}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2 pt-3 border-t border-outline-variant/20">
            <button
              type="button"
              onClick={() => onSelectCourse(selectedNode.courseId)}
              className="w-full py-2.5 px-4 rounded-xl bg-primary text-on-primary text-xs font-semibold cursor-pointer"
            >
              Otvoriť kurz a začať misiu
            </button>
            <button
              type="button"
              onClick={() => onOpenSim3D(selectedNode.simId)}
              className="w-full py-2 px-4 rounded-xl bg-[#060913] border border-electric/40 text-electric text-xs font-semibold cursor-pointer hover:bg-electric/10"
            >
              Spustiť súvisiacu 3D simuláciu
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
