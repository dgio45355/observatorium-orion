import { FormEvent, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CALENDAR_EVENTS, IMAGES, PROGRAMS_LIST, WeatherState } from '../data/observatoryData';
import { NavigateFn } from '../types/navigation';
import { SmartImage } from '../components/SmartImage';
import { OPTIC_EASE, Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { OrionParallaxHero } from '../components/OrionParallaxHero';
import { OrionParallaxSection } from '../components/OrionParallaxSection';
import { computeAstronomicalSnapshot } from '../utils/astronomy';
import {
  isValidEmailAddress,
  sendFormToObservatoryEmail,
} from '../utils/emailForms';

interface DomovPageProps {
  onNavigate: NavigateFn;
  weather: WeatherState;
  onRefreshWeather: () => void;
}

export function DomovPage({ onNavigate, weather, onRefreshWeather }: DomovPageProps) {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [newsletterHoneypot, setNewsletterHoneypot] = useState('');
  const [submittingNewsletter, setSubmittingNewsletter] = useState(false);
  const [newsletterFeedback, setNewsletterFeedback] = useState<{
    message: string;
    isError?: boolean;
    mailtoUrl?: string;
  } | null>(null);

  const astroSnapshot = useMemo(() => computeAstronomicalSnapshot(new Date()), []);

  const handleNewsletterSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isValidEmailAddress(email) || !consent) {
      setNewsletterFeedback({
        message: 'Vyplňte platnú e-mailovú adresu a potvrďte súhlas s odberom.',
        isError: true,
      });
      return;
    }

    setSubmittingNewsletter(true);
    setNewsletterFeedback(null);

    const result = await sendFormToObservatoryEmail({
      formType: 'Newsletter',
      senderName: 'Odberateľ newslettera',
      senderEmail: email,
      subject: `Nový odberateľ newslettera: ${email.trim()}`,
      message: `Žiadosť o prihlásenie na odber astronomického newslettera pre e-mail: ${email.trim()}. Súhlas udelený.`,
      honeypot: newsletterHoneypot,
    });

    setSubmittingNewsletter(false);
    setNewsletterFeedback({
      message: result.feedback,
      mailtoUrl: result.mailtoUrl,
    });

    if (result.status === 'sent' || result.status === 'needs_activation') {
      setEmail('');
      setConsent(false);
      setNewsletterHoneypot('');
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* 1. Full-bleed Atmospheric Hero Section with Parallax & Background Zoom */}
      <OrionParallaxHero
        title="Orion – keď sa pohľad na oblohu mení na objavovanie."
        subtitle="ARNUTOVCE · SPIŠ · SLOVENSKÝ RAJ"
        description="Malý dvor na Spiši. Jeden ďalekohľad Bresser Spica 130/650 EQ3. A obloha, ktorá nikdy neprestane prekvapovať."
        bgImage={IMAGES.heroOrionM42}
        bgAlt="Veľká hmlovina v Orióne M42 zachytená Hubblovým vesmírnym teleskopom"
        photoCaption="M42 · Veľká hmlovina v Orióne · ESA/Hubble & NASA"
        heightClass="min-h-[600px] lg:min-h-[680px]"
        align="left"
        badgeText="48.99° N · 20.53° E · BORTLE 4"
        badgeIcon="explore"
      >
        <div className="flex flex-wrap items-center gap-3 pt-space-sm">
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.16, ease: OPTIC_EASE }}
            onClick={() => onNavigate('aktualne-na-oblohe')}
            className="group inline-flex items-center gap-space-sm bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container font-title-md text-title-md px-5 py-3 rounded-lg transition-colors shadow-lg cursor-pointer whitespace-nowrap"
          >
            <span>Aktuálne na oblohe</span>
            <span className="material-symbols-outlined text-[20px] group-hover:translate-x-0.5 transition-transform">
              arrow_forward
            </span>
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.16, ease: OPTIC_EASE }}
            onClick={() => onNavigate('pozorovanie-astrofotografia')}
            className="inline-flex items-center gap-space-sm bg-[#0f1733]/90 backdrop-blur-md border border-[#38bdf8]/45 text-[#f8fafc] hover:border-[#38bdf8] hover:text-[#38bdf8] font-title-md text-title-md px-5 py-3 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[#38bdf8] text-[19px]">
              visibility
            </span>
            <span>Pozorovanie a astrofotografia</span>
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.16, ease: OPTIC_EASE }}
            onClick={() => onNavigate('encyklopedia')}
            className="inline-flex items-center gap-space-sm bg-[#0f1733]/85 backdrop-blur-md border border-[#d4af37]/40 text-[#f8fafc] hover:border-[#f5cd58] hover:text-[#f5cd58] font-title-md text-title-md px-5 py-3 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[#f5cd58] text-[19px]">
              menu_book
            </span>
            <span>Vesmírna encyklopédia</span>
          </motion.button>
        </div>
      </OrionParallaxHero>

      {/* 2. Live Weather & Observing Conditions Dashboard Card */}
      <Reveal y={16} delay={0.05} className="relative z-20 w-full max-w-7xl mx-auto px-margin -mt-10">
        <section>
          <div className="bg-surface-container/95 backdrop-blur-xl rounded-xl p-6 lg:p-8 shadow-xl border border-outline-variant/20">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md pb-6 border-b border-outline-variant/15">
              <div className="flex flex-col gap-space-xs">
                <div className="flex items-center gap-space-sm">
                  <span
                    className={`material-symbols-outlined text-[18px] ${
                      weather.isFallback
                        ? 'text-error'
                        : weather.isStale
                        ? 'text-tertiary'
                        : 'text-electric'
                    }`}
                  >
                    {weather.isFallback
                      ? 'cloud_off'
                      : weather.isStale
                      ? 'schedule'
                      : 'cloud_queue'}
                  </span>
                  <span
                    className={`font-mono text-xs tracking-wider uppercase ${
                      weather.isFallback
                        ? 'text-error'
                        : weather.isStale
                        ? 'text-tertiary'
                        : 'text-electric'
                    }`}
                  >
                    {weather.isFallback
                      ? 'MERANIE NEDOSTUPNÉ (OFFLINE) · ARNUTOVCE'
                      : weather.isStale
                      ? `ZASTARANÉ DÁTA · OPEN-METEO · POSLEDNÁ AKTUALIZÁCIA ${weather.lastUpdated ?? '—'}`
                      : `LIVE TELEMETRIA · OPEN-METEO · AKTUALIZOVANÉ ${weather.lastUpdated ?? ''}`}
                  </span>
                </div>
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Aktuálne počasie a pozorovacie podmienky
                </h2>
                {weather.error && (
                  <p className={`text-xs font-body-md ${weather.isStale ? 'text-tertiary' : 'text-error'}`}>
                    {weather.error}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-space-sm">
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() =>
                    onNavigate('aktualne-na-oblohe', {
                      skySection: 'pozorovacie-podmienky',
                    })
                  }
                  className="flex items-center gap-space-md bg-surface-container-low hover:bg-surface-container-high border border-outline-variant/20 hover:border-primary/40 px-4 py-2.5 rounded-lg transition-colors cursor-pointer text-left"
                >
                  <div className="flex flex-col">
                    <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                      ORION SKY MONITOR
                    </span>
                    <span
                      className={`font-title-md text-title-md ${
                        weather.isFallback
                          ? 'text-error'
                          : weather.isStale
                          ? 'text-tertiary'
                          : weather.isGood
                          ? 'text-primary'
                          : 'text-error'
                      }`}
                    >
                      {weather.statusLabel}
                    </span>
                  </div>
                  <svg
                    aria-hidden="true"
                    className="w-16 h-8 text-electric"
                    fill="none"
                    viewBox="0 0 64 32"
                  >
                    <motion.path
                      d="M2 26 C14 24, 22 10, 32 14 C42 18, 50 6, 62 8"
                      opacity="0.65"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="2"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, ease: OPTIC_EASE }}
                    />
                    <motion.circle
                      cx="62"
                      cy="8"
                      fill="currentColor"
                      r="3"
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.7 }}
                    />
                  </svg>
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={onRefreshWeather}
                  disabled={weather.loading}
                  title="Obnoviť meranie počasia"
                  aria-label="Obnoviť meranie počasia"
                  className="w-11 h-11 rounded-lg bg-surface-container-low hover:bg-surface-container-high border border-outline-variant/20 text-on-surface-variant hover:text-electric flex items-center justify-center transition-colors cursor-pointer disabled:opacity-50"
                >
                  <span
                    className={`material-symbols-outlined ${
                      weather.loading ? 'animate-spin' : ''
                    }`}
                  >
                    refresh
                  </span>
                </motion.button>
              </div>
            </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-space-md pt-6">
            <div className="bg-surface-container-low/90 border border-outline-variant/15 rounded-lg p-4 flex flex-col gap-space-xs">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                Teplota
              </span>
              <span className="font-mono text-xl font-medium text-on-surface tabular-nums">
                {weather.temperature}
              </span>
            </div>
            <div className="bg-surface-container-low/90 border border-outline-variant/15 rounded-lg p-4 flex flex-col gap-space-xs">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                Oblačnosť
              </span>
              <span className="font-mono text-xl font-medium text-primary tabular-nums">
                {weather.clouds}
              </span>
            </div>
            <div className="bg-surface-container-low/90 border border-outline-variant/15 rounded-lg p-4 flex flex-col gap-space-xs">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                Vlhkosť
              </span>
              <span className="font-mono text-xl font-medium text-on-surface tabular-nums">
                {weather.humidity}
              </span>
            </div>
            <div className="bg-surface-container-low/90 border border-outline-variant/15 rounded-lg p-4 flex flex-col gap-space-xs">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                Vietor
              </span>
              <span className="font-mono text-xl font-medium text-on-surface tabular-nums">
                {weather.wind}
              </span>
            </div>
            <div className="bg-surface-container-low/90 border border-outline-variant/15 rounded-lg p-4 flex flex-col gap-space-xs">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                Tlak
              </span>
              <span className="font-mono text-xl font-medium text-on-surface tabular-nums">
                {weather.pressure}
              </span>
            </div>
            <div className="bg-surface-container-low/90 border border-outline-variant/15 rounded-lg p-4 flex flex-col gap-space-xs">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                Viditeľnosť
              </span>
              <span className="font-mono text-xl font-medium text-electric tabular-nums">
                {weather.visibility}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-5">
            <p className="font-body-md text-body-md text-on-surface-variant/85">
              {weather.sourceNote}
            </p>
            <button
              type="button"
              onClick={() =>
                onNavigate('pozorovanie-astrofotografia', {
                  observingSection: 'podmienky',
                })
              }
              className="group inline-flex items-center gap-1.5 font-label-sm text-label-sm text-electric hover:text-primary uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <span>Plánovač a seeing</span>
              <span className="material-symbols-outlined text-[16px] group-hover:translate-x-0.5 transition-transform">
                arrow_forward
              </span>
            </button>
          </div>
          </div>
        </section>
      </Reveal>

      {/* 2b. Rýchly prístup do kľúčových modulov Observatória Orion */}
      <Reveal className="w-full max-w-7xl mx-auto px-margin pt-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md pb-8">
          <div className="flex flex-col gap-space-xs">
            <span className="font-mono text-xs tracking-wider text-celestial-gold uppercase">
              DIGITÁLNE OBSERVATÓRIUM
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Všetky nástroje pod jednou strechou
            </h2>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
            Prepojené planetárium, encyklopédia 1 006 objektov, univerzitná akadémia a vedecký asistent Orion AI.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          <motion.button
            type="button"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.99 }}
            transition={{ duration: 0.16, ease: OPTIC_EASE }}
            onClick={() => onNavigate('aktualne-na-oblohe')}
            className="text-left bg-surface-container border border-outline-variant/45 hover:border-celestial-gold/60 rounded-xl p-6 flex flex-col justify-between gap-5 cursor-pointer transition-colors group shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="w-11 h-11 rounded-xl bg-primary/15 border border-celestial-gold/35 text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">public</span>
              </div>
              <span className="text-[11px] font-mono text-electric uppercase">Planetárium</span>
            </div>
            <div className="flex flex-col gap-1.5">
              <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-primary transition-colors">
                Virtuálne planetárium &amp; Mapa
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Živá mapa súhvezdí, výber lokality a dátumu, efemeridy planét a 3D slnečná sústava.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-title-md text-primary">
              <span>Otvoriť oblohu dnes</span>
              <span className="material-symbols-outlined text-[16px] group-hover:translate-x-0.5 transition-transform" aria-hidden="true">arrow_forward</span>
            </span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.99 }}
            transition={{ duration: 0.16, ease: OPTIC_EASE }}
            onClick={() => onNavigate('magazin')}
            className="text-left bg-surface-container border border-outline-variant/45 hover:border-celestial-gold/60 rounded-xl p-6 flex flex-col justify-between gap-5 cursor-pointer transition-colors group shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="w-11 h-11 rounded-xl bg-primary/15 border border-celestial-gold/35 text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">newspaper</span>
              </div>
              <span className="text-[11px] font-mono text-primary uppercase">Články &amp; Udalosti</span>
            </div>
            <div className="flex flex-col gap-1.5">
              <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-primary transition-colors">
                Astronomický magazín
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Odborné články, najnovšie objavy z kozmu, kalendár úkazov a astrofotografie.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-title-md text-primary">
              <span>Čítať magazín</span>
              <span className="material-symbols-outlined text-[16px] group-hover:translate-x-0.5 transition-transform" aria-hidden="true">arrow_forward</span>
            </span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.99 }}
            transition={{ duration: 0.16, ease: OPTIC_EASE }}
            onClick={() => onNavigate('encyklopedia')}
            className="text-left bg-surface-container border border-outline-variant/45 hover:border-celestial-gold/60 rounded-xl p-6 flex flex-col justify-between gap-5 cursor-pointer transition-colors group shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="w-11 h-11 rounded-xl bg-electric/12 border border-electric/35 text-electric flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">menu_book</span>
              </div>
              <span className="text-[11px] font-mono text-electric uppercase">1 006 objektov</span>
            </div>
            <div className="flex flex-col gap-1.5">
              <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-primary transition-colors">
                Astronomická encyklopédia
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Katalóg hviezd, galaxií, hmlovín a 88 súhvezdí IAU s vedeckými zdrojmi a atlasom.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-title-md text-primary">
              <span>Prehliadať katalóg</span>
              <span className="material-symbols-outlined text-[16px] group-hover:translate-x-0.5 transition-transform" aria-hidden="true">arrow_forward</span>
            </span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.99 }}
            transition={{ duration: 0.16, ease: OPTIC_EASE }}
            onClick={() => window.dispatchEvent(new CustomEvent('orion-open-ai-chat'))}
            className="text-left bg-surface-container border border-outline-variant/45 hover:border-celestial-gold/60 rounded-xl p-6 flex flex-col justify-between gap-5 cursor-pointer transition-colors group shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="w-11 h-11 rounded-xl bg-primary/15 border border-celestial-gold/35 text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">auto_awesome</span>
              </div>
              <span className="text-[11px] font-mono text-primary uppercase">7 režimov</span>
            </div>
            <div className="flex flex-col gap-1.5">
              <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-primary transition-colors">
                Vedecký asistent Orion AI
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Odborné vysvetlenia, fyzikálne výpočty s LaTeX vzorcami, analýza snímok a dát.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-title-md text-primary">
              <span>Spustiť Orion AI</span>
              <span className="material-symbols-outlined text-[16px] group-hover:translate-x-0.5 transition-transform" aria-hidden="true">arrow_forward</span>
            </span>
          </motion.button>
        </div>

        <motion.button
          type="button"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.99 }}
          transition={{ duration: 0.16, ease: OPTIC_EASE }}
          onClick={() => onNavigate('orion-academy')}
          className="mt-gutter w-full text-left bg-gradient-to-r from-[#091229] via-[#0D1631] to-[#131F40] border border-amber-500/40 hover:border-amber-400 rounded-xl p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5 cursor-pointer transition-colors group shadow-lg"
        >
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-400/45 text-amber-400 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-3xl" aria-hidden="true">school</span>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400">
                  DIGITÁLNE PLANETÁRIUM &amp; AKADÉMIA
                </span>
                <span className="text-[11px] font-mono text-electric">
                  10 kurzov · 100 lekcií · Laboratórium
                </span>
              </div>
              <h3 className="font-headline-sm text-lg sm:text-xl text-white group-hover:text-amber-300 transition-colors">
                Orion Academy – Vesmír bez hraníc
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                Interaktívna astronomická akadémia so simuláciami dráh, optiky teleskopu a exoplanét, 10 typmi testových úloh a Orion AI učiteľom.
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-2 bg-amber-500 text-[#060913] font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full shrink-0 self-start md:self-center shadow-md group-hover:bg-amber-400 transition-colors whitespace-nowrap">
            <span>Vstúpiť do Akadémie</span>
            <span className="material-symbols-outlined text-[18px] group-hover:translate-x-0.5 transition-transform" aria-hidden="true">
              arrow_forward
            </span>
          </span>
        </motion.button>
      </Reveal>

      {/* 3. Bento Grid: Objekty, ktoré stoja za spoznanie */}
      <Reveal className="w-full max-w-7xl mx-auto px-margin pt-20 pb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md pb-10">
          <div className="flex flex-col gap-space-xs">
            <span className="font-mono text-xs tracking-wider text-electric uppercase">
              VESMÍRNA ENCYKLOPÉDIA
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Objekty, ktoré stoja za spoznanie
            </h2>
          </div>
          <div className="flex items-center gap-5 self-start md:self-auto">
            <button
              type="button"
              onClick={() => onNavigate('galeria')}
              className="inline-flex items-center gap-space-xs font-label-md text-label-md text-on-surface-variant hover:text-electric transition-colors uppercase cursor-pointer"
            >
              <span>Galéria</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('encyklopedia')}
              className="group inline-flex items-center gap-space-xs font-label-md text-label-md text-primary hover:text-primary-fixed transition-colors uppercase cursor-pointer"
            >
              <span>Všetky objekty</span>
              <span className="material-symbols-outlined text-[18px] group-hover:translate-x-0.5 transition-transform">
                arrow_forward
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* Mesiac (7 cols) */}
          <motion.button
            type="button"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.99 }}
            transition={{ duration: 0.18, ease: OPTIC_EASE }}
            onClick={() =>
              onNavigate('encyklopedia', { encyclopediaArticleId: 'moon-luna' })
            }
            className="group md:col-span-7 relative rounded-xl overflow-hidden bg-surface-container border border-outline-variant/15 hover:border-electric/45 min-h-[340px] flex items-end shadow-md text-left cursor-pointer transition-colors"
          >
            <SmartImage
              src={IMAGES.moonWaxingGibbous}
              alt="Mesiac - krátery a morské oblasti"
              fallbackTitle="Mesiac"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/60 to-transparent" />
            <div className="relative z-10 p-6 lg:p-8 flex flex-col gap-space-xs max-w-lg">
              <span className="font-mono text-[11px] tracking-wider text-primary uppercase">
                SLNEČNÁ SÚSTAVA · MESIAC (LUNA)
              </span>
              <h3 className="font-headline-md text-headline-md text-on-surface group-hover:text-primary transition-colors">
                Mesiac
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Náš prirodzený satelit. Spoznajte fázy, krátery a morské oblasti na jeho povrchu.
              </p>
            </div>
          </motion.button>

          {/* Plejády (5 cols) */}
          <motion.button
            type="button"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.99 }}
            transition={{ duration: 0.18, ease: OPTIC_EASE }}
            onClick={() =>
              onNavigate('encyklopedia', { encyclopediaArticleId: 'pleiades-m45' })
            }
            className="group md:col-span-5 relative rounded-xl overflow-hidden bg-surface-container border border-outline-variant/15 hover:border-electric/45 min-h-[340px] flex items-end shadow-md text-left cursor-pointer transition-colors"
          >
            <SmartImage
              src={IMAGES.pleiadesWiki}
              alt="Plejády M45 otvorená hviezdokopa"
              fallbackTitle="Plejády (M45)"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/60 to-transparent" />
            <div className="relative z-10 p-6 lg:p-8 flex flex-col gap-space-xs">
              <span className="font-mono text-[11px] tracking-wider text-electric uppercase">
                HVIEZDOKOPA · M45 · 444 LY
              </span>
              <h3 className="font-headline-md text-headline-md text-on-surface group-hover:text-primary transition-colors">
                Plejády
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Otvorená hviezdokopa v súhvezdí Býka, známa aj ako Sedem sestier.
              </p>
            </div>
          </motion.button>

          {/* Saturn (4 cols) */}
          <motion.button
            type="button"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.99 }}
            transition={{ duration: 0.18, ease: OPTIC_EASE }}
            onClick={() =>
              onNavigate('encyklopedia', { encyclopediaArticleId: 'saturn' })
            }
            className="group md:col-span-4 relative rounded-xl overflow-hidden bg-surface-container border border-outline-variant/15 hover:border-electric/45 min-h-[300px] flex items-end shadow-md text-left cursor-pointer transition-colors"
          >
            <SmartImage
              src={IMAGES.saturnWiki}
              alt="Saturn a jeho prstence"
              fallbackTitle="Saturn"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/65 to-transparent" />
            <div className="relative z-10 p-6 flex flex-col gap-space-xs">
              <span className="font-mono text-[11px] tracking-wider text-primary uppercase">
                PLANÉTA · 9,58 AU
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-primary transition-colors">
                Saturn
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">
                Plynný obor s výraznými prstencami, ktoré možno pozorovať aj menším teleskopom.
              </p>
            </div>
          </motion.button>

          {/* Jupiter (4 cols) */}
          <motion.button
            type="button"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.99 }}
            transition={{ duration: 0.18, ease: OPTIC_EASE }}
            onClick={() =>
              onNavigate('encyklopedia', { encyclopediaArticleId: 'jupiter' })
            }
            className="group md:col-span-4 relative rounded-xl overflow-hidden bg-surface-container border border-outline-variant/15 hover:border-electric/45 min-h-[300px] flex items-end shadow-md text-left cursor-pointer transition-colors"
          >
            <SmartImage
              src={IMAGES.jupiterHubble}
              alt="Jupiter s oblačnými pásmi"
              fallbackTitle="Jupiter"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/65 to-transparent" />
            <div className="relative z-10 p-6 flex flex-col gap-space-xs">
              <span className="font-mono text-[11px] tracking-wider text-primary uppercase">
                PLANÉTA · 5,20 AU
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-primary transition-colors">
                Jupiter
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">
                Plynný obor s výraznými oblačnými pásmi a sústavou veľkých mesiacov.
              </p>
            </div>
          </motion.button>

          {/* Veľká hmlovina v Orióne (4 cols) */}
          <motion.button
            type="button"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.99 }}
            transition={{ duration: 0.18, ease: OPTIC_EASE }}
            onClick={() =>
              onNavigate('encyklopedia', { encyclopediaArticleId: 'm42-orion' })
            }
            className="group md:col-span-4 relative rounded-xl overflow-hidden bg-surface-container border border-outline-variant/15 hover:border-electric/45 min-h-[300px] flex items-end shadow-md text-left cursor-pointer transition-colors"
          >
            <SmartImage
              src={IMAGES.orionHubble}
              alt="Veľká hmlovina v Orióne M42"
              fallbackTitle="Veľká hmlovina v Orióne"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/65 to-transparent" />
            <div className="relative z-10 p-6 flex flex-col gap-space-xs">
              <span className="font-mono text-[11px] tracking-wider text-electric uppercase">
                EMISNÁ HMLOVINA · M42 · 1 344 LY
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-primary transition-colors">
                Veľká hmlovina v Orióne
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">
                Oblasť tvorby hviezd v súhvezdí Orión, známa aj pod označením M42.
              </p>
            </div>
          </motion.button>
        </div>
      </Reveal>

      {/* 3b. Dnešná efemerida & Najbližšie astronomické úkazy */}
      <Reveal className="w-full max-w-7xl mx-auto px-margin pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-stretch">
          <div className="lg:col-span-5 bg-surface-container border border-outline-variant/45 rounded-xl p-6 lg:p-8 flex flex-col justify-between gap-6 shadow-md">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs tracking-wider text-celestial-gold uppercase">
                VYPOČÍTANÁ EFEMERIDA · ARNUTOVCE
              </span>
              <h2 className="font-headline-md text-headline-md text-on-surface">
                Dnešná noc na Spiši
              </h2>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                {astroSnapshot.moonPhase.observingDetailSk}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-surface-container-low border border-outline-variant/35 rounded-lg p-3.5 flex flex-col gap-1">
                <span className="text-[10px] font-mono uppercase text-on-surface-variant">Fáza Mesiaca</span>
                <span className="text-sm font-title-md text-primary">{astroSnapshot.moonPhase.phaseNameSk}</span>
                <span className="text-xs font-mono text-on-surface-variant tabular-nums">
                  Osvetlenie {astroSnapshot.moonPhase.illuminationPct} %
                </span>
              </div>
              <div className="bg-surface-container-low border border-outline-variant/35 rounded-lg p-3.5 flex flex-col gap-1">
                <span className="text-[10px] font-mono uppercase text-on-surface-variant">Astronomická noc</span>
                <span className="text-sm font-title-md text-electric tabular-nums">
                  {astroSnapshot.sunEvents.astronomicalNightFormatted}
                </span>
                <span className="text-xs font-mono text-on-surface-variant tabular-nums">
                  Západ Slnka {astroSnapshot.sunEvents.sunsetFormatted}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('aktualne-na-oblohe', { skySection: 'prehlad' })}
              className="group inline-flex items-center gap-1.5 text-sm font-title-md text-primary hover:text-primary-fixed cursor-pointer self-start"
            >
              <span>Otvoriť mapu oblohy a planéty</span>
              <span className="material-symbols-outlined text-[18px] group-hover:translate-x-0.5 transition-transform" aria-hidden="true">arrow_forward</span>
            </button>
          </div>

          <div className="lg:col-span-7 bg-surface-container border border-outline-variant/45 rounded-xl p-6 lg:p-8 flex flex-col justify-between gap-5 shadow-md">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-xs tracking-wider text-electric uppercase">
                  ASTRONOMICKÝ KALENDÁR
                </span>
                <h2 className="font-headline-md text-headline-md text-on-surface">
                  Najbližšie úkazy na oblohe
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('aktualne-na-oblohe', { skySection: 'astronomicky-kalendar' })}
                className="text-xs font-label-md uppercase text-primary hover:underline cursor-pointer"
              >
                Celý kalendár
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CALENDAR_EVENTS.map((ev) => (
                <div
                  key={ev.title}
                  className="bg-surface-container-low border border-outline-variant/35 rounded-lg p-4 flex flex-col gap-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span className="text-primary">{ev.date}</span>
                    <span className="text-electric">{ev.window}</span>
                  </div>
                  <h3 className="font-title-md text-sm text-on-surface">{ev.title}</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-2">
                    {ev.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      {/* 4. Program Cards with Pillars of Creation Parallax Backdrop */}
      <OrionParallaxSection
        bgImage={IMAGES.jwstPillars}
        bgAlt="Stĺpy stvorenia v Orlej hmlovine M16 zachytené teleskopom Jamesa Webba"
        photoCaption="M16 · Stĺpy stvorenia · NASA, ESA, CSA, STScI (JWST)"
        speed={0.24}
        overlayClassName="bg-gradient-to-b from-[#050814]/80 via-[#050814]/62 to-[#050814]/84"
        className="border-y border-outline-variant/25 py-20"
      >
        <div className="max-w-7xl mx-auto px-margin">
          <Reveal className="flex flex-col gap-space-xs pb-12 max-w-2xl">
            <span className="font-mono text-xs tracking-wider text-[#38bdf8] uppercase">
              POZOROVACIE PROGRAMY
            </span>
            <h2 className="font-headline-lg text-headline-lg text-[#f8fafc] astro-heading-shadow">
              Zdvihnite zrak. My pripravíme ďalekohľad.
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {PROGRAMS_LIST.map((prog) => (
              <StaggerItem key={prog.id}>
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.18, ease: OPTIC_EASE }}
                  className="h-full bg-surface-container/92 backdrop-blur-md border border-outline-variant/25 hover:border-primary/50 rounded-xl p-8 flex flex-col justify-between gap-space-lg shadow-lg hover:bg-surface-container-high transition-colors"
                >
                  <div className="flex flex-col gap-space-md">
                    <span className="font-mono text-xs tracking-wider text-primary uppercase">
                      {prog.code}
                    </span>
                    <h3 className="font-headline-md text-headline-md text-on-surface">
                      {prog.title}
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      {prog.shortDesc}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('program')}
                    className="group inline-flex items-center gap-space-xs font-title-md text-title-md text-primary hover:text-primary-fixed transition-colors cursor-pointer self-start"
                  >
                    <span>Zistiť viac</span>
                    <span className="material-symbols-outlined text-[18px] group-hover:translate-x-0.5 transition-transform">
                      arrow_forward
                    </span>
                  </button>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </OrionParallaxSection>

      {/* 5. Story Section: Veľké meno. Úprimne malá výbava. */}
      <Reveal className="w-full max-w-7xl mx-auto px-margin py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
          <div className="lg:col-span-6 relative rounded-xl overflow-hidden bg-surface-container border border-outline-variant/20 aspect-[4/3] shadow-lg group">
            <SmartImage
              src={IMAGES.backyardDusk}
              alt="Ďalekohľad Bresser Spica 130/650 EQ3 na dvore v Arnutovciach za súmraku"
              fallbackTitle="Bresser Spica 130/650 EQ3"
              className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col gap-space-md">
            <span className="font-mono text-xs tracking-wider text-electric uppercase">
              NÁŠ PRÍBEH
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Veľké meno. Úprimne malá výbava.
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              <strong className="text-on-surface font-semibold">
                Observatórium Orion je fiktívne observatórium
              </strong>{' '}
              a amatérsky projekt, nie vedecká inštitúcia. Nemáme kupolu ani tím vedcov. Celú
              našu techniku tvorí jediný Bresser Spica 130/650 EQ3. Nadšenie sa však do technických
              parametrov nezmestí.
            </p>
            <div className="pt-space-sm">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.16, ease: OPTIC_EASE }}
                onClick={() => onNavigate('o-nas')}
                className="group inline-flex items-center gap-space-sm bg-surface-container-high border border-outline-variant/25 hover:bg-primary hover:text-on-primary hover:border-primary text-on-surface font-title-md text-title-md px-6 py-3 rounded-lg transition-colors cursor-pointer"
              >
                <span>Spoznajte náš príbeh</span>
                <span className="material-symbols-outlined text-[20px] group-hover:translate-x-0.5 transition-transform">
                  arrow_forward
                </span>
              </motion.button>
            </div>
          </div>
        </div>
      </Reveal>

      {/* 6. Newsletter Signup with Andromeda Galaxy Parallax Backdrop */}
      <OrionParallaxSection
        bgImage={IMAGES.andromedaHubble}
        bgAlt="Galaxia Andromeda M31 zachytená Hubblovým vesmírnym teleskopom"
        photoCaption="M31 · Galaxia Andromeda · ESA/Hubble & NASA"
        speed={0.2}
        overlayClassName="bg-gradient-to-b from-[#050814]/82 via-[#050814]/68 to-[#050814]/86"
        className="py-20 border-t border-outline-variant/20"
      >
        <Reveal className="w-full max-w-7xl mx-auto px-margin">
          <div className="bg-surface-container/92 backdrop-blur-xl border border-outline-variant/25 rounded-xl p-8 lg:p-12 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
            <div className="lg:col-span-6 flex flex-col gap-space-sm">
              <span className="font-mono text-xs tracking-wider text-electric uppercase">
                NEWSLETTER · SPIŠSKÁ OBLOHA
              </span>
              <h2 className="font-headline-md text-headline-md text-on-surface">
                Dobré správy z nočnej oblohy.
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Astronomický newsletter: úkazy, nové termíny a malé objavy zo Spiša.
              </p>
            </div>

            <form onSubmit={handleNewsletterSubmit} noValidate className="lg:col-span-6 flex flex-col gap-space-md relative">
              <div className="flex flex-col sm:flex-row gap-space-sm">
                <label htmlFor="home-newsletter-email" className="sr-only">
                  E-mailová adresa na odber newslettera
                </label>
                <input
                  id="home-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Váš e-mail"
                  required
                  aria-invalid={Boolean(newsletterFeedback?.isError)}
                  aria-describedby={newsletterFeedback ? 'home-newsletter-feedback' : undefined}
                  className="flex-1 bg-surface-container-lowest border border-outline-variant/25 text-on-surface placeholder:text-on-surface-variant/60 px-4 py-3 rounded-lg font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                <motion.button
                  type="submit"
                  disabled={submittingNewsletter}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.15, ease: OPTIC_EASE }}
                  className="bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container disabled:opacity-60 font-title-md text-title-md px-6 py-3 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {submittingNewsletter ? 'Odosielam...' : 'Odoberať'}
                </motion.button>
              </div>

              <div className="absolute -left-[9999px] opacity-0 w-px h-px overflow-hidden pointer-events-none" aria-hidden="true">
                <label htmlFor="home-newsletter-honeypot">Nevypĺňajte toto pole</label>
                <input
                  id="home-newsletter-honeypot"
                  name="newsletter_website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={newsletterHoneypot}
                  onChange={(e) => setNewsletterHoneypot(e.target.value)}
                />
              </div>

              <label className="flex items-start gap-space-sm cursor-pointer">
                <input
                  id="home-newsletter-consent"
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                  className="mt-1 w-4 h-4 accent-primary rounded cursor-pointer"
                />
                <span className="font-body-md text-body-md text-on-surface-variant">
                  Dobrovoľne súhlasím so zasielaním astronomického newslettera e-mailom (čl. 6 ods. 1 písm. a) GDPR). Odber a súhlas môžem kedykoľvek odvolať e-mailom.{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ochrana-osobnych-udajov')}
                    className="text-primary underline hover:text-primary-fixed cursor-pointer"
                  >
                    Ochrana osobných údajov
                  </button>
                </span>
              </label>

              <AnimatePresence>
                {newsletterFeedback && (
                  <motion.div
                    id="home-newsletter-feedback"
                    role={newsletterFeedback.isError ? 'alert' : 'status'}
                    aria-live={newsletterFeedback.isError ? 'assertive' : 'polite'}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: OPTIC_EASE }}
                    className="flex flex-col gap-1"
                  >
                    <p
                      className={`font-label-md text-label-md ${
                        newsletterFeedback.isError ? 'text-error' : 'text-primary'
                      }`}
                    >
                      {newsletterFeedback.message}
                    </p>
                    {newsletterFeedback.mailtoUrl && (
                      <a
                        href={newsletterFeedback.mailtoUrl}
                        className="text-xs text-primary hover:underline self-start"
                      >
                        Odoslať aj priamo e-mailom
                      </a>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </Reveal>
      </OrionParallaxSection>
    </div>
  );
}
