import type { ServiceCommercialIntent } from "@/lib/service-commercial-intent";

type ServiceOverview = Pick<ServiceCommercialIntent, "heading" | "features">;

/** Concise summaries of the existing scope; titles and full technical copy stay unchanged. */
export const serviceOverviews: Record<string, ServiceOverview> = {
  "mereni-hluku": {
    heading: "Kde Vás hluk omezuje",
    features: [
      { title: "V okolí provozovny", text: "U běžící technologie změříme hluk v okolí. Pro výběr místa a času měření potřebujeme znát provozní režim." },
      { title: "Na pracovišti", text: "Uveďte, u kterých strojů lidé pracují a jak dlouho. Podle průběhu směny navrhneme měření hluku při práci." },
      { title: "V bytě nebo u domu", text: "Popište, odkud hluk přichází a kdy Vás ruší. Podle zdroje s Vámi nejprve ověříme, zda má měření smysl." },
    ],
  },
  "odborne-posudky": {
    heading: "Podklady k provozu zdroje",
    features: [
      { title: "Nový zdroj", text: "Z popisu technologie a její kapacity připravíme podklady k posouzení provozu." },
      { title: "Změna technologie", text: "Porovnáme plánovanou úpravu se stávajícím povolením a dostupnými výsledky měření emisí." },
      { title: "Požadavek úřadu", text: "Pošlete nám přesné znění požadavku. Ověříme s Vámi, zda potřebujete posudek zdroje, rozptylovou studii, nebo obojí." },
    ],
  },
  "provozni-rady": {
    heading: "Nový provozní řád nebo aktualizace",
    features: [
      { title: "Zahájení provozu", text: "Připravíme provozní řád podle technologie a podmínek provozu zdroje." },
      { title: "Úprava zařízení", text: "U změny filtrace, výkonu nebo paliva vyjdeme ze stávajícího řádu a popisu úprav." },
      { title: "Po změně povolení", text: "Projdeme podmínky rozhodnutí a zapracujeme je do pokynů pro obsluhu." },
    ],
  },
  "skoleni-chemicke-legislativy": {
    heading: "Chemické látky při každodenní práci",
    features: [
      { title: "Příjem a skladování", text: "Ukážeme, kde v bezpečnostním listu najít podmínky skladování konkrétní směsi." },
      { title: "Označování obalů", text: "Probereme, které údaje na obalu zkontrolovat při používání přípravku." },
      { title: "Práce ve výrobě", text: "Podle činností účastníků vybereme příklady z výroby, skladu nebo laboratoře." },
    ],
  },
  "chemicke-latky": {
    heading: "Od příjmu látky po použití ve výrobě",
    features: [
      { title: "Doklady od dodavatelů", text: "Projdeme bezpečnostní listy k látkám a směsím, které ve Vašem provozu používáte." },
      { title: "Sklad a pracoviště", text: "Zkontrolujeme označení obalů a způsob skladování i přelévání přípravků." },
      { title: "Pravidla pro obsluhu", text: "Navrhneme, jak zjištěné nedostatky řešit a které postupy s pracovníky projít." },
    ],
  },
  "mereni-tepelna-chladova-zatez": {
    heading: "Podmínky práce v teple a chladu",
    features: [
      { title: "Místo výkonu práce", text: "U pece nebo v chlazeném skladu vybereme místa, kde lidé skutečně pracují." },
      { title: "Průběh směny", text: "Zohledníme dobu na jednotlivých stanovištích, fyzickou náročnost práce a pracovní oděv." },
      { title: "Vyhodnocení zátěže", text: "Předáme protokol, který využijete při posuzování pracovního režimu a kategorizaci prací." },
    ],
  },
  "mereni-diisokyanatu": {
    heading: "Expozice při práci s pěnami, laky a lepidly",
    features: [
      { title: "Používané přípravky", text: "Podle bezpečnostních listů vybereme látky, na které se při měření zaměříme." },
      { title: "Průběh práce", text: "Domluvíme měření v době, kdy pracovníci přípravky míchají, nanášejí nebo stříkají." },
      { title: "Výsledky pro konkrétní práci", text: "V protokolu přiřadíme výsledky k posuzovaným činnostem jako podklad pro kategorizaci prací." },
    ],
  },
  "modelove-vypocty": {
    heading: "Výpočty pro porovnání variant",
    features: [
      { title: "Technologie a umístění", text: "Porovnáme varianty zdrojů, jejich umístění a provozní režim podle zadání projektu." },
      { title: "Imise nebo hluk", text: "Zpracujeme výpočet pro ovzduší či hluk. Rozsah vymezíme podle účelu navazující studie." },
      { title: "Výpočtový podklad", text: "Předáme výsledky a variantní srovnání pro rozptylovou studii, hlukovou studii nebo další posouzení." },
    ],
  },
  "imisni-dopady": {
    heading: "Společné posouzení ovzduší a hluku",
    features: [
      { title: "Jeden investiční záměr", text: "Posoudíme souběžný vliv záměru na kvalitu ovzduší a hluk v okolí." },
      { title: "Sjednocené vstupy", text: "Sladíme údaje o technologiích, dopravě a provozním režimu. Podle zadání porovnáme varianty." },
      { title: "Souhrn pro investora", text: "Propojíme výsledky posouzení a doporučení opatření jako podklad pro projektanta, EIA nebo úřad." },
    ],
  },
  "akusticke-posudky": {
    heading: "Akustické posouzení technologií v objektech",
    features: [
      { title: "Strojovny a technická zařízení", text: "Posoudíme hluk VZT, strojovny nebo technologie v budově při stavební úpravě či změně užívání." },
      { title: "Návrh odhlučnění", text: "Navážeme na dostupné měření nebo akustický výpočet. Navrhneme opatření podle skutečného provozu." },
      { title: "Akustický posudek", text: "Připravíme vyhodnocení a doporučení pro stavební řízení, kolaudaci nebo požadavek KHS." },
    ],
  },
  "eia-oznameni-zameru": {
    heading: "Zpracování oznámení záměru",
    features: [
      { title: "Popis záměru a provozu", text: "Zpracujeme oznámení EIA z projektových a provozních údajů k plánované investici nebo její změně." },
      { title: "Koordinace odborných příloh", text: "Sladíme údaje pro ovzduší, hluk a dopravu, aby přílohy vycházely ze stejného zadání." },
      { title: "Oznámení a jeho doplnění", text: "Předáme oznámení s odbornými podklady. Podle zadání doplníme dokumentaci po připomínkách úřadu." },
    ],
  },
  "zjistovaci-rizeni-eia": {
    heading: "Podklady pro zpracovatele EIA",
    features: [
      { title: "Zadání pro zjišťovací řízení", text: "Připravíme dílčí odborné podklady pro investora nebo zpracovatele oznámení záměru." },
      { title: "Měření a studie", text: "Zajistíme technické vstupy pro emise, rozptyl a hluk podle zadání EIA." },
      { title: "Sladění podkladů", text: "Propojíme údaje z projektu a provozu. Doplníme podklady podle připomínek ve fázi zjišťování." },
    ],
  },
  "technicke-prilohy": {
    heading: "Odborné přílohy k projektu",
    features: [
      { title: "Podle zadání projektanta", text: "Připravíme environmentální podklady pro projektovou přípravu nebo studii proveditelnosti." },
      { title: "Rozptyl, hluk a emise", text: "Zkoordinujeme měření a studie pro technologie, dopravu a varianty záměru." },
      { title: "Návaznost na dokumentaci", text: "Sladíme odborné přílohy s projektem a provozními údaji pro investora, projektanta nebo zpracovatele EIA." },
    ],
  },
  "eia-posudky-poradenstvi": {
    heading: "Koordinace povolovacích podkladů",
    features: [
      { title: "Více agend jednoho provozu", text: "Propojíme EIA, odborný posudek, měření a provozní dokumentaci podle potřeb záměru." },
      { title: "Návaznost dokumentů", text: "Sladíme technické a provozní údaje ve studiích, povoleních a provozních řádech." },
      { title: "Konkrétní rozsah zakázky", text: "Pro žádost IPPC, povolení provozu nebo hlášení ISPOP zvolíme příslušnou službu a potřebné podklady." },
    ],
  },
  "povoleni-provozu": {
    heading: "Žádost o povolení provozu zdroje",
    features: [
      { title: "Nový zdroj nebo změna", text: "Zpracujeme žádost o vydání nebo změnu povolení provozu podle technologie a provozního režimu." },
      { title: "Odborné podklady", text: "Zkoordinujeme potřebné měření emisí, odborný posudek a provozní řád." },
      { title: "Podání za provozovatele", text: "Za Vás zajistíme podání a doplnění žádosti v dohodnutém rozsahu. Povolení vydává příslušný úřad." },
    ],
  },
};

export function getServiceOverview(slug: string): ServiceOverview | undefined {
  return serviceOverviews[slug.split("/").pop() ?? slug];
}
