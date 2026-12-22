import { parseGuideQuantity } from "@/lib/boiler-guide";
import { airRegulationVersion, airSources } from "@/lib/air-regulation-sources";

export const sourceGuidePath = "/nastroje/pruvodce-stacionarnim-zdrojem/";
export const boilerGuidePath = "/nastroje/pruvodce-plynovou-kotelnou/";

export const sourceGuideReview = {
  checkedOn: airRegulationVersion.checkedOn,
  reviewThrough: airRegulationVersion.reviewThrough,
  annex: airSources.annex2.href,
  classification: airSources.classification.href,
  aggregation: "https://e-sbirka.gov.cz/sb/2012/201/2026-01-01#par_4b",
  decree: airSources.decreePeriods.href
} as const;

const quantities = {
  thermal: {
    title: "Jaký má zařízení jmenovitý tepelný příkon?",
    help: "Hledejte tepelný příkon paliva v technickém listu. Elektrický výkon agregátu je jiný údaj.",
    units: { kW: 3, MW: 6 }
  },
  electric: {
    title: "Jaký je celkový elektrický příkon této technologie?",
    help: "Použijte elektrický příkon zařízení pro tuto činnost. Pokud máte více samostatných zařízení a neznáte jejich vztah, vraťte se k předchozí otázce.",
    units: { kW: 3, MW: 6 }
  },
  solvent: {
    title: "Jaká je projektovaná roční spotřeba organických rozpouštědel?",
    help: "V projektu najděte roční spotřebu samotných organických rozpouštědel. Celková hmotnost barev i skutečná spotřeba za loňský rok mohou vést k chybnému zařazení.",
    units: { "kg/rok": 3, "t/rok": 6 }
  },
  voc: {
    title: "Jaká je celková projektovaná roční spotřeba těkavých organických látek?",
    help: "U výroby kompozitů do spotřeby VOC započítejte také styren obsažený ve vstupních surovinách.",
    units: { "kg/rok": 3, "t/rok": 6 }
  },
  woodVolume: {
    title: "Jaká je projektovaná roční spotřeba materiálu?",
    help: "Použijte spotřebu vstupního materiálu v metrech krychlových za rok. Jestli máte pouze údaj v tunách, nepřevádějte jej bez podkladu.",
    units: { "m³/rok": 3 }
  },
  materialDaily: {
    title: "Jaká je celková projektovaná denní kapacita?",
    help: "Použijte údaj v metrech krychlových za den. Tunový údaj bez znalosti materiálu nepřevádějte.",
    units: { "m³/den": 3 }
  },
  depositArea: {
    title: "Jaká je celková projektovaná plocha otevřených deponií?",
    help: "Započtěte celou projektovanou otevřenou plochu, kde se sypký materiál skladuje a manipuluje se s ním, i sezónně. Vynechte místa určená výhradně pro kusové nebo balené zboží. Nerozhoduje plocha, kterou dnes zabírají hromady.",
    units: { "m²": 3 }
  },
  inhabitants: {
    title: "Pro kolik ekvivalentních obyvatel je čistírna projektovaná?",
    help: "Použijte údaj o projektované kapacitě, označený obvykle EO. Počet obyvatel obce může být jiný.",
    units: { EO: 3 }
  },
  ammonia: {
    title: "Jaká je celková projektovaná roční emise amoniaku?",
    help: "Použijte projektovaný výpočet pro celý zdroj. Neuvádějte počet zvířat nebo loňskou spotřebu.",
    units: { "t/rok": 6, "kg/rok": 3 }
  },
  pile: {
    title: "Kolik tun materiálu pojme jedna projektovaná zakládka?",
    help: "Zadejte celkovou projektovanou kapacitu na jednu zakládku.",
    units: { t: 3 }
  },
  annualWaste: {
    title: "Kolik tun odpadu můžete podle projektu zpracovat za rok?",
    help: "Roční kapacitu najdete v projektu. Skutečné množství zpracované loni se může lišit.",
    units: { "t/rok": 3 }
  },
  dailyLandfill: {
    title: "Kolik tun odpadu skládka přijímá za den?",
    help: "Tato otázka řeší denní příjem. Pokud ho neznáte, pokračujte ke zjištění celkové kapacity.",
    units: { "t/den": 3 }
  },
  landfillTotal: {
    title: "Jaká je celková projektovaná kapacita skládky?",
    help: "V projektové dokumentaci vyhledejte celkovou kapacitu v tunách. Započítejte i již využitou část.",
    units: { t: 3 }
  }
} as const;

