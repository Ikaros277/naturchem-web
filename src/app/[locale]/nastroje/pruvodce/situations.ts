import type { Guidance } from "./results";
import type { Question } from "./questions";

// Practical branches do not decide whether a test is mandatory from a device name.
const solutions: Record<string, Guidance> = {
  kolaudaceKlima: {
    title: "Mikroklima před kolaudací",
    answer: "Ověřte, pro které místnosti a podmínky úřad žádá měření",
    rule: "Požadavek na teplotu, vlhkost nebo proudění vzduchu se může týkat konkrétních pracovišť. Hodnocení zátěže zaměstnanců teplem má jiné zadání.",
    action: "V půdorysu označte místa práce, přívody vzduchu a zdroje tepla. S technikem domluvte, zda má při měření běžet výroba a jak nastavit větrání. Pokud část technologie chybí, ověřte předem, co lze doložit nyní.",
    docs: "Podmínku úřadu, půdorys, popis činností a stav vytápění, chlazení a větrání.",
    offer: "Upřesníme s Vámi podmínky měření mikroklimatu a v protokolu popíšeme i provoz během měření.",
    service: "klima", sources: ["building", "risk", "heat"]
  },
  kolaudaceVzduch: {
    title: "Prach a chemické látky před kolaudací",
    answer: "Rozlište měření na pracovišti od měření na výduchu",
    rule: "Expozici zaměstnance posuzujeme při práci. Protokol o emisích z odsávání do venkovního ovzduší vypovídá o jiném místě i účelu měření.",
    action: "Označte operace, při kterých se látky uvolňují, a dobu, kterou u nich lidé stráví. Pokud výroba ještě neběží, vyjasněte s úřadem, za jakého provozu bude možné požadované hodnoty doložit.",
    docs: "Znění podmínky, seznam profesí, materiály, bezpečnostní listy a popis odsávání.",
    offer: "Navrhneme odběry podle používaných látek a připravíme protokol pro požadovaná pracoviště.",
    service: "prace", sources: ["building", "substances", "risk"]
  },
  kolaudacePrace: {
    title: "Hluk uvnitř provozu před kolaudací",
    answer: "Přiřaďte stroje a hlučné operace ke konkrétním profesím",
    rule: "Při hodnocení hluku u zaměstnanců záleží na tom, kde a jak dlouho pracují. Měření před fasádou sousedního domu tuto otázku neřeší.",
    action: "Sepište, které stroje běží současně, kdy obsluha střídá pracoviště a zda při zkouškách dosáhnete obvyklé zátěže. Znění podmínky porovnejte s plánovaným režimem směny.",
    docs: "Požadavek na hluk, půdorys haly, stroje a časový rozpis směny.",
    offer: "Domluvíme měření hluku při práci a předáme protokol s popisem provozních podmínek.",
    service: "hluk", sources: ["building", "workplace", "risk"]
  },
  svetloNavrh: {
    title: "Výpočty osvětlení",
    answer: "Označte ve výkresu místa, kde potřebujete světlo ověřit",
    rule: "Při výběru svítidel nebo změně dispozice porovnejte varianty výpočtem. Pokud potřebujete protokol o skutečném osvětlení po montáži, zvolte měření na místě.",
    action: "U pracovišť zakreslete stroje, regály a výšku pracovních ploch. Pro posouzení denního světla a zastínění vyznačte okna, světové strany a okolní budovy.",
    docs: "Půdorys, řez, účel výpočtu a dostupné údaje o svítidlech nebo zasklení.",
    offer: "Porovnáme varianty osvětlení a výsledky vyznačíme v půdorysu. U zastínění a proslunění nejprve ověříme, zda můžeme požadované posouzení zpracovat.",
    contactLabel: "Poptat výpočet osvětlení",
    service: "svetloNavrh", sources: []
  },
  svetloVenku: {
    title: "Osvětlení venkovního pracoviště",
    answer: "Vyznačte, kde lidé pracují a kudy se pohybují",
    rule: "Na nakládací rampě potřebují lidé dobře vidět na štítky i na cestu mezi vozidly. Uveďte, kde čtou drobný tisk, kde manipulují s nákladem a kudy procházejí.",
    action: "Zakreslete nakládací místa, trasy a překážky, které stíní svítidlům. Domluvte termín za tmy při běžném nastavení osvětlení. Uveďte, pokud se část světel v noci vypíná.",
    docs: "Situaci areálu, provozní dobu a projekt osvětlení, případně požadavek úřadu.",
    offer: "Změříme umělé osvětlení na venkovních pracovištích a zpracujeme protokol.",
    service: "svetlo", sources: ["lighting"]
  },
  rizikovaDva: {
    title: "Druhá riziková kategorie (2R)",
    answer: "Zjistěte, pro které práce a faktory platí rizikový režim",
    rule: "U práce ve druhé kategorii může o rizikovosti rozhodnout příslušný orgán ochrany veřejného zdraví nebo ji stanoví zvláštní předpis. Samotný údaj „2“ v protokolu o jednom faktoru režim celé práce neurčuje.",
    action: "Vycházejte z rozhodnutí nebo příslušného předpisu. Veďte u zaměstnanců evidenci rizikových prací podle § 40. Ověřte termíny kontrolních měření a s poskytovatelem pracovnělékařských služeb projděte režim prohlídek. Pokud se podmínky mění a změna má vliv na zařazení, bezodkladně předložte žádost příslušnému orgánu ochrany veřejného zdraví.",
    docs: "Rozhodnutí, označení prací a faktorů, přehled změn a poslední protokoly. Osobní evidenci zaměstnanců nám neposílejte.",
    offer: "Podle rozhodujících faktorů domluvíme potřebná měření a připravíme podklady pro hygienickou stanici.",
    service: "prace", sources: ["category", "risky", "categoryChange"]
  },
  jinyFaktor: {
    title: "Další faktory pracovních podmínek",
    answer: "Určete faktor, který je pro práci rozhodující",
    rule: "Například zraková zátěž a osvětlení jsou dvě odlišné otázky. Samotná hodnota osvětlenosti neurčí kategorii práce z hlediska zrakové zátěže.",
    action: "Sepište pracovní úkony, jejich četnost a trvání. Podle kritérií vyhlášky o kategorizaci prací určete, který faktor se na práci vztahuje. Nejasný rozsah hodnocení proberte s hygienickou stanicí.",
    docs: "Popis směny a pracoviště, dostupná hodnocení a případný požadavek úřadu.",
    offer: "Ověřte, zda potřebujete specializované posouzení. Rozsah měření s Vámi můžeme upřesnit podle konkrétního faktoru.",
    sources: ["category", "factors", "risk"], enquiry: "Rozsah hodnocení pracovních podmínek"
  },
  ippcKontrola: {
    title: "Plnění podmínek integrovaného povolení",
    answer: "Ke každé podmínce přiřaďte doklad a termín",
    rule: "Jako provozovatel předávejte úřadu každý rok elektronickou zprávu o plnění podmínek. Rozsah stanoví integrované povolení. Vycházejte z jeho aktuálního znění včetně změn.",
    action: "Rozdělte podmínky podle zařízení a oblastí. K požadovaným měřením připojte protokoly a k hlášením potvrzení o podání. U chybějících záznamů zjistěte, jaké období nepokrývají, a projednejte další postup s příslušným úřadem.",
    docs: "Úplné znění povolení, zprávu za minulé období, přehled monitorování a změny v provozu.",
    service: "ippc", offer: "Projdeme jednotlivé podmínky a pomůžeme s podklady ke splnění povinností.",
    sources: ["ippcDuties"]
  },
  kontrolaCizp: {
    title: "Kontrola zdroje znečišťování ovzduší",
    answer: "Ke každému kontrolovanému zdroji přiřaďte jeho provozní záznamy",
    rule: "Rozsah kontroly zjistíte z požadavku inspekce. Podklady za celou provozovnu mohou zahrnovat i zařízení, na která se dotaz nevztahuje.",
    action: "Označte období a výduchy, kterých se kontrola týká. Porovnejte skutečnou technologii s povolením, pokud bylo vydáno. Připojte příslušnou evidenci, dostupné protokoly a potvrzení o hlášeních. Pokud doklad chybí, popište inspekci skutečný stav a ověřte způsob doplnění.",
    docs: "Požadavek ČIŽP, seznam zdrojů, dostupná rozhodnutí, záznamy o provozu a změnách.",
    service: "ispop", contactLabel: "Probrat podklady pro ČIŽP",
    offer: "Porovnáme evidenci s požadavkem inspekce a upřesníme, které doklady nebo měření potřebujete doplnit.",
    sources: ["operator", "spe", "measurement"]
  },
  pristupIspop: {
    title: "Přístup k hlášení v ISPOP",
    answer: "Zkontrolujte, za který subjekt můžete hlášení podat",
    rule: "Přihlášení uživatele a oprávnění jednat za konkrétní firmu jsou dva rozdílné kroky.",
    action: "V CRŽP ověřte vazbu uživatele na správné IČO. Při externím zpracování zkontrolujte také rozsah a platnost zmocnění. Pokud v ISPOP chybí provozovna, porovnejte její identifikátor s posledním podáním a obraťte se na podporu systému.",
    docs: "IČO, identifikátor provozovny, ohlašovací rok a typ formuláře. Heslo ani přístupové kódy nesdílejte.",
    service: "ispop", offer: "Upřesníme postup zastoupení a po domluvě hlášení zpracujeme i podáme.",
    sources: ["crzp", "reporting"]
  },
  overeniEts: {
    title: "Nezávislé ověření EU ETS",
    answer: "Obraťte se na akreditovaného ověřovatele pro Vaši činnost",
    rule: "Zpracování výpočtu emisí a nezávislé ověření výkazu jsou dvě různé služby.",
    action: "V registru akreditovaných subjektů ověřte, že rozsah akreditace pokrývá Vaši činnost. Dohodněte s ověřovatelem termín a způsob předání výkazu a záznamů.",
    docs: "Monitorovací plán, výkaz emisí, údaje o zařízení a podklady k výpočtu.",
    offer: "Nezávislé akreditované ověření EU ETS neposkytujeme. Pokud potřebujete připravit výpočet, vraťte se k volbě podkladů pro EU ETS.",
    sources: ["verification", "ets"]
  },
  stavbaHluk: {
    title: "Hluk během výstavby",
    answer: "Rozdělte stavbu na etapy s odlišným hlukem",
    rule: "Demolice, zemní práce a dokončování stavby se liší hlučností, dobou trvání i polohou strojů. Studie plánované stavby a měření probíhajících prací odpovídají na různé otázky.",
    action: "Vyznačte nejbližší obytné domy, polohu strojů a trasy nákladních aut. Uveďte, které činnosti poběží současně, v jaké denní době a jak dlouho. Se zadavatelem ověřte, které etapy má studie posoudit.",
    docs: "Situaci stavby, harmonogram, technické listy strojů a předpokládanou dopravu.",
    service: "studie", sources: ["noise", "equipment"],
    offer: "Zpracujeme hlukovou studii pro plánované stavební práce a posoudíme varianty organizace stavby."
  }
};

