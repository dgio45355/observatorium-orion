import test from 'node:test';
import assert from 'node:assert/strict';
import { getAllStudyFields, registerStudyField } from '../data/academy/fields';
import { getAvailableAcademyLanguages, pickText, registerAcademyLanguage } from '../data/academy/i18n';
import { buildLessonDepthLayers, TEN_QUESTION_TYPES_SHOWCASE } from '../data/academy/curriculum';
import { ACADEMY_LESSONS } from '../data/academyData';
import {
  evaluateInteractiveQuestion,
  evaluateInteractiveQuizBatch,
} from './academyQuizEngine';
import {
  computeAngularSizeKm,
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
import {
  awardAcademyXp,
  computeFieldStrengthsAndWeaknesses,
  createInitialAcademyV2State,
  issueInternalCertificate,
  loadAcademyV2State,
  resetAcademyV2State,
  saveAcademyV2State,
  setAcademyPreferences,
} from './academyState';
import {
  acceptCookiesAndStorage,
  declineCookiesAndStorage,
  resetConsentStateForTests,
} from './cookieConsent';

function installMemoryLocalStorage() {
  const store = new Map<string, string>();
  const mock = {
    get length() {
      return store.size;
    },
    clear: () => store.clear(),
    getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
    key: (i: number) => Array.from(store.keys())[i] ?? null,
    removeItem: (k: string) => {
      store.delete(k);
    },
    setItem: (k: string, v: string) => {
      store.set(k, String(v));
    },
  };
  Object.defineProperty(globalThis, 'window', {
    value: { localStorage: mock },
    configurable: true,
    writable: true,
  });
  Object.defineProperty(globalThis, 'localStorage', {
    value: mock,
    configurable: true,
    writable: true,
  });
  return store;
}

test('Akadémia Orion has 16 extensible study fields and extensible i18n registry', () => {
  const fields = getAllStudyFields();
  assert.equal(fields.length, 16);
  assert.ok(fields.some((f) => f.id === 'planetarna-veda'));
  assert.ok(fields.some((f) => f.id === 'analyza-dat'));

  registerStudyField({
    id: 'test-radioastronomia',
    order: 17,
    title: { sk: 'Rádioastronómia', en: 'Radio Astronomy' },
    subtitle: { sk: 'Skúšobný odbor', en: 'Test field' },
    description: { sk: 'Rozšíriteľnosť odborov.', en: 'Extensible field.' },
    icon: 'podcasts',
    difficultyRange: 'pokročilý – expert',
    courseIds: [1],
    recommendedAgeGroups: ['adult'],
    keyFormulas: ['λ = c / ν'],
    prerequisites: [],
    accentColor: 'electric',
  });
  assert.equal(getAllStudyFields().length, 17);

  const langs = getAvailableAcademyLanguages();
  assert.ok(langs.some((l) => l.code === 'sk'));
  assert.ok(langs.some((l) => l.code === 'cs'));
  assert.ok(langs.some((l) => l.code === 'en'));
  assert.ok(langs.some((l) => l.code === 'de'));
  assert.ok(langs.some((l) => l.code === 'pl'));

  registerAcademyLanguage({ code: 'fr', nativeName: 'Français', labelSk: 'Francúzština', flagLabel: 'FR' });
  assert.ok(getAvailableAcademyLanguages().some((l) => l.code === 'fr'));

  assert.equal(pickText({ sk: 'Hviezda', en: 'Star', cs: 'Hvězda' }, 'cs'), 'Hvězda');
  assert.equal(pickText({ sk: 'Hviezda', en: 'Star' }, 'de'), 'Hviezda');
});

test('All 10 interactive question types evaluate accurately and explain wrong answers', () => {
  assert.equal(TEN_QUESTION_TYPES_SHOWCASE.length, 10);

  const perfectAnswers: Record<string, any> = {
    'showcase-single': 0,
    'showcase-multi': [0, 2],
    'showcase-tf': true,
    'showcase-fill': 'Terminator',
    'showcase-match': { c1: 'c1', c2: 'c2', c3: 'c3' },
    'showcase-img': 'transit',
    'showcase-calc': '1',
    'showcase-open': 'Skladanie viacerých snímok zvyšuje pomer SNR signál ku šumu a flat snímky opravia vinetáciu.',
    'showcase-problem': 0,
    'showcase-sim': 0,
  };

  const batch = evaluateInteractiveQuizBatch(TEN_QUESTION_TYPES_SHOWCASE, perfectAnswers, 'sk');
  assert.equal(batch.passed, true);
  assert.equal(batch.scorePct, 100);
  assert.equal(batch.correctCount, 10);

  const wrongCalc = evaluateInteractiveQuestion(TEN_QUESTION_TYPES_SHOWCASE[6], '42', 'sk');
  assert.equal(wrongCalc.isCorrect, false);
  assert.ok(wrongCalc.whyWrong && wrongCalc.whyWrong.includes('1'));
  assert.ok(wrongCalc.correctSolutionText.includes('1 %'));
});

test('3-level depth lesson builder produces basic, extended, and expert layers', () => {
  const layers = buildLessonDepthLayers(ACADEMY_LESSONS[0], 'youth');
  assert.equal(layers.basic.level, 'basic');
  assert.equal(layers.extended.level, 'extended');
  assert.equal(layers.expert.level, 'expert');
  assert.ok(layers.expert.formulas && layers.expert.formulas.length > 0);
  assert.ok(layers.expert.scientificSources && layers.expert.scientificSources.length > 0);
  assert.ok(layers.basic.estimatedMinutes < layers.expert.estimatedMinutes);
});

test('Laboratórium Orion physics equations adhere to physical laws', () => {
  const earthOrbit = computeKeplerOrbit(1.0, 0.017, 1.0);
  assert.ok(Math.abs(earthOrbit.periodYears - 1.0) < 0.01);
  assert.ok(earthOrbit.meanVelocityKmS > 28 && earthOrbit.meanVelocityKmS < 31);
  assert.equal(earthOrbit.isSimplifiedModel, true);

  const grav = computeNewtonGravity(1.0, 1000, 6371);
  assert.ok(grav.escapeVelocityKmS > 10.5 && grav.escapeVelocityKmS < 11.8);

  const totalEcl = computeEclipseGeometry(360000, 0.05);
  assert.equal(totalEcl.eclipseKind, 'total');
  const annularEcl = computeEclipseGeometry(405000, 0.05);
  assert.equal(annularEcl.eclipseKind, 'annular');

  const sunLife = computeStellarLifecycle(1.0);
  assert.equal(sunLife.spectralClass, 'G');
  assert.equal(sunLife.supernovaCapable, false);
  const massiveLife = computeStellarLifecycle(25);
  assert.equal(massiveLife.supernovaCapable, true);

  const bh10 = computeBlackHolePhysics(10, 4);
  assert.ok(bh10.schwarzschildRadiusKm > 29 && bh10.schwarzschildRadiusKm < 30);
  assert.ok(Math.abs(bh10.timeDilationFactorAtRatio - Math.sqrt(0.75)) < 0.001);

  const cosmo = computeCosmologyExpansion(100, 70);
  assert.equal(cosmo.recessionVelocityKmS, 7000);

  const transit = computeExoplanetTransit(10.97, 1.0, 1.0, 5772);
  assert.ok(transit.transitDepthPct > 0.9 && transit.transitDepthPct < 1.1);
  assert.equal(transit.inHabitableZone, true);

  const spec = computePlanckSpectrum(5800);
  assert.ok(spec.wienPeakNm > 490 && spec.wienPeakNm < 510);

  const optics = computeTelescopeOptics(130, 650, 10, 3);
  assert.equal(optics.magnification, 195);
  assert.equal(optics.focalRatio, 5);
  assert.ok(computeAngularSizeKm(1800, 384400) > 3000);
});

test('Academy state respects storage consent, gamification toggle, analytics, and certificate disclaimer', () => {
  const store = installMemoryLocalStorage();
  resetConsentStateForTests();

  // Declined consent: nothing stored in localStorage
  declineCookiesAndStorage();
  let state = createInitialAcademyV2State();
  state = setAcademyPreferences(state, { language: 'en', gamificationEnabled: false });
  assert.equal(store.get('orion_academy_v2_state'), undefined);

  // Disabled gamification should not add XP
  const afterXpBlocked = awardAcademyXp(state, 100);
  assert.equal(afterXpBlocked.xp, 0);

  // Accepted consent: persists locally and enables XP when turned on
  acceptCookiesAndStorage();
  let active = setAcademyPreferences(afterXpBlocked, { gamificationEnabled: true, language: 'sk' });
  active = awardAcademyXp(active, 160);
  assert.equal(active.xp, 160);
  assert.ok(store.get('orion_academy_v2_state'));

  const reloaded = loadAcademyV2State();
  assert.equal(reloaded.xp, 160);

  // Field strengths & weaknesses
  const analytics = computeFieldStrengthsAndWeaknesses({
    'slnecna-sustava': [90, 85],
    kozmologia: [40, 50],
  });
  assert.equal(analytics.strongFields[0].fieldId, 'slnecna-sustava');
  assert.equal(analytics.weakFields[0].fieldId, 'kozmologia');

  // Certificate requires >= 75% and includes internal disclaimer
  const deniedCert = issueInternalCertificate(reloaded, {
    holderName: 'Ján Test',
    titleSk: 'Test',
    titleEn: 'Test',
    scopeType: 'academy',
    scopeId: 'comprehensive',
    scorePct: 72,
  });
  assert.equal(deniedCert.certificate, null);

  const issuedCert = issueInternalCertificate(reloaded, {
    holderName: 'Ján Test',
    titleSk: 'Komplexný program',
    titleEn: 'Comprehensive Program',
    scopeType: 'academy',
    scopeId: 'comprehensive',
    scorePct: 88,
  });
  assert.ok(issuedCert.certificate);
  assert.equal(issuedCert.certificate.gradeLetter, 'B');
  assert.match(issuedCert.certificate.disclaimer.sk, /Nejde o štátom akreditované vzdelanie/);

  saveAcademyV2State(issuedCert.state);
  resetAcademyV2State();
  assert.equal(loadAcademyV2State().xp, 0);
});
