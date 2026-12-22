import { airRegulationVersion, dryGrindingDustLimit, dryGrindingLimitChange, hasAirRuleReview, normalizeAirDate, type AirSourceRef } from "@/lib/air-regulation-sources";
import { parseGuideQuantity } from "@/lib/boiler-guide";
import { distanceQuestion, permitChecklist } from "@/lib/air-permit-checklist";
import { annexRowsFor, knownSourceCode } from "@/lib/air-source-codes";
import { continuousQuestion, isWasteCombustion, statutoryContinuous, type ContinuousField } from "@/lib/air-continuous-rules";
import { eligibilityQuestion, evaluateEligibility, type EligibilityField } from "@/lib/air-annex-eligibility";
import { isSupplementarySolvent, solventVariantQuestion, supplementSolventLimits, type SolventField } from "@/lib/air-solvent-limits";
import { annex8Limit, annex8Period, annex8PeriodQuestion, operationQuestion, operationTable, type Annex8PeriodField } from "@/lib/air-annex8-periods";
import { specialSpotCheck } from "@/lib/air-annex4-spot";
import { airTargetInReview, canUseSourceScope, firstPermitAction, formatAirDate, isProjectCase, needsAirTargetDate, permitContext, resolvedPermitStatus, showProjectRules } from "@/lib/air-permit-context";
import { compositeDefaultSpot, compositeDustHasOutlet, compositeVocMetric, emissionScopes, type AirEmissionScope } from "@/lib/air-emission-scopes";

export type AirCase = {
  code: string;
  label: string;
  basis: "screening" | "permit" | "candidate";
  /** Optional row picked in the catalogue, not a confirmed classification. */
  annexRow?: number;
  aggregate?: boolean;
  /** Scaled by the code's quantity definition (e.g. W, grams or litres). */
  amount?: number;
  gasBoiler?: boolean;
  /** Only the separate 2027 operating assessment; never a project or a permit decision. */
  operation2027?: true;
};

import { extraQuestion, extraReport, wasteCard, coatingQuestion, coatingRule, solventBoundary } from "./air-special-2027";
import { heatQuestion, heatReview, thermalLimits, largeQuestion, largeLimits } from "./air-heat-2027";
export type DutyField = "airHeating" | "gridDrive" | "districtHeat" | "deviceGroup" | "regime27" | "group27" | "item27" | "band27" | "operatingScope" | "stage" | "permitPresence" | "permit" | "targetDate" | "amount" | "fuel" | "use" | "hours300" | "hours500" | "age" |
  "outlet" | "solvents" | "heat" | "metalProcess" | "periodicMethod" | "permitMethod" | "abatement" | "monitorPermit" |
  "changeEffect" | "parameterInterval" | "distanceScope" | "asphaltVariant" | "cleaningMix" | "compositeSolventAmount" | "compositeFinish" |
  "compositeDustOutlet" | "compositeDustMethod" | "annexVariant" |
  "monitorMeasured" | "sideOutlet" | "sideEmission" | "monitorFan" | "fanFlow" | "fanRecordedExemption" | ContinuousField | EligibilityField | SolventField | Annex8PeriodField;

export type DutyAnswers = Partial<Record<DutyField, string>>;
export type DutyOption = { value: string; label: string };
export type DutyQuestion = {
  field: DutyField;
  title: string;
  help: string;
  helpSource?: AirSourceRef;
  options?: DutyOption[];
  units?: { label: string; decimals: 0 | 3 | 6 }[];
  date?: true;
};

export type DutyCard = {
  id: string;
  label: string;
  state: "rule" | "permit" | "review";
  headline: string;
  text: string;
  brief?: string;
  schedule?: readonly { when: string; task: string }[];
  sources: readonly AirSourceRef[];
  items?: readonly { label: string; text: string }[];
  statutoryContinuous?: boolean;
  /** Final decision for this specific card; replacement cards deliberately lose it. */
  period?: Periodic;
  scopes?: readonly AirEmissionScope[];
};

const WATT_300KW = 300_000;
const WATT_1MW = 1_000_000;
const WATT_5MW = 5_000_000;
const WATT_50MW = 50_000_000;
const GRAMS_600KG = 600_000;
const GRAMS_2T = 2_000_000;
const GRAMS_5T = 5_000_000;
const GRAMS_10T = 10_000_000;
const GRAMS_200T = 200_000_000;
const LITRES_1500M3 = 1_500_000;
const electricMinima: Readonly<Record<string, number>> = { "4.13": 100_000, "4.14": 1_000_000 };

const combustionCodes = new Set(["1.1", "1.2", "1.3"]);
const thermalCodes = new Set([...combustionCodes, "1.4", "3.1", "4.5"]);
const volatileCoatingCodes = new Set(["9.8", "9.9"]);
const verifiedSolventCodes = new Set([...volatileCoatingCodes, "9.6", "9.19"]);
const solventMassOnly = new Set(["9.7", "9.15", "9.21", "9.24"]);
const table19Solvents = new Set(["9.5", "9.8", "9.10", "9.14", "9.18", "9.19", "9.20", "9.23", "9.24"]);
const table19Other = new Set(("2.8 3.3 3.4 3.5.2 3.5.4 3.6 4.1.3 4.1.4 4.2.1 4.3.1 4.3.2 4.3.3 4.3.4 4.3.5 4.3.6 4.6.1 4.6.3 4.6.4 4.6.5 4.6.6 4.6.7 4.7 4.8.1 4.8.2 4.10 4.12 4.13 4.16 5.11 7.8 7.16").split(" "));
const table19Heating = new Set(("5.1.1 5.1.2 5.1.3 5.1.4 5.1.5 5.1.6 5.1.7 5.3 5.4 5.7 5.8 5.9 5.10 5.14 6.5").split(" "));

const unknown: DutyOption = { value: "unknown", label: "Nevím / potřebuji ověřit" };
function options(values: readonly (readonly [string, string])[]): DutyOption[] {
  const listed = values.map(([value, label]) => ({ value, label }));
  return listed.some(item => item.value === "unknown") ? listed : [...listed, unknown];
}

function ask(field: DutyField, title: string, help: string, values: readonly (readonly [string, string])[]): DutyQuestion {
  return { field, title, help, options: options(values) };
}

const abatementDetails = {
  fabric: { label: "Tkaninový nebo keramický filtr", pollutant: "TZL", parameter: "tlaková ztráta filtru" },
  electrostatic: { label: "Elektrostatický odlučovač", pollutant: "TZL", parameter: "napětí a proud na elektrodách, obojí pro každou sekci" },
  liquidDust: { label: "Mokrá pračka pro prach", pollutant: "TZL", parameter: "výška hladiny nebo nátok pracího média" },
  dustLevel: { label: "Hladinový odlučovač pro prach", pollutant: "TZL", parameter: "výška hladiny nebo nátok vody" },
  liquidVoc: { label: "Mokrá pračka pro organické látky", pollutant: "TOC/VOC", parameter: "teplota nebo výška hladiny" },
  scr: { label: "SCR nebo SNCR pro oxidy dusíku", pollutant: "NOₓ", parameter: "teplota odpadního plynu a spotřeba činidla za jednotku času" },
  oxidation: { label: "Tepelná nebo katalytická oxidace", pollutant: "TOC/VOC", parameter: "teplota oxidace" },
  biofilter: { label: "Biofiltr na organické látky", pollutant: "TOC/VOC", parameter: "teplota nebo tlaková ztráta" },
  carbon: { label: "Adsorpce na aktivním uhlí nebo zeolitu", pollutant: "TOC/VOC", parameter: "hmotnost nebo odezva detektoru VOC" },
  ionisation: { label: "Ionizace, plazma nebo ozonizace", pollutant: "TOC/VOC", parameter: "proud, napětí nebo spotřeba elektrické energie" },
  engineAir: { label: "Nastavení poměru vzduchu a paliva u pístového motoru", pollutant: "NOₓ, CO a TZL", parameter: "součinitel přebytku vzduchu λ nebo koncentrace kyslíku" }
} as const;

const abatementEntries = Object.entries(abatementDetails) as [keyof typeof abatementDetails, (typeof abatementDetails)[keyof typeof abatementDetails]][];
function abatementOptions(source: AirCase, a: DutyAnswers) {
  const dustOnly = source.code === "4.13" || source.code === "7.7" && ["woodworking", "wood-sand"].includes(a.metalProcess ?? "");
  return abatementEntries.filter(([key, item]) => (key !== "engineAir" || source.code === "1.2") && (!dustOnly || item.pollutant === "TZL"));
}
const fanExceptions = new Map<string, string>([
  ["fabric", "tlakovou ztrátu"], ["biofilter", "tlakovou ztrátu"], ["electrostatic", "napětí i protékající proud na elektrodách"],
  ["dustLevel", "výšku hladiny hladinového odlučovače"], ["scr", "teplotu odpadního plynu u SCR nebo SNCR"]
]);

function needsAmount(code: string) {
  return thermalCodes.has(code) || Object.hasOwn(electricMinima, code) || table19Solvents.has(code) || solventQuestionsFor(code) || code === "9.11" || code === "7.7";
}

function solventQuestionsFor(code: string) {
  return verifiedSolventCodes.has(code) || isSupplementarySolvent(code);
}

function getAmount(input: AirCase, answers: DutyAnswers): number | undefined {
  if (input.amount !== undefined) return input.amount;
  return numericAnswer(answers.amount);
}

function numericAnswer(raw: string | undefined): number | undefined {
  if (!raw || raw === "unknown") return;
  const value = Number(raw);
  if (Number.isSafeInteger(value) && value >= 0) return value;
}

function amountQuestion(code: string, project = false): DutyQuestion {
  if (Object.hasOwn(electricMinima, code)) return {
    field: "amount", title: "Jaký je celkový elektrický příkon této činnosti?",
    help: "Použijte elektrický příkon podle projektu. U více zařízení nejprve zkontrolujte, která se posuzují společně.",
    units: [{ label: "kW", decimals: 3 }, { label: "MW", decimals: 6 }]
  };
  if (thermalCodes.has(code)) return {
    field: "amount", title: "Jaký je celkový jmenovitý tepelný příkon?",
    help: (project ? "Použijte příkon v projektu zdroje. " : "Použijte příkon uvedený pro tento zdroj v povolení nebo projektu. ") +
      "Elektrický ani tepelný výkon není totéž.",
    units: [{ label: "kW", decimals: 3 }, { label: "MW", decimals: 6 }]
  };
  if (code === "7.7") return {
    field: "amount", title: "Jaká je projektovaná roční spotřeba materiálu?",
    help: project ? "Použijte plánovaný objem vstupního materiálu z projektu." : "Použijte objem vstupního materiálu z projektu nebo povolení.",
    units: [{ label: "m³/rok", decimals: 3 }]
  };
  if (code === "9.19") return {
    field: "amount", title: "Jaká je celková projektovaná roční spotřeba VOC?",
    help: "U kompozitů se započítává i styren obsažený ve vstupních surovinách.",
    units: [{ label: "t/rok", decimals: 6 }, { label: "kg/rok", decimals: 3 }]
  };
  return {
    field: "amount",
    title: code === "9.11" ? "Jaká je projektovaná spotřeba práškových plastů?" : "Jaká je projektovaná spotřeba organických rozpouštědel?",
    help: project ? "Použijte projektovanou spotřebu za rok z projektové dokumentace." : "Uveďte projektovaný údaj za rok z povolení nebo projektu, nikoli loňskou skutečnou spotřebu.",
    units: [{ label: "t/rok", decimals: 6 }, { label: "kg/rok", decimals: 3 }]
  };
}

export function normalizeAirAmount(raw: string, decimals: 0 | 3 | 6): string | undefined {
  const value = parseGuideQuantity(raw, decimals, true);
  return value === undefined ? undefined : String(value);
}

type Periodic = "annual" | "threeYears" | "threeParameter" | "calculate" | "reserveCalculation" |
  "materialsCalculation" | "continuousPermit" | "continuousLaw" | "permit" | "review";
const byCalculation = new Set<Periodic>(["calculate", "reserveCalculation", "materialsCalculation"]);

function permitNotVerified(input: AirCase, a: DutyAnswers) {
  return permitContext(a) !== "reviewed" && !showProjectRules(input, a);
}

function measurementChoice(a: DutyAnswers) {
  return a.stage === "new" && permitContext(a) === "absent" ? "default" : a.periodicMethod;
}