const installations = [
  ["kotel", "Kotelna", "Ke každému kotli přiřaďte jeho palivo a komín", "Uveďte, které kotle mohou běžet současně a při jakém zatížení. Pokud měníte palivo, popište i původní stav.", "Štítky kotlů, jmenovité tepelné příkony, paliva a zapojení spalinových cest."],
  ["lakovna", "Lakovna", "Oddělte výduchy z nanášení, sušení a čištění", "Zjistěte, které činnosti mají společné odsávání a kdy probíhá běžný výrobní cyklus. Zahrňte i používaná ředidla a čisticí prostředky.", "Seznam nátěrových hmot, spotřeby, bezpečnostní listy, schéma odsávání a způsob čištění vzduchu."],
  ["bioplyn", "Bioplynová stanice", "Rozlište jednotlivé motory a jejich výfuky", "Zjistěte, které jednotky budou během měření v chodu. Uveďte změny motoru, paliva nebo čištění spalin od posledního měření.", "Seznam jednotek, příkony, palivo, provozní hodiny a schéma výfuků."],
  ["drevo", "Dřevozpracující provoz", "Zjistěte, kam vede odsávání od jednotlivých strojů", "Rozlište vzduch odváděný ven od vzduchu vraceného do haly. Pro popis výrobního režimu uveďte souběh broušení, řezání a dalších operací.", "Schéma odsávání, filtry, místa výduchů a zpracovávané materiály."],
  ["susarna", "Sušárna", "Popište celý cyklus sušení", "Rozlište odvod spalin od odtahu ze sušicího prostoru. Uveďte, kdy se mění výkon, materiál nebo provozní teplota.", "Sušený materiál, způsob ohřevu, délku cyklu a schéma odtahů."],
  ["agregat", "Dieselagregát", "Uveďte, kdy a proč se agregát spouští", "Odlište záložní provoz, pravidelné zkoušky a běžnou výrobu elektřiny. Než stanovíte termín měření, ověřte, jaký režim se na stroj vztahuje.", "Údaje o motoru, tepelný příkon, palivo, účel a záznamy o provozních hodinách."],
  ["kovy", "Kovy v emisích", "Přiřaďte požadované prvky ke konkrétním výduchům", "Porovnejte seznam požadovaných kovů s používanými surovinami a povrchovými úpravami. Rozlište požadavek na jednotlivé prvky a na jejich skupiny.", "Soupis látek, technologii, odlučování a příslušnou část zadání."],
  ["ostatni", "Jiná technologie", "Popište cestu od výrobní operace až k výduchu", "Uveďte, co se ve výrobě zpracovává, jak vznikají emise a kde se zachycují. Zakreslete, které linky mají společné odsávání.", "Popis technologie, kapacitu, materiály, výduchy a běžnou dobu provozu."]
] as const;

