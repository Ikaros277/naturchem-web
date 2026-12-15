import { rowKey } from "@/lib/air-annex-eligibility";
import { permitContext } from "@/lib/air-permit-context";
import type { AirCase, DutyAnswers, DutyQuestion } from "@/lib/air-operator-rules";

export type Annex8PeriodField = "annex8Basis" | "annex8ThermalOutput" | "annex8GlassCapacity";
type Period = "annual" | "threeYears" | "calculate" | "permit" | "review";
type Quantity = "heat" | "glassMelt" | "glassFinish";
type Entry = {
  section: string;
  kind: "annual" | "threeYears" | "calculate" | Quantity;
  scope?: string;
  table?: { headline: string; conditions: "A" | "C"; pollutants: readonly string[] };
};
type Assessment = { kind: Period; note: string };

// Part II of Annex 8 (version 2026-07-01). § 3(6) takes priority over § 3(3).
// A permit-only limit has its own route under § 3(7).
const entries: Readonly<Record<string, Entry>> = {
  "2.5": { section: "1.3", kind: "calculate", scope: "sanační zařízení provozované ex situ",
    table: { headline: "TOC 50 mg/m³", conditions: "C", pollutants: ["toc"] } },
  "3.2": { section: "2.1", kind: "calculate", scope: "rozmrazovna s přímým procesním ohřevem",
    table: { headline: "NOₓ 400 mg/m³ · CO 800 mg/m³", conditions: "A", pollutants: ["nox", "co"] } },
  "3.3": { section: "2.2.1", kind: "threeYears", scope: "třídění nebo jiná studená úprava uhlí",
    table: { headline: "TZL 20 mg/m³", conditions: "C", pollutants: ["dust"] } },
  "4.5": { section: "3.4.2", kind: "heat", scope: "ohřívací pece a pece na tepelné zpracování v kovárnách; tabulkové limity platí od celkového jmenovitého tepelného příkonu 1 MW" },
  "4.6.1": { section: "3.5.1", kind: "calculate" },
  "4.6.2": { section: "3.5.2", kind: "heat", scope: "spalovací jednotky žíhacích nebo sušicích pecí" },
  "4.8.1": { section: "3.7.1", kind: "calculate" },
  "5.1.1": { section: "4.1.1", kind: "threeYears" },
  "5.3": { section: "4.2.1 nebo 4.2.2", kind: "glassMelt" },
  "5.5": { section: "4.2.4", kind: "threeYears", scope: "zpracování či zušlechťování skla pro látku, na kterou se vztahují i poznámky k tabulce" },
  "5.6": { section: "4.2.5", kind: "glassFinish", scope: "výduch odvádějící fluorovodík z chemického leštění skla",
    table: { headline: "HF 5 mg/m³", conditions: "C", pollutants: ["fluorine"] } },
  "6.11": { section: "5.2.1", kind: "calculate", scope: "odpadní plyn z elektrolýzy a katalytické oxidace při výrobě chloru",
    table: { headline: "Cl₂ 3 mg/m³", conditions: "A", pollutants: ["chlorine"] } },
  "7.17": { section: "6.15", kind: "calculate" }
};

function entryFor(input: AirCase, a: DutyAnswers): Entry | undefined {
  if (input.code !== "4.12") return entries[input.code];
  const lower = input.annexRow === undefined ? a.annexVariant === "0" : rowKey(input.annexRow) === "4.12:1";
  if (lower) return { section: "3.8.1", kind: "threeYears",
    scope: "odpovídající povrchová úprava bez nanášení nátěrových hmot. Ověřte poznámky k jednotlivým látkám a lázním" };
  const upper = input.annexRow === undefined ? a.annexVariant === "1" : rowKey(input.annexRow) === "4.12:2";
  if (upper) return { section: "3.8.2", kind: "annual",
    scope: "odpovídající povrchová úprava s celkovým projektovaným objemem lázní nad 30 m³, bez oplachu. Ověřte poznámky k jednotlivým látkám a lázním" };
}

function matchesPollutant(entry: Entry, a: DutyAnswers) {
  return !entry.table || !a.continuousPollutant || entry.table.pollutants.includes(a.continuousPollutant);
}

function positive(raw: string | undefined) {
  if (!raw || !/^\d+$/.test(raw)) return;
  const value = Number(raw);
  if (Number.isSafeInteger(value) && value > 0) return value;
}

