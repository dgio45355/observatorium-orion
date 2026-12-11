import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONCEPT_AREAS,
  CONCEPT_MAP_NODES,
  CONCEPT_NODE_BY_ID,
} from '../data/academy/conceptMapData';
import {
  ENCYCLOPEDIA_ARTICLES,
  resolveEncyclopediaArticleId,
} from '../data/encyclopediaDatabase';
import { ACADEMY_LESSONS } from '../data/academyData';
import { ACADEMY_SIMULATIONS } from '../components/academy/AcademyInteractiveSimulations';
import { buildAppHash, parseAppLocation } from './appRouting';
import {
  computeConceptGraphLayout,
  computeGraphDisplayState,
  findShortestConceptPath,
  getNeighborMap,
  resolveConceptSearchAndQuestions,
  validateConceptGraph,
} from './conceptMapEngine';

test('Concept Map Integrity: 10 areas, central VESMÍR hub, zero isolated nodes, and dense cross-domain links', () => {
  const result = validateConceptGraph();
  assert.equal(result.valid, true, `Validation errors: ${result.errors.join('; ')}`);
  assert.ok(result.nodeCount >= 80, `Expected >= 80 concepts, got ${result.nodeCount}`);
  assert.ok(result.edgeCount >= 160, `Expected >= 160 edges, got ${result.edgeCount}`);
  assert.ok(
    result.crossAreaEdgesCount >= 55,
    `Expected >= 55 cross-area edges, got ${result.crossAreaEdgesCount}`
  );

  // Check central hub + all 10 required domains exist
  const areaIds = new Set(CONCEPT_AREAS.map((a) => a.id));
  const expectedAreas = [
    'vesmir',
    'zaklady-astronomie',
    'slnecna-sustava',
    'slnko-a-hviezdy',
    'galaxie',
    'kozmologia',
    'astrofyzika',
    'pozorovacia-astronomia',
    'astronomicke-pristroje',
    'vesmirne-technologie',
    'zivot-vo-vesmire',
  ] as const;
  for (const id of expectedAreas) {
    assert.ok(areaIds.has(id), `Missing domain ${id}`);
    assert.ok(CONCEPT_NODE_BY_ID[id], `Missing hub node ${id}`);
  }
});

test('Mandatory Scientific Clusters: Gravitácia, Slnko, Čierne diery, Svetlo, Galaxie, Exoplanéty are cross-connected', () => {
  const adj = getNeighborMap();
  const neighborsOf = (id: string) => new Set((adj.get(id) || []).map((e) => e.nodeId));

  for (const req of [
    'obezne-drahy',
    'pohyb-mesiaca',
    'vznik-hviezd',
    'cierne-diery',
    'gravitacne-sosovkovanie',
    'galaxie',
    'vseobecna-relativita',
    'gravitacne-vlny',
  ]) {
    assert.ok(neighborsOf('gravitacia').has(req), `gravitacia missing link to ${req}`);
  }

  for (const req of [
    'hviezdy',
    'jadrova-fuzia',
    'svetlo',
    'slnecny-vietor',
    'slnecne-zatmenie',
    'magneticke-pole-slnka',
    'slnecna-sustava',
    'fotosfera-korona',
  ]) {
    assert.ok(neighborsOf('slnko').has(req), `slnko missing link to ${req}`);
  }

  for (const req of [
    'gravitacia',
    'vseobecna-relativita',
    'horizont-udalosti',
    'neutronove-hviezdy',
    'supernovy',
    'akrecny-disk',
    'gravitacne-vlny',
    'galaxie',
  ]) {
    assert.ok(neighborsOf('cierne-diery').has(req), `cierne-diery missing link to ${req}`);
  }

  for (const req of [
    'elektromagneticke-spektrum',
    'vlnova-dlzka',
    'frekvencia',
    'fotony',
    'spektroskopia',
    'dopplerov-jav',
    'cerveny-posun',
    'teleskopy',
  ]) {
    assert.ok(neighborsOf('svetlo').has(req), `svetlo missing link to ${req}`);
  }

  for (const req of [
    'mliecna-cesta',
    'hviezdy',
    'medzihviezdny-plyn',
    'temna-hmota',
    'cierne-diery',
    'gravitacia',
    'galakticke-zoskupenia',
    'rozpinanie-vesmiru',
  ]) {
    assert.ok(neighborsOf('galaxie').has(req), `galaxie missing link to ${req}`);
  }

  for (const req of [
    'hviezdy',
    'planetarne-sustavy',
    'tranzitna-metoda',
    'radialna-rychlost',
    'spektroskopia',
    'obyvatelna-zona',
    'astrobiologia',
  ]) {
    assert.ok(neighborsOf('exoplanety').has(req), `exoplanety missing link to ${req}`);
  }
});

