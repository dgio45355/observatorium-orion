import {
  AcademyLesson,
  AcademyPracticalTarget,
  AcademyQuizQuestion,
} from '../types/academy';
import { BilingualText } from '../types/encyclopedia';

export interface CompactQuizItem {
  qSk: string;
  qEn: string;
  correctSk: string;
  correctEn: string;
  wrongSk: [string, string, string];
  wrongEn: [string, string, string];
  expSk: string;
  expEn: string;
}

export interface CompactLessonSpec {
  id: number;
  courseId: number;
  titleSk: string;
  titleEn: string;
  introSk: string;
  introEn: string;
  objectivesSk: [string, string, string];
  objectivesEn: [string, string, string];
  contentSk: string;
  contentEn: string;
  uncertaintySk?: string;
  uncertaintyEn?: string;
  isSolarSafetyRequired?: boolean;
  terms: Array<{
    termSk: string;
    termEn: string;
    defSk: string;
    defEn: string;
  }>;
  factsSk: [string, string];
  factsEn: [string, string];
  taskSk: string;
  taskEn: string;
  taskTarget: AcademyPracticalTarget;
  summarySk: string;
  summaryEn: string;
  nextSk: string;
  nextEn: string;
  quiz: [CompactQuizItem, CompactQuizItem, CompactQuizItem];
}

/**
 * Deterministicky umiestni správnu odpoveď na rôzne pozície (0, 1, 2, 3),
 * aby žiadny kurz ani celá akadémia nemali nevyvážený vzor správnych odpovedí.
 */
export function buildBalancedQuizQuestion(
  item: CompactQuizItem,
  seed: number,
  lessonRefId?: number
): AcademyQuizQuestion {
  const correctSlot = ((seed * 3 + Math.floor(seed / 4)) % 4 + 4) % 4;
  const options: BilingualText[] = new Array(4);
  options[correctSlot] = { sk: item.correctSk, en: item.correctEn };

  let wrongCursor = 0;
  for (let i = 0; i < 4; i++) {
    if (i === correctSlot) continue;
    options[i] = {
      sk: item.wrongSk[wrongCursor],
      en: item.wrongEn[wrongCursor],
    };
    wrongCursor += 1;
  }

  return {
    question: { sk: item.qSk, en: item.qEn },
    options,
    correctIndex: correctSlot,
    explanation: { sk: item.expSk, en: item.expEn },
    ...(lessonRefId ? { lessonRefId } : {}),
  };
}

export function buildRichLesson(spec: any): AcademyLesson {
  if (spec.title && typeof spec.title === 'object' && spec.content && typeof spec.content === 'object') {
    return spec as AcademyLesson;
  }
  return {
    id: spec.id,
    courseId: spec.courseId,
    title: { sk: spec.titleSk, en: spec.titleEn },
    intro: { sk: spec.introSk, en: spec.introEn },
    objectives: (spec.objectivesSk || []).map((sk: string, idx: number) => ({
      sk,
      en: spec.objectivesEn ? spec.objectivesEn[idx] : sk,
    })),
    content: { sk: spec.contentSk, en: spec.contentEn },
    ...(spec.uncertaintySk && spec.uncertaintyEn
      ? { uncertaintyNote: { sk: spec.uncertaintySk, en: spec.uncertaintyEn } }
      : {}),
    ...(spec.isSolarSafetyRequired ? { isSolarSafetyRequired: true } : {}),
    terms: (spec.terms || []).map((t: any) => ({
      term: t.term || { sk: t.termSk, en: t.termEn },
      definition: t.definition || { sk: t.defSk, en: t.defEn },
    })),
    facts: (spec.factsSk || []).map((sk: string, idx: number) => ({
      sk,
      en: spec.factsEn ? spec.factsEn[idx] : sk,
    })),
    practicalTask: { sk: spec.practicalTaskSk || spec.taskSk, en: spec.practicalTaskEn || spec.taskEn },
    practicalTaskTarget: spec.practicalTaskTarget || spec.taskTarget,
    summary: { sk: spec.summarySk, en: spec.summaryEn },
    ...(spec.nextSk ? { nextConnection: { sk: spec.nextSk, en: spec.nextEn } } : {}),
    quiz: (spec.quiz || []).map((q: any, idx: number) => {
      if (q.question && q.options) {
        return q;
      }
      return buildBalancedQuizQuestion(q, spec.id * 3 + idx, spec.id);
    }),
  };
}