export function annex8PeriodQuestion(input: AirCase, a: DutyAnswers): DutyQuestion | undefined {
  const project = permitContext(a) === "absent";
  const entry = entryFor(input, a);
  if (!entry) return;
  if (!a.annex8Basis) return {
    field: "annex8Basis",
    title: input.code === "5.6" ? "Posuzujete emise fluorovodíku z chemického leštění?" :
      project ? "Platí pro technologii výchozí limit z vyhlášky?" : "Kde najdete limit pro tuto látku a výduch?",
    help: (project ? `Porovnejte látku a výduch z projektu s přílohou č. 8, částí II, bodem ${entry.section}.` :
      `Posuzujte jen jednu látku a jeden výduch. Porovnejte povolení s přílohou č. 8, částí II, bodem ${entry.section}.`) +
      (entry.scope ? " Rozsah ustanovení: " + entry.scope + "." : " Zkontrolujte také podmínky a poznámky u příslušné tabulky."),
    options: [
      { value: "decree", label: input.code === "5.6" ? "Ano, posuzuji výduch s HF z chemického leštění" :
        "Na tento výduch a látku se vztahuje specifický limit z uvedeného bodu vyhlášky" },
      ...(project ? [] : [{ value: "permitOnly", label: "Specifický limit stanoví jen naše povolení" }]),
      { value: "unknown", label: "Jiný případ nebo nevím" }
    ],
    helpSource: "decreeOtherLimits"
  };
  if (a.annex8Basis !== "decree" || !matchesPollutant(entry, a)) return;
  if (entry.kind === "heat" && !a.annex8ThermalOutput) return {
    field: "annex8ThermalOutput",
    title: "Jaký je projektovaný tepelný výkon pece?",
    help: "Pro četnost měření je rozhodný výkon z projektové dokumentace. Jmenovitý tepelný příkon paliva je jiný údaj.",
    units: [{ label: "MW", decimals: 6 }, { label: "kW", decimals: 3 }]
  };
  if ((entry.kind === "glassMelt" || entry.kind === "glassFinish") && !a.annex8GlassCapacity) return {
    field: "annex8GlassCapacity",
    title: entry.kind === "glassMelt" ? "Jaká je projektovaná kapacita tavení?" : "Jaká je projektovaná roční kapacita hotových výrobků?",
    help: entry.kind === "glassMelt" ? "Zadejte celkovou projektovanou kapacitu tavení za rok, nikoli skutečnou produkci." :
      "Zadejte roční projektovanou kapacitu hotových výrobků, nikoli množství vstupní suroviny.",
    units: [{ label: "t/rok", decimals: 6 }, { label: "kg/rok", decimals: 3 }]
  };
}

export function annex8Period(input: AirCase, a: DutyAnswers): Assessment | undefined {
  const entry = entryFor(input, a);
  if (!entry) return;
  if (a.annex8Basis === "permitOnly" && a.permit !== "missing") return { kind: "permit",
    note: "Pro limit stanovený pouze v povolení určuje § 3 odst. 7 způsob, podmínky a interval podle rozhodnutí krajského úřadu." };
  if (a.annex8Basis !== "decree" || !matchesPollutant(entry, a)) return { kind: "review",
    note: (permitContext(a) === "absent" ? "Porovnejte látku a výduch z projektu s přílohou č. 8." :
      "Ověřte látku, výduch a použitelný limit v příloze č. 8 nebo v povolení.") +
      " Technická podmínka či povinnost z přílohy č. 4 zákona může mít vlastní režim." };

  const note = (section: string) => "Výchozí pravidlo pro potvrzenou látku a výduch v části II přílohy č. 8, bodu " + section + ".";
  if (entry.kind === "heat") {
    const output = positive(a.annex8ThermalOutput);
    if (output === undefined) return { kind: "review", note: "Doplňte projektovaný tepelný výkon. Jmenovitý tepelný příkon jej v této větvi nenahrazuje." };
    const min = input.code === "4.5" ? 1_000_000 : 300_000;
    return {
      kind: output >= min && output <= 5_000_000 ? "threeYears" : "annual",
      note: note(entry.section) + " Tříletá výjimka podle § 3 odst. 3 písm. b) bodu 7 je vázána na projektovaný tepelný výkon."
    };
  }
  if (entry.kind === "glassMelt" || entry.kind === "glassFinish") {
    const capacity = positive(a.annex8GlassCapacity);
    if (capacity === undefined) return { kind: "review", note: "Doplňte příslušnou projektovanou roční kapacitu. Bez ní nelze zvolit režim." };
    if (entry.kind === "glassMelt") return capacity <= 150_000_000
      ? { kind: "threeYears", note: note("4.2.2") + " Hranice 150 t tavení za rok je včetně." }
      : { kind: "annual", note: note("4.2.1") + " Tříletý režim pro tavby do 150 t/rok se neuplatní." };
    return capacity <= 50_000_000
      ? { kind: "calculate", note: note(entry.section) + " Projektovaná kapacita dosahuje nejvýše 50 t hotových výrobků za rok." }
      : { kind: "threeYears", note: note(entry.section) + " Projektovaná kapacita je nad 50 t hotových výrobků za rok." };
  }
  return { kind: entry.kind, note: note(entry.section) };
}

export function annex8Limit(input: AirCase, a: DutyAnswers) {
  const entry = entryFor(input, a);
  if (!entry?.table || a.annex8Basis !== "decree" || !matchesPollutant(entry, a)) return;
  return {
    headline: entry.table.headline,
    text: `Tabulkové hodnoty přílohy č. 8 části II bodu ${entry.section}; vztažné podmínky ${entry.table.conditions}. Rozsah: ${entry.scope}. Ověřte další látky a výduchy.` +
      (permitContext(a) === "absent" ? " Tento řádek popisuje výchozí požadavek pro projekt." : " Prověřte i případné přísnější podmínky povolení.")
  };
}
