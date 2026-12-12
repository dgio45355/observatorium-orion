import React, { useMemo, useState } from 'react';
import { COSMIC_ATLAS_OBJECTS } from '../../data/academy/cosmicAtlasData';
import { pickText } from '../../data/academy/i18n';
import {
  AcademyLanguage,
  AcademySectionId,
  CosmicAtlasObject,
  DiscoveryObjectRecord,
  JournalObservationEntry,
} from '../../types/academy';
import { askOrionAiStream } from '../../utils/aiAssistant';
import { OrionMarkdownRenderer } from '../ai/OrionMarkdownRenderer';

/* ---------------- 1. ASTRONOMICKÝ DENNÍK ---------------- */

interface AcademyJournalSectionProps {
  language: AcademyLanguage;
  entries: JournalObservationEntry[];
  onSaveEntry: (entry: Omit<JournalObservationEntry, 'createdAtIso'> & { createdAtIso?: string }) => void;
  onDeleteEntry: (id: string) => void;
  onOpenObservatory: () => void;
}

function resizeImageFileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Chyba čítania obrázka.'));
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 720;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result || ''));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.onerror = () => reject(new Error('Neplatný obrazový formát.'));
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  });
}

export function AcademyJournalSection({
  language,
  entries,
  onSaveEntry,
  onDeleteEntry,
  onOpenObservatory,
}: AcademyJournalSectionProps) {
  const isEn = language === 'en';
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [objectName, setObjectName] = useState('');
  const [objectCategory, setObjectCategory] = useState('Mesiac / Planéty');
  const [observedAtIso, setObservedAtIso] = useState(() => new Date().toISOString().slice(0, 16));
  const [instrumentName, setInstrumentName] = useState('Bresser Spica 130/650 EQ3');
  const [eyepieceOrSensor, setEyepieceOrSensor] = useState('20 mm okulár');
  const [magnificationOrExposure, setMagnificationOrExposure] = useState('32.5×');
  const [seeingScale, setSeeingScale] = useState(3);
  const [bortleClass, setBortleClass] = useState(4);
  const [notes, setNotes] = useState('');
  const [photoDataUrl, setPhotoDataUrl] = useState<string | undefined>(undefined);
  const [formError, setFormError] = useState<string | null>(null);
  const [evaluatingId, setEvaluatingId] = useState<string | null>(null);

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setObjectName('');
    setObjectCategory('Mesiac / Planéty');
    setObservedAtIso(new Date().toISOString().slice(0, 16));
    setInstrumentName('Bresser Spica 130/650 EQ3');
    setEyepieceOrSensor('20 mm okulár');
    setMagnificationOrExposure('32.5×');
    setSeeingScale(3);
    setBortleClass(4);
    setNotes('');
    setPhotoDataUrl(undefined);
    setFormError(null);
  };

  const handleLoadIntoForm = (entry: JournalObservationEntry) => {
    setEditingId(entry.id);
    setTitle(entry.title);
    setObjectName(entry.objectName);
    setObjectCategory(entry.objectCategory);
    setObservedAtIso(entry.observedAtIso.slice(0, 16));
    setInstrumentName(entry.instrumentName);
    setEyepieceOrSensor(entry.eyepieceOrSensor);
    setMagnificationOrExposure(entry.magnificationOrExposure);
    setSeeingScale(entry.seeingScale);
    setBortleClass(entry.bortleClass);
    setNotes(entry.notes);
    setPhotoDataUrl(entry.photoDataUrl);
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const scaled = await resizeImageFileToDataUrl(file);
      setPhotoDataUrl(scaled);
      setFormError(null);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Obrázok sa nepodarilo spracovať.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !objectName.trim()) {
      setFormError(
        isEn
          ? 'Please enter both an observation title and target object name.'
          : 'Zadajte prosím názov pozorovania aj názov pozorovaného objektu.'
      );
      return;
    }
    setFormError(null);
    const existing = editingId ? entries.find((x) => x.id === editingId) : undefined;
    onSaveEntry({
      id: editingId || `log-${Date.now()}`,
      title: title.trim(),
      objectName: objectName.trim(),
      objectCategory,
      observedAtIso: observedAtIso || new Date().toISOString(),
      instrumentName: instrumentName.trim() || 'Bresser Spica 130/650 EQ3',
      eyepieceOrSensor: eyepieceOrSensor.trim() || '20 mm',
      magnificationOrExposure: magnificationOrExposure.trim() || '32.5×',
      seeingScale,
      bortleClass,
      weatherSummary: `Seeing ${seeingScale}/5, Bortle ${bortleClass}`,
      notes: notes.trim() || 'Záznam bez doplňujúcej poznámky.',
      photoDataUrl,
      aiEvaluation: existing?.aiEvaluation,
      createdAtIso: existing?.createdAtIso,
    });
    resetForm();
  };

  const handleAiEvaluate = async (entry: JournalObservationEntry) => {
    if (evaluatingId) return;
    setEvaluatingId(entry.id);
    try {
      const evalPrompt = isEn
        ? `Evaluate this amateur astronomical observing log honestly and concisely (max 6 sentences, give practical optical feedback):\nObject: ${entry.objectName} (${entry.objectCategory})\nInstrument: ${entry.instrumentName}, ${entry.eyepieceOrSensor}, ${entry.magnificationOrExposure}\nSky: Seeing ${entry.seeingScale}/5, Bortle ${entry.bortleClass}\nNotes: ${entry.notes}`
        : `Stručne a odborne posúď tento pozorovací zápis študenta (max. 6 viet, uveď konkrétny tip pre optiku a ďalšie pozorovanie):\nObjekt: ${entry.objectName} (${entry.objectCategory})\nPrístroj: ${entry.instrumentName}, ${entry.eyepieceOrSensor}, ${entry.magnificationOrExposure}\nPodmienky: Seeing ${entry.seeingScale}/5, Bortle ${entry.bortleClass}\nPoznámky: ${entry.notes}`;

      const res = await askOrionAiStream({
        prompt: evalPrompt,
        mode: 'observer',
        depth: 'detailed',
      });
      if (res?.text) {
        onSaveEntry({
          ...entry,
          aiEvaluation: res.text,
        });
      }
    } catch {
      // keep existing entry untouched if offline
    } finally {
      setEvaluatingId(null);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-[#0D1323] rounded-2xl border border-slate-800 p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1 max-w-2xl">
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-semibold">
            {isEn ? 'Field Notes & Observing Portfolio' : 'Osobný astronomický denník'}
          </span>
          <h2 className="font-headline-md text-2xl text-white">
            {isEn ? 'Astronomical Observing Journal' : 'Denník pozorovaní & astrofotografií'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            {isEn
              ? 'Log real nights at Arnutovce or Virtual Observatory sessions with optics, sky conditions, local photos, Orion AI review, and PDF printing.'
              : 'Zaznamenávajte si reálne pozorovacie noci aj simulácie z Virtuálneho observatória, vrátane použitej optiky, seeingu, vlastných fotografií, vyhodnotenia Orion AI a tlače do PDF.'}
          </p>
        </div>

        <div className="no-print flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onOpenObservatory}
            className="px-3.5 py-2 rounded-xl bg-slate-900 border border-sky-500/40 text-sky-300 text-xs font-semibold cursor-pointer"
          >
            {isEn ? 'Log from Virtual Observatory' : 'Prevziať z Virtuálneho observatória'}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-3.5 py-2 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-200 text-xs font-semibold cursor-pointer"
          >
            {isEn ? 'Print / Save PDF' : 'Tlačiť / PDF denník'}
          </button>
        </div>
      </div>

      {/* Add / Edit Observation Form */}
      <form
        onSubmit={handleSubmit}
        className="no-print bg-[#0D1323] rounded-2xl border border-slate-800 p-6 flex flex-col gap-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-title-md text-base text-white font-semibold">
            {editingId
              ? isEn
                ? 'Edit Observation Entry'
                : 'Upraviť záznam v denníku'
              : isEn
              ? 'New Observation Log Entry'
              : 'Pridať nové pozorovanie do denníka'}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs text-slate-400 hover:text-white cursor-pointer"
            >
              {isEn ? 'Cancel edit' : 'Zrušiť úpravu'}
            </button>
          )}
        </div>

        {formError && (
          <div role="alert" className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs">
            {formError}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <label className="flex flex-col gap-1 text-slate-300 font-mono">
            {isEn ? 'Log Title *' : 'Názov pozorovania *'}
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={isEn ? 'e.g. Sharp Cassini Division at Dusk' : 'napr. Ostré prstence Saturnu nad Spiši'}
              className="bg-[#060913] border border-slate-700 rounded-xl px-3 py-2 text-sm text-white"
            />
          </label>
          <label className="flex flex-col gap-1 text-slate-300 font-mono">
            {isEn ? 'Target Object *' : 'Pozorovaný objekt *'}
            <input
              type="text"
              value={objectName}
              onChange={(e) => setObjectName(e.target.value)}
              placeholder={isEn ? 'e.g. Saturn, M42, Moon' : 'napr. Saturn, M42 Orión, Kráter Tycho'}
              className="bg-[#060913] border border-slate-700 rounded-xl px-3 py-2 text-sm text-white"
            />
          </label>
          <label className="flex flex-col gap-1 text-slate-300 font-mono">
            {isEn ? 'Object Category' : 'Kategória objektu'}
            <select
              value={objectCategory}
              onChange={(e) => setObjectCategory(e.target.value)}
              className="bg-[#060913] border border-slate-700 rounded-xl px-3 py-2 text-sm text-white"
            >
              <option value="Mesiac / Planéty">Mesiac / Planéty</option>
              <option value="Hmloviny a galaxie (Deep-Sky)">Hmloviny a galaxie (Deep-Sky)</option>
              <option value="Hviezdy a dvojhviezdy">Hviezdy a dvojhviezdy</option>
              <option value="Slnko (iba s ISO filtrom!)">Slnko (iba s certifikovaným filtrom)</option>
              <option value="Meteory / Kométy / Družice">Meteory / Kométy / Družice</option>
              <option value="Virtuálne observatórium">Virtuálne observatórium (simulácia)</option>
            </select>
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <label className="flex flex-col gap-1 text-slate-300 font-mono">
            {isEn ? 'Instrument' : 'Prístroj / Ďalekohľad'}
            <input
              type="text"
              value={instrumentName}
              onChange={(e) => setInstrumentName(e.target.value)}
              className="bg-[#060913] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
            />
          </label>
          <label className="flex flex-col gap-1 text-slate-300 font-mono">
            {isEn ? 'Eyepiece / Camera' : 'Okulár / Snímač'}
            <input
              type="text"
              value={eyepieceOrSensor}
              onChange={(e) => setEyepieceOrSensor(e.target.value)}
              className="bg-[#060913] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
            />
          </label>
          <label className="flex flex-col gap-1 text-slate-300 font-mono">
            {isEn ? 'Magnification / Exposure' : 'Zväčšenie / Expozícia'}
            <input
              type="text"
              value={magnificationOrExposure}
              onChange={(e) => setMagnificationOrExposure(e.target.value)}
              className="bg-[#060913] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
            />
          </label>
          <label className="flex flex-col gap-1 text-slate-300 font-mono">
            {isEn ? 'Date & Time' : 'Dátum a čas'}
            <input
              type="datetime-local"
              value={observedAtIso}
              onChange={(e) => setObservedAtIso(e.target.value)}
              className="bg-[#060913] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <label className="flex flex-col gap-1 text-slate-300 font-mono">
            Seeing (1 = roztrasený, 5 = výborný): {seeingScale}/5
            <input
              type="range"
              min={1}
              max={5}
              value={seeingScale}
              onChange={(e) => setSeeingScale(Number(e.target.value))}
              className="accent-amber-400"
            />
          </label>
          <label className="flex flex-col gap-1 text-slate-300 font-mono">
            Bortle tma oblohy (1 = najtmavšia, 9 = mesto): {bortleClass}
            <input
              type="range"
              min={1}
              max={9}
              value={bortleClass}
              onChange={(e) => setBortleClass(Number(e.target.value))}
              className="accent-sky-400"
            />
          </label>
        </div>

        <label className="flex flex-col gap-1 text-xs text-slate-300 font-mono">
          {isEn ? 'Observing Notes & Details Seen' : 'Poznámky z pozorovania (detaily, kontrast, kresba)'}
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={
              isEn
                ? 'Describe cloud belts, terminator craters, star cluster concentration, or atmospheric steadiness…'
                : 'Popíšte viditeľné detaily na povrchu, tvar hmloviny, farby dvojhviezdy alebo vplyv seeingu…'
            }
            className="bg-[#060913] border border-slate-700 rounded-xl p-3 text-sm text-white"
          />
        </label>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800/80">
          <div className="flex items-center gap-3">
            <label className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-sky-400 text-xs font-semibold text-slate-200 cursor-pointer">
              {isEn ? 'Attach Photo / Sketch' : 'Priložiť fotku / náčrt'}
              <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
            </label>
            {photoDataUrl && (
              <div className="flex items-center gap-2">
                <img src={photoDataUrl} alt="Náhľad snímky" className="w-10 h-10 rounded object-cover border border-slate-700" />
                <button
                  type="button"
                  onClick={() => setPhotoDataUrl(undefined)}
                  className="text-xs text-rose-300 hover:underline cursor-pointer"
                >
                  {isEn ? 'Remove' : 'Odstrániť'}
                </button>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#060913] font-bold text-xs cursor-pointer"
          >
            {editingId
              ? isEn
                ? 'Update Entry'
                : 'Uložiť zmeny záznamu'
              : isEn
              ? 'Save Observation (+25 XP)'
              : 'Zapísať do denníka (+25 XP)'}
          </button>
        </div>
      </form>

      {/* Journal Entries List */}
      <div className="flex flex-col gap-4">
        {entries.length === 0 ? (
          <div className="bg-[#0D1323] rounded-2xl border border-slate-800 p-8 text-center text-sm text-slate-400">
            {isEn
              ? 'Your observing journal is empty. Add your first observation above or save a simulated target from the Virtual Observatory.'
              : 'Váš Astronomický denník je zatiaľ prázdny. Pridajte prvý záznam formulárom vyššie alebo jedným kliknutím z Virtuálneho observatória.'}
          </div>
        ) : (
          entries.map((entry) => (
            <article
              key={entry.id}
              className="print-rules-card bg-[#0D1323] rounded-2xl border border-slate-800 p-5 flex flex-col gap-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-amber-300">
                    <span>{entry.objectCategory}</span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.observedAtIso.slice(0, 16).replace('T', ' ')}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-sky-300">{entry.weatherSummary}</span>
                  </div>
                  <h3 className="font-title-md text-lg text-white font-semibold mt-1">
                    {entry.title} — <span className="text-amber-300">{entry.objectName}</span>
                  </h3>
                  <div className="text-xs font-mono text-slate-400 mt-0.5">
                    {entry.instrumentName} · {entry.eyepieceOrSensor} · {entry.magnificationOrExposure}
                  </div>
                </div>

                <div className="no-print flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={evaluatingId === entry.id}
                    onClick={() => void handleAiEvaluate(entry)}
                    className="px-3 py-1.5 rounded-lg bg-sky-500/15 border border-sky-500/40 text-sky-200 text-xs font-semibold cursor-pointer disabled:opacity-50"
                  >
                    {evaluatingId === entry.id
                      ? isEn
                        ? 'Reviewing…'
                        : 'Vyhodnocujem…'
                      : isEn
                      ? 'Evaluate with Orion AI'
                      : 'Vyhodnotiť cez Orion AI'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLoadIntoForm(entry)}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 text-xs cursor-pointer"
                  >
                    {isEn ? 'Edit' : 'Upraviť'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteEntry(entry.id)}
                    aria-label={`Zmazať záznam ${entry.title}`}
                    className="px-3 py-1.5 rounded-lg bg-rose-500/10 border border-rose-500/35 text-rose-300 text-xs cursor-pointer"
                  >
                    {isEn ? 'Delete' : 'Zmazať'}
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                {entry.photoDataUrl && (
                  <img
                    src={entry.photoDataUrl}
                    alt={`Pozorovanie: ${entry.objectName}`}
                    className="w-full sm:w-44 h-36 object-cover rounded-xl border border-slate-700 shrink-0"
                  />
                )}
                <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-line">
                  {entry.notes}
                </p>
              </div>

              {entry.aiEvaluation && (
                <div className="bg-[#060913] p-4 rounded-xl border border-sky-500/30 flex flex-col gap-1.5">
                  <span className="text-[11px] font-mono text-sky-300 font-semibold uppercase">
                    {isEn ? 'Orion AI Observing Review' : 'Odborné vyhodnotenie Orion AI'}
                  </span>
                  <OrionMarkdownRenderer text={entry.aiEvaluation} compact />
                </div>
              )}
            </article>
          ))
        )}
      </div>
    </div>
  );
}

/* ---------------- 2. OSOBNÁ ZBIERKA OBJAVOV ---------------- */

interface AcademyCollectionSectionProps {
  language: AcademyLanguage;
  discoveries: DiscoveryObjectRecord[];
  collectedObjectIds: string[];
  onUpdateNotes: (objectId: string, notes: string) => void;
  onCollectAtlasObject: (obj: CosmicAtlasObject) => void;
  onNavigateSection: (section: AcademySectionId) => void;
}

export function AcademyCollectionSection({
  language,
  discoveries,
  collectedObjectIds,
  onUpdateNotes,
  onCollectAtlasObject,
  onNavigateSection,
}: AcademyCollectionSectionProps) {
  const isEn = language === 'en';
  const [filterCat, setFilterCat] = useState<string>('all');
  const [editingNotesId, setEditingNotesId] = useState<string | null>(null);
  const [draftNotes, setDraftNotes] = useState('');

  const categories = useMemo(() => {
    const set = new Set<string>(['all']);
    for (const d of discoveries) set.add(d.category);
    return Array.from(set);
  }, [discoveries]);

  const filteredDiscoveries = useMemo(
    () =>
      filterCat === 'all'
        ? discoveries
        : discoveries.filter((d) => d.category === filterCat),
    [discoveries, filterCat]
  );

  const undiscoveredPreview = useMemo(
    () => COSMIC_ATLAS_OBJECTS.filter((o) => !collectedObjectIds.includes(o.id)).slice(0, 4),
    [collectedObjectIds]
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-[#0D1323] rounded-2xl border border-slate-800 p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1 max-w-2xl">
          <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-semibold">
            {isEn ? 'Personal Cosmic Specimen Archive' : 'Osobný archív objavených telies'}
          </span>
          <h2 className="font-headline-md text-2xl text-white">
            {isEn ? 'Discovery Collection' : 'Zbierka vesmírnych objavov'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            {isEn
              ? 'Every object collected from the 3D Universe Atlas, Virtual Observatory, or Planets stays archived here with scientific metrics, discovery date, and your field notes.'
              : 'Každý objekt objavený v 3D Atlase vesmíru alebo cez Virtuálne observatórium sa uloží do vašej zbierky s overenými údajmi, dátumom objavu a osobnými poznámkami.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 items-center">
          <div className="bg-[#060913] px-4 py-2.5 rounded-xl border border-slate-800 text-xs font-mono text-slate-200 tabular-nums">
            {isEn ? 'Collected:' : 'Objavené:'}{' '}
            <strong className="text-amber-300 text-base">{discoveries.length}</strong> /{' '}
            {COSMIC_ATLAS_OBJECTS.length}
          </div>
          <button
            type="button"
            onClick={() => onNavigateSection('universe-atlas')}
            className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#060913] font-bold text-xs cursor-pointer"
          >
            {isEn ? 'Explore 3D Atlas →' : 'Otvoriť 3D Atlas →'}
          </button>
        </div>
      </div>

      {categories.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCat(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono border cursor-pointer ${
                filterCat === cat
                  ? 'bg-sky-500/20 border-sky-400 text-sky-200 font-semibold'
                  : 'bg-[#0D1323] border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {cat === 'all' ? (isEn ? 'All Objects' : 'Všetky kategórie') : cat}
            </button>
          ))}
        </div>
      )}

      {filteredDiscoveries.length === 0 ? (
        <div className="bg-[#0D1323] rounded-2xl border border-slate-800 p-8 flex flex-col items-center gap-4 text-center">
          <p className="text-sm text-slate-300 max-w-xl">
            {isEn
              ? 'You have not collected any cosmic objects yet. Open the 3D Universe Atlas or Virtual Observatory to inspect celestial objects and add them to your archive.'
              : 'Zatiaľ ste si nepridali žiadny objekt do zbierky. Navštívte 3D Atlas vesmíru alebo Virtuálne observatórium a kliknite na „+ Pridať do zbierky“.'}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => onNavigateSection('universe-atlas')}
              className="px-4 py-2 rounded-xl bg-amber-500 text-[#060913] font-bold text-xs cursor-pointer"
            >
              {isEn ? 'Launch 3D Universe Atlas' : 'Spustiť 3D Atlas vesmíru'}
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('observatory')}
              className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sky-200 text-xs font-semibold cursor-pointer"
            >
              {isEn ? 'Launch Virtual Observatory' : 'Spustiť Virtuálne observatórium'}
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDiscoveries.map((disc) => {
            const atlasMatch = COSMIC_ATLAS_OBJECTS.find((o) => o.id === disc.objectId);
            const isEditing = editingNotesId === disc.objectId;

            return (
              <article
                key={disc.objectId}
                className="bg-[#0D1323] rounded-2xl border border-slate-800 p-5 flex flex-col justify-between gap-3"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span className="text-amber-300 uppercase">{disc.category}</span>
                    <span className="text-slate-400">
                      {new Date(disc.discoveredAtIso || disc.collectedAtIso || Date.now()).toLocaleDateString('sk-SK')} · {atlasMatch?.sourceLabel || 'Observatórium Orion'}
                    </span>
                  </div>
                  <h3 className="font-title-md text-lg text-white font-semibold">
                    {atlasMatch ? pickText(atlasMatch.name, language) : (isEn ? disc.nameEn : disc.nameSk)}
                  </h3>
                  {(disc.distanceLabel || atlasMatch) && (
                    <div className="text-xs font-mono text-sky-300">
                      {isEn ? 'Distance:' : 'Vzdialenosť:'}{' '}
                      {disc.distanceLabel || (atlasMatch ? pickText(atlasMatch.distanceLabel, language) : '')}
                    </div>
                  )}
                  {atlasMatch && (
                    <div className="text-[11px] font-mono text-slate-400">
                      {pickText(atlasMatch.sizeLabel, language)} · {atlasMatch.sourceLabel}
                    </div>
                  )}
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {atlasMatch
                      ? pickText(atlasMatch.summary, language)
                      : (isEn ? disc.summaryEn : disc.summarySk) || ''}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex flex-col gap-2">
                  <span className="text-[11px] font-mono text-slate-400">
                    {isEn ? 'Personal Field Notes:' : 'Osobné poznámky k objektu:'}
                  </span>
                  {isEditing ? (
                    <div className="flex flex-col gap-2">
                      <textarea
                        rows={2}
                        value={draftNotes}
                        onChange={(e) => setDraftNotes(e.target.value)}
                        className="bg-[#060913] border border-slate-700 rounded-lg p-2 text-xs text-white"
                      />
                      <div className="flex gap-2 justify-end">
                        <button
                          type="button"
                          onClick={() => setEditingNotesId(null)}
                          className="text-xs text-slate-400 cursor-pointer"
                        >
                          {isEn ? 'Cancel' : 'Zrušiť'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onUpdateNotes(disc.objectId, draftNotes);
                            setEditingNotesId(null);
                          }}
                          className="px-3 py-1 rounded-lg bg-amber-500 text-[#060913] font-bold text-xs cursor-pointer"
                        >
                          {isEn ? 'Save Notes' : 'Uložiť'}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs text-slate-200 italic">
                        {disc.personalNotes || (isEn ? 'No personal notes yet.' : 'Zatiaľ bez poznámky.')}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingNotesId(disc.objectId);
                          setDraftNotes(disc.personalNotes || '');
                        }}
                        className="text-xs text-sky-300 hover:underline shrink-0 cursor-pointer"
                      >
                        {isEn ? 'Edit' : 'Upraviť'}
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Quick suggestions of remaining objects in the Atlas */}
      {undiscoveredPreview.length > 0 && (
        <div className="bg-[#0D1323] rounded-2xl border border-slate-800 p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-title-md text-sm font-semibold text-white">
              {isEn ? 'Featured Atlas Objects to Discover' : 'Odporúčané objekty z 3D Atlasu na pridanie'}
            </h3>
            <button
              type="button"
              onClick={() => onNavigateSection('universe-atlas')}
              className="text-xs text-amber-300 hover:underline cursor-pointer"
            >
              {isEn ? 'See all 12 cosmic scales →' : 'Všetkých 12 vesmírnych škál →'}
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {undiscoveredPreview.map((obj) => (
              <div
                key={obj.id}
                className="bg-[#060913] p-3.5 rounded-xl border border-slate-800 flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="text-[11px] font-mono text-slate-400">{obj.designation}</div>
                  <div className="text-sm font-semibold text-white">{pickText(obj.name, language)}</div>
                  <div className="text-[11px] text-sky-300 font-mono">{pickText(obj.distanceLabel, language)}</div>
                </div>
                <button
                  type="button"
                  onClick={() => onCollectAtlasObject(obj)}
                  className="w-full py-1.5 rounded-lg bg-slate-900 border border-amber-500/40 text-amber-200 hover:bg-amber-500 hover:text-[#060913] text-xs font-semibold cursor-pointer transition-colors"
                >
                  {isEn ? '+ Add to Collection' : '+ Pridať do zbierky'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
