/**
 * Jadro Digitálneho planetária Orion Academy (1. fáza):
 * - 5 vzdelávacích úrovní (Objaviteľ -> Expert)
 * - Mapovanie všetkých 10 kurzov a 100 lekcií + vesmírne misie
 * - Vizuálna mapa vedomostí (uzly, prepojenia, odomykanie)
 * - Multi-škálová Mapa vesmíru (Zem -> Slnečná sústava -> Mliečna cesta -> Galaxie)
 * - Jednotné vyhľadávanie naprieč kurzami, encyklopédiou (1 006 objektov), vzorcami a simuláciami
 * - Export a validovaná obnova (backup/restore) študijného pokroku v JSON
 */

import { ACADEMY_COURSES, ACADEMY_LESSONS } from '../data/academyData';
import { ACADEMY_STUDY_FIELDS } from '../data/academy/fields';
import { ACADEMY_FORMULA_COLLECTION, ACADEMY_GLOSSARY_ITEMS } from '../data/academy/libraryData';
import { ENCYCLOPEDIA_ARTICLES } from '../data/encyclopediaDatabase';
import { AcademyV2State, UserAcademyProgress } from '../types/academy';
import { searchEncyclopediaSmart, normalizeTextForSearch } from './orionAiKnowledge';
import { ACADEMY_PASS_THRESHOLD } from './academyLogic';

export type PlanetariumSimId =
  | 'solar-system'
  | 'earth-moon-eclipses'
  | 'stellar-evolution'
  | 'galaxies-black-holes'
  | 'exoplanets'
  | 'gravity-relativity';

export interface LearningLevelDefinition {
  level: 1 | 2 | 3 | 4 | 5;
  id: string;
  nameSk: string;
  subtitleSk: string;
  descriptionSk: string;
  courseIds: number[];
  minCompletedLessonsToUnlock: number;
  icon: string;
  accentHex: string;
}

export const ACADEMY_LEARNING_LEVELS: LearningLevelDefinition[] = [
  {
    level: 1,
    id: 'objavitel',
    nameSk: '1. Objaviteľ',
    subtitleSk: 'Základy astronómie, orientácia na oblohe a prvé pozorovania',
    descriptionSk:
      'Vstupná etapa pre každého pozorovateľa. Naučíte sa orientovať medzi súhvezdiami nad Arnutovcami, chápať pohyby Zeme a používať prvé meracie jednotky.',
    courseIds: [1, 2],
    minCompletedLessonsToUnlock: 0,
    icon: 'explore',
    accentHex: '#38BDF8',
  },
  {
    level: 2,
    id: 'prieskumnik',
    nameSk: '2. Prieskumník',
    subtitleSk: 'Slnečná sústava, kozmické misie a výskum planét',
    descriptionSk:
      'Prehliadka planét, mesiacov, komét a robotických misií do vesmíru vrátane teleskopov Hubble a JWST.',
    courseIds: [3, 10],
    minCompletedLessonsToUnlock: 5,
    icon: 'rocket_launch',
    accentHex: '#F59E0B',
  },
  {
    level: 3,
    id: 'astronom',
    nameSk: '3. Astronóm',
    subtitleSk: 'Slnko, hlboký vesmír a praktická práca s ďalekohľadom',
    descriptionSk:
      'Praktická pozorovacia astronómia s reflektorom 130/650 EQ3, hmloviny, hviezdokopy a vesmírne počasie.',
    courseIds: [4, 6, 9],
    minCompletedLessonsToUnlock: 15,
    icon: 'visibility',
    accentHex: '#FBBF24',
  },
  {
    level: 4,
    id: 'vyskumnik',
    nameSk: '4. Výskumník',
    subtitleSk: 'Vývoj hviezd, galaxie a fyzikálna kozmológia',
    descriptionSk:
      'Hĺbkové štúdium astrofyziky: H-R diagram, jadrová fúzia, červený posun a štruktúra galaxií.',
    courseIds: [5, 7],
    minCompletedLessonsToUnlock: 30,
    icon: 'auto_awesome',
    accentHex: '#818CF8',
  },
  {
    level: 5,
    id: 'expert',
    nameSk: '5. Expert',
    subtitleSk: 'Extrémny vesmír, čierne diery, exoplanéty a vedecké projekty',
    descriptionSk:
      'Najvyššia úroveň Akadémie Orion venovaná relativite, čiernym dieram, detekcii exoplanét a vlastnému výskumu.',
    courseIds: [8],
    minCompletedLessonsToUnlock: 45,
    icon: 'biotech',
    accentHex: '#34D399',
  },
];