function baselinePeriod(input: AirCase, a: DutyAnswers): Periodic {
  const code = input.code;
  const amount = getAmount(input, a);
  const fuel = input.gasBoiler ? "gas" : a.fuel;
  if (!canUseSourceScope(input, a) || isProjectCase(input, a) && !showProjectRules(input, a)) return "review";
  const statutory = statutoryContinuous(input, a, amount);
  if (statutory.status === "required") return "continuousLaw";
  if (permitNotVerified(input, a) || (a.annexVariant === "unknown" && annexRowsFor(code).length > 1)) return "review";
  if (a.permitMethod === "continuous" && !showProjectRules(input, a)) return "continuousPermit";
  if (a.permit === "integrated" || a.permit === "specific") return "permit";
  if (input.aggregate) return "review";
  if (statutory.status === "review") return "review";
  if (input.operation2027 && code === "10.1" && a.regime27 === "0") return "annual";
  if (input.operation2027 && amount && code.startsWith("9.")) {
    const regime = coatingRule(code,a,amount/1e6);
    if (regime) return regime.period ?? "permit";
  }
  const annexPeriod = annex8Period(input, a);
  if (annexPeriod) return annexPeriod.kind;
  if (Object.hasOwn(electricMinima, code) && (amount === undefined || amount < electricMinima[code])) return "review";
  if (combustionCodes.has(code) || input.operation2027 && code === "1.4" && a.band27 === "0") {
    const solid = input.operation2027 && fuel === "solid" && ["1.1","1.4"].includes(code);
    if (amount === undefined || amount <= WATT_300KW || amount >= WATT_50MW || !solid && !["gas", "diesel", "fluid"].includes(fuel ?? "") ||
      !["ordinary", "reserve"].includes(a.use ?? "")) return "review";
    if (a.use === "reserve") {
      if (a.permit !== "standard" || !["within", "over"].includes(a.hours500 ?? "")) return "review";
      if (a.hours500 === "within") return "reserveCalculation";
    }
    if (solid) return amount < WATT_1MW ? "threeYears" : amount === WATT_1MW ? "review" : "annual";
    if (amount < WATT_1MW) return "calculate";
    // § 3 odst. 3 písm. b) bod 1 starts at 1 MW; do not silently resolve the boundary
    // against § 3 odst. 6 písm. a) for a real permit.
    if (amount === WATT_1MW) return "review";
    return amount <= WATT_5MW ? "threeYears" : "annual";
  }
  if (verifiedSolventCodes.has(code)) {
    if (amount === undefined || amount < GRAMS_600KG || a.outlet !== "yes" || a.solvents !== "ordinary") return "review";
    if (measurementChoice(a) === "calc") return a.permit === "standard" ? "permit" : "review";
    if (measurementChoice(a) !== "default") return "review";
    if (code === "9.6") return amount > GRAMS_2T && a.cleaningMix === "over30" ? "annual" : "review";
    if (code === "9.19") return compositeDefaultSpot(numericAnswer(a.compositeSolventAmount)) ?? "review";
    return amount <= GRAMS_5T ? "threeYears" : "annual";
  }
  if (isSupplementarySolvent(code)) {
    const table = supplementSolventLimits(input, a, amount);
    if (table?.measuredDefault === "calculate") return "calculate";
    if (measurementChoice(a) === "calc" || measurementChoice(a) === "individual") return "permit";
    return measurementChoice(a) === "default" ? table?.measuredDefault ?? "review" : "review";
  }
  if (code === "9.11") {
    if (amount === undefined || amount < GRAMS_10T || a.heat !== "yes" || a.outlet !== "yes") return "review";
    return "threeYears";
  }
  if (code === "4.13" && a.metalProcess === "dry" && a.outlet === "yes" ||
      code === "4.14" && a.metalProcess === "non-resistance" && a.outlet === "yes") return "calculate";
  if (code === "7.7" && amount !== undefined && amount >= 150_000 && a.outlet === "yes" &&
    ["woodworking", "wood-sand", "wood-dry"].includes(a.metalProcess ?? ""))
    return "threeYears";
  if (code === "5.11" && (a.permit === "standard" || showProjectRules(input, a))) return "materialsCalculation";
  if (code === "5.14" && a.asphaltVariant === "plant" && a.outlet === "yes") return "annual";
  return "review";
}

function regularPeriod(input: AirCase, answers: DutyAnswers): Periodic {
  const base = baselinePeriod(input, answers);
  if (base !== "annual" || answers.stage === "new" && answers.permit === "missing") return base;
  if (answers.parameterInterval === "yes") return "threeParameter";
  if (answers.parameterInterval === "no") return base;
  return "review";
}

type MonitoringScope = "match" | "outside" | "needs";
function monitoringScope(input: AirCase, a: DutyAnswers): MonitoringScope {
  const code = input.code;
  const amount = code === "9.19" ? numericAnswer(a.compositeSolventAmount) : getAmount(input, a);
  if (code === "1.1" || code === "1.2") {
    if (a.use === "fire") return "outside";
    const period = baselinePeriod(input, a);
    if (period === "calculate" || period === "reserveCalculation") return "outside";
    return "match";
  }
  if (table19Solvents.has(code)) return amount === undefined ? "needs" : amount >= GRAMS_5T ? "match" : "outside";
  if (code === "7.7") return amount === undefined ? "needs" : amount >= LITRES_1500M3 ? "match" : "outside";
  if (table19Heating.has(code)) return a.heat === "yes" ? "match" : a.heat === "no" ? "outside" : "needs";
  return table19Other.has(code) ? "match" : "outside";
}

function isAnnex8Monitor(code: string) {
  return code === "7.7" || table19Other.has(code) || table19Heating.has(code);
}

function measuredAtDevice(source: AirCase, a: DutyAnswers, period: Periodic) {
  const item = a.abatement && abatementDetails[a.abatement as keyof typeof abatementDetails];
  if (!item || ["continuousPermit", "continuousLaw"].includes(period)) return false;
  if (source.operation2027) return a.monitorMeasured === "yes";
  const automatic = (["9.8", "9.19"].includes(source.code) && item.pollutant === "TOC/VOC") ||
    (source.code === "1.1" && item.pollutant === "NOₓ" && (source.gasBoiler || a.fuel === "gas")) ||
    (source.code === "7.7" && item.pollutant === "TZL" && ["woodworking", "wood-sand"].includes(a.metalProcess ?? ""));
  return a.monitorMeasured === "yes" || (period === "annual" || period === "threeYears" || period === "threeParameter") && automatic;
}

function fanText(a: DutyAnswers) {
  if (a.monitorFan === "no") return "Podle odpovědi nejde o nucený odtah; tento dodatečný záznam se neodvozuje.";
  if (a.monitorFan !== "yes") return "Ověřte, zda odvod zajišťuje ventilátor nebo obdobné zařízení.";
  if (a.fanFlow === "yes" || a.fanRecordedExemption === "yes")
    return "Podle zadaného nepřetržitého záznamu se uplatní výjimka z dodatečného sledování příkonu ventilátoru podle poznámky k bodu 5.";
  if (a.fanFlow === "no" && (!fanExceptions.has(a.abatement ?? "") || a.fanRecordedExemption === "no"))
    return "Nepřetržitě sledujte a zaznamenávejte také příkon ventilátoru nebo obdobného odtahového zařízení.";
  return "Ověřte nepřetržitý záznam průtoku nebo jiný důvod výjimky. Bez tohoto údaje nelze rozhodnout o záznamu příkonu ventilátoru.";
}

function monitoringQuestion(input: AirCase, a: DutyAnswers): DutyQuestion | undefined {
  const period = baselinePeriod(input, a);
  if (byCalculation.has(period) || period === "continuousPermit" || period === "continuousLaw") return;
  if (showProjectRules(input, a)) {
    if (monitoringScope(input, a) !== "match" || a.abatement) return;
    return ask("abatement", "Je v projektu zařízení ke snižování emisí?",
      "Použijte projekt technologie nebo technický list. Parametr a způsob záznamu se řeší při stanovení podmínek provozu.",
      [["none", "Ne, nyní jej neplánujeme"], ...abatementOptions(input, a)
        .map(([key, item]) => [key, item.label] as const), ["multiple", "Více zařízení nebo jiný typ"]]);
  }
  if (monitoringScope(input, a) !== "match") return;
  const annex8 = isAnnex8Monitor(input.code);
  if (annex8 && !a.sideOutlet) return ask("sideOutlet", "Jde o vedlejší výduch obslužné části technologie?",
    "Výjimka se týká pouze vedlejších výduchů odvádějících emise z dílčí obslužné části podle bodu 4 přílohy č. 19.",
    [["yes", "Ano"], ["no", "Ne"]]);
  if (annex8 && a.sideOutlet === "yes" && !a.sideEmission) return ask("sideEmission", "Je projektovaná emise z tohoto výduchu menší než 1 t za rok?",
    "Posuzujte jeden výduch, projektované parametry a koncentraci na úrovni specifického limitu. Přesně 1 t podmínku nesplňuje.",
    [["yes", "Ano, je nižší než 1 t/rok"], ["no", "Ne, dosahuje 1 t/rok nebo ji překračuje"]]);
  if (annex8 && a.sideOutlet === "yes" && a.sideEmission === "yes") return;
  if (input.operation2027 && !a.abatement) {
    const devices = abatementOptions(input,a);
    if (!a.deviceGroup) return ask("deviceGroup","Co zachycuje nebo omezuje Vaše zařízení?",
      "Posuzujte jeden výduch. Při více stupních čištění zvolte společnou možnost.",[
        ["none","Bez zařízení ke snižování emisí"],
        ["TZL","Prach"],
        ...(devices.some(([,v])=>v.pollutant==="TOC/VOC") ? [["TOC/VOC","Organické látky"] as const] : []),
        ...(!devices.some(([key])=>key==="scr") ? [] : [["other","Oxidy dusíku nebo řízení motoru"] as const]),
        ["multiple","Více zařízení nebo jiný typ"]]);
    if (["none","multiple","unknown"].includes(a.deviceGroup)) return;
    return ask("abatement","Jakou technologii používáte?","Vyberte zařízení podle technického listu.",
      devices.filter(([,v])=>a.deviceGroup==="other" ? v.pollutant.startsWith("NOₓ") : v.pollutant===a.deviceGroup)
        .map(([key,v])=>[key,v.label] as const));
  }
  if (!a.abatement) return ask("abatement", "Čím snižujete emise před výduchem?",
    "Vyberte zařízení z technické dokumentace. Pokud je za sebou více stupňů či výduchů, bude potřeba posoudit je jednotlivě.",
    [["none", "Bez zařízení ke snižování emisí"], ...abatementOptions(input, a).map(([key, item]) => [key, item.label] as const),
      ["multiple", "Více zařízení nebo jiný typ"]]);
  if (!Object.hasOwn(abatementDetails, a.abatement)) return;
  if (!a.monitorPermit && a.stage !== "new") return ask("monitorPermit", "Je sledování parametru popsáno v povolení?",
    "Hledejte název parametru, způsob záznamu a případnou náhradní technickou podmínku.",
    [["specified", "Ano, povolení určuje parametr"], ["alternative", "Povolení ukládá náhradní technickou podmínku"], ["not-stated", "V povolení parametr není uveden"]]);
  if (a.monitorPermit === "alternative") return;
  const measured = measuredAtDevice(input, a, period);
  if (!measured && !a.monitorMeasured) return ask("monitorMeasured", "Zjišťujete tuto látku povinným pravidelným jednorázovým měřením?",
    "Posuzujte látku, kvůli níž pracuje vybrané zařízení. Výpočet ani kontinuální měření emisí nejsou totéž.",
    [["yes", "Ano, povinnost pravidelného jednorázového měření máme ověřenou"], ["no", "Ne"],
      ...(input.operation2027 ? [["unknown","Nevím, potřebuji ověřit způsob měření"] as const] : [])]);
  if (!measured || annex8 && a.sideOutlet !== "no" && !(a.sideOutlet === "yes" && a.sideEmission === "no")) return;
  if (!a.monitorFan) return ask("monitorFan", "Zajišťuje odtah ventilátor nebo obdobné zařízení?",
    "Ptejte se na odtah této technologie do posuzovaného výduchu nebo komína.", [["yes", "Ano"], ["no", "Ne"]]);
  if (a.monitorFan === "yes" && !a.fanFlow) return ask("fanFlow", "Měříte a zaznamenáváte nepřetržitě průtok v měřicím profilu?",
    "Ověřte průtok odváděného plynu nebo vzdušiny. Samotné zapnutí ventilátoru záznam průtoku nenahrazuje.", [["yes", "Ano"], ["no", "Ne"]]);
  const exemption = fanExceptions.get(a.abatement);
  if (a.monitorFan === "yes" && a.fanFlow === "no" && exemption && !a.fanRecordedExemption) return ask("fanRecordedExemption",
    "Zaznamenáváte nepřetržitě " + exemption + "?", "Pro tuto výjimku musí jít o záznam odpovídající poznámce k bodu 5 přílohy č. 19.", [["yes", "Ano"], ["no", "Ne"]]);
}

function addCatalogueEvidence(input: AirCase, a: DutyAnswers, amount: number | undefined): AirCase {
  if (input.basis !== "candidate") return input;
  return { ...input, amount, aggregate: a.eligibilityScope === "verifiedTotal" };
}

function grindingTypeQuestion() {
  return ask("metalProcess", "Brousíte za sucha?", "Pro mokré broušení neplatí stejný výchozí limit podle bodu 3.8.3.",
    [["dry", "Ano, brousíme za sucha"], ["wet", "Ne, používáme mokré broušení"]]);
}

function concentratedOutletQuestion() {
  return ask("outlet", "Je odsávaný vzduch odváděn určeným výduchem?",
    "Ověřte skutečné uspořádání odvodu. Při recirkulaci, více výduších nebo bez výduchu si nechte podmínky posoudit.",
    [["yes", "Ano, posuzujeme jeden určený výduch do ovzduší"], ["no", "Ne, jde o jiné uspořádání"]]);
}

