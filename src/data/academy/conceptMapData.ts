import { CONCEPT_AREAS, CONCEPT_MAP_NODES, RELATION_TYPES_META } from './conceptMapNodes';
import { CONCEPT_MAP_RELATIONS } from './conceptMapRelations';
import { ConceptAreaId, ConceptAreaMeta, ConceptNode, ConceptRelation } from '../../types/conceptMap';

export { CONCEPT_AREAS, CONCEPT_MAP_NODES, CONCEPT_MAP_RELATIONS, RELATION_TYPES_META };

export const CONCEPT_NODE_BY_ID: Record<string, ConceptNode> = Object.fromEntries(
  CONCEPT_MAP_NODES.map((n) => [n.id, n])
);

export const CONCEPT_AREA_BY_ID: Record<ConceptAreaId, ConceptAreaMeta> = Object.fromEntries(
  CONCEPT_AREAS.map((a) => [a.id, a])
) as Record<ConceptAreaId, ConceptAreaMeta>;

export function getConceptRelationsForNode(nodeId: string): {
  relation: ConceptRelation;
  otherNode: ConceptNode;
  direction: 'outgoing' | 'incoming';
}[] {
  const results: {
    relation: ConceptRelation;
    otherNode: ConceptNode;
    direction: 'outgoing' | 'incoming';
  }[] = [];

  for (const rel of CONCEPT_MAP_RELATIONS) {
    if (rel.sourceId === nodeId && CONCEPT_NODE_BY_ID[rel.targetId]) {
      results.push({
        relation: rel,
        otherNode: CONCEPT_NODE_BY_ID[rel.targetId],
        direction: 'outgoing',
      });
    } else if (rel.targetId === nodeId && CONCEPT_NODE_BY_ID[rel.sourceId]) {
      results.push({
        relation: rel,
        otherNode: CONCEPT_NODE_BY_ID[rel.sourceId],
        direction: 'incoming',
      });
    }
  }
  return results;
}
