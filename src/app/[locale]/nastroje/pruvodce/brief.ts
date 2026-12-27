import type { Guidance } from "./results";
import { routing } from "./results";
import type { GuideDraft } from "@/lib/guide-handoff";

type Service = keyof typeof routing;
export type Detail = { label: string; topic: string; advice: string; service?: Service };
type Section = { title: string; options: Detail[] };
const item = (label: string, topic: string, advice: string, service?: Service): Detail =>
  ({ label, topic, advice, service });

// These selections refine the brief. They never assign a legal duty, exemption or deadline.
const workers: Section = {
  title: "Které činnosti patří do typické směny?",
  options: [
    item("Hlučné stroje", "Hluk při práci", "Při hodnocení hluku rozlišíme práci obsluhy a ostatních lidí v okolí stroje.", "hluk"),
    item("Ruční nářadí nebo vozíky", "Vibrace", "U nářadí posoudíme dobu práce se zapnutým strojem. U vozíků zohledníme i trasy a povrch.", "vibrace"),
    item("Prach, dýmy nebo výpary", "Pracovní ovzduší", "Z popisu práce a dostupných bezpečnostních listů vybereme látky pro měření. Zohledníme i úklid.", "prace"),
    item("Horko nebo chlad", "Tepelná a chladová zátěž", "U každé profese projdeme fyzickou náročnost práce a dobu strávenou v horku nebo chladu.", "teplo"),
    item("Několik profesí nebo směn", "Rozdělení podle profesí", "Rozlišíme profese podle skutečné práce a podmínek na směně.", "prace"),
    item("Jiná činnost nebo nejistý rozsah", "Popis práce", "Z Vašeho popisu vytipujeme činnosti, při kterých může vznikat nejvyšší zátěž.", "prace")
  ]
};
const hall: Section = {
  title: "Co platí pro Vaši stavbu nebo provoz?",
  options: [
    item("Máme požadavky úřadu", "Doklady pro úřad", "Z výzvy úřadu zjistíme, ke kterým částem stavby potřebujete protokoly."),
    item("Provoz zatím nezačal", "Načasování měření", "Podle stavu stavby a spuštění technologií navrhneme vhodný termín měření."),
    item("Stálá pracovní místa", "Osvětlení a mikroklima", "Prověříme, ve kterých místnostech bude potřeba změřit osvětlení nebo mikroklima.", "prace"),
    item("Bydlení v okolí", "Hluk u sousedních domů", "Posoudíme, které zdroje mohou rušit okolí a kdy se jejich vliv projeví u obytných domů.", "hluk"),
    item("Kotelna, lakovna nebo výduchy", "Zařazení zdrojů", "Podle technologie a její kapacity prověříme zařazení zdrojů.", "povoleni")
  ]
};
const building: Section = {
  title: "Kde potřebujete prověřit podmínky?",
  options: [
    item("Umělé osvětlení", "Osvětlení pracovišť", "Měřicí místa vybereme podle rozmístění pracovišť a náročnosti práce na zrak.", "svetlo"),
    item("Větrání, průvan nebo teploty", "Mikroklima", "Při výběru míst zohledníme větrání, zdroje tepla i polohu zaměstnanců při práci.", "klima")
  ]
};
const lighting: Section = {
  title: "Co Vás k ověření osvětlení vede?",
  options: [
    item("Výměna svítidel za LED", "Kontrola po rekonstrukci", "Porovnáme rozsah rekonstrukce se staršími výsledky a navrhneme, co přeměřit."),
    item("Stíny, oslnění nebo únava očí", "Potíže při práci", "Podle toho, při které práci potíže vznikají, navrhneme způsob posouzení."),
    item("Máme starší protokol", "Použitelnost protokolu", "Ze staršího protokolu zjistíme, zda výsledky odpovídají současnému uspořádání pracoviště."),
    item("Požadavek na denní světlo", "Denní osvětlení", "Podle polohy oken a překážek v okolí navrhneme, jak denní osvětlení posoudit.")
  ]
};
const climate: Section = {
  title: "Které podmínky chcete ověřit?",
  options: [
    item("Běžná kontrola bez stížností", "Výběr míst", "Místa pro posouzení vybereme podle toho, kde lidé skutečně pracují."),
    item("Průvan u vyústek", "Proudění vzduchu", "Prověříme, jak na pracoviště působí přívod vzduchu a otevřená vrata."),
    item("Chlad u klimatizace", "Lokální ochlazování", "Zaměříme se na místa, kde proud vzduchu ochlazuje jen část těla."),
    item("Přehřívání haly", "Horko během směny", "Zohledníme střídání činností, zdroje tepla i dobu, kterou lidé v horku stráví.", "teplo"),
    item("Práce v chladu", "Chladné pracoviště", "Rozlišíme trvalou práci v chladu a krátké vstupy do chladného prostoru.", "teplo")
  ]
};
const commissioningClimate: Section = {
  title: "Jak je prostor připravený na měření?",
  options: [
    item("Větrání je v provozu", "Nastavení větrání", "Při hodnocení zohledníme nastavení vzduchotechniky i běžný režim větrání."),
    item("Část zařízení ještě chybí", "Termín zkoušky", "Navrhneme termín, kdy budou podmínky odpovídat běžnému provozu."),
    item("Prostory zatím nikdo neužívá", "Obsazenost", "Při výběru termínu zohledníme také obvyklý počet lidí v místnosti.")
  ]
};
const unidentifiedNoise: Section = {
  title: "Kde a kdy zvuk slyšíte?",
  options: [
    item("Jen v některých místnostech", "Místo rušení", "Podle místa, kde Vás hluk ruší, navrhneme vhodný způsob posouzení."),
    item("Také venku", "Směr zvuku", "Probereme s Vámi, odkud zvuk přichází a které zdroje připadají v úvahu."),
    item("Jen občas nebo v noci", "Časový průběh", "Podle toho, kdy a jak dlouho hluk trvá, posoudíme možnosti jeho zachycení.")
  ]
};
const permitReview: Section = {
  title: "Které doklady k plnění podmínek řešíte?",
  options: [
    item("Protokoly z měření", "Přiřazení výsledků", "Výsledky přiřadíme ke konkrétním zdrojům a výduchům."),
    item("Roční zpráva", "Podklady za daný rok", "Projdeme dostupnou evidenci za ohlašovaný rok a porovnáme ji s posledním podáním."),
    item("Chybějící údaje", "Neúplná evidence", "Zjistíme, které údaje v evidenci chybějí a odkud je lze doplnit.")
  ]
};
const chemistry: Section = {
  title: "Při kterých operacích mohou látky vznikat?",
  options: [
    item("Stříkání a lakování", "Lakovna", "Podle používaných směsí a způsobu nanášení navrhneme, co měřit při lakování i čištění."),
    item("Svařování", "Svářečské dýmy", "Při výběru látek pro měření zohledníme svařovaný materiál, elektrodu i odsávání."),
    item("Broušení nebo obrábění", "Prach a aerosoly", "Určíme, při kterých operacích se prach nebo aerosol dostává do pracovního ovzduší."),
    item("Lepení nebo pěnění", "Lepidla a pěny", "Z bezpečnostních listů zjistíme, které složky mohou zaměstnance zatěžovat při aplikaci."),
    item("Střídání operací", "Společná expozice", "Posoudíme i souběh prací, při kterém se zaměstnanec může setkat s více látkami.")
  ]
};
const project: Section = {
  title: "Co má posouzení zahrnout?",
  options: [
    item("Nová stavba", "Nový záměr", "Z popisu záměru určíme, které vlivy bude potřeba ve studii posoudit."),
    item("Rozšíření areálu", "Stávající a nový stav", "Ve výpočtu rozlišíme současný provoz a přínos plánované změny."),
    item("Výměna technologie", "Parametry zařízení", "Z technických listů vybereme parametry potřebné pro výpočet a upozorníme na chybějící údaje."),
    item("Doprava a zásobování", "Dopravní vstupy", "Podle tras a intenzity dopravy navrhneme, jak zahrnout příjezdy a odjezdy do studie."),
    item("Nová směna nebo noční provoz", "Provozní režim", "Zohledníme denní a noční provoz i souběh zařízení. Varianty výpočtu navrhneme my.")
  ]
};
const noise: Section = {
  title: "Co potřebujete doložit?",
  options: [
    item("Nové čerpadlo nebo vzduchotechnika", "Technický zdroj", "Podle umístění a parametrů zařízení navrhneme, jak ověřit jeho vliv na okolí."),
    item("Změna provozní doby", "Nový provozní režim", "Posoudíme, jak se změna směn nebo provozní doby promítne do hluku v okolí."),
    item("Účinnost protihlukové úpravy", "Kontrola po úpravě", "Navrhneme kontrolní měření, které ukáže účinek provedené úpravy.")
  ]
};
const source: Section = {
  title: "Jakou technologii potřebujete posoudit?",
  options: [
    item("Kotelna nebo náhradní zdroj", "Spalovací zařízení", "Rozlišíme tepelný příkon a výkon. Zohledníme palivo, rok zahájení provozu a počet hodin chodu včetně zkušebních běhů zálohy."),
    item("Lakovna nebo lepení", "Spotřeba rozpouštědel", "Z evidence spotřeby a údajů o složení směsí prověříme množství použitých rozpouštědel."),
    item("Broušení, řezání nebo obrábění", "Zpracování materiálu", "Prověříme, která kapacita zařízení rozhoduje o zařazení dané činnosti."),
    item("Drcení, třídění nebo recyklace", "Manipulace s materiálem", "Při posouzení zahrneme i přesypy, skladování a pohyb materiálu po areálu."),
    item("Jiná technologie", "Popis procesu", "Z popisu výroby vybereme části procesu, při kterých vznikají emise.")
  ]
};
const air: Section = {
  title: "Které podklady už máte k dispozici?",
  options: [
    item("Technický list zařízení", "Identifikace zdroje", "Z technického listu vyčteme parametry potřebné pro zařazení zdroje."),
    item("Schéma výduchů", "Přiřazení výduchů", "Ze schématu odtahů přiřadíme výduchy k technologiím a prověříme společné odvody emisí."),
    item("Protokol z měření", "Porovnání s protokolem", "Porovnáme výsledky měření s podmínkami pro daný výduch a zohledníme změny zařízení."),
    item("Dokumentaci předchozího provozovatele", "Převzetí provozu", "Projdeme převzatá rozhodnutí a zjistíme, která zařízení pokrývají.")
  ]
};
const reporting: Section = {
  title: "Co potřebujete při přípravě hlášení zohlednit?",
  options: [
    item("Několik provozoven", "Rozdělení evidence", "Pro každou provozovnu zkontrolujeme identifikátor, zdroje a návaznost na poslední hlášení."),
    item("Změny během roku", "Časové rozlišení", "V evidenci rozlišíme období před změnou a po ní."),
    item("Doplnění nebo oprava", "Návaznost podání", "Prověříme stav předchozího podání a postup pro opravu konkrétního údaje.")
  ]
};
const reportingAccess: Section = {
  title: "Kde jste se v ISPOP zastavili?",
  options: [
    item("Po přihlášení nevidím firmu", "Přístup k firmě", "Pomůžeme Vám rozlišit, zda chybí vazba na firmu v CRŽP, nebo oprávnění k dané agendě. Heslo nám neposílejte."),
    item("Hlášení za nás podává někdo jiný", "Zastoupení", "Prověříme, zda zmocnění pokrývá danou agendu a období."),
    item("Firma je dostupná, chybí provozovna", "Identifikace provozovny", "Ze staršího podání dohledáme označení provozovny a pomůžeme s řešením přístupu. Heslo nám neposílejte.")
  ]
};
const handover: Section = {
  title: "Co při převzetí potřebujete zkontrolovat?",
  options: [
    item("Rozhodnutí a povolení", "Provozovatel a zařízení", "Porovnáme údaje o provozovateli a zařízeních v rozhodnutích se stavem při předání.", "povoleni"),
    item("Měření emisí", "Návaznost měření", "Podle dostupných protokolů, změn zařízení a povolení posoudíme, kdy bude potřeba další měření.", "emise"),
    item("Evidence a hlášení", "Rozdělení odpovědnosti", "Projdeme s Vámi návaznost posledního podání a evidence obou provozovatelů.", "ispop"),
    item("Pracovní prostředí", "Profese a směny", "Posoudíme, zda dosavadní hodnocení odpovídá práci po převzetí provozu, včetně změn směn a vybavení.", "prace")
  ]
};
export function sectionsFor(path: string[], result: Guidance): Section[] {
  const id = path.at(-1)!;
  const s = result.service;
  if (id === "prevzeti" && result.enquiry) return [handover];
  if (!s) return [];
  if (["kolaudaceMereni","kolaudaceNevim","zkusebni"].includes(id)) return [hall, building];
  if (["hala","otevreni"].includes(id))
    return [hall, workers, building];
  if (id === "kolaudaceKlima") return [commissioningClimate];
  if (id === "hlukNejasny") return [unidentifiedNoise];
  if (id === "ippcKontrola") return [permitReview];
  if (id === "pristupIspop") return [reportingAccess];
  if (id === "kontrolaCizp") return [air];
  if (id === "diisoKurz-ano") return [];
  if (s === "svetlo" && id !== "svetloVenku") return [lighting];
  if (s === "klima") return [climate];
  if (s === "iso" || path.includes("ovzdusi") || id === "kolaudaceVzduch") return [chemistry];
  if (s === "prace" && !/-(overit|zkusebni|stavba)$/.test(id) &&
      (path.some(part => ["kategorieSoubeh", "posouzeni", "kategorieNova", "kategorieZmena"].includes(part)) ||
        id.startsWith("kategorieSoubeh-"))) return [workers];
  if (["studie","rozptyl","dopady","model","priloha","eia","zjisteni","ippc","posudek"].includes(s)) return [project];
  if (["hlukFirma","hlukDoklad","kolaudaceHluk"].includes(id)) return [noise];
  if (s === "ispop") return [reporting];
  if (id === "novyZdroj") return [source];
  if (s === "povoleni" || s === "rad" || path.includes("zdrojRok")) return [source, air];
  if (s === "emise" && !id.startsWith("mereni-")) return [air];
  return [];
}

