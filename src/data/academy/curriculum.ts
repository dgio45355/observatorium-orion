import {
  AcademyAgeGroup,
  AcademyDepthLevel,
  AcademyExam,
  AcademyLesson,
  AcademyPracticalTarget,
  AcademyStudyPathId,
  InteractiveQuestion,
  InteractiveQuestionType,
  LessonDepthLayer,
  LocalizedText,
} from '../../types/academy';
import { ACADEMY_COURSES } from '../academyCoursesMeta';

export const COURSE_FIELD_MAP: Record<number, string> = {
  1: 'pozorovacia-astronomia',
  2: 'optika-a-pristroje',
  3: 'slnecna-sustava',
  4: 'hviezdna-evolucia',
  5: 'galaxie-a-vesmir',
  6: 'kozmologia',
  7: 'exoplanety',
  8: 'astrofotografia',
  9: 'kozmicky-vyskum',
  10: 'vedecky-vyskum',
};

export function getFieldForLesson(lesson: AcademyLesson): string {
  if (lesson.fieldId) return lesson.fieldId;
  return COURSE_FIELD_MAP[lesson.courseId] || 'pozorovacia-astronomia';
}

export interface AcademyStudyPathMeta {
  id: AcademyStudyPathId;
  badgeText: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  recommendedFor: LocalizedText;
}

export const ACADEMY_STUDY_PATHS: AcademyStudyPathMeta[] = [
  {
    id: 'free',
    badgeText: { sk: 'FLEXIBILNÁ', en: 'FLEXIBLE' },
    title: { sk: 'Voľné objavovanie tém', en: 'Free Topic Exploration' },
    description: {
      sk: 'Študujte ľubovoľnú zo 100 lekcií alebo 13 experimentov v ľubovoľnom poradí podľa toho, čo vás dnes zaujíma.',
      en: 'Jump straight into any lesson or lab simulation in any order.',
    },
    recommendedFor: { sk: 'Zvedaví pozorovatelia', en: 'Curious observers' },
  },
  {
    id: 'sequential',
    badgeText: { sk: 'ODPORÚČANÁ', en: 'RECOMMENDED' },
    title: { sk: 'Systematická postupnosť (1 → 100)', en: 'Sequential Path (1 → 100)' },
    description: {
      sk: 'Nadväzujúce lekcie od základov oblohy cez prácu s ďalekohľadom až po relavistickú astrofyziku a dátovú analýzu.',
      en: 'Structured progression from basic skywatching to astrophysics and data science.',
    },
    recommendedFor: { sk: 'Kompletné štúdium', en: 'Full curriculum' },
  },
  {
    id: 'thematic',
    badgeText: { sk: 'ŠPECIALIZÁCIA', en: 'THEMATIC' },
    title: { sk: 'Tematická cesta podľa odborov', en: 'Thematic Field Focus' },
    description: {
      sk: 'Zamerajte sa cielene na vybrané odbory ako Exoplanéty, Astrofotografia alebo Relativita.',
      en: 'Focus deeply on chosen fields like Exoplanets, Astrophotography, or Relativity.',
    },
    recommendedFor: { sk: 'Hlbšie zameranie', en: 'Focused specialists' },
  },
  {
    id: 'individual',
    badgeText: { sk: 'VLASTNÉ TEMPO', en: 'SELF-PACED' },
    title: { sk: 'Individuálny študijný plán', en: 'Individual Study Plan' },
    description: {
      sk: 'Prispôsobte si ciele, preferovanú hĺbku výkladu (Základná / Rozšírená / Odborná) aj osobný profil obtiažnosti.',
      en: 'Customize your goals, explanation depth, and weekly study pace.',
    },
    recommendedFor: { sk: 'Samoukovia', en: 'Independent learners' },
  },
  {
    id: 'specialized',
    badgeText: { sk: 'TERÉN & OPTIKA', en: 'PRACTICAL' },
    title: { sk: 'Pozorovateľská a experimentálna dráha', en: 'Observer & Lab Track' },
    description: {
      sk: 'Prepojenie lekcií priamo s Laboratóriom Orion, plánovaním nocí v Arnutovciach a teleskopom 130/650.',
      en: 'Connects lessons directly to Orion Lab simulations and real telescope planning.',
    },
    recommendedFor: { sk: 'Majitelia ďalekohľadov', en: 'Telescope users' },
  },
  {
    id: 'preparatory',
    badgeText: { sk: 'SKÚŠKY & OLYMPIÁDA', en: 'EXAM PREP' },
    title: { sk: 'Príprava na komplexné skúšky', en: 'Comprehensive Exam Prep' },
    description: {
      sk: 'Dôraz na výpočtové úlohy, 10 typov interaktívnych otázok, overovanie chybných predpokladov a certifikát.',
      en: 'Emphasizes physics calculations, multi-format problem solving, and final certification.',
    },
    recommendedFor: { sk: 'Študenti & olympiády', en: 'Students & olympiad prep' },
  },
];

