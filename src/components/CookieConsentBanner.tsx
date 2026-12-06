import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  acceptCookiesAndStorage,
  ConsentStatus,
  declineCookiesAndStorage,
  getConsentStatus,
  shouldShowConsentPrompt,
  subscribeConsent,
  subscribePreferencesOpen,
} from '../utils/cookieConsent';
import { OPTIC_EASE } from './MotionPrimitives';

export function useCookieConsentStatus(): ConsentStatus {
  const [status, setStatus] = useState<ConsentStatus>(() => getConsentStatus());

  useEffect(() => {
    setStatus(getConsentStatus());
    return subscribeConsent((next) => setStatus(next));
  }, []);

  return status;
}

export function CookieConsentBanner() {
  const status = useCookieConsentStatus();
  const [manualOpen, setManualOpen] = useState(false);

  useEffect(() => {
    return subscribePreferencesOpen(() => {
      setManualOpen(true);
    });
  }, []);

  const isVisible = shouldShowConsentPrompt(status) || manualOpen;

  useEffect(() => {
    if (!manualOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setManualOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [manualOpen]);

  const handleAccept = () => {
    acceptCookiesAndStorage();
    setManualOpen(false);
  };

  const handleDecline = () => {
    declineCookiesAndStorage();
    setManualOpen(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="cookie-consent-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: OPTIC_EASE }}
          className="fixed inset-0 z-[70] bg-black/65 backdrop-blur-sm flex items-end sm:items-center justify-center p-4 print:hidden"
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-consent-title"
            aria-describedby="cookie-consent-desc"
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: OPTIC_EASE }}
            className="w-full max-w-lg bg-surface-container-low border border-outline-variant/45 rounded-2xl shadow-2xl p-6 sm:p-7 flex flex-col gap-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-primary text-2xl shrink-0 mt-0.5"
                >
                  cookie
                </span>
                <div className="flex flex-col gap-1">
                  <h2
                    id="cookie-consent-title"
                    className="font-headline-sm text-lg sm:text-xl text-on-surface"
                  >
                    Súhlas s cookies a ukladaním dát
                  </h2>
                  <span className="font-mono text-xs text-on-surface-variant">
                    Observatórium Orion · Ochrana súkromia
                  </span>
                </div>
              </div>

              {manualOpen && status !== 'pending' && (
                <button
                  type="button"
                  onClick={() => setManualOpen(false)}
                  aria-label="Zavrieť nastavenia cookies"
                  className="w-9 h-9 rounded-lg hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface flex items-center justify-center cursor-pointer shrink-0"
                >
                  <span className="material-symbols-outlined text-xl">close</span>
                </button>
              )}
            </div>

            <div id="cookie-consent-desc" className="flex flex-col gap-3 text-sm text-on-surface-variant leading-relaxed">
              <p>
                Súhlasíte s používaním cookies a lokálneho úložiska prehliadača? Používame ich výhradne na zapamätanie vášho pokroku v Akadémii Orion, pozorovacieho denníka, nastavení profilu a predpovede počasia. Nepoužívame žiadne reklamné ani sledovacie cookies tretích strán.
              </p>
              <p className="text-on-surface bg-surface-container rounded-xl border border-outline-variant/30 px-4 py-3 text-[13px]">
                Ak kliknete na <strong className="text-primary">Nesúhlasím</strong>, do vášho prehliadača sa{' '}
                <strong>nebude ukladať vôbec nič</strong> (žiadne cookies, localStorage ani sessionStorage) a všetky už uložené údaje sa vymažú. Stránku môžete naďalej plne prezerať, zmeny však zostanú iba dočasne do obnovenia stránky.
              </p>

              {manualOpen && (
                <p className="font-mono text-xs text-on-surface-variant">
                  Aktuálny stav:{' '}
                  <span className={status === 'accepted' ? 'text-primary font-semibold' : 'text-error font-semibold'}>
                    {status === 'accepted'
                      ? 'Súhlas udelený (ukladanie povolené)'
                      : status === 'declined'
                      ? 'Nesúhlas (nič sa neukladá)'
                      : 'Čaká na vaše rozhodnutie (zatiaľ sa nič neukladá)'}
                  </span>
                </p>
              )}
            </div>

            <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={handleDecline}
                className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-surface-container-high hover:bg-surface-bright border border-outline-variant/40 text-on-surface font-title-md text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                {status === 'accepted' ? 'Nesúhlasím a vymazať dáta' : 'Nesúhlasím (nič neukladať)'}
              </button>
              <button
                type="button"
                onClick={handleAccept}
                className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-container text-on-primary hover:text-on-primary-container font-title-md text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                Súhlasím s cookies
              </button>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
