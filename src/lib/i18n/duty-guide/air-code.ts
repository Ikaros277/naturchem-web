import titles from "./air-titles.json";
import { annexRowsFor, annexSourceRows, knownSourceCode } from "@/lib/air-source-codes";
import { eligibilityQuestion, evaluateEligibility } from "@/lib/air-annex-eligibility";
import type { AirCase, DutyAnswers } from "@/lib/air-operator-rules";
import type { Language } from "./air-screen";

type Pair = readonly [string, string];
const lookup: Record<string, string[]> = titles;
const bands: Record<string, Pair> = {
  "4.4": ["≤ 10 t/h", "> 10 t/h"], "4.12": ["1–30 m³", "> 30 m³"],
  "5.10": ["5–75 t/d", "> 75 t/d"], "6.20": ["≤ 10 t/a", "≥ 10 t/a"],
  "7.11": ["1–10 t/d", "≥ 10 t/d"], "7.12": ["≤ 12 t/d", "> 12 t/d"]
};
const metrics: Record<string, Pair> = {
  thermal: ["Total rated thermal input", "Gesamte Feuerungswärmeleistung"],
  electric: ["Total electrical input", "Gesamte elektrische Leistungsaufnahme"],
  dailyMass: ["Design capacity per day", "Auslegungskapazität pro Tag"],
  dailyIntake: ["Daily waste intake", "Tägliche Abfallannahme"],
  hourlyMass: ["Hourly design capacity", "Stündliche Auslegungskapazität"],
  annualMass: ["Annual design capacity", "Jährliche Auslegungskapazität"],
  landfillMass: ["Total landfill design capacity", "Gesamte Auslegungskapazität der Deponie"],
  pile: ["Design capacity per batch", "Auslegungskapazität je Ansatz"],
  dailyVolume: ["Design volume per day", "Auslegungsvolumen pro Tag"],
  waterVolume: ["Groundwater treatment design flow", "Auslegungsdurchfluss der Grundwasserreinigung"],
  annualVolume: ["Annual raw material volume at design capacity", "Jährlicher Rohstoffeinsatz laut Planung"],
  annualTurnover: ["Annual tank throughput", "Jährlicher Tankdurchsatz"],
  annualHandling: ["Annual volume handled", "Jährliches Umschlagvolumen"],
  storage: ["Storage volume", "Lagervolumen"],
  bath: ["Total design bath volume excluding rinsing", "Gesamtes Auslegungsvolumen der Bäder ohne Spülbäder"],
  milk: ["Average daily milk intake over a year", "Tägliche Milchannahme im Jahresmittel"],
  alcohol: ["Annual design output of anhydrous alcohol", "Geplante Jahreskapazität an wasserfreiem Alkohol"],
  ammonia: ["Annual ammonia emissions at design capacity", "Ammoniakemissionen pro Jahr bei Auslegungskapazität"],
  solvent: ["Design consumption of organic solvents", "Ausgelegter Verbrauch organischer Lösemittel"],
  voc: ["Design VOC consumption including styrene", "Ausgelegter VOC-Verbrauch einschließlich Styrol"],
  vocCapacity: ["Design capacity in VOC per year", "Auslegungskapazität in VOC pro Jahr"],
  eq: ["Design population equivalent", "Ausbaugröße in Einwohnerwerten"],
  area: ["Total designated open area for bulk storage and handling, excluding packaged goods", "Gesamte offene Schüttgutlager- und Umschlagfläche ohne verpackte Ware"],
  legalEmissions: ["Calculated annual emissions under § 4a(3), not last year’s reported emissions", "Berechnete Jahresemissionen nach § 4a Abs. 3, nicht gemeldete Vorjahresemissionen"]
};
const choices: Record<string, Pair> = {
  single: ["One independent process", "Ein eigenständiges Verfahren"],
  verifiedTotal: ["A group already checked for aggregation under § 4b", "Eine bereits nach § 4b geprüfte Anlagengruppe"],
  multiple: ["Several units, aggregation unclear", "Mehrere Anlagen, Zusammenrechnung unklar"],
  clear: ["Yes, the exclusions have been checked", "Ja, die Ausschlüsse wurden geprüft"],
  other: ["No", "Nein"], unknown: ["I’m not sure", "Ich bin mir nicht sicher"],
  issued: ["Permit under code 13 issued", "Genehmigung nach Code 13 erteilt"],
  requested: ["Application pending", "Antrag noch in Bearbeitung"],
  no: ["No application submitted", "Kein Antrag gestellt"],
  cmr: ["Carcinogenic, mutagenic or reprotoxic VOCs", "Krebserzeugende, erbgutverändernde oder fortpflanzungsgefährdende VOC"],
  halo: ["Halogenated VOCs in this category", "Halogenierte VOC dieser Kategorie"],
  mixed: ["Several groups; consumption not allocated", "Mehrere Gruppen, Verbrauch nicht zugeordnet"],
  repair: ["Vehicle refinishing during repairs", "Fahrzeugreparaturlackierung"],
  new: ["Coating new vehicles", "Lackierung neuer Fahrzeuge"],
  bath: ["Yes", "Ja"], noBath: ["No baths", "Keine Bäder"]
};

