import type { AirCase, DutyAnswers, DutyQuestion } from "@/lib/air-operator-rules";
import type { AirSourceRef } from "@/lib/air-regulation-sources";
import { permitContext } from "@/lib/air-permit-context";
import { secondaryTitaniumDust } from "./air-industry-2027";

export type ContinuousField = "solventUse" | "tocTreatment" | "tocFlow" | "individualCombustion" | "largeAggregation" | "backupLarge" |
  "largeHours" | "largeFuel" | "wasteException" | "wasteAge" | "cementProcess" | "controlProcess" | "continuousPollutant" | "continuousFlow" | "flowGroup27";

type Check = {
  status: "required" | "clear" | "review";
  headline: string;
  text: string;
  sources: readonly AirSourceRef[];
  items?: { label: string; text: string }[];
};

const yesNo = [{ value: "yes", label: "Ano" }, { value: "no", label: "Ne" }, { value: "unknown", label: "Nevím" }];
const hourly = [{ label: "kg/h", decimals: 3 }] as const;
const annual = [{ label: "t/rok", decimals: 6 }, { label: "kg/rok", decimals: 3 }] as const;
const combustion = new Set(["1.1", "1.2", "1.3", "1.4"]);
const guaranteedSolventUse = new Set(["9.1", "9.2", "9.3", "9.4", "9.5", "9.6", "9.8", "9.9", "9.12", "9.14", "9.15", "9.16", "9.17", "9.18", "9.20", "9.21"]);
const cementCodes = new Set(["5.1.1", "5.1.2", "5.1.3", "5.1.4", "5.1.5", "5.1.6", "5.7"]);
const generalLimits = {
  dust: { label: "Tuhé znečišťující látky (TZL)", limit: 200 },
  so2: { label: "Oxid siřičitý (SO₂)", limit: 1000 },
  chlorine: { label: "Chlor a plynné anorganické sloučeniny jako Cl", limit: 4 },
  fluorine: { label: "Plynné anorganické sloučeniny fluoru jako F", limit: 2 },
  nox: { label: "Oxidy dusíku vyjádřené jako NO₂", limit: 200 },
  toc: { label: "Těkavé organické látky vyjádřené jako TOC", limit: 10 },
  sulfide: { label: "Sulfan", limit: 1 },
  co: { label: "Oxid uhelnatý (CO)", limit: 50 }
};

const airWasteCodes = new Set(["2.1", "2.10"]);
export function isWasteCombustion(code: string) {
  return airWasteCodes.has(code);
}

function num(raw: string | undefined) {
  if (raw === undefined || !/^\d+$/.test(raw)) return undefined;
  const n = Number(raw);
  return Number.isSafeInteger(n) ? n : undefined;
}

function binary(field: ContinuousField, title: string, help: string): DutyQuestion {
  return { field, title, help, options: yesNo };
}

function list(field: ContinuousField, title: string, help: string, choices: readonly (readonly [string, string])[]): DutyQuestion {
  return { field, title, help, options: [...choices.map(([value, label]) => ({ value, label })), yesNo[2]] };
}

function amount(field: ContinuousField, title: string, help: string, units: typeof hourly | typeof annual): DutyQuestion {
  return { field, title, help, units: [...units] };
}

function hasSolvents(input: AirCase, a: DutyAnswers) {
  return guaranteedSolventUse.has(input.code) ? "yes" : a.solventUse;
}

