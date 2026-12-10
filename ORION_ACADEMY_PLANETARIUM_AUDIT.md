# AUDIT A PLÁN MODERNIZÁCIE – ORION ACADEMY: DIGITÁLNE PLANETÁRIUM (1. FÁZA)

**Projekt:** Observatórium Orion – Arnutovce  
**Rozsah prác:** Výhradne podstránka Orion Academy (`OrionAcademyPage.tsx`, `LessonDetailPage.tsx`, moduly `src/components/academy/`, dátové a výpočtové vrstvy akadémie) bez zbytočných zásahov mimo akadémie.  
**Záloha:** Kompletná snímka dotknutých súborov bola vytvorená v adresári `.backups/pre-planetarium/`.

---

## 1. Zistenia z povinného auditu

1. **Kurzy a lekcie (`src/data/academyData.ts`, `src/data/academy/curriculum.ts`):**
   - Existuje presne **10 kurzov** (`ACADEMY_COURSES`) a **100 lekcií** (`ACADEMY_LESSONS`, po 10 lekcií v každom kurze).
   - Každá lekcia má ciele, odborný text, pojmy, vedecké fakty, praktickú úlohu, zhrnutie a záverečný test.
   - `buildLessonDepthLayers()` generuje 3 úrovne podrobnosti (`basic`, `extended`, `expert`) prepojené so schémami (`AcademyDiagramRenderer`) a 16 študijnými odbormi (`src/data/academy/fields.ts`).
2. **Systém pokroku, testovania a ukladania dát (`academySyncService.ts`, `academyState.ts`, `academyLogic.ts`, `cookieConsent.ts`):**
   - Lokálne ukladanie prebieha cez `localStorage` (`orion_academy_completed`, `orion_academy_quiz_scores`, `orion_academy_v2_state`) s rešpektovaním súhlasu (`isStorageAllowed()`) a bez povinného účtu alebo Orion ID.
   - Dotychczasový limit úspešnosti v kvízoch, skúškach a certifikátoch bol **70 %**. Požiadavka 1. fázy digitálneho planetária stanovuje povinné pravidlo **minimálne 75 %** plus zaznamenávanie časov odpovedí, histórie pokusov a viaczložkovú ochranu proti náhodnému tipovaniu/botom.
   - Export do JSON už existuje, chýbal však bezpečný **import/obnova zálohy JSON** s validáciou schémy.
3. **Encyklopédia (`src/data/encyclopediaDatabase.ts`):**
   - Obsahuje **~1 006 astronomických objektov** (`ENCYCLOPEDIA_ARTICLES`) v 14 kategóriách s vedeckými označeniami, súradnicami, magnitúdami a viditeľnosťou pre teleskop Bresser Spica 130/650 EQ3. Existuje aj inteligentné vyhľadávanie (`searchEncyclopediaSmart` v `orionAiKnowledge.ts`).
   - Zásada: nevytvárať duplicitnú encyklopédiu, ale priamo napojiť Vizuálnu mapu vesmíru, Mapu vedomostí a Vedeckú knižnicu na existujúce objekty.
4. **Gemini integrácia (`src/server/apiRouter.ts`, `src/utils/aiAssistant.ts`):**
   - `GEMINI_API_KEY` je striktne izolovaný na serveri v `/api/orion-ai` a `/api/orion-ai/stream` (SSE streaming, rate limiting, validácia vstupu, ochrana pred únikom promptu, dôveryhodné zdroje NASA/ESA/ESO/JPL/SIMBAD/NED/ADS).
   - Bezpečný offline fallback odpovedá z lokálnej znalostnej bázy a deterministických astrofyzikálnych výpočtov.
5. **Optické a fyzikálne nástroje (`orionAstronomyLab.ts`, `labPhysics.ts`, `AcademySolarSystem3D.tsx`, `AcademyInteractiveSimulations.tsx`):**
   - Existuje 10 2D simulácií a 1 Three.js scéna (Slnečná sústava) s ochranou pre softvérový WebGL (`afterDraw`), ako aj výpočty kalibrované pre **Bresser Spica 130/650 EQ3** (okuláre 20, 10, 4 mm, 3× Barlow).
   - Chýbajúce prvky 1. fázy: samostatná podpora **2× Barlow šošovky** vedľa 3× Barlow, rozdelenie laboratória na **4 prepojené laboratóriá**, rozšírenie na **6 plnohodnotných 3D vedeckých simulácií**, **5 vzdelávacích úrovní**, **Vizuálna mapa vedomostí**, **Mapa vesmíru (2D/3D prechod)** a jednotný vizuál digitálneho planetária (`#060913`, `#0D1323`, `#F59E0B`).

