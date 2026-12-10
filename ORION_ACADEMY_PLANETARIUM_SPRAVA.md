# ORION ACADEMY – SPRÁVA Z REALIZÁCIE 1. FÁZY MODERNÉHO DIGITÁLNEHO PLANETÁRIA

**Projekt:** Observatórium Orion – Arnutovce  
**Rozsah prác:** Výhradne modul Akadémia Orion (`OrionAcademyPage.tsx`, `LessonDetailPage.tsx`, komponenty `src/components/academy/*`, dátová a logická vrstva akadémie)  
**Jazyk rozhrania a dokumentácie:** 100 % slovenčina (`sk`)  

---

## 1. Súhrn zrealizovaných zmien

Podstránka **Akadémia Orion** bola komplexne prebudovaná na **Moderné digitálne planetárium, vedecké vzdelávacie centrum a prepojené astronomické laboratórium**, pričom zostali zachované všetky existujúce funkcie aj obsah stránok observatória mimo akadémie.

Hlavné prínosy 1. fázy:
- **16-sekčné rozhranie Digitálneho planetária** s kozmickým úvodom (hero banner + Vedecké riadiace centrum), bočným zbaliteľným panelom, mobilným prepínačom a **jednotným horným vyhľadávaním** naprieč kurzami, lekciami, 1 006 objektmi Encyklopédie, vzorcami a pojmami slovníka.
- **6 samostatných interaktívnych 3D vedeckých simulácií** (`OrionPlanetarium3D.tsx`) postavených nad WebGL / Three.js vrátane posuvníkov fyzikálnych parametrov, ovládania kamery (`OrbitControls`), režimu celej obrazovky a podpory prepínača **Obmedziť animácie (Reduced Motion)**.
- **Vizuálna hviezdna mapa vedomostí** (`OrionKnowledgeMap.tsx`) s 5 vzdelávacími úrovňami a 10 kurzovými misiami prepojenými prerekvizitnými líniami.
- **Interaktívna Mapa vesmíru 2D/3D** (`OrionUniverseMap.tsx`) s 5 kozmickými mierkami priamo napojená na databázu `ENCYCLOPEDIA_ARTICLES`.
- **4 prepojené laboratóriá** (`AcademyLabSection.tsx`, `OrionAstronomyLabCalculator.tsx`) vrátane rozšírenia optického laboratória pre **Bresser Spica 130/650 EQ3** o **2× a 3× Barlowovu šošovku** a kompletnú 9-riadkovú porovnávaciu tabuľku okulárov (20 / 10 / 4 mm).
- **Prísna hranica úspešnosti 75 %** (`ACADEMY_PASS_THRESHOLD`) pre všetky testy lekcií, záverečné skúšky a vydávanie interných certifikátov vrátane viaczložkovej ochrany proti bezmyšlienkovému klikaniu (`orionExamSecurity.ts`).
- **3 piliere Orion AI Učiteľa** (A. Chatovací učiteľ, B. Osobný tutor, C. Vedecký asistent) pri zachovaní prísneho serverového zabezpečenia (`/api/orion-ai`, `/api/orion-ai/stream`) a **bez holografického avatara**.
- **Export a obnova zálohy pokroku v JSON** vrátane rešpektovania súhlasu s cookies (`cookieConsent.ts` / `isStorageAllowed()`) a bez potreby prihlasovania či Orion ID.

---

## 2. Audit pôvodného stavu

Podrobný predrealizačný audit je zdokumentovaný v súbore `ORION_ACADEMY_PLANETARIUM_AUDIT.md`, pričom pôvodný stav bol zálohovaný v adresári `.backups/pre-planetarium/`.

Kľúčové zistenia auditu:
- Existujúce kurzy (`ACADEMY_COURSES`: 10 kurzov) a lekcie (`ACADEMY_LESSONS`: 100 lekcií) sú kompletne štruktúrované v `src/data/academyData.ts` s 16 študijnými odbormi (`src/data/academy/fields.ts`).
- Astronomická encyklopédia (`ENCYCLOPEDIA_ARTICLES`) obsahuje ~1 006 vedecky opísaných objektov s väzbami na súhvezdia a viditeľnosť v ďalekohľade 130/650.
- Ukladanie dát v akadémii bolo postavené nad `localStorage` a kontrolou súhlasu `isStorageAllowed()`.
- Pôvodná hranica úspešného testu bola 70 % a chýbali 3D scény planetária, vizuálna mapa vedomostí, mapa vesmíru, ochrana skúšok založená na časovej telemetrii a 3× Barlow v optickom kalkulátore.

---

## 3. Architektúra nového systému Digitálneho planetária

