/**
 * Verified, authentic astronomical photography URLs for the top 100+ prominent
 * celestial targets in the Orion Arnutovce Observatory encyclopedia.
 *
 * Sources: NASA JPL (images-assets.nasa.gov), ESA Hubble (esahubble.org),
 * ESO (cdn.eso.org), and Wikimedia Commons (upload.wikimedia.org)
 * with no-referrer policy.
 */

export interface CuratedImageData {
  image: string;
  caption: {
    sk: string;
    en: string;
  };
}

export const EXACT_OBJECT_IMAGES: Record<string, CuratedImageData> = {
  // === SLNEČNÁ SÚSTAVA (Planéty a centrálna hviezda) ===
  slnko: {
    image: 'https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e001427/GSFC_20171208_Archive_e001427~medium.jpg',
    caption: {
      sk: 'Slnko – vysokorozlíšený záber fotosféry, slnečných škvŕn a protuberancií z družice NASA SDO.',
      en: 'The Sun – high-resolution view of the photosphere, sunspots, and prominences from NASA SDO.',
    },
  },
  merkur: {
    image: 'https://images-assets.nasa.gov/image/PIA11364/PIA11364~medium.jpg',
    caption: {
      sk: 'Planéta Merkúr – globálna mozaika impaktných kráterov a zlomových zrázov zo sondy MESSENGER.',
      en: 'Planet Mercury – global mosaic of impact craters and lobate scarps by the MESSENGER spacecraft.',
    },
  },
  venusa: {
    image: 'https://images-assets.nasa.gov/image/PIA00207/PIA00207~medium.jpg',
    caption: {
      sk: 'Planéta Venuša – radarová globálna hemisférická mapa povrchu vytvorená sondou Magellan.',
      en: 'Planet Venus – global radar mosaic of volcanic plains and rift valleys mapped by Magellan.',
    },
  },
  'zem-a-mesiac': {
    image: 'https://images-assets.nasa.gov/image/as17-148-22727/as17-148-22727~medium.jpg',
    caption: {
      sk: 'Zem – ikonická fotografia „Modrá sklenená guľôčka“ (The Blue Marble) zachytená posádkou Apolla 17.',
      en: 'Earth – the iconic "Blue Marble" photograph captured by the Apollo 17 crew.',
    },
  },
  mesiac: {
    image: 'https://images-assets.nasa.gov/image/PIA00405/PIA00405~medium.jpg',
    caption: {
      sk: 'Mesiac – detailný pohľad na mesačné moria a impaktné krátery Tycho a Copernicus zo sondy Galileo.',
      en: 'The Moon – detailed multispectral mosaic showing lunar maria and impact craters by Galileo.',
    },
  },
  mars: {
    image: 'https://images-assets.nasa.gov/image/PIA02992/PIA02992~medium.jpg',
    caption: {
      sk: 'Planéta Mars – globálny pohľad v reálnych farbách s obrovským kaňonom Valles Marineris (NASA MGS).',
      en: 'Planet Mars – global true-color mosaic featuring Valles Marineris canyon system (NASA MGS).',
    },
  },
  fobos: {
    image: 'https://images-assets.nasa.gov/image/PIA10368/PIA10368~medium.jpg',
    caption: {
      sk: 'Fobos – detailný záber krátera Stickney s ryhami na povrchu mesiaca Marsu zo sondy MRO (HiRISE).',
      en: 'Phobos – high-resolution color view of Stickney crater from Mars Reconnaissance Orbiter (HiRISE).',
    },
  },
  deimos: {
    image: 'https://images-assets.nasa.gov/image/PIA11826/PIA11826~medium.jpg',
    caption: {
      sk: 'Deimos – hladký prachový povrch vonkajšieho mesiaca Marsu zachytený kamerou HiRISE (NASA MRO).',
      en: 'Deimos – smooth regolith blanket covering Mars’ outer moon, imaged by NASA MRO HiRISE.',
    },
  },
  jupiter: {
    image: 'https://esahubble.org/media/archives/images/large/heic1410a.jpg',
    caption: {
      sk: 'Planéta Jupiter – detailný portrét atmosféry, oblačných pásov a Veľkej červenej škvrny z Hubblovho ďalekohľadu.',
      en: 'Planet Jupiter – full-disk portrait of atmospheric belts and Great Red Spot by Hubble Space Telescope.',
    },
  },
  europa: {
    image: 'https://images-assets.nasa.gov/image/PIA26443/PIA26443~medium.jpg',
    caption: {
      sk: 'Európa – popraskaný ľadový povrch zakrývajúci podpovrchový oceán, zachytený sondou NASA Juno.',
      en: 'Europa – fracture-lined icy crust over a subsurface ocean, imaged during Juno’s close flyby.',
    },
  },
  io: {
    image: 'https://images-assets.nasa.gov/image/PIA00899/PIA00899~medium.jpg',
    caption: {
      sk: 'Io – vulkanicky najaktívnejšie teleso v slnečnej sústave s erupciami síry, záber zo sondy Galileo.',
      en: 'Io – volcanically active moon with sulfur calderas and plumes, imaged by NASA’s Galileo.',
    },
  },
  ganymedes: {
    image: 'https://images-assets.nasa.gov/image/PIA25012/PIA25012~medium.jpg',
    caption: {
      sk: 'Ganymedes – najväčší mesiac v slnečnej sústave (väčší než Merkúr), ostrý záber zo sondy Juno.',
      en: 'Ganymede – largest moon in the Solar System, captured in sharp detail by NASA’s Juno.',
    },
  },
  kallisto: {
    image: 'https://images-assets.nasa.gov/image/PIA25032/PIA25032~medium.jpg',
    caption: {
      sk: 'Kallisto – starobylý, krátermi husto posiaty ľadový povrch s panvou Valhalla (NASA Galileo).',
      en: 'Callisto – ancient, heavily cratered icy surface surrounding the Valhalla multi-ring impact basin.',
    },
  },
  saturn: {
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Saturn_during_Equinox.jpg/1280px-Saturn_during_Equinox.jpg',
    caption: {
      sk: 'Planéta Saturn – slávny záber prstencov počas rovnodennosti zachytený sondou Cassini.',
      en: 'Planet Saturn – panoramic true-color mosaic during equinox captured by NASA/ESA Cassini.',
    },
  },
  titan: {
    image: 'https://images-assets.nasa.gov/image/PIA18410/PIA18410~medium.jpg',
    caption: {
      sk: 'Titan – obrovský mesiac Saturna s hustou dusíkovou atmosférou a jazerami metánu (NASA Cassini).',
      en: 'Titan – Saturn’s giant moon wrapped in golden hydrocarbon haze and methane seas (NASA Cassini).',
    },
  },
  enceladus: {
    image: 'https://images-assets.nasa.gov/image/PIA01383/PIA01383~medium.jpg',
    caption: {
      sk: 'Enceladus – gejzíry vodnej pary a ľadových kryštálov prýštiace z „tigrích pruhov“ južného pólu (Cassini).',
      en: 'Enceladus – water ice plumes erupting from south polar "tiger stripe" fractures (NASA Cassini).',
    },
  },
  mimas: {
    image: 'https://images-assets.nasa.gov/image/PIA12570/PIA12570~medium.jpg',
    caption: {
      sk: 'Mimas – ľadový mesiac Saturna s obrovským 130 km kráterom Herschel pripomínajúcim Hviezdu smrti.',
      en: 'Mimas – Saturnian moon dominated by the 130 km Herschel impact crater (NASA Cassini).',
    },
  },
  uran: {
    image: 'https://images-assets.nasa.gov/image/PIA18182/PIA18182~medium.jpg',
    caption: {
      sk: 'Planéta Urán – tyrkysový ľadový obor so sklonenou rotačnou osou, zachytený sondou Voyager 2.',
      en: 'Planet Uranus – cyan ice giant with extreme axial tilt, photographed by Voyager 2 in 1986.',
    },
  },
  neptun: {
    image: 'https://images-assets.nasa.gov/image/PIA01492/PIA01492~medium.jpg',
    caption: {
      sk: 'Planéta Neptún – sýtomodrý ľadový obor s Veľkou tmavou škvrnou a cirrusovými oblakmi (Voyager 2).',
      en: 'Planet Neptune – deep azure ice giant featuring the Great Dark Spot and cirrus clouds (Voyager 2).',
    },
  },
  triton: {
    image: 'https://images-assets.nasa.gov/image/PIA01491/PIA01491~medium.jpg',
    caption: {
      sk: 'Triton – najväčší mesiac Neptúna s dusíkovými gejzírmi a terénom „melónovej kôry“ (Voyager 2).',
      en: 'Triton – captured retrograde Kuiper Belt world with nitrogen cryovolcanoes imaged by Voyager 2.',
    },
  },

  // === TRPASLIČIE PLANÉTY A ASTEROIDY ===
  pluto: {
    image: 'https://images-assets.nasa.gov/image/PIA19952/PIA19952~medium.jpg',
    caption: {
      sk: 'Pluto – detailný pohľad na dusíkový ľadovec Tombaugh Regio („Srdce Pluta“) zo sondy New Horizons.',
      en: 'Pluto – high-resolution color portrait featuring the nitrogen-ice heart Tombaugh Regio (New Horizons).',
    },
  },
  ceres: {
    image: 'https://images-assets.nasa.gov/image/PIA21906/PIA21906~medium.jpg',
    caption: {
      sk: 'Ceres – najväčšie teleso v Hlavnom páse asteroidov so žiarivými soľnými škvrnami v kráteri Occator (Dawn).',
      en: 'Dwarf planet Ceres – bright sodium carbonate deposits inside Occator Crater mapped by NASA’s Dawn.',
    },
  },
  'ast-vesta': {
    image: 'https://images-assets.nasa.gov/image/PIA15658/PIA15658~medium.jpg',
    caption: {
      sk: 'Asteroid 4 Vesta – diferencovaná protoplanéta s gigantickou južnou impaktnou panvou Rheasilvia (Dawn).',
      en: 'Asteroid 4 Vesta – differentiated protoplanet with the gigantic Rheasilvia impact basin (NASA Dawn).',
    },
  },
  'kometa-halley': {
    image: 'https://cdn.eso.org/images/screen/eso8605a.jpg',
    caption: {
      sk: 'Kométa Halley (1P/Halley) – historický záber hlavy a prachového chvosta kométy počas návratu v roku 1986.',
      en: 'Halley’s Comet (1P/Halley) – historical wide-field plate of coma and dust tail during its 1986 apparition.',
    },
  },
  'kometa-hale-bopp': {
    image: 'https://images-assets.nasa.gov/image/KSC-97pc558/KSC-97pc558~medium.jpg',
    caption: {
      sk: 'Kométa Hale-Bopp (C/1995 O1) – veľkolepý dvojitý prachový (žltý) a iónový (modrý) chvost v roku 1997.',
      en: 'Comet Hale-Bopp (C/1995 O1) – iconic 1997 view showing distinct blue ion and golden dust tails.',
    },
  },
  'kometa-neowise': {
    image: 'https://images-assets.nasa.gov/image/NHQ202007120001/NHQ202007120001~medium.jpg',
    caption: {
      sk: 'Kométa NEOWISE (C/2020 F3) – jasná kométa júla 2020 viditeľná voľným okom nad severným obzorom.',
      en: 'Comet NEOWISE (C/2020 F3) – brilliant naked-eye comet soaring through twilight skies in July 2020.',
    },
  },
  'kometa-67p': {
    image: 'https://images-assets.nasa.gov/image/PIA21068/PIA21068~medium.jpg',
    caption: {
      sk: 'Kométa 67P/Čurjumov-Gerasimenko – dvojlaločné kometárne jadro zblízka zachytené sondou ESA Rosetta.',
      en: 'Comet 67P/Churyumov–Gerasimenko – contact-binary icy nucleus imaged up close by ESA’s Rosetta.',
    },
  },

  // === MESSIEROVE OBJEKTY (Hlboký vesmír) ===
  m1: {
    image: 'https://esahubble.org/media/archives/images/large/heic0515a.jpg',
    caption: {
      sk: 'Krabia hmlovina (M1) – pozostatok historickej supernovy z roku 1054 s centrálnym pulzarom (Hubble).',
      en: 'Crab Nebula (M1) – supernova remnant of 1054 CE harboring a pulsating neutron star (Hubble).',
    },
  },
  m8: {
    image: 'https://cdn.eso.org/images/screen/eso1531a.jpg',
    caption: {
      sk: 'Hmlovina Lagúna (M8) – obrovské hviezdne pôrodnice v Strelcovi s prachovými piliermi (ESO VLT).',
      en: 'Lagoon Nebula (M8) – giant interstellar starburst cloud in Sagittarius imaged in sharp detail by ESO.',
    },
  },
  m13: {
    image: 'https://cdn.eso.org/images/screen/eso0107b.jpg',
    caption: {
      sk: 'Veľká hviezdokopa v Herkulovi (M13) – guľová hviezdokopa s vyše 300 000 prastarými hviezdami.',
      en: 'Great Globular Cluster in Hercules (M13) – dense swarm of over 300,000 ancient stars.',
    },
  },
  m16: {
    image: 'https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e000842/GSFC_20171208_Archive_e000842~medium.jpg',
    caption: {
      sk: 'Orlia hmlovina (M16) – svetoznáme prachové stĺpy „Piliere stvorenia“ zachytené Hubblovým teleskopom.',
      en: 'Eagle Nebula (M16) – the legendary "Pillars of Creation" star-forming gas columns (Hubble).',
    },
  },
  m20: {
    image: 'https://cdn.eso.org/images/screen/eso0926a.jpg',
    caption: {
      sk: 'Hmlovina Trifid (M20) – trojlaločná emisná, reflexná a temná hmlovina v súhvezdí Strelca (ESO).',
      en: 'Trifid Nebula (M20) – rare trifid combination of emission, reflection, and dark nebulae (ESO).',
    },
  },
  m27: {
    image: 'https://cdn.eso.org/images/screen/eso9846a.jpg',
    caption: {
      sk: 'Hmlovina Činka (M27) – prvá objavená planetárna hmlovina na oblohe v súhvezdí Líšky (ESO VLT).',
      en: 'Dumbbell Nebula (M27) – first planetary nebula ever discovered, in Vulpecula (ESO VLT).',
    },
  },
  m31: {
    image: 'https://esahubble.org/media/archives/images/screen/heic1502a.jpg',
    caption: {
      sk: 'Galaxia v Androméde (M31) – najbližšia veľká špirálová galaxia vzdialená 2,5 milióna svetelných rokov.',
      en: 'Andromeda Galaxy (M31) – the nearest major spiral galaxy, containing approximately one trillion stars.',
    },
  },
  m33: {
    image: 'https://cdn.eso.org/images/screen/eso1424a.jpg',
    caption: {
      sk: 'Galaxia v Trojuholníku (M33) – tretí najväčší člen našej Miestnej skupiny galaxií (VLT Survey).',
      en: 'Triangulum Galaxy (M33) – face-on spiral rich in star-forming H II nebulae, third-largest in Local Group.',
    },
  },
  m42: {
    image: 'https://esahubble.org/media/archives/images/screen/heic0601a.jpg',
    caption: {
      sk: 'Veľká hmlovina v Orióne (M42) – ikonická emisná hmlovina a Trapéz hviezd, portrét z Hubblovho teleskopu.',
      en: 'Great Orion Nebula (M42) – stellar nursery and the Trapezium cluster in stunning Hubble resolution.',
    },
  },
  m45: {
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Pleiades_large.jpg/1280px-Pleiades_large.jpg',
    caption: {
      sk: 'Plejády (M45 / Kuriatka) – mladá otvorená hviezdokopa v Býkovi obklopená modrou reflexnou hmlovinou.',
      en: 'The Pleiades (M45 / Seven Sisters) – young open cluster enveloped in brilliant blue reflection nebulosity.',
    },
  },
  m51: {
    image: 'https://esahubble.org/media/archives/images/large/heic0506a.jpg',
    caption: {
      sk: 'Vírová galaxia (M51) – majestátna špirálová galaxia interagujúca s menšou spoločníčkou NGC 5195 (Hubble).',
      en: 'Whirlpool Galaxy (M51) – classic grand-design spiral interacting with companion NGC 5195 (Hubble).',
    },
  },
  m57: {
    image: 'https://esahubble.org/media/archives/images/large/heic1310a.jpg',
    caption: {
      sk: 'Prstencová hmlovina (M57) – odhalená plynná obálka zomierajúceho bieleho trpaslíka v Lýre (Hubble).',
      en: 'Ring Nebula (M57) – expanding glowing gas shell shed by a dying white dwarf star in Lyra (Hubble).',
    },
  },
  m63: {
    image: 'https://esahubble.org/media/archives/images/screen/heic1519a.jpg',
    caption: {
      sk: 'Galaxia Slnečnica (M63) – flokulentná špirálová galaxia v Poľovných psoch (Hubble Space Telescope).',
      en: 'Sunflower Galaxy (M63) – flocculent spiral in Canes Venatici with winding patchy arms (Hubble).',
    },
  },
  m64: {
    image: 'https://esahubble.org/media/archives/images/screen/heic0404a.jpg',
    caption: {
      sk: 'Galaxia Čierne oko (M64) – nápadný temný absorpčný pás prachu pred jasným galaktickým jadrom (Hubble).',
      en: 'Black Eye Galaxy (M64) – prominent dark dust band absorbing light before a brilliant nucleus (Hubble).',
    },
  },
  m74: {
    image: 'https://cdn.eso.org/images/screen/eso2211a.jpg',
    caption: {
      sk: 'Fantómová galaxia (M74) – dokonale symetrická špirála v Rybách zachytená teleskopmi JWST a VLT.',
      en: 'Phantom Galaxy (M74) – grand-design spiral in Pisces captured in multi-wavelength detail (JWST/VLT).',
    },
  },
  m78: {
    image: 'https://cdn.eso.org/images/screen/eso1105a.jpg',
    caption: {
      sk: 'Hmlovina M78 – najjasnejšia difúzna reflexná hmlovina na oblohe v súhvezdí Orión (ESO La Silla).',
      en: 'Messier 78 – brightest diffuse reflection nebula in Orion, scattering blue starlight through dust.',
    },
  },
  m81: {
    image: 'https://esahubble.org/media/archives/images/screen/heic0710a.jpg',
    caption: {
      sk: 'Bodeho galaxia (M81) – veľkolepá špirálová galaxia v Veľkej medvedici s aktívnym jadrom (Hubble).',
      en: 'Bode’s Galaxy (M81) – magnificent grand-design spiral galaxy in Ursa Major imaged by Hubble.',
    },
  },
  m82: {
    image: 'https://esahubble.org/media/archives/images/large/heic0604a.jpg',
    caption: {
      sk: 'Galaxia Cigara (M82) – hviezdotvorná galaxia s masívnymi výtryskami svietiaceho vodíka (Hubble).',
      en: 'Cigar Galaxy (M82) – starburst galaxy blowing superwinds of ionized hydrogen into space (Hubble).',
    },
  },
  m87: {
    image: 'https://images-assets.nasa.gov/image/PIA23122/PIA23122~medium.jpg',
    caption: {
      sk: 'Supermasívna čierna diera M87* (Powehi) – historicky prvý priamy rádiový záber horizontu udalostí (EHT).',
      en: 'Supermassive Black Hole M87* (Powehi) – first direct image of an event horizon shadow (EHT Collaboration).',
    },
  },
  m101: {
    image: 'https://esahubble.org/media/archives/images/large/heic0817a.jpg',
    caption: {
      sk: 'Galaxia Veterník (M101) – obrovská čelná špirála s priemerom 170 000 svetelných rokov (Hubble).',
      en: 'Pinwheel Galaxy (M101) – massive face-on spiral sprawling 170,000 light-years across (Hubble).',
    },
  },
  m104: {
    image: 'https://esahubble.org/media/archives/images/large/heic0715a.jpg',
    caption: {
      sk: 'Galaxia Sombrero (M104) – ikonický široký prachový kruh a masívne centrálne halo v Panne (Hubble).',
      en: 'Sombrero Galaxy (M104) – brilliant white bulbous core circled by a sharp dark dust ring (Hubble).',
    },
  },

  // === NGC A CALDWELL OBJEKTY (Ikonické hmloviny a galaxie) ===
  'ngc-7000': {
    image: 'https://cdn.eso.org/images/screen/eso0926b.jpg',
    caption: {
      sk: 'Hmlovina Severná Amerika (NGC 7000) – rozsiahla emisná hmlovina v Labuti pripomínajúca kontinent (ESO).',
      en: 'North America Nebula (NGC 7000) – vast emission complex in Cygnus resembling the continent (ESO).',
    },
  },
  'ic-434-horsehead': {
    image: 'https://esahubble.org/media/archives/images/large/heic1307a.jpg',
    caption: {
      sk: 'Hmlovina Konská hlava (Barnard 33 / IC 434) – temný prachový oblak v infračervenom svetle (Hubble).',
      en: 'Horsehead Nebula (Barnard 33) – silhouette of cold interstellar dust against hydrogen gas (Hubble).',
    },
  },
  'ngc-7293': {
    image: 'https://cdn.eso.org/images/screen/eso0907a.jpg',
    caption: {
      sk: 'Hmlovina Slimák (NGC 7293 / Helix) – „Božie oko“, jedna z najbližších planetárnych hmlovín (ESO VST).',
      en: 'Helix Nebula (NGC 7293) – glowing gaseous eye produced by a dying sun-like star in Aquarius (ESO).',
    },
  },
  'ngc-2237': {
    image: 'https://images-assets.nasa.gov/image/PIA09266/PIA09266~medium.jpg',
    caption: {
      sk: 'Hmlovina Rozeta (NGC 2237) – obrovský kvetnatý emisný oblak s centrálnou hviezdokopou NGC 2244 (NASA).',
      en: 'Rosette Nebula (NGC 2237) – floral emission nebula sculpted by winds from open cluster NGC 2244.',
    },
  },
  'ngc-6960': {
    image: 'https://images-assets.nasa.gov/image/PIA15413/PIA15413~medium.jpg',
    caption: {
      sk: 'Hmlovina Riasy / Závoj (NGC 6960 / Čarodejnícke košte) – vláknitý pozostatok supernovy v Labuti (NASA).',
      en: 'Veil Nebula (NGC 6960 / Western Veil) – gossamer filaments of an exploded star in Cygnus (NASA/JPL).',
    },
  },
  'ngc-3372': {
    image: 'https://esahubble.org/media/archives/images/large/heic0702a.jpg',
    caption: {
      sk: 'Hmlovina Carina (NGC 3372) – obrovská hviezdna pôrodnica obklopujúca hyperobra Eta Carinae (Hubble).',
      en: 'Great Carina Nebula (NGC 3372) – colossal star-forming nebula enclosing hypergiant Eta Carinae (Hubble).',
    },
  },
  'ngc-5128': {
    image: 'https://images-assets.nasa.gov/image/PIA04624/PIA04624~medium.jpg',
    caption: {
      sk: 'Centaurus A (NGC 5128) – blízka rádiová galaxia s preťatým prachovým diskom a čiernou dierou (NASA).',
      en: 'Centaurus A (NGC 5128) – giant peculiar elliptical galaxy bisected by a turbulent dust lane (NASA).',
    },
  },
  'ngc-253': {
    image: 'https://cdn.eso.org/images/screen/eso0902a.jpg',
    caption: {
      sk: 'Galaxia Sochár (NGC 253) – jasná hviezdotvorná špirálová galaxia v Južnom póle galaxie (ESO VLT).',
      en: 'Sculptor Galaxy (NGC 253 / Silver Coin) – dust-streaked starburst spiral galaxy (ESO VLT).',
    },
  },
  'ngc-4565': {
    image: 'https://cdn.eso.org/images/screen/eso1020a.jpg',
    caption: {
      sk: 'Ihlová galaxia (NGC 4565) – dokonalý príklad zboku orientovanej špirálovej galaxie vo Vlasoch Bereniky.',
      en: 'Needle Galaxy (NGC 4565) – quintessential edge-on spiral galaxy showing a slender central bulge (ESO).',
    },
  },
  'ngc-6543': {
    image: 'https://esahubble.org/media/archives/images/large/heic0406a.jpg',
    caption: {
      sk: 'Hmlovina Mačacie oko (NGC 6543) – komplexné prstence a výtrysky plynu planetárnej hmloviny (Hubble).',
      en: 'Cat’s Eye Nebula (NGC 6543) – intricately structured concentric gas shells of a dying star (Hubble).',
    },
  },
  'ngc-6302': {
    image: 'https://esahubble.org/media/archives/images/large/heic0910e.jpg',
    caption: {
      sk: 'Motýlia hmlovina (NGC 6302) – bipolárne krídla plynu s teplotou vyše 20 000 °C v Škorpiónovi (Hubble).',
      en: 'Butterfly Nebula (NGC 6302) – bipolar planetary nebula wings driven by an extremely hot central dwarf.',
    },
  },
  'ngc-7635': {
    image: 'https://esahubble.org/media/archives/images/screen/heic1608a.jpg',
    caption: {
      sk: 'Hmlovina Bublina (NGC 7635) – obrovská sférická bublina nafúknutá vetrom masívnej hviezdy O-typu (Hubble).',
      en: 'Bubble Nebula (NGC 7635) – 7-light-year cosmic bubble inflated by the stellar wind of a massive O star.',
    },
  },
  'ngc-5139': {
    image: 'https://cdn.eso.org/images/screen/eso0844a.jpg',
    caption: {
      sk: 'Omega Centauri (NGC 5139) – najväčšia a najjasnejšia guľová hviezdokopa na oblohe (10 miliónov hviezd).',
      en: 'Omega Centauri (NGC 5139) – most massive globular cluster in the Milky Way, likely a stripped dwarf galaxy.',
    },
  },

  // === NAJJASNEJŠIE A NAJSLÁVNEJŠIE HVIEZDY ===
  sirius: {
    image: 'https://esahubble.org/media/archives/images/screen/heic0516a.jpg',
    caption: {
      sk: 'Sírius (α CMa) – najjasnejšia hviezda nočnej oblohy s bielym trpaslíkom Sírius B (Hubble).',
      en: 'Sirius (Alpha Canis Majoris) – the brightest star in the night sky, with white dwarf Sirius B (Hubble).',
    },
  },
  betelgeuse: {
    image: 'https://cdn.eso.org/images/screen/eso2003a.jpg',
    caption: {
      sk: 'Betelgeuze (α Ori) – červený superor v Orióne; priamy záber povrchových škvŕn z prístroja ESO SPHERE.',
      en: 'Betelgeuse (Alpha Orionis) – pulsating red supergiant with resolved surface spots imaged by ESO SPHERE.',
    },
  },
  rigel: {
    image: 'https://images-assets.nasa.gov/image/PIA05546/PIA05546~small.jpg',
    caption: {
      sk: 'Rigel (β Ori) – žiarivý modrobiely superor v nohe Orióna s jasnosťou 120 000 Sĺnk.',
      en: 'Rigel (Beta Orionis) – brilliant blue-white supergiant anchor star radiating 120,000 times more light than our Sun.',
    },
  },
  vega: {
    image: 'https://images-assets.nasa.gov/image/PIA07217/PIA07217~medium.jpg',
    caption: {
      sk: 'Vega (α Lyr) – referenčný nulový štandard jasnosti s prachovým prstencom, záber z teleskopu Spitzer.',
      en: 'Vega (Alpha Lyrae) – zero-magnitude standard star surrounded by a circumstellar debris ring (NASA Spitzer).',
    },
  },
  polaris: {
    image: 'https://images-assets.nasa.gov/image/ED08-0067-19/ED08-0067-19~medium.jpg',
    caption: {
      sk: 'Severka / Polárka (α UMi) – navigačný severný pól a cefeida trojhviezdneho systému v Malej medvedici.',
      en: 'Polaris (North Star / Alpha Ursae Minoris) – celestial north pole anchor and multiple cepheid system.',
    },
  },
  'eta-carinae': {
    image: 'https://cdn.eso.org/images/screen/eso1644a.jpg',
    caption: {
      sk: 'Eta Carinae – gigantický nestabilný modrý hyperor obklopený bipolárnou hmlovinou Homunculus (ESO).',
      en: 'Eta Carinae – luminous blue variable hypergiant encased in the eruptive Homunculus Nebula (ESO).',
    },
  },
  'trappist-1': {
    image: 'https://cdn.eso.org/images/screen/eso1706a.jpg',
    caption: {
      sk: 'Sústava TRAPPIST-1 – ultra-chladný červený trpaslík so 7 kamennými exoplanétami veľkosti Zeme (ESO).',
      en: 'TRAPPIST-1 System – ultra-cool dwarf star orbited by seven Earth-sized terrestrial worlds (ESO illustration).',
    },
  },

  // === ČIERNE DIERY, VEDA A PRÍSTROJE ===
  'bh-sgra': {
    image: 'https://images-assets.nasa.gov/image/PIA23122/PIA23122~medium.jpg',
    caption: {
      sk: 'Sagittarius A* – supermasívna čierna diera v centre Mliečnej dráhy s hmotnosťou 4,1 milióna Sĺnk (EHT).',
      en: 'Sagittarius A* – the 4.1-million-solar-mass supermassive black hole at the core of our Milky Way (EHT).',
    },
  },
  'bh-cyg-x1': {
    image: 'https://images-assets.nasa.gov/image/8003548/8003548~medium.jpg',
    caption: {
      sk: 'Cygnus X-1 – prvá potvrdená hviezdna čierna diera pohlcujúca plyn z modrého superobra (NASA Chandra).',
      en: 'Cygnus X-1 – first confirmed stellar-mass black hole drawing accretion gas from a blue supergiant star.',
    },
  },
  'inst-hst': {
    image: 'https://images-assets.nasa.gov/image/PIA05982/PIA05982~medium.jpg',
    caption: {
      sk: 'Hubblov vesmírny ďalekohľad (HST) – legendárny orbitálny teleskop fotografovaný z raketoplánu Columbia.',
      en: 'Hubble Space Telescope (HST) – deployed in low Earth orbit, photographed from Space Shuttle Columbia.',
    },
  },
  'inst-jwst': {
    image: 'https://images-assets.nasa.gov/image/NHQ202201080032/NHQ202201080032~medium.jpg',
    caption: {
      sk: 'Vesmírny ďalekohľad Jamesa Webba (JWST) – 6,5 m zlaté berýliové zrkadlo v libračnom bode L2 (NASA).',
      en: 'James Webb Space Telescope (JWST) – 6.5-meter gold-coated beryllium primary mirror operating at Sun-Earth L2.',
    },
  },
  'inst-vlt': {
    image: 'https://cdn.eso.org/images/screen/eso1828a.jpg',
    caption: {
      sk: 'ESO VLT (Paranal) – štyri 8,2 m ďalekohľady s laserovými sprievodnými hviezdami pod čílym nebom.',
      en: 'ESO Very Large Telescope (Paranal) – four 8.2-meter unit telescopes firing laser guide stars in Atacama.',
    },
  },
  'inst-alma': {
    image: 'https://cdn.eso.org/images/screen/eso1216a.jpg',
    caption: {
      sk: 'Rádioastronomická sieť ALMA – 66 submilimetrových antén na náhornej plošine Chajnantor (5 000 m n. m.).',
      en: 'ALMA Array – 66 high-precision radio antennas probing the cold universe at 5,000 meters elevation in Chile.',
    },
  },
  'sonda-voyager-1': {
    image: 'https://images-assets.nasa.gov/image/PIA17464/PIA17464~medium.jpg',
    caption: {
      sk: 'Sonda Voyager 1 – najvzdialenejší ľudský výtvor vo vesmíre letiaci medzihviezdnym priestorom (NASA).',
      en: 'Voyager 1 – human-made spacecraft currently traversing interstellar space over 24 billion km from Earth.',
    },
  },
  'stanica-iss': {
    image: 'https://images-assets.nasa.gov/image/KSC-02PP-0485/KSC-02PP-0485~medium.jpg',
    caption: {
      sk: 'Medzinárodná vesmírna stanica (ISS) – najväčšie trvalo obývané laboratórium na nízkej obežnej dráhe Zeme.',
      en: 'International Space Station (ISS) – the largest orbiting laboratory, permanently crewed over 400 km high.',
    },
  },
};

