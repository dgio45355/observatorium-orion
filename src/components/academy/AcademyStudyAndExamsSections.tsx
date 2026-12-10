import React, { useMemo, useState } from 'react';
import {
  ACADEMY_EXAMS_V2,
  ACADEMY_STUDY_PATHS,
  TEN_QUESTION_TYPES_SHOWCASE,
} from '../../data/academy/curriculum';
import { ACADEMY_STUDY_FIELDS } from '../../data/academy/fields';
import { pickText, tUi } from '../../data/academy/i18n';
import {
  AcademyExam,
  AcademyLanguage,
  AcademyStudyPathId,
  AcademyV2State,
  InteractiveQuestion,
} from '../../types/academy';
import { ACADEMY_PASS_THRESHOLD, AcademyDashboardStats, getAcademyGrade } from '../../utils/academyLogic';
import {
  evaluateInteractiveQuizBatch,
  QuestionResponseValue,
} from '../../utils/academyQuizEngine';
import { computeFieldStrengthsAndWeaknesses } from '../../utils/academyState';
import { evaluateExamAntiGuessing, ExamQuestionTiming } from '../../utils/orionExamSecurity';
import { InteractiveQuestionCard } from './InteractiveQuestionCard';

interface MyStudyProps {
  lang: AcademyLanguage;
  v2State: AcademyV2State;
  stats: AcademyDashboardStats;
  onToggleStudyPath: (pathId: AcademyStudyPathId) => void;
  onToggleGoalDone: (goalId: string) => void;
  onAddGoal: (title: string, targetCount: number) => void;
  onOpenLesson: (lessonId: number) => void;
}

