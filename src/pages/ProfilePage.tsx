import React, { useState, useEffect } from 'react';
import { Lang } from '../types/encyclopedia';
import { NavigateFn } from '../types/navigation';
import { useAuth } from '../context/AuthContext';
import { getLocalAcademyProgress } from '../utils/academySyncService';
import { loadJournalEntries, saveJournalEntries } from '../utils/journalCatalog';
import { isStorageAllowed, openCookiePreferences } from '../utils/cookieConsent';
import { useCookieConsentStatus } from '../components/CookieConsentBanner';

interface ProfilePageProps {
  username?: string;
  onNavigate: NavigateFn;
}

export function ProfilePage({ onNavigate }: ProfilePageProps) {
  const [lang] = useState<Lang>('sk');
  const { currentUser, updateCurrentProfile } = useAuth();
  const consentStatus = useCookieConsentStatus();
  const storageAllowed = consentStatus === 'accepted';

  const [displayName, setDisplayName] = useState(currentUser?.displayName || 'Pozorovateľ oblohy');
  const [username, setUsername] = useState(currentUser?.username || 'pozorovatel');
  const [bio, setBio] = useState(currentUser?.bio || '');
  const [equipment, setEquipment] = useState(currentUser?.equipment || 'Bresser Spica 130/650 EQ3');
  const [preferredUnits, setPreferredUnits] = useState<'metric' | 'imperial'>(currentUser?.preferredUnits || 'metric');
  
  const [saveStatus, setSaveStatus] = useState<string | null>(null);
  const [importStatus, setImportStatus] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  // Academy & Journal Stats
  const academyProgress = getLocalAcademyProgress();
  const completedCount = academyProgress.completedLessonIds.length;
  const journalEntries = loadJournalEntries();

  // Calculate average quiz score
  const quizScoresList = Object.values(academyProgress.quizScores);
  const avgQuizScore = quizScoresList.length > 0
    ? Math.round(quizScoresList.reduce((a, b) => a + b, 0) / quizScoresList.length)
    : 0;

  useEffect(() => {
    if (currentUser) {
      setDisplayName(currentUser.displayName || '');
      setUsername(currentUser.username || '');
      setBio(currentUser.bio || '');
      setEquipment(currentUser.equipment || '');
      setPreferredUnits(currentUser.preferredUnits || 'metric');
    }
  }, [currentUser]);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await updateCurrentProfile({
      displayName,
      username,
      bio,
      equipment,
      preferredUnits,
    });
    if (res.success) {
      if (isStorageAllowed()) {
        setSaveStatus(lang === 'sk' ? 'Nastavenia boli úspešne uložené do lokálneho úložiska.' : 'Settings saved successfully.');
      } else {
        setSaveStatus(
          lang === 'sk'
            ? 'Zmeny platia len dočasne pre túto reláciu – keďže ste nesúhlasili s cookies, do prehliadača sa nič neuložilo.'
            : 'Applied temporarily for this session only (cookies/storage declined).'
        );
      }
      setTimeout(() => setSaveStatus(null), 5000);
    } else {
      setSaveStatus(lang === 'sk' ? `Chyba: ${res.error}` : `Error: ${res.error}`);
    }
  };

  const handleExportData = () => {
    const backup = {
      version: 1,
      exportedAt: new Date().toISOString(),
      profile: currentUser,
      academyProgress: getLocalAcademyProgress(),
      journalEntries: loadJournalEntries(),
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `orion-observatory-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        if (data && typeof data === 'object') {
          if (data.profile) {
            void updateCurrentProfile(data.profile);
          }
          if (isStorageAllowed() && data.academyProgress && Array.isArray(data.academyProgress.completedLessonIds)) {
            localStorage.setItem('orion_academy_completed', JSON.stringify(data.academyProgress.completedLessonIds));
            localStorage.setItem('orion_academy_quiz_scores', JSON.stringify(data.academyProgress.quizScores || {}));
          }
          if (data.journalEntries && Array.isArray(data.journalEntries)) {
            saveJournalEntries(data.journalEntries);
          }
          if (isStorageAllowed()) {
            setImportStatus(lang === 'sk' ? 'Dáta boli úspešne importované!' : 'Data successfully imported!');
            setTimeout(() => {
              setImportStatus(null);
              window.location.reload();
            }, 1500);
          } else {
            setImportStatus(
              lang === 'sk'
                ? 'Dáta boli načítané len dočasne v pamäti – keďže ste nesúhlasili s cookies, do prehliadača sa nič neuložilo.'
                : 'Data loaded in memory only (storage declined).'
            );
          }
        } else {
          throw new Error('Neplatný formát');
        }
      } catch {
        setImportStatus(lang === 'sk' ? 'Chyba: Neplatný súbor zálohy.' : 'Error: Invalid backup file.');
      }
    };
    reader.readAsText(file);
  };

  const handleConfirmClearData = () => {
    try {
      localStorage.clear();
    } catch {
      // ignore if storage blocked
    }
    setConfirmClear(false);
    setImportStatus('Lokálne údaje boli vymazané.');
    setTimeout(() => {
      window.location.reload();
    }, 600);
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface pt-24 pb-16">
      {/* Header & Local Storage Notice */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        <div className="bg-surface-container-low border border-outline-variant/30 rounded-3xl p-8 sm:p-10 shadow-xl flex flex-col gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
          
          <div className="flex flex-col gap-2 relative z-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-mono uppercase tracking-wider text-primary">
                {storageAllowed
                  ? 'Lokálne úložisko prehliadača (Súhlas udelený)'
                  : 'Režim bez ukladania (Cookies odmietnuté)'}
              </span>
            </div>
            <h1 className="font-headline-lg text-3xl sm:text-4xl text-on-surface">
              {lang === 'sk' ? 'Môj osobný vzdelávací a pozorovateľský panel' : 'My Personal Observatory & Learning Dashboard'}
            </h1>
            <p className="font-body-md text-on-surface-variant max-w-3xl leading-relaxed">
              {storageAllowed
                ? 'Všetky vaše údaje, pokrok v 100 lekciách Orion Academy a záznamy astronomických denníkov sú uložené výhradne vo vašom zariadení (localStorage). Nevyžaduje sa žiadne prihlasovanie ani účet.'
                : 'Keďže ste neudelili súhlas s cookies a lokálnym ukladaním, aplikácia do vášho prehliadača neukladá vôbec nič. Všetky úpravy existujú len v dočasnej pamäti do obnovenia alebo zatvorenia stránky.'}
            </p>
          </div>

          {/* Warning / Explanation Banner */}
          <div className={`border rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs ${
            storageAllowed
              ? 'bg-amber-500/10 border-amber-500/30 text-amber-200'
              : 'bg-error-container/25 border-error/40 text-on-surface'
          }`}>
            <div className="flex items-start gap-3.5">
              <span className={`material-symbols-outlined text-xl shrink-0 mt-0.5 ${storageAllowed ? 'text-amber-400' : 'text-error'}`}>
                {storageAllowed ? 'info' : 'block'}
              </span>
              <div className="flex flex-col gap-1">
                <strong className={`font-semibold text-sm ${storageAllowed ? 'text-amber-300' : 'text-error'}`}>
                  {storageAllowed ? 'Upozornenie o ukladaní dát' : 'Ukladanie do prehliadača je vypnuté'}
                </strong>
                <p className="text-on-surface-variant leading-relaxed">
                  {storageAllowed
                    ? 'Vaše údaje sú uložené iba v aktuálnom webovom prehliadači. Pri manuálnom vymazaní dát prehliadača sa môžu lokálne údaje stratiť. Odporúčame si pravidelne stiahnuť zálohu.'
                    : 'Do cookies, localStorage ani sessionStorage sa nič nezapisuje. Ak chcete, aby sa váš pokrok a denníky uložili medzi návštevami, môžete súhlas kedykoľvek povoliť.'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={openCookiePreferences}
              className="px-4 py-2.5 rounded-xl bg-surface-container-high hover:bg-surface-bright border border-outline-variant/40 text-on-surface font-title-md text-xs transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              Nastavenia cookies
            </button>
          </div>
        </div>
      </section>

      {/* 7 Key User Sections Grid */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-6">
        <h2 className="font-headline-sm text-xl text-on-surface flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">grid_view</span>
          {lang === 'sk' ? 'Prehľadné rozhranie vašich údajov' : 'Your Personal Overview Hub'}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {/* 1. Moja Orion Academy */}
          <div
            onClick={() => onNavigate('orion-academy')}
            className="group p-5 rounded-2xl bg-surface-container hover:bg-surface-container-high border border-outline-variant/30 hover:border-primary/50 transition-all cursor-pointer flex flex-col justify-between gap-4"
          >
            <div className="flex items-start justify-between">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">school</span>
              </div>
              <span className="text-xs font-mono text-primary font-bold">{completedCount}/100</span>
            </div>
            <div>
              <h3 className="font-title-md text-on-surface group-hover:text-primary transition-colors">
                Moja Orion Academy
              </h3>
              <p className="text-xs text-on-surface-variant mt-1">
                10 kurzov, 100 lekcií, interaktívne testy a praktické pozorovacie úlohy.
              </p>
            </div>
            <div className="flex items-center text-xs text-primary font-medium gap-1">
              <span>Otvoriť akadémiu</span>
              <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">arrow_forward</span>
            </div>
          </div>

          {/* 2. Moje astronomické denníky */}
          <div
            onClick={() => onNavigate('pozorovanie-astrofotografia', { observingSection: 'dennik' })}
            className="group p-5 rounded-2xl bg-surface-container hover:bg-surface-container-high border border-outline-variant/30 hover:border-primary/50 transition-all cursor-pointer flex flex-col justify-between gap-4"
          >
            <div className="flex items-start justify-between">
              <div className="w-10 h-10 rounded-xl bg-electric/10 text-electric flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">menu_book</span>
              </div>
              <span className="text-xs font-mono text-electric font-bold">{journalEntries.length} záznamov</span>
            </div>
            <div>
              <h3 className="font-title-md text-on-surface group-hover:text-electric transition-colors">
                Moje astronomické denníky
              </h3>
              <p className="text-xs text-on-surface-variant mt-1">
                Pozorovacie záznamy, objekty, vybavenie, seeing a podmienky noci.
              </p>
            </div>
            <div className="flex items-center text-xs text-electric font-medium gap-1">
              <span>Otvoriť denník</span>
              <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">arrow_forward</span>
            </div>
          </div>

          {/* 3. Môj pokrok */}
          <div
            onClick={() => onNavigate('orion-academy')}
            className="group p-5 rounded-2xl bg-surface-container hover:bg-surface-container-high border border-outline-variant/30 hover:border-primary/50 transition-all cursor-pointer flex flex-col justify-between gap-4"
          >
            <div className="flex items-start justify-between">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">insights</span>
              </div>
              <span className="text-xs font-mono text-amber-400 font-bold">{Math.round((completedCount / 100) * 100)} %</span>
            </div>
            <div>
              <h3 className="font-title-md text-on-surface group-hover:text-amber-300 transition-colors">
                Môj pokrok v štúdiu
              </h3>
              <p className="text-xs text-on-surface-variant mt-1">
                Priemerná úspešnosť testov: {avgQuizScore} %. Získané odznaky a úrovne.
              </p>
            </div>
            <div className="flex items-center text-xs text-amber-400 font-medium gap-1">
              <span>Zobraziť detaily</span>
              <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">arrow_forward</span>
            </div>
          </div>

          {/* 4. Moje obľúbené objekty */}
          <div
            onClick={() => onNavigate('encyklopedia')}
            className="group p-5 rounded-2xl bg-surface-container hover:bg-surface-container-high border border-outline-variant/30 hover:border-primary/50 transition-all cursor-pointer flex flex-col justify-between gap-4"
          >
            <div className="flex items-start justify-between">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">flare</span>
              </div>
              <span className="text-xs font-mono text-emerald-400 font-bold">1 006 objektov</span>
            </div>
            <div>
              <h3 className="font-title-md text-on-surface group-hover:text-emerald-300 transition-colors">
                Moje obľúbené objekty
              </h3>
              <p className="text-xs text-on-surface-variant mt-1">
                Encyklopédia hlbokého vesmíru, Messierov katalóg a pozorovacie ciele.
              </p>
            </div>
            <div className="flex items-center text-xs text-emerald-400 font-medium gap-1">
              <span>Do Encyklopédie</span>
              <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">arrow_forward</span>
            </div>
          </div>

          {/* 5. Vizuálny režim (Tmavý / Svetlý) */}
          <div
            onClick={() => window.dispatchEvent(new CustomEvent('orion-toggle-theme'))}
            className="group p-5 rounded-2xl bg-surface-container hover:bg-surface-container-high border border-outline-variant/30 hover:border-celestial-gold/50 transition-all cursor-pointer flex flex-col justify-between gap-4"
          >
            <div className="flex items-start justify-between">
              <div className="w-10 h-10 rounded-xl bg-celestial-gold/15 text-celestial-gold flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">
                  {typeof document !== 'undefined' && document.documentElement.classList.contains('light') ? 'dark_mode' : 'light_mode'}
                </span>
              </div>
              <span className="text-xs font-mono text-celestial-gold font-bold">
                {typeof document !== 'undefined' && document.documentElement.classList.contains('light') ? 'Svetlý režim' : 'Tmavý režim'}
              </span>
            </div>
            <div>
              <h3 className="font-title-md text-on-surface group-hover:text-celestial-gold transition-colors">
                Prepnúť vizuálny režim
              </h3>
              <p className="text-xs text-on-surface-variant mt-1">
                Okamžite prepnite medzi tmavou nočnou oblohou a svetlým režimom.
              </p>
            </div>
            <div className="flex items-center text-xs text-celestial-gold font-medium gap-1">
              <span>Prepnúť režim</span>
              <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">sync</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Settings & Data Management */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-8">
        {/* Settings Form */}
        <div className="bg-surface-container-low border border-outline-variant/30 rounded-3xl p-8 shadow-md flex flex-col gap-6">
          <h2 className="font-headline-sm text-xl text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">badge</span>
            {lang === 'sk' ? 'Osobné nastavenia profilu pozorovateľa' : 'Personal Observer Settings'}
          </h2>

          <form onSubmit={handleSaveSettings} className="flex flex-col gap-5">
            {saveStatus && (
              <div className="p-4 rounded-xl bg-primary/10 border border-primary/30 text-primary text-sm font-medium">
                {saveStatus}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-mono text-on-surface-variant uppercase tracking-wider">
                  {lang === 'sk' ? 'Zobrazované meno' : 'Display Name'}
                </label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="px-4 py-3 rounded-xl bg-surface-container-high border border-outline-variant/30 text-on-surface text-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-mono text-on-surface-variant uppercase tracking-wider">
                  {lang === 'sk' ? 'Identifikátor / Handle' : 'Username / Handle'}
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="px-4 py-3 rounded-xl bg-surface-container-high border border-outline-variant/30 text-on-surface text-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-mono text-on-surface-variant uppercase tracking-wider">
                {lang === 'sk' ? 'Vaša výbava (teleskop / optika)' : 'Your Equipment'}
              </label>
              <input
                type="text"
                value={equipment}
                onChange={(e) => setEquipment(e.target.value)}
                placeholder="napr. Bresser Spica 130/650 EQ3, triéder 10x50"
                className="px-4 py-3 rounded-xl bg-surface-container-high border border-outline-variant/30 text-on-surface text-sm focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-mono text-on-surface-variant uppercase tracking-wider">
                {lang === 'sk' ? 'Poznámka / O mne' : 'Bio'}
              </label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Krátky popis vášho pozorovateľského zamerania…"
                className="px-4 py-3 rounded-xl bg-surface-container-high border border-outline-variant/30 text-on-surface text-sm focus:outline-none focus:border-primary transition-colors resize-none"
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-primary text-on-primary font-title-md text-sm hover:bg-primary-container transition-colors cursor-pointer"
              >
                {lang === 'sk' ? 'Uložiť nastavenia do prehliadača' : 'Save Settings to Browser'}
              </button>
            </div>
          </form>
        </div>

        {/* Data Backup & Export / Import / Clear */}
        <div className="bg-surface-container-low border border-outline-variant/30 rounded-3xl p-8 shadow-md flex flex-col gap-6">
          <h2 className="font-headline-sm text-xl text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">settings_backup_restore</span>
            {lang === 'sk' ? 'Správa a záloha lokálnych údajov' : 'Local Data Management & Backup'}
          </h2>

          <p className="text-sm text-on-surface-variant leading-relaxed">
            {lang === 'sk'
              ? 'Svoje kompletné lokálne dáta (pokrok v 100 lekciách akadémie, skóre testov, astronomické denníky a nastavenia) si môžete kedykoľvek exportovať do štruktúrovaného JSON súboru, nahrať na iné zariadenie alebo vymazať.'
              : 'You can export all your local data to a JSON file, import to another browser, or clear it.'}
          </p>

          {importStatus && (
            <div className="p-4 rounded-xl bg-primary/10 border border-primary/30 text-primary text-sm font-medium">
              {importStatus}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-4 pt-2">
            {/* 5. Exportovať moje údaje */}
            <button
              type="button"
              onClick={handleExportData}
              className="px-5 py-3 rounded-xl bg-surface-container-high border border-outline-variant/40 hover:border-primary text-on-surface font-title-md text-sm transition-colors cursor-pointer flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">download</span>
              <span>{lang === 'sk' ? 'Exportovať moje údaje' : 'Export My Data'}</span>
            </button>

            {/* 6. Importovať moje údaje */}
            <label className="px-5 py-3 rounded-xl bg-surface-container-high border border-outline-variant/40 hover:border-primary text-on-surface font-title-md text-sm transition-colors cursor-pointer flex items-center gap-2">
              <span className="material-symbols-outlined text-base" aria-hidden="true">upload</span>
              <span>{lang === 'sk' ? 'Importovať moje údaje' : 'Import My Data'}</span>
              <input type="file" accept=".json" onChange={handleImportData} className="hidden" />
            </label>

            {/* 7. Vymazať moje lokálne údaje (dvojkrokové potvrdenie bez window.confirm) */}
            {!confirmClear ? (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="px-5 py-3 rounded-xl bg-red-500/10 border border-red-500/30 hover:bg-red-500/20 text-red-300 font-title-md text-sm transition-colors cursor-pointer flex items-center gap-2 ml-auto"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">delete_forever</span>
                <span>{lang === 'sk' ? 'Vymazať moje lokálne údaje' : 'Clear My Local Data'}</span>
              </button>
            ) : (
              <div className="ml-auto flex flex-wrap items-center gap-2.5 bg-red-500/10 border border-red-500/40 rounded-xl px-4 py-2.5">
                <span className="text-xs text-red-200 font-medium">
                  Natrvalo vymazať všetky lokálne dáta?
                </span>
                <button
                  type="button"
                  onClick={handleConfirmClearData}
                  className="px-3.5 py-1.5 rounded-lg bg-red-500 text-white text-xs font-semibold hover:bg-red-600 transition-colors cursor-pointer"
                >
                  Áno, vymazať
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="px-3.5 py-1.5 rounded-lg bg-surface-container-high text-on-surface text-xs font-medium hover:bg-surface-bright transition-colors cursor-pointer"
                >
                  Zrušiť
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
