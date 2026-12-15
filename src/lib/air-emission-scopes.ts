import type { AirCase, DutyAnswers, DutyCard } from "@/lib/air-operator-rules";
import type { AirSourceRef } from "@/lib/air-regulation-sources";

/** One legally distinct value or obligation, not a rule for the entire source. */
export type AirEmissionScope = {
  id: string;
  substance: string;
  appliesTo: string;
  limit: string;
  method: string;
  detail?: string;
  state: DutyCard["state"];
  sources: readonly AirSourceRef[];
};

export function compositeVocMetric(grams: number) {
  return grams <= 5_000_000 ? 180 : grams <= 20_000_000 ? 140 : grams <= 200_000_000 ? 100 : 80;
}

/**
 * § 3 odst. 3 písm. b) bod 4 uses the design consumption of organic
 * solvents. Annex 5 part II point 9 uses the design consumption of VOC
 * (including styrene) for VOC_E. These inputs are not interchangeable.
 */
export function compositeDefaultSpot(organicSolventGrams: number | undefined) {
  if (organicSolventGrams === undefined) return;
  return organicSolventGrams >= 600_000 && organicSolventGrams <= 20_000_000 ? "threeYears" : "annual";
}

export function compositeDustHasOutlet(a: DutyAnswers) {
  return a.compositeFinish === "yes" &&
    (a.compositeDustOutlet === "separate" || a.compositeDustOutlet === "same" && a.outlet === "yes");
}

function periodSummary(period: DutyCard) {
  if (period.state === "review") return "Doplňte údaje pro způsob a četnost zjišťování.";
  return period.headline + ".";
}

type ScopeEvidence = {
  amount: number | undefined;
  organicSolventGrams: number | undefined;
  sourceVerified: boolean;
  tabular: boolean;
  project: boolean;
  period: DutyCard;
};