export function AcademyMyStudySection({
  lang,
  v2State,
  stats,
  onToggleStudyPath,
  onToggleGoalDone,
  onAddGoal,
  onOpenLesson,
}: MyStudyProps) {
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalTarget, setNewGoalTarget] = useState(5);

  const analytics = useMemo(
    () => computeFieldStrengthsAndWeaknesses(v2State.fieldScores),
    [v2State.fieldScores]
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h2 className="font-headline-md text-2xl text-on-surface">Moje štúdium a osobné študijné cesty</h2>
        <p className="text-sm text-on-surface-variant">
          Kombinujte rôzne spôsoby štúdia, sledujte silné a slabé oblasti naprieč 16 odbormi, osobné ciele a históriu štúdia. Všetky údaje zostávajú len lokálne vo vašom zariadení (a len pri udelenom súhlase).
        </p>
      </div>

      {/* 6 Combinable Study Paths */}
      <section className="flex flex-col gap-3">
        <h3 className="font-title-md text-base text-primary font-semibold">
          6 študijných ciest (možno ľubovoľne kombinovať)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACADEMY_STUDY_PATHS.map((path) => {
            const active = v2State.activeStudyPaths.includes(path.id);
            return (
              <button
                key={path.id}
                type="button"
                onClick={() => onToggleStudyPath(path.id)}
                className={`text-left p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                  active
                    ? 'bg-primary/10 border-primary shadow-md'
                    : 'bg-surface-container-low border-outline-variant/25 hover:border-primary/40'
                }`}
              >
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-electric">{pickText(path.badgeText, lang)}</span>
                    <span className={active ? 'text-primary font-bold' : 'text-on-surface-variant'}>
                      {active ? 'Aktívna ✓' : 'Aktivovať'}
                    </span>
                  </div>
                  <h4 className="font-title-md text-base text-on-surface font-semibold">
                    {pickText(path.title, lang)}
                  </h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {pickText(path.description, lang)}
                  </p>
                </div>
                <span className="text-[11px] font-mono text-on-surface-variant">
                  Odporúčané pre: {pickText(path.recommendedFor, lang)}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Progress & Field Strengths / Weaknesses */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/25 flex flex-col gap-4">
          <h3 className="font-title-md text-base text-on-surface font-semibold">Silné a slabé oblasti</h3>
          {analytics.strongFields.length === 0 && analytics.weakFields.length === 0 ? (
            <p className="text-xs text-on-surface-variant">
              Zatiaľ ste nevyhodnotili žiadny test alebo skúšku. Po absolvovaní prvých kvízov sa tu automaticky zobrazia vaše silné oblasti (≥ 75 %) aj témy odporúčané na precvičenie (&lt; 75 %).
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="bg-emerald-500/10 border border-emerald-500/25 rounded-xl p-4 flex flex-col gap-2">
                <span className="font-mono text-emerald-300 font-semibold">Silné oblasti (≥ 75 %)</span>
                {analytics.strongFields.length === 0 ? (
                  <span className="text-on-surface-variant">Zatiaľ bez oblasti nad 75 %.</span>
                ) : (
                  analytics.strongFields.map((s) => (
                    <div key={s.fieldId} className="flex justify-between">
                      <span>{s.titleSk}</span>
                      <strong className="font-mono tabular-nums">{s.avgPct}%</strong>
                    </div>
                  ))
                )}
              </div>
              <div className="bg-amber-500/10 border border-amber-500/25 rounded-xl p-4 flex flex-col gap-2">
                <span className="font-mono text-amber-300 font-semibold">Oblasti na zlepšenie (&lt; 75 %)</span>
                {analytics.weakFields.length === 0 ? (
                  <span className="text-on-surface-variant">Žiadne slabé oblasti.</span>
                ) : (
                  analytics.weakFields.map((w) => (
                    <div key={w.fieldId} className="flex justify-between">
                      <span>{w.titleSk}</span>
                      <strong className="font-mono tabular-nums">{w.avgPct}%</strong>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          <div className="pt-3 border-t border-outline-variant/15 flex flex-col gap-2">
            <span className="text-xs font-mono text-primary">Vybrané odbory v pláne ({v2State.selectedFieldIds.length})</span>
            <div className="flex flex-wrap gap-2 text-xs text-on-surface-variant">
              {v2State.selectedFieldIds.map((id) => {
                const f = ACADEMY_STUDY_FIELDS.find((x) => x.id === id);
                return f ? <span key={id} className="px-2.5 py-1 rounded-lg bg-surface-container">{f.title.sk}</span> : null;
              })}
            </div>
          </div>
        </div>

        {/* Personal Goals */}
        <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/25 flex flex-col gap-4">
          <h3 className="font-title-md text-base text-on-surface font-semibold">Osobné študijné ciele</h3>
          <div className="flex flex-col gap-2.5">
            {v2State.goals.map((goal) => (
              <div
                key={goal.id}
                className="flex items-center justify-between gap-3 bg-surface-container p-3 rounded-xl border border-outline-variant/20"
              >
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onToggleGoalDone(goal.id)}
                    className="text-primary cursor-pointer"
                    aria-label={`Prepnúť cieľ ${goal.title}`}
                  >
                    <span className="material-symbols-outlined text-lg">
                      {goal.completed ? 'check_circle' : 'radio_button_unchecked'}
                    </span>
                  </button>
                  <span className={`text-xs sm:text-sm ${goal.completed ? 'line-through text-on-surface-variant' : 'text-on-surface'}`}>
                    {goal.title}
                  </span>
                </div>
                <span className="text-xs font-mono text-electric tabular-nums">Cieľ: {goal.targetCount}</span>
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newGoalTitle.trim()) return;
              onAddGoal(newGoalTitle.trim(), newGoalTarget);
              setNewGoalTitle('');
            }}
            className="flex flex-wrap gap-2 pt-2 border-t border-outline-variant/15"
          >
            <input
              type="text"
              value={newGoalTitle}
              onChange={(e) => setNewGoalTitle(e.target.value)}
              placeholder="Nový osobný cieľ (napr. Zvládnuť exoplanéty)…"
              className="flex-1 min-w-[180px] bg-surface-container border border-outline-variant/30 rounded-xl px-3 py-2 text-xs text-on-surface"
            />
            <input
              type="number"
              min="1"
              max="100"
              value={newGoalTarget}
              onChange={(e) => setNewGoalTarget(Number(e.target.value) || 1)}
              aria-label="Cieľový počet"
              className="w-16 bg-surface-container border border-outline-variant/30 rounded-xl px-2 py-2 text-xs font-mono text-on-surface"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-primary text-on-primary text-xs font-semibold cursor-pointer"
            >
              Pridať cieľ
            </button>
          </form>
        </div>
      </div>

      {/* History & In Progress */}
      <div className="bg-surface-container-low rounded-2xl p-6 border border-outline-variant/25 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="font-title-md text-base text-on-surface font-semibold">História štúdia a skúšok</h3>
          <span className="text-xs font-mono text-on-surface-variant tabular-nums">
            Dokončených lekcií: {stats.completedLessonsCount} · Skúšky: {v2State.examHistory.length}
          </span>
        </div>
        {v2State.examHistory.length === 0 && stats.recentActivity.length === 0 ? (
          <div className="flex items-center justify-between text-xs text-on-surface-variant">
            <span>Zatiaľ nemáte zaznamenanú históriu. Začnite prvou lekciou alebo skúškou.</span>
            <button
              type="button"
              onClick={() => onOpenLesson(1)}
              className="text-primary font-semibold cursor-pointer"
            >
              Otvoriť Lekciu 1 →
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {v2State.examHistory.slice(0, 6).map((ex) => (
              <div key={ex.id} className="bg-surface-container p-3 rounded-xl text-xs flex justify-between items-center">
                <span className="truncate pr-2">{ex.title}</span>
                <span className={`font-mono font-bold tabular-nums ${ex.passed ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {ex.scorePct}% ({ex.grade})
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

interface AcademyExamsProps {
  lang: AcademyLanguage;
  v2State: AcademyV2State;
  onSubmitExamResult: (params: {
    exam: AcademyExam;
    scorePct: number;
    passed: boolean;
    startedAtIso: string;
    totalDurationMs: number;
    correctCount: number;
    incorrectCount: number;
    totalQuestions: number;
    validAttempt: boolean;
    invalidationReasons: string[];
    questionTimings: ExamQuestionTiming[];
  }) => void;
}

export function AcademyExamsSection({ lang, v2State, onSubmitExamResult }: AcademyExamsProps) {
  const [selectedExamId, setSelectedExamId] = useState<string>('exam-comprehensive');
  const [answers, setAnswers] = useState<Record<string, QuestionResponseValue>>({});
  const [startedAtMs, setStartedAtMs] = useState<number>(() => Date.now());
  const [lastInteractionMs, setLastInteractionMs] = useState<number>(() => Date.now());
  const [questionTimings, setQuestionTimings] = useState<ExamQuestionTiming[]>([]);
  const [securityReport, setSecurityReport] = useState<ReturnType<typeof evaluateExamAntiGuessing> | null>(null);
  const [evaluated, setEvaluated] = useState<ReturnType<typeof evaluateInteractiveQuizBatch> | null>(null);

  const selectedExam = ACADEMY_EXAMS_V2.find((e) => e.id === selectedExamId) || ACADEMY_EXAMS_V2[0];

  const activeQuestions: InteractiveQuestion[] = useMemo(() => {
    if (selectedExam.interactiveQuestions && selectedExam.interactiveQuestions.length > 0) {
      return selectedExam.interactiveQuestions;
    }
    return selectedExam.questions.map((q, idx) => ({
      id: `${selectedExam.id}-q-${idx}`,
      type: 'single-choice',
      fieldId: selectedExam.fieldId,
      prompt: q.question,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation,
    }));
  }, [selectedExam]);

  const handleRecordAnswer = (questionId: string, val: QuestionResponseValue) => {
    const now = Date.now();
    const durationMs = Math.max(10, now - lastInteractionMs);
    setLastInteractionMs(now);
    setAnswers((prev) => ({ ...prev, [questionId]: val }));
    setQuestionTimings((prev) => {
      const rest = prev.filter((item) => item.questionId !== questionId);
      return [...rest, { questionId, answeredAtMs: now, durationMs }];
    });
  };

  const handleEvaluate = () => {
    const now = Date.now();
    const res = evaluateInteractiveQuizBatch(activeQuestions, answers, lang);
    const singleChoiceSelections = activeQuestions
      .filter((q) => q.type === 'single-choice' && typeof answers[q.id] === 'number')
      .map((q) => answers[q.id] as number);

    const security = evaluateExamAntiGuessing({
      totalQuestions: activeQuestions.length,
      answeredCount: Object.keys(answers).length,
      correctCount: res.correctCount,
      startedAtMs,
      submittedAtMs: now,
      questionTimings,
      singleChoiceSelections,
    });

    const finalPassed = security.validAttempt && res.scorePct >= ACADEMY_PASS_THRESHOLD;
    setSecurityReport(security);
    setEvaluated({
      ...res,
      passed: finalPassed,
    });

    onSubmitExamResult({
      exam: selectedExam,
      scorePct: res.scorePct,
      passed: finalPassed,
      startedAtIso: new Date(startedAtMs).toISOString(),
      totalDurationMs: security.totalDurationMs,
      correctCount: res.correctCount,
      incorrectCount: security.incorrectCount,
      totalQuestions: activeQuestions.length,
      validAttempt: security.validAttempt,
      invalidationReasons: security.reasonsSk,
      questionTimings,
    });
  };

  const handleReset = (nextId?: string) => {
    if (nextId) setSelectedExamId(nextId);
    const now = Date.now();
    setAnswers({});
    setQuestionTimings([]);
    setStartedAtMs(now);
    setLastInteractionMs(now);
    setSecurityReport(null);
    setEvaluated(null);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-headline-md text-2xl text-on-surface">
            {tUi('examsHeading', lang)} · Minimum {ACADEMY_PASS_THRESHOLD} %
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
            Vyberte si komplexnú skúšku, skúšku úrovne alebo skúšku konkrétneho kurzu. Vyhodnotenie zaznamenáva presné časy odpovedí a chráni objektivitu skúšky proti náhodnému tipovaniu.
          </p>
        </div>

        <select
          aria-label="Výber skúšky"
          value={selectedExamId}
          onChange={(e) => handleReset(e.target.value)}
          className="bg-[#0D1323] border border-outline-variant/35 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-on-surface max-w-full"
        >
          <option value="exam-comprehensive">
            Komplexná skúška Akadémie Orion (všetkých 10 typov otázok · min. {ACADEMY_PASS_THRESHOLD} %)
          </option>
          {ACADEMY_EXAMS_V2.filter((e) => e.id !== 'exam-comprehensive').map((ex) => (
            <option key={ex.id} value={ex.id}>
              {ex.title.sk} (min. {ACADEMY_PASS_THRESHOLD} %)
            </option>
          ))}
        </select>
      </div>

      {selectedExamId === 'exam-comprehensive' && (
        <div className="bg-[#0D1323] p-4 rounded-xl border border-electric/25 text-xs text-on-surface-variant">
          Tento test priamo demonštruje všetkých <strong className="text-primary">{TEN_QUESTION_TYPES_SHOWCASE.length} typov otázok</strong>: výber jednej aj viacerých odpovedí, pravda/nepravda, dopĺňanie slov, priraďovanie pojmov, priraďovanie schém, astronomické výpočty, otvorené odpovede, vedecký problém a simulačnú otázku. Na zloženie je potrebných aspoň <strong className="text-emerald-300">{ACADEMY_PASS_THRESHOLD} %</strong>.
        </div>
      )}

      {evaluated && securityReport && (
        <div
          className={`p-5 rounded-2xl border flex flex-col gap-3 ${
            evaluated.passed
              ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200'
              : 'bg-rose-500/15 border-rose-500/40 text-rose-200'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-sm font-mono font-bold tabular-nums">
                Výsledok: {evaluated.scorePct} % · Známka {getAcademyGrade(evaluated.scorePct).letter} ({evaluated.correctCount}/{evaluated.totalCount} správne, {securityReport.incorrectCount} nesprávne)
              </div>
              <div className="text-xs font-mono opacity-85 mt-0.5 tabular-nums">
                Čas riešenia: {(securityReport.totalDurationMs / 1000).toFixed(1)} s · Priemer na otázku: {(securityReport.meanQuestionMs / 1000).toFixed(1)} s
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleReset()}
              className="px-4 py-2 rounded-xl bg-[#0D1323] text-on-surface text-xs font-semibold border border-outline-variant/30 cursor-pointer"
            >
              Opakovať skúšku
            </button>
          </div>

          {!securityReport.validAttempt ? (
            <div className="p-3 rounded-xl bg-rose-950/70 border border-rose-400/40 text-xs text-rose-100 flex flex-col gap-1">
              <strong className="font-semibold">Pokus označený ako neplatný (viaczložková ochrana pred tipovaním):</strong>
              <ul className="list-disc list-inside space-y-0.5">
                {securityReport.reasonsSk.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="text-xs">
              {evaluated.passed
                ? `Skúšku ste úspešne zložili nad hranicou ${ACADEMY_PASS_THRESHOLD} %! Výsledok bol zapísaný vrátane časovej telemetrie a môžete si vygenerovať interný certifikát.`
                : `Pre zloženie je potrebných ≥ ${ACADEMY_PASS_THRESHOLD} %. Nižšie nájdete rozbor každej nesprávnej odpovede a správne riešenie.`}
            </p>
          )}
        </div>
      )}

      <div className="flex flex-col gap-5">
        {activeQuestions.map((q, idx) => (
          <InteractiveQuestionCard
            key={q.id}
            question={q}
            index={idx}
            lang={lang}
            value={answers[q.id]}
            evaluation={evaluated?.results[q.id]}
            disabled={Boolean(evaluated)}
            onChange={(val) => handleRecordAnswer(q.id, val)}
          />
        ))}
      </div>

      {!evaluated && (
        <div className="flex items-center justify-between pt-2">
          <span className="text-xs font-mono text-on-surface-variant">
            Zodpovedaných: {Object.keys(answers).length} / {activeQuestions.length}
          </span>
          <button
            type="button"
            onClick={handleEvaluate}
            className="px-6 py-3 rounded-xl bg-primary text-on-primary font-semibold text-sm hover:bg-primary-container cursor-pointer"
          >
            Vyhodnotiť skúšku a zobraziť riešenia
          </button>
        </div>
      )}

      {/* History summary with full timing telemetry */}
      {v2State.examHistory.length > 0 && (
        <div className="bg-[#0D1323] p-5 rounded-2xl border border-outline-variant/25 flex flex-col gap-3">
          <h3 className="text-xs font-mono text-primary uppercase">História pokusov a časová telemetria</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {v2State.examHistory.slice(0, 6).map((item) => (
              <div key={item.id} className="bg-[#060913] px-3.5 py-2.5 rounded-xl border border-outline-variant/20 text-xs font-mono tabular-nums flex flex-col gap-1">
                <div className="flex justify-between items-center gap-2">
                  <span className="text-on-surface truncate">{item.title}</span>
                  <strong className={item.passed ? 'text-emerald-400' : 'text-rose-400'}>
                    {item.scorePct}% ({item.grade})
                  </strong>
                </div>
                <div className="flex justify-between text-[10px] text-on-surface-variant">
                  <span>
                    {item.totalDurationMs !== undefined ? `Čas: ${(item.totalDurationMs / 1000).toFixed(1)} s` : 'Bez časomiery'}
                    {item.correctCount !== undefined && item.totalQuestions !== undefined
                      ? ` · ${item.correctCount}/${item.totalQuestions} správne`
                      : ''}
                  </span>
                  <span>{item.validAttempt === false ? 'Neplatný pokus' : item.passed ? 'Splnená' : 'Nesplnená'}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