export const TEN_QUESTION_TYPES_SHOWCASE: { type: InteractiveQuestionType; labelSk: string }[] = [
  { type: 'single-choice', labelSk: '1. Výber jednej odpovede' },
  { type: 'multi-select', labelSk: '2. Výber viacerých odpovedí' },
  { type: 'true-false', labelSk: '3. Pravda / Nepravda' },
  { type: 'fill-blank', labelSk: '4. Dopĺňanie chýbajúceho pojmu' },
  { type: 'term-match', labelSk: '5. Priraďovanie pojmov k definíciám' },
  { type: 'image-match', labelSk: '6. Priraďovanie astronomickej schémy' },
  { type: 'calculation', labelSk: '7. Astronomický numerický výpočet' },
  { type: 'open-ended', labelSk: '8. Otvorená odpoveď s kľúčovými pojmami' },
  { type: 'scientific-problem', labelSk: '9. Vedecký pozorovací problém' },
  { type: 'simulation-based', labelSk: '10. Úloha zo simulačného modelu' },
];

export function buildLessonDepthLayers(
  lesson: AcademyLesson,
  ageGroup: AcademyAgeGroup = 'adult'
): Record<AcademyDepthLevel, LessonDepthLayer> {
  const course = ACADEMY_COURSES.find((c) => c.id === lesson.courseId);
  const diagramMap: Record<number, LessonDepthLayer['diagramType']> = {
    1: 'orbit',
    2: 'telescope-optics',
    3: 'eclipse',
    4: 'hr-diagram',
    5: 'spectrum',
    6: 'black-hole',
    7: 'transit',
    8: 'telescope-optics',
    9: 'orbit',
    10: 'expansion',
  };
  const diagramType = diagramMap[lesson.courseId] || 'orbit';

  const ageToneSk =
    ageGroup === 'kids'
      ? 'Predstavte si to ako veľký vesmírny príbeh: '
      : ageGroup === 'youth'
      ? 'Na úrovni stredoškolskej fyziky a pozorovania platí: '
      : ageGroup === 'researcher'
      ? 'Z pohľadu modernej pozorovacej astrofyziky a meraní: '
      : '';

  const firstTerm = lesson.terms[0];
  const firstFact = lesson.facts[0];

  const practiceBasic: InteractiveQuestion[] = [
    {
      id: `l-${lesson.id}-b1`,
      type: 'true-false',
      prompt: { sk: 'Overte základné tvrdenie k lekcii:', en: 'Verify the core statement:' },
      statement: firstFact || lesson.summary,
      correctAnswer: true,
      explanation: lesson.summary,
    },
    ...(lesson.quiz[0]
      ? [
          {
            id: `l-${lesson.id}-b2`,
            type: 'single-choice' as const,
            prompt: lesson.quiz[0].question,
            options: lesson.quiz[0].options,
            correctIndex: lesson.quiz[0].correctIndex,
            explanation: lesson.quiz[0].explanation,
          },
        ]
      : []),
  ];

  const practiceExtended: InteractiveQuestion[] = [
    ...practiceBasic,
    {
      id: `l-${lesson.id}-e1`,
      type: 'term-match',
      prompt: { sk: 'Priraďte odborné pojmy z tejto lekcie k ich definíciám:', en: 'Match the lesson terms to definitions:' },
      pairs: (lesson.terms.length >= 2
        ? lesson.terms.slice(0, 3)
        : [
            { term: { sk: 'Astronomická jednotka (AU)', en: 'Astronomical Unit' }, definition: { sk: 'Stredná vzdialenosť Zeme od Slnka (~149.6 mil. km).', en: 'Mean Earth–Sun distance.' } },
            { term: { sk: 'Magnitúda', en: 'Magnitude' }, definition: { sk: 'Logaritmická stupnica jasnosti nebeských telies.', en: 'Logarithmic brightness scale.' } },
          ]
      ).map((t, idx) => ({ id: `p-${idx}`, left: t.term, right: t.definition })),
      explanation: {
        sk: 'Presné rozlišovanie odborných pojmov zabraňuje omylom pri plánovaní pozorovaní aj čítaní máp.',
        en: 'Precise terminology prevents errors during observing and sky-chart reading.',
      },
    },
  ];

  const practiceExpert: InteractiveQuestion[] = [
    ...practiceExtended,
    {
      id: `l-${lesson.id}-x1`,
      type: 'open-ended',
      prompt: {
        sk: `Stručne vlastnými slovami vysvetlite, aký fyzikálny princíp alebo pozorovacie obmedzenie je kľúčové v téme „${lesson.title.sk}“.`,
        en: `Explain in your own words the key physical principle behind "${lesson.title.en}".`,
      },
      rubricKeywords: firstTerm ? [firstTerm.term.sk.split(' ')[0].toLowerCase(), 'svetlo', 'vesmír'] : ['fyzik', 'pozorovan'],
      sampleAnswer: lesson.summary,
      explanation: lesson.summary,
    },
  ];

  return {
    basic: {
      level: 'basic',
      estimatedMinutes: 10,
      explanation: {
        sk: `${ageToneSk}${lesson.intro.sk}\n\n${lesson.facts.map((f) => `• ${f.sk}`).join('\n')}\n\nZhrnutie: ${lesson.summary.sk}`,
        en: `${lesson.intro.en}\n\n${lesson.facts.map((f) => `• ${f.en}`).join('\n')}\n\nSummary: ${lesson.summary.en}`,
      },
      diagramType,
      diagramCaption: {
        sk: `Schéma k lekcii ${lesson.id}: ${lesson.title.sk}`,
        en: `Diagram for Lesson ${lesson.id}: ${lesson.title.en}`,
      },
      realExamples: lesson.facts.slice(0, 2),
      practiceQuestions: practiceBasic,
    },
    extended: {
      level: 'extended',
      estimatedMinutes: 15,
      explanation: {
        sk: `${ageToneSk}${lesson.content.sk}\n\n${lesson.uncertaintyNote ? `Poznámka k neistotám merania: ${lesson.uncertaintyNote.sk}` : ''}`,
        en: `${lesson.content.en}\n\n${lesson.uncertaintyNote ? `Measurement note: ${lesson.uncertaintyNote.en}` : ''}`,
      },
      diagramType,
      diagramCaption: {
        sk: `Detailná vizualizácia javu (${course?.title.sk || 'Astronómia'})`,
        en: `Detailed visualization (${course?.title.en || 'Astronomy'})`,
      },
      realExamples: lesson.facts,
      practiceQuestions: practiceExtended,
    },
    expert: {
      level: 'expert',
      estimatedMinutes: 25,
      explanation: {
        sk: `${lesson.content.sk}\n\n[Odborný kontext]: Pri vyhodnocovaní pozorovaní v Arnutovciach (48.99° N, 20.53° E, Bortle 4) alebo pri redukcii vedeckých dát treba dôsledne odlíšiť inštrumentálne limity (difrakcia, seeing, šum detektora) od fyzikálnej reality zdroja. ${lesson.nextConnection?.sk || ''}`,
        en: `${lesson.content.en}\n\n[Expert Context]: Distinguish instrumental limits (diffraction, atmospheric seeing, detector noise) from intrinsic source astrophysics. ${lesson.nextConnection?.en || ''}`,
      },
      physicalLaws: [
        'Zákon zachovania energie a momentu hybnosti v centrálnom gravitačnom poli',
        'Planckov zákon vyžarovania absolútne čierneho telesa a Dopplerov posun spektier',
        'Vlnová optika a Rayleighovo kritérium rozlíšenia apertúry teleskopu',
      ],
      formulas: [
        {
          name: { sk: 'Optické rozlíšenie (Dawesov limit)', en: 'Dawes Resolving Limit' },
          expression: 'θ = 116" / D_mm',
          variables: { sk: 'D_mm = priemer objektívu v mm (pre Bresser 130 mm → 0.89")', en: 'D_mm = aperture in mm' },
        },
        {
          name: { sk: '3. Keplerov zákon', en: 'Kepler’s Third Law' },
          expression: 'T² = a³ / M_★',
          variables: { sk: 'T [roky], a [AU], M_★ [M☉]', en: 'T [yr], a [AU], M_star [M_sun]' },
        },
      ],
      diagramType,
      diagramCaption: {
        sk: `Vedecká schéma javu a vzťahov k téme „${lesson.title.sk}“`,
        en: `Scientific diagram for "${lesson.title.en}"`,
      },
      realExamples: [
        ...lesson.facts,
        {
          sk: `Aplikácia v teréne: ${lesson.practicalTask.sk}`,
          en: `Field application: ${lesson.practicalTask.en}`,
        },
      ],
      scientificSources: [
        { label: 'NASA Science', url: 'https://science.nasa.gov/' },
        { label: 'ESA Space Science', url: 'https://www.esa.int/directorates/about-us/directorates/science' },
        { label: 'SIMBAD Database', url: 'https://simbad.cds.unistra.fr/' },
      ],
      practiceQuestions: practiceExpert,
    },
  };
}

