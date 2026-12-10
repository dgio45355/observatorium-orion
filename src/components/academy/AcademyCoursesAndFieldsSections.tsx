import React, { useMemo, useState } from 'react';
import { ACADEMY_COURSES, ACADEMY_LESSONS } from '../../data/academyData';
import { getAllStudyFields } from '../../data/academy/fields';
import { pickText, tUi } from '../../data/academy/i18n';
import { getFieldForLesson } from '../../data/academy/curriculum';
import {
  AcademyAgeGroup,
  AcademyDepthLevel,
  AcademyField,
  AcademyLanguage,
  AcademySectionId,
  AcademyV2State,
} from '../../types/academy';
import { AcademyDashboardStats } from '../../utils/academyLogic';
import {
  ACADEMY_LEARNING_LEVELS,
  computeStudentLearningLevelStatus,
  getCourseMissionMeta,
  PlanetariumSimId,
} from '../../utils/orionPlanetariumCore';
import cosmicHeroImg from '../../assets/images/planetarium_cosmic_hero_1796911560567.jpg';

interface AcademyOverviewProps {
  lang: AcademyLanguage;
  v2State: AcademyV2State;
  stats: AcademyDashboardStats;
  storageAllowed: boolean;
  completedLessonIds?: number[];
  onSelectSection: (section: AcademySectionId) => void;
  onOpenLesson: (lessonId: number) => void;
  onSelectDepth: (depth: AcademyDepthLevel) => void;
  onOpenSim3D?: (simId: PlanetariumSimId) => void;
}