export interface CourseMissionMeta {
  courseId: number;
  level: 1 | 2 | 3 | 4 | 5;
  missionCode: string;
  missionTitleSk: string;
  missionBriefSk: string;
  simId: PlanetariumSimId;
  featuredEncyclopediaIds: string[];
  recommendedMinutesPerLesson: number;
}

export const COURSE_MISSION_MAP: Record<number, CourseMissionMeta> = {
  1: {
    courseId: 1,
    level: 1,
    missionCode: 'MISIA-01',
    missionTitleSk: 'Misia: Brána do kozmických mierok',
    missionBriefSk: 'Zmerajte vzdialenosti v AU, svetelných rokoch a rozlíšte základné triedy vesmírnych objektov.',
    simId: 'solar-system',
    featuredEncyclopediaIds: ['slnko', 'zem', 'mesiac'],
    recommendedMinutesPerLesson: 12,
  },
  2: {
    courseId: 2,
    level: 1,
    missionCode: 'MISIA-02',
    missionTitleSk: 'Misia: Kompas nočnej oblohy nad Spišom',
    missionBriefSk: 'Zorientujte sa podľa Polárky a pochopte ročné obdobia, zatmenia a ekvatoriálne súradnice.',
    simId: 'earth-moon-eclipses',
    featuredEncyclopediaIds: ['zem', 'mesiac', 'orion', 'ursa-major'],
    recommendedMinutesPerLesson: 14,
  },
  3: {
    courseId: 3,
    level: 2,
    missionCode: 'MISIA-03',
    missionTitleSk: 'Misia: Veľká prehliadka planét a mesiacov',
    missionBriefSk: 'Porovnajte terestriálne svety a plynné obry pomocou 3D planetária a Keplerových zákonov.',
    simId: 'solar-system',
    featuredEncyclopediaIds: ['merkur', 'venusa', 'mars', 'jupiter', 'saturn'],
    recommendedMinutesPerLesson: 15,
  },
  4: {
    courseId: 4,
    level: 3,
    missionCode: 'MISIA-04',
    missionTitleSk: 'Misia: Slnečný vietor a polárne žiary',
    missionBriefSk: 'Analyzujte slnečnú aktivitu, erupcie a bezpečné pozorovanie Slnka certifikovaným filtrom.',
    simId: 'stellar-evolution',
    featuredEncyclopediaIds: ['slnko', 'zem'],
    recommendedMinutesPerLesson: 15,
  },
  5: {
    courseId: 5,
    level: 4,
    missionCode: 'MISIA-05',
    missionTitleSk: 'Misia: Od hmlovín po supernovy',
    missionBriefSk: 'Sledujte vývoj hviezd na H-R diagrame od hlavnej postupnosti až po biele trpaslíky a pulzary.',
    simId: 'stellar-evolution',
    featuredEncyclopediaIds: ['m42-orion', 'sirius', 'betelgeuse', 'krabie-m1'],
    recommendedMinutesPerLesson: 18,
  },
  6: {
    courseId: 6,
    level: 3,
    missionCode: 'MISIA-06',
    missionTitleSk: 'Misia: Atlas objektov hlbokého vesmíru',
    missionBriefSk: 'Zmapujte hmloviny, otvorené i guľové hviezdokopy Messierovho katalógu viditeľné v Arnutovciach.',
    simId: 'galaxies-black-holes',
    featuredEncyclopediaIds: ['m42-orion', 'm31-andromeda', 'm13-hercules', 'm45-plejady'],
    recommendedMinutesPerLesson: 16,
  },
  7: {
    courseId: 7,
    level: 4,
    missionCode: 'MISIA-07',
    missionTitleSk: 'Misia: Rozpínanie kozmickej siete',
    missionBriefSk: 'Odvodzujte Hubblovu konštantu, červený posun vzdialených galaxií a úlohu temnej hmoty.',
    simId: 'gravity-relativity',
    featuredEncyclopediaIds: ['m31-andromeda', 'mliecna-cesta', 'velky-tresk'],
    recommendedMinutesPerLesson: 20,
  },
  8: {
    courseId: 8,
    level: 5,
    missionCode: 'MISIA-08',
    missionTitleSk: 'Misia: Horizont udalostí a nové svety',
    missionBriefSk: 'Skúmajte relativistickú dilatáciu času pri čiernych dierach a detekciu exoplanét tranzitmi.',
    simId: 'exoplanets',
    featuredEncyclopediaIds: ['sagittarius-a', 'm87', 'proxima-b'],
    recommendedMinutesPerLesson: 22,
  },
  9: {
    courseId: 9,
    level: 3,
    missionCode: 'MISIA-09',
    missionTitleSk: 'Misia: Kalibrácia ďalekohľadu 130/650 EQ3',
    missionBriefSk: 'Ovládnite výber okulárov, 2× a 3× Barlow šošovky, kolimáciu a prípravu na astrofotografiu.',
    simId: 'earth-moon-eclipses',
    featuredEncyclopediaIds: ['mesiac', 'jupiter', 'saturn'],
    recommendedMinutesPerLesson: 16,
  },
  10: {
    courseId: 10,
    level: 2,
    missionCode: 'MISIA-10',
    missionTitleSk: 'Misia: Vesmírne ďalekohľady a budúce sondy',
    missionBriefSk: 'Spoznajte teleskopy HST, JWST, sondy Voyager a modernú robotickú kozmonautiku.',
    simId: 'exoplanets',
    featuredEncyclopediaIds: ['jwst', 'hubble', 'iss'],
    recommendedMinutesPerLesson: 14,
  },
};

