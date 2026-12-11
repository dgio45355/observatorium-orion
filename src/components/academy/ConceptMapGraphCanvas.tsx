import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CONCEPT_AREA_BY_ID,
  CONCEPT_MAP_RELATIONS,
  RELATION_TYPES_META,
} from '../../data/academy/conceptMapData';
import { ConceptRelation, PositionedConceptNode } from '../../types/conceptMap';
import {
  GRAPH_CANVAS_HEIGHT,
  GRAPH_CANVAS_WIDTH,
  GRAPH_CENTER_X,
  GRAPH_CENTER_Y,
  GraphVisibilityResult,
} from '../../utils/conceptMapEngine';

interface ConceptMapGraphCanvasProps {
  nodes: PositionedConceptNode[];
  displayState: GraphVisibilityResult;
  selectedNodeId: string | null;
  hoveredNodeId: string | null;
  focusSequence: number;
  isFullscreen: boolean;
  onSelectNode: (nodeId: string) => void;
  onHoverNode: (nodeId: string | null) => void;
  onResetToUniverse: () => void;
  onToggleFullscreen: () => void;
}

const MIN_SCALE = 0.28;
const MAX_SCALE = 2.4;

export function ConceptMapGraphCanvas({
  nodes,
  displayState,
  selectedNodeId,
  hoveredNodeId,
  focusSequence,
  isFullscreen,
  onSelectNode,
  onHoverNode,
  onResetToUniverse,
  onToggleFullscreen,
}: ConceptMapGraphCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [viewportSize, setViewportSize] = useState({ width: 960, height: 640 });
  const [transform, setTransform] = useState({ x: 0, y: 0, scale: 0.42 });
  const [customPositions, setCustomPositions] = useState<Record<string, { x: number; y: number }>>({});
  const [showLegend, setShowLegend] = useState(false);

  const panStateRef = useRef<{
    mode: 'none' | 'pan' | 'drag-node';
    pointerId: number | null;
    startX: number;
    startY: number;
    origTx: number;
    origTy: number;
    nodeId?: string;
    nodeOrigX?: number;
    nodeOrigY?: number;
    moved: boolean;
  }>({
    mode: 'none',
    pointerId: null,
    startX: 0,
    startY: 0,
    origTx: 0,
    origTy: 0,
    moved: false,
  });

  // Measure container cleanly
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 50 && rect.height > 50) {
        setViewportSize({ width: rect.width, height: rect.height });
      }
    };
    measure();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [isFullscreen]);

  const effectiveNodeMap = useMemo(() => {
    const map = new Map<string, PositionedConceptNode>();
    for (const n of nodes) {
      const custom = customPositions[n.id];
      map.set(n.id, custom ? { ...n, x: custom.x, y: custom.y } : n);
    }
    return map;
  }, [nodes, customPositions]);

  const fitGraphToViewport = useCallback(
    (targetNodeId?: string | null, desiredScale?: number) => {
      const w = viewportSize.width || 960;
      const h = viewportSize.height || 640;
      if (targetNodeId && effectiveNodeMap.has(targetNodeId)) {
        const node = effectiveNodeMap.get(targetNodeId)!;
        const nextScale =
          desiredScale ??
          (node.isCentralHub
            ? Math.max(0.36, Math.min(0.6, Math.min(w / GRAPH_CANVAS_WIDTH, h / GRAPH_CANVAS_HEIGHT) * 1.15))
            : Math.max(0.62, Math.min(0.92, w < 640 ? 0.65 : 0.82)));
        setTransform({
          scale: nextScale,
          x: w / 2 - node.x * nextScale,
          y: h / 2 - node.y * nextScale,
        });
        return;
      }
      const fitScale = Math.max(
        MIN_SCALE,
        Math.min(0.68, Math.min(w / (GRAPH_CANVAS_WIDTH * 0.94), h / (GRAPH_CANVAS_HEIGHT * 0.94)))
      );
      setTransform({
        scale: fitScale,
        x: w / 2 - GRAPH_CENTER_X * fitScale,
        y: h / 2 - GRAPH_CENTER_Y * fitScale,
      });
    },
    [viewportSize.width, viewportSize.height, effectiveNodeMap]
  );

  // Initial fit on mount / container size ready
  const didInitialFitRef = useRef(false);
  useEffect(() => {
    if (!didInitialFitRef.current && viewportSize.width > 100) {
      didInitialFitRef.current = true;
      fitGraphToViewport(selectedNodeId && selectedNodeId !== 'vesmir' ? selectedNodeId : null);
    }
  }, [viewportSize.width, fitGraphToViewport, selectedNodeId]);

  // Smoothly re-center when parent triggers a focus jump (search, pathfinder, reset, neighbor click)
  useEffect(() => {
    if (focusSequence === 0) return;
    if (selectedNodeId === 'vesmir' || !selectedNodeId) {
      fitGraphToViewport(null);
    } else {
      fitGraphToViewport(selectedNodeId);
    }
  }, [focusSequence, selectedNodeId, fitGraphToViewport]);

  const zoomAtPoint = useCallback(
    (factor: number, clientX?: number, clientY?: number) => {
      const rect = containerRef.current?.getBoundingClientRect();
      const cx = clientX !== undefined && rect ? clientX - rect.left : viewportSize.width / 2;
      const cy = clientY !== undefined && rect ? clientY - rect.top : viewportSize.height / 2;

      setTransform((prev) => {
        const nextScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, prev.scale * factor));
        const ratio = nextScale / prev.scale;
        return {
          scale: nextScale,
          x: cx - (cx - prev.x) * ratio,
          y: cy - (cy - prev.y) * ratio,
        };
      });
    },
    [viewportSize.width, viewportSize.height]
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 0.89;
      zoomAtPoint(factor, e.clientX, e.clientY);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [zoomAtPoint]);

  const handleCanvasPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    panStateRef.current = {
      mode: 'pan',
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origTx: transform.x,
      origTy: transform.y,
      moved: false,
    };
  };

  const handleNodePointerDown = (e: React.PointerEvent<SVGGElement>, node: PositionedConceptNode) => {
    e.stopPropagation();
    const svgEl = e.currentTarget.ownerSVGElement;
    if (svgEl) {
      try {
        svgEl.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer already captured
      }
    }
    panStateRef.current = {
      mode: 'drag-node',
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origTx: transform.x,
      origTy: transform.y,
      nodeId: node.id,
      nodeOrigX: node.x,
      nodeOrigY: node.y,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const state = panStateRef.current;
    if (state.mode === 'none' || state.pointerId !== e.pointerId) return;
    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;
    if (Math.hypot(dx, dy) > 4) state.moved = true;

    if (state.mode === 'pan') {
      setTransform((prev) => ({
        ...prev,
        x: state.origTx + dx,
        y: state.origTy + dy,
      }));
    } else if (state.mode === 'drag-node' && state.nodeId && state.nodeOrigX !== undefined && state.nodeOrigY !== undefined) {
      const worldX = Math.max(100, Math.min(GRAPH_CANVAS_WIDTH - 100, state.nodeOrigX + dx / transform.scale));
      const worldY = Math.max(70, Math.min(GRAPH_CANVAS_HEIGHT - 70, state.nodeOrigY + dy / transform.scale));
      const movedNodeId = state.nodeId;
      setCustomPositions((prev) => ({
        ...prev,
        [movedNodeId]: { x: Math.round(worldX), y: Math.round(worldY) },
      }));
    }
  };

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    const state = panStateRef.current;
    if (state.pointerId !== e.pointerId) return;
    if (state.mode === 'drag-node' && !state.moved && state.nodeId) {
      onSelectNode(state.nodeId);
    }
    panStateRef.current.mode = 'none';
    panStateRef.current.pointerId = null;
  };

  const activeFocusId = hoveredNodeId || selectedNodeId;

  const visibleNodes = useMemo(() => {
    const list = Array.from(effectiveNodeMap.values()).filter((n) =>
      displayState.visibleNodeIds.has(n.id)
    );
    // Paint dimmed first, highlighted and selected last so labels sit cleanly on top
    return list.sort((a, b) => {
      const score = (n: PositionedConceptNode) => {
        if (n.id === selectedNodeId) return 4;
        if (n.id === hoveredNodeId) return 3;
        if (displayState.pathNodeIds.has(n.id)) return 2.5;
        if (displayState.highlightedNodeIds.has(n.id)) return 2;
        return 1;
      };
      return score(a) - score(b);
    });
  }, [effectiveNodeMap, displayState, selectedNodeId, hoveredNodeId]);

  const visibleEdges = useMemo(() => {
    const list = CONCEPT_MAP_RELATIONS.filter((r) => displayState.visibleEdgeIds.has(r.id));
    return list.sort((a, b) => {
      const score = (r: ConceptRelation) => {
        if (displayState.pathEdgeIds.has(r.id)) return 4;
        if (activeFocusId && (r.sourceId === activeFocusId || r.targetId === activeFocusId)) return 3;
        if (displayState.highlightedEdgeIds.has(r.id)) return 2;
        return 1;
      };
      return score(a) - score(b);
    });
  }, [displayState, activeFocusId]);

  const hasCustomLayout = Object.keys(customPositions).length > 0;

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden rounded-2xl border border-[#1E293B] bg-[#060913] select-none ${
        isFullscreen ? 'h-full min-h-[75vh]' : 'h-[540px] sm:h-[640px] lg:h-[700px]'
      }`}
    >
      {/* Subtle Cosmic Radial Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_48%,rgba(245,158,11,0.10),transparent_42%),radial-gradient(circle_at_22%_24%,rgba(56,189,248,0.09),transparent_44%),radial-gradient(circle_at_78%_76%,rgba(168,85,247,0.10),transparent_45%)]"
      />

      {/* Interactive SVG Knowledge Graph */}
      <svg
        role="region"
        aria-label="Interaktívna astronomická pojmová mapa"
        className="w-full h-full touch-none cursor-grab active:cursor-grabbing"
        onPointerDown={handleCanvasPointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <defs>
          <filter id="node-glow-amber" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="node-glow-soft" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="vesmir-orb-grad" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="48%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#B45309" />
          </radialGradient>
        </defs>

        <g transform={`translate(${transform.x}, ${transform.y}) scale(${transform.scale})`}>
          {/* Calibrated Orbital Guides centered on VESMÍR */}
          <ellipse
            cx={GRAPH_CENTER_X}
            cy={GRAPH_CENTER_Y}
            rx={510}
            ry={395}
            fill="none"
            stroke="#38BDF8"
            strokeOpacity={0.12}
            strokeWidth={1.5}
            strokeDasharray="6 8"
          />
          <ellipse
            cx={GRAPH_CENTER_X}
            cy={GRAPH_CENTER_Y}
            rx={980}
            ry={720}
            fill="none"
            stroke="#A855F7"
            strokeOpacity={0.09}
            strokeWidth={1.2}
            strokeDasharray="4 10"
          />
          <circle
            cx={GRAPH_CENTER_X}
            cy={GRAPH_CENTER_Y}
            r={125}
            fill="none"
            stroke="#F59E0B"
            strokeOpacity={0.22}
            strokeWidth={1.5}
          />

          {/* Relation Edges */}
          {visibleEdges.map((rel, idx) => {
            const src = effectiveNodeMap.get(rel.sourceId);
            const tgt = effectiveNodeMap.get(rel.targetId);
            if (!src || !tgt) return null;

            const isPath = displayState.pathEdgeIds.has(rel.id);
            const touchesFocus =
              Boolean(activeFocusId) &&
              (rel.sourceId === activeFocusId || rel.targetId === activeFocusId);
            const isHighlighted = displayState.highlightedEdgeIds.has(rel.id);
            const relMeta = RELATION_TYPES_META[rel.type];

            const dx = tgt.x - src.x;
            const dy = tgt.y - src.y;
            const dist = Math.hypot(dx, dy) || 1;
            const nx = -dy / dist;
            const ny = dx / dist;
            const curveSign = idx % 2 === 0 ? 1 : -1;
            const curveOffset = Math.min(48, dist * 0.09) * curveSign;
            const cx = (src.x + tgt.x) / 2 + nx * curveOffset;
            const cy = (src.y + tgt.y) / 2 + ny * curveOffset;
            const labelX = 0.25 * src.x + 0.5 * cx + 0.25 * tgt.x;
            const labelY = 0.25 * src.y + 0.5 * cy + 0.25 * tgt.y;

            const strokeColor = isPath ? '#F59E0B' : relMeta.color;
            const opacity = isPath
              ? 0.98
              : touchesFocus
                ? 0.9
                : isHighlighted
                  ? 0.42
                  : activeFocusId
                    ? 0.08
                    : 0.16;
            const strokeWidth = isPath ? 3.8 : touchesFocus ? 2.6 : rel.strength === 3 ? 1.8 : 1.15;

            const showEdgeLabel = isPath || touchesFocus;

            return (
              <g key={rel.id} className="pointer-events-none">
                <path
                  d={`M ${src.x} ${src.y} Q ${cx} ${cy} ${tgt.x} ${tgt.y}`}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={strokeWidth}
                  strokeOpacity={opacity}
                  strokeDasharray={isPath ? undefined : relMeta.dashPattern}
                />
                {showEdgeLabel && (
                  <g transform={`translate(${labelX}, ${labelY})`}>
                    <rect
                      x={-48}
                      y={-11}
                      width={96}
                      height={20}
                      rx={6}
                      fill="#060913"
                      fillOpacity={0.92}
                      stroke={strokeColor}
                      strokeOpacity={isPath ? 0.9 : 0.65}
                      strokeWidth={1}
                    />
                    <text
                      x={0}
                      y={3}
                      textAnchor="middle"
                      fill={isPath ? '#FDE68A' : '#E2E8F0'}
                      fontSize={10.5}
                      fontWeight={600}
                      fontFamily="ui-monospace, SFMono-Regular, monospace"
                    >
                      {relMeta.shortLabelSk}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Concept Nodes */}
          {visibleNodes.map((node) => {
            const areaMeta = CONCEPT_AREA_BY_ID[node.areaId];
            const isSelected = node.id === selectedNodeId;
            const isHovered = node.id === hoveredNodeId;
            const isOnPath = displayState.pathNodeIds.has(node.id);
            const isDimmed = displayState.dimmedNodeIds.has(node.id) && !isSelected && !isHovered && !isOnPath;

            const accent = isOnPath || node.isCentralHub ? '#F59E0B' : areaMeta?.color || '#38BDF8';
            const radius = node.isCentralHub
              ? 44
              : node.isAreaHub
                ? 24
                : node.isKeyHub
                  ? 21
                  : node.importance === 2
                    ? 15
                    : 12;

            const opacity = isDimmed ? 0.24 : 1;
            const showFullLabel =
              transform.scale >= 0.34 ||
              node.isCentralHub ||
              node.isAreaHub ||
              node.isKeyHub ||
              isSelected ||
              isHovered ||
              isOnPath;

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                opacity={opacity}
                role="button"
                tabIndex={0}
                aria-label={`${node.titleSk} — ${areaMeta?.shortTitleSk || 'Vesmír'}`}
                onPointerDown={(e) => handleNodePointerDown(e, node)}
                onMouseEnter={() => onHoverNode(node.id)}
                onMouseLeave={() => onHoverNode(null)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectNode(node.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                {/* Selection / Path Halo Ring */}
                {(isSelected || isOnPath || node.isCentralHub || node.isKeyHub) && (
                  <circle
                    r={radius + (isSelected || isOnPath ? 12 : 7)}
                    fill="none"
                    stroke={accent}
                    strokeWidth={isSelected || isOnPath ? 2.4 : 1.2}
                    strokeOpacity={isSelected || isOnPath ? 0.9 : 0.45}
                    strokeDasharray={isSelected ? undefined : '4 3'}
                  />
                )}

                {/* Node Core */}
                {node.isCentralHub ? (
                  <circle
                    r={radius}
                    fill="url(#vesmir-orb-grad)"
                    stroke="#FEF3C7"
                    strokeWidth={2.5}
                    filter="url(#node-glow-amber)"
                  />
                ) : (
                  <circle
                    r={radius}
                    fill={isSelected ? accent : '#0D1323'}
                    stroke={accent}
                    strokeWidth={node.isAreaHub || node.isKeyHub ? 2.8 : 2}
                    filter={isSelected || isOnPath || node.isAreaHub ? 'url(#node-glow-soft)' : undefined}
                  />
                )}

                {/* Inner luminous dot for non-central nodes */}
                {!node.isCentralHub && (
                  <circle
                    r={node.isAreaHub ? 7.5 : node.isKeyHub ? 6.5 : 4.2}
                    fill={isSelected ? '#060913' : accent}
                  />
                )}

                {/* Label Chip */}
                {showFullLabel && (
                  <g transform={`translate(0, ${radius + 17})`}>
                    <rect
                      x={-Math.min(106, Math.max(54, node.titleSk.length * 4.3 + 16))}
                      y={-12}
                      width={Math.min(212, Math.max(108, node.titleSk.length * 8.6 + 32))}
                      height={node.isCentralHub ? 28 : 24}
                      rx={8}
                      fill={isSelected || isOnPath ? '#141D35' : '#090F1E'}
                      fillOpacity={0.94}
                      stroke={isSelected || isOnPath ? '#F59E0B' : accent}
                      strokeOpacity={isSelected || isOnPath ? 0.95 : node.isAreaHub ? 0.6 : 0.35}
                      strokeWidth={isSelected || isOnPath ? 1.6 : 1}
                    />
                    <text
                      x={0}
                      y={node.isCentralHub ? 6 : 4}
                      textAnchor="middle"
                      fill={node.isCentralHub || isSelected || isOnPath ? '#FFFFFF' : '#E2E8F0'}
                      fontSize={node.isCentralHub ? 15 : node.isAreaHub || node.isKeyHub ? 12.5 : 11.2}
                      fontWeight={node.isCentralHub || node.isAreaHub || isSelected ? 700 : 600}
                      fontFamily="system-ui, -apple-system, sans-serif"
                    >
                      {node.titleSk.length > 26 ? `${node.titleSk.slice(0, 24)}…` : node.titleSk}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </g>
      </svg>

      {/* Top-Left Calibrated Scale Indicator */}
      <div className="pointer-events-none absolute top-3 left-3 hidden sm:flex items-center gap-2 bg-[#0D1323]/90 border border-[#1E293B] rounded-lg px-2.5 py-1.5 text-[11px] font-mono text-slate-300 tabular-nums">
        <span className="text-[#F59E0B] font-semibold">SIET</span>
        <span>{visibleNodes.length} uzlov</span>
        <span aria-hidden="true">·</span>
        <span>{visibleEdges.length} väzieb</span>
        <span aria-hidden="true">·</span>
        <span>{Math.round(transform.scale * 100)}%</span>
      </div>

      {/* Top-Right Touch-Friendly Controls */}
      <div className="absolute top-3 right-3 flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => zoomAtPoint(1.22)}
          aria-label="Priblížiť mapu"
          title="Priblížiť"
          className="min-w-[44px] min-h-[44px] px-2.5 rounded-xl bg-[#0D1323]/95 border border-[#1E293B] hover:border-[#F59E0B]/70 text-white text-base font-bold cursor-pointer flex items-center justify-center transition-colors"
        >
          +
        </button>
        <button
          type="button"
          onClick={() => zoomAtPoint(0.82)}
          aria-label="Oddialiť mapu"
          title="Oddialiť"
          className="min-w-[44px] min-h-[44px] px-2.5 rounded-xl bg-[#0D1323]/95 border border-[#1E293B] hover:border-[#F59E0B]/70 text-white text-base font-bold cursor-pointer flex items-center justify-center transition-colors"
        >
          −
        </button>
        <button
          type="button"
          onClick={() => fitGraphToViewport(null)}
          aria-label="Zobraziť celú mapu"
          title="Prispôsobiť obrazovke"
          className="min-w-[44px] min-h-[44px] px-3 rounded-xl bg-[#0D1323]/95 border border-[#1E293B] hover:border-[#38BDF8]/70 text-slate-100 text-xs font-mono cursor-pointer flex items-center gap-1.5 transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">fit_screen</span>
          <span className="hidden md:inline">Celá sieť</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setCustomPositions({});
            onResetToUniverse();
          }}
          aria-label="Návrat na centrálny uzol Vesmír"
          title="Centrálny uzol Vesmír"
          className="min-h-[44px] px-3 rounded-xl bg-[#0D1323]/95 border border-[#F59E0B]/50 hover:border-[#F59E0B] text-[#FBBF24] text-xs font-semibold cursor-pointer flex items-center gap-1.5 transition-colors"
        >
          <span className="material-symbols-outlined text-[17px]" aria-hidden="true">my_location</span>
          <span>VESMÍR</span>
        </button>
        {hasCustomLayout && (
          <button
            type="button"
            onClick={() => setCustomPositions({})}
            aria-label="Obnoviť pôvodné rozloženie uzlov"
            title="Obnoviť pozície"
            className="min-h-[44px] px-3 rounded-xl bg-[#0D1323]/95 border border-[#1E293B] hover:border-[#38BDF8]/70 text-slate-200 text-xs font-mono cursor-pointer flex items-center gap-1 transition-colors"
          >
            <span>Zarovnať</span>
          </button>
        )}
        <button
          type="button"
          onClick={onToggleFullscreen}
          aria-label={isFullscreen ? 'Ukončiť celú obrazovku' : 'Režim celej obrazovky'}
          title={isFullscreen ? 'Zavrieť celú obrazovku' : 'Celá obrazovka'}
          className="min-w-[44px] min-h-[44px] px-2.5 rounded-xl bg-[#0D1323]/95 border border-[#1E293B] hover:border-[#F59E0B]/70 text-slate-100 cursor-pointer flex items-center justify-center transition-colors"
        >
          <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
            {isFullscreen ? 'fullscreen_exit' : 'fullscreen'}
          </span>
        </button>
      </div>

      {/* Bottom-Left Compact Legend Drawer */}
      <div className="absolute bottom-3 left-3 flex flex-col items-start gap-2">
        {showLegend && (
          <div className="bg-[#0D1323]/95 border border-[#1E293B] rounded-xl p-3 max-w-xs text-[11px] text-slate-200 flex flex-col gap-2">
            <div className="font-mono text-[#F59E0B] uppercase tracking-wider text-[10px] font-semibold">
              Typy astronomických väzieb (8)
            </div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-1">
              {Object.values(RELATION_TYPES_META).map((rm) => (
                <div key={rm.id} className="flex items-center gap-1.5">
                  <span
                    className="w-3 h-0.5 shrink-0 rounded-full"
                    style={{ backgroundColor: rm.color }}
                  />
                  <span className="truncate">{rm.labelSk}</span>
                </div>
              ))}
            </div>
            <div className="pt-1.5 border-t border-white/10 text-[10px] text-slate-400">
              Ťahaním posúvajte mapu alebo presúvajte uzly · Kolieskom priblížite
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={() => setShowLegend((v) => !v)}
          className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#0D1323]/92 border border-[#1E293B] hover:border-[#38BDF8]/60 text-[11px] font-mono text-slate-200 cursor-pointer flex items-center gap-1.5"
        >
          <span className="material-symbols-outlined text-[15px] text-[#38BDF8]" aria-hidden="true">
            legend_toggle
          </span>
          <span>{showLegend ? 'Skryť legendu' : 'Legenda väzieb'}</span>
        </button>
      </div>
    </div>
  );
}
