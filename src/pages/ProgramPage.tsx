import { useState } from 'react';
import { motion } from 'motion/react';
import { IMAGES, PROGRAMS_LIST } from '../data/observatoryData';
import { NavigateFn } from '../types/navigation';
import { SmartImage } from '../components/SmartImage';
import { OPTIC_EASE, Reveal } from '../components/MotionPrimitives';

interface ProgramPageProps {
  onNavigate: NavigateFn;
}

const CHECKLIST_ITEMS = [
  {
    id: 'clothes',
    title: 'Teplé oblečenie a pevná obuv',
    desc: 'V noci na dvore teplota rýchlo klesá aj v lete. Vezmite si vrstvu navyše, čiapku a uzavretú obuv.',
  },
  {
    id: 'sky',
    title: 'Závislosť od jasnej oblohy',
    desc: 'Pozorovanie prebieha iba pri jasnej alebo polojasnej oblohe. Cez mraky ďalekohľad nevidí.',
  },
  {
    id: 'weather',
    title: 'Pravidlá pri nepriaznivom počasí',
    desc: 'V deň termínu sledujeme predpoveď. Ak sa zamračí, termín bezplatne presunieme alebo zrušíme.',
  },
  {
    id: 'redlight',
    title: 'Ochrana nočného videnia',
    desc: 'Telefóny nechajte vo vrecku alebo prepnite na najnižší jas. Na dvore používame iba tlmené červené svetlo.',
  },
];

