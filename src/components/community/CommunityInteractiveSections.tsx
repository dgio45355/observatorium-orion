import { useEffect, useMemo, useState } from 'react';
import {
  COMMUNITY_CHALLENGES,
  COSMIC_RECORDS,
  MYTHS_VS_FACTS,
  OBJECT_OF_MONTH_SAMPLES,
  WEEKLY_QUIZ_SAMPLES,
} from '../../data/communityData';
import { NavigateFn } from '../../types/navigation';
import { SmartImage } from '../SmartImage';
import { isStorageAllowed } from '../../utils/cookieConsent';

const STORAGE_CHALLENGES_KEY = 'orion_arnutovce_challenges_v1';

interface CommunitySectionBaseProps {
  onNavigate: NavigateFn;
}

/* 01 · Astronomické výzvy pre návštevníkov webu */
export function CommunityChallengesSection({ onNavigate }: CommunitySectionBaseProps) {
  const [levelFilter, setLevelFilter] = useState<'all' | 'Voľným okom' | 'Triéder / malý ďalekohľad' | 'Arnutovce'>('all');
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    if (!isStorageAllowed()) return [];
    try {
      const raw = window.localStorage.getItem(STORAGE_CHALLENGES_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (!isStorageAllowed()) return;
    try {
      window.localStorage.setItem(STORAGE_CHALLENGES_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedIds]);

  const toggleChallenge = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const visibleChallenges = useMemo(
    () =>
      levelFilter === 'all'
        ? COMMUNITY_CHALLENGES
        : COMMUNITY_CHALLENGES.filter((c) => c.level === levelFilter),
    [levelFilter]
  );

  const progressPct = Math.round(
    (completedIds.length / COMMUNITY_CHALLENGES.length) * 100
  );

  return (
    <section
      id="vyzvy"
      aria-labelledby="heading-challenges"
      className="scroll-mt-36 flex flex-col gap-space-lg"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
        <div className="flex flex-col gap-3 max-w-3xl">
          <span className="telemetry-label text-primary">
            01 · Astronomické výzvy · Lokálne ukladanie v prehliadači
          </span>
          <h2 id="heading-challenges" className="font-headline-lg text-headline-lg text-on-surface astro-heading-shadow">
            Astronomické výzvy pre návštevníkov webu
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant astro-prose">
            Jednoduché nočné úlohy pre úplných začiatočníkov aj rodiny s deťmi. Vyskúšajte si
            orientáciu na oblohe bez drahého vybavenia a označte si splnené kroky (uložia sa len vo
            vašom prehliadači, bez účtu a databázy).
          </p>
        </div>

        <div className="bg-surface-container-low rounded-xl px-5 py-3.5 border border-outline-variant/25 flex items-center gap-4 shrink-0">
          <div>
            <span className="telemetry-label text-on-surface-variant block">
              Osobný progres (lokálne)
            </span>
            <span className="text-xl font-semibold text-primary telemetry-value">
              {completedIds.length} / {COMMUNITY_CHALLENGES.length} ({progressPct} %)
            </span>
          </div>
          {completedIds.length > 0 && (
            <button
              type="button"
              onClick={() => setCompletedIds([])}
              className="text-xs text-on-surface-variant hover:text-error underline cursor-pointer"
            >
              Resetovať
            </button>
          )}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2">
        {(['all', 'Voľným okom', 'Triéder / malý ďalekohľad', 'Arnutovce'] as const).map(
          (lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevelFilter(lvl)}
              className={`px-3.5 py-2 rounded-lg telemetry-label transition-colors cursor-pointer ${
                levelFilter === lvl
                  ? 'bg-primary text-on-primary font-bold'
                  : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {lvl === 'all' ? 'Všetky výzvy' : lvl}
            </button>
          )
        )}
      </div>

      {/* Challenges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
        {visibleChallenges.map((item) => {
          const isDone = completedIds.includes(item.id);
          return (
            <article
              key={item.id}
              className={`rounded-xl p-6 border transition-colors flex flex-col justify-between gap-4 ${
                isDone
                  ? 'bg-primary/10 border-primary/45'
                  : 'bg-surface-container border-outline-variant/20'
              }`}
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-outline-variant/15 telemetry-label">
                  <span className="text-electric">{item.level}</span>
                  <span className="telemetry-value text-on-surface-variant">
                    cca {item.estimatedMinutes}
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface astro-heading-shadow">
                  {item.title}
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant astro-prose">
                  {item.goal}
                </p>
                <p className="text-xs text-on-surface-variant/90 bg-surface-container-lowest/75 rounded-lg p-3 border border-outline-variant/15 astro-prose">
                  <strong className="text-primary">Tip:</strong> {item.tip}
                </p>
              </div>

              <button
                type="button"
                aria-pressed={isDone}
                onClick={() => toggleChallenge(item.id)}
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-title-md text-title-md transition-colors cursor-pointer ${
                  isDone
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-high hover:bg-surface-container-highest text-on-surface border border-outline-variant/25'
                }`}
              >
                <span className="material-symbols-outlined text-lg">
                  {isDone ? 'check_circle' : 'radio_button_unchecked'}
                </span>
                <span>{isDone ? 'Výzva splnená' : 'Označiť ako splnené'}</span>
              </button>
            </article>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 bg-surface-container-low rounded-xl p-5 border border-outline-variant/20">
        <span className="text-sm text-on-surface-variant astro-prose">
          Chystáte sa splniť výzvy priamo na lúke? Skontrolujte si najprv viditeľnosť a kalendár
          úkazov.
        </span>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('aktualne-na-oblohe', { skySection: 'astronomicky-kalendar' })}
            className="px-4 py-2 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-electric border border-electric/30 telemetry-label cursor-pointer"
          >
            Kalendár úkazov
          </button>
          <button
            type="button"
            onClick={() =>
              onNavigate('pozorovanie-astrofotografia', { observingSection: 'planovac' })
            }
            className="px-4 py-2 rounded-lg bg-primary text-on-primary hover:bg-primary-container telemetry-label cursor-pointer"
          >
            Otvoriť Plánovač
          </button>
        </div>
      </div>
    </section>
  );
}

/* 02 · Objekt mesiaca – použiteľný editoriálny vzor */
export function ObjectOfMonthSection({ onNavigate }: CommunitySectionBaseProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = OBJECT_OF_MONTH_SAMPLES[selectedIdx];

  return (
    <section
      id="objekt-mesiaca"
      aria-labelledby="heading-oom"
      className="scroll-mt-36 flex flex-col gap-space-lg"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
        <div className="flex flex-col gap-3 max-w-3xl">
          <span className="telemetry-label text-electric">
            02 · Objekt mesiaca · Ukážkový obsahový vzor (návrh redakčnej šablóny)
          </span>
          <h2 id="heading-oom" className="font-headline-lg text-headline-lg text-on-surface astro-heading-shadow">
            Objekt mesiaca – predstavenie vybraného cieľa
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant astro-prose">
            Šablóna na pravidelné predstavenie jedného objektu, ktorý stojí za pozornosť. Nižšie
            sú dva ukážkové príklady – v statickom prototype sa rubrika neaktualizuje automaticky.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          {OBJECT_OF_MONTH_SAMPLES.map((sample, idx) => (
            <button
              key={sample.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`px-3.5 py-2 rounded-lg telemetry-label transition-colors cursor-pointer ${
                selectedIdx === idx
                  ? 'bg-electric/20 text-electric border border-electric/45'
                  : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Ukážka {idx + 1}: {sample.designation}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-surface-container rounded-xl overflow-hidden border border-outline-variant/25 grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 relative min-h-[280px] bg-surface-container-lowest">
          <SmartImage
            src={current.image}
            alt={current.name}
            fallbackTitle={current.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/90 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-1">
            <span className="telemetry-label text-primary">{current.editionLabel}</span>
            <span className="font-headline-sm text-headline-sm text-starlight-white">
              {current.designation} · {current.constellation}
            </span>
          </div>
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-outline-variant/15">
              <span className="telemetry-label text-electric">{current.type}</span>
              <span className="telemetry-label text-on-surface-variant">
                Statická ukážka šablóny
              </span>
            </div>

            <h3 className="font-headline-md text-headline-md text-on-surface astro-heading-shadow">
              {current.name}
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant astro-prose">
              {current.summary}
            </p>

            <div className="bg-surface-container-low rounded-lg p-4 border border-primary/25">
              <span className="telemetry-label text-primary block mb-1">
                Ako objekt vyzerá v našom Bresser Spica 130/650 EQ3
              </span>
              <p className="font-body-md text-body-md text-on-surface astro-prose">
                {current.inBresser130}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {current.specs.map((sp) => (
                <div
                  key={sp.label}
                  className="bg-surface-container-lowest rounded-lg p-3.5 border border-outline-variant/20"
                >
                  <span className="telemetry-label text-on-surface-variant block">
                    {sp.label}
                  </span>
                  <span className="text-sm font-semibold text-on-surface telemetry-value block mt-1">
                    {sp.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-outline-variant/15">
            <button
              type="button"
              onClick={() =>
                onNavigate('encyklopedia', { encyclopediaArticleId: current.linkedArticleId })
              }
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container font-title-md text-title-md cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">menu_book</span>
              <span>Otvoriť detail v Encyklopédii</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('kontakt')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-electric border border-electric/30 font-title-md text-title-md cursor-pointer"
            >
              <span>Kontaktovať pozorovateľňu</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 03 · Astronomická otázka týždňa (interaktívny prototyp kvízu) */
export function WeeklyQuestionSection({ onNavigate }: CommunitySectionBaseProps) {
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  const currentQ = WEEKLY_QUIZ_SAMPLES[questionIdx];
  const isCorrect = checked && selectedOption === currentQ.correctOptionId;

  const switchQuestion = (idx: number) => {
    setQuestionIdx(idx);
    setSelectedOption(null);
    setChecked(false);
  };

  return (
    <section
      id="otazka-tyzdna"
      aria-labelledby="heading-quiz"
      className="scroll-mt-36 flex flex-col gap-space-lg"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
        <div className="flex flex-col gap-3 max-w-3xl">
          <span className="telemetry-label text-primary">
            03 · Astronomická otázka týždňa · Interaktívny prototyp
          </span>
          <h2 id="heading-quiz" className="font-headline-lg text-headline-lg text-on-surface astro-heading-shadow">
            Astronomická otázka týždňa
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant astro-prose">
            Krátke hravé overenie praktických vedomostí. Ide o návrh formátu s tromi ukážkovými
            otázkami – odpovede sa neodosielajú na server ani neukladajú do používateľských účtov.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          {WEEKLY_QUIZ_SAMPLES.map((q, idx) => (
            <button
              key={q.id}
              type="button"
              onClick={() => switchQuestion(idx)}
              className={`px-3 py-2 rounded-lg telemetry-label transition-colors cursor-pointer ${
                questionIdx === idx
                  ? 'bg-primary text-on-primary font-bold'
                  : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Ukážka {idx + 1}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-surface-container rounded-xl p-6 sm:p-8 border border-outline-variant/25 flex flex-col gap-5">
        <span className="telemetry-label text-electric">{currentQ.editionLabel}</span>
        <h3 className="font-headline-md text-headline-md text-on-surface astro-heading-shadow">
          {currentQ.question}
        </h3>

        <div className="grid grid-cols-1 gap-3">
          {currentQ.options.map((opt) => {
            const isPicked = selectedOption === opt.id;
            const isRightOption = opt.id === currentQ.correctOptionId;
            let cardStyle =
              'bg-surface-container-lowest border-outline-variant/25 hover:border-electric/45 text-on-surface';

            if (checked) {
              if (isRightOption) {
                cardStyle = 'bg-primary/15 border-primary text-on-surface';
              } else if (isPicked) {
                cardStyle = 'bg-error-container/30 border-error/50 text-on-surface';
              }
            } else if (isPicked) {
              cardStyle = 'bg-electric/15 border-electric text-on-surface';
            }

            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={isPicked}
                onClick={() => {
                  setSelectedOption(opt.id);
                  setChecked(false);
                }}
                className={`w-full text-left p-4 rounded-xl border transition-colors flex items-center gap-3 cursor-pointer ${cardStyle}`}
              >
                <span className="telemetry-value text-sm font-semibold text-primary uppercase w-6 shrink-0">
                  {opt.id})
                </span>
                <span className="font-body-md text-body-md">{opt.text}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              disabled={!selectedOption}
              onClick={() => setChecked(true)}
              className="px-5 py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container font-title-md text-title-md transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
            >
              Overiť odpoveď (ukážka)
            </button>
            <button
              type="button"
              onClick={() => onNavigate('encyklopedia')}
              className="px-4 py-2.5 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-electric border border-electric/30 font-title-md text-title-md cursor-pointer"
            >
              Hľadať v Encyklopédii
            </button>
          </div>
          <span className="text-xs text-on-surface-variant">
            Návrh kvízu · bez ukladania výsledkov
          </span>
        </div>

        {checked && (
          <div
            role="status"
            className={`rounded-xl p-5 border flex flex-col gap-2 ${
              isCorrect
                ? 'bg-primary/10 border-primary/40'
                : 'bg-surface-container-low border-electric/40'
            }`}
          >
            <strong className="font-title-md text-title-md text-on-surface">
              {isCorrect ? 'Výborne, správna odpoveď!' : 'Skoro – pozrime sa na vysvetlenie:'}
            </strong>
            <p className="font-body-md text-body-md text-on-surface-variant astro-prose">
              {currentQ.explanation}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

/* 04 · Vesmírne rekordy a extrémy */
export function CosmicRecordsSection({ onNavigate }: CommunitySectionBaseProps) {
  const [catFilter, setCatFilter] = useState<'all' | 'Slnečná sústava' | 'Hviezdy' | 'Hlboký vesmír'>('all');

  const items = useMemo(
    () =>
      catFilter === 'all'
        ? COSMIC_RECORDS
        : COSMIC_RECORDS.filter((r) => r.category === catFilter),
    [catFilter]
  );

  return (
    <section
      id="rekordy"
      aria-labelledby="heading-records"
      className="scroll-mt-36 flex flex-col gap-space-lg"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
        <div className="flex flex-col gap-3 max-w-3xl">
          <span className="telemetry-label text-electric">
            04 · Vesmírne rekordy a extrémy · Overené fakty
          </span>
          <h2 id="heading-records" className="font-headline-lg text-headline-lg text-on-surface astro-heading-shadow">
            Vesmírne rekordy a extrémy
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant astro-prose">
            Zaujímavé porovnania a extrémne javy vo vesmíre podané zrozumiteľnou formou, prepojené
            s našou astronomickou encyklopédiou.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          {(['all', 'Slnečná sústava', 'Hviezdy', 'Hlboký vesmír'] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCatFilter(c)}
              className={`px-3.5 py-2 rounded-lg telemetry-label transition-colors cursor-pointer ${
                catFilter === c
                  ? 'bg-electric/20 text-electric border border-electric/45'
                  : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {c === 'all' ? 'Všetky kategórie' : c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
        {items.map((rec) => (
          <article
            key={rec.id}
            className="bg-surface-container rounded-xl p-6 border border-outline-variant/20 flex flex-col justify-between gap-4"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-outline-variant/15">
                <span className="telemetry-label text-electric">{rec.category}</span>
                <span className="text-lg font-semibold text-primary telemetry-value">
                  {rec.metricValue}
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface astro-heading-shadow">
                {rec.title}
              </h3>
              <span className="telemetry-label text-primary">{rec.objectName}</span>
              <p className="font-body-md text-body-md text-on-surface-variant astro-prose">
                {rec.detail}
              </p>
            </div>

            {rec.linkedArticleId && (
              <div className="pt-2 border-t border-outline-variant/15">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('encyklopedia', {
                      encyclopediaArticleId: rec.linkedArticleId,
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-xs text-electric hover:text-primary telemetry-label cursor-pointer"
                >
                  <span>Čítať vedecký profil v Encyklopédii</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

/* 05 · Astronomické mýty a fakty */
export function MythsVsFactsSection({ onNavigate }: CommunitySectionBaseProps) {
  const [revealedIds, setRevealedIds] = useState<string[]>([MYTHS_VS_FACTS[0].id]);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="myty-fakty"
      aria-labelledby="heading-myths"
      className="scroll-mt-36 flex flex-col gap-space-lg"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
        <div className="flex flex-col gap-3 max-w-3xl">
          <span className="telemetry-label text-primary">
            05 · Astronomické mýty a fakty · Interaktívne karty
          </span>
          <h2 id="heading-myths" className="font-headline-lg text-headline-lg text-on-surface astro-heading-shadow">
            Astronomické mýty a fakty
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant astro-prose">
            Najčastejšie predstavy o vesmíre a ďalekohľadoch uvedené na pravú mieru. Kliknutím na
            kartu odhalíte vedecké vysvetlenie.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setRevealedIds(
              revealedIds.length === MYTHS_VS_FACTS.length
                ? []
                : MYTHS_VS_FACTS.map((m) => m.id)
            )
          }
          className="px-4 py-2 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-electric border border-electric/30 telemetry-label cursor-pointer shrink-0"
        >
          {revealedIds.length === MYTHS_VS_FACTS.length
            ? 'Skryť všetky vysvetlenia'
            : 'Odhaliť všetky fakty'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
        {MYTHS_VS_FACTS.map((item) => {
          const isOpen = revealedIds.includes(item.id);
          return (
            <article
              key={item.id}
              className="bg-surface-container rounded-xl p-6 border border-outline-variant/25 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-outline-variant/15">
                  <span className="telemetry-label text-error">Mýtus · {item.topic}</span>
                  <span className="material-symbols-outlined text-on-surface-variant text-lg">
                    psychology_alt
                  </span>
                </div>
                <p className="font-title-lg text-title-lg text-on-surface leading-snug">
                  {item.myth}
                </p>

                {isOpen && (
                  <div className="bg-surface-container-lowest rounded-xl p-4 border border-primary/35 flex flex-col gap-2 mt-1">
                    <span className="telemetry-label text-primary">Skutočný fakt</span>
                    <p className="font-body-md text-body-md text-on-surface astro-prose">
                      {item.fact}
                    </p>
                    <p className="text-xs text-on-surface-variant border-t border-outline-variant/15 pt-2 astro-prose">
                      {item.beginnerTakeaway}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-outline-variant/15">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleReveal(item.id)}
                  className="px-4 py-2 rounded-lg bg-primary text-on-primary hover:bg-primary-container telemetry-label cursor-pointer"
                >
                  {isOpen ? 'Skryť vysvetlenie' : 'Odhaliť vedecký fakt'}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('technika')}
                  className="text-xs text-electric hover:text-primary telemetry-label cursor-pointer"
                >
                  Ako funguje naša optika →
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
