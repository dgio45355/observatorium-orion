import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ACADEMY_EXAMS_V2,
  ACADEMY_PRACTICAL_TASKS,
  ACADEMY_STUDY_PATHS,
  TEN_QUESTION_TYPES_SHOWCASE,
} from '../data/academy/curriculum';
import { ACADEMY_STUDY_FIELDS, getAllStudyFields } from '../data/academy/fields';
import { buildAppHash, parseAppLocation } from './appRouting';
import { evaluateInteractiveQuestion, evaluateInteractiveQuizBatch } from './academyQuizEngine';
import {
  computeFieldStrengthsAndWeaknesses,
  createInitialAcademyV2State,
  getStudentRankFromXp,
  issueInternalCertificate,
} from './academyState';
import {
  computeBlackHolePhysics,
  computeCosmologyExpansion,
  computeEclipseGeometry,
  computeExoplanetTransit,
  computeKeplerOrbit,
  computeNewtonGravity,
  computePlanckSpectrum,
  computeStellarLifecycle,
  computeTelescopeOptics,
} from './labPhysics';

test('Orion Academy 2.0 fields, study paths, practical tasks, and 10 interactive question types are complete', () => {
  const fields = getAllStudyFields();
  assert.equal(fields.length, 16);
  assert.equal(ACADEMY_STUDY_FIELDS.length, 16);
  assert.equal(ACADEMY_STUDY_PATHS.length, 6);
  assert.equal(TEN_QUESTION_TYPES_SHOWCASE.length, 10);
  assert.ok(ACADEMY_PRACTICAL_TASKS.length >= 10);

  const compExam = ACADEMY_EXAMS_V2.find((e) => e.id === 'exam-comprehensive');
  assert.ok(compExam && compExam.interactiveQuestions);
  assert.equal(compExam.interactiveQuestions.length, 10);

  // Verify every question in the 10-type comprehensive exam can be answered correctly
  const answers: Record<string, any> = {
    'comp-q1': 1,
    'comp-q2': [0, 1, 3],
    'comp-q3': false,
    'comp-q4': 'H-R',
    'comp-q5': { 'tm-1': 'tm-1', 'tm-2': 'tm-2', 'tm-3': 'tm-3' },
    'comp-q6': 'img-bh',
    'comp-q7': '65',
    'comp-q8': 'Hmlovina je oblak medzihviezdneho plynu a prachu, zatiaľ čo galaxia je sústava miliárd hviezd.',
    'comp-q9': 1,
    'comp-q10': 1,
  };

  const batch = evaluateInteractiveQuizBatch(compExam.interactiveQuestions, answers, 'sk');
  assert.equal(batch.scorePct, 100);
  assert.equal(batch.passed, true);

  // Verify wrong calculation generates helpful steps explanation
  const calcQuestion = compExam.interactiveQuestions.find((q) => q.id === 'comp-q7')!;
  const wrongCalc = evaluateInteractiveQuestion(calcQuestion, '10', 'sk');
  assert.equal(wrongCalc.isCorrect, false);
  assert.ok(wrongCalc.whyWrong && wrongCalc.whyWrong.includes('650 mm'));
});

test('Student XP rank progression, field analytics, and internal certificate issuance enforce >= 70% threshold', () => {
  assert.equal(getStudentRankFromXp(0).level, 1);
  assert.equal(getStudentRankFromXp(320).level, 3);

  const analytics = computeFieldStrengthsAndWeaknesses({
    'optika-a-pristroje': [90, 85],
    exoplanety: [50, 60],
  });
  assert.equal(analytics.strongFields[0]?.fieldId, 'optika-a-pristroje');
  assert.equal(analytics.weakFields[0]?.fieldId, 'exoplanety');

  const state = createInitialAcademyV2State();
  const rejected = issueInternalCertificate(state, {
    holderName: 'Test Študent',
    titleSk: 'Kurz 1',
    titleEn: 'Course 1',
    scopeType: 'course',
    scopeId: 'course-1',
    scorePct: 68,
  });
  assert.equal(rejected.certificate, null);
  assert.ok(rejected.reason);

  const issued = issueInternalCertificate(state, {
    holderName: 'Test Študent',
    titleSk: 'Kurz 1',
    titleEn: 'Course 1',
    scopeType: 'course',
    scopeId: 'course-1',
    scorePct: 92,
  });
  assert.ok(issued.certificate);
  assert.equal(issued.certificate.gradeLetter, 'A');
  assert.ok(issued.state.certificates.length === 1);
});

test('Orion Lab physics computations match astrophysical equations and hash routes round-trip', () => {
  const earthOrbit = computeKeplerOrbit(1, 0.0167, 1);
  assert.ok(Math.abs(earthOrbit.periodYears - 1) < 0.01);
  assert.ok(earthOrbit.meanVelocityKmS > 29 && earthOrbit.meanVelocityKmS < 30.5);

  const grav = computeNewtonGravity(1, 1, 6371);
  assert.ok(grav.surfaceAccelMS2 > 9.7 && grav.surfaceAccelMS2 < 9.9);
  assert.ok(grav.escapeVelocityKmS > 11.0 && grav.escapeVelocityKmS < 11.4);

  const totalEclipse = computeEclipseGeometry(360000, 0.05);
  assert.equal(totalEclipse.eclipseKind, 'total');
  const annularEclipse = computeEclipseGeometry(405000, 0.05);
  assert.equal(annularEclipse.eclipseKind, 'annular');

  const massiveStar = computeStellarLifecycle(25);
  assert.equal(massiveStar.supernovaCapable, true);

  const bh10 = computeBlackHolePhysics(10, 2);
  assert.ok(bh10.schwarzschildRadiusKm > 29 && bh10.schwarzschildRadiusKm < 30.2);

  const cosmo = computeCosmologyExpansion(100, 70);
  assert.equal(cosmo.recessionVelocityKmS, 7000);

  const earthTransit = computeExoplanetTransit(1, 1, 1, 5772);
  assert.equal(earthTransit.inHabitableZone, true);

  const planckSun = computePlanckSpectrum(5772);
  assert.ok(planckSun.wienPeakNm > 495 && planckSun.wienPeakNm < 510);

  const bresser = computeTelescopeOptics(130, 650, 10, 1);
  assert.equal(bresser.magnification, 65);
  assert.equal(bresser.exitPupilMm, 2);
  assert.equal(bresser.isExceedingUsefulLimit, false);

  // Hash route round-trips
  assert.equal(buildAppHash('orion-academy', { academySection: 'lab' }), '#orion-academy/lab');
  assert.deepEqual(parseAppLocation('#orion-academy/lab'), {
    page: 'orion-academy',
    academySection: 'lab',
  });
  assert.equal(buildAppHash('lesson-detail', { lessonId: 15 }), '#lesson-detail/15');
  assert.deepEqual(parseAppLocation('#lesson-detail/15'), {
    page: 'lesson-detail',
    lessonId: 15,
  });
});