- **Farebná a typografická paleta:** Hlboký vesmír (`#060913`), pracovné panely (`#0D1323`), zlatý akcent (`#F59E0B`), vedecká telemetrická azúrová (`#38BDF8`) a vysokokontrastné tabuľkové číslice (`tabular-nums`).
- **Jadrová logika oddelená od UI:**
  - `src/utils/orionPlanetariumCore.ts`: 5 úrovní štúdia, 10 misií kurzov, mapovanie 5 kozmických mierok na encyklopédiu, jednotné vyhľadávanie (`searchPlanetariumUnified`) a JSON export/import zálohy s validáciou (`exportAcademyProgressBundle`, `validateAndParseAcademyBackup`).
  - `src/utils/orionExamSecurity.ts`: viaczložková anti-guessing ochrana s meraním času každej odpovede.
  - `src/utils/orionAstronomyLab.ts`: optické výpočty pre 130/650 vrátane `barlowOptions: [1.0, 2.0, 3.0]` a `buildBresserEyepieceMatrix()`.
- **Prístupnosť a výkon:** Jediný hlavný landmark `<main id="main-content">` (sekcie akadémie sú obalené v sémantickom `<section>`), nulové aktualizácie React stavu pri 60 Hz v Three.js slučke (telemetria je zapisovaná cez `liveReadoutRef`), šetriaci `afterDraw` fenceSync pre softvérové WebGL a explicitný režim `Obmedziť animácie`.

---

## 4. Prehľad 5 vzdelávacích úrovní, 10 kurzov, misií a 100 lekcií

Všetkých **10 pôvodných kurzov a 100 lekcií** zostalo plne zachovaných a usporiadaných do 5 postupných úrovní:

1. **1. Objaviteľ** – Základy astronómie, nočná obloha a prvé pozorovanie (Kurzy 1–2, Misie 01–02, lekcie 1–20).
2. **2. Prieskumník** – Slnečná sústava, planéty a kozmické misie (Kurzy 3–4, Misie 03–04, lekcie 21–40).
3. **3. Astronóm** – Slnko, hlbinný vesmír a optická prax s ďalekohľadom (Kurzy 5–6, Misie 05–06, lekcie 41–60).
4. **4. Výskumník** – Vývoj hviezd, galaxie a fyzikálna kozmológia (Kurzy 7–8, Misie 07–08, lekcie 61–80).
5. **5. Expert** – Exoplanéty, čierne diery, relativita a vlastné vedecké projekty (Kurzy 9–10, Misie 09–10, lekcie 81–100).

Detail lekcie (`LessonDetailPage.tsx`) bol navyše rozšírený na **4-modalitné študijné štúdio**: `1. Odborný článok`, `2. Interaktívne úlohy`, `3. Vedecké pracovisko` a `4. Scéna 3D planetária`.

---

## 5. Prehľad 6 vedeckých 3D simulácií a vizuálnych máp

### 6 vedeckých 3D simulácií (`OrionPlanetarium3D.tsx`):
1. **SIM 01 – Slnečná sústava a orbity planét** (Keplerova dynamika, sklon ekliptiky, excentricita, Saturnove prstence).
2. **SIM 02 – Zem, Mesiac, fázy a zatmenia** (5,14° sklon mesačnej dráhy, tieňový kužeľ umbra, detekcia uzla zatmenia).
3. **SIM 03 – Život hviezd, červený obor a supernova** (hmotnosť v M☉, evolúcia polomeru, teploty a planetárna hmlovina vs. kolaps jadra).
4. **SIM 04 – Špirálové ramená a akréčny disk čiernej diery** (horizont udalostí, fotónový prstenec, špirálové prúdenie a polárne relativistické jety).
5. **SIM 05 – Exoplanéty a svetelná krivka tranzitu** (polomer v R⊕, vzdialenosť orbity a priebežný výpočet poklesu jasu ΔF).
6. **SIM 06 – Zakrivenie časopriestoru a rozpínanie vesmíru** (3D gravitačná jama a vzďaľovanie galaktických zoskupení podľa Hubblovej konštanty).

### Vizuálne mapy:
- **Mapa vedomostí (`OrionKnowledgeMap.tsx`):** Priblížiteľná a posuvná hviezdna sieť 10 kurzov s SVG prerekvizitnými líniami a bočným inšpektorom misie.
- **Mapa vesmíru 2D/3D (`OrionUniverseMap.tsx`):** Prepínanie medzi 5 kozmickými mierkami (od Arnutoviec až po miliardy svetelných rokov) s priamym preklikom do objektov Encyklopédie a 3D scén.

---

## 6. Ochrana skúšok a prísna hranica 75 %

