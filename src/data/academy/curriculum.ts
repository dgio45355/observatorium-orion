import { ACADEMY_LESSONS, ACADEMY_COURSES } from '../academyData';
import {
  AcademyAgeGroup,
  AcademyDepthLevel,
  AcademyDiagramType,
  AcademyExam,
  AcademyLesson,
  AcademyStudyPathId,
  InteractiveQuestion,
  LessonDepthLayer,
  LocalizedText,
} from '../../types/academy';
import { ACADEMY_STUDY_FIELDS } from './fields';

export interface StudyPathDefinition {
  id: AcademyStudyPathId;
  title: LocalizedText;
  description: LocalizedText;
  badgeText: LocalizedText;
  recommendedFor: LocalizedText;
  suggestedFieldIds: string[];
}

export const ACADEMY_STUDY_PATHS: StudyPathDefinition[] = [
  {
    id: 'free',
    title: {
      sk: 'Voľné štúdium',
      cs: 'Volné studium',
      en: 'Free Exploration',
      de: 'Freies Studium',
      pl: 'Swobodna nauka',
    },
    description: {
      sk: 'Študujte ľubovoľné témy, odbory a experimenty bez pevného poradia podľa vašej aktuálnej zvedavosti.',
      en: 'Explore any topics, fields, and lab simulations freely without a fixed order.',
    },
    badgeText: { sk: 'Flexibilné tempo', en: 'Flexible pace' },
    recommendedFor: { sk: 'Zvedaví pozorovatelia a všetky vekové skupiny', en: 'Curious observers of all ages' },
    suggestedFieldIds: ['slnecna-sustava', 'pozorovacia-astronomia', 'exoplanety'],
  },
  {
    id: 'sequential',
    title: {
      sk: 'Postupné kurzy',
      cs: 'Postupné kurzy',
      en: 'Sequential Courses',
      de: 'Aufbaukurse',
      pl: 'Kursy sekwencyjne',
    },
    description: {
      sk: 'Systematická cesta od základov astronómie a nočnej oblohy cez hviezdy až po kozmológiu a extrémny vesmír (Kurzy 1–10).',
      en: 'Step-by-step progression from basics and night sky through stars to cosmology (Courses 1–10).',
    },
    badgeText: { sk: '100 lekcií v nadväznosti', en: '100 sequential lessons' },
    recommendedFor: { sk: 'Začiatočníci až pokročilí študenti', en: 'Beginners to advanced learners' },
    suggestedFieldIds: ['slnecna-sustava', 'hviezdna-astronomia', 'galakticka-astronomia', 'kozmologia'],
  },
  {
    id: 'thematic',
    title: {
      sk: 'Tematické študijné cesty',
      cs: 'Tematické studijní cesty',
      en: 'Thematic Tracks',
      de: 'Thematische Pfade',
      pl: 'Ścieżki tematyczne',
    },
    description: {
      sk: 'Zamerajte sa na konkrétny okruh – napríklad Hľadanie exoplanét a života, Pozorovanie a astrofotografia, alebo Extrémna fyzika.',
      en: 'Focus on curated tracks such as Exoplanets & Life, Observing & Astrophotography, or Extreme Physics.',
    },
    badgeText: { sk: 'Tematické bloky', en: 'Focused themes' },
    recommendedFor: { sk: 'Študenti so špecifickým záujmom', en: 'Interest-driven learners' },
    suggestedFieldIds: ['astrobiologia', 'exoplanety', 'cierne-diery', 'astronomicka-fotografia'],
  },
  {
    id: 'individual',
    title: {
      sk: 'Individuálny študijný plán',
      cs: 'Individuální studijní plán',
      en: 'Individual Study Plan',
      de: 'Individueller Studienplan',
      pl: 'Indywidualny plan nauki',
    },
    description: {
      sk: 'Vlastný výber odborov, osobných cieľov, vekového prispôsobenia a požadovanej hĺbky výkladu.',
      en: 'Custom selection of fields, personal targets, age adaptation, and lesson depth.',
    },
    badgeText: { sk: 'Plne prispôsobiteľné', en: 'Fully customizable' },
    recommendedFor: { sk: 'Dlhodobý osobný rozvoj a projekty', en: 'Long-term personal goals' },
    suggestedFieldIds: ['matematika-vypoctova', 'vedecky-vyskum', 'analyza-dat'],
  },
  {
    id: 'specialized',
    title: {
      sk: 'Odborné študijné programy',
      cs: 'Odborné studijní programy',
      en: 'Specialized Programs',
      de: 'Fachprogramme',
      pl: 'Programy specjalistyczne',
    },
    description: {
      sk: 'Hĺbkový program na odbornej úrovni s fyzikálnymi zákonmi, matematickým aparátom, prácou s dátami a vedeckým projektom.',
      en: 'Deep university-style program with physical laws, derivations, data analysis, and research.',
    },
    badgeText: { sk: 'Odborná úroveň', en: 'Expert track' },
    recommendedFor: { sk: 'Olympionici, vysokoškoláci a výskumníci', en: 'Olympiad & university level' },
    suggestedFieldIds: ['astrofyzika', 'kozmologia', 'cierne-diery', 'analyza-dat'],
  },
  {
    id: 'preparatory',
    title: {
      sk: 'Prípravné programy',
      cs: 'Přípravné programy',
      en: 'Preparatory Programs',
      de: 'Vorbereitungsprogramme',
      pl: 'Programy przygotowawcze',
    },
    description: {
      sk: 'Premostenie matematiky, jednotiek, sférických súradníc a základov fyziky pred vstupom do astrofyziky a kozmológie.',
      en: 'Bridge program covering astronomy math, units, spherical coordinates, and physics before astrophysics.',
    },
    badgeText: { sk: 'Príprava na náročnejšie štúdium', en: 'Bridge to advanced study' },
    recommendedFor: { sk: 'Mládež a budúci študenti odbornej úrovne', en: 'Youth & bridge learners' },
    suggestedFieldIds: ['matematika-vypoctova', 'pozorovacia-astronomia', 'astronomicka-technika'],
  },
];

export interface PracticalTaskItem {
  id: string;
  title: LocalizedText;
  fieldId: string;
  difficulty: 'Základná' | 'Rozšírená' | 'Odborná';
  summary: LocalizedText;
  steps: string[];
  linkedPageLabel: LocalizedText;
  target: {
    page: 'aktualne-na-oblohe' | 'pozorovanie-astrofotografia' | 'encyklopedia' | 'technika' | 'orion-academy';
    skySection?: 'prehlad' | 'planety-mesiac' | 'hviezdy-suhvezdia' | 'podmienky-pocasie';
    observingSection?: 'prehlad' | 'dennik' | 'galeria-astro' | 'planovac' | 'katalog';
    academySection?: 'lab' | 'projects';
  };
}

