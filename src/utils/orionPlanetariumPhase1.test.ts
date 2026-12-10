import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ACADEMY_LEARNING_LEVELS,
  COURSE_MISSION_MAP,
  ENCYCLOPEDIA_TOTAL_OBJECTS,
  UNIVERSE_SCALE_LAYERS,
  buildKnowledgeMapNodes,
  computeStudentLearningLevelStatus,
  exportAcademyProgressBundle,
  getLearningLevelForCourse,
  searchPlanetariumUnified,
  validateAndParseAcademyBackup,
} from './orionPlanetariumCore';
import { ACADEMY_COURSES, ACADEMY_LESSONS } from '../data/academyData';
import { ACADEMY_PASS_THRESHOLD, getAcademyGrade } from './academyLogic';
import { evaluateExamAntiGuessing } from './orionExamSecurity';
import { BRESSER_130_CONFIG, buildBresserEyepieceMatrix } from './orionAstronomyLab';
import { createInitialAcademyV2State, issueInternalCertificate } from './academyState';

test('Digitálne planetárium má 5 úrovní a zachováva všetkých 10 kurzov a 100 lekcií', () => {
  assert.equal(ACADEMY_LEARNING_LEVELS.length, 5);
  assert.equal(ACADEMY_COURSES.length, 10);
  assert.equal(ACADEMY_LESSONS.length, 100);
  assert.equal(Object.keys(COURSE_MISSION_MAP).length, 10);

  for (const course of ACADEMY_COURSES) {
    const lvl = getLearningLevelForCourse(course.id);
    assert.ok(lvl.level >= 1 && lvl.level <= 5);
  }

  const initialStatus = computeStudentLearningLevelStatus([], []);
  assert.equal(initialStatus.currentLevel.level, 1);
  assert.equal(initialStatus.currentLevel.nameSk, '1. Objaviteľ');

  const expertStatus = computeStudentLearningLevelStatus(
    ACADEMY_LESSONS.slice(0, 50).map((l) => l.id),
    []
  );
  assert.equal(expertStatus.currentLevel.level, 5);
  assert.equal(expertStatus.currentLevel.nameSk, '5. Expert');
});

test('Vizuálna mapa vedomostí a Mapa vesmíru sú prepojené s Encyklopédiou', () => {
  const nodes = buildKnowledgeMapNodes([1, 2, 3], []);
  assert.equal(nodes.length, 10);
  assert.equal(nodes[0].doneLessons, 3);
  assert.equal(UNIVERSE_SCALE_LAYERS.length, 5);
  assert.ok(ENCYCLOPEDIA_TOTAL_OBJECTS >= 1000);

  const hits = searchPlanetariumUnified('Andromeda');
  assert.ok(hits.length > 0);
  assert.ok(hits.some((h) => h.type === 'encyclopedia' || h.type === 'lesson'));
});

test('Skúšky a hodnotenie používajú prísnu hranicu úspešnosti 75 %', () => {
  assert.equal(ACADEMY_PASS_THRESHOLD, 75);
  assert.equal(getAcademyGrade(90).letter, 'A');
  assert.equal(getAcademyGrade(80).letter, 'B');
  assert.equal(getAcademyGrade(75).letter, 'C');
  assert.equal(getAcademyGrade(74).letter, 'D');

  const baseState = createInitialAcademyV2State();
  const fail74 = issueInternalCertificate(baseState, {
    holderName: 'Test',
    titleSk: 'Test',
    titleEn: 'Test',
    scopeType: 'academy',
    scopeId: 'comprehensive',
    scorePct: 74,
  });
  assert.equal(fail74.certificate, null);

  const pass75 = issueInternalCertificate(baseState, {
    holderName: 'Test',
    titleSk: 'Test',
    titleEn: 'Test',
    scopeType: 'academy',
    scopeId: 'comprehensive',
    scorePct: 75,
  });
  assert.ok(pass75.certificate);
  assert.equal(pass75.certificate.gradeLetter, 'C');
});

test('Ochrana skúšky vyhodnocuje viaceré signály a nezneplatní jediný rýchly krok', () => {
  // Jediný signál (napr. rýchle odpovedanie bez ďalších anomálií) nesmie zneplatniť pokus
  const fastSingleSignal = evaluateExamAntiGuessing({
    totalQuestions: 5,
    answeredCount: 5,
    correctCount: 5,
    startedAtMs: 1000,
    submittedAtMs: 5500, // 900 ms/otázku (1 signál: too_fast_overall)
    questionTimings: [
      { questionId: 'q1', answeredAtMs: 2000, durationMs: 1000 },
      { questionId: 'q2', answeredAtMs: 2900, durationMs: 900 },
      { questionId: 'q3', answeredAtMs: 3900, durationMs: 1000 },
      { questionId: 'q4', answeredAtMs: 4700, durationMs: 800 },
      { questionId: 'q5', answeredAtMs: 5500, durationMs: 800 },
    ],
  });
  assert.equal(fastSingleSignal.validAttempt, true);

  // Viacero signálov naraz (rýchly burst + mechanické opakovanie) pokus zamietne s konkrétnym vysvetlením
  const multiSignalBot = evaluateExamAntiGuessing({
    totalQuestions: 5,
    answeredCount: 5,
    correctCount: 1,
    startedAtMs: 1000,
    submittedAtMs: 1900,
    questionTimings: [
      { questionId: 'q1', answeredAtMs: 1150, durationMs: 150 },
      { questionId: 'q2', answeredAtMs: 1300, durationMs: 150 },
      { questionId: 'q3', answeredAtMs: 1450, durationMs: 150 },
      { questionId: 'q4', answeredAtMs: 1600, durationMs: 150 },
      { questionId: 'q5', answeredAtMs: 1750, durationMs: 150 },
    ],
    singleChoiceSelections: [0, 0, 0, 0, 0],
  });
  assert.equal(multiSignalBot.validAttempt, false);
  assert.ok(multiSignalBot.reasonsSk.length >= 2);
});

test('Optické laboratórium podporuje 2x aj 3x Barlow šošovku pre Bresser 130/650', () => {
  assert.ok(BRESSER_130_CONFIG.barlowOptions.includes(2.0));
  assert.ok(BRESSER_130_CONFIG.barlowOptions.includes(3.0));
  const matrix = buildBresserEyepieceMatrix();
  assert.equal(matrix.length, 9);
  assert.ok(matrix.some((row) => row.magnification === 130 && row.barlowFactor === 2.0));
  assert.ok(matrix.some((row) => row.magnification === 195 && row.barlowFactor === 3.0));
});

test('Export a obnova zálohy pokroku v JSON funguje bezpečne s validáciou', () => {
  const state = createInitialAcademyV2State();
  const bundle = exportAcademyProgressBundle(
    { ...state, xp: 340, reducedMotion: true },
    { completedLessonIds: [1, 2, 3], quizScores: { 1: 90, 2: 80, 3: 85 } }
  );
  const json = JSON.stringify(bundle);
  const parsed = validateAndParseAcademyBackup(json);
  assert.equal(parsed.valid, true);
  if (parsed.valid) {
    assert.equal(parsed.bundle.v2State.xp, 340);
    assert.equal(parsed.bundle.v2State.reducedMotion, true);
    assert.deepEqual(parsed.bundle.progress.completedLessonIds, [1, 2, 3]);
  }

  const invalid = validateAndParseAcademyBackup('{"broken":true}');
  assert.equal(invalid.valid, false);
});
