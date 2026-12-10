# SPRÁVA Z REALIZÁCIE FÁZY 28: ORION ACADEMY 2.0
**Observatórium Orion – Arnutovce**

---

## 1. Zhrnutie implementácie

Projekt astronomickej akadémie **Orion Academy** bol v rámci **Fázy 28** komplexne zmodernizovaný na verziu **ORION ACADEMY 2.0**. Všetkých pôvodných **10 kurzov** a **100 lekcií** zostalo plne zachovaných bez straty dát alebo funkcionality a bolo rozšírených o pokročilé vzdelávacie vrstvy, 10 vedeckých 2D simulácií, špecializované výpočtové laboratórium pre miestny teleskop **Bresser Spica 130/650 EQ3**, interaktívneho **Orion AI Učiteľa** a viac než 100 nových automatizovaných testov.

Celé používateľské rozhranie, učebné texty, vzorce, simulácie aj testová dokumentácia sú lokalizované **výhradne v slovenskom jazyku**.

---

## 2. Hlavné implementované komponenty

### 2.1 Modernizovaný prehľad kurzov a lekcií (`AcademyCoursesAndFieldsSections.tsx`)
- **Pokračovanie jedným kliknutím:** Tlačidlo a karta *„Pokračovať v štúdiu“* automaticky nájde najbližšiu nedokončenú lekciu z 100-lekciového plánu.
- **Karusel priebehu 10 kurzov:** Každý z 10 kurzov zobrazuje vlastný ukazovateľ postupu (`X / 10`), percento splnenia a náročnosť (`začiatočník`, `pokročilý`, `expert`).
- **Inteligentné filtrovanie a vyhľadávanie:** Filtrovanie podľa študijného odboru, náročnosti, stavu dokončenia (*Všetky / Dokončené / Nedokončené*) a fulltextové vyhľadávanie.
- **Metadáta lekcie:** Na každej karte je zobrazený odhadovaný čas štúdia (`~15–20 min`), odbor a úroveň náročnosti.

### 2.2 10 Interaktívnych 2D astronomických simulácií (`AcademyInteractiveSimulations.tsx`)
Každá simulácia obsahuje interaktívnu SVG vizualizáciu v reálnom čase, ovládacie posuvníky parametrov, tlačidlá Play/Pauza a matematický fyzikálny model:
1. **Pohyb planét okolo Slnka** – 1. a 2. Keplerov zákon, zmena excentricity, rýchlosti v perihéliu a aféliu.
2. **Fázy Mesiaca** – Geometria Slnko–Zem–Mesiac, percentuálne osvetlenie a pohľad zo Zeme.
3. **Zatmenia Slnka a Mesiaca** – Tieňové kužele (umbra a penumbra) pri zmene sklonu a vzájomnej polohy.
4. **Vznik ročných období** – Vplyv sklonu rotačnej osi Zeme ($23.44^\circ$) na poludňajšiu výšku Slnka priamo pre zemepisnú šírku Arnutoviec ($48.99^\circ\text{ N}$).
5. **Gravitačné pôsobenie dvoch telies** – Newtonov gravitačný zákon $F = G \frac{m_1 m_2}{r^2}$ so živým zobrazením vektorov síl.
6. **Životný cyklus hviezd** – Vývojová dráha podľa počiatočnej hmotnosti ($0.2 - 40\,M_\odot$): od hlavnej postupnosti po bieleho trpaslíka, neutrónovú hviezdu alebo čiernu dieru.
7. **Vývoj dvojhviezdnych systémov** – Pretečenie Rocheovho laloku, prenos hmoty a formovanie akrečného disku.
8. **Vznik čiernych dier** – Gravitačný kolaps jadra, výpočet Schwarzschildovho polomeru $R_s$ a fotónovej sféry ($1.5\,R_s$).
9. **Rozpínanie vesmíru** – Hubblov-Lemaîtrov zákon $v = H_0 \cdot d$ a kozmologický červený posun vlnovej dĺžky $z$.
10. **Obežné dráhy exoplanét** – Tranzitná fotometria so živou svetelnou krivkou a výpočtom poklesu jasnosti $(\frac{R_p}{R_\star})^2$.

