import { rowKey } from "@/lib/air-annex-eligibility";
import { permitContext } from "@/lib/air-permit-context";
import type { AirCase, DutyAnswers, DutyQuestion } from "@/lib/air-operator-rules";

import { industry } from "./air-industry-2027";
export type Annex8PeriodField = "annex8Basis" | "annex8ThermalOutput" | "annex8GlassCapacity" | "operationRow" | "operationGroup";
type Period = "annual" | "threeYears" | "calculate" | "permit" | "review";
type Quantity = "heat" | "glassMelt" | "glassFinish";
type Entry = {
  section: string;
  kind: "annual" | "threeYears" | "calculate" | Quantity;
  scope?: string;
  table?: { headline: string; conditions: "A" | "B" | "C"; pollutants: readonly string[] };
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

// Annex 8, part II. Each option represents a single applicable row, not
// a blanket concentration for the entire code. Variant order follows Annex 2.
export type Operation = {
  section: string; conditions: "A" | "B" | "C"; kind: "annual" | "threeYears" | "calculate" | "heat";
  help: string;
  rows: [key: string, process: string, pollutant: string, limit: string, condition?: "A" | "B" | "C"][];
};
const operations: Record<string, Operation> = {
  ...industry,
  "2.8": {
    section: "1.6", conditions: "B", kind: "annual",
    help: "Při sušení čistírenských kalů se limit prachu z této tabulky neuplatní.",
    rows: [
      ["sludge", "Sušení čistírenských kalů", "toc", "TOC 50"],
      ["glass", "Sušení znečištěného skla nebo opalování znečištěných kovů či skla", "toc", "TOC 50"],
      ["dust", "Sušení znečištěného skla nebo opalování znečištěných kovů či skla", "dust", "TZL 20"]
    ]
  },
  "2.9": {
    section: "1.7", conditions: "C", kind: "annual",
    help: "Mechanické zpracování elektroodpadu s celkovou projektovanou kapacitou od 50 tun denně.",
    rows: [
      ["vent", "Odvětrání vnitřního prostoru mletí a drcení elektromateriálu", "dust", "TZL 5"],
      ["process", "Ostatní výduchy s emisemi prachu", "dust", "TZL 10"],
      ["volatile", "Elektroodpad obsahující těkavou organickou látku", "toc", "TOC 50"]
    ]
  },
  "4.6.1": {
    section: "3.5.1", conditions: "A", kind: "calculate",
    help: "U slévárny železných kovů vycházejte z celkové projektované výrobní kapacity. Limit TOC pro výrobu forem a jader se v roce 2027 ještě nepoužije.",
    rows: [
      ["small", "Nejvýše 20 tun denně", "dust", "TZL 100"],
      ["large", "Více než 20 tun denně", "dust", "TZL 20"]
    ]
  },
  "4.7": {
    section: "3.6.1", conditions: "A", kind: "annual",
    help: "Rozhoduje účel zpracování rudy neželezného kovu.",
    rows: [
      ["lead", "Získávání olova", "dust", "TZL 10"],
      ["other", "Získávání jiného kovu", "dust", "TZL 50"]
    ]
  },
  "4.8.1": {
    section: "3.7.1", conditions: "A", kind: "calculate",
    help: "U sléváren neželezných kovů vycházejte z celkové projektované kapacity tavení. Při spalování výhradně zemního plynu v peci se uvedený limit SO₂ nepoužije.",
    rows: [
      ["large", "Slévárna nad 4 tuny tavení denně", "dust", "TZL 20"],
      ["small", "Ostatní uzly mimo tyto slévárny", "dust", "TZL 50"],
      ["sulfur", "Spalovací proces mimo pece výhradně na zemní plyn", "so2", "SO₂ 400"],
      ["oxide", "Spalovací proces", "nox", "NOₓ 400"],
      ["carbon", "Spalovací proces", "co", "CO 800"]
    ]
  },
  "4.12:0": {
    section: "3.8.1", conditions: "C", kind: "threeYears",
    help: "Mimo nanášení nátěrů. U kyselin ověřte alespoň 1 m³ u jednotlivé lázně a celkem nejvýše 30 m³ bez oplachu.",
    rows: [
      ["dry", "Suchá úprava bez lázní a bez vodného prostředí", "dust", "TZL 20"],
      ["nitric", "Kyselina dusičná v zařízení pro kontinuální provoz", "nox", "NOₓ 1500"],
      ["hcl", "Použití kyseliny chlorovodíkové", "chlorine", "HCl 10"]
    ]
  },
  "4.12:1": {
    section: "3.8.2", conditions: "B", kind: "annual",
    help: "Lázně s projektovaným objemem celkem nad 30 m³ bez oplachu. U kyseliny sírové ověřte samostatně také limit H₂SO₄ 2 mg/m³.",
    rows: [
      ["sulfur", "Použití kyseliny sírové", "so2", "SO₂ 20"],
      ["sulfurAcid", "Použití kyseliny sírové", "outside", "H₂SO₄ 2"],
      ["nitric", "Použití kyseliny dusičné", "nox", "NOₓ 650"],
      ["hcl", "Použití kyseliny chlorovodíkové", "chlorine", "HCl 10"],
      ["hf", "Použití kyseliny fluorovodíkové", "fluorine", "HF 5"]
    ]
  },
  "7.17": {
    section: "6.15", conditions: "A", kind: "calculate",
    help: "Regenerace nebo aktivace katalyzátorů, referenční obsah kyslíku 17 %.",
    rows: [
      ["dust", "Regenerace nebo aktivace katalyzátorů", "dust", "TZL 50"],
      ["so2", "Regenerace nebo aktivace katalyzátorů", "so2", "SO₂ 1700"],
      ["nox", "Regenerace nebo aktivace katalyzátorů", "nox", "NOₓ 700"]
    ]
  },
  "7.18": {
    section: "6.16", conditions: "C", kind: "annual",
    help: "Celková projektovaná kapacita musí dosahovat nejméně 10 000 hl bezvodého lihu za rok.",
    rows: [
      ["grain", "Drcení a skladování obilí", "dust", "TZL 10"],
      ["ethanol", "Výroba ethanolu", "toc", "TOC 50"],
      ["stillage", "Zpracování lihovarských výpalků", "toc", "TOC 25"]
    ]
  }
};

export function operationTable(code: string, a: DutyAnswers): Operation | undefined {
  let key = code === "4.12" ? code + ":" + a.annexVariant : code;
  if (code === "5.3") {
    const capacity = positive(a.annex8GlassCapacity);
    if (!capacity) return;
    key = capacity <= 150_000_000 ? "5.3:small" : "5.3:large";
  }
  if (!Object.hasOwn(operations, key)) return;
  const table = operations[key];
  if (table.rows.length <= 5 || !a.operationGroup) return table;
  return { ...table, rows: operationGroups(table).find(g => g.value === a.operationGroup)?.rows ?? [] };
}

function operationGroups(table: Operation) {
  const labels: Record<string, string[]> = {
    "2.4.1": ["Prach a oxidy síry, dusíku a uhlíku", "Sulfan a amoniak"],
    "4.2.1": ["Prach a SO₂", "NOₓ bez čeření dusičnany", "NOₓ při čeření dusičnany", "CO, kovy a selen", "HF a HCl"],
    "4.2.3": ["Prach a oxid siřičitý", "Oxidy dusíku a VOC"],
    "5.1.2": ["Vlákna za čištěním a ACN polymery", "Zvlákňování a ABS"],
    "5.2.8": ["Prach a oxidy síry a dusíku", "Amoniak, HCl a HF"]
  };
  if (table.section === "4.2.1") {
    const sets = [[0,1,2,3],[4,6,8],[5,7,9],[10,11,12,13],[14,15]];
    return sets.map((indices, i) => ({ value: String(i), label: labels[table.section][i], rows: indices.map(n => table.rows[n]) }));
  }
  return labels[table.section].map((label,i) => ({ value: String(i), label, rows: table.rows.slice(i * 4, i * 4 + 4) }));
}

export function operationQuestion(table: Operation): DutyQuestion {
  if (table.rows.length > 5) return {
    field: "operationGroup", title: "Kterou část tabulky potřebujete?", help: table.help,
    options: [...operationGroups(table).map(({value,label}) => ({value,label})), { value:"unknown", label:"Nevím nebo jiná možnost" }],
    helpSource: "decreeOtherLimits"
  };
  return {
    field: "operationRow", title: "Kterou činnost a látku posuzujete?",
    help: table.help + " Vyberte jednu látku a jeden výduch. Pokud podmínky nesplňujete, zvolte poslední možnost.",
    options: [...table.rows.map(([value, label, , limit]) =>
      ({ value, label: [label, limit.split(" ")[0]].filter(Boolean).join(" – ") })),
      { value: "unknown", label: "Jiná kombinace nebo si nejsem jistý zařazením" }],
    helpSource: "decreeOtherLimits"
  };
}

function entryFor(input: AirCase, a: DutyAnswers): Entry | undefined {
  const table = input.operation2027 && operationTable(input.code, a);
  if (table) {
    const row = table.rows.find(([id]) => id === a.operationRow);
    if (!row) return;
    return {
      section: table.section, kind: table.kind, scope: [row[1], table.help.replace(/\.$/, "")].filter(Boolean).join(". "),
      table: { conditions: row[4] ?? table.conditions, pollutants: [row[2]], headline: row[3] + (/\d$/.test(row[3]) ? " mg/m³" : "") }
    };
  }
  return existingEntry(input, a);
}

function existingEntry(input: AirCase, a: DutyAnswers): Entry | undefined {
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
      "Prověříme látku, výduch a použitelný limit v příloze č. 8 nebo v povolení.") +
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
  const meaning = {
    A: "suchý plyn za normálních stavových podmínek",
    B: "vlhký plyn za normálních stavových podmínek",
    C: "odpadní plyn za obvyklých provozních podmínek"
  }[entry.table.conditions];
  return {
    headline: entry.table.headline,
    text: `Tabulkové hodnoty přílohy č. 8 části II bodu ${entry.section}; vztažné podmínky ${entry.table.conditions}${input.operation2027 ? " (" + meaning + ")" : ""}. Rozsah: ${entry.scope}. Ověřte další látky a výduchy.` +
      (permitContext(a) === "absent" ? " Tento řádek popisuje výchozí požadavek pro projekt." : " Prověřte i případné přísnější podmínky povolení.")
  };
}