export type QuantityId = keyof typeof quantities;
type Threshold = { quantity: QuantityId; minimum: number; label: string };
type Rule = { code: string; name: string; gasBoiler?: boolean; threshold?: Threshold; alternative?: Threshold };

// Čísla jsou prahy položek v příloze č. 2 zákona, nikoli emisní limity.
export const sourceRules = {
  gasBoiler: { code: "1.1", name: "Spalování zemního plynu v kotli", gasBoiler: true, threshold: { quantity: "thermal", minimum: 300_000, label: "300 kW" } },
  otherBoiler: { code: "1.1", name: "Spalování paliv v kotli", threshold: { quantity: "thermal", minimum: 300_000, label: "300 kW" } },
  engine: { code: "1.2", name: "Spalování paliv v pístovém motoru", threshold: { quantity: "thermal", minimum: 300_000, label: "300 kW" } },
  turbine: { code: "1.3", name: "Spalování paliv v plynové turbíně", threshold: { quantity: "thermal", minimum: 300_000, label: "300 kW" } },
  wetMetal: { code: "9.8", name: "Mokré lakování kovových dílů v rozsahu zvolené činnosti", threshold: { quantity: "solvent", minimum: 600_000, label: "600 kg/rok" } },
  wetWood: { code: "9.9", name: "Nátěry dřevěných povrchů", threshold: { quantity: "solvent", minimum: 600_000, label: "600 kg/rok" } },
  cleaning: { code: "9.6", name: "Odmašťování nebo čištění s organickými rozpouštědly mimo kód 9.5", threshold: { quantity: "solvent", minimum: 600_000, label: "600 kg/rok" } },
  composites: { code: "9.19", name: "Výroba kompozitů z nenasycených polyesterových pryskyřic se styrenem", threshold: { quantity: "voc", minimum: 600_000, label: "600 kg VOC/rok" } },
  powder: { code: "9.11", name: "Nanášení práškových plastů" },
  grind: { code: "4.13", name: "Broušení kovů nebo plastů", threshold: { quantity: "electric", minimum: 100_000, label: "100 kW" } },
  weld: { code: "4.14", name: "Svařování kovových materiálů", threshold: { quantity: "electric", minimum: 1_000_000, label: "1 000 kW" } },
  wood: { code: "7.7", name: "Zpracování dřeva mimo výrobu desek podle kódu 7.8", threshold: { quantity: "woodVolume", minimum: 150_000, label: "150 m³/rok" } },
  glassFinish: { code: "5.6", name: "Chemické leštění skla" },
  aggregate: { code: "5.11", name: "Zpracování kameniva, stavebních hmot nebo recyklace stavebních hmot", threshold: { quantity: "materialDaily", minimum: 25_000, label: "25 m³/den" } },
  handling: { code: "12.1", name: "Nakládání se sypkými materiály jinde neuvedené, mimo staveniště", threshold: { quantity: "depositArea", minimum: 3_000_000, label: "3 000 m²" } },
  asphalt: { code: "5.14", name: "Obalovna, mísírna živic nebo recyklace asfaltových povrchů" },
  compost: { code: "2.3", name: "Kompostárna nebo zařízení biologické úpravy odpadů", threshold: { quantity: "pile", minimum: 10_000, label: "10 t na zakládku" },
    alternative: { quantity: "annualWaste", minimum: 150_000, label: "150 t/rok" } },
  landfill: { code: "2.2", name: "Skládka odpadů", threshold: { quantity: "dailyLandfill", minimum: 10_000, label: "10 t/den" },
    alternative: { quantity: "landfillTotal", minimum: 25_000_000, label: "25 000 t" } },
  biodegradation: { code: "2.4", name: "Biodegradační nebo solidifikační zařízení" },
  wasteWater: { code: "2.7", name: "Čistírna odpadních vod podle kapacity vyjádřené v EO", threshold: { quantity: "inhabitants", minimum: 10_000_000, label: "10 000 EO" } },
  livestock: { code: "8", name: "Chov hospodářských zvířat podle projektovaných emisí amoniaku", threshold: { quantity: "ammonia", minimum: 5_000_000, label: "5 t NH₃/rok" } }
} as const satisfies Record<string, Rule>;