### 2.3 ORION ASTRONOMY LAB (`orionAstronomyLab.ts` & `OrionAstronomyLabCalculator.tsx`)
Laboratórium navrhnuté špeciálne pre pozorovateľské podmienky v Arnutovciach a teleskop **Bresser Spica 130/650 EQ3** obsahuje 8 praktických astrofyzikálnych modulov:
1. **Zväčšenie a výstupná pupila** (vrátane predvolieb pre okuláre `20 mm`, `10 mm`, `4 mm` a `3× Barlow`).
2. **Skutočné zorné pole (TFOV)** s overením, či sa do poľa zmestí celý disk Mesiaca ($31'$).
3. **Rozlišovacia schopnosť optiky** (Rayleighovo a Dawesovo kritérium v porovnaní s typickým $2.0''$ seeingom v Arnutovciach).
4. **Svetelná zberná schopnosť** voči adaptovanému ľudskému oku ($7\text{ mm}$).
5. **Prevodník kozmických vzdialeností** ($\text{km}, \text{AU}, \text{ly}, \text{pc}$) vrátane doby letu svetla.
6. **Medzná hviezdna magnitúda** podľa Bortle stupnice (Bortle 4 predvolená hodnota pre Arnutovce).
7. **Astrofotografia – Pravidlo 500 / 400 / NPF** s podporou crop faktora snímača.
8. **Orientačný sprievodca po nočnej oblohe** (Polárka, Letný trojuholník, Zimný trojuholník a Orión).

### 2.4 Tri úrovne štúdia a Orion AI Učiteľ (`LessonDetailPage.tsx`)
- Každá zo 100 lekcií je dynamicky štruktúrovaná do troch úrovní: **1. Základná**, **2. Rozšírená** a **3. Odborná** (vrátane fyzikálnych zákonov, matematických vzorcov a citácií odborných zdrojov NASA/ESA/ESO).
- Priamo v detaile lekcie pred záverečným testom je integrovaný modul **Orion AI Učiteľ (Lektor k lekcii)** napojený na `askOrionAiStream` v režime `teacher`, s prepínaním hĺbky vysvetlenia (*Zjednodušená / Štandardná / Odborná*) a rýchlymi otázkami bez prezradenia odpovedí na test.

---

## 3. Ukladanie pokroku a bezpečnosť
- Akadémia funguje **bez nutnosti registrácie alebo prihlásenia** (Orion ID nie je vyžadovaný).
- Priebeh štúdia, získané skúsenostné body (**XP**), študijné ciele, hodnotenia oblastí a vydané interné certifikáty sa ukladajú lokálne v `localStorage` pri dodržaní pravidiel súhlasu (`cookieConsent.ts`), pričom v prostredí bez dostupného lokálneho úložiska bezpečne pracujú s pamäťovým záložným stavom.

---

## 4. Testovanie a overenie kvality

V rámci Fázy 28 bol vytvorený nový testovací súbor **`src/utils/orionAcademy2.test.ts`** obsahujúci **105 automatizovaných testovacích scenárov**, ktoré pokrývajú:
- Štruktúru 10 kurzov a 100 lekcií (Scenáre 1–15)
- Všetkých 10 interaktívnych 2D simulácií a ich fyzikálne zákony (Scenáre 16–35)
- Optické a astrofyzikálne výpočty ORION ASTRONOMY LAB (Scenáre 36–65)
- 3-úrovňový systém výkladu a vyhodnocovanie interaktívnych úloh (Scenáre 66–80)
- Gamifikáciu, XP hodnosti, silné/slabé stránky, certifikáty a bezpečné ukladanie stavu (Scenáre 81–95)
- Integráciu Orion AI Učiteľa a deterministickej znalostnej bázy (Scenáre 96–105)

### Výsledky testov a zostavenia:
- **Testovacia sada (`npm test`):** `443` testov – `443` úspešných, `0` zlyhaných (zachovaných všetkých `338` testov z predchádzajúcich fáz + `105` nových testov Fázy 28).
- **Typová kontrola a kompilácia:** Úspešná bez chýb (`tsc --noEmit` & `vite build`).