export const ACADEMY_PRACTICAL_TASKS: PracticalTaskItem[] = [
  {
    id: 'prac-constellations',
    title: { sk: 'Rozpoznávanie súhvezdí na oblohe nad Arnutovcami', en: 'Constellation Recognition over Arnutovce' },
    fieldId: 'pozorovacia-astronomia',
    difficulty: 'Základná',
    summary: { sk: 'Identifikujte hlavné sezónne súhvezdia pomocou hviezdnej mapy v reálnom čase (alt-azimutálna projekcia).', en: 'Identify major seasonal constellations using the real-time sky map.' },
    steps: [
      'Otvorte sekciu Obloha dnes → Hviezdna mapa a nastavte dnešný čas po zotmení.',
      'Nájdite Polárku v Malom voze pomocou ukazovateľov Veľkého voza (Dubhe a Merak).',
      'Zapíšte do denníka aspoň 3 súhvezdia viditeľné nad južným obzorom.',
    ],
    linkedPageLabel: { sk: 'Otvoriť mapu oblohy', en: 'Open Sky Map' },
    target: { page: 'aktualne-na-oblohe', skySection: 'hviezdy-suhvezdia' },
  },
  {
    id: 'prac-planets',
    title: { sk: 'Vyhľadávanie planét a výpočet ich elongácie', en: 'Planet Finding and Elongation' },
    fieldId: 'slnecna-sustava',
    difficulty: 'Základná',
    summary: { sk: 'Zistite aktuálnu polohu viditeľných planét a porovnajte ich jasnosť s hviezdami 1. magnitúdy.', en: 'Check currently visible planets and compare their brightness to 1st-magnitude stars.' },
    steps: [
      'Skontrolujte sekciu Planéty a Mesiac na dnešný večer.',
      'V Laboratóriu Orion porovnajte obežné dráhy Zeme, Marsu a Jupitera.',
      'Určte, či je planéta pred opozíciou alebo po nej.',
    ],
    linkedPageLabel: { sk: 'Otvoriť planéty a Mesiac', en: 'Open Planets & Moon' },
    target: { page: 'aktualne-na-oblohe', skySection: 'planety-mesiac' },
  },
  {
    id: 'prac-moon-phase',
    title: { sk: 'Určovanie fáz Mesiaca a pozorovanie terminátora', en: 'Determining Lunar Phases and Terminator Relief' },
    fieldId: 'planetarna-veda',
    difficulty: 'Základná',
    summary: { sk: 'Vyhodnoťte aktuálnu fázu Mesiaca, uhol Slnko-Zem-Mesiac a vplyv na pozorovanie hlbokého vesmíru.', en: 'Evaluate current Moon phase, phase angle, and impact on deep-sky observing.' },
    steps: [
      'Overte aktuálny vek a osvetlenie Mesiaca v sekcii Obloha dnes.',
      'Ak svieti Mesiac medzi 30 % a 70 %, zamerajte sa na krátery pozdĺž terminátora.',
      'Ak má Mesiac nad 80 %, prejdite v plánovači na jasné dvojhviezdy a planéty.',
    ],
    linkedPageLabel: { sk: 'Zobraziť fázu Mesiaca', en: 'View Moon Phase' },
    target: { page: 'aktualne-na-oblohe', skySection: 'planety-mesiac' },
  },
  {
    id: 'prac-obs-plan',
    title: { sk: 'Plánovanie nočného pozorovania podľa počasia a seeingu', en: 'Observation Night Planning with Weather & Seeing' },
    fieldId: 'pozorovacia-astronomia',
    difficulty: 'Rozšírená',
    summary: { sk: 'Zostavte pozorovací plán na základe živých dát Open-Meteo (oblačnosť, rosný bod, vietor, fáza Mesiaca).', en: 'Build an observing session plan using live weather, dew point, wind, and Moon phase.' },
    steps: [
      'Skontrolujte aktuálnu oblačnosť a rozdiel medzi teplotou a rosným bodom.',
      'Vyberte 4 objekty zo sekcie Katalóg objektov viditeľné v 130 mm teleskope.',
      'Uložte poznámku z pozorovania do Pozorovacieho denníka.',
    ],
    linkedPageLabel: { sk: 'Otvoriť plánovač pozorovania', en: 'Open Observation Planner' },
    target: { page: 'pozorovanie-astrofotografia', observingSection: 'planovac' },
  },
  {
    id: 'prac-virtual-scope',
    title: { sk: 'Práca s virtuálnym teleskopom (Bresser Spica 130/650)', en: 'Virtual Telescope Simulation (130/650)' },
    fieldId: 'astronomicka-technika',
    difficulty: 'Rozšírená',
    summary: { sk: 'Vyskúšajte rôzne ohniská okulárov (20 mm, 10 mm, 4 mm) a 3× Barlow v Laboratóriu Orion.', en: 'Test different eyepieces and a 3x Barlow lens in the Virtual Lab.' },
    steps: [
      'Otvorte sekciu Virtuálne laboratórium → Optika teleskopu.',
      'Overte, pri akom okulári dosahuje výstupná pupila optimálnych 1–2 mm pre planéty.',
      'Skontrolujte, či 4 mm + 3× Barlow neprekračuje užitočné maximálne zväčšenie (≈ 2D).',
    ],
    linkedPageLabel: { sk: 'Otvoriť optický simulátor', en: 'Open Optics Lab' },
    target: { page: 'orion-academy', academySection: 'lab' },
  },
  {
    id: 'prac-astrophoto',
    title: { sk: 'Spracovanie a analýza astronomických fotografií', en: 'Astrophotography Analysis and Calibration' },
    fieldId: 'astronomicka-fotografia',
    difficulty: 'Rozšírená',
    summary: { sk: 'Analyzujte histogram, zisk signálu k šumu (SNR), bias/dark/flat snímky a svetelnosť optiky.', en: 'Analyze image histograms, SNR gain with stacking, and calibration frames.' },
    steps: [
      'Prejdite do sekcie Pozorovanie a astrofotografia.',
      'Nahrajte testovaciu nočnú fotografiu alebo skontrolujte odporúčaný expozičný čas podľa pravidla NPF.',
      'Vypočítajte zlepšenie SNR pri zložení 25 rovnakých expozícií oproti 1 snímke.',
    ],
    linkedPageLabel: { sk: 'Otvoriť astrofotografiu', en: 'Open Astrophotography' },
    target: { page: 'pozorovanie-astrofotografia', observingSection: 'galeria-astro' },
  },
  {
    id: 'prac-angular-dist',
    title: { sk: 'Meranie uhlových vzdialeností na nebeskej sfére', en: 'Measuring Angular Separations on the Sky' },
    fieldId: 'matematika-vypoctova',
    difficulty: 'Rozšírená',
    summary: { sk: 'Použite sférickú kosínusovú vetu na určenie uhlovej vzdialenosti dvoch jasných hviezd (napr. Betelgeuze a Rigel).', en: 'Use spherical trigonometry to compute angular separation between bright stars.' },
    steps: [
      'Vyhľadajte v Encyklopédii súradnice RA a Dec pre Betelgeuze a Rigel.',
      'Zadajte hodnoty do Astronomickej kalkulačky v Laboratóriu Orion.',
      'Porovnajte výsledok so šírkou zorného poľa vášho okulára.',
    ],
    linkedPageLabel: { sk: 'Otvoriť výpočtové laboratórium', en: 'Open Calculation Lab' },
    target: { page: 'orion-academy', academySection: 'lab' },
  },
  {
    id: 'prac-size-distance',
    title: { sk: 'Výpočty vzdialeností a skutočných rozmerov telies', en: 'Calculating Cosmic Distances & Physical Sizes' },
    fieldId: 'astrofyzika',
    difficulty: 'Odborná',
    summary: { sk: 'Z uhlového priemeru planéty alebo krátera a známej vzdialenosti vypočítajte fyzický priemer telesa.', en: 'Convert apparent angular diameter and distance into true physical size.' },
    steps: [
      'Zmerajte uhlový priemer Jupitera (≈ 45" pri opozícii) alebo krátera Tycho (≈ 45").',
      'V Laboratóriu vypočítajte d = θ(rad) · D a skontrolujte výsledok v km.',
    ],
    linkedPageLabel: { sk: 'Otvoriť kalkulačku v Lab', en: 'Open Lab Calculators' },
    target: { page: 'orion-academy', academySection: 'lab' },
  },
  {
    id: 'prac-data-analysis',
    title: { sk: 'Analýza tranzitnej svetelnej krivky exoplanéty', en: 'Exoplanet Transit Light Curve Analysis' },
    fieldId: 'analyza-dat',
    difficulty: 'Odborná',
    summary: { sk: 'Z poklesu jasnosti hviezdy ΔF/F odvodíte polomer tranzitujúcej exoplanéty vzhľadom na materskú hviezdu.', en: 'Derive exoplanet radius ratio Rp/R★ from transit light-curve flux drop.' },
    steps: [
      'Spustite simuláciu Exoplanéty v Laboratóriu Orion.',
      'Nastavte rôzne pomery R_p / R_★ a odčítajte hĺbku poklesu jasnosti v percentách aj ppm.',
      'Zapíšte záver o tom, prečo horúce Jupitery vytvárajú hlbší signál než kamenné planéty.',
    ],
    linkedPageLabel: { sk: 'Otvoriť simulátor exoplanét', en: 'Open Exoplanet Simulator' },
    target: { page: 'orion-academy', academySection: 'lab' },
  },
  {
    id: 'prac-own-project',
    title: { sk: 'Vlastný vedecký miniprojekt observatória', en: 'Personal Observatory Research Project' },
    fieldId: 'vedecky-vyskum',
    difficulty: 'Odborná',
    summary: { sk: 'Navrhnite a zdokumentujte vlastný pozorovací alebo simulačný výskum s hypotézou, meraniami a záverom.', en: 'Design and document a personal observational or simulation research project.' },
    steps: [
      'Otvorte sekciu Vedecké projekty v Akadémii Orion.',
      'Formulujte testovateľnú hypotézu a metódu zberu dát.',
      'Zaznamenajte reálne namerané alebo vypočítané údaje a zhodnoťte chyby merania.',
    ],
    linkedPageLabel: { sk: 'Otvoriť Vedecké projekty', en: 'Open Science Projects' },
    target: { page: 'orion-academy', academySection: 'projects' },
  },
];