export function AcademyOverviewSection({
  lang,
  v2State,
  stats,
  storageAllowed,
  completedLessonIds = [],
  onSelectSection,
  onOpenLesson,
  onSelectDepth,
  onOpenSim3D,
}: AcademyOverviewProps) {
  const fields = getAllStudyFields();
  const nextLessonId = stats.lastStudiedLessonId ? Math.min(100, stats.lastStudiedLessonId + 1) : 1;
  const levelStatus = useMemo(
    () => computeStudentLearningLevelStatus(completedLessonIds, v2State.examHistory),
    [completedLessonIds, v2State.examHistory]
  );

  return (
    <div className="flex flex-col gap-7">
      {/* A. Cinematic Cosmic Hero Banner + B. Vedecké riadiace centrum */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 relative rounded-2xl overflow-hidden border border-outline-variant/30 bg-[#060913] min-h-[340px] flex flex-col justify-between p-6 sm:p-8">
          <img
            src={cosmicHeroImg}
            alt="Kupola digitálneho planetária Observatória Orion pod Mliečnou cestou"
            className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060913] via-[#060913]/75 to-[#060913]/40 pointer-events-none" />

          <div className="relative z-10 flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-on-surface-variant">
              <span className="text-primary font-semibold uppercase tracking-wider">DIGITÁLNE PLANETÁRIUM ORION</span>
              <span aria-hidden="true">·</span>
              <span className="text-electric">5 úrovní (Objaviteľ → Expert)</span>
              <span aria-hidden="true">·</span>
              <span>10 kurzov · 100 lekcií</span>
              <span aria-hidden="true">·</span>
              <span>{storageAllowed ? 'Lokálna záloha aktívna' : 'Dočasný režim'}</span>
            </div>
            <h2 className="font-headline-md text-2xl sm:text-4xl text-starlight-white font-semibold tracking-tight">
              Digitálne planetárium, vedecké laboratórium a Akadémia Orion
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-2xl">
              Preskúmajte 6 interaktívnych 3D astronomických simulácií, hviezdnu mapu vedomostí, 2D/3D Mapu vesmíru prepojenú s 1 006 objektmi Encyklopédie a štyri vedecké laboratóriá.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-3 pt-4">
            <button
              type="button"
              onClick={() => (onOpenSim3D ? onOpenSim3D('solar-system') : onSelectSection('planetarium-3d'))}
              className="px-5 py-2.5 rounded-xl bg-primary text-on-primary font-semibold text-sm hover:bg-primary-container cursor-pointer transition-colors"
            >
              Spustiť 3D Planetárium
            </button>
            <button
              type="button"
              onClick={() => onOpenLesson(nextLessonId)}
              className="px-4 py-2.5 rounded-xl bg-[#0D1323] border border-electric/45 text-electric text-sm font-semibold hover:border-electric cursor-pointer transition-colors"
            >
              {tUi('heroContinueStudy', lang)} (Lekcia {nextLessonId})
            </button>
            <button
              type="button"
              onClick={() => onSelectSection('knowledge-map')}
              className="px-4 py-2.5 rounded-xl bg-[#0D1323] border border-outline-variant/40 text-on-surface text-sm font-medium hover:border-primary/50 cursor-pointer transition-colors"
            >
              Mapa vedomostí
            </button>
          </div>
        </div>

        {/* Vedecké riadiace centrum */}
        <div className="bg-[#0D1323] rounded-2xl p-6 border border-outline-variant/25 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono text-electric uppercase tracking-wider">Vedecké riadiace centrum</span>
            <span className="text-xs font-mono text-primary font-semibold">{levelStatus.currentLevel.nameSk}</span>
          </div>
          <div>
            <div className="text-xs text-on-surface-variant">Aktuálna astronomická hodnosť</div>
            <div className="text-base font-semibold text-on-surface mt-0.5">{levelStatus.astronomicalRankTitleSk}</div>
          </div>

          <div className="flex items-baseline justify-between">
            <span className="text-4xl font-bold text-starlight-white tabular-nums">{stats.completionPct}%</span>
            <span className="text-xs font-mono text-on-surface-variant tabular-nums">
              {stats.completedLessonsCount} / {stats.totalLessons} lekcií
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-[#060913] overflow-hidden border border-outline-variant/20">
            <div className="h-full bg-primary transition-all duration-500" style={{ width: `${stats.completionPct}%` }} />
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-outline-variant/15 text-xs font-mono tabular-nums">
            <div>Priemer testov: <strong className="text-electric">{stats.averageScorePct}%</strong></div>
            <div>Certifikáty: <strong className="text-primary">{v2State.certificates.length}</strong></div>
            <div>Úspechy v labe: <strong className="text-on-surface">{v2State.completedLabIds.length}/13</strong></div>
            <div>Hranica skúšky: <strong className="text-emerald-300">75 %</strong></div>
          </div>

          {/* Instant 3-level switcher */}
          <div className="flex flex-col gap-1.5 pt-2 border-t border-outline-variant/15">
            <span className="text-[11px] font-mono text-on-surface-variant">Predvolená hĺbka lekcií:</span>
            <div className="grid grid-cols-3 gap-1.5">
              {(['basic', 'extended', 'expert'] as AcademyDepthLevel[]).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onSelectDepth(lvl)}
                  className={`py-1.5 rounded-lg text-[11px] font-mono cursor-pointer border ${
                    v2State.defaultDepth === lvl
                      ? 'bg-primary text-on-primary border-primary font-semibold'
                      : 'bg-[#060913] text-on-surface-variant border-outline-variant/25'
                  }`}
                >
                  {lvl === 'basic' ? 'Základná' : lvl === 'extended' ? 'Rozšírená' : 'Odborná'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Kozmická vizuálna navigácia – priame vstupy do hlavných modulov */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { sec: 'planetarium-3d' as AcademySectionId, title: 'Digitálne planetárium 3D', desc: '6 interaktívnych 3D simulácií (Slnečná sústava, zatmenia, hviezdy, čierne diery, exoplanéty, relativita).', icon: '3d_rotation' },
          { sec: 'universe-map' as AcademySectionId, title: 'Mapa vesmíru & Encyklopédia', desc: '5 kozmických mierok od Zeme po ďaleké galaxie napojených na 1 006 objektov.', icon: 'public' },
          { sec: 'lab' as AcademySectionId, title: '4 prepojené laboratóriá', desc: 'Virtuálne observatórium, Fyzikálne, Optické (130/650 + 2×/3× Barlow) a Gravitačné lab.', icon: 'science' },
          { sec: 'library' as AcademySectionId, title: 'Jednotná vedecká knižnica', desc: `Učebnice, vzorce, slovník pojmov, encyklopédia a ${fields.length} študijných odborov.`, icon: 'menu_book' },
        ].map((card) => (
          <button
            key={card.sec}
            type="button"
            onClick={() => onSelectSection(card.sec)}
            className="text-left bg-[#0D1323] hover:bg-surface-container rounded-2xl p-5 border border-outline-variant/25 hover:border-primary/50 transition-all cursor-pointer flex flex-col gap-2"
          >
            <span className="material-symbols-outlined text-primary text-2xl" aria-hidden="true">{card.icon}</span>
            <h3 className="font-title-md text-sm font-semibold text-on-surface">{card.title}</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">{card.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

interface AcademyFieldsProps {
  lang: AcademyLanguage;
  selectedFieldIds: string[];
  onToggleFieldPlan: (fieldId: string) => void;
  onFilterCoursesByField: (fieldId: string) => void;
}

export function AcademyFieldsSection({
  lang,
  selectedFieldIds,
  onToggleFieldPlan,
  onFilterCoursesByField,
}: AcademyFieldsProps) {
  const fields: AcademyField[] = getAllStudyFields();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h2 className="font-headline-md text-2xl text-on-surface">{tUi('fieldsHeading', lang)}</h2>
        <p className="text-sm text-on-surface-variant max-w-3xl">
          Architektúra akadémie je rozčlenená do 16 špecializovaných astronomických a astrofyzikálnych odborov. Každý odbor si môžete pridať do individuálneho študijného plánu alebo rovno otvoriť prislúchajúce lekcie.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {fields.map((field) => {
          const inPlan = selectedFieldIds.includes(field.id);
          return (
            <div
              key={field.id}
              className="bg-surface-container-low rounded-2xl p-5 border border-outline-variant/25 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs font-mono text-primary">
                  <span>Odbor {String(field.order).padStart(2, '0')}</span>
                  <span className="material-symbols-outlined text-lg text-electric">{field.icon}</span>
                </div>
                <h3 className="font-title-md text-base text-on-surface font-semibold">
                  {pickText(field.title, lang)}
                </h3>
                <p className="text-xs text-electric/90">{pickText(field.subtitle, lang)}</p>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {pickText(field.description, lang)}
                </p>
              </div>

              <div className="flex flex-col gap-2 pt-3 border-t border-outline-variant/15">
                <div className="text-[11px] font-mono text-on-surface-variant break-words leading-relaxed">
                  {field.keyFormulas[0]}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onFilterCoursesByField(field.id)}
                    className="flex-1 py-2 px-3 rounded-lg bg-primary text-on-primary text-xs font-semibold cursor-pointer hover:bg-primary-container"
                  >
                    Lekcie odboru
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleFieldPlan(field.id)}
                    className={`py-2 px-3 rounded-lg text-xs font-mono border cursor-pointer ${
                      inPlan
                        ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                        : 'bg-surface-container border-outline-variant/30 text-on-surface-variant'
                    }`}
                  >
                    {inPlan ? 'V pláne ✓' : '+ Plán'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface AcademyCoursesProps {
  lang: AcademyLanguage;
  completedLessons: number[];
  quizScores: Record<number, number>;
  selectedFieldFilter: string;
  onChangeFieldFilter: (fieldId: string) => void;
  defaultDepth: AcademyDepthLevel;
  ageGroup: AcademyAgeGroup;
  onOpenLesson: (lessonId: number) => void;
  initialCourseId?: number | 'all';
  onOpenSim3D?: (simId: PlanetariumSimId) => void;
}

export function AcademyCoursesSection({
  lang,
  completedLessons,
  quizScores,
  selectedFieldFilter,
  onChangeFieldFilter,
  defaultDepth,
  onOpenLesson,
  initialCourseId = 'all',
  onOpenSim3D,
}: AcademyCoursesProps) {
  const [selectedCourseId, setSelectedCourseId] = useState<number | 'all'>(initialCourseId);
  const [selectedLevelFilter, setSelectedLevelFilter] = useState<number | 'all'>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | 'začiatočník' | 'pokročilý' | 'expert'>('all');
  const [completionFilter, setCompletionFilter] = useState<'all' | 'completed' | 'incomplete'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const fields = getAllStudyFields();

  const nextIncompleteLesson = useMemo(() => {
    return ACADEMY_LESSONS.find((l) => !completedLessons.includes(l.id)) || ACADEMY_LESSONS[0];
  }, [completedLessons]);

  const courseStats = useMemo(() => {
    return ACADEMY_COURSES.map((course) => {
      const courseLessons = ACADEMY_LESSONS.filter((l) => l.courseId === course.id);
      const doneCount = courseLessons.filter((l) => completedLessons.includes(l.id)).length;
      const pct = courseLessons.length > 0 ? Math.round((doneCount / courseLessons.length) * 100) : 0;
      return {
        ...course,
        doneCount,
        totalCount: courseLessons.length,
        pct,
      };
    });
  }, [completedLessons]);

  const filteredLessons = useMemo(() => {
    return ACADEMY_LESSONS.filter((lesson) => {
      const course = ACADEMY_COURSES.find((c) => c.id === lesson.courseId);
      const isDone = completedLessons.includes(lesson.id);

      if (selectedCourseId !== 'all' && lesson.courseId !== selectedCourseId) return false;
      if (selectedFieldFilter !== 'all' && getFieldForLesson(lesson) !== selectedFieldFilter) return false;
      if (difficultyFilter !== 'all' && course?.difficulty !== difficultyFilter) return false;
      if (completionFilter === 'completed' && !isDone) return false;
      if (completionFilter === 'incomplete' && isDone) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          lesson.title.sk.toLowerCase().includes(q) ||
          lesson.title.en.toLowerCase().includes(q) ||
          lesson.intro.sk.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectedCourseId, selectedFieldFilter, difficultyFilter, completionFilter, completedLessons, searchQuery]);

  const estimatedMinutes = defaultDepth === 'basic' ? 10 : defaultDepth === 'expert' ? 25 : 15;

  return (
    <div className="flex flex-col gap-6">
      {/* Pokračovať v štúdiu Banner */}
      <div className="bg-gradient-to-r from-surface-container-low via-surface-container to-surface-container-low p-5 rounded-2xl border border-primary/35 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-xs font-mono text-primary uppercase tracking-wider font-semibold">
            <span className="material-symbols-outlined text-base">play_circle</span>
            <span>Odporúčaný ďalší krok</span>
          </div>
          <h3 className="font-headline-sm text-lg text-starlight-white font-semibold">
            Lekcia {nextIncompleteLesson.id}: {nextIncompleteLesson.title.sk}
          </h3>
          <p className="text-xs text-on-surface-variant">
            Splnené lekcie: {completedLessons.length} z {ACADEMY_LESSONS.length} · Odhadovaný čas štúdia: ~{estimatedMinutes} min
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenLesson(nextIncompleteLesson.id)}
          className="px-5 py-2.5 rounded-xl bg-primary text-on-primary font-semibold text-xs hover:bg-primary-container cursor-pointer transition-colors inline-flex items-center gap-1.5"
        >
          <span>Pokračovať v štúdiu</span>
          <span className="material-symbols-outlined text-base">arrow_forward</span>
        </button>
      </div>

      {/* 5 Learning Levels Filter */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedLevelFilter('all')}
          className={`px-3 py-1.5 rounded-xl text-xs font-mono border cursor-pointer ${
            selectedLevelFilter === 'all'
              ? 'bg-primary text-on-primary border-primary font-semibold'
              : 'bg-[#0D1323] text-on-surface-variant border-outline-variant/25'
          }`}
        >
          Všetkých 5 úrovní (10 kurzov)
        </button>
        {ACADEMY_LEARNING_LEVELS.map((lvl) => (
          <button
            key={lvl.level}
            type="button"
            onClick={() => setSelectedLevelFilter(selectedLevelFilter === lvl.level ? 'all' : lvl.level)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono border cursor-pointer ${
              selectedLevelFilter === lvl.level
                ? 'bg-primary text-on-primary border-primary font-semibold'
                : 'bg-[#0D1323] text-on-surface-variant border-outline-variant/25 hover:text-on-surface'
            }`}
          >
            {lvl.nameSk}
          </button>
        ))}
      </div>

      {/* 10 Courses & Missions Grid */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="font-headline-sm text-lg text-on-surface">Priebeh 10 astronomických kurzov a misií</h2>
          {selectedCourseId !== 'all' && (
            <button
              type="button"
              onClick={() => setSelectedCourseId('all')}
              className="text-xs font-mono text-electric hover:underline cursor-pointer"
            >
              Zobraziť všetky kurzy ✕
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {courseStats
            .filter((course) => selectedLevelFilter === 'all' || getCourseMissionMeta(course.id).level === selectedLevelFilter)
            .map((course) => {
              const isSelected = selectedCourseId === course.id;
              const mission = getCourseMissionMeta(course.id);
              return (
                <div
                  key={course.id}
                  className={`p-3.5 rounded-xl border transition-all flex flex-col justify-between gap-2.5 ${
                    isSelected
                      ? 'bg-primary/15 border-primary shadow-md'
                      : 'bg-[#0D1323] border-outline-variant/20 hover:border-primary/40'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedCourseId(isSelected ? 'all' : course.id)}
                    className="text-left cursor-pointer flex flex-col gap-1"
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-primary font-semibold">{mission.missionCode} · Úr.{mission.level}</span>
                      <span className="text-on-surface-variant capitalize">{course.difficulty}</span>
                    </div>
                    <div className="text-xs font-semibold text-on-surface leading-snug line-clamp-2">
                      Kurz {course.id}: {course.title.sk}
                    </div>
                  </button>
                  <div className="flex flex-col gap-1.5">
                    <div className="flex justify-between text-[10px] font-mono text-on-surface-variant tabular-nums">
                      <span>{course.doneCount} / {course.totalCount} lekcií</span>
                      <span className="text-electric">{course.pct}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-[#060913] overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all duration-300"
                        style={{ width: `${course.pct}%` }}
                      />
                    </div>
                    {onOpenSim3D && (
                      <button
                        type="button"
                        onClick={() => onOpenSim3D(mission.simId)}
                        className="text-[10px] font-mono text-electric text-left hover:underline cursor-pointer pt-0.5"
                      >
                        3D scéna misie →
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      {/* Header & Multi-filter bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-outline-variant/15">
        <div>
          <h2 className="font-headline-md text-2xl text-on-surface">Kurzy a lekcie (Základná · Rozšírená · Odborná)</h2>
          <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
            V každej lekcii môžete kedykoľvek prepínať medzi tromi úrovňami výkladu, študovať schémy, vzorce a vyriešiť interaktívne úlohy.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter podľa študijného odboru"
            value={selectedFieldFilter}
            onChange={(e) => onChangeFieldFilter(e.target.value)}
            className="bg-surface-container border border-outline-variant/30 rounded-xl px-3 py-2 text-xs text-on-surface"
          >
            <option value="all">Všetkých 16 odborov</option>
            {fields.map((f) => (
              <option key={f.id} value={f.id}>
                {f.order}. {pickText(f.title, lang)}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter podľa kurzu"
            value={selectedCourseId}
            onChange={(e) => setSelectedCourseId(e.target.value === 'all' ? 'all' : Number(e.target.value))}
            className="bg-surface-container border border-outline-variant/30 rounded-xl px-3 py-2 text-xs text-on-surface"
          >
            <option value="all">Všetkých 10 kurzov</option>
            {ACADEMY_COURSES.map((c) => (
              <option key={c.id} value={c.id}>
                Kurz {c.id}: {c.title.sk}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter podľa náročnosti"
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value as 'all' | 'začiatočník' | 'pokročilý' | 'expert')}
            className="bg-surface-container border border-outline-variant/30 rounded-xl px-3 py-2 text-xs text-on-surface"
          >
            <option value="all">Všetky náročnosti</option>
            <option value="začiatočník">Začiatočník</option>
            <option value="pokročilý">Pokročilý</option>
            <option value="expert">Expert</option>
          </select>

          <select
            aria-label="Filter podľa stavu dokončenia"
            value={completionFilter}
            onChange={(e) => setCompletionFilter(e.target.value as 'all' | 'completed' | 'incomplete')}
            className="bg-surface-container border border-outline-variant/30 rounded-xl px-3 py-2 text-xs text-on-surface"
          >
            <option value="all">Všetky lekcie</option>
            <option value="incomplete">Nedokončené</option>
            <option value="completed">Dokončené</option>
          </select>

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Hľadať lekciu…"
            className="bg-surface-container border border-outline-variant/30 rounded-xl px-3 py-2 text-xs text-on-surface w-44"
          />
        </div>
      </div>

      <div className="text-xs font-mono text-on-surface-variant">
        Zobrazených lekcií: <strong className="text-primary">{filteredLessons.length}</strong> z {ACADEMY_LESSONS.length}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredLessons.map((lesson) => {
          const isDone = completedLessons.includes(lesson.id);
          const score = quizScores[lesson.id];
          const fieldId = getFieldForLesson(lesson);
          const field = fields.find((f) => f.id === fieldId);
          const course = ACADEMY_COURSES.find((c) => c.id === lesson.courseId);

          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => onOpenLesson(lesson.id)}
              className={`text-left bg-surface-container-low rounded-2xl p-5 border border-outline-variant/25 hover:border-primary/50 transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                isDone ? 'bg-primary/[0.04] border-emerald-500/30' : ''
              }`}
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-primary font-semibold">Lekcia {lesson.id}</span>
                  <span className="text-electric truncate max-w-[60%]">{field?.title.sk}</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] font-mono text-on-surface-variant">
                  <span className="px-1.5 py-0.5 rounded bg-surface-container border border-outline-variant/20 capitalize">
                    {course?.difficulty || 'pokročilý'}
                  </span>
                  <span>~{estimatedMinutes} min</span>
                </div>
                <h3 className="font-title-md text-base text-on-surface font-semibold">
                  {lesson.title.sk}
                </h3>
                <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
                  {lesson.intro.sk}
                </p>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-outline-variant/15 text-xs font-mono">
                <span className={isDone ? 'text-emerald-400 font-semibold' : 'text-on-surface-variant'}>
                  {score !== undefined ? `Skóre: ${score}% ${isDone ? '✓' : ''}` : '3 úrovne dostupné'}
                </span>
                <span className="text-primary font-semibold">Študovať →</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
