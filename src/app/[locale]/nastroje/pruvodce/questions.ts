import type { ServiceIconKey } from "@/lib/service-icons";

export const airGuidePath = "/nastroje/pruvodce-stacionarnim-zdrojem/";

type Choice = {
  label: string;
  next: string;
  note?: string;
  icon?: ServiceIconKey;
};
export type Question = { title: string; options: Choice[]; help?: string };

const option = (next: string, label: string, note?: string, icon?: ServiceIconKey): Choice => ({ next, label, note, icon });

export const questions: Record<string, Question> = {
  start: {
    title: "Čeho se Váš dotaz týká?",
    options: [
      option("emise", "Emise a provoz zdroje", "Kotelna, lakovna, povolení, limity a hlášení"),
      option("prace", "Pracovní prostředí", "Kategorizace prací, teplo, hluk a další rizika"),
      option("hluk", "Hluk v okolí", "Sousedé, čerpadlo, provozovna nebo doprava"),
      option("projekt", "Projekt, studie a EIA", "Nový záměr, změna provozu nebo subdodávka"),
      option("stavba", "Stavba a kolaudace", "Nová hala, požadavky úřadu a protokoly"),
      option("chemie", "Chemické látky", "Bezpečnostní listy, značení, školení a expozice"),
      option("pomoc", "Nevím, kam můj případ patří")
    ]
  },
  emise: {
    title: "Co potřebujete u zdroje emisí zjistit?",
    options: [
      option("zdroj", "Jaké povinnosti má můj zdroj?", "Zařazení podle činnosti nebo kódu, limity, měření a provozní parametr", "emise"),
      option("povoleni", "Jak vyřídit nebo změnit povolení?", "Povolení provozu, provozní řád, posudek nebo IPPC", "povoleni"),
      option("mereni", "Měření emisí a ohlášení termínu", "První měření, opakování, změna termínu nebo protokol", "process-rozsah"),
      option("hlaseni", "Co mám evidovat nebo hlásit?", "ISPOP, skleníkové plyny a uhlíková stopa", "ispop"),
      option("rozptyl", "Požadují po mně rozptylovou studii", undefined, "rozptyl")
    ]
  },
  povoleni: {
    title: "V jaké fázi je Váš provoz?",
    options: [
      option("novyZdroj", "Připravujeme nový zdroj"),
      option("bezPovoleni", "Zdroj už běží a nemáme povolení"),
      option("zmenaZdroje", "Měníme technologii nebo kapacitu"),
      option("rad", "Potřebujeme provozní řád"),
      option("posudek", "Úřad žádá odborný posudek k ovzduší"),
      option("ippc", "Řešíme integrované povolení (IPPC)"),
      option("zdroj", "Nevím, zda potřebujeme povolení", "Prověřit zařazení podle technologie")
    ]
  },
  ippc: {
    title: "Máte už integrované povolení?",
    options: [
      option("ippcZmena", "Ano, plánujeme změnu zařízení"),
      option("ippcNove", "Ne, nebo potřebujeme ověřit, zda se nás IPPC týká")
    ]
  },
  hlaseni: {
    title: "Jaký výstup potřebujete?",
    options: [
      option("evidence", "Souhrnnou provozní evidenci do ISPOP"),
      option("mereni", "Ohlášení termínu nebo výsledku měření emisí"),
      option("ghg", "Uhlíkovou stopu nebo přehled pro odběratele"),
      option("ets", "Podklady pro vykazování emisí v EU ETS"),
      option("zadani", "Mám výzvu úřadu a nevím, jaké hlášení žádá")
    ]
  },
  evidence: {
    title: "Za který zdroj chcete podat hlášení?",
    help: "Pokud máte v areálu několik různých zdrojů, ověřte každý zvlášť.",
    options: [
      option("spe", "Vyjmenovaný zdroj v běžném provozu", "Například lakovna nebo kotelna, která spadá do přílohy č. 2"),
      option("chov", "Samotný chov hospodářských zvířat"),
      option("vojensky", "Zdroj ve vojenském objektu"),
      option("mimoSeznam", "Zdroj, který prokazatelně není vyjmenovaný"),
      option("zdroj", "Nevím, zda je náš zdroj vyjmenovaný", "Prověřit podle činnosti a kapacity")
    ]
  },
  prace: {
    title: "Jaký problém na pracovišti řešíte?",
    options: [
      option("kategorie", "Zařazení práce do kategorie", "Nová profese, změna podmínek nebo podklady pro hygienu", "posudek"),
      option("teplo", "Horko, chlad nebo mikroklima", "Práce u pecí, v hale, venku či v chladírně", "mikroklima"),
      option("hlukPrace", "Hluk při práci", undefined, "hluk"),
      option("vibrace", "Vibrace nářadí, vozidel nebo pevných strojů", undefined, "vibrace"),
      option("ovzdusi", "Prach, výpary nebo chemické látky", undefined, "chemie"),
      option("svetlo", "Osvětlení pracovního místa", undefined, "osvetleni"),
      option("posouzeni", "Potřebujeme určit, co měřit", undefined, "process-posouzeni")
    ]
  },
  kategorie: {
    title: "Řešíte celou práci, nebo konkrétní faktor?",
    options: [
      option("horko", "Zátěž teplem"),
      option("chlad", "Zátěž chladem"),
      option("hlukPrace", "Hluk ve směně"),
      option("vibrace", "Vibrace"),
      option("ovzdusi", "Prach a chemické látky"),
      option("kategorieVic", "Zařazení práce a podání na hygienu", "Nová práce, změna, více rizik i známá kategorie"),
      option("kategorieJine", "Jiný faktor, například fyzická zátěž nebo pracovní poloha")
    ]
  },
  kategorieVic: {
    title: "Jaká je situace na pracovišti?",
    help: "Pokud se změnila technologie, délka expozice nebo režim směn, zvolte změnu podmínek.",
    options: [
      option("kategorieNova", "Zavádíme novou práci", "Zatím nevíme, do které kategorie bude patřit"),
      option("kategorieZmena", "Změnily se podmínky stávající práce"),
      option("kategorieSoubeh", "Potřebujeme posoudit několik faktorů ve směně"),
      option("kategorieDva", "U nové práce nám vyšla druhá kategorie", "Bez rozhodnutí o rizikové práci"),
      option("kategorieTri", "U nové práce navrhujeme třetí nebo čtvrtou kategorii")
    ]
  },
  teplo: {
    title: "K čemu mají výsledky sloužit?",
    options: [
      option("horko", "Kategorizace práce z hlediska zátěže teplem"),
      option("ochrana", "Ochrana zaměstnanců při práci v horku"),
      option("chlad", "Posouzení zátěže chladem"),
      option("klima", "Kontrola teploty, vlhkosti a proudění vzduchu")
    ]
  },
  horko: {
    title: "Kde zaměstnanci pracují v horku?",
    options: [
      option("uvnitr", "Uvnitř budovy", "Hala, kuchyně nebo pracoviště u pece"),
      option("venku", "Na venkovním pracovišti"),
      option("stridani", "Střídají prostředí nebo se pracoviště nedá snadno zařadit")
    ]
  },
  venku: {
    title: "Co už o venkovní práci víte?",
    options: [
      option("teploVenku", "Máme jen teplotu vzduchu nebo předpověď"),
      option("teploVenkovniProtokol", "Máme hodnocení venkovní práce pro současný provoz"),
      option("teploZmena", "Změnily se podmínky nebo pracovní postup")
    ]
  },
  uvnitr: {
    title: "Máte už hodnocení zátěže pro typickou směnu?",
    help: "Vyberte podklad, který máte pro tuto práci a současné provozní podmínky.",
    options: [
      option("teploBez", "Nemáme měření, známe jen podmínky na pracovišti"),
      option("teploTeplomer", "Známe jen teplotu vzduchu"),
      option("zaverTeplo", "Máme protokol s hodnocením tepelné zátěže"),
      option("teploZmena", "Protokol máme, ale práce nebo technologie se změnila")
    ]
  },
  zaverTeplo: {
    title: "Znáte výslednou kategorii celé práce?",
    help: "Hodnocení samotného tepla může být jiné než výsledná kategorie práce po zohlednění všech faktorů.",
    options: [
      option("kategorieDva", "Navrhujeme druhou kategorii pro nově zahájenou práci"),
      option("kategorieTri", "Navrhujeme třetí nebo čtvrtou kategorii pro nově zahájenou práci"),
      option("teploZmena", "Řešíme změnu u už zařazené práce"),
      option("teploProtokol", "Známe jen výsledek pro teplo nebo si nejsme jistí")
    ]
  },
  vibrace: {
    title: "Jakým způsobem se vibrace přenášejí?",
    options: [
      option("ruce", "Do rukou přes nářadí, rukojeť stroje nebo držený díl"),
      option("telo", "Přes sedadlo nebo podlahu vozidla", "Také při střídání jízdy a práce u stroje"),
      option("stanoviste", "Na celé tělo přes podlahu, plošinu nebo sedadlo u pevného stroje"),
      option("oboji", "Na ruce i celé tělo, nebo si nejsme jistí")
    ]
  },
  ovzdusi: {
    title: "S čím zaměstnanci pracují?",
    options: [
      option("iso", "PUR pěny, dvousložkové laky nebo lepidla s diisokyanáty"),
      option("prach", "Prach, aerosoly nebo svářečské dýmy"),
      option("vypary", "Rozpouštědla, výpary nebo jiné chemické látky"),
      option("posouzeni", "Potřebujeme pomoci s výběrem látek")
    ]
  },
  hluk: {
    title: "Jakou situaci s hlukem řešíte?",
    options: [
      option("byt", "Ze sousedního bytu nebo domu", "Hlasy, hudba, kroky nebo technické zařízení", "audience-budovy"),
      option("technika", "Z čerpadla, klimatizace nebo větrání", undefined, "akustika"),
      option("provozovna", "Z provozovny, staveniště nebo výrobní haly", undefined, "emise"),
      option("doprava", "Ze silnice nebo železnice", undefined, "hlukova-studie"),
      option("hlukProvoz", "Provozujeme nebo plánujeme zdroj hluku", "Stížnost, měření v okolí nebo hluková studie", "emise"),
      option("hlukPrace", "Hluk při práci zaměstnanců", undefined, "pracovni-prostredi"),
      option("hlukNejasny", "Zdroj se nám nedaří určit", undefined, "process-posouzeni")
    ]
  },
  hlukProvoz: {
    title: "Co potřebujete zjistit jako provozovatel?",
    options: [
      option("hlukFirma", "Sousedé si stěžují na provoz"),
      option("hlukDoklad", "Potřebujeme změřit hluk u okolních domů"),
      option("hlukPlan", "Připravujeme nový provoz nebo změnu"),
      option("technika", "Řešíme čerpadlo, chlazení nebo větrání"),
      option("hlukOpatreni", "Chceme ověřit účinnost protihlukové úpravy")
    ]
  },
  byt: {
    title: "Co v bytě slyšíte?",
    options: [
      option("hlasy", "Hlasy, televizi, večírky nebo běžný pohyb sousedů"),
      option("konstrukce", "Po stavební úpravě jsou víc slyšet kroky a hovory"),
      option("hlukObcan", "Hučení vytápění, ventilace nebo tepelného čerpadla"),
      // Keep old saved paths valid. The resident now goes straight to hlukObcan.
      option("technika", "Technické zařízení v domě"),
      option("provozovna", "Hudbu nebo stroje z podnikání v domě"),
      option("hlukNejasny", "Nevím, odkud zvuk vychází")
    ]
  },
  technika: {
    title: "V jaké situaci zařízení řešíte?",
    options: [
      option("hlukObcan", "Hluk mě ruší doma"),
      option("hlukFirma", "Zařízení provozujeme a řešíme stížnost"),
      option("hlukPlan", "Zařízení teprve vybíráme nebo projektujeme")
    ]
  },
  provozovna: {
    title: "Čeho se hluk týká?",
    options: [
      option("hlukObcan", "Stroje, práce na stavbě nebo hudba uvnitř provozovny mě ruší doma"),
      option("hoste", "Ruší mě hlasy hostů nebo hudba pod širým nebem"),
      option("hlukFirma", "Provozujeme zdroj a potřebujeme doložit hluk v okolí"),
      option("hlukPlan", "Provoz teprve připravujeme")
    ]
  },
  projekt: {
    title: "Jaký podklad pro projekt potřebujete?",
    options: [
      option("eia", "Posouzení vlivů na životní prostředí (EIA)", "Ověření režimu záměru, oznámení a zjišťovací řízení", "eia"),
      option("studie", "Subdodávka studie pro projekt nebo EIA", "Rozptyl, hluk nebo technické přílohy", "investor"),
      option("rozptyl", "Rozptylová studie", undefined, "rozptyl"),
      option("hlukProjekt", "Hluková studie nebo akustické posouzení", undefined, "hlukova-studie"),
      option("povoleni", "Povolení provozu, posudek nebo IPPC", undefined, "povoleni"),
      option("priprava", "Teprve vybíráme místo nebo variantu záměru", undefined, "model")
    ]
  },
  eia: {
    title: "Jak daleko jste s přípravou EIA?",
    options: [
      option("zamer", "Nevíme, zda náš záměr spadá pod EIA"),
      option("oznameni", "Potřebujeme zpracovat oznámení záměru"),
      option("zjisteni", "Úřad žádá doplnění pro zjišťovací řízení"),
      option("zaver", "Máme závěr zjišťovacího řízení"),
      option("studie", "Zpracováváme EIA a hledáme dodavatele dílčí studie")
    ]
  },
  zamer: {
    title: "Jde o nový záměr, nebo o změnu?",
    options: [
      option("novyEia", "Nový záměr"),
      option("eiaZmena", "Změna kapacity, technologie, rozsahu nebo umístění"),
      option("novyPodlimit", "Nový záměr pod limitem nebo s nejasným zařazením")
    ]
  },
  novyPodlimit: {
    title: "Máte ověřenou položku přílohy č. 1 a její limit?",
    options: [
      option("podlimit", "Ano, záměr je pod jejím limitem"),
      option("eiaNovy", "Ne, potřebujeme ověřit zařazení")
    ]
  },
  novyEia: {
    title: "Máte už zařazení podle přílohy č. 1 zákona o EIA?",
    help: "Rozhoduje popis činnosti i kapacita. Pokud znáte jen název projektu, vyberte poslední možnost.",
    options: [
      option("eiaJedna", "Kategorie I, splňujeme vymezení včetně případného limitu"),
      option("eiaDva", "Kategorie II, splňujeme vymezení včetně případného limitu"),
      option("podlimit", "Jsme pod uvedeným limitem"),
      option("eiaNovy", "Zařazení neznáme nebo přichází v úvahu více položek")
    ]
  },
  zaver: {
    title: "Jaký výsledek úřad uvedl?",
    options: [
      option("eiaAno", "Záměr bude dále posuzován"),
      option("eiaNe", "Záměr nebude dále posuzován"),
      option("zadani", "Potřebujeme vyjasnit požadavky úřadu")
    ]
  },
  studie: {
    title: "Kterou část máme zpracovat pro Váš tým?",
    options: [
      option("subRozptyl", "Rozptylovou studii"),
      option("subHluk", "Hlukovou studii"),
      option("dopady", "Hlukovou i rozptylovou studii pro stejné varianty"),
      option("priprava", "Modelové porovnání variant"),
      option("priloha", "Odborné přílohy k projektu nebo EIA")
    ]
  },
  rozptyl: {
    title: "Proč řešíte rozptylovou studii?",
    options: [
      option("rozptylZadani", "Potřebujeme zpracovat studii pro náš záměr", "Máme zadání nebo potřebujeme upřesnit rozsah"),
      option("subRozptyl", "Jako subdodávku podle zadání projektanta nebo zpracovatele EIA"),
      option("rozptylZakon", "Kvůli povolení nebo změně zdroje"),
      option("priprava", "Pro výběr varianty projektu"),
      option("dopady", "Současně řešíme také hluk")
    ]
  },
  hlukProjekt: {
    title: "Kde potřebujete hluk posoudit?",
    options: [
      option("hlukPlan", "V okolí plánované stavby nebo technologie"),
      option("akustika", "Uvnitř budovy, například u strojovny"),
      option("hlukFirma", "V okolí již fungujícího provozu"),
      option("hlukPrace", "Na pracovních místech zaměstnanců")
    ]
  },
  stavba: {
    title: "Co se stavbou právě řešíte?",
    options: [
      option("kolaudace", "Kolaudaci a protokoly pro úřad", undefined, "investor"),
      option("hala", "Zahájení výroby v nové hale", undefined, "audience-prumysl"),
      option("zkusebni", "Vyhodnocení zkušebního provozu", undefined, "posudek"),
      option("projekt", "Stavbu teprve projektujeme", undefined, "eia")
    ]
  },
  kolaudace: {
    title: "Co potřebujete doložit ke kolaudaci?",
    options: [
      option("kolaudaceHluk", "Hluk technologie u sousedních domů"),
      option("kolaudaceSvetlo", "Osvětlení pracovišť"),
      option("kolaudaceMereni", "Více měření nebo mám seznam podmínek"),
      option("kolaudaceNevim", "Nevíme, která měření jsou potřeba")
    ]
  },
  chemie: {
    title: "Co potřebujete u chemických látek zajistit?",
    options: [
      option("list", "Bezpečnostní list nebo označení výrobku", undefined, "bezpecnostni-listy"),
      option("chemProvoz", "Bezpečné používání a skladování látek", undefined, "chemie"),
      option("skoleni", "Školení zaměstnanců", undefined, "skoleni"),
      option("diisoKurz", "Pracujeme s diisokyanáty. Potřebujeme školení?", "Průmyslové a profesionální použití, například při lepení a lakování"),
      option("ovzdusi", "Expozici zaměstnanců při práci", undefined, "pracovni-prostredi"),
      option("zdroj", "Emise do venkovního ovzduší", "Výduch z technologie, lakovna nebo odsávání", "emise")
    ]
  },
  pomoc: {
    title: "Co už máte k dispozici?",
    options: [
      option("zadani", "Výzvu úřadu, rozhodnutí nebo požadavek hygieny"),
      option("studie", "Zadání od investora nebo projektanta"),
      option("prace", "Popis pracoviště nebo seznam profesí"),
      option("zdroj", "Technický popis zdroje emisí"),
      option("konzultace", "Zatím jen popis situace")
    ]
  }
};

// Only allow paths that can actually be clicked. No free text or personal data in history.
export function readGuidePath(hash: string, graph = questions): string[] {
  const path: string[] = [];
  let current = "start";
  for (const id of hash.replace(/^#/, "").split("/")) {
    if (id === "zdroj" || !graph[current]?.options.some(item => item.next === id)) break;
    path.push(id);
    current = id;
  }
  return path;
}