export function emissionScopes(source: AirCase, a: DutyAnswers, evidence: ScopeEvidence): AirEmissionScope[] {
  const { amount, organicSolventGrams, sourceVerified, tabular, project, period } = evidence;
  // Only attach quantities to an explicitly applicable current row.
  if (!sourceVerified || amount === undefined) return [];
  if (source.code === "9.19") {
    if (amount < 600_000) return [];
    const rows: AirEmissionScope[] = [
      { id: "compositeToc", substance: "TOC", appliesTo: "Výduch s organickými emisemi", limit: tabular ? "85 mg/m³" : "Použitelnost zatím neurčujeme",
        method: tabular ? periodSummary(period) : "Upřesněte odvod organických emisí a používané látky pro konkrétní výduch.",
        state: tabular ? period.state : "review", sources: ["decreeComposite", ...period.sources] },
      { id: "compositeVoc", substance: "VOCₑ", appliesTo: "Celý posuzovaný zdroj", limit: compositeVocMetric(amount) + " kg/t vstupních surovin s VOC",
        method: "Měrná výrobní emise za celý zdroj.",
        detail: "Jde o hmotnost emisí VOC vztaženou ke spotřebovaným vstupním surovinám s VOC. Hodnota nevyjadřuje koncentraci ve výduchu.",
        state: "rule", sources: ["decreeComposite", "decreeCalculation"] }
    ];
    if (a.compositeFinish !== "no") {
      const dustOutlet = compositeDustHasOutlet(a);
      const dustCheck = compositeDefaultSpot(organicSolventGrams);
      const checkedSpot = a.compositeDustMethod === "default" && dustCheck !== undefined;
      const label = a.compositeDustOutlet === "same" ? "Společný posuzovaný výduch" : "Výduch broušení a řezání kompozitů";
      let method = a.compositeFinish === "yes" ? "Určete, kudy se odvádí prach. Posuďte odsávání, společný výduch nebo emise bez odvádění." :
        "Zjistěte, zda se ve stejném zdroji také brousí nebo řeže. U těchto činností vyhláška uvádí samostatný limit.";
      let state: DutyCard["state"] = "review";
      let detail: string | undefined;
      if (dustOutlet) {
        method = project ? "Pro žádost posuďte režim TZL samostatně, včetně podmínek pro zařízení na snižování prašnosti." :
          "Z rozhodnutí ověřte způsob a četnost zjišťování TZL pro tento výduch. Režim TOC je neurčuje.";
        if (!project && a.compositeDustMethod === "continuous") {
          method = "Podle Vaší odpovědi stanoví povolení kontinuální měření TZL. Ověření měření a kalibraci řešte pro tuto látku podle § 6 odst. 5.";
          state = "permit";
        } else if (!project && a.compositeDustMethod === "individual") {
          method = "Použijte postup pro TZL z platného povolení. Průvodce tento individuální postup nedoplňuje.";
          state = "permit";
        } else if (!project && (a.compositeDustMethod === "parameter" || checkedSpot)) {
          const years = a.compositeDustMethod === "parameter" || dustCheck === "threeYears";
          state = "rule";
          method = years ? "Jednorázové měření jednou za 3 kalendářní roky." :
            "Jednorázové měření jednou za kalendářní rok.";
          detail = (a.compositeDustMethod === "parameter" ? "Platí při splnění obou podmínek § 3 odst. 3 písm. b) bodu 11 pro tento výduch. " :
              "Závěr vychází z projektované spotřeby rozpouštědel, nikoli ze spotřeby VOC. ") +
            (years ? "Další pravidelné měření nejdříve po 18 měsících." : "Další pravidelné měření nejdříve po 6 měsících.");
        } else if (!project && a.compositeDustMethod === "default") {
          method = "Doplňte projektovanou spotřebu organických rozpouštědel. Teprve pak lze zvolit výchozí interval pro TZL.";
        }
      }
      rows.push({ id: "compositeDust", substance: "TZL (prach)", appliesTo: label, limit: dustOutlet ? "3 mg/m³" : "Použitelnost zde zatím neurčujeme",
        method, detail, state, sources: ["decreeComposite", "lawMeasure", "decreePeriods", "decreeMonitoring"] });
    }
    return rows;
  }
  if (!tabular) return [];
  if (source.code === "9.8" || source.code === "9.9") {
    const special = amount > 5_000_000;
    const common = { state: period.state, method: periodSummary(period),
      sources: [source.code === "9.8" ? "decreeCoating" : "decreeWoodCoating", ...period.sources] } satisfies Pick<AirEmissionScope, "state" | "method" | "sources">;
    const rows: AirEmissionScope[] = source.code === "9.9" && special ? [
      { id: "tocDrying", substance: "TOC", appliesTo: "Výduch ze sušení dřevěných povrchů", limit: "50 mg/m³",
        ...common, method: "U sušení ověřte vlastní režim pro daný výduch. Společný odvod s nanášením vyžaduje samostatné posouzení.", state: "review" },
      { id: "tocCoating", substance: "TOC", appliesTo: "Výduch z nanášení na dřevo", limit: "75 mg/m³",
        ...common, method: "U nanášení ověřte vlastní režim pro daný výduch. Výsledek neurčuje režim společného odvodu.", state: "review" }
    ] : [{ id: "toc", substance: "TOC", appliesTo: source.code === "9.8" ? "Posuzovaný výduch lakovny" : "Posuzovaný výduch nátěrů dřeva",
      limit: (special ? "50" : "100") + " mg/m³", ...common }];
    if (special) rows.push({ id: "fugitive", substance: "VOCꜰ", appliesTo: "Emise neodváděné výduchem",
      limit: source.code === "9.9" && amount > 200_000_000 ? "15 %" : "20 %",
      method: "Samostatná bilance fugitivních emisí.",
      detail: "Fugitivní emise posuďte podle přílohy č. 5. Interval měření TOC zde neplatí.",
      state: "rule", sources: [source.code === "9.8" ? "decreeCoating" : "decreeWoodCoating", "decreeCalculation"] });
    return rows;
  }
  return [];
}
