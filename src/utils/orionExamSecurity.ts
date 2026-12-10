/**
 * Bezpečnostná a časová kontrola skúšok Orion Academy.
 * Zaznamenáva čas začiatku, čas každého kroku a používa viaczložkovú analýzu proti náhodnému tipovaniu a botom.
 * Dôležité: Samotné rýchle odpovedanie alebo rýchle písanie NIKDY nesmie automaticky zneplatniť pokus.
 */

export interface ExamQuestionTiming {
  questionId: string;
  answeredAtMs: number;
  durationMs: number;
}

export interface ExamSecurityEvaluationInput {
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  startedAtMs: number;
  submittedAtMs: number;
  questionTimings: ExamQuestionTiming[];
  singleChoiceSelections?: number[];
}

export interface ExamSecurityEvaluationResult {
  validAttempt: boolean;
  triggeredSignals: string[];
  reasonsSk: string[];
  totalDurationMs: number;
  meanQuestionMs: number;
  incorrectCount: number;
}

export function evaluateExamAntiGuessing(
  input: ExamSecurityEvaluationInput
): ExamSecurityEvaluationResult {
  const totalQuestions = Math.max(1, input.totalQuestions);
  const answeredCount = Math.max(0, input.answeredCount);
  const correctCount = Math.max(0, Math.min(totalQuestions, input.correctCount));
  const incorrectCount = Math.max(0, totalQuestions - correctCount);
  const totalDurationMs = Math.max(0, input.submittedAtMs - input.startedAtMs);
  const effectiveDivisor = Math.max(1, answeredCount);
  const meanQuestionMs = Math.round(totalDurationMs / effectiveDivisor);

  const triggeredSignals: string[] = [];
  const reasonsSk: string[] = [];

  // Signál 1: Neprimerane krátky celkový čas na jednu otázku pri >= 4 otázkach (< 1.2 s/otázku)
  if (totalQuestions >= 4 && meanQuestionMs < 1200) {
    triggeredSignals.push('too_fast_overall');
    reasonsSk.push(
      `Priemerný čas na otázku bol iba ${(meanQuestionMs / 1000).toFixed(2)} s (celkový čas ${(totalDurationMs / 1000).toFixed(1)} s), čo nestačí na prečítanie zadaní.`
    );
  }

  // Signál 2: Séria >= 4 po sebe idúcich kliknutí pod 350 ms
  const sortedTimings = [...input.questionTimings].sort((a, b) => a.answeredAtMs - b.answeredAtMs);
  let rapidStreak = 0;
  let maxRapidStreak = 0;
  for (const t of sortedTimings) {
    if (t.durationMs > 0 && t.durationMs <= 350) {
      rapidStreak += 1;
      if (rapidStreak > maxRapidStreak) maxRapidStreak = rapidStreak;
    } else {
      rapidStreak = 0;
    }
  }
  if (maxRapidStreak >= 4) {
    triggeredSignals.push('rapid_fire_sequence');
    reasonsSk.push(
      `Zaznamenaná séria ${maxRapidStreak} odpovedí odoslaných po sebe v intervale pod 0,35 sekundy.`
    );
  }

  // Signál 3: Strojová rovnomernosť (rozptyl časov pod 45 ms pri < 900 ms priemere a >= 5 otázkach)
  if (sortedTimings.length >= 5) {
    const durations = sortedTimings.map((t) => t.durationMs);
    const avg = durations.reduce((s, d) => s + d, 0) / durations.length;
    const variance = durations.reduce((s, d) => s + Math.pow(d - avg, 2), 0) / durations.length;
    const stdDev = Math.sqrt(variance);
    if (stdDev < 45 && avg < 900) {
      triggeredSignals.push('uniform_machine_cadence');
      reasonsSk.push(
        `Časový odstup medzi odpoveďami bol neprirodzene rovnomerný (rozptyl ${Math.round(stdDev)} ms), čo zodpovedá automatizovanému skriptu.`
      );
    }
  }

  // Signál 4: Mechanický vzor výberu (všetky rovnaké A/A/A alebo cyklické A-B-C-D) pri nízkej úspešnosti alebo veľmi nízkom čase
  const picks = input.singleChoiceSelections || [];
  if (picks.length >= 5) {
    const allSame = picks.every((p) => p === picks[0]);
    const isCyclic = picks.every((p, idx) => p === idx % 4);
    const isAlt = picks.every((p, idx) => p === idx % 2);
    const accuracyRatio = correctCount / totalQuestions;
    if ((allSame || isCyclic || isAlt) && (accuracyRatio < 0.6 || meanQuestionMs < 2500)) {
      triggeredSignals.push('monotonous_pattern');
      reasonsSk.push(
        'Odpovede vykazujú mechanický opakujúci sa vzor bez čítania rôznych typov možností.'
      );
    }
  }

  // Signál 5: Neúplné hromadné odoslanie (< 40 % zodpovedaných otázok pri >= 4 otázkach)
  if (totalQuestions >= 4 && answeredCount / totalQuestions < 0.4) {
    triggeredSignals.push('incomplete_spam');
    reasonsSk.push(
      `Bolo zodpovedaných iba ${answeredCount} z ${totalQuestions} otázok.`
    );
  }

  // Extrémny automatizovaný bot-burst (< 400 ms na celú skúšku s >= 5 otázkami)
  const isExtremeBotBurst = totalQuestions >= 5 && totalDurationMs < 400;

  // Pravidlo viacerých signálov: samotný jeden signál (napr. rýchle odpovedanie) pokus nezneplatní
  const validAttempt = !isExtremeBotBurst && triggeredSignals.length < 2;

  if (isExtremeBotBurst && !triggeredSignals.includes('extreme_bot_burst')) {
    triggeredSignals.push('extreme_bot_burst');
    reasonsSk.unshift(
      `Skúška s ${totalQuestions} otázkami bola odoslaná za ${totalDurationMs} ms, čo nie je ľudsky uskutočniteľné.`
    );
  }

  return {
    validAttempt,
    triggeredSignals,
    reasonsSk: validAttempt ? [] : reasonsSk,
    totalDurationMs,
    meanQuestionMs,
    incorrectCount,
  };
}
