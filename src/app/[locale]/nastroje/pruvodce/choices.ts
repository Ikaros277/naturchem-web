import type { ServiceIconKey } from "@/lib/service-icons";
import type { Question } from "./questions";

type Choice = Question["options"][number];
type Bundle = { label: string; title: string; ids: string[]; icon?: ServiceIconKey; note?: string; returnLabel?: string };
type Layout = (string | Bundle)[];
type Card = Choice & { followUp?: { title: string; items: Choice[]; returnLabel?: string } };

function group(label: string, title: string, ids: string[], icon?: ServiceIconKey, note?: string): Bundle {
  return { label, title, ids, icon, note };
}

// Navigation only: a group never supplies an answer to the legal decision tree.
const layouts: Record<string, Layout> = {
  start: [
    "prace", "stavba",
    group("Emise a chemické látky", "Co řešíte v provozu?", ["emise", "chemie", "rocni"], undefined, "Zdroje emisí, ISPOP, bezpečnostní listy"),
    "projekt", "hluk",
    group("Výzva úřadu nebo jiná situace", "S čím potřebujete poradit?", ["vyzva", "soubeh", "pomoc"], undefined, "Dopis od úřadu, více témat nebo nejasné zadání")
  ],
  prace: [
    "kategorie", "posouzeni",
    group("Hluk a vibrace", "Co na zaměstnance působí?", ["hlukPrace", "vibrace"], "hluk"),
    group("Teplota, mikroklima a osvětlení", "Které podmínky potřebujete posoudit?", ["teplo", "svetlo", "svetloVenku", "svetloNavrh"], "mikroklima"),
    "ovzdusi",
    group("Protokol, požadavek hygieny nebo podnět zaměstnance", "S čím potřebujete pomoci?", ["vysvetleniPrace", "protokolPrace", "zamestnanec"], "posudek")
  ],
  kategorie: [
    "kategorieVic", "rizikovaDva",
    group("Hluk, vibrace, prach nebo chemické látky", "Kterému vlivu jsou pracovníci vystaveni?", ["hlukPrace", "vibrace", "ovzdusi"], "hluk"),
    "horko", "chlad",
    group("Fyzická zátěž, poloha, osvětlení nebo jiný faktor", "Který faktor potřebujete posoudit?", ["kategorieJine", "svetlo", "jinyFaktor"], "process-posouzeni")
  ],
  kategorieVic: [
    "kategorieNova", "kategorieZmena", "kategorieSoubeh", "kategorieSoubeh-kontrola",
    group("Známe výslednou kategorii práce", "O kterou kategorii jde?", ["prvni", "kategorieDva", "rizikovaDva", "kategorieTri"], "posudek")
  ],
  zaverTeplo: [
    group("Ano, známe kategorii práce", "O kterou kategorii jde?", ["prvni", "kategorieDva", "rizikovaDva", "kategorieTri"], "posudek"),
    "teploProtokol", "teploProtokol-kontrola", "teploZmena"
  ],
  projekt: [
    group("Hluková nebo rozptylová studie", "Kterou studii potřebujete?", ["hlukProjekt", "rozptyl", "dopady", "stavbaHluk", "studie"], "imis-hluk", "Hluk při výstavbě, souběh studií nebo subdodávka"),
    "svetloNavrh", "eia", "povoleni", "priprava", "ghg"
  ],
  kolaudace: [
    "kolaudaceMereni", "kolaudaceNevim",
    group("Měření hluku", "Kde je potřeba hluk doložit?", ["kolaudaceHluk", "kolaudacePrace"], "hluk"),
    group("Osvětlení", "Kde se pracoviště nachází?", ["kolaudaceSvetlo", "svetloVenku"], "osvetleni"),
    "kolaudaceKlima", "kolaudaceVzduch"
  ],
  hluk: [
    "hlukProvoz",
    group("Hluk u domu nebo v bytě", "Odkud hluk přichází?", ["byt", "technika", "provozovna", "doprava"], "hluk", "Sousedé, zařízení, provozovna nebo doprava"),
    "hlukPrace", "akustika", "stavbaHluk", "hlukNejasny"
  ],
  povoleni: [
    "kontrolaPovoleni", "zmenaZdroje", "novyZdroj", "bezPovoleni", "zdroj", "zdrojRok",
    group("Provozní řád, posudek nebo IPPC", "Který dokument potřebujete?", ["rad", "posudek", "ippc"], "povoleni")
  ],
  zdrojRok: [
    group("Máme povolení", "Kterou podmínku povolení řešíte?", ["limitVyduchu", "terminZdroje", "parametrZdroje", "provozniPodminky"], "povoleni", "Limity, měření a provozní parametr"),
    "neznamKod", "novyZdroj", "bezPovoleni", "zmenaZdroje"
  ],
  mereni: [
    "mereniDruh", "zdroj", "zdrojRok",
    group("Termín měření", "Co se děje s termínem měření?", ["mereni-plan", "mereni-posun", "mereni-porucha"], "ispop", "Ohlášení, změna, zrušení nebo porucha"),
    group("Měření už proběhlo", "Co potřebujete po měření?", ["mereni-protokol", "mereni-vysledky"], "process-vystup"),
    "evidence"
  ],
  hlaseni: [
    "rocni", "evidence", "mereni", "pristupIspop",
    group("Uhlíková stopa nebo EU ETS", "Pro jaký účel potřebujete údaje o emisích?", ["ghg", "ets", "overeniEts"], "ghg"), "zadani"
  ],
  pomoc: [
    group("Dopis nebo požadavek úřadu", "Znáte požadovaný druh dokladu?", ["vyzva", "zadani"], "povoleni"),
    group("Stavební dokumentaci nebo zadání projektu", "Jaký dokument máte?", ["stavba", "studie"], "povoleni"),
    group("Popis provozu, pracoviště nebo výrobku", "Co popisují Vaše podklady?", ["prace", "zdroj", "zdrojRok", "chemie"], "process-rozsah"),
    "cteniProtokolu", "hluk", "konzultace"
  ],
  vyzvaOvzdusi: [
    group("Povolení, studie nebo posudek", "Jaký dokument máte doplnit?", ["povoleni", "rozptyl", "posudek"], "povoleni"),
    "mereni", "rocni", "evidence", "kontrolaCizp", "zadani"
  ],
  vyzvaProjekt: [
    group("Hluková nebo rozptylová studie", "Které posouzení úřad žádá?", ["hlukProjekt", "rozptyl", "dopady"], "imis-hluk"),
    "eia", "posudek", "priloha", "zadani"
  ],
  mereniDruh: [
    group("Kotelna, dieselagregát nebo bioplynová stanice", "Které zařízení máte?", ["kotel", "agregat", "bioplyn"], "emise"),
    group("Lakovna, sušárna nebo zpracování dřeva", "O který provoz jde?", ["lakovna", "susarna", "drevo"], "process-rozsah"),
    "kovy", "ostatni", "zdroj", "zdrojRok"
  ]
};

