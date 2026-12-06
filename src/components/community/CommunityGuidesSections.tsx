import { useState } from 'react';
import {
  BEGINNER_GEAR_TIERS,
  BEGINNER_ROADMAP_STEPS,
  CITIZEN_SCIENCE_OPTIONS,
  COMMON_OBSERVING_MISTAKES,
  SAFETY_AND_ETHICS_RULES,
} from '../../data/communityData';
import { NavigateFn } from '../../types/navigation';

interface CommunityGuidesProps {
  onNavigate: NavigateFn;
}

/* 06 · Najznámejšie chyby pri pozorovaní oblohy */
export function ObservingMistakesSection({ onNavigate }: CommunityGuidesProps) {
  const [selectedId, setSelectedId] = useState<string>(COMMON_OBSERVING_MISTAKES[0].id);
  const activeMistake =
    COMMON_OBSERVING_MISTAKES.find((m) => m.id === selectedId) ??
    COMMON_OBSERVING_MISTAKES[0];

  return (
    <section
      id="chyby"
      aria-labelledby="heading-mistakes"
      className="scroll-mt-36 flex flex-col gap-space-lg"
    >
      <div className="flex flex-col gap-3 max-w-3xl">
        <span className="telemetry-label text-electric">
          06 · Praktická diagnostika · Najznámejšie chyby pri pozorovaní
        </span>
        <h2 id="heading-mistakes" className="font-headline-lg text-headline-lg text-on-surface astro-heading-shadow">
          Najznámejšie chyby pri pozorovaní oblohy
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant astro-prose">
          Takmer každý začiatočník si prejde rovnakými prekážkami. Vyberte si príznak, s ktorým sa
          stretávate pod oblohou, a zobrazte si rýchle riešenie.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        <div className="lg:col-span-5 flex flex-col gap-2.5">
          {COMMON_OBSERVING_MISTAKES.map((item, idx) => {
            const isSelected = item.id === activeMistake.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`text-left p-4 rounded-xl border transition-colors cursor-pointer flex flex-col gap-1 ${
                  isSelected
                    ? 'bg-surface-container-high border-primary/50'
                    : 'bg-surface-container border-outline-variant/20 hover:border-outline-variant/45'
                }`}
              >
                <span className="telemetry-label text-primary">
                  Chyba 0{idx + 1}
                </span>
                <span className="font-title-md text-title-md text-on-surface">
                  {item.mistakeTitle}
                </span>
                <span className="text-xs text-on-surface-variant">{item.symptom}</span>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 bg-surface-container rounded-xl p-6 sm:p-8 border border-outline-variant/25 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <span className="telemetry-label text-electric">
              Diagnostika problému a riešenie
            </span>
            <h3 className="font-headline-md text-headline-md text-on-surface astro-heading-shadow">
              {activeMistake.mistakeTitle}
            </h3>

            <div className="bg-surface-container-lowest rounded-lg p-4 border border-outline-variant/20">
              <span className="telemetry-label text-on-surface-variant block mb-1">
                Prečo sa to deje
              </span>
              <p className="font-body-md text-body-md text-on-surface-variant astro-prose">
                {activeMistake.whyItHappens}
              </p>
            </div>

            <div className="bg-primary/10 rounded-lg p-4 border border-primary/35">
              <span className="telemetry-label text-primary block mb-1">
                Ako to opraviť hneď dnes večer
              </span>
              <p className="font-body-md text-body-md text-on-surface astro-prose">
                {activeMistake.fixAction}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-outline-variant/15">
            <span className="text-xs text-on-surface-variant">
              Viac technických rád nájdete aj v sprievodcovi prípravou ďalekohľadu.
            </span>
            <button
              type="button"
              onClick={() =>
                onNavigate('pozorovanie-astrofotografia', { observingSection: 'sprievodca' })
              }
              className="px-4 py-2 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-electric border border-electric/30 telemetry-label cursor-pointer"
            >
              Sprievodca prípravou →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 07 · Ako sa stať amatérskym astronómom */
export function BecomeAstronomerSection({ onNavigate }: CommunityGuidesProps) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const current = BEGINNER_ROADMAP_STEPS[activeStepIdx];

  return (
    <section
      id="ako-zacat"
      aria-labelledby="heading-roadmap"
      className="scroll-mt-36 flex flex-col gap-space-lg"
    >
      <div className="flex flex-col gap-3 max-w-3xl">
        <span className="telemetry-label text-primary">
          07 · Sprievodca pre začiatočníkov · Postup bez stresu
        </span>
        <h2 id="heading-roadmap" className="font-headline-lg text-headline-lg text-on-surface astro-heading-shadow">
          Ako sa stať amatérskym astronómom
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant astro-prose">
          Nepotrebujete doktorát z astrofyziky ani kupolu na záhrade. Stačí zvedavosť, trpezlivosť a
          štyri logické kroky od voľného oka až po prvé vlastné pozorovania.
        </p>
      </div>

      {/* Interactive 4-Step Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {BEGINNER_ROADMAP_STEPS.map((st, idx) => (
          <button
            key={st.step}
            type="button"
            onClick={() => setActiveStepIdx(idx)}
            className={`text-left p-4 rounded-xl border transition-colors cursor-pointer flex flex-col gap-1 ${
              activeStepIdx === idx
                ? 'bg-primary/15 border-primary text-on-surface'
                : 'bg-surface-container border-outline-variant/20 hover:bg-surface-container-high text-on-surface-variant'
            }`}
          >
            <span className="telemetry-label text-primary">Krok {st.step}</span>
            <span className="font-title-md text-title-md text-on-surface">{st.title}</span>
          </button>
        ))}
      </div>

      <div className="bg-surface-container rounded-xl p-6 sm:p-8 border border-outline-variant/25 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-outline-variant/15">
          <span className="telemetry-label text-electric">
            Krok {current.step} zo 4
          </span>
          <span className="text-xs font-semibold text-primary telemetry-value">
            {current.budgetHint}
          </span>
        </div>

        <h3 className="font-headline-md text-headline-md text-on-surface astro-heading-shadow">
          {current.title}
        </h3>
        <p className="font-body-lg text-body-lg text-on-surface-variant astro-prose">
          {current.summary}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {current.checklist.map((line) => (
            <div
              key={line}
              className="bg-surface-container-lowest rounded-lg p-4 border border-outline-variant/20 flex items-start gap-2.5"
            >
              <span className="material-symbols-outlined text-primary text-lg shrink-0 mt-0.5">
                check_circle
              </span>
              <span className="text-sm text-on-surface-variant astro-prose">{line}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-outline-variant/15">
          <button
            type="button"
            onClick={() => onNavigate('o-nas')}
            className="text-xs text-electric hover:text-primary telemetry-label cursor-pointer"
          >
            Prečítajte si, ako sme začínali my v Arnutovciach →
          </button>
          <button
            type="button"
            onClick={() => onNavigate('program')}
            className="px-4 py-2 rounded-lg bg-primary text-on-primary hover:bg-primary-container telemetry-label cursor-pointer"
          >
            Pozrieť naše pozorovacie programy
          </button>
        </div>
      </div>
    </section>
  );
}

/* 08 · Astronomická výbava pre úplných začiatočníkov */
export function BeginnerGearSection({ onNavigate }: CommunityGuidesProps) {
  const [tierId, setTierId] = useState<'zero' | 'binoculars' | 'telescope'>('zero');
  const activeTier =
    BEGINNER_GEAR_TIERS.find((t) => t.id === tierId) ?? BEGINNER_GEAR_TIERS[0];

  return (
    <section
      id="vybava"
      aria-labelledby="heading-gear"
      className="scroll-mt-36 flex flex-col gap-space-lg"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
        <div className="flex flex-col gap-3 max-w-3xl">
          <span className="telemetry-label text-electric">
            08 · Rozumný výber · Astronomická výbava pre začiatočníkov
          </span>
          <h2 id="heading-gear" className="font-headline-lg text-headline-lg text-on-surface astro-heading-shadow">
            Astronomická výbava pre úplných začiatočníkov
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant astro-prose">
            Predtým než miniete peniaze na zložitú techniku, pozrite si tri overené úrovne výbavy
            – vrátane vecí, ktorým sa oplatí vyhnúť.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          {BEGINNER_GEAR_TIERS.map((tier) => (
            <button
              key={tier.id}
              type="button"
              onClick={() => setTierId(tier.id)}
              className={`px-3.5 py-2 rounded-lg telemetry-label transition-colors cursor-pointer ${
                tierId === tier.id
                  ? 'bg-primary text-on-primary font-bold'
                  : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {tier.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-surface-container rounded-xl p-6 sm:p-8 border border-outline-variant/25 flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-outline-variant/15">
          <h3 className="font-headline-md text-headline-md text-on-surface astro-heading-shadow">
            {activeTier.title}
          </h3>
          <span className="text-sm font-semibold text-electric telemetry-value">
            {activeTier.budgetLabel}
          </span>
        </div>

        <p className="font-body-md text-body-md text-on-surface-variant astro-prose">
          {activeTier.recommendation}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {activeTier.items.map((item) => (
            <div
              key={item.name}
              className="bg-surface-container-lowest rounded-lg p-4 border border-outline-variant/20 flex flex-col gap-1"
            >
              <strong className="font-title-md text-title-md text-primary">{item.name}</strong>
              <span className="text-sm text-on-surface-variant astro-prose">{item.purpose}</span>
            </div>
          ))}
        </div>

        <div className="bg-error-container/20 border border-error/35 rounded-xl p-4 flex items-start gap-3">
          <span className="material-symbols-outlined text-error mt-0.5">warning</span>
          <div className="flex flex-col gap-1">
            <strong className="telemetry-label text-error">Čomu sa radšej vyhnúť</strong>
            <p className="text-sm text-on-surface-variant astro-prose">
              {activeTier.avoidWarning}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-outline-variant/15">
          <span className="text-xs text-on-surface-variant">
            Celú našu skromnú výbavu (Bresser Spica 130/650 EQ3, okuláre, filter a kameru)
            nájdete v sekcii Technika.
          </span>
          <button
            type="button"
            onClick={() => onNavigate('technika')}
            className="px-4 py-2 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-electric border border-electric/30 telemetry-label cursor-pointer"
          >
            Pozrieť našu techniku →
          </button>
        </div>
      </div>
    </section>
  );
}

/* 09 · Etika a bezpečnosť pri pozorovaní oblohy */
export function SafetyAndEthicsSection({ onNavigate }: CommunityGuidesProps) {
  return (
    <section
      id="etika"
      aria-labelledby="heading-ethics"
      className="scroll-mt-36 flex flex-col gap-space-lg"
    >
      <div className="flex flex-col gap-3 max-w-3xl">
        <span className="telemetry-label text-error">
          09 · Bezpečnosť zraku a ohľaduplnosť · Záväzné zásady
        </span>
        <h2 id="heading-ethics" className="font-headline-lg text-headline-lg text-on-surface astro-heading-shadow">
          Etika a bezpečnosť pri pozorovaní oblohy
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant astro-prose">
          Pozorovanie oblohy spája ľudí s prírodou a tichom noci. Prvoradá je vždy ochrana zraku pri
          Slnku a ohľaduplnosť k ostatným pozorovateľom aj susedom v Arnutovciach.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
        {SAFETY_AND_ETHICS_RULES.map((rule) => {
          const isCritical = rule.priority === 'Kritická bezpečnosť';
          return (
            <article
              key={rule.id}
              className={`rounded-xl p-6 border flex flex-col gap-3 ${
                isCritical
                  ? 'bg-error-container/20 border-error/45'
                  : 'bg-surface-container border-outline-variant/25'
              }`}
            >
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-outline-variant/15">
                <span
                  className={`telemetry-label ${
                    isCritical ? 'text-error' : 'text-electric'
                  }`}
                >
                  {rule.priority}
                </span>
                <span
                  className={`material-symbols-outlined text-lg ${
                    isCritical ? 'text-error' : 'text-primary'
                  }`}
                >
                  {isCritical ? 'gpp_maybe' : 'nights_stay'}
                </span>
              </div>

              <h3 className="font-headline-sm text-headline-sm text-on-surface astro-heading-shadow">
                {rule.title}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant astro-prose">
                {rule.description}
              </p>
            </article>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 bg-surface-container-low rounded-xl p-5 border border-outline-variant/20">
        <span className="text-sm text-on-surface-variant astro-prose">
          Bezpečné pozorovanie Slnka cez certifikovaný filter si môžete vyskúšať v sobotnom dennom
          programe.
        </span>
        <button
          type="button"
          onClick={() => onNavigate('program')}
          className="px-4 py-2 rounded-lg bg-primary text-on-primary hover:bg-primary-container telemetry-label cursor-pointer"
        >
          Program pozorovania Slnka
        </button>
      </div>
    </section>
  );
}

/* 10 · Ako môže verejnosť pomáhať vedeckému výskumu */
export function CitizenScienceSection({ onNavigate }: CommunityGuidesProps) {
  return (
    <section
      id="obcianska-veda"
      aria-labelledby="heading-citizen"
      className="scroll-mt-36 flex flex-col gap-space-lg"
    >
      <div className="flex flex-col gap-3 max-w-3xl">
        <span className="telemetry-label text-electric">
          10 · Občianska veda · Realistické možnosti zapojenia verejnosti
        </span>
        <h2 id="heading-citizen" className="font-headline-lg text-headline-lg text-on-surface astro-heading-shadow">
          Ako môže verejnosť pomáhať vedeckému výskumu
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant astro-prose">
          Aj bez profesionálnej hvezdárne môžu ľudia prispieť k ochrane nočnej oblohy alebo sa
          zapojiť do globálnych projektov občianskej vedy. Observatórium Orion v Arnutovciach je
          amatérsky projekt – vedecké dáta samo nezhromažďuje ani nevyhodnocuje.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
        {CITIZEN_SCIENCE_OPTIONS.map((item) => (
          <article
            key={item.id}
            className="bg-surface-container rounded-xl p-6 border border-outline-variant/25 flex flex-col justify-between gap-4"
          >
            <div className="flex flex-col gap-3">
              <span className="telemetry-label text-primary">{item.typeLabel}</span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface astro-heading-shadow">
                {item.title}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant astro-prose">
                {item.description}
              </p>
              <div className="bg-surface-container-lowest rounded-lg p-3.5 border border-outline-variant/20 text-xs text-on-surface-variant astro-prose">
                <strong className="text-electric block mb-1">Ako začať bezpečne:</strong>
                {item.howToStart}
              </div>
            </div>

            <p className="text-xs text-on-surface-variant/85 border-t border-outline-variant/15 pt-3 astro-prose">
              <strong className="text-on-surface">Poznámka k rozsahu:</strong> {item.honestyNote}
            </p>
          </article>
        ))}
      </div>

      <div className="bg-surface-container-low rounded-xl p-6 border border-electric/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex flex-col gap-1.5 max-w-2xl">
          <span className="telemetry-label text-electric">
            Ochrana tmy a dokument Posledná hviezda
          </span>
          <p className="font-body-md text-body-md text-on-surface-variant astro-prose">
            Zaujíma vás, ako v Arnutovciach vnímame svetelné znečistenie a prečo natáčame krátky
            amatérsky dokument?
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('o-nas')}
          className="px-5 py-2.5 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-electric border border-electric/35 font-title-md text-title-md cursor-pointer shrink-0"
        >
          O projekte a filme Posledná hviezda
        </button>
      </div>
    </section>
  );
}
