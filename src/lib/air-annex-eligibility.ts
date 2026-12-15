import { annexSourceRows } from "@/lib/air-source-codes";
import type { AirCase, DutyAnswers, DutyQuestion } from "@/lib/air-operator-rules";

// The first unit is the unit of the thresholds below. Normalized answers are integers.
const volume = (suffix = "") => [{ label: "m³" + suffix, decimals: 3 }, { label: "l" + suffix, decimals: 0 }] as const;
const mass = (suffix = "") => [{ label: "t" + suffix, decimals: 6 }, { label: "kg" + suffix, decimals: 3 }] as const;
const power = [{ label: "kW", decimals: 3 }, { label: "MW", decimals: 6 }] as const;
const metrics = {
  thermal: { title: "Jaký je celkový jmenovitý tepelný příkon?", units: power },
  electric: { title: "Jaký je celkový elektrický příkon této činnosti?", units: power },
  dailyMass: { title: "Jaká je projektovaná denní kapacita?", units: mass("/den") },
  dailyIntake: { title: "Kolik odpadu skládka denně přijímá?", units: mass("/den") },
  hourlyMass: { title: "Jaká je celková projektovaná hodinová kapacita?", units: mass("/h") },
  annualMass: { title: "Jaká je celková projektovaná roční kapacita?", units: mass("/rok") },
  landfillMass: { title: "Jaká je celková projektovaná kapacita skládky?", units: mass() },
  pile: { title: "Jaká je projektovaná kapacita jedné zakládky?", units: mass() },
  dailyVolume: { title: "Jaká je celková projektovaná denní kapacita?", units: volume("/den") },
  waterVolume: { title: "Jaký je projektovaný výkon při čištění podzemní vody?", units: volume("/den") },
  annualVolume: { title: "Jaký roční objem suroviny spotřebujete podle projektu?", units: volume("/rok") },
  annualTurnover: { title: "Jaký roční objem výtoče mají skladovací nádrže?", units: volume("/rok") },
  annualHandling: { title: "S jakým objemem látek se ročně manipuluje?", units: volume("/rok") },
  storage: { title: "Jaký je objem skladování posuzovaných látek?", units: volume() },
  bath: { title: "Jaký je celkový projektovaný objem lázní mimo oplach?", units: volume() },
  milk: { title: "Kolik mléka odebíráte denně v ročním průměru?", units: mass("/den") },
  alcohol: { title: "Jaká je projektovaná roční kapacita výroby bezvodého lihu?", units: [{ label: "hl/rok", decimals: 3 }] },
  ammonia: { title: "Jaká je celková projektovaná roční emise amoniaku?", units: mass("/rok") },
  solvent: { title: "Jaká je celková projektovaná spotřeba organických rozpouštědel?", units: mass("/rok") },
  voc: { title: "Jaká je celková projektovaná spotřeba VOC včetně styrenu?", units: mass("/rok") },
  vocCapacity: { title: "Jaký je projektovaný výkon zařízení vyjádřený jako roční množství VOC?", units: mass("/rok") },
  eq: { title: "Pro kolik ekvivalentních obyvatel je zdroj projektován?", units: [{ label: "EO", decimals: 3 }] },
  area: { title: "Jaká je celková projektovaná plocha otevřených deponií?", units: [{ label: "m²", decimals: 3 }] },
  legalEmissions: { title: "Jaká je vypočtená roční emise této látky podle § 4a odst. 3?", units: mass("/rok") }
} as const satisfies Record<string, { title: string; units: readonly { label: string; decimals: 0 | 3 | 6 }[] }>;

type Metric = keyof typeof metrics;
export type EligibilityField = `eligibility:${Metric}` | "eligibilityScope" | "eligibilityVariant" | "eligibilityOtherCode";
type Op = "ge" | "gt" | "le";
type Threshold = readonly [metric: Metric, min: number | undefined, op: Op, max?: number];
type Rule = readonly Threshold[];

const ge = (metric: Metric, min: number): Threshold => [metric, min, "ge"];
const gt = (metric: Metric, min: number): Threshold => [metric, min, "gt"];
const le = (metric: Metric, max: number): Threshold => [metric, undefined, "le", max];
const range = (metric: Metric, min: number, max: number): Threshold => [metric, min, "ge", max];
const thermalBand = [range("thermal", 300, 5000)] as const;
const thermalLarge = [gt("thermal", 5000)] as const;
const solvent600 = [ge("solvent", 0.6)] as const;

