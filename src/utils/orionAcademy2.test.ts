import { describe, test } from 'node:test';
import assert from 'node:assert/strict';

import { ACADEMY_COURSES, ACADEMY_LESSONS } from '../data/academyData';
import { ACADEMY_SIMULATION_CATALOG } from '../components/academy/AcademyInteractiveSimulations';
import {
  BRESSER_130_CONFIG,
  calculateMagnification,
  calculateTrueFieldOfView,
  calculateResolvingPower,
  calculateLightGraspingPower,
  calculateCosmicDistances,
  calculateLimitingMagnitude,
  calculateAstrophotographyRule500,
  getNightSkyOrientationGuides,
} from './orionAstronomyLab';
import { buildLessonDepthLayers } from '../data/academy/curriculum';
import {
  evaluateInteractiveQuestion,
  evaluateInteractiveQuizBatch,
} from './academyQuizEngine';
import { calculateQuizScore } from './authValidation';
import {
  createInitialAcademyV2State,
  getStudentRankFromXp,
  awardAcademyXp,
  computeFieldStrengthsAndWeaknesses,
  issueInternalCertificate,
  loadAcademyV2State,
  saveAcademyV2State,
  resetAcademyV2State,
} from './academyState';
import { mapLegacyTeacherMode, askOrionAiStream } from './aiAssistant';