function compositeScopeQuestion(a: DutyAnswers, project: boolean) {
  if (!a.compositeSolventAmount) return {
    field: "compositeSolventAmount",
    title: "Kolik organických rozpouštědel máte projektováno za rok?",
    help: "Tento údaj určuje výchozí interval a je důležitý pro provozní parametr. Nepřebírejte automaticky celkovou spotřebu VOC včetně styrenu.",
    units: [{ label: "t/rok", decimals: 6 }, { label: "kg/rok", decimals: 3 }],
    helpSource: "decreePeriods"
  } satisfies DutyQuestion;
  if (a.compositeFinish === "yes" && !a.compositeDustOutlet) return ask("compositeDustOutlet",
    "Kudy se odvádí prach z broušení a řezání?",
    "Touto otázkou posuzujeme prach (TZL), nikoli výduch organických emisí. Více různých výduchů je potřeba prověřit jednotlivě.",
    [["separate", "Samostatným výduchem broušení nebo řezání"], ["same", "Stejným výduchem jako organické emise"],
      ["other", "Jiným způsobem, bez výduchu nebo více výduchy"]]);
  if (!project && a.permit === "standard" && compositeDustHasOutlet(a) && !a.compositeDustMethod) return ask("compositeDustMethod",
    "Jak se pro tento výduch zjišťuje prach (TZL)?",
    "Pro režim z bodu 11 závisí plnění limitu TZL na řízení výroby nebo na čištění a povolení ukládá nepřetržité měření i záznam příslušného parametru.",
    [["default", "Jednorázovým měřením bez zvláštního intervalu a bez režimu podle bodu 11"],
      ["parameter", "Jednorázovým měřením a pro tento výduch platí obě podmínky bodu 11"],
      ["continuous", "Kontinuálním měřením podle povolení"], ["individual", "Jiným potvrzeným postupem nebo v individuálním intervalu"]]);
}

function canShowDatedGrinding(source: AirCase, a: DutyAnswers) {
  const date = normalizeAirDate(a.targetDate);
  return !!date && date > airRegulationVersion.reviewThrough && source.code === "4.13" && !source.aggregate &&
    (a.permit === "standard" || isProjectCase(source, a));
}

function partialDateQuestion(source: AirCase, a: DutyAnswers) {
  if (!canShowDatedGrinding(source, a)) return;
  const amount = getAmount(source, a);
  if (amount === undefined && !a.amount) return amountQuestion("4.13", isProjectCase(source, a));
  if (amount === undefined || amount < electricMinima["4.13"]) return;
  if (!a.metalProcess) return grindingTypeQuestion();
  if (a.metalProcess === "dry" && !a.outlet) return concentratedOutletQuestion();
}

export function nextDutyQuestion(source: AirCase, answers: DutyAnswers): DutyQuestion | undefined {
  const a = { ...answers, permit: resolvedPermitStatus(answers) };
  if (source.operation2027) {
    if (!a.operatingScope) return ask("operatingScope", "Co přesně posuzujete?",
      "Použijte kód z platného povolení. U samostatného zařízení musí být jasné, že se jeho parametry nesčítají s jinými zdroji. U spalování ověřte také působnost § 13 vyhlášky.",
      [["single", "Jeden provozovaný zdroj beze změny, znám výduch a látku"],
        ["multiple", "Více zařízení, společný výduch nebo sčítání"],
        ["change", "První spuštění nebo změna zařízení"],
        ["missing", "Nemám platné povolení"],
        ["uncertain", "Nejsem si jistý rozsahem nebo kódem"]]);
    if (a.operatingScope !== "single" || a.stage !== "running" || source.basis !== "permit") return;
    if (a.permit && a.permit !== "standard") return;
  }
  const entry = eligibilityQuestion(source, a);
  if (entry) return entry;
  const eligibility = evaluateEligibility(source, a);
  if (eligibility && eligibility.status !== "confirmed") return;
  const input = addCatalogueEvidence(source, a, eligibility?.amount);
  const code = input.code;
  if (!a.stage) return ask("stage", "V jaké fázi je zdroj?", "Novou samostatnou technologii posuďte jako nový zdroj i ve stávajícím areálu.",
    [["new", "Zdroj teprve připravujeme"], ["running", "Zdroj provozujeme"], ["change", "Měníme stávající zdroj"]]);
  if (!a.permit && !a.permitPresence) return ask("permitPresence", "Máte pro tento zdroj platné povolení provozu?",
    "Počítá se i platné integrované povolení, pokud se vztahuje na tento zdroj. Podaná žádost není povolení.",
    [["yes", "Ano, povolení máme"], ["no", "Ne, povolení nemáme"], ["unknown", "Nevím, zda povolení máme"]]);
  if (!a.permit) return ask("permit", "Co o povolení víte?",
    "Pro rozhodování jsou důležité vlastní limity, četnost měření a případné výjimky." +
      (input.basis === "permit" ? " Zkontrolujte také, zda je zdroj uvedený pod zadaným kódem. Nejasný kód prověřte podle činnosti." : ""),
    [["standard", "Máme povolení a ověřili jsme, že nemění výchozí režim"],
      ["specific", "Povolení má vlastní limit, postup či výjimku"], ["integrated", "Máme integrované povolení (IPPC)"],
      ["unknown", "Podmínky povolení zatím neznám"]]);
  const permit = permitContext(a);
  if (needsAirTargetDate(input, a)) {
    if (!a.targetDate) return {
      field: "targetDate",
      title: a.stage === "new" ? "Kdy plánujete zahájit provoz?" : "Ke kterému dni posuzujete změnu?",
      help: a.stage === "new" ? "Vyplňte plánované datum zahájení. Předpis se může do spuštění změnit, i když už je povolení vydané." :
        "Uveďte den, kdy se změna projeví v provozu nebo kdy nastala. Podle data vybíráme znění předpisů.",
      date: true, helpSource: "decreeLatest"
    };
    if (!airTargetInReview(a)) return partialDateQuestion(input, a);
  }
  const project = showProjectRules(input, a);
  if (!canUseSourceScope(input, a) || permit === "unconfirmed" || permit === "absent" && !project) return;
  if (a.stage === "unknown") return;
  if (a.stage === "change" && permit === "reviewed" && !a.changeEffect) return ask("changeEffect", "Co se u povoleného zdroje změní?",
    "Vycházejte z projektovaného výkonu, kapacity a emisí. Od odpovědi se odvíjejí podklady k povolení.",
    [["increase", "Zvýší se výkon, kapacita nebo emise"], ["unchanged", "Nic z toho se nezvýší"],
      ["condition", "Nic se nezvýší, řešíme ale technickou podmínku místo emisního limitu"]]);
  // A missing or unfamiliar permit must not stand in for a confirmed standard regime.
  // Statutory continuous measurement is independent of that answer.
  if (permit === "unread") {
    const power = getAmount(input, a);
    if ((combustionCodes.has(code) || code === "1.4") && power === undefined && !a.amount) return amountQuestion(code);
    return continuousQuestion(input, a, power);
  }
  const variants = input.annexRow === undefined && !thermalCodes.has(code) && !a.annexVariant ? annexRowsFor(code) : [];
  if (variants.length > 1) return ask("annexVariant", "Která varianta tohoto kódu odpovídá Vašemu zdroji?",
    "Pod jedním kódem je více položek s různým rozsahem. Pokud odpovídá více popisů nebo si nejste jistí hraniční hodnotou, zvolte Nevím.",
    [...variants.map((row, index) => [String(index), row[1]] as const), ["unknown", "Nevím, která varianta odpovídá"]]);
  if (a.annexVariant === "unknown" && annexRowsFor(code).length > 1) return continuousQuestion(input, a, getAmount(input, a));
  if (code === "5.14" && !a.asphaltVariant && !input.aggregate) return ask("asphaltVariant", "Jakou činnost se živicemi provozujete?",
    "Limity pro obalovnu jsou odlišné od podmínek pro ostatní provozy pod stejným kódem.",
    [["plant", "Obalovna živičných směsí"], ["mixer", "Mísírna živic"], ["other", "Recyklace asfaltových povrchů nebo jiná činnost"]]);
  const siting = input.operation2027 ? undefined : distanceQuestion(input, a);
  if (siting) return siting;
  if (["specific", "integrated"].includes(a.permit) && !a.permitMethod)
    return ask("permitMethod", "Jaký postup zjišťování emisí uvádí povolení?",
      "Zvolte postup ze závazných podmínek pro posuzovaný zdroj. U více látek s různými režimy vyberte poslední možnost.",
      [["continuous", "Kontinuální měření emisí"], ["spot", "Jednorázová měření podle individuálního intervalu"],
        ["calculation", "Výpočet nebo zvláštní režim"], ["mixed", "Více různých postupů"]]);
  if (input.aggregate) {
    const combinedPower = getAmount(input, a);
    if (thermalCodes.has(code) && combinedPower !== undefined && combinedPower >= WATT_50MW) return continuousQuestion(input, a, combinedPower);
    return;
  }
  if ((needsAmount(code) || input.operation2027 && ["9.12","9.13"].includes(code)) && input.amount === undefined && !a.amount) return amountQuestion(code, project);
  const amount = getAmount(input, a);
  if (input.operation2027 && a.permit === "standard") {
    if (code.startsWith("9.") && amount) {
      const question = coatingQuestion(code,a,amount/1e6);
      if (question) return question;
      if (code === "9.10" && a.regime27 === "0") return;
    }
    const extra = extraQuestion(code, a);
    if (extra || extraReport(code, a, amount)) return extra;
    if (code === "4.5" && !amount) return;
    if (code === "10.1" && a.controlProcess === "yes") a.continuousPollutant = "toc";
  }
  if ((!input.operation2027 && code === "1.4" || code === "3.1" || combustionCodes.has(code) && amount === WATT_300KW) &&
      amount !== undefined && amount >= WATT_300KW && amount <= WATT_5MW && !a.fuel && !input.gasBoiler)
    return ask("fuel", "Spalujete výlučně zemní plyn?", "Tento údaj je důležitý pro podklady k povolení.",
      [["gas", "Ano, používáme jen zemní plyn"], ["other", "Ne, používáme jiné nebo více paliv"]]);
  if (input.operation2027 && code === "5.3") {
    if (!a.annex8GlassCapacity) return { field: "annex8GlassCapacity", title: "Jaká je celková projektovaná kapacita tavení?",
      help: "Vyhledejte roční kapacitu v projektu, nikoli skutečný objem výroby.", units: [{ label: "t/rok", decimals: 6 }, { label: "kg/rok", decimals: 3 }] };
    if (!operationTable(code, a)) return;
  }
  const table = input.operation2027 && operationTable(code, a);
  if (table && a.permit === "standard") {
    if (!table.rows.length) return;
    if (!a.operationRow) return operationQuestion(table);
    const row = table.rows.find(([id]) => id === a.operationRow);
    if (!row) return;
    if (a.controlProcess === "yes" || a.cementProcess === "yes") a.continuousPollutant = row[2];
    if (!a.annex8Basis) return annex8PeriodQuestion(input, a);
    if (a.annex8Basis !== "decree") return;
  }
  if (input.operation2027 && code === "2.2" && a.permit === "standard") return;
  const continuous = continuousQuestion(input, a, amount);
  if (continuous) return continuous;
  if (input.operation2027 && /^1\.[1-4]$/.test(code) && amount && amount >= WATT_50MW) {
    const large = largeQuestion(a);
    if (large) return large;
  }
  if (a.permitMethod === "continuous" && !project) return;
  if ((statutoryContinuous(input, a, amount).status === "clear" || code === "5.6") && ["standard", "missing"].includes(a.permit)) {
    const annex8 = annex8PeriodQuestion(input, a);
    if (annex8) return annex8;
  }
  const activeCombustionBand = (combustionCodes.has(code) || input.operation2027 && code === "1.4") && amount !== undefined && amount > WATT_300KW && amount < WATT_50MW;
  if (activeCombustionBand) {
    if (input.operation2027) {
      const heat = heatQuestion(code,a,amount);
      if (heat || code === "1.4" && (a.band27 !== "0" || a.airHeating === "unknown")) return heat;
      if (!a.fuel) return ask("fuel","Které jediné palivo spalujete?","U směsí nebo střídání paliv zvolte poslední možnost. Ověřte též výjimky v § 13.",
        [["gas","Zemní plyn"],["diesel","Plynový olej"],["fluid","Jiné plynné nebo kapalné palivo"],
          ...(["1.1","1.4"].includes(code) ? [["solid","Pevné palivo včetně biomasy"] as const] : [])]);
    }
    if (!a.fuel && !input.gasBoiler) return ask("fuel", "Jaké palivo používáte?", project ? "Použijte palivo z projektu. Směsi posuďte samostatně." : "Použijte palivo z dokumentace nebo povolení. Směsi posuďte samostatně.",
      [["gas", "Výhradně zemní plyn"], ["diesel", "Výhradně naftu doloženou jako plynový olej"], ["fluid", "Jiné plynné či kapalné palivo"], ["other", "Pevné palivo nebo jinou kombinaci"]]);
    if (!a.use) return project ? ask("use", "K jakému provozu je zařízení určené?",
      "Vycházejte z projektu. Zvláštní režim zálohy podle § 6 odst. 8 musí být uveden v budoucím povolení.",
      [["ordinary", "Běžný provoz"], ["backupUnknown", "Plánovaný záložní zdroj energie"], ["fire", "Výhradně pohon požárního čerpadla"]]) :
      ask("use", "K čemu zařízení používáte?", "U zálohy rozhoduje skutečné využití i údaj v povolení. Samotné označení agregátu nestačí.",
      [["ordinary", "Běžný provoz"], ["reserve", "Záložní zdroj energie výslovně uvedený v povolení"], ["backupUnknown", "Záloha, ale režim v povolení nemám potvrzený"], ["fire", "Výhradně pohon požárního čerpadla"]]);
    if (code !== "1.1" && ["reserve", "fire"].includes(a.use) && !a.hours300)
      return ask("hours300", project ? "Kolik hodin provozu za rok návrh předpokládá?" : "Kolik hodin běžel zdroj v posuzovaném roce?",
        project ? "Pro předběžnou orientaci použijte projektovaný rozsah. Výjimku nelze potvrdit z odhadu skutečných hodin." :
          "Tato otázka řeší počet hodin v jednom roce. Průměr za tři roky se posuzuje zvlášť.",
        [["under", "Méně než 300 hodin"], ["exact", "Přesně 300 hodin"], ["over", "Více než 300 hodin"]]);
    if (["ordinary", "reserve"].includes(a.use) && !a.hours500) return ask("hours500", project ? "Jak dlouhý provoz projekt předpokládá?" : "Jaký je průměr provozních hodin?",
      project ? "Zadejte předpokládaný režim pro orientaci v tabulkách. Skutečný klouzavý průměr se hodnotí podle evidence provozu." : "Použijte klouzavý průměr za tři kalendářní roky podle provozní evidence.",
      [["within", "Nejvýše 500 hodin ročně v průměru"], ["over", "Více než 500 hodin ročně v průměru"]]);
    if ((a.hours500 === "over" || (input.operation2027 && amount > WATT_5MW && a.hours500 === "within")) && !a.age && a.stage !== "new" && (input.operation2027 || input.gasBoiler || a.fuel === "gas" || a.fuel === "diesel"))
      return ask("age", "Kdy byl zdroj uveden do provozu?", "Podle tohoto data se vybírá tabulka emisních limitů.",
        [["newer", "20. prosince 2018 nebo později"], ["older", "Před 20. prosincem 2018"]]);
  }
  if (solventQuestionsFor(code) || code === "9.11") {
    if (!a.outlet && !solventMassOnly.has(code)) return ask("outlet", code === "9.19" ? "Odvádíte organické emise z výroby jedním posuzovaným výduchem?" : "Jsou emise odváděny výduchem?",
      "Rozlišujte řízený odvod plynu z technologie a úniky mimo výduch.",
      [["yes", "Ano, technologie má určený výduch"], ["no", "Ne, emise nejsou soustředěné do výduchu"]]);
    if (code === "9.11" && !a.heat) return ask("heat", "Vypalují se a chladí výrobky v této technologii?",
      "Limit TOC v této položce se vztahuje na vypalování a chlazení.",
      [["yes", "Ano"], ["no", "Ne"]]);
    if (solventQuestionsFor(code) && !a.solvents) return ask("solvents", "Máte ověřený režim používaných rozpouštědel?",
      project ? "Zkontrolujte bezpečnostní listy prostředků, se kterými projekt počítá. Některé látky podléhají zvláštním požadavkům." :
        "Zkontrolujte bezpečnostní listy a podmínky povolení. Některé látky podléhají zvláštním požadavkům.",
      [["ordinary", "Ano, posuzuji běžnou aplikaci bez dodatečného režimu látek"], ["specific", "Používáme látky se zvláštními podmínkami"]]);
    if (code === "9.6" && amount !== undefined && amount > GRAMS_2T && !a.cleaningMix)
      return ask("cleaningMix", "Používáte pouze prostředky s průměrným obsahem rozpouštědel do 30 % hmotnosti?",
        "Ověřte složení čisticích prostředků v podkladech výrobce. Hranice 30 % se týká obsahu rozpouštědel, ne jejich roční spotřeby.",
        [["within30", "Ano, používáme výhradně takové prostředky"], ["over30", "Ne, tato výjimka se na naše prostředky nevztahuje"]]);
    if (code === "9.19" && amount !== undefined && amount >= GRAMS_600KG && !a.compositeFinish)
      return ask("compositeFinish", "Brousíte nebo řežete kompozitové výrobky ve stejném zdroji?",
        "Pro broušení a řezání v rámci výroby kompozitů uvádí vyhláška také limit prachu.", [["yes", "Ano"], ["no", "Ne"]]);
    const variant = solventVariantQuestion(code, a, amount);
    if (variant) return variant;
    if (!project && solventQuestionsFor(code) && !a.periodicMethod && a.outlet === "yes" && a.solvents === "ordinary" &&
        statutoryContinuous(input, a, amount).status !== "required" &&
        (code !== "9.6" || a.cleaningMix === "over30")) return ask("periodicMethod", "Jak zjišťujete emise těkavých organických látek?",
      "Výpočet namísto pravidelného měření TOC/VOC vyžaduje splnění podmínek a příslušné rozhodnutí úřadu.",
      [["default", "Pravidelným jednorázovým měřením / posuzuji výchozí pravidlo"], ["calc", "Výpočtem podle rozhodnutí úřadu"], ["individual", "Povolení stanoví jiný postup"]]);
  }
  if (code === "9.19" && amount !== undefined && amount >= GRAMS_600KG) {
    const question = compositeScopeQuestion(a, project);
    if (question) return question;
  }
  if (code === "5.14" && a.asphaltVariant === "plant" && !a.outlet)
    return ask("outlet", "Má posuzovaná technologie určený výduch?",
      project ? "Projděte v projektu obalovny způsob odvodu odpadních plynů." : "Hledejte konkrétní odvod emisí v dokumentaci obalovny a v povolení.", [["yes", "Ano"], ["no", "Ne, jde o jiné uspořádání"]]);
  if (table19Heating.has(code) && !a.heat) return ask("heat", "Zahrnuje proces přímý nebo nepřímý ohřev?",
    "Počítá se záměrně dodaná energie nebo teplo z chemické reakce jako součást procesu.",
    [["yes", "Ano, součástí technologie je procesní ohřev"], ["no", "Ne"]]);
  if (code === "4.13" || code === "4.14" || code === "7.7") {
    if (!a.metalProcess) {
      if (code === "4.13") return grindingTypeQuestion();
      if (code === "4.14") return ask("metalProcess", "Jak svařujete?", "Výchozí tabulkový limit má výjimku pro odporové svařování.", [["non-resistance", "Jiným způsobem než odporovým svařováním"], ["resistance", "Pouze odporovým svařováním"]]);
      return ask("metalProcess", "Jakou činnost se dřevem posuzujete?",
        "Krácení kmenů v manipulačním či expedičním skladu má odlišný režim. Sušení a další navazující technologie mohou mít vlastní podmínky.",
        [["woodworking", "Řezání či obrábění bez broušení a sušení na pevné lince"],
          ["wood-sand", "Broušení dřeva na pevné lince"], ["wood-dry", "Sušení třísek nebo dřevních vláken"],
          ["log-yard", "Krácení kmenů v manipulačním nebo expedičním skladu"], ["other", "Mobilní linka nebo jiný či kombinovaný provoz"]]);
    }
    if (!a.outlet && ["dry", "non-resistance", "woodworking", "wood-sand", "wood-dry"].includes(a.metalProcess))
      return concentratedOutletQuestion();
  }
  const monitor = monitoringQuestion(input, a);
  if (monitor) return monitor;
  if (input.operation2027 && a.controlProcess === "no") return;
  if (baselinePeriod(input, a) === "annual" && !a.parameterInterval && !(a.stage === "new" && a.permit === "missing"))
    return { ...ask("parameterInterval", "Vyžaduje povolení nepřetržitý záznam parametru?",
      "Odpovězte Ano, pokud na řízení procesu nebo čisticím zařízení závisí dodržení úrovně znečišťování a povolení ukládá nepřetržité měření i záznam parametru pro tuto látku.",
      [["yes", "Ano, obě podmínky jsou splněné"], ["no", "Ne, tento režim se neuplatní"], ["unknown", "Nevím, ověřím v povolení"]]), helpSource: "decreePeriods" };
}

