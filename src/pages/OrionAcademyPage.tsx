import React, { useEffect, useMemo, useState } from 'react';
import heroSpaceBg from '../assets/images/orion_academy_hero_bg_1796996238033.jpg';
import {
  AcademyCoursesSection,
  AcademyFieldsSection,
  AcademyOverviewSection,
} from '../components/academy/AcademyCoursesAndFieldsSections';
import { AcademyConceptMapSection } from '../components/academy/AcademyConceptMapSection';
import { SimulationId } from '../components/academy/AcademyInteractiveSimulations';
import { AcademyLabSection } from '../components/academy/AcademyLabSection';
import {
  AcademyLibrarySection,
  AcademyPracticalSection,
} from '../components/academy/AcademyPracticalAndLibrarySections';
import {
  AcademyExamsSection,
  AcademyMyStudySection,
} from '../components/academy/AcademyStudyAndExamsSections';
import {
  AcademyAITeacherSection,
  AcademyAchievementsSection,
  AcademyCertificatesSection,
  AcademyProjectsSection,
  AcademySettingsSection,
} from '../components/academy/AcademyTutorProjectsCertsSections';
import { AcademySpaceStation3D } from '../components/academy/AcademySpaceStation3D';
import { AcademyUniverse3D } from '../components/academy/AcademyUniverse3D';
import { AcademyVirtualObservatorySection } from '../components/academy/AcademyVirtualObservatorySection';
import { AcademyModules30Section } from '../components/academy/AcademyModules30Section';
import { Academy10LabsSection } from '../components/academy/Academy10LabsSection';
import { AcademyMissionsSection } from '../components/academy/AcademyMissionsSection';
import {
  AcademyJournalSection,
  AcademyCollectionSection,
} from '../components/academy/AcademyJournalAndCollectionSections';
import { getAvailableAcademyLanguages, pickText, tUi } from '../data/academy/i18n';
import { WeatherState } from '../data/observatoryData';
import {
  AcademyAgeGroup,
  AcademyDepthLevel,
  AcademyExam,
  AcademyLanguage,
  AcademyResearchProject,
  AcademySectionId,
  AcademyStudyPathId,
  AcademyV2State,
  CollectedAstronomicalObject,
  CosmicAtlasObject,
  GraphicQualityPreference,
  JournalObservationEntry,
  UserAcademyProgress,
} from '../types/academy';
import { NavigateFn } from '../types/navigation';
import {
  computeAcademyDashboardStats,
  formatLocalDay,
  getAcademyGrade,
} from '../utils/academyLogic';
import {
  awardAcademyXp,
  getStudentRankFromXp,
  issueInternalCertificate,
  loadAcademyV2State,
  resetAcademyV2State,
  saveAcademyV2State,
  setAcademyPreferences,
  upsertResearchProject,
} from '../utils/academyState';
import {
  getLocalAcademyProgress,
  saveLocalAcademyProgress,
} from '../utils/academySyncService';
import { isStorageAllowed } from '../utils/cookieConsent';

export interface OrionAcademyPageProps {
  onNavigate: NavigateFn;
  initialSection?: AcademySectionId;
  initialConceptId?: string;
  onSelectSection?: (sec?: AcademySectionId) => void;
  weather?: WeatherState;
}

const SECTION_TABS: { id: AcademySectionId; key: string; icon: string }[] = [
  { id: 'overview', key: 'nav_overview', icon: 'dashboard' },
  { id: 'space-station', key: 'nav_space_station', icon: 'satellite_alt' },
  { id: 'planetarium', key: 'nav_planetarium', icon: 'public' },
  { id: 'universe-atlas', key: 'nav_universe_atlas', icon: 'blur_on' },
  { id: 'observatory', key: 'nav_observatory', icon: 'visibility' },
  { id: 'modules', key: 'nav_modules', icon: 'view_module' },
  { id: 'courses', key: 'nav_courses', icon: 'menu_book' },
  { id: 'lab', key: 'nav_lab', icon: 'science' },
  { id: 'missions', key: 'nav_missions', icon: 'flag' },
  { id: 'journal', key: 'nav_journal', icon: 'edit_note' },
  { id: 'collection', key: 'nav_collection', icon: 'collections_bookmark' },
  { id: 'concept-map', key: 'nav_concept_map', icon: 'hub' },
  { id: 'fields', key: 'nav_fields', icon: 'school' },
  { id: 'my-study', key: 'nav_my_study', icon: 'conversion_path' },
  { id: 'exams', key: 'nav_exams', icon: 'quiz' },
  { id: 'practical', key: 'nav_practical', icon: 'explore' },
  { id: 'library', key: 'nav_library', icon: 'local_library' },
  { id: 'ai-teacher', key: 'nav_ai_teacher', icon: 'auto_awesome' },
  { id: 'projects', key: 'nav_projects', icon: 'biotech' },
  { id: 'certificates', key: 'nav_certificates', icon: 'workspace_premium' },
  { id: 'achievements', key: 'nav_achievements', icon: 'military_tech' },
  { id: 'settings', key: 'nav_settings', icon: 'tune' },
];