function trialGroup(id: string, suffix: "stavba" | "zkusebni") {
  return {
    ...group("Zkušební provoz stavby",
      "Na jak dlouho je povolen zkušební provoz stavby?",
      [id + "-" + suffix, id + "-overit"], "investor",
      "Zvláštní režim podle rozhodnutí stavebního úřadu"),
    returnLabel: "Déle než rok nebo jen zkoušíme stroj – zpět na běžný provoz"
  };
}

function workLayout(id: string): Layout {
  return [
    id + "-nova", "vysledekPrace",
    group("Práce už probíhá", "Co potřebujete u stávající práce ověřit?", [id + "-kontrola", id + "-zmena", id + "-protokol"], "process-posouzeni", "Kontrola stavu, změna podmínek nebo starší protokol"),
    id + "-rizika", trialGroup(id, "stavba")
  ];
}

const icons: Record<string, ServiceIconKey> = {
  svetloNavrh: "osvetleni",
  protokolPrace: "process-vystup", svetloVenku: "osvetleni", svetlo: "osvetleni", hlukPrace: "hluk",
  vibrace: "vibrace", ovzdusi: "chemie", horko: "mikroklima", chlad: "mikroklima", kategorieVic: "pracovni-prostredi",
  rizikovaDva: "posudek", kategorieJine: "process-posouzeni", jinyFaktor: "faq",
  kolaudaceMereni: "process-rozsah", kolaudaceNevim: "faq", kolaudaceHluk: "hluk", kolaudacePrace: "pracovni-prostredi",
  kolaudaceSvetlo: "osvetleni", kolaudaceKlima: "mikroklima", kolaudaceVzduch: "chemie",
  kontrolaCizp: "process-posouzeni", stavbaHluk: "investor", ghg: "ghg", akustika: "akustika",
  "mereni-plan": "process-rozsah", "mereni-posun": "ispop", "mereni-porucha": "process-posouzeni",
  "mereni-protokol": "ispop", "mereni-vysledky": "process-vystup", mereniDruh: "emise",
  evidence: "ispop", zdroj: "posudek", zdrojRok: "posudek", dopady: "imis-hluk",
  limitVyduchu: "emise", terminZdroje: "process-rozsah", parametrZdroje: "process-posouzeni", provozniPodminky: "povoleni"
};

export function choiceMenu(id: string, options: Choice[]): Card[] {
  const layout = options.some(o => o.next === id + "-nova") ? workLayout(id)
    : options.some(o => o.next === id + "-zkusebni")
      ? [...options.map(o => o.next).filter(key => key !== id + "-zkusebni" && key !== id + "-overit"), trialGroup(id, "zkusebni")]
      : layouts[id];
  const pending = new Map(options.map(o => [o.next, id === "start" || o.icon ? o : {
    ...o, icon: o.next === id + "-nova" ? "pracovni-prostredi" as const : icons[o.next]
  }]));
  const menu: Card[] = [];
  for (const slot of layout ?? []) {
    const ids = typeof slot === "string" ? [slot] : slot.ids;
    const items: Choice[] = [];
    for (const key of ids) {
      const item = pending.get(key);
      if (item) items.push(item);
      pending.delete(key);
    }
    // A date or prior answer can remove a branch. Never ask a one-option question.
    if (typeof slot !== "string" && items.length > 1) {
      const { label, note, icon, title } = slot;
      menu.push({ next: ids[0], label, note, icon, followUp: { title, items, returnLabel: slot.returnLabel } });
    } else menu.push(...items);
  }
  return [...menu, ...pending.values()];
}
