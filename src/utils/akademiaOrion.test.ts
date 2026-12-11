import test from 'node:test';
import assert from 'node:assert/strict';
import { ACADEMY_COURSES, ACADEMY_LESSONS } from '../data/academyData';
import { buildLessonDepthLayers, getFieldForLesson } from '../data/academy/curriculum';
import { ACADEMY_STUDY_FIELDS } from '../data/academy/fields';
import {
  computeAcademyDashboardStats,
  computeStudyStreak,
  evaluateAcademyBadges,
  getAcademyGrade,
  getStudyRecommendation,
} from './academyLogic';
import { computeNextQuizResult, mergeAcademyProgress } from './academySyncService';
import { searchAcademyContext } from './orionAiKnowledge';

test('Orion Academy curriculum integrity: 10 courses and 100 lessons with valid metadata & quizzes', () => {
  assert.equal(ACADEMY_COURSES.length, 10);
  assert.equal(ACADEMY_LESSONS.length, 100);

  const validFieldIds = new Set(ACADEMY_STUDY_FIELDS.map((f) => f.id));
  const ids = new Set<number>();

  for (let i = 0; i < ACADEMY_LESSONS.length; i++) {
    const lesson = ACADEMY_LESSONS[i];
    assert.equal(lesson.id, i + 1, `Lesson sequence mismatch at index ${i}`);
    assert.ok(!ids.has(lesson.id), `Duplicate lesson id ${lesson.id}`);
    ids.add(lesson.id);

    const expectedCourseId = Math.floor((lesson.id - 1) / 10) + 1;
    assert.equal(lesson.courseId, expectedCourseId, `Lesson ${lesson.id} wrong courseId`);
    assert.ok(lesson.title.sk.trim().length > 0);
    assert.ok(lesson.summary.sk.trim().length > 0);
    assert.ok(validFieldIds.has(getFieldForLesson(lesson)), `Invalid fieldId for lesson ${lesson.id}`);

    assert.equal(lesson.quiz.length, 3, `Lesson ${lesson.id} should have 3 quiz questions`);
    for (const q of lesson.quiz) {
      assert.equal(q.options.length, 4);
      assert.ok(q.correctIndex >= 0 && q.correctIndex < 4);
    }

    const layers = buildLessonDepthLayers(lesson, 'adult');
    assert.equal(layers.basic.level, 'basic');
    assert.equal(layers.extended.level, 'extended');
    assert.equal(layers.expert.level, 'expert');
    assert.ok(layers.basic.practiceQuestions.length >= 1);
    assert.ok(layers.expert.formulas && layers.expert.formulas.length >= 1);
  }
});

test('Academy grading scale, study recommendations, streaks, and badges evaluate accurately', () => {
  assert.equal(getAcademyGrade(95).letter, 'A');
  assert.equal(getAcademyGrade(95).passed, true);
  assert.equal(getAcademyGrade(84).letter, 'B');
  assert.equal(getAcademyGrade(72).letter, 'C');
  assert.equal(getAcademyGrade(69).letter, 'D');
  assert.equal(getAcademyGrade(69).passed, false);

  const solarFailRec = getStudyRecommendation({
    scorePct: 50,
    topicTitle: { sk: 'Pozorovanie Slnka', en: 'Solar Observing' },
    isSolarSafetyTopic: true,
  });
  assert.ok(solarFailRec.sk.includes('AstroSolar') || solarFailRec.sk.includes('certifikovaným filtrom'));

  const streak = computeStudyStreak(
    ['2026-12-01', '2026-12-02', '2026-12-03', '2026-12-05', '2026-12-06'],
    '2026-12-06'
  );
  assert.equal(streak.currentStreak, 2);
  assert.equal(streak.longestStreak, 3);
  assert.equal(streak.totalActiveDays, 5);

  const stats = computeAcademyDashboardStats(
    {
      completedLessonIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      quizScores: { 1: 100, 2: 100, 3: 100, 4: 80, 11: 40 },
      completedTaskIds: [1, 2],
      activityDates: ['2026-12-06'],
    },
    '2026-12-06'
  );
  assert.equal(stats.completedLessonsCount, 10);
  assert.equal(stats.completedCoursesCount, 1);
  assert.equal(stats.inProgressLessonsCount, 1);
  assert.equal(stats.perfectScoreLessonsCount, 3);

  const badges = evaluateAcademyBadges(
    {
      completedLessonIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      quizScores: { 1: 100, 2: 100, 3: 100 },
    },
    '2026-12-06'
  );
  const byId = new Map(badges.map((b) => [b.id, b]));
  assert.equal(byId.get('prvy-krok')?.unlocked, true);
  assert.equal(byId.get('absolvent-kurzu')?.unlocked, true);
  assert.equal(byId.get('dokonaly-vysledok')?.unlocked, true);
  assert.equal(byId.get('majster-akademie')?.unlocked, false);
});

test('Academy sync merge and AI context lookup preserve highest scores and find lessons', () => {
  const merged = mergeAcademyProgress(
    { completedLessonIds: [1, 3], quizScores: { 1: 80, 3: 90, 4: 50 } },
    { completedLessonIds: [2, 3], quizScores: { 1: 95, 2: 75, 4: 60 } }
  );
  assert.deepEqual(merged.completedLessonIds, [1, 2, 3]);
  assert.deepEqual(merged.quizScores, { 1: 95, 2: 75, 3: 90, 4: 60 });

  const next = computeNextQuizResult({
    scorePct: 60,
    localBest: 85,
    localCompleted: true,
    remoteBest: 90,
    remoteCompleted: true,
    remoteCompletedAt: '2026-12-01T10:00:00Z',
  });
  assert.equal(next.bestScore, 90);
  assert.equal(next.isCompleted, true);
  assert.equal(next.completedAt, '2026-12-01T10:00:00Z');

  const aiCtx = searchAcademyContext('Kepler exoplanety tranzit');
  assert.ok(aiCtx.matchedFields.length >= 1);
  assert.ok(aiCtx.matchedLessons.length >= 1);
});