function card(id: string, label: string, state: DutyCard["state"], headline: string, text: string, ...sources: AirSourceRef[]): DutyCard {
  return { id, label, state, headline, text, sources };
}

function dateRestrictedCards(source: AirCase, a: DutyAnswers, nextAction?: DutyCard): DutyCard[] {
  const date = normalizeAirDate(a.targetDate);
  const label = date ? "Pravidla k datu " + formatAirDate(date) : "Rozhodné datum";
  const scoped = date && canShowDatedGrinding(source, a) && (getAmount(source, a) ?? 0) >= electricMinima["4.13"] &&
    a.metalProcess === "dry" && a.outlet === "yes";
  const version = card("version", label, "review",
    date ? "Pro zadané datum není úplný přehled ověřený" : "Doplňte datum zahájení nebo změny",
    date ? (scoped ? "Níže uvádíme pouze ověřenou tabulkovou hodnotu pro zadanou technologii. " : "") +
      "Četnost měření, provozní parametry a další povinnosti je třeba posoudit podle předpisů účinných k tomuto dni." :
      "Bez data nelze spolehlivě vybrat časové znění předpisů. Limity ani intervaly zde neurčujeme.",
    "decreeLatest", "lawLatest");
  const table = scoped ? card("limits", "Tabulková hodnota · TZL", "rule",
    "TZL " + dryGrindingDustLimit(date) + " mg/m³ pro suché broušení",
    "Podle vyhlášeného znění je do 31. 12. 2027 hodnota 50 mg/m³, od " + formatAirDate(dryGrindingLimitChange) +
      " 20 mg/m³. Jde o suché broušení kovů nebo plastů v rozsahu kódu 4.13, vztažné podmínky C. " +
      (isProjectCase(source, a) ? "Použijte jako podklad k ověření požadavků pro řízení." :
        "K datu změny nebo zahájení ověřte účinné předpisy a použitelné podmínky zdroje."),
    "decreeDryGrinding", "lawLimits") : undefined;
  return [...(nextAction ? [nextAction] : []), version, ...(table ? [table] : [])];
}