export function OrionAcademyPage({
  onNavigate,
  initialSection,
  initialConceptId,
  onSelectSection,
  weather,
}: OrionAcademyPageProps) {
  const autostart =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('autostart') === '1';

  const [enteredHub, setEnteredHub] = useState<boolean>(Boolean(initialSection) || autostart);
  const [activeSection, setActiveSection] = useState<AcademySectionId>(
    initialSection || 'overview'
  );
  const [selectedFieldFilter, setSelectedFieldFilter] = useState<string>('all');
  const [activeLabSimulationId, setActiveLabSimulationId] = useState<SimulationId | undefined>(undefined);
  const [v2State, setV2State] = useState<AcademyV2State>(() => loadAcademyV2State());
  const [progressRaw, setProgressRaw] = useState<UserAcademyProgress>(() =>
    getLocalAcademyProgress()
  );
  const [feedbackNotice, setFeedbackNotice] = useState<string | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState<boolean>(false);
  const [observatoryTargetId, setObservatoryTargetId] = useState<string | undefined>(undefined);

  const storageAllowed = isStorageAllowed();
  const lang: AcademyLanguage = v2State.language || 'sk';

  const handleSaveJournalEntry = (
    entry: Omit<JournalObservationEntry, 'createdAtIso'> & { createdAtIso?: string }
  ) => {
    const fullEntry: JournalObservationEntry = {
      ...entry,
      createdAtIso: entry.createdAtIso || new Date().toISOString(),
    };
    setV2State((curr) => {
      const existing = curr.journalEntries || [];
      const updated = [fullEntry, ...existing.filter((e) => e.id !== fullEntry.id)];
      const nextState = {
        ...curr,
        journalEntries: updated,
        xp: curr.xp + 25,
      };
      saveAcademyV2State(nextState);
      return nextState;
    });
    setFeedbackNotice(
      lang === 'en'
        ? `Observation "${fullEntry.title}" saved to Journal (+25 XP)!`
        : `Záznam „${fullEntry.title}“ bol zapísaný do Denníka (+25 XP)!`
    );
  };

  const handleCollectTarget = (target: {
    objectId: string;
    nameSk: string;
    nameEn: string;
    category: string;
    distanceLabel: string;
    summarySk: string;
    summaryEn: string;
  }) => {
    setV2State((curr) => {
      const existing = curr.collection || [];
      const alreadySaved = existing.some((o) => o.objectId === target.objectId);
      if (alreadySaved) return curr;
      const newObj: CollectedAstronomicalObject = {
        objectId: target.objectId,
        nameSk: target.nameSk,
        nameEn: target.nameEn,
        category: target.category,
        distanceLabel: target.distanceLabel,
        summarySk: target.summarySk,
        summaryEn: target.summaryEn,
        discoveredAtIso: new Date().toISOString(),
        collectedAtIso: new Date().toISOString(),
      };
      const nextState = {
        ...curr,
        collection: [newObj, ...existing],
        collectedObjectIds: Array.from(new Set([...curr.collectedObjectIds, target.objectId])),
        xp: curr.xp + 30,
      };
      saveAcademyV2State(nextState);
      return nextState;
    });
    setFeedbackNotice(
      lang === 'en'
        ? `Object "${target.nameEn}" added to Discovery Collection (+30 XP)!`
        : `Objekt „${target.nameSk}“ pridaný do Zbierky objavov (+30 XP)!`
    );
  };

  const handleRecordLabScore = (
    labId: string,
    scorePct: number,
    passed: boolean,
    label: string
  ) => {
    setV2State((curr) => {
      const prevLabScores = curr.labScores || {};
      const completedLabIds = passed
        ? Array.from(new Set([...curr.completedLabIds, labId]))
        : curr.completedLabIds;
      const nextState = {
        ...curr,
        labScores: { ...prevLabScores, [labId]: Math.max(prevLabScores[labId] || 0, scorePct) },
        completedLabIds,
        xp: passed ? curr.xp + 40 : curr.xp + 10,
      };
      saveAcademyV2State(nextState);
      return nextState;
    });
    setFeedbackNotice(
      passed
        ? lang === 'en'
          ? `Lab "${label}" completed with ${scorePct}% (+40 XP)!`
          : `Laboratórium „${label}“ splnené s ${scorePct} % (+40 XP)!`
        : lang === 'en'
        ? `Lab attempt recorded: ${scorePct}% (+10 XP).`
        : `Pokus v laboratóriu zaznamenaný: ${scorePct} % (+10 XP).`
    );
  };

  const handleToggleModuleCompleted = (moduleId: number, milestoneXp: number) => {
    setV2State((curr) => {
      const existing = curr.completedModuleIds || [];
      const isDone = existing.includes(moduleId);
      const updated = isDone ? existing.filter((id) => id !== moduleId) : [...existing, moduleId];
      const nextState = {
        ...curr,
        completedModuleIds: updated,
        xp: isDone ? curr.xp : curr.xp + milestoneXp,
      };
      saveAcademyV2State(nextState);
      return nextState;
    });
  };

  useEffect(() => {
    if (initialSection) {
      setEnteredHub(true);
      setActiveSection(initialSection);
    } else if (!autostart) {
      setEnteredHub(false);
    }
  }, [initialSection, autostart]);

  const stats = useMemo(() => computeAcademyDashboardStats(progressRaw), [progressRaw]);
  const rank = useMemo(() => getStudentRankFromXp(v2State.xp), [v2State.xp]);

  const selectHubSection = (sec: AcademySectionId) => {
    setEnteredHub(true);
    setActiveSection(sec);
    setFeedbackNotice(null);
    onSelectSection?.(sec);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenLesson = (lessonId: number) => {
    const nextProgress: UserAcademyProgress = {
      ...progressRaw,
      lastStudiedLessonId: lessonId,
    };
    setProgressRaw(nextProgress);
    saveLocalAcademyProgress(nextProgress);
    onNavigate('lesson-detail', { lessonId });
  };

  const handleSelectDepth = (depth: AcademyDepthLevel) => {
    setV2State((curr) => setAcademyPreferences(curr, { defaultDepth: depth }));
  };

  const handleToggleFieldPlan = (fieldId: string) => {
    setV2State((curr) => {
      const exists = curr.selectedFieldIds.includes(fieldId);
      const nextFields = exists
        ? curr.selectedFieldIds.filter((f) => f !== fieldId)
        : [...curr.selectedFieldIds, fieldId];
      return setAcademyPreferences(curr, { selectedFieldIds: nextFields });
    });
  };

  const handleFilterCoursesByField = (fieldId: string) => {
    setSelectedFieldFilter(fieldId);
    selectHubSection('courses');
  };

  const handleToggleStudyPath = (pathId: AcademyStudyPathId) => {
    setV2State((curr) => {
      const exists = curr.activeStudyPaths.includes(pathId);
      const next = exists
        ? curr.activeStudyPaths.filter((p) => p !== pathId)
        : [...curr.activeStudyPaths, pathId];
      return setAcademyPreferences(curr, {
        activeStudyPaths: next.length > 0 ? next : [pathId],
      });
    });
  };

  const handleToggleGoalDone = (goalId: string) => {
    setV2State((curr) =>
      saveAcademyV2State({
        ...curr,
        goals: curr.goals.map((g) => (g.id === goalId ? { ...g, completed: !g.completed } : g)),
      })
    );
  };

  const handleAddGoal = (title: string, targetCount: number) => {
    setV2State((curr) =>
      saveAcademyV2State({
        ...curr,
        goals: [
          ...curr.goals,
          {
            id: `goal-${Date.now()}`,
            title,
            targetCount,
            currentCount: 0,
            unit: 'lessons',
            completed: false,
          },
        ],
      })
    );
  };

  const handleSubmitExamResult = ({
    exam,
    scorePct,
    passed,
  }: {
    exam: AcademyExam;
    scorePct: number;
    passed: boolean;
  }) => {
    const today = formatLocalDay();
    const grade = getAcademyGrade(scorePct).letter;

    setProgressRaw((curr) => {
      const nextDates = Array.from(new Set([...(curr.activityDates || []), today]));
      const nextCourseScores = { ...(curr.courseExamScores || {}) };
      if (exam.courseId) {
        nextCourseScores[exam.courseId] = Math.max(nextCourseScores[exam.courseId] || 0, scorePct);
      }
      const nextFinal =
        exam.id === 'exam-comprehensive'
          ? Math.max(curr.finalExamScore ?? 0, scorePct)
          : curr.finalExamScore;
      const updated: UserAcademyProgress = {
        ...curr,
        courseExamScores: nextCourseScores,
        finalExamScore: nextFinal,
        activityDates: nextDates,
      };
      saveLocalAcademyProgress(updated);
      return updated;
    });

    setV2State((curr) => {
      const fieldScores = { ...curr.fieldScores };
      if (exam.fieldId) {
        fieldScores[exam.fieldId] = [...(fieldScores[exam.fieldId] || []), scorePct];
      }
      const nextBase = saveAcademyV2State({
        ...curr,
        fieldScores,
        examHistory: [
          {
            id: `ex-${Date.now()}`,
            examId: exam.id,
            title: exam.title.sk,
            scorePct,
            passed,
            grade,
            timestampIso: new Date().toISOString(),
          },
          ...curr.examHistory,
        ].slice(0, 20),
      });
      return awardAcademyXp(nextBase, passed ? 60 : 15);
    });
  };

  const handleRecordLabExperiment = (labId: string, label: string) => {
    setV2State((curr) => {
      const alreadyDone = curr.completedLabIds.includes(labId);
      const nextLabs = alreadyDone ? curr.completedLabIds : [...curr.completedLabIds, labId];
      const nextBase = saveAcademyV2State({
        ...curr,
        completedLabIds: nextLabs,
      });
      setFeedbackNotice(
        alreadyDone
          ? `Experiment „${label}“ už máte zaznamenaný.`
          : `Experiment „${label}“ bol zaznamenaný do štúdia (+25 XP).`
      );
      return alreadyDone ? nextBase : awardAcademyXp(nextBase, 25);
    });
  };

  const handleTogglePracticalDone = (taskId: string) => {
    setV2State((curr) => {
      const exists = curr.completedPracticalIds.includes(taskId);
      const nextIds = exists
        ? curr.completedPracticalIds.filter((id) => id !== taskId)
        : [...curr.completedPracticalIds, taskId];
      const nextBase = saveAcademyV2State({
        ...curr,
        completedPracticalIds: nextIds,
      });
      return exists ? nextBase : awardAcademyXp(nextBase, 30);
    });
  };

  const handleSaveProject = (proj: Omit<AcademyResearchProject, 'updatedAtIso'>) => {
    setV2State((curr) => {
      const next = upsertResearchProject(curr, proj);
      return awardAcademyXp(next, 35);
    });
    setFeedbackNotice(`Vedecký projekt „${proj.title}“ bol uložený.`);
  };

  const handleGenerateCertificate = (params: {
    holderName: string;
    titleSk: string;
    titleEn: string;
    scopeType: 'course' | 'field' | 'program' | 'academy';
    scopeId: string;
    scorePct: number;
  }) => {
    setV2State((curr) => {
      const res = issueInternalCertificate(curr, params);
      if (!res.certificate) {
        setFeedbackNotice(
          res.reason ||
            'Na vydanie interného certifikátu je potrebné dosiahnuť aspoň 70 % v príslušnej skúške.'
        );
        return curr;
      }
      setFeedbackNotice(`Certifikát „${res.certificate.title.sk}“ bol vygenerovaný.`);
      return res.state;
    });
  };

  const handleToggleGamification = (enabled: boolean) => {
    setV2State((curr) => setAcademyPreferences(curr, { gamificationEnabled: enabled }));
  };

  const handleClaimMission = (missionId: string, xpReward: number) => {
    setV2State((curr) => {
      if (curr.completedMissionIds.includes(missionId)) return curr;
      const nextBase = saveAcademyV2State({
        ...curr,
        completedMissionIds: [...curr.completedMissionIds, missionId],
      });
      return awardAcademyXp(nextBase, xpReward);
    });
  };

  const handleUpdatePrefs = (
    patch: Partial<{
      language: AcademyLanguage;
      ageGroup: AcademyAgeGroup;
      studyPace: AcademyV2State['studyPace'];
      defaultDepth: AcademyDepthLevel;
      gamificationEnabled: boolean;
      learnerName: string;
      preferredGraphicMode: GraphicQualityPreference;
    }>
  ) => {
    setV2State((curr) => setAcademyPreferences(curr, patch));
  };

  const handleResetAll = () => {
    const fresh = resetAcademyV2State();
    setV2State(fresh);
    setProgressRaw({ completedLessonIds: [], quizScores: {} });
    setFeedbackNotice('Lokálne študijné dáta Akadémie Orion boli vymazané.');
  };

  /* ---------------- 1. HERO LANDING SCREEN (faithful to visual reference) ---------------- */
  if (!enteredHub) {
    const HERO_FEATURE_CARDS: {
      id: string;
      label: string;
      highlight?: boolean;
      icon: React.ReactNode;
      onClick: () => void;
    }[] = [
      {
        id: 'card-courses',
        label: 'Objav astronomické kurzy',
        onClick: () => selectHubSection('courses'),
        icon: (
          <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0 text-[#F59E0B]" fill="none" aria-hidden="true">
            <path d="M4 14L18 7L32 14L18 21L4 14Z" fill="currentColor" fillOpacity="0.92" />
            <path d="M9 17.5V24.5C9 26.8 13.1 28.5 18 28.5C22.9 28.5 27 26.8 27 24.5V17.5L18 22L9 17.5Z" stroke="currentColor" strokeWidth="1.7" fill="currentColor" fillOpacity="0.22" />
            <path d="M30 15.5V24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <circle cx="30" cy="25.5" r="1.6" fill="currentColor" />
          </svg>
        ),
      },
      {
        id: 'card-planetarium',
        label: 'Preskúmaj interaktívne planetárium',
        highlight: true,
        onClick: () => onNavigate('aktualne-na-oblohe'),
        icon: (
          <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0 text-[#E0F2FE]" fill="none" aria-hidden="true">
            <path d="M9 21C9 14.9 13 10.5 18 10.5C23 10.5 27 14.9 27 21" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
            <path d="M16.5 10.8L19.5 21" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
            <rect x="7" y="21" width="22" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.7" fill="#38BDF8" fillOpacity="0.16" />
            <path d="M5 29.5H31" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="25" cy="9" r="1.2" fill="#38BDF8" />
          </svg>
        ),
      },
      {
        id: 'card-lab',
        label: 'Vstúp do vedeckých laboratórií',
        onClick: () => selectHubSection('lab'),
        icon: (
          <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0 text-[#F59E0B]" fill="none" aria-hidden="true">
            <path d="M13 6H23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M15 6V14.2L8.5 26.2C7.8 27.6 8.8 29.5 10.4 29.5H25.6C27.2 29.5 28.2 27.6 27.5 26.2L21 14.2V6" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
            <path d="M10.8 23.5H25.2L26.8 26.6C27.1 27.2 26.6 28 25.9 28H10.1C9.4 28 8.9 27.2 9.2 26.6L10.8 23.5Z" fill="currentColor" fillOpacity="0.85" />
            <circle cx="17" cy="19" r="1.3" fill="currentColor" />
            <circle cx="20.5" cy="16.5" r="1" fill="currentColor" />
          </svg>
        ),
      },
      {
        id: 'card-encyclopedia',
        label: 'Spoznaj astronomické objekty',
        onClick: () => onNavigate('encyklopedia'),
        icon: (
          <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0 text-[#F59E0B]" fill="none" aria-hidden="true">
            <circle cx="18" cy="18" r="3.4" fill="currentColor" />
            <path d="M18 14.5C22.5 11.5 27.8 12.6 29 17.5C30 21.8 25.5 26 20 26.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
            <path d="M18 21.5C13.5 24.5 8.2 23.4 7 18.5C6 14.2 10.5 10 16 9.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
            <path d="M14 14C17.5 10.2 23.5 10.5 25.8 14.2" stroke="#FCD34D" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.7" />
          </svg>
        ),
      },
      {
        id: 'card-ai-tutor',
        label: 'Využi Orion AI učiteľa',
        onClick: () => selectHubSection('ai-teacher'),
        icon: (
          <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0 text-[#F59E0B]" fill="none" aria-hidden="true">
            <rect x="10" y="10" width="16" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.9" fill="currentColor" fillOpacity="0.16" />
            <path d="M14 6V10M18 6V10M22 6V10M14 26V30M18 26V30M22 26V30M6 14H10M6 18H10M6 22H10M26 14H30M26 18H30M26 22H30" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <text x="18" y="21.5" textAnchor="middle" fill="currentColor" fontSize="9.5" fontWeight="700" fontFamily="monospace">AI</text>
          </svg>
        ),
      },
      {
        id: 'card-progress',
        label: 'Sleduj svoj vzdelávací pokrok',
        onClick: () => selectHubSection('achievements'),
        icon: (
          <svg viewBox="0 0 36 36" className="w-8 h-8 shrink-0 text-[#F59E0B]" fill="none" aria-hidden="true">
            <rect x="7" y="21" width="5" height="8" rx="1" fill="currentColor" fillOpacity="0.88" />
            <rect x="15.5" y="16" width="5" height="13" rx="1" fill="currentColor" fillOpacity="0.94" />
            <rect x="24" y="11" width="5" height="18" rx="1" fill="currentColor" />
            <path d="M7.5 17L15 11.5L20 13.5L28 6.5" stroke="#FCD34D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M23.5 6.5H28V11" stroke="#FCD34D" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
    ];

    return (
      <section
        aria-label="Orion Academy – Úvodná obrazovka"
        className="relative w-full min-h-[calc(100vh-6.5rem)] bg-[#060913] text-white overflow-hidden flex flex-col justify-between"
      >
        {/* Cosmic Space Artwork Backdrop */}
        {!heroImgFailed ? (
          <img
            src={heroSpaceBg}
            alt="Hlboký vesmír so špirálovou galaxiou, Jupiterom, Mesiacom a žiariacim horizontom Zeme"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="absolute inset-0 w-full h-full object-cover object-right select-none pointer-events-none"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_30%,rgba(56,189,248,0.22),transparent_48%),radial-gradient(ellipse_at_68%_78%,rgba(245,158,11,0.25),transparent_50%),linear-gradient(135deg,#060913_0%,#0D1323_60%,#081229_100%)]"
          />
        )}

        {/* Measured Contrast Scrims keeping text sharp while preserving right galaxy & Earth limb */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#060913]/95 via-[#060913]/68 to-[#060913]/10 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#060913] via-[#060913]/72 to-transparent pointer-events-none"
        />

        {/* Foreground Responsive Content */}
        <div className="relative z-10 max-w-[1380px] w-full mx-auto px-5 sm:px-10 pt-8 sm:pt-11 pb-12 sm:pb-14 flex flex-col justify-between flex-1 gap-8 lg:gap-10">
          {/* Top-left Observatory Brand Emblem */}
          <div className="flex items-center justify-between gap-4">
            <div className="inline-flex items-center gap-3.5">
              <svg
                viewBox="0 0 64 56"
                className="w-12 h-11 sm:w-14 sm:h-12 shrink-0"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6 40C16 49 39 48 57 32"
                  stroke="#F59E0B"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <path
                  d="M17 37V27C17 18.2 23.8 11.5 32 11.5C40.2 11.5 47 18.2 47 27V36"
                  fill="#0D1323"
                  stroke="#F8FAFC"
                  strokeWidth="2.1"
                />
                <path
                  d="M27.5 12.2L31 28M34 11.8L36.5 28"
                  stroke="#94A3B8"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <path d="M13 38H51" stroke="#F8FAFC" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M13 13L14.2 16.5L17.5 17.5L14.2 18.5L13 22L11.8 18.5L8.5 17.5L11.8 16.5L13 13Z" fill="#F59E0B" />
                <path d="M49 9L49.9 11.6L52.5 12.5L49.9 13.4L49 16L48.1 13.4L45.5 12.5L48.1 11.6L49 9Z" fill="#FBBF24" />
              </svg>
              <div className="flex flex-col leading-none">
                <span className="text-[11px] sm:text-xs font-medium tracking-wide text-slate-200">
                  Observatórium
                </span>
                <span className="text-lg sm:text-2xl font-light tracking-[0.18em] text-white uppercase mt-0.5">
                  ORION
                </span>
                <span className="text-[10px] sm:text-[11px] tracking-[0.22em] text-slate-300 mt-1">
                  — Arnutovce —
                </span>
              </div>
            </div>

            {stats.completedLessonsCount > 0 && (
              <button
                type="button"
                onClick={() => selectHubSection('my-study')}
                className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#0D1323]/80 border border-white/15 hover:border-[#F59E0B]/60 text-xs font-mono text-slate-200 cursor-pointer transition-colors"
              >
                <span className="text-[#F59E0B] font-semibold tabular-nums">
                  {stats.completedLessonsCount}/100
                </span>
                <span>lekcií splnených</span>
              </button>
            )}
          </div>

          {/* Left-Aligned Hero Title, Tagline, Lens-Flare Bar, Copy & CTAs */}
          <div className="max-w-2xl flex flex-col gap-4 my-auto py-2">
            <h1 className="text-[clamp(2.5rem,5.4vw,4.35rem)] font-extrabold tracking-tight leading-[1.03] uppercase [text-wrap:balance] drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
              <span className="text-white">ORION </span>
              <span className="text-[#F59E0B]">ACADEMY</span>
            </h1>

            <p className="text-base sm:text-xl italic font-normal text-slate-100/95 tracking-wide">
              Objavuj vesmír. Pochop jeho zákony. Staň sa astronómom.
            </p>

            {/* Luminous Amber Horizontal Divider */}
            <div className="relative h-px w-full max-w-md my-1 bg-gradient-to-r from-[#F59E0B] via-[#FBBF24]/70 to-transparent">
              <span
                aria-hidden="true"
                className="absolute left-16 -top-1.5 w-20 h-3 rounded-full bg-[#F59E0B]/45 blur-sm pointer-events-none"
              />
            </div>

            <p className="text-sm sm:text-base text-slate-200/92 leading-relaxed max-w-xl">
              Vstúp do interaktívnej astronomickej akadémie, preskúmaj vzdialené galaxie, objavuj tajomstvá vesmíru a uč sa prostredníctvom vedeckých simulácií, experimentov a praktických úloh.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => selectHubSection('overview')}
                className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#F59E0B] to-[#E68A00] hover:from-[#FBBF24] hover:to-[#F59E0B] text-[#060913] font-bold text-xs sm:text-sm tracking-wide px-6 py-3.5 min-h-[46px] rounded-full shadow-[0_8px_28px_rgba(245,158,11,0.36)] cursor-pointer transition-all whitespace-nowrap shrink-0"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="currentColor" aria-hidden="true">
                  <path d="M13.13 22.19L11.5 18.36C13.07 17.78 14.54 17 15.9 16.09L13.13 22.19ZM5.64 12.5L1.81 10.87L7.91 8.1C7 9.46 6.22 10.93 5.64 12.5ZM21.61 2.39C21.61 2.39 16.66 2.69 11.4 7.95C8.55 10.8 6.95 14.07 6.17 16.71L7.29 17.83C9.93 17.05 13.2 15.45 16.05 12.6C21.31 7.34 21.61 2.39 21.61 2.39ZM14.54 9.46C13.76 8.68 13.76 7.41 14.54 6.63C15.32 5.85 16.59 5.85 17.37 6.63C18.15 7.41 18.15 8.68 17.37 9.46C16.59 10.24 15.32 10.24 14.54 9.46Z" />
                </svg>
                <span>VSTÚPIŤ DO AKADÉMIE</span>
                <span aria-hidden="true" className="text-base leading-none">›</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('aktualne-na-oblohe')}
                className="inline-flex items-center gap-2.5 bg-[#0D1323]/82 hover:bg-[#141E36] backdrop-blur-md border border-[#F59E0B]/70 hover:border-[#F59E0B] text-white font-semibold text-xs sm:text-sm tracking-wide px-6 py-3.5 min-h-[46px] rounded-full cursor-pointer transition-all whitespace-nowrap shrink-0"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 text-white" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <circle cx="12" cy="12" r="5" fill="currentColor" fillOpacity="0.2" />
                  <ellipse cx="12" cy="12" rx="10.5" ry="3.4" transform="rotate(-24 12 12)" />
                </svg>
                <span>PRESKÚMAŤ VESMÍR</span>
                <span aria-hidden="true" className="text-base leading-none text-[#F59E0B]">›</span>
              </button>
            </div>
          </div>

          {/* Bottom 6 Feature Cards + Tagline Strip */}
          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
              {HERO_FEATURE_CARDS.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={card.onClick}
                  className={`text-left rounded-xl px-4 py-3.5 min-h-[84px] flex items-center gap-3 backdrop-blur-md transition-all cursor-pointer group ${
                    card.highlight
                      ? 'bg-[#091B33]/85 border border-[#38BDF8]/65 hover:border-[#38BDF8] shadow-[0_0_24px_rgba(56,189,248,0.2)]'
                      : 'bg-[#0D1323]/78 border border-white/15 hover:border-[#F59E0B]/65 hover:bg-[#111A30]/90'
                  }`}
                >
                  <div className="transition-transform duration-200 group-hover:scale-105 shrink-0">
                    {card.icon}
                  </div>
                  <span className="text-[13px] font-medium leading-snug text-slate-100 group-hover:text-white">
                    {card.label}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-center gap-4 pt-1">
              <span
                aria-hidden="true"
                className="h-px flex-1 max-w-[140px] bg-gradient-to-r from-transparent to-[#F59E0B]/80"
              />
              <span className="text-[11px] sm:text-xs font-medium tracking-[0.22em] text-slate-200/90 uppercase text-center whitespace-nowrap">
                ORION ACADEMY – VESMÍR BEZ HRANÍC
              </span>
              <span
                aria-hidden="true"
                className="h-px flex-1 max-w-[140px] bg-gradient-to-l from-transparent to-[#F59E0B]/80"
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* ---------------- 2. ACADEMY 13-SECTION COMMAND HUB WORKSPACE ---------------- */
  const languages = getAvailableAcademyLanguages();

  return (
    <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-20 flex flex-col gap-6">
      {/* Workspace Header Strip */}
      <div className="bg-surface-container-low rounded-2xl border border-outline-variant/25 p-4 sm:p-5 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setEnteredHub(false);
                onSelectSection?.(undefined);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface-container border border-outline-variant/30 hover:border-primary/50 text-xs font-medium text-on-surface cursor-pointer transition-colors whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                arrow_back
              </span>
              <span>Úvod Akadémie</span>
            </button>

            <div className="flex flex-col">
              <h1 className="font-headline-sm text-lg sm:text-xl text-on-surface font-bold leading-tight">
                {tUi('academyBrand', lang)}
              </h1>
              <span className="text-xs font-mono text-on-surface-variant tabular-nums">
                {stats.completedLessonsCount}/100 lekcií · {v2State.xp} XP · {rank.titleSk}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Jazyk rozhrania Akadémie"
              value={v2State.language}
              onChange={(e) => handleUpdatePrefs({ language: e.target.value })}
              className="bg-surface-container border border-outline-variant/30 rounded-xl px-2.5 py-2 text-xs font-mono text-on-surface"
            >
              {languages.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.flagLabel} · {l.nativeName}
                </option>
              ))}
            </select>

            <select
              aria-label="Veková úroveň výkladu"
              value={v2State.ageGroup}
              onChange={(e) => handleUpdatePrefs({ ageGroup: e.target.value as AcademyAgeGroup })}
              className="bg-surface-container border border-outline-variant/30 rounded-xl px-2.5 py-2 text-xs text-on-surface"
            >
              <option value="kids">Deti (6–11)</option>
              <option value="youth">Mládež (12–18)</option>
              <option value="adult">Dospelí</option>
              <option value="researcher">Výskumník</option>
            </select>
          </div>
        </div>

        {/* 13-Section Tab Bar */}
        <nav
          aria-label="Sekcie Akadémie Orion"
          className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-outline-variant/20"
        >
          {SECTION_TABS.map((tab) => {
            const isActive = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => selectHubSection(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                  isActive
                    ? 'bg-primary text-on-primary border-primary font-semibold shadow-sm'
                    : 'bg-surface-container text-on-surface-variant border-outline-variant/20 hover:text-on-surface hover:border-primary/40'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  {tab.icon}
                </span>
                <span>{tUi(tab.key, lang)}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {feedbackNotice && (
        <div
          role="status"
          className="bg-surface-container border border-primary/40 text-on-surface px-4 py-3 rounded-xl text-xs sm:text-sm flex items-center justify-between gap-3"
        >
          <span>{feedbackNotice}</span>
          <button
            type="button"
            onClick={() => setFeedbackNotice(null)}
            className="text-xs font-mono text-primary hover:underline cursor-pointer shrink-0"
          >
            Zavrieť ✕
          </button>
        </div>
      )}

      {/* Active Workspace Section Content */}
      {activeSection === 'overview' && (
        <div className="flex flex-col gap-6">
          <AcademySpaceStation3D
            language={lang}
            qualityMode={v2State.preferredGraphicMode || 'auto'}
            onChangeQuality={(mode) => handleUpdatePrefs({ preferredGraphicMode: mode })}
            onEnterSection={selectHubSection}
            compact
          />
          <AcademyOverviewSection
            lang={lang}
            v2State={v2State}
            stats={stats}
            storageAllowed={storageAllowed}
            onSelectSection={selectHubSection}
            onOpenLesson={handleOpenLesson}
            onSelectDepth={handleSelectDepth}
          />
        </div>
      )}

      {activeSection === 'space-station' && (
        <AcademySpaceStation3D
          language={lang}
          qualityMode={v2State.preferredGraphicMode || 'auto'}
          onChangeQuality={(mode) => handleUpdatePrefs({ preferredGraphicMode: mode })}
          onEnterSection={selectHubSection}
        />
      )}

      {activeSection === 'planetarium' && (
        <AcademyUniverse3D
          mode="planetarium"
          language={lang}
          qualityMode={v2State.preferredGraphicMode || 'auto'}
          onChangeQuality={(mode) => handleUpdatePrefs({ preferredGraphicMode: mode })}
          collectedObjectIds={v2State.collectedObjectIds}
          onCollectObject={(obj) =>
            handleCollectTarget({
              objectId: obj.id,
              nameSk: obj.name.sk,
              nameEn: obj.name.en,
              category: obj.scale,
              distanceLabel: pickText(obj.distanceLabel, lang),
              summarySk: obj.summary.sk,
              summaryEn: obj.summary.en,
            })
          }
          onOpenObservatory={(targetId) => {
            setObservatoryTargetId(targetId);
            selectHubSection('observatory');
          }}
        />
      )}

      {activeSection === 'universe-atlas' && (
        <AcademyUniverse3D
          mode="atlas"
          language={lang}
          qualityMode={v2State.preferredGraphicMode || 'auto'}
          onChangeQuality={(mode) => handleUpdatePrefs({ preferredGraphicMode: mode })}
          collectedObjectIds={v2State.collectedObjectIds}
          onCollectObject={(obj) =>
            handleCollectTarget({
              objectId: obj.id,
              nameSk: obj.name.sk,
              nameEn: obj.name.en,
              category: obj.scale,
              distanceLabel: pickText(obj.distanceLabel, lang),
              summarySk: obj.summary.sk,
              summaryEn: obj.summary.en,
            })
          }
          onOpenObservatory={(targetId) => {
            setObservatoryTargetId(targetId);
            selectHubSection('observatory');
          }}
        />
      )}

      {activeSection === 'observatory' && (
        <AcademyVirtualObservatorySection
          language={lang}
          weather={weather}
          initialTargetId={observatoryTargetId}
          onSaveToJournal={handleSaveJournalEntry}
          onCollectTarget={handleCollectTarget}
        />
      )}

      {activeSection === 'modules' && (
        <AcademyModules30Section
          language={lang}
          completedModuleIds={v2State.completedModuleIds || []}
          completedLessonIds={progressRaw.completedLessonIds}
          onToggleModuleCompleted={handleToggleModuleCompleted}
          onOpenLesson={handleOpenLesson}
          onOpenSection={selectHubSection}
        />
      )}

      {activeSection === 'courses' && (
        <AcademyCoursesSection
          lang={lang}
          completedLessons={progressRaw.completedLessonIds}
          quizScores={progressRaw.quizScores}
          selectedFieldFilter={selectedFieldFilter}
          onChangeFieldFilter={setSelectedFieldFilter}
          defaultDepth={v2State.defaultDepth}
          ageGroup={v2State.ageGroup}
          onOpenLesson={handleOpenLesson}
        />
      )}

      {activeSection === 'lab' && (
        <Academy10LabsSection
          language={lang}
          completedLabIds={v2State.completedLabIds}
          labScores={v2State.labScores}
          initialSimulationId={activeLabSimulationId}
          onRecordLabScore={handleRecordLabScore}
        />
      )}

      {activeSection === 'missions' && (
        <AcademyMissionsSection
          language={lang}
          v2State={v2State}
          progressRaw={progressRaw}
          onNavigateSection={selectHubSection}
          onClaimMission={handleClaimMission}
        />
      )}

      {activeSection === 'journal' && (
        <AcademyJournalSection
          language={lang}
          entries={v2State.journalEntries || []}
          onSaveEntry={handleSaveJournalEntry}
          onDeleteEntry={(entryId) => {
            setV2State((curr) => {
              const nextState = {
                ...curr,
                journalEntries: (curr.journalEntries || []).filter((e) => e.id !== entryId),
              };
              saveAcademyV2State(nextState);
              return nextState;
            });
          }}
          onOpenObservatory={() => selectHubSection('observatory')}
        />
      )}

      {activeSection === 'collection' && (
        <AcademyCollectionSection
          language={lang}
          discoveries={v2State.discoveries || v2State.collection || []}
          collectedObjectIds={v2State.collectedObjectIds}
          onUpdateNotes={(objectId: string, notes: string) => {
            setV2State((curr) => {
              const current = curr.discoveries || curr.collection || [];
              const updated = current.map((c) =>
                c.objectId === objectId ? { ...c, personalNotes: notes } : c
              );
              const nextState = { ...curr, discoveries: updated, collection: updated };
              saveAcademyV2State(nextState);
              return nextState;
            });
          }}
          onCollectAtlasObject={(obj: CosmicAtlasObject) =>
            handleCollectTarget({
              objectId: obj.id,
              nameSk: obj.name.sk,
              nameEn: obj.name.en,
              category: obj.scale,
              distanceLabel: pickText(obj.distanceLabel, lang),
              summarySk: obj.summary.sk,
              summaryEn: obj.summary.en,
            })
          }
          onNavigateSection={selectHubSection}
        />
      )}

      {activeSection === 'concept-map' && (
        <AcademyConceptMapSection
          initialConceptId={initialConceptId}
          onNavigate={onNavigate}
          onOpenSimulation={(simId) => {
            setActiveLabSimulationId(simId);
            selectHubSection('lab');
          }}
        />
      )}

      {activeSection === 'fields' && (
        <AcademyFieldsSection
          lang={lang}
          selectedFieldIds={v2State.selectedFieldIds}
          onToggleFieldPlan={handleToggleFieldPlan}
          onFilterCoursesByField={handleFilterCoursesByField}
        />
      )}

      {activeSection === 'my-study' && (
        <AcademyMyStudySection
          lang={lang}
          v2State={v2State}
          stats={stats}
          onToggleStudyPath={handleToggleStudyPath}
          onToggleGoalDone={handleToggleGoalDone}
          onAddGoal={handleAddGoal}
          onOpenLesson={handleOpenLesson}
        />
      )}

      {activeSection === 'exams' && (
        <AcademyExamsSection
          lang={lang}
          v2State={v2State}
          onSubmitExamResult={handleSubmitExamResult}
        />
      )}

      {activeSection === 'practical' && (
        <AcademyPracticalSection
          lang={lang}
          completedPracticalIds={v2State.completedPracticalIds}
          onTogglePracticalDone={handleTogglePracticalDone}
          onNavigate={onNavigate}
          onSelectAcademySection={selectHubSection}
        />
      )}

      {activeSection === 'library' && <AcademyLibrarySection lang={lang} />}

      {activeSection === 'ai-teacher' && (
        <AcademyAITeacherSection
          weather={weather}
          v2State={v2State}
          onNavigate={onNavigate}
        />
      )}

      {activeSection === 'projects' && (
        <AcademyProjectsSection v2State={v2State} onSaveProject={handleSaveProject} />
      )}

      {activeSection === 'certificates' && (
        <AcademyCertificatesSection
          lang={lang}
          v2State={v2State}
          stats={stats}
          onGenerateCertificate={handleGenerateCertificate}
        />
      )}

      {activeSection === 'achievements' && (
        <AcademyAchievementsSection
          v2State={v2State}
          stats={stats}
          progressRaw={progressRaw}
          onToggleGamification={handleToggleGamification}
          onClaimMission={handleClaimMission}
        />
      )}

      {activeSection === 'settings' && (
        <AcademySettingsSection
          v2State={v2State}
          storageAllowed={storageAllowed}
          onUpdatePrefs={handleUpdatePrefs}
          onResetAll={handleResetAll}
        />
      )}
    </div>
  );
}