export function getCourseMissionMeta(courseId: number): CourseMissionMeta {
  return COURSE_MISSION_MAP[courseId] || COURSE_MISSION_MAP[1];
}

export function getLearningLevelForCourse(courseId: number): LearningLevelDefinition {
  const mission = getCourseMissionMeta(courseId);
  return ACADEMY_LEARNING_LEVELS.find((l) => l.level === mission.level) || ACADEMY_LEARNING_LEVELS[0];
}

export function getLearningLevelForLesson(lessonId: number): LearningLevelDefinition {
  const lesson = ACADEMY_LESSONS.find((l) => l.id === lessonId);
  const courseId = lesson?.courseId || 1;
  return getLearningLevelForCourse(courseId);
}

export function computeStudentLearningLevelStatus(
  completedLessonIds: number[],
  examHistory: AcademyV2State['examHistory'] = []
): {
  currentLevel: LearningLevelDefinition;
  nextLevel: LearningLevelDefinition | null;
  unlockedLevels: number[];
  overallMasteryPct: number;
  astronomicalRankTitleSk: string;
} {
  const completedCount = completedLessonIds.length;
  const passedCoursesCount = ACADEMY_COURSES.filter((c) => {
    const startId = (c.id - 1) * 10 + 1;
    let done = 0;
    for (let i = startId; i < startId + 10; i++) {
      if (completedLessonIds.includes(i)) done++;
    }
    const examPassed = examHistory.some(
      (ex) => ex.examId === `exam-course-${c.id}` && ex.passed && ex.validAttempt !== false && ex.scorePct >= ACADEMY_PASS_THRESHOLD
    );
    return done >= 8 || examPassed;
  }).length;

  const unlockedLevels = ACADEMY_LEARNING_LEVELS.filter(
    (lvl) => completedCount >= lvl.minCompletedLessonsToUnlock || passedCoursesCount >= lvl.level - 1
  ).map((l) => l.level);

  const highestUnlocked = Math.max(1, ...unlockedLevels);
  const currentLevel =
    ACADEMY_LEARNING_LEVELS.find((l) => l.level === highestUnlocked) || ACADEMY_LEARNING_LEVELS[0];
  const nextLevel =
    ACADEMY_LEARNING_LEVELS.find((l) => l.level === currentLevel.level + 1) || null;

  const rankTitles: Record<number, string> = {
    1: 'Pozorovateľ – Objaviteľ',
    2: 'Prieskumník Slnečnej sústavy',
    3: 'Operátor observatória',
    4: 'Astrofyzikálny výskumník',
    5: 'Expert digitálneho planetária',
  };

  return {
    currentLevel,
    nextLevel,
    unlockedLevels: unlockedLevels.length > 0 ? unlockedLevels : [1],
    overallMasteryPct: Math.round((completedCount / Math.max(1, ACADEMY_LESSONS.length)) * 100),
    astronomicalRankTitleSk: rankTitles[currentLevel.level] || rankTitles[1],
  };
}