function getLimitCard(source: AirCase, a: DutyAnswers, effectiveDate: string): DutyCard {
  const { code } = source;
  const amount = getAmount(source, a);
  const permit = permitContext(a);
  const project = showProjectRules(source, a);
  const paragraph = (existing: string, planned: string) => project ? planned : existing;
  const confirmLimit = paragraph(" Hodnotu porovnáme s povolením pro danou látku a výduch.",
    " Pro návrh doložte látku, výduch a vztažné podmínky v podkladech k žádosti.");
  function limit(state: DutyCard["state"], headline: string, text: string, ...refs: AirSourceRef[]) {
    return card("limits", "Emisní limity", project && state === "permit" ? "review" : state, headline, text, ...refs);
  }
  if (permitNotVerified(source, a)) return permit === "unread" ?
    limit("review", "Ověřte hodnoty pro látku a výduch",
      "Ve výroku vydaného rozhodnutí zjistěte látku, výduch, limit a vztažné podmínky. Bez potvrzení rozsahu zde limit pro provoz neurčujeme.", "lawLimits", "lawPermitContent") :
    limit("review", "Konkrétní limit pro tento zdroj zatím neurčujeme",
      "Nejprve potvrďte zařazení a stav povolovacího řízení. Pro posouzení výchozích hodnot z vyhlášky připravte typ technologie, projektované parametry a popis výduchů.", "lawLimits", "lawPermitContent");
  if (a.annexVariant === "unknown" && annexRowsFor(code).length > 1)
    return limit("review", "Upřesněte variantu kódu", paragraph("Porovnejte popis v povolení a projektované parametry s přílohou č. 2.",
      "Porovnejte popis technologie a projektované parametry s přílohou č. 2.") + " Varianty mohou mít různé podmínky.", "annex2", "decreeOtherLimits");
  if (["integrated", "specific"].includes(a.permit ?? "")) return limit("permit", "Nejdřív podmínky Vašeho rozhodnutí",
    "Ověřte látky, hodnoty, jednotky, vztažné podmínky a případný emisní strop v platném povolení a v použitelném předpisu. Průvodce Vaše rozhodnutí nevykládá.", "lawLimits", "lawPermitContent");
  if (source.aggregate) return limit("review", "Limity ověřte pro konkrétní zařízení a výduchy",
    "Součet pro předběžné zařazení sám neurčuje limity pro každé zařízení. Prověřte druh technologií, rozhodná data a odvod emisí." + confirmLimit, "lawLimits", "lawPermitContent");
  const annex8 = annex8Limit(source, a);
  if (annex8) return limit("rule", annex8.headline, annex8.text, "decreeOtherLimits", "lawLimits");
  if (Object.hasOwn(electricMinima, code) && (amount === undefined || amount < electricMinima[code]))
    return limit("review", "Nejdřív ověřte elektrický příkon", "Pro zvolenou položku je hranice " + electricMinima[code] / 1000 +
      " kW. Bez jejího potvrzení nepřiřazujeme tabulkové hodnoty. Ověřte i společné posouzení zařízení.", "annex2", "decreeOtherLimits");
  if (code === "1.4") return limit("review", "Režim spalování závisí na technologii",
    "U této položky prověříme druh technologie, palivo a použitelnost části třetí vyhlášky. Samotný kód nepřiřazuje tabulku ani číselný limit.", "decreeCombustion", "lawPermitContent");
  if (code === "2.1" || code === "2.10") return limit("review", "Podmínky tepelného zpracování odpadu",
    "Rozsah závisí na zařízení, odpadu a provozní fázi. Prověříme přílohu č. 4 vyhlášky a výčet pro kontinuální měření v příloze č. 4 zákona." + confirmLimit, "decreeWasteCombustion", "lawMeasureContinuous", "lawPermitContent");
  if (code === "10.1" || code === "10.2") return limit("permit", "Podmínky nakládání s benzinem",
    "Dohledáme příslušný bod přílohy č. 6 podle zařízení a způsobu skladování nebo výdeje. Podmínky se neurčují obecnou tabulkou pro jiné stacionární zdroje.", "decreePetrol", "lawPermitContent");
  if (code.startsWith("11.")) return limit("review", "Roční práh pro zařazení není emisní limit",
    "Zařazení u této skupiny vychází z projektované roční emise podle § 4a odst. 3. Výpočet prověříme." +
      paragraph(" Prověříme také případný limit nebo podmínku zjišťování z rozhodnutí.", " Závazný limit nebo podmínku zjišťování může stanovit krajský úřad."), "classification", "decreeGeneralLimits", "lawPermitContent");
  if (combustionCodes.has(code)) {
    if (amount === WATT_300KW) return limit("review", "Přesná hranice 300 kW",
      "Položka zákona zařazuje tento příkon, ale část třetí vyhlášky se podle § 13 písm. k) na zdroje do 300 kW včetně nevztahuje." +
        paragraph(" Individuální podmínky ověřte v povolení.", " Pro řízení si nechte posoudit použitelné podmínky."), "annex2", "decreeCombustion");
    if (amount === undefined || amount < WATT_300KW || amount >= WATT_50MW) return limit("review", "Potřebujeme ověřit příkon a režim",
      "Povolení, sčítání příkonů a režim větších spalovacích zdrojů posuďte individuálně.", "classification", "decreeCombustion");
    if ((code === "1.2" || code === "1.3" && a.use !== "fire") && ["reserve", "fire"].includes(a.use ?? "")) {
      if (a.hours300 === "under") return limit("permit", project ? "Prověřte podmínky výjimky z tabulky" : "Výjimka z příslušné tabulky",
        "Část II přílohy č. 2 v uvedeném režimu a při méně než 300 hodinách ročně tabulkové hodnoty nestanoví. Ověřte druh zdroje, jeho využití a provozní hodiny." +
        paragraph(" Ověřte i případné vlastní limity v povolení.", " U plánovaného zdroje jde o podklad k posouzení v řízení."), "decreeCombustion", "reserveGuidance");
      if (a.hours300 !== "over") return limit("review", "Provozní hodiny vyžadují ověření",
        "Rozlište podmínku méně než 300 hodin v příloze č. 2 a pravidlo výpočtu podle tříletého průměru. Přesnou hranici posuďte podle účelu a skutečných hodin.", "decreeCombustion", "lawMeasure");
    }
    if (code === "1.1" && (source.gasBoiler || a.fuel === "gas") && a.hours500 === "within" &&
        ["ordinary", "reserve"].includes(a.use ?? "")) return limit("rule", "NOₓ 100 mg/m³ · CO 50 mg/m³",
      "Výchozí hodnoty z tabulky 2.1.2 pro zadaný omezený provoz. Normální stavové podmínky, suchý plyn, 3 % O₂. Zvláštní hodnotu NOₓ lze posoudit pouze při doložení podmínek v poznámce k tabulce." + confirmLimit, "decreeCombustion", "lawLimits", "noxGuidance");
    if (a.hours500 !== "over" || ["unknown", "backupUnknown", "fire"].includes(a.use ?? "")) return limit("review", "Prověřte tabulku pro skutečný režim",
      "Pro omezený provoz uvádí vyhláška další tabulky. Nejdříve upřesněte palivo, účel a dobu provozu.", "decreeCombustion");
    const newer = a.age === "newer" || a.stage === "new";
    if (code === "1.1" && (source.gasBoiler || a.fuel === "gas") && (newer || a.age === "older")) {
      const conditional = !newer || amount < WATT_1MW;
      return limit("rule", "NOₓ 100 mg/m³ · CO 50 mg/m³",
        "Výchozí řádek tabulky " + (newer ? "3.1.1" : "3.1.2") + " pro zemní plyn. Normální stavové podmínky, suchý plyn, 3 % O₂." +
        (conditional ? " Poznámka k tabulce připouští pro NOₓ 200 mg/m³ pouze při doložení technické nedosažitelnosti nižšího limitu s nízkoemisním hořákem. Ověřte ji s úřadem." : "") +
        confirmLimit, "decreeCombustion", "lawLimits", ...(conditional ? ["noxGuidance" as const] : []));
    }
    if (code === "1.2" && a.fuel === "diesel" && (newer || a.age === "older"))
      return limit("rule", "NOₓ 400 mg/m³ · CO 450 mg/m³",
        "Výchozí řádek pro plynový olej podle tabulky " + (newer ? "3.2.1" : "3.2.2") + ". Normální stavové podmínky, suchý plyn, 5 % O₂." + confirmLimit, "decreeCombustion", "lawLimits");
    return limit("review", "Rozhoduje palivo a datum uvedení do provozu",
      "Průvodce u této kombinace neuvede čísla. Zejména u turbín a plynových motorů mohou být rozhodné další podmínky.", "decreeCombustion");
  }
  if (volatileCoatingCodes.has(code)) {
    if (amount === undefined || amount < GRAMS_600KG || a.outlet !== "yes" || a.solvents !== "ordinary")
      return limit("review", "Nelze vybrat spolehlivý limit nátěrové linky",
        "Prověříme projektovanou spotřebu, použité látky a odvod emisí výduchy." +
          paragraph(" Prověříme také případný emisní strop v rozhodnutí.", " Z podkladů má být zřejmé, kterých výduchů se jednotlivé hodnoty týkají."), "decreeSolvents", "lawPermitContent");
    if (amount <= GRAMS_5T) return limit("rule", "TOC 100 mg/m³",
      "Výchozí tabulková koncentrace ve vlhkém plynu za normálních stavových podmínek. Pro toto pásmo tabulka neuvádí samostatný limit VOCF." + confirmLimit, "decreeSolvents", "lawLimits");
    if (code === "9.8") return limit("rule", "TOC 50 mg/m³ · VOCF 20 %",
      "Výchozí hodnoty pro spotřebu nad 5 t/rok podle části II bodu 4.1. TOC platí ve vlhkém plynu za normálních stavových podmínek. VOCF označuje fugitivní emise, které neodcházejí výduchem; posuzují se podle přílohy č. 5, nikoli jako koncentrace ve výduchu.", "decreeSolvents", "lawLimits");
    return limit("rule", "TOC 50 / 75 mg/m³ · VOCF " + (amount <= GRAMS_200T ? "20 %" : "15 %"),
      "U dřevěných povrchů platí výchozích 50 mg/m³ pro sušení a 75 mg/m³ pro nanášení. TOC je ve vlhkém plynu za normálních stavových podmínek. Pro společný výduch ověřte použitelné podmínky.", "decreeSolvents", "lawLimits");
  }
  if (code === "9.6") {
    if (amount !== undefined && amount > GRAMS_2T && a.cleaningMix === "over30" && a.outlet === "yes" && a.solvents === "ordinary")
      return limit("rule", amount <= GRAMS_10T ? "TOC 75 mg/m³ · VOCF 20 %" : "TOC 50 mg/m³ · VOCF 15 %",
        "Výchozí hodnoty části II bodu 2.2 přílohy č. 5 pro potvrzenou spotřebu a složení. TOC je koncentrace ve výduchu, VOCF se posuzují samostatně." + confirmLimit, "decreeSolvents", "lawLimits");
    return limit("permit", "Technické podmínky čištění a možná výjimka",
      "Číselné limity tabulky začínají nad 2 t/rok. Neuplatňují se při výhradním používání prostředků s průměrným obsahem rozpouštědel nejvýše 30 % hmotnosti. Technické podmínky prověříme podle přílohy č. 5." + confirmLimit, "decreeSolvents", "lawPermitContent");
  }
  if (code === "9.19" && amount !== undefined && amount >= GRAMS_600KG && a.outlet === "yes" && a.solvents === "ordinary") {
    const voe = compositeVocMetric(amount);
    return limit("rule", `TOC 85 mg/m³ · VOCE ${voe} kg/t` + (compositeDustHasOutlet(a) ? " · TZL 3 mg/m³" : ""),
      "Výchozí hodnoty části II bodu 9 přílohy č. 5. VOCE se vztahuje na spotřebované vstupní suroviny s obsahem VOC." +
      (a.compositeFinish === "unknown" ? " Prověřte také limit TZL při broušení a řezání kompozitů v rámci zdroje." : "") +
      confirmLimit, "decreeComposite", "lawLimits");
  }
  const supplementary = supplementSolventLimits(source, a, amount);
  if (supplementary) return limit(supplementary.state, supplementary.headline, supplementary.text, "decreeSolvents", "lawLimits");
  if (code === "9.11") {
    if (amount !== undefined && amount >= GRAMS_10T && a.heat === "yes" && a.outlet === "yes")
      return limit("rule", "TOC 50 mg/m³ při vypalování a chlazení",
        "Výchozí hodnota části II bodu 4.4 při projektované spotřebě práškových plastů nejméně 10 t/rok. Normální stavové podmínky, vlhký plyn. Limity a podmínky dalších látek posuďte zvlášť.", "decreeSolvents", "lawLimits");
    return limit("review", "Rozhoduje spotřeba a fáze procesu",
      "Limit TOC z bodu 4.4 se vztahuje na vypalování a chlazení při nejméně 10 t práškových plastů ročně. Z toho nelze vyloučit jiné limity v povolení ani další povinnosti.", "decreeSolvents");
  }
  if (code === "4.13" && a.metalProcess === "dry" && a.outlet === "yes")
    return limit("rule", "TZL " + dryGrindingDustLimit(effectiveDate) + " mg/m³ pro broušení za sucha",
      "Výchozí limit podle přílohy č. 8 části II bodu 3.8.3, vztažné podmínky C. Hodnota je určena k " + formatAirDate(effectiveDate) + "." +
      confirmLimit, "decreeDryGrinding", "lawLimits");
  if (code === "4.14" && a.metalProcess === "non-resistance" && a.outlet === "yes")
    return limit("rule", "TZL 50 mg/m³ pro zadaný typ svařování",
      "Výchozí limit podle přílohy č. 8 části II bodu 3.8.4, vztažné podmínky C. Tento řádek se nepoužije na odporové svařování.", "decreeOtherLimits", "lawLimits");
  if (code === "7.7" && amount !== undefined && amount >= 150_000 && a.outlet === "yes") {
    if (a.metalProcess === "woodworking" || a.metalProcess === "wood-sand") return limit("rule",
      "TZL " + (a.metalProcess === "wood-sand" ? "5" : "30") + " mg/m³",
      "Výchozí hodnota přílohy č. 8 části II bodu 6.6 pro zvolenou činnost na pevné lince, vztažné podmínky C. Navazující proces a společný výduch posuďte zvlášť." + confirmLimit, "decreeOtherLimits", "lawLimits");
    if (a.metalProcess === "wood-dry") return limit("rule", "TOC 250 mg/m³ pro sušení třísek a vláken",
      "Pro TOC platí vztažné podmínky B podle bodu 6.6. Příloha také ukládá omezit teplotu sušení, aby materiál nedoutnal. Zvlášť ověřte TZL, typ sušárny a podmínky všech výduchů.", "decreeOtherLimits", "lawLimits");
  }
  if (code === "5.11") return limit("permit", "Technická podmínka: omezení prašnosti",
    "Příloha č. 8 část II bod 4.5 řeší omezení prachu všude, kde vzniká, včetně drcení, skladování a dopravy. Pro kamenivo s azbestovými vlákny jsou podmínky zvláštní." +
      paragraph(" Konkrétní opatření dohledáme v povolení.", " Připravte návrh konkrétních opatření proti prašnosti pro řízení."), "decreeOtherLimits", "lawPermitContent");
  if (code === "5.14") {
    if (a.asphaltVariant === "plant" && a.outlet === "yes") return limit("rule", "TZL 20 · NOₓ 400 · CO 600 mg/m³",
      "Výchozí hodnoty v mg/m³ pro obalovny podle přílohy č. 8 části II bodu 4.6, vztažné podmínky A a O₂R 17 %. Prověřte také omezení prašnosti a zápachu." + confirmLimit, "decreeOtherLimits", "lawLimits");
    return limit("permit", "Omezování zápachu a prašnosti",
      "Bod 4.6 přílohy č. 8 stanoví technickou podmínku; tabulkové limity zde stanoví jen pro obalovny. Prověříme použitelné znění, technické možnosti zdroje a individuální podmínky.", "decreeOtherLimits", "lawPermitContent");
  }
  if (code === "12.1") return limit("permit", "Technické podmínky pro otevřené deponie",
    "Podle místa a vlastností materiálu se používají opatření proti prašnosti podle části II bodu 8.1 přílohy č. 8, například čištění ploch, zpevnění povrchu či omezení pádové výšky." +
      paragraph(" Konkrétní podmínky pro Vaši deponii dohledáme v povolení.", " Popište zvolená opatření v projektu."), "decreeOtherLimits", "lawPermitContent");
  if (code === "2.3" || code === "2.4" || code === "2.7" || code === "8") return limit("permit", "Technické podmínky pro omezení zápachu",
    "Pro tuto činnost upravuje příloha č. 8 technické podmínky. Posoudíme, které části provozu je třeba zakrýt, odsávat nebo jinak provozně ošetřit. Číselný limit ze samotného kódu nelze určit.", "decreeOtherLimits", "lawPermitContent");
  if (code.startsWith("9.")) return limit("review", "Podmínky pro práci s rozpouštědly",
    "Podmínky se liší podle použití, kapacity, látky a konkrétního výduchu. Dohledáme odpovídající bod přílohy č. 5." + confirmLimit, "decreeSolvents", "lawPermitContent");
  return limit("review", "Číselný limit je potřeba ověřit",
    "Prověříme konkrétní činnost a látky v příslušné příloze vyhlášky. U zdrojů s individuálními technickými podmínkami samotný kód nestačí." + confirmLimit, "decreeOtherLimits", "lawPermitContent");
}