const COURSE_TO_FIELD_MAP: Record<number, string> = {
  1: 'astrofyzika',
  2: 'pozorovacia-astronomia',
  3: 'slnecna-sustava',
  4: 'slnecna-sustava',
  5: 'hviezdna-astronomia',
  6: 'galakticka-astronomia',
  7: 'kozmologia',
  8: 'cierne-diery',
  9: 'astronomicka-technika',
  10: 'vesmirne-technologie',
};

const COURSE_TO_DIAGRAM: Record<number, AcademyDiagramType> = {
  1: 'spectrum',
  2: 'orbit',
  3: 'orbit',
  4: 'eclipse',
  5: 'hr-diagram',
  6: 'spectrum',
  7: 'expansion',
  8: 'black-hole',
  9: 'telescope-optics',
  10: 'orbit',
};

export function getFieldForCourse(courseId: number): string {
  return COURSE_TO_FIELD_MAP[courseId] || 'astrofyzika';
}

export function getFieldForLesson(lesson: AcademyLesson): string {
  if (lesson.fieldId) return lesson.fieldId;
  // Finer-grained assignment inside shared courses
  if (lesson.courseId === 3 && (lesson.id === 24 || lesson.id === 25 || lesson.id === 26)) {
    return 'planetarna-veda';
  }
  if (lesson.courseId === 8 && (lesson.id === 76 || lesson.id === 77)) return 'exoplanety';
  if (lesson.courseId === 8 && (lesson.id === 78 || lesson.id === 79 || lesson.id === 80)) return 'astrobiologia';
  if (lesson.courseId === 9 && (lesson.id === 88 || lesson.id === 89 || lesson.id === 90)) return 'astronomicka-fotografia';
  if (lesson.courseId === 1 && (lesson.id === 9 || lesson.id === 10)) return 'matematika-vypoctova';
  if (lesson.courseId === 10 && lesson.id === 99) return 'vedecky-vyskum';
  if (lesson.courseId === 10 && lesson.id === 100) return 'analyza-dat';
  return getFieldForCourse(lesson.courseId);
}

