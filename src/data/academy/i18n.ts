import { AcademyLanguage, LocalizedText } from '../../types/academy';

export const ACADEMY_UI: Record<string, LocalizedText> = {
  privacyBannerAccepted: {
    sk: 'Lokálne ukladanie štúdia aktívne',
    cs: 'Lokální ukládání studia aktivní',
    en: 'Local study storage active',
    de: 'Lokaler Studienspeicher aktiv',
    pl: 'Lokalny zapis postępów aktywny',
  },
  privacyBannerTemporary: {
    sk: 'Dočasná relácia (cookies odmietnuté)',
    cs: 'Dočasná relace (cookies odmítnuty)',
    en: 'Temporary session (storage declined)',
    de: 'Temporäre Sitzung (Speicherung abgelehnt)',
    pl: 'Sesja tymczasowa (brak zgody na zapis)',
  },
  academyBrand: {
    sk: 'Orion Academy',
    cs: 'Orion Academy',
    en: 'Orion Academy',
    de: 'Orion Academy',
    pl: 'Orion Academy',
  },
  academySubtitle: {
    sk: 'Digitálne astronomické planetárium, 16 odborov, 10 kurzov a 100 lekcií, vedecké laboratórium a osobný lektor.',
    cs: 'Digitální astronomické planetárium, 16 oborů, 10 kurzů a 100 lekcí, vědecká laboratoř a osobní lektor.',
    en: 'Digital astronomy academy with 16 fields, 10 courses, 100 lessons, interactive physics lab, and personal AI tutor.',
    de: 'Digitale Astronomie-Akademie mit 16 Fachbereichen, 10 Kursen, 100 Lektionen und Physiklabor.',
    pl: 'Cyfrowa akademia astronomii: 16 dziedzin, 10 kursów, 100 lekcji i laboratorium fizyczne.',
  },
  languageBadgePrefix: {
    sk: 'JAZYK',
    cs: 'JAZYK',
    en: 'LANG',
    de: 'SPRACHE',
    pl: 'JĘZYK',
  },
  nav_overview: { sk: 'Prehľad Akadémie', cs: 'Přehled Akademie', en: 'Academy Overview', de: 'Übersicht', pl: 'Przegląd' },
  nav_space_station: { sk: '3D Stanica Orion', cs: '3D Stanice Orion', en: '3D Space Station', de: '3D Raumstation', pl: 'Stacja 3D Orion' },
  nav_planetarium: { sk: '3D Planetárium', cs: '3D Planetárium', en: '3D Planetarium', de: '3D Planetarium', pl: 'Planetarium 3D' },
  nav_universe_atlas: { sk: '3D Atlas vesmíru', cs: '3D Atlas vesmíru', en: '3D Universe Atlas', de: '3D Universumsatlas', pl: 'Atlas wszechświata 3D' },
  nav_observatory: { sk: 'Virtuálne observatórium', cs: 'Virtuální observatoř', en: 'Virtual Observatory', de: 'Virtuelles Observatorium', pl: 'Wirtualne obserwatorium' },
  nav_modules: { sk: '30 vzdelávacích modulov', cs: '30 modulů', en: '30 Learning Modules', de: '30 Lernmodule', pl: '30 modułów' },
  nav_courses: { sk: 'Kurzy a lekcie (100)', cs: 'Kurzy a lekce (100)', en: 'Courses & Lessons (100)', de: 'Kurse & Lektionen (100)', pl: 'Kursy i lekcje (100)' },
  nav_lab: { sk: 'Laboratórium Orion', cs: 'Laboratoř Orion', en: 'Orion Science Lab', de: 'Wissenschaftslabor', pl: 'Laboratorium Orion' },
  nav_missions: { sk: 'Misie a výzvy', cs: 'Mise a výzvy', en: 'Missions & Quests', de: 'Missionen', pl: 'Misje i wyzwania' },
  nav_journal: { sk: 'Astronomický denník', cs: 'Astronomický denník', en: 'Astronomy Journal', de: 'Astronomisches Tagebuch', pl: 'Dziennik astronomiczny' },
  nav_collection: { sk: 'Zbierka objavov', cs: 'Sbírka objevů', en: 'Discovery Collection', de: 'Entdeckungssammlung', pl: 'Kolekcja odkryć' },
  nav_concept_map: { sk: 'Pojmová mapa', cs: 'Pojmová mapa', en: 'Concept Map', de: 'Begriffsnetz', pl: 'Mapa pojęć' },
  nav_fields: { sk: 'Študijné odbory (16)', cs: 'Studijní obory (16)', en: 'Study Fields (16)', de: 'Fachbereiche (16)', pl: 'Kierunki (16)' },
  nav_my_study: { sk: 'Moje štúdium & cesty', cs: 'Moje studium & cesty', en: 'My Study & Paths', de: 'Mein Studium', pl: 'Moja nauka' },
  nav_exams: { sk: 'Testy a skúšky', cs: 'Testy a zkoušky', en: 'Tests & Exams', de: 'Tests & Prüfungen', pl: 'Testy i egzaminy' },
  nav_practical: { sk: 'Praktické úlohy (10)', cs: 'Praktické úkoly (10)', en: 'Practical Tasks (10)', de: 'Praxisaufgaben (10)', pl: 'Zadania praktyczne (10)' },
  nav_library: { sk: 'Digitálna knižnica', cs: 'Digitální knihovna', en: 'Digital Library', de: 'Bibliothek', pl: 'Biblioteka cyfrowa' },
  nav_ai_teacher: { sk: 'Orion AI učiteľ', cs: 'Orion AI učitel', en: 'Orion AI Tutor', de: 'Orion KI-Lehrer', pl: 'Nauczyciel Orion AI' },
  nav_projects: { sk: 'Vedecké projekty', cs: 'Vědecké projekty', en: 'Research Projects', de: 'Forschungsprojekte', pl: 'Projekty badawcze' },
  nav_certificates: { sk: 'Certifikáty', cs: 'Certifikáty', en: 'Certificates', de: 'Zertifikate', pl: 'Certyfikaty' },
  nav_achievements: { sk: 'Úspechy & odznaky', cs: 'Úspěchy & odznaky', en: 'Achievements & Badges', de: 'Erfolge & Abzeichen', pl: 'Osiągnięcia' },
  nav_settings: { sk: 'Nastavenia & Záloha', cs: 'Nastavení & Záloha', en: 'Settings & Backup', de: 'Einstellungen & Backup', pl: 'Ustawienia & Kopia' },
  heroTitle: {
    sk: 'Vitajte v riadiacom centre Orion Academy',
    cs: 'Vítejte v řídicím centru Orion Academy',
    en: 'Welcome to the Orion Academy Command Hub',
    de: 'Willkommen im Kontrollzentrum der Orion Academy',
    pl: 'Witamy w centrum Orion Academy',
  },
  heroDesc: {
    sk: 'Študujte systematicky od orientácie na nočnej oblohe až po astrofyziku čiernych dier, kozmológiu a analýzu fotometrických dát. Každá zo 100 lekcií ponúka 3 úrovne hĺbky, schémy, laboratórne simulácie a testovanie.',
    cs: 'Studujte systematicky od orientace na noční obloze až po astrofyziku černých děr, kosmologii a analýzu fotometrických dat.',
    en: 'Study systematically from night-sky orientation to black hole astrophysics, cosmology, and photometric data analysis across 100 three-tier lessons.',
    de: 'Studieren Sie systematisch von der Orientierung am Nachthimmel bis zur Astrophysik schwarzer Löcher und Kosmologie.',
    pl: 'Ucz się systematycznie od orientacji na nocnym niebie po astrofizykę czarnych dziur i kosmologię.',
  },
  heroContinueStudy: {
    sk: 'Pokračovať v štúdiu',
    cs: 'Pokračovat ve studiu',
    en: 'Continue Studying',
    de: 'Weiter lernen',
    pl: 'Kontynuuj naukę',
  },
  heroOpenLab: {
    sk: 'Otvoriť Laboratórium',
    cs: 'Otevřít Laboratoř',
    en: 'Open Science Lab',
    de: 'Labor öffnen',
    pl: 'Otwórz Laboratorium',
  },
  heroAskAi: {
    sk: 'Spýtať sa AI učiteľa',
    cs: 'Zeptat se AI učitele',
    en: 'Ask AI Tutor',
    de: 'KI-Lehrer fragen',
    pl: 'Zapytaj nauczyciela AI',
  },
  totalProgressLabel: {
    sk: 'Celkový postup',
    cs: 'Celkový postup',
    en: 'Overall Progress',
    de: 'Gesamtfortschritt',
    pl: 'Ogólny postęp',
  },
  fieldsHeading: {
    sk: '16 špecializovaných študijných odborov',
    cs: '16 specializovaných studijních oborů',
    en: '16 Specialized Study Fields',
    de: '16 spezialisierte Fachbereiche',
    pl: '16 specjalistycznych kierunków',
  },
  examsHeading: {
    sk: 'Testy, komplexné skúšky a vyhodnotenie',
    cs: 'Testy, komplexní zkoušky a vyhodnocení',
    en: 'Tests, Comprehensive Exams & Diagnostics',
    de: 'Tests, Prüfungen und Auswertung',
    pl: 'Testy, egzaminy i diagnostyka',
  },
  certificateDisclaimer: {
    sk: 'Ide o neoficiálny interný vzdelávací certifikát amatérskeho projektu Observatórium Orion – Arnutovce, ktorý nemá charakter akreditovaného štátneho ani univerzitného dokladu.',
    cs: 'Jde o neoficiální interní vzdělávací certifikát amatérského projektu Observatoř Orion – Arnutovce.',
    en: 'This is an unofficial internal educational certificate issued by the amateur project Orion Observatory – Arnutovce.',
    de: 'Dies ist ein inoffizielles internes Bildungszertifikat des Amateurprojekts Orion-Observatorium Arnutovce.',
    pl: 'To jest nieoficjalny wewnętrzny certyfikat edukacyjny amatorskiego projektu Obserwatorium Orion – Arnutovce.',
  },
};

export function pickText(text: LocalizedText | undefined, lang: AcademyLanguage = 'sk'): string {
  if (!text) return '';
  const localized = (text as Record<string, string | undefined>)[lang];
  if (typeof localized === 'string' && localized.trim().length > 0) {
    return localized;
  }
  if (lang === 'cs' && text.sk) return text.sk;
  return text.sk || text.en || '';
}

export function tUi(key: string, lang: AcademyLanguage = 'sk'): string {
  const entry = ACADEMY_UI[key];
  if (!entry) return key;
  return pickText(entry, lang);
}

export function getAvailableAcademyLanguages(): {
  code: AcademyLanguage;
  flagLabel: string;
  nativeName: string;
}[] {
  return [
    { code: 'sk', flagLabel: 'SK', nativeName: 'Slovenčina' },
    { code: 'cs', flagLabel: 'CZ', nativeName: 'Čeština' },
    { code: 'en', flagLabel: 'EN', nativeName: 'English' },
    { code: 'de', flagLabel: 'DE', nativeName: 'Deutsch' },
    { code: 'pl', flagLabel: 'PL', nativeName: 'Polski' },
  ];
}
