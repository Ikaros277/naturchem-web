import { referenceExampleGroups } from "@/lib/reference-example-groups";

export type ServiceEvidence = { title: string; summary: string; output: string; referenceHref?: string; photographId?: string };

type ArchivedPractice = ServiceEvidence & {
  id: string;
  slug: string;
  operationType: string;
  tags: string[];
  contactService: string;
};

/**
 * Anonymized scope checked against original work products, not just order descriptions.
 * Private source locators and client identities stay in the owner's evidence register.
 * A prepared application is not an authority's approval; historic documents are not current guidance.
 */
export const archivedPractice = {
  hallLighting: {
    id: "osvetleni-hala-kolaudace", slug: "mereni-osvetleni",
    title: "Výrobní hala před instalací strojů",
    summary: "Před kolaudací nové haly jsme měřili umělé osvětlení v době, kdy uvnitř ještě nestály svářečské stroje. Podle projektu a po domluvě s vedoucím provozu jsme určili, kde bude stát obsluha.",
    output: "Protokol o měření umělého osvětlení jako podklad ke kolaudaci.",
    operationType: "Jihočeský kraj, 2015", tags: ["Osvětlení", "Kolaudace"], contactService: "Měření osvětlení"
  },
  newsstand: {
    id: "osvetleni-prodejna-tisku", slug: "mereni-osvetleni",
    title: "Prodejna tisku s obslužným pultem",
    summary: "Před kolaudací prodejny tisku jsme zvlášť posoudili osvětlení pracovišť a průchodů. U obsluhy jsme měřili ve výšce pracovní plochy, v průchodech těsně nad podlahou.",
    output: "Protokol s rozlišením pracovních míst a průchodů.",
    operationType: "Jihočeský kraj, 2024", tags: ["Osvětlení", "Prodejna"], contactService: "Měření osvětlení"
  },
  grocery: {
    id: "osvetleni-samoobsluha", slug: "mereni-osvetleni",
    title: "Samoobsluha při rozmísťování regálů",
    summary: "Pro kolaudaci prodejny potravin potřeboval zákazník posoudit osvětlení prodejní plochy. Svítidla už byla v provozu, regály ještě neměly konečné rozmístění. Po setmění jsme změřili osvětlení ve 101 bodech.",
    output: "Protokol s hodnocením prodejní plochy v době měření.",
    operationType: "Kraj Vysočina, 2026", tags: ["Osvětlení", "Kolaudace"], contactService: "Měření osvětlení"
  },
  productionLighting: {
    id: "osvetleni-vyroba-sklady", slug: "mereni-osvetleni",
    title: "Kontrola osvětlení ve výrobě a ve skladu",
    summary: "Ve čtyřech výrobních a skladovacích halách jsme po západu slunce ověřili intenzitu a rovnoměrnost osvětlení. Během měření se provoz omezil, aby lidé ani manipulační technika nestínili v místech měření.",
    output: "Protokol s hodnocením osvětlení jednotlivých prostor.",
    operationType: "Výroba a skladování, 2025", tags: ["Osvětlení", "Sklady"], contactService: "Měření osvětlení"
  },
  forestry: {
    id: "lesni-provoz-hluk-vibrace", slug: "mereni-vibraci",
    title: "Hluk a vibrace při těžbě a manipulaci se dřevem",
    summary: "U dřevorubce jsme měřili vibrace přenášené na ruce při práci s motorovou pilou, u strojníka celkové vibrace na sedadle kolového nakladače. U obou profesí jsme měřili také hluk při běžné práci.",
    output: "Samostatné protokoly o hluku na pracovištích a o vibracích.",
    operationType: "Jihočeský kraj, 2026", tags: ["Kategorizace prací", "Vibrace", "Hluk"], contactService: "Měření vibrací"
  },
  stationNoise: {
    id: "hluk-cerpaci-stanice", slug: "mereni-hluku",
    title: "Hluk čerpací stanice u rušné silnice",
    summary: "Čerpací stanice sousedila s rušnou silnicí. Abychom odlišili hluk vzduchotechniky od dopravy, měřili jsme na osmi místech po obvodu pozemku ve dne i v noci, vždy se zapnutou a vypnutou vzduchotechnikou.",
    output: "Protokol s výsledky pro jednotlivá místa a oba režimy vzduchotechniky.",
    operationType: "Čerpací stanice, 2025", tags: ["Hluk v okolí", "Vzduchotechnika"], contactService: "Měření hluku a akustika"
  },
  earthworks: {
    id: "terenni-upravy-studie", slug: "hlukove-studie",
    title: "Hluk a prašnost při navážení materiálu",
    summary: "Při výpočtu hluku z dopravy, rozhrnování a hutnění materiálu jsme porovnali dvě polohy prací v areálu. V rozptylové studii jsme posoudili prašnost při běžném návozu i při nejvyšším očekávaném počtu jízd.",
    output: "Hluková a rozptylová studie pro jeden záměr.",
    operationType: "Terénní úpravy", tags: ["Hluková studie", "Rozptylová studie"], contactService: "Hlukové studie"
  },
  recyclingDispersion: {
    id: "rozptyl-recyklace", slug: "rozptylove-studie",
    title: "Recyklační středisko — Jihočeský kraj, 2025",
    summary: "Pro plánované recyklační středisko v areálu lomu jsme zpracovali rozptylovou studii a odborný posudek. Ve výpočtu jsme zahrnuli drcení a třídění materiálu, manipulaci a související dopravu.",
    output: "Rozptylová studie a odborný posudek pro povolovací dokumentaci.",
    operationType: "recyklační středisko v areálu lomu", tags: ["Rozptylové studie", "Odborné posudky", "Recyklace"], contactService: "Rozptylové studie"
  },
  ippcBio: {
    id: "ippc-bioodpad", slug: "ippc-integrovana-povoleni",
    title: "Integrované povolení pro zpracování biologických odpadů",
    summary: "Zpracovali jsme žádost o integrované povolení pro zařízení ke zpracování biologických odpadů, včetně popisu technologie a souvisejících odborných podkladů.",
    output: "Žádost o integrované povolení s přehledem odborných příloh.",
    operationType: "zařízení pro zpracování biologických odpadů", tags: ["IPPC", "Odpady"], contactService: "IPPC"
  },
  ippcLandfill: {
    id: "ippc-skladka", slug: "ippc-integrovana-povoleni",
    title: "Změna integrovaného povolení skládky",
    summary: "Připravili jsme žádost o změnu integrovaného povolení skládky s popisem zařízení, provozních podmínek a souvisejících vlivů na životní prostředí.",
    output: "Zpracovaná žádost o změnu IPPC a související podklady.",
    operationType: "odpadové zařízení — skládka", tags: ["IPPC", "Odpady"], contactService: "IPPC"
  },
  safetySheets: {
    id: "bezpecnostni-listy-smesi", slug: "bezpecnostni-listy",
    title: "Bezpečnostní listy stavebních směsí",
    summary: "Připravili jsme bezpečnostní listy pro spárovací hmotu a šamotovou maltu, včetně údajů o používání, zacházení a skladování.",
    output: "Zpracované bezpečnostní listy jednotlivých směsí.",
    operationType: "stavební směsi", tags: ["Bezpečnostní listy", "Chemické látky"], contactService: "Bezpečnostní listy"
  },
  chemicalReview: {
    id: "chemie-lepidla", slug: "chemicke-latky",
    title: "Posouzení lepidel v dřevozpracujícím provozu",
    summary: "Posoudili jsme bezpečnostní listy používaných lepidel a jejich souvislost s manipulací a pracovním prostředím. Připravili jsme písemné hodnocení a doporučení pro výběr směsí.",
    output: "Písemné hodnocení směsí a doporučení pro provoz.",
    operationType: "dřevozpracující provoz", tags: ["Chemické látky", "Bezpečnostní listy"], contactService: "Chemické látky"
  },
  ispopIndustry: {
    id: "ispop-vice", slug: "ispop",
    title: "ISPOP pro průmyslový areál",
    summary: "Zpracovali jsme souhrnnou provozní evidenci kotelen a technologie povrchové úpravy a podali hlášení do ISPOP. Součástí výstupu je potvrzení podání ze systému.",
    output: "Hlášení souhrnné provozní evidence a potvrzení podání.",
    operationType: "průmyslový areál s kotelnami a povrchovou úpravou", tags: ["ISPOP", "Ovzduší"], contactService: "ISPOP"
  },
  ispopMunicipal: {
    id: "ispop-kotelna-obce", slug: "ispop",
    title: "ISPOP pro obecní kotelnu na biomasu",
    summary: "Připravili jsme souhrnnou provozní evidenci kotelny na biomasu a podali hlášení do ISPOP. Součástí výstupu je potvrzení podání ze systému.",
    output: "Roční hlášení a potvrzení podání do ISPOP.",
    operationType: "obecní kotelna", tags: ["ISPOP", "Kotelny"], contactService: "ISPOP"
  },
  ghgData: {
    id: "ghg-overovani", slug: "ghg-overovani",
    title: "Kontrola energetických dat a přepočet emisí GHG",
    summary: "Zrevidovali jsme energetická data výrobního podniku a související emisní výpočty pro nakoupenou elektřinu. Výstup zahrnoval výpočtový soubor a vysvětlení změn. Nejde o akreditované ověření EU ETS.",
    output: "Výpočtový soubor a písemné vysvětlení úprav emisních dat.",
    operationType: "výrobní podnik", tags: ["GHG", "Emisní data"], contactService: "GHG"
  },
  eiaRecycling: {
    id: "eia-recyklace-kovu", slug: "eia-oznameni-zameru",
    title: "Oznámení záměru pro recyklaci kovů",
    summary: "Zpracovali jsme aktualizované oznámení záměru pro tepelné zpracování kovového recyklátu. Dokument zahrnul popis technologie, vlivy na okolí a vypořádání připomínek k původnímu oznámení.",
    output: "Aktualizované oznámení záměru EIA.",
    operationType: "provoz materiálového využití kovů", tags: ["EIA", "Recyklace"], contactService: "EIA a oznámení záměru"
  },
  operatingRules: {
    id: "provozni-rad-odpady", slug: "provozni-rady",
    title: "Aktualizace provozního řádu zkušebních pecí",
    summary: "Aktualizovali jsme provozní řád požární zkušebny se zkušebními pecemi. Dokument popisuje technologii, provozní evidenci a postupy při mimořádných stavech.",
    output: "Aktualizovaný provozní řád zdroje znečišťování ovzduší.",
    operationType: "požární zkušebna", tags: ["Provozní řád", "Ovzduší"], contactService: "Provozní řády"
  },
  diisocyanates: {
    id: "lakovna-diisokyanaty", slug: "mereni-diisokyanatu",
    title: "Pracovní ovzduší v lakovně s dvousložkovými nátěry",
    summary: "V lakovně jsme provedli odběry pro stanovení diisokyanátů a organických látek při běžném provozu s dvousložkovými nátěry.",
    output: "Protokol z měření pracovního ovzduší.",
    operationType: "lakovna ve výrobním závodě", tags: ["Diisokyanáty", "Pracovní prostředí"], contactService: "Měření pracovního prostředí"
  },
  heatPumpLoad: {
    id: "hluk-jednotka-zatizeni", slug: "mereni-hluku",
    title: "Hluk čerpadla při vysokém zatížení",
    summary: "Venkovní jednotku jsme spustili s cílem dosáhnout maximálního zatížení při měření hluku. V protokolu jsme popsali i nepravidelné zvuky z okolí, které tvořily hlukové pozadí.",
    output: "Protokol o měření hluku venkovní jednotky.",
    operationType: "Tepelné čerpadlo", tags: ["Hluk"], contactService: "Měření hluku a akustika"
  },
  weldingTools: {
    id: "svarovani-vrtani-brouseni", slug: "mereni-vibraci",
    title: "Hluk a vibrace při přípravě dílů ke svařování",
    summary: "V rozpisu směny svářeče jsme oddělili vrtání a broušení od svařování a přípravy materiálu. U vrtačky jsme měřili vibrace zvlášť na pravé a levé ruce.",
    output: "Samostatné protokoly o měření hluku a vibrací.",
    operationType: "Svařovna", tags: ["Vibrace"], contactService: "Měření vibrací"
  },
  powderOutlets: {
    id: "emise-praskova-lakovna-vyduchy", slug: "mereni-emisi",
    title: "Dva výduchy práškové lakovny",
    summary: "Na obou výduších jsme měřili sumu uhlovodíků. U každého jsme zaznamenali také teplotu, rychlost proudění a relativní vlhkost odváděného vzduchu.",
    output: "Protokol s výsledky pro jednotlivé výduchy.",
    operationType: "Prášková lakovna", tags: ["Emise"], contactService: "Měření emisí"
  },
  woodBoiler: {
    id: "emise-spaliny-drevni-biomasa", slug: "mereni-emisi",
    title: "Složení spalin kotle na dřevní biomasu",
    summary: "Ve spalinách jsme měřili oxid uhelnatý, oxid siřičitý, oxidy dusíku a tuhé znečišťující látky. U stejného kotle jsme také stanovili obsah kyslíku a parametry proudění spalin.",
    output: "Protokol o měření emisí kotle na biomasu.",
    operationType: "Kotelna", tags: ["Emise"], contactService: "Měření emisí"
  },
  biomethaneNotice: {
    id: "eia-uprava-bioplynu", slug: "eia-oznameni-zameru",
    title: "Změna technologie bioplynové stanice",
    summary: "V oznámení záměru EIA jsme popsali dosavadní provoz bioplynové stanice a plánovanou úpravu technologie. Zahrnuli jsme výrobu biometanu i jeho vtláčení do distribuční sítě.",
    output: "Oznámení záměru pro změnu stávajícího zařízení.",
    operationType: "Výroba biometanu", tags: ["EIA"], contactService: "EIA a oznámení záměru"
  },
  farmNotice: {
    id: "eia-upravy-staje", slug: "eia-oznameni-zameru",
    title: "Modernizace zemědělského areálu",
    summary: "Pro plánovanou modernizaci zemědělského areálu jsme zpracovali oznámení záměru EIA. Součástí popisu byly úpravy stávající stáje.",
    output: "Oznámení záměru s popisem změn v areálu.",
    operationType: "Zemědělství", tags: ["EIA"], contactService: "EIA a oznámení záměru"
  },
  foundryClimate: {
    id: "mikroklima-kontrola-odlitku", slug: "mereni-mikroklimatu",
    title: "Mikroklima při kontrole výrobků ve slévárně",
    summary: "Měřili jsme podmínky na stanovištích, kde pracovníci kontrolují výrobky pomocí měrek. V protokolu jsme přiřadili stanoviště k jednotlivým lisům a popsali i podmínky v místnosti pro přestávky.",
    output: "Protokol o měření mikroklimatu na pracovištích.",
    operationType: "Slévárna", tags: ["Mikroklima"], contactService: "Měření mikroklimatu"
  },
  classroomLight: {
    id: "osvetleni-uceben", slug: "mereni-osvetleni",
    title: "Osvětlení učeben v přístavbě školy",
    summary: "V učebnách jsme měřili osvětlení při současném působení denního a elektrického světla. V dokumentaci jsme rozlišili pracovní plochy a tabule, pro které projekt počítal se samostatnými svítidly.",
    output: "Protokol o měření osvětlení učeben.",
    operationType: "Školní budova", tags: ["Osvětlení"], contactService: "Měření osvětlení"
  },
  blastingDust: {
    id: "emise-tryskaci-zarizeni", slug: "mereni-emisi",
    title: "Prach na výduchu tryskacího zařízení",
    summary: "Ve vzduchu odváděném z tryskacího zařízení jsme měřili obsah tuhých znečišťujících látek. Na stejném výduchu jsme zaznamenali teplotu, rychlost proudění a relativní vlhkost vzduchu.",
    output: "Protokol o měření emisí z tryskacího zařízení.",
    operationType: "Tryskání", tags: ["Emise"], contactService: "Měření emisí"
  },
  chemicalTraining: {
    id: "skoleni-chemie-smesi", slug: "skoleni-chemicke-legislativy",
    title: "Označování a skladování směsí v praxi",
    summary: "Pro firemní školení jsme připravili příklady práce s chemickými látkami a směsmi. Do osnovy jsme zařadili aktualizaci bezpečnostních listů, označování obalů a skladování. Na jednotlivá témata navazoval kontrolní test.",
    output: "Osnova školení a test k ověření znalostí.",
    operationType: "Periodické školení", tags: ["Školení"], contactService: "Školení chemického zákona / chemické legislativy"
  },
  daylightStudy: {
    id: "denni-svetlo-vystavba", slug: "vypocty-osvetleni",
    title: "Jak výstavba ovlivní denní světlo v místnostech",
    summary: "Pro dvě místnosti jsme vypočítali činitel denní osvětlenosti. Porovnali jsme, kolik denního světla do nich proniká nyní a kolik by ho podle výpočtu měly po dokončení stavby.",
    output: "Studie denního osvětlení s porovnáním obou variant.",
    operationType: "Plánovaná výstavba", tags: ["Denní osvětlení"], contactService: "Výpočty osvětlení"
  },
  garageSound: {
    id: "nepruzvucnost-strop-garaz", slug: "akusticke-posudky",
    title: "Orientační měření neprůzvučnosti stropu garáže",
    summary: "Zjišťovali jsme, jak strop mezi garáží a byty nad ní tlumí zvuk šířený vzduchem. Měření mezi garáží a vybranými obytnými místnostmi bylo orientační a proběhlo mimo rozsah akreditace.",
    output: "Protokol o orientačním měření vzduchové neprůzvučnosti mimo rozsah akreditace.",
    operationType: "Bytový dům", tags: ["Stavební akustika"], contactService: "Měření hluku a akustika"
  },
  heatStation: {
    id: "hluk-predavaci-stanice", slug: "mereni-hluku",
    title: "Hluk předávací stanice tepla před kolaudací",
    summary: "Pro účely kolaudace jsme měřili hluk z provozu domovní předávací stanice tepla. Měřicí místo jsme zvolili v chráněném vnitřním prostoru stavby.",
    output: "Protokol o měření hluku při provozu předávací stanice.",
    operationType: "Vytápění budovy", tags: ["Hluk"], contactService: "Měření hluku a akustika"
  },
  heatWork: {
    id: "tepelna-zatez-obsluha", slug: "mereni-tepelna-chladova-zatez",
    title: "Tepelné podmínky při obsluze sušicích bubnů",
    summary: "U obsluhy sušicích bubnů jsme měřili teplotu v různých výškách nad podlahou. Pro posouzení tepelné zátěže jsme zaznamenali také délku jednotlivých činností a pracovní oděv obsluhy.",
    output: "Protokol s výsledky měření mikroklimatu a popisem práce během směny.",
    operationType: "Výrobní provoz", tags: ["Tepelná zátěž"], contactService: "Měření tepelné a chladové zátěže"
  },
  weldingMetals: {
    id: "kovy-svarecske-dymy", slug: "pracovni-prostredi",
    title: "Kovy ve svářečských dýmech",
    summary: "Do měření jsme zahrnuli svářeče pracující metodami MAG a TIG i obsluhu svařovacího robota, která sama nesvařovala. U odebraných vzorků jsme sledovali obsah kovů ve svářečských dýmech.",
    output: "Protokol o odběru a analýze vzorků pracovního ovzduší podle pracovišť.",
    operationType: "Svařovna", tags: ["Kovy"], contactService: "Měření pracovního prostředí"
  },
  dustTasks: {
    id: "prasnost-vyrobni-ukony", slug: "pracovni-prostredi",
    title: "Osobní odběry prachu při různých výrobních úkonech",
    summary: "Prašnost jsme měřili přímo u pracovníků při vybraných výrobních úkonech. Osobními odběry jsme zachytili vdechovatelnou frakci aerosolu a výsledky přiřadili k jednotlivým činnostem.",
    output: "Protokol o měření koncentrace prachu při vybraných činnostech.",
    operationType: "Výroba", tags: ["Prašnost"], contactService: "Měření pracovního prostředí"
  },
  coatingSheets: {
    id: "natery-listy-odbery", slug: "chemicke-latky",
    title: "Od bezpečnostních listů k odběrům v lakovně",
    summary: "Při výběru látek pro osobní odběry jsme porovnali bezpečnostní listy se štítky přípravků používaných během měření. Do výběru jsme zahrnuli i organická rozpouštědla z nátěrových systémů.",
    output: "Přehled sledovaných látek a výsledky osobních odběrů v pracovním ovzduší.",
    operationType: "Povrchové úpravy", tags: ["Chemické látky"], contactService: "Chemické látky v provozu"
  },
  paintRules: {
    id: "provozni-rad-praskova-lakovna", slug: "provozni-rady",
    title: "Postup při poruše v práškové lakovně",
    summary: "Pro práškovou lakovnu jsme zpracovali provozní řád zdroje znečišťování ovzduší. Samostatně jsme popsali postup při závadách a haváriích, jejich hlášení a způsob odhadu emisí při poruše.",
    output: "Provozní řád se samostatnou částí pro mimořádné situace.",
    operationType: "Prášková lakovna", tags: ["Provozní řády"], contactService: "Provozní řády"
  },
  biogasEngine: {
    id: "emise-kogenerace-bioplyn", slug: "mereni-emisi",
    title: "Emise kogenerační jednotky na bioplyn",
    summary: "Ve spalinách kogenerační jednotky jsme měřili koncentrace oxidu uhelnatého a oxidů dusíku. Současně jsme zjišťovali obsah kyslíku a parametry proudění spalin.",
    output: "Protokol o měření emisí na výduchu kogenerační jednotky.",
    operationType: "Bioplynová stanice", tags: ["Emise"], contactService: "Měření emisí"
  },
  ceramicDryer: {
    id: "emise-rozprachova-susarna", slug: "mereni-emisi",
    title: "Prach na výduchu rozprachové sušárny",
    summary: "Při sušení keramické suspenze jsme na výduchu sledovali tuhé znečišťující látky. Prach jsme zachytili na filtru a jeho množství stanovili vážením.",
    output: "Protokol o měření emisí zahrnující stanovení tuhých znečišťujících látek.",
    operationType: "Keramická výroba", tags: ["Emise"], contactService: "Měření emisí"
  },
  sawmillDust: {
    id: "emise-odsavani-pilnice", slug: "mereni-emisi",
    title: "Emise prachu z odsávání pilnice",
    summary: "Na výduchu odsávání od strojů v pilnici jsme měřili tuhé znečišťující látky. Zaznamenali jsme také, které stroje byly v době odběru v provozu.",
    output: "Protokol o měření emisí prachu s popisem provozu pilnice během odběru.",
    operationType: "Pilařská výroba", tags: ["Emise"], contactService: "Měření emisí"
  },
  dieselPermit: {
    id: "povoleni-motorgenerator", slug: "povoleni-provozu",
    title: "Podklady k povolení dieselového motorgenerátoru",
    summary: "Zpracovali jsme odborný posudek a žádost o změnu povolení provozu pro nový dieselový motorgenerátor ve výrobním areálu.",
    output: "Odborný posudek a žádost o změnu povolení provozu.",
    operationType: "motorgenerátor ve výrobním areálu", tags: ["Povolení provozu", "Odborný posudek"], contactService: "Odborné posudky"
  }
} satisfies Record<string, ArchivedPractice>;

export function practiceNote(key: keyof typeof archivedPractice): ServiceEvidence {
  const item = archivedPractice[key];
  const group = referenceExampleGroups.find(group => group.exampleIds.includes(item.id));
  return { title: item.title, summary: item.summary, output: item.output, referenceHref: group ? "/reference#" + group.id : undefined };
}