---

## 2. Architektonický plán zmien

1. **Dátová a logická vrstva (`src/types/academy.ts`, `src/utils/orionPlanetariumCore.ts`, `src/utils/orionExamSecurity.ts`, `academyLogic.ts`, `academyState.ts`, `academyQuizEngine.ts`, `academySyncService.ts`, `authValidation.ts`, `orionAstronomyLab.ts`):**
   - Zavedenie **5 vzdelávacích úrovní** (`1. Objaviteľ`, `2. Prieskumník`, `3. Astronóm`, `4. Výskumník`, `5. Expert`), mapovanie všetkých 10 kurzov a 100 lekcií + kozmických misií ku každému kurzu.
   - Zvýšenie povinnej hranice postupu a certifikátov na **75 %** vrátane aktualizácie hodnotiacich funkcií (`A: 90–100 %`, `B: 80–89 %`, `C: 75–79 %`, `D: 0–74 %`).
   - Implementácia modulu **ochrany proti tipovaniu/botom** (`evaluateExamAntiGuessing`): zaznamenáva čas začiatku skúšky, čas každej otázky, celkový čas, správne/nesprávne odpovede, históriu pokusov; vyhodnocuje kombináciu viacerých signálov (rýchle písanie samé o sebe nesmie označiť pokus za neplatný) a pri zneplatnení vráti konkrétny ľudsky čitateľný dôvod v slovenčine.
   - Pridanie **exportu a validovanej obnovy (restore)** pokroku v JSON.
   - Rozšírenie `orionAstronomyLab.ts` o podporu **1× / 2× / 3× Barlow** a porovnanie okulárov pre Bresser Spica 130/650 EQ3.
2. **6 interaktívnych 3D vedeckých simulácií (`src/components/academy/OrionPlanetarium3D.tsx`):**
   - Slnečná sústava a planéty · Zem, Mesiac, fázy a zatmenia · Život hviezd a supernovy · Galaxie, hmloviny a čierne diery · Exoplanéty a objavovanie nových svetov · Gravitácia, relativita a rozpínanie vesmíru.
   - Otáčanie/priblíženie kamerou (`OrbitControls`), zmena parametrov, rýchlosť simulácie, štart/pauza času, experimentovanie s dráhami, fullscreen režim, spodný zbaliteľný HUD panel, `afterDraw` pre softvérový WebGL a režim obmedzenia pohybu (Reduced Motion).
3. **Vizuálna mapa vedomostí & Mapa vesmíru (`OrionKnowledgeMap.tsx`, `OrionUniverseMap.tsx`):**
   - Interaktívna hviezdna mapa tém, strom vedomostí, misie a 5 úrovní s pan/zoom a priamym prechodom na kurzy, lekcie a objekty Encyklopédie.
   - Multi-škálová Mapa vesmíru (Zem → Slnečná sústava → Hviezdne okolie → Vzdialené galaxie) s klasickým, prirodzenojazykovým a vizuálnym vyhľadávaním naprieč ~1 006 objektmi.
4. **Moderné rozhranie digitálneho planetária (`OrionAcademyPage.tsx` + podkomponenty + `LessonDetailPage.tsx`):**
   - Paleta `#060913` / `#0D1323` / `#F59E0B` / `#38BDF8`, horná lišta + bočný panel + kozmická vizuálna navigácia, hlavný Hero banner + Vedecké riadiace centrum.
   - **4 prepojené laboratóriá** (Virtuálne observatórium, Fyzikálne laboratórium, Optické laboratórium s 2× aj 3× Barlow, Gravitačné laboratórium).
   - **Orion AI Učiteľ** s 3 režimami (Chatovací učiteľ, Osobný tutor, Vedecký asistent), bez holografického avatara, výhradne cez serverové Gemini API a deterministický fallback.
   - 4-režimové štúdium lekcií v `LessonDetailPage.tsx` (Odborný článok, Simulácie, Vedecké pracovisko a vzorce, Digitálne planetárium).
   - Prístupnosť: prepínač **Obmedziť animácie (Reduced Motion)** a plná responzivita pre desktop, tablet aj mobil.
