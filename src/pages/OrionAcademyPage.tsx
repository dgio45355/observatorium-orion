import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AcademyExam,
  AcademySectionId,
  AcademyStudyPathId,
  AcademyV2State,
  UserAcademyProgress,
} from '../types/academy';
import { WeatherState } from '../data/observatoryData';
import { NavigateFn } from '../types/navigation';
import { tUi } from '../data/academy/i18n';
import { getLocalAcademyProgress, saveLocalAcademyProgress } from '../utils/academySyncService';
import { computeAcademyDashboardStats, getAcademyGrade } from '../utils/academyLogic';
import { useCookieConsentStatus } from '../components/CookieConsentBanner';
import {
  awardAcademyXp,
  issueInternalCertificate,
  loadAcademyV2State,
  resetAcademyV2State,
  saveAcademyV2State,
  setAcademyPreferences,
  upsertResearchProject,
} from '../utils/academyState';
import {
  AcademyCoursesSection,
  AcademyFieldsSection,
  AcademyOverviewSection,
} from '../components/academy/AcademyCoursesAndFieldsSections';
import {
  AcademyExamsSection,
  AcademyMyStudySection,
} from '../components/academy/AcademyStudyAndExamsSections';
import { AcademyLabSection } from '../components/academy/AcademyLabSection';
import {
  AcademyLibrarySection,
  AcademyPracticalSection,
} from '../components/academy/AcademyPracticalAndLibrarySections';
import {
  AcademyAchievementsSection,
  AcademyAITeacherSection,
  AcademyCertificatesSection,
  AcademyProjectsSection,
  AcademySettingsSection,
} from '../components/academy/AcademyTutorProjectsCertsSections';
import { OrionPlanetarium3D } from '../components/academy/OrionPlanetarium3D';
import { OrionKnowledgeMap } from '../components/academy/OrionKnowledgeMap';
import { OrionUniverseMap } from '../components/academy/OrionUniverseMap';
import { ExamQuestionTiming } from '../utils/orionExamSecurity';
import {
  AcademyProgressBackupBundle,
  computeStudentLearningLevelStatus,
  PlanetariumSimId,
  searchPlanetariumUnified,
} from '../utils/orionPlanetariumCore';

interface OrionAcademyPageProps {
  onNavigate: NavigateFn;
  onOpenLesson: (lessonId: number) => void;
  weather?: WeatherState;
}

const ACADEMY_NAV_ITEMS: { id: AcademySectionId; i18nKey: string; icon: string }[] = [
  { id: 'overview', i18nKey: 'nav_overview', icon: 'dashboard' },
  { id: 'planetarium-3d', i18nKey: 'nav_planetarium_3d', icon: '3d_rotation' },
  { id: 'knowledge-map', i18nKey: 'nav_knowledge_map', icon: 'hub' },
  { id: 'universe-map', i18nKey: 'nav_universe_map', icon: 'public' },
  { id: 'fields', i18nKey: 'nav_fields', icon: 'school' },
  { id: 'courses', i18nKey: 'nav_courses', icon: 'menu_book' },
  { id: 'my-study', i18nKey: 'nav_my_study', icon: 'person_book' },
  { id: 'exams', i18nKey: 'nav_exams', icon: 'quiz' },
  { id: 'lab', i18nKey: 'nav_lab', icon: 'science' },
  { id: 'practical', i18nKey: 'nav_practical', icon: 'explore' },
  { id: 'library', i18nKey: 'nav_library', icon: 'local_library' },
  { id: 'ai-teacher', i18nKey: 'nav_ai_teacher', icon: 'psychology' },
  { id: 'projects', i18nKey: 'nav_projects', icon: 'biotech' },
  { id: 'certificates', i18nKey: 'nav_certificates', icon: 'workspace_premium' },
  { id: 'achievements', i18nKey: 'nav_achievements', icon: 'military_tech' },
  { id: 'settings', i18nKey: 'nav_settings', icon: 'tune' },
];