- **Jednotná hranica úspešnosti:** `ACADEMY_PASS_THRESHOLD = 75` v celej akadémii (kontrolné testy lekcií v `LessonDetailPage.tsx`, skúškové centrum v `AcademyStudyAndExamsSections.tsx`, hodnotiaca logika v `academyQuizEngine.ts` a `academyLogic.ts` aj vydávanie certifikátov).
- **Viaczložková ochrana (`orionExamSecurity.ts`):** Sleduje celkový čas od začiatku pokusu (`startedAtMs`), dĺžku odpovede na jednotlivé otázky (`questionTimings`) a vzorce mechanického klikania. Jediný rýchly krok študenta nezablokuje; k zamietnutiu pokusu s konkrétnym vysvetlením dôjde až pri kombinácii viacerých podozrivých signálov.

---

## 7. Integrácia Encyklopédie (1 006 objektov) a Jednotnej vedeckej knižnice

- Encyklopédia (`ENCYCLOPEDIA_ARTICLES`) sa používa priamo bez duplikácie dát v troch miestach akadémie:
  1. V hornom **jednotnom vyhľadávaní** planetária (`searchPlanetariumUnified`).
  2. V sekcii **Mapa vesmíru 2D/3D** (s filtrom „Viditeľné v Bresser 130/650“).
  3. V **Jednotnej vedeckej knižnici** (pridaná karta `Encyklopédia vesmíru (1 006 objektov)`) s priamym preklikom do encyklopedických kariet a externých katalógov.

---

## 8. Prepojenie s Orion AI Učiteľom a 4 laboratóriami

- **Orion AI Učiteľ (`AcademyAITeacherSection`):** Štruktúrovaný do troch špecializovaných pilierov (**A. Chatovací učiteľ**, **B. Osobný tutor**, **C. Vedecký asistent**), vždy napojený na serverové Gemini trasy (`/api/orion-ai` a `/api/orion-ai/stream`), bez holografického avatara.
- **4 prepojené laboratóriá (`AcademyLabSection.tsx`):**
  1. *Virtuálne observatórium* (príprava nočného pozorovania v Arnutovciach),
  2. *Fyzikálne laboratórium (2D)* (interaktívne 2D modely javov),
  3. *Optické laboratórium (130/650)* (predvoľby 20/10/4 mm, **10 mm + 2× Barlow**, **10 mm + 3× Barlow** a 9-riadková tabuľka porovnania),
  4. *Gravitačné laboratórium (13)* (13 parametrických experimentov s ukladaním úspechov).

---

## 9. Výsledky testovania a opravy chýb

- **Automatizované jednotkové testy (`npm test`):** **449 / 449 testov úspešných (0 zlyhaní)** vrátane novej testovacej sady `src/utils/orionPlanetariumPhase1.test.ts`, aktualizovaných testov hranice 75 % (`akademiaOrion.test.ts`, `orionAcademy2.test.ts`, `auditAndSecurity.test.ts`) a celej bezpečnostnej a astronomickej logiky.
- **TypeScript a produkčný build:** `npx tsc --noEmit` (`lint_applet`) a Vite produkčný build (`compile_applet`) prebehli bez jedinej chyby.
- **Overenie v bezhlavom prehliadači Chromium (`playwright-cli`):**
  - Odstránené 60 Hz aktualizácie React stavu v Three.js slučke (`OrionPlanetarium3D.tsx` teraz používa priamu referenciu na DOM element), čím bolo eliminované zamŕzanie navigácie pri aktívnom WebGL.
  - Opravený vnorený landmark `<main>` v `OrionAcademyPage.tsx` na sémantickú sekciu `<section>` a upravený spodný odstup pre plávajúci AI prvok.
  - Overené 1440×900 desktopové zobrazenie (Úvod, 3D Planetárium Sim 1 & Sim 4, Mapa vedomostí, Mapa vesmíru, Optické laboratórium s 9-riadkovou Barlow tabuľkou, Skúšky 75 %, 3 piliere AI Učiteľa, Nastavenia zálohy, Lekcia 1) aj mobilné zobrazenie 390×844 bez horizontálneho pretečenia a s nulovými chybami v konzole prehliadača.

---

## 10. Odporúčania pre 2. fázu

1. **Interaktívne prípadové štúdie v detailoch lekcií:** Doplniť do 10 vybraných kľúčových lekcií priamo interaktívne prednastavené 3D scenáre (napr. presná simulácia zatmenia Mesiaca z konkrétneho dátumu pozorovania v Arnutovciach).
2. **Rozšírenie pozorovacieho denníka s fotometriou:** Prepojiť výpočty svetelnej krivky tranzitov exoplanét a pravidla 500 z Optického laboratória priamo s exportom pozorovacích protokolov z Virtuálneho observatória.
3. **Prístup k hlasnému čítaniu textov v lekciách (bez avatara):** Voliteľné lokálne/prehliadačové predčítanie odborného výkladu pre študentov so zrakovým znevýhodnením.
