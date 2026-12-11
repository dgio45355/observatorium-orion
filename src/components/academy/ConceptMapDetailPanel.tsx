import React, { useMemo } from 'react';
import {
  CONCEPT_AREA_BY_ID,
  RELATION_TYPES_META,
  getConceptRelationsForNode,
} from '../../data/academy/conceptMapData';
import { ACADEMY_LESSONS } from '../../data/academyData';
import {
  ENCYCLOPEDIA_ARTICLES,
  resolveEncyclopediaArticleId,
} from '../../data/encyclopediaDatabase';
import { AcademyDiagramRenderer } from './AcademyDiagramRenderer';
import { ACADEMY_SIMULATIONS, SimulationId } from './AcademyInteractiveSimulations';
import { ConceptNode, RelationType } from '../../types/conceptMap';
import { NavigateFn } from '../../types/navigation';

interface ConceptMapDetailPanelProps {
  node: ConceptNode;
  onSelectNode: (nodeId: string) => void;
  onOpenSimulation: (simId: SimulationId) => void;
  onNavigate: NavigateFn;
}

const SCIENTIFIC_NATURE_LABELS: Record<string, string> = {
  'priama-fyzikalna': 'Priama fyzikálna súvislosť',
  'tematicka-podobnost': 'Tematická súvislosť',
  'pricinny-vztah': 'Príčinný vzťah',
  'historicka-suvislost': 'Historická / observačná súvislosť',
  'teoreticka-zavislost': 'Matematická alebo teoretická závislosť',
};