function monitoringCard(source: AirCase, a: DutyAnswers, period: Periodic): DutyCard {
  const scope = monitoringScope(source, a);
  const permit = permitContext(a);
  const refs = ["lawMeasure", "decreeMonitoring", "lawPermitContent"] as const;
  function monitored(state: DutyCard["state"], headline: string, text: string, items?: DutyCard["items"]) {
    return { ...card("monitor", "Provozní parametr", state, headline, text, ...refs), items };
  }
  if (byCalculation.has(period)) return monitored("review", "Provozní parametr při režimu výpočtu",
    "Sledování podle § 6 odst. 4 a přílohy č. 19 je vázáno i na pravidelné jednorázové měření příslušné látky. Při výpočtu z tohoto režimu povinnost sledovat parametr neodvozujeme." +
      (permit === "absent" ? " Jiné látky a budoucí podmínky posuďte v řízení odděleně." : " Jiné látky a individuální podmínky povolení posuďte odděleně."));
  if (permit === "absent" || permit === "unconfirmed") {
    const item = a.abatement && abatementDetails[a.abatement as keyof typeof abatementDetails];
    if (showProjectRules(source, a) && scope === "match" && item) return monitored("review", "Návrh sledování provozního parametru",
      "Pro zadaný typ zařízení uvádí tabulka: " + item.parameter + " (" + item.pollutant + "). " +
      "Rozhoduje také pravidelné jednorázové měření příslušné látky a rozsah výduchu. Pro řízení připravte návrh parametru a záznamu včetně posouzení nuceného odtahu a výjimek.");
    return monitored("review", "Prověřte, zda bude potřeba sledovat parametr",
      "Nejprve upřesněte technologii čištění, látku a způsob zjišťování emisí. Podmínky provozního parametru se posuzují podle přílohy č. 19 a při stanovení podmínek provozu.");
  }
  if (period === "continuousPermit" || period === "continuousLaw") return monitored("permit", "Kontinuální měření emisí a provozní parametry",
    "V povolení ověřte, zda u všech zjišťovaných látek platí kontinuální měření a zda jsou stanoveny ještě podmínky pro sledování provozních parametrů.");
  if (permitNotVerified(source, a)) return monitored("review", "Ověřte podmínky sledování v rozhodnutí",
    "Podívejte se, zda povolení požaduje pravidelné jednorázové měření této látky, záznam provozního parametru nebo náhradní technickou podmínku. Příloha č. 19 se posuzuje zvlášť.");
  if (a.monitorPermit === "alternative") return monitored("permit", "Vycházejte z náhradní technické podmínky",
    "Přečtěte konkrétní opatření, podmínky a četnost z povolení. Průvodce neurčuje, jaká podmínka byla pro Váš zdroj schválena.");
  if (scope === "outside") {
    if (table19Solvents.has(source.code))
      return monitored("permit", "Projektovaná spotřeba je pod hranicí 5 t/rok",
        "U tohoto kódu se požadavek podle bodu 3 přílohy č. 19 posuzuje od 5 t organických rozpouštědel ročně včetně. Ověřte ještě samostatné podmínky svého povolení.");
    return monitored("permit", "Ověřte individuální podmínky provozu",
      "Příloha č. 19 má vlastní výčet technologií a výjimky. Zkontrolujte, zda Vaše povolení nevyžaduje sledování či jinou technickou podmínku.");
  }
  if (isAnnex8Monitor(source.code) && a.sideOutlet === "yes" && a.sideEmission === "yes")
    return monitored("permit", "Výjimka pro zadaný vedlejší výduch", "Podle odpovědí jde o vedlejší výduch obslužné části s projektovanou emisí pod 1 t/rok při koncentraci na úrovni specifického limitu. Výsledek se netýká jiných výduchů; zkontrolujte ještě povolení.");
  if (scope === "needs" || !a.abatement || ["unknown", "multiple"].includes(a.abatement))
    return monitored("review", "Doplňte technologii a podmínky zjišťování emisí",
      "Ověřte spotřebu, procesní ohřev nebo jednotlivé odlučovače a výduchy podle přílohy č. 19. U více zařízení se podmínky posuzují jednotlivě.");
  if (a.abatement === "none") return monitored("permit", "Nezadali jste technologii ke snižování emisí",
    "Sledování podle tabulky v příloze č. 19 je vázáno na konkrétní čisticí technologii a pravidelné měření příslušné látky. Ostatní technické podmínky ověřte v povolení.");
  const item = abatementDetails[a.abatement as keyof typeof abatementDetails];
  if (!item || !abatementOptions(source, a).some(([value]) => value === a.abatement))
    return monitored("review", "Je potřeba upřesnit odlučovač", "Použijte označení z technické dokumentace pro posuzovanou látku a výduch.");
  const confirmedOutlet = !isAnnex8Monitor(source.code) || a.sideOutlet === "no" || a.sideOutlet === "yes" && a.sideEmission === "no";
  const measured = measuredAtDevice(source, a, period) && confirmedOutlet;
  return monitored(measured ? "rule" : "permit", "Parametr podle tabulky: " + item.parameter,
    item.label + " · " + item.pollutant + ". " +
    (measured ? "Pro zadaný režim platí povinnost nepřetržitého sledování a záznamu." :
      "Použije se při splnění podmínek přílohy, zejména při povinnosti periodicky měřit příslušnou látku. Průvodce ji zde nepotvrdil.") +
    " Konkrétní parametr, způsob záznamu, případnou náhradní podmínku a termín zavedení ověřte v povolení." +
    (a.monitorPermit === "not-stated" ? " Pokud parametr zatím není uveden, prověřte s krajským úřadem přechodný režim a potřebu změny povolení." : ""),
    measured ? [{ label: "Nucený odtah", text: fanText(a) }] : undefined);
}

export function buildAirDuties(source: AirCase, answers: DutyAnswers, asOf: string): DutyCard[] {
  if (source.operation2027 || !hasAirRuleReview(asOf)) return [card("version", "Aktuálnost pravidel", "review",
    "Pravidla je potřeba znovu ověřit", "Pro den posouzení tento průvodce nemá ověřená pravidla. Poslední kontrola: " +
      airRegulationVersion.checkedOn + ". Otevřete aktuální znění předpisů.", "lawLatest", "decreeLatest")];
  return assessDuties(source, answers, asOf);
}

