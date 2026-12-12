import { AcademyMissionDefinition } from '../../types/academy';

export const ACADEMY_MISSIONS: AcademyMissionDefinition[] = [
  {
    id: 'mission-story-first-light',
    category: 'story',
    title: { sk: 'Misia Prvé svetlo nad Arnutovcami', en: 'Mission First Light Over Arnutovce' },
    briefing: {
      sk: 'Dnešná noc na Spiši prináša jasné okno. Nastavte ďalekohľad Bresser 130/650 vo Virtuálnom observatóriu a zapíšte svoje prvé pozorovanie do denníka.',
      en: 'Clear skies arrive over Spiš tonight. Calibrate the virtual Bresser 130/650 telescope and log your first observation in the Journal.',
    },
    objective: {
      sk: 'Zaznamenať aspoň 1 pozorovanie v Astronomickom denníku.',
      en: 'Record at least 1 entry in the Astronomical Journal.',
    },
    steps: [
      { sk: 'Otvor Virtuálne observatórium a zvoľ viditeľný objekt nad obzorom.', en: 'Open Virtual Observatory and choose a visible target above the horizon.' },
      { sk: 'Skontroluj vhodné zväčšenie cez 20 mm alebo 10 mm okulár.', en: 'Verify framing with a 20 mm or 10 mm eyepiece.' },
      { sk: 'Klikni Zapísať do Denníka pozorovaní.', en: 'Click Save Observation to Journal.' },
    ],
    verificationType: 'journal',
    targetCount: 1,
    xpReward: 120,
    badgeLabel: { sk: 'Strážca prvého svetla', en: 'First Light Keeper' },
    targetSection: 'observatory',
  },
  {
    id: 'mission-story-apollo-orbit',
    category: 'story',
    title: { sk: 'Misia Lunárny horizont', en: 'Mission Lunar Horizon' },
    briefing: {
      sk: 'Preverte geometriu sústavy Zem–Mesiac. Zistite, kedy vzniká úplné zatmenie Slnka oproti prstencovému a dokončite 3 lekcie základného kurzu.',
      en: 'Investigate the Earth-Moon geometry behind total vs. annular solar eclipses and complete 3 foundational lessons.',
    },
    objective: {
      sk: 'Dokončiť aspoň 3 lekcie s hodnotením ≥ 70 %.',
      en: 'Complete at least 3 lessons with a score ≥ 70%.',
    },
    steps: [
      { sk: 'Preskúmaj Zem a Mesiac v 3D Atlase vesmíru.', en: 'Inspect Earth & Moon inside the 3D Universe Atlas.' },
      { sk: 'Prejdi lekcie 1 až 3 v Kurze č. 1.', en: 'Complete Lessons 1 through 3 in Course 1.' },
    ],
    verificationType: 'lessons',
    targetCount: 3,
    xpReward: 140,
    badgeLabel: { sk: 'Navigátor sústavy Zem–Mesiac', en: 'Earth-Moon Navigator' },
    targetSection: 'courses',
  },
  {
    id: 'mission-science-kepler-verify',
    category: 'science',
    title: { sk: 'Vedecká expedícia: Kepler & Optika', en: 'Science Expedition: Kepler & Optics' },
    briefing: {
      sk: 'Vedecký pracovník musí vedieť nielen pozorovať, ale aj počítať a simulovať fyzikálne limity ďalekohľadov a obežných dráh.',
      en: 'A careful researcher tests both telescope diffraction limits and orbital laws quantitatively.',
    },
    objective: {
      sk: 'Splniť výzvu aspoň v 3 rôznych vedeckých laboratóriách.',
      en: 'Complete challenges in at least 3 different Science Labs.',
    },
    steps: [
      { sk: 'Spusti Laboratórium ďalekohľadov a vyrieš úlohu zväčšenia.', en: 'Pass the magnification challenge in the Telescopes Lab.' },
      { sk: 'Over 3. Keplerov zákon v Laboratóriu Slnečnej sústavy.', en: 'Verify Kepler’s 3rd Law in the Solar System Lab.' },
      { sk: 'Otestuj Planckovu krivku alebo tranzit exoplanéty.', en: 'Test the Spectroscopy or Exoplanets Lab challenge.' },
    ],
    verificationType: 'labs',
    targetCount: 3,
    xpReward: 180,
    badgeLabel: { sk: 'Experimentálny astrofyzik', en: 'Experimental Astrophysicist' },
    targetSection: 'lab',
  },
  {
    id: 'mission-science-spectro-hunter',
    category: 'science',
    title: { sk: 'Lovec exoplanét a svetelných kriviek', en: 'Exoplanet & Light-Curve Analyst' },
    briefing: {
      sk: 'Moderná astronómia objavuje svety vďaka presným dátam jasnosti. Vyskúšajte si prácu s fotometrickými krivkami a overte svoje vedomosti v teste.',
      en: 'Modern astronomy discovers new worlds from precision brightness dips. Analyze photometric light curves and pass a diagnostic quiz.',
    },
    objective: {
      sk: 'Dokončiť aspoň 5 kvízov alebo skúšok a prácu v Dátovom laboratóriu.',
      en: 'Complete at least 5 quizzes/exams and run the Data Analysis Lab.',
    },
    steps: [
      { sk: 'Otvor Laboratórium analýzy dát a vyhodnoť tranzitnú krivku.', en: 'Analyze a transit curve inside the Data Analysis Lab.' },
      { sk: 'Over svoje znalosti v komplexnom alebo kurzovom teste.', en: 'Pass a course or comprehensive exam in Tests & Exams.' },
    ],
    verificationType: 'quizzes',
    targetCount: 5,
    xpReward: 200,
    badgeLabel: { sk: 'Analytik svetelných kriviek', en: 'Light-Curve Analyst' },
    targetSection: 'lab',
  },
  {
    id: 'mission-discovery-cosmic-atlas',
    category: 'discovery',
    title: { sk: 'Objaviteľská misia: 5 škál kozmu', en: 'Discovery Mission: 5 Scales of Space' },
    briefing: {
      sk: 'Vydajte sa na cestu od Mesiaca cez hmlovinu M42 až k supermasívnej čiernej diere Sgr A* a zostavte si vlastnú príručnú zbierku objektov.',
      en: 'Voyage from the Moon through the Orion Nebula to Sagittarius A* and curate your personal discovery archive.',
    },
    objective: {
      sk: 'Získajte aspoň 4 objekty v Osobnej zbierke objavov.',
      en: 'Collect at least 4 cosmic objects in your Discovery Collection.',
    },
    steps: [
      { sk: 'Navštív Interaktívny 3D Atlas vesmíru.', en: 'Open the Interactive 3D Universe Atlas.' },
      { sk: 'Vyber planétu, hmlovinu, galaxiu a čiernu dieru a klikni Pridať do zbierky.', en: 'Inspect a planet, nebula, galaxy, and black hole and add each to your Collection.' },
    ],
    verificationType: 'collection',
    targetCount: 4,
    xpReward: 160,
    badgeLabel: { sk: 'Zberateľ vesmírnych svetov', en: 'Cosmic Collector' },
    targetSection: 'universe-atlas',
  },
  {
    id: 'mission-discovery-deep-sky-log',
    category: 'discovery',
    title: { sk: 'Kronikár hlbokej oblohy', en: 'Deep-Sky Chronicler' },
    briefing: {
      sk: 'Skutočné poznanie vzniká spojením teórie, trpezlivého pozorovania a kvalitných zápiskov pre budúce noci.',
      en: 'True mastery bridges theory, patient observation, and well-documented field notes.',
    },
    objective: {
      sk: 'Zaznamenať aspoň 2 pozorovania v Astronomickom denníku a vyžiadať AI spätnú väzbu.',
      en: 'Record at least 2 observations in the Astronomical Journal.',
    },
    steps: [
      { sk: 'Zapíš 2 rôzne objekty (napr. Mesiac a M42 alebo M31) do Denníka.', en: 'Record 2 distinct targets in the Astronomical Journal.' },
      { sk: 'Nechaj záznam odborne posúdiť tlačidlom Vyhodnotiť cez Orion AI.', en: 'Use Orion AI Evaluation to review your observing notes.' },
    ],
    verificationType: 'journal',
    targetCount: 2,
    xpReward: 170,
    badgeLabel: { sk: 'Kronikár observatória', en: 'Observatory Chronicler' },
    targetSection: 'journal',
  },
];