export function ConceptMapDetailPanel({
  node,
  onSelectNode,
  onOpenSimulation,
  onNavigate,
}: ConceptMapDetailPanelProps) {
  const areaMeta = CONCEPT_AREA_BY_ID[node.areaId];
  const relations = useMemo(() => getConceptRelationsForNode(node.id), [node.id]);

  const relationsByType = useMemo(() => {
    const groups = new Map<RelationType, typeof relations>();
    for (const item of relations) {
      const list = groups.get(item.relation.type) || [];
      list.push(item);
      groups.set(item.relation.type, list);
    }
    return Array.from(groups.entries());
  }, [relations]);

  const encyclopediaMatches = useMemo(() => {
    const articleMap = new Map(ENCYCLOPEDIA_ARTICLES.map((a) => [a.id, a]));
    return node.encyclopediaIds
      .map((rawId) => articleMap.get(resolveEncyclopediaArticleId(rawId)))
      .filter((a): a is NonNullable<typeof a> => Boolean(a));
  }, [node.encyclopediaIds]);

  const lessonMatches = useMemo(() => {
    return node.lessonIds
      .map((id) => ACADEMY_LESSONS.find((l) => l.id === id))
      .filter((l): l is NonNullable<typeof l> => Boolean(l));
  }, [node.lessonIds]);

  const simulationMatches = useMemo(() => {
    return node.simulationIds
      .map((id) => ACADEMY_SIMULATIONS.find((s) => s.id === id))
      .filter((s): s is NonNullable<typeof s> => Boolean(s));
  }, [node.simulationIds]);

  return (
    <aside
      aria-label={`Detail pojmu ${node.titleSk}`}
      className="bg-[#0D1323] border border-[#1E293B] rounded-2xl p-5 flex flex-col gap-5 max-h-[700px] overflow-y-auto"
    >
      {/* Header */}
      <div className="flex flex-col gap-2 border-b border-white/10 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
          <span
            className="font-semibold uppercase tracking-wider"
            style={{ color: areaMeta?.color || '#F59E0B' }}
          >
            {areaMeta?.titleSk || 'Vesmír'}
          </span>
          <span className="text-slate-400 tabular-nums">
            {relations.length} prepojení
          </span>
        </div>

        <h3 className="text-xl font-bold text-white leading-tight">{node.titleSk}</h3>
        <p className="text-xs font-mono text-[#38BDF8]">{node.subtitleSk}</p>
      </div>

      {/* Uncertainty or Critical Scientific Caveat Banner */}
      {node.uncertaintyWarningSk && (
        <div className="bg-[#1A132A] border border-[#A855F7]/50 rounded-xl p-3.5 text-xs text-slate-200 leading-relaxed flex flex-col gap-1">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#C084FC] font-semibold">
            Vedecká neistota / hypotéza
          </span>
          <p>{node.uncertaintyWarningSk}</p>
        </div>
      )}

      {node.scientificNoteSk && (
        <div className="bg-[#1A160B] border border-[#F59E0B]/45 rounded-xl p-3.5 text-xs text-amber-100 leading-relaxed flex flex-col gap-1">
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#F59E0B] font-semibold">
            Vedecké upresnenie
          </span>
          <p>{node.scientificNoteSk}</p>
        </div>
      )}

      {/* Technical Definition + Plain-Language Explanation */}
      <div className="flex flex-col gap-3">
        <div className="bg-[#060913] border border-[#1E293B] rounded-xl p-3.5 flex flex-col gap-1.5">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#F59E0B]">
            Odborná definícia
          </span>
          <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">{node.definitionSk}</p>
        </div>

        <div className="bg-[#081226] border border-[#38BDF8]/30 rounded-xl p-3.5 flex flex-col gap-1.5">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#38BDF8]">
            Jednoduché vysvetlenie
          </span>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{node.simpleExplanationSk}</p>
        </div>
      </div>

      {/* Embedded Reusable Scientific Schematic */}
      {node.diagramType && (
        <div className="flex flex-col gap-1.5">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
            Vedecká schéma
          </span>
          <AcademyDiagramRenderer type={node.diagramType} compact />
          <span className="text-[11px] font-mono text-slate-400">
            Schéma k pojmu {node.titleSk}
          </span>
        </div>
      )}

      {/* Formulas */}
      {node.formulas && node.formulas.length > 0 && (
        <div className="bg-[#060913] border border-[#1E293B] rounded-xl p-3.5 flex flex-col gap-2">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#38BDF8]">
            Kľúčové fyzikálne vzťahy
          </span>
          {node.formulas.map((f, idx) => (
            <div key={idx} className="flex flex-col gap-0.5">
              <span className="text-[11px] text-slate-400">{f.nameSk}</span>
              <code className="text-xs font-mono tabular-nums text-[#FBBF24] break-words">
                {f.expression}
              </code>
            </div>
          ))}
        </div>
      )}

      {/* Grouped Connected Concepts (Interactive Hops) */}
      <div className="flex flex-col gap-3 border-t border-white/10 pt-4">
        <span className="text-[11px] font-mono uppercase tracking-wider text-[#F59E0B] font-semibold">
          Prepojené pojmy v sieti ({relations.length})
        </span>

        {relationsByType.map(([relType, items]) => {
          const meta = RELATION_TYPES_META[relType];
          return (
            <div key={relType} className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2 text-[11px] font-mono" style={{ color: meta.color }}>
                <span className="w-2.5 h-0.5 rounded-full" style={{ backgroundColor: meta.color }} />
                <span className="font-semibold">{meta.labelSk}</span>
              </div>

              <div className="flex flex-col gap-1.5">
                {items.map(({ relation, otherNode }) => (
                  <button
                    key={relation.id}
                    type="button"
                    onClick={() => onSelectNode(otherNode.id)}
                    className="text-left bg-[#060913] hover:bg-[#111B33] border border-[#1E293B] hover:border-[#F59E0B]/60 rounded-xl px-3 py-2 cursor-pointer transition-colors flex flex-col gap-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-white">{otherNode.titleSk}</span>
                      <span className="text-[10px] font-mono text-slate-400 shrink-0">
                        Prejsť →
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-snug">{relation.explanationSk}</p>
                    <span className="text-[10px] font-mono text-slate-500">
                      {SCIENTIFIC_NATURE_LABELS[relation.scientificNature] || relation.scientificNature}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Examples & Direct Links to Existing Encyclopedia */}
      {(node.examplesSk.length > 0 || encyclopediaMatches.length > 0) && (
        <div className="flex flex-col gap-2.5 border-t border-white/10 pt-4">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#38BDF8] font-semibold">
            Príklady & objekty v Encyklopédii
          </span>
          {node.examplesSk.length > 0 && (
            <ul className="list-disc list-inside text-xs text-slate-300 space-y-1">
              {node.examplesSk.map((ex, i) => (
                <li key={i}>{ex}</li>
              ))}
            </ul>
          )}
          {encyclopediaMatches.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {encyclopediaMatches.map((art) => (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => onNavigate('encyklopedia', { encyclopediaArticleId: art.id })}
                  className="px-2.5 py-1.5 rounded-lg bg-[#060913] border border-[#38BDF8]/35 hover:border-[#38BDF8] text-xs text-[#E0F2FE] cursor-pointer transition-colors inline-flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-[14px] text-[#38BDF8]" aria-hidden="true">
                    menu_book
                  </span>
                  <span>{art.name.sk}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Linked Orion Academy Lessons & Simulations */}
      {(lessonMatches.length > 0 || simulationMatches.length > 0) && (
        <div className="flex flex-col gap-2.5 border-t border-white/10 pt-4">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#F59E0B] font-semibold">
            Štúdium v Orion Academy
          </span>

          {lessonMatches.length > 0 && (
            <div className="flex flex-col gap-1.5">
              {lessonMatches.map((lesson) => (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => onNavigate('lesson-detail', { lessonId: lesson.id })}
                  className="text-left px-3 py-2 rounded-xl bg-[#060913] border border-[#F59E0B]/35 hover:border-[#F59E0B] text-xs text-slate-100 cursor-pointer flex items-center justify-between gap-2 transition-colors"
                >
                  <span className="truncate">
                    <strong className="text-[#F59E0B] font-mono">L{lesson.id}:</strong> {lesson.title.sk}
                  </span>
                  <span className="material-symbols-outlined text-[15px] text-[#F59E0B] shrink-0" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              ))}
            </div>
          )}

          {simulationMatches.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {simulationMatches.map((sim) => (
                <button
                  key={sim.id}
                  type="button"
                  onClick={() => onOpenSimulation(sim.id)}
                  className="px-3 py-1.5 rounded-xl bg-[#10203A] border border-[#38BDF8]/45 hover:border-[#38BDF8] text-xs text-[#38BDF8] font-medium cursor-pointer inline-flex items-center gap-1.5 transition-colors"
                >
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                    science
                  </span>
                  <span>Simulácia: {sim.titleSk}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Scientific Sources */}
      {node.sources.length > 0 && (
        <div className="flex flex-col gap-1.5 border-t border-white/10 pt-3">
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
            Vedecké zdroje
          </span>
          <div className="flex flex-wrap gap-3">
            {node.sources.map((src) => (
              <a
                key={src.label}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#38BDF8] hover:underline inline-flex items-center gap-1"
              >
                <span>{src.label}</span>
                <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                  open_in_new
                </span>
              </a>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}