type Technology = keyof typeof sourceRules | "review";
type Family = { label: string; question: string; options: readonly { id: string; label: string; target: Technology }[]; preparation: string };

export const sourceFamilies = {
  combustion: {
    label: "Kotel, agregát nebo jiný spalovací zdroj", question: "V čem se palivo spaluje?",
    options: [
      { id: "gas-boiler", label: "Kotel výhradně na zemní plyn", target: "gasBoiler" },
      { id: "other-boiler", label: "Kotel na jiné palivo nebo více paliv", target: "otherBoiler" },
      { id: "piston-engine", label: "Stacionární pístový motor (např. dieselagregát)", target: "engine" },
      { id: "gas-turbine", label: "Stacionární plynová turbína", target: "turbine" },
      { id: "other-combustion", label: "Přímý procesní ohřev nebo jiný typ zařízení", target: "review" }
    ],
    preparation: "Připravte typ zařízení, palivo, jmenovitý tepelný příkon, provozní hodiny a způsob odvodu spalin."
  },
  surfaces: {
    label: "Lakování, práškové lakování nebo práce s rozpouštědly", question: "Jakou úpravu povrchu provádíte?",
    options: [
      { id: "wet-metal", label: "Mokré lakování kovových dílů mimo lakování vozidel, pásů a svitků", target: "wetMetal" },
      { id: "wet-wood", label: "Nátěry dřevěných povrchů", target: "wetWood" },
      { id: "powder", label: "Nanášení práškových plastů", target: "powder" },
      { id: "cleaning", label: "Čištění či odmašťování rozpouštědly mimo látky uvedené pod kódem 9.5", target: "cleaning" },
      { id: "composites", label: "Výroba kompozitů z kapalných nenasycených polyesterových pryskyřic se styrenem", target: "composites" },
      { id: "auto-or-other", label: "Lakování vozidel, čištění s jinými látkami nebo jiná činnost", target: "review" }
    ],
    preparation: "Připravte popis povrchu, způsob nanášení nebo čištění, projektovanou spotřebu rozpouštědel a údaje o odsávání."
  },
  metal: {
    label: "Svařování, broušení nebo jiné zpracování kovů", question: "Kterou činnost chcete posoudit?",
    options: [
      { id: "weld", label: "Svařování kovových materiálů", target: "weld" },
      { id: "grind", label: "Broušení kovů nebo plastů", target: "grind" },
      { id: "different-metal", label: "Řezání, obrábění, pokovování nebo kombinace postupů", target: "review" }
    ],
    preparation: "Připravte přehled zařízení, jejich elektrické příkony, používané materiály a způsob odsávání."
  },
  wood: {
    label: "Dřevozpracující provoz", question: "Jak dřevo zpracováváte?",
    options: [
      { id: "wood-processing", label: "Truhlářská výroba, řezání, obrábění, štěpky nebo pelety", target: "wood" },
      { id: "wood-board", label: "Výroba dřevotřískových, dřevovláknitých nebo OSB desek", target: "review" },
      { id: "other-wood", label: "Jiný nebo kombinovaný provoz", target: "review" }
    ],
    preparation: "Připravte druh výrobku, projektovanou spotřebu materiálu a popis zdrojů prachu. Uveďte také případné lakování či kotelnu."
  },
  glass: {
    label: "Výroba nebo úprava skla", question: "Jakou činnost se sklem posuzujete?",
    options: [
      { id: "chemical-finish", label: "Chemické leštění skla", target: "glassFinish" },
      { id: "other-glass", label: "Tavení skla, povrchové zušlechťování nebo jiná činnost", target: "review" }
    ],
    preparation: "Připravte druh činnosti, projektovanou roční kapacitu, používané látky a popis jednotlivých výduchů."
  },
  waste: {
    label: "Odpady, recyklace, kamenivo nebo sypké materiály", question: "Jakou činnost řešíte?",
    options: [
      { id: "crush", label: "Zpracování kameniva, stavebních hmot nebo recyklace stavebních hmot mimo asfalt", target: "aggregate" },
      { id: "store", label: "Samostatná otevřená deponie sypkých materiálů, mimo staveniště a jiný uvedený provoz", target: "handling" },
      { id: "asphalt", label: "Obalovna, mísírna živic nebo recyklace asfaltových povrchů", target: "asphalt" },
      { id: "biological", label: "Biodegradační nebo solidifikační zařízení (nikoli kompostárna)", target: "biodegradation" },
      { id: "water", label: "Čistírna odpadních vod posuzovaná podle projektovaných EO", target: "wasteWater" },
      { id: "compost", label: "Kompostárna nebo biologická úprava odpadů", target: "compost" },
      { id: "landfill", label: "Skládka odpadů", target: "landfill" },
      { id: "other-waste", label: "Jiné zpracování", target: "review" }
    ],
    preparation: "Připravte druhy materiálů, projektované kapacity pro jednotlivé činnosti a popis míst, kde vznikají emise."
  },
  farming: {
    label: "Zemědělský provoz nebo chov", question: "Co ve Vašem provozu produkuje emise?",
    options: [
      { id: "animals", label: "Chov hospodářských zvířat", target: "livestock" },
      { id: "other-farming", label: "Bioplyn, krmiva nebo jiná činnost", target: "review" }
    ],
    preparation: "Připravte projektovanou kapacitu, popis činnosti a případný výpočet projektovaných emisí."
  },
  other: {
    label: "Jiný provoz nebo si nejste jistí", question: "Víte, při které činnosti emise vznikají?",
    options: [
      { id: "known", label: "Ano, známe technologii a její účel", target: "review" },
      { id: "unknown", label: "Ne, činnost zatím neumíme jednoznačně určit", target: "review" }
    ],
    preparation: "Připravte popis činnosti, projektované parametry, druhy emisí a případné povolení. Není-li činnost výslovně uvedena, je potřeba prověřit také postup podle § 4a odst. 3."
  }
} as const satisfies Record<string, Family>;