export function continuousQuestion(input: AirCase, a: DutyAnswers, power?: number): DutyQuestion | undefined {
  const code = input.code;
  const permit = permitContext(a);
  const project = permit === "absent";
  if (isWasteCombustion(code)) {
    if (permit === "reviewed" && !a.wasteException) return list("wasteException", "Platí pro některou látku výjimka z kontinuálního měření?",
      "Ověřte podmínky pro HF, HCl a SO₂ podle bodů 4 a 5 části B přílohy č. 4 zákona a v povolení.",
      [["none", "Výjimku pro tyto látky nemáme"], ["hf", "Máme zvláštní režim pouze pro fluorovodík (HF)"], ["specific", "Povolení umožňuje výjimku pro další z těchto látek"]]);
    if (a.stage === "running" && !a.wasteAge) return list("wasteAge", "Je zdroj v prvních 12 měsících provozu?",
      "Tato hranice mění četnost některých pravidelných jednorázových měření.", [["first", "Ano"], ["later", "Ne"]]);
    return;
  }
  if (combustion.has(code) && power !== undefined && power >= 50_000_000) {
    if (!a.individualCombustion) return binary("individualCombustion", "Má alespoň jedno zařízení samostatný příkon 50 MW nebo více?",
      "Použijte jmenovitý tepelný příkon zařízení, nikoli součet celé provozovny. Souhrnný režim se ověřuje zvlášť.");
    if (a.individualCombustion === "no" && power >= 100_000_000 && !a.largeAggregation) return list("largeAggregation",
      "Platí tento součet pro režim kontinuálního měření?",
      "Ověřte u krajského úřadu použitelnost bodu 1.2 části B a posouzení možnosti společného odvodu. Prostý součet pro evidenci nestačí.",
      [["included", "Ano, pro tento režim je potvrzený součet alespoň 100 MW"], ["excluded", "Úřad potvrdil výjimku z tohoto režimu pro společný odvod"]]);
    if (a.individualCombustion !== "yes" && a.largeAggregation !== "included") return;
    if (power < 100_000_000 && !a.backupLarge) return project ?
      binary("backupLarge", "Má zdroj sloužit jako energetická záloha?", "Vycházejte z projektu. Případnou výjimku z kontinuálního měření ověřte v řízení.") :
      binary("backupLarge", "Je zdroj v povolení vedený jako záložní zdroj energie?",
        "Pro výjimku podle části B bodu 2 je podstatný účel zdroje a skutečné hodiny v kalendářním roce.");
    if (a.backupLarge === "yes" && power < 100_000_000 && !a.largeHours) return binary("largeHours", "Nepřekročí zdroj 300 provozních hodin v kalendářním roce?",
      "Počítá se posuzovaný kalendářní rok. Nejde o tříletý průměr.");
    if (!input.gasBoiler && !a.largeFuel && !a.fuel) return binary("largeFuel", "Spaluje zdroj výhradně zemní plyn?",
      "Druh paliva mění rozsah měřených látek. Zohledněte všechna povolená paliva.");
    return;
  }
  if (code.startsWith("9.")) {
    const solvents = hasSolvents(input, a);
    if (!solvents) return binary("solventUse", "Používáte při této činnosti organická rozpouštědla?", "Jde o jejich použití ve zdroji, ne o přítomnost organických látek obecně.");
    if (solvents === "yes" && !a.tocTreatment) return { ...binary("tocTreatment", "Potřebujete čištění k dodržení limitu TOC?",
      project ? "TOC znamená celkový organický uhlík. Najděte v projektu popis čištění plynů z posuzovaného výduchu." :
        "TOC znamená celkový organický uhlík. V povolení nebo projektu najděte popis čištění plynů z posuzovaného výduchu."), helpSource: "lawContinuousSolvents" };
    if (solvents === "yes" && a.tocTreatment === "yes" && !a.tocFlow) return { ...amount("tocFlow", "Jaký je projektovaný hodinový tok TOC?",
      "V projektu hledejte hmotnostní tok při projektovaných parametrech v kg/h. Roční spotřeba rozpouštědel je jiný údaj.", hourly), helpSource: "lawContinuousSolvents" };
    return;
  }
  if (code === "6.21" || code === "6.22") return;
  if (cementCodes.has(code) && !a.cementProcess) return binary("cementProcess", "Jde o výrobu cementu či vápna nebo zpracování magnezitu?",
    "Odpovězte za posuzovaný zdroj a jeho výduch. Samotná manipulace, sklad nebo jiný typ výroby mohou mít odlišný režim.");
  if (!combustion.has(code)) {
    if (a.cementProcess !== "yes" && !a.controlProcess) return { ...binary("controlProcess", "Jak dodržujete emisní limit?",
      project ? "V projektu hledejte, zda je pro dodržení limitu nutné čištění plynu nebo úprava řízení výroby." :
        "V povolení nebo projektu hledejte, zda je pro dodržení limitu nutné čištění odpadního plynu nebo úprava řízení výroby."), options: [
        { value: "yes", label: "Dodržení limitu závisí na čištění nebo řízení výroby" },
        { value: "no", label: "Dodržení limitu na tom nezávisí" },
        yesNo[2]
      ], helpSource: "lawContinuousOther" };
    if (input.operation2027 && a.cementProcess !== "yes" && a.controlProcess === "yes" && !a.continuousPollutant) {
      if (!a.flowGroup27) return list("flowGroup27","Kterou skupinu látek ověřujete?",
        "Příloha č. 4 část B bod 1.7 zákona pracuje s ročním tokem při maximálním projektovaném výkonu.",
        [["common","Prach, SO₂, oxidy dusíku nebo CO"],["other","Chlor, fluor, těkavé organické látky nebo sulfan"]]);
      if (!["common","other"].includes(a.flowGroup27)) return;
      const common = ["dust","so2","nox","co"];
      return list("continuousPollutant","Kterou látku chcete ověřit?", "Porovnávejte každou látku zvlášť.",
        Object.entries(generalLimits).filter(([key]) => common.includes(key) === (a.flowGroup27 === "common")).map(([key,v]) => [key,v.label]));
    }
    if ((a.cementProcess === "yes" || a.controlProcess === "yes") && !a.continuousPollutant)
      return list("continuousPollutant", "Kterou látku chcete ověřit?", "U každé látky rozhoduje její vlastní hmotnostní tok. Další látky posuďte zvlášť.",
        Object.entries(generalLimits).filter(([key]) => a.cementProcess !== "yes" || ["dust", "so2", "nox"].includes(key)).map(([key, value]) => [key, value.label]));
    if (input.operation2027 && (a.continuousPollutant === "outside" || (a.cementProcess === "yes" && a.continuousPollutant === "co"))) return;
    if (a.continuousPollutant && a.continuousPollutant !== "unknown" && !a.continuousFlow)
      return a.cementProcess === "yes" ? amount("continuousFlow", "Jaký je hodinový hmotnostní tok této látky?",
        "Použijte odpovídající údaj pro tuto látku, zdroj a provoz podle dokumentace.", hourly) :
        amount("continuousFlow", "Jaký je roční hmotnostní tok této látky při projektovaném výkonu?",
          "Použijte tok při maximálním projektovaném výkonu a koncentraci odpovídající specifickému emisnímu limitu. Nezadávejte loňské emise." +
          (a.continuousPollutant === "chlorine" ? " Použijte přepočet na Cl." : a.continuousPollutant === "fluorine" ? " Použijte přepočet na F." : ""), annual);
  }
}