const COMPREHENSIVE_10_QUESTIONS: InteractiveQuestion[] = [
  {
    id: 'comp-q1',
    type: 'single-choice',
    fieldId: 'pozorovacia-astronomia',
    prompt: {
      sk: 'Ktorá hviezda je skutočne najjasnejšou hviezdou na nočnej oblohe pri pohľade zo Zeme (nie Polárka)?',
      en: 'Which star is the brightest star in Earth’s night sky?',
    },
    options: [
      { sk: 'Polárka (α UMi)', en: 'Polaris' },
      { sk: 'Sírius (α CMa)', en: 'Sirius' },
      { sk: 'Vega (α Lyr)', en: 'Vega' },
      { sk: 'Betelgeuse (α Ori)', en: 'Betelgeuse' },
    ],
    correctIndex: 1,
    explanation: {
      sk: 'Sírius vo Veľkom psovi má zdanlivú magnitúdu −1.46 mag; Polárka je až okolo 48. miesta (+1.98 mag), no leží blízko severného svetového pólu.',
      en: 'Sirius shines at magnitude -1.46, far brighter than Polaris (+1.98).',
    },
  },
  {
    id: 'comp-q2',
    type: 'multi-select',
    fieldId: 'slnecna-fyzika',
    prompt: {
      sk: 'Označte VŠETKY bezpečné postupy pri pozorovaní Slnka ďalekohľadom (vyberte viac možností):',
      en: 'Select ALL safe solar observing practices:',
    },
    options: [
      { sk: 'Použiť certifikovaný predný fóliový filter AstroSolar OD 5.0 pred objektívom', en: 'Use a certified front-aperture AstroSolar OD 5.0 filter' },
      { sk: 'Zakryť alebo sňať optický hľadáčik', en: 'Cap or remove the optical finderscope' },
      { sk: 'Použiť malý skrutkovací okulárový filter „Sun“ za okulárom', en: 'Use a screw-in eyepiece Sun filter' },
      { sk: 'Použiť nepriamu projekciu obrazu na tienidlo bez pozerania do okulára', en: 'Use indirect solar projection onto a screen' },
    ],
    correctIndices: [0, 1, 3],
    explanation: {
      sk: 'Malé okulárové filtre v ohnisku praskajú teplom v zlomku sekundy. Bezpečný je výhradne certifikovaný predný filter pred celým objektívom (a zakrytý hľadáčik) alebo projekcia.',
      en: 'Eyepiece solar filters can shatter under focused heat; always filter at the front aperture.',
    },
  },
  {
    id: 'comp-q3',
    type: 'true-false',
    fieldId: 'pozorovacia-astronomia',
    prompt: { sk: 'Posúďte pravdivosť nasledujúceho tvrdenia:', en: 'True or false:' },
    statement: {
      sk: 'Svetelný rok (ly) je astronomická jednotka času, ktorá udáva trvanie obehu Zeme okolo stredu galaxie.',
      en: 'A light-year is a unit of time.',
    },
    correctAnswer: false,
    explanation: {
      sk: 'Svetelný rok je jednotka VZDIALENOSTI (~9.461 × 10¹² km), ktorú svetlo vo vákuu prejde za jeden rok.',
      en: 'A light-year is a unit of distance (~9.461 trillion km), not time.',
    },
  },
  {
    id: 'comp-q4',
    type: 'fill-blank',
    fieldId: 'hviezdna-evolucia',
    prompt: { sk: 'Doplňte chýbajúci odborný názov diagramu:', en: 'Fill in the missing term:' },
    templateText: {
      sk: 'Závislosť medzi svietivosťou hviezd a ich povrchovou teplotou (spektrálnou triedou) zobrazuje ____ diagram.',
      en: 'The graph plotting stellar luminosity versus temperature is the ____ diagram.',
    },
    acceptedAnswers: ['H-R', 'HR', 'Hertzsprungov-Russellov', 'Hertzsprung-Russell'],
    explanation: {
      sk: 'Hertzsprungov-Russellov (H-R) diagram je základným nástrojom na sledovanie vývoja hviezd od hlavnej postupnosti po biele trpaslíky.',
      en: 'The Hertzsprung-Russell (H-R) diagram maps stellar evolution.',
    },
  },
  {
    id: 'comp-q5',
    type: 'term-match',
    fieldId: 'optika-a-pristroje',
    prompt: { sk: 'Priraďte astronomické veličiny k ich fyzikálnemu významu:', en: 'Match terms to definitions:' },
    pairs: [
      { id: 'tm-1', left: { sk: 'Perihélium', en: 'Perihelion' }, right: { sk: 'Bod eliptickej dráhy najbližší k Slnku', en: 'Closest point to the Sun' } },
      { id: 'tm-2', left: { sk: 'Seeing', en: 'Seeing' }, right: { sk: 'Pokojnosť a stabilita obrazu v atmosfére', en: 'Atmospheric steadiness' } },
      { id: 'tm-3', left: { sk: 'Výstupná pupila', en: 'Exit pupil' }, right: { sk: 'Priemer svetelného lúča z okulára (D / M)', en: 'Beam width leaving eyepiece' } },
    ],
    explanation: {
      sk: 'V perihéliu sa planéta pohybuje najrýchlejšie; pokojný seeing umožňuje vysoké zväčšenia; výstupná pupila určuje jas obrazu.',
      en: 'Orbit geometry, atmospheric turbulence, and eyepiece optics all shape telescope performance.',
    },
  },
  {
    id: 'comp-q6',
    type: 'image-match',
    fieldId: 'relativisticka-astrofyzika',
    prompt: { sk: 'Vyberte schému, ktorá zobrazuje Schwarzschildovu čiernu dieru a fotónovú sféru:', en: 'Select the black hole & photon sphere diagram:' },
    targetDescription: { sk: 'Horizont udalostí, fotónová sféra a akrečné zakrivenie časopriestoru', en: 'Event horizon & photon sphere' },
    items: [
      { id: 'img-orbit', visualKind: 'orbit', label: { sk: 'Eliptická Keplerova dráha', en: 'Elliptical orbit' }, caption: { sk: 'Ohnisko a perihélium', en: 'Focus & perihelion' } },
      { id: 'img-bh', visualKind: 'black-hole', label: { sk: 'Horizont udalostí & fotónová sféra', en: 'Event horizon & photon sphere' }, caption: { sk: 'R_s = 2GM/c²', en: 'R_s = 2GM/c²' } },
      { id: 'img-spec', visualKind: 'spectrum', label: { sk: 'Spojité a absorpčné spektrum', en: 'Optical spectrum' }, caption: { sk: '380–740 nm', en: '380–740 nm' } },
      { id: 'img-trans', visualKind: 'transit', label: { sk: 'Svetelná krivka tranzitu', en: 'Transit light curve' }, caption: { sk: 'ΔF/F', en: 'Flux dip' } },
    ],
    correctItemId: 'img-bh',
    explanation: {
      sk: 'Okolo horizontu udalostí (R_s = 2GM/c²) leží vo vzdialenosti 1.5 R_s fotónová sféra a okolo nej akrečný disk.',
      en: 'A non-rotating black hole features an event horizon at R_s and photon sphere at 1.5 R_s.',
    },
  },
  {
    id: 'comp-q7',
    type: 'calculation',
    fieldId: 'optika-a-pristroje',
    prompt: {
      sk: 'Vypočítajte zväčšenie ďalekohľadu Bresser Spica 130/650 EQ3 (ohnisko f = 650 mm), ak použijete 10 mm okulár (bez Barlow):',
      en: 'Calculate magnification for a 650 mm telescope with a 10 mm eyepiece:',
    },
    formulaHint: 'M = f_objektívu / f_okulára',
    unit: '×',
    expectedValue: 65,
    tolerancePercent: 1,
    stepsSk: 'M = 650 mm / 10 mm = 65×',
    stepsEn: 'M = 650 / 10 = 65x',
    explanation: {
      sk: 'Ohnisko 650 mm vydelíme ohniskom 10 mm okulára a dostaneme zväčšenie 65× (výstupná pupila 130/65 = 2.0 mm).',
      en: 'Dividing 650 mm by 10 mm yields 65x magnification.',
    },
  },
  {
    id: 'comp-q8',
    type: 'open-ended',
    fieldId: 'galaxie-a-vesmir',
    prompt: {
      sk: 'Vlastnými slovami vysvetlite hlavný rozdiel medzi hmlovinou (napr. M42 v Orióne) a galaxiou (napr. M31 Andromeda).',
      en: 'Explain the key difference between a nebula and a galaxy.',
    },
    rubricKeywords: ['plyn', 'prach', 'hviezdy', 'galaxi'],
    sampleAnswer: {
      sk: 'Hmlovina je oblak medzihviezdneho plynu a prachu vnútri našej galaxie, zatiaľ čo galaxia je samostatný obrovský gravitačný systém miliárd hviezd, plynu, prachu a tmavej hmoty.',
      en: 'A nebula is an interstellar gas and dust cloud inside a galaxy, while a galaxy is an entire gravitationally bound system of billions of stars and dark matter.',
    },
    explanation: {
      sk: 'Hmloviny majú rozmery rádovo jednotky až stovky svetelných rokov vnútri galaxie; galaxie majú desiatky až stovky tisíc svetelných rokov.',
      en: 'Nebulae exist inside galaxies; galaxies contain billions of stars and vast dark matter halos.',
    },
  },
  {
    id: 'comp-q9',
    type: 'scientific-problem',
    fieldId: 'vedecky-vyskum',
    prompt: {
      sk: 'Pozorujete v Arnutovciach (Bortle 4) nízko nad obzorom slabú galaxiu cez 4 mm okulár (162.5×) a obraz je príliš tmavý a rozmazaný. Aký postup zlepší pozorovanie?',
      en: 'A faint galaxy looks too dim and blurry at 162.5x. Which scientific adjustment fixes this?',
    },
    options: [
      { sk: 'Pridať ešte 3× Barlow na 487.5×', en: 'Add a 3x Barlow for 487.5x' },
      { sk: 'Prepnúť na 20 mm okulár (32.5×, výstupná pupila 4 mm) pre vyšší plošný jas a počkať na vyššiu výšku nad obzorom', en: 'Switch to 20 mm eyepiece (32.5x, 4 mm exit pupil) and wait for higher altitude' },
      { sk: 'Zatvoriť hľadáčik a použiť farebný červený filter', en: 'Use a dark red filter' },
      { sk: 'Pozorovať počas splnu pri zapnutom bielom svetle', en: 'Observe during full moon with white light' },
    ],
    correctIndex: 1,
    explanation: {
      sk: 'Slabé plošné objekty vyžadujú nízke zväčšenie s väčšou výstupnou pupilou (3–5 mm) a čistejší vzduch vyššie nad obzorom (nižšia vzdušná hmota).',
      en: 'Faint extended deep-sky objects need larger exit pupils and lower airmass higher above the horizon.',
    },
  },
  {
    id: 'comp-q10',
    type: 'simulation-based',
    fieldId: 'exoplanety',
    prompt: {
      sk: 'V Laboratóriu Orion nastavíte veľkosť exoplanéty na 1 R_Jup (~11.2 R_Zeme) pred hviezdou veľkosti Slnka (1 R☉). Čo uvidíte na simulovanej tranzitnej svetelnej krivke?',
      en: 'In the exoplanet transit simulator with a Jupiter-sized planet around a solar-sized star, what happens to the light curve?',
    },
    simulationContext: {
      sk: 'Simulácia tranzitu: R_p = 11.2 R⊕ (~0.10 R☉), R_★ = 1.00 R☉ → (R_p / R_★)² ≈ 0.01',
      en: 'Transit simulation context: Rp/R★ ≈ 0.10',
    },
    options: [
      { sk: 'Jas hviezdy stúpne o 10 % počas prechodu', en: 'Star brightness increases by 10%' },
      { sk: 'Jas hviezdy dočasne klesne približne o 1 % (10 000 ppm) v tvare symetrického priehlbu', en: 'Flux dips symmetrically by ~1% (10,000 ppm)' },
      { sk: 'Tranzit nie je merateľný žiadnym fotometrom', en: 'Transit cannot be measured' },
      { sk: 'Hviezda úplne zhasne na niekoľko dní', en: 'Star goes completely dark for days' },
    ],
    correctIndex: 1,
    explanation: {
      sk: 'Pomer plôch kotúčov (0.10)² = 0.01 znamená 1 % pokles jasnosti, ktorý spoľahlivo detegujú aj amatérske CCD/CMOS kamery pri sledovaní tranzitov horúcich Jupiterov.',
      en: 'Because (0.10)² = 0.01, a Jupiter-sized planet produces a clean ~1% transit dip.',
    },
  },
];