const DIAGRAM_CAPTIONS: Record<AcademyDiagramType, LocalizedText> = {
  orbit: {
    sk: 'Schéma eliptickej dráhy (Keplerove zákony): ohnisko F, perihélium, afélium a vektor rýchlosti.',
    en: 'Elliptical orbit schematic (Kepler’s laws): focus F, perihelion, aphelion, and orbital velocity vector.',
  },
  spectrum: {
    sk: 'Porovnanie spojitého Planckovho spektra, emisných čiar a absorpčných Fraunhoferových čiar.',
    en: 'Comparison of continuous Planck spectrum, emission lines, and absorption lines.',
  },
  'hr-diagram': {
    sk: 'Hertzsprungov-Russellov diagram: hlavná postupnosť (O–M), obri, veľobri a bieli trpaslíci.',
    en: 'Hertzsprung-Russell diagram: main sequence (O–M), giants, supergiants, and white dwarfs.',
  },
  eclipse: {
    sk: 'Geometria zatmenia: tieň (umbra) a polotieň (penumbra) pri zoradení Slnko–Mesiac–Zem.',
    en: 'Eclipse geometry: umbra and penumbra cones during Sun–Moon–Earth syzygy.',
  },
  'telescope-optics': {
    sk: 'Chod lúčov Newtonovým reflektorom (primárne parabolické zrkadlo, sekundárne rovinné zrkadlo a okulár).',
    en: 'Newtonian reflector ray path: parabolic primary mirror, secondary flat, and eyepiece focus.',
  },
  'black-hole': {
    sk: 'Relativistický profil čiernej diery: horizont udalostí Rs, fotónová sféra 1.5 Rs a akréčny disk.',
    en: 'Relativistic black hole profile: event horizon Rs, photon sphere 1.5 Rs, and accretion disk.',
  },
  transit: {
    sk: 'Svetelná krivka tranzitu exoplanéty: pokles jasnosti ΔF/F = (Rp / R★)² počas prechodu pred kotúčom hviezdy.',
    en: 'Exoplanet transit light curve: brightness dip ΔF/F = (Rp / R★)² during stellar disk crossing.',
  },
  expansion: {
    sk: 'Kozmologické rozpínanie a Hubblov zákon v = H₀ · d spolu s červeným posunom spektrálnych čiar.',
    en: 'Cosmological expansion and Hubble law v = H₀ · d with redshift of spectral lines.',
  },
};