// Příloha č. 2 zákona. Duplicitní kódy se rozlišují pořadím položek v ověřené příloze.
// Zápis hodnoty bez čísla v tabulce znamená podmínku typu činnosti, ne nulovou kapacitu.
export const annexEligibilityRules: Readonly<Record<string, Rule>> = {
  "1.1:1": thermalBand, "1.1:2": thermalLarge, "1.2:1": thermalBand, "1.2:2": thermalLarge,
  "1.3:1": thermalBand, "1.3:2": thermalLarge, "1.4:1": thermalBand, "1.4:2": thermalLarge,
  "2.2": [ge("dailyIntake", 10), ge("landfillMass", 25000)],
  "2.3": [ge("pile", 10), ge("annualMass", 150)],
  "2.5": [ge("vocCapacity", 1), ge("waterVolume", 50)],
  "2.6": [ge("dailyVolume", 50)], "2.7": [ge("eq", 10000)], "2.9": [ge("dailyMass", 50)],
  "3.1:1": thermalBand, "3.1:2": thermalLarge, "3.7": [ge("dailyMass", 0.2)],
  "4.3.6": [ge("hourlyMass", 2.5)], "4.4:1": [le("hourlyMass", 10)], "4.4:2": [gt("hourlyMass", 10)],
  "4.5:1": thermalBand, "4.5:2": thermalLarge, "4.6.2": [ge("thermal", 300)], "4.10": [ge("dailyMass", 0.05)],
  "4.12:1": [range("bath", 1, 30)], "4.12:2": [gt("bath", 30)],
  "4.13": [ge("electric", 100)], "4.14": [ge("electric", 1000)],
  "4.15": [le("hourlyMass", 1)], "4.16": [gt("hourlyMass", 1)], "4.18": [ge("dailyMass", 10)],
  "5.5": [ge("annualMass", 5)], "5.10:1": [range("dailyMass", 5, 75)], "5.10:2": [gt("dailyMass", 75)],
  "5.11": [ge("dailyVolume", 25)],
  "6.5:1": [ge("annualMass", 100), ge("solvent", 0.6)], "6.5:2": [ge("annualMass", 10)],
  "6.20:1": [le("annualMass", 10)], "6.20:2": [ge("annualMass", 10)],
  "6.25": [ge("storage", 1000), ge("annualTurnover", 10000), ge("annualHandling", 10000)],
  "7.1": [ge("dailyMass", 50)], "7.2": [ge("dailyMass", 50)], "7.3": [ge("dailyMass", 25)], "7.4": [ge("milk", 200)],
  "7.5": [ge("dailyMass", 1)], "7.6": [ge("dailyMass", 1)], "7.7": [ge("annualVolume", 150)],
  "7.11:1": [range("dailyMass", 1, 10)], "7.11:2": [ge("dailyMass", 10)],
  "7.12:1": [le("dailyMass", 12)], "7.12:2": [gt("dailyMass", 12)], "7.18": [ge("alcohol", 10000)],
  "8": [ge("ammonia", 5)],
  "9.1": solvent600, "9.2": solvent600, "9.3": solvent600, "9.4": solvent600,
  "9.6": solvent600, "9.8": solvent600, "9.9": solvent600, "9.12": solvent600, "9.14": [ge("solvent", 15)],
  "9.15": solvent600, "9.16": solvent600, "9.17": solvent600, "9.18": solvent600,
  "9.19": [ge("voc", 0.6)], "9.20": [ge("solvent", 10)], "9.21": solvent600,
  "9.23": [ge("solvent", 5), ge("annualMass", 50)],
  "11.1": [gt("legalEmissions", 2.5)], "11.2": [gt("legalEmissions", 5.5)], "11.3": [gt("legalEmissions", 5)],
  "11.4": [gt("legalEmissions", 1)], "11.5": [gt("legalEmissions", 5)], "11.6": [gt("legalEmissions", 0.1)],
  "11.7": [gt("legalEmissions", 1)], "11.8": [gt("legalEmissions", 0.4)], "11.9": [gt("legalEmissions", 0.1)],
  "12.1": [ge("area", 3000)]
};

export function rowKey(index: number) {
  const code = annexSourceRows[index]?.[0];
  if (!code) return "";
  if (annexSourceRows.filter(row => row[0] === code).length === 1) return code;
  return code + ":" + annexSourceRows.slice(0, index + 1).filter(row => row[0] === code).length;
}

type Eligibility = { status: "confirmed" | "unknown" | "outside" | "overlap"; note: string; amount?: number };
const options = (items: [string, string][]): DutyQuestion["options"] =>
  [...items.map(([value, label]) => ({ value, label })), { value: "unknown", label: "Nevím" }];
const evidenceScope = ["single", "verifiedTotal"];

function ruleFor(input: AirCase, a: DutyAnswers): Rule {
  if (input.code === "9.5") return a.eligibilityVariant === "cmr" ? [ge("solvent", 0.01)] : a.eligibilityVariant === "halo" ? [ge("solvent", 0.1)] : [];
  if (input.code === "9.10") return a.eligibilityVariant === "repair" ? [ge("solvent", 0.5)] : a.eligibilityVariant === "new" ? [le("solvent", 15)] : [];
  if (input.code === "4.12" && a.eligibilityVariant === "noBath") return [];
  return annexEligibilityRules[rowKey(input.annexRow ?? -1)] ?? [];
}