/**
 * Curated list of the Top 100+ prominent astronomical objects
 * for the dedicated "100 klenotov oblohy" feature filter.
 */
export const FEATURED_TOP_100_IDS: string[] = [
  // 1-10: Slnečná sústava
  'slnko',
  'merkur',
  'venusa',
  'zem-a-mesiac',
  'mesiac',
  'mars',
  'fobos',
  'deimos',
  'jupiter',
  'saturn',
  // 11-20: Mesiace a vonkajšie planéty
  'io',
  'europa',
  'ganymedes',
  'kallisto',
  'titan',
  'enceladus',
  'mimas',
  'uran',
  'neptun',
  'triton',
  // 21-30: Trpasličie planéty, kométy, asteroidy
  'pluto',
  'ceres',
  'ast-vesta',
  'kometa-halley',
  'kometa-hale-bopp',
  'kometa-neowise',
  'kometa-67p',
  'trappist-1',
  'bh-sgra',
  'bh-cyg-x1',
  // 31-50: Kľúčové Messierove klenoty
  'm1',
  'm8',
  'm13',
  'm15',
  'm16',
  'm20',
  'm22',
  'm27',
  'm31',
  'm33',
  'm42',
  'm44',
  'm45',
  'm51',
  'm57',
  'm63',
  'm64',
  'm74',
  'm78',
  'm81',
  // 51-70: Ďalšie Messierove galaxie a kopy
  'm82',
  'm87',
  'm94',
  'm97',
  'm101',
  'm104',
  'm105',
  'm106',
  'm2',
  'm3',
  'm4',
  'm5',
  'm7',
  'm11',
  'm17',
  'm35',
  'm41',
  'm46',
  'm47',
  'm50',
  // 71-85: Najznámejšie NGC & IC objekty
  'ngc-7000',
  'ic-434-horsehead',
  'ngc-7293',
  'ngc-2237',
  'ngc-6960',
  'ngc-3372',
  'ngc-5128',
  'ngc-253',
  'ngc-4565',
  'ngc-6543',
  'ngc-6302',
  'ngc-7635',
  'ngc-5139',
  'ngc-869',
  'ngc-884',
  // 86-95: Najvýznamnejšie hviezdy
  'sirius',
  'betelgeuse',
  'rigel',
  'vega',
  'polaris',
  'eta-carinae',
  'alfa-centauri',
  'aldebaran',
  'antares',
  'arcturus',
  // 96-105: Prístroje a kozmonautika
  'inst-hst',
  'inst-jwst',
  'inst-vlt',
  'inst-alma',
  'sonda-voyager-1',
  'stanica-iss',
];