export interface KnowledgeMapNode {
  id: string;
  courseId: number;
  level: 1 | 2 | 3 | 4 | 5;
  titleSk: string;
  missionCode: string;
  simId: PlanetariumSimId;
  xPct: number;
  yPct: number;
  prerequisites: number[];
  doneLessons: number;
  totalLessons: number;
  examPassed: boolean;
  unlocked: boolean;
}

export function buildKnowledgeMapNodes(
  completedLessonIds: number[],
  examHistory: AcademyV2State['examHistory'] = []
): KnowledgeMapNode[] {
  const coords: Record<number, { xPct: number; yPct: number; prerequisites: number[] }> = {
    1: { xPct: 10, yPct: 50, prerequisites: [] },
    2: { xPct: 24, yPct: 28, prerequisites: [1] },
    3: { xPct: 28, yPct: 72, prerequisites: [1] },
    10: { xPct: 44, yPct: 80, prerequisites: [3] },
    4: { xPct: 46, yPct: 24, prerequisites: [2] },
    9: { xPct: 52, yPct: 50, prerequisites: [2, 3] },
    6: { xPct: 68, yPct: 30, prerequisites: [4, 9] },
    5: { xPct: 70, yPct: 68, prerequisites: [4, 9] },
    7: { xPct: 84, yPct: 44, prerequisites: [5, 6] },
    8: { xPct: 91, yPct: 72, prerequisites: [5, 7] },
  };

  return ACADEMY_COURSES.map((course) => {
    const lessons = ACADEMY_LESSONS.filter((l) => l.courseId === course.id);
    const doneLessons = lessons.filter((l) => completedLessonIds.includes(l.id)).length;
    const examPassed = examHistory.some(
      (ex) => ex.examId === `exam-course-${course.id}` && ex.passed && ex.validAttempt !== false && ex.scorePct >= ACADEMY_PASS_THRESHOLD
    );
    const mission = getCourseMissionMeta(course.id);
    const c = coords[course.id] || { xPct: 50, yPct: 50, prerequisites: [] };
    const unlocked =
      c.prerequisites.length === 0 ||
      c.prerequisites.some((preId) => {
        const preLessons = ACADEMY_LESSONS.filter((l) => l.courseId === preId);
        return preLessons.some((l) => completedLessonIds.includes(l.id));
      }) ||
      doneLessons > 0 ||
      mission.level <= 2;

    return {
      id: `node-course-${course.id}`,
      courseId: course.id,
      level: mission.level,
      titleSk: course.title.sk,
      missionCode: mission.missionCode,
      simId: mission.simId,
      xPct: c.xPct,
      yPct: c.yPct,
      prerequisites: c.prerequisites,
      doneLessons,
      totalLessons: lessons.length,
      examPassed,
      unlocked,
    };
  });
}

export interface UniverseScaleLayer {
  id: 'earth' | 'earth-moon' | 'solar-system' | 'milky-way' | 'deep-cosmos';
  order: number;
  titleSk: string;
  scaleLabel: string;
  descriptionSk: string;
  categories: string[];
  simId: PlanetariumSimId;
}

