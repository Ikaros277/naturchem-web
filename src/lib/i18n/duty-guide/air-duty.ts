import type { Language } from "./air-screen";
import type { DutyCard, DutyQuestion } from "@/lib/air-operator-rules";
import unlisted from "./air-unlisted.json";
import common from "./air-duty.json";
import current from "./air-duty-current.json";
import flow from "./air-duty-flow.json";
import pollutants from "./air-duty-pollutants.json";
import transition from "./air-duty-transition.json";
import unknowns from "./air-duty-unknowns.json";
import capacity from "./air-duty-capacity.json";
import solvents from "./air-duty-solvents.json";
import materials from "./air-duty-materials.json";
import exceptions from "./air-duty-exceptions.json";
import coatings from "./air-duty-coatings.json";
import outlets from "./air-duty-outlets.json";
import operations from "./air-duty-operations.json";
import parameters from "./air-duty-parameters.json";
import methods from "./air-duty-methods.json";
import boundaries from "./air-duty-boundaries.json";
import technical from "./air-duty-technical.json";
import other from "./air-duty-other.json";
import industry from "./air-duty-industry.json";
import scope from "./air-duty-scope.json";
import options from "./air-duty-options.json";
import variants from "./air-duty-variants.json";
import plant from "./air-duty-plant.json";
import process from "./air-duty-process.json";