export const ACADEMY_EXAMS_V2: AcademyExam[] = [
  {
    id: 'exam-comprehensive',
    title: { sk: 'Komplexná skúška Akadémie Orion (všetkých 10 typov otázok)', en: 'Comprehensive Orion Academy Exam (10 Question Types)' },
    description: {
      sk: 'Oficiálna záverečná previerka vedomostí naprieč všetkými odbormi Akadémie Orion obsahujúca všetkých 10 typov interaktívnych úloh.',
      en: 'Comprehensive assessment covering all 10 interactive question types across the academy.',
    },
    passThreshold: 70,
    questions: [],
    interactiveQuestions: COMPREHENSIVE_10_QUESTIONS,
  },
  ...ACADEMY_COURSES.map<AcademyExam>((c) => ({
    id: `exam-course-${c.id}`,
    courseId: c.id,
    fieldId: c.fieldId,
    title: { sk: `Skúška ku kurzu ${c.id}: ${c.title.sk}`, en: `Course ${c.id} Exam: ${c.title.en}` },
    description: c.description,
    passThreshold: 70,
    questions: [],
    interactiveQuestions: [
      {
        id: `c${c.id}-q1`,
        type: 'single-choice',
        fieldId: c.fieldId,
        prompt: {
          sk: `Ktorá charakteristika najlepšie vystihuje zameranie kurzu „${c.title.sk}“?`,
          en: `Which statement best summarizes "${c.title.en}"?`,
        },
        options: [
          c.description,
          { sk: 'Iba astrologická predpoveď bez fyzikálnych zákonov.', en: 'Non-scientific horoscopes.' },
          { sk: 'Náhodné hádanie bez meraní a pozorovaní.', en: 'Random guessing without evidence.' },
          { sk: 'Pozorovanie Slnka priamo cez okulár bez filtra.', en: 'Unfiltered solar viewing.' },
        ],
        correctIndex: 0,
        explanation: { sk: `Kurz ${c.id} je systematicky postavený na overených astronomických princípoch: ${c.description.sk}`, en: c.description.en },
      },
      {
        id: `c${c.id}-q2`,
        type: 'true-false',
        fieldId: c.fieldId,
        prompt: { sk: 'Overte vedecký princíp kurzu:', en: 'Verify the scientific principle:' },
        statement: {
          sk: `Pozorovania aj výpočty v odbore „${c.title.sk}“ musia brať do úvahy meracie neistoty, limity optiky a vplyv atmosféry.`,
          en: `Observations in "${c.title.en}" require accounting for uncertainties and optical limits.`,
        },
        correctAnswer: true,
        explanation: {
          sk: 'Každé seriózne astronomické meranie uvádza chyby merania a podmienky pozorovania.',
          en: 'Scientific astronomy always quantifies uncertainty and instrumental conditions.',
        },
      },
      {
        id: `c${c.id}-q3`,
        type: 'open-ended',
        fieldId: c.fieldId,
        prompt: {
          sk: `Popíšte vlastnými slovami jeden praktický poznatok z kurzu „${c.title.sk}“, ktorý využijete v praxi.`,
          en: `Describe one practical takeaway from "${c.title.en}".`,
        },
        rubricKeywords: ['vesmír', 'pozorovan', 'hviezdy', 'teleskop', 'meran', 'fyzik', 'dráh', 'svetl'],
        sampleAnswer: c.description,
        explanation: c.description,
      },
    ],
  })),
];