export const UNIVERSE_SCALE_LAYERS: UniverseScaleLayer[] = [
  {
    id: 'earth',
    order: 1,
    titleSk: '1. Zem a Observatórium Arnutovce',
    scaleLabel: '12 742 km · Spišská kotlina',
    descriptionSk: 'Východiskový bod pozorovania: Bresser Spica 130/650 EQ3, atmosféra, seeing a orientácia na severný svetový pól.',
    categories: ['astronomicke-pristroje', 'astronomicke-javy'],
    simId: 'earth-moon-eclipses',
  },
  {
    id: 'earth-moon',
    order: 2,
    titleSk: '2. Sústava Zem – Mesiac',
    scaleLabel: '384 400 km · 1,28 svetelnej sekundy',
    descriptionSk: 'Fázy Mesiaca, zatmenia, librácia, kráterové reliéfy pozdĺž terminátora a slapové sily.',
    categories: ['slnecna-sustava', 'kozmonautika'],
    simId: 'earth-moon-eclipses',
  },
  {
    id: 'solar-system',
    order: 3,
    titleSk: '3. Slnečná sústava',
    scaleLabel: '30 – 100 AU · 4+ svetelné hodiny',
    descriptionSk: 'Slnko, 8 planét, trpasličie planéty (Pluto, Ceres, Eris), pás asteroidov, kométy a mrazová línia.',
    categories: ['slnecna-sustava', 'trpaslicie-planety', 'kozmicke-telesa'],
    simId: 'solar-system',
  },
  {
    id: 'milky-way',
    order: 4,
    titleSk: '4. Hviezdne okolie a Mliečna cesta',
    scaleLabel: '4 – 100 000 ly',
    descriptionSk: 'Blízke hviezdy (Proxima Centauri, Sírius), 88 súhvezdí, otvorené/guľové hviezdokopy, hmloviny a exoplanéty.',
    categories: ['hviezdy', 'suhvezdia', 'hmloviny', 'hviezdokopy', 'kozmicke-telesa'],
    simId: 'stellar-evolution',
  },
  {
    id: 'deep-cosmos',
    order: 5,
    titleSk: '5. Vzdialené galaxie a kozmická sieť',
    scaleLabel: 'Milióny – miliardy svetelných rokov',
    descriptionSk: 'Andromeda M31, kopy galaxií, supermasívne čierne diery (Sagittarius A*, M87*), červený posun a rozpínanie vesmíru.',
    categories: ['galaxie', 'cierne-diery', 'kozmologia', 'astrofyzika'],
    simId: 'galaxies-black-holes',
  },
];

export interface UnifiedSearchHit {
  type: 'course' | 'lesson' | 'encyclopedia' | 'formula' | 'glossary' | 'field';
  id: string;
  titleSk: string;
  subtitleSk: string;
  badgeSk: string;
  lessonId?: number;
  courseId?: number;
  encyclopediaId?: string;
}

