import { AcademyLesson } from '../../types/academy';
import { buildRichLesson } from '../academyLessonFactory';

export const COURSE_05_06_LESSONS: AcademyLesson[] = [
  // =========================================================================
  // KURZ 5: Hviezdy a ich vývoj (Lekcie 41 - 50)
  // =========================================================================
  buildRichLesson({
    id: 41,
    courseId: 5,
    titleSk: 'Vznik hviezd v obrovských molekulárnych oblakoch',
    titleEn: 'Star Birth Inside Giant Molecular Clouds',
    introSk: 'Hviezdy sa nerodia osamote, ale v temných, mrazivých zhlukoch molekulárneho vodíka a prachu zvaných hviezdne pôrodnice.',
    introEn: 'Stars rarely form in isolation; they condense in clusters out of frigid, dusty giant molecular clouds called stellar nurseries.',
    objectivesSk: [
      'Popísať podmienky v obrovských molekulárnych oblakoch (teplota ~10 K, molekulárny vodík H₂).',
      'Vysvetliť kritérium Jeansovho kolapsu a príčiny rozpadu oblaku na desiatky zárodkov.',
      'Poznať spúšťače kolapsu (rázové vlny supernov, špirálové ramená galaxií).',
    ],
    objectivesEn: [
      'Characterize giant molecular clouds (~10 K molecular hydrogen H₂ and dust).',
      'Explain Jeans instability triggering fragmentation into stellar clusters.',
      'Identify external triggers like supernova shockwaves and spiral density waves.',
    ],
    contentSk: `Nové hviezdy vznikajú v najchladnejších a najhustejších častiach medzihviezdneho prostredia – obrovských molekulárnych oblakoch (GMC) s teplotou len 10 až 20 K. Nízka teplota je nevyhnutná: keby bol plyn horúci, vysoký tepelný tlak by bránil gravitácii v stlačení hmoty. Práve pri ~10 K dominuje molekulárny vodík (H₂), oxid uhoľnatý (CO) a mikroskopické prachové zrnká blokujúce viditeľné svetlo.

Keď husté jadro oblaku prekročí kritickú hmotnosť (Jeansovu hmotnosť) – často po stlačení rázovou vlnou blízkej supernovy alebo pri prechode špirálovým ramenom galaxie – vlastná gravitácia prekoná vnútorný tlak plynu a oblak začne kolabovať. Počas zrútenia sa veľký oblak rozpadne (fragmentuje) na stovky menších hustých jadier, z ktorých vyrastú celé otvorené hviezdokopy mladých hviezd, podobne ako v hmlovine Orión (M42).`,
    contentEn: `Stars condense inside frigid giant molecular clouds (10–20 K) rich in molecular hydrogen (H₂), carbon monoxide (CO), and shielding dust grains. Cold temperatures are critical so thermal gas pressure cannot resist gravity.

Once a dense core exceeds the Jeans mass—often compressed by a nearby supernova shockwave or galactic spiral density wave—gravity overwhelms internal pressure. As the cloud collapses, it fragments into hundreds of individual star-forming cores, birthing open clusters of sibling stars such as the Trapezium inside the Orion Nebula (M42).`,
    terms: [
      {
        termSk: 'Jeansova hmotnosť',
        termEn: 'Jeans Mass',
        defSk: 'Minimálna kritická hmotnosť medzihviezdneho oblaku danej teploty a hustoty, nad ktorou gravitácia premôže tepelný tlak a spustí kolaps.',
        defEn: 'Critical mass threshold at which gravity overcomes thermal gas pressure inside a cloud of given temperature and density.',
      },
      {
        termSk: 'Hmlovinový prach',
        termEn: 'Interstellar Dust',
        defSk: 'Mikrometrové kremičitanové a uhlíkové zrnká ochladzujúce oblak a tieniace mladé protohviezdy pred tvrdým UV žiarením.',
        defEn: 'Sub-micron silicate and carbon grains that radiate heat away and shield collapsing cores from destructive UV.',
      },
    ],
    factsSk: [
      'Jeden obrovský molekulárny oblak môže mať priemer vyše 100 svetelných rokov a hmotnosť viac ako 100 000 až milión Sĺnk.',
      'Pretože prach blokuje viditeľné svetlo, najmladšie zárodky hviezd vidíme najlepšie v infračervenom svetle teleskopom Jamesa Webba (JWST).',
    ],
    factsEn: [
      'A single giant molecular cloud can span >100 light-years and exceed 100,000–1,000,000 solar masses.',
      'Because dust blocks optical photons, infrared observatories like JWST penetrate directly into hidden stellar nurseries.',
    ],
    taskSk: 'V Encyklopédii – Hmloviny vyhľadajte Veľkú hmlovinu v Orióne (M42) a preskúmajte mladú štvorhviezdu Trapéz v jej strede.',
    taskEn: 'Explore the Orion Nebula (M42) and its young Trapezium cluster in the Nebulae section of the Encyclopedia.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'hmloviny',
      label: { sk: 'Otvoriť sekciu Hmloviny', en: 'Open Nebulae Encyclopedia' },
    },
    summarySk: 'Chladné molekulárne oblaky po prekročení Jeansovej hranice fragmentujú a rodia celé generácie nových hviezd.',
    summaryEn: 'Cold molecular clouds crossing the Jeans threshold fragment into clusters of newborn stars.',
    nextSk: 'V lekcii 42 budeme sledovať, ako sa z kolabujúceho jadra vytvorí rotujúca protohviezda a zapáli fúziu.',
    nextEn: 'Next, Lesson 42 follows a collapsing core heating up into a spinning protostar until nuclear fusion ignites.',
    quiz: [
      {
        qSk: 'Prečo musia byť oblasti vzniku nových hviezd extrémne chladné (okolo 10 K)?',
        qEn: 'Why must star-forming molecular clouds stay extremely cold (~10 K)?',
        correctSk: 'Pri nízkej teplote je tepelný tlak plynu malý, čo umožňuje gravitácii zrútiť oblak do vnútra',
        correctEn: 'Low thermal pressure allows self-gravity to overcome internal gas pressure and trigger collapse',
        wrongSk: [
          'Pri 10 K sa vodík okamžite mení na pevné železo',
          'Chlad urýchľuje rýchlosť svetla vnútri prachu',
          'Gravitácia nefunguje pri teplotách nad 100 K',
        ],
        wrongEn: [
          'At 10 K hydrogen freezes directly into solid iron',
          'Cold increases vacuum light speed',
          'Gravity ceases operating above 100 K',
        ],
        expSk: 'Vysoká teplota vytvára silný vnútorný tlak, ktorý rozpína plyn; na kolaps Jeansovým mechanizmom treba chladný, hustý plyn.',
        expEn: 'Warm gas exerts strong pressure pushing outward; cold, dense pockets fall past the Jeans limit easily.',
      },
      {
        qSk: 'Ktoré spektrálne pásmo umožňuje teleskopom (ako JWST) vidieť hlboko dnu do zaprášených hviezdnych pôrodníc?',
        qEn: 'Which wavelength band allows telescopes like JWST to peer inside dusty stellar nurseries?',
        correctSk: 'Infračervené žiarenie (prechádza cez prachové zrnká s minimálnym rozptylom)',
        correctEn: 'Infrared radiation, which penetrates interstellar dust with far less scattering than visible light',
        wrongSk: ['Krátkovlnné UV žiarenie', 'Modré optické svetlo', 'Iba zvukové vlny'],
        wrongEn: ['Extreme ultraviolet', 'Blue visible light', 'Acoustic waves across vacuum'],
        expSk: 'Dlhé infračervené vlny obídu mikrónové zrniečka prachu, ktoré modré optické svetlo úplne zastavia.',
        expEn: 'Longer infrared waves pass around micron dust grains that block short optical blue photons.',
      },
      {
        qSk: 'Prečo sa väčšina hviezd rodí v hviezdokopách ako súrodenci, nie jednotlivo?',
        qEn: 'Why are most stars born inside clusters alongside siblings rather than alone?',
        correctSk: 'Veľký kolabujúci molekulárny oblak sa postupne fragmentuje na stovky lokálnych hustých jadier súčasne',
        correctEn: 'A massive collapsing cloud fragments hierarchically into hundreds of dense star-forming cores concurrently',
        wrongSk: [
          'Hviezdy k sebe priťahuje až po narodení Mesiac',
          'Jedna osamelá hviezda by nedokázala mať gravitáciu',
          'Všetky hviezdy vznikli výbuchom jednej planéty',
        ],
        wrongEn: [
          'The Moon herds lone stars together afterward',
          'Isolated stars lack gravity',
          'Stars form when planets explode',
        ],
        expSk: 'Ako hustota kolabujúceho oblaku stúpa, Jeansova hmotnosť klesá a veľké jadro sa štiepi na veľa menších zárodkov.',
        expEn: 'As density climbs during collapse, the Jeans mass shrinks, fragmenting giant clouds into clusters.',
      },
    ],
  }),

  buildRichLesson({
    id: 42,
    courseId: 5,
    titleSk: 'Protohviezdy a zapálenie termonukleárnej fúzie',
    titleEn: 'Protostars and Ignition of Nuclear Fusion',
    introSk: 'Padajúci plyn sa zohrieva gravitačnou kontrakciou, formuje protoplanetárny disk a bipolárne prúdy, až jadro prekročí 10 miliónov kelvinov.',
    introEn: 'Infalling gas heats by gravitational contraction, spins out a disk and bipolar jets, and ultimately crosses ~10 million K to ignite fusion.',
    objectivesSk: [
      'Pochopiť Kelvinov-Helmholtzov mechanizmus gravitačného ohrevu protohviezdy.',
      'Vysvetliť funkciu akrečného disku a bipolárnych výtryskov (Herbig-Harove objekty).',
      'Poznať dolnú hmotnostnú hranicu skutočnej hviezdy (~0,08 M☉) oproti hnedým trpaslíkom.',
    ],
    objectivesEn: [
      'Explain Kelvin–Helmholtz gravitational heating in protostars.',
      'Understand accretion disks and collimated bipolar jets (Herbig–Haro objects).',
      'Identify the ~0.08 solar-mass hydrogen-fusion threshold separating true stars from brown dwarfs.',
    ],
    contentSk: `Počiatočný kolaps hustého jadra vytvára v strede horúcu guľu plynu – protohviezdu. V tejto fáze v nej ešte neprebieha fúzia vodíka; protohviezda žiari uvoľňovaním gravitačnej potenciálnej energie pri sťahovaní (Kelvinov-Helmholtzov mechanizmus). V dôsledku rotácie sa okolo nej vytvára plochý akrečný/protoplanetárny disk a prebytočný moment hybnosti odvádzajú vysokorýchlostné magnetické výtrysky kolmo na disk (Herbig-Harove objekty).

Keď stláčané jadro dosiahne teplotu ~10–15 miliónov K, protóny získajú dostatočnú rýchlosť na prekonanie elektrického odpudzovania (s prispením kvantového tunelovania) a rozhorí sa stabilná fúzia vodíka na hélium – hviezda vstupuje na hlavnú postupnosť (ZAMS). Ak má zárodok menej než ~0,08 hmotnosti Slnka (~80 hmotností Jupitera), jadro zostane prichladné na trvalú fúziu vodíka a objekt skončí ako chladnúci hnedý trpaslík.`,
    contentEn: `Central collapse shapes a glowing protostar powered not yet by fusion, but by gravitational contraction (Kelvin–Helmholtz heating). Conservation of angular momentum flattens surrounding gas into an accretion/protoplanetary disk while magnetic fields launch twin bipolar jets (Herbig–Haro objects) shedding excess spin.

When core temperature climbs past ~10 million K, protons overcome electrostatic repulsion (assisted by quantum tunneling) to ignite steady hydrogen fusion—placing the star onto the Zero-Age Main Sequence. Below ~0.08 solar masses (~80 Jupiters), cores never sustain hydrogen fusion, becoming brown dwarfs instead.`,
    terms: [
      {
        termSk: 'Herbig-Harov (HH) objekt',
        termEn: 'Herbig–Haro Object',
        defSk: 'Svietiaci oblak vytvorený nárazom úzkych bipolárnych prúdov mladej protohviezdy do okolitého medzihviezdneho plynu.',
        defEn: 'Luminous shocked nebula carved where twin protostellar jets slam into surrounding interstellar gas.',
      },
      {
        termSk: 'Hnedý trpaslík',
        termEn: 'Brown Dwarf',
        defSk: '„Nepodarená hviezda“ s hmotnosťou ~13–80 hmotností Jupitera: dokáže krátko spaľovať deutérium, no nikdy nie bežný vodík.',
        defEn: 'Substellar body (~13–80 Jupiter masses) massive enough to briefly fuse deuterium, yet too light for sustained hydrogen fusion.',
      },
    ],
    factsSk: [
      'Protohviezda s hmotnosťou nášho Slnka potrebuje od začiatku kolapsu po zapálenie stabilnej vodíkovej fúzie okolo 30 až 50 miliónov rokov.',
      'Hmotné hviezdy (>15 M☉) skolabujú a zapália fúziu bleskovo – za menej ako 100 000 rokov.',
    ],
    factsEn: [
      'A Sun-mass protostar takes roughly 30–50 million years to settle onto steady hydrogen burning.',
      'Massive >15 M☉ stars contract and ignite fusion dramatically faster—in under 100,000 years.',
    ],
    taskSk: 'V Encyklopédii – Hviezdy vyhľadajte rozdiel medzi najmenšími červenými trpaslíkmi (~0,08 M☉) a hnedými trpaslíkmi.',
    taskEn: 'Look up the ~0.08 M☉ boundary dividing red dwarfs from brown dwarfs in the Stars section of the Encyclopedia.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'hviezdy',
      label: { sk: 'Otvoriť sekciu Hviezdy', en: 'Open Stars Encyclopedia' },
    },
    summarySk: 'Gravitačná kontrakcia zohreje jadro nad 10 miliónov K a zapáli stabilnú jadrovú fúziu; ľahšie zárodky zostávajú hnedými trpaslíkmi.',
    summaryEn: 'Gravitational contraction heats protostellar cores past 10 million K to ignite fusion; objects below ~0.08 M☉ end as brown dwarfs.',
    nextSk: 'V lekcii 43 zaradíme takto vzniknuté hviezdy na najdôležitejší graf celej astrofyziky – H-R diagram.',
    nextEn: 'In Lesson 43, we organize stars by luminosity and temperature onto astronomy’s central roadmap: the H–R diagram.',
    quiz: [
      {
        qSk: 'Čo je hlavným zdrojom energie svietiacej mladej protohviezdy ešte PRED zapálením jadrovej fúzie?',
        qEn: 'What powers a glowing protostar BEFORE core hydrogen fusion begins?',
        correctSk: 'Uvoľňovanie gravitačnej energie postupným stláčaním a zahrievaním plynu (Kelvinov-Helmholtzov mechanizmus)',
        correctEn: 'Gravitational contraction converting potential energy into internal thermal radiation',
        wrongSk: [
          'Štiepenie uránu v kamennom jadre',
          'Trenie prstencov planét okolo hviezdy',
          'Horenie metánu v atmosfére s kyslíkom',
        ],
        wrongEn: [
          'Uranium fission inside a solid core',
          'Friction among rocky planetary rings',
          'Methane combustion with oxygen',
        ],
        expSk: 'Sťahovaním plynových vrstiev sa mechanická gravitačná energia mení na teplo, až kým jadro nedosiahne teplotu fúzie.',
        expEn: 'Shrinking radii release gravitational potential energy, half radiating away and half heating the core.',
      },
      {
        qSk: 'Aká je približná minimálna hmotnosť potrebná na zapálenie stabilnej fúzie ľahkého vodíka v jadre hviezdy?',
        qEn: 'What minimum stellar mass is required to sustain core hydrogen fusion?',
        correctSk: 'Približne 0,08 hmotnosti Slnka (~80 hmotností Jupitera)',
        correctEn: 'Roughly 0.08 solar masses (~80 Jupiter masses)',
        wrongSk: [
          'Presne 1 hmotnosť Zeme',
          'Najmenej 10 hmotností Slnka',
          'Stačí 1 hmotnosť Jupitera',
        ],
        wrongEn: [
          'One Earth mass',
          'At least 10 solar masses',
          'One Jupiter mass',
        ],
        expSk: 'Pod ~0,08 M☉ elektronová degenerácia zastaví ďalšie stláčanie skôr, než jadro dosiahne fúznu teplotu vodíka.',
        expEn: 'Below ~0.08 M☉, degeneracy pressure halts collapse before hydrogen burning ignites, yielding a brown dwarf.',
      },
      {
        qSk: 'Akú úlohu plnia úzke bipolárne výtrysky (Herbig-Harove prúdy) pri formovaní mladej hviezdy?',
        qEn: 'What physical function do collimated bipolar jets serve around forming protostars?',
        correctSk: 'Odvádzajú nadbytočný moment hybnosti a umožňujú tak hmote z disku naďalej padať na protohviezdu',
        correctEn: 'They carry away excess angular momentum, allowing disk gas to continue accreting inward',
        wrongSk: [
          'Vytvárajú tmavú hmotu vo vesmíre',
          'Premieňajú protóny späť na vodný ľad',
          'Vytláčajú všetky planéty do susednej galaxie',
        ],
        wrongEn: [
          'They manufacture cosmic dark matter',
          'They freeze hydrogen directly into snow',
          'They eject every galaxy’s halo',
        ],
        expSk: 'Bez odvodu momentu hybnosti cez magnetické prúdy by rotujúci disk bránil novému plynu dopadnúť do centra.',
        expEn: 'Shedding angular momentum through magnetized polar jets solves the spin barrier to ongoing accretion.',
      },
    ],
  }),

  buildRichLesson({
    id: 43,
    courseId: 5,
    titleSk: 'Hertzsprungov-Russellov (H-R) diagram',
    titleEn: 'The Hertzsprung–Russell (H–R) Diagram',
    introSk: 'H-R diagram je „periodická tabuľka“ hviezdnej astrofyziky, ktorá z grafu svietivosti a teploty okamžite odhaľuje polomer, hmotnosť a vekové štádium hviezdy.',
    introEn: 'The H–R diagram acts as astrophysics’ periodic table, plotting luminosity against temperature to reveal stellar radius, mass, and evolutionary stage.',
    objectivesSk: [
      'Správne čítať osi H-R diagramu vrátane obrátenej teplotnej osi (horúce vľavo, chladné vpravo).',
      'Identifikovať štyri hlavné oblasti: hlavná postupnosť, obri, nadobri a bieli trpaslíci.',
      'Využiť Stefanov-Boltzmannov zákon (L = 4πR²σT⁴) na odhad veľkosti hviezd z diagramu.',
    ],
    objectivesEn: [
      'Read H–R diagram axes, noting the reversed left-to-right decreasing temperature scale.',
      'Locate the main sequence, red giants, supergiants, and white dwarfs.',
      'Use L = 4πR²σT⁴ to infer enormous vs. tiny radii across the diagram.',
    ],
    contentSk: `Ejnar Hertzsprung a Henry Norris Russell začiatkom 20. storočia nezávisle objavili, že ak vynesieme svietivosť hviezd (vertikálna os) voči ich povrchovej teplote alebo spektrálnej triede (horizontálna os – pozor, tradične zľava doprava KLESÁ od modrých O po červené M!), hviezdy sa nerozhádžu náhodne, ale zoradia do zreteľných skupín:
- Hlavná postupnosť: diagonálny pás z ľavého horného rohu (horúce, svietivé O/B hviezdy) do pravého dolného (chladné, slabé M trpaslíky). Nachádza sa tu ~90 % všetkých hviezd vrátane Slnka.
- Červení obri a nadobri (vpravo hore): sú relatívne chladní (~3 500 K), no extrémne svietiví – podľa Stefanovho-Boltzmannovho zákona L = 4πR²σT⁴ preto musia mať obrovský polomer R (napr. Betelgeuze alebo Antares).
- Bieli trpaslíci (vľavo dole): horúci (~10 000–30 000 K), ale veľmi slabo svietiví – teda extrémne maličkí (približne veľkosti Zeme).`,
    contentEn: `Ejnar Hertzsprung and Henry Norris Russell plotted stellar luminosity (vertical axis) against surface temperature/spectral class—traditionally running hotter on the left to cooler on the right. Instead of scatter, ~90% of stars cluster cleanly along the diagonal Main Sequence (hot blue O stars top-left down to dim red M dwarfs bottom-right).

Upper-right stars shine brightly despite cool ~3,500 K surfaces, meaning L = 4πR²σT⁴ requires immense radii (red giants and supergiants like Betelgeuse). Lower-left stars burn hot (>10,000 K) yet glow dimly, implying Earth-sized tiny radii (white dwarfs).`,
    terms: [
      {
        termSk: 'H-R diagram',
        termEn: 'H–R Diagram',
        defSk: 'Kľúčový astrofyzikálny graf svietivosti (alebo absolútnej magnitúdy) v závislosti od povrchovej teploty / spektrálnej triedy hviezd.',
        defEn: 'Fundamental astrophysical scatter plot mapping stellar luminosity vs. effective temperature or spectral class.',
      },
      {
        termSk: 'Stefanov-Boltzmannov zákon',
        termEn: 'Stefan–Boltzmann Law',
        defSk: 'Vzťah L = 4πR²σT⁴ dokazujúci, že celkový žiarivý výkon hviezdy závisí od štvrtej mocniny teploty a druhej mocniny polomeru.',
        defEn: 'Law L = 4πR²σT⁴ showing luminosity grows with radius squared and surface temperature to the fourth power.',
      },
    ],
    factsSk: [
      'Najhmotnejšie hviezdy vľavo hore na hlavnej postupnosti môžu byť vyše miliónkrát svietivejšie než Slnko, kým najmenší červení trpaslíci vpravo dole len desatotisícinu svietivosti Slnka.',
      'Jedna z hlavných hviezd zimnej oblohy Sírius A má na diagrame vedľa seba miniatúrneho spoločníka Síria B – najbližšieho bieleho trpaslíka v ľavom dolnom rohu H-R diagramu.',
    ],
    factsEn: [
      'Massive upper-left O stars outshine the Sun by over a million times, whereas tiny M dwarfs emit <0.01% of solar luminosity.',
      'Bright Sirius A is orbited closely by Sirius B—a famous lower-left white dwarf roughly Earth’s size.',
    ],
    taskSk: 'V Astronomickom atlase porovnajte polohu a teplotu hviezd Sírius A, Sírius B, Betelgeuze a nášho Slnka a zaraďte každú do správneho kvadrantu H-R diagramu.',
    taskEn: 'Look up Sirius A, Sirius B, Betelgeuse, and the Sun in the Astronomical Atlas and map each onto its H–R quadrant.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'hviezdy',
      label: { sk: 'Pozrieť typy hviezd', en: 'Open Stars Encyclopedia' },
    },
    summarySk: 'H-R diagram okamžite odlíši hviezdy hlavnej postupnosti od rozmerných červených obrov a maličkých bielych trpaslíkov.',
    summaryEn: 'The H–R diagram cleanly separates main-sequence dwarfs from swollen red giants and compact white dwarfs.',
    nextSk: 'V lekcii 44 preskúmame najdlhšie životné obdobie hviezd – ich pobyt priamo na hlavnej postupnosti.',
    nextEn: 'In Lesson 44, we see why stellar mass dictates both brightness and lifespan along the main sequence.',
    quiz: [
      {
        qSk: 'Kde na tradičnom H-R diagrame ležia horúce, no veľmi malé a málo svietivé biele trpaslíky?',
        qEn: 'Where do hot yet tiny, low-luminosity white dwarfs sit on a standard H–R diagram?',
        correctSk: 'V ľavom dolnom rohu (vysoká teplota, nízka svietivosť)',
        correctEn: 'In the bottom-left corner (high temperature, low luminosity)',
        wrongSk: [
          'V pravom hornom rohu pri červených nadobroch',
          'V strede pásu hlavnej postupnosti spolu so Slnkom',
          'V pravom dolnom rohu medzi chladnými červenými trpaslíkmi',
        ],
        wrongEn: [
          'Top-right among red supergiants',
          'In the middle of the main sequence with the Sun',
          'Bottom-right among cool red dwarfs',
        ],
        expSk: 'Teplota na H-R diagrame klesá zľava doprava, preto sú horúce hviezdy vľavo a málo svietivé objekty dole.',
        expEn: 'Temperature decreases left-to-right on H–R diagrams, putting hot dim stars in the lower left.',
      },
      {
        qSk: 'Prečo má červený nadobor Betelgeuze napriek nízkej povrchovej teplote (~3 500 K) stonásobne až desaťtisícnásobne vyššiu svietivosť ako Slnko?',
        qEn: 'Why does cool Betelgeuse (~3,500 K) outshine the Sun tens of thousands of times?',
        correctSk: 'Má obrovský polomer a žiariacu plochu (stovkynásobok priemeru Slnka podľa L = 4πR²σT⁴)',
        correctEn: 'Its colossal radius provides an immense radiating surface area (L = 4πR²σT⁴)',
        wrongSk: [
          'Leží len 1 AU od Zeme',
          'Na svojom povrchu spaľuje čisté železo',
          'Obklopujú ho žeravé planéty',
        ],
        wrongEn: [
          'It lies just 1 AU from Earth',
          'Its crust burns solid iron',
          'Glowing planets amplify its core',
        ],
        expSk: 'Obrovská vyžarovacia plocha 4πR² viac než vykompenzuje nižšiu teplotu povrchu.',
        expEn: 'A radius hundreds of solar radii wide yields huge surface area that dominates the lower T⁴ factor.',
      },
      {
        qSk: 'Aký približný podiel všetkých pozorovaných hviezd sa nachádza priamo na páse hlavnej postupnosti?',
        qEn: 'Roughly what fraction of stars occupy the main-sequence diagonal band?',
        correctSk: 'Približne 90 % všetkých hviezd',
        correctEn: 'Approximately 90% of stars',
        wrongSk: ['Len okolo 5 %', 'Presne 50 %', 'Menej ako 1 %'],
        wrongEn: ['Only around 5%', 'Exactly 50%', 'Less than 1%'],
        expSk: 'Hviezdy strávia väčšinu života stabilným spaľovaním vodíka v jadre, preto je na hlavnej postupnosti ~90 % populácie.',
        expEn: 'Because core hydrogen fusion occupies ~90% of a star’s active lifetime, ~90% of stars sit on the main sequence.',
      },
    ],
  }),

  buildRichLesson({
    id: 44,
    courseId: 5,
    titleSk: 'Hviezdy hlavnej postupnosti',
    titleEn: 'Main-Sequence Stars and Stellar Mass',
    introSk: 'Jediný parameter – počiatočná hmotnosť hviezdy – rozhoduje takmer o všetkom: o teplote jadra, mechanizme fúzie aj dĺžke jej života.',
    introEn: 'A single initial property—stellar mass—dictates core temperature, fusion pathway, luminosity, and total lifespan on the main sequence.',
    objectivesSk: [
      'Vysvetliť vzťah hmotnosť–svietivosť (L ∝ M^3,5) a jeho dopad na dĺžku života hviezdy.',
      'Odlíšiť protón-protónový reťazec (<1,3 M☉) od CNO cyklu u hmotnejších hviezd.',
      'Porovnať životnosť modrých obrov triedy O (milióny rokov) s červenými trpaslíkmi M (bilióny rokov).',
    ],
    objectivesEn: [
      'Apply the mass–luminosity law (L ∝ M^3.5) to explain why massive stars die exponentially sooner.',
      'Contrast the p–p chain (<1.3 M☉) with the hotter CNO cycle (>1.3 M☉).',
      'Compare million-year lifespans of O stars with trillion-year lifespans of M dwarfs.',
    ],
    contentSk: `Hoci sa zdá intuitívne, že ťažšia hviezda má „viac paliva“ a preto vydrží svietiť dlhšie, vo vesmíre platí presný opak! Väčšia hmotnosť stláča jadro na omnoho vyššie tlaky a teploty, takže jadrová fúzia beží dramaticky rýchlejšie: svietivosť rastie zhruba s 3,5. mocninou hmotnosti (L ∝ M³·⁵). Desiatku ráz hmotnejšia hviezda teda spáli svoje palivo niekoľkotisíckrát rýchlejšie!

Hviezda s hmotnosťou 15 M☉ prežije na hlavnej postupnosti len ~10 miliónov rokov. Naše Slnko (1 M☉) tam pobudne ~10 miliárd rokov. Naopak malý červený trpaslík (0,1 M☉) spaľuje vodík tak úsporne – a vďaka úplnej konvekcii využije takmer všetok vodík v celom objeme – že vydrží svietiť dlhšie ako 1 až 10 biliónov rokov (stonásobok súčasného veku vesmíru!). V jadrách menej hmotných hviezd (≤1,3 M☉) dominuje p-p reťazec, nad ~1,3 M☉ preberá vedenie rýchly CNO cyklus katalyzovaný uhlíkom, dusíkom a kyslíkom.`,
    contentEn: `Intuition might suggest bigger stars with more fuel live longer, yet the reverse holds true. Greater gravity crushes the core to higher temperatures, boosting fusion exponentially: roughly L ∝ M^3.5. A 15 M☉ blue star burns out in ~10 million years, whereas the Sun enjoys ~10 billion years.

Meanwhile, a frugal 0.1 M☉ red dwarf mixes its entire hydrogen supply via full convection and is predicted to shine for over a trillion years—far older than today’s 13.8-billion-year universe. Stars below ~1.3 M☉ rely mainly on the p–p chain, whereas hotter cores above ~1.3 M☉ transition to the carbon–nitrogen–oxygen (CNO) cycle.`,
    terms: [
      {
        termSk: 'CNO cyklus',
        termEn: 'CNO Cycle',
        defSk: 'Katalytický reťazec fúzie vodíka na hélium za pomoci jadier uhlíka, dusíka a kyslíka, prevládajúci v jadrách hviezd nad ~1,3 M☉.',
        defEn: 'Catalytic fusion cycle using carbon, nitrogen, and oxygen nuclei to fuse H into He, dominant above ~1.3 M☉.',
      },
      {
        termSk: 'Vzťah hmotnosť–svietivosť',
        termEn: 'Mass–Luminosity Relation',
        defSk: 'Empirická zákonitosť L ∝ M^3,5 na hlavnej postupnosti, vysvetľujúca extrémne krátky život veľmi hmotných hviezd.',
        defEn: 'Main-sequence scaling L ∝ M^3.5 showing why high-mass stars burn exponentially faster and live far shorter lives.',
      },
    ],
    factsSk: [
      'Žiaden červený trpaslík vo vesmíre zatiaľ od Veľkého tresku prirodzene nezomrel od vyčerpania vodíka – všetky dodnes svietia na hlavnej postupnosti.',
      'Hviezdy ako naše Slnko využijú na hlavnej postupnosti iba ~10 % svojho vodíka (v centrálnom jadre), zvyšok v obálke ostáva nezmiešaný.',
    ],
    factsEn: [
      'Not a single low-mass red dwarf born since the Big Bang has finished burning its core hydrogen yet.',
      'The Sun fuses only ~10% of its total hydrogen during its main-sequence phase because outer layers do not mix down into the radiative core.',
    ],
    taskSk: 'Vypočítajte približnú dĺžku života hviezdy s hmotnosťou 2 Sĺnk pomocou pomeru τ ≈ 10 miliárd rokov / M^2,5 a porovnajte ju so Slnkom.',
    taskEn: 'Estimate the main-sequence lifespan of a 2 M☉ star using τ ≈ 10 billion yrs × M^-2.5 and compare it to the Sun.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'hviezdy',
      label: { sk: 'Pozrieť výpočet a typy hviezd', en: 'Open Stars Encyclopedia' },
    },
    summarySk: 'Počiatočná hmotnosť riadi teplotu fúzie (p-p vs. CNO) a spôsobuje, že hmotné hviezdy žijú krátko a červení trpaslíci bilióny rokov.',
    summaryEn: 'Initial mass controls fusion mode (p–p vs. CNO), causing massive stars to die young while red dwarfs last trillions of years.',
    nextSk: 'V lekcii 45 sa naučíme tradičnú abecedu astronomických farieb a teplôt – spektrálne triedy O B A F G K M.',
    nextEn: 'Next, Lesson 45 connects stellar color and atmospheric spectral lines across classes O B A F G K M.',
    quiz: [
      {
        qSk: 'Ktoré hviezdy strávia na hlavnej postupnosti najkratší čas (len niekoľko miliónov rokov)?',
        qEn: 'Which stars spend the shortest total lifetime on the main sequence (mere millions of years)?',
        correctSk: 'Najhmotnejšie modré hviezdy spektrálnej triedy O a B',
        correctEn: 'The most massive, luminous blue O- and B-type stars',
        wrongSk: [
          'Malé červené trpaslíky triedy M',
          'Žlté trpaslíky podobné Slnku (G2V)',
          'Hnedé trpaslíky bez fúzie vodíka',
        ],
        wrongEn: [
          'Low-mass red M dwarfs',
          'Solar-type yellow G2V stars',
          'Substellar brown dwarfs',
        ],
        expSk: 'Pretože svietivosť rastie omnoho rýchlejšie než samotná zásoba vodíka (L ∝ M^3,5), obrovské hviezdy vyčerpajú jadro bleskovo.',
        expEn: 'Luminosity increases far steeper than mass (L ∝ M^3.5), exhausting fuel rapidly despite larger fuel reserves.',
      },
      {
        qSk: 'Prečo červený trpaslík s desatinou hmotnosti Slnka svieti omnoho dlhšie než samotný vek vesmíru?',
        qEn: 'Why can a 0.1 M☉ red dwarf keep shining far longer than the current 13.8-billion-year age of the universe?',
        correctSk: 'Spaľuje vodík extrémne pomaly a konvekcia premieša takmer celý objem jeho vodíka do jadra',
        correctEn: 'It burns fuel at a tiny rate while full convection circulates almost its entire hydrogen reserve into the core',
        wrongSk: [
          'Získava nové palivo dopadmi komét',
          'Jeho jadro má teplotu 100 miliárd kelvinov',
          'Vôbec neuskutočňuje termonukleárnu fúziu',
        ],
        wrongEn: [
          'It refuels from impacting comets',
          'Its core runs at 100 billion K',
          'It runs without nuclear fusion',
        ],
        expSk: 'Nízka rýchlosť p-p reťazca a plná konvekcia zabezpečia úsporné spaľovanie na bilióny rokov.',
        expEn: 'Frugal proton–proton reaction rates paired with complete convective mixing maximize fuel usage.',
      },
      {
        qSk: 'Ktorý fúzny proces preberá dominanciu v jadrách hviezd ťažších než ~1,3 hmotnosti Slnka?',
        qEn: 'Which hydrogen fusion pathway dominates inside main-sequence cores heavier than ~1.3 solar masses?',
        correctSk: 'CNO cyklus (katalyzovaný uhlíkom, dusíkom a kyslíkom)',
        correctEn: 'The CNO cycle (catalyzed by carbon, nitrogen, and oxygen)',
        wrongSk: ['Pomalý rozpad železa', 'Protón-protónový reťazec', 'Chemická oxidácia silikátov'],
        wrongEn: ['Iron radioactive fission', 'Proton–proton chain exclusively', 'Chemical silicate oxidation'],
        expSk: 'Nad ~17 miliónov K má CNO cyklus oveľa silnejšiu teplotnú závislosť a okamžite prekoná p-p reťazec.',
        expEn: 'Above ~17 million K, the steeply temperature-sensitive CNO cycle overtakes the p–p chain.',
      },
    ],
  }),

  buildRichLesson({
    id: 45,
    courseId: 5,
    titleSk: 'Farby, spektrálne triedy a teploty hviezd',
    titleEn: 'Stellar Colors, Spectral Classes, and Temperatures',
    introSk: 'Od fialovomodrej Spiky po rubínovú Betelgeuze – farba hviezdy je presný teplomer jej fotosféry zoradený do Morganovej-Keenanovej škály O B A F G K M.',
    introEn: 'From blue-white Spica to amber Betelgeuse, a star’s color serves as a precise thermometer mapped by the O B A F G K M spectral sequence.',
    objectivesSk: [
      'Ovládať poradie siedmich hlavných spektrálnych tried O–B–A–F–G–K–M od najhorúcejších po najchladnejšie.',
      'Pochopiť prínos Annie Jump Cannonovej pri utriedení harvardskej spektrálnej klasifikácie.',
      'Vysvetliť rímske triedy svietivosti I (nadobri), III (obri) a V (trpaslíci hlavnej postupnosti).',
    ],
    objectivesEn: [
      'Order the seven Harvard spectral classes O–B–A–F–G–K–M from hottest to coolest.',
      'Credit Annie Jump Cannon’s foundational spectral classification system.',
      'Read Morgan–Keenan luminosity classes I (supergiants), III (giants), and V (dwarfs).',
    ],
    contentSk: `Každá hviezda žiari približne ako dokonalé čierne teleso: čím je teplejšia, tým viac sa vrchol jej spektra posúva ku kratším (modrým) vlnovým dĺžkam (Wienov zákon). Začiatkom 20. storočia Annie Jump Cannonová na Harvarde zredukovala pôvodne abecedný zmätok podľa sily vodíkových čiar na teplotnú postupnosť, ktorú si každý študent pamätá mnemotechnikou „Oh Be A Fine Girl/Guy, Kiss Me“:
- O (>30 000 K, modrá): ionizované hélium (napr. Alnitak)
- B (10 000–30 000 K, modrobiela): neutrálne hélium (Rigel, Spika)
- A (7 500–10 000 K, biela): najsilnejšie vodíkové Balmerove čiary (Sírius, Vega)
- F (6 000–7 500 K, žltobiela): zosilňujúce čiary kovov (Polárka, Prokyón)
- G (5 200–6 000 K, žltá/biela): ionizovaný vápnik Ca II (Slnko G2V, Alfa Centauri A)
- K (3 700–5 200 K, oranžová): neutrálne kovy (Arktúr, Aldebaran)
- M (<3 700 K, červená): molekulárne pásy oxidu titánu TiO (Betelgeuze M1Ia, Proxima Centauri M5.5Ve).`,
    contentEn: `Stars approximate blackbody radiators whose peak wavelength shifts bluer as temperature rises (Wien’s law). At Harvard Observatory, Annie Jump Cannon unified stellar spectra into today’s iconic temperature sequence O–B–A–F–G–K–M:
- O (>30,000 K, blue) & B (10,000–30,000 K, blue-white, e.g., Rigel)
- A (7,500–10,000 K, crisp white with strongest hydrogen lines, e.g., Vega, Sirius)
- F (6,000–7,500 K, yellow-white, e.g., Polaris) & G (5,200–6,000 K, Sun G2V)
- K (3,700–5,200 K, orange, e.g., Arcturus) & M (<3,700 K, red with TiO bands, e.g., Betelgeuse, Proxima Centauri).`,
    terms: [
      {
        termSk: 'Spektrálna postupnosť O B A F G K M',
        termEn: 'O B A F G K M Spectral Sequence',
        defSk: 'Teplotné zoradenie hviezd od najhorúcejších modrých (O > 30 000 K) po najchladnejšie červené (M < 3 700 K), vytvorené Annie Jump Cannonovou.',
        defEn: 'Temperature classification from blazing blue O stars (>30,000 K) down to cool red M stars (<3,700 K).',
      },
      {
        termSk: 'Morganova-Keenanova trieda svietivosti',
        termEn: 'Morgan–Keenan Luminosity Class',
        defSk: 'Rímska číslica za spektrálnou triedou (I = nadobor, III = obor, V = hlavná postupnosť), rozlišujúca tlak a hustotu v atmosfére hviezdy.',
        defEn: 'Roman numeral suffix (I = supergiant, III = giant, V = main sequence) distinguishing stellar radius and surface gravity.',
      },
    ],
    factsSk: [
      'Všade vo vesmíre rozlišujeme modré a červené hviezdy podľa teploty presne OPAČNE než na vodovodných kohútikoch: modrá znamená najhorúcejšiu hviezdu, červená najchladnejšiu!',
      'Annie Jump Cannonová manuálne klasifikovala spektrá približne 350 000 hviezd na sklenených fotografických platniach s neuveriteľným tempom vyše 200 hviezd za hodinu.',
    ],
    factsEn: [
      'Unlike household plumbing faucets, cosmic color temperature runs opposite: blue stars are scorching hot (>25,000 K), red stars are cool (<3,500 K).',
      'Annie Jump Cannon personally classified ~350,000 stellar spectra on glass photographic plates.',
    ],
    taskSk: 'Na oblohe (alebo v Atlase) nájdite zimnú dvojicu Vega/Rigel vs. Aldebaran/Betelgeuze a zaraďte každú zo štyroch do spektrálnych tried O B A F G K M.',
    taskEn: 'Classify Rigel, Vega, Arcturus, and Betelgeuse across O B A F G K M using the Astronomical Atlas.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaHubMode: 'atlas',
      label: { sk: 'Pozrieť spektrálne triedy v Atlase', en: 'Open Astronomical Atlas' },
    },
    summarySk: 'Spektrálne triedy O–M sú presným teplomerom hviezd, zatiaľ čo rímske triedy I–V odhaľujú ich fyzický rozmer.',
    summaryEn: 'Spectral classes O–M quantify temperature, while luminosity classes I–V differentiate dwarfs from swollen giants.',
    nextSk: 'V lekcii 46 uvidíme, čo nastane, keď hviezda ako Slnko minie vodík v jadre a nafúkne sa do červeného obra.',
    nextEn: 'Next, Lesson 46 tracks stars exhausting core hydrogen and swelling into luminous red giants.',
    quiz: [
      {
        qSk: 'Ktoré poradie spektrálnych tried správne zoraďuje hviezdy od NAJHORÚCEJŠEJ po NAJCHLADNEJŠIU?',
        qEn: 'Which spectral sequence orders stars strictly from HOTTEST to COOLEST?',
        correctSk: 'O – B – A – F – G – K – M',
        correctEn: 'O – B – A – F – G – K – M',
        wrongSk: ['A – B – F – G – K – M – O', 'M – K – G – F – A – B – O', 'G – O – M – A – K – B – F'],
        wrongEn: ['A – B – F – G – K – M – O', 'M – K – G – F – A – B – O', 'G – O – M – A – K – B – F'],
        expSk: 'Klasická harvardská postupnosť O B A F G K M klesá od >30 000 K (O) pod 3 700 K (M).',
        expEn: 'The Harvard temperature ladder descends smoothly from >30,000 K (O) below 3,700 K (M).',
      },
      {
        qSk: 'Čo vyjadruje rímska číslica „III“ v označení oranžovej hviezdy Aldebaran K5III?',
        qEn: 'What does the Roman numeral “III” denote in Aldebaran’s classification K5III?',
        correctSk: 'Ide o chladného, ale rozmerného obra (III), nie o hviezdu hlavnej postupnosti (V)',
        correctEn: 'It classifies the star as an expanded giant (luminosity class III) rather than a main-sequence dwarf (V)',
        wrongSk: [
          'Že ide o tretiu najbližšiu planétu k Zemi',
          'Že má povrchovú teplotu presne 3 000 000 K',
          'Že sa v jej jadre nachádzajú tri čierne diery',
        ],
        wrongEn: [
          'Third closest planet to Earth',
          'Surface temperature of 3,000,000 K',
          'Three black holes inside its core',
        ],
        expSk: 'K5 udáva oranžovú teplotu ~3 900 K a trieda svietivosti III označuje obrovskú zväčšenú hviezdu mimo hlavnej postupnosti.',
        expEn: 'K5 specifies ~3,900 K temperature while MK class III identifies a giant with vast radius and narrow spectral lines.',
      },
      {
        qSk: 'Akú farbu na oblohe má najhorúcejšia skupina hviezd triedy O a B (napr. Rigel)?',
        qEn: 'What true color corresponds to the hottest O- and B-class stars such as Rigel?',
        correctSk: 'Modrú až modrobielu',
        correctEn: 'Blue to blue-white',
        wrongSk: ['Tmavočervenú', 'Oranžovo-hnedú', 'Žiarivo zelenú'],
        wrongEn: ['Deep crimson red', 'Brown-orange', 'Vivid emerald green'],
        expSk: 'Vysoká teplota nad 10 000–30 000 K presúva maximum plankovskej krivky do modrej a ultrafialovej oblasti.',
        expEn: 'High temperatures above 10,000 K shift thermal blackbody emission strongly toward blue and ultraviolet wavelengths.',
      },
    ],
  }),

  buildRichLesson({
    id: 46,
    courseId: 5,
    titleSk: 'Červení obri a asymptotická vetva obrov',
    titleEn: 'Red Giants and the Asymptotic Giant Branch',
    introSk: 'Keď hviezde v jadre dôjde vodík, nezhasne – jadro sa stiahne a rozohreje, zatiaľ čo vonkajšia obálka sa nafúkne do rozmerov presahujúcich dráhu Merkúra či Zeme.',
    introEn: 'When core hydrogen runs out, a star does not dim quietly: its core contracts and heats while outer layers balloon past Mercury or Earth.',
    objectivesSk: [
      'Popísať prechod hviezdy po vyčerpaní vodíka v jadre na vetvu červených obrov (RGB).',
      'Vysvetliť zapálenie 3-alfa procesu (fúzia hélia na uhlík a kyslík) a héliový záblesk.',
      'Pochopiť fázu asymptotickej vetvy obrov (AGB), tepelné pulzy a obohacovanie galaxie o uhlík.',
    ],
    objectivesEn: [
      'Trace core contraction and envelope expansion onto the Red Giant Branch (RGB).',
      'Explain helium ignition via the triple-alpha reaction forming carbon and oxygen.',
      'Understand Asymptotic Giant Branch (AGB) thermal pulses and cosmic carbon enrichment.',
    ],
    contentSk: `V okamihu, keď sa všetko vodíkové palivo v jadre hviezdy typu Slnka zmení na inertné hélium, fúzia v samotnom strede ustane. Gravitácia začne inertné héliové jadro stláčať a zohrievať. V tesnej slupke (obálke) okolo jadra sa zapáli ešte zúrivejšia fúzia vodíka – uvoľnená energia tlačí vonkajšie vrstvy do obrovskej vzdialenosti. Povrch sa roztiahne viac než stonásobne, čím sa jeho plocha zväčší a teplota povrchu klesne na ~3 500 K: zrodí sa červený obor.

Keď teplota stlačeného jadra prekročí 100 miliónov K, zapáli sa tzv. tri-alfa proces: tri jadrá hélia-4 sa spoja do uhlíka-12 a pridaním ďalšieho hélia vzniká kyslík-16. Po vyčerpaní hélia v jadre vstúpia hviezdy do neskorej fázy asymptotickej vetvy obrov (AGB) s dvoma horiacimi slupkami (H a He). Hviezdny vietor a tepelné pulzy postupne odfúknu celú vonkajšiu obálku obohatenú o čerstvý uhlík, dusík a s-prvky do vesmíru.`,
    contentEn: `Once core hydrogen turns entirely into inert helium ash, central fusion halts and gravity compresses the helium core. Hydrogen begins fusing fiercely in a thin shell around it, pouring out radiation that inflates the outer envelope >100×, cooling the surface to ~3,500 K as a luminous red giant.

When the contracting core passes 100 million K, three helium-4 nuclei fuse via the triple-alpha process into carbon-12 (and oxygen-16). Exhausting core helium sends the star up the Asymptotic Giant Branch (AGB) with alternating hydrogen and helium burning shells whose thermal pulses drive dusty winds, seeding galaxies with carbon and s-process elements.`,
    terms: [
      {
        termSk: 'Tri-alfa proces (3α)',
        termEn: 'Triple-Alpha Process',
        defSk: 'Jadrová reakcia pri ~100 miliónoch K, pri ktorej sa tri jadrá hélia (alfa častice) spoja cez nestabilné berýlium do stabilného uhlíka-12.',
        defEn: 'Helium-burning fusion around 100 million K merging three helium-4 nuclei into carbon-12.',
      },
      {
        termSk: 'Asymptotická vetva obrov (AGB)',
        termEn: 'Asymptotic Giant Branch (AGB)',
        defSk: 'Neskorá vývinová fáza stredne hmotných hviezd (0,8–8 M☉) s dvojitými horiacimi slupkami (H a He), pred odvrhnutím planetárnej hmloviny.',
        defEn: 'Late giant phase of 0.8–8 M☉ stars powered by alternating hydrogen and helium shells prior to planetary nebula ejection.',
      },
    ],
    factsSk: [
      'Zhruba o 5 až 7 miliárd rokov pohltí nafúknuté červené Slnko planéty Merkúr a Venušu; to, či pohltí aj Zem (alebo sa Zem vďaka strate hmotnosti Slnka odsunie tesne na okraj), závisí od presnej miery slnečného vetra.',
      'Väčšina uhlíka v našom tele a v atmosfére vznikla práve v héliovej fúzii a obálkach červených a AGB obrov.',
    ],
    factsEn: [
      'In roughly 5–7 billion years, an expanding red-giant Sun will swallow Mercury and Venus; whether Earth escapes slightly outward due to solar mass loss remains closely modeled.',
      'Much of the carbon inside Earth’s biosphere was forged inside AGB giants and blown out by dusty stellar winds.',
    ],
    taskSk: 'Na oblohe (alebo v Encyklopédii) vyhľadajte známeho oranžového obra Arktúr v Pastierovi (Bootes) a porovnajte jeho rozmer (~25 polomerov Slnka) s naším Slnkom.',
    taskEn: 'Check orange giant Arcturus (Bootes) in the Encyclopedia and compare its ~25 R☉ radius to our Sun.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'hviezdy',
      label: { sk: 'Pozrieť vývoj obrov', en: 'Open Stars Encyclopedia' },
    },
    summarySk: 'Po vyčerpaní vodíka jadro hviezdy kolabuje a zahrieva sa k 3-alfa fúzii hélia, zatiaľ čo chladná obálka mohutne expanduje.',
    summaryEn: 'After core hydrogen exhaustion, core contraction drives helium ignition while outer envelopes swell dramatically.',
    nextSk: 'V lekcii 47 sledujeme pokojné finále hviezd podobných Slnku – odhodenie obálky a zrod hustého bieleho trpaslíka.',
    nextEn: 'Next, Lesson 47 explores the fate of Sun-like stars: white dwarfs and the Chandrasekhar limit.',
    quiz: [
      {
        qSk: 'Prečo sa hviezda po vyčerpaní vodíka v jadre nafúkne do chladného, no veľmi svietivého červeného obra?',
        qEn: 'Why does a star swell into a cool yet brilliant red giant after exhausting core hydrogen?',
        correctSk: 'Stláčané héliové jadro sa rozohreje a zapáli prudkú fúziu vodíka v slupke okolo jadra, čo rozfúkne vonkajšie vrstvy',
        correctEn: 'The contracting helium core heats a surrounding hydrogen shell into fierce burning, driving outer envelope expansion',
        wrongSk: [
          'Hviezda nasaje plyny zo všetkých okolitých planét naraz',
          'V jadre zrazu zamrzne voda',
          'Gravitácia v obálke sa obráti na antigravitáciu',
        ],
        wrongEn: [
          'The star inhales distant planetary atmospheres',
          'Core temperatures freeze solid',
          'Gravity inside the envelope turns repulsive',
        ],
        expSk: 'Vyšší energetický tok zo zohriatej vodíkovej slupky zdvihne a ochladí obrovskú vonkajšiu obálku.',
        expEn: 'Intense shell-burning luminosity puffs out outer layers, cooling the photosphere while enlarging radius enormously.',
      },
      {
        qSk: 'Aký kľúčový prvok pre život vzniká v jadre červeného obra zlúčením troch jadier hélia (3-alfa proces)?',
        qEn: 'Which foundational element for life forms when three helium nuclei fuse via the triple-alpha process?',
        correctSk: 'Uhlík-12 (a následne kyslík-16)',
        correctEn: 'Carbon-12 (followed by oxygen-16)',
        wrongSk: ['Urán-235', 'Zlato-197', 'Lítium-3'],
        wrongEn: ['Uranium-235', 'Gold-197', 'Lithium-3'],
        expSk: 'Tri α-častice (⁴He) pri 100 miliónoch K tvoria ¹²C, čo Fred Hoyle presne predpovedal cez existenciu rezonančného stavu uhlíka.',
        expEn: 'Three ⁴He nuclei bridge unstable beryllium to build ¹²C—followed by alpha capture into ¹⁶O.',
      },
      {
        qSk: 'Čo je dodnes otvorenou neistotou pri modelovaní ďalekej budúcnosti sústavy Slnko–Zem vo fáze červeného obra?',
        qEn: 'What remains genuinely uncertain in modeling Earth’s distant survival during the Sun’s red-giant phase?',
        correctSk: 'Presná miera straty hmotnosti Slnka hviezdnym vetrom vs. slapové brzdenie Zeme v riedkej atmosfére Slnka',
        correctEn: 'The exact balance between orbital expansion from solar mass loss and tidal drag inside the giant’s extended envelope',
        wrongSk: [
          'Či Slnko vôbec niekedy minie vodík v jadre',
          'Či Merkúr unikne bližšie k Plutu',
          'Či Zem má jadro zo železa',
        ],
        wrongEn: [
          'Whether the Sun will eventually exhaust core hydrogen',
          'Whether Mercury already left the Solar System',
          'Whether Earth currently has an iron core',
        ],
        expSk: 'Slabší vietor zväčší polomer Slnka nad dráhu Zeme, kým silná strata hmotnosti posunie dráhu Zeme von.',
        expEn: 'Mass loss widens planetary orbits, while tidal drag pulls Earth inward—making survival sensitive to wind rates.',
      },
    ],
  }),

  buildRichLesson({
    id: 47,
    courseId: 5,
    titleSk: 'Bieli trpaslíci a Chandrasekharova medza',
    titleEn: 'White Dwarfs and the Chandrasekhar Limit',
    introSk: 'Po odvrhnutí planetárnej hmloviny zostáva po hviezde typu Slnka horúce uhlíkovo-kyslíkové jadro stlačené na veľkosť Zeme – biely trpaslík udržiavaný kvantovým tlakom elektrónov.',
    introEn: 'After shedding a planetary nebula, Sun-like stars leave behind an Earth-sized carbon–oxygen ember supported by quantum electron degeneracy pressure.',
    objectivesSk: [
      'Vysvetliť Pauliho vylučovací princíp a tlak degenerovaného elektrónového plynu.',
      'Poznať presnú hodnotu a význam Chandrasekharovej medze (~1,44 M☉).',
      'Rozlíšiť pokojné chladnutie bieleho trpaslíka od termonukleárneho výbuchu v dvojhviezde.',
    ],
    objectivesEn: [
      'Explain electron degeneracy pressure arising from the Pauli exclusion principle.',
      'Understand the ~1.44 M☉ Chandrasekhar mass ceiling.',
      'Contrast isolated white-dwarf cooling with binary accretion triggering Type Ia supernovae.',
    ],
    contentSk: `Hviezdy s počiatočnou hmotnosťou pod ~8 M☉ nedosiahnu v jadre teploty na fúziu uhlíka. Keď odvrhnú svoje vonkajšie vrstvy do planetárnej hmloviny, v strede zostane odhalené žeravé jadro zložené zvyčajne z uhlíka a kyslíka: biely trpaslík. Hoci má približne hmotnosť Slnka, stláča ju do objemu našej planéty Zem – jedna čajová lyžička jeho hmoty váži na Zemi okolo 5 až 10 ton!

V bielom trpaslíkovi už nehorí žiadna fúzia. Proti úplnému gravitačnému zrúteniu ho nechráni teplo, ale kvantovomechanický jav – tlak degenerovaného elektrónového plynu (podľa Pauliho vylučovacieho princípu nemôžu dva rovnaké elektróny zaberať ten istý kvantový stav). V roku 1930 Subrahmanyan Chandrasekhar vypočítal, že ani kvantový tlak elektrónov nezadrží gravitáciu, ak hmotnosť bieleho trpaslíka prekročí kritickú Chandrasekharovu medzu ~1,44 hmotnosti Slnka. Nad touto hranicou jadro skolabuje alebo v dvojhviezde exploduje ako supernova typu Ia.`,
    contentEn: `Stars starting under ~8 M☉ cannot ignite carbon fusion. Shedding their envelope leaves behind an Earth-sized carbon–oxygen cinder: a white dwarf so dense a teaspoon weighs several metric tons.

Lacking fusion, a white dwarf resists gravity solely through quantum electron degeneracy pressure—electrons resisting compression into identical quantum states via the Pauli exclusion principle. In 1930, Subrahmanyan Chandrasekhar proved this quantum floor fails above ~1.44 solar masses (the Chandrasekhar limit), leading either to violent collapse or thermonuclear detonation (Type Ia supernova) if fed by a companion star.`,
    terms: [
      {
        termSk: 'Chandrasekharova medza',
        termEn: 'Chandrasekhar Limit',
        defSk: 'Maximálna stabilná hmotnosť bieleho trpaslíka (~1,44 M☉), ktorú ešte udrží tlak degenerovaného elektrónového plynu.',
        defEn: 'Maximum mass (~1.44 solar masses) supportable by electron degeneracy pressure before collapse or detonation.',
      },
      {
        termSk: 'Elektrónová degenerácia',
        termEn: 'Electron Degeneracy Pressure',
        defSk: 'Kvantovomechanický odpor elektrónov proti ďalšiemu stlačeniu vyplývajúci z Pauliho vylučovacieho princípu, nezávislý od teploty.',
        defEn: 'Temperature-independent quantum pressure generated when compressed electrons obey the Pauli exclusion principle.',
      },
    ],
    factsSk: [
      'Paradoxne platí, že čím hmotnejší je biely trpaslík, tým má MENŠÍ polomer – väčšia gravitácia ho stlačí pevnejšie.',
      'Chladnutie bieleho trpaslíka na chladného nežiariaceho „čierneho trpaslíka“ trvá dlhšie ako súčasný vek vesmíru (bilióny rokov), preto vo vesmíre zatiaľ žiaden čierny trpaslík neexistuje.',
    ],
    factsEn: [
      'Counterintuitively, more massive white dwarfs are physically smaller in radius because stronger gravity compresses them tighter.',
      'No black dwarfs exist yet because cooling a white dwarf completely takes trillions of years—exceeding cosmic age.',
    ],
    taskSk: 'V Encyklopédii – Hviezdy vyhľadajte dvojhviezdu Sírius A/B a zistite, ako dlho trval objav tohto prvého bieleho trpaslíka pomocou gravitačných odchýlok.',
    taskEn: 'Read about Sirius B in the Stars Encyclopedia to see how orbital wobble revealed the first known white dwarf.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'hviezdy',
      label: { sk: 'Pozrieť Biele trpaslíky', en: 'Open Stars Encyclopedia' },
    },
    summarySk: 'Bieli trpaslíci vzdorujú gravitácii kvantovým tlakom elektrónov až po neprekročitelnú Chandrasekharovu hranicu ~1,44 M☉.',
    summaryEn: 'White dwarfs resist gravity via electron degeneracy pressure up to the ~1.44 M☉ Chandrasekhar limit.',
    nextSk: 'V lekcii 48 uvidíme, čo sa udeje, keď sa táto hranica v dvojhviezde prelomí alebo keď skolabuje jadro veľmi hmotnej hviezdy – supernova!',
    nextEn: 'Next, Lesson 48 unleashes cosmic cataclysms: Type Ia thermonuclear explosions and Type II core-collapse supernovae.',
    quiz: [
      {
        qSk: 'Akú hodnotu má približne Chandrasekharova medza pre maximálnu hmotnosť stabilného bieleho trpaslíka?',
        qEn: 'What is the approximate value of the Chandrasekhar limit for a stable white dwarf?',
        correctSk: 'Približne 1,44 hmotnosti Slnka (M☉)',
        correctEn: 'Approximately 1.44 solar masses (M☉)',
        wrongSk: ['Presne 0,08 M☉', 'Okolo 10 M☉', 'Presne 100 M☉'],
        wrongEn: ['Exactly 0.08 M☉', 'Around 10 M☉', 'Exactly 100 M☉'],
        expSk: 'Subrahmanyan Chandrasekhar dokázal pomocou špeciálnej relativity a kvantovej mechaniky, že nad ~1,44 M☉ elektrónová degenerácia zlyhá.',
        expEn: 'Combining special relativity and quantum mechanics, Chandrasekhar derived ~1.44 M☉ as the ceiling.',
      },
      {
        qSk: 'Aká fyzikálna sila drží bieleho trpaslíka pred ďalším zmrštením napriek tomu, že v ňom nehorí jadrová fúzia?',
        qEn: 'What physical pressure supports a white dwarf against further collapse once fusion stops?',
        correctSk: 'Kvantový tlak degenerovaného elektrónového plynu (Pauliho vylučovací princíp)',
        correctEn: 'Quantum electron degeneracy pressure arising from the Pauli exclusion principle',
        wrongSk: [
          'Tlak žiarenia zo spaľovania železa',
          'Odstredivá sila planét obiehajúcich okolo neho',
          'Magnetické pole Zeme',
        ],
        wrongEn: [
          'Iron fusion radiation pressure',
          'Centrifugal pull of planets',
          'Terrestrial magnetic repulsion',
        ],
        expSk: 'Elektróny nemožno natlačiť do totožných kvantových stavov a hybností v jednom bode, čím vzniká obrovský spätný tlak.',
        expEn: 'Electrons resist sharing identical quantum states, yielding a stiff quantum mechanical barrier.',
      },
      {
        qSk: 'Prečo sa vo vesmíre zatiaľ nevyskytujú žiadne „čierne trpaslíky“ (úplne vychladnuté biele trpaslíky)?',
        qEn: 'Why have no completely cooled “black dwarfs” formed anywhere in the universe yet?',
        correctSk: 'Vychladnutie bieleho trpaslíka do tmy trvá bilióny rokov – dlhšie než vek nášho 13,8-miliardového vesmíru',
        correctEn: 'White dwarfs radiate heat so slowly across small surfaces that cooling requires trillions of years—longer than cosmic history',
        wrongSk: [
          'Bieli trpaslíci vždy explodujú po 100 rokoch',
          'Okolitý vesmír má teplotu 10 000 K',
          'Chladnutiu bráni slnečný vietor zo Zeme',
        ],
        wrongEn: [
          'All white dwarfs detonate within 100 years',
          'Interstellar space averages 10,000 K',
          'Terrestrial solar wind reheats them',
        ],
        expSk: 'Malá plocha veľkosti Zeme vyžaruje obrovskú tepelnú zásobu nesmierne pomaly.',
        expEn: 'An Earth-sized radiating surface loses enormous stored thermal energy extremely slowly.',
      },
    ],
  }),

  buildRichLesson({
    id: 48,
    courseId: 5,
    titleSk: 'Výbuchy supernov typu Ia a II',
    titleEn: 'Type Ia and Core-Collapse Supernovae',
    introSk: 'Supernovy dokážu na niekoľko týždňov prežiariť celú materskú galaxiu – a pritom vytvárajú zlato, urán i železo pre budúce planéty.',
    introEn: 'Supernovae briefly rival an entire galaxy in luminosity while forging iron, gold, and heavy elements for future planets.',
    objectivesSk: [
      'Odlíšiť mechanizmus termonukleárnej supernovy typu Ia od kolapsu jadra pri type II.',
      'Vysvetliť tzv. „železný limit“ jadrovej fúzie v masívnych hviezdach (>8 M☉).',
      'Pochopiť úlohu supernov Ia ako kozmologických štandardných sviečok.',
    ],
    objectivesEn: [
      'Distinguish binary white-dwarf Type Ia detonations from massive-star Type II core collapse.',
      'Explain why iron-56 marks the end of energy-releasing stellar fusion.',
      'Understand how uniform Type Ia peak luminosities measure cosmic expansion.',
    ],
    contentSk: `Poznáme dva zásadne odlišné mechanizmy vzniku supernovy:
- Supernova typu Ia: nastáva v tesnej dvojhviezde, kde biely trpaslík nasáva plyn zo sprievodcu (alebo splynú dva biele trpaslíky). Po dosiahnutí Chandrasekharovej medze ~1,44 M☉ sa v celom uhlíkovo-kyslíkovom telese naraz spustí neriadená termonukleárna detonácia, ktorá hviezdu úplne rozmetá bez zanechania zvyšku. Pretože explodujú pri takmer totožnej hmotnosti, majú podobný vrcholný jas – ideálna „štandardná sviečka“ na meranie zrýchľovania vesmíru!
- Supernova typu II (kolaps jadra): postihuje hmotné hviezdy (>8 M☉). Ich cibuľovité jadro postupne spáli uhlík, neón, kyslík a kremík až na železo-56 a nikel. Fúzia železa však energiu spotrebúva, nevytvára ju! Bez podpory tlaku žiarenia železné jadro skolabuje za zlomok sekundy takmer štvrtinou rýchlosti svetla, odrazí sa od hustoty atómových jadier a obrovský náraz neutrín roztrhá celú obálku hviezdy.`,
    contentEn: `Two distinct physical engines drive supernovae:
- Type Ia (thermonuclear): In a binary system, a white dwarf accretes mass or merges until approaching ~1.44 M☉, triggering runaway carbon–oxygen detonation that blows the entire star apart. Because they explode near a uniform mass threshold, Type Ia supernovae act as premier standard candles.
- Type II (core collapse): Massive stars (>8 M☉) fuse concentric shells up to an iron core. Iron-56 cannot release fusion energy; stripped of outward pressure, the core implodes in milliseconds, rebounds against nuclear matter, and neutrino shockheating blows the stellar envelope outward.`,
    terms: [
      {
        termSk: 'Supernova typu Ia',
        termEn: 'Type Ia Supernova',
        defSk: 'Termonukleárna explózia bieleho trpaslíka v dvojhviezde pri prekročení Chandrasekharovej medze ~1,44 M☉.',
        defEn: 'Thermonuclear disruption of an accreting or merging white dwarf reaching the ~1.44 M☉ limit.',
      },
      {
        termSk: 'R-proces nukleosyntézy',
        termEn: 'r-Process Nucleosynthesis',
        defSk: 'Rýchle zachytávanie neutrónov pri výbuchoch supernov a najmä zrážkach neutrónových hviezd (kilonovách), tvoriace zlato, platinu či urán.',
        defEn: 'Rapid neutron-capture process in explosive events and neutron-star mergers (kilonovae) forging gold, platinum, and uranium.',
      },
    ],
    factsSk: [
      'Až 99 % celkovej uvoľnenej energie supernovy typu II neodnesie viditeľné svetlo, ale takmer neviditeľný prúd neutrín (potvrdené pri supernove SN 1987A).',
      'Krabia hmlovina (M1) v Býkovi je rozširujúci sa pozostatok historickej supernovy pozorovaného dňa 4. júla 1054 čínskymi astronómami.',
    ],
    factsEn: [
      'Nearly 99% of a core-collapse supernova’s energy escapes as neutrinos rather than optical light—verified directly by SN 1987A.',
      'The Crab Nebula (M1) is the expanding remnant of the supernova documented across Asia in 1054 CE.',
    ],
    taskSk: 'V Encyklopédii – Hmloviny vyhľadajte Krabiu hmlovinu (M1) a skontrolujte, ako rýchlo sa jej vlákna dodnes rozpínajú od výbuchu v roku 1054.',
    taskEn: 'Look up the Crab Nebula (M1) in the Encyclopedia and note how rapidly its filaments still expand from the 1054 CE blast.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'hmloviny',
      label: { sk: 'Pozrieť Krabiu hmlovinu M1', en: 'Open Nebulae Encyclopedia' },
    },
    summarySk: 'Supernovy Ia ničia biele trpaslíky pri 1,44 M☉, kým supernovy II ukončujú život obrov pri vzniku železného jadra.',
    summaryEn: 'Type Ia supernovae detonate white dwarfs near 1.44 M☉, whereas Type II blasts mark iron-core collapse in massive stars.',
    nextSk: 'V lekcii 49 nahliadneme do zhusteného popola po výbuchu supernovy II – k neutrónovým hviezdam a pulzarom.',
    nextEn: 'Next, Lesson 49 explores the bizarre ultra-dense remnant left behind by Type II blasts—neutron stars and pulsars.',
    quiz: [
      {
        qSk: 'Prečo zastaví fúzia v jadre hmotnej hviezdy práve pri prvku železo (Fe)?',
        qEn: 'Why does energy-producing nuclear fusion halt inside massive stars once an iron core builds up?',
        correctSk: 'Zlučovanie železa na ťažšie jadrá už energiu neuvoľňuje, naopak ju spotrebúva (endotermická reakcia)',
        correctEn: 'Fusing iron-56 absorbs energy rather than releasing it, removing outward thermal support',
        wrongSk: [
          'Železo vo vesmíre nepodlieha gravitácii',
          'Teplota klesne pod bod mrazu vody',
          'Atómy železa odletia do okolitých galaxií skôr, než sa stihne jadro zohriať',
        ],
        wrongEn: [
          'Iron nuclei experience zero gravity',
          'Core heat plunges below freezing',
          'Iron atoms evaporate cleanly before reaction',
        ],
        expSk: 'Jadrá železa a niklu majú najvyššiu väzbovú energiu na nukleón; ďalšia fúzia odoberá energiu a spúšťa kolaps.',
        expEn: 'Iron-56 sits at the peak of nuclear binding stability, so further fusion drains rather than supplies heat.',
      },
      {
        qSk: 'Čo spája supernovu typu Ia s meraním kozmologických vzdialeností a zrýchľovania rozpínania vesmíru?',
        qEn: 'Why are Type Ia supernovae prized cosmic standard candles for cosmology?',
        correctSk: 'Všetky vybuchujú pri podobnej kritickej hmotnosti (~1,44 M☉), takže dosahujú predvídateľnú vrcholnú svietivosť',
        correctEn: 'They detonate near a nearly uniform ~1.44 M☉ threshold, yielding a consistent calibratable peak brightness',
        wrongSk: [
          'Nastávajú výlučne raz za milión rokov v našej Slnečnej sústave',
          'Nikdy nezmenia svoj jas v priebehu času',
          'Nespôsobujú žiadne elektromagnetické žiarenie',
        ],
        wrongEn: [
          'They explode solely inside our Solar System',
          'Their light curves stay flat forever',
          'They emit zero electromagnetic photons',
        ],
        expSk: 'Jednotný spúšťací limit umožňuje po malej korekcii šírky svetelnej krivky spoľahlivo merať vzdialenosti miliárd svetelných rokov.',
        expEn: 'Standardizable peak luminosity enables accurate distance measurements across billions of light-years.',
      },
      {
        qSk: 'Aký druh žiarenia alebo častíc odnáša vyše 99 % energie pri kolapse jadra supernovy typu II?',
        qEn: 'Which carrier transports ~99% of the total energy released in a Type II core-collapse supernova?',
        correctSk: 'Neutrína vzniknuté zlúčením protónov a elektrónov na neutróny',
        correctEn: 'Floods of neutrinos produced during neutronization of the collapsing core',
        wrongSk: ['Modré viditeľné svetlo', 'Zvukové rázové vlny vo vákuu', 'Dlhé rádiové vlny'],
        wrongEn: ['Blue optical light', 'Vacuum sound booms', 'Long-wave radio signals'],
        expSk: 'V roku 1987 zachytili pozemné detektory príval neutrín z SN 1987A ešte pár hodín pred zjasnením optického svetla.',
        expEn: 'Detectors on Earth captured a neutrino burst from SN 1987A hours before visible brightening arrived.',
      },
    ],
  }),

  buildRichLesson({
    id: 49,
    courseId: 5,
    titleSk: 'Neutrónové hviezdy a pulzary',
    titleEn: 'Neutron Stars and Pulsars',
    introSk: 'Keď hmotnosť kolabujúceho jadra prelomí elektrónovú bariéru, protóny a elektróny sa spoja do čistých neutrónov a vytvoria guľu s priemerom len ~20 kilometrov.',
    introEn: 'When core collapse crushes past electron degeneracy, protons and electrons merge into neutrons, forming an atomic-density sphere barely ~20 km wide.',
    objectivesSk: [
      'Pochopiť vznik neutrónovej hviezdy, jej extrémnu hustotu (~10¹⁷ kg/m³) a tlak degenerovaných neutrónov.',
      'Vysvetliť „majákový efekt“ rýchlo rotujúcich zmagnetizovaných pulzarov a milisekundových pulzarov.',
      'Poznať medzu Tolmana-Oppenheimera-Volkoffa (TOV) oddeľujúcu neutrónové hviezdy od čiernych dier.',
    ],
    objectivesEn: [
      'Describe neutron-star densities (~10¹⁷ kg/m³) supported by neutron degeneracy and nuclear forces.',
      'Explain the lighthouse mechanism behind radio and X-ray pulsars.',
      'State the Tolman–Oppenheimer–Volkoff (TOV) mass ceiling leading to black hole collapse.',
    ],
    contentSk: `Po výbuchu supernovy hviezdy s počiatočnou hmotnosťou zhruba 8 až 20 M☉ zostáva v strede neutrónová hviezda. Gravitácia stlačila ~1,4 až 2,1 hmotnosti Slnka do gule širokej iba asi 20 kilometrov (veľkosť okresného mesta!). Protóny a elektróny splynuli tzv. inverzným beta rozpadom na neutróny; jeden kubický centimeter tejto hmoty váži na Zemi stovky miliónov ton.

Záchovom momentu hybnosti z pôvodnej obrej hviezdy sa drobný zvyšok roztočí na desiatky až stovky otáčok za sekundu a zosilní magnetické pole na miliardy tesla! Ak magnetická os nie je totožná s osou rotácie, zo siločiar nad pólmi tryskajú úzke zväzky rádiových alebo röntgenových vĺn. Keď lúč pri každej otáčke preletí smerom k Zemi, vnímame pravidelné impulzy – pulzar (prvý objavila Jocelyn Bell Burnellová v roku 1967). Nad tzv. TOV medzou (~2,2–2,3 M☉) už ani neutróny nezastavia pád a vznikne čierna diera.`,
    contentEn: `Massive stars (~8–20 M☉) end core collapse by packing ~1.4–2.1 solar masses into a city-sized ~20-km ball. Crushing electrons into protons creates neutron-rich nuclear matter so dense a sugar-cube volume weighs hundreds of millions of tons.

Angular momentum conservation spins newborn neutron stars tens to hundreds of times per second while concentrating colossal magnetic fields. Misaligned magnetic poles sweep narrow radio/X-ray beams like lighthouses—detected from Earth as cosmic pulses (pulsars, discovered by Jocelyn Bell Burnell in 1967). Above the ~2.2 M☉ Tolman–Oppenheimer–Volkoff limit, even neutron degeneracy fails, forming a black hole.`,
    uncertaintySk: 'Presný stav hmoty v najhlbšom jadre neutrónovej hviezdy (či obsahuje iba neutróny, alebo aj hyperóny či voľné kvarky) a presná hodnota medze TOV (odhadovaná na ~2,1–2,3 M☉) sú predmetom intenzívneho výskumu teleskopmi NICER a detektormi gravitačných vĺn LIGO/Virgo.',
    uncertaintyEn: 'The equation of state deep inside neutron-star cores (pure neutron matter vs. hyperons or deconfined quarks) and the exact TOV limit (~2.1–2.3 M☉) remain active research frontiers via NICER and LIGO/Virgo.',
    terms: [
      {
        termSk: 'Pulzar',
        termEn: 'Pulsar',
        defSk: 'Rýchlo rotujúca silne zmagnetizovaná neutrónová hviezda vysielajúca z magnetických pólov úzke lúče žiarenia ako vesmírny maják.',
        defEn: 'Rapidly spinning magnetized neutron star sweeping regular beams of radio or X-ray emission across space like a lighthouse.',
      },
      {
        termSk: 'Tolmanova-Oppenheimerova-Volkoffova (TOV) medza',
        termEn: 'TOV Mass Limit',
        defSk: 'Maximálna hmotnosť neutrónovej hviezdy (~2,2 M☉), nad ktorou sa zrúti do čiernej diery.',
        defEn: 'Upper mass threshold (~2.2 M☉) beyond which neutron degeneracy and nuclear forces fail to prevent black hole collapse.',
      },
    ],
    factsSk: [
      'Jocelyn Bell Burnellová v roku 1967 ako postgraduálna študentka objavila pravidelné rádiové impulzy pulzaru PSR B1919+21 s periódou 1,337 sekundy; spočiatku ich žartom označili ako LGM-1 (Little Green Men).',
      'Najrýchlejšie známy milisekundový pulzar PSR J1748-2446ad sa otočí okolo svojej osi neuveriteľných 716-krát za jedinú sekundu!',
    ],
    factsEn: [
      'Jocelyn Bell Burnell discovered the first radio pulsar (PSR B1919+21, pulsing every 1.337s) as a graduate student in 1967.',
      'The fastest-spinning known pulsar, PSR J1748-2446ad, rotates 716 times every single second.',
    ],
    taskSk: 'V Encyklopédii vyhľadajte pulzar v strede Krabej hmloviny (PSR B0531+21) a porovnajte jeho 33-milisekundovú periódu s rotáciou Slnka (~25 dní).',
    taskEn: 'Look up the Crab Pulsar (PSR B0531+21) in the Encyclopedia and compare its 33-millisecond spin period with the Sun’s 25-day spin.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'hviezdy',
      label: { sk: 'Pozrieť Neutrónové hviezdy', en: 'Open Stars Encyclopedia' },
    },
    summarySk: 'Neutrónové hviezdy dosahujú hustotu atómového jadra v 20 km priemere a z ich pólov blikajú presné lúče pulzarov.',
    summaryEn: 'Neutron stars pack solar masses into 20-km atomic-density spheres whose misaligned magnetic poles sweep out pulsar beams.',
    nextSk: 'V lekcii 50 prekročíme medzu TOV a spoznáme vznik stelárnych čiernych dier pri kolapse najhmotnejších obrov.',
    nextEn: 'In Lesson 50, we cross the TOV mass limit to follow the birth of stellar-mass black holes.',
    quiz: [
      {
        qSk: 'Prečo sa z rotujúcej neutrónovej hviezdy stane „pulzar“ vysielajúci presné rádiové impulzy smerom k Zemi?',
        qEn: 'Why do observers detect steady periodic radio pulses from a spinning neutron star (pulsar)?',
        correctSk: 'Úzke lúče žiarenia z naklonených magnetických pólov pri rýchlej rotácii opakovane prechádzajú naším smerom ako lúč majáka',
        correctEn: 'Twin beams emerging from tilted magnetic poles sweep repeatedly past Earth’s line of sight like a cosmic lighthouse',
        wrongSk: [
          'Hviezda sa každú sekundu nafukuje a zmršťuje o 1 000 km',
          'Planéty okolo nej pravidelne zakrývajú jej povrch',
          'Sú to umelé majáky vysielané z paluby ISS',
        ],
        wrongEn: [
          'The star physically inflates and shrinks 1,000 km per second',
          'Orbiting planets eclipse it hundreds of times per second',
          'They are radio beacons aboard Earth satellites',
        ],
        expSk: 'Pulzar v skutočnosti žiari nepretržite – „blikanie“ je čisto geometrický dôsledok toho, že lúč opakovane mieri na Zem a mimo nej.',
        expEn: 'Emission is continuous; regular pulses arise geometrically as the misaligned beam rotates across our line of sight.',
      },
      {
        qSk: 'Aký je približný fyzický priemer typickej neutrónovej hviezdy s hmotnosťou väčšou ako Slnko?',
        qEn: 'Roughly how wide is a typical neutron star packing >1.4 solar masses?',
        correctSk: 'Iba okolo 20 kilometrov (priemer menšieho mesta)',
        correctEn: 'Only around 20 kilometers across (the size of a city)',
        wrongSk: [
          'Približne 1 400 000 kilometrov (ako Slnko)',
          'Okolo 10 svetelných rokov',
          'Menej než 1 milimeter',
        ],
        wrongEn: [
          'About 1.4 million km (like the Sun)',
          'Roughly 10 light-years',
          'Under 1 millimeter',
        ],
        expSk: 'Celá hmotnosť 1,5 Slnka je stlačená na hustotu atómového jadra v polomere asi 10–12 km.',
        expEn: 'Nuclear-density compression crams >1.4 solar masses into a ~10–12 km radius sphere.',
      },
      {
        qSk: 'Čo zostáva dodnes neuzavretou otázkou modernej astrofyziky neutrónových hviezd?',
        qEn: 'What remains a major open scientific frontier regarding neutron stars?',
        correctSk: 'Presné zloženie a stavová rovnica hmoty v samotnom jadre (neutróny vs. voľné kvarky) a presná hodnota hranice TOV',
        correctEn: 'The exact core equation of state (pure neutrons vs. hyperons/deconfined quarks) and precise TOV mass ceiling',
        wrongSk: [
          'Či neutrónové hviezdy rýchlo rotujú',
          'Či ich v roku 1967 objavila Jocelyn Bell Burnellová',
          'Či sú menšie než bežné hviezdy hlavnej postupnosti',
        ],
        wrongEn: [
          'Whether neutron stars spin rapidly',
          'Whether Jocelyn Bell Burnell discovered pulsars in 1967',
          'Whether they are smaller than main-sequence stars',
        ],
        expSk: 'Vysokotlakový stav najhustejšej pozorovateľnej hmoty vo vesmíre nedokážeme napodobniť v pozemských urýchľovačoch.',
        expEn: 'Laboratory accelerators cannot replicate cold nuclear-plus pressures inside neutron-star cores directly.',
      },
    ],
  }),

  buildRichLesson({
    id: 50,
    courseId: 5,
    titleSk: 'Vznik stelárnych čiernych dier',
    titleEn: 'Formation of Stellar-Mass Black Holes',
    introSk: 'Keď pôvodná hviezda s hmotnosťou vyše ~20–25 Sĺnk skolabuje nad medzu TOV, žiadna známa sila vo vesmíre nezabráni vzniku čiernej diery.',
    introEn: 'When a >20–25 M☉ star collapses beyond the TOV limit, no known physical force halts implosion, birthing a stellar-mass black hole.',
    objectivesSk: [
      'Pochopiť finále hviezd s hmotnosťou nad 20–25 M☉ a prekročenie hranice TOV.',
      'Rozlíšiť stelárne čierne diery (~3–100 M☉) od supermasívnych čiernych dier v galaxiách.',
      'Vysvetliť detekciu röntgenových dvojhviezd (Cygnus X-1) a splynutí v LIGO.',
    ],
    objectivesEn: [
      'Trace stellar collapse beyond the TOV limit for progenitors exceeding ~20–25 M☉.',
      'Contrast stellar-mass black holes (~3–100 M☉) with supermassive galactic-core black holes.',
      'Describe how astronomers detect dark black holes via X-ray binaries (Cygnus X-1) and gravitational waves.',
    ],
    contentSk: `Pri hviezdach s počiatočnou hmotnosťou prevyšujúcou zhruba 20 až 25 hmotností Slnka (v závislosti od kovovosti a straty hmotnosti vetrom) má kolabujúce jadro po zániku hmotnosť nad hranicou TOV (~2,2–2,3 M☉). Keďže ani tlak degenerovaných neutrónov nedokáže udržať gravitačné zovretie, jadro sa nekontrolovateľne zrúti dovnútra až za vlastný Schwarzschildov polomer. Úniková rýchlosť prekročí rýchlosť svetla c a vzniká stelárna čierna diera (typicky ~5 až 50 M☉).

Ako nájdeme objekt, ktorý nevyžaruje žiadne vlastné svetlo?
1. Röntgenové dvojhviezdy (napr. Cygnus X-1): ak čierna diera strháva plyn zo susednej modrej obrej hviezdy, hmota špiráluje v akrečnom disku, kde sa trením zohreje na milióny kelvinov a prudko žiari röntgenovými lúčmi ešte pred pádom za horizont udalostí.
2. Gravitačné vlny (LIGO/Virgo/KAGRA): od roku 2015 detekujú priame zvlnenie časopriestoru pri zrážkach dvojíc stelárnych čiernych dier vzdialených miliardy svetelných rokov.`,
    contentEn: `For massive progenitors starting above ~20–25 M☉ (depending on metallicity and wind mass loss), the collapsing core exceeds the ~2.2 M☉ TOV limit. Neutron degeneracy collapses irreversibly inside the Schwarzschild radius, where escape velocity exceeds c, forming a stellar-mass black hole (~5–50 M☉).

Astronomers detect these invisible remnants two principal ways:
1. X-ray binaries (like Cygnus X-1): superheated gas stripped from a companion star spirals inward, emitting fierce X-rays before crossing the event horizon.
2. Gravitational waves (LIGO/Virgo/KAGRA): measuring sub-proton spacetime ripples emitted when binary stellar black holes inspiral and merge.`,
    terms: [
      {
        termSk: 'Stelárna čierna diera',
        termEn: 'Stellar-Mass Black Hole',
        defSk: 'Čierna diera s hmotnosťou zvyčajne 5 až niekoľko desiatok Sĺnk vzniknutá gravitačným kolapsom jadra veľmi hmotnej hviezdy.',
        defEn: 'Black hole typically ~5 to several dozen solar masses formed by core collapse of a very massive star.',
      },
      {
        termSk: 'Akrečný disk',
        termEn: 'Accretion Disk',
        defSk: 'Rýchlo rotujúci plochý disk plynu padajúceho k čiernej diere alebo neutrónovej hviezde, zohriaty vnútorným trením na röntgenové teploty.',
        defEn: 'Rapidly swirling disk of infalling plasma heated by internal viscosity to X-ray-emitting millions of degrees.',
      },
    ],
    factsSk: [
      'Stelárna čierna diera s hmotnosťou 10 Sĺnk má horizont udalostí široký iba 60 kilometrov (polomer ~30 km).',
      'Prvou potvrdenou kandidátskou čiernou dierou v histórii bol objekt Cygnus X-1 v Labuti začiatkom 70. rokov 20. storočia.',
    ],
    factsEn: [
      'A 10-solar-mass black hole has an event horizon only ~60 kilometers across (~30 km radius).',
      'Cygnus X-1 in Cygnus became the first widely confirmed stellar-mass black hole candidate in the early 1970s.',
    ],
    taskSk: 'V Encyklopédii – Čierne diery porovnajte stelárnu čiernu dieru Cygnus X-1 (~21 M☉) so supermasívnym obrom Sagittarius A* (~4,3 mil. M☉).',
    taskEn: 'Open Black Holes in the Encyclopedia and compare Cygnus X-1 (~21 M☉) against supermassive Sagittarius A* (~4.3 million M☉).',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'cierne-diery',
      label: { sk: 'Otvoriť sekciu Čierne diery', en: 'Open Black Holes' },
    },
    summarySk: 'Stelárne čierne diery vznikajú kolapsom jadier ťažších nad TOV hranicu a prezrádzajú sa akrečnými röntgenovými diskami a gravitačnými vlnami.',
    summaryEn: 'Stellar-mass black holes form when cores collapse past the TOV limit, revealing themselves via X-ray disks and gravitational waves.',
    nextSk: 'Po uzavretí životného cyklu hviezd nás v Kurze 6 čaká priamy zážitok v okulári – objekty hlbokého vesmíru (hmloviny a hviezdokopy).',
    nextEn: 'With stellar life cycles complete, Course 6 guides you into real deep-sky observing of nebulae and star clusters.',
    quiz: [
      {
        qSk: 'Prečo nevidíme samotnú čiernu dieru v optickom ďalekohľade, ale dokážeme ju pozorovať röntgenovými družicami v dvojhviezde?',
        qEn: 'Why are black holes optically invisible yet bright to X-ray telescopes in binary systems?',
        correctSk: 'Röntgenové žiarenie vyžaruje horúci plyn v okolitom akrečnom disku EŠTE PRED prekročením horizontu udalostí',
        correctEn: 'X-rays radiate from superheated infalling gas inside the accretion disk BEFORE it crosses the event horizon',
        wrongSk: [
          'Röntgenové lúče vyletia z vnútra singularity rýchlejšie než svetlo',
          'Susedná hviezda zmení čiernu dieru na biely diamant',
          'Horizont udalostí odráža iba röntgenové lúče',
        ],
        wrongEn: [
          'X-rays escape the singularity faster than light',
          'Companion stars turn the hole into glowing crystal',
          'Event horizons act as X-ray mirrors',
        ],
        expSk: 'Trenie v rýchlo sa točiacom disku zahreje plazmu na milióny kelvinov tesne nad horizontom, odkiaľ fotóny ešte uniknú.',
        expEn: 'Viscous friction heats spiraling plasma to millions of degrees outside the horizon where photons can still escape.',
      },
      {
        qSk: 'Aký je typický hmotnostný rozsah jednotlivých stelárnych čiernych dier vzniknutých kolapsom hmotnej hviezdy?',
        qEn: 'What is the typical mass range of stellar-mass black holes born from massive star collapse?',
        correctSk: 'Približne 5 až niekoľko desiatok hmotností Slnka',
        correctEn: 'Roughly 5 to a few dozen solar masses',
        wrongSk: ['Menej ako 1 hmotnosť Mesiaca', 'Vždy presne 10 miliárd Sĺnk', 'Medzi 0,1 a 0,8 M☉'],
        wrongEn: ['Less than one lunar mass', 'Always 10 billion solar masses', 'Between 0.1 and 0.8 solar masses'],
        expSk: 'Miliardy Sĺnk vážia supermasívne čierne diery v centrách galaxií; stelárne pozostatky hviezd majú typicky 5–100 M☉.',
        expEn: 'Billion-solar-mass monsters sit in galactic centers, whereas collapsed single stars weigh ~5–100 M☉.',
      },
      {
        qSk: 'Ktoré objekty sa najčastejšie spájajú s priamym meraním gravitačných vĺn detektormi LIGO a Virgo od roku 2015?',
        qEn: 'What cosmic events have LIGO and Virgo most frequently captured in gravitational waves since 2015?',
        correctSk: 'Splynutia dvojíc stelárnych čiernych dier a neutrónových hviezd',
        correctEn: 'Inspirals and mergers of binary stellar-mass black holes and neutron stars',
        wrongSk: [
          'Zrážky meteoritov s Mesiacom',
          'Slnečné erupcie triedy C',
          'Otočenie Zeme okolo vlastnej osi',
        ],
        wrongEn: [
          'Meteoroid impacts on Earth’s Moon',
          'C-class solar flares',
          'Earth’s daily axial spin',
        ],
        expSk: 'Prvá detekcia GW150914 zachytila splynutie dvoch stelárnych čiernych dier o hmotnostiach ~36 a ~29 Sĺnk.',
        expEn: 'The landmark GW150914 signal recorded two ~36 and ~29 M☉ stellar black holes spiraling together.',
      },
    ],
  }),

  // =========================================================================
  // KURZ 6: Hlboký vesmír (Lekcie 51 - 60)
  // =========================================================================
  buildRichLesson({
    id: 51,
    courseId: 6,
    titleSk: 'Úvod do deep-sky pozorovania',
    titleEn: 'Introduction to Deep-Sky Observing',
    introSk: 'Objekty hlbokého vesmíru (deep-sky objects – DSO) zahŕňajú všetko krásne mimo našej Slnečnej sústavy a jednotlivých hviezd: hmloviny, hviezdokopy a galaxie.',
    introEn: 'Deep-sky objects (DSOs) encompass everything beyond our Solar System and individual stars: nebulae, star clusters, and external galaxies.',
    objectivesSk: [
      'Pochopiť kategórie deep-sky objektov a význam plošného jasu (surface brightness) oproti celkovej magnitúde.',
      'Prispôsobiť plánovanie pozorovaní fáze Mesiaca (nov) a kvalite priezračnosti oblohy.',
      'Využiť bočné videnie a katalógy na prvé nájdenie jasných DSO v Bresser Spica 130/650 alebo triédri.',
    ],
    objectivesEn: [
      'Define major DSO categories and contrast surface brightness against integrated magnitude.',
      'Schedule deep-sky sessions around New Moon and sky transparency.',
      'Apply averted vision and finder charts to locate bright DSOs in binoculars or a 130 mm scope.',
    ],
    contentSk: `Pozorovanie objektov hlbokého vesmíru (DSO) sa zásadne líši od sledovania jasného Mesiaca alebo Jupitera. Zatiaľ čo planéty majú vysoký kontrast a znesú veľké zväčšenia (150×–200×), slabé hmloviny a galaxie vyžadujú tmavú bezmesačnú oblohu (okolo novu alebo pred východom Mesiaca), výbornú priezračnosť vzduchu, plnú 30-minútovú adaptáciu na tmu a skôr nižšie až stredné zväčšenie (30×–80×).

Zásadnou lekciou pre začiatočníkov je tzv. plošný jas (surface brightness): galaxia M33 v Trojuholníku má celkovú magnitúdu pomerne jasných +5,7 mag, no jej svetlo je rozmazané na obrovskú plochu štvornásobku priemeru Mesiaca – preto sa v meste úplne stratí, zatiaľ čo menšia guľová hviezdokopa M13 s rovnakou magnitúdou vynikne ostro ako diamant v prstenci.`,
    contentEn: `Deep-sky observing differs completely from planetary viewing. Bright planets welcome high magnifications (150×–200×), whereas faint nebulae and galaxies demand moonless dark skies near New Moon, transparent air, 30 minutes of dark adaptation, and lower-to-medium magnifications (30×–80×).

Crucial for beginners is surface brightness: M33 in Triangulum carries a relatively bright integrated magnitude (+5.7 mag), yet spreads that light across four Moon-widths—vanishing in urban skyglow—while compact globular cluster M13 shines sharply under identical integrated brightness.`,
    terms: [
      {
        termSk: 'Objekt hlbokého vesmíru (DSO)',
        termEn: 'Deep-Sky Object (DSO)',
        defSk: 'Hviezdokopy, difúzne/planetárne hmloviny a galaxie ležiace za hranicami Slnečnej sústavy mimo jednotlivých hviezd.',
        defEn: 'Star clusters, nebulae, and galaxies lying outside our Solar System beyond individual stars.',
      },
      {
        termSk: 'Plošný jas (Surface Brightness)',
        termEn: 'Surface Brightness',
        defSk: 'Jasnosť rozprestreného objektu na jednotku uhlovej plochy oblohy (napr. mag/arcmin²), rozhodujúca pre viditeľnosť galaxií.',
        defEn: 'Brightness distributed per unit solid angle (e.g., mag/arcsec²), critical for spotting extended galaxies and nebulae.',
      },
    ],
    factsSk: [
      'Nízke zväčšenie s väčšou výstupnou pupilou (napr. 25 mm okulár v 130/650 = 26×) poskytuje na rozľahlé hmloviny oveľa jasnejší obraz než prehnané zväčšenie.',
      'Jemné poklepanie na tubus ďalekohľadu niekedy pomôže periférnemu videniu zachytiť veľmi slabý fliačik galaxie, pretože ľudský zrak je citlivý na pohyb.',
    ],
    factsEn: [
      'Low magnification (e.g., 25 mm eyepiece in a 130/650 scope = 26×) concentrates wide-field nebulae much more clearly than excessive power.',
      'Human peripheral vision responds strongly to motion, so gently slewing the scope slightly often reveals threshold galaxies.',
    ],
    taskSk: 'V Plánovači pozorovaní vyfiltrujte zoznam jasných DSO pre dnešné ročné obdobie a skontrolujte aktuálnu fázu Mesiaca pred plánovaním výjazdu.',
    taskEn: 'Check seasonal DSO visibility and tonight’s lunar illumination phase inside the Observing Planner.',
    taskTarget: {
      page: 'pozorovanie-astrofotografia',
      observingSection: 'planovac',
      label: { sk: 'Otvoriť Plánovač DSO', en: 'Open Observing Planner' },
    },
    summarySk: 'Úspech pri DSO stojí na bezmesačnej tme, zvážení plošného jasu, adaptácii očí a správnom nízkom až strednom zväčšení.',
    summaryEn: 'Successful DSO viewing relies on moonless skies, surface brightness awareness, dark adaptation, and modest magnification.',
    nextSk: 'V lekcii 52 sa zameriame na jedny z najkrajších farebných cieľov hlbokého vesmíru – emisné hmloviny a oblasti H II.',
    nextEn: 'Next, Lesson 52 lights up deep space with emission nebulae and ionized H II regions.',
    quiz: [
      {
        qSk: 'Prečo býva galaxia M33 s celkovou jasnosťou +5,7 mag v ďalekohľade ťažšie viditeľná než hviezdokopa M13 s jasnosťou +5,8 mag?',
        qEn: 'Why is galaxy M33 (+5.7 mag) much harder to spot in light-polluted skies than cluster M13 (+5.8 mag)?',
        correctSk: 'M33 má svetlo rozptýlené po obrovskej ploche oblohy, takže jej plošný jas na štvorcovú minútu je veľmi nízky',
        correctEn: 'M33 spreads its total light over a huge sky area, resulting in much lower surface brightness per square arcminute',
        wrongSk: [
          'M33 vyžaruje výlučne röntgenové lúče',
          'M13 leží bližšie k Zemi než náš Mesiac',
          'Celková magnitúda galaxií je vždy záporné číslo',
        ],
        wrongEn: [
          'M33 emits exclusively X-rays',
          'M13 orbits closer than our Moon',
          'Galaxy magnitudes are always negative numbers',
        ],
        expSk: 'Plošný jas určuje kontrast objektu voči svetelnému pozadiu oblohy – rozptýlené galaxie trpia svetelným smogom najviac.',
        expEn: 'Surface brightness determines object contrast against sky background; diffuse face-on galaxies wash out quickly.',
      },
      {
        qSk: 'Ktoré obdobie lunárneho mesiaca je najvhodnejšie na pozorovanie slabých hmlovín a galaxií?',
        qEn: 'Which lunar phase window provides the best conditions for faint galaxies and nebulae?',
        correctSk: 'Okolo novu (keď Mesiac vôbec nesvieti na nočnej oblohe)',
        correctEn: 'Around New Moon when the sky remains dark and moonless all night',
        wrongSk: [
          'Presne počas splnu o polnoci',
          'Iba na pravé poludnie',
          'Fáza Mesiaca nemá žiadny vplyv na jas pozadia oblohy',
        ],
        wrongEn: [
          'During Full Moon around midnight',
          'Strictly at local noon',
          'Lunar phase has zero impact on sky brightness',
        ],
        expSk: 'Mesačné svetlo rozptýlené v atmosfére znižuje kontrast rovnako ako pouličné lampy veľkomesta.',
        expEn: 'Moonlight scattered across Earth’s atmosphere acts like natural light pollution, washing out faint DSOs.',
      },
      {
        qSk: 'Aké zväčšenie je zvyčajne najvhodnejšie na počiatočné vyhľadanie veľkej difúznej hmloviny ďalekohľadom 130/650?',
        qEn: 'Which magnification range usually works best when initially locating broad diffuse nebulae in a 130/650 scope?',
        correctSk: 'Nízke až stredné zväčšenie (napr. 25–45× so širokouhlým okulárom)',
        correctEn: 'Low to medium magnification (e.g., 25–45× with a wider-field eyepiece)',
        wrongSk: [
          'Extrémne planetárne zväčšenie 400×',
          'Žiadny okulár do výťahu nevkladáme',
          'Maximálne zväčšenie s troma Barlow šošovkami za sebou',
        ],
        wrongEn: [
          'Extreme 400× planetary power',
          'Removing the eyepiece entirely',
          'Stacking three Barlow lenses simultaneously',
        ],
        expSk: 'Široké zorné pole uľahčuje nájdenie objektu a udržuje jasnú výstupnú pupilu pre slabý kontrast.',
        expEn: 'Low power preserves a wide true field and bright exit pupil essential for spotting extended faint gas.',
      },
    ],
  }),

  buildRichLesson({
    id: 52,
    courseId: 6,
    titleSk: 'Emisné hmloviny a H II oblasti',
    titleEn: 'Emission Nebulae and H II Regions',
    introSk: 'Emisné hmloviny sú obrovské mraky ionizovaného vodíka žiariace vlastným svetlom vďaka ultrafialovému žiareniu horúcich mladých hviezd v ich vnútri.',
    introEn: 'Emission nebulae are vast glowing clouds of ionized hydrogen lit from within by fierce ultraviolet radiation from newborn O and B stars.',
    objectivesSk: [
      'Vysvetliť proces fotoionizácie a rekombinácie vodíka (H-alfa 656,3 nm) v oblastiach H II.',
      'Rozpoznať aj typické zelenomodré čiary dvakrát ionizovaného kyslíka [O III] (496 a 501 nm).',
      'Poznať najkrajšie príklady na našej oblohe: M42 v Orióne, M8 Lagúna a NGC 7000 Severná Amerika.',
    ],
    objectivesEn: [
      'Explain hydrogen photoionization and H-alpha (656.3 nm) recombination glow inside H II regions.',
      'Recognize doubly ionized oxygen [O III] (496 & 501 nm) emission key to visual viewing.',
      'Identify prime sky examples: Orion Nebula (M42), Lagoon (M8), and North America Nebula (NGC 7000).',
    ],
    contentSk: `Keď sa v molekulárnom oblaku zrodia extrémne horúce hviezdy spektrálnych tried O a B, zaplavia okolitý vodík tvrdým ultrafialovým žiarením. UV fotóny vytrhnú elektróny z atómov vodíka (ionizácia → oblasť H II). Keď sa voľné elektróny opäť spájajú s protónmi a skáču po energetických hladinách nadol, vyžarujú presné diskrétne spektrálne čiary – predovšetkým červenú H-alfa (656,3 nm), ktorá dominuje dlhoexpozičným astrofotografiám!

Pre ľudské oko adaptované na tmu je však dôležité prekvapenie: naše nočné tyčinky sú takmer slepé na červenú H-alfa! Preto emisné hmloviny ako M42 (Orión) či M8 (Lagúna) vidíme v ďalekohľade očami ako striebristozelené alebo sivozelené závoje – oko totiž zachytáva najmä silné modrozelené čiary dvakrát ionizovaného kyslíka [O III] (495,9 a 500,7 nm) a modrozelenú H-beta (486,1 nm).`,
    contentEn: `Hot newborn O and B stars flood nearby hydrogen clouds with ionizing UV photons, stripping electrons to carve glowing H II regions. When protons recapture electrons cascading downward, they emit crisp spectral lines—especially crimson H-alpha (656.3 nm) dominating astrophotography.

Visually, however, dark-adapted human rod cells barely detect deep red H-alpha. Through a telescope eyepiece, Orion (M42) and Lagoon (M8) appear eerie silvery-green or blue-gray because human night vision peaks right on doubly ionized oxygen [O III] (500.7 nm) and H-beta (486.1 nm).`,
    terms: [
      {
        termSk: 'Oblasť H II',
        termEn: 'H II Region',
        defSk: 'Oblak prevažne ionizovaného vodíka (astrofyzikálne označenie H II; neutrálny vodík je H I) osvetlený mladými horúcimi hviezdami.',
        defEn: 'Cloud of ionized hydrogen plasma (H II, distinct from neutral H I) energized by young O and B stars.',
      },
      {
        termSk: 'Emisná čiara [O III]',
        termEn: '[O III] Emission Line',
        defSk: 'Modrozelené žiarenie dvakrát ionizovaného kyslíka (496 a 501 nm), ktoré dáva emisným a planetárnym hmlovinám najvyšší vizuálny kontrast.',
        defEn: 'Teal-green emission from doubly ionized oxygen (496 & 501 nm) providing maximum visual contrast in telescopes.',
      },
    ],
    factsSk: [
      'Hmlovina Orión (M42) vo vzdialenosti ~1 344 svetelných rokov je najbližšia oblasť zrodu hmotných hviezd k Zemi a za jasnej zimnej noci ju rozoznáte aj voľným okom ako hmlistý meč pod pásom Orióna.',
      'Prídavný symbol H II neznamená molekulu vodíka H₂, ale jedenkrát ionizovaný vodík (stratený jediný elektrón).',
    ],
    factsEn: [
      'At ~1,344 light-years away, the Orion Nebula (M42) is our closest massive star-forming region—visible to the naked eye below Orion’s Belt.',
      'In spectroscopic notation, H II indicates singly ionized atomic hydrogen rather than the H₂ molecule.',
    ],
    taskSk: 'V sekcii Encyklopédia – Hmloviny porovnajte spektrálnu fotografiu hmloviny M42 (červená H-alfa) s popisom toho, čo reálne vidíte v okulári ďalekohľadu.',
    taskEn: 'Check M42 in the Nebulae Encyclopedia to contrast deep-red H-alpha camera captures with what the dark-adapted eye perceives.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'hmloviny',
      label: { sk: 'Pozrieť M42 a H II oblasti', en: 'Open Nebulae Encyclopedia' },
    },
    summarySk: 'Emisné hmloviny svietia ionizovaným vodíkom a kyslíkom napájaným UV svetlom mladých horúcich hviezd.',
    summaryEn: 'Emission nebulae glow with ionized hydrogen and oxygen fluorescence energized by hot young stars.',
    nextSk: 'V lekcii 53 spoznáme hmloviny, ktoré nesvietia vlastnou ionizáciou, ale svetlo buď odrážajú, alebo úplne tienia.',
    nextEn: 'Next, Lesson 53 explores nebulae that shine by scattered starlight or block stars completely—reflection and dark nebulae.',
    quiz: [
      {
        qSk: 'Prečo ľudské oko v okulári nevidí emisnú hmlovinu M42 v Orióne jasne ružovočervenú ako na dlhých fotografiách, ale skôr striebristozelenú?',
        qEn: 'Why does Orion (M42) look pale greenish-silver rather than bright pink-red when viewed visually through an eyepiece?',
        correctSk: 'Tyčinky adaptovaného oka nevidia hlbokú červenú H-alfa (656 nm) a reagujú najmä na zelenomodré čiary [O III] a H-beta',
        correctEn: 'Dark-adapted rod cells barely detect 656 nm red H-alpha and peak instead in teal [O III] and H-beta light',
        wrongSk: [
          'Červené svetlo nedokáže prejsť cez zrkadlový ďalekohľad',
          'Fotoaparáty si červenú farbu vždy vymýšľajú umelo bez fyzického zdroja',
          'Hmlovina je cez deň červená a v noci zelená',
        ],
        wrongEn: [
          'Red light cannot bounce off aluminum telescope mirrors',
          'Cameras fabricate red artificially with zero physical H-alpha flux',
          'The nebula changes chemical elements each evening',
        ],
        expSk: 'Snímače fotoaparátov zachytia H-alfa bez únavy, zatiaľ čo naše tyčinky majú maximum citlivosti okolo 507 nm (presne pri [O III]).',
        expEn: 'Camera sensors record 656 nm H-alpha effectively, while dark-adapted rod sensitivity peaks around ~507 nm.',
      },
      {
        qSk: 'Čo vyvoláva ionizáciu plynu v oblastiach H II, aby mohli vôbec žiariť vlastným svetlom?',
        qEn: 'What energy source ionizes hydrogen gas inside H II emission nebulae?',
        correctSk: 'Tvrdé ultrafialové žiarenie z nedávno zrodených horúcich hviezd triedy O a B vnútri hmloviny',
        correctEn: 'Intense ultraviolet radiation emitted by newborn hot O- and B-type stars embedded inside the cloud',
        wrongSk: [
          'Odrazené svetlo nášho Mesiaca',
          'Zemské magnetické pole',
          'Ohrev od prelietajúcich komét',
        ],
        wrongEn: [
          'Reflected moonlight from our Solar System',
          'Earth’s magnetotail',
          'Frictional heating from passing comets',
        ],
        expSk: 'Iba najhorúcejšie hviezdy produkujú dostatok ionizujúcich UV fotónov s energiou nad 13,6 eV.',
        expEn: 'Only scorching O and B stars generate abundant ionizing UV photons exceeding 13.6 eV.',
      },
      {
        qSk: 'Čo v astrofyzikálnej terminológii presne označuje zápis „H II“?',
        qEn: 'What does the astrophysical notation “H II” strictly indicate?',
        correctSk: 'Jedenkrát ionizovaný atómový vodík (protóny bez elektrónu)',
        correctEn: 'Singly ionized atomic hydrogen gas (free protons and electrons)',
        wrongSk: [
          'Pevný zamrznutý vodíkový ľad',
          'Druhý izotop hélia',
          'Diatomickú molekulu vody H₂O',
        ],
        wrongEn: [
          'Frozen hydrogen snow',
          'A heavy helium isotope',
          'Molecular water vapor H₂O',
        ],
        expSk: 'Rímske I znamená neutrálny atóm, II jedenkrát ionizovaný (a H₂ je molekulárny vodík).',
        expEn: 'Roman numeral I marks neutral atoms, II marks singly ionized plasma (distinct from molecular H₂).',
      },
    ],
  }),

  buildRichLesson({
    id: 53,
    courseId: 6,
    titleSk: 'Reflexné a temné absorpčné hmloviny',
    titleEn: 'Reflection and Dark Absorption Nebulae',
    introSk: 'Tam, kde hviezdy nie sú dosť horúce na ionizáciu plynu, jemný prach buď rozptyľuje ich svetlo do modra (reflexné), alebo tvorí atramentové siluety (temné hmloviny).',
    introEn: 'Where nearby stars lack ionizing UV, fine cosmic dust either scatters starlight a serene blue (reflection) or carves ink-black silhouettes (dark nebulae).',
    objectivesSk: [
      'Vysvetliť modrú farbu reflexných hmlovín (napr. Plejády M45) rozptylom na prachu.',
      'Pochopiť temné absorpčné hmloviny (Konská hlava, Uhoľné vrece) a dôvod, prečo na ne nezaberajú úzkopásmové hmlovinové filtre!',
      'Spojiť prítomnosť tmavých prachových pásov s infračervenými oknami prieniku.',
    ],
    objectivesEn: [
      'Explain the blue tint of reflection nebulae (like M45 Pleiades) via wavelength-dependent dust scattering.',
      'Understand dark absorption nebulae (Horsehead, Coalsack) and why narrowband nebula filters fail on them.',
      'Connect dark dust obscuration with infrared penetration.',
    ],
    contentSk: `Nie každá hmlovina vytvára vlastné čiary žiarenia. Ak sa v prachovom oblaku nachádzajú menej horúce hviezdy (napr. triedy B3–A, ako v hviezdokope Plejády M45), nedokážu vodík ionizovať. Namiesto toho mikroskopické zrniečka kremičitanového a uhlíkového prachu rozptyľujú prichádzajúce hviezdne svetlo. Keďže modré krátkovlnné svetlo sa rozptyľuje oveľa účinnejšie než červené (podobný princíp ako naša modrá obloha), reflexné hmloviny bývajú sfarbené do jasnej modrej (napr. NGC 1435 okolo Merope či M78).

Ak za hustým chladným prachovým oblakom žiaden blízky zdroj nesvieti, prach pôsobí ako nepriehľadná clona pohlcujúca svetlo hviezd v pozadí – vzniká temná absorpčná hmlovina (Konská hlava B33, Veľká trhlina v Mliečnej ceste). Veľmi dôležitá praktická rada: Úzkopásmové UHC a O III filtre na reflexné ani temné hmloviny NEFUNGUJÚ – blokujú spojité svetlo prachu a obraz len zhoršia!`,
    contentEn: `When nearby stars lack harsh UV (such as cooler B/A stars in the Pleiades, M45), surrounding dust grains simply scatter starlight rather than ionizing hydrogen. Because dust scatters short blue photons far more efficiently than red, reflection nebulae like the Merope Nebula glow pale blue.

Without nearby illumination, dense cold dust blocks background starlight completely as a dark absorption nebula—such as Barnard 33 (the Horsehead) or the Milky Way’s Great Rift. Crucial practical rule: Narrowband UHC and [O III] filters do NOT help on reflection or dark nebulae, because continuum starlight gets dimmed just like skyglow!`,
    terms: [
      {
        termSk: 'Reflexná hmlovina',
        termEn: 'Reflection Nebula',
        defSk: 'Prachový mrak odrážajúci a rozptyľujúci svetlo blízkych hviezd, typicky s výrazne modrým spektrom (napr. okolo Plejád M45).',
        defEn: 'Dust cloud reflecting and preferentially scattering nearby starlight into blue hues (e.g., around the Pleiades M45).',
      },
      {
        termSk: 'Temná absorpčná hmlovina (Bokova globula)',
        termEn: 'Dark Absorption Nebula',
        defSk: 'Hustý oblak prachu a molekulárneho plynu pohlcujúci svetlo vzdialených hviezd v pozadí a tvoriaci tmavé siluety (napr. Konská hlava).',
        defEn: 'Dense cloud of cold dust and molecular gas silhouetting darkly against richer starry or nebular backgrounds (e.g., Horsehead).',
      },
    ],
    factsSk: [
      'Temné hmloviny po celej Mliečnej ceste katalogizoval v roku 1919 americký astronóm Edward Emerson Barnard – nesú označenie B (napr. B33 je Konská hlava).',
      'Slávny závoj okolo Plejád M45 nie je pozostatkom zrodu Plejád, ale náhodný medzihviezdny prachový oblak, ktorým hviezdokopa práve prelieta.',
    ],
    factsEn: [
      'E. E. Barnard cataloged hundreds of dark nebulae in 1919—including B33 (the Horsehead Nebula).',
      'The blue reflection veil around the Pleiades is actually an unrelated interstellar dust cloud the cluster happens to be passing through.',
    ],
    taskSk: 'V Encyklopédii – Hmloviny porovnajte snímku reflexnej hmloviny v Plejádach (M45) s temným oblakom Konskej hlavy (Barnard 33).',
    taskEn: 'Contrast the blue Pleiades reflection veils (M45) with the dark Horsehead silhouette (B33) in the Nebulae Encyclopedia.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaCategory: 'hmloviny',
      label: { sk: 'Pozrieť Reflexné a temné hmloviny', en: 'Open Nebulae Encyclopedia' },
    },
    summarySk: 'Reflexné hmloviny rozptyľujú svetlo do modra, kým temné pohlcujú pozadie; obe vyžadujú tmavú oblohu bez úzkopásmových filtrov.',
    summaryEn: 'Reflection nebulae scatter blue starlight while dark nebulae obscure backgrounds; both require dark skies without emission filters.',
    nextSk: 'V lekcii 54 sa pozrieme na pestré umierajúce bubliny hviezd podobných Slnku – planetárne hmloviny.',
    nextEn: 'Next, Lesson 54 explores the delicate, short-lived glowing shells of dying Sun-like stars—planetary nebulae.',
    quiz: [
      {
        qSk: 'Prečo má väčšina reflexných hmlovín (napr. závoj v Plejádach) charakteristickú modrú farbu?',
        qEn: 'Why do most reflection nebulae (like the veil around the Pleiades) glow blue?',
        correctSk: 'Prachové zrniečka rozptyľujú krátkovlnné modré svetlo oveľa silnejšie než červené',
        correctEn: 'Interstellar dust grains scatter short-wavelength blue light much more efficiently than red light',
        wrongSk: [
          'Tieto hmloviny horia pri teplote 50 000 K ionizáciou',
          'Obsahujú tekutý oceán modrého metánu',
          'Modrá farba vzniká až vo vnútri okulára',
        ],
        wrongEn: [
          'They glow at 50,000 K from fusion',
          'Liquid methane oceans fill the nebula',
          'Blue color originates inside glass eyepieces',
        ],
        expSk: 'Rovnako ako pozemská atmosféra rozptyľuje modrú zo slnečných lúčov, vesmírny prach preferenčne odráža modré fotóny.',
        expEn: 'Dust grains scatter shorter blue wavelengths strongly, producing a blue continuous reflection spectrum.',
      },
      {
        qSk: 'Prečo na pozorovanie reflexných a temných hmlovín NEPOMÁHA hmlovinový filter O III ani UHC?',
        qEn: 'Why do narrowband [O III] and UHC filters FAIL to improve reflection or dark nebulae?',
        correctSk: 'Tieto hmloviny nevyžarujú úzke emisné čiary [O III]/H-beta, ale odrážajú alebo tienia spojité svetlo hviezd, ktoré filter stlmí tiež',
        correctEn: 'They emit no narrow [O III]/H-beta emission lines; they reflect or block broadband starlight that the filter also attenuates',
        wrongSk: [
          'O III filtre sú určené iba pre pozorovanie Slnka',
          'Temné hmloviny neexistujú mimo fotografie',
          'Filter by zrkadlo rozbil na polovicu',
        ],
        wrongEn: [
          '[O III] filters are solely solar filters',
          'Dark nebulae vanish at night',
          'Filters invert gravity inside telescopes',
        ],
        expSk: 'Pre reflexné hmloviny a galaxie je jedinou cestou tmavá bezmesačná obloha a čistá optika bez úzkych emisných filtrov.',
        expEn: 'Broadband continuum targets demand pure dark skies without narrowband filtering.',
      },
      {
        qSk: 'Čo vytvára ostrý tvar konskej hlavy pri známej hmlovine B33 v Orióne?',
        qEn: 'What physically forms the famous silhouette of the Horsehead Nebula (Barnard 33)?',
        correctSk: 'Hustý nepriesvitný oblak chladného prachu a plynu pred žiarivou červenou emisnou hmlovinou v pozadí',
        correctEn: 'A dense opaque column of cold dust and gas silhouetted against a bright crimson emission nebula behind it',
        wrongSk: [
          'Tieň planéty Jupiter na oblohe',
          'Diera v konštrukcii vesmíru bez hviezd',
          'Vyhasnutý biely trpaslík veľký 200 svetelných rokov',
        ],
        wrongEn: [
          'Jupiter’s distant shadow',
          'An empty cosmic void devoid of gas',
          'A white dwarf 200 light-years wide',
        ],
        expSk: 'V temných hmlovinách v skutočnosti nie je menej hmoty, ale naopak veľa hustého prachu blokujúceho vzdialenejšie svetlo.',
        expEn: 'Dark nebulae are not empty holes; they are dense dust curtains shielding background light.',
      },
    ],
  }),

  buildRichLesson({
    id: 54,
    courseId: 6,
    titleSk: 'Planetárne hmloviny – zánik hviezd ako Slnko',
    titleEn: 'Planetary Nebulae – Death Shrouds of Sun-Like Stars',
    introSk: 'Planetárne hmloviny nemajú nič spoločné s planétami – sú to pominuteľné žiarivé obálky odvrhnuté umierajúcimi hviezdami strednej hmotnosti.',
    introEn: 'Planetary nebulae have nothing to do with planets; they are fleeting luminous gas shells shed by dying Sun-like stars.',
    objectivesSk: [
      'Pochopiť historický dôvod zavádzajúceho názvu „planetárna hmlovina“ (William Herschel).',
      'Vysvetliť úlohu centrálneho horúceho bieleho trpaslíka (>30 000–100 000 K) pri rozžiarení obálky.',
      'Nájsť v ďalekohľade prstencovú M57 v Lýre a Činku M27 v Líške.',
    ],
    objectivesEn: [
      'Explain why William Herschel coined the misnomer “planetary nebula.”',
      'Describe how an exposed hot white dwarf (>30,000–100,000 K) ionizes the expanding gas shell.',
      'Locate showcase targets M57 (Ring) and M27 (Dumbbell) visually.',
    ],
    contentSk: `Keď William Herschel v 18. storočí pozoroval malé okrúhle hmloviny ako M27 (Činka) či M57 (Prstencová v Lýre), v jeho malých ďalekohľadoch pripomínali bledozelené kotúčiky novoobjaveného Uránu – preto im dal názov „planetárne hmloviny“. Z hľadiska astrofyziky však s planétami nesúvisia: vznikajú na samom sklonku života hviezd podobných Slnku (0,8 až 8 M☉).

Keď červený obor na konci fázy AGB odhodí svoju vonkajšiu atmosféru rýchlosťou 15–30 km/s, v strede zostane obnažené horúce jadro (budúci biely trpaslík) s teplotou 30 000 až 150 000 K. Jeho intenzívne ultrafialové žiarenie rozžiari unikajúci plyn v jasných čiarach [O III], vodíka a dusíka. Ide o veľmi krátku kozmickú etapu: už po 10 000 až 50 000 rokoch sa obálka rozplynie do medzihviezdneho priestoru a zostane len chladnúci biely trpaslík.`,
    contentEn: `When William Herschel observed small round nebulae like M57 (Ring) and M27 (Dumbbell) in the 1780s, their pale greenish disks resembled the newly discovered planet Uranus—earning the historical name “planetary nebula.” Physically, they mark the death shroud of 0.8–8 M☉ stars.

As a late AGB giant expels its outer envelope at 15–30 km/s, the exposed hot core (30,000–150,000 K) floods the expanding shell with UV photons, exciting vivid [O III] and hydrogen glow. Planetary nebulae fade rapidly after merely ~10,000–50,000 years as gas disperses into the galaxy.`,
    terms: [
      {
        termSk: 'Planetárna hmlovina',
        termEn: 'Planetary Nebula',
        defSk: 'Expandujúca svietivá plynná obálka odvrhnutá umierajúcim červeným obrom (0,8–8 M☉) a ionizovaná centrálnym bielym trpaslíkom.',
        defEn: 'Expanding glowing shell of ionized gas shed by a dying intermediate-mass star, energized by its exposed white dwarf.',
      },
      {
        termSk: 'M57 (Prstencová hmlovina)',
        termEn: 'M57 (Ring Nebula)',
        defSk: 'Ikonická planetárna hmlovina v letnom súhvezdí Lýra vzdialená ~2 500 ly, ľahko viditeľná aj menším ďalekohľadom.',
        defEn: 'Iconic summer planetary nebula in Lyra (~2,500 ly away), appearing as a crisp smoke ring in modest telescopes.',
      },
    ],
    factsSk: [
      'Známe planetárne hmloviny žijú z kozmického hľadiska len žmurknutie oka – asi 20 000 rokov (pre porovnanie: život Slnka trvá 10 000 000 000 rokov).',
      'Prstencová M57 ani Činka M27 nie sú ploché prstence, ale zrejme trojrozmerné sudovité alebo bipolárne štruktúry v pohľade takmer pozdĺž osi.',
    ],
    factsEn: [
      'Planetary nebulae last only ~20,000 years—less than 0.001% of a Sun-like star’s full lifetime.',
      'Rather than flat rings, M57 and M27 are 3D barrel-shaped or bipolar cavities viewed near their symmetry axes.',
    ],
    taskSk: 'V sekcii Obloha dnes – Galaxie a hmloviny nájdite letnú polohu Prstencovej hmloviny M57 medzi hviezdami Sulafat a Sheliak v Lýre.',
    taskEn: 'Locate summer target M57 (Ring Nebula) midway between Sulafat and Sheliak in Lyra via Sky Tonight.',
    taskTarget: {
      page: 'aktualne-na-oblohe',
      skySection: 'galaxie-hmloviny',
      label: { sk: 'Pozrieť Hmloviny na oblohe', en: 'Open Galaxies & Nebulae' },
    },
    summarySk: 'Planetárne hmloviny sú krátkodobé ionizované obálky umierajúcich hviezd typu Slnka okolo ich horúceho jadra.',
    summaryEn: 'Planetary nebulae are fleeting ionized gas shells glowing around newly exposed hot white-dwarf cores.',
    nextSk: 'V lekcii 55 prejdeme od plynných hmlovín k zoskupeniam stoviek mladých hviezd – otvoreným hviezdokopám.',
    nextEn: 'In Lesson 55, we move from gas shells to starry sibling clusters—open star clusters in spiral arms.',
    quiz: [
      {
        qSk: 'Aký je skutočný astronomický pôvod „planetárnych hmlovín“ ako M57 v Lýre alebo M27 Činka?',
        qEn: 'What actually creates a “planetary nebula” such as M57 or M27?',
        correctSk: 'Rozpínajúca sa plynová obálka odvrhnutá na konci života hviezdy podobnej Slnku okolo horúceho bieleho trpaslíka',
        correctEn: 'An expanding gas envelope shed by a dying Sun-like star illuminated by its exposed hot white dwarf core',
        wrongSk: [
          'Zrážka planét Jupiter a Saturn v hmlovine',
          'Mladá protoplanetárna sústava pred zrodom planét',
          'Výbuch supernovy typu Ia po prekročení 1,44 M☉',
        ],
        wrongEn: [
          'Collisions among giant planets',
          'Newborn protoplanetary rings forming planets',
          'Type Ia white-dwarf detonations',
        ],
        expSk: 'Názov je len historický omyl z 18. storočia kvôli okrúhlemu tvaru pripomínajúcemu planétu Urán.',
        expEn: 'The term is an 18th-century misnomer coined because their rounded disks resembled Uranus.',
      },
      {
        qSk: 'Čo dodáva energiu, aby plyn planetárnej hmloviny žiaril zeleným svetlom [O III] a vodíkom?',
        qEn: 'What powers the glowing [O III] and hydrogen light of a planetary nebula?',
        correctSk: 'Ultrafialové žiarenie obnaženého extrémne horúceho centrálneho bieleho trpaslíka (30 000 – 150 000 K)',
        correctEn: 'Intense UV radiation from the exposed ultra-hot central white dwarf core (30,000–150,000 K)',
        wrongSk: [
          'Svetlo nášho Slnka zo vzdialenosti 1 AU',
          'Horenie kyslíka s metánom v plynnej obálke',
          'Tlak mesačných prílivov',
        ],
        wrongEn: [
          'Sunlight arriving from 1 AU',
          'Methane combustion in space',
          'Lunar tidal friction',
        ],
        expSk: 'Vysoká teplota obnaženého jadra vyžaruje hojné UV fotóny ionizujúce rozpínajúci sa oblak plynu.',
        expEn: 'Extreme UV output from the hot degenerate core ionizes the expanding gas shell.',
      },
      {
        qSk: 'Približne ako dlho zostáva planetárna hmlovina viditeľná, než sa jej plyn natrvalo rozptýli?',
        qEn: 'Roughly how long does a planetary nebula survive before dispersing into interstellar space?',
        correctSk: 'Približne 10 000 až 50 000 rokov (kozmické mrknutie oka)',
        correctEn: 'Only around 10,000 to 50,000 years (a cosmic blink)',
        wrongSk: ['Vyše 10 miliárd rokov', 'Menej než 3 týždne', 'Presne 100 miliónov rokov'],
        wrongEn: ['Over 10 billion years', 'Under 3 weeks', 'Exactly 100 million years'],
        expSk: 'Plyn letí rýchlosťou ~20 km/s do prázdneho priestoru a rýchlo redne pod hranicu ionizácie a viditeľnosti.',
        expEn: 'Expanding at ~20 km/s, the shell rapidly thins and fades within tens of millennia.',
      },
    ],
  }),

  buildRichLesson({
    id: 55,
    courseId: 6,
    titleSk: 'Otvorené hviezdokopy v špirálových ramenách',
    titleEn: 'Open Star Clusters in Galactic Spiral Arms',
    introSk: 'Otvorené hviezdokopy sú voľne viazané zoskupenia niekoľkých desiatok až tisícov mladých hviezd narodených zo spoločného molekulárneho oblaku.',
    introEn: 'Open clusters are loosely bound families of dozens to a few thousand young sibling stars born from the same molecular cloud.',
    objectivesSk: [
      'Charakterizovať vek, chemické zloženie (Populácia I) a polohu otvorených hviezdokôp v disku galaxie.',
      'Vysvetliť postupné gravitačné rozpadanie otvorených hviezdokôp v priebehu stoviek miliónov rokov.',
      'Poznať najkrajšie ciele pre triéder i Bresser Spica 130/650: Plejády M45, Hyády, Dvojitá hviezdokopa v Perzeovi a M44 Jasličky.',
    ],
    objectivesEn: [
      'Describe Population I metallicity, young ages, and galactic-disk distribution of open clusters.',
      'Explain why galactic tidal forces disperse open clusters within a few hundred million years.',
      'Locate classic binocular and small-scope clusters: Pleiades (M45), Hyades, Double Cluster, and Beehive (M44).',
    ],
    contentSk: `Po rozfúkaní zvyšného plynu z hviezdnej pôrodnice zostávajú novorodené hviezdy spolu ako otvorená (galaktická) hviezdokopa. Sústreďujú sa v špirálových ramenách disku Mliečnej cesty, patria k mladej hviezdnej populácii I bohatej na ťažšie prvky (kovy) a mávajú vek od niekoľkých miliónov po zhruba miliardu rokov (napr. Plejády ~115 mil. rokov, Hyády ~625 mil. rokov).

Pretože obsahujú spravidla len sto až pár tisíc hviezd, ich vzájomná gravitačná väzba je slabá. Pri obiehaní okolo centra galaxie ich gravitačné slapy Mliečnej cesty a prelety okolo obrovských molekulárnych oblakov postupne roztrhajú – hviezdy sa rozchádzajú do disku. Aj naše Slnko sa pravdepodobne zrodilo pred 4,6 miliardy rokov v podobnej otvorenej hviezdokope, ktorej súrodenci sa dávno rozptýlili po galaxii.`,
    contentEn: `Once stellar winds clear birth gas away, young sibling stars emerge as an open star cluster. Concentrated inside the Milky Way’s spiral disk, open clusters contain Population I metal-rich stars typically millions to a few hundred million years old (e.g., Pleiades ~115 Myr; Hyades ~625 Myr).

Because open clusters hold only tens to a few thousand stars, mutual gravity is weak: galactic tidal forces and encounters with molecular clouds gradually unbind and disperse them into the field—just as our Sun’s birth siblings scattered billions of years ago.`,
    terms: [
      {
        termSk: 'Otvorená hviezdokopa',
        termEn: 'Open Star Cluster',
        defSk: 'Voľne viazaná skupina desiatok až tisícov mladých hviezd (Populácia I) rovnakého veku a zloženia v rovine disku galaxie.',
        defEn: 'Loosely bound group of tens to thousands of young metal-rich stars sharing a birth cloud inside a galactic disk.',
      },
      {
        termSk: 'Bod obratu (Turn-off point)',
        termEn: 'Main-Sequence Turn-Off',
        defSk: 'Miesto na H-R diagrame hviezdokopy, kde najhmotnejšie hviezdy opúšťajú hlavnú postupnosť – umožňuje presne určiť vek celej kopy.',
        defEn: 'Point on a cluster’s H–R diagram where its heaviest remaining main-sequence stars turn off into giants, revealing cluster age.',
      },
    ],
    factsSk: [
      'Dvojitá hviezdokopa NGC 869 a NGC 884 v Perzeovi leží vo vzdialenosti ~7 500 svetelných rokov a v triédri pôsobí ako dva trblietavé drahokamy.',
      'Všetky hviezdy v jednej otvorenej hviezdokope vznikli z rovnakého oblaku, preto majú totožný vek, rovnaké počiatočné zloženie a skoro totožnú vzdialenosť – ideálne prírodné laboratórium pre testovanie vývoja hviezd.',
    ],
    factsEn: [
      'The Double Cluster (NGC 869 & NGC 884) in Perseus spans ~7,500 ly away and sparkles gloriously through low-power binoculars.',
      'Because cluster members share age, distance, and starting composition, they act as prime laboratories for stellar evolution.',
    ],
    taskSk: 'V sekcii Obloha dnes – Hviezdokopy overte viditeľnosť Plejád (M45), Jasličiek (M44) alebo Dvojitej hviezdokopy v Perzeovi a odhadnite rozdiel v počte hviezd voľným okom vs. triédrom.',
    taskEn: 'Check Sky Tonight – Star Clusters for Pleiades (M45), Beehive (M44), or Perseus Double Cluster and compare naked-eye vs. binocular views.',
    taskTarget: {
      page: 'aktualne-na-oblohe',
      skySection: 'hviezdokopy',
      label: { sk: 'Pozrieť Hviezdokopy na oblohe', en: 'Open Star Clusters' },
    },
    summarySk: 'Otvorené hviezdokopy spájajú mladé súrodenecké hviezdy v špirálových ramenách, kým ich nerozptýlia galaktické slapy.',
    summaryEn: 'Open clusters host young disk siblings bound loosely together until galactic tides gradually disperse them.',
    nextSk: 'V lekcii 56 spoznáme ich starobylých, husto natlačených príbuzných mimo roviny disku – guľové hviezdokopy.',
    nextEn: 'Next, Lesson 56 rises above the galactic disk to meet ancient, densely packed globular clusters.',
    quiz: [
      {
        qSk: 'Kde v našej Mliečnej ceste sa nachádza drvivá väčšina otvorených hviezdokôp?',
        qEn: 'Where inside the Milky Way do nearly all open star clusters reside?',
        correctSk: 'V rovine galaktického disku a špirálových ramenách bohatých na plyn',
        correctEn: 'Inside the gas-rich galactic disk and spiral arms',
        wrongSk: [
          'Vo sférickom hale vysoko nad a pod diskom',
          'Iba vnútri obežnej dráhy Zeme',
          'Výhradne v supermasívnej čiernej diere',
        ],
        wrongEn: [
          'High inside the outer spherical galactic halo',
          'Inside Earth’s orbit',
          'Solely inside Sagittarius A*',
        ],
        expSk: 'Nové otvorené hviezdokopy vznikajú tam, kde sú husté molekulárne oblaky – teda priamo v rovine disku.',
        expEn: 'Because they require dense molecular gas to form, open clusters hug the galactic disk.',
      },
      {
        qSk: 'Prečo sa otvorené hviezdokopy po niekoľkých stovkách miliónov rokov zvyčajne rozpadnú?',
        qEn: 'Why do most open star clusters break apart after a few hundred million years?',
        correctSk: 'Majú málo hviezd na slabú gravitáciu, preto ich roztrhajú slapové sily galaxie a blízke molekulárne oblaky',
        correctEn: 'Low total mass gives weak gravity, allowing galactic tides and passing clouds to strip stars away',
        wrongSk: [
          'Všetky hviezdy naraz vybuchnú po 10 rokoch',
          'Čierne diery pohltia každú druhú hviezdu',
          'Hviezdy zastavia svoj pohyb v priestore',
        ],
        wrongEn: [
          'Every star explodes within 10 years',
          'Black holes consume half the stars instantly',
          'Stars freeze motionless in space',
        ],
        expSk: 'Slabá celková hmotnosť neudrží hviezdy pohromade proti ťahu hustého okolia galaktického disku.',
        expEn: 'Tidal encounters inside the crowded galactic plane disperse open clusters into field stars.',
      },
      {
        qSk: 'Ako astronómovia veľmi presne určia vek celej hviezdokopy z jej H-R diagramu?',
        qEn: 'How can astronomers read a star cluster’s age accurately off its H–R diagram?',
        correctSk: 'Podľa „bodu obratu“ (turn-off point) – najhmotnejších hviezd, ktoré práve opúšťajú hlavnú postupnosť',
        correctEn: 'From the main-sequence turn-off point showing the heaviest stars currently evolving into giants',
        wrongSk: [
          'Spočítaním planét okolo najmenšej hviezdy',
          'Zmeraním vzdialenosti od Mesiaca',
          'Podľa počtu slnečných škvŕn na Polárke',
        ],
        wrongEn: [
          'Counting moons around the faintest dwarf',
          'Measuring lunar distance',
          'Tallying sunspots on Polaris',
        ],
        expSk: 'Keďže poznáme dĺžku života jednotlivých hmotností na hlavnej postupnosti, bod obratu funguje ako presné hodiny.',
        expEn: 'Because stellar lifetimes depend strictly on mass, the brightest remaining main-sequence stars timestamp the entire cluster.',
      },
    ],
  }),

  buildRichLesson({
    id: 56,
    courseId: 6,
    titleSk: 'Guľové hviezdokopy – najstaršie objekty galaxie',
    titleEn: 'Globular Clusters – Ancient Relics of the Galaxy',
    introSk: 'Guľové hviezdokopy sú tesné guľové zhluky stoviek tisíc až miliónov starých hviezd v hale galaxie – mnohé staršie než 12 miliárd rokov.',
    introEn: 'Globular clusters are tight spherical swarms of hundreds of thousands of ancient stars orbiting in galactic halos—many older than 12 billion years.',
    objectivesSk: [
      'Porovnať guľové hviezdokopy (halo, Populácia II, 100 000+ hviezd, vek 11–13 mld. rokov) s otvorenými.',
      'Vysvetliť prečo guľové kopy odolávajú rozpadu miliardy rokov a prečo majú nízky podiel ťažkých prvkov.',
      'Pripraviť si pozorovanie slávnej M13 v Herkulovi a M3 či M5 v ďalekohľade.',
    ],
    objectivesEn: [
      'Contrast globular clusters (halo orbits, Population II, 10⁵–10⁶ stars, 11–13 Gyr old) against open clusters.',
      'Explain how strong self-gravity preserves globular clusters over cosmic time and why they lack heavy metals.',
      'Prepare telescopic observations of M13 in Hercules, M3, and M5.',
    ],
    contentSk: `Ak namierite Bresser Spica 130/650 na Veľkú guľovú hviezdokopu v Herkulovi (M13), uvidíte v strede okulára žiarivú guľu tisícok jemných hviezdnych bodov – ako vysypaný cukor na čiernom zamate. Na rozdiel od mladých otvorených kôp obiehajú guľové hviezdokopy vysoko vo sférickom hale mimo roviny disku (okolo ~150 známych okolo Mliečnej cesty).

Každá guľová kopa združuje 100 000 až vyše milióna hviezd natlačených v priestore s priemerom len ~100 svetelných rokov! Práve obrovská gravitačná väzba im umožnila prežiť pohromade vyše 11 až 13 miliárd rokov (vznikli v úplných začiatkoch galaxií). Preto sa v nich nachádzajú prastaré hviezdy Populácie II chudobné na ťažké prvky (kovy) – tie sa ešte nestihli vyprodukovať predchádzajúcimi generáciami supernov – a všetky hmotné modré hviezdy už dávno vyhasli (až na tzv. modrých opozdilcov zo zrážok hviezd).`,
    contentEn: `Aiming a 130 mm telescope at M13 in Hercules reveals a dazzling ball of countless pinpoint stars packed like diamond dust on black velvet. Roughly 150 known globular clusters orbit our Milky Way in a vast spherical halo above and below the dusty disk.

Packing 100,000 to over a million stars inside ~100 light-years gives globulars enormous self-gravity, keeping them bound for 11–13 billion years. Formed in the infant universe, their Population II stars are metal-poor—born before later generations of supernovae enriched galactic gas—and all short-lived massive blue stars have long since evolved off the main sequence (except collisional “blue stragglers”).`,
    terms: [
      {
        termSk: 'Guľová hviezdokopa',
        termEn: 'Globular Cluster',
        defSk: 'Hustá guľovitá gravitačná koncentrácia 100 000 až vyše milióna prastarých hviezd (Populácia II) obiehajúca v hale galaxie.',
        defEn: 'Dense spherical swarm of 100,000 to >1 million ancient metal-poor stars orbiting inside a galaxy’s halo.',
      },
      {
        termSk: 'Hviezdna populácia II',
        termEn: 'Population II Stars',
        defSk: 'Veľmi staré hviezdy s nízkym obsahom ťažkých prvkov (kovov), narodené v ranných dejinách vesmíru pred obohatením plynného disku.',
        defEn: 'Ancient low-metallicity stars forged early in cosmic history before extensive supernova heavy-element enrichment.',
      },
    ],
    factsSk: [
      'Najväčšou guľovou hviezdokopou Mliečnej cesty je Omega Centauri (južná obloha) s odhadom 10 miliónov hviezd – astronómovia sa domnievajú, že môže ísť o odtrhnuté jadro dávnej trpasličej galaxie.',
      'V hustom jadre guľovej hviezdokopy ležia hviezdy v priemere desaťkrát bližšie k sebe než hviezdy v okolí Slnka – nočná obloha na hypotetickej planéte vnútri M13 by bola zaplavená tisíckami jasných hviezd bez skutočnej tmy.',
    ],
    factsEn: [
      'Omega Centauri holds roughly 10 million stars and may actually be the stripped nuclear core of a swallowed dwarf galaxy.',
      'Near a globular cluster’s dense core, neighboring stars crowd together dramatically closer than around the Sun.',
    ],
    taskSk: 'V sekcii Hviezdokopy alebo Encyklopédia vyhľadajte M13 v Herkulovi a naplánujte si jej vyhľadanie na hranici pravej strany „lichobežníka“ Herkula.',
    taskEn: 'Locate M13 along the western side of the Hercules Keystone in Sky Tonight – Star Clusters and note its best viewing season.',
    taskTarget: {
      page: 'aktualne-na-oblohe',
      skySection: 'hviezdokopy',
      label: { sk: 'Pozrieť M13 v Hviezdokopách', en: 'Open Star Clusters' },
    },
    summarySk: 'Guľové hviezdokopy sú prastaré gravitačné trezory Populácie II s vekom 11–13 miliárd rokov v galaktickom hale.',
    summaryEn: 'Globular clusters are 11–13-billion-year-old Population II vaults orbiting high in the galactic halo.',
    nextSk: 'V lekcii 57 spoznáme najslávnejší zoznam pre amatérskych pozorovateľov, ktorý zjednotil M13, M42, M45 aj M31 – Messierov katalóg.',
    nextEn: 'Next, Lesson 57 explores astronomy’s most famous observing checklist connecting M1, M13, M31, M42, and M45—the Messier Catalog.',
    quiz: [
      {
        qSk: 'Prečo obsahujú hviezdy v guľových hviezdokopách omnoho menej ťažkých prvkov (železa, kyslíka) ako mladé hviezdy v otvorených kopách?',
        qEn: 'Why are stars in globular clusters far poorer in heavy elements than stars in young open clusters?',
        correctSk: 'Vznikli veľmi skoro po Veľkom tresku (pred 11–13 mld. rokov), keď vesmír obsahoval zatiaľ takmer iba vodík a hélium',
        correctEn: 'They formed 11–13 billion years ago early in cosmic history before generations of supernovae seeded galaxies with heavy metals',
        wrongSk: [
          'Ťažké prvky sa v guľových kopách rozpadli na vodík',
          'Majú nižšiu gravitáciu než Mars',
          'Nachádzajú sa príliš ďaleko od slnečného vetra',
        ],
        wrongEn: [
          'Heavy elements decayed back into hydrogen',
          'Their gravity repels iron atoms',
          'They lie too far from the Sun’s solar wind',
        ],
        expSk: 'Medzihviezdny plyn bol v čase ich zrodu chudobný na „kovy“; dnešné mladé otvorené kopy už vznikajú z recyklovaného obohateného materiálu.',
        expEn: 'Ancient gas retained primordial H/He composition, whereas recent disk clouds contain recycled supernova ashes.',
      },
      {
        qSk: 'Čo umožnilo guľovým hviezdokopám prežiť pohromade vyše 12 miliárd rokov, kým otvorené kopy sa rozpadnú?',
        qEn: 'What enabled globular clusters to remain intact for over 12 billion years while open clusters dissolve?',
        correctSk: 'Obrovský počet hviezd (100 000 až 1 000 000+) vytvára veľmi silnú vlastnú gravitáciu a obiehajú mimo hustého disku',
        correctEn: 'Massive stellar populations (10⁵–10⁶+ stars) generate strong self-gravity on halo orbits away from dense disk clouds',
        wrongSk: [
          'Sú zaliate v pevnom ľade',
          'Obiehajú okolo našej Zeme',
          'Neobsahujú žiadne pohybujúce sa hviezdy',
        ],
        wrongEn: [
          'They are frozen inside solid nitrogen ice',
          'They orbit Earth closely',
          'Their stars are completely motionless',
        ],
        expSk: 'Vysoká celková hmotnosť a dráhy nad a pod rušným galaktickým diskom ich chránia pred rýchlym roztrhaním.',
        expEn: 'High binding energy and quiet halo orbits shield them from frequent disk tidal disruption.',
      },
      {
        qSk: 'V ktorom letnom súhvezdí nájdete jednu z najkrajších guľových hviezdokôp severnej oblohy – objekt M13?',
        qEn: 'In which summer constellation do observers locate the bright northern globular cluster M13?',
        correctSk: 'V súhvezdí Herkules (Hercules)',
        correctEn: 'Hercules',
        wrongSk: ['V Južnom kríži', 'V Orióne', 'V Malom psovi'],
        wrongEn: ['Crux (Southern Cross)', 'Orion', 'Canis Minor'],
        expSk: 'Veľká guľová hviezdokopa v Herkulovi (M13) je klenotom letnej a neskorej jarnej oblohy nad Arnutovcami.',
        expEn: 'M13 in Hercules sits high overhead on late spring and summer nights across Slovakia.',
      },
    ],
  }),

  buildRichLesson({
    id: 57,
    courseId: 6,
    titleSk: 'Messierov katalóg 110 objektov',
    titleEn: 'The 110-Object Messier Catalog',
    introSk: 'Paradox dejín astronómie: Charles Messier zostavil svoj slávny zoznam ako čiernu listinu „falošných poplachov“, ktoré ho rušili pri hľadaní komét.',
    introEn: 'In a famous twist of astronomical history, Charles Messier built his celebrated catalog as a list of “nuisance fuzzies” to ignore while hunting comets.',
    objectivesSk: [
      'Poznať pôvod a účel Messierovho zoznamu M1 až M110 (1774–1781, neskôr doplnený).',
      'Priradiť kľúčové objekty k ich kategóriám (M1 pozostatok supernovy, M13 guľová, M31 galaxia, M42 hmlovina, M45 otvorená, M57 planetárna).',
      'Pochopiť jarný „Messierov maratón“ a jeho príčinu na oblohe.',
    ],
    objectivesEn: [
      'Understand why comet hunter Charles Messier compiled M1–M110.',
      'Classify iconic landmarks: M1 (SNR), M13 (globular), M31 (galaxy), M42 (emission), M45 (open cluster), M57 (planetary).',
      'Explain what makes the spring “Messier Marathon” possible in March/April.',
    ],
    contentSk: `Koncom 18. storočia bolo hľadanie nových komét najprestížnejšou súťažou medzi astronómami. Francúzsky lovec komét Charles Messier sa však opakovane sklamal, keď v hmlovom fliačiku v ďalekohľade namiesto pohybujúcej sa kométy našiel nehybný stály objekt na oblohe. V roku 1774 preto publikoval prvých 45 takýchto „nežiaducich“ objektov počnúc Krabiou hmlovinou M1, aby ušetril čas sebe aj kolegom – postupne katalóg narástol na 103 a s moderným doplnením historických poznámok na 110 položiek (M1 až M110).

Dnes kométy hľadajú automatické prehliadky, no z Messierovej „čiernej listiny“ sa stal najmilovanejší zoznam najjasnejších pokladov severnej oblohy pre amatérske ďalekohľady! V marci/apríli za novu je zo strednej Európy dokonca možné vidieť takmer všetkých 110 objektov za jedinú noc od súmraku do úsvitu – tento pozorovací sviatok sa volá Messierov maratón.`,
    contentEn: `In late-18th-century Paris, Charles Messier hunted comets professionally. Repeatedly tricked by stationary blurry patches that failed to drift against background stars, he compiled a “do-not-confuse” catalog beginning with M1 (the Crab Nebula). With historical addenda by Pierre Méchain and modern scholars, the final Messier list totals 110 entries (M1–M110).

Ironically, Messier’s nuisance list became amateur astronomy’s premier trophy checklist of northern deep-sky highlights. Around March New Moon, observers can even try spotting all 110 objects in one dusk-to-dawn Messier Marathon.`,
    terms: [
      {
        termSk: 'Messierov katalóg (M1–M110)',
        termEn: 'Messier Catalog (M1–M110)',
        defSk: 'Zoznam 110 najjasnejších hmlovín, hviezdokôp a galaxií viditeľných zo severnej pologule zostavený v 18. storočí.',
        defEn: 'Classic catalog of 110 bright northern-sky clusters, nebulae, and galaxies compiled originally to avoid mistaking them for comets.',
      },
      {
        termSk: 'Messierov maratón',
        termEn: 'Messier Marathon',
        defSk: 'Jarná pozorovacia výzva (koniec marca – začiatok apríla), keď je za jedinú bezmesačnú noc možné postupne odpozorovať všetkých 110 objektov M.',
        defEn: 'Annual late-March / early-April challenge to visually observe all 110 Messier objects in a single moonless night.',
      },
    ],
    factsSk: [
      'Messierov katalóg obsahuje zástupcu takmer každého typu objektu hlbokého vesmíru: galaxie (40), guľové hviezdokopy (29), otvorené hviezdokopy (27), difúzne hmloviny (7), planetárne hmloviny (4), pozostatok supernovy (1 – M1), hviezdny mrak (M24) a dvojhviezdu (M40).',
      'M40 (Winnecke 4) je jediná optická dvojhviezda v zozname – Messier ju zapísal, keď overoval staršiu chybnú správu iného astronóma o hmlovine.',
    ],
    factsEn: [
      'The catalog spans 40 galaxies, 29 globular clusters, 27 open clusters, 7 diffuse nebulae, 4 planetary nebulae, 1 supernova remnant (M1), 1 star cloud (M24), and 1 double star (M40).',
      'Because Messier observed from Paris (~49° N—identical latitude to Slovakia!), every single Messier object clears Slovakia’s horizon.',
    ],
    taskSk: 'V Katalógu sekcie Pozorovanie a astrofotografia si vyberte aspoň 3 objekty Messier podľa aktuálneho ročného obdobia a uložte si ich do svojho prvého pozorovacieho plánu.',
    taskEn: 'Pick 3 seasonal Messier highlights from the Deep-Sky Catalog under Observing & Astrophotography for your personal checklist.',
    taskTarget: {
      page: 'pozorovanie-astrofotografia',
      observingSection: 'katalog',
      label: { sk: 'Otvoriť Katalóg objektov', en: 'Open Observing Catalog' },
    },
    summarySk: 'Messierov katalóg (M1–M110) zo zoznamu falošných komét prerástol do najlepšieho sprievodcu jasných objektov zo zemepisnej šírky Slovenska.',
    summaryEn: 'Originally built to avoid false comets from ~49° N Paris, M1–M110 remains the gold-standard beginner deep-sky tour.',
    nextSk: 'Keď amatér ovládne 110 objektov M, čakajú ho v lekcii 58 desaťtisíce ďalších objektov v katalógoch NGC a IC.',
    nextEn: 'Once you master the 110 Messier highlights, Lesson 58 unlocks tens of thousands more in the NGC and IC catalogs.',
    quiz: [
      {
        qSk: 'Aký bol pôvodný dôvod, prečo Charles Messier v 18. storočí zostavil svoj katalóg objektov M1–M110?',
        qEn: 'Why did Charles Messier originally compile his catalog of M-objects?',
        correctSk: 'Aby si astronómovia neplietli nehybné hmloviny a hviezdokopy s novoobjavenými kométami',
        correctEn: 'To keep comet hunters from mistaking stationary nebulae and clusters for newly discovered comets',
        wrongSk: [
          'Chcel zmapovať miesta na pristátie kozmických rakiet',
          'Vytváral prvý katalóg exoplanét v našej galaxii',
          'Chcel dokázať, že galaxie ležia v atmosfére Zeme',
        ],
        wrongEn: [
          'To chart landing sites for rockets',
          'To catalog nearby rocky exoplanets',
          'To prove galaxies floated inside Earth’s clouds',
        ],
        expSk: 'Messier hľadal pohybujúce sa kométy a potreboval referenčný zoznam stálych hmlistých cieľov, ktoré nemá zmysel sledovať noc po noci.',
        expEn: 'Messier wanted a reference blacklist of fixed fuzzy objects so comet hunters could focus on moving targets.',
      },
      {
        qSk: 'Ktorý z nasledujúcich známych objektov Messierovho katalógu je v skutočnosti samostatná veľká galaxia?',
        qEn: 'Which famous Messier entry is actually a massive external spiral galaxy?',
        correctSk: 'M31 (Galaxia Andromeda)',
        correctEn: 'M31 (the Andromeda Galaxy)',
        wrongSk: ['M45 (Plejády)', 'M13 (Herkules)', 'M42 (Orión)'],
        wrongEn: ['M45 (Pleiades)', 'M13 (Hercules)', 'M42 (Orion)'],
        expSk: 'M45 je otvorená hviezdokopa, M13 guľová hviezdokopa a M42 emisná hmlovina v našej Mliečnej ceste; M31 je vzdialená 2,54 mil. ly.',
        expEn: 'M45 is an open cluster, M13 a globular, and M42 a Milky Way nebula; M31 is a 2.54-Mly galaxy.',
      },
      {
        qSk: 'Prečo môžeme všetkých 110 Messierových objektov pozorovať priamo aj zo Slovenska (Arnutovce ~49° s. š.)?',
        qEn: 'Why are all 110 Messier objects observable from Slovakia (~49° N)?',
        correctSk: 'Charles Messier pozoroval z Paríža na takmer identickej zemepisnej šírke (~48,8° s. š.)',
        correctEn: 'Messier observed from Paris at ~48.8° N—almost the identical latitude as Slovakia',
        wrongSk: [
          'Pretože všetkých 110 objektov leží presne v zenite nad Tatrami',
          'Pretože Zem rotuje iba na severnej pologuli',
          'Pretože najjužnejšie objekty M majú deklináciu +85°',
        ],
        wrongEn: [
          'All 110 stand permanently in the zenith',
          'Earth spins exclusively in the Northern Hemisphere',
          'Every M object sits above +85° declination',
        ],
        expSk: 'Zhoda zemepisnej šírky Paríža a Slovenska zaručuje, že každý objekt zo zápisov Messiera vyjde nad náš obzor.',
        expEn: 'Sharing Paris’s ~49° N latitude guarantees every single Messier entry clears Slovakia’s southern horizon.',
      },
    ],
  }),

  buildRichLesson({
    id: 58,
    courseId: 6,
    titleSk: 'Katalógy New General Catalogue (NGC) a IC',
    titleEn: 'The New General Catalogue (NGC) and IC',
    introSk: 'Kým Messier zapísal 110 najjasnejších cieľov, kompilácia NGC a jej dodatky IC otvárajú dvere k vyše 13 000 galaxiám, hviezdokopám a hmlovinám po celej oblohe.',
    introEn: 'While Messier highlighted 110 bright gems, the NGC and IC supplements map over 13,000 galaxies, clusters, and nebulae across both hemispheres.',
    objectivesSk: [
      'Poznať vznik a rozsah katalógov NGC (7 840 objektov, J. L. E. Dreyer 1888) a IC (5 386 objektov).',
      'Rozlíšiť moderné databázy (PGC, Abell, Arp, Caldwell) od klasického NGC.',
      'Čítať číselné poradie NGC podľa súradnice rektascenzie RA (0h–24h).',
    ],
    objectivesEn: [
      'Understand the compilation and scope of NGC (7,840 entries, Dreyer 1888) and IC (5,386 entries).',
      'Distinguish specialized modern catalogs (PGC, Abell, Arp, Caldwell) from NGC.',
      'Interpret why NGC numbering tracks ascending Right Ascension from 0h to 24h.',
    ],
    contentSk: `Po ére Messiera preskúmali britskí astronómovia William Herschel, jeho sestra Caroline a syn John Herschel celú severnú i južnú oblohu ďalekohľadmi s veľkým priemerom. V roku 1888 dánsko-írsky astronóm John Louis Emil Dreyer spojil a očistil všetky dovtedajšie zápisy do monumentálneho New General Catalogue of Nebulae and Clusters of Stars (NGC), ktorý pokrýva 7 840 objektov (NGC 1 až NGC 7840). Neskôr pridal dva dodatky Index Catalogue (IC I a II) s ďalšími 5 386 objektmi.

Skvelou pomôckou pre pozorovateľa je zoradenie NGC: objekty sú v ňom usporiadané vzostupne podľa rektascenzie (pre epochu 1860)! Napríklad NGC 1 leží okolo 00h RA, zatiaľ čo objekty z letnej a jesennej Labute či Vodnára okolo NGC 6800–7700. Niektoré položky NGC (napr. Dvojitá hviezdokopa NGC 869/884 či Riasová hmlovina NGC 6960/6992) Messier vynechal, hoci sú v 130 mm ďalekohľade nádherné.`,
    contentEn: `Following Messier, William, Caroline, and John Herschel systematically swept both hemispheres with large reflectors. In 1888, J. L. E. Dreyer consolidated those observations into the New General Catalogue (NGC 1–7840), later adding two Index Catalogues (IC 1–5386).

Handily for skywatchers, NGC numbers run sequentially by 1860 Right Ascension: low numbers sit near 0h RA while numbers near 7000 lie around 20h–22h RA. Many stunning targets absent from Messier—including the Perseus Double Cluster (NGC 869/884) and the Veil Nebula (NGC 6960/6992)—shine vividly under dark rural skies.`,
    terms: [
      {
        termSk: 'New General Catalogue (NGC)',
        termEn: 'New General Catalogue (NGC)',
        defSk: 'Klasický celooblohový astronomický katalóg 7 840 objektov hlbokého vesmíru zostavený J. L. E. Dreyerom v roku 1888.',
        defEn: 'Foundational all-sky catalog of 7,840 deep-sky objects compiled by J. L. E. Dreyer in 1888.',
      },
      {
        termSk: 'Caldwellov katalóg (C1–C109)',
        termEn: 'Caldwell Catalog (C1–C109)',
        defSk: 'Moderný amatérsky doplnok Messiera zostavený Patrickom Mooreom zo 109 jasných objektov (zväčša NGC/IC), ktoré Messier nezaradil.',
        defEn: 'Modern 109-object amateur complement compiled by Patrick Moore showcasing bright NGC/IC targets Messier missed.',
      },
    ],
    factsSk: [
      'Až takmer 80 % všetkých položiek katalógu NGC tvoria vzdialené galaxie mimo Mliečnej cesty – v 19. storočí ich však stále volali „špirálové hmloviny“ až do objavu E. Hubbla v 20. rokoch.',
      'Moderné revízie ako RNGC a projekt Steinicke RNGC/IC dodnes dočisťujú historické duplicity a nesprávne súradnice z 19. storočia.',
    ],
    factsEn: [
      'Nearly 80% of all NGC entries are external galaxies—though 19th-century astronomers called them “spiral nebulae” until Hubble proved otherwise.',
      'Modern revisions like the Steinicke NGC/IC project preserve accurate cross-identifications for every 19th-century entry.',
    ],
    taskSk: 'V Astronomickom atlase Encyklopédie vyhľadajte dvojicu NGC objektov, ktoré chýbajú v Messierovom zozname (napr. NGC 869 a NGC 7000), a pozrite si ich súradnice RA.',
    taskEn: 'Look up non-Messier NGC gems like NGC 869 and NGC 7000 in the Astronomical Atlas and check their sequential RA ordering.',
    taskTarget: {
      page: 'encyklopedia',
      encyclopediaHubMode: 'atlas',
      label: { sk: 'Pozrieť objekty NGC v Atlase', en: 'Explore NGC in Atlas' },
    },
    summarySk: 'Katalógy NGC a IC rozširujú pozorovací obzor za 110 objektov M na viac než 13 000 objektov zoradených podľa RA.',
    summaryEn: 'The NGC and IC catalogs expand deep-sky exploration beyond Messier to over 13,000 targets ordered by Right Ascension.',
    nextSk: 'Aby sme mnohé slabé NGC hmloviny uvideli kontrastne aj cez svetelný závoj, v lekcii 59 preskúmame úzkopásmové hmlovinové filtre.',
    nextEn: 'To coax contrast out of faint NGC emission shells, Lesson 59 explains how narrowband nebula filters work.',
    quiz: [
      {
        qSk: 'Aký systém zoradenia použil J. L. E. Dreyer pri číslovaní objektov od NGC 1 po NGC 7840?',
        qEn: 'What ordering system assigns numbers from NGC 1 up to NGC 7840?',
        correctSk: 'Vzostupné poradie podľa rektascenzie (RA) objektov od 0h po 24h (pre epochu 1860)',
        correctEn: 'Ascending Right Ascension (RA) from 0h through 24h (referenced to epoch 1860)',
        wrongSk: [
          'Podľa abecedného mena súhvezdia v slovenčine',
          'Od najjasnejšej magnitúdy po najslabšiu',
          'Náhodne podľa dátumu tlače v roku 1888',
        ],
        wrongEn: [
          'Alphabetically by constellation name',
          'Brightest magnitude down to faintest',
          'Randomly as observations arrived by mail',
        ],
        expSk: 'Číslo NGC teda okamžite napovie, v ktorej hodinovej zóne oblohy sa objekt zhruba nachádza.',
        expEn: 'Knowing an NGC number immediately reveals roughly which RA hour strip on the sky holds the target.',
      },
      {
        qSk: 'Aký typ objektov tvorí v katalógu NGC približne 80 % všetkých položiek?',
        qEn: 'Which class of deep-sky objects accounts for nearly 80% of all NGC catalog entries?',
        correctSk: 'Vzdialené galaxie',
        correctEn: 'External galaxies',
        wrongSk: ['Kométy Slnečnej sústavy', 'Planetárne hmloviny', 'Mesiace Jupitera'],
        wrongEn: ['Solar System comets', 'Planetary nebulae', 'Jovian satellites'],
        expSk: 'Veľké ďalekohľady rodiny Herschelcov zachytili tisíce slabých „špirálových hmlovín“, ktoré dnes poznáme ako galaxie.',
        expEn: 'The Herschels swept up thousands of faint galaxies long before their extragalactic nature was confirmed.',
      },
      {
        qSk: 'Čím sa vyznačujú doplnkové objekty označené skratkou „IC“ (Index Catalogue)?',
        qEn: 'What are objects designated with the prefix “IC” (Index Catalogue)?',
        correctSk: 'Dodatkové dva zoznamy (5 386 objektov), ktoré Dreyer vydal po roku 1888 najmä vďaka nástupu prvých astrofotografií',
        correctEn: 'Two supplementary lists totaling 5,386 objects published after 1888, fueled heavily by early astrophotography',
        wrongSk: [
          'Katalóg výhradne umelých družíc okolo Zeme',
          'Zoznam objektov viditeľných len za denného svetla',
          'Katalóg najjasnejších hviezd v Orióne',
        ],
        wrongEn: [
          'Catalog of artificial Earth satellites',
          'Objects visible exclusively at noon',
          'List of bright Orion stars',
        ],
        expSk: 'Koncom 19. storočia fotografické platne odhalili slabé hmloviny ako Pelikán (IC 5070) či Plamienok, ktoré predošlé okom kreslené prehliadky nevideli.',
        expEn: 'Long-exposure dry plates revealed faint nebulae like IC 5070 (Pelican) missed in earlier visual sweeps.',
      },
    ],
  }),

  buildRichLesson({
    id: 59,
    courseId: 6,
    titleSk: 'Ako fungujú hmlovinové a svetelné filtre',
    titleEn: 'How Nebula and Light-Pollution Filters Work',
    introSk: 'Filter nedokáže objekt zosilniť – dokáže však nekompromisne odrezať rušivé svetlo oblohy a prepustiť iba konkrétne vlnové dĺžky hmloviny.',
    introEn: 'An optical filter never amplifies starlight—instead, it sharply blocks interfering skyglow while transmitting specific emission wavelengths.',
    objectivesSk: [
      'Pochopiť rozdiel v spektre medzi emisnou hmlovinou (úzke čiary) a galaxiou/hviezdami (spojité spektrum).',
      'Odlíšiť použitie filtrov UHC, O III, H-beta a širokopásmových CLS/moon filtrov.',
      'Vyhnúť sa zbytočnému použitiu úzkych filtrov na nesprávnych objektoch (galaxie, hviezdokopy).',
    ],
    objectivesEn: [
      'Contrast narrow emission-line nebular spectra against broadband continuum galaxy/star spectra.',
      'Compare UHC, [O III], H-beta, and broadband CLS/neutral moon filters.',
      'Avoid mistakenly applying narrowband emission filters to galaxies or star clusters.',
    ],
    contentSk: `Mnohí začiatočníci čakajú, že filter v okulári „zosilní“ obraz. Fyzikálne žiadny pasívny filter fotóny nepridá – iba selektívne blokuje neželané vlnové dĺžky, čím dramaticky zvýši kontrast medzi objektom a pozadím oblohy. Fungujú vďaka základnému rozdielu v spektrách:
- Emisné a planetárne hmloviny vysielajú takmer všetku energiu v troch úzkych vlnových dĺžkach: H-beta (486 nm) a dvojici čiar [O III] (496 a 501 nm).
- Svetelný smog (najmä staré sodíkové výbojky i biele LED) a prirodzený jas nočnej oblohy zapĺňajú celý zostatok viditeľného spektra.

Preto filter UHC (Ultra High Contrast) prepustí iba úzke okno okolo H-beta a [O III] (a často červenú H-alfa pre kamery) a stmavne pozadie i hviezdy. Špecializovaný filter O III izoluje len 496/501 nm – doslova „vytiahne“ Riasovú hmlovinu NGC 6960 či planetárnu M57 zo šedého pozadia! Naopak na galaxie (M31, M51) a hviezdokopy (M13) emisný filter NIKDY nedávajte: pretože hviezdy žiaria naprieč celým spektrom, filter stlmí aj samotnú galaxiu rovnako ako oblohu.`,
    contentEn: `No passive filter amplifies photons; instead, interference coatings achieve dramatic contrast by rejecting unwanted skyglow while passing narrow nebular bands. This relies on spectral physics:
- Planetary and emission nebulae concentrate most visual flux into narrow [O III] (496 & 501 nm) and H-beta (486 nm) lines.
- Urban skyglow and natural airglow span the entire broadband spectrum.

An Ultra High Contrast (UHC) filter isolates both H-beta and [O III], while an even tighter [O III] filter passes only oxygen lines—making the Veil Nebula (NGC 6960) leap off dark skies. Crucially, NEVER apply narrowband UHC/[O III] filters to broadband targets like galaxies or star clusters, because they dim the stars equally along with skyglow.`,
    terms: [
      {
        termSk: 'Filter UHC (Ultra High Contrast)',
        termEn: 'UHC Narrowband Filter',
        defSk: 'Interferenčný filter prepúšťajúci primárne spektrálne čiary [O III] a H-beta na zvýšenie kontrastu väčšiny emisných a planetárnych hmlovín.',
        defEn: 'Interference filter isolating [O III] and H-beta wavelengths to boost contrast on diffuse and planetary nebulae.',
      },
      {
        termSk: 'Filter [O III]',
        termEn: '[O III] Line Filter',
        defSk: 'Mimoriadne úzky filter prepúšťajúci iba zelenomodré čiary dvakrát ionizovaného kyslíka (~500 nm), najúčinnejší pre pozostatky supernov a planetárne hmloviny.',
        defEn: 'Tight bandpass filter transmitting doubly ionized oxygen (~500 nm), ideal for planetary nebulae and supernova remnants.',
      },
    ],
    factsSk: [
      'Filter H-beta je špecialista takmer na jediný cieľ, no bez neho voľným okom v ďalekohľade takmer neviditeľný: hmlovinu Konská hlava (IC 434) a Kalifornia (NGC 1499).',
      'Na rozdiel od éry žltých sodíkových lámp sa dnešné biele LED lampy rozlievajú naprieč celým spektrom vrátane pásma O III, preto najlepším „filtrom“ na galaxie zostáva výjazd pod tmavú vidiecku oblohu.',
    ],
    factsEn: [
      'An H-beta line filter unlocks notorious visual challenges like the Horsehead emission backdrop (IC 434) and California Nebula.',
      'Unlike narrow-spike sodium lamps, broad-spectrum white LEDs overlap [O III], making dark rural travel irreplaceable for galaxies.',
    ],
    taskSk: 'V sekcii Svetelné znečistenie alebo Pozorovací sprievodca skontrolujte odporúčanú výbavu pre náš ďalekohľad Bresser Spica 130/650 EQ3 vrátane mesačného a UHC filtra.',
    taskEn: 'Check Observing Guide & Light Pollution to review recommended visual filters (neutral Moon & UHC) for a 130 mm aperture.',
    taskTarget: {
      page: 'pozorovanie-astrofotografia',
      observingSection: 'sprievodca',
      label: { sk: 'Pozrieť výbavu a filtre', en: 'Open Observing Guide' },
    },
    summarySk: 'UHC a O III filtre dramaticky zvyšujú kontrast emisných a planetárnych hmlovín, no na galaxie a hviezdokopy sú nevhodné.',
    summaryEn: 'UHC and [O III] filters sharpen emission and planetary nebulae dramatically, whereas broadband galaxies and clusters need unfiltered dark skies.',
    nextSk: 'V záverečnej lekcii Kurzu 6 spojíme zrak, výbavu, adaptáciu a filtre do ucelenej praxe vizuálneho pozorovania deep-sky.',
    nextEn: 'In the final lesson of Course 6, we combine dark adaptation, averted vision, and target selection into visual deep-sky craft.',
    quiz: [
      {
        qSk: 'Na ktoré typy objektov hlbokého vesmíru prináša filter UHC alebo [O III] výrazné zvýšenie kontrastu?',
        qEn: 'Which deep-sky target categories gain dramatic visual contrast from UHC or [O III] filters?',
        correctSk: 'Na emisné hmloviny (napr. M42, Lagúna), planetárne hmloviny (M57, M27) a pozostatky supernov (Riasová)',
        correctEn: 'Emission nebulae (M42), planetary nebulae (M57, M27), and supernova remnants (Veil Nebula)',
        wrongSk: [
          'Na eliptické a špirálové galaxie ako M31 či M81',
          'Na otvorené hviezdokopy typu Plejády M45',
          'Na krátery nášho Mesiaca a prstence Saturnu',
        ],
        wrongEn: [
          'Spiral and elliptical galaxies such as M31 and M81',
          'Open star clusters like the Pleiades M45',
          'Lunar craters and Saturn’s rings',
        ],
        expSk: 'Plynové emisné a planetárne hmloviny žiaria úzkymi čiarami O III a H-beta, ktoré tieto filtre presne prepúšťajú.',
        expEn: 'Gaseous nebulae concentrate light in [O III] and H-beta lines matched cleanly by narrowband passbands.',
      },
      {
        qSk: 'Prečo nepomôže filter O III pri pozorovaní galaxie Andromeda (M31) z mesta?',
        qEn: 'Why does an [O III] filter hurt rather than help when viewing the Andromeda Galaxy (M31)?',
        correctSk: 'Galaxia je zložená z miliárd hviezd so spojitým spektrom, takže úzky filter zablokuje aj väčšinu svetla samotnej galaxie',
        correctEn: 'Galaxies shine with broadband continuum starlight, so a narrow filter blocks most of the galaxy’s own light',
        wrongSk: [
          'Andromeda leží na južnom póle mimo nášho dosahu',
          'Galaxia nemá žiadne viditeľné fotóny',
          'O III filter odráža svetlo iba od komét',
        ],
        wrongEn: [
          'Andromeda lies invisible over the south pole',
          'Galaxies emit zero optical light',
          '[O III] filters transmit only comets',
        ],
        expSk: 'Keďže hviezdy v galaxii svietia vo všetkých farbách, úzky filter stlmí objekt približne rovnakou mierou ako okolitý jas oblohy.',
        expEn: 'Blocking most wavelengths removes galaxy starlight roughly proportionally with skyglow.',
      },
      {
        qSk: 'Prečo má neutrálny šedý mesačný filter (ND) v okulári dôležitú úlohu pri pozorovaní splnu a takmer plného Mesiaca?',
        qEn: 'What does a neutral-density Moon filter accomplish when viewing a bright gibbous or full Moon?',
        correctSk: 'Znižuje oslepujúci jas povrchu pre príjemné videnie jemných detailov bez zmeny prirodzenej farby',
        correctEn: 'Attenuates dazzling brightness uniformly for comfortable contrast without tinting neutral lunar colors',
        wrongSk: [
          'Robí Mesiac bezpečným aj pri pozorovaní Slnka cez ďalekohľad',
          'Umožňuje vidieť hviezdy za odvrátenou stranou Mesiaca',
          'Zväčšuje priemer objektívu ďalekohľadu',
        ],
        wrongEn: [
          'Makes direct solar viewing safe',
          'Lets you see through the Moon’s core',
          'Doubles telescope aperture diameter',
        ],
        expSk: 'Na rozdiel od Slnka Mesiac nepoškodí sietnicu, no v 130+ mm ďalekohľade dokáže zničiť nočnú adaptáciu a nepríjemne oslňovať.',
        expEn: 'While harmless to eyesight, bright lunar glare fatigues eyes and destroys dark adaptation; ND filters restore comfort.',
      },
    ],
  }),

  buildRichLesson({
    id: 60,
    courseId: 6,
    titleSk: 'Základy vizuálneho pozorovania deep-sky',
    titleEn: 'Fundamentals of Visual Deep-Sky Observing',
    introSk: 'Vizuálne pozorovanie očami je umenie trpezlivosti – postupné zaostrenie, správna výstupná pupila, práca s mapou a vedenie pozorovacieho denníka zmenia slabé šmuhy na štruktúrované svety.',
    introEn: 'Visual deep-sky craft is an art of patience: mastering exit pupil, dark adaptation, star-hopping charts, and sketching turns faint smudges into detailed worlds.',
    objectivesSk: [
      'Vypočítať výstupnú pupilu okulára (D / zväčšenie) a zvoliť ideálne hodnoty (~2–5 mm) pre rôzne typy DSO.',
      'Postupne trénovať oko pri pohľade do okulára (prvé 2 sekundy vs. 3 minúty sústredenia a bočné videnie).',
      'Viesť štruktúrovaný pozorovací denník (dátum, podmienky, seeing, zväčšenie, popis alebo náčrt).',
    ],
    objectivesEn: [
      'Calculate eyepiece exit pupil (aperture / magnification) and pick optimal 2–5 mm ranges for DSOs.',
      'Build patient visual scrutiny across several minutes using averted vision and gentle nudging.',
      'Maintain a complete observing log recording conditions, optics, eyepiece focal length, and impressions.',
    ],
    contentSk: `Mnoho začiatočníkov sa pri prvom pohľade na ďalekú galaxiu pozrie do okulára na tri sekundy a odíde sklamaných, že nevidia farebný Hubbleov plagát. Pri vizuálnej astronómii však prichádza kúzlo až po 2 až 5 minútach sústredeného pozerania! Ak si hlavu zakryjete tmavou kapucňou alebo utierkou proti okolnému svetlu, uvoľníte krk a použijete bočné videnie, zrazu sa v „šedom obláčiku“ galaxie M51 vynoria dve jadrá, náznak ramien a most hmoty.

Zásadnú úlohu hrá tzv. výstupná pupila – priemer zväzku svetla vychádzajúceho z okulára do vášho oka (výstupná pupila = priemer objektívu / zväčšenie, prípadne ohnisko okulára / svetelnosť f). Pri 130/650 mm f/5 ďalekohľade dáva:
- 25 mm okulár → 26× zväčšenie, výstupná pupila 5,0 mm (skvelé pre veľké hmloviny s UHC filtrom na veľmi tmavej oblohe).
- 10 mm okulár → 65× zväčšenie, výstupná pupila 2,0 mm („sladký bod“ pre väčšinu galaxií a guľových hviezdokôp – tmavé pozadie oblohy, ostrý kontrast!).
Zapisovanie pozorovaní a náčrtov do denníka navyše zázračne zlepšuje zrakový postreh.`,
    contentEn: `First-timers often glance at a galaxy for three seconds and walk away disappointed not to see colorful NASA posters. True visual astronomy rewards 2–5 minutes of quiet concentration at the eyepiece: draping a dark hood over your head, relaxing your posture, and sweeping slightly with averted vision gradually unveils spiral hints, dust lanes, and star knots.

Key optical tuning relies on exit pupil (aperture ÷ magnification, or eyepiece focal length ÷ f-ratio). In an f/5 130/650 Newtonian:
- 25 mm eyepiece → 26×, 5.0 mm exit pupil (bright wide field for nebulae under dark skies).
- 10 mm eyepiece → 65×, 2.0 mm exit pupil (sweet spot for galaxies and globular clusters, darkening skyglow while keeping detail bright).
Keeping an observing logbook or quick pencil sketch trains your eye to spot astonishing subtle structures.`,
    terms: [
      {
        termSk: 'Výstupná pupila (Exit Pupil)',
        termEn: 'Exit Pupil',
        defSk: 'Priemer svetelného zväzku opúšťajúceho okulár (v mm); pre tmavú oblohu ideálne 2 mm (galaxie) až 5 mm (veľké hmloviny), nemá presiahnuť ~7 mm zreničky oka.',
        defEn: 'Diameter in millimeters of the light beam exiting an eyepiece; ~2 mm excels on galaxies while ~5 mm serves wide nebulae.',
      },
      {
        termSk: 'Pozorovací denník a skicovanie',
        termEn: 'Observing Log & Sketching',
        defSk: 'Záznam pozorovania (objekt, dátum, seeing, priezračnosť, použitý okulár a nákres) trénujúci vizuálnu citlivosť.',
        defEn: 'Structured field record of date, seeing, transparency, eyepiece, and sketch that dramatically sharpens observational perception.',
      },
    ],
    factsSk: [
      'Zrenička mladého oka sa v tme roztiahne najviac na ~7 mm (vo vyššom veku ~5–6 mm) – ak je výstupná pupila okulára väčšia ako vaša zrenička, časť svetla z hlavného zrkadla dopadne vedľa zrenice a zbytočne sa stratí.',
      'Prvé prahy detailov v galaxiách často zachytí náš mozog až vtedy, keď začneme jemnou ceruzkou skicovať polohy troch okolitých hviezd a nútime oko porovnávať rozdiely jasu.',
    ],
    factsEn: [
      'Dark-adapted human pupils open to ~5–7 mm; choosing an eyepiece whose exit pupil exceeds your pupil wastes collected aperture light.',
      'Sketching surrounding reference stars on paper trains visual patience and routinely doubles detail glimpsed in galaxies.',
    ],
    taskSk: 'Vytvorte svoj prvý zápis v Pozorovacom denníku (sekcia Pozorovanie a astrofotografia) pre akýkoľvek objekt (napr. M42, M45 alebo Mesiac) vrátane podmienok oblohy.',
    taskEn: 'Explore the Observing Logbook under Observing & Astrophotography and log a sample visual session with transparency and eyepiece notes.',
    taskTarget: {
      page: 'pozorovanie-astrofotografia',
      observingSection: 'dennik',
      label: { sk: 'Otvoriť Pozorovací denník', en: 'Open Observing Logbook' },
    },
    summarySk: 'Trpezlivosť pri okulári, výstupná pupila ~2 mm a zapisovanie do denníka odomykajú jemné detaily hlbokého vesmíru.',
    summaryEn: 'Patience at the eyepiece, ~2 mm exit pupils, and systematic logging unlock subtle details across deep space.',
    nextSk: 'V kurze 7 opustíme Mliečnu cestu a preskúmame ríšu miliárd galaxií, červeného posunu, temnej hmoty a osudu vesmíru.',
    nextEn: 'Course 7 scales outward beyond the Milky Way to explore galaxies, Hubble expansion, dark matter, and cosmic destiny.',
    quiz: [
      {
        qSk: 'Aký priemer má výstupná pupila ďalekohľadu 130/650 mm (f/5) pri použití 10 mm okulára?',
        qEn: 'What exit pupil does a 10 mm eyepiece produce on an f/5 (130/650 mm) Newtonian telescope?',
        correctSk: 'Presne 2,0 mm (ideálna hodnota pre kontrastné pozorovanie galaxií a guľových hviezdokôp)',
        correctEn: '2.0 mm (optimal balance of brightness and dark sky contrast for galaxies and globular clusters)',
        wrongSk: ['13 mm', '0,2 mm', '25 mm'],
        wrongEn: ['13 mm', '0.2 mm', '25 mm'],
        expSk: 'Výstupná pupila = ohnisko okulára / svetelnosť = 10 mm / 5 = 2,0 mm (alebo priemer 130 mm / zväčšenie 65× = 2,0 mm).',
        expEn: 'Exit pupil equals eyepiece focal length ÷ f-ratio (10 / 5 = 2.0 mm) or aperture ÷ magnification (130 / 65 = 2.0 mm).',
      },
      {
        qSk: 'Prečo by výstupná pupila vizuálneho ďalekohľadu u bežného pozorovateľa nemala presiahnuť zhruba 6–7 mm?',
        qEn: 'Why should visual eyepiece exit pupil generally not exceed ~6–7 mm?',
        correctSk: 'Je širšia než maximálne otvorená ľudská zrenička (~6–7 mm), takže prebytočné svetlo zo zrkadla sa do oka nedostane',
        correctEn: 'It exceeds the maximum ~6–7 mm dark-adapted human pupil, causing collected outer aperture light to miss the eye',
        wrongSk: [
          'Zväčšenie by presiahlo 1 000×',
          'Okulár by sa roztopil pod mesačným svitom',
          'Hviezdy by zmenili svoju farbu na fialovú',
        ],
        wrongEn: [
          'Magnification would exceed 1,000×',
          'Eyepieces overheat under moonlight',
          'Stars shift to purple wavelengths',
        ],
        expSk: 'Dúhovka oka funguje ako clona: zväzok širší ako 7 mm naráža mimo otvor zrenice a efektívny priemer teleskopu sa zmenšuje.',
        expEn: 'Your iris clips any beam wider than its dilated pupil, wasting precious light-gathering aperture.',
      },
      {
        qSk: 'Čo najviac pomáha oku odhaliť jemné špirálové ramená alebo halo slabej galaxie v okulári?',
        qEn: 'Which technique best reveals delicate arms or halos in faint visual galaxies?',
        correctSk: 'Pár minút nerušeného pozerania pod tmavou kapucňou za využitia bočného videnia a pokojného dýchania',
        correctEn: 'Spending 2–5 focused minutes under a dark hood using relaxed posture and averted vision',
        wrongSk: [
          'Krátky 1-sekundový pohľad hneď po použití bielej baterky',
          'Nepretržité pozeranie s jasnou lampou vedľa ďalekohľadu',
          'Použitie najkratšieho 2 mm okulára na 325× pri každej galaxii',
        ],
        wrongEn: [
          'Glancing for one second right after checking a bright phone',
          'Observing next to a white floodlight',
          'Cranking magnification to 325× on diffuse galaxies',
        ],
        expSk: 'Adaptovaný zrak v pokoji integruje jemné fotónové záblesky počas minút a bočné videnie zapája citlivé tyčinky.',
        expEn: 'Sustained visual scrutiny and peripheral rod cells gradually catch faint surface-brightness variations.',
      },
    ],
  }),
];