export type SourceFamily = keyof typeof sourceFamilies;
type QuantityAnswer = { value: string; unit: string; unknown: boolean };
export type SourceAnswers = {
  family?: SourceFamily;
  technology?: string;
  scope?: "single" | "multiple" | "unknown";
  relation?: "parallel" | "linked" | "unknown";
  exhaust?: "shared" | "separate" | "unknown";
  quantity?: QuantityAnswer;
  quantityAlt?: QuantityAnswer;
};
export const sourceSteps = ["family", "technology", "scope", "relation", "exhaust", "quantity", "quantityAlt"] as const;
export type SourceStep = (typeof sourceSteps)[number];

export type SourceResult =
  | { kind: "review"; reason: "coverage" | "combine" | "noSum" | "mixedThreshold" | "largeCombustion" | "missing" | "date"; family: SourceFamily }
  | { kind: "listed" | "below"; rule: Rule; amount?: number; aggregate?: boolean; thresholdLabel?: string };
export type SourceAssessment = SourceResult | { kind: "question"; step: SourceStep };

function selectedRule(answers: SourceAnswers): Rule | undefined {
  const target = answers.family && sourceFamilies[answers.family].options.find(option => option.id === answers.technology)?.target;
  if (!target || target === "review") return undefined;
  return sourceRules[target];
}

export function getSourceQuantity(answers: SourceAnswers, alternate = false) {
  const rule = selectedRule(answers);
  const threshold = alternate ? rule?.alternative : rule?.threshold;
  return threshold ? { ...quantities[threshold.quantity], id: threshold.quantity } : undefined;
}

export function needsIndustrialScope(answers: SourceAnswers) {
  return selectedRule(answers)?.threshold?.quantity === "thermal";
}

function canSumWithoutSharedOutlet(rule: Rule) {
  // § 4b odst. 4 for supported same-code activities.
  return rule.code === "7.7" || rule.code === "8" || rule.threshold?.quantity === "solvent";
}

