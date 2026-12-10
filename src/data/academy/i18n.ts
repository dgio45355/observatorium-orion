import { AcademyLanguage, LocalizedText } from '../../types/academy';

export interface AcademyLanguageDefinition {
  code: AcademyLanguage;
  nativeName: string;
  labelSk: string;
  flagLabel: string;
  isDefault?: boolean;
}

const LANGUAGE_REGISTRY: AcademyLanguageDefinition[] = [
  { code: 'sk', nativeName: 'Slovenčina', labelSk: 'Slovenčina (predvolený)', flagLabel: 'SK', isDefault: true },
  { code: 'cs', nativeName: 'Čeština', labelSk: 'Čeština', flagLabel: 'CZ' },
  { code: 'en', nativeName: 'English', labelSk: 'Angličtina', flagLabel: 'EN' },
  { code: 'de', nativeName: 'Deutsch', labelSk: 'Nemčina', flagLabel: 'DE' },
  { code: 'pl', nativeName: 'Polski', labelSk: 'Poľština', flagLabel: 'PL' },
];

export function getAvailableAcademyLanguages(): AcademyLanguageDefinition[] {
  return [...LANGUAGE_REGISTRY];
}

export function registerAcademyLanguage(def: AcademyLanguageDefinition): void {
  if (!LANGUAGE_REGISTRY.some((l) => l.code === def.code)) {
    LANGUAGE_REGISTRY.push(def);
  }
}

export function pickText(text: Partial<LocalizedText> | undefined, lang: AcademyLanguage): string {
  if (!text) return '';
  const map = text as Record<string, string | undefined>;
  return map[lang] || text.sk || text.en || '';
}

export type AcademyUiDict = Record<string, LocalizedText>;