// A narrow snapshot for unchanged operations. Do not extend the validity
// of the 2026 siting, application, reporting or classification advice.
export function operatingReport2027(source: AirCase, answers: DutyAnswers, date: string): DutyCard[] {
  const review = (title: string, text: string) => [card("review", "Další postup", "review", title, text, "lawMeasure", "decreePeriods")];
  if (!normalizeAirDate(date) || !date.startsWith("2027-") || !source.operation2027 ||
      source.basis !== "permit" || knownSourceCode(source.code) !== source.code || source.aggregate ||
      answers.stage !== "running" || answers.targetDate || answers.permitPresence !== "yes" ||
      answers.operatingScope === "missing" || answers.permit === "missing")
    return review("Nejprve ověřte zařazení a povolení", "Pro výpočet potřebujeme potvrdit kód, platné povolení a rok provozu. Pokud vyjmenovaný zdroj provozujete bez povolení, řešte jeho stav s krajským úřadem.");
  if (answers.operatingScope === "change") return review("Posuďte první měření samostatně",
    "Připravte datum spuštění nebo zásahu a popis jeho vlivu na emise. U případů podle § 3 odst. 1 platí lhůta do čtyř měsíců, při tepelném zpracování odpadu podle odst. 2 do tří měsíců. Pravidelný interval tuto lhůtu nenahrazuje.");
  if (answers.operatingScope !== "single") return review("Ověřte rozsah zdroje",
    "Připravte schéma odtahů a parametry každého zařízení. U společného odvodu může o četnosti měření rozhodovat součet příkonů, zatímco limit se může vztahovat na jednotlivou jednotku.");
  if (answers.permit !== "standard" || answers.permitMethod) return review("Rozhodují konkrétní podmínky povolení",
    "V rozhodnutí dohledáme výduch, látku, jednotku, vztažné podmínky a způsob zjišťování emisí. U limitu stanoveného pouze v povolení hledejte i interval v rozhodnutí (§ 3 odst. 7). Porovnáme jej s použitelnými předpisy.");
  const landfill = source.code === "2.2" ? card("landfill", "Skládky", "rule", "Bod 1.0 stanoví technické podmínky",
    "Od ledna 2027 zajistěte pravidelný úklid a skrápění komunikací, zvlhčování prašného odpadu při manipulaci a při vzniku skládkového plynu jeho jímání a využití nebo odbourání. U komunálních či nebezpečných odpadů sledujte aktivní etapy IR kamerou nebo obdobnou technikou a uchovejte data alespoň 10 pracovních dnů. Tento bod nestanoví číselný limit ani interval. Samostatně posuďte navazující zařízení a povolení.", "decreeOtherLimits", "decreePeriods") : undefined;
  if (source.code === "10.1" && answers.controlProcess === "yes") answers = { ...answers, continuousPollutant:"toc" };
  if (answers.annexVariant === "unknown") return review("Upřesněte činnost v rámci kódu",
    "Porovnejte název technologie v povolení s jednotlivými řádky přílohy č. 2 zákona. Pošlete nám popis provozu a příslušnou část rozhodnutí, pomůžeme Vám rozlišit varianty.");
  const extra = extraReport(source.code, answers, getAmount(source, answers), landfill);
  const checkFilter = () => card("monitor","Sledování provozního parametru","review","Prověřte každý stupeň čištění",
    "Samotný výpočet emisí tuto povinnost nezakládá. Pokud musíte látku pravidelně jednorázově měřit a používáte pro ni zařízení z tabulky v bodě 5 přílohy č. 19, porovnejte parametr a nepřetržitý záznam s povolením. Výjimka podle bodu 4 se týká jen vedlejšího výduchu dílčí obslužné části s emisí pod 1 t/rok při projektovaných parametrech a koncentraci na úrovni specifického limitu.","lawMeasure","decreeMonitoring");
  if (extra && !nextDutyQuestion(source, answers)) return ["4.10","7.16"].includes(source.code) ? [...extra,checkFilter()] : extra;
  if (source.code === "4.5" && !getAmount(source, answers)) return review("Ověřte příkon kovárny","Použijte údaj v MW z dokumentace.");
  const table = operationTable(source.code, answers);
  if (source.code === "5.3" && !table) return review("Doplňte kapacitu tavení", "Rozhoduje celková roční kapacita tavení z projektu. Hranice mezi body 4.2.1 a 4.2.2 je 150 t/rok.");
  const row = table?.rows.find(([id]) => id === answers.operationRow);
  if (table && (table.rows.length > 5 || !row || answers.annex8Basis !== "decree" ||
    (answers.continuousPollutant && answers.continuousPollutant !== row[2])))
    return review("Rozhoduje látka a konkrétní část technologie", table.help +
      " Pokud limit stanoví jen povolení, najdete tam i způsob a interval měření.");
  const a = { ...answers, ...(row && (answers.controlProcess === "yes" || answers.cementProcess === "yes") && { continuousPollutant: row[2] }),
    ...(answers.controlProcess === "no" && { parameterInterval: "no" }) };
  if (nextDutyQuestion(source, a)) return review("Chybí část údajů", "Doplňte prosím odpovědi pro zvolenou látku.");
  const cards = assessDuties(source, a, date).filter(c => ["limits", "periodic", "specialSpot"].includes(c.id));
  if (a.deviceGroup || a.sideOutlet || table19Heating.has(source.code) && a.heat==="unknown") {
    const device = a.abatement ?? (a.deviceGroup==="none" ? "none" : undefined);
    cards.push(monitoringCard(source,{...a,abatement:device},regularPeriod(source,a)));
  }
  if (source.code==="9.6" && getAmount(source,a)!==undefined && (getAmount(source,a)??0)>=GRAMS_600KG)
    cards.push(card("cleaning","Odmašťování a čištění","rule","Vymezte prostor pro čištění",
      "Kde to technologie umožní, použijte odmašťovací stůl nebo obdobné zařízení. Použitá rozpouštědla shromažďujte, uchovávejte a předávejte k využití nebo odstranění. Tyto podmínky bodu 2.2 zkontrolujte i pod hranicí pro limit TOC.","decreeSolvents"));
  if (source.code === "5.11") {
    if (!cards.some(c=>c.id==="monitor")) cards.push(checkFilter());
    const calculation = cards.find(c=>c.id==="periodic" && c.headline=== "Zjišťování znečišťování výpočtem");
    if (calculation) {
      calculation.text += " Výpočet proveďte jednou za kalendářní rok podle § 12. Připravte roční množství zpracovaného materiálu a údaje pro použitelný postup, například emisní faktor a jeho vztažnou veličinu.";
      calculation.sources = [...calculation.sources,"decreeCalculation"];
    }
    if (a.regime27==="1") cards.push(card("asbestos","Kamenivo s azbestovými vlákny","rule","Zkontrolujte drcení, vrtání, pásy a expedici",
      "Používejte linky umožňující odprašování a při vrtání pro odstřel odsávejte a odlučujte prach. Na pásy patří skrápěné kamenivo. Na nezakrytých a neodsávaných výsypkách omezte volný pád na 2 m, u frakce 0/2 mm na 1 m. Prašné úsypy nevracejte do drcení a třídění. Frakci 0/2 mm skladujte v silech či boxech uzavřených alespoň ze tří stran. Nákladní vozy před výjezdem z lomu očistěte tlakovou vodou nebo otřesem.","decreeOtherLimits"));
    else if (a.regime27!=="0") cards.push(card("asbestos","Složení materiálu","review","Prověřte přítomnost azbestových vláken","Pro těžbu a zpracování takového kameniva platí další podmínky bodu 4.5. Ověřte původ a složení materiálu.","decreeOtherLimits"));
  }
  const waste = wasteCard(source.code, a);
  const limitIndex = cards.findIndex(c => c.id === "limits");
  if (limitIndex >= 0 && /^1\.[1-4]$/.test(source.code)) {
    const power = getAmount(source,a);
    const limits = power && (power >= WATT_50MW ? largeLimits(source.code,a,power) : thermalLimits(source.code,a,power));
    const exception = power && heatReview(source.code,a,power);
    if (exception) cards[limitIndex] = card("limits","Emisní limity","review","Ověřte zvláštní podmínky zdroje",exception,"decreeCombustion","decreeTransition");
    else if (limits) cards[limitIndex] = card("limits","Emisní limity","rule",limits.headline,
      limits.text + " Rozhodnutí může stanovit přísnější podmínky.", "decreeCombustion","lawLimits");
  }
  if (limitIndex >= 0 && waste) cards[limitIndex] = waste;
  const tonnes = (getAmount(source,a) ?? 0)/1e6;
  if (tonnes > 0 && ((["9.12","9.15","9.16","9.17","9.18","9.21"].includes(source.code) && tonnes<0.6) ||
      (source.code==="9.20" && tonnes<10)))
    return review("Spotřeba neodpovídá zvolenému kódu",
      "V příloze č. 2 zákona začíná tato položka na " + (source.code==="9.20"?"10":"0,6") +
      " t/rok. Ověřte jednotku a celkovou projektovanou spotřebu rozpouštědel, nikoli nákup za poslední rok. Porovnejte rozsah zařízení s povolením.");
  if (source.code==="9.23" && tonnes<5) cards.push(card("capacity","Kód 9.23","review","Ověřte kapacitu zpracování",
    "Při projektované spotřebě rozpouštědel pod 5 t/rok se tato položka použije při zpracovatelské kapacitě alespoň 50 t/rok.","lawMeasure"));
  if (["9.15","9.18","9.21","9.24"].includes(source.code) && cards[limitIndex]?.headline.startsWith("VOCE")) {
    const index = cards.findIndex(c=>c.id==="periodic" && c.state==="review");
    if (index>=0) cards[index]=card("periodic","Způsob kontroly","permit","Oddělte bilanci VOC od měření na výduchu",
      "Pro měrný limit doložte celkové emise VOC a odpovídající objem výroby ve stejném období. Ověřte v rozhodnutí způsob zjišťování emisí. Přechod z měření VOC na výpočet podle § 3 odst. 9 vyžaduje rozhodnutí krajského úřadu a provoz bez technologie ke snižování emisí VOC." +
      (source.code==="9.18" && a.laminateCut==="yes" && a.outlet==="yes" ? " U broušení a řezání posuďte zvlášť prach. Pro periodické jednorázové měření TZL je výchozí četnost jednou za kalendářní rok; při splnění obou podmínek § 3 odst. 3 písm. b) bodu 11 jednou za tři kalendářní roky. Ověřte i případnou povinnost kontinuálního měření." : ""),
      "decreeSolvents","decreePeriods","lawMeasure");
  }
  const boundary = solventBoundary(source.code, a, tonnes);
  if (limitIndex >= 0 && boundary) cards[limitIndex] = boundary;
  if (source.code.startsWith("9.") && (boundary || cards[limitIndex]?.state === "permit")
    && statutoryContinuous(source, a, getAmount(source,a)).status === "clear") {
    const index = cards.findIndex(c => c.id === "periodic" && c.state === "review");
    if (index >= 0) cards[index] = card("periodic","Způsob kontroly","permit",
      "Porovnejte v povolení látku a výduch",
      "Pro limit stanovený pouze v povolení vyhledejte v rozhodnutí i způsob zjišťování a interval. K ověření nám můžete poslat část rozhodnutí s limity a poslední protokol.",
      "decreePeriods","lawMeasure");
  }
  const coating = coatingRule(source.code,a,tonnes);
  if (limitIndex >= 0 && coating) {
    cards[limitIndex] = card("limits","Příloha č. 5",["9.12","9.13"].includes(source.code)?"review":"rule",coating.headline,coating.text,"decreeSolvents");
    if (!coating.period && !cards.find(c => c.id==="periodic")?.statutoryContinuous)
      return [...cards.filter(c => c.id!=="periodic" && c.id!=="monitor"),card("periodic","Způsob kontroly","permit",
        source.code==="9.10"?"Bod 4.3 písm. a) sám neurčuje interval měření TOC":"Ověřte způsob prokazování v rozhodnutí",
        "Zkontrolujte rozsah bilance, konkrétní výduch a samostatné povinnosti pro další používané látky. Měrný údaj o výrobku nepřevádějte na koncentraci ve výduchu.","decreeSolvents","decreePeriods"),...cards.filter(c=>c.id==="monitor")];
  }
  if (limitIndex >= 0 && source.code === "10.1" && a.regime27 === "0") cards[limitIndex] =
    card("limits","Výduch rekuperace I. etapy","rule","TOC bez methanu 150 mg/m³",
      "Terminál se systémem rekuperace par I. etapy. Platí pro vlhký plyn za normálních stavových podmínek.", "decreePetrol");
  if (row && (source.code === "4.1.2" && ["Hg","PCDD/F"].includes(row[3].split(" ")[0]) ||
      source.code === "6.21" && row[3] === "SO₂ 500")) {
    const index = cards.findIndex(c => c.id === "periodic");
    if (index >= 0) cards[index] = card("periodic","Způsob měření","review","Rozhoduje konkrétní výduch a rozsah měření",
      source.code === "4.1.2" ? "Ověřte kapacitu a surovinu podle části A přílohy č. 4 zákona a § 3 odst. 5 vyhlášky." :
      "Rozlište koncentraci kyselého odpadu od rozkladu a kalcinace. Rozsah kontinuálního měření ověřte v povolení.", "lawMeasure","decreePeriods");
  }
  if (row && ["2.8", "7.18"].includes(source.code)) cards.push(card("conditions", "Technické podmínky", "rule", row[1],
    source.code === "2.8" ? "Omezte zápach a prach podle technologie, například odsáváním a čištěním vzduchu nebo zakrytováním dopravníků. U sušení čistírenských kalů se limit TZL z bodu 1.6 neuplatní." :
      "U výpalků využijte nejlepší dostupná a technicky realizovatelná opatření proti zápachu. Při zpracování sladu použijte technologii ke snížení emisí prachu.", "decreeOtherLimits"));
  return cards;
}

