import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { IMAGES } from '../data/observatoryData';
import { NavigateFn } from '../types/navigation';
import { SmartImage } from '../components/SmartImage';
import { OPTIC_EASE, Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { OrionParallaxHero } from '../components/OrionParallaxHero';
import { OrionParallaxSection } from '../components/OrionParallaxSection';

interface TechnikaPageProps {
  onNavigate: NavigateFn;
}

const EYEPIECES = [
  {
    focal: 20,
    label: '20 mm okulár',
    target: 'Plejády, hmlovina M42 a široké hviezdne polia',
    fov: '1,6° široké pole',
  },
  {
    focal: 10,
    label: '10 mm okulár',
    target: 'Detailný pohľad na Mesiac a jasné hviezdokopy',
    fov: '0,8° vyvážený detail',
  },
  {
    focal: 4,
    label: '4 mm okulár',
    target: 'Prstence Saturnu, oblačné pásy Jupitera a krátery',
    fov: '0,3° planetárne priblíženie',
  },
];

export function TechnikaPage({ onNavigate }: TechnikaPageProps) {
  const [selectedFocal, setSelectedFocal] = useState<number>(20);
  const [useBarlow, setUseBarlow] = useState<boolean>(false);

  const telescopeFocal = 650;
  const activeEyepiece =
    EYEPIECES.find((ep) => ep.focal === selectedFocal) || EYEPIECES[0];
  const rawMag = (telescopeFocal / activeEyepiece.focal) * (useBarlow ? 3 : 1);
  const formattedMag = rawMag.toFixed(1).replace('.0', '').replace('.', ',') + '×';

  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <OrionParallaxHero
        align="left"
        bgImage={IMAGES.techHero}
        bgAlt="Skutočný astronomický teleskop pod hviezdnou oblohou na observatóriu La Silla (ESO)"
        photoCaption="Observatórium La Silla · ESO"
        subtitle="Technika a optika · Arnutovce"
        title="Jeden ďalekohľad, nekonečno otázok."
        description="Nemáme otočnú kupolu ani miliónové granty. Celú našu výbavu tvorí poctivý amatérsky reflektor na dvore pod spišskou oblohou. Pozrite sa, čím sa pozeráme do vesmíru."
        heightClass="min-h-[430px] sm:min-h-[490px]"
        rightSlot={
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, delay: 0.12, ease: OPTIC_EASE }}
          >
            <div className="bg-[#0b132b]/92 backdrop-blur-xl rounded-xl p-6 shadow-xl border border-white/15 flex items-center justify-between gap-space-md">
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-[#cbd5e1] uppercase">
                  Hlavný prístroj
                </span>
                <span className="font-title-lg text-title-lg text-[#f8fafc]">
                  Bresser Spica 130/650
                </span>
                <span className="font-body-md text-body-md text-[#f5cd58]">
                  f/5 · EQ3 paralaktika
                </span>
              </div>
              <span className="material-symbols-outlined text-[#f5cd58] text-4xl" aria-hidden="true">
                center_focus_strong
              </span>
            </div>
          </motion.div>
        }
      />

      {/* Main Reflector */}
      <Reveal className="max-w-7xl mx-auto px-margin py-space-xl w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
          <div className="lg:col-span-5 flex flex-col">
            <div className="rounded-xl overflow-hidden shadow-xl bg-surface-container-low">
              <SmartImage
                src={IMAGES.techStudio}
                alt="Bresser Spica 130/650 EQ3 reflektor na rovníkovej montáži"
                fallbackTitle="Bresser Spica 130/650 EQ3"
                className="w-full h-96 object-cover"
              />
            </div>
            <div className="-mt-8 ml-4 mr-4 bg-primary text-on-primary rounded-lg px-5 py-3 shadow-xl self-start flex items-center gap-space-sm relative z-10">
              <span aria-hidden="true" className="material-symbols-outlined">verified</span>
              <span className="font-title-md text-title-md">
                Jediný ďalekohľad v observatóriu
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 bg-surface-container-low rounded-xl p-8 lg:p-10 shadow-xl flex flex-col gap-space-lg">
            <div className="flex flex-col gap-space-sm">
              <span className="font-label-sm text-label-sm text-primary uppercase">
                Hlavný reflektor
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Bresser Spica 130/650 EQ3
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Klasický Newtonov zrkadlový ďalekohľad s parabolickým zrkadlom. Vďaka krátkemu
                ohnisku a vysokej svetelnosti f/5 je ideálny na široké zorné polia, otvorené
                hviezdokopy aj jasné hmloviny, no s vhodným okulárom spoľahlivo ukáže aj prstence
                Saturnu či krátery Mesiaca.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
              <div className="bg-surface-container rounded-lg p-5 flex flex-col gap-space-xs">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                  Priemer objektívu
                </span>
                <span className="font-headline-md text-headline-md text-primary tabular-nums">
                  130 mm
                </span>
                <span className="font-body-md text-body-md text-on-surface-variant">
                  Parabolické zrkadlo zachytí 345× viac svetla ako ľudské oko.
                </span>
              </div>

              <div className="bg-surface-container rounded-lg p-5 flex flex-col gap-space-xs">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                  Ohnisková vzdialenosť
                </span>
                <span className="font-headline-md text-headline-md text-primary tabular-nums">
                  650 mm
                </span>
                <span className="font-body-md text-body-md text-on-surface-variant">
                  Kompaktný tubus s rýchlou odozvou a širokým záberom.
                </span>
              </div>

              <div className="bg-surface-container rounded-lg p-5 flex flex-col gap-space-xs">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                  Svetelnosť
                </span>
                <span className="font-headline-md text-headline-md text-primary tabular-nums">
                  f/5
                </span>
                <span className="font-body-md text-body-md text-on-surface-variant">
                  Vysoká svetelnosť vhodná pre objekty hlbokého vesmíru.
                </span>
              </div>

              <div className="bg-surface-container rounded-lg p-5 flex flex-col gap-space-xs">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                  Montáž
                </span>
                <span className="font-headline-md text-headline-md text-primary">
                  EQ3 paralaktická
                </span>
                <span className="font-body-md text-body-md text-on-surface-variant">
                  Jemné pohyby umožňujú plynulé sledovanie rotácie oblohy.
                </span>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Optical Calculator */}
      <Reveal className="max-w-7xl mx-auto px-margin pb-space-xl w-full">
        <div className="bg-surface-container rounded-xl p-8 lg:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
          <div className="lg:col-span-7 flex flex-col gap-space-md">
            <span className="font-label-sm text-label-sm text-primary uppercase">
              Optická kalkulačka
            </span>
            <h3 className="font-headline-md text-headline-md text-on-surface">
              Ako meníme zväčšenie?
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Samotný ďalekohľad má pevné ohnisko 650 mm. Zväčšenie určuje okulár, ktorý vložíme do
              výťahu, prípadne naša 3× Barlow šošovka, ktorá strojnásobí výsledné zväčšenie. Vyberte
              si ohnisko okulára a pozrite si výsledok:
            </p>

            <div className="flex flex-wrap items-center gap-space-sm pt-2">
              {EYEPIECES.map((ep) => {
                const isActive = ep.focal === selectedFocal;
                return (
                  <button
                    key={ep.focal}
                    type="button"
                    onClick={() => setSelectedFocal(ep.focal)}
                    className={`font-title-md text-title-md px-4 py-2 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-high text-on-surface hover:bg-surface-bright'
                    }`}
                  >
                    {ep.label}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setUseBarlow((prev) => !prev)}
                aria-pressed={useBarlow}
                className={`font-label-md text-label-md px-4 py-2.5 rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  useBarlow
                    ? 'bg-primary/15 border-primary text-primary'
                    : 'bg-surface-container-low border-outline-variant/40 text-on-surface-variant hover:text-on-surface'
                }`}
              >
                + 3× Barlow šošovka
              </button>
            </div>

            <div className="bg-surface-container-lowest rounded-lg p-5 mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-space-md">
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                  Výsledné zväčšenie ({activeEyepiece.fov})
                </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={formattedMag}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16, ease: OPTIC_EASE }}
                    className="font-headline-lg text-headline-lg text-primary tabular-nums inline-block"
                  >
                    {formattedMag}
                  </motion.span>
                </AnimatePresence>
              </div>
              <div className="flex flex-col sm:text-right">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                  Najlepšie pre
                </span>
                <span className="font-body-md text-body-md text-on-surface">
                  {useBarlow
                    ? rawMag > 260
                      ? '487,5× (nad užitočným limitom 260×) — obraz so 4 mm okulárom stráca ostrosť. 3× Barlow sa odporúča použiť skôr s 20 mm (97,5×) alebo 10 mm (195×).'
                      : selectedFocal === 10
                      ? '195×: Vysoké planetárne zväčšenie — prstence Saturnu a oblačné pásy Jupitera v pokojnom seeingu.'
                      : '97,5×: Ideálne stredné zväčšenie — detailný reliéf mesačných kráterov a rozlíšenie jasných hviezdokôp.'
                    : activeEyepiece.target}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center justify-center bg-surface-container-low rounded-xl p-6">
            <svg
              key={`${selectedFocal}-${useBarlow}`}
              className="w-full max-w-sm text-primary"
              fill="none"
              viewBox="0 0 320 160"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Schéma dráhy svetla v Newtonovom reflektore"
            >
              <rect
                height="100"
                rx="4"
                stroke="currentColor"
                strokeOpacity="0.3"
                strokeWidth="2"
                width="240"
                x="20"
                y="30"
              />
              <path
                d="M250 35 Q260 80 250 125"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="4"
              />
              <motion.line
                stroke="currentColor"
                strokeDasharray="4 4"
                strokeOpacity="0.6"
                strokeWidth="1.5"
                x1="20"
                x2="253"
                y1="45"
                y2="45"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, ease: OPTIC_EASE }}
              />
              <motion.line
                stroke="currentColor"
                strokeDasharray="4 4"
                strokeOpacity="0.6"
                strokeWidth="1.5"
                x1="20"
                x2="253"
                y1="115"
                y2="115"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, ease: OPTIC_EASE }}
              />
              <motion.line
                stroke="currentColor"
                strokeWidth="1.5"
                x1="253"
                x2="100"
                y1="45"
                y2="80"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.35, delay: 0.35, ease: OPTIC_EASE }}
              />
              <motion.line
                stroke="currentColor"
                strokeWidth="1.5"
                x1="253"
                x2="100"
                y1="115"
                y2="80"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.35, delay: 0.35, ease: OPTIC_EASE }}
              />
              <line
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="3"
                x1="92"
                x2="108"
                y1="70"
                y2="90"
              />
              <motion.line
                stroke="currentColor"
                strokeWidth="2"
                x1="100"
                x2="100"
                y1="80"
                y2="15"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.25, delay: 0.62, ease: OPTIC_EASE }}
              />
              <motion.circle
                cx="100"
                cy="12"
                fill="currentColor"
                r="5"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2, delay: 0.8 }}
              />
            </svg>
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase mt-3 text-center">
              Schéma dráhy svetla v Newtonovom reflektore
            </span>
          </div>
        </div>
      </Reveal>

      {/* Accessories & Filters */}
      <OrionParallaxSection
        bgImage={IMAGES.telescopeAlmaEso}
        bgAlt="Astronomické teleskopy pod nočnou oblohou južného kríža (ESO)"
        photoCaption="Teleskopy pod nočnou oblohou · ESO"
        speed={0.2}
        className="py-space-xl mb-space-xl border-y border-outline-variant/20"
      >
        <div className="max-w-7xl mx-auto px-margin w-full flex flex-col gap-space-lg">
          <div className="flex flex-col gap-space-xs">
            <span className="font-label-sm text-label-sm text-[#f5cd58] uppercase">
              Príslušenstvo a filtre
            </span>
            <h2 className="font-headline-lg text-headline-lg text-[#f8fafc] astro-heading-shadow">
              Malé detaily, ktoré tvoria obraz
            </h2>
          </div>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
            <StaggerItem>
              <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.18 }} className="h-full bg-surface-container/95 backdrop-blur-md rounded-xl overflow-hidden shadow-md border border-white/10 flex flex-col">
              <SmartImage
                src={IMAGES.techEyepieces}
                alt="Sada okulárov 20 mm, 10 mm a 4 mm"
                fallbackTitle="Okuláre (20 mm, 10 mm, 4 mm)"
                className="w-full h-48 object-cover"
              />
              <div className="p-6 flex flex-col gap-space-sm flex-1">
                <span className="font-label-sm text-label-sm text-primary uppercase">Optika</span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Okuláre (20 mm, 10 mm, 4 mm)
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Sada okulárov nám umožňuje plynule prechádzať od širokouhlého pohľadu na
                  hviezdokopy (32,5×) cez detailnejší Mesiac (65×) až po planéty (162,5×).
                </p>
              </div>
            </motion.div>
            </StaggerItem>

            <StaggerItem>
              <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.18 }} className="h-full bg-surface-container/95 backdrop-blur-md rounded-xl overflow-hidden shadow-md border border-white/10 flex flex-col">
              <SmartImage
                src={IMAGES.techEyepieces}
                alt="3× Barlow šošovka pre Bresser Spica 130/650"
                fallbackTitle="3× Barlow šošovka"
                className="w-full h-48 object-cover"
              />
              <div className="p-6 flex flex-col gap-space-sm flex-1">
                <span className="font-label-sm text-label-sm text-primary uppercase">Optický násobič</span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  3× Barlow šošovka
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Strojnásobuje ohniskovú vzdialenosť sústavy na 1 950 mm. V kombinácii s 20 mm okulárom
                  dáva 97,5× a s 10 mm okulárom 195× pre detailné pozorovanie planét a kráterov.
                </p>
              </div>
            </motion.div>
            </StaggerItem>

            <StaggerItem>
              <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.18 }} className="h-full bg-surface-container/95 backdrop-blur-md rounded-xl overflow-hidden shadow-md border border-white/10 flex flex-col">
              <SmartImage
                src={IMAGES.techSolarFilter}
                alt="Certifikovaný slnečný filter na prednom otvore tubusu"
                fallbackTitle="Slnečný filter"
                className="w-full h-48 object-cover"
              />
              <div className="p-6 flex flex-col gap-space-sm flex-1">
                <span className="font-label-sm text-label-sm text-primary uppercase">
                  Denné pozorovanie
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Slnečný filter pre pozorovanie Slnka
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Špeciálna certifikovaná fólia na prednom otvore tubusu zachytí 99,999 % slnečného
                  žiarenia. Umožňuje bezpečne pozorovať slnečné škvrny.
                </p>
              </div>
            </motion.div>
            </StaggerItem>

            <StaggerItem>
              <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.18 }} className="h-full bg-surface-container/95 backdrop-blur-md rounded-xl overflow-hidden shadow-md border border-white/10 flex flex-col">
              <SmartImage
                src={IMAGES.techLedFinder}
                alt="LED hľadáčik s jemným červeným bodom"
                fallbackTitle="LED hľadáčik"
                className="w-full h-48 object-cover"
              />
              <div className="p-6 flex flex-col gap-space-sm flex-1">
                <span className="font-label-sm text-label-sm text-primary uppercase">Navigácia</span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">LED hľadáčik</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Zameriavač s jemným červeným bodom, ktorý neoslepuje oko v tme. Pomáha rýchlo a
                  presne namieriť ďalekohľad na vybraný objekt na oblohe.
                </p>
              </div>
            </motion.div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </OrionParallaxSection>

      {/* Honest Expectations */}
      <section className="max-w-7xl mx-auto px-margin pb-space-xl w-full">
        <div className="bg-surface-container-low rounded-xl p-8 lg:p-12 shadow-xl flex flex-col lg:flex-row gap-space-lg items-start">
          <div className="hidden lg:flex items-center justify-center pt-2">
            <span className="font-label-sm text-label-sm text-primary uppercase [writing-mode:vertical-rl] rotate-180 tracking-widest">
              REALITA POZOROVANIA
            </span>
          </div>

          <div className="flex-1 flex flex-col gap-space-lg">
            <div className="flex flex-col gap-space-sm max-w-3xl">
              <span className="font-label-sm text-label-sm text-primary uppercase">
                Úprimná poznámka
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Čo so 130 mm ďalekohľadom uvidíte — a čo nie
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Nechceme sľubovať zábery ako z Hubblovho teleskopu. Amatérska astronómia je o
                trpezlivosti a radosti z vlastného oka pri okulári.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
              <div className="bg-surface-container rounded-xl p-6 flex flex-col gap-space-md">
                <div className="flex items-center gap-space-sm text-primary">
                  <span className="material-symbols-outlined">visibility</span>
                  <h3 className="font-title-lg text-title-lg text-on-surface">Čo uvidíte naživo</h3>
                </div>
                <ul className="flex flex-col gap-space-sm font-body-md text-body-md text-on-surface-variant">
                  <li className="flex items-start gap-space-sm">
                    <span className="material-symbols-outlined text-celestial-gold text-base mt-1">
                      star
                    </span>
                    <span>Krátery, pohoria a zlomy na Mesiaci v ostrom kontraste.</span>
                  </li>
                  <li className="flex items-start gap-space-sm">
                    <span className="material-symbols-outlined text-celestial-gold text-base mt-1">
                      star
                    </span>
                    <span>Prstence Saturnu a štyri najväčšie mesiace Jupitera.</span>
                  </li>
                  <li className="flex items-start gap-space-sm">
                    <span className="material-symbols-outlined text-celestial-gold text-base mt-1">
                      star
                    </span>
                    <span>Veľkú hmlovinu v Orióne (M42) ako jemný, tajomný sivastý obláčik.</span>
                  </li>
                  <li className="flex items-start gap-space-sm">
                    <span className="material-symbols-outlined text-celestial-gold text-base mt-1">
                      star
                    </span>
                    <span>Otvorené hviezdokopy ako Plejády plné jasných modrobielych hviezd.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-surface-container-lowest rounded-xl p-6 flex flex-col gap-space-md">
                <div className="flex items-center gap-space-sm text-on-surface-variant">
                  <span className="material-symbols-outlined">visibility_off</span>
                  <h3 className="font-title-lg text-title-lg text-on-surface">Čo neuvidíte</h3>
                </div>
                <ul className="flex flex-col gap-space-sm font-body-md text-body-md text-on-surface-variant">
                  <li className="flex items-start gap-space-sm">
                    <span className="material-symbols-outlined text-outline text-base mt-1">
                      remove
                    </span>
                    <span>
                      Žiarivé farby hmlovín — ľudské oko v tme vníma najmä odtiene sivej.
                    </span>
                  </li>
                  <li className="flex items-start gap-space-sm">
                    <span className="material-symbols-outlined text-outline text-base mt-1">
                      remove
                    </span>
                    <span>
                      Detailné špirálové ramená vzdialených galaxií (vidia sa ako malé hmlisté
                      škvrnky).
                    </span>
                  </li>
                  <li className="flex items-start gap-space-sm">
                    <span className="material-symbols-outlined text-outline text-base mt-1">
                      remove
                    </span>
                    <span>Povrchové detaily na Marse mimo obdobia jeho najbližšej opozície.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-space-md pt-2">
              <span className="font-body-md text-body-md text-on-surface-variant">
                Chcete si pohľad cez Bresser Spica 130/650 vyskúšať na vlastné oči?
              </span>
              <button
                type="button"
                onClick={() => onNavigate('kontakt')}
                className="bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container font-title-md text-title-md px-6 py-3 rounded-lg transition-colors cursor-pointer"
              >
                Kontaktovať pozorovateľa
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
