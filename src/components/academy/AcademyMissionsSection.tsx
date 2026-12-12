import React, { useMemo, useState } from 'react';
import { ACADEMY_MISSIONS } from '../../data/academy/missionsData';
import { pickText } from '../../data/academy/i18n';
import {
  AcademyLanguage,
  AcademyMissionDefinition,
  AcademySectionId,
  AcademyV2State,
  LocalizedText,
  UserAcademyProgress,
} from '../../types/academy';

interface AcademyMissionsSectionProps {
  language: AcademyLanguage;
  v2State: AcademyV2State;
  progressRaw: UserAcademyProgress;
  onClaimMission: (missionId: string, xpReward: number) => void;
  onNavigateSection: (section: AcademySectionId) => void;
}

const MISSION_CATEGORIES: {
  id: 'all' | AcademyMissionDefinition['category'];
  sk: string;
  en: string;
}[] = [
  { id: 'all', sk: 'Všetky misie', en: 'All Missions' },
  { id: 'story', sk: 'Príbehové expedície', en: 'Story Expeditions' },
  { id: 'science', sk: 'Vedecké misie', en: 'Science Missions' },
  { id: 'discovery', sk: 'Objaviteľské úlohy', en: 'Discovery Missions' },
];

export function AcademyMissionsSection({
  language,
  v2State,
  progressRaw,
  onClaimMission,
  onNavigateSection,
}: AcademyMissionsSectionProps) {
  const isEn = language === 'en';
  const [filterCat, setFilterCat] = useState<'all' | AcademyMissionDefinition['category']>('all');

  const missionProgressMap = useMemo(() => {
    const journalCount = v2State.journalEntries?.length || 0;
    const lessonCount = progressRaw.completedLessonIds?.length || 0;
    const labCount = v2State.completedLabIds?.length || 0;
    const collectionCount = v2State.discoveries?.length || v2State.collectedObjectIds?.length || 0;
    const quizCount =
      Object.keys(progressRaw.quizScores || {}).length + (v2State.examHistory?.length || 0);

    const map: Record<string, { current: number; met: boolean }> = {};
    for (const m of ACADEMY_MISSIONS) {
      let current = 0;
      switch (m.verificationType) {
        case 'journal':
          current = journalCount;
          break;
        case 'lessons':
          current = lessonCount;
          break;
        case 'labs':
          current = labCount;
          break;
        case 'collection':
          current = collectionCount;
          break;
        case 'quizzes':
          current = quizCount;
          break;
      }
      map[m.id] = {
        current: Math.min(current, m.targetCount),
        met: current >= m.targetCount,
      };
    }
    return map;
  }, [progressRaw, v2State]);

  const filteredMissions = useMemo(
    () =>
      filterCat === 'all'
        ? ACADEMY_MISSIONS
        : ACADEMY_MISSIONS.filter((m) => m.category === filterCat),
    [filterCat]
  );

  const completedCount = ACADEMY_MISSIONS.filter((m) =>
    v2State.completedMissionIds.includes(m.id)
  ).length;

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-[#0D1323] rounded-2xl border border-slate-800 p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1.5 max-w-2xl">
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-semibold">
            {isEn ? 'Interactive Expeditions & Guided Quests' : 'Interaktívne misie a vedecké výpravy'}
          </span>
          <h2 className="font-headline-md text-2xl text-white">
            {isEn ? 'Orion Academy Missions' : 'Misie Akadémie Orion'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            {isEn
              ? 'Each mission bridges theory, Virtual Observatory calibration, laboratory math, and astronomical field notes. Readiness updates live from your verified local progress.'
              : 'Každá misia spája pozorovanie cez Virtuálne observatórium, výpočty v laboratóriách, 3D Atlas a zápisy v Astronomickom denníku.'}
          </p>
        </div>

        <div className="bg-[#060913] px-4 py-3 rounded-xl border border-slate-800 text-xs font-mono text-slate-200 tabular-nums">
          {isEn ? 'Claimed Missions:' : 'Splnené misie:'}{' '}
          <strong className="text-amber-300 text-base">
            {completedCount}/{ACADEMY_MISSIONS.length}
          </strong>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label={isEn ? 'Mission categories' : 'Kategórie misií'}>
        {MISSION_CATEGORIES.map((cat) => {
          const active = filterCat === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilterCat(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium border cursor-pointer transition-colors ${
                active
                  ? 'bg-amber-500 text-[#060913] border-amber-400 font-semibold'
                  : 'bg-[#0D1323] text-slate-300 border-slate-800 hover:border-slate-600'
              }`}
            >
              {isEn ? cat.en : cat.sk}
            </button>
          );
        })}
      </div>

      {/* Missions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filteredMissions.map((m) => {
          const stateInfo = missionProgressMap[m.id] || { current: 0, met: false };
          const claimed = v2State.completedMissionIds.includes(m.id);
          const pct = Math.min(100, Math.round((stateInfo.current / Math.max(1, m.targetCount)) * 100));

          const catBadge =
            m.category === 'story'
              ? isEn
                ? 'Story'
                : 'Príbehová'
              : m.category === 'science'
              ? isEn
                ? 'Science'
                : 'Vedecká'
              : isEn
              ? 'Discovery'
              : 'Objaviteľská';

          return (
            <article
              key={m.id}
              className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                claimed
                  ? 'bg-emerald-950/20 border-emerald-500/40'
                  : stateInfo.met
                  ? 'bg-[#0D1323] border-amber-500/50'
                  : 'bg-[#0D1323] border-slate-800'
              }`}
            >
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="px-2.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-sky-300 uppercase">
                    {catBadge}
                  </span>
                  <span className="text-amber-300 font-semibold">
                    +{m.xpReward} XP · {pickText(m.badgeLabel, language)}
                  </span>
                </div>

                <div>
                  <h3 className="font-title-md text-lg text-white font-semibold">
                    {pickText(m.title, language)}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                    {pickText(m.briefing, language)}
                  </p>
                </div>

                <div className="bg-[#060913] p-3.5 rounded-xl border border-slate-800/80 flex flex-col gap-2">
                  <span className="text-xs font-semibold text-amber-200">
                    {isEn ? 'Objective:' : 'Cieľ misie:'} {pickText(m.objective, language)}
                  </span>
                  <ol className="list-decimal list-inside space-y-1 text-xs text-slate-300">
                    {m.steps.map((st: LocalizedText, idx: number) => (
                      <li key={idx}>{pickText(st, language)}</li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-2 border-t border-slate-800/70">
                <div className="flex items-center justify-between text-xs font-mono text-slate-300 tabular-nums">
                  <span>
                    {isEn ? 'Verification progress' : 'Stav splnenia'}: {stateInfo.current} / {m.targetCount}
                  </span>
                  <span>{pct}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      claimed || stateInfo.met ? 'bg-emerald-400' : 'bg-amber-400'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigateSection(m.targetSection)}
                    className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-sky-400 text-xs font-semibold text-sky-200 cursor-pointer"
                  >
                    {isEn ? 'Go to Mission Task →' : 'Prejsť na úlohu →'}
                  </button>

                  {claimed ? (
                    <span className="px-3.5 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-semibold font-mono">
                      {isEn ? 'Completed & Claimed ✓' : 'Misia splnená ✓'}
                    </span>
                  ) : (
                    <button
                      type="button"
                      disabled={!stateInfo.met}
                      onClick={() => onClaimMission(m.id, m.xpReward)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                        stateInfo.met
                          ? 'bg-amber-500 hover:bg-amber-400 text-[#060913]'
                          : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                      }`}
                    >
                      {stateInfo.met
                        ? isEn
                          ? `Complete & Claim +${m.xpReward} XP`
                          : `Splniť a získať +${m.xpReward} XP`
                        : isEn
                        ? 'Complete objective first'
                        : 'Najprv splňte cieľ vyššie'}
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
