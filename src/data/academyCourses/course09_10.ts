import { AcademyLesson } from '../../types/academy';
import { buildRichLesson } from '../academyLessonFactory';

// Course 9: Praktická astronómia a ďalekohľady (Lessons 81-90)
const course09Lessons: AcademyLesson[] = [
  buildRichLesson({
    id: 81,
    courseId: 9,
    titleSk: '81. Princípy optických sústav: Refraktory vs. Reflektory',
    titleEn: '81. Optical Systems Principles: Refractors vs. Reflectors',
    introSk: 'Základné rozdelenie astronomických ďalekohľadov podľa optického princípu a ich fyzikálne vlastnosti.',
    introEn: 'Basic classification of astronomical telescopes by optical principle and physical properties.',
    objectivesSk: [
      'Pochopiť lom svetla šošovkou (refraktor) a odraz zrkadlom (reflektor).',
      'Rozoznať výhody a obmedzenia achromatických a apochromatických šošoviek.',
      'Porovnať Newtonovu a Cassegrainovu konštrukciu.'
    ],
    contentSk: `Astronomické ďalekohľady slúžia na zhromaždenie oveľa väčšieho množstva svetla než voľné oko a na zväčšenie zorného uhla objektu. Refraktory využívajú na lom svetla sklenenú šošovku (objektív), pričom trpia chromatickou aberáciou (farebnou chybou), ktorú apochromáty korigujú špeciálnymi sklami s nízkym rozptylom (ED sklá). Reflektory (zrkadlové ďalekohľady) využívajú parabolické alebo sférické primárne zrkadlo, ktoré svetlo odráža do ohniska. Nemajú žiadnu chromatickú aberáciu, pretože odraz nezávisí od vlnovej dĺžky svetla. Newtonova konštrukcia umiestňuje rovinné sekundárne zrkadlo pod 45° uhlom blízko pred ohniskom, čím vyvádza lúče zboku do okulára.`,
    contentEn: 'Telescopes gather vastly more light than the naked eye and magnify apparent angles. Refractors use glass lenses refracting light, subject to chromatic aberration corrected by apochromats. Reflectors use parabolic mirrors with zero chromatic aberration. Newtonian designs employ a 45° flat secondary mirror bringing the focal point to the side.',
    terms: [
      { term: { sk: 'Refraktor', en: 'Refractor' }, definition: { sk: 'Šošovkový ďalekohľad lomom svetla.', en: 'Lens-based telescope.' } },
      { term: { sk: 'Reflektor', en: 'Reflector' }, definition: { sk: 'Zrkadlový ďalekohľad odrazom svetla.', en: 'Mirror-based telescope.' } }
    ],
    facts: [
      'Najväčší refraktor na svete (Yerkes 40-inch) má priemer šošovky 102 cm.',
      'Zrkadlové ďalekohľady eliminujú farebnú vadu úplne.'
    ],
    practicalTaskSk: 'Prejdite do sekcie Technika a porovnajte optické parametre Bresser Spica 130/650 s veľkými výskumnými reflektormi.',
    practicalTaskEn: 'Explore Equipment to compare optical parameters of Bresser Spica 130/650 with research reflectors.',
    practicalTaskTarget: { page: 'technika', label: { sk: 'Prehľad techniky', en: 'Equipment Overview' } },
    summarySk: 'Šošovkové aj zrkadlové systémy majú svoje špecifické uplatnenie vo vizuálnej astronómii a astrofotografii.',
    summaryEn: 'Both lens and mirror systems have distinct applications in visual astronomy and astrophotography.',
    quiz: [
      {
        question: { sk: 'Aká optická vada trápi predovšetkým jednoduché šošovkové ďalekohľady (refraktory)?', en: 'What optical aberration primarily affects simple refractors?' },
        options: [
          { sk: 'Chromatická aberácia (farebná vada)', en: 'Chromatic aberration' },
          { sk: 'Nulové zväčšenie', en: 'Zero magnification' },
          { sk: 'Absencia ohniska', en: 'Absence of focal point' },
          { sk: 'Svetelná implózia', en: 'Light implosion' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Rôzne vlnové dĺžky (farby) svetla sa lámu pod mierne odlišnými uhlami, čo spôsobuje farebné lemy okolo jasných objektov.', en: 'Different wavelengths refract at slightly different angles, causing color fringes.' }
      },
      {
        question: { sk: 'Prečo reflektory netrpia chromatickou aberáciou?', en: 'Why do reflectors not suffer from chromatic aberration?' },
        options: [
          { sk: 'Pretože odraz svetla od zrkadla nezávisí od vlnovej dĺžky', en: 'Because light reflection off a mirror is wavelength-independent' },
          { sk: 'Pretože používajú tri šošovky', en: 'Because they use three lenses' },
          { sk: 'Pretože sú vynašdené neskôr', en: 'Because they were invented later' },
          { sk: 'Pretože pohlcujú celé spektrum', en: 'Because they absorb the full spectrum' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Zákon odrazu (uhol dopadu rovná sa uhlu odrazu) platí rovnako pre všetky vlnové dĺžky svetla.', en: 'The law of reflection applies equally to all wavelengths.' }
      },
      {
        question: { sk: 'Kde je umiestnené sekundárne zrkadlo v klasickom Newtonovom reflektore?', en: 'Where is the secondary mirror located in a classic Newtonian reflector?' },
        options: [
          { sk: 'Pod 45° uhlom blízko pred ohniskom tubusu', en: 'At a 45° angle near the front of the optical tube' },
          { sk: 'Na dne primárneho zrkadla', en: 'At the bottom of the primary mirror' },
          { sk: 'Priamo v strede okulára', en: 'Directly in the center of the eyepiece' },
          { sk: 'Na vonkajšom plášti montáže', en: 'On the outer mount casing' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Sekundárne zrkadlo v Newtonovom teleskope odráža svetelný kužeľ von do bočného okulára.', en: 'The secondary mirror reflects the light cone out to the side eyepiece.' }
      }
    ]
  }),
  buildRichLesson({
    id: 82,
    courseId: 9,
    titleSk: '82. Ohnisková vzdialenosť, svetelnosť a zväčšenie',
    titleEn: '82. Focal Length, Focal Ratio, and Magnification',
    introSk: 'Matematické vzťahy medzi optickými parametrami ďalekohľadu a výsledným obrazom v okulári.',
    introEn: 'Mathematical relationships between telescope optical parameters and the resulting eyepiece image.',
    objectivesSk: [
      'Naučiť sa vypočítať zväčšenie ďalekohľadu ($M = f_{\text{obj}} / f_{\text{eyepiece}}$).',
      'Pochopiť pojem svetelnosť (f-číslo $f/D$).',
      'Rozoznať rýchle svetelné optiky od pomalých.'
    ],
    contentSk: `Zväčšenie ďalekohľadu nie je fixná vlastnosť prístroja, ale závisí od pomeru ohniskovej vzdialenosti objektívu ($f_{\text{obj}}$) a ohniskovej vzdialenosti použitého okulára ($f_{\text{eyepiece}}$). Napríklad pri ohnisku 650 mm (Bresser Spica) a okulári 20 mm získame zväčšenie $650 / 20 = 32,5\times$. Svetelnosť (f-číslo) je pomer ohniskovej vzdialenosti k priemeru objektívu ($f/D$). Teleskop s ohniskom 650 mm a priemerom 130 mm má svetelnosť $650 / 130 = f/5$. Nižšie f-číslo znamená „rýchly“ ďalekohľad s jasnejším obrazom a širším zorným poľom, vhodný na deep-sky objekty, zatiaľ čo vyššie f-číslo ($f/10$ a viac) je „pomalé“, ideálne na planety a Mesiac.`,
    contentEn: 'Magnification equals objective focal length divided by eyepiece focal length ($M = f_o / f_e$). Focal ratio ($f/D$) determines image brightness and field of view; lower f-numbers are "fast" for nebulae, higher f-numbers are "slow" for planets.',
    terms: [
      { term: { sk: 'Zväčšenie', en: 'Magnification' }, definition: { sk: 'Pomer ohnísk objektívu a okulára.', en: 'Ratio of objective to eyepiece focal lengths.' } },
      { term: { sk: 'Svetelnosť (f-číslo)', en: 'Focal Ratio' }, definition: { sk: 'Pomer ohniskovej vzdialenosti k priemeru zrkadla/šošovky.', en: 'Ratio of focal length to aperture diameter.' } }
    ],
    facts: [
      'Maximálne využiteľné zväčšenie ďalekohľadu je zhruba $2 \times$ priemer v milimetroch ($D \text{ v mm} \times 2$).',
      'Zdvojnásobenie zväčšenia zmenší plošný jas objektu štyrikrát.'
    ],
    practicalTaskSk: 'Vyskúšajte si výpočet zväčšenia pre rôzne okuláre v prepočte na ohnisko 650 mm.',
    practicalTaskEn: 'Practice calculating magnification for various eyepieces with a 650 mm focal length.',
    practicalTaskTarget: { page: 'technika', label: { sk: 'Prehľad techniky', en: 'Equipment Overview' } },
    summarySk: 'Správna voľba okulára určuje, či uvidíte detailnú planétu alebo celú galaxiu.',
    summaryEn: 'Proper eyepiece selection determines whether you view planetary details or entire galaxies.',
    quiz: [
      {
        question: { sk: 'Aký je vzorec na výpočet zväčšenia ďalekohľadu ($M$)?', en: 'What is the formula for telescope magnification ($M$)?' },
        options: [
          { sk: 'M = f_obj / f_eyepiece', en: 'M = f_obj / f_eyepiece' },
          { sk: 'M = f_eyepiece / f_obj', en: 'M = f_eyepiece / f_obj' },
          { sk: 'M = Priemer / Ohnisko', en: 'M = Aperture / Focal length' },
          { sk: 'M = f_obj * Priemer', en: 'M = f_obj * Aperture' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Zväčšenie je podiel ohniskovej vzdialenosti objektívu a okulára.', en: 'Magnification is the objective focal length divided by the eyepiece focal length.' }
      },
      {
        question: { sk: 'Akú svetelnosť (f-číslo) má ďalekohľad s priemerom 100 mm a ohniskom 1000 mm?', en: 'What is the focal ratio of a 100 mm aperture telescope with 1000 mm focal length?' },
        options: [
          { sk: 'f/10', en: 'f/10' },
          { sk: 'f/5', en: 'f/5' },
          { sk: 'f/2', en: 'f/2' },
          { sk: 'f/100', en: 'f/100' }
        ],
        correctIndex: 0,
        explanation: { sk: '1000 mm / 100 mm = 10, teda f/10.', en: '1000 mm / 100 mm = 10, hence f/10.' }
      },
      {
        question: { sk: 'Aké je pravidlo pre maximálne užitočné zväčšenie ďalekohľadu s priemerom 130 mm?', en: 'What is the rule of thumb for maximum useful magnification of a 130 mm telescope?' },
        options: [
          { sk: 'Približne 260× (cca 2× priemer v mm)', en: 'Approximately 260× (approx 2× aperture in mm)' },
          { sk: 'Presne 13×', en: 'Exactly 13×' },
          { sk: 'Nezáleží na priemere', en: 'Aperture does not matter' },
          { sk: 'Vždy minimálne 1000×', en: 'Always at least 1000×' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Fyzikálna optika obmedzuje užitočné zväčšenie na 2× priemer v milimetroch pri ideálnom seeingu.', en: 'Physical optics limits useful magnification to 2× aperture in mm under ideal seeing.' }
      }
    ]
  }),
  buildRichLesson({
    id: 83,
    courseId: 9,
    titleSk: '83. Zorné pole, výstupná pupila a rozlišovacia schopnosť',
    titleEn: '83. Field of View, Exit Pupil, and Resolving Power',
    introSk: 'Kritické parametre určujúce komfort pozorovania a schopnosť rozlíšiť jemné detaily.',
    introEn: 'Critical parameters determining observing comfort and ability to resolve fine details.',
    objectivesSk: [
      'Pochopiť rozdiel medzi skutočným a zdanlivým zorným poľom.',
      'Vypočítať výstupnú pupilu ($EP = D / M$) a jej vplyv na jas obrazu.',
      'Definovať Dawesovo limitné kriterium pre rozlíšenie dvojhviezd.'
    ],
    contentSk: `Zdanlivé zorné pole (AFoV) okulára (často 50° až 82°) vydelené zväčšením dáva skutočné zorné pole (TFoV) na oblohe. Výstupná pupila je svetelný zväzok vystupujúci z okulára do oka pozorovateľa ($EP = D / M$). Ak má ďalekohľad priemer 130 mm a zväčšenie 32,5×, výstupná pupila je $130 / 32,5 = 4\ mm$, čo perfektne zodpovedá rozšírenej ľudskej zreničke v tme. Rozlišovacia schopnosť (Dawesov limit v uhlových sekundách) sa vypočíta ako $11,6 / D (\text{v cm})$ alebo $140 / D (\text{v mm})$. Pre 130 mm zrkadlo je to cca $1,07$ oblúkovej sekundy.`,
    contentEn: 'True field of view (TFoV) equals eyepiece apparent field divided by magnification. Exit pupil ($EP = D/M$) must match the observer dark-adapted pupil (~7 mm). Dawes limit defines minimum resolvable separation ($11.6 / D_{\text{cm}}$ arcsec).',
    terms: [
      { term: { sk: 'Výstupná pupila', en: 'Exit Pupil' }, definition: { sk: 'Priemer svetelného zväzku vystupujúceho z okulára.', en: 'Diameter of light beam exiting the eyepiece.' } },
      { term: { sk: 'Dawesov limit', en: 'Dawes Limit' }, definition: { sk: 'Teoretická minimálna vzdialenosť dvoch rozlíšiteľných hviezd.', en: 'Theoretical minimum separation of resolvable binary stars.' } }
    ],
    facts: [
      'Ak je výstupná pupila väčšia než zrenička oka (nad 7 mm), časť svetla z ďalekohľadu sa stráca.',
      'Rozlišovacia schopnosť závisí výhradne od priemeru objektívu (apertúry), nie od zväčšenia.'
    ],
    practicalTaskSk: 'Skontrolujte parametre okulárov vo vašej výbave a vypočítajte výstupnú pupilu pre 20 mm okulár.',
    practicalTaskEn: 'Check eyepiece parameters in your inventory and compute the exit pupil for a 20 mm eyepiece.',
    practicalTaskTarget: { page: 'technika', label: { sk: 'Prehľad techniky', en: 'Equipment Overview' } },
    summarySk: 'Poznaj svoje okuláre a optické limity pre maximálny zážitok z každej noci pod hviezdami.',
    summaryEn: 'Know your eyepieces and optical limits for maximum enjoyment under the stars.',
    quiz: [
      {
        question: { sk: 'Ako sa vypočíta výstupná pupila (EP) ďalekohľadu?', en: 'How is the exit pupil (EP) of a telescope calculated?' },
        options: [
          { sk: 'Priemer šošovky / Zväčšenie', en: 'Aperture / Magnification' },
          { sk: 'Zväčšenie / Priemer', en: 'Magnification / Aperture' },
          { sk: 'Ohnisko objektívu * Ohnisko okulára', en: 'Objective focal length * Eyepiece focal length' },
          { sk: 'Svetelnosť / Dawesov limit', en: 'Focal ratio / Dawes limit' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Výstupná pupila je priemer primárnej apertúry vydelený aktuálnym zväčšením.', en: 'Exit pupil is primary aperture divided by current magnification.' }
      },
      {
        question: { sk: 'Čo definuje Dawesov limit pre ďalekohľad?', en: 'What does the Dawes limit define for a telescope?' },
        options: [
          { sk: 'Najmenší uhlový rozostup dvoch bodových zdrojov (dvojhviezd), ktoré ešte vidno oddelene', en: 'Minimum angular separation of two point sources seen separately' },
          { sk: 'Maximálnu hmotnosť montáže', en: 'Maximum mount payload capacity' },
          { sk: 'Najdlhší expozičný čas astrofotografie', en: 'Longest astrophotography exposure time' },
          { sk: 'Kapacitu batérie pohonu', en: 'Drive battery capacity' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Dawesov limit vyjadruje optickú ostrosť a rozlíšenie jemných detailov.', en: 'Dawes limit expresses optical sharpness and resolution of fine details.' }
      },
      {
        question: { sk: 'Prečo je nežiaduce, ak je výstupná pupila väčšia ako 7 mm?', en: 'Why is an exit pupil larger than 7 mm undesirable?' },
        options: [
          { sk: 'Pretože ľudská zrenička v tme sa roztiahne maximálne na ~7 mm a časť svetla dopadne mimo oko', en: 'Because human pupil dark-adapts to ~7 mm and surrounding light misses the eye' },
          { sk: 'Pretoandže sa zväčší zorné pole', en: 'Because the field of view increases' },
          { sk: 'Pretože zrkadlo sa prehreje', en: 'Because the mirror overheats' },
          { sk: 'Nemá to žiadny vplyv', en: 'It has no effect' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Svetlo, ktoré minie ľudskú zreničku, sa nevyužije a zníži sa kontrast.', en: 'Light missing the pupil is wasted and reduces contrast.' }
      }
    ]
  }),
  buildRichLesson({
    id: 84,
    courseId: 9,
    titleSk: '84. Kolimácia a údržba zrkadlových ďalekohľadov',
    titleEn: '84. Collimation and Maintenance of Reflectors',
    introSk: 'Precízne zosúladenie optických prvkov pre ostrý a kontrastný obraz.',
    introEn: 'Precise alignment of optical elements for sharp, high-contrast imaging.',
    objectivesSk: [
      'Pochopiť význam kolimácie Newtonovho reflektora.',
      'Používať kolimačný laser alebo Cheshire okulár.',
      'Zvládnuť bezpečné čistenie optických plôch a skladovanie.'
    ],
    contentSk: `Zrkadlové ďalekohľady podliehajú otrasom pri transporte, čo rozlaďuje vzájomnú pozíciu primárneho a sekundárneho zrkadla. Nekolimovaný ďalekohľad poskytuje rozmazané obrazy hviezd (kómu) a stráca kontrast. Kolimácia sa robí v dvoch krokoch: najprv sa nastaví náklon sekundárneho zrkadla tak, aby bolo vidieť celé primárne zrkadlo v strede, a následne sa pomocou stavbecných skrutiek na zadnej strane primárneho zrkadla zosúladí laserový lúč do stredu terčíka. Optiku čistíme len zriedka, výhradne špeciálnymi roztokmi a bezkontaktnými fúkačmi, aby sme nepoškodili hliníkovú reflexnú vrstvu s ochranným SiO2 povlakom.`,
    contentEn: 'Reflectors require regular collimation due to transport vibrations. Collimation aligns secondary and primary mirrors using laser collimators or Cheshire eyepieces. Optics cleaning must be done cautiously with specialized solutions to protect the reflective aluminum coating.',
    terms: [
      { term: { sk: 'Kolimácia', en: 'Collimation' }, definition: { sk: 'Optické zosúladenie zrkadiel ďalekohľadu.', en: 'Optical alignment of telescope mirrors.' } },
      { term: { sk: 'Cheshire okulár', en: 'Cheshire Eyepiece' }, definition: { sk: 'Optická pomôcka na presnú dennú kolimáciu.', en: 'Optical tool for precise daylight collimation.' } }
    ],
    facts: [
      'Aj malá odchýlka v kolimácii pri rýchlom svetelnom systéme (f/4 alebo f/5) drasticky zhorší ostrosť planetárnych detailov.',
      'Primárne zrkadlo nikdy neumývajte nasucho handričkou.'
    ],
    practicalTaskSk: 'Skontrolujte stav zrkadla vášho ďalekohľadu a nacvičte si vizuálnu kontrolu cez Cheshire okulár.',
    practicalTaskEn: 'Check your telescope mirror condition and practice visual alignment verification.',
    practicalTaskTarget: { page: 'technika', label: { sk: 'Prehľad techniky', en: 'Equipment Overview' } },
    summarySk: 'Pravidelná kolimácia je tajomstvom ostrých, krištáľovo čistých pohľadov do hlbokého vesmíru.',
    summaryEn: 'Regular collimation is the secret to sharp, crystal-clear deep-sky views.',
    quiz: [
      {
        question: { sk: 'Čo je hlavným dôsledkom rozladenej kolimácie Newtonovho reflektora?', en: 'What is the main consequence of poor collimation in a Newtonian reflector?' },
        options: [
          { sk: 'Rozmazaný, neostrý obraz a strata kontrastu hviezd a planét', en: 'Blurred, unsharp image and loss of contrast on stars and planets' },
          { sk: 'Úplné zlyhanie napájania montáže', en: 'Total mount power failure' },
          { sk: 'Násilné pretočenie tubusu', en: 'Forced tube rotation' },
          { sk: 'Zmena ohniskovej vzdialenosti na dvojnásobok', en: 'Doubling of focal length' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Nekolimovaná optika nevie zaostriť svetelné lúče do jedného bodu v ohnisku.', en: 'Uncollimated optics fail to focus light rays into a single focal point.' }
      },
      {
        question: { sk: 'Aký nástroj sa často používa na rýchlu kontrolu a nastavenie kolimácie?', en: 'What tool is frequently used for quick collimation check and adjustment?' },
        options: [
          { sk: 'Laserový kolimátor', en: 'Laser collimator' },
          { sk: 'Obyčajné krajčírske pravítko', en: 'Ordinary tailors ruler' },
          { sk: 'Skrutkovač na primárne sklo', en: 'Primary glass screwdriver' },
          { sl: 'Magnetický kompas', en: 'Magnetic compass' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Laserový kolimátor premieta červený bod do stredu optiky pre presné nastavenie skrutiek.', en: 'A laser collimator projects a red dot for precise screw adjustments.' }
      },
      {
        question: { sk: 'Ako správne čistíme zaprášené primárne zrkadlo?', en: 'How do we correctly clean a dusty primary mirror?' },
        options: [
          { sk: 'Iba v prípade silného znečistenia, s použitím destilovanej vody, špeciálneho saponátu a bezkontaktného oplachu', en: 'Only when heavily soiled, using distilled water, mild detergent, and gentle rinse' },
          { sk: 'Suchou drsnou handrou', en: 'With a dry rough cloth' },
          { sk: 'Brúsnym papierom na sklo', en: 'With glass sandpaper' },
          { sk: 'V umývačke riadu pri 70 °C', en: 'In a dishwasher at 70 °C' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Hliníková vrstva zrkadla je veľmi jemná; vyžaduje maximálnu opatrnosť a chemicky čisté roztoky.', en: 'The mirror coating is delicate and requires maximum care and pure solutions.' }
      }
    ]
  }),
  buildRichLesson({
    id: 85,
    courseId: 9,
    titleSk: '85. Paralaktické montáže a polárna os',
    titleEn: '85. Equatorial Mounts and Polar Alignment',
    introSk: 'Základy fungovania rovníkovej montáže a kompenzácia zemskej rotácie.',
    introEn: 'Fundamentals of equatorial mount operation and compensating Earth rotation.',
    objectivesSk: [
      'Pochopiť rozdiel medzi alt-azimutálnou a paralaktickou (rovníkovou) montážou.',
      'Zvládnuť nastavenie polárnej osi na Polárku (Polaris).',
      'Používať hodinový stroj (RA pohon) na sledovanie objektov.'
    ],
    contentSk: `Zem sa otočí okolo svojej osi raz za 24 hodín, čo spôsobuje zdanlivý pohyb oblohy od východu na západ. Alt-azimutálna montáž vyžaduje pohyb v dvoch na sebe kolmých smeroch (výška a azimut), čo pri vysokých zväčšeniach spôsobuje vybočovanie objektu zorným poľom v špirále (rotácia zorného poľa). Paralaktická (EQ) montáž má jednu os (polárnu os) sklonenú presne pod uhlom zemepisnej šírky pozorovateľa a mierenú na nebeský pól (v našej pologuli blízko hviezdy Polaris). Po správnom ustavení stačí otáčať iba touto jednou osou (manuálne alebo motorom v Rektascenzii), aby objekt zotrval presne v strede okulára.`,
    contentEn: 'Alt-azimuth mounts require motion in two axes, causing field rotation. Equatorial (EQ) mounts align their polar axis with the celestial pole (Polaris). Tracking requires motion along only one axis to counteract Earth rotation.',
    terms: [
      { term: { sk: 'Polárna os (RA)', en: 'Polar Axis (RA)' }, definition: { sk: 'Os montáže rovnobežná s rotačnou osou Zeme.', en: 'Mount axis parallel to Earth rotation axis.' } },
      { term: { sk: 'Deklinácia (Dec)', en: 'Declination' }, definition: { sk: 'Kolmá os merajúca severnú/južnú deklináciu.', en: 'Perpendicular axis measuring north/south angle.' } }
    ],
    facts: [
      'Správne ustavená EQ montáž umožňuje dlhé astrofotografické expozície bez rozostrenia hviezd.',
      'Polárka nie je presne v geometrickom severnom nebeskom póle, nachádza sa od neho necelý 1 stupeň.'
    ],
    practicalTaskSk: 'Preskúmajte EQ3 montáž vášho ďalekohľadu a nastavte zemepisnú šírku pre vašu pozíciu.',
    practicalTaskEn: 'Examine your telescope EQ3 mount and set the latitude for your observing location.',
    practicalTaskTarget: { page: 'technika', label: { sk: 'Prehľad techniky', en: 'Equipment Overview' } },
    summarySk: 'Ustavenie na polárny pól je kľúčom k pohodlnému sledovaniu vesmírnych objektov.',
    summaryEn: 'Polar alignment is the key to comfortable tracking of celestial objects.',
    quiz: [
      {
        question: { sk: 'Kam musí mieriť polárna os (RA) rovníkovej montáže na severnej pologuli?', en: 'Where must the polar axis of an equatorial mount point in the Northern Hemisphere?' },
        options: [
          { sk: 'Na nebeský pól, v blízkosti hviezdy Polaris (Polárka)', en: 'Toward the celestial pole, near Polaris' },
          { sk: 'Priamo na Slnko v poludnie', en: 'Directly at the Sun at noon' },
          { sk: 'Kolmo k zemi smerom k stredu Zeme', en: 'Perpendicular to the ground toward Earth center' },
          { sk: 'Na západný horizont', en: 'Toward the western horizon' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Polárna os musí byť rovnobežná s osou rotácie Zeme.', en: 'The polar axis must be parallel to Earth axis of rotation.' }
      },
      {
        question: { sk: 'Prečo pri alt-azimutálnej montáži počas dlhého sledovania dochádza k rotácii zorného poľa?', en: 'Why does alt-az mount suffer field rotation during long observation?' },
        options: [
          { sk: 'Pretože obloha sa otáča šikmo voči horizontálnym súradniciam, čo vyžaduje rotáciu fotoaparátu', en: 'Because the sky rotates at an angle to horizontal coordinates, requiring camera rotation' },
          { sk: 'Pretože ďalekohľad je príliš ťažký', en: 'Because the telescope is too heavy' },
          { sk: 'Pretože optika skresľuje farby', en: 'Because optics distort colors' },
          { sk: 'Z dôvodu magnetického poľa Zeme', en: 'Due to Earth magnetic field' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Alt-azimutálna montáž rotuje polohu objektov na oblohe pri sledovaní.', en: 'Alt-az mounts rotate object positions on the sky while tracking.' }
      },
      {
        question: { sk: 'Aký je hlavný benefit motora v Rektascenzii (RA) na EQ montáži?', en: 'What is the main benefit of an RA motor on an EQ mount?' },
        options: [
          { sk: 'Automaticky kompenzuje rotáciu Zeme a drží objekt v strede zorného poľa', en: 'Automatically compensates for Earth rotation and keeps object centered' },
          { sk: 'Zväčšuje priemer zrkadla desaťnásobne', en: 'Increases mirror diameter tenfold' },
          { sk: 'Chladi primárne zrkadlo na -20 °C', en: 'Cools primary mirror to -20 °C' },
          { sk: 'Odstraňuje mraky z oblohy', en: 'Clears clouds from the sky' }
        ],
        correctIndex: 0,
        explanation: { sk: 'RA motor otáča prístroj opačným smerom než rotuje Zem.', en: 'The RA motor turns the scope opposite to Earth rotation.' }
      }
    ]
  }),
  buildRichLesson({
    id: 86,
    courseId: 9,
    titleSk: '86. Okuláre, Barlowove šošovky a optické filtre',
    titleEn: '86. Eyepieces, Barlow Lenses, and Optical Filters',
    introSk: 'Výber správneho príslušenstva pre maximálny kontrast a detail v okulári.',
    introEn: 'Choosing the right accessories for maximum contrast and detail.',
    objectivesSk: [
      'Porovnať optické konštrukcie okulárov (Plössl, Wide-Field, Erfle).',
      'Pochopiť funkciu Barlowovej šošovky na zdvojnásobenie ohniska.',
      'Využívať mesačné a planetárne filtre (ND, farebné, OIII, H-beta).'
    ],
    contentSk: `Okulár je druhá polovica optického systému ďalekohľadu, ktorá zväčšuje reálny obraz vytvorený objektívom. Konštrukcie Plössl sú cenovo dostupné a ostré, kým širokouhlé okuláre ponúkajú obrovské zorné pole (nad 68°), čo vytvára pocit „vznášania sa v priestore“. Barlowova šošovka je rozptylka vkladaná pred okulár, ktorá predlžuje celkovú ohniskovú vzdialenosť (často 2× alebo 3×), čím efektívne zdvojnásobuje zväčšenie každej sady okulárov. Optické filtre (napr. UHC, OIII) fungujú ako úzkopásmové priepuste, ktoré blokujú svetelné znečistenie sodíkových a ortuťových lámp a prepúšťajú len vlnové dĺžky emitované hmlovinami (OIII 500,7 nm).`,
    contentEn: 'Eyepieces magnify the objective image. Plössl designs offer sharp on-axis views, while wide-field eyepieces give expansive views. Barlow lenses double or triple focal lengths. Interference filters (UHC, OIII) block city light pollution while passing nebula emission lines.',
    terms: [
      { term: { sk: 'Barlowova šošovka', en: 'Barlow Lens' }, definition: { sk: 'Rozptylová šošovka predlžujúca ohnisko.', en: 'Diverging lens extending focal length.' } },
      { term: { sk: 'OIII filter', en: 'OIII Filter' }, definition: { sk: 'Úzkopásmový filter na ionizovaný kyslík v hmlovinách.', en: 'Narrowband filter for doubly ionized oxygen nebulae.' } }
    ],
    facts: [
      'Použitie lacných plastových okulárov výrazne znižuje celkovú ostrosť inak kvalitného zrkadla.',
      'Slnečný filter sa montuje výhradne pred objektív ďalekohľadu, nikdy nie do okulára!'
    ],
    practicalTaskSk: 'Preverte, aké okuláre a filtre máte k dispozícii a na aké objekty sú najvhodnejšie.',
    practicalTaskEn: 'Review available eyepieces and filters and match them to appropriate target objects.',
    practicalTaskTarget: { page: 'technika', label: { sk: 'Prehľad techniky', en: 'Equipment Overview' } },
    summarySk: 'Kvalitné okuláre a filtre dokážu premeniť slabú sivú škvrnu na fascinujúcu štruktúru vesmíru.',
    summaryEn: 'Quality eyepieces and filters transform faint grey patches into fascinating cosmic structures.',
    quiz: [
      {
        question: { sk: 'Aký je hlavný účel Barlowovej šošovky?', en: 'What is the main purpose of a Barlow lens?' },
        options: [
          { sk: 'Predĺžiť ohniskovú vzdialenosť a tým zvýšiť zväčšenie okulára', en: 'Extend focal length and increase eyepiece magnification' },
          { sk: 'Zväčšiť priemer primárneho zrkadla', en: 'Increase primary mirror aperture' },
          { sk: 'Ochladiť tubus na teplotu okolia', en: 'Cool the optical tube' },
          { sk: 'Odstrániť prach z okuliarov', en: 'Remove dust from eyewear' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Barlowova šošovka rozptyľuje svetelné lúče, čím sa ohnisko posunie ďalej a zväčšenie sa násobí (napr. 2×).', en: 'A Barlow diverges rays, extending the focal length and multiplying magnification.' }
      },
      {
        question: { sk: 'Ako funguje interferenčný OIII filter pri pozorovaní hmlovín?', en: 'How does an OIII interference filter work when observing nebulae?' },
        options: [
          { sk: 'Prepúšťa iba špecifické vlnové dĺžky žiarenia kyslíka a blokuje umelé svetelné znečistenie', en: 'Transmits specific oxygen emission lines while blocking artificial light pollution' },
          { sk: 'Farbí celú oblohu na modro', en: 'Colors the entire sky blue' },
          { sk: 'Zväčšuje objekt 100-krát', en: 'Magnifies the object 100x' },
          { sk: 'Zvýši jas hviezd pozadia', en: 'Increases background star brightness' }
        ],
        correctIndex: 0,
        explanation: { sk: 'OIII filter drasticky zvyšuje kontrast emisných hmlovín potlačením pozadia oblohy.', en: 'OIII dramatically boosts emission nebula contrast by suppressing sky background.' }
      },
      {
        question: { sk: 'Kde sa na ďalekohľade bezpečne upevňuje solárny filter pre vizuálne pozorovanie Slnka?', en: 'Where is a solar filter safely mounted for visual solar observing?' },
        options: [
          { sk: 'Výhradne na predný vstup (pred objektív), nikdy nie do okulára', en: 'Exclusively at the front aperture, never at the eyepiece' },
          { sk: 'Iba na zadnú stranu okulára', en: 'Only at the eyepiece rear' },
          { sk: 'Dovnútra tubusu k sekundárnemu zrkadlu', en: 'Inside the tube near secondary mirror' },
          { sk: 'Na hľadáčik', en: 'On the finder scope' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Solárny filter musí zachytiť slnečné teplo a svetlo skôr, než vstúpi do optického systému.', en: 'Solar filters must intercept heat and light before entering the optics.' }
      }
    ]
  }),
  buildRichLesson({
    id: 87,
    courseId: 9,
    titleSk: '87. Bezpečnosť pri pozorovaní Slnka a slnečná optika',
    titleEn: '87. Solar Observing Safety and Specialized Solar Optics',
    introSk: 'Ochrana zraku pred trvalou slepotou a špeciálne H-alfa ďalekohľady.',
    introEn: 'Eye protection against permanent blindness and specialized H-alpha scopes.',
    objectivesSk: [
      'Pochopiť fatálne riziko poškodenia zraku pri pohľade na Slnko bez filtra.',
      'Poznať certifikované fólie Baader Planetarium AstroSolar (OD 5.0).',
      'Pochopiť princíp H-alfa ďalekohľadov (Coronado, Lunt) na protuberancie.'
    ],
    contentSk: `Slnko je extrémne jasný objekt a optika ďalekohľadu pôsobí ako lupa, ktorá sústredí slnečné lúče do jedného bodu schopného okamžite zničiť sietnicu oka. VIZUÁLNE POZOROVANIE SLNKA JE POVOLENÉ VÝHRADNE S CERTIFIKOVANÝM FILtrom (OD 5.0), ktorý prepúšťa len 1/100 000 svetla. Solárne fólie AstroSolar Safety Film sa inštalujú na predný plný priemer tubusu. Pre detailné štúdium slnečnej chromosféry, erupcií a protuberancií sa používajú špeciálne H-alfa ďalekohľady s Fabry-Perot etalónom, ktoré filtrujú celé spektrum okrem úzkeho pásma 0,1 nm okolo vlnovej dĺžky vodíka 656,28 nm.`,
    contentEn: 'Looking at the Sun without certified full-aperture filters (OD 5.0) causes instant blindness. Specialized H-alpha scopes use Fabry-Perot etalons isolating the 656.28 nm hydrogen line to reveal prominences and flares.',
    terms: [
      { term: { sk: 'AstroSolar fólia (OD 5.0)', en: 'AstroSolar Film (OD 5.0)' }, definition: { sk: 'Certifikovaná fólia pohlcujúca 99,999% slnečného svetla.', en: 'Certified film blocking 99.999% of sunlight.' } },
      { term: { sk: 'H-alfa spektroskopia', en: 'H-alpha Spectroscopy' }, definition: { sk: 'Úzkopásmové filtrovanie na sledovanie slnečnej chromosféry.', en: 'Narrowband filtering to observe the solar chromosphere.' } }
    ],
    facts: [
      'Nikdy nepoužívajte staré okulárové slnečné filtre (skrutkovacie filtre do okulára), pretože teplo ich môže roztrhnúť a spôsobiť okamžitú slepotu.',
      'H-alfa ďalekohľady ukazujú úžasné tancujúce protuberancie na okraji slnečného disku.'
    ],
    practicalTaskSk: 'Overte si stav solárnej fólie pred každým použitím a dodržujte pravidlo kontroly proti pretrhnutiu.',
    practicalTaskEn: 'Inspect solar filter condition before every use and check for pinholes or tears.',
    practicalTaskTarget: { page: 'obloha-dnes', skySection: 'slnko', label: { sk: 'Slnko a slnečné počasie', en: 'Sun and Space Weather' } },
    isSolarSafetyRequired: true,
    summarySk: 'Bezpečnosť je pri pozorovaní Slnka vždy na prvom mieste bez jedinej výnimky.',
    summaryEn: 'Safety is paramount in solar observing without a single exception.',
    quiz: [
      {
        question: { sk: 'Aké optické zlyhanie hrozí pri použití starých okulárových slnečných filtrov?', en: 'What failure risks old eyepiece solar filters?' },
        options: [
          { sk: 'Teplo sa sústredí na malú plochu filtra, ten praskne a spôsobí okamžitú trvalú slepotu', en: 'Heat concentrates on the tiny filter, cracking it and causing instant blindness' },
          { sk: 'Iba slabší kontrast', en: 'Only lower contrast' },
          { sk: 'Vybitie batérie', en: 'Battery drain' },
          { sk: 'Nič sa nestane', en: 'Nothing happens' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Okulárové filtre zachytávajú ohnisko tepla priamo pred okom, kde ľahko zlyhajú.', en: 'Eyepiece filters intercept focused heat near the eye where they easily fail.' }
      },
      {
        question: { sk: 'Aká optická hustota (OD) je povinná pre bezpečnú solárnu fóliu pred objektívom?', en: 'What optical density (OD) is mandatory for a safe front aperture solar filter?' },
        options: [
          { sk: 'OD 5.0 (prepúšťa 0,001 % svetla)', en: 'OD 5.0 (transmits 0.001% of light)' },
          { sk: 'OD 1.0 (prepúšťa 10 % svetla)', en: 'OD 1.0 (transmits 10% of light)' },
          { sk: 'Žiadna, stačí slnečné okuliare', en: 'None, sunglasses are enough' },
          { sk: 'OD 0.1', en: 'OD 0.1' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Fólia s certifikáciou OD 5.0 znižuje intenzitu slnečného svitu na bezpečnú úroveň.', en: 'OD 5.0 certification reduces sunlight intensity to a safe viewing level.' }
      },
      {
        question: { sk: 'Čo primárne zobrazujú špeciálne H-alfa ďalekohľady?', en: 'What do specialized H-alpha telescopes primarily display?' },
        options: [
          { sk: 'Slnečnú chromosféru, erupcie a protuberancie', en: 'The solar chromosphere, flares, and prominences' },
          { sk: 'Prstence Saturna', en: 'Saturn rings' },
          { sk: 'Galaxiu v Andromede', en: 'Andromeda galaxy' },
          { sk: 'Mesačné krátery v noci', en: 'Lunar craters at night' }
        ],
        correctIndex: 0,
        explanation: { sk: 'H-alfa filtre odhaľujú búrlivú aktivitu v slnečnej atmosfére.', en: 'H-alpha filters reveal turbulent activity in the solar atmosphere.' }
      }
    ]
  }),
  buildRichLesson({
    id: 88,
    courseId: 9,
    titleSk: '88. Základy astrofotografie: Expozičný čas, ISO a snímače',
    titleEn: '88. Astrophotography Basics: Exposure Time, ISO, and Sensors',
    introSk: 'Premena svetla fotónov na digitálny obraz pomocou CCD/CMOS snímačov.',
    introEn: 'Converting photon light into digital images using CCD/CMOS sensors.',
    objectivesSk: [
      'Pochopiť rozdiel medzi DSLR fotoaparátmi a špecializovanými chladenými astrokamerami.',
      'Nastaviť správny expozičný čas a zisk (gain/ISO).',
      'Ovládať pravidlo 500/600 pre zabránenie stopám hviezd pri pevnom statíve.'
    ],
    contentSk: `Moderná astrofotografia využíva citlivé polovodičové snímače (CMOS), ktoré zbierajú fotóny prichádzajúce z hlbokého vesmíru počas dlhých sekúnd až minút. Na pevnom fotografickom statíve bráni rozmazaniu hviezd rotáciou Zeme tzv. pravidlo 500 (maximálny čas expozície v sekundách = $500 / \text{ohnisko v mm}$). Pre dlhšie expozície je nutná sledovacia rovníková montáž. Zisk (gain) a ISO na snímači zosilňujú signál, no príliš vysoké hodnoty zvyšujú šum. Chladené astrokamery znižujú teplotu čipu o 30–40 °C pod okolitú teplotu, čím dramaticky potláčajú tepelný šum (thermal noise) pri slabých hmlovinách.`,
    contentEn: 'Astrophotography captures photons using CCD/CMOS sensors. Fixed tripod exposures follow the 500-rule ($T = 500/f$) to avoid star trails. Equatorial tracking enables long exposures. Cooled astro-cameras reduce thermal noise significantly.',
    terms: [
      { term: { sk: 'Pravidlo 500', en: '500 Rule' }, definition: { sk: 'Vzorec pre maximálny čas expozície bez stopiek hviezd.', en: 'Formula for maximum exposure time without star trails.' } },
      { term: { sk: 'Chladená astrokamera', en: 'Cooled Astro-camera' }, definition: { sk: 'Kamera s Peltierovým chladením na elimináciu šumu.', en: 'Camera with thermoelectric cooling to eliminate noise.' } }
    ],
    facts: [
      'Jediná expozícia málokedy stačí; hlboký vesmír vyžaduje skladovanie desiatok až stoviek snímok.',
      'Snímače citlivé na H-alfa žiarenie zachytávajú červené hmloviny omnoho vernejšie než bežné rodinné fotoaparáty.'
    ],
    practicalTaskSk: 'Vyskúšajte si výpočet expozičného času pre váš objektív podľa pravidla 500.',
    practicalTaskEn: 'Practice calculating exposure time for your camera lens using the 500 rule.',
    practicalTaskTarget: { page: 'pozorovanie-astrofotografia', observingSection: 'dennik', label: { sk: 'Pozorovanie a astrofotografia', en: 'Observing & Astrophotography' } },
    summarySk: 'Digitálna astrofotografia dokáže odhaliť farby a detaily, ktoré naše oko v okulári nikdy neuvidí.',
    summaryEn: 'Digital astrophotography reveals colors and details invisible to the human eye.',
    quiz: [
      {
        question: { sk: 'Čo hovorí pravidlo 500 v astrofotografii na pevnom statíve?', en: 'What does the 500 rule dictate in fixed-tripod astrophotography?' },
        options: [
          { sk: 'Maximálny čas expozície v sekundách sa zistí vydelením 500 ohniskovou vzdialenosťou objektívu', en: 'Maximum exposure time in seconds equals 500 divided by focal length' },
          { sk: 'Fotoaparát musí spraviť 500 záberov za minútu', en: 'Camera must take 500 frames per minute' },
          { sk: 'ISO musí byť vždy nastavené na 500', en: 'ISO must always be 500' },
          { sk: 'Objektív musí mať priemer 500 mm', en: 'Lens aperture must be 500 mm' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Pravidlo 500 bráni rotácii Zeme v predĺžení hviezd na čiary.', en: 'The 500 rule prevents Earth rotation from streaking stars into lines.' }
      },
      {
        question: { sk: 'Aký je hlavný prínos chladenia snímača v špecializovaných astrokamerách?', en: 'What is the primary benefit of sensor cooling in dedicated astro-cameras?' },
        options: [
          { sk: 'Dramatické potlačenie tepelného šumu (thermal noise) pri dlhých expozíciách', en: 'Dramatic reduction of thermal noise during long exposures' },
          { sk: 'Rýchlejšie ukladanie na SD kartu', en: 'Faster SD card saving' },
          { sk: 'Vyššie optické zväčšenie', en: 'Higher optical magnification' },
          { sk: 'Automatické ostrenie', en: 'Autofocusing' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Chladenie znižuje tvorbu falošných termálnych elektrónov na čipe.', en: 'Cooling reduces thermally generated false electrons on the chip.' }
      },
      {
        question: { sk: 'Prečo sa pri astrofotografii deep-sky objektov kombinuje veľa snímok?', en: 'Why are many deep-sky images stacked together in astrophotography?' },
        options: [
          { sk: 'Na zvýšenie pomeru signálu k šumu (SNR) a vytvorenie detailného farebného obrazu', en: 'To increase signal-to-noise ratio (SNR) and build a detailed color image' },
          { sk: 'Aby sa zaplnila pamäť', en: 'To fill memory capacity' },
          { sk: 'Pretože jedna fotka má príliš nízke rozlíšenie', en: 'Because a single photo has too low resolution' },
          { sk: 'Je to len marketingový mýtus', en: 'It is just a marketing myth' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Skladovaním (stackingom) sa sčítava slabé svetlo objektu a spriemerováva náhodný šum.', en: 'Stacking adds faint object light while averaging out random noise.' }
      }
    ]
  }),
  buildRichLesson({
    id: 89,
    courseId: 9,
    titleSk: '89. Kalibračné snímky: Dark, Flat a Bias',
    titleEn: '89. Calibration Frames: Darks, Flats, and Biases',
    introSk: 'Matematická korekcia imperfekcií snímača a optickej cesty.',
    introEn: 'Mathematical correction of sensor and optical path imperfections.',
    objectivesSk: [
      'Pochopiť úlohu Bias (vyčítacieho šumu) a Dark frames (temných snímok).',
      'Vytvoriť Flat frames na korekciu vignetácie a prachových tieňov.',
      'Aplikovať kalibráciu v softvéri na spracovanie obrazu.'
    ],
    contentSk: `Každý digitálny snímač obsahuje výrobné nedokonalosti: horúce pixely (hot pixels), vzorový šum, vignetáciu (stmavenie rohov spôsobené tubusom) a tiene od prachu na korektoroch či filtri. Kalibračné snímky tieto vady eliminujú:
1. **Bias**: snímky s nulovou expozíciou (najkratší možný čas) merajú základný vyčítací šum čipu.
2. **Dark frames**: snímky s rovnakým časom a teplotou ako light frames, ale pri zatvorenej krytke, zachytávajú tepelný šum.
3. **Flat frames**: snímky rovnomerne osvetlenej bielej plochy (napr. súmraková obloha cez biely difúzor), ktoré mapujú úbytok jasu v rohoch a prachové škvrny. Softvér potom odpočíta darks/bias a vydelí obraz flatmi.`,
    contentEn: 'Sensors suffer from hot pixels, vignetting, and dust shadows. Calibration frames correct these: Biases capture read noise; Darks capture thermal noise at matching exposures; Flats map optical vignetting and dust motes.',
    terms: [
      { term: { sk: 'Dark frame', en: 'Dark Frame' }, definition: { sk: 'Temná snímka na odčítanie tepelného šumu.', en: 'Dark exposure subtracting thermal noise.' } },
      { term: { sk: 'Flat frame', en: 'Flat Frame' }, definition: { sk: 'Snímka bieleho poľa na korekciu vignetácie a prachu.', en: 'Flat-field exposure correcting vignetting and dust.' } }
    ],
    facts: [
      'Bez flat frames sú na astrofotografiách často viditeľné tmavé „donuty“ od prachových zrniek na filtri.',
      'Dark frames musia byť nasnímané pri presne rovnakej teplote čipu ako hlavné snímky.'
    ],
    practicalTaskSk: 'Oboznámte sa s konceptom kalibrácie a pripravte si plán na vytvorenie dark a flat snímok.',
    practicalTaskEn: 'Familiarize yourself with calibration concepts and plan dark and flat frame acquisition.',
    practicalTaskTarget: { page: 'pozorovanie-astrofotografia', observingSection: 'dennik', label: { sk: 'Pozorovanie a astrofotografia', en: 'Observing & Astrophotography' } },
    summarySk: 'Kalibračné snímky oddeľujú skutočný vesmír od technických nedokonalostí vášho fotoaparátu.',
    summaryEn: 'Calibration frames separate the real cosmos from hardware imperfections.',
    quiz: [
      {
        question: { sk: 'Na čo slúžia Flat frames v astrofotografii?', en: 'What are Flat frames used for in astrophotography?' },
        options: [
          { sk: 'Na korekciu vignetácie (stmavenia rohov) a tieňov od prachových zrniek na optike', en: 'To correct vignetting (corner darkening) and dust mote shadows on optics' },
          { sk: 'Na meranie teploty vzduchu', en: 'To measure air temperature' },
          { sk: 'Na zrýchlenie otáčania montáže', en: 'To speed up mount rotation' },
          { sk: 'Na zvýšenie ohniskovej vzdialenosti', en: 'To increase focal length' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Flat frames mapujú nerovnomernosti osvetlenia optickej sústavy.', en: 'Flat frames map optical illumination irregularities.' }
      },
      {
        question: { sk: 'Aká je hlavná podmienka pre správne Dark frames?', en: 'What is the main condition for correct Dark frames?' },
        options: [
          { sk: 'Rovnaký expozičný čas, ISO/gain a teplota snímača ako pri hlavných (light) snímkach', en: 'Matching exposure time, ISO/gain, and sensor temperature as light frames' },
          { sk: 'Musia sa fotiť za denného svetla', en: 'Must be taken in daylight' },
          { sk: 'Musia byť úplne rozostrené', en: 'Must be completely defocused' },
          { sk: 'Fotografujú sa bez objektívu', en: 'Photographed without lens' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Tepelný šum závisí od času a teploty, preto musia byť podmienky identické.', en: 'Thermal noise depends on time and temperature, requiring identical conditions.' }
      },
      {
        question: { sk: 'Čo reprezentuje Bias frame?', en: 'What does a Bias frame represent?' },
        options: [
          { sk: 'Základný vyčítací šum snímača pri najkratšej možnej expozícii a zatvorenej krytke', en: 'Base sensor read noise at the shortest possible exposure with closed shutter' },
          { sk: 'Odchýlku magnetického poľa Zeme', en: 'Earth magnetic field deviation' },
          { sk: 'Farebnú chybu šošovky', en: 'Lens chromatic error' },
          { sk: 'Rýchlosť závierky', en: 'Shutter speed' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Bias zachytáva elektronický šum pri samotnom čítaní pixelov čipu.', en: 'Bias captures electronic noise during pixel readout.' }
      }
    ]
  }),
  buildRichLesson({
    id: 90,
    courseId: 9,
    titleSk: '90. Stackovanie a spracovanie hlbokého vesmíru',
    titleEn: '90. Stacking and Deep-Sky Image Processing',
    introSk: 'Záverečná fáza premeny surových dát na úchvatné astrofotografie.',
    introEn: 'Final phase of transforming raw data into stunning astrophotographs.',
    objectivesSk: [
      'Pochopiť algoritmy sčítania a spriemerovania (median, sigma clipping).',
      'Zvládnuť základné kroky post-processingu (stretch, úprava farieb, gradienty).',
      'Vyhodnotiť kvalitu výslednej astrofotografie.'
    ],
    contentSk: `Po úspešnom nasnímaní light, dark, flat a bias snímok nasleduje kalibrácia a stackovanie (sčítanie) v špecializovaných programoch (DeepSkyStacker, Siril, PixInsight). Algoritmy najprv zarovnajú hviezdy (registration/alignment) s presnosťou na zlomky pixelov. Následne sa aplikujú štatistické filtre (napr. Sigma-Clipping), ktoré odstránia stopy po satelitoch, kozmickom žiarení (lúče) či lietadlách. Výsledný 32-bitový lineárny súbor má obrovský dynamický rozsah. Post-processing (úprava) zahŕňa odstránenie svetelného pozadia (background extraction), nelineárne natiahnutie histogramu (histogram stretch), saturáciu farieb a doostrenie jemných detailov hmlovín.`,
    contentEn: 'Stacking software (Siril, DeepSkyStacker) aligns stars and combines exposures using rejection algorithms (sigma-clipping) to remove satellite trails. Post-processing stretches histograms and enhances nebula colors.',
    terms: [
      { term: { sk: 'Stackovanie (Sčítanie)', en: 'Stacking' }, definition: { sk: 'Matematické zlúčenie viacerých snímok na zvýšenie signálu.', en: 'Mathematical combination of multiple frames to boost signal.' } },
      { term: { sk: 'Sigma-Clipping', en: 'Sigma-Clipping' }, definition: { sk: 'Štatistický filter na odstránenie satelitov a artefaktov.', en: 'Statistical filter removing satellites and artifacts.' } }
    ],
    facts: [
      'Súčet 16 expozícií po 30 sekundách poskytuje omnoho čistejší obraz než jedna 8-minútová expozícia.',
      'Spracovanie astrofotografií je rovnako dôležité ako samotné pozorovanie pod holým nebom.'
    ],
    practicalTaskSk: 'Prejdite do galérie Observatória Orion a obdivujte výsledky skutočných astrofotografií hlbokého vesmíru.',
    practicalTaskEn: 'Visit the Orion Observatory gallery to admire results of real deep-sky astrophotography.',
    practicalTaskTarget: { page: 'galeria', label: { sk: 'Galéria snímok', en: 'Image Gallery' } },
    summarySk: 'Trpezlivosť pri zbere dát a starostlivé spracovanie sú kľúčom k majstrovským astrofotografiám.',
    summaryEn: 'Patience in data collection and meticulous processing are keys to master astrophotographs.',
    quiz: [
      {
        question: { sk: 'Čo je hlavnou úlohou registrácie (alignmentu) pred stackovaním?', en: 'What is the main task of image alignment before stacking?' },
        options: [
          { sk: 'Presné zarovnanie hviezd zo všetkých snímok na spoločnú pozíciu', en: 'Accurately aligning stars from all frames to a common position' },
          { sk: 'Zmena formátu na JPG', en: 'Converting format to JPG' },
          { sk: 'Vymazanie farebného šumu', en: 'Erasing color noise' },
          { sk: 'Zvýšenie teploty snímača', en: 'Raising sensor temperature' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Zemská rotácia a nepresnosti montáže spôsobujú posun, ktorý treba softvérovo zarovnať.', en: 'Earth rotation and mount tracking errors cause shifts that must be aligned.' }
      },
      {
        question: { sk: 'Ako funguje algoritmus Sigma-Clipping pri stackovaní?', en: 'How does Sigma-Clipping work during stacking?' },
        options: [
          { sk: 'Odfiltruje odchýlky (napr. stopy satelitov alebo lietadiel), ktoré sa nevyskytujú na každej snímke', en: 'Filters out statistical anomalies (e.g., satellite trails) not present in all frames' },
          { sk: 'Zväčší rozlíšenie 4-krát', en: 'Quadruples resolution' },
          { sk: 'Vymaže všetky hviezdy', en: 'Erases all stars' },
          { sk: 'Automaticky dokreslí galaxie', en: 'Automatically paints galaxies' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Sigma-clipping odstráni pixely, ktoré sa výrazne odlišujú od priemeru.', en: 'Sigma-clipping discards pixels deviating significantly from the median.' }
      },
      {
        question: { sk: 'Prečo sa surové dáta po stackovaní ukladajú v lineárnom 32-bitovom formáte?', en: 'Why are raw stacked data kept in a linear 32-bit format initially?' },
        options: [
          { sk: 'Pre zachovanie obrovského dynamického rozsahu jasov medzi slabými hmlovinami a jasnými hviezdami pred úpravou', en: 'To preserve massive dynamic range between faint nebulae and bright stars before editing' },
          { sk: 'Pre menšiu veľkosť súboru', en: 'For smaller file size' },
          { sk: 'Pre kompatibilitu s mobilnými hrami', en: 'For mobile game compatibility' },
          { sk: 'Je to povinné pre tlač na papier', en: 'It is mandatory for paper printing' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Lineárny 32-bitový súbor neobsahuje stratené detaily v tieňoch a svetlách.', en: 'Linear 32-bit files preserve shadow and highlight details without clipping.' }
      }
    ]
  })
];

// Course 10: Vesmírny výskum a technológie (Lessons 91-100)
const course10Lessons: AcademyLesson[] = [
  buildRichLesson({
    id: 91,
    courseId: 10,
    titleSk: '91. História raketovej techniky a kozmických letov',
    titleEn: '91. History of Rocket Technology and Spaceflight',
    introSk: 'Od Tsiolkovského rovnice až po prvé družice a pilotované lety.',
    introEn: 'From Tsiolkovsky equation to first satellites and crewed flights.',
    objectivesSk: [
      'Pochopiť Tsiolkovského raketovú rovnicu a princíp akcie a reakcie.',
      'Soznámiť sa s míľnikmi (Sputnik 1, Jurij Gagarin, Apollo 11).',
      'Pochopiť význam viacstupňových rakiet.'
    ],
    contentSk: `Dobyvanie vesmíru stojí na treťom Newtonovom zákone akcie a reakcie. Ruský teoretik Konstantin Tsiolkovskij formuloval slávnu raketovú rovnicu, ktorá vyjadruje, že zmena rýchlosti rakety ($\Delta v$) závisí od výtokovej rýchlosti plynov z dýzy a logaritmu pomeru počiatočnej a koncovej hmotnosti (množstva paliva). Pretože samotné palivo má obrovskú hmotnosť, konštruktéri (Wernher von Braun, Sergej Koroljov) museli vyvinúť viacstupňové rakety, ktoré po vyhorení paliva odhadzujú prázdne nádrže. Sputnik 1 (1957) odštartoval vesmírny vek, Gagarin (1961) prvýkrát obletel planétu a Apollo 11 (1969) pristálo na Mesiaci.`,
    contentEn: 'Spaceflight relies on Newton third law. Tsiolkovsky rocket equation dictates delta-v based on exhaust velocity and mass ratio. Staging is required because single-stage rockets cannot reach orbit due to fuel weight. Milestones include Sputnik 1, Yuri Gagarin, and Apollo 11.',
    terms: [
      { term: { sk: 'Tsiolkovského rovnica', en: 'Tsiolkovsky Equation' }, definition: { sk: 'Vzorec pre dosiahnuteľnú zmenu rýchlosti rakety.', en: 'Formula relating rocket delta-v to mass ratio.' } },
      { term: { sk: 'Viacstupňová raketa', en: 'Multi-stage Rocket' }, definition: { sk: 'Raketa odhadzujúca prázdne palivové stupne.', en: 'Rocket dropping spent propellant stages.' } }
    ],
    facts: [
      'Saturn V bola najsilnejšia postavená raketa 20. storočia, schopná vyniesť 140 ton na nízku obežnú dráhu.',
      'Sputnik 1 vysielal jednoduché pípacie signály, ktoré zachytávali amatérski rádiopozorovatelia po celom svete.'
    ],
    practicalTaskSk: 'Preskúmajte históriu významných misií v sekcii Encyklopédia / Kozmonautika.',
    practicalTaskEn: 'Explore history of major missions in Encyclopedia / Spaceflight section.',
    practicalTaskTarget: { page: 'encyklopedia', encyclopediaCategory: 'kozmonautika', label: { sk: 'Encyklopédia – Kozmonautika', en: 'Encyclopedia – Spaceflight' } },
    summarySk: 'Raketová technika prekonala zemskú gravitáciu a umožnila ľudstvu preskúmať slnečnú sústavu.',
    summaryEn: 'Rocket technology overcame Earth gravity and enabled humanity to explore the solar system.',
    quiz: [
      {
        question: { sk: 'Čo vyjadruje Tsiolkovského raketová rovnica?', en: 'What does the Tsiolkovsky rocket equation express?' },
        options: [
          { sk: 'Zmenu rýchlosti rakety ($\Delta v$) v závislosti od výtokovej rýchlosti a pomeru paliva', en: 'Rocket delta-v as a function of exhaust velocity and propellant mass ratio' },
          { sk: 'Teplotu spaľovacej komory', en: 'Combustion chamber temperature' },
          { sk: 'Počet solárnych panelov', en: 'Number of solar panels' },
          { sk: 'Rotáciu Zeme', en: 'Earth rotation' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Rovnica ukazuje, že dosiahnutie obežnej dráhy vyžaduje obrovské množstvo paliva.', en: 'The equation shows reaching orbit requires massive fuel ratios.' }
      },
      {
        question: { sk: 'Prečo sú kozmické rakety na dosiahnutie obežnej dráhy takmer vždy viacstupňové?', en: 'Why are space rockets nearly always multi-stage?' },
        options: [
          { sk: 'Pretože odhadzovaním prázdnych nádrží sa zbavujú Mŕtvej váhy a zvyšujú efektívnosť', en: 'Because dropping empty tanks sheds dead weight and increases efficiency' },
          { sk: 'Aby vyzerali krajšie', en: 'To look more aesthetic' },
          { sk: 'Pre lepšiu aerodynamiku v atmosfére', en: 'For better atmospheric aerodynamics' },
          { sk: 'Vyžadujú to medzinárodné predpisy', en: 'International regulations require it' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Jednostupňová raketa by neuniesla palivo nutné na celú cestu do vesmíru.', en: 'A single-stage rocket could not carry enough fuel for the entire journey.' }
      },
      {
        question: { sk: 'Kedy bola vypustená prvá umelá družica Zeme Sputnik 1?', en: 'When was the first artificial satellite Sputnik 1 launched?' },
        options: [
          { sk: 'V roku 1957', en: 'In 1957' },
          { sk: 'V roku 1969', en: 'In 1969' },
          { sk: 'V roku 1945', en: 'In 1945' },
          { sk: 'V roku 1981', en: 'In 1981' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Sputnik 1 odštartoval 4. októbra 1957.', en: 'Sputnik 1 launched on October 4, 1957.' }
      }
    ]
  }),
  buildRichLesson({
    id: 92,
    courseId: 10,
    titleSk: '92. Kozmické teleskopy: Hubble a James Webb',
    titleEn: '92. Space Telescopes: Hubble and James Webb',
    introSk: 'Pozorovanie vesmíru nad rušivou vrstvou zemskej atmosféry.',
    introEn: 'Observing the universe above Earth distorting atmospheric layers.',
    objectivesSk: [
      'Pochopiť výhody umiestnenia ďalekohľadov do vesmíru (bez turbulencií a absorpcie).',
      'Porovnať optický rozsah Hubbleovho teleskopu (HST) a infračerveného JWST.',
      'Soznámiť sa s významom Lagrangeovho bodu L2.'
    ],
    contentSk: `Zemská atmosféra spôsobuje scintiláciu (mihanie hviezd) a pohlcuje väčšinu infračerveného, ultrafialového a röntgenového žiarenia. Hubbleov vesmírny teleskop (HST), vypustený v roku 1990, pozoruje vo viditeľnom a blízkom UV/IR spektre, čím priniesol revolucionárske snímky hlbokého vesmíru. Vesmírny teleskop Jamesa Webba (JWST), aktívny od roku 2022, má 6,5-metrové primárne zrkadlo zložené zo 6 pozlátených berýliových segmentov a operuje v infračervenom spektre. Nachádza sa v druhom Lagrangeovom bode (L2) sústavy Slnko-Zem, vo vzdialenosti 1,5 milióna kilometrov od Zeme, kde ho pred slnečným teplom chráni obrovská päťvrstvová slnečná clona.`,
    contentEn: 'Earth atmosphere blocks UV, X-rays, and IR while causing seeing blur. Hubble Space Telescope observes visible and UV light. James Webb Space Telescope features a 6.5m gold-coated beryllium mirror operating in infrared, stationed at Sun-Earth L2 Lagrangian point.',
    terms: [
      { term: { sk: 'Lagrangeov bod L2', en: 'Lagrange Point L2' }, definition: { sk: 'Gravitáciou stabilizovaný bod 1,5 mil. km od Zeme smerom od Slnka.', en: 'Gravitationally stable point 1.5M km from Earth opposite the Sun.' } },
      { term: { sk: 'Infračervená astronómia', en: 'Infrared Astronomy' }, definition: { sk: 'Pozorovanie tepelného žiarenia vzdialených galaxií.', en: 'Observing thermal radiation from distant galaxies.' } }
    ],
    facts: [
      'JWST musí byť chladený na kryogénne teploty pod -230 °C, aby jeho vlastné teplo nerušilo slabé infračervené signály prvých galaxií.',
      'Hubbleov teleskop obieha Zemi vo výške cca 540 km.'
    ],
    practicalTaskSk: 'Preverte si galériu snímok z Hubbleovho a Webbovho teleskopu v sekcii Encyklopédia.',
    practicalTaskEn: 'Review imagery from Hubble and Webb telescopes in the Encyclopedia section.',
    practicalTaskTarget: { page: 'encyklopedia', encyclopediaCategory: 'astronomicke-pristroje', label: { sk: 'Encyklopédia – Prístroje', en: 'Encyclopedia – Instruments' } },
    summarySk: 'Vesmírne teleskopy otvárajú ľudstvu okná do dovtedy neviditeľných oblastí kozmu.',
    summaryEn: 'Space telescopes open windows to previously invisible realms of the cosmos.',
    quiz: [
      {
        question: { sk: 'Prečo sú vesmírne teleskopy umiestnené nad zemskou atmosférou?', en: 'Why are space telescopes placed above Earth atmosphere?' },
        options: [
          { sk: 'Aby sa eliminovala turbulencia vzduchu (seeing) a absorpcia UV/IR žiarenia atmosférou', en: 'To eliminate atmospheric turbulence and absorption of UV/IR radiation' },
          { sk: 'Pretože sú bližšie k Slnku', en: 'Because they are closer to the Sun' },
          { sk: 'Aby ich nikto neukradol', en: 'So no one steals them' },
          { sk: 'Kvôli lacnejšej prevádzke', en: 'For cheaper operation' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Atmosféra láme svetlo a pohlcuje dôležité časti spektra.', en: 'The atmosphere blurs light and absorbs critical spectral bands.' }
      },
      {
        question: { sk: 'V akom spektre primárne pozoruje Vesmírny teleskop Jamesa Webba (JWST)?', en: 'What spectrum does the James Webb Space Telescope primarily observe?' },
        options: [
          { sk: 'V infračervenom spektre', en: 'In the infrared spectrum' },
          { sk: 'V rádiovej oblasti', en: 'In radio wavelengths' },
          { sk: 'Iba v gama lúčoch', en: 'Exclusively in gamma rays' },
          { sk: 'V ľudskom zvukovom rozsahu', en: 'In human acoustic range' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Infračervené žiarenie umožňuje JWST vidieť cez prachové oblaky a dočiahnuť k prvým galaxiám vesmíru.', en: 'Infrared allows JWST to peer through dust and observe the earliest galaxies.' }
      },
      {
        question: { sk: 'Kde sa nachádza Vesmírny teleskop Jamesa Webba (JWST)?', en: 'Where is the James Webb Space Telescope located?' },
        options: [
          { sk: 'V druhom Lagrangeovom bode (L2) sústavy Slnko-Zem', en: 'At the Sun-Earth L2 Lagrange point' },
          { sk: 'Priamo na povrchu Mesiaca', en: 'Directly on the lunar surface' },
          { sk: 'Na obežnej dráhe okolo Marsu', en: 'In orbit around Mars' },
          { sk: 'V Mariánskej priekope', en: 'In the Mariana Trench' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Bod L2 poskytuje stabilnú pozíciu s voľným výhľadom do chladného vesmíru.', en: 'L2 provides a stable thermal position with an unobstructed view of deep space.' }
      }
    ]
  }),
  buildRichLesson({
    id: 93,
    courseId: 10,
    titleSk: '93. Medzinárodná vesmírna stanica (ISS) a orbitálne laboratóriá',
    titleEn: '93. International Space Station (ISS) and Orbital Laboratories',
    introSk: 'Trvalá prítomnosť človeka na obežnej dráhe a mikrogravitačný výskum.',
    introEn: 'Permanent human presence in orbit and microgravity research.',
    objectivesSk: [
      'Pochopiť fyzikálny princíp beztiaže (voľný pád na obežnej dráhe).',
      'Soznámiť sa so štruktúrou a prevádzkou ISS.',
      'Využitie ISS na biologické, materiálové a astronomické experimenty.'
    ],
    contentSk: `Medzinárodná vesmírna stanica (ISS) obieha Zemi vo výške približne 400 km rýchlosťou 28 000 km/h, čo znamená, že obletí planétu každých 90 minút. Stav beztiaže (mikrogravitácia) na palube nevzniká preto, že by tam nebola gravitácia Zeme (vo výške 400 km pôsobí gravitačné zrýchlenie cca 89 % hodnoty na povrchu), ale preto, že stanica je v neustálom voľnom páde okolo Zeme. ISS slúži ako unikátne laboratórium na výskum rastu kryštálov, správania tekutín, vplyvu dlhodobého pobytu vo vesmíre na ľudské telo a ako pozorovateľňa zemskej klímy a atmosféry.`,
    contentEn: 'The International Space Station orbits at ~400 km at 28,000 km/h, circling Earth every 90 minutes. Microgravity is experienced as continuous free fall in orbit. ISS serves as a laboratory for materials science, biology, and Earth observation.',
    terms: [
      { term: { sk: 'Mikrogravitácia', en: 'Microgravity' }, definition: { sk: 'Stav zdanlivej beztiaže pri voľnom páde na obežnej dráhe.', en: 'State of apparent weightlessness in orbital free fall.' } },
      { term: { sk: 'Orbita', en: 'Orbit' }, definition: { sk: 'Krivka pohybu telesa v gravitačnom poli.', en: 'Curved path of a body in a gravitational field.' } }
    ],
    facts: [
      'Astronauti na ISS vidia 16 východov a západov Slnka každý den.',
      'ISS je najväčšie umelé teleso vo vesmíre, jeho rozpätie modulov a solárnych panelov je porovnateľné s futbalovým ihriskom.'
    ],
    practicalTaskSk: 'Sledujte prelety ISS nad Slovenskom pomocou aplikácií alebo webových portálov.',
    practicalTaskEn: 'Track ISS passes over Slovakia using astronomical tracking tools.',
    practicalTaskTarget: { page: 'obloha-dnes', skySection: 'kalendar', label: { sk: 'Kalendár a prelety', en: 'Calendar & Passes' } },
    summarySk: 'ISS je dôkazom medzinárodnej spolupráce a technologickej vyspelosti ľudstva.',
    summaryEn: 'The ISS stands as a testament to international cooperation and human engineering.',
    quiz: [
      {
        question: { sk: 'Prečo sú astronauti na palube ISS v stave zdanlivej beztiaže (mikrogravitácie)?', en: 'Why are astronauts on the ISS in a state of apparent weightlessness?' },
        options: [
          { sk: 'Pretože stanica a posádka padajú voľným pádom okolo Zeme obrovskou obžnou rýchlosťou', en: 'Because the station and crew are in continuous orbital free fall' },
          { sk: 'Pretože vo výške 400 km už nie je žiadna gravitácia', en: 'Because there is zero gravity at 400 km' },
          { sk: 'Pre špeciálne silové pole', en: 'Due to a special force field' },
          { sk: 'Vďaka magnetickým oblekom', en: 'Thanks to magnetic suits' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Gravitácia Zeme vo výške ISS je stále cca 89 % pozemskej, beztiaža je dôsledkom orbitálneho pádu.', en: 'Earth gravity at ISS height is ~89% of surface gravity; weightlessness results from orbit.' }
      },
      {
        question: { sk: 'Ako dlho trvá ISS jeden oblet okolo Zeme?', en: 'How long does it take the ISS to complete one orbit around Earth?' },
        options: [
          { sk: 'Približne 90 minút', en: 'Approximately 90 minutes' },
          { sk: 'Presne 24 hodín', en: 'Exactly 24 hours' },
          { sk: '7 dní', en: '7 days' },
          { sk: '30 minút', en: '30 minutes' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Rýchlosťou 28 000 km/h obletí ISS planétu 16-krát za den.', en: 'At 28,000 km/h, the ISS circles the planet 16 times a day.' }
      },
      {
        question: { sk: 'Aké je hlavné zameranie vedeckej činnosti na ISS?', en: 'What is the main focus of scientific activity on the ISS?' },
        options: [
          { sk: 'Výskum v podmienkach mikrogravitácie (materialové vedy, biológia, medicína)', en: 'Research in microgravity conditions (materials science, biology, medicine)' },
          { sk: 'Ťažba zlata z asteroidov', en: 'Mining gold from asteroids' },
          { sk: 'Turistické ubytovanie', en: 'Tourist lodging' },
          { sk: 'Výroba raketového paliva', en: 'Manufacturing rocket fuel' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Mikrogravitácia umožňuje študovať procesy, ktoré na Zemi ovplyvňuje hustá atmosféra a gravitácia.', en: 'Microgravity allows studying processes masked on Earth by gravity.' }
      }
    ]
  }),
  buildRichLesson({
    id: 94,
    courseId: 10,
    titleSk: '94. Planetárne sondy a robotický prieskum slnečnej sústavy',
    titleEn: '94. Planetary Probes and Robotic Exploration of the Solar System',
    introSk: 'Vyslanie vyslancov ľudstva k vzdialeným planétam a mesiacom.',
    introEn: 'Sending human emissaries to distant planets and moons.',
    objectivesSk: [
      'Poznať význam legendárnych misií Voyager 1 a 2.',
      'Pochopiť úlohu orbiterov, landerov a roverov (Mars).',
      'Soznámiť sa s výskumom vonkajších planét a ich mesiacov (Europa, Enceladus).'
    ],
    contentSk: `Robotické sondy umožnili ľudstvu detailne spoznať všetky planéty slnečnej sústavy. Program Voyager (vypustený v roku 1977) preskúmal plynní obri a ako prvé ľudské výtvory opustili heliosféru a vstúpili do medzihviezdneho priestoru. Na Marse úspešne operujú robotické roviery (Curiosity, Perseverance), ktoré analyzujú geológiu a hľadajú stopy dávneho mikrobiálneho života. Súčasné misie sa zameriavajú na oceánske mesiace (Europa Clipper, JUICE), kde pod km hrubými ľadovými kôrami existujú obrovské tekuté oceány vody, ktoré môžu obsahovať podmienky vhodné pre život.`,
    contentEn: 'Robotic probes explored all planets. Voyager 1 and 2 entered interstellar space. Mars rovers Curiosity and Perseverance analyze geology. Modern missions target icy ocean moons like Europa and Enceladus.',
    terms: [
      { term: { sk: 'Medzihviezdny priestor', en: 'Interstellar Space' }, definition: { sk: 'Oblasť mimo vplyvu slnečného vetra (heliosféry).', en: 'Region outside the Sun solar wind influence.' } },
      { term: { sk: 'Oceánsky mesiac', en: 'Ocean Moon' }, definition: { sk: 'Mesiac s podpovrchovým tekutým oceánom vody.', en: 'Moon with a subsurface liquid water ocean.' } }
    ],
    facts: [
      'Voyager 1 je najvzdialenejší ľudský výtvor od Zeme, vzdialený viac než 24 miliárd kilometrov.',
      'Sondy Cassini a Huygens odhalili metánové jazerá na Saturnovom mesiaci Titan.'
    ],
    practicalTaskSk: 'Preskúmajte planéty a mesiace slnečnej sústavy v Encyklopédii Observatória Orion.',
    practicalTaskEn: 'Explore planets and moons of the solar system in the Orion Observatory Encyclopedia.',
    practicalTaskTarget: { page: 'encyklopedia', encyclopediaCategory: 'slnecna-sustava', label: { sk: 'Encyklopédia – Slnečná sústava', en: 'Encyclopedia – Solar System' } },
    summarySk: 'Robotické sondy sú našimi očami a ušami v chladných hlbinách slnečnej sústavy.',
    summaryEn: 'Robotic probes serve as our eyes and ears in the cold depths of the solar system.',
    quiz: [
      {
        question: { sk: 'Aký je historický význam sond Voyager 1 a 2?', en: 'What is the historical significance of Voyager 1 and 2?' },
        options: [
          { sk: 'Sú to prvé ľudské výtvory, ktoré opustili heliosféru a vstúpili do medzihviezdneho priestoru', en: 'They are the first human-made objects to enter interstellar space' },
          { sk: 'Objavili čiernu dieru v Mliečnej ceste', en: 'They discovered a black hole in the Milky Way' },
          { sk: 'Pristáli na Venuši', en: 'They landed on Venus' },
          { sk: 'Sú to prvé pilotované rakety', en: 'They are the first crewed rockets' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Voyagery priniesli detailne dáta o obroch a prekročili hranicu slnečného vetra.', en: 'Voyagers returned detailed giant planet data and crossed the heliosphere boundary.' }
      },
      {
        question: { sk: 'Prečo sú mesiace ako Europa (Jupiter) a Enceladus (Saturn) stredobodom záujmu astrobiológie?', en: 'Why are moons like Europa and Enceladus centers of astrobiology interest?' },
        options: [
          { sk: 'Pretože pod ľadovou škrupinou ukrývajú obrovské podpovrchové oceány kvapalnej vody', en: 'Because they harbor vast subsurface liquid water oceans beneath ice shells' },
          { sk: 'Pretože sú pokryté zlatom', en: 'Because they are covered in gold' },
          { sk: 'Pretože obiehajú opačným smerom', en: 'Because they orbit backwards' },
          { sk: 'Pretože majú hustú dýchateľnú atmosféru', en: 'Because they have breathable atmospheres' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Kvapalná voda, energia z slapového ohrevu a organické látky robia z oceánov ideálne miesta pre život.', en: 'Liquid water, tidal heat, and organics make these oceans prime astrobiology targets.' }
      },
      {
        question: { sk: 'Aké vozidlá momentálne aktívne skúmajú geológiu povrchu Marsu?', en: 'What vehicles currently actively explore Mars surface geology?' },
        options: [
          { sk: 'Robotické roviery (napr. Curiosity a Perseverance)', en: 'Robotic rovers (e.g., Curiosity and Perseverance)' },
          { sk: 'Vrtuľníky s ľudskou posádkou', en: 'Helicopters with human crew' },
          { sk: 'Vlakové súpravy', en: 'Train sets' },
          { sk: 'Ponorky', en: 'Submarines' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Roveri Perseverance a Curiosity prevádzkujú na Marse mobilné vedecké laboratóriá.', en: 'Perseverance and Curiosity operate mobile science laboratories on Mars.' }
      }
    ]
  }),
  buildRichLesson({
    id: 95,
    courseId: 10,
    titleSk: '95. Exoplanéty a metódy ich objavovania',
    titleEn: '95. Exoplanets and Methods of Discovery',
    introSk: 'Hľadanie cudzích svetov mimo našu slnečnú sústavu.',
    introEn: 'Searching for alien worlds outside our solar system.',
    objectivesSk: [
      'Pochopiť, prečo je ťažké priamo vyfotografovať exoplanétu.',
      'Zvládnuť princíp tranzitnej fotometrie (pokles jasu hviezdy).',
      'Pochopiť metódu radiálnych rýchlostí (Dopplerov posun spektra hviezdy).'
    ],
    contentSk: `Exoplanéty (planéty obiehajúce iné hviezdy) sú od nás vzdialené svetelné roky, čo znamená, že ich priame zobrazenie je extrémne náročné kvôli obrovskému jasu materskej hviezdy. Astronómovia preto využívajú nepriame metódy. **Tranzitná metóda** (využitá vesmírnym teleskopom Kepler a TESS) sleduje nepatrný pokles jasu hviezdy, keď planéta prejde pred jej diskom. **Metóda radiálnych rýchlostí** meria periodický Dopplerov posun spektrálnych čiar hviezdy spôsobený gravitačným ťahom obiehajúcej planéty. Dnes poznáme viac než 5 000 potvrdených exoplanét.`,
    contentEn: 'Exoplanets are detected primarily through indirect methods. The transit method measures starlight dimming as a planet crosses stellar disks (Kepler, TESS). The radial velocity method measures stellar spectral Doppler shifts caused by gravitational tugs.',
    terms: [
      { term: { sk: 'Tranzitná metóda', en: 'Transit Method' }, definition: { sk: 'Detekcia planéty podľa poklesu jasu materskej hviezdy.', en: 'Detecting planets by starlight dimming during transit.' } },
      { term: { sk: 'Radiálna rýchlosť', en: 'Radial Velocity' }, definition: { sk: 'Meranie pohybu hviezdy k/od Zeme spektroskopom.', en: 'Measuring stellar motion toward/away using spectroscopy.' } }
    ],
    facts: [
      'Niektoré exoplanéty (tzv. „horúce Jupitery“) obehnú svoju hviezdu za menej než 24 hodín.',
      'Obytná zóna (Goldilocks zone) je oblasť okolo hviezdy, kde môže na povrchu planéty existovať kvapalná voda.'
    ],
    practicalTaskSk: 'Preskúmajte katalóg exoplanét v Encyklopédii a zistite ich vzdialenosti a hmotnosti.',
    practicalTaskEn: 'Explore the exoplanet catalog in the Encyclopedia and inspect distances and masses.',
    practicalTaskTarget: { page: 'encyklopedia', encyclopediaCategory: 'exoplanety', label: { sk: 'Encyklopédia – Exoplanéty', en: 'Encyclopedia – Exoplanets' } },
    summarySk: 'Objavy exoplanét ukazujú, že planéty sú bežnou súčasťou vesmíru.',
    summaryEn: 'Exoplanet discoveries prove that planets are a common feature of the universe.',
    quiz: [
      {
        question: { sk: 'Ako funguje tranzitná metóda objavovania exoplanét?', en: 'How does the transit method of exoplanet discovery work?' },
        options: [
          { sk: 'Merením pravidelného poklesu jasu hviezdy, keď planéta prechádza popred jej disk', en: 'By measuring periodic starlight dimming as a planet crosses in front of the star' },
          { sk: 'Zachytením rádiových signálov obyvateľov', en: 'By intercepting inhabitant radio signals' },
          { sk: 'Fotografovaním v tme', en: 'By photographing in the dark' },
          { sk: 'Merením teploty pôdy na Zemi', en: 'By measuring Earth soil temperature' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Prechod planéty spôsobí malé zatienenie svetla hviezdy (často o zlomok percenta).', en: 'Planet transit causes a minute drop in stellar brightness.' }
      },
      {
        question: { sk: 'Čo sleduje metóda radiálnych rýchlostí?', en: 'What does the radial velocity method monitor?' },
        options: [
          { sk: 'Dopplerov posun spektrálnych čiar hviezdy spôsobený jej gravitačným tancom s planétou', en: 'Doppler shift of stellar spectral lines caused by gravitational orbital dance' },
          { sk: 'Rýchlosť otáčania galaxie', en: 'Galaxy rotation speed' },
          { sk: 'Rýchlosť vetra na Zemi', en: 'Wind speed on Earth' },
          { sk: 'Expandovanie vesmíru', en: 'Cosmic expansion' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Gravitácia planéty mierne rozkýva hviezdu k nám a od nás.', en: 'Planet gravity slightly wobbles the star toward and away from us.' }
      },
      {
        question: { sk: 'Čo je to obytná zóna (Goldilocks zone) okolo hviezdy?', en: 'What is the habitable zone (Goldilocks zone) around a star?' },
        options: [
          { sk: 'Oblasť, kde je teplota ideálna pre výskyt kvapalnej vody na povrchu planéty', en: 'Region where temperature allows liquid water on planetary surfaces' },
          { sk: 'Miesto, kde nie sú žiadne asteroidy', en: 'Location with zero asteroids' },
          { sk: 'Najbližšie miesto k stredu galaxie', en: 'Closest point to galaxy center' },
          { sk: 'Oblasť s nulovou gravitáciou', en: 'Zero-gravity region' }
        ],
        correctIndex: 0,
        explanation: { sk: 'V obytnej zónie nie je ani prilis horúco, ani príliš chladno pre život pozemského typu.', en: 'In the habitable zone, conditions are neither too hot nor too cold for life.' }
      }
    ]
  }),
  buildRichLesson({
    id: 96,
    courseId: 10,
    titleSk: '96. Kozmický odpad a Kesslerov syndróm',
    titleEn: '96. Space Debris and Kessler Syndrome',
    introSk: 'Hrozba pre budúcnosť kozmického výskumu na nízkej obežnej dráhe.',
    introEn: 'Threats to the future of space exploration in low Earth orbit.',
    objectivesSk: [
      'Pochopiť pôvod kozmického odpadu (vyhorené stupne, nefunkčné družice, úlomky).',
      'Analyzovať riziko Kesslerovho syndrómu (reťazová reakcia zrážok).',
      'Poznať opatrenia na udržateľnosť obežných dráh.'
    ],
    contentSk: `Od vypustenia Sputnika 1 ľudstvo umiestnilo na obežnú dráhu Zeme tisíce družíc. Mnoho z nich a ich vyhorení raketových stupňov tam zostalo ako nefunkčný kozmický odpad. Pri orbitálnych rýchlostiach (28 000 km/h) má aj malá skrutka alebo kúsok farby kinetickú energiu porovnateľnú s guľkou z pušky. Donald Kessler v roku 1978 predpovedal tzv. Kesslerov syndróm – scenár, v ktorom hustota odpadu na obežnej dráhe dosiahne kritický bod, kedy každá zrážka vytvorí tisíce nových úlomkov, čo spustí nekontrolovateľnú reťazovú reakciu a zničí všetky satelity. Súčasný priemysel preto vyvíja systémy aktívneho odstraňovania odpadu a povinné deorbitálne brzdy.`,
    contentEn: 'Since Sputnik 1, thousands of satellites and rocket stages became space debris. At 28,000 km/h, even tiny fragments carry bullet-like kinetic energy. Kessler syndrome describes a cascading collision scenario threatening orbital infrastructure.',
    terms: [
      { term: { sk: 'Kozmický odpad', en: 'Space Debris' }, definition: { sk: 'Nefunkčné ľudské telesa a úlomky na obežnej dráhe Zeme.', en: 'Non-functional human-made objects and fragments in Earth orbit.' } },
      { term: { sk: 'Kesslerov syndróm', en: 'Kessler Syndrome' }, definition: { sk: 'Lavínovitá reťazová reakcia zrážok na obežnej dráhe.', en: 'Cascading chain reaction of orbital collisions.' } }
    ],
    facts: [
      'Na obežnej dráhe obiehajú desiatky tisíc kusov odpadu väčších než 10 cm a milióny menších úlomkov.',
      'Medzinárodná vesmírna stanica ISS občas musí vykonať úhybný manéver, aby sa vyhla zrážke s odpadom.'
    ],
    practicalTaskSk: 'Zamyslite sa nad udržateľnosťou kozmického priestoru a významom čistých obežných dráh.',
    practicalTaskEn: 'Reflect on space sustainability and the importance of clean orbital pathways.',
    practicalTaskTarget: { page: 'encyklopedia', encyclopediaCategory: 'kozmonautika', label: { sk: 'Encyklopédia – Kozmonautika', en: 'Encyclopedia – Spaceflight' } },
    summarySk: 'Ochrana obežných dráh je nevyhnutná podmienka pre ďalšie využívanie vesmíru ľudstvom.',
    summaryEn: 'Protecting orbital paths is essential for humanity continued use of space.',
    quiz: [
      {
        question: { sk: 'Čo je to Kesslerov syndróm?', en: 'What is the Kessler syndrome?' },
        options: [
          { sk: 'Teoretický scenár, kde hustota kozmického odpadu spôsobí reťazovú reakciu zrážok znemožňujúcu let do vesmíru', en: 'Theoretical scenario where debris density triggers cascading collisions blocking spaceflight' },
          { sk: 'Porucha navigácie na ISS', en: 'ISS navigation failure' },
          { sk: 'Strata spojenia so Slnkom', en: 'Loss of communication with the Sun' },
          { sk: 'Gravitácia čiernej diery', en: 'Black hole gravity' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Zrážky vytvárajú tisíce nových úlomkov, ktoré ohrozujú ďalšie satelity.', en: 'Collisions create thousands of new fragments threatening other satellites.' }
      },
      {
        question: { sk: 'Prečo sú aj malé úlomky kozmického odpadu (napr. veľkosti matice) extrémne nebezpečné?', en: 'Why are even small debris fragments extremely dangerous?' },
        options: [
          { sk: 'Pohybujú sa obrovskou orbitálnou rýchlosťou (~28 000 km/h) a majú obrovskú kinetickú energiu', en: 'They move at immense orbital speeds (~28,000 km/h) carrying huge kinetic energy' },
          { sk: 'Sú rádioaktívne', en: 'They are radioactive' },
          { sk: 'Sú neviditeľné pre radary', en: 'They are invisible to radar' },
          { sk: 'Vytvárajú magnetické búrky', en: 'They generate magnetic storms' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Kinetická energia $E = 1/2 m v^2$ pri orbitálnej rýchlosti spôsobuje explozívnu deštrukciu.', en: 'Kinetic energy at orbital velocity causes explosive destruction upon impact.' }
      },
      {
        question: { sk: 'Aké opatrenie sa dnes uplatňuje na zníženie tvorby kozmického odpadu?', en: 'What measure is applied today to reduce space debris generation?' },
        options: [
          { sk: 'Povinné riadené znižovanie (deorbitácia) družíc po skončení životnosti', en: 'Mandatory controlled deorbiting of satellites after mission completion' },
          { sk: 'Zákaz vypúšťania satelitov', en: 'Banning satellite launches' },
          { sk: 'Strieľanie na odpad laserom zo Zeme', en: 'Shooting debris with Earth lasers' },
          { sk: 'Žiadne opatrenia neexistujú', en: 'No measures exist' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Moderné družice majú palivo na bezpečný návrat do atmosféry, kde zhoria.', en: 'Modern satellites carry fuel for safe atmospheric burnup re-entry.' }
      }
    ]
  }),
  buildRichLesson({
    id: 97,
    courseId: 10,
    titleSk: '97. Budúcnosť kozmického výskumu: Artemis a baza na Mesiaci',
    titleEn: '97. Future of Space Exploration: Artemis and Moon Base',
    introSk: 'Návrat človeka na Mesiac a budovanie trvalej mesačnej základne.',
    introEn: 'Human return to the Moon and building a permanent lunar base.',
    objectivesSk: [
      'Soznámiť sa s programom NASA Artemis a medzinárodnými partnermi.',
      'Pochopiť význam južného pólu Mesiaca a vodného ľadu.',
      'Plány na využitie Mesiaca ako odrazového mostíka na Mars.'
    ],
    contentSk: `Program Artemis predstavuje novú éru pilotovaného prieskumu vesmíru, ktorej cieľom je nielen pristáť s prvou ženou a ďalším mužom na Mesiaci, ale predovšetkým vybudovať trvalo udržateľnú infraštruktúru a základňu v oblasti južného pólu. Južný pól Mesiaca ukryva v hlbokých, trvalo zatienených kráteroch obrovské zásoby vodného ľadu. Tento ľad možno roztápať, čistiť na pitie a elektrolýzou štiepiť na vodík a kyslík, ktoré slúžia ako raketové palivo a dýchacia zmes. Mesačná základňa posúva ľudstvo bližšie k pilotovanému letu na Mars.`,
    contentEn: 'Artemis program aims for sustainable lunar exploration at the Moon South Pole, targeting trapped water ice in permanently shadowed craters. Water can be split into rocket propellant and life support oxygen, serving as a stepping stone to Mars.',
    terms: [
      { term: { sk: 'Trvalo zatienený kráter', en: 'Permanently Shadowed Crater' }, definition: { sk: 'Kráter na póle Mesiaca, kam nikdy nesvieti Slnko a kde sa drží ľad.', en: 'Lunar polar crater never seeing sunlight, preserving ice.' } },
      { term: { sk: 'In-situ Resource Utilization (ISRU)', en: 'ISRU' }, definition: { sk: 'Využívanie miestnych zdrojov na inej planéte/mesiaci.', en: 'Using local resources on another celestial body.' } }
    ],
    facts: [
      'Raketa SLS (Space Launch System) v rámci programu Artemis je navrhnutá na vynášanie ťažkých nákladov priamo k Mesiacu.',
      'Voda na Mesiaci je kľúčová pre ekonomickú udržateľnosť dlhodobých misií.'
    ],
    practicalTaskSk: 'Preskúmajte topografiu a krátery Mesiaca v sekcii Obloha dnes / Mesiac.',
    practicalTaskEn: 'Explore lunar topography and craters in the Sky Today / Moon section.',
    practicalTaskTarget: { page: 'obloha-dnes', skySection: 'planety-mesiac', label: { sk: 'Mesiac a planéty', en: 'Moon and Planets' } },
    summarySk: 'Mesiac je prvou bránou ľudstva do hlbokého vesmíru.',
    summaryEn: 'The Moon is humanity first gateway into deep space.',
    quiz: [
      {
        question: { sk: 'Aký je kľúčový cieľ programu Artemis na Mesiaci?', en: 'What is the key goal of the Artemis program on the Moon?' },
        options: [
          { sk: 'Vybudovať trvalú udržateľnú základňu a ťažiť vodný ľad na južnom póle', en: 'Build a sustainable permanent base and mine water ice at the South Pole' },
          { sk: 'Postaviť golfové ihrisko', en: 'Build a golf course' },
          { sk: 'Ťažiť diamantové bane', en: 'Mine diamond deposits' },
          { sk: 'Vytvoriť vojenskú základňu', en: 'Establish a military base' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Artemis sa zameriava na dlhodobú prítomnosť a využitie miestnych zdrojov (ISRU).', en: 'Artemis focuses on long-term presence and In-Situ Resource Utilization.' }
      },
      {
        question: { sk: 'Prečo sú trvalo zatienené krátery na južnom póle Mesiaca dôležité?', en: 'Why are permanently shadowed craters at the lunar South Pole important?' },
        options: [
          { sk: 'Ukrývajú ložiská zmrznutej vody (vodného ľadu)', en: 'They contain deposits of frozen water ice' },
          { sk: 'Sú tam najteplejšie teploty', en: 'They have the warmest temperatures' },
          { sk: 'Rastú tam rastliny', en: 'Plants grow there' },
          { sk: 'Sú ideálne na pristátie lietadiel', en: 'Ideal for airplane landings' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Vodný ľad v tieni poskytuje zásoby vody a paliva pre astronautov.', en: 'Water ice in shadow provides water and fuel supplies for astronauts.' }
      },
      {
        question: { sk: 'Akú úlohu zohráva Mesiac v budúcich letoch na Mars?', en: 'What role does the Moon play in future Mars flights?' },
        options: [
          { sk: 'Slúži ako testovacie stredisko a odrazový mostík s nižšou gravitáciou pre palivo', en: 'Serves as a test center and lower-gravity stepping stone for propellant' },
          { sk: 'Bude slúžiť ako väzenie', en: 'Will serve as a prison' },
          { sk: 'Nemá žiadnu úlohu', en: 'Has no role' },
          { sk: 'Bude presunutý na obežnú dráhu Marsu', en: 'Will be moved to Mars orbit' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Mesačná základňa a výroba paliva na Mesiaci zlacnia lety ďalej do slnečnej sústavy.', en: 'A lunar base and fuel production make deep-space flights cheaper.' }
      }
    ]
  }),
  buildRichLesson({
    id: 98,
    courseId: 10,
    titleSk: '98. Cesta na Mars: Výzvy a pilotované misie',
    titleEn: '98. Journey to Mars: Challenges and Crewed Missions',
    introSk: 'Najbližšia veľká méta ľudstva v prieskume slnečnej sústavy.',
    introEn: 'Humanity next great milestone in solar system exploration.',
    objectivesSk: [
      'Pochopiť výzvy pilotovaného letu na Mars (čas trvania, radiácia, izolácia).',
      'Poznať orbitálne okno a synodickú periódu Marsu (~26 mesiacov).',
      'Plány na sebestačné osídlenie a habitaty.'
    ],
    contentSk: `Let človeka na Mars predstavuje obrovskú technologickú a biologickú výzvu. Mars je v priemere vzdialený desiatky miliónov kilometrov a cesta tam a späť trvá pri súčasných raketách približne 2 až 3 roky. Kľúčové prekážky zahŕňajú kozmickú radiáciu (slnečné erupcie a galaktické kozmické lúče mimo ochranného magnetického poľa Zeme), psychologickú záťaž z dlhej izolácie, nulovú gravitáciu (stratu kostnej a svalovej hmoty) a nutnosť zabezpečiť sebestačný život v nehostinnom marťanskom prostredí s riedkou oxid-uhličitanovou atmosférou. Startovacie okno sa otvára raz za 26 mesiacov, kedy sú Zem a Mars v optimálnej vzájomnej pozícii.`,
    contentEn: 'Crewed Mars missions require 2–3 years round trip. Key challenges include cosmic radiation, psychological isolation, microgravity bone/muscle loss, and life support systems. Launch windows open every 26 months during synodic alignment.',
    terms: [
      { term: { sk: 'Synodická perióda', en: 'Synodic Period' }, definition: { sk: 'Čas medzi dvoma rovnakými vzájomnými pozíciami planét (~26 mesiacov pre Mars).', en: 'Time between repeated planetary alignments (~26 months for Mars).' } },
      { term: { sk: 'Galaktické kozmické lúče', en: 'Galactic Cosmic Rays' }, definition: { sk: 'Vysokoenergetické protóny pochádzajúce z hĺbok galaxie.', en: 'High-energy protons originating from deep galaxy.' } }
    ],
    facts: [
      'Marťanská atmosféra je veľmi tenká (cca 1 % pozemskej), čo znemožňuje efektívne brzdenie ťažkých lodí iba padákmi.',
      'Oneskorenie rádiovej komunikácie medzi Zemou a Marsom je 4 až 24 minút podľa vzájomnej vzdialenosti.'
    ],
    practicalTaskSk: 'Preskúmajte polohu a obežnú dráhu Marsu v interaktívnej mape Observatória Orion.',
    practicalTaskEn: 'Explore Mars position and orbit in the Orion Observatory interactive Sky Map.',
    practicalTaskTarget: { page: 'sky-map', skySection: 'planety-mesiac', label: { sk: 'Mapa oblohy – Planéty', en: 'Sky Map – Planets' } },
    summarySk: 'Mars je ďalším logickým krokom v expanzii ľudstva do kozmu.',
    summaryEn: 'Mars is the next logical step in human cosmic expansion.',
    quiz: [
      {
        question: { sk: 'Ako často sa otvára optimálne štartovacie okno na let z Mesiaca/Zeme na Mars?', en: 'How often does the optimal launch window for Mars open?' },
        options: [
          { sk: 'Približne raz za 26 mesiacov (synodická perióda)', en: 'Approximately once every 26 months (synodic period)' },
          { sk: 'Každý týždeň', en: 'Every week' },
          { sk: 'Raz za 10 rokov', en: 'Once every 10 years' },
          { sk: 'Iba v prestupnom roku', en: 'Only in leap years' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Zem a Mars sa dostávajú do ideálnej vzájomnej pozície raz za 2,1 roka.', en: 'Earth and Mars reach ideal relative alignment once every 2.1 years.' }
      },
      {
        question: { sk: 'Aká je najväčšia biologická hrozba pre astronautov počas cesty na Mars?', en: 'What is the greatest biological threat to astronauts during a Mars journey?' },
        options: [
          { sk: 'Kozmická radiácia a dlhodobá mikrogravitácia', en: 'Cosmic radiation and long-term microgravity' },
          { sk: 'Stretnutie s marťanskými zvieratami', en: 'Encountering Martian animals' },
          { sk: 'Nedostatok kyslíka v kozmickej lodi', en: 'Lack of oxygen in spacecraft' },
          { sk: 'Nuda', en: 'Boredom' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Mimo magnetosféry Zeme sú astronauti vystavení silnému žiareniu a strate svalov/kostí.', en: 'Outside Earth magnetosphere, astronauts face intense radiation and atrophy.' }
      },
      {
        question: { sk: 'Prečo je pristátie ťažkých marťanských lodí technicky náročné?', en: 'Why is landing heavy spacecraft on Mars technically challenging?' },
        options: [
          { sk: 'Pretože marťanská atmosféra je príliš tenká na to, aby ich spomalili iba padáky', en: 'Because the Martian atmosphere is too thin to slow them down with parachutes alone' },
          { sk: 'Pretože Mars má silnejšiu gravitáciu než Zem', en: 'Because Mars has stronger gravity than Earth' },
          { sk: 'Pre silné magnetické búrky', en: 'Due to severe magnetic storms' },
          { sk: 'Kvôli oceánom na povrchu', en: 'Due to surface oceans' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Tenký vzduch vyžaduje dodatočné raketové brzdenie (skycrane alebo retro-rakety).', en: 'Thin air requires supplemental rocket braking like skycranes or retro-rockets.' }
      }
    ]
  }),
  buildRichLesson({
    id: 99,
    courseId: 10,
    titleSk: '99. Hľadanie mimozemského života a SETI',
    titleEn: '99. Search for Extraterrestrial Life and SETI',
    introSk: 'Sme vo vesmíre sami? Vedecké pátranie po inteligencii a biosignatúrach.',
    introEn: 'Are we alone? Scientific search for intelligence and biosignatures.',
    objectivesSk: [
      'Pochopiť Drakeovu rovnicu a jej premenné.',
      'Soznámiť sa s metódami hľadania biosignatúr v atmosférach exoplanét.',
      'Program SETI a analýza rádiových signálov z vesmíru.'
    ],
    contentSk: `Jedna z najstarších otázok ľudstva znie: Sme vo vesmíre sami? Veda dnes k tejto otázke pristupuje systematicky. **Astrobiológia** hľadá biosignatúry (napr. prítomnosť kyslíka, metánu a vodnej pary v nerovnovážnom stave) v atmosférach exoplanét pomocou spektroskopie na JWST a budúcich teleskopoch. **SETI** (Search for Extraterrestrial Intelligence) počúva oblohu v rádiovej oblasti a hľadá umelé, zámerne usporiadané signály (užšie frekvenčné pásma, pulzy). **Drakeova rovnica** sa snaží odhadnúť počet aktívnych, komunikujúcich civilizácií v Mliečnej ceste násobením faktorov od rýchlosti tvorby hviezd po priemernú životnosť technologických spoločností.`,
    contentEn: 'Astrobiology seeks biosignatures (oxygen, methane disequilibria) in exoplanet atmospheres. SETI scans radio frequencies for artificial technosignatures. Drake equation estimates the number of active technological civilizations in our galaxy.',
    terms: [
      { term: { sk: 'Biosignatúra', en: 'Biosignature' }, definition: { sk: 'Chemický dôkaz prítomnosti života (napr. O2 + CH4).', en: 'Chemical evidence of life presence.' } },
      { term: { sk: 'Drakeova rovnica', en: 'Drake Equation' }, definition: { sk: 'Odhad počtu komunikujúcich civilizácií v galaxii.', en: 'Estimation of communicating civilizations in the galaxy.' } }
    ],
    facts: [
      'Slávny „Wow! signál“ zachytený v roku 1977 bol silný rádiový impulz, ktorého pôvod sa dodnes nepodarilo definitívne potvrdiť.',
      'V slnečnej sústave hľadáme život najmä na Marse a v oceánoch Enceladu a Eury.'
    ],
    practicalTaskSk: 'Preštudujte si Encyklopédiu a zistite, aké teleskopy a sondy pátrajú po pôvode života.',
    practicalTaskEn: 'Study the Encyclopedia to see which telescopes and probes search for life origins.',
    practicalTaskTarget: { page: 'encyklopedia', encyclopediaCategory: 'kozmologia', label: { sk: 'Encyklopédia – Kozmológia', en: 'Encyclopedia – Cosmology' } },
    summarySk: 'Objav života mimo Zem by navždy zmenil pohľad ľudstva na naše miesto vo vesmíre.',
    summaryEn: 'Discovering extraterrestrial life would permanently transform humanity view of our cosmic place.',
    quiz: [
      {
        question: { sk: 'Čo je hlavným cieľom projektu SETI?', en: 'What is the main goal of SETI project?' },
        options: [
          { sk: 'Hľadanie umelých technologických rádiových signálov od mimozemských civilizácií', en: 'Searching for artificial technological radio signals from alien civilizations' },
          { sk: 'Ťažba nerastov na asteroide', en: 'Asteroid mineral mining' },
          { sk: 'Meranie rýchlosti svetla', en: 'Measuring speed of light' },
          { sk: 'Predpoveď počasia na Zemi', en: 'Earth weather prediction' }
        ],
        correctIndex: 0,
        explanation: { sk: 'SETI analyzuje rádiové frekvencie pomocou obrovských rádioteleskopov.', en: 'SETI analyzes radio frequencies using giant radio telescopes.' }
      },
      {
        question: { sk: 'Čo vyjadruje Drakeova rovnica?', en: 'What does the Drake equation express?' },
        options: [
          { sk: 'Pravdepodobný počet komunikujúcich technologických civilizácií v Mliečnej ceste', en: 'Probable number of communicating technological civilizations in the Milky Way' },
          { sk: 'Hmotnosť čiernej diery', en: 'Black hole mass' },
          { sk: 'Rýchlosť rozpínania vesmíru', en: 'Cosmic expansion rate' },
          { sk: 'Teplotu slnečnej koróny', en: 'Solar corona temperature' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Drakeova rovnica kombinuje astronomické a sociologické faktory odhadu.', en: 'The Drake equation combines astronomical and sociological estimation factors.' }
      },
      {
        question: { sk: 'Čo je to biosignatúra v atmosfére exoplanéty?', en: 'What is a biosignature in an exoplanet atmosphere?' },
        options: [
          { sk: 'Chemická stopa (napr. súčasný výskyt kyslíka a metánu), ktorá svedčí o prítomnosti života', en: 'Chemical trace (e.g., coexistence of oxygen and methane) indicating biological presence' },
          { sk: 'Fotografia mesta z vesmíru', en: 'Space photograph of a city' },
          { sk: 'Rádiový prejav televízie', en: 'TV broadcast radio emission' },
          { sk: 'Prítomnosť oxidu uhličitého', en: 'Presence of carbon dioxide' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Kombinácia reaktívnych plynov, ktoré by sa bez biologickej produkcie rýchlo zlúčili, je silným znakom.', en: 'Reactive gases that would quickly combine without biological upkeep are strong markers.' }
      }
    ]
  }),
  buildRichLesson({
    id: 100,
    courseId: 10,
    titleSk: '100. Kozmická budúcnosť ľudstva a filozofia astronómie',
    titleEn: '100. Cosmic Future of Humanity and Philosophy of Astronomy',
    introSk: 'Záverečná lekcia Orion Academy: Naše miesto v nekonečnom vesmíre.',
    introEn: 'Final Orion Academy lesson: Our place in the infinite universe.',
    objectivesSk: [
      'Zhrnúť poznatky z celej Orion Academy od Zemer až po okraj pozorovateľného vesmíru.',
      'Reflexia nad jedinečnosťou Zeme a krehkosťou našej biosféry.',
      'Filozofický rozmer astronómie a úloha Observatória Orion v spoločnosti.'
    ],
    contentSk: `Prešli sme dlhú cestu od základných pojmov astronómie, cez súradnice, optiku, hviezdy, galaxie a kozmológiu až po najnovšie technológie a výskum vesmíru. Astronómia nie je len súhrnom rovníc a faktov; je to veda, ktorá mení našu perspektívu. Ako slávne povedal Carl Sagan pri pohľade na fotografiu Zeme ako „bledo modrej bodky“ z obrovskej diaľky: „Táto bodka je náš domov, sme to my... Naša planéta je osamelá zrnka v obrovskej obklopujúcej kozmickej tme.“ Úlohou amatérskych i profesionálnych pozorovateľov v Observatóriu Orion je chrániť toto poznanie, prehlbovať úctu k vesmíru a zdieľať radosť z objavovania s ďalšími generáciami. Gratulujeme k úspešnému absolvovaniu 100 lekcií Orion Academy!`,
    contentEn: 'We completed the journey from basic astronomy to cosmology and space technology. Astronomy transforms perspective, reminding us of Earth fragility as a pale blue dot in a vast cosmic ocean. Congratulations on completing 100 lessons of Orion Academy!',
    terms: [
      { term: { sk: 'Bledo modrá bodka', en: 'Pale Blue Dot' }, definition: { sk: 'Pohľad na Zem z vesmíru, symbolizujúci krehkosť nášho domova.', en: 'View of Earth from space symbolizing our fragile home.' } },
      { term: { sk: 'Kozmická perspektíva', en: 'Cosmic Perspective' }, definition: { sk: 'Pohľad na svet obohatený o vedomosti o rozsahu a veku vesmíru.', en: 'Worldview enriched by knowledge of cosmic scale and age.' } }
    ],
    facts: [
      'Všetky ťažké prvky v našich telách (železo v krvi, vápnik v kostiach) vznikli vo vnútri dávnych hviezd, ktoré explodovali ako supernovy.',
      'Sme doslova vesmír, ktorý uvažuje o sám sebe.'
    ],
    practicalTaskSk: 'Oslávte absolvovanie 100 lekcií Orion Academy, spustite záverečnú skúšku akadémie a získajte certifikát!',
    practicalTaskEn: 'Celebrate completing 100 Orion Academy lessons by taking the Academy Final Exam and earning your certificate!',
    practicalTaskTarget: { page: 'orion-academy', label: { sk: 'Orion Academy – Hlavná stránka', en: 'Orion Academy – Main Page' } },
    summarySk: 'Vesmír je všade okolo nás a vďaka Orion Academy ste teraz pripravení ho s istotou objavovať.',
    summaryEn: 'The universe is all around us, and through Orion Academy you are now ready to explore it with confidence.',
    quiz: [
      {
        question: { sk: 'O čom hovorí koncept „bledo modrej bodky“ Carla Sagana?', en: 'What does Carl Sagan "Pale Blue Dot" concept convey?' },
        options: [
          { sk: 'O krehkosti a jedinečnosti našej Zeme ako jediného známeho domova uprostred vesmíru', en: 'About the fragility and uniqueness of Earth as our only known home in space' },
          { sk: 'O farbe oceánov na Marse', en: 'About Martian ocean colors' },
          { sk: 'O oblačnosti na Venuši', en: 'About Venus cloud cover' },
          { sk: 'O slnečnej erupcii', en: 'About solar flares' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Pohľad na Zem z diaľky zdôrazňuje nutnosť chrániť našu planétu.', en: 'Viewing Earth from afar emphasizes the imperative to protect our planet.' },
        lessonRefId: 100
      },
      {
        question: { sk: 'Kde vznikli ťažké prvky (napr. železo, uhlík, kyslík), z ktorých je zložené ľudské telo?', en: 'Where were heavy elements (iron, carbon, oxygen) making up the human body forged?' },
        options: [
          { sk: 'V jadre dávnych hviezd a pri výbuchoch supernov', en: 'In the cores of ancient stars and supernova explosions' },
          { sk: 'Na dne pozemských oceánov', en: 'At the bottom of Earth oceans' },
          { sk: 'Počas veľkého tresku v prvých sekundách', en: 'During the Big Bang first seconds' },
          { sk: 'V laboratóriách na Zemi', en: 'In laboratories on Earth' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Hviezdy sú kozmické továrne, ktoré vytvárajú a rozptyľujú prvky do vesmíru.', en: 'Stars are cosmic factories forging and scattering elements into space.' },
        lessonRefId: 100
      },
      {
        question: { sk: 'Aký je hlavný zmysel štúdia astronómie podľa filozofie Observatória Orion?', en: 'What is the main purpose of studying astronomy according to Orion Observatory philosophy?' },
        options: [
          { sk: 'Prehlbovať poznanie, rozvíjať kritické myslenie a spájať úctu k prírode s vedeckou pravdou', en: 'Deepen knowledge, develop critical thinking, and unite respect for nature with scientific truth' },
          { sk: 'Iba prekonávať školské testy', en: 'Only to pass school tests' },
          { sk: 'Hľadať poklady na Mesiaci', en: 'Searching for treasures on the Moon' },
          { sk: 'Predpovedať lotériové čísla', en: 'Predict lottery numbers' }
        ],
        correctIndex: 0,
        explanation: { sk: 'Astronómia rozširuje obzory a spája človeka s celým vesmírom.', en: 'Astronomy broadens horizons and connects humanity with the entire cosmos.' },
        lessonRefId: 100
      }
    ]
  })
];

export { course09Lessons, course10Lessons };