export const ACADEMY_UI: AcademyUiDict = {
  academyBrand: {
    sk: 'AKADÉMIA ORION',
    cs: 'AKADEMIE ORION',
    en: 'ORION ACADEMY',
    de: 'ORION AKADEMIE',
    pl: 'AKADEMIA ORION',
  },
  academySubtitle: {
    sk: 'Digitálna astronomická škola, virtuálne vedecké laboratórium a študijný systém Observatória Orion – Arnutovce',
    cs: 'Digitální astronomická škola, virtuální vědecká laboratoř a studijní systém Observatoře Orion – Arnutovce',
    en: 'Digital astronomy school, virtual science laboratory, and study platform of Orion Observatory – Arnutovce',
    de: 'Digitale Astronomieschule, virtuelles Wissenschaftslabor und Studienplattform des Observatoriums Orion – Arnutovce',
    pl: 'Cyfrowa szkoła astronomiczna, wirtualne laboratorium naukowe i system nauki Obserwatorium Orion – Arnutovce',
  },
  privacyBannerAccepted: {
    sk: 'Lokálne ukladanie povolené (bez účtov a bez Orion ID)',
    cs: 'Lokální ukládání povoleno (bez účtů a bez Orion ID)',
    en: 'Local device storage enabled (no accounts, no Orion ID)',
    de: 'Lokale Speicherung aktiviert (ohne Konten und ohne Orion-ID)',
    pl: 'Lokalny zapis włączony (bez kont i bez Orion ID)',
  },
  privacyBannerTemporary: {
    sk: 'Dočasný režim bez ukladania · súhlas s cookies/úložiskom nebol udelený',
    cs: 'Dočasný režim bez ukládání · souhlas s cookies/úložištěm nebyl udělen',
    en: 'Temporary session mode · nothing is saved without storage consent',
    de: 'Temporärer Sitzungsmodus · ohne Einwilligung wird nichts gespeichert',
    pl: 'Tryb tymczasowy bez zapisu · brak zgody na pamięć lokalną',
  },
  nav_overview: { sk: 'Prehľad akadémie', cs: 'Přehled akademie', en: 'Academy Overview', de: 'Akademie-Übersicht', pl: 'Przegląd akademii' },
  nav_planetarium_3d: { sk: 'Digitálne planetárium 3D', cs: 'Digitální planetárium 3D', en: 'Digital Planetarium 3D', de: 'Digitales Planetarium 3D', pl: 'Cyfrowe Planetarium 3D' },
  nav_knowledge_map: { sk: 'Mapa vedomostí', cs: 'Mapa znalostí', en: 'Knowledge Map', de: 'Wissenskarte', pl: 'Mapa wiedzy' },
  nav_universe_map: { sk: 'Mapa vesmíru 2D/3D', cs: 'Mapa vesmíru 2D/3D', en: 'Universe Map 2D/3D', de: 'Universum-Karte 2D/3D', pl: 'Mapa wszechświata 2D/3D' },
  nav_fields: { sk: 'Študijné odbory', cs: 'Studijní obory', en: 'Study Fields', de: 'Studienbereiche', pl: 'Kierunki studiów' },
  nav_courses: { sk: 'Kurzy a misie', cs: 'Kurzy a mise', en: 'Courses & Missions', de: 'Kurse & Missionen', pl: 'Kursy i misje' },
  nav_my_study: { sk: 'Moje štúdium', cs: 'Moje studium', en: 'My Study', de: 'Mein Studium', pl: 'Moja nauka' },
  nav_exams: { sk: 'Testy a skúšky (75 %)', cs: 'Testy a zkoušky (75 %)', en: 'Tests & Exams (75%)', de: 'Tests & Prüfungen (75 %)', pl: 'Testy i egzaminy (75 %)' },
  nav_lab: { sk: '4 prepojené laboratóriá', cs: '4 propojené laboratoře', en: '4 Connected Labs', de: '4 Verbundene Labore', pl: '4 Połączone laboratoria' },
  nav_practical: { sk: 'Praktické úlohy', cs: 'Praktické úkoly', en: 'Practical Tasks', de: 'Praktische Aufgaben', pl: 'Zadania praktyczne' },
  nav_library: { sk: 'Vedecká knižnica', cs: 'Vědecká knihovna', en: 'Science Library', de: 'Wissenschaftliche Bibliothek', pl: 'Biblioteka naukowa' },
  nav_ai_teacher: { sk: 'Orion AI Učiteľ', cs: 'Orion AI Učitel', en: 'Orion AI Teacher', de: 'Orion KI-Lehrer', pl: 'Nauczyciel Orion AI' },
  nav_projects: { sk: 'Vedecké projekty', cs: 'Vědecké projekty', en: 'Science Projects', de: 'Forschungsprojekte', pl: 'Projekty naukowe' },
  nav_certificates: { sk: 'Certifikáty', cs: 'Certifikáty', en: 'Certificates', de: 'Zertifikate', pl: 'Certyfikaty' },
  nav_achievements: { sk: 'Úspechy a štatistiky', cs: 'Úspěchy a statistiky', en: 'Achievements & Stats', de: 'Erfolge & Statistiken', pl: 'Osiągnięcia i statystyki' },
  nav_settings: { sk: 'Nastavenia a záloha', cs: 'Nastavení a záloha', en: 'Settings & Backup', de: 'Einstellungen & Backup', pl: 'Ustawienia i kopia' },

  depth_basic: { sk: 'Základná úroveň', cs: 'Základní úroveň', en: 'Basic Level', de: 'Basisstufe', pl: 'Poziom podstawowy' },
  depth_extended: { sk: 'Rozšírená úroveň', cs: 'Rozšířená úroveň', en: 'Extended Level', de: 'Erweiterte Stufe', pl: 'Poziom rozszerzony' },
  depth_expert: { sk: 'Odborná úroveň', cs: 'Odborná úroveň', en: 'Expert Level', de: 'Expertenstufe', pl: 'Poziom ekspercki' },

  certificateDisclaimer: {
    sk: 'Interný vzdelávací certifikát projektu Observatórium Orion – Arnutovce. Nejde o štátom akreditované vzdelanie ani o vysokoškolský titul.',
    cs: 'Interní vzdělávací certifikát projektu Observatoř Orion – Arnutovce. Nejedná se o státem akreditované vzdělání ani vysokoškolský titul.',
    en: 'Internal educational certificate of Orion Observatory – Arnutovce. This is not state-accredited education or a university degree.',
    de: 'Internes Bildungszertifikat des Projekts Observatorium Orion – Arnutovce. Kein staatlich akkreditierter Abschluss oder Hochschulgrad.',
    pl: 'Wewnętrzny certyfikat edukacyjny projektu Obserwatorium Orion – Arnutovce. Nie jest to wykształcenie akredytowane przez państwo ani stopień naukowy.',
  },
  languageBadgePrefix: {
    sk: 'Jazyk',
    cs: 'Jazyk',
    en: 'Language',
    de: 'Sprache',
    pl: 'Język',
  },
  heroTitle: {
    sk: 'Komplexná astronomická škola a virtuálne vedecké laboratórium',
    cs: 'Komplexní astronomická škola a virtuální vědecká laboratoř',
    en: 'Comprehensive Astronomy School & Virtual Science Laboratory',
    de: 'Umfassende Astronomieschule & Virtuelles Wissenschaftslabor',
    pl: 'Kompleksowa szkoła astronomiczna i wirtualne laboratorium naukowe',
  },
  heroDesc: {
    sk: 'Študujte od úplných základov až po astrofyziku a analýzu dát. Všetky témy podporujú tri úrovne podrobnosti (Základná, Rozšírená, Odborná), interaktívne experimenty v Laboratóriu Orion a priame prepojenie na živú oblohu nad Arnutovcami.',
    cs: 'Studujte od úplných základů až po astrofyziku a analýzu dat. Všechna témata podporují tři úrovně podrobnosti (Základní, Rozšířená, Odborná), interaktivní experimenty v Laboratoři Orion a přímé propojení s živou oblohou nad Arnutovcemi.',
    en: 'Study from fundamentals to astrophysics and data analysis. Every topic supports three depth levels (Basic, Extended, Expert), interactive experiments in Orion Lab, and direct integration with live sky tools.',
    de: 'Lernen Sie von den Grundlagen bis zur Astrophysik und Datenanalyse. Alle Themen bieten drei Tiefenstufen (Basis, Erweitert, Experte), interaktive Experimente im Orion-Labor und direkte Verknüpfung mit dem Live-Himmel.',
    pl: 'Ucz się od podstaw aż po astrofizykę i analizę danych. Wszystkie tematy obsługują trzy poziomy szczegółowości, interaktywne eksperymenty w Laboratorium Orion i integrację z mapą nieba.',
  },
  heroContinueStudy: {
    sk: 'Pokračovať v štúdiu',
    cs: 'Pokračovat ve studiu',
    en: 'Continue Studying',
    de: 'Studium fortsetzen',
    pl: 'Kontynuuj naukę',
  },
  heroOpenLab: {
    sk: 'Otvoriť Laboratórium Orion',
    cs: 'Otevřít Laboratoř Orion',
    en: 'Open Orion Lab',
    de: 'Orion-Labor öffnen',
    pl: 'Otwórz Laboratorium Orion',
  },
  heroAskAi: {
    sk: 'Spýtať sa AI učiteľa',
    cs: 'Zeptat se AI učitele',
    en: 'Ask AI Teacher',
    de: 'KI-Lehrer fragen',
    pl: 'Zapytaj Nauczyciela AI',
  },
  totalProgressLabel: {
    sk: 'Celkový pokrok',
    cs: 'Celkový pokrok',
    en: 'Overall Progress',
    de: 'Gesamtfortschritt',
    pl: 'Ogólny postęp',
  },
  fieldsHeading: {
    sk: 'Študijné odbory Akadémie Orion (16)',
    cs: 'Studijní obory Akademie Orion (16)',
    en: 'Orion Academy Study Fields (16)',
    de: 'Studienbereiche der Orion Akademie (16)',
    pl: 'Kierunki studiów Akademii Orion (16)',
  },
  examsHeading: {
    sk: 'Interaktívne testy a skúšky (všetkých 10 typov otázok)',
    cs: 'Interaktivní testy a zkoušky (všech 10 typů otázek)',
    en: 'Interactive Tests & Exams (All 10 Question Types)',
    de: 'Interaktive Tests & Prüfungen (Alle 10 Fragetypen)',
    pl: 'Interaktywne testy i egzaminy (wszystkie 10 typów pytań)',
  },
};

export function tUi(key: string, lang: AcademyLanguage): string {
  return pickText(ACADEMY_UI[key], lang) || key;
}