function getDepthQuestionsForLesson(lesson: AcademyLesson, fieldId: string): InteractiveQuestion[] {
  const field = ACADEMY_STUDY_FIELDS.find((f) => f.id === fieldId) || ACADEMY_STUDY_FIELDS[0];
  const diagramType = COURSE_TO_DIAGRAM[lesson.courseId] || 'orbit';

  const baseQuestions: InteractiveQuestion[] = lesson.quiz.map((q, idx) => ({
    id: `L${lesson.id}-Q${idx + 1}`,
    type: idx === 2 ? 'scientific-problem' : 'single-choice',
    fieldId,
    depth: idx === 0 ? 'basic' : 'extended',
    prompt: q.question,
    options: q.options,
    correctIndex: q.correctIndex,
    explanation: q.explanation,
    wrongHint: {
      sk: `Skontrolujte základný pojem v lekcii „${lesson.title.sk}“ a porovnajte fyzikálnu príčinu s ostatnými možnosťami.`,
      en: `Review the core concept in "${lesson.title.en}" and compare physical causes.`,
    },
  }));

  // Add rich varied interactive question types suited to the lesson's field
  const firstTerm = lesson.terms[0];
  const secondTerm = lesson.terms[1] || lesson.terms[0];

  const extraQuestions: InteractiveQuestion[] = [
    {
      id: `L${lesson.id}-TF`,
      type: 'true-false',
      fieldId,
      depth: 'basic',
      prompt: {
        sk: 'Overte pravdivosť astronomického tvrdenia:',
        en: 'Verify whether this astronomical statement is true or false:',
      },
      statement: lesson.isSolarSafetyRequired
        ? {
            sk: 'Slnko je bezpečné pozorovať cez bežný hľadáčik alebo slnečné okuliare, pokiaľ obraz nie je príliš ostrý.',
            en: 'The Sun is safe to view through a standard finder scope or sunglasses if defocused.',
          }
        : {
            sk: `Téma „${lesson.title.sk}“ patrí v rámci Akadémie Orion primárne do študijného odboru ${field.title.sk}.`,
            en: `The topic "${lesson.title.en}" belongs primarily to the field ${field.title.en}.`,
          },
      correctAnswer: !lesson.isSolarSafetyRequired,
      explanation: lesson.isSolarSafetyRequired
        ? {
            sk: 'Nikdy sa nepozerajte na Slnko bez certifikovaného slnečného filtra upevneného pred objektívom! Bežné slnečné okuliare nezastavia infračervené ani UV žiarenie sústredené optikou a okamžite poškodia zrak.',
            en: 'Never observe the Sun without a certified front-aperture solar filter.',
          }
        : {
            sk: `Správne: lekcia „${lesson.title.sk}“ priamo rozvíja kompetencie v odbore ${field.title.sk}.`,
            en: `Correct: this lesson directly builds mastery in ${field.title.en}.`,
          },
    },
  ];

  if (firstTerm && secondTerm) {
    extraQuestions.push({
      id: `L${lesson.id}-MATCH`,
      type: 'term-match',
      fieldId,
      depth: 'extended',
      prompt: {
        sk: 'Priraďte odborné pojmy k ich správnej definícii:',
        en: 'Match the scientific terms to their definitions:',
      },
      pairs: [
        { id: 'p1', left: firstTerm.term, right: firstTerm.definition },
        ...(lesson.terms.length > 1
          ? [{ id: 'p2', left: secondTerm.term, right: secondTerm.definition }]
          : [
              {
                id: 'p2',
                left: { sk: field.title.sk, en: field.title.en },
                right: { sk: field.subtitle.sk, en: field.subtitle.en },
              },
            ]),
      ],
      explanation: {
        sk: 'Presné rozlíšenie pojmov tvorí základ odbornej astronomickej terminológie.',
        en: 'Accurate terminology distinction is essential in scientific astronomy.',
      },
    });
  }

  // Add a domain-accurate calculation or simulation question on expert level
  const calcMap: Record<string, InteractiveQuestion> = {
    'astronomicka-technika': {
      id: `L${lesson.id}-CALC`,
      type: 'calculation',
      fieldId,
      depth: 'expert',
      prompt: {
        sk: 'Ďalekohľad Bresser Spica má ohniskovú vzdialenosť f = 650 mm. Aké zväčšenie dosiahnete s 10 mm okulárom a 3× Barlow šošovkou?',
        en: 'The Bresser Spica telescope has f = 650 mm. What magnification is achieved with a 10 mm eyepiece and a 3x Barlow?',
      },
      formulaHint: 'M = (f_obj × Barlow) / f_ok',
      unit: '×',
      expectedValue: 195,
      tolerancePercent: 2,
      stepsSk: '1. Efektívne ohnisko = 650 mm × 3 = 1950 mm. 2. Zväčšenie M = 1950 mm / 10 mm = 195×.',
      stepsEn: '1. Effective focal length = 650 × 3 = 1950 mm. 2. Magnification M = 1950 / 10 = 195x.',
      explanation: {
        sk: '3× Barlow predlžuje efektívne ohnisko sústavy na 1950 mm, čo s 10 mm okulárom dáva zväčšenie 195×.',
        en: 'A 3x Barlow yields 1950 mm effective focal length; 1950 / 10 = 195x.',
      },
    },
    'slnecna-sustava': {
      id: `L${lesson.id}-CALC`,
      type: 'calculation',
      fieldId,
      depth: 'expert',
      prompt: {
        sk: 'Podľa 3. Keplerovho zákona T² = a³ (pre M ≈ 1 M☉): aká je obežná doba T (v rokoch) planétky vo vzdialenosti a = 4 AU?',
        en: 'By Kepler’s 3rd Law T² = a³ around 1 M☉: what is the orbital period T (in years) at a = 4 AU?',
      },
      formulaHint: 'T = √(a³)',
      unit: 'rokov',
      expectedValue: 8,
      tolerancePercent: 2,
      stepsSk: '1. Vypočítame a³ = 4³ = 64. 2. Odmocníme: T = √64 = 8 rokov.',
      stepsEn: '1. Compute a³ = 4³ = 64. 2. Square root: T = √64 = 8 years.',
      explanation: {
        sk: 'Teleso vo vzdialenosti 4 AU obieha okolo Slnka raz za √(4³) = 8 rokov.',
        en: 'An object at 4 AU orbits the Sun once every √64 = 8 years.',
      },
    },
    'cierne-diery': {
      id: `L${lesson.id}-CALC`,
      type: 'calculation',
      fieldId,
      depth: 'expert',
      prompt: {
        sk: 'Približný Schwarzschildov polomer pre 1 hmotnosť Slnka je 2.95 km. Aký je polomer horizontu udalostí (v km) pre čiernu dieru s hmotnosťou 10 M☉?',
        en: 'With Rs ≈ 2.95 km per solar mass, what is the Schwarzschild radius (in km) for a 10 M☉ black hole?',
      },
      formulaHint: 'R_s ≈ 2.95 km × (M / M☉)',
      unit: 'km',
      expectedValue: 29.5,
      tolerancePercent: 3,
      stepsSk: 'Schwarzschildov polomer rastie lineárne s hmotnosťou: 2.95 km × 10 = 29.5 km.',
      stepsEn: 'Rs scales linearly with mass: 2.95 × 10 = 29.5 km.',
      explanation: {
        sk: 'Keďže R_s = 2GM/c², desaťnásobok hmotnosti Slnka znamená 29.5 km polomer horizontu udalostí.',
        en: 'Because Rs = 2GM/c², 10 solar masses gives 29.5 km.',
      },
    },
  };

  extraQuestions.push(
    calcMap[fieldId] || {
      id: `L${lesson.id}-SIM`,
      type: 'simulation-based',
      fieldId,
      depth: 'expert',
      prompt: {
        sk: 'Na základe fyzikálneho modelu v Laboratóriu Orion: ak zdvojnásobíte vzdialenosť r medzi dvoma telesami, ako sa zmení gravitačná sila F?',
        en: 'Based on Newton’s gravity model in the Lab: if you double distance r between two masses, what happens to force F?',
      },
      simulationContext: {
        sk: 'Otvorte si Laboratórium Orion → Gravitácia a overte si závislosť 1/r².',
        en: 'Check in Virtual Lab → Gravity simulator.',
      },
      options: [
        { sk: 'Klesne na štvrtinu (1/4 pôvodnej sily)', en: 'Drops to one quarter (1/4)' },
        { sk: 'Klesne na polovicu (1/2)', en: 'Drops by half (1/2)' },
        { sk: 'Zostane rovnaká', en: 'Remains unchanged' },
        { sk: 'Zdvojnásobí sa', en: 'Doubles' },
      ],
      correctIndex: 0,
      explanation: {
        sk: 'Gravitácia klesá so štvorcom vzdialenosti (F = G m₁ m₂ / r²). Pri r → 2r klesne sila 2² = 4-krát.',
        en: 'Gravity obeys an inverse-square law (1/r²), so doubling distance reduces force by 4x.',
      },
    }
  );

  extraQuestions.push({
    id: `L${lesson.id}-OPEN`,
    type: 'open-ended',
    fieldId,
    depth: 'expert',
    prompt: {
      sk: `Vlastnými slovami zhrňte hlavný fyzikálny alebo pozorovací princíp lekcie „${lesson.title.sk}“ a uveďte jeden reálny príklad.`,
      en: `Summarize the key physical or observational principle of "${lesson.title.en}" and provide one real example.`,
    },
    rubricKeywords: lesson.terms.slice(0, 2).map((t) => t.term.sk.toLowerCase()),
    sampleAnswer: lesson.summary,
    explanation: {
      sk: 'Pri otvorených odpovediach porovnajte svoju formuláciu so vzorovým vedeckým zhrnutím a uistite sa, že ste použili presné pojmy.',
      en: 'Compare your open explanation with the scientific summary and check key terms.',
    },
  });

  // Also include image/diagram match question
  extraQuestions.push({
    id: `L${lesson.id}-IMG`,
    type: 'image-match',
    fieldId,
    depth: 'extended',
    prompt: {
      sk: 'Ktorá vedecká schéma najlepšie ilustruje fyzikálny jav tejto témy?',
      en: 'Which scientific schematic best illustrates this topic?',
    },
    targetDescription: DIAGRAM_CAPTIONS[diagramType],
    correctItemId: diagramType,
    items: [
      { id: 'orbit', visualKind: 'orbit', label: { sk: 'Keplerova orbita', en: 'Keplerian Orbit' }, caption: DIAGRAM_CAPTIONS.orbit },
      { id: 'spectrum', visualKind: 'spectrum', label: { sk: 'Spektrálne čiary', en: 'Spectral Lines' }, caption: DIAGRAM_CAPTIONS.spectrum },
      { id: 'hr-diagram', visualKind: 'hr-diagram', label: { sk: 'H-R diagram', en: 'H-R Diagram' }, caption: DIAGRAM_CAPTIONS['hr-diagram'] },
      { id: 'telescope-optics', visualKind: 'telescope-optics', label: { sk: 'Optika Newtona', en: 'Newtonian Optics' }, caption: DIAGRAM_CAPTIONS['telescope-optics'] },
    ].some((i) => i.id === diagramType)
      ? [
          { id: 'orbit', visualKind: 'orbit', label: { sk: 'Keplerova orbita', en: 'Keplerian Orbit' }, caption: DIAGRAM_CAPTIONS.orbit },
          { id: 'spectrum', visualKind: 'spectrum', label: { sk: 'Spektrálne čiary', en: 'Spectral Lines' }, caption: DIAGRAM_CAPTIONS.spectrum },
          { id: 'hr-diagram', visualKind: 'hr-diagram', label: { sk: 'H-R diagram', en: 'H-R Diagram' }, caption: DIAGRAM_CAPTIONS['hr-diagram'] },
          { id: 'telescope-optics', visualKind: 'telescope-optics', label: { sk: 'Optika Newtona', en: 'Newtonian Optics' }, caption: DIAGRAM_CAPTIONS['telescope-optics'] },
        ]
      : [
          { id: diagramType, visualKind: diagramType, label: { sk: 'Aktuálna schéma témy', en: 'Topic Schematic' }, caption: DIAGRAM_CAPTIONS[diagramType] },
          { id: 'orbit', visualKind: 'orbit', label: { sk: 'Keplerova orbita', en: 'Keplerian Orbit' }, caption: DIAGRAM_CAPTIONS.orbit },
          { id: 'spectrum', visualKind: 'spectrum', label: { sk: 'Spektrálne čiary', en: 'Spectral Lines' }, caption: DIAGRAM_CAPTIONS.spectrum },
          { id: 'telescope-optics', visualKind: 'telescope-optics', label: { sk: 'Optika Newtona', en: 'Newtonian Optics' }, caption: DIAGRAM_CAPTIONS['telescope-optics'] },
        ],
    explanation: {
      sk: DIAGRAM_CAPTIONS[diagramType].sk,
      en: DIAGRAM_CAPTIONS[diagramType].en,
    },
  });

  return [...baseQuestions, ...extraQuestions];
}