function chosenMetric(t: Threshold) {
  return `eligibility:${t[0]}` as const;
}

function readMetric(a: DutyAnswers, t: Threshold) {
  const raw = a[chosenMetric(t)];
  if (raw === undefined || !/^\d+$/.test(raw)) return undefined;
  const n = Number(raw);
  return Number.isSafeInteger(n) ? n : undefined;
}

function scaled(metric: Metric, value: number) {
  return Math.round(value * 10 ** metrics[metric].units[0].decimals);
}

function meets(a: DutyAnswers, t: Threshold) {
  const [metric, min, op, max] = t;
  const value = readMetric(a, t);
  if (value === undefined) return false;
  return (min === undefined || (op === "gt" ? value > scaled(metric, min) : value >= scaled(metric, min))) &&
    (max === undefined || value <= scaled(metric, max));
}

function earlyResult(input: AirCase, a: DutyAnswers): Eligibility | undefined {
  const row = annexSourceRows[input.annexRow ?? -1];
  if (!row || row[0] !== input.code) return { status: "unknown", note: "Vyberte přesnou položku z přílohy včetně její varianty." };
  if (!evidenceScope.includes(a.eligibilityScope ?? "")) return { status: "unknown", note: "Nejdříve ověřte rozsah zdroje a sčítání zařízení podle § 4b." };
  if (/^(11\.|12\.1$|13$)/.test(input.code) && a.eligibilityOtherCode !== "clear") return {
    status: a.eligibilityOtherCode === "other" ? "outside" : "unknown",
    note: input.code.startsWith("11.") ? "Tyto položky nemají přednost před jiným použitelným kódem a nelze je použít pro spalovací zdroje typově 1.1 až 1.4." :
      input.code === "12.1" ? "Položka se týká deponie mimo staveniště, kterou nelze zařadit pod jiný kód." :
        "Kód 13 se týká jen zdroje, který nelze zařadit pod žádnou jinou položku přílohy."
  };
  if (input.code === "13" && !["requested", "issued"].includes(a.eligibilityVariant ?? "")) return {
    status: a.eligibilityVariant === "no" ? "outside" : "unknown",
    note: "Kód 13 připadá v úvahu u zdroje jinde neuvedeného, pro který byla podle § 11 odst. 2 písm. c) podána žádost. Zařazení v řízení provádí krajský úřad."
  };
  if (input.code === "9.5" && !["cmr", "halo"].includes(a.eligibilityVariant ?? "")) return { status: "unknown", note: "Upřesněte druh prostředků z bezpečnostních listů; různé skupiny mají různé prahy." };
  if (input.code === "9.10" && !["repair", "new"].includes(a.eligibilityVariant ?? "")) return { status: "unknown", note: "Upřesněte, zda jde o přestříkávání při opravě, nebo aplikaci nátěrů při výrobě vozidel." };
  if (rowKey(input.annexRow ?? -1) === "4.12:1" && !["bath", "noBath"].includes(a.eligibilityVariant ?? "")) return { status: "unknown", note: "Upřesněte, zda povrchová úprava používá lázně." };
}