export function ProgramPage({ onNavigate }: ProgramPageProps) {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const scrollToTiers = () => {
    const el = document.getElementById('program-tiers');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <section className="relative w-full py-16 lg:py-24 overflow-hidden">
        <SmartImage
          src={IMAGES.programHero}
          alt="Ďalekohľad na lúke v Arnutovciach za súmraku"
          fallbackTitle="Program pozorovaní · Arnutovce"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/80 to-surface/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-surface/90 via-surface/50 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-margin">
          <div className="max-w-3xl flex flex-col gap-space-md">
            <div className="flex flex-wrap items-center gap-space-sm">
              <span className="font-label-sm text-label-sm text-primary uppercase">
                Program pozorovaní · Arnutovce
              </span>
              <span className="text-on-surface-variant" aria-hidden="true">
                ·
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                Spiš / Slovenský raj
              </span>
            </div>
            <h1 className="font-display-lg text-display-lg text-starlight-white">
              Zdvihnite zrak. My pripravíme ďalekohľad.
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              Tri spôsoby, ako zažiť oblohu nad Spišom. Od bezpečného denného pohľadu na Slnko cez
              večerné objavy v malých skupinách až po tichý súkromný večer len pre vás dvoch.
            </p>
            <div className="flex flex-wrap items-center gap-space-md pt-space-sm">
              <button
                type="button"
                onClick={scrollToTiers}
                className="bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container font-title-md text-title-md px-6 py-3 rounded-lg transition-colors shadow-md cursor-pointer"
              >
                Vybrať program
              </button>
              <button
                type="button"
                onClick={() => onNavigate('kontakt')}
                className="bg-surface-container/80 backdrop-blur-md text-on-surface hover:bg-surface-container-high font-title-md text-title-md px-6 py-3 rounded-lg transition-colors cursor-pointer"
              >
                Kontaktovať nás
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Program Tiers */}
      <section
        id="program-tiers"
        className="w-full max-w-7xl mx-auto px-margin py-space-xl flex flex-col gap-space-xl"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
          <div className="flex flex-col gap-space-xs">
            <span className="font-label-md text-label-md text-primary uppercase">
              Ponuka pozorovaní
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Tri tváre jednej oblohy
            </h2>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
            Večerné a VIP programy prebiehajú v piatok a v sobotu, denné pozorovanie Slnka iba v
            sobotu podľa aktuálnych podmienok na oblohe. Pozorujeme ďalekohľadom Bresser Spica
            130/650 EQ3.
          </p>
        </div>

        {PROGRAMS_LIST.map((prog, index) => {
          const isMiddle = index === 1;
          const isThird = index === 2;
          return (
            <Reveal key={prog.id} delay={index * 0.05}>
              <article
                className={`w-full rounded-xl overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12 relative ${
                  isMiddle
                    ? 'bg-surface-container-high'
                    : isThird
                    ? 'bg-surface-container-low'
                    : 'bg-surface-container'
                }`}
              >
              {isThird && (
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent pointer-events-none" />
              )}

              <div
                className={`lg:col-span-5 relative min-h-[280px] lg:min-h-[380px] ${
                  isMiddle ? 'order-1 lg:order-2' : ''
                }`}
              >
                <SmartImage
                  src={prog.image}
                  alt={prog.title}
                  fallbackTitle={prog.title}
                  className="w-full h-full object-cover"
                />
                <div
                  className={`absolute top-4 ${
                    isMiddle ? 'right-4' : 'left-4'
                  } px-3 py-1.5 rounded-lg backdrop-blur-md ${
                    isThird
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface/85 text-primary'
                  }`}
                >
                  <span className="font-label-sm text-label-sm uppercase">
                    {prog.badge}
                  </span>
                </div>
              </div>

              <div
                className={`lg:col-span-7 p-space-lg lg:p-10 flex flex-col justify-between gap-space-lg min-w-0 relative z-10 ${
                  isMiddle ? 'order-2 lg:order-1' : ''
                }`}
              >
                <div className="flex flex-col gap-space-md">
                  <span className="font-label-md text-label-md text-primary uppercase">
                    {prog.code}
                  </span>
                  <h3 className="font-headline-md text-headline-md text-on-surface">
                    {prog.title}
                  </h3>
                  <p className="font-body-lg text-body-lg text-on-surface-variant">
                    {prog.longDesc}
                  </p>
                </div>

                <div
                  className={`grid grid-cols-2 sm:grid-cols-3 gap-space-md p-space-md rounded-lg ${
                    isMiddle || isThird
                      ? 'bg-surface-container'
                      : 'bg-surface-container-low'
                  }`}
                >
                  {prog.specs.map((spec, sIdx) => (
                    <div
                      key={spec.label}
                      className={`flex flex-col gap-space-xs ${
                        sIdx === 2 ? 'col-span-2 sm:col-span-1' : ''
                      }`}
                    >
                      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                        {spec.label}
                      </span>
                      <span
                        className={`font-title-md text-title-md ${
                          spec.accent ? 'text-primary' : 'text-on-surface'
                        }`}
                      >
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-space-md">
                  <button
                    type="button"
                    onClick={() => onNavigate('kontakt', { program: prog.id })}
                    className="bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container font-title-md text-title-md px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
                  >
                    Napísať ohľadom programu
                  </button>
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase hidden sm:inline">
                    {prog.footnote}
                  </span>
                </div>
              </div>
              </article>
            </Reveal>
          );
        })}
      </section>

      {/* Practical Prep & Interactive Checklist */}
      <section className="w-full bg-surface-container-low py-space-xl">
        <div className="max-w-7xl mx-auto px-margin grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
          <div className="lg:col-span-5 flex flex-col gap-space-lg">
            <div className="flex flex-col gap-space-sm">
              <span className="font-label-md text-label-md text-primary uppercase">
                Praktická príprava
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Čo vás čaká na dvore
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Pozorovanie pod holým nebom má svoje vlastné pravidlá. Nejde o vyhrievanú kupolu,
                ale o autentický večer na vidieckom dvore v Arnutovciach.
              </p>
            </div>

            <div className="bg-surface-container p-space-lg rounded-xl shadow-md flex flex-col gap-space-md">
              <div className="flex items-center justify-between">
                <span className="font-label-sm text-label-sm text-primary uppercase">
                  Kvalita oblohy · Arnutovce
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                  Bortle 4
                </span>
              </div>
              <div className="flex items-center gap-space-lg">
                <svg
                  aria-hidden="true"
                  className="w-20 h-20 text-primary shrink-0"
                  viewBox="0 0 100 100"
                >
                  <circle
                    cx="50"
                    cy="50"
                    fill="none"
                    r="42"
                    stroke="currentColor"
                    strokeOpacity="0.15"
                    strokeWidth="8"
                  />
                  <motion.circle
                    cx="50"
                    cy="50"
                    fill="none"
                    r="42"
                    stroke="currentColor"
                    strokeDasharray="264"
                    strokeLinecap="round"
                    strokeWidth="8"
                    transform="rotate(-90 50 50)"
                    initial={{ strokeDashoffset: 264 }}
                    whileInView={{ strokeDashoffset: 72 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 1.0, ease: OPTIC_EASE }}
                  />
                  <text
                    fill="currentColor"
                    fontSize="18"
                    fontWeight="600"
                    textAnchor="middle"
                    x="50"
                    y="55"
                  >
                    73%
                  </text>
                </svg>
                <div className="flex flex-col gap-space-xs">
                  <span className="font-title-md text-title-md text-on-surface">
                    Vidiecka tmavá obloha
                  </span>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Mimo hlavného svetelného smogu miest, s dobrým výhľadom na južný a východný
                    horizont.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-surface-container p-space-lg lg:p-10 rounded-xl shadow-xl flex flex-col gap-space-lg">
            <div className="flex flex-wrap items-center justify-between gap-space-md">
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Kontrolný zoznam pred príchodom
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Kliknutím si overte, či ste pripravení na nočnú oblohu.
                </p>
              </div>
              <span className="font-label-md text-label-md text-primary tabular-nums">
                {checkedIds.length} / {CHECKLIST_ITEMS.length} splnené
              </span>
            </div>

            <div className="flex flex-col gap-space-md">
              {CHECKLIST_ITEMS.map((item) => {
                const isChecked = checkedIds.includes(item.id);
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    whileTap={{ scale: 0.99 }}
                    onClick={() => toggleItem(item.id)}
                    aria-pressed={isChecked}
                    className={`w-full text-left p-space-md rounded-lg transition-colors flex items-start gap-space-md cursor-pointer ${
                      isChecked
                        ? 'bg-primary/10 border border-primary/30'
                        : 'bg-surface-container-low hover:bg-surface-container-high border border-transparent'
                    }`}
                  >
                    <motion.span
                      key={isChecked ? 'checked' : 'unchecked'}
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                      className={`material-symbols-outlined mt-0.5 ${
                        isChecked ? 'text-primary' : 'text-on-surface-variant'
                      }`}
                    >
                      {isChecked ? 'check_box' : 'check_box_outline_blank'}
                    </motion.span>
                    <div className="flex flex-col gap-space-xs min-w-0">
                      <span className="font-title-md text-title-md text-on-surface">
                        {item.title}
                      </span>
                      <span className="font-body-md text-body-md text-on-surface-variant">
                        {item.desc}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <div className="pt-space-sm flex flex-wrap items-center justify-between gap-space-md">
              <button
                type="button"
                onClick={() => onNavigate('pravidla')}
                className="inline-flex items-center gap-1.5 font-title-md text-sm text-primary hover:underline cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">fact_check</span>
                <span>Prečítať pravidlá pre návštevníkov</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('kontakt')}
                className="bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container font-title-md text-title-md px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
              >
                Dohodnúť návštevu cez kontakt
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