export function buildLessonDepthLayers(
  lesson: AcademyLesson,
  ageGroup: AcademyAgeGroup = 'adult'
): Record<AcademyDepthLevel, LessonDepthLayer> {
  const fieldId = getFieldForLesson(lesson);
  const field = ACADEMY_STUDY_FIELDS.find((f) => f.id === fieldId) || ACADEMY_STUDY_FIELDS[0];
  const diagramType = COURSE_TO_DIAGRAM[lesson.courseId] || 'orbit';
  const allQuestions = getDepthQuestionsForLesson(lesson, fieldId);

  const ageToneSk =
    ageGroup === 'kids'
      ? 'Jednoduché prirovnanie pre mladých objaviteľov: '
      : ageGroup === 'youth'
      ? 'Prehľadný výklad pre žiakov a študentov: '
      : '';

  return {
    basic: {
      level: 'basic',
      estimatedMinutes: 5,
      explanation: {
        sk: `${ageToneSk}${lesson.intro.sk}\n\nHlavná myšlienka: ${lesson.summary.sk}\n\nKľúčový poznatok: ${lesson.facts[0]?.sk || lesson.content.sk}`,
        en: `${lesson.intro.en}\n\nCore takeaway: ${lesson.summary.en}`,
      },
      diagramType,
      diagramCaption: DIAGRAM_CAPTIONS[diagramType],
      realExamples: [
        {
          sk: `Pozorovateľný jav z Arnutoviec: ${lesson.practicalTask.sk}`,
          en: `Observable phenomenon: ${lesson.practicalTask.en}`,
        },
      ],
      practiceQuestions: allQuestions.filter((q) => q.depth === 'basic' || q.type === 'true-false').slice(0, 3),
    },
    extended: {
      level: 'extended',
      estimatedMinutes: 12,
      explanation: {
        sk: `${lesson.content.sk}\n\nPrepojenie s reálnou astronómiou:\n${lesson.facts.map((f) => `• ${f.sk}`).join('\n')}`,
        en: `${lesson.content.en}\n\nReal astronomy notes:\n${lesson.facts.map((f) => `• ${f.en}`).join('\n')}`,
      },
      diagramType,
      diagramCaption: DIAGRAM_CAPTIONS[diagramType],
      realExamples: [
        {
          sk: `Príklad praxe: ${lesson.practicalTask.sk}`,
          en: `Practical example: ${lesson.practicalTask.en}`,
        },
        ...(lesson.facts.map((f) => ({ sk: f.sk, en: f.en }))),
      ],
      practiceQuestions: allQuestions.filter((q) => q.type !== 'calculation' && q.type !== 'open-ended').slice(0, 5),
    },
    expert: {
      level: 'expert',
      estimatedMinutes: 22,
      explanation: {
        sk: `${lesson.content.sk}\n\nOdborný astrofyzikálny rámec (${field.title.sk}):\nTento modul sa opiera o overené fyzikálne princípy a kvantitatívne merania. ${
          lesson.uncertaintyNote ? `\n\nPoznámka o vedeckej neistote a limitoch poznania: ${lesson.uncertaintyNote.sk}` : ''
        }`,
        en: `${lesson.content.en}\n\nScientific & astrophysical framework (${field.title.en}): Quantitative analysis with verified physical laws.${
          lesson.uncertaintyNote ? `\n\nScientific uncertainty note: ${lesson.uncertaintyNote.en}` : ''
        }`,
      },
      physicalLaws: [
        field.id === 'kozmologia'
          ? 'Hubblov-Lemaîtrov zákon expanzie a všeobecná relativita (metrika FLRW)'
          : field.id === 'cierne-diery'
          ? 'Einsteinove rovnice poľa a Schwarzschildova metrika'
          : field.id === 'astrofyzika' || field.id === 'hviezdna-astronomia'
          ? 'Planckov zákon žiarenia, Stefanov-Boltzmannov zákon a hydrostatická rovnováha'
          : 'Newtonov gravitačný zákon a Keplerove zákony pohybu telies',
      ],
      formulas: field.keyFormulas.map((expr, idx) => ({
        name: {
          sk: `Kľúčový vzťah ${idx + 1} (${field.title.sk})`,
          en: `Key equation ${idx + 1} (${field.title.en})`,
        },
        expression: expr,
        variables: {
          sk: 'Jednotky v sústave SI alebo astronomických jednotkách (AU, pc, M☉) — overiteľné v Laboratóriu Orion.',
          en: 'SI or astronomical units (AU, pc, M☉) — verifiable in Virtual Lab.',
        },
      })),
      diagramType,
      diagramCaption: DIAGRAM_CAPTIONS[diagramType],
      realExamples: [
        ...(lesson.facts.map((f) => ({ sk: f.sk, en: f.en }))),
        {
          sk: `Vedecká nadväznosť: ${lesson.nextConnection?.sk || 'Aplikujte získané vzťahy v sekcii Virtuálne laboratórium a Vedecké projekty.'}`,
          en: `Research continuation: ${lesson.nextConnection?.en || 'Apply these equations in Virtual Lab and Science Projects.'}`,
        },
      ],
      scientificSources: [
        { label: 'NASA Science Portal', url: 'https://science.nasa.gov/universe/' },
        { label: 'ESA Science & Exploration', url: 'https://www.esa.int/directorates/about-us/directorates/science' },
        { label: 'ESO Educational & Science Archive', url: 'https://www.eso.org/public/' },
      ],
      practiceQuestions: allQuestions,
    },
  };
}

/**
 * Banka všetkých 10 typov interaktívnych otázok pre sekciu Testy a skúšky
 */