const norm = (value:string) => value.trim().replace(/\s+/gu, " ");
const phrases = new Map(Object.entries({...common, ...current, ...flow, ...pollutants, ...transition, ...unknowns, ...capacity, ...solvents, ...materials, ...exceptions, ...coatings, ...outlets, ...operations, ...parameters, ...methods, ...boundaries, ...technical, ...other, ...industry, ...scope, ...options, ...variants, ...plant, ...process, ...unlisted}).map(([key, pair]) => [norm(key), pair]));
export function translateDuty(input:string, locale:Language): string | undefined {
  const s = norm(input);
  const n = locale === "en" ? 0 : 1;
  if (!s || /^(?:kW|MW|W|t|kg|m³|kg\/h|g\/h|t\/h|m³\/h|kWₜ|l)$/.test(s)) return s;
  if (s === "m³/rok") return ["m³/year","m³/Jahr"][n];
  const permit = /^Co vyhledat v povolení pro kód (\d+(?:\.\d+)*)$/.exec(s);
  if (permit) return ["What to look for in the permit for code ","Angaben in der Genehmigung für Code "][n]+permit[1];
  const code = /^Kód (\d+(?:\.\d+)*) – ověřte zařazení v rozhodnutí$/.exec(s);
  if (code) return "Code " + code[1] + [" – check the classification in the decision", " – Einstufung im Bescheid prüfen"][n];
  const asOf = /^Pravidla k datu (\d{1,2})\. (\d{1,2})\. (\d{4})$/.exec(s);
  if (asOf) return ["Rules as at ", "Vorschriften am "][n]+[asOf[3],asOf[2].padStart(2,"0"),asOf[1].padStart(2,"0")].join("-");
  const date = /Hodnota je určena k (\d{1,2})\. (\d{1,2})\. (2026|2027)\./.exec(s);
  if (date) {
    const base=phrases.get(s.replace(date[0],"Hodnota je určena k 1. 1. 2027."))?.[n];
    const reference=["1 January 2027","1. Januar 2027"][n];
    if (base?.includes(reference)) return base.replace(reference,[date[3],date[2].padStart(2,"0"),date[1].padStart(2,"0")].join("-"));
  }
  const six = "Výchozí interval. Další pravidelné měření nejdříve po 6 měsících od předchozího podle § 3 odst. 4 písm. a). Ověřte zjišťované látky a povolení.";
  const eighteen = "Výchozí interval. Další pravidelné měření nejdříve po 18 měsících od předchozího jednorázového měření. Ověřte rozhodné látky a povolení.";
  if (s===six) return ["Standard interval. Allow at least 6 months since the previous measurement under Section 3(4)(a). Check pollutants and permit.","Regelturnus. Halten Sie nach § 3 Abs. 4 Buchst. a mindestens 6 Monate Abstand zur vorherigen Messung ein. Prüfen Sie Stoffe und Genehmigung."][n];
  if (s===eighteen) return ["Standard interval. Allow at least 18 months since the previous periodic measurement. Check pollutants and permit.","Regelturnus. Halten Sie mindestens 18 Monate Abstand zur vorherigen Einzelmessung ein. Prüfen Sie Stoffe und Genehmigung."][n];
  const period = /^(.+) Výchozí pravidlo pro potvrzenou látku a výduch v části II přílohy č\. 8, bodu (\d+(?:\.\d+)*)\.(?: (.*))?$/.exec(s);
  if (period) {
    const lead = translateDuty(period[1], locale);
    const tail = new Map([
      ["Tříletá výjimka podle § 3 odst. 3 písm. b) bodu 7 je vázána na projektovaný tepelný výkon.",["The three-year exception under Section 3(3)(b), point 7 depends on design thermal output.","Die Dreijahresausnahme nach § 3 Abs. 3 Buchst. b Nr. 7 hängt von der ausgelegten Wärmeleistung ab."]],
      ["Hranice 150 t tavení za rok je včetně.",["The threshold includes 150 t melted per year.","Die Schwelle schließt 150 t Schmelzmenge pro Jahr ein."]],
      ["Projektovaná kapacita dosahuje nejvýše 50 t hotových výrobků za rok.",["Design capacity is at most 50 t of finished products per year.","Die Auslegungskapazität beträgt höchstens 50 t Fertigprodukte jährlich."]]
    ]).get(period[3])?.[n];
    if (lead && (!period[3] || tail)) return lead+[" Default rule for the confirmed pollutant and outlet in Annex 8, Part II, point "," Grundregel für den bestätigten Stoff und die Austrittsstelle nach Anlage 8 Teil II Nr. "][n]+period[2]+"."+(tail?" "+tail:"");
  }
  const choice = /^(.+) Vyberte jednu látku a jeden výduch\. Pokud podmínky nesplňujete, zvolte poslední možnost\.$/.exec(s);
  if (choice && phrases.has(choice[1])) return phrases.get(choice[1])?.[n]+[" Select one pollutant and outlet. If the conditions do not apply, choose the last option."," Wählen Sie einen Stoff und eine Austrittsstelle. Treffen die Bedingungen nicht zu, wählen Sie die letzte Option."][n];
  const tip = " Pokud limit stanoví jen povolení, najdete tam i způsob a interval měření.";
  if (s.endsWith(tip)) {
    const scope = phrases.get(s.slice(0,-tip.length))?.[n];
    if (scope) return scope+[" If only the permit sets the limit, check it for the measurement method and interval too."," Legt nur die Genehmigung den Grenzwert fest, finden Sie dort auch Messverfahren und Turnus."][n];
  }
  const annex = /^Příloha č\. 8, část II, bod ([\d.]+)$/.exec(s);
  if (annex) return ["Annex 8, Part II, point ","Anlage 8 Teil II Nr. "][n]+annex[1];
  const help = /^Posuzujte jen jednu látku a jeden výduch\. Porovnejte povolení s přílohou č\. 8, částí II, bodem ([\d.]+)\. Rozsah ustanovení: (.+)$/.exec(s);
  if (help) {
    const scope = phrases.get(help[2])?.[n];
    if (scope) return ["Assess one pollutant and outlet at a time. Compare the permit with Annex 8, Part II, point ","Prüfen Sie jeweils einen Stoff und eine Austrittsstelle. Vergleichen Sie die Genehmigung mit Anlage 8 Teil II Nr. "][n]+help[1]+". "+scope;
  }
  const table = /^Tabulkové hodnoty přílohy č\. 8 části II bodu ([\d.]+); vztažné podmínky ([ABC](?: \([^)]+\))?)\. Rozsah: (.+) Ověřte další látky a výduchy\. Prověřte i případné přísnější podmínky povolení\.$/.exec(s);
  if (table) {
    const scope = phrases.get(table[3])?.[n];
    const condition = new Map([
      ["A (suchý plyn za normálních stavových podmínek)",["A (dry gas at normal conditions)","A (trockenes Gas im Normzustand)"]],
      ["B (vlhký plyn za normálních stavových podmínek)",["B (wet gas at normal conditions)","B (feuchtes Gas im Normzustand)"]],
      ["C (odpadní plyn za obvyklých provozních podmínek)",["C (waste gas at usual operating conditions)","C (Abgas unter üblichen Betriebsbedingungen)"]]
    ]).get(table[2])?.[n] ?? (table[2].length===1?table[2]:undefined);
    if (scope && condition) return ["Table in Annex 8, Part II, point ","Tabelle in Anlage 8 Teil II Nr. "][n]+table[1]+["; reference conditions ","; Bezugsbedingungen "][n]+condition+". "+scope+
      [" Check other pollutants, outlets and any stricter permit conditions."," Prüfen Sie weitere Stoffe, Austrittsstellen und etwaige strengere Auflagen."][n];
  }
  // Match a complete numeric limit list only. Preserve every value, unit and order.
  if (/^(?:(?:SO₂|NOₓ|TZL) \d+, ){0,3}CO \d+ mg\/m³$/.test(s))
    return s.replace("TZL", ["dust","Staub"][n]);
  const metal = /^(TZL|SO₂|NOₓ|CO|TOC|NH₃|HCl|HF|H₂S|CS₂|Cl₂|VOC)( \d+(?:,\d+)? mg\/m³)?$/.exec(s);
  if (metal) return (metal[1]==="TZL"?["Dust","Staub"][n]:metal[1])+(metal[2]??"");
  if (/^NOₓ \d+, CO \d+ mg\/m³$/.test(s)) return s;
  const heat = /^Příloha č\. 2, tabulka ((?:3\.[123]\.[12]|2\.[123]\.2))\. Normální stavové podmínky, suchý plyn, referenční O₂ (\d+) %\. (Pro NOₓ ověřte podmínky výjimky při prokázané technické nedosažitelnosti s nízkoemisními hořáky\. )?Rozhodnutí může stanovit přísnější podmínky\.$/.exec(s);
  if (heat) return ["Annex 2, Table ","Anlage 2, Tabelle "][n]+heat[1]+[". Normal conditions, dry gas, reference O₂ ",". Normzustand, trockenes Abgas, Bezugs-O₂ "][n]+heat[2]+" %. "+
    (heat[3]?["We check the exemption conditions for NOₓ if technical infeasibility with low-NOₓ burners is demonstrated. ","Wir prüfen bei nachgewiesener technischer Nichterreichbarkeit mit emissionsarmen Brennern die Ausnahmebedingungen für NOₓ. "][n]:"")+
    ["The permit may impose stricter conditions.","Der Bescheid kann strengere Auflagen enthalten."][n];
  return phrases.get(s)?.[n];
}