test('Cross-App Integration: all linked encyclopedia objects, lessons, and simulations exist', () => {
  const validEncIds = new Set(ENCYCLOPEDIA_ARTICLES.map((a) => a.id));
  const validLessonIds = new Set(ACADEMY_LESSONS.map((l) => l.id));
  const validSimIds = new Set(ACADEMY_SIMULATIONS.map((s) => s.id));

  for (const node of CONCEPT_MAP_NODES) {
    for (const encId of node.encyclopediaIds) {
      const resolved = resolveEncyclopediaArticleId(encId);
      assert.ok(validEncIds.has(resolved), `Node ${node.id} references missing encyclopedia ${encId}`);
    }
    for (const lId of node.lessonIds) {
      assert.ok(validLessonIds.has(lId), `Node ${node.id} references missing lesson ${lId}`);
    }
    for (const sId of node.simulationIds) {
      assert.ok(validSimIds.has(sId), `Node ${node.id} references missing simulation ${sId}`);
    }
  }
});

test('Causal Query & Shortest Path: explains Sun vs Black Hole link with honest stellar mass caveat', () => {
  const res = resolveConceptSearchAndQuestions('Ako súvisí Slnko s čiernou dierou?');
  assert.ok(res);
  assert.ok(res.pathNodes.length >= 3, 'Expected multi-step path between Sun and Black Holes');
  assert.equal(res.pathNodes[0].id, 'slnko');
  assert.equal(res.pathNodes[res.pathNodes.length - 1].id, 'cierne-diery');
  assert.ok(
    res.scientificCaveatSk && res.scientificCaveatSk.includes('biely trpaslík'),
    'Expected honest scientific caveat clarifying Sun becomes a white dwarf, not a black hole'
  );

  const directPath = findShortestConceptPath('svetlo', 'exoplanety');
  assert.ok(directPath.length >= 2 && directPath.length <= 4);
});

test('Deterministic Layout & Filtering: zero label box overlaps and accurate visibility modes', () => {
  const ptsA = computeConceptGraphLayout();
  const ptsB = computeConceptGraphLayout();
  assert.deepEqual(
    ptsA.map((p) => ({ id: p.id, x: p.x, y: p.y })),
    ptsB.map((p) => ({ id: p.id, x: p.x, y: p.y }))
  );

  for (let i = 0; i < ptsA.length; i++) {
    for (let j = i + 1; j < ptsA.length; j++) {
      const dx = Math.abs(ptsA[i].x - ptsA[j].x);
      const dy = Math.abs(ptsA[i].y - ptsA[j].y);
      assert.equal(
        dx < 165 && dy < 62,
        false,
        `Overlapping node boxes: ${ptsA[i].id} and ${ptsA[j].id} (${dx}x${dy})`
      );
    }
  }

  const directView = computeGraphDisplayState({
    selectedNodeId: 'slnko',
    areaFilter: 'all',
    relationFilter: 'all',
    visibilityMode: 'direct',
    activePathSteps: [],
  });
  assert.ok(directView.visibleNodeIds.has('slnko'));
  assert.ok(directView.visibleNodeIds.has('jadrova-fuzia'));
  assert.equal(directView.visibleNodeIds.has('temna-energia'), false);

  // Route round-trip check
  const hash = buildAppHash('orion-academy', {
    academySection: 'concept-map',
    academyConceptId: 'gravitacia',
  });
  assert.equal(hash, '#orion-academy/concept-map?pojem=gravitacia');
  assert.deepEqual(parseAppLocation(hash), {
    page: 'orion-academy',
    academySection: 'concept-map',
    academyConceptId: 'gravitacia',
  });
});