export const TEN_QUESTION_TYPES_SHOWCASE: InteractiveQuestion[] = [
  {
    id: 'showcase-single',
    type: 'single-choice',
    fieldId: 'astronomicka-technika',
    prompt: {
      sk: '1. [Výber jednej odpovede] Aké zväčšenie dosiahnete na ďalekohľade 130/650 s 20 mm okulárom?',
      en: '1. [Single Choice] What magnification does a 650 mm telescope give with a 20 mm eyepiece?',
    },
    options: [
      { sk: '32.5×', en: '32.5x' },
      { sk: '65×', en: '65x' },
      { sk: '130×', en: '130x' },
      { sk: '13×', en: '13x' },
    ],
    correctIndex: 0,
    explanation: {
      sk: 'Zväčšenie M = f_obj / f_ok = 650 / 20 = 32.5×. Ostatné hodnoty by vyžadovali 10 mm, 5 mm alebo 50 mm okulár.',
      en: 'Magnification M = 650 / 20 = 32.5x.',
    },
  },
  {
    id: 'showcase-multi',
    type: 'multi-select',
    fieldId: 'slnecna-sustava',
    prompt: {
      sk: '2. [Výber viacerých odpovedí] Ktoré z nasledujúcich telies sú ľadoví obri Slnečnej sústavy?',
      en: '2. [Multiple Select] Which of the following are ice giants in the Solar System?',
    },
    options: [
      { sk: 'Urán', en: 'Uranus' },
      { sk: 'Jupiter', en: 'Jupiter' },
      { sk: 'Neptún', en: 'Neptune' },
      { sk: 'Saturn', en: 'Saturn' },
    ],
    correctIndices: [0, 2],
    explanation: {
      sk: 'Urán a Neptún sú ľadoví obri (bohatí na vodu, amoniak a metán). Jupiter a Saturn sú plynní obri tvorení prevažne vodíkom a héliom.',
      en: 'Uranus and Neptune are ice giants; Jupiter and Saturn are gas giants.',
    },
  },
  {
    id: 'showcase-tf',
    type: 'true-false',
    fieldId: 'hviezdna-astronomia',
    prompt: { sk: '3. [Pravda / Nepravda] Posúďte výrok o hmotnosti a životnosti hviezd:', en: '3. [True / False] Evaluate star mass vs lifetime:' },
    statement: {
      sk: 'Hmotnejšie hviezdy (napr. triedy O a B) žiaria oveľa silnejšie, a preto svoj vodík v jadre spália rýchlejšie než červené trpaslíky.',
      en: 'More massive stars (O/B) shine much more luminously and therefore exhaust their core hydrogen faster than red dwarfs.',
    },
    correctAnswer: true,
    explanation: {
      sk: 'Pravda! Keďže svietivosť rastie zhruba ako M^3.5, životnosť na hlavnej postupnosti klesá ako M^-2.5.',
      en: 'True! Luminosity scales roughly as M^3.5, so lifetime scales inversely as M^-2.5.',
    },
  },
  {
    id: 'showcase-fill',
    type: 'fill-blank',
    fieldId: 'pozorovacia-astronomia',
    prompt: {
      sk: '4. [Dopĺňanie slov] Doplňte chýbajúci odborný pojem:',
      en: '4. [Fill in the Blank] Complete the astronomical term:',
    },
    templateText: {
      sk: 'Hranica medzi osvetlenou a neosvetlenou časťou Mesiaca, pozdĺž ktorej vrhajú krátery najdlhšie tiene, sa nazýva ____.',
      en: 'The boundary between the lit and dark sides of the Moon, where craters cast crisp shadows, is called the ____.',
    },
    acceptedAnswers: ['terminátor', 'terminator'],
    explanation: {
      sk: 'Správny pojem je terminátor (z lat. terminus – hranica). Práve pozdĺž terminátora je reliéf krátera najlepšie viditeľný.',
      en: 'The correct term is terminator.',
    },
  },
  {
    id: 'showcase-match',
    type: 'term-match',
    fieldId: 'kozmologia',
    prompt: {
      sk: '5. [Priraďovanie pojmov] Spojte kozmologický alebo optický pojem s jeho významom:',
      en: '5. [Term Matching] Pair each concept with its meaning:',
    },
    pairs: [
      { id: 'c1', left: { sk: 'Červený posun (z)', en: 'Redshift (z)' }, right: { sk: 'Predĺženie vlnovej dĺžky svetla vzďaľujúcej sa galaxie', en: 'Stretching of wavelength due to cosmic expansion' } },
      { id: 'c2', left: { sk: 'Schwarzschildov polomer', en: 'Schwarzschild radius' }, right: { sk: 'Polomer horizontu udalostí nerotujúcej čiernej diery', en: 'Event horizon radius of a non-rotating black hole' } },
      { id: 'c3', left: { sk: 'Svetelný rok (ly)', en: 'Light-year (ly)' }, right: { sk: 'Vzdialenosť, ktorú prejde svetlo vo vákuu za jeden juliánsky rok', en: 'Distance traveled by light in vacuum in one Julian year' } },
    ],
    explanation: {
      sk: 'Červený posun meria expanziu, Rs určuje hranicu čiernej diery a svetelný rok je jednotka vzdialenosti (nie času!).',
      en: 'Redshift tracks expansion, Rs marks the event horizon, and light-year is a unit of distance.',
    },
  },
  {
    id: 'showcase-img',
    type: 'image-match',
    fieldId: 'exoplanety',
    prompt: {
      sk: '6. [Priraďovanie obrázkov/schém] Ktorá schéma zobrazuje metódu detekcie exoplanéty meraním poklesu jasnosti hviezdy?',
      en: '6. [Diagram Matching] Which schematic shows exoplanet detection via stellar brightness dip?',
    },
    targetDescription: DIAGRAM_CAPTIONS.transit,
    correctItemId: 'transit',
    items: [
      { id: 'orbit', visualKind: 'orbit', label: { sk: 'Eliptická dráha', en: 'Elliptical orbit' }, caption: DIAGRAM_CAPTIONS.orbit },
      { id: 'transit', visualKind: 'transit', label: { sk: 'Tranzitná krivka', en: 'Transit light curve' }, caption: DIAGRAM_CAPTIONS.transit },
      { id: 'eclipse', visualKind: 'eclipse', label: { sk: 'Tieň zatmenia', en: 'Eclipse shadow' }, caption: DIAGRAM_CAPTIONS.eclipse },
      { id: 'black-hole', visualKind: 'black-hole', label: { sk: 'Čierna diera', en: 'Black hole' }, caption: DIAGRAM_CAPTIONS['black-hole'] },
    ],
    explanation: {
      sk: 'Tranzitná krivka ukazuje charakteristický plochý pokles jasnosti hviezdy ΔF/F = (Rp/R★)² počas prechodu planéty.',
      en: 'The transit light curve displays the characteristic brightness dip during disk crossing.',
    },
  },
  {
    id: 'showcase-calc',
    type: 'calculation',
    fieldId: 'exoplanety',
    prompt: {
      sk: '7. [Astronomický výpočet] Exoplanéta má polomer Rp = 0.10 R★. O koľko percent klesne jasnosť hviezdy počas jej tranzitu? (Zadajte číslo v %)',
      en: '7. [Calculation] An exoplanet has Rp = 0.10 R★. By what percentage does stellar brightness drop during transit?',
    },
    formulaHint: 'ΔF / F (%) = (Rp / R★)² × 100',
    unit: '%',
    expectedValue: 1,
    tolerancePercent: 5,
    stepsSk: '(0.10)² = 0.01 = 1 % pokles jasnosti.',
    stepsEn: '(0.10)² = 0.01 = 1% flux drop.',
    explanation: {
      sk: 'Hĺbka tranzitu závisí od štvorca pomeru polomerov: (0.10)² = 0.01 = 1 %.',
      en: 'Transit depth scales with area ratio (Rp/R★)² = 1%.',
    },
  },
  {
    id: 'showcase-open',
    type: 'open-ended',
    fieldId: 'astronomicka-fotografia',
    prompt: {
      sk: '8. [Otvorená odpoveď] Vysvetlite, prečo astrofotografi skladajú desiatky kratších expozícií a snímajú aj dark/flat kalibračné snímky.',
      en: '8. [Open Ended] Explain why astrophotographers stack multiple exposures and capture dark/flat calibration frames.',
    },
    rubricKeywords: ['šum', 'snr', 'signál', 'kalibr', 'dark', 'flat', 'vinět', 'vinet'],
    sampleAnswer: {
      sk: 'Skladanie N snímok zvyšuje pomer signálu k šumu (SNR ∝ √N). Dark snímky odstraňujú tepelný prúd senzora a flat snímky korigujú vinetáciu a prach v optike.',
      en: 'Stacking improves SNR by √N, dark frames subtract thermal dark current, and flat frames correct vignetting and dust shadows.',
    },
    explanation: {
      sk: 'Dobrá odpoveď spomenie zlepšenie SNR pri skladaní a úlohu tepelného/optického čistenia cez dark a flat snímky.',
      en: 'Key concepts: SNR improvement via stacking plus thermal/optical calibration.',
    },
  },
  {
    id: 'showcase-problem',
    type: 'scientific-problem',
    fieldId: 'vedecky-vyskum',
    prompt: {
      sk: '9. [Riešenie vedeckého problému] Počas pozorovania v Arnutovciach klesla teplota na +4 °C a rosný bod je +3.8 °C. Obraz v teleskope náhle zoslabol a stratil kontrast. Čo je najpravdepodobnejšia príčina a riešenie?',
      en: '9. [Scientific Problem Solving] At +4°C air temperature and +3.8°C dew point, telescope images suddenly dim and lose contrast. What happened?',
    },
    options: [
      { sk: 'Na sekundárnom zrkadle alebo okulári kondenzuje rosa (teplota ≈ rosný bod); treba použiť rosnicu alebo jemný ohrev.', en: 'Dew condensed on optics because temp ≈ dew point; use a dew shield or heater.' },
      { sk: 'Zem sa v tej chvíli otočila mimo galaxie.', en: 'Earth rotated outside the galaxy.' },
      { sk: 'Slnko náhle vyhaslo.', en: 'The Sun went dark.' },
      { sk: 'Zväčšenie okulára sa spontánne zmenšilo na polovicu.', en: 'Eyepiece focal length halved spontaneously.' },
    ],
    correctIndex: 0,
    explanation: {
      sk: 'Keď teplota klesne k rosnému bodu (rozdiel < 1 °C), vodná para kondenzuje na chladnej optike, rozptyľuje svetlo a ničí kontrast.',
      en: 'When temperature reaches dew point, moisture condenses on optical surfaces and scatters light.',
    },
  },
  {
    id: 'showcase-sim',
    type: 'simulation-based',
    fieldId: 'astrofyzika',
    prompt: {
      sk: '10. [Otázka zo simulácie] V experimente Spektrum svetla zvýšte povrchovú teplotu hviezdy z 3 500 K na 10 000 K. Kam sa posunie maximum žiarenia λ_max?',
      en: '10. [Simulation-Based] In the Light Spectrum experiment, raise stellar temperature from 3,500 K to 10,000 K. Where does the peak λ_max shift?',
    },
    simulationContext: {
      sk: 'Overte v Laboratóriu Orion → Experiment so spektrom svetla (Wienov posunovací zákon).',
      en: 'Verify in Virtual Lab → Light Spectrum simulator.',
    },
    options: [
      { sk: 'Kratšie vlnové dĺžky (z infračervenej/červenej do modrej až UV)', en: 'Shorter wavelengths (from IR/red toward blue/UV)' },
      { sk: 'Dlhšie vlnové dĺžky (do rádiového pásma)', en: 'Longer wavelengths (into radio bands)' },
      { sk: 'Maximum zostane presne na 656 nm', en: 'Peak remains fixed at 656 nm' },
      { sk: 'Spektrum úplne zmizne', en: 'Spectrum disappears' },
    ],
    correctIndex: 0,
    explanation: {
      sk: 'Podľa Wienovho posunovacieho zákona λ_max = b / T: čím je hviezda horúcejšia, tým kratšiu vlnovú dĺžku má maximum jej vyžarovania (modrobiele hviezdy).',
      en: 'By Wien’s Law λ_max = b/T, hotter stars peak at shorter, bluer wavelengths.',
    },
  },
];