export function searchPlanetariumUnified(query: string, limit = 24): UnifiedSearchHit[] {
  const norm = normalizeTextForSearch(query);
  if (!norm) return [];

  const hits: UnifiedSearchHit[] = [];

  for (const c of ACADEMY_COURSES) {
    if (normalizeTextForSearch(`${c.title.sk} ${c.description.sk}`).includes(norm)) {
      hits.push({
        type: 'course',
        id: `course-${c.id}`,
        titleSk: `Kurz ${c.id}: ${c.title.sk}`,
        subtitleSk: c.description.sk,
        badgeSk: getLearningLevelForCourse(c.id).nameSk,
        courseId: c.id,
      });
    }
  }

  for (const l of ACADEMY_LESSONS) {
    if (normalizeTextForSearch(`${l.title.sk} ${l.intro.sk} ${l.summary.sk}`).includes(norm)) {
      hits.push({
        type: 'lesson',
        id: `lesson-${l.id}`,
        titleSk: `Lekcia ${l.id}: ${l.title.sk}`,
        subtitleSk: l.intro.sk,
        badgeSk: `Kurz ${l.courseId}`,
        lessonId: l.id,
        courseId: l.courseId,
      });
    }
  }

  for (const f of ACADEMY_STUDY_FIELDS) {
    if (normalizeTextForSearch(`${f.title.sk} ${f.subtitle.sk}`).includes(norm)) {
      hits.push({
        type: 'field',
        id: `field-${f.id}`,
        titleSk: f.title.sk,
        subtitleSk: f.subtitle.sk,
        badgeSk: 'Študijný odbor',
      });
    }
  }

  const encMatches = searchEncyclopediaSmart(query, Math.max(8, Math.floor(limit / 2)));
  for (const m of encMatches.matches) {
    hits.push({
      type: 'encyclopedia',
      id: `enc-${m.id}`,
      titleSk: `${m.nameSk} (${m.scientificDesignation})`,
      subtitleSk: `${m.objectTypeSk} · ${m.distanceSk} · ${m.summarySk}`,
      badgeSk: 'Encyklopédia',
      encyclopediaId: m.id,
    });
  }

  for (const fm of ACADEMY_FORMULA_COLLECTION) {
    if (normalizeTextForSearch(`${fm.name.sk} ${fm.formula} ${fm.variablesSk}`).includes(norm)) {
      hits.push({
        type: 'formula',
        id: `formula-${fm.id}`,
        titleSk: `${fm.name.sk}: ${fm.formula}`,
        subtitleSk: fm.variablesSk,
        badgeSk: 'Vzorec',
      });
    }
  }

  for (const gl of ACADEMY_GLOSSARY_ITEMS) {
    if (normalizeTextForSearch(`${gl.term.sk} ${gl.definition.sk}`).includes(norm)) {
      hits.push({
        type: 'glossary',
        id: `glossary-${gl.id}`,
        titleSk: gl.term.sk,
        subtitleSk: gl.definition.sk,
        badgeSk: 'Slovník pojmov',
      });
    }
  }

  return hits.slice(0, limit);
}

export interface AcademyProgressBackupBundle {
  schemaVersion: 'orion-academy-backup-v1';
  exportedAtIso: string;
  v2State: AcademyV2State;
  progress: UserAcademyProgress;
}

export function exportAcademyProgressBundle(
  v2State: AcademyV2State,
  progress: UserAcademyProgress
): AcademyProgressBackupBundle {
  return {
    schemaVersion: 'orion-academy-backup-v1',
    exportedAtIso: new Date().toISOString(),
    v2State,
    progress,
  };
}

export function validateAndParseAcademyBackup(
  rawJson: string
): { valid: true; bundle: AcademyProgressBackupBundle } | { valid: false; errorSk: string } {
  try {
    const parsed = JSON.parse(rawJson) as Partial<AcademyProgressBackupBundle> & Partial<AcademyV2State>;
    if (!parsed || typeof parsed !== 'object') {
      return { valid: false, errorSk: 'Súbor neobsahuje platný JSON objekt.' };
    }

    // Podpora nového bundle formátu aj staršieho exportu iba AcademyV2State
    if (parsed.schemaVersion === 'orion-academy-backup-v1' && parsed.v2State && parsed.progress) {
      if (!Array.isArray(parsed.progress.completedLessonIds) || typeof parsed.progress.quizScores !== 'object') {
        return { valid: false, errorSk: 'Záloha má poškodené polia študijného pokroku.' };
      }
      return {
        valid: true,
        bundle: {
          schemaVersion: 'orion-academy-backup-v1',
          exportedAtIso: parsed.exportedAtIso || new Date().toISOString(),
          v2State: parsed.v2State,
          progress: {
            completedLessonIds: parsed.progress.completedLessonIds.map(Number).filter((n) => !isNaN(n) && n >= 1 && n <= 100),
            quizScores: parsed.progress.quizScores || {},
          },
        },
      };
    }

    if (typeof parsed.xp === 'number' && Array.isArray(parsed.certificates)) {
      return {
        valid: true,
        bundle: {
          schemaVersion: 'orion-academy-backup-v1',
          exportedAtIso: new Date().toISOString(),
          v2State: parsed as AcademyV2State,
          progress: { completedLessonIds: [], quizScores: {} },
        },
      };
    }

    return { valid: false, errorSk: 'Neznámy formát zálohy Akadémie Orion.' };
  } catch {
    return { valid: false, errorSk: 'Súbor sa nepodarilo načítať ako platný JSON.' };
  }
}

export const ENCYCLOPEDIA_TOTAL_OBJECTS = ENCYCLOPEDIA_ARTICLES.length;
