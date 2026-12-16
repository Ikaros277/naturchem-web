import type { ServiceIconKey } from "@/lib/service-icons";
import type { Question } from "./questions";

type Choice = Question["options"][number];
type Section = [title: string, ids: string[]];

// Editorial order, not measured probabilities. Keep numerical scales and
// mutually exclusive legal alternatives in their original, neutral order.
const sections: Record<string, Section[]> = {
  start: [["", ["prace", "stavba", "emise", "projekt", "hluk", "chemie", "vyzva", "soubeh", "pomoc"]]],
  prace: [
    ["Rozsah měření a podklady pro hygienu", ["kategorie", "posouzeni", "protokolPrace"]],
    ["Konkrétní faktor na pracovišti", ["hlukPrace", "vibrace", "teplo", "ovzdusi", "svetlo", "svetloVenku"]]
  ],
  kategorie: [
    ["Zařazení celé práce", ["kategorieVic", "rizikovaDva"]],
    ["Jednotlivé faktory", ["hlukPrace", "vibrace", "ovzdusi", "horko", "chlad", "svetlo", "kategorieJine", "jinyFaktor"]]
  ],
  kategorieVic: [
    ["Posuzujeme práci", ["kategorieNova", "kategorieZmena", "kategorieSoubeh", "kategorieSoubeh-kontrola"]],
    ["Známe výslednou kategorii", ["prvni", "kategorieDva", "rizikovaDva", "kategorieTri"]]
  ],
  projekt: [
    ["Studie a odborné podklady", ["hlukProjekt", "rozptyl", "studie", "eia", "dopady"]],
    ["Další zadání", ["povoleni", "priprava", "stavbaHluk", "ghg"]]
  ],
  kolaudace: [
    ["Rozsah zakázky", ["kolaudaceMereni", "kolaudaceNevim"]],
    ["Úřad požaduje konkrétní měření", ["kolaudaceHluk", "kolaudacePrace", "kolaudaceSvetlo", "kolaudaceKlima", "kolaudaceVzduch", "svetloVenku"]]
  ],
  hluk: [
    ["Hluk v okolí domu nebo v bytě", ["technika", "provozovna", "byt", "doprava", "akustika", "hlukNejasny"]],
    ["Práce a výstavba", ["hlukPrace", "stavbaHluk"]]
  ],
  zaverTeplo: [
    ["Stávající práce nebo neúplné výsledky", ["teploProtokol", "teploProtokol-kontrola", "teploZmena"]],
    ["Výsledná kategorie nové práce", ["prvni", "kategorieDva", "rizikovaDva", "kategorieTri"]]
  ],
  emise: [
    ["Provoz a měření", ["zdroj", "zdrojRok", "mereni", "povoleni", "hlaseni"]],
    ["Kontrola a odborné podklady", ["kontrolaCizp", "rozptyl"]]
  ],
  zdrojRok: [
    ["Máme povolení", ["limitVyduchu", "terminZdroje", "parametrZdroje", "provozniPodminky"]],
    ["Zařazení a změny zdroje", ["neznamKod", "novyZdroj", "bezPovoleni", "zmenaZdroje"]]
  ],
  povoleni: [
    ["Stav zařízení", ["kontrolaPovoleni", "zmenaZdroje", "novyZdroj", "bezPovoleni", "zdroj", "zdrojRok"]],
    ["Konkrétní dokument", ["rad", "posudek", "ippc"]]
  ],
  mereni: [
    ["Před měřením", ["mereniDruh", "mereni-plan", "zdroj", "zdrojRok", "mereni-posun", "mereni-porucha"]],
    ["Po měření", ["mereni-protokol", "mereni-vysledky", "evidence"]]
  ],
  hlaseni: [
    ["Hlášení za provozovnu", ["rocni", "evidence", "mereni", "pristupIspop"]],
    ["Skleníkové plyny a další požadavky", ["ghg", "ets", "overeniEts", "zadani"]]
  ]
};

const icons: Record<string, ServiceIconKey> = {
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

export function choiceGroups(id: string, options: Choice[]) {
  const layout: Section[] = options.some(o => o.next === id + "-nova") ? [
    ["Běžný provoz", [id + "-nova", id + "-zmena", id + "-kontrola", id + "-protokol", "vysledekPrace", id + "-rizika"]],
    ["Zkušební provoz stavby", [id + "-stavba", id + "-overit"]]
  ] : sections[id] ?? [];
  const pending = new Map(options.map(o => [o.next, o]));
  const groups = layout.map(([title, ids]) => {
    const items: Choice[] = [];
    for (const key of ids) {
      const option = pending.get(key);
      if (!option) continue;
      pending.delete(key);
      items.push(id === "start" || option.icon ? option : { ...option, icon: icons[key] });
    }
    return { title, items };
  }).filter(group => group.items.length);
  // Never hide a newly introduced or date-specific option.
  if (pending.size) groups.push({ title: groups.length ? "Další možnosti" : "", items: [...pending.values()] });
  return groups;
}