function parseThresholdValue(answer: QuantityAnswer, quantity: QuantityId) {
  if (answer.unknown) return undefined;
  const modes: Readonly<Record<string, 3 | 6>> = quantities[quantity].units;
  return Object.hasOwn(modes, answer.unit) ? parseGuideQuantity(answer.value, modes[answer.unit], true) : undefined;
}

export function assessSource(answers: SourceAnswers, date: string): SourceAssessment {
  if (!answers.family) return { kind: "question", step: "family" };
  const family = answers.family;
  const option = sourceFamilies[family].options.find(option => option.id === answers.technology);
  if (!option) return { kind: "question", step: "technology" };
  if (option.target === "review") return { kind: "review", reason: "coverage", family };
  if (!answers.scope) return { kind: "question", step: "scope" };
  if (answers.scope === "unknown") return { kind: "review", reason: "combine", family };

  const rule: Rule = sourceRules[option.target];
  if (date < sourceGuideReview.checkedOn || date > sourceGuideReview.reviewThrough) {
    return { kind: "review", reason: "date", family };
  }
  const aggregate = answers.scope === "multiple";
  if (aggregate) {
    if (!rule.threshold || rule.alternative || rule.threshold.quantity === "voc") return { kind: "review", reason: "combine", family };
    if (!answers.relation) return { kind: "question", step: "relation" };
    if (answers.relation === "linked") return { kind: "review", reason: "noSum", family };
    if (answers.relation !== "parallel") return { kind: "review", reason: "combine", family };
    if (!canSumWithoutSharedOutlet(rule)) {
      if (!answers.exhaust) return { kind: "question", step: "exhaust" };
      if (answers.exhaust === "separate") return { kind: "review", reason: "noSum", family };
      if (answers.exhaust !== "shared") return { kind: "review", reason: "combine", family };
    }
  }
  if (!rule.threshold) return { kind: "listed", rule };
  if (!answers.quantity) return { kind: "question", step: "quantity" };
  if (rule.alternative) {
    const result = parseThresholdValue(answers.quantity, rule.threshold.quantity);
    if (result === undefined && !answers.quantity.unknown) return { kind: "question", step: "quantity" };
    if (result !== undefined && result >= rule.threshold.minimum) return { kind: "listed", rule, thresholdLabel: rule.threshold.label };
    if (!answers.quantityAlt) return { kind: "question", step: "quantityAlt" };
    const alt = parseThresholdValue(answers.quantityAlt, rule.alternative.quantity);
    if (alt === undefined && !answers.quantityAlt.unknown) return { kind: "question", step: "quantityAlt" };
    if (alt !== undefined && alt >= rule.alternative.minimum) return { kind: "listed", rule, thresholdLabel: rule.alternative.label };
    if (alt === undefined || result === undefined) return { kind: "review", reason: "missing", family };
    return { kind: "below", rule, thresholdLabel: rule.threshold.label + " nebo " + rule.alternative.label };
  }
  if (answers.quantity.unknown) return { kind: "review", reason: "missing", family };

  const { unit, value } = answers.quantity;
  const { quantity, minimum } = rule.threshold;
  const units: Readonly<Record<string, 3 | 6>> = quantities[quantity].units;
  if (!Object.hasOwn(units, unit)) return { kind: "question", step: "quantity" };
  const rawValues = aggregate ? value.split(/\r?\n/).filter(line => line.trim()) : [value];
  if (aggregate && (rawValues.length < 2 || rawValues.length > 20)) return { kind: "question", step: "quantity" };
  const values = rawValues.map(line => parseGuideQuantity(line, units[unit], ["solvent", "ammonia", "voc"].includes(quantity)));
  if (!values.every((value): value is number => value !== undefined)) return { kind: "question", step: "quantity" };
  const amount = values.reduce((sum, item) => sum + item, 0);
  if (!Number.isSafeInteger(amount)) return { kind: "question", step: "quantity" };
  if (aggregate && quantity === "thermal" && amount >= 50_000_000)
    return { kind: "review", reason: "largeCombustion", family };
  if (aggregate && quantity !== "solvent" && values.some(item => item < minimum) && values.some(item => item >= minimum))
    return { kind: "review", reason: "mixedThreshold", family };
  return { kind: amount >= minimum ? "listed" : "below", rule, amount, ...(aggregate ? { aggregate } : {}) };
}
