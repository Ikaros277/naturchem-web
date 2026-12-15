import type { Question } from "./questions";
import { questions, results } from "./journey";
import type { Guidance } from "./results";
import { solutionIds } from "./situations";

// General guidance only. The separate installation-specific engine (limits,
// intervals, aggregation and monitoring) has its own legal snapshots.
const sourceQuestion: Question = {
  title: "Co už o zdroji víte?",
  help: "Pro rok 2027 zde rozlišíte postup podle stavu zařízení. Konkrétní emisní limity ani interval měření z těchto údajů určit nelze.",
  options: [
    { next: "neznamKod", label: "Neznám kód zdroje ani jeho zařazení" },
    { next: "novyZdroj", label: "Zařízení teprve připravujeme" },
    { next: "bezPovoleni", label: "Zařízení běží a nemáme povolení" },
    { next: "provozniPodminky", label: "Máme povolení a hledáme limity, měření nebo provozní parametr" },
    { next: "zmenaZdroje", label: "Měníme technologii nebo kapacitu" }
  ]
};

export const planningQuestions: Record<string, Question> = {
  ...Object.fromEntries(Object.entries(questions).map(([key, question]) => [key, {
    ...question,
    options: question.options.map(option => option.next !== "zdroj" ? option : {
      ...option, next: "zdrojRok", note: "Zařazení a podmínky provozu bez výpočtu limitů"
    })
  }])),
  zdrojRok: sourceQuestion
};

const sourceAdvice: Record<string, Guidance> = {
  neznamKod: {
    title: "Zařazení zdroje emisí",
    answer: "Začněte činností a projektovanou kapacitou",
    rule: "V příloze č. 2 zákona o ochraně ovzduší najděte činnost, kterou zařízení skutečně vykonává. Porovnejte jednotky, kapacitní hranice a případné výjimky pro danou položku.",
    action: "U kotle opište jmenovitý tepelný příkon a palivo. U lakovny zjistěte projektovanou spotřebu organických rozpouštědel. U více zařízení popište jejich propojení a výduchy, aby šlo posoudit pravidla sčítání.",
    docs: "Technické listy, projektované kapacity, schéma odsávání a seznam zařízení v provozovně.",
    offer: "Prověříme zařazení, potřebu povolení i způsob zjišťování emisí. Pokud zařízení už běží bez ověřeného oprávnění, řešte jeho stav s příslušným úřadem bez odkladu.",
    service: "povoleni", contactLabel: "Prověřit zařazení zdroje", sources: ["air", "classification", "permits", "operator"]
  },
  provozniPodminky: {
    ...results.rozsahPovoleni,
    title: "Emisní limity a sledování provozu",
    answer: "Přiřaďte každému výduchu jeho podmínky",
    rule: "Pro zdroj s povolením porovnejte aktuální rozhodnutí včetně změn s předpisy pro konkrétní technologii. Kód zdroje sám neurčuje bezpečně všechny hodnoty ani termíny.",
    dutiesTitle: "Kde hledat jednotlivé požadavky",
    duties: [
      ["Emisní limit", "U každé látky zkontrolujte jednotku, vztažné podmínky a provozní režim. Uveďte výkon, palivo a datum uvedení do provozu."],
      ["Měření nebo výpočet", "Ověřte předepsaný způsob zjišťování emisí. U jednorázového měření rozlište první měření, změnu zařízení a pravidelné opakování."],
      ["Provozní parametr", "Prověřte, zda se sledování týká Vašeho zařízení. Pokud ano, vyhledejte parametr, způsob a četnost záznamu i postup při odchylce."]
    ],
    action: "K seznamu výduchů přiložte podmínky rozhodnutí a poslední protokoly. Zvlášť označte změny technologie nebo odlučování od posledního měření.",
    service: "emise", contactLabel: "Prověřit podmínky zdroje", sources: ["terms", "operator", "measurement", "period", "decree"]
  }
};

// Scope of the local 2027 draft. New subjects are not automatically carried
// forward. Annual returns and technology-specific limits are handled separately.
const generalTopics = new Set([
  ...solutionIds,
  "hlasy", "hoste", "konstrukce", "hlukFirma", "hlukObcan", "doprava", "hlukNejasny", "hlukDoklad", "hlukPlan", "akustika",
  "ochrana", "klima", "kategorieJine", "svetlo", "protokolPrace", "kategorieDva", "kategorieTri", "kategorieNova",
  "kategorieZmena", "teploZmena", "prvni", "hlukPrace", "ruce", "telo", "oboji", "prach", "vypary", "iso", "chlad",
  "teploBez", "teploTeplomer", "teploVenku", "teploVenkovniProtokol", "teploProtokol", "stridani", "posouzeni", "kategorieSoubeh",
  "list", "chemProvoz", "skoleni", "diisoKurz",
  "novyZdroj", "bezPovoleni", "zmenaZdroje", "rad", "posudek", "ippcZmena", "ippcNove", "chov", "vojensky",
  "mimoSeznam", "spe", "ghg", "ets", "mereni", "rozsahPovoleni", "rozptylZakon",
  "eiaJedna", "eiaDva", "eiaNovy", "eiaZmena", "eiaMaly", "oznameni", "zjisteni", "eiaAno", "eiaNe",
  "subRozptyl", "subHluk", "dopady", "priprava", "priloha", "uzemiAno", "natura", "podPrahem",
  "hala", "zkusebni", "kolaudaceHluk", "kolaudaceSvetlo", "kolaudaceMereni", "kolaudaceNevim",
  "zadani", "konzultace", "otevreni", "prestavba", "prevzeti"
]);

export function guidance2027(id: string): Guidance | undefined {
  if (Object.hasOwn(sourceAdvice, id)) return sourceAdvice[id];
  const base = results[id];
  if (!base || !generalTopics.has(id.split("-")[0])) return;
  const item: Guidance = {
    ...base,
    airGuide: false,
    sources: base.sources.map(source => source === "building" ? "building2027" : source)
  };
  if (id === "rozptylZakon") {
    item.action = "Zjistěte, zda žádáte o vyjádření k záměru, povolení provozu nebo jeho změnu. Popište také změny kapacity, emisí a jejich odvádění. Pokud zákon studii vyžaduje, zajistěte autorizovaného zpracovatele.";
  }
  return item;
}