export function OrionAcademyPage({ onNavigate, onOpenLesson, weather }: OrionAcademyPageProps) {
  const consentStatus = useCookieConsentStatus();
  const storageAllowed = consentStatus === 'accepted';

  const [activeSection, setActiveSection] = useState<AcademySectionId>('overview');
  const [selectedSimId, setSelectedSimId] = useState<PlanetariumSimId>('solar-system');
  const [selectedFieldFilter, setSelectedFieldFilter] = useState<string>('all');
  const [courseFocusId, setCourseFocusId] = useState<number | 'all'>('all');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');

  const [progress, setProgress] = useState<UserAcademyProgress>(() => getLocalAcademyProgress());
  const [v2State, setV2State] = useState<AcademyV2State>(() => loadAcademyV2State());
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showNotice = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 4500);
  }, []);

  const refreshState = useCallback(() => {
    setProgress(getLocalAcademyProgress());
    setV2State(loadAcademyV2State());
  }, []);

  useEffect(() => {
    refreshState();
  }, [refreshState, consentStatus]);

  const lang = v2State.language || 'sk';
  const stats = useMemo(() => computeAcademyDashboardStats(progress), [progress]);
  const levelStatus = useMemo(
    () => computeStudentLearningLevelStatus(progress.completedLessonIds, v2State.examHistory),
    [progress.completedLessonIds, v2State.examHistory]
  );

  const searchResults = useMemo(() => {
    if (!globalSearch.trim()) return [];
    return searchPlanetariumUnified(globalSearch, 12);
  }, [globalSearch]);

  const updateV2 = useCallback((updater: (prev: AcademyV2State) => AcademyV2State) => {
    setV2State((prev) => {
      const next = updater(prev);
      saveAcademyV2State(next);
      return next;
    });
  }, []);

  const handleOpenSim3D = useCallback((simId: PlanetariumSimId) => {
    setSelectedSimId(simId);
    setActiveSection('planetarium-3d');
  }, []);

  const handleToggleFieldPlan = (fieldId: string) => {
    updateV2((prev) => {
      const exists = prev.selectedFieldIds.includes(fieldId);
      const selectedFieldIds = exists
        ? prev.selectedFieldIds.filter((id) => id !== fieldId)
        : [...prev.selectedFieldIds, fieldId];
      return { ...prev, selectedFieldIds };
    });
  };

  const handleToggleStudyPath = (pathId: AcademyStudyPathId) => {
    updateV2((prev) => {
      const exists = prev.activeStudyPaths.includes(pathId);
      const activeStudyPaths = exists
        ? prev.activeStudyPaths.filter((p) => p !== pathId)
        : [...prev.activeStudyPaths, pathId];
      return {
        ...prev,
        activeStudyPaths: activeStudyPaths.length > 0 ? activeStudyPaths : ['free'],
      };
    });
  };

  const handleSubmitExamResult = ({
    exam,
    scorePct,
    passed,
    startedAtIso,
    totalDurationMs,
    correctCount,
    incorrectCount,
    totalQuestions,
    validAttempt,
    invalidationReasons,
    questionTimings,
  }: {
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
  }) => {
    const grade = getAcademyGrade(scorePct).letter as 'A' | 'B' | 'C' | 'D';
    updateV2((prev) => {
      const nextHistory = [
        {
          id: `ex-${Date.now()}`,
          examId: exam.id,
          title: exam.title.sk,
          scorePct,
          passed,
          grade,
          timestampIso: new Date().toISOString(),
          startedAtIso,
          totalDurationMs,
          correctCount,
          incorrectCount,
          totalQuestions,
          validAttempt,
          invalidationReasons,
          questionTimings,
        },
        ...prev.examHistory,
      ].slice(0, 30);

      const nextFieldScores = { ...prev.fieldScores };
      const targetField = exam.fieldId || 'astrofyzika';
      nextFieldScores[targetField] = [...(nextFieldScores[targetField] || []), scorePct];

      const xpGain = prev.gamificationEnabled && validAttempt ? (passed ? 90 : 25) : 0;
      return {
        ...prev,
        examHistory: nextHistory,
        fieldScores: nextFieldScores,
        xp: prev.xp + xpGain,
      };
    });
    if (!validAttempt) {
      showNotice(`Pokus bol zamietnutý viaczložkovou ochranou skúšky (${scorePct} %).`);
    } else {
      showNotice(passed ? `Skúška úspešná (${scorePct} %, známka ${grade}).` : `Skúška zaznamenaná (${scorePct} %). Prejdite si vysvetlenia.`);
    }
  };

  const handleRecordLabExperiment = (labId: string, label: string) => {
    updateV2((prev) => {
      const exists = prev.completedLabIds.includes(labId);
      const completedLabIds = exists ? prev.completedLabIds : [...prev.completedLabIds, labId];
      const xpGain = !exists && prev.gamificationEnabled ? 35 : 0;
      return { ...prev, completedLabIds, xp: prev.xp + xpGain };
    });
    showNotice(`Experiment „${label}“ bol zaznamenaný.`);
  };

  const handleTogglePracticalDone = (taskId: string) => {
    updateV2((prev) => {
      const exists = prev.completedPracticalIds.includes(taskId);
      const completedPracticalIds = exists
        ? prev.completedPracticalIds.filter((id) => id !== taskId)
        : [...prev.completedPracticalIds, taskId];
      const xpGain = !exists && prev.gamificationEnabled ? 45 : 0;
      return { ...prev, completedPracticalIds, xp: prev.xp + xpGain };
    });
  };

  const handleImportBackup = (bundle: AcademyProgressBackupBundle) => {
    saveAcademyV2State(bundle.v2State);
    setV2State(bundle.v2State);
    if (bundle.progress.completedLessonIds.length > 0 || Object.keys(bundle.progress.quizScores).length > 0) {
      saveLocalAcademyProgress(bundle.progress);
      setProgress(bundle.progress);
    }
    showNotice('Záloha pokroku Akadémie Orion bola úspešne obnovená.');
  };

  return (
    <div className="min-h-screen bg-[#060913] text-on-surface flex flex-col pt-4 pb-24">
      {/* Top Digital Planetarium Header Bar */}
      <header className="bg-[#0D1323] border-b border-outline-variant/25 py-5 px-4 sm:px-6">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-on-surface-variant">
                <span className="text-primary font-semibold uppercase tracking-wider">
                  Observatórium Orion – Arnutovce
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-electric">{levelStatus.currentLevel.nameSk}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {storageAllowed
                    ? tUi('privacyBannerAccepted', lang)
                    : tUi('privacyBannerTemporary', lang)}
                </span>
              </div>
              <h1 className="font-headline-lg text-2xl sm:text-3xl text-starlight-white">
                {tUi('academyBrand', lang)} · Digitálne planetárium
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleOpenSim3D('solar-system')}
                className="px-3.5 py-2 rounded-xl bg-primary text-on-primary text-xs font-semibold cursor-pointer inline-flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-sm" aria-hidden="true">3d_rotation</span>
                <span>3D Planetárium</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  updateV2((prev) =>
                    setAcademyPreferences(prev, { reducedMotion: !prev.reducedMotion })
                  )
                }
                aria-pressed={Boolean(v2State.reducedMotion)}
                className={`px-3 py-2 rounded-xl border text-xs font-mono cursor-pointer ${
                  v2State.reducedMotion
                    ? 'bg-primary/20 border-primary text-primary font-semibold'
                    : 'bg-[#060913] border-outline-variant/35 text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {v2State.reducedMotion ? 'Animácie obmedzené' : 'Obmedziť animácie'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('encyklopedia')}
                className="px-3 py-2 rounded-xl bg-[#060913] border border-outline-variant/35 text-xs font-medium text-on-surface-variant hover:text-primary cursor-pointer inline-flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-sm text-electric" aria-hidden="true">menu_book</span>
                <span>Encyklopédia (1 006)</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveSection('settings')}
                className="px-3 py-2 rounded-xl bg-[#060913] border border-outline-variant/35 text-xs font-mono text-on-surface hover:border-primary/50 cursor-pointer uppercase"
              >
                {tUi('languageBadgePrefix', lang)}: {lang}
              </button>
            </div>
          </div>

          {/* Unified Top Search Bar across Courses, Lessons, Encyclopedia & Formulas */}
          <div className="relative">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[18px] text-on-surface-variant" aria-hidden="true">
                search
              </span>
              <input
                type="search"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Jednotné vyhľadávanie v planetáriu: kurzy, lekcie, 1 006 objektov Encyklopédie, vzorce alebo pojmy…"
                aria-label="Jednotné vyhľadávanie v Akadémii Orion"
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#060913] border border-outline-variant/30 text-xs sm:text-sm text-on-surface focus:outline-none focus:border-primary"
              />
            </div>

            {searchResults.length > 0 && (
              <div className="mt-2 p-3 rounded-xl bg-[#060913] border border-primary/40 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {searchResults.map((hit) => (
                  <button
                    key={hit.id}
                    type="button"
                    onClick={() => {
                      setGlobalSearch('');
                      if (hit.lessonId) {
                        onOpenLesson(hit.lessonId);
                      } else if (hit.courseId) {
                        setCourseFocusId(hit.courseId);
                        setActiveSection('courses');
                      } else if (hit.encyclopediaId) {
                        onNavigate('encyklopedia', { encyclopediaArticleId: hit.encyclopediaId });
                      } else if (hit.type === 'formula' || hit.type === 'glossary') {
                        setActiveSection('library');
                      } else {
                        setActiveSection('fields');
                      }
                    }}
                    className="text-left p-2.5 rounded-lg bg-[#0D1323] border border-outline-variant/25 hover:border-primary text-xs cursor-pointer"
                  >
                    <div className="text-[10px] font-mono text-electric uppercase">{hit.badgeSk}</div>
                    <div className="font-semibold text-on-surface truncate">{hit.titleSk}</div>
                    <div className="text-[11px] text-on-surface-variant truncate">{hit.subtitleSk}</div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 pt-4"
        >
          <div className="bg-primary/15 border border-primary/40 text-primary px-4 py-2.5 rounded-xl text-xs font-mono">
            {toastMsg}
          </div>
        </div>
      )}

      {/* Main Digital Planetarium 16-Section Shell */}
      <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-7 flex flex-col lg:flex-row gap-6">
        {/* Collapsible Left Sidebar */}
        <aside className={`${sidebarCollapsed ? 'lg:w-16' : 'lg:w-64'} shrink-0 transition-all`}>
          {/* Mobile Section Select */}
          <div className="lg:hidden mb-4">
            <label className="flex flex-col gap-1 text-xs font-mono text-on-surface-variant">
              Sekcia Digitálneho planetária:
              <select
                aria-label="Navigácia Akadémie Orion"
                value={activeSection}
                onChange={(e) => setActiveSection(e.target.value as AcademySectionId)}
                className="bg-[#0D1323] border border-outline-variant/35 rounded-xl px-4 py-3 text-sm text-on-surface"
              >
                {ACADEMY_NAV_ITEMS.map((item, idx) => (
                  <option key={item.id} value={item.id}>
                    {idx + 1}. {tUi(item.i18nKey, lang)}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Desktop Vertical Collapsible Navigation */}
          <nav
            aria-label="Sekcie Akadémie Orion"
            className="hidden lg:flex flex-col gap-0.5 bg-[#0D1323] p-2 rounded-2xl border border-outline-variant/25 sticky top-20 max-h-[calc(100vh-5.5rem)] overflow-y-auto"
          >
            <button
              type="button"
              onClick={() => setSidebarCollapsed((c) => !c)}
              aria-label={sidebarCollapsed ? 'Rozbaliť bočný panel' : 'Zbaliť bočný panel'}
              className="w-full px-2.5 py-2 mb-1 rounded-xl text-[11px] font-mono text-on-surface-variant hover:text-primary hover:bg-[#060913] flex items-center justify-between cursor-pointer"
            >
              {!sidebarCollapsed && <span>Navigácia ({ACADEMY_NAV_ITEMS.length})</span>}
              <span className="material-symbols-outlined text-base mx-auto lg:mx-0" aria-hidden="true">
                {sidebarCollapsed ? 'chevron_right' : 'menu_open'}
              </span>
            </button>

            {ACADEMY_NAV_ITEMS.map((item, idx) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  title={tUi(item.i18nKey, lang)}
                  aria-current={active ? 'page' : undefined}
                  className={`w-full text-left px-2.5 py-2 rounded-xl text-xs font-medium flex items-center gap-2.5 transition-colors cursor-pointer ${
                    active
                      ? 'bg-primary text-on-primary font-semibold'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-[#060913]'
                  }`}
                >
                  <span className="material-symbols-outlined text-base shrink-0" aria-hidden="true">{item.icon}</span>
                  {!sidebarCollapsed && (
                    <span className="truncate">
                      {idx + 1}. {tUi(item.i18nKey, lang)}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Active Section Body */}
        <section aria-label="Aktívna sekcia Akadémie Orion" className="flex-1 min-w-0">
          {activeSection === 'overview' && (
            <AcademyOverviewSection
              lang={lang}
              v2State={v2State}
              stats={stats}
              storageAllowed={storageAllowed}
              completedLessonIds={progress.completedLessonIds}
              onSelectSection={setActiveSection}
              onOpenLesson={onOpenLesson}
              onOpenSim3D={handleOpenSim3D}
              onSelectDepth={(depth) =>
                updateV2((prev) => setAcademyPreferences(prev, { defaultDepth: depth }))
              }
            />
          )}

          {activeSection === 'planetarium-3d' && (
            <OrionPlanetarium3D
              initialSimId={selectedSimId}
              reducedMotion={Boolean(v2State.reducedMotion)}
              onToggleReducedMotion={(next) =>
                updateV2((prev) => setAcademyPreferences(prev, { reducedMotion: next }))
              }
              onNavigate={onNavigate}
            />
          )}

          {activeSection === 'knowledge-map' && (
            <OrionKnowledgeMap
              completedLessonIds={progress.completedLessonIds}
              v2State={v2State}
              onSelectCourse={(courseId) => {
                setCourseFocusId(courseId);
                setActiveSection('courses');
              }}
              onOpenSim3D={handleOpenSim3D}
              onNavigate={onNavigate}
            />
          )}

          {activeSection === 'universe-map' && (
            <OrionUniverseMap
              onOpenSim3D={handleOpenSim3D}
              onOpenLesson={onOpenLesson}
              onNavigate={onNavigate}
            />
          )}

          {activeSection === 'fields' && (
            <AcademyFieldsSection
              lang={lang}
              selectedFieldIds={v2State.selectedFieldIds}
              onToggleFieldPlan={handleToggleFieldPlan}
              onFilterCoursesByField={(fieldId) => {
                setSelectedFieldFilter(fieldId);
                setActiveSection('courses');
              }}
            />
          )}

          {activeSection === 'courses' && (
            <AcademyCoursesSection
              lang={lang}
              completedLessons={progress.completedLessonIds}
              quizScores={progress.quizScores}
              selectedFieldFilter={selectedFieldFilter}
              onChangeFieldFilter={setSelectedFieldFilter}
              defaultDepth={v2State.defaultDepth}
              ageGroup={v2State.ageGroup}
              initialCourseId={courseFocusId}
              onOpenLesson={onOpenLesson}
              onOpenSim3D={handleOpenSim3D}
            />
          )}

          {activeSection === 'my-study' && (
            <AcademyMyStudySection
              lang={lang}
              v2State={v2State}
              stats={stats}
              onToggleStudyPath={handleToggleStudyPath}
              onToggleGoalDone={(goalId) =>
                updateV2((prev) => ({
                  ...prev,
                  goals: prev.goals.map((g) => (g.id === goalId ? { ...g, completed: !g.completed } : g)),
                }))
              }
              onAddGoal={(title, targetCount) =>
                updateV2((prev) => ({
                  ...prev,
                  goals: [
                    ...prev.goals,
                    { id: `g-${Date.now()}`, title, targetCount, currentCount: 0, unit: 'lessons', completed: false },
                  ],
                }))
              }
              onOpenLesson={onOpenLesson}
            />
          )}

          {activeSection === 'exams' && (
            <AcademyExamsSection
              lang={lang}
              v2State={v2State}
              onSubmitExamResult={handleSubmitExamResult}
            />
          )}

          {activeSection === 'lab' && (
            <AcademyLabSection
              completedLabIds={v2State.completedLabIds}
              onRecordLabExperiment={handleRecordLabExperiment}
            />
          )}

          {activeSection === 'practical' && (
            <AcademyPracticalSection
              lang={lang}
              completedPracticalIds={v2State.completedPracticalIds}
              onTogglePracticalDone={handleTogglePracticalDone}
              onNavigate={onNavigate}
              onSelectAcademySection={setActiveSection}
            />
          )}

          {activeSection === 'library' && (
            <AcademyLibrarySection lang={lang} onNavigate={onNavigate} />
          )}

          {activeSection === 'ai-teacher' && (
            <AcademyAITeacherSection
              weather={weather}
              v2State={v2State}
              completedLessons={progress.completedLessonIds}
              onNavigate={onNavigate}
            />
          )}

          {activeSection === 'projects' && (
            <AcademyProjectsSection
              v2State={v2State}
              onSaveProject={(proj) => {
                updateV2((prev) => upsertResearchProject(prev, proj));
                showNotice('Vedecký projekt bol uložený.');
              }}
            />
          )}

          {activeSection === 'certificates' && (
            <AcademyCertificatesSection
              lang={lang}
              v2State={v2State}
              stats={stats}
              onGenerateCertificate={(params) => {
                const res = issueInternalCertificate(v2State, params);
                if (res.certificate) {
                  setV2State(res.state);
                  showNotice(`Interný certifikát ${res.certificate.code} bol vygenerovaný.`);
                } else if (res.reason) {
                  showNotice(res.reason);
                }
              }}
            />
          )}

          {activeSection === 'achievements' && (
            <AcademyAchievementsSection
              v2State={v2State}
              stats={stats}
              progressRaw={progress}
              onToggleGamification={(enabled) =>
                updateV2((prev) => setAcademyPreferences(prev, { gamificationEnabled: enabled }))
              }
              onClaimMission={(missionId, xpReward) =>
                updateV2((prev) => {
                  if (prev.completedMissionIds.includes(missionId)) return prev;
                  return awardAcademyXp(
                    { ...prev, completedMissionIds: [...prev.completedMissionIds, missionId] },
                    xpReward
                  );
                })
              }
            />
          )}

          {activeSection === 'settings' && (
            <AcademySettingsSection
              v2State={v2State}
              progress={progress}
              storageAllowed={storageAllowed}
              onUpdatePrefs={(patch) => {
                updateV2((prev) => setAcademyPreferences(prev, patch));
                showNotice('Nastavenia Akadémie Orion boli aktualizované.');
              }}
              onImportBackup={handleImportBackup}
              onResetAll={() => {
                const clean = resetAcademyV2State();
                setV2State(clean);
                setProgress({ completedLessonIds: [], quizScores: {} });
                showNotice('Lokálne študijné dáta Akadémie boli vymazané.');
              }}
            />
          )}
        </section>
      </div>
    </div>
  );
}
