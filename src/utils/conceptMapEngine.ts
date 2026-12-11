import {
  CONCEPT_AREAS,
  CONCEPT_AREA_BY_ID,
  CONCEPT_MAP_NODES,
  CONCEPT_MAP_RELATIONS,
  CONCEPT_NODE_BY_ID,
  RELATION_TYPES_META,
} from '../data/academy/conceptMapData';
import {
  ConceptAreaId,
  ConceptNode,
  ConceptRelation,
  ConceptVisibilityMode,
  PathStep,
  PositionedConceptNode,
  RelationshipQueryMatch,
  RelationType,
} from '../types/conceptMap';

export const GRAPH_CANVAS_WIDTH = 2800;
export const GRAPH_CANVAS_HEIGHT = 2040;
export const GRAPH_CENTER_X = GRAPH_CANVAS_WIDTH / 2;
export const GRAPH_CENTER_Y = GRAPH_CANVAS_HEIGHT / 2;

export function normalizeConceptText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9*\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function computeConceptGraphLayout(
  nodes: ConceptNode[] = CONCEPT_MAP_NODES,
  relations: ConceptRelation[] = CONCEPT_MAP_RELATIONS
): PositionedConceptNode[] {
  const areaOrderById = new Map<ConceptAreaId, number>(
    CONCEPT_AREAS.map((a) => [a.id, a.order])
  );

  // Group child nodes by area
  const childrenByArea = new Map<ConceptAreaId, ConceptNode[]>();
  for (const area of CONCEPT_AREAS) childrenByArea.set(area.id, []);
  for (const n of nodes) {
    if (!n.isCentralHub && !n.isAreaHub) {
      childrenByArea.get(n.areaId)?.push(n);
    }
  }

  const areaAngles = new Map<ConceptAreaId, number>();
  const nonCentralAreas = CONCEPT_AREAS.filter((a) => a.id !== 'vesmir');
  nonCentralAreas.forEach((area, idx) => {
    const angle = -Math.PI / 2 + (idx / nonCentralAreas.length) * Math.PI * 2;
    areaAngles.set(area.id, angle);
  });

  const posMap = new Map<string, PositionedConceptNode>();

  for (const node of nodes) {
    if (node.isCentralHub) {
      posMap.set(node.id, { ...node, x: GRAPH_CENTER_X, y: GRAPH_CENTER_Y });
      continue;
    }

    const baseAngle = areaAngles.get(node.areaId) ?? 0;

    if (node.isAreaHub) {
      const rx = 510;
      const ry = 395;
      posMap.set(node.id, {
        ...node,
        x: Math.round(GRAPH_CENTER_X + Math.cos(baseAngle) * rx),
        y: Math.round(GRAPH_CENTER_Y + Math.sin(baseAngle) * ry),
      });
      continue;
    }

    const siblings = childrenByArea.get(node.areaId) || [];
    const localIdx = Math.max(0, siblings.findIndex((s) => s.id === node.id));
    const count = Math.max(1, siblings.length);
    const sectorSpan = (Math.PI * 2) / nonCentralAreas.length;
    const spreadFactor = count > 8 ? 1.12 : 0.88;
    const offsetRatio = count === 1 ? 0 : (localIdx / (count - 1) - 0.5) * sectorSpan * spreadFactor;
    const angle = baseAngle + offsetRatio;

    // Stagger radial rings inside sector so labels never stack radially
    const ringTier = localIdx % 3;
    const extraTier = count > 9 ? Math.floor(localIdx / 6) * 115 : 0;
    const rx = 860 + ringTier * 185 + extraTier + (node.isKeyHub ? -55 : 25);
    const ry = 630 + ringTier * 135 + extraTier * 0.72 + (node.isKeyHub ? -35 : 18);

    posMap.set(node.id, {
      ...node,
      x: Math.round(GRAPH_CENTER_X + Math.cos(angle) * rx),
      y: Math.round(GRAPH_CENTER_Y + Math.sin(angle) * ry),
    });
  }

  const ordered = Array.from(posMap.values());

  // Deterministic anti-overlap + neighbor attraction relaxation
  const minWidthGap = 192;
  const minHeightGap = 82;
  const paddingX = 150;
  const paddingY = 90;

  for (let iter = 0; iter < 140; iter++) {
    // 1. Subtle attraction along cross-links (only during first half of iterations)
    if (iter < 60) {
      for (const rel of relations) {
        const a = posMap.get(rel.sourceId);
        const b = posMap.get(rel.targetId);
        if (!a || !b) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 1;
        const ideal = a.isCentralHub || b.isCentralHub ? 480 : 320;
        if (dist > ideal) {
          const pull = (dist - ideal) * 0.005 * rel.strength;
          const ux = dx / dist;
          const uy = dy / dist;
          if (!a.isCentralHub && !a.isAreaHub) {
            a.x += ux * pull;
            a.y += uy * pull;
          }
          if (!b.isCentralHub && !b.isAreaHub) {
            b.x -= ux * pull;
            b.y -= uy * pull;
          }
        }
      }
    }

    // 2. Strict bounding-box repulsion to guarantee zero label overlap
    for (let i = 0; i < ordered.length; i++) {
      for (let j = i + 1; j < ordered.length; j++) {
        const a = ordered[i];
        const b = ordered[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const absX = Math.abs(dx);
        const absY = Math.abs(dy);

        const reqX = minWidthGap + (a.importance + b.importance) * 3;
        const reqY = minHeightGap + (a.importance + b.importance) * 2;

        if (absX < reqX && absY < reqY) {
          const overlapX = reqX - absX;
          const overlapY = reqY - absY;
          const aOrder = areaOrderById.get(a.areaId) ?? 0;
          const bOrder = areaOrderById.get(b.areaId) ?? 0;
          const dirX = dx === 0 ? (aOrder <= bOrder ? 1 : -1) : Math.sign(dx);
          const dirY = dy === 0 ? (i % 2 === 0 ? 1 : -1) : Math.sign(dy);

          const aWeight = a.isCentralHub ? 0 : a.isAreaHub ? 0.25 : 0.55;
          const bWeight = b.isCentralHub ? 0 : b.isAreaHub ? 0.25 : 0.55;
          const totalW = aWeight + bWeight || 1;

          if (overlapX * 0.48 < overlapY) {
            const push = overlapX * 0.55;
            a.x -= dirX * push * (aWeight / totalW);
            b.x += dirX * push * (bWeight / totalW);
          } else {
            const push = overlapY * 0.55;
            a.y -= dirY * push * (aWeight / totalW);
            b.y += dirY * push * (bWeight / totalW);
          }
        }
      }
    }

    // 3. Keep nodes cleanly inside canvas boundary
    for (const node of ordered) {
      if (node.isCentralHub) {
        node.x = GRAPH_CENTER_X;
        node.y = GRAPH_CENTER_Y;
      } else {
        node.x = Math.max(paddingX, Math.min(GRAPH_CANVAS_WIDTH - paddingX, node.x));
        node.y = Math.max(paddingY, Math.min(GRAPH_CANVAS_HEIGHT - paddingY, node.y));
      }
    }
  }

  return ordered.map((n) => ({
    ...n,
    x: Math.round(n.x),
    y: Math.round(n.y),
  }));
}

export function getNeighborMap(
  relations: ConceptRelation[] = CONCEPT_MAP_RELATIONS
): Map<string, { nodeId: string; relation: ConceptRelation; direction: 'forward' | 'reverse' }[]> {
  const map = new Map<
    string,
    { nodeId: string; relation: ConceptRelation; direction: 'forward' | 'reverse' }[]
  >();

  for (const r of relations) {
    if (!map.has(r.sourceId)) map.set(r.sourceId, []);
    if (!map.has(r.targetId)) map.set(r.targetId, []);
    map.get(r.sourceId)!.push({ nodeId: r.targetId, relation: r, direction: 'forward' });
    map.get(r.targetId)!.push({ nodeId: r.sourceId, relation: r, direction: 'reverse' });
  }
  return map;
}

export function getNhopNeighborhood(
  startNodeId: string,
  hops: 1 | 2,
  relations: ConceptRelation[] = CONCEPT_MAP_RELATIONS
): Set<string> {
  const adj = getNeighborMap(relations);
  const visited = new Set<string>([startNodeId]);
  let frontier = [startNodeId];

  for (let h = 0; h < hops; h++) {
    const nextFrontier: string[] = [];
    for (const curr of frontier) {
      for (const edge of adj.get(curr) || []) {
        if (!visited.has(edge.nodeId)) {
          visited.add(edge.nodeId);
          nextFrontier.push(edge.nodeId);
        }
      }
    }
    frontier = nextFrontier;
  }

  return visited;
}

export function findShortestConceptPath(
  startId: string,
  endId: string,
  relations: ConceptRelation[] = CONCEPT_MAP_RELATIONS
): PathStep[] {
  if (!CONCEPT_NODE_BY_ID[startId] || !CONCEPT_NODE_BY_ID[endId]) return [];
  if (startId === endId) return [{ node: CONCEPT_NODE_BY_ID[startId] }];

  const adj = getNeighborMap(relations);
  const visited = new Set<string>([startId]);
  const parent = new Map<
    string,
    { prevId: string; relation: ConceptRelation; direction: 'forward' | 'reverse' }
  >();
  const queue: string[] = [startId];

  while (queue.length > 0) {
    const curr = queue.shift()!;
    if (curr === endId) break;

    const neighbors = [...(adj.get(curr) || [])].sort(
      (a, b) => b.relation.strength - a.relation.strength
    );
    for (const edge of neighbors) {
      if (!visited.has(edge.nodeId)) {
        visited.add(edge.nodeId);
        parent.set(edge.nodeId, {
          prevId: curr,
          relation: edge.relation,
          direction: edge.direction,
        });
        queue.push(edge.nodeId);
      }
    }
  }

  if (!visited.has(endId)) return [];

  const steps: PathStep[] = [];
  let cursor: string | undefined = endId;
  while (cursor) {
    const info = parent.get(cursor);
    steps.push({
      node: CONCEPT_NODE_BY_ID[cursor],
      viaRelation: info?.relation,
      direction: info?.direction,
    });
    cursor = info?.prevId;
  }

  return steps.reverse();
}

function buildSpecialScientificCaveat(idA: string, idB: string): string | undefined {
  const pair = new Set([idA, idB]);
  if (pair.has('slnko') && pair.has('cierne-diery')) {
    return 'Dôležité vedecké spresnenie: Samotné Slnko sa na konci života na čiernu dieru nepremení – má len 1 M☉, čo je hlboko pod hranicou (~20–25 M☉) potrebnou na gravitačný kolaps jadra na čiernu dieru. Slnko po štádiu červeného obra vytvorí planetárnu hmlovinu a skončí ako biely trpaslík. Oba pojmy však spája spoločná fyzika hviezd, gravitácie a hviezdneho vývoja.';
  }
  if (pair.has('exoplanety') && pair.has('zivot-vo-vesmire')) {
    return 'Vedecké upresnenie: Potvrdenie exoplanéty v obývateľnej zóne ešte nedokazuje prítomnosť života – nevyhnutné je vylúčiť abiotické zdroje atmosférických plynov a overiť podmienky pre tekutú vodu.';
  }
  if (pair.has('temna-hmota') || pair.has('temna-energia')) {
    return 'Poznámka k neistote: Gravitačné pôsobenie temnej hmoty a zrýchľovanie expanzie pripisované temnej energii sú pozorovateľsky podložené, no ich presná mikroskopická podstata ostáva otvorenou otázkou modernej fyziky.';
  }
  return undefined;
}

export const PRESET_RELATIONSHIP_QUESTIONS: {
  labelSk: string;
  query: string;
  startId: string;
  endId: string;
}[] = [
  {
    labelSk: 'Ako súvisí Slnko s čiernou dierou?',
    query: 'Ako súvisí Slnko s čiernou dierou?',
    startId: 'slnko',
    endId: 'cierne-diery',
  },
  {
    labelSk: 'Ako gravitácia formuje galaxie?',
    query: 'Ako súvisí gravitácia s galaxiami?',
    startId: 'gravitacia',
    endId: 'galaxie',
  },
  {
    labelSk: 'Ako svetlo odhaľuje exoplanéty?',
    query: 'Ako súvisí svetlo s exoplanétami?',
    startId: 'svetlo',
    endId: 'exoplanety',
  },
  {
    labelSk: 'Ako súvisí všeobecná relativita s GPS?',
    query: 'Ako súvisí všeobecná relativita s GPS?',
    startId: 'vseobecna-relativita',
    endId: 'satelitna-navigacia-gps',
  },
];

const QUERY_SYNONYMS: Record<string, string[]> = {
  slnko: ['slnko', 'slnka', 'slnkom', 'slnku', 'slnecna hviezda'],
  'cierne-diery': ['cierna diera', 'ciernej diere', 'ciernou dierou', 'ciernych dier', 'cierne diery'],
  gravitacia: ['gravitacia', 'gravitacne', 'gravitaciou', 'gravitacie'],
  svetlo: ['svetlo', 'svetla', 'svetlom', 'ziarenie'],
  galaxie: ['galaxia', 'galaxie', 'galaxiami', 'galaxii'],
  exoplanety: ['exoplaneta', 'exoplanety', 'exoplanetami', 'exoplanet'],
  'vseobecna-relativita': ['vseobecna relativita', 'relativita', 'einstein'],
  'satelitna-navigacia-gps': ['gps', 'navigacia', 'satelitna navigacia'],
  'temna-hmota': ['temna hmota', 'tmava hmota', 'temnej hmoty'],
  'temna-energia': ['temna energia', 'tmava energia'],
  spektroskopia: ['spektroskopia', 'spektroskopiou', 'spektra', 'spektrum'],
  supernovy: ['supernova', 'supernovy', 'supernov'],
  'rozpinanie-vesmiru': ['rozpinanie', 'expanzia', 'hubblov'],
  astrobiologia: ['zivot', 'astrobiologia', 'zivota'],
};

export function scoreNodeSearch(node: ConceptNode, normalizedQuery: string): number {
  if (!normalizedQuery) return 0;
  const titleNorm = normalizeConceptText(node.titleSk);
  const subNorm = normalizeConceptText(node.subtitleSk);
  const kwNorm = normalizeConceptText(node.keywords.join(' '));
  const defNorm = normalizeConceptText(node.definitionSk);
  const simpleNorm = normalizeConceptText(node.simpleExplanationSk);
  const areaNorm = normalizeConceptText(CONCEPT_AREA_BY_ID[node.areaId]?.titleSk || '');

  if (titleNorm === normalizedQuery) return 150;
  if (titleNorm.startsWith(normalizedQuery)) return 110;
  if (titleNorm.includes(normalizedQuery)) return 85;
  if (kwNorm.includes(normalizedQuery)) return 65;
  if (subNorm.includes(normalizedQuery)) return 45;
  if (areaNorm.includes(normalizedQuery)) return 30;
  if (defNorm.includes(normalizedQuery) || simpleNorm.includes(normalizedQuery)) return 20;

  const tokens = normalizedQuery.split(' ').filter((t) => t.length >= 3);
  if (tokens.length > 0 && tokens.every((t) => `${titleNorm} ${kwNorm} ${defNorm}`.includes(t))) {
    return 18;
  }
  return 0;
}

export function resolveConceptSearchAndQuestions(
  rawQuery: string,
  nodes: ConceptNode[] = CONCEPT_MAP_NODES,
  relations: ConceptRelation[] = CONCEPT_MAP_RELATIONS
): RelationshipQueryMatch | null {
  const norm = normalizeConceptText(rawQuery);
  if (!norm) return null;

  // Detect concept mentions via synonyms + direct titles
  const detectedIds: { id: string; score: number; pos: number }[] = [];

  for (const node of nodes) {
    const aliases = [normalizeConceptText(node.titleSk), ...(QUERY_SYNONYMS[node.id] || [])];
    let bestPos = -1;
    let bestLen = 0;

    for (const alias of aliases) {
      if (!alias || alias.length < 3) continue;
      const idx = norm.indexOf(alias);
      if (idx !== -1 && alias.length > bestLen) {
        bestPos = idx;
        bestLen = alias.length;
      }
    }

    if (bestPos !== -1) {
      detectedIds.push({ id: node.id, score: bestLen + node.importance * 2, pos: bestPos });
    }
  }

  // Deduplicate ordered by appearance position in question
  detectedIds.sort((a, b) => a.pos - b.pos || b.score - a.score);
  const uniqueMentions: ConceptNode[] = [];
  const seen = new Set<string>();
  for (const item of detectedIds) {
    if (!seen.has(item.id) && CONCEPT_NODE_BY_ID[item.id]) {
      seen.add(item.id);
      uniqueMentions.push(CONCEPT_NODE_BY_ID[item.id]);
    }
  }

  // Check if query asks about a relationship (2+ detected entities, or relational question words)
  if (uniqueMentions.length >= 2) {
    const start = uniqueMentions[0];
    const end = uniqueMentions[1];
    const pathSteps = findShortestConceptPath(start.id, end.id, relations);
    const pathNodes = pathSteps.map((s) => s.node);
    const chainStr = pathNodes.map((n) => n.titleSk).join(' → ');
    const caveat = buildSpecialScientificCaveat(start.id, end.id);

    return {
      query: rawQuery,
      matchedNodes: uniqueMentions,
      pathNodes,
      pathSteps,
      summarySk: `Vedecká súvislosť (${pathNodes.length - 1} kroky): ${chainStr}.`,
      scientificCaveatSk: caveat,
    };
  }

  // Single concept / regular keyword search
  const scored = nodes
    .map((node) => ({ node, score: scoreNodeSearch(node, norm) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.node.importance - a.node.importance);

  const matched = scored.map((s) => s.node);
  return {
    query: rawQuery,
    matchedNodes: matched,
    pathNodes: [],
    pathSteps: [],
    summarySk:
      matched.length > 0
        ? `Nájdených ${matched.length} pojmov súvisiacich s dopytom „${rawQuery.trim()}“.`
        : `Nenašiel sa priamy pojem pre „${rawQuery.trim()}“. Skúste kľúčové slovo ako Slnko, gravitácia, čierne diery, svetlo alebo exoplanéty.`,
  };
}

export interface GraphVisibilityResult {
  visibleNodeIds: Set<string>;
  highlightedNodeIds: Set<string>;
  dimmedNodeIds: Set<string>;
  visibleEdgeIds: Set<string>;
  highlightedEdgeIds: Set<string>;
  pathNodeIds: Set<string>;
  pathEdgeIds: Set<string>;
}

export function computeGraphDisplayState({
  selectedNodeId,
  areaFilter,
  relationFilter,
  visibilityMode,
  activePathSteps,
  searchMatchIds,
  nodes = CONCEPT_MAP_NODES,
  relations = CONCEPT_MAP_RELATIONS,
}: {
  selectedNodeId: string | null;
  areaFilter: ConceptAreaId | 'all';
  relationFilter: RelationType | 'all';
  visibilityMode: ConceptVisibilityMode;
  activePathSteps: PathStep[];
  searchMatchIds?: Set<string>;
  nodes?: ConceptNode[];
  relations?: ConceptRelation[];
}): GraphVisibilityResult {
  const pathNodeIds = new Set(activePathSteps.map((s) => s.node.id));
  const pathEdgeIds = new Set(
    activePathSteps.map((s) => s.viaRelation?.id).filter((id): id is string => Boolean(id))
  );

  const areaMatchingIds = new Set(
    nodes
      .filter(
        (n) =>
          areaFilter === 'all' ||
          n.areaId === areaFilter ||
          n.secondaryAreaIds?.includes(areaFilter)
      )
      .map((n) => n.id)
  );

  const filteredRelations = relations.filter(
    (r) => relationFilter === 'all' || r.type === relationFilter
  );

  const focusedNeighborhood = selectedNodeId
    ? getNhopNeighborhood(
        selectedNodeId,
        visibilityMode === 'extended' ? 2 : 1,
        filteredRelations
      )
    : new Set<string>();

  const visibleNodeIds = new Set<string>();
  const highlightedNodeIds = new Set<string>();
  const dimmedNodeIds = new Set<string>();
  const visibleEdgeIds = new Set<string>();
  const highlightedEdgeIds = new Set<string>();

  if (visibilityMode === 'path' && pathNodeIds.size > 0) {
    // Show path nodes plus 1-hop context dimmed
    const contextNodes = new Set<string>(pathNodeIds);
    for (const pId of pathNodeIds) {
      for (const nId of getNhopNeighborhood(pId, 1, filteredRelations)) {
        contextNodes.add(nId);
      }
    }
    for (const n of nodes) {
      if (pathNodeIds.has(n.id)) {
        visibleNodeIds.add(n.id);
        highlightedNodeIds.add(n.id);
      } else if (contextNodes.has(n.id)) {
        visibleNodeIds.add(n.id);
        dimmedNodeIds.add(n.id);
      }
    }
    for (const r of filteredRelations) {
      if (pathEdgeIds.has(r.id)) {
        visibleEdgeIds.add(r.id);
        highlightedEdgeIds.add(r.id);
      } else if (visibleNodeIds.has(r.sourceId) && visibleNodeIds.has(r.targetId)) {
        visibleEdgeIds.add(r.id);
      }
    }
    return {
      visibleNodeIds,
      highlightedNodeIds,
      dimmedNodeIds,
      visibleEdgeIds,
      highlightedEdgeIds,
      pathNodeIds,
      pathEdgeIds,
    };
  }

  for (const n of nodes) {
    const inArea = areaMatchingIds.has(n.id);

    if ((visibilityMode === 'direct' || visibilityMode === 'extended') && selectedNodeId) {
      if (focusedNeighborhood.has(n.id)) {
        visibleNodeIds.add(n.id);
        if (n.id === selectedNodeId || getNhopNeighborhood(selectedNodeId, 1, filteredRelations).has(n.id)) {
          highlightedNodeIds.add(n.id);
        }
      }
      continue;
    }

    if (visibilityMode === 'area' && areaFilter !== 'all') {
      if (inArea) {
        visibleNodeIds.add(n.id);
        highlightedNodeIds.add(n.id);
      }
      continue;
    }

    // Default 'all' mode
    visibleNodeIds.add(n.id);

    if (searchMatchIds && searchMatchIds.size > 0) {
      if (searchMatchIds.has(n.id)) highlightedNodeIds.add(n.id);
      else dimmedNodeIds.add(n.id);
    } else if (areaFilter !== 'all') {
      if (inArea) highlightedNodeIds.add(n.id);
      else dimmedNodeIds.add(n.id);
    } else if (selectedNodeId) {
      if (focusedNeighborhood.has(n.id)) highlightedNodeIds.add(n.id);
      else dimmedNodeIds.add(n.id);
    } else {
      highlightedNodeIds.add(n.id);
    }
  }

  for (const r of filteredRelations) {
    if (!visibleNodeIds.has(r.sourceId) || !visibleNodeIds.has(r.targetId)) continue;
    visibleEdgeIds.add(r.id);

    const touchesSelected =
      Boolean(selectedNodeId) && (r.sourceId === selectedNodeId || r.targetId === selectedNodeId);
    const matchesSearch =
      Boolean(searchMatchIds && searchMatchIds.size > 0) &&
      (searchMatchIds!.has(r.sourceId) || searchMatchIds!.has(r.targetId));

    if (pathEdgeIds.has(r.id) || touchesSelected || matchesSearch) {
      highlightedEdgeIds.add(r.id);
    } else if (areaFilter !== 'all' && highlightedNodeIds.has(r.sourceId) && highlightedNodeIds.has(r.targetId)) {
      highlightedEdgeIds.add(r.id);
    } else if (!selectedNodeId && areaFilter === 'all' && (!searchMatchIds || searchMatchIds.size === 0)) {
      if (r.sourceId === 'vesmir' || r.targetId === 'vesmir' || r.strength === 3) {
        highlightedEdgeIds.add(r.id);
      }
    }
  }

  return {
    visibleNodeIds,
    highlightedNodeIds,
    dimmedNodeIds,
    visibleEdgeIds,
    highlightedEdgeIds,
    pathNodeIds,
    pathEdgeIds,
  };
}

export function describeRelationHumanSk(
  rel: ConceptRelation,
  perspectiveNodeId: string
): string {
  const meta = RELATION_TYPES_META[rel.type];
  const otherId = rel.sourceId === perspectiveNodeId ? rel.targetId : rel.sourceId;
  const otherTitle = CONCEPT_NODE_BY_ID[otherId]?.titleSk || otherId;
  return `${meta.labelSk}: ${otherTitle}`;
}

export function validateConceptGraph(
  nodes: ConceptNode[] = CONCEPT_MAP_NODES,
  relations: ConceptRelation[] = CONCEPT_MAP_RELATIONS
): {
  valid: boolean;
  errors: string[];
  nodeCount: number;
  edgeCount: number;
  crossAreaEdgesCount: number;
} {
  const errors: string[] = [];
  const nodeIds = new Set(nodes.map((n) => n.id));
  const degree = new Map<string, number>();
  for (const n of nodes) degree.set(n.id, 0);

  if (nodeIds.size !== nodes.length) {
    errors.push('Duplicate node IDs detected.');
  }
  if (!nodeIds.has('vesmir')) {
    errors.push('Missing central VESMÍR hub.');
  }

  let crossAreaEdgesCount = 0;
  const seenEdges = new Set<string>();
  const usedRelationTypes = new Set<RelationType>();

  for (const r of relations) {
    if (!nodeIds.has(r.sourceId)) errors.push(`Dangling sourceId: ${r.sourceId}`);
    if (!nodeIds.has(r.targetId)) errors.push(`Dangling targetId: ${r.targetId}`);
    if (r.sourceId === r.targetId) errors.push(`Self-loop edge on ${r.sourceId}`);
    if (seenEdges.has(r.id)) errors.push(`Duplicate edge id: ${r.id}`);
    seenEdges.add(r.id);
    usedRelationTypes.add(r.type);

    degree.set(r.sourceId, (degree.get(r.sourceId) || 0) + 1);
    degree.set(r.targetId, (degree.get(r.targetId) || 0) + 1);

    const sNode = CONCEPT_NODE_BY_ID[r.sourceId];
    const tNode = CONCEPT_NODE_BY_ID[r.targetId];
    if (sNode && tNode && sNode.areaId !== tNode.areaId) {
      crossAreaEdgesCount += 1;
    }
  }

  for (const n of nodes) {
    if ((degree.get(n.id) || 0) === 0) {
      errors.push(`Isolated node detected: ${n.id}`);
    }
  }

  // Ensure every single node is reachable from 'vesmir' (single connected component!)
  const reachable = new Set<string>(['vesmir']);
  const adj = getNeighborMap(relations);
  const queue = ['vesmir'];
  while (queue.length > 0) {
    const curr = queue.shift()!;
    for (const edge of adj.get(curr) || []) {
      if (!reachable.has(edge.nodeId)) {
        reachable.add(edge.nodeId);
        queue.push(edge.nodeId);
      }
    }
  }
  if (reachable.size !== nodes.length) {
    const unreached = nodes.filter((n) => !reachable.has(n.id)).map((n) => n.id);
    errors.push(`Unreachable nodes from vesmir: ${unreached.join(', ')}`);
  }

  const requiredRelationTypes: RelationType[] = [
    'suvisi-s',
    'je-sucastou',
    'vznika-posobenim',
    'ovplyvnuje',
    'je-prikladom',
    'vysvetluje',
    'vyzaduje-znalost',
    'pozoruje-sa-pomocou',
  ];
  for (const rt of requiredRelationTypes) {
    if (!usedRelationTypes.has(rt)) {
      errors.push(`Unused relation type: ${rt}`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    nodeCount: nodes.length,
    edgeCount: relations.length,
    crossAreaEdgesCount,
  };
}