// Never display a number without its qualifications, scope or monitoring period.
function checked<T>(locale:Language, render:(translate:(input:string)=>string)=>T, missing?:Set<string>) {
  let complete = true;
  const result = render(input=>{
    const translation = translateDuty(input,locale);
    if (translation === undefined) { complete=false; missing?.add(input); }
    return translation ?? "";
  });
  return complete ? result : undefined;
}

export function dutyQuestionIntl(q:DutyQuestion, locale:Language, missing?:Set<string>) {
  return checked(locale,t=>({
    ...q, title:t(q.title), help:t(q.help),
    options:q.options?.map(o=>({...o,label:t(o.label)})),
    units:q.units?.map(u=>({...u,label:t(u.label)}))
  }),missing);
}

export function dutyReportIntl(cards:DutyCard[], locale:Language, missing?:Set<string>) {
  return checked(locale,t=>cards.map(c=>({
    ...c, label:t(c.label), headline:t(c.headline), text:t(c.text), brief:undefined,
    items:c.items?.map(i=>({label:t(i.label),text:t(i.text)})),
    schedule:c.schedule?.map(i=>({when:t(i.when),task:t(i.task)})),
    scopes:c.scopes?.map(s=>({...s,substance:t(s.substance),appliesTo:t(s.appliesTo),limit:t(s.limit),method:t(s.method),detail:s.detail && t(s.detail)}))
  })),missing);
}