function assessDuties(source: AirCase, answers: DutyAnswers, asOf: string): DutyCard[] {
  const a = { ...answers, permit: resolvedPermitStatus(answers) };
  const eligibility = evaluateEligibility(source, a);
  if (eligibility && eligibility.status !== "confirmed") return [card("classification", "Posouzení položky", "review",
    eligibility.status === "outside" ? "Této variantě zadané údaje neodpovídají" : "Zařazení potřebuje ověření",
    eligibility.note + " Z tohoto výsledku nelze vyvodit, že je zdroj nevyjmenovaný nebo že nemá žádné povinnosti.", "annex2", "classification")];
  const input = addCatalogueEvidence(source, a, eligibility?.amount);
  // Only the contextual decision, never an assertion that the source is compliant.
  const permit = permitContext(a);
  const project = showProjectRules(input, a);
  const priority = firstPermitAction(input, a);
  if (needsAirTargetDate(input, a) && !airTargetInReview(a)) return dateRestrictedCards(input, a, priority);
  if (!canUseSourceScope(input, a) && permit === "unread") return [{
    ...card("classification", "Vydané povolení", "review",
      "Co vyhledat v povolení pro kód " + input.code,
      "Otevřete výrok rozhodnutí včetně posledních změn. Samotný kód z projektu k určení limitů a četnosti měření nestačí.",
      "annex2", "lawClassificationDecision", "lawPermitContent"),
    items: [
      { label: "Popis zdroje", text: "Porovnejte kód, technologii a " +
        (solventQuestionsFor(input.code) ? "projektovanou roční spotřebu organických rozpouštědel." :
          thermalCodes.has(input.code) ? "jmenovitý tepelný příkon a palivo." : "projektovanou kapacitu s údaji o provozu.") },
      { label: "Výduchy a látky", text: "U každého výduchu si poznamenejte látky, jejich limity, jednotky a podmínky, za kterých platí." },
      { label: "Kontrola emisí", text: "Vyhledejte způsob zjišťování emisí, četnost a případné požadavky na sledování provozního parametru. Připravte i poslední protokol, pokud už měření proběhlo." }
    ]
  }];
  if (a.stage === "unknown" && !priority) return [card("version", "Fáze zdroje", "review",
    "Upřesněte, v jaké fázi je zdroj", "Rozlište přípravu nového zdroje, provoz nebo změnu technologie. Od toho se odvíjí použitelné předpisy i lhůty.",
    "lawPermit", "decreePeriods")];
  const verifiedSource = canUseSourceScope(input, a);
  const period = regularPeriod(input, a);
  const amount = getAmount(input, a);
  const statutory = statutoryContinuous(input, a, amount);
  const annex4Spot = verifiedSource && (!priority || project) ? specialSpotCheck(input, a, amount) : undefined;
  const largeSpot = verifiedSource && combustionCodes.has(input.code) && amount !== undefined && amount >= WATT_50MW;
  const annexPeriod = statutory.status === "clear" && !permitNotVerified(input, a) && !input.aggregate && a.permitMethod !== "continuous" &&
    ["standard", "missing"].includes(a.permit ?? "") ? annex8Period(input, a) : undefined;
  const periodTexts: Record<Periodic, [DutyCard["state"], string, string]> = {
    annual: ["rule", "Jednorázové měření jednou za kalendářní rok", "Výchozí interval. Další pravidelné měření nejdříve po 6 měsících od předchozího podle § 3 odst. 4 písm. a)." +
      (project ? " Pro řízení potvrďte rozsah látek a výduchů." : " Ověřte zjišťované látky a povolení.")],
    threeYears: ["rule", "Jednorázové měření jednou za 3 kalendářní roky", "Výchozí interval. Další pravidelné měření nejdříve po 18 měsících od předchozího jednorázového měření." +
      (project ? " Pro řízení potvrďte rozhodné látky a výduchy." : " Ověřte rozhodné látky a povolení.")],
    threeParameter: ["rule", "Jednorázové měření jednou za 3 kalendářní roky", "Pro zadanou kombinaci technologického řízení či čištění emisí a nepřetržitého měření a záznamu parametru v povolení se použije § 3 odst. 3 písm. b) bod 11. Mezi pravidelnými měřeními ověřte nejméně 18 měsíců. Závěr nedokládá režim jiné látky ani výduchu."],
    calculate: ["rule", "Pravidelné zjišťování výpočtem", "Podle § 3 odst. 6 se v této větvi pravidelné měření podle odst. 3 nahrazuje výpočtem. Pro látky, u kterých máte povinnost zjišťovat emise, se výpočet provádí jednou za kalendářní rok. První měření a změny posuďte zvlášť."],
    reserveCalculation: ["rule", "Režim záložního zdroje podle § 6 odst. 8", "Pokud je zdroj účinně povolen jako záložní a nepřekračuje uvedený tříletý průměr, zjišťování se provádí výpočtem u látek, pro které povinnost vznikla podle § 6 odst. 1. Ověřte příkon, hodiny a povolení; režim zálohy neruší podmínky provozu."],
    materialsCalculation: ["rule", "Zjišťování znečišťování výpočtem", "Pro položku 5.11 stanoví příloha č. 8 část II bod 4.5 zjišťování úrovně znečišťování výpočtem podle § 6 odst. 1 písm. b) zákona. " +
      (project ? "V řízení může být zároveň stanovena povinnost měřit." : "Pokud povolení stanoví i měření, jeho podmínky platí dál.")],
    continuousPermit: ["permit", "Kontinuální měření podle Vámi uvedeného povolení", "U kontinuálního měření se správnost výsledků ověřuje jednorázovým měřením jednou za kalendářní rok a kalibrace se provádí každé 3 kalendářní roky. V roce kalibrace může být příslušné roční ověření splněno kalibrací podle určené normy. Rozsah látek a podmínky ověřte po jednotlivých výduších."],
    continuousLaw: ["rule", statutory.headline, statutory.text + " U kontinuálního měření se správnost ověřuje autorizovaným měřením jednou za kalendářní rok a kalibrace se provádí každé 3 kalendářní roky. Kalibrace podle určených norem může nahradit příslušné roční ověření."],
    permit: ["permit", "Interval a způsob určuje povolení", "Zadané odpovědi obsahují vlastní režim. Zkontrolujte látky, četnost a případné zjišťování výpočtem nebo kontinuálně. Vyhláškový výchozí interval zde neurčujeme."],
    review: ["review", "Interval zatím nelze spolehlivě určit", priority && !project ?
      "Nejdříve vyřešte zařazení a povolení provozu. Způsob zjišťování emisí se posuzuje pro jednotlivé látky a výduchy." :
      permit === "unread" ? "Zjistěte způsob a četnost zjišťování emisí ve výroku vydaného rozhodnutí. Bez potvrzení podmínek nelze přiřadit interval." :
      a.annexVariant === "unknown" ? "Zjistěte přesnou variantu kódu podle přílohy č. 2 a povolení." : statutory.status === "review" ? statutory.text :
      project ? "Pro žádost upřesněte technologii, rozhodné látky a projektované parametry pro jednotlivé výduchy." :
      "Doplňte skutečný režim, rozhodné látky, projektované parametry a platné povolení. Při výběru intervalu zohledníme také výjimky a případné kontinuální měření."]
  };
  const periodCopy = periodTexts[period];
  const periodBrief: Partial<Record<Periodic, string>> = {
    annual: "Další pravidelné měření nejdříve po 6 měsících od předchozího. Platí pro posuzovanou látku a výduch.",
    threeYears: "Další pravidelné měření nejdříve po 18 měsících od předchozího. Platí pro posuzovanou látku a výduch.",
    threeParameter: "Platí při potvrzeném nepřetržitém měření a záznamu parametru podle § 3 odst. 3 písm. b) bodu 11. Další měření nejdříve po 18 měsících.",
    calculate: "Výpočet se provádí jednou za kalendářní rok. První měření a změny posuďte zvlášť.",
    continuousLaw: statutory.text
  };
  const periodicItems: NonNullable<DutyCard["items"]> = [
    ...(period === "continuousLaw" ? statutory.items ?? [] : []),
    ...(largeSpot ? [{ label: "Látky s jednorázovým měřením u velkého spalovacího zdroje",
      text: "Při celkovém jmenovitém tepelném příkonu alespoň 50 MW se pro látky v režimu § 3 odst. 3 písm. c) bodu 2 měří dvakrát za kalendářní rok. Měření se provádí nejméně jednou za 6 měsíců, nejdříve po 3 měsících od předchozího. Ověřte, které látky zůstávají v tomto režimu; nelze jej použít místo povinného kontinuálního měření ani pro látky s výjimkou podle § 3 odst. 5." }] : [])
  ];
  const standardEmissionRow = getLimitCard(input, a, needsAirTargetDate(input, a) ? normalizeAirDate(a.targetDate) ?? asOf : asOf);
  const initialClearlyApplicable = standardEmissionRow.state === "rule" && !["permit", "review", "reserveCalculation", "continuousPermit", "continuousLaw"].includes(period);
  const first = verifiedSource && isWasteCombustion(input.code) ? card("initial", "První měření a změny", "rule", "Lhůta pro tepelné zpracování odpadu: 3 měsíce",
    "Pro jednorázové měření podle § 3 odst. 1 zde platí tříměsíční lhůta od uvedení do provozu nebo od změny uvedené v tomto ustanovení. Tato lhůta nenahrazuje samostatnou kontrolu četnosti a kontinuálního režimu jednotlivých látek.", "decreeWasteInitial", "lawMeasure") : period === "reserveCalculation"
    ? card("initial", "První měření a změny", "rule", "Samostatný režim povolené zálohy",
      "Pokud jsou splněné všechny podmínky § 6 odst. 8, na tuto zálohu se podle výkladu MŽP nevztahuje povinnost prvního jednorázového měření. Změna využití nebo překročení hodin vyžaduje nové posouzení.", "lawMeasure", "reserveGuidance")
    : card("initial", "První měření a změny", initialClearlyApplicable ? "rule" : "review", "Lhůta po uvedení do provozu nebo změně",
      "Pokud se na zdroj vztahuje § 3 odst. 1, jednorázové měření se provádí nejpozději do 4 měsíců od prvního uvedení do provozu, změny paliva, suroviny či tepelně zpracovávaného odpadu v povolení nebo zásahu do zdroje s možným vlivem na emise. Jiné režimy mohou mít odlišný postup.", "decreePeriods", "lawMeasure");
  const operating = verifiedSource && !input.aggregate && a.stage === "running" && permit === "reviewed" && input.code !== "8";
  const regularSpot = operating && ["annual", "threeYears", "threeParameter"].includes(period);
  const cards: DutyCard[] = [
    card("classification", "Zařazení zdroje", permitNotVerified(input, a) ? "review" : input.basis === "permit" ? "permit" : "rule",
      !verifiedSource ? "Zadaný kód " + input.code + " – zařazení není potvrzené" :
        "Kód " + input.code + (input.basis === "permit" ? " – ověřte zařazení v rozhodnutí" : " – předběžné zařazení"),
      (priority ? "Pro žádost si připravte popis zdroje a jeho projektované parametry." :
        a.stage === "new" ? "U vyjmenovaného zdroje řešte povolení před zahájením provozu." :
        a.stage === "change" ? "Porovnejte změnu s povoleným popisem a projednejte případnou změnu povolení s krajským úřadem." :
        "Provoz vyjmenovaného zdroje musí odpovídat jeho platnému povolení.") +
      " Zařazení v řízení provádí krajský úřad. Sčítání a souběh zdrojů tento jednotlivý výsledek nenahrazuje.", "annex2", "classification", "lawPermit", "lawDuties"),
    standardEmissionRow,
    { ...card("periodic", "Zjišťování emisí", periodCopy[0], periodCopy[1], periodCopy[2] +
      (annexPeriod ? " " + annexPeriod.note : "") +
      (project && periodCopy[0] === "rule" ? " Jde o výchozí požadavek pro návrh za zadaných podmínek." : "") +
      (solventQuestionsFor(input.code) && ["annual", "threeYears", "threeParameter"].includes(period) ? " Závěr je pro ověřený režim dané látky a výduchu, u rozpouštědel zejména TOC. Ostatní látky a výduchy vyhodnoťte zvlášť." : ""), "decreePeriods", "lawMeasure",
      ...(annexPeriod ? ["decreeOtherLimits" as const] : []),
      ...(largeSpot ? ["decreeLargeSpot" as const] : []),
      ...(period === "calculate" || period === "reserveCalculation" ? ["decreeCalculation" as const] :
        period === "materialsCalculation" ? ["decreeOtherLimits" as const] : verifiedSource ? statutory.sources.filter(ref => ref !== "lawMeasure") : [])),
      period,
      ...(period === "continuousLaw" ? { statutoryContinuous: true } : {}),
      ...(periodBrief[period] ? { brief: periodBrief[period] } : {}),
      ...(periodicItems.length ? { items: periodicItems } : {}) },
    first,
    monitoringCard(input, a, period),
    ...(annex4Spot ? [annex4Spot] : []),
    permitChecklist(input, a, thermalCodes.has(input.code) ? getAmount(input, a) : undefined),
    input.code === "8"
      ? card("records", "Evidence a hlášení", "rule", "Chov má výjimku z obecné evidence a hlášení",
        "Na provozovatele chovu se podle § 17 odst. 4 nevztahují povinnosti z odst. 3 s výjimkou písm. a) a e): provoz podle povolení a povinnosti při příslušné technické závadě. Podmínky povolení a povinnosti jiných zdrojů v areálu posuďte zvlášť.", "lawLivestock")
      : { ...card("records", "Evidence a hlášení", "rule", project ? "Evidence po uvedení do provozu" : "Provozní evidence a souhrnné ohlášení",
        "U vyjmenovaného zdroje se vede provozní evidence a uchovává se v místě provozu nejméně 6 let. Souhrnná provozní evidence se ohlašuje přes ISPOP do 31. března za předchozí kalendářní rok. Výjimka z ohlášení se vztahuje na zdroj ve vojenském objektu provozovaném Ministerstvem obrany nebo jeho zřízenou organizací." +
          (solventQuestionsFor(input.code) ? " Pro zdroj s organickými rozpouštědly prověřte také roční hmotnostní bilanci VOC." : "") +
          (["continuousPermit", "continuousLaw"].includes(period) ? " Výsledky kontinuálního měření zaznamenávejte, vyhodnocujte a uchovávejte 6 let." : ""), "lawDuties", "decreeRecords",
        ...(solventQuestionsFor(input.code) ? ["decreeCalculation" as const, "decreeSolvents" as const] : [])),
        schedule: operating ? [
          { when: "Průběžně", task: "Veďte provozní evidenci a uchovejte ji v místě provozu nejméně 6 let." },
          ...(solventQuestionsFor(input.code) ? [{ when: "Rozpouštědla", task: "Pro roční bilanci těkavých organických látek (VOC) si připravte spotřebu přípravků a údaje o obsahu rozpouštědel. Ověřte rozsah bilance pro svou činnost." }] : []),
          { when: "Do 31. března", task: "Přes ISPOP ohlaste souhrnnou provozní evidenci za předchozí kalendářní rok (F_OVZ_SPE). Výjimku pro některé vojenské objekty uvádí § 17 odst. 3 písm. c)." }
        ] : undefined },
    { ...card("notification", "Ohlášení měření a poplatek", project ? "review" : "permit",
      project ? "Co připravit před prvním měřením" : "Termíny a podklady pro konkrétní provoz",
      (project ? "Vznikne-li u zdroje povinnost jednorázového měření, zajistí je autorizovaná osoba. " :
        "Pokud máte povinnost jednorázového měření, zajistěte je u autorizované osoby. ") +
      "Při více výduších se emise zjišťují na každém, pokud povolení nestanoví jinak. Termín povinného jednorázového měření ohlaste přes ISPOP nejméně 5 pracovních dnů předem. Při změně nebo zrušení z předem předvídatelných důvodů ohlaste změnu nejméně 1 pracovní den před původním termínem.",
      "lawMeasure", "lawProtocol", "ispopMeasurement", "lawFee"),
      schedule: regularSpot ? [
        { when: "Alespoň 5 pracovních dnů před měřením", task: "S autorizovanou osobou domluvte termín jednorázového měření. Jako provozovatel ho ohlaste přes ISPOP formulářem F_OVZ_TERM_JME." },
        { when: "Při změně termínu", task: "Předvídatelnou změnu nebo zrušení ohlaste přes ISPOP nejméně 1 pracovní den před původním termínem. Při přesunu nejprve zrušte původní termín a pro nový podejte nové řádné hlášení F_OVZ_TERM_JME. Mezi ohlášením a měřením musí být opět alespoň 5 pracovních dnů." },
        { when: "Do 60 dnů od měření", task: "Údaje z protokolu hlásí přes ISPOP autorizovaná osoba, která měření provedla (F_OVZ_JME). Vy si protokol uschovejte pro roční evidenci." }
      ] : undefined,
      items: [{ label: "Poplatek za znečišťování", text: "Počítá se za celou provozovnu ze skutečných emisí zpoplatněných látek, sazbami příslušného roku. Řádné přiznání se ohlašuje do 31. března. Hranice pro nepodání je méně než 50 000 Kč za provozovnu před použitím koeficientů nebo režimu § 15 odst. 6. Průvodce částku nevypočítává." }] }
  ];
  const periodCard = cards.find(item => item.id === "periodic");
  if (periodCard) {
    const scopes = emissionScopes(input, a, { amount, organicSolventGrams: numericAnswer(a.compositeSolventAmount),
      sourceVerified: verifiedSource && !input.aggregate && (a.permit === "standard" || project) &&
        !(a.annexVariant === "unknown" && annexRowsFor(input.code).length > 1),
      tabular: standardEmissionRow.state === "rule", project, period: periodCard });
    if (scopes.length) standardEmissionRow.scopes = scopes;
  }
  if (!priority) return cards;
  if (project) return [priority, ...cards];
  // If the existence of an operative decision is unresolved, keep the result
  // focused on that next action. Do not present a routine operating checklist.
  return [priority, ...cards.filter(item => item.id === "limits" || item.id === "periodic" && item.statutoryContinuous ||
    item.id === "application" && permit === "absent" && verifiedSource && !isProjectCase(input, a))];
}