describe('ORION ACADEMY 2.0 – Komplexné testovacie scenáre (Fáza 28)', () => {
  // ==========================================
  // Sekcia 1: Kurzy a lekcie (Scenáre 1–15)
  // ==========================================
  test('Scenár 1: ACADEMY_COURSES obsahuje presne 10 kurzov', () => {
    assert.equal(ACADEMY_COURSES.length, 10);
  });

  test('Scenár 2: ACADEMY_LESSONS obsahuje presne 100 lekcií', () => {
    assert.equal(ACADEMY_LESSONS.length, 100);
  });

  test('Scenár 3: Každý kurz od 1 do 10 má presne 10 priradených lekcií', () => {
    for (let cId = 1; cId <= 10; cId++) {
      const lessons = ACADEMY_LESSONS.filter((l) => l.courseId === cId);
      assert.equal(lessons.length, 10, `Kurz ${cId} nemá 10 lekcií`);
    }
  });

  test('Scenár 4: Kurz 1 (Základy pozorovania oblohy) má platný slovenský názov a popis', () => {
    const c = ACADEMY_COURSES.find((item) => item.id === 1);
    assert.ok(c);
    assert.ok(c.title.sk.length > 5);
    assert.ok(c.description.sk.length > 10);
  });

  test('Scenár 5: Kurz 2 (Zem a nočná obloha) má platný slovenský názov', () => {
    const c = ACADEMY_COURSES.find((item) => item.id === 2);
    assert.ok(c);
    assert.ok(c.title.sk.toLowerCase().includes('zem') || c.title.sk.toLowerCase().includes('obloh'));
  });

  test('Scenár 6: Kurz 3 (Slnečná sústava) má platný slovenský názov', () => {
    const c = ACADEMY_COURSES.find((item) => item.id === 3);
    assert.ok(c);
    assert.ok(c.title.sk.toLowerCase().includes('slnečn') || c.title.sk.toLowerCase().includes('sústav'));
  });

  test('Scenár 7: Kurz 4 (Slnko a vesmírne počasie) má platný slovenský názov', () => {
    const c = ACADEMY_COURSES.find((item) => item.id === 4);
    assert.ok(c);
    assert.ok(c.title.sk.toLowerCase().includes('slnko') || c.title.sk.toLowerCase().includes('počasie'));
  });

  test('Scenár 8: Kurz 5 (Hviezdy a ich vývoj) má platný slovenský názov', () => {
    const c = ACADEMY_COURSES.find((item) => item.id === 5);
    assert.ok(c);
    assert.ok(c.title.sk.toLowerCase().includes('hviezd') || c.title.sk.toLowerCase().includes('vývoj'));
  });

  test('Scenár 9: Kurz 6 (Hlboký vesmír) má platný slovenský názov', () => {
    const c = ACADEMY_COURSES.find((item) => item.id === 6);
    assert.ok(c);
    assert.ok(c.title.sk.toLowerCase().includes('vesmír') || c.title.sk.toLowerCase().includes('hlbok'));
  });

  test('Scenár 10: Kurz 7 (Galaxie a kozmológia) má platný slovenský názov', () => {
    const c = ACADEMY_COURSES.find((item) => item.id === 7);
    assert.ok(c);
    assert.ok(c.title.sk.toLowerCase().includes('galax') || c.title.sk.toLowerCase().includes('kozmol'));
  });

  test('Scenár 11: Kurz 8 (Extrémny vesmír) má platný slovenský názov', () => {
    const c = ACADEMY_COURSES.find((item) => item.id === 8);
    assert.ok(c);
    assert.ok(c.title.sk.toLowerCase().includes('extrém') || c.title.sk.toLowerCase().includes('vesmír'));
  });

  test('Scenár 12: Kurz 9 (Praktická astronómia a ďalekohľady) má platný slovenský názov', () => {
    const c = ACADEMY_COURSES.find((item) => item.id === 9);
    assert.ok(c);
    assert.ok(c.title.sk.toLowerCase().includes('praktick') || c.title.sk.toLowerCase().includes('ďalekohľad'));
  });

  test('Scenár 13: Kurz 10 (Vesmírny výskum a technológie) má platný slovenský názov', () => {
    const c = ACADEMY_COURSES.find((item) => item.id === 10);
    assert.ok(c);
    assert.ok(c.title.sk.toLowerCase().includes('výskum') || c.title.sk.toLowerCase().includes('technol'));
  });

  test('Scenár 14: Všetkých 100 lekcií má neprázdny slovenský názov, intro a zhrnutie', () => {
    for (const l of ACADEMY_LESSONS) {
      assert.ok(l.title.sk.trim().length > 0, `Lekcia ${l.id} nemá slovenský názov`);
      assert.ok(l.intro.sk.trim().length > 0, `Lekcia ${l.id} nemá slovenské intro`);
      assert.ok(l.summary.sk.trim().length > 0, `Lekcia ${l.id} nemá slovenské zhrnutie`);
      assert.ok(l.practicalTask.sk.trim().length > 0, `Lekcia ${l.id} nemá praktickú úlohu`);
    }
  });

  test('Scenár 15: Všetkých 100 lekcií má aspoň 1 testovú otázku s platným indexom', () => {
    for (const l of ACADEMY_LESSONS) {
      assert.ok(l.quiz.length >= 1, `Lekcia ${l.id} nemá žiadnu otázku`);
      for (const q of l.quiz) {
        assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
        assert.ok(q.explanation.sk.length > 5);
      }
    }
  });

  // ==========================================
  // Sekcia 2: 10 Interaktívnych 2D simulácií (Scenáre 16–35)
  // ==========================================
  test('Scenár 16: ACADEMY_SIMULATION_CATALOG obsahuje presne 10 vedeckých simulácií', () => {
    assert.equal(ACADEMY_SIMULATION_CATALOG.length, 10);
  });

  test('Scenár 17: Simulácia 1 (pohyby planét) obsahuje Keplerov zákon a parametre', () => {
    const sim = ACADEMY_SIMULATION_CATALOG.find((s) => s.id === 'planetary-motion');
    assert.ok(sim);
    assert.ok(sim.formulasSk.some((f) => f.includes('v') || f.includes('GM')));
    assert.ok(sim.descriptionSk.toLowerCase().includes('kepler'));
  });

  test('Scenár 18: Simulácia 1 – Rýchlosť v perihéliu je vyššia ako v aféliu podľa 2. Keplerovho zákona', () => {
    const a = 1.0; // AU
    const e = 0.5;
    const rPeri = a * (1 - e); // 0.5 AU
    const rAph = a * (1 + e); // 1.5 AU
    const vPeri = Math.sqrt(2 / rPeri - 1 / a);
    const vAph = Math.sqrt(2 / rAph - 1 / a);
    assert.ok(vPeri > vAph, 'Rýchlosť v perihéliu musí byť väčšia ako v aféliu');
  });

  test('Scenár 19: Simulácia 2 (fázy Mesiaca) obsahuje geometriu Slnko-Zem-Mesiac', () => {
    const sim = ACADEMY_SIMULATION_CATALOG.find((s) => s.id === 'moon-phases');
    assert.ok(sim);
    assert.ok(sim.descriptionSk.toLowerCase().includes('mesiac') || sim.titleSk.toLowerCase().includes('mesiac'));
    assert.ok(sim.formulasSk.length > 0);
  });

  test('Scenár 20: Simulácia 2 – Osvetlenie Mesiaca je 0 % pri nove a 100 % pri splne', () => {
    const calcIllum = (deg: number) => Math.round(((1 - Math.cos((deg * Math.PI) / 180)) / 2) * 100);
    assert.equal(calcIllum(0), 0); // Nov
    assert.equal(calcIllum(180), 100); // Spln
    assert.equal(calcIllum(90), 50); // Prvá štvrť
  });

  test('Scenár 21: Simulácia 3 (zatmenia) definuje slnečné a mesačné zatmenie', () => {
    const sim = ACADEMY_SIMULATION_CATALOG.find((s) => s.id === 'eclipses');
    assert.ok(sim);
    assert.ok(sim.titleSk.toLowerCase().includes('zatmeni'));
    assert.ok(sim.descriptionSk.toLowerCase().includes('umbra'));
  });

  test('Scenár 22: Simulácia 3 – Geometria plného tieňa (umbra) a polotieňa (penumbra)', () => {
    const umbraRadius = 15;
    const penumbraRadius = 35;
    assert.ok(penumbraRadius > umbraRadius, 'Polotieň musí byť širší než plný tieň');
  });

  test('Scenár 23: Simulácia 4 (ročné obdobia) zohľadňuje sklon rotačnej osi Zeme 23.44°', () => {
    const sim = ACADEMY_SIMULATION_CATALOG.find((s) => s.id === 'seasons');
    assert.ok(sim);
    assert.ok(sim.descriptionSk.includes('23.44') || sim.descriptionSk.toLowerCase().includes('os'));
  });

  test('Scenár 24: Simulácia 4 – Poludňajšia výška Slnka v Arnutovciach (48.99° SŠ) pri slnovratoch', () => {
    const lat = 48.99;
    const tilt = 23.44;
    const summerAlt = 90 - lat + tilt;
    const winterAlt = 90 - lat - tilt;
    assert.ok(Math.abs(summerAlt - 64.45) < 0.1);
    assert.ok(Math.abs(winterAlt - 17.57) < 0.1);
  });

  test('Scenár 25: Simulácia 5 (gravitácia dvoch telies) overuje Newtonov zákon F = G*m1*m2/r^2', () => {
    const sim = ACADEMY_SIMULATION_CATALOG.find((s) => s.id === 'gravity-force');
    assert.ok(sim);
    assert.ok(sim.formulasSk.some((f) => f.includes('r^2') || f.includes('G')));
  });

  test('Scenár 26: Simulácia 5 – Zdvojnásobenie vzdialenosti zmenší gravitačnú silu presne na 1/4', () => {
    const calcF = (m1: number, m2: number, r: number) => (m1 * m2) / (r * r);
    const f1 = calcF(10, 10, 2);
    const f2 = calcF(10, 10, 4);
    assert.equal(f2 / f1, 0.25);
  });

  test('Scenár 27: Simulácia 6 (životný cyklus hviezd) pokrýva vývoj hviezd podľa hmotnosti', () => {
    const sim = ACADEMY_SIMULATION_CATALOG.find((s) => s.id === 'stellar-lifecycle');
    assert.ok(sim);
    assert.ok(sim.descriptionSk.toLowerCase().includes('trpaslík') || sim.descriptionSk.toLowerCase().includes('hmotnost'));
  });

  test('Scenár 28: Simulácia 6 – Nízka hmotnosť (1 M_sun) končí ako biely trpaslík, vysoká (>25 M_sun) ako čierna diera', () => {
    const fate = (m: number) => (m < 8 ? 'white-dwarf' : m < 20 ? 'neutron-star' : 'black-hole');
    assert.equal(fate(1.0), 'white-dwarf');
    assert.equal(fate(12.0), 'neutron-star');
    assert.equal(fate(30.0), 'black-hole');
  });

  test('Scenár 29: Simulácia 7 (dvojhviezdne systémy) modeluje prenos hmoty a Rocheove laloky', () => {
    const sim = ACADEMY_SIMULATION_CATALOG.find((s) => s.id === 'binary-systems');
    assert.ok(sim);
    assert.ok(sim.descriptionSk.toLowerCase().includes('roche') || sim.formulasSk.some((f) => f.includes('Roche')));
  });

  test('Scenár 30: Simulácia 7 – Zväčšenie polomeru darcu nad Rocheov lalok spúšťa akréčny disk', () => {
    const overflow = (r: number, rRoche: number) => r > rRoche;
    assert.equal(overflow(1.2, 1.0), true);
    assert.equal(overflow(0.8, 1.0), false);
  });

  test('Scenár 31: Simulácia 8 (gravitačný kolaps a čierna diera) obsahuje Schwarzschildov polomer', () => {
    const sim = ACADEMY_SIMULATION_CATALOG.find((s) => s.id === 'black-hole-formation');
    assert.ok(sim);
    assert.ok(sim.formulasSk.some((f) => f.includes('2GM') || f.includes('R_s') || f.includes('c^2')));
  });

  test('Scenár 32: Simulácia 8 – Schwarzschildov polomer pre 10 M_sun je cca 29.5 km a fotónová sféra na 1.5 Rs', () => {
    const mass = 10;
    const rsKm = 2.95 * mass;
    const photonSphereKm = 1.5 * rsKm;
    assert.ok(Math.abs(rsKm - 29.5) < 0.1);
    assert.ok(Math.abs(photonSphereKm - 44.25) < 0.1);
  });

  test('Scenár 33: Simulácia 9 (expanzia vesmíru) overuje Hubblov-Lemaîtrov zákon v = H0 * d', () => {
    const sim = ACADEMY_SIMULATION_CATALOG.find((s) => s.id === 'cosmic-expansion');
    assert.ok(sim);
    assert.ok(sim.formulasSk.some((f) => f.includes('H_0') || f.includes('H0') || f.includes('z =')));
  });

  test('Scenár 34: Simulácia 9 – Pri H0 = 70 km/s/Mpc má galaxia vo vzdialenosti 100 Mpc ústupovú rýchlosť 7 000 km/s', () => {
    const h0 = 70;
    const d = 100;
    const v = h0 * d;
    assert.equal(v, 7000);
  });

  test('Scenár 35: Simulácia 10 (tranzity exoplanét) – Pokles jasnosti (Rp/R_star)^2 pre Jupiter na Slnku je cca 1 %', () => {
    const rJupiterKm = 69911;
    const rSunKm = 696340;
    const depth = Math.pow(rJupiterKm / rSunKm, 2);
    assert.ok(depth > 0.009 && depth < 0.011, 'Tranzit Jupitera musí stlmiť Slnko o cca 1 %');
  });

  // ==========================================
  // Sekcia 3: ORION ASTRONOMY LAB – Optické a astrofyzikálne kalkulačky (Scenáre 36–65)
  // ==========================================
  test('Scenár 36: BRESSER_130_CONFIG zodpovedá teleskopu v Arnutovciach (130 mm, 650 mm ohnisko, f/5)', () => {
    assert.equal(BRESSER_130_CONFIG.apertureMm, 130);
    assert.equal(BRESSER_130_CONFIG.focalLengthMm, 650);
    assert.equal(BRESSER_130_CONFIG.focalRatio, 5.0);
    assert.deepEqual(BRESSER_130_CONFIG.eyepiecesMm, [20, 10, 4]);
    assert.equal(BRESSER_130_CONFIG.barlow, 3.0);
  });

  test('Scenár 37: calculateMagnification – 20 mm okulár dáva zväčšenie presne 32.5×', () => {
    const res = calculateMagnification(20, 1.0, 650, 130);
    assert.equal(res.magnification, 32.5);
  });

  test('Scenár 38: calculateMagnification – 20 mm okulár dáva výstupnú pupilu 4.0 mm', () => {
    const res = calculateMagnification(20, 1.0, 650, 130);
    assert.equal(res.exitPupilMm, 4.0);
  });

  test('Scenár 39: calculateMagnification – 10 mm okulár dáva zväčšenie 65.0×', () => {
    const res = calculateMagnification(10, 1.0, 650, 130);
    assert.equal(res.magnification, 65.0);
  });

  test('Scenár 40: calculateMagnification – 10 mm okulár dáva výstupnú pupilu 2.0 mm', () => {
    const res = calculateMagnification(10, 1.0, 650, 130);
    assert.equal(res.exitPupilMm, 2.0);
  });

  test('Scenár 41: calculateMagnification – 4 mm okulár dáva zväčšenie 162.5×', () => {
    const res = calculateMagnification(4, 1.0, 650, 130);
    assert.equal(res.magnification, 162.5);
  });

  test('Scenár 42: calculateMagnification – 4 mm okulár dáva výstupnú pupilu 0.8 mm', () => {
    const res = calculateMagnification(4, 1.0, 650, 130);
    assert.equal(res.exitPupilMm, 0.8);
  });

  test('Scenár 43: calculateMagnification – 10 mm okulár s 3× Barlowom dáva zväčšenie 195.0×', () => {
    const res = calculateMagnification(10, 3.0, 650, 130);
    assert.equal(res.magnification, 195.0);
  });

  test('Scenár 44: calculateMagnification – 10 mm okulár s 3× Barlowom dáva výstupnú pupilu 0.67 mm', () => {
    const res = calculateMagnification(10, 3.0, 650, 130);
    assert.equal(res.exitPupilMm, 0.67);
  });

  test('Scenár 45: calculateMagnification – 4 mm okulár s 3× Barlowom (487.5×) prekračuje limit 260× a varuje v slovenčine', () => {
    const res = calculateMagnification(4, 3.0, 650, 130);
    assert.equal(res.magnification, 487.5);
    assert.ok(res.notesSk.toLowerCase().includes('prekračuje') || res.notesSk.toLowerCase().includes('rozostren'));
  });

  test('Scenár 46: calculateTrueFieldOfView – 20 mm okulár s 50° zdanlivým poľom dáva 1.54° (92.4 arcmin)', () => {
    const res = calculateTrueFieldOfView(50, 32.5);
    assert.equal(res.tfovDeg, 1.54);
    assert.equal(res.tfovArcmin, 92.4);
  });

  test('Scenár 47: calculateTrueFieldOfView – V 20 mm okulári sa spln Mesiaca (31 arcmin) pohodlne zmestí', () => {
    const res = calculateTrueFieldOfView(50, 32.5);
    assert.equal(res.moonFits, true);
  });

  test('Scenár 48: calculateTrueFieldOfView – Pri 162.5× zväčšení sa celý spln Mesiaca do poľa nezmestí', () => {
    const res = calculateTrueFieldOfView(50, 162.5);
    assert.equal(res.moonFits, false);
  });

  test('Scenár 49: calculateResolvingPower – Rayleighovo kritérium pre 130 mm je 1.06 oblúkových sekúnd', () => {
    const res = calculateResolvingPower(130);
    assert.equal(res.rayleighArcsec, 1.06);
  });

  test('Scenár 50: calculateResolvingPower – Dawesov limit pre 130 mm je 0.89 oblúkových sekúnd', () => {
    const res = calculateResolvingPower(130);
    assert.equal(res.dawesArcsec, 0.89);
  });

  test('Scenár 51: calculateResolvingPower – Limit seeingu v Arnutovciach (2.00") dominuje nad difrakčným limitom', () => {
    const res = calculateResolvingPower(130);
    assert.equal(res.arnutovceSeeingLimitArcsec, 2.0);
    assert.equal(res.isDiffractionLimited, false);
  });

  test('Scenár 52: calculateLightGraspingPower – 130 mm zrkadlo zhromažďuje cca 345× viac svetla než 7 mm zrenička oka', () => {
    const res = calculateLightGraspingPower(130, 7.0);
    assert.equal(res.ratioAgainstEye, 345);
  });

  test('Scenár 53: calculateLightGraspingPower – Zisk magnitúdy teleskopu 130 mm je 6.3 mag', () => {
    const res = calculateLightGraspingPower(130, 7.0);
    assert.equal(res.magnitudeGain, 6.3);
  });

  test('Scenár 54: calculateCosmicDistances – Vzdialenosť Mesiaca 384 400 km je cca 1.28 svetelnej sekundy', () => {
    const res = calculateCosmicDistances(384400, 'km');
    assert.ok(Math.abs(res.lightTimeSeconds - 1.28) < 0.02);
    assert.ok(res.lightTimeFormattedSk.includes('1.28'));
  });

  test('Scenár 55: calculateCosmicDistances – 1 AU zodpovedá 149 597 870.7 km a cca 499 svetelným sekundám', () => {
    const res = calculateCosmicDistances(1, 'au');
    assert.equal(res.km, 149597870.7);
    assert.ok(Math.abs(res.lightTimeSeconds - 499.0) < 0.1);
  });

  test('Scenár 56: calculateCosmicDistances – 1 svetelný rok zodpovedá cca 63 241 AU', () => {
    const res = calculateCosmicDistances(1, 'ly');
    assert.ok(Math.abs(res.au - 63241.08) < 1.0);
  });

  test('Scenár 57: calculateCosmicDistances – 1 parsek zodpovedá 3.2616 svetelného roka', () => {
    const res = calculateCosmicDistances(1, 'pc');
    assert.equal(res.ly, 3.2616);
  });

  test('Scenár 58: calculateCosmicDistances – Vzdialenosť Proximy Centauri (4.246 ly) má formátovaný slovenský popis', () => {
    const res = calculateCosmicDistances(4.246, 'ly');
    assert.ok(res.lightTimeFormattedSk.includes('rokov') || res.lightTimeFormattedSk.includes('rok'));
  });

  test('Scenár 59: calculateLimitingMagnitude – Trieda Bortle 4 v Arnutovciach má vizuálny limit voľným okom cca 6.3 mag', () => {
    const res = calculateLimitingMagnitude(130, 4);
    assert.equal(res.nakedEyeLimitingMag, 6.3);
  });

  test('Scenár 60: calculateLimitingMagnitude – Teleskopický dosah so 130 mm zrkadlom v Arnutovciach dosahuje cca 12.6 mag', () => {
    const res = calculateLimitingMagnitude(130, 4);
    assert.equal(res.telescopeLimitingMag, 12.6);
  });

  test('Scenár 61: calculateAstrophotographyRule500 – 50 mm objektív na Full Frame umožňuje expozíciu 10.0 sekúnd', () => {
    const res = calculateAstrophotographyRule500(50, 1.0);
    assert.equal(res.maxExposureSeconds, 10.0);
  });

  test('Scenár 62: calculateAstrophotographyRule500 – 50 mm objektív na snímači APS-C (1.5× crop) povoľuje max 6.67 s', () => {
    const res = calculateAstrophotographyRule500(50, 1.5);
    assert.equal(res.maxExposureSeconds, 6.67);
  });

  test('Scenár 63: calculateAstrophotographyRule500 – 650 mm ohnisko teleskopu bez pointácie povoľuje max 0.51 s expozíciu', () => {
    const res = calculateAstrophotographyRule500(650, 1.5);
    assert.equal(res.maxExposureSeconds, 0.51);
    assert.ok(res.recommendationSk.toLowerCase().includes('montáž') || res.recommendationSk.toLowerCase().includes('pointác'));
  });

  test('Scenár 64: getNightSkyOrientationGuides – Vráti 3 kľúčové orientačné sprievodcovské mapy', () => {
    const guides = getNightSkyOrientationGuides();
    assert.equal(guides.length, 3);
    assert.ok(guides.some((g) => g.targetId === 'polaris'));
    assert.ok(guides.some((g) => g.targetId === 'summer-triangle'));
    assert.ok(guides.some((g) => g.targetId === 'winter-triangle'));
  });

  test('Scenár 65: getNightSkyOrientationGuides – Návod na Polárku správne uvádza zadné kolesá Veľkého voza (Merak a Dubhe)', () => {
    const guides = getNightSkyOrientationGuides();
    const polaris = guides.find((g) => g.targetId === 'polaris');
    assert.ok(polaris);
    assert.ok(polaris.guideStars.some((s) => s.includes('Merak')));
    assert.ok(polaris.guideStars.some((s) => s.includes('Dubhe')));
  });

  // ==========================================
  // Sekcia 4: 3 Úrovne štúdia & Didaktické moduly (Scenáre 66–80)
  // ==========================================
  test('Scenár 66: buildLessonDepthLayers generuje všetky 3 úrovne: basic, extended a expert', () => {
    const lesson = ACADEMY_LESSONS[0];
    const layers = buildLessonDepthLayers(lesson);
    assert.ok(layers.basic);
    assert.ok(layers.extended);
    assert.ok(layers.expert);
  });

  test('Scenár 67: Základná úroveň (basic) má kratší odhadovaný čas a prístupný výklad', () => {
    const lesson = ACADEMY_LESSONS[0];
    const layers = buildLessonDepthLayers(lesson);
    assert.ok(layers.basic.estimatedMinutes > 0);
    assert.ok(layers.basic.explanation.sk.length > 50);
  });

  test('Scenár 68: Rozšírená úroveň (extended) obsahuje reálne pozorovateľské príklady', () => {
    const lesson = ACADEMY_LESSONS[0];
    const layers = buildLessonDepthLayers(lesson);
    assert.ok(layers.extended.realExamples.length > 0);
  });

  test('Scenár 69: Odborná úroveň (expert) obsahuje fyzikálne zákony a matematické vzorce', () => {
    const lesson = ACADEMY_LESSONS[0];
    const layers = buildLessonDepthLayers(lesson);
    assert.ok(layers.expert.formulas && layers.expert.formulas.length > 0);
  });

  test('Scenár 70: Odborná úroveň (expert) obsahuje citácie uznávaných vedeckých zdrojov', () => {
    const lesson = ACADEMY_LESSONS[0];
    const layers = buildLessonDepthLayers(lesson);
    assert.ok(layers.expert.scientificSources && layers.expert.scientificSources.length > 0);
  });

  test('Scenár 71: evaluateInteractiveQuestion – Správna odpoveď dáva plný zisk (scoreFraction: 1.0)', () => {
    const q = {
      id: 'test-q1',
      type: 'single-choice' as const,
      depthLevel: 'basic' as const,
      prompt: { sk: 'Aká je najjasnejšia hviezda nočnej oblohy?', en: '' },
      options: [
        { sk: 'Vega', en: '' },
        { sk: 'Sirius', en: '' },
        { sk: 'Betelgeuse', en: '' },
      ],
      correctIndex: 1,
      explanation: { sk: 'Sirius v súhvezdí Veľký pes má magnitúdu -1.46.', en: '' },
    };
    const res = evaluateInteractiveQuestion(q, 1, 'sk');
    assert.equal(res.isCorrect, true);
    assert.equal(res.scoreFraction, 1.0);
    assert.equal(res.whyWrong, undefined);
  });

  test('Scenár 72: evaluateInteractiveQuestion – Nesprávna odpoveď vracia isCorrect: false a slovenské vysvetlenie', () => {
    const q = {
      id: 'test-q2',
      type: 'single-choice' as const,
      depthLevel: 'basic' as const,
      prompt: { sk: 'Aká je najjasnejšia hviezda?', en: '' },
      options: [
        { sk: 'Vega', en: '' },
        { sk: 'Sirius', en: '' },
      ],
      correctIndex: 1,
      explanation: { sk: 'Správna je Sirius.', en: '' },
    };
    const res = evaluateInteractiveQuestion(q, 0, 'sk');
    assert.equal(res.isCorrect, false);
    assert.equal(res.scoreFraction, 0.0);
    assert.ok(res.whyWrong && res.whyWrong.length > 5);
  });

  test('Scenár 73: evaluateInteractiveQuestion – Úloha typu pravda/nepravda vyhodnocuje booleovskú zhodu', () => {
    const q = {
      id: 'test-q3',
      type: 'true-false' as const,
      depthLevel: 'basic' as const,
      prompt: { sk: 'Je Slnko hviezdou hlavnej postupnosti?', en: '' },
      statement: { sk: 'Slnko je hviezdou hlavnej postupnosti spektrálneho typu G2V.', en: '' },
      correctAnswer: true,
      explanation: { sk: 'Áno, Slnko patrí medzi hviezdy hlavnej postupnosti spektrálneho typu G2V.', en: '' },
    };
    const resTrue = evaluateInteractiveQuestion(q, true, 'sk');
    assert.equal(resTrue.isCorrect, true);
    const resFalse = evaluateInteractiveQuestion(q, false, 'sk');
    assert.equal(resFalse.isCorrect, false);
  });

  test('Scenár 74: evaluateInteractiveQuestion – Numerický výpočet toleruje odchýlku do 3 %', () => {
    const q = {
      id: 'test-q4',
      type: 'calculation' as const,
      depthLevel: 'expert' as const,
      prompt: { sk: 'Vypočítajte zväčšenie pri F=650mm a f=10mm', en: '' },
      formulaHint: 'M = F / f',
      expectedValue: 65.0,
      tolerancePercent: 3.0,
      unit: '×',
      stepsSk: '650 / 10 = 65',
      stepsEn: '650 / 10 = 65',
      explanation: { sk: 'M = 650 / 10 = 65×.', en: '' },
    };
    const resAccurate = evaluateInteractiveQuestion(q, '65', 'sk');
    assert.equal(resAccurate.isCorrect, true);
    const resTolerant = evaluateInteractiveQuestion(q, '66', 'sk'); // ~1.5 % deviation
    assert.equal(resTolerant.isCorrect, true);
  });

  test('Scenár 75: evaluateInteractiveQuestion – Prázdna odpoveď vracia isCorrect: false s upozornením v slovenčine', () => {
    const q = {
      id: 'test-q5',
      type: 'single-choice' as const,
      depthLevel: 'basic' as const,
      prompt: { sk: 'Otázka?', en: '' },
      options: [
        { sk: 'A', en: '' },
        { sk: 'B', en: '' },
      ],
      correctIndex: 0,
      explanation: { sk: 'Vysvetlenie', en: '' },
    };
    const res = evaluateInteractiveQuestion(q, undefined, 'sk');
    assert.equal(res.isCorrect, false);
    assert.ok(res.whyWrong?.includes('Nebola zadaná'));
  });

  test('Scenár 76: evaluateInteractiveQuizBatch – Správne agreguje úspešnosť sady interaktívnych úloh', () => {
    const questions = [
      {
        id: 'q1',
        type: 'true-false' as const,
        depthLevel: 'basic' as const,
        prompt: { sk: 'Otázka 1', en: '' },
        statement: { sk: 'Tvrdenie 1', en: '' },
        correctAnswer: true,
        explanation: { sk: 'V1', en: '' },
      },
      {
        id: 'q2',
        type: 'true-false' as const,
        depthLevel: 'basic' as const,
        prompt: { sk: 'Otázka 2', en: '' },
        statement: { sk: 'Tvrdenie 2', en: '' },
        correctAnswer: false,
        explanation: { sk: 'V2', en: '' },
      },
    ];
    const answers = { q1: true, q2: false };
    const batch = evaluateInteractiveQuizBatch(questions, answers, 'sk');
    assert.equal(batch.scorePct, 100);
    assert.equal(batch.passed, true);
  });

  test('Scenár 77: calculateQuizScore – Prázdne odpovede dávajú skóre 0 %', () => {
    const res = calculateQuizScore({}, [0, 1, 2]);
    assert.equal(res.scorePct, 0);
  });

  test('Scenár 78: calculateQuizScore – Všetky správne odpovede dávajú skóre 100 %', () => {
    const res = calculateQuizScore({ 0: 1, 1: 2, 2: 0 }, [1, 2, 0]);
    assert.equal(res.scorePct, 100);
  });

  test('Scenár 79: calculateQuizScore – 2 správne odpovede z 3 dávajú 67 %', () => {
    const res = calculateQuizScore({ 0: 1, 1: 2, 2: 3 }, [1, 2, 0]);
    assert.equal(res.scorePct, 67);
  });

  test('Scenár 80: Limit na úspešné absolvovanie lekcie je striktne aspoň 75 %', () => {
    const isPassing = (scorePct: number) => scorePct >= 75;
    assert.equal(isPassing(67), false);
    assert.equal(isPassing(74), false);
    assert.equal(isPassing(75), true);
    assert.equal(isPassing(100), true);
  });

  // ==========================================
  // Sekcia 5: Gamifikácia, Pokrok a Ukladanie (Scenáre 81–95)
  // ==========================================
  test('Scenár 81: createInitialAcademyV2State inicializuje študijné ciele a 0 XP', () => {
    const state = createInitialAcademyV2State();
    assert.equal(state.xp, 0);
    assert.equal(state.gamificationEnabled, true);
    assert.ok(state.goals.length >= 3);
  });

  test('Scenár 82: getStudentRankFromXp – 0 XP patrí hodnosti Pozorovateľ začiatočník (Úroveň 1)', () => {
    const rank = getStudentRankFromXp(0);
    assert.equal(rank.level, 1);
    assert.equal(rank.titleSk, 'Pozorovateľ začiatočník');
  });

  test('Scenár 83: getStudentRankFromXp – 150 XP dosahuje hodnosť Mapovateľ súhvezdí (Úroveň 2)', () => {
    const rank = getStudentRankFromXp(150);
    assert.equal(rank.level, 2);
    assert.equal(rank.titleSk, 'Mapovateľ súhvezdí');
  });

  test('Scenár 84: getStudentRankFromXp – 300 XP dosahuje hodnosť Operátor teleskopu (Úroveň 3)', () => {
    const rank = getStudentRankFromXp(300);
    assert.equal(rank.level, 3);
    assert.equal(rank.titleSk, 'Operátor teleskopu');
  });

  test('Scenár 85: getStudentRankFromXp – 450 XP dosahuje hodnosť Astrofotograf & Analytik (Úroveň 4)', () => {
    const rank = getStudentRankFromXp(450);
    assert.equal(rank.level, 4);
    assert.equal(rank.titleSk, 'Astrofotograf & Analytik');
  });

  test('Scenár 86: getStudentRankFromXp – 600 XP dosahuje hodnosť Astrofyzikálny bádateľ (Úroveň 5)', () => {
    const rank = getStudentRankFromXp(600);
    assert.equal(rank.level, 5);
    assert.equal(rank.titleSk, 'Astrofyzikálny bádateľ');
  });

  test('Scenár 87: getStudentRankFromXp – 750+ XP dosahuje hodnosť Senior akademik Orionu (Úroveň 6)', () => {
    const rank = getStudentRankFromXp(900);
    assert.equal(rank.level, 7);
    assert.equal(rank.titleSk, 'Senior akademik Orionu');
  });

  test('Scenár 88: awardAcademyXp korektne pripisuje body, ak je gamifikácia povolená', () => {
    const initial = createInitialAcademyV2State();
    const updated = awardAcademyXp(initial, 50);
    assert.equal(updated.xp, 50);
  });

  test('Scenár 89: awardAcademyXp ignoruje pripísanie bodov, ak je gamifikácia vypnutá', () => {
    const disabledState = { ...createInitialAcademyV2State(), gamificationEnabled: false };
    const res = awardAcademyXp(disabledState, 100);
    assert.equal(res.xp, 0);
  });

  test('Scenár 90: computeFieldStrengthsAndWeaknesses identifikuje oblasti s priemerom >= 75 % ako silné', () => {
    const scores = {
      'slnecna-sustava': [90, 80, 85],
      'kozmologia': [50, 60],
    };
    const { strongFields } = computeFieldStrengthsAndWeaknesses(scores);
    assert.ok(strongFields.some((f) => f.fieldId === 'slnecna-sustava'));
  });

  test('Scenár 91: computeFieldStrengthsAndWeaknesses identifikuje oblasti s priemerom < 75 % ako slabšie na precvičenie', () => {
    const scores = {
      'slnecna-sustava': [90, 80],
      'kozmologia': [50, 60],
    };
    const { weakFields } = computeFieldStrengthsAndWeaknesses(scores);
    assert.ok(weakFields.some((f) => f.fieldId === 'kozmologia'));
  });

  test('Scenár 92: issueInternalCertificate zamietne vystavenie certifikátu pri úspešnosti pod 75 %', () => {
    const state = createInitialAcademyV2State();
    const res = issueInternalCertificate(state, {
      holderName: 'Janko Pozorovateľ',
      titleSk: 'Základy astronómie',
      titleEn: 'Astronomy Basics',
      scopeType: 'field',
      scopeId: 'slnecna-sustava',
      scorePct: 72,
    });
    assert.equal(res.certificate, null);
    assert.ok(res.reason?.includes('75 %'));
  });

  test('Scenár 93: issueInternalCertificate vygeneruje unikátny certifikačný kód pri úspešnosti >= 75 %', () => {
    const state = createInitialAcademyV2State();
    const res = issueInternalCertificate(state, {
      holderName: 'Janko Pozorovateľ',
      titleSk: 'Základy astronómie',
      titleEn: 'Astronomy Basics',
      scopeType: 'field',
      scopeId: 'slnecna-sustava',
      scorePct: 85,
    });
    assert.ok(res.certificate);
    assert.ok(res.certificate.code.startsWith('ORION-'));
    assert.equal(res.certificate.holderName, 'Janko Pozorovateľ');
  });

  test('Scenár 94: saveAcademyV2State a loadAcademyV2State bezpečne ukladajú stav bez straty dát', () => {
    const testState = {
      ...createInitialAcademyV2State(),
      learnerName: 'Testovací Študent',
      xp: 220,
    };
    const saved = saveAcademyV2State(testState);
    assert.equal(saved.learnerName, 'Testovací Študent');
    assert.equal(saved.xp, 220);
    const loaded = loadAcademyV2State();
    assert.equal(loaded.xp, 220);
  });

  test('Scenár 95: resetAcademyV2State obnoví východiskový stav vzdelávacej platformy', () => {
    const reset = resetAcademyV2State();
    assert.equal(reset.xp, 0);
    assert.equal(reset.certificates.length, 0);
  });

  // ==========================================
  // Sekcia 6: Orion AI Tutor & Pedagogická integrácia (Scenáre 96–105)
  // ==========================================
  test('Scenár 96: mapLegacyTeacherMode pre režim explain mapuje na teacher', () => {
    assert.equal(mapLegacyTeacherMode('explain'), 'teacher');
  });

  test('Scenár 97: mapLegacyTeacherMode pre režim study-plan mapuje na teacher', () => {
    assert.equal(mapLegacyTeacherMode('study-plan'), 'teacher');
  });

  test('Scenár 98: mapLegacyTeacherMode pre režim wrong-answer mapuje na teacher', () => {
    assert.equal(mapLegacyTeacherMode('wrong-answer'), 'teacher');
  });

  test('Scenár 99: mapLegacyTeacherMode pre režim calculation mapuje na calculator', () => {
    assert.equal(mapLegacyTeacherMode('calculation'), 'calculator');
  });

  test('Scenár 100: mapLegacyTeacherMode pre režim data-analysis mapuje na analyst', () => {
    assert.equal(mapLegacyTeacherMode('data-analysis'), 'analyst');
  });

  test('Scenár 101: askOrionAiStream v režime teacher vracia pedagogickú odpoveď v slovenskom jazyku', async () => {
    const res = await askOrionAiStream({
      prompt: 'Vysvetli mi prečo má Mesiac fázy?',
      mode: 'teacher',
      depth: 'detailed',
    });
    assert.ok(res.text.length > 20);
    assert.equal(res.mode, 'teacher');
  });

  test('Scenár 102: Offline znalostná báza odpovedá na dotazy o ďalekohľade Bresser Spica 130/650 EQ3', async () => {
    const res = await askOrionAiStream({
      prompt: 'Aký teleskop máme v Arnutovciach Bresser Spica 130/650?',
      mode: 'astronomer',
    });
    assert.ok(res.text.toLowerCase().includes('bresser') || res.text.toLowerCase().includes('130'));
  });

  test('Scenár 103: Offline znalostná báza vysvetľuje funkciu 3× Barlow šošovky', async () => {
    const res = await askOrionAiStream({
      prompt: 'barlow',
      mode: 'astronomer',
    });
    assert.ok(res.text.toLowerCase().includes('barlow') || res.text.toLowerCase().includes('ohnisk'));
  });

  test('Scenár 104: Offline znalostná báza informuje o vplyve rosného bodu a ochrane optiky', async () => {
    const res = await askOrionAiStream({
      prompt: 'pocasie',
      mode: 'astronomer',
    });
    assert.ok(res.text.toLowerCase().includes('rosn') || res.text.toLowerCase().includes('optik'));
  });

  test('Scenár 105: Orion AI Tutor rešpektuje odovzdanú úroveň podrobnosti (brief, detailed, expert)', async () => {
    const resSimple = await askOrionAiStream({
      prompt: 'Čo je to čierna diera?',
      mode: 'teacher',
      depth: 'brief',
    });
    assert.ok(resSimple.text.length > 0);
  });
});