export const ACADEMY_EXAMS_V2: AcademyExam[] = [
  {
    id: 'exam-comprehensive',
    title: {
      sk: 'Komplexná maturitná / univerzitná skúška Akadémie Orion',
      en: 'Orion Academy Comprehensive Exam',
    },
    description: {
      sk: 'Overuje všetkých 10 typov interaktívnych otázok naprieč hlavnými odbormi (limit pre zloženie: 70 %).',
      en: 'Covers all 10 interactive question types across core astronomy fields (70% pass threshold).',
    },
    passThreshold: 70,
    questions: [],
    interactiveQuestions: TEN_QUESTION_TYPES_SHOWCASE,
  },
  ...ACADEMY_COURSES.map((course) => {
    const courseLessons = ACADEMY_LESSONS.filter((l) => l.courseId === course.id);
    const questions = courseLessons.map((l) => l.quiz[0]).filter(Boolean);
    return {
      id: `exam-course-${course.id}`,
      courseId: course.id,
      fieldId: getFieldForCourse(course.id),
      title: {
        sk: `Záverečná skúška kurzu ${course.id}: ${course.title.sk}`,
        en: `Course ${course.id} Final Exam: ${course.title.en}`,
      },
      description: {
        sk: `10 otázok z celého kurzu „${course.title.sk}“. Úspešnosť ≥ 70 % odomyká certifikát kurzu.`,
        en: `10 questions covering "${course.title.en}". Scoring ≥ 70% unlocks the course certificate.`,
      },
      passThreshold: 70,
      questions,
    };
  }),
];