export function codeChoices(raw: string, locale: Language) {
  const code = knownSourceCode(raw);
  if (!code) return [];
  const n = locale === "en" ? 0 : 1;
  const rows = annexRowsFor(code);
  return rows.map((row,i) => {
    const suffix = code === "6.5" ? [
      ["Production or processing not listed elsewhere", "Nicht anderweitig erfasste Herstellung oder Verarbeitung"],
      ["Laser or hot-wire cutting", "Laser- oder Heißdrahtschneiden"]
    ][i][n] : rows.length === 1 ? "" :
      (bands[code] ?? ["0.3–5 MW", "> 5 MW"])[i] + (code === "4.12" && !i ? [" or no bath"," oder ohne Bad"][n] : "");
    const label = [lookup[code][n], suffix].filter(Boolean).join(": ");
    return { label, code, annexRow: annexSourceRows.indexOf(row), basis: "candidate" as const };
  });
}

export function checkCode(source: AirCase, a: DutyAnswers, locale: Language) {
  const q = eligibilityQuestion(source, a);
  const n = locale === "en" ? 0 : 1;
  const code = source.code;
  if (!q) {
    const status = evaluateEligibility(source,a)?.status ?? "unknown";
    const notes: Record<typeof status, Pair> = {
      confirmed: ["The information matches the selected entry provisionally. The regional authority determines the classification in the proceedings. Check the permit before applying limits.", "Die Angaben passen vorläufig zum gewählten Eintrag. Die Regionalbehörde entscheidet im Verfahren über die Einstufung. Prüfen Sie die Genehmigung vor Anwendung von Grenzwerten."],
      overlap: ["Two entries include this exact boundary. Ask the regional authority which conditions apply before using either row.", "Zwei Einträge schließen diesen Grenzwert ein. Klären Sie die anzuwendenden Bedingungen mit der Regionalbehörde, bevor Sie eine Zeile zugrunde legen."],
      unknown: ["The available information is insufficient. We can check the classification using the technical description, capacity and layout.", "Die Angaben reichen nicht aus. Wir können die Einstufung anhand von Verfahrensbeschreibung, Kapazität und Anlagenplan prüfen."],
      outside: ["The selected entry does not fit. Check other entries and aggregation before ruling out a listed source.", "Der gewählte Eintrag passt nicht. Prüfen Sie weitere Einträge und die Zusammenrechnung, bevor Sie eine gelistete Quelle ausschließen."]
    };
    return { status, text: code === "13" && a.eligibilityVariant === "requested" ?
      ["An application is not a permit. Wait for the regional authority’s decision and clarify operating conditions.", "Ein Antrag ist keine Genehmigung. Warten Sie die Entscheidung der Regionalbehörde ab und klären Sie die Betriebsbedingungen."][n] : notes[status][n] };
  }
  const questions: Record<string, Pair> = {
    eligibilityScope: ["Do you know which units must be assessed together?", "Wissen Sie, welche Anlagen gemeinsam zu beurteilen sind?"],
    eligibilityOtherCode: code === "12.1" ?
      ["Is this an open storage area outside a construction site with no other applicable code?", "Liegt die offene Lagerfläche außerhalb einer Baustelle und ist kein anderer Code anwendbar?"] :
      code === "13" ? ["Have all other entries been ruled out?", "Sind alle anderen Einträge ausgeschlossen?"] :
      ["Have you ruled out all other codes including combustion types 1.1–1.4?", "Sind andere Codes einschließlich der Feuerungstypen 1.1–1.4 ausgeschlossen?"],
    eligibilityVariant: code === "13" ?
      ["Have you applied for an operating permit under § 11(2)(c)?", "Haben Sie eine Betriebsgenehmigung nach § 11 Abs. 2 Buchst. c beantragt?"] :
      code === "9.5" ? ["How are the VOCs classified in the safety data sheets?", "Wie sind die VOC laut Sicherheitsdatenblättern eingestuft?"] :
      code === "9.10" ? ["Which vehicles are coated?", "Welche Fahrzeuge werden lackiert?"] :
      ["Does the surface treatment use baths?", "Werden bei der Oberflächenbehandlung Bäder verwendet?"]
  };
  return {
    field: q.field, title: (q.units ? metrics[q.field.slice("eligibility:".length)] : questions[q.field])[n],
    options: q.options?.map(o => ({ value: o.value, label: choices[o.value][n] })),
    units: q.units?.map(u => ({ ...u, label: u.label.replace("/rok", n ? "/Jahr" : "/year")
      .replace("/den", n ? "/Tag" : "/day").replace("EO", n ? "EW" : "PE") }))
  };
}