for (const [id, label, answer, action, docs] of installations) {
  solutions[id] = {
    title: "Měření emisí: " + label, answer, action,
    rule: "Povinnost měřit, rozsah látek a termín závisí na zařazení a režimu konkrétního zdroje. Pokud máte povolení nebo poslední protokol, přiložte je k zadání.",
    docs, service: "emise", airGuide: true,
    offer: "Upřesníme, které výduchy a látky připadají v úvahu, a domluvíme podmínky měření.",
    sources: ["air", "period", "measurement", "terms", "ispopJme"]
  };
}

export const solutionIds = Object.keys(solutions);

export function extendSituations(questions: Record<string, Question>, results: Record<string, Guidance>) {
  Object.assign(results, solutions);
  function insert(parent: string, before: string, ...choices: [string, string][]) {
    const { options } = questions[parent];
    const index = options.findIndex(item => item.next === before);
    if (index < 0) throw new Error("Missing guide option " + parent + "/" + before);
    questions[parent] = {
      ...questions[parent],
      options: [...options.slice(0, index), ...choices.map(([next, label]) => ({ next, label })), ...options.slice(index)]
    };
  }
  function rename(parent: string, next: string, label: string) {
    const group = questions[parent];
    questions[parent] = { ...group, options: group.options.map(item => item.next === next ? { ...item, label } : item) };
  }

  questions.mereniDruh = {
    title: "Pro které zařízení připravujete měření emisí?",
    help: "Tady najdete podklady k objednání. Pokud zatím nevíte, zda musíte měřit, vyberte možnost ověření povinnosti.",
    options: [
      ...installations.map(([next, label]) => ({ next, label })),
      { next: "zdroj", label: "Nejdřív potřebuji ověřit povinnost měřit" }
    ]
  };
  insert("ippc", "ippcNove", ["ippcKontrola", "Ano, potřebujeme zkontrolovat plnění podmínek"]);
  insert("vyzvaProjekt", "zadani", ["priloha", "Doplnění odborné přílohy k dokumentaci"]);
  insert("vyzvaHluk", "zadani", ["stavbaHluk", "Studie pro plánovanou výstavbu"]);
  insert("vyzvaPrace", "zadani", ["rizikovaDva", "Podklady k práci zařazené do 2R"]);
  insert("mereni", "mereni-plan", ["mereniDruh", "Chci poptat měření pro konkrétní technologii"]);
  insert("emise", "hlaseni", ["kontrolaCizp", "Kontrola ČIŽP nebo doplnění dokladů"]);
  insert("vyzvaOvzdusi", "zadani", ["kontrolaCizp", "Podklady ke kontrole ČIŽP"]);
  insert("hlaseni", "zadani", ["pristupIspop", "Přístup do ISPOP nebo zastoupení firmy"], ["overeniEts", "Nezávislé akreditované ověření EU ETS"]);
  insert("projekt", "priprava", ["svetloNavrh", "Výpočet osvětlení, zastínění nebo proslunění"]);
  insert("studie", "priloha", ["svetloNavrh", "Světelnětechnický výpočet"]);
  insert("prace", "svetlo", ["svetloNavrh", "Výpočet osvětlení před montáží nebo změnou dispozice"]);
  insert("projekt", "priprava", ["stavbaHluk", "Hluk během plánované výstavby"]);
  insert("projekt", "priprava", ["ghg", "Uhlíková stopa pro odběratele"]);
  insert("projekt", "rozptyl", ["dopady", "Hluková i rozptylová studie pro jeden projekt"]);
  insert("hlukProjekt", "hlukPlan", ["subHluk", "Máme zadání hlukové studie a hledáme zpracovatele"]);
  insert("hluk", "hlukNejasny", ["akustika", "Přenos zvuku technologie mezi místnostmi"], ["stavbaHluk", "Plánujeme hlučné stavební práce"]);
  insert("stavba", "projekt", ["stavbaHluk", "Hluk při stavbě před zahájením prací"]);
  insert("kolaudace", "kolaudaceMereni",
    ["svetloVenku", "Osvětlení venkovního pracoviště"],
    ["kolaudaceKlima", "Mikroklima, teplota, vlhkost nebo proudění vzduchu"],
    ["kolaudacePrace", "Hluk na pracovištích uvnitř provozu"],
    ["kolaudaceVzduch", "Prach nebo chemické látky na pracovištích"]);
  rename("kolaudace", "kolaudaceSvetlo", "Osvětlení vnitřních pracovišť s trvalou prací");
  insert("prace", "posouzeni", ["svetloVenku", "Osvětlení venkovních pracovišť"], ["protokolPrace", "Hygiena žádá doplnění protokolu"]);
  rename("prace", "svetlo", "Osvětlení pracoviště uvnitř budovy");
  insert("kategorie", "kategorieJine", ["svetlo", "Osvětlení pracovního místa"]);
  rename("kategorie", "kategorieJine", "Fyzická zátěž nebo pracovní poloha");
  insert("kategorie", "kategorieJine", ["jinyFaktor", "Zraková zátěž nebo jiný faktor"]);
  insert("kategorie", "kategorieVic", ["rizikovaDva", "Práce ve druhé rizikové kategorii (2R)"]);
  for (const id of ["kategorieVic", "zaverTeplo", "vysledekPrace"]) {
    rename(id, "kategorieDva", "Druhá kategorie nové práce bez rizikového režimu");
    insert(id, "kategorieTri", ["rizikovaDva", "Máme potvrzenou druhou rizikovou kategorii (2R)"]);
  }
}