export function eligibilityQuestion(input: AirCase, a: DutyAnswers): DutyQuestion | undefined {
  if (input.basis !== "candidate" || annexSourceRows[input.annexRow ?? -1]?.[0] !== input.code) return;
  if (!a.eligibilityScope) return { field: "eligibilityScope", title: "Posuzujete jednu činnost a znáte rozsah zdroje?",
    help: "Jsou-li ve stejné provozovně další zařízení, je potřeba nejprve ověřit sčítání podle § 4b. Při nejistotě zvolte Nevím.",
    options: options([["single", "Ano, posuzuji jednu samostatnou technologii"], ["verifiedTotal", "Ano, posuzuji ověřenou skupinu zařízení"], ["multiple", "Je zde více zařízení a nevím, která se sčítají"]]) };
  if (!evidenceScope.includes(a.eligibilityScope)) return;
  if (/^(11\.|12\.1$|13$)/.test(input.code) && !a.eligibilityOtherCode) return { field: "eligibilityOtherCode",
    title: input.code === "12.1" ? "Jde o deponii mimo staveniště, která nespadá pod jiný kód?" : "Je vyloučeno zařazení pod jinou položku přílohy?",
    help: input.code.startsWith("11.") ? "Pod kódy 11.1 až 11.9 nelze zařadit ani zdroj, který typově spadá pod spalovací kódy 1.1 až 1.4." : "Tato položka se používá až po vyloučení přesnějšího kódu.",
    options: options([["clear", input.code.startsWith("11.") ? "Ano, jiný kód je vyloučen a nejde o spalovací typ 1.1 až 1.4" : "Ano"], ["other", "Ne"]]) };
  if (/^(11\.|12\.1$|13$)/.test(input.code) && a.eligibilityOtherCode !== "clear") return;
  if (input.code === "13" && !a.eligibilityVariant) return { field: "eligibilityVariant", title: "Podali jste pro tento zdroj žádost o povolení provozu?",
    help: "Podmínkou podle § 4a odst. 2 je podání žádosti podle § 11 odst. 2 písm. c). Podaná žádost sama není vydaným povolením.",
    helpSource: "classification", options: options([["issued", "Ano, povolení pod kódem 13 je už vydané"],
      ["requested", "Ano, žádost jsme podali a čekáme na rozhodnutí"], ["no", "Ne, žádost jsme nepodali"]]) };
  if (input.code === "9.5" && !a.eligibilityVariant) return { field: "eligibilityVariant", title: "Jaký druh prostředků posuzujete?",
    help: "Použijte klasifikaci těkavých organických látek z dokumentace. Pokud se používá více skupin a nevíte, ke které přiřadit spotřebu, nezařazujte je odhadem.",
    options: options([["cmr", "Prostředky s VOC klasifikovanými jako karcinogenní, mutagenní nebo toxické pro reprodukci"], ["halo", "Prostředky s halogenovanými VOC v příslušné skupině této položky"], ["mixed", "Používáme více skupin a spotřebu potřebujeme rozlišit"]]) };
  if (input.code === "9.10" && !a.eligibilityVariant) return { field: "eligibilityVariant", title: "Vozidla opravujete, nebo vyrábíte?",
    help: "Rozlišujte přestříkávání při opravě a nátěry při výrobě nových silničních nebo kolejových vozidel.",
    options: options([["repair", "Přestříkáváme vozidla v opravárenství"], ["new", "Natíráme nová vozidla při výrobě"]]) };
  if (rowKey(input.annexRow ?? -1) === "4.12:1" && !a.eligibilityVariant) return { field: "eligibilityVariant", title: "Používáte při povrchové úpravě lázně?",
    help: "Oplachové lázně do uvedeného objemu nezahrnujte.", options: options([["bath", "Ano"], ["noBath", "Ne, jde o proces bez lázní"]]) };
  if (earlyResult(input, a)) return;
  const alternatives = ruleFor(input, a);
  if (alternatives.some(t => meets(a, t))) return;
  const pending = alternatives.find(threshold => a[chosenMetric(threshold)] === undefined);
  if (!pending) return;
  const metric = metrics[pending[0]];
  return { field: chosenMetric(pending), title: metric.title, units: [...metric.units],
    help: pending[0] === "legalEmissions" ? "Zkontrolujte použitou látku i způsob výpočtu v § 4a odst. 3. Vykázané skutečné emise za poslední rok tento údaj nenahrazují." :
      "Použijte údaj odpovídající přesnému popisu položky z projektu či provozní dokumentace. Pokračujte i v případě, že jej neznáte." };
}

export function evaluateEligibility(input: AirCase, a: DutyAnswers): Eligibility | undefined {
  if (input.basis !== "candidate") return;
  const early = earlyResult(input, a);
  if (early) return early;
  const measurements = ruleFor(input, a);
  const matched = measurements.find(t => meets(a, t));
  if (measurements.length > 0 && !matched) return measurements.some(t => readMetric(a, t) === undefined) ?
    { status: "unknown", note: "Chybí rozhodný údaj. U položky s více možnostmi může ke splnění stačit druhá hodnota, proto zatím nelze výběr vyloučit." } :
    { status: "outside", note: "Zadané hodnoty nesplňují podmínky této položky nebo její varianty. Zkontrolujte jiné položky a společné posuzování zařízení." };
  const amount = matched ? readMetric(a, matched) : undefined;
  if ((input.code === "6.20" || input.code === "7.11") && amount === 10_000_000 ||
      (input.code === "9.10" && a.eligibilityVariant === "new" || input.code === "9.14") && amount === 15_000_000)
    return { status: "overlap", note: "Přesnou hraniční hodnotu uvádějí dvě různé položky nebo varianty. Použitelné podmínky ověřte s krajským úřadem." };
  const reuseAmount = matched && ["thermal", "electric", "solvent", "voc", "annualVolume"].includes(matched[0]);
  return { status: "confirmed", note: "Vybraná činnost a zadané parametry odpovídají této položce. Jde o předběžnou shodu; konečné zařazení v řízení určuje krajský úřad.",
    amount: reuseAmount ? amount : undefined };
}