export function statutoryContinuous(input: AirCase, a: DutyAnswers, power?: number): Check {
  const code = input.code;
  const review = (text: string, ref: AirSourceRef = "lawMeasureContinuous"): Check => ({
    status: "review", headline: "Nejdřív ověřte povinnost kontinuálního měření", text, sources: ["lawMeasure", ref]
  });
  const clear = (text: string, ref: AirSourceRef = "lawMeasureContinuous"): Check => ({
    status: "clear", headline: "Výsledek kontroly kontinuálního měření", text, sources: [ref, "lawMeasure"]
  });
  const required = (headline: string, text: string, ref: AirSourceRef, items?: Check["items"]): Check => ({
    status: "required", headline, text, sources: ["lawMeasure", ref], items
  });
  if (isWasteCombustion(code)) {
    const conditional = a.wasteException === "none" || a.permit === "missing" ?
      "Základní výčet zahrnuje také HCl, HF a SO₂. Bez uplatnitelné výjimky se měří kontinuálně." :
      "Pro HCl, HF a SO₂ ověřte výjimky podle bodů 4 a 5. Pokud je příslušná výjimka uplatněna, měří se daná látka jednorázově.";
    const intervals = a.stage === "new" || a.wasteAge === "first" ? "Během prvních 12 měsíců čtyřikrát, po jednom měření každé 3 měsíce." : a.wasteAge === "later" ?
      "Dvakrát za kalendářní rok, nejméně jednou za 6 měsíců a ne dříve než 3 měsíce po předchozím měření." :
      "V prvních 12 měsících čtyřikrát, poté dvakrát ročně. Ověřte datum uvedení do provozu.";
    return required("Kontinuální měření při tepelném zpracování odpadu", "Základní kontinuální rozsah zahrnuje NOₓ, CO, TZL a TOC. " + conditional,
      "lawContinuousWaste", [{ label: "Souběžné jednorázové měření", text: "U těžkých kovů, PCDD/PCDF a při příslušné výjimce také u HCl, HF či SO₂: " + intervals },
        { label: "Plánované náběhy a odstávky", text: "Pokud se při nich nespaluje odpad, pro příslušné látky platí samostatný tříletý režim podle § 3 odst. 3 písm. b) bodu 12 vyhlášky." }]);
  }
  if (combustion.has(code)) {
    if (power === undefined) return review("Doplňte příkon jednotlivé jednotky i rozhodný součet.", "lawContinuousCombustion");
    if (power >= 50_000_000) {
      if (a.individualCombustion === "no" && power < 100_000_000)
        return clear("Na základě zadaného příkonu žádná jednotka samostatně nedosahuje 50 MW a součet nedosahuje 100 MW. Ověřte jiné režimy a povolení.", "lawContinuousCombustion");
      if (a.individualCombustion === "no" && a.largeAggregation === "excluded")
        return clear("U bodu 1.2 jste uvedli výjimku potvrzenou úřadem. Pro dotčené látky ověřte náhradní jednorázové měření a podmínky povolení.", "lawContinuousLargeException");
      if (a.individualCombustion !== "yes" && (a.individualCombustion !== "no" || a.largeAggregation !== "included"))
        return review("Prověřte jednotlivou hranici 50 MW a režim sčítání k hranici 100 MW. Důležité je také případné posouzení společného odvodu krajským úřadem.", "lawContinuousCombustion");
      if (power < 100_000_000 && a.backupLarge === "yes" && a.largeHours === "yes" && permitContext(a) === "absent")
        return review("Pro plánovanou zálohu prověřte v řízení podmínky části B bodu 2. Z projektovaných hodin nelze výjimku pro konkrétní provoz potvrdit.", "lawContinuousLargeException");
      if (power < 100_000_000 && a.backupLarge === "yes" && a.largeHours === "yes")
        return clear("Výjimka pro potvrzenou zálohu pod 100 MW s nejvýše 300 hodinami v kalendářním roce se týká bodu 1.1. Ověřte jednorázové měření, příslušné látky a povolení.", "lawContinuousLargeException");
      if (power < 100_000_000 && (a.backupLarge !== "no" && (a.backupLarge !== "yes" || a.largeHours !== "no")))
        return review("Potvrďte režim zdroje a počet hodin v kalendářním roce; hranice pro výjimku je 300 hodin.", "lawContinuousLargeException");
      const gas = input.gasBoiler || a.largeFuel === "yes" || a.fuel === "gas";
      return required("Kontinuální měření velkého spalovacího zdroje", (a.individualCombustion === "yes" ?
        "U potvrzené jednotky s příkonem alespoň 50 MW se provádí kontinuální měření zejména NOₓ a CO. " :
        "U potvrzené skupiny s příkonem alespoň 100 MW se podle bodu 1.2 provádí kontinuální měření zejména NOₓ a CO. ") +
        (gas ? "Při výhradním spalování zemního plynu se tento požadavek nevztahuje na TZL a SO₂." : "Prověřte také TZL a SO₂ a případné výjimky podle použitého paliva."),
        "lawContinuousCombustion");
    }
    return clear("Zadaný příkon nedosahuje hranice 50 MW. Výsledek neřeší jiné jednotky, společný odvod, podmínky povolení ani samostatný režim podle emisního toku.", "lawContinuousCombustion");
  }
  if (code.startsWith("9.")) {
    const solvents = hasSolvents(input, a);
    if (solvents === "no" || solvents === "yes" && a.tocTreatment === "no")
      return clear("Podle zadaných podmínek není splněna podmínka používání rozpouštědel nebo podmínka dosažení limitu TOC čisticím zařízením. Závěr se týká jen bodu 1.4.", "lawContinuousSolvents");
    const toc = num(a.tocFlow);
    if (solvents !== "yes" || a.tocTreatment !== "yes" || toc === undefined)
      return review("Prověříme používání rozpouštědel, zda je splnění limitu závislé na čištění, a projektovaný hodinový tok TOC. Bez těchto údajů nelze určit interval jednorázového měření TOC.", "lawContinuousSolvents");
    return toc > 10_000 ? required("Kontinuální měření TOC", "Zadaný projektovaný hodinový tok TOC překračuje 10 kg/h a limit je dodržován pomocí zařízení ke snižování emisí. Závěr platí pro TOC; jiné látky a výduchy posuďte samostatně.", "lawContinuousSolvents") :
      clear("Projektovaný hodinový tok TOC nepřekračuje 10 kg/h. Jde o výsledek kontroly bodu 1.4, nikoli potvrzení absence jiného požadavku.", "lawContinuousSolvents");
  }
  if (input.operation2027 && (code === "6.21" || code === "6.22") && a.operationRow === secondaryTitaniumDust)
    return clear("U TZL se bod 1.5 vztahuje na hlavní výduch. Pro vedlejší výpust zkontrolujte také další podmínky rozhodnutí.", "lawContinuousTitanium");
  if (code === "6.21" || code === "6.22") return required("Kontinuální měření při výrobě oxidu titaničitého",
    "Prověřte TZL na hlavním výduchu a podle varianty oxidy síry z rozkladu a kalcinace nebo chlor z chloridového procesu. Rozsah výduchů určete podle povolení.", "lawContinuousTitanium");
  const pollutant = generalLimits[a.continuousPollutant as keyof typeof generalLimits];
  if (input.operation2027 && a.cementProcess === "yes" && a.continuousPollutant === "co")
    return clear("Hranice 15 kg/h se netýká CO.", "lawContinuousCement");
  if (a.cementProcess === "yes") {
    const flow = num(a.continuousFlow);
    if (!pollutant || !["dust", "so2", "nox"].includes(a.continuousPollutant ?? "") || flow === undefined)
      return review("Ověřte tok pro každou z látek TZL, SO₂ a NOₓ; povinnost se posuzuje zvlášť.", "lawContinuousCement");
    return flow > 15_000 ? required("Kontinuální měření: " + pollutant.label, "Hodinový hmotnostní tok zvolené látky překračuje 15 kg/h. Tento výsledek se netýká dalších látek.", "lawContinuousCement") :
      clear(pollutant.label + ": tok nepřekračuje 15 kg/h. Závěr platí jen pro vybranou látku a její podmínku.", "lawContinuousCement");
  }
  if (cementCodes.has(code) && a.cementProcess !== "no") return review("Nejdřív upřesněte, zda posuzovaný zdroj vyrábí cement či vápno nebo zpracovává magnezit.", "lawContinuousCement");
  if (a.controlProcess === "no") return clear("Podle odpovědi dosažení limitu nezávisí na čištění ani na zmíněném řízení procesu. Zvláštní režim nebo povolení tím nejsou vyloučeny.", "lawContinuousOther");
  if (input.operation2027 && a.controlProcess === "yes" && a.continuousPollutant === "outside")
    return review("Pro tuto látku nelze použít automatické porovnání ročního toku. Prověřte zejména souhrnný tok organických látek jako TOC a samostatné požadavky povolení.", "lawContinuousOther");
  const flow = num(a.continuousFlow);
  if (a.controlProcess !== "yes" || !pollutant || flow === undefined)
    return review("U ostatních zdrojů záleží na dosažení limitu pomocí čištění či řízení a projektovaném toku konkrétní látky.", "lawContinuousOther");
  return flow > pollutant.limit * 1_000_000 ? required("Kontinuální měření: " + pollutant.label,
    `Projektovaný roční tok překračuje ${pollutant.limit} t/rok a limit je dodržen použitím čištění či řízení procesu. Pro další látky platí vlastní prahy.`, "lawContinuousOther") :
    clear(`${pollutant.label}: tok nepřekračuje ${pollutant.limit} t/rok. Toto porovnání nevylučuje jinou podmínku ani povinnost podle povolení.`, "lawContinuousOther");
}
