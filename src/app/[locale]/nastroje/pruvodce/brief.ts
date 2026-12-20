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
    item("Hlučné stroje", "Hluk při práci", "Rozepište, u kterých strojů lidé pracují a jak dlouho. Odlište obsluhu od pracovníků v okolí.", "hluk"),
    item("Ruční nářadí nebo vozíky", "Vibrace", "U nářadí uveďte čas práce se zapnutým strojem. U vozíků popište trasy, povrch a dobu jízdy.", "vibrace"),
    item("Prach, dýmy nebo výpary", "Pracovní ovzduší", "Sepište používané materiály a operace včetně úklidu. Připojte dostupné bezpečnostní listy.", "prace"),
    item("Horko nebo chlad", "Tepelná a chladová zátěž", "Uveďte délku pobytu u zdroje tepla nebo v chladu, druh práce, oděv a přestávky.", "teplo"),
    item("Několik profesí nebo směn", "Rozdělení podle profesí", "Pro každou profesi popište typickou směnu. Stejný název pozice může zahrnovat rozdílné činnosti.", "prace"),
    item("Jiná činnost nebo nejistý rozsah", "Popis práce", "Popište jednu směnu od přípravy po úklid. Uveďte i opakované pohyby, pracovní polohy a manipulaci s břemeny. Pomůžeme Vám rozlišit, co lze změřit a kde je potřeba jiné odborné posouzení.", "prace")
  ]
};
const hall: Section = {
  title: "Co platí pro Vaši stavbu nebo provoz?",
  options: [
    item("Máme požadavky úřadu", "Doklady pro úřad", "Pošlete přesné znění podmínek včetně lhůt. Ke každé přiřadíme potřebný výstup a místo posouzení."),
    item("Provoz zatím nezačal", "Načasování měření", "Uveďte, kdy bude fungovat osvětlení, větrání a další zařízení. Oddělíme zkoušky budovy od měření při práci."),
    item("Stálá pracovní místa", "Osvětlení a mikroklima", "V půdorysu označte místa práce, činnosti a režim větrání. Prověříme zvlášť požadavky na osvětlení a podmínky v hale.", "prace"),
    item("Bydlení v okolí", "Hluk u sousedních domů", "Vyznačte nejbližší domy, venkovní zařízení a provoz v noci. U plánované stavby nejprve posoudíme možnost výpočtu.", "hluk"),
    item("Kotelna, lakovna nebo výduchy", "Zařazení zdrojů", "Připravte technické listy, kapacity a schéma odtahů. Nejprve prověříme zařazení technologie a potřebné podklady.", "povoleni")
  ]
};
const building: Section = {
  title: "Kde potřebujete prověřit podmínky?",
  options: [
    item("Umělé osvětlení", "Osvětlení pracovišť", "Označte pracovní plochy a místa přesné práce, přiložte projekt a případné změny svítidel.", "svetlo"),
    item("Větrání, průvan nebo teploty", "Mikroklima", "Vyznačte přívody vzduchu a místa potíží. Uveďte, kdy se projevují a v jakém režimu běží větrání.", "klima")
  ]
};
const lighting: Section = {
  title: "Co Vás k ověření osvětlení vede?",
  options: [
    item("Výměna svítidel za LED", "Kontrola po rekonstrukci", "Porovnejte typy a umístění nových svítidel s projektem. Vyznačte přemístěné stroje i změny výšky pracovních ploch."),
    item("Stíny, oslnění nebo únava očí", "Potíže při práci", "Určete konkrétní úkon, směr pohledu a čas potíží. Odlesk na monitoru a stín pod rukou vyžadují odlišné řešení."),
    item("Máme starší protokol", "Použitelnost protokolu", "Porovnejte původní měřicí místa s dnešním rozmístěním pracovišť. Označte změny svítidel, dispozice a práce."),
    item("Požadavek na denní světlo", "Denní osvětlení", "Pošlete formulaci požadavku, půdorys a rozmístění oken. Nejprve upřesníme, který podklad se požaduje. Měření umělého osvětlení má jiný účel.")
  ]
};
const climate: Section = {
  title: "Které podmínky chcete ověřit?",
  options: [
    item("Běžná kontrola bez stížností", "Výběr míst", "Vyberte typická pracovní místa a uveďte, jak se během směny mění obsazenost a režim větrání."),
    item("Průvan u vyústek", "Proudění vzduchu", "Označte, kam vzduch dopadá na zaměstnance. Zapište výkon ventilace a polohu otevřených vrat v době potíží."),
    item("Chlad u klimatizace", "Lokální ochlazování", "Porovnejte místa pod klimatizací a mimo proud vzduchu. Doplňte nastavení jednotky a dobu, kdy potíže začínají."),
    item("Přehřívání haly", "Horko během směny", "Rozlište vliv slunce, technologie a fyzické práce. Jestli řešíte kategorizaci, zvolte také posouzení zátěže teplem.", "teplo"),
    item("Práce v chladu", "Chladné pracoviště", "Popište přechody mezi teplotními pásmy, délku jednotlivých pobytů a ochranný oděv. Pro kategorizaci prověříme zátěž chladem.", "teplo")
  ]
};
const commissioningClimate: Section = {
  title: "Jak je prostor připravený na měření?",
  options: [
    item("Větrání je v provozu", "Nastavení větrání", "Uveďte, ve kterých místnostech má měření proběhnout a jak bude nastavené větrání, vytápění nebo chlazení."),
    item("Část zařízení ještě chybí", "Termín zkoušky", "Podle požadavku úřadu rozlišíme, co lze ověřit nyní a co až po spuštění zbývajících zařízení."),
    item("Prostory zatím nikdo neužívá", "Obsazenost", "Uveďte plánovaný počet osob, činnosti a provozní dobu. Upřesníme, pro jaké podmínky potřebujete výsledek doložit.")
  ]
};
const unidentifiedNoise: Section = {
  title: "Kde a kdy zvuk slyšíte?",
  options: [
    item("Jen v některých místnostech", "Místo rušení", "Poznamenejte si, ve které části místnosti je zvuk nejsilnější a zda se mění při otevření okna."),
    item("Také venku", "Směr zvuku", "Porovnejte různé strany domu ve stejnou dobu. Zapište, kdy je rozdíl nejzřetelnější."),
    item("Jen občas nebo v noci", "Časový průběh", "Zaznamenejte několik časů začátku a konce rušení. Podle opakování lze lépe naplánovat, kdy zvuk zachytit.")
  ]
};
const permitReview: Section = {
  title: "Které doklady k plnění podmínek řešíte?",
  options: [
    item("Protokoly z měření", "Přiřazení výsledků", "Ke každému protokolu přiřaďte označení zařízení, sledovaný ukazatel a číslo podmínky v rozhodnutí."),
    item("Roční zpráva", "Podklady za daný rok", "Rozdělte doklady podle období a vyznačte, kdy se v průběhu roku změnily podmínky povolení."),
    item("Chybějící údaje", "Neúplná evidence", "Uveďte, kterou část podmínky nemáte čím doložit a jaké záznamy k ní existují.")
  ]
};
const chemistry: Section = {
  title: "Při kterých operacích mohou látky vznikat?",
  options: [
    item("Stříkání a lakování", "Lakovna", "Rozlište přípravu směsí, stříkání a čištění pistolí. Přiložte listy nátěrových hmot, tužidel a ředidel."),
    item("Svařování", "Svářečské dýmy", "Uveďte metodu svařování, základní i přídavný materiál, povrchové úpravy a místní odsávání."),
    item("Broušení nebo obrábění", "Prach a aerosoly", "Upřesněte obráběný materiál, práci nasucho či s kapalinou a způsob čištění strojů."),
    item("Lepení nebo pěnění", "Lepidla a pěny", "Uveďte složky směsi, způsob nanášení a vytvrzování. Podle bezpečnostních listů prověříme také přítomnost diisokyanátů."),
    item("Střídání operací", "Společná expozice", "Sestavte časový přehled pro jednu osobu. Zahrňte i krátké činnosti, třeba mytí dílů na konci směny.")
  ]
};
const project: Section = {
  title: "Co má posouzení zahrnout?",
  options: [
    item("Nová stavba", "Nový záměr", "Přiložte situaci se sousední zástavbou, předpokládanou kapacitu a plánované etapy výstavby."),
    item("Rozšíření areálu", "Stávající a nový stav", "Oddělte stávající zdroje, rušená zařízení a novou část. Popište, co může běžet současně."),
    item("Výměna technologie", "Parametry zařízení", "Porovnejte technické listy původního a nového zařízení. Vyznačte změny polohy, výkonu a provozních hodin."),
    item("Doprava a zásobování", "Dopravní vstupy", "Uveďte počty jízd podle druhu vozidla, trasy, časy příjezdů a místa vykládky."),
    item("Nová směna nebo noční provoz", "Provozní režim", "Rozdělte provoz zařízení a dopravu podle denní doby. Zahrňte i úklid a provoz větrání po směně.")
  ]
};
const noise: Section = {
  title: "Co potřebujete doložit?",
  options: [
    item("Nové čerpadlo nebo vzduchotechnika", "Technický zdroj", "Vyznačte polohu jednotky, výdechy a nejbližší obytná okna. Přiložte údaje výrobce pro používaný režim."),
    item("Změna provozní doby", "Nový provozní režim", "Popište provoz před změnou a po ní, včetně nájezdů strojů a zásobování."),
    item("Účinnost protihlukové úpravy", "Kontrola po úpravě", "Připravte původní protokol a popis úpravy. Pro porovnání zjistíme, zda lze zopakovat původní režim a místa měření.")
  ]
};
const source: Section = {
  title: "Jakou technologii potřebujete posoudit?",
  options: [
    item("Kotelna nebo náhradní zdroj", "Spalovací zařízení", "U každého zařízení rozlište tepelný příkon a výkon. Uveďte palivo, rok zahájení provozu a počet hodin chodu. U zálohy doplňte také zkušební běhy."),
    item("Lakovna nebo lepení", "Spotřeba rozpouštědel", "Oddělte projektovanou spotřebu organických rozpouštědel od skutečné spotřeby výrobků. Zahrňte i ředidla a přípravky k čištění."),
    item("Broušení, řezání nebo obrábění", "Zpracování materiálu", "Uveďte typ materiálu, kapacitu zařízení, práci za sucha či za mokra a způsob zachycování prachu."),
    item("Drcení, třídění nebo recyklace", "Manipulace s materiálem", "Popište jednotlivé operace a kapacity, vnitřní i venkovní přesypy a způsob omezení prašnosti."),
    item("Jiná technologie", "Popis procesu", "Popište vstupní materiály, výrobní postup a produkty. Vyznačte místa, kde vznikají emise, a kam se odvádějí.")
  ]
};
const air: Section = {
  title: "Které podklady už máte k dispozici?",
  options: [
    item("Technický list zařízení", "Identifikace zdroje", "Označte výrobce, model, jmenovité parametry, palivo či surovinu. Uveďte i ostatní zařízení v provozovně."),
    item("Schéma výduchů", "Přiřazení výduchů", "Propojte jednotlivé technologie s odtahem a čištěním. Vyznačte společné výduchy i souběh provozu."),
    item("Protokol z měření", "Porovnání s protokolem", "Označte výduch, měřenou látku, datum a režim při měření. Doplňte změny technologie od posledního měření."),
    item("Dokumentaci předchozího provozovatele", "Převzetí provozu", "Oddělte převzatá a nová zařízení. Sepište, která rozhodnutí a změny jste převzali a co v dokumentaci chybí.")
  ]
};
const reporting: Section = {
  title: "Co potřebujete při přípravě hlášení zohlednit?",
  options: [
    item("Několik provozoven", "Rozdělení evidence", "U každé provozovny oddělte její identifikátor, seznam zdrojů, spotřeby a poslední podání."),
    item("Změny během roku", "Časové rozlišení", "K jednotlivým zdrojům doplňte datum změny a oddělte provozní údaje před ní a po ní."),
    item("Doplnění nebo oprava", "Návaznost podání", "Připravte potvrzení o předchozím podání, stav v systému a konkrétní údaj, který potřebujete opravit.")
  ]
};
const reportingAccess: Section = {
  title: "Kde jste se v ISPOP zastavili?",
  options: [
    item("Po přihlášení nevidím firmu", "Přístup k firmě", "Porovnejte IČO firmy s údaji u svého účtu v CRŽP. Správci firmy popište, ke kterému subjektu potřebujete přístup."),
    item("Hlášení za nás podává někdo jiný", "Zastoupení", "Uveďte, kdo má hlášení podat, za jaký rok a pro jakou agendu. Zkontrolujte, zda tomu odpovídá zmocnění."),
    item("Firma je dostupná, chybí provozovna", "Identifikace provozovny", "Pokud máte starší podání, opište z něj identifikátor provozovny. Podpoře systému popište, ve kterém formuláři provozovnu nevidíte. Heslo si ponechte pro sebe.")
  ]
};
const handover: Section = {
  title: "Co při převzetí potřebujete zkontrolovat?",
  options: [
    item("Rozhodnutí a povolení", "Provozovatel a zařízení", "Porovnejte provozovatele a seznam zařízení v rozhodnutích se stavem při předání.", "povoleni"),
    item("Měření emisí", "Návaznost měření", "Ke každému zdroji vyhledejte poslední dostupné výsledky, případné změny zařízení a příslušné podmínky měření.", "emise"),
    item("Evidence a hlášení", "Rozdělení odpovědnosti", "Domluvte, kdo doloží údaje za období před předáním a kdo zkontroluje stav posledního podání.", "ispop"),
    item("Pracovní prostředí", "Profese a směny", "Porovnejte dosavadní hodnocení s tím, co lidé po předání skutečně dělají. Uveďte i změny směn a vybavení.", "prace")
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
  result: Guidance, labels: string[], selected: Detail[], year2027: boolean, origin?: string, id = ""
): GuideDraft {
  const subject = result.enquiry ?? result.title;
  const services = new Set<GuideDraft["services"][number]>();
  if (result.service) services.add(routing[result.service][1]);
  for (const detail of selected) if (detail.service) services.add(routing[detail.service][1]);
  if (!services.size) services.add("Jiný požadavek");
  const lines = [...new Set([origin, ...labels])].filter(label => label && label !== subject);
  const message = [
    requestText(id, subject),
    year2027 && "Rok posouzení: 2027.",
    lines.length && "Naše situace:\n– " + lines.join("\n– "),
    selected.length && "Upřesnění zadání:\n– " + selected.map(d => d.label).join("\n– "),
    services.size > 1 && "Prosíme o společnou nabídku pro uvedené oblasti."
  ].filter(Boolean).join("\n\n");
  return { services: [...services], message: message + "\n" };
}
