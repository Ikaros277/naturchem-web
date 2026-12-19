import type { Question } from "./questions";
import { questions, results } from "./journey";
import type { Guidance } from "./results";
import { solutionIds } from "./situations";

// General guidance only. The separate installation-specific engine (limits,
// intervals, aggregation and monitoring) has its own legal snapshots.
const sourceQuestion: Question = {
  title: "Co potřebujete u zdroje ověřit?",
  help: "Pro kontrolu limitu nebo termínu si vyberte konkrétní výduch a látku.",
  options: [
    { next: "neznamKod", label: "Neznám kód zdroje ani jeho zařazení" },
    { next: "novyZdroj", label: "Zařízení teprve připravujeme" },
    { next: "bezPovoleni", label: "Zařízení běží a nemáme povolení" },
    { next: "limitVyduchu", label: "Který limit platí pro náš výduch?" },
    { next: "terminZdroje", label: "Kdy máme znovu měřit emise?" },
    { next: "parametrZdroje", label: "Musíme sledovat provozní parametr?" },
    { next: "provozniPodminky", label: "Chceme projít všechny podmínky povolení" },
    { next: "zmenaZdroje", label: "Měníme technologii nebo kapacitu" }
  ]
};

export const planningQuestions: Record<string, Question> = {
  ...Object.fromEntries(Object.entries(questions).map(([key, question]) => [key, {
    ...question,
    options: question.options.map(option => option.next !== "zdroj" ? option : {
      ...option, next: "zdrojRok", note: "Zařazení, emisní limity a četnost měření podle kódu"
    })
  }])),
  zdrojRok: sourceQuestion
};

const sourceAdvice: Record<string, Guidance> = {
  limitVyduchu: {
    title: "Emisní limit pro konkrétní výduch",
    answer: "Vyhledejte v rozhodnutí číslo výduchu a název látky",
    rule: "U stejné látky se mohou lišit podmínky pro různé části linky. Výsledek porovnávejte s limitem pro stejný výduch, jednotku a vztažné podmínky.",
    action: "V posledním protokolu označte odpovídající řádek. Pokud se liší jednotky nebo přepočet na referenční obsah kyslíku, nevyvozujte z prostého porovnání čísel, zda limit plníte.",
    docs: "Tabulka limitů z povolení včetně změn, označení výduchu, typ zařízení, palivo nebo surovina a dostupný protokol.",
    offer: "Porovnáme podmínky pro Váš výduch s protokolem. Vysvětlíme, ke kterému limitu se výsledek vztahuje a co případně potřebujete doplnit.",
    service: "emise", contactLabel: "Prověřit limit výduchu", sources: ["terms", "decree", "measurement"]
  },
  terminZdroje: {
    title: "Opakované měření emisí",
    answer: "Ověřte interval pro jednotlivé látky",
    rule: "Pro stanovení termínu potřebujete znát předepsaný způsob zjišťování emisí. Ze samotného data posledního protokolu další termín neurčíte.",
    action: "K požadavkům v povolení přiřaďte skutečná data posledních měření. Označte změny paliva, výkonu nebo odlučování a datum, kdy k nim došlo.",
    docs: "Povolení se změnami, seznam výduchů a látek, data měření a poslední protokoly.",
    offer: "Prověříme předpisy i podmínky povolení pro Váš zdroj. Navrhneme termíny a upřesníme, která měření lze spojit do jednoho výjezdu.",
    service: "emise", contactLabel: "Ověřit termín měření", sources: ["period", "terms", "measurement"]
  },
  parametrZdroje: {
    title: "Sledování provozního parametru",
    answer: "Ověřte kód zdroje, způsob čištění a měřenou látku",
    rule: "Samotný kód zdroje k rozhodnutí nestačí. Podstatné je i to, kterou látku zařízení zachycuje a jak u ní zjišťujete emise.",
    action: "V povolení vyhledejte podmínky pro konkrétní odlučovač. Pokud chybějí, prověřte s krajským úřadem, zda máte požádat o změnu povolení.",
    dutiesTitle: "Co porovnat s přílohou č. 19 vyhlášky",
    duties: [
      ["Zdroj", "Najděte kód a popis činnosti v bodech 2 až 4."],
      ["Technologie a látka", "V tabulce v bodě 5 vyhledejte technologii snižování emisí a příslušnou látku. Ověřte, zda pro ni máte povinné periodické jednorázové měření."],
      ["Záznamy", "Je-li sledování v povolení stanoveno, vyhledejte předepsaný parametr, způsob zaznamenávání a termín zahájení."]
    ],
    docs: "Kód zdroje, technický list odlučovače, příslušná část povolení a seznam pravidelně měřených látek.",
    offer: "Projdeme s Vámi podmínky sledování. Pokud je nutná změna povolení, připravíme podklady pro žádost.",
    service: "povoleni", contactLabel: "Prověřit provozní parametr", sources: ["parametr", "parametrMZP", "terms", "operator"]
  },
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
  "stanoviste", "hlukOpatreni",
  "zamestnanec", "vysvetleniPrace", "vysvetleniHluk",
  ...solutionIds,
  "hlasy", "hoste", "konstrukce", "hlukFirma", "hlukObcan", "doprava", "hlukNejasny", "hlukDoklad", "hlukPlan", "akustika",
  "ochrana", "klima", "kategorieJine", "svetlo", "protokolPrace", "kategorieDva", "kategorieTri", "kategorieNova",
  "kategorieZmena", "teploZmena", "prvni", "hlukPrace", "ruce", "telo", "oboji", "prach", "vypary", "iso", "chlad",
  "teploBez", "teploTeplomer", "teploVenku", "teploVenkovniProtokol", "teploProtokol", "stridani", "posouzeni", "kategorieSoubeh",
  "list", "chemProvoz", "skoleni", "diisoKurz",
  "novyZdroj", "bezPovoleni", "zmenaZdroje", "rad", "posudek", "ippcZmena", "ippcNove", "chov", "vojensky",
  "mimoSeznam", "spe", "ghg", "ets", "mereni", "rozsahPovoleni", "rozptylZakon",
  "eiaJedna", "eiaDva", "eiaNovy", "eiaZmena", "eiaMaly", "oznameni", "zjisteni", "eiaAno", "eiaNe",
  "subRozptyl", "rozptylZadani", "subHluk", "dopady", "priprava", "priloha", "uzemiAno", "natura", "podPrahem",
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