function requestText(id: string, subject: string) {
  if (id === "mereni-protokol") return "Měření emisí již proběhlo. Prosíme o kontrolu podkladů k ohlášení výsledku.";
  if (id.endsWith("-protokol")) return "Máme protokol. Prosíme o kontrolu, zda odpovídá dnešním podmínkám a která měření je potřeba doplnit.";
  if (id.endsWith("-nova")) return "Zavádíme novou práci. Prosíme o návrh měření pro její zařazení do kategorie.";
  if (id.endsWith("-zmena")) return "Měníme pracovní podmínky. Potřebujeme prověřit, zda se změna promítne do hodnocení práce.";
  switch (id) {
    case "vysvetleniPrace": return "Prosíme o vysvětlení výsledku měření na pracovišti a toho, ke které činnosti a době se vztahuje.";
    case "vysvetleniHluk": return "Potřebujeme vysvětlit výsledek u konkrétního měřicího bodu v protokolu o hluku.";
    case "mereni-vysledky": return "Potřebujeme se zorientovat ve vyhodnocení výsledků měření emisí.";
    case "hlukOpatreni": return "Chceme ověřit účinnost protihlukové úpravy. Prosíme o návrh kontrolního měření.";
    case "pristupIspop": return "Potřebujeme upřesnit přístup do ISPOP nebo zastoupení při podání za firmu.";
    case "kategorieNova-priprava": return "Připravujeme novou práci. Prosíme o návrh rozsahu a termínu měření pro kategorizaci.";
    case "kategorieNova-bezi": return "Zaměstnanci už novou práci vykonávají. Potřebujeme upřesnit podklady pro kategorizaci a termín měření.";
    case "kategorieNova-bezny": return "Potřebujeme upřesnit rozsah hodnocení nové práce pro kategorizaci.";
    case "kolaudaceNevim": return "Prosíme o upřesnění potřebných měření ke kolaudaci a jejich načasování.";
    case "kolaudaceMereni": return "Prosíme o návrh měření ke kolaudaci. Které požadavky lze ověřit při společném výjezdu?";
    case "hala":
    case "otevreni":
      return "Prosíme o návrh rozsahu měření a časový plán. Které zkoušky lze spojit a které vyžadují běžící výrobu?";
    case "limitVyduchu": return "Prosíme o kontrolu použitelného limitu a vztažných podmínek pro náš výduch.";
    case "terminZdroje": return "Potřebujeme ověřit termín dalšího měření pro jednotlivé látky.";
    case "bezPovoleni": return "Potřebujeme ověřit zařazení zařízení a postup k vyřízení případného povolení.";
    case "svetloNavrh": return "Prosíme o nabídku výpočtu osvětlení a upřesnění potřebných výkresů.";
    case "dopady": return "Prosíme o nabídku hlukové a rozptylové studie pro stejné varianty projektu.";
    case "subHluk":
    case "subRozptyl": return "Prosíme o nabídku zpracování studie a upřesnění potřebných podkladů.";
    default: return "Prosíme o upřesnění dalšího postupu a potřebných podkladů.\nTéma: " + subject;
  }
}

export function prepareDraft(
  result: Guidance, labels: string[], selected: Detail[], year2027: boolean, origin?: string, id = "",
  extra?: "hluk" | "vibrace"
): GuideDraft {
  const subject = result.enquiry ?? result.title;
  const services = new Set<GuideDraft["services"][number]>();
  if (result.service) services.add(routing[result.service][1]);
  if (extra) services.add(routing[extra][1]);
  for (const detail of selected) if (detail.service) services.add(routing[detail.service][1]);
  if (!services.size) services.add("Jiný požadavek");
  const lines = [...new Set([origin, ...labels])].filter(label => label && label !== subject);
  const message = [
    requestText(id, subject),
    year2027 && "Rok posouzení: 2027.",
    lines.length && "Naše situace:\n– " + lines.join("\n– "),
    selected.length && "Upřesnění zadání:\n– " + selected.map(d => d.label).join("\n– "),
    extra ? "Do nabídky prosím zahrňte měření hluku i vibrací na pracovišti." :
      services.size > 1 && "Prosíme o společnou nabídku pro uvedené oblasti."
  ].filter(Boolean).join("\n\n");
  return { services: [...services], message: message + "\n" };
}
