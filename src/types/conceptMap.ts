import { AcademyDiagramType } from './academy';
import { SimulationId } from '../components/academy/AcademyInteractiveSimulations';

export type ConceptAreaId =
  | 'vesmir'
  | 'zaklady-astronomie'
  | 'slnecna-sustava'
  | 'slnko-a-hviezdy'
  | 'galaxie'
  | 'kozmologia'
  | 'astrofyzika'
  | 'pozorovacia-astronomia'
  | 'astronomicke-pristroje'
  | 'vesmirne-technologie'
  | 'zivot-vo-vesmire';

export type RelationType =
  | 'suvisi-s'
  | 'je-sucastou'
  | 'vznika-posobenim'
  | 'ovplyvnuje'
  | 'je-prikladom'
  | 'vysvetluje'
  | 'vyzaduje-znalost'
  | 'pozoruje-sa-pomocou';

export type ScientificNature =
  | 'priama-fyzikalna'
  | 'tematicka-podobnost'
  | 'pricinny-vztah'
  | 'historicka-suvislost'
  | 'teoreticka-zavislost';

export type ConceptVisibilityMode = 'all' | 'direct' | 'extended' | 'area' | 'path';

export interface ConceptAreaMeta {
  id: ConceptAreaId;
  order: number;
  titleSk: string;
  shortTitleSk: string;
  descriptionSk: string;
  color: string;
  glowColor: string;
  icon: string;
}

export interface RelationTypeMeta {
  id: RelationType;
  labelSk: string;
  shortLabelSk: string;
  descriptionSk: string;
  color: string;
  dashPattern?: string;
}

export interface ConceptSourceLink {
  label: string;
  url: string;
}

export interface ConceptNode {
  id: string;
  titleSk: string;
  subtitleSk: string;
  areaId: ConceptAreaId;
  secondaryAreaIds?: ConceptAreaId[];
  isCentralHub?: boolean;
  isAreaHub?: boolean;
  isKeyHub?: boolean;
  importance: 1 | 2 | 3; // 3 = central/major hub, 2 = core concept, 1 = detailed concept
  definitionSk: string;
  simpleExplanationSk: string;
  scientificNoteSk?: string;
  uncertaintyWarningSk?: string;
  formulas?: { nameSk: string; expression: string }[];
  diagramType?: AcademyDiagramType;
  examplesSk: string[];
  keywords: string[];
  encyclopediaIds: string[];
  lessonIds: number[];
  simulationIds: SimulationId[];
  sources: ConceptSourceLink[];
}

export interface ConceptRelation {
  id: string;
  sourceId: string;
  targetId: string;
  type: RelationType;
  scientificNature: ScientificNature;
  explanationSk: string;
  strength: 1 | 2 | 3; // 3 = fundamental physical link
  uncertainNoteSk?: string;
}

export interface PositionedConceptNode extends ConceptNode {
  x: number;
  y: number;
  vx?: number;
  vy?: number;
}

export interface PathStep {
  node: ConceptNode;
  viaRelation?: ConceptRelation;
  direction?: 'forward' | 'reverse';
}

export interface RelationshipQueryMatch {
  query: string;
  matchedNodes: ConceptNode[];
  pathNodes: ConceptNode[];
  pathSteps: PathStep[];
  summarySk: string;
  scientificCaveatSk?: string;
}