export interface AcademyPracticalTaskItem {
  id: string;
  fieldId: string;
  difficulty: 'začiatočník' | 'pokročilý' | 'expert';
  title: LocalizedText;
  summary: LocalizedText;
  steps: string[];
  target: AcademyPracticalTarget;
  linkedPageLabel: LocalizedText;
}

export const ACADEMY_PRACTICAL_TASKS: AcademyPracticalTaskItem[] = [
  {
    id: 'task-01-polaris',
    fieldId: 'pozorovacia-astronomia',
    difficulty: 'začiatočník',
    title: { sk: 'Nájdenie Polárky a orientácia podľa Veľkého voza', en: 'Locate Polaris via the Big Dipper' },
    summary: { sk: 'Overte výšku severného svetového pólu v Arnutovciach (~49°) priamo na virtuálnej mape oblohy.', en: 'Locate Polaris on the interactive sky chart.' },
    steps: [
      'Otvorte sekciu Obloha dnes a nastavte pohľad na sever.',
      'Nájdite zadné dve hviezdy Veľkého voza (Merak a Dubhe) a predĺžte ich spojnicu 5×.',
      'Overte výšku Polárky pre zemepisnú šírku Arnutoviec (48.99° N).',
    ],
    target: { page: 'aktualne-na-oblohe', skySection: 'hviezdy-suhvezdia', label: { sk: 'Obloha dnes', en: 'Sky Tonight' } },
    linkedPageLabel: { sk: 'Otvoriť mapu oblohy', en: 'Open Sky Map' },
  },
  {
    id: 'task-02-optics',
    fieldId: 'optika-a-pristroje',
    difficulty: 'začiatočník',
    title: { sk: 'Výpočet optiky teleskopu Bresser Spica 130/650 EQ3', en: 'Calculate 130/650 Telescope Optics' },
    summary: { sk: 'Otestujte kombinácie okulárov 20 mm, 10 mm, 4 mm a 3× Barlow šošovky pre dnešný seeing.', en: 'Test eyepiece and Barlow combinations in Orion Lab.' },
    steps: [
      'Prejdite do Laboratória Orion na modul ORION ASTRONOMY LAB.',
      'Vypočítajte zväčšenie a výstupnú pupilu pre 20 mm a 10 mm okulár.',
      'Skontrolujte, kedy 4 mm + 3× Barlow prekračuje limit 2×D (260×).',
    ],
    target: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Laboratórium', en: 'Lab' } },
    linkedPageLabel: { sk: 'Spustiť Laboratórium', en: 'Open Science Lab' },
  },
  {
    id: 'task-03-moon-phase',
    fieldId: 'slnecna-sustava',
    difficulty: 'začiatočník',
    title: { sk: 'Analýza dnešnej fázy Mesiaca a terminátora', en: 'Analyze Tonight’s Moon Phase' },
    summary: { sk: 'Zistite aktuálne percento osvetlenia Mesiaca a vyberte ideálny čas na pozorovanie kráterov.', en: 'Inspect Moon illumination and lunar craters.' },
    steps: [
      'Otvorte podsekciu Planéty a Mesiac na stránke Obloha dnes.',
      'Odčítajte fázu, osvetlenie a výšku Mesiaca nad obzorom.',
      'Pri štvrtiach zamerajte 10 mm okulár na kráterové tiene pri terminátore.',
    ],
    target: { page: 'aktualne-na-oblohe', skySection: 'planety-mesiac', label: { sk: 'Planéty a Mesiac', en: 'Planets & Moon' } },
    linkedPageLabel: { sk: 'Pozrieť Mesiac dnes', en: 'View Moon Tonight' },
  },
  {
    id: 'task-04-m42',
    fieldId: 'galaxie-a-vesmir',
    difficulty: 'pokročilý',
    title: { sk: 'Štúdium Veľkej hmloviny v Orióne (M42) v encyklopédii', en: 'Study M42 Orion Nebula in Encyclopedia' },
    summary: { sk: 'Preskúmajte fyzikálne parametre, vzdialenosť a viditeľnosť hmloviny M42 pre 130 mm teleskop.', en: 'Inspect M42 catalog card and observing notes.' },
    steps: [
      'Otvorte Vesmírnu encyklopédiu s 1 006 objektmi.',
      'Vyhľadajte M42 alebo kategóriu Hmloviny a zistite vzdialenosť v ly.',
      'Porovnajte ju s galaxiou M31 Andromeda z hľadiska veľkosti a polohy.',
    ],
    target: { page: 'encyklopedia', encyclopediaCategory: 'hmloviny', label: { sk: 'Encyklopédia', en: 'Encyclopedia' } },
    linkedPageLabel: { sk: 'Otvoriť Encyklopédiu', en: 'Open Encyclopedia' },
  },
  {
    id: 'task-05-weather',
    fieldId: 'pozorovacia-astronomia',
    difficulty: 'začiatočník',
    title: { sk: 'Vyhodnotenie reálnej oblačnosti a rosného bodu v Arnutovciach', en: 'Evaluate Live Cloud Cover & Dew Point' },
    summary: { sk: 'Rozhodnite na základe živých dát Open-Meteo, či má dnes zmysel vykladať techniku na dvor.', en: 'Assess seeing, clouds, and dew point.' },
    steps: [
      'Prejdite do Plánovača pozorovania alebo sekcie Podmienky a počasie.',
      'Skontrolujte oblačnosť pod 30 % a rozdiel teploty voči rosnému bodu.',
      'Pripravte si vyhrievací pásik alebo rosnicu, ak je rozdiel < 2 °C.',
    ],
    target: { page: 'pozorovanie-astrofotografia', observingSection: 'planovac', label: { sk: 'Plánovač', en: 'Planner' } },
    linkedPageLabel: { sk: 'Otvoriť Plánovač noci', en: 'Open Night Planner' },
  },
  {
    id: 'task-06-astro500',
    fieldId: 'astrofotografia',
    difficulty: 'pokročilý',
    title: { sk: 'Plánovanie širokouhlej expozície Mliečnej cesty (Pravidlo 500)', en: 'Plan Milky Way Exposure (Rule of 500)' },
    summary: { sk: 'Vypočítajte maximálnu dĺžku expozície bez rozmazania hviezd pre objektív 24 mm a 50 mm.', en: 'Compute maximum untrailed exposure times.' },
    steps: [
      'V Laboratóriu Orion otvorte kalkulačku pravidla 500.',
      'Zadajte ohnisko 24 mm a crop faktor 1.5 (APS-C).',
      'Zaznamenajte bezpečný expozičný čas (~13.8 s) do pozorovacieho denníka.',
    ],
    target: { page: 'pozorovanie-astrofotografia', observingSection: 'sprievodca', label: { sk: 'Astrofoto', en: 'Astrophoto' } },
    linkedPageLabel: { sk: 'Sprievodca astrofoto', en: 'Astrophoto Guide' },
  },
  {
    id: 'task-07-kepler',
    fieldId: 'nebeska-mechanika',
    difficulty: 'pokročilý',
    title: { sk: 'Overenie 2. a 3. Keplerovho zákona pre kométu', en: 'Verify Kepler’s 2nd & 3rd Laws for Comets' },
    summary: { sk: 'Vyskúšajte excentricitu e = 0.75 v Keplerovej simulácii a sledujte pomer rýchlosti v perihéliu vs. aféliu.', en: 'Test high-eccentricity orbits in the simulator.' },
    steps: [
      'V Laboratóriu Orion vyberte simuláciu Pohyb planét / Obežné dráhy.',
      'Nastavte e = 0.75 a a = 3.0 AU.',
      'Porovnajte rýchlosť v najbližšom a najvzdialenejšom bode dráhy.',
    ],
    target: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Simulátor', en: 'Simulator' } },
    linkedPageLabel: { sk: 'Spustiť simuláciu dráh', en: 'Launch Orbit Simulator' },
  },
  {
    id: 'task-08-solar-safety',
    fieldId: 'slnecna-fyzika',
    difficulty: 'začiatočník',
    title: { sk: 'Bezpečnostný protokol pred denným pozorovaním Slnka', en: 'Pre-Observation Solar Safety Checklist' },
    summary: { sk: 'Prejdite všetky povinné kroky kontroly slnečného filtra AstroSolar OD 5.0 a hľadáčika.', en: 'Review mandatory solar filter safety procedures.' },
    steps: [
      'Skontrolujte fóliu AstroSolar proti svetlu na prípadné dierky alebo trhliny.',
      'Pevne zaistite objímku filtra na predný koniec tubusu Bresser 130/650.',
      'Zložte alebo zakryte optický hľadáčik skôr, než namierite tubus k Slnku.',
    ],
    target: { page: 'pravidla', label: { sk: 'Pravidlá', en: 'Rules' } },
    linkedPageLabel: { sk: 'Otvoriť bezpečnostné pravidlá', en: 'Open Safety Rules' },
  },
  {
    id: 'task-09-exoplanet',
    fieldId: 'exoplanety',
    difficulty: 'expert',
    title: { sk: 'Modelovanie tranzitnej svetelnej krivky exoplanéty', en: 'Model an Exoplanet Transit Curve' },
    summary: { sk: 'Odvoďte veľkosť exoplanéty z hĺbky poklesu jasnosti hviezdy a skontrolujte jej obývateľnú zónu.', en: 'Derive planet radius from simulated flux dips.' },
    steps: [
      'Spustite experiment Exoplanéty v Laboratóriu Orion.',
      'Nastavte polomer planéty na 1 R⊕ a porovnajte signál so super-Zemou (2.5 R⊕).',
      'Zistite, pri akej vzdialenosti AU sa teplota drží v konzervatívnej obývateľnej zóne.',
    ],
    target: { page: 'orion-academy', academySection: 'lab', label: { sk: 'Exoplanéty Lab', en: 'Exoplanets Lab' } },
    linkedPageLabel: { sk: 'Otvoriť model exoplanét', en: 'Open Exoplanet Model' },
  },
  {
    id: 'task-10-bortle',
    fieldId: 'vedecky-vyskum',
    difficulty: 'expert',
    title: { sk: 'Porovnanie svetelného znečistenia a limitnej magnitúdy', en: 'Light Pollution & Limiting Magnitude Study' },
    summary: { sk: 'Zmerajte vplyv triedy Bortle 4 (Arnutovce) oproti mestskej oblohe Bortle 8 na dosah ďalekohľadu.', en: 'Compare Bortle 4 vs Bortle 8 limiting magnitudes.' },
    steps: [
      'Pozrite mapu svetelného znečistenia v sekcii Pozorovanie.',
      'V kalkulačke Akadémie porovnajte limitnú magnitúdu pre Bortle 4 a Bortle 8.',
      'Zapíšte záver ako základ vášho výskumného projektu v sekcii Vedecké projekty.',
    ],
    target: { page: 'pozorovanie-astrofotografia', observingSection: 'svetelne-znecistenie', label: { sk: 'Svetelné znečistenie', en: 'Light Pollution' } },
    linkedPageLabel: { sk: 'Mapa Bortle triedy', en: 'View Bortle Map' },
  },
];
