"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { czechGuideDate } from "@/lib/boiler-guide";
import type { AirCase } from "@/lib/air-operator-rules";
import {
  assessSource, getSourceQuantity, needsIndustrialScope, sourceFamilies, sourceGuideReview, sourceSteps,
  type SourceAnswers, type SourceFamily, type SourceResult, type SourceStep
} from "@/lib/stationary-source-guide";
import styles from "../pruvodce-plynovou-kotelnou/guide.module.css";
import type { AirGoal } from "@/lib/air-calendar";
import { OperatorPlan } from "./OperatorPlan";
import css from "./plan.module.css";
import { AirDutyWizard, PermitCodeEntry } from "./AirDutyWizard";
import { AnnexPicker } from "./AnnexPicker";
import { UnlistedGuide } from "./UnlistedGuide";
import { focusGuideHeading, GuideIcon, QuestionHeading } from "./GuideInterface";
import ui from "./flow.module.css";

const familyEntries = Object.entries(sourceFamilies) as [SourceFamily, (typeof sourceFamilies)[SourceFamily]][];
// These screens only narrow the visible list. Only a specific radio choice
// is passed to the source assessment.
const familyGroups = [
  { label: "Spalování, lakování a rozpouštědla", ids: ["combustion", "surfaces"] },
  { label: "Zpracování kovů, dřeva nebo skla", ids: ["metal", "wood", "glass"] },
  { label: "Odpady, recyklace, kamenivo, zemědělství nebo jiný provoz", ids: ["waste", "farming", "other"] }
];
const surfaceGroups = [
  { label: "Lakování kovů, vozidel a dřeva nebo práškové lakování", ids: ["wet-metal","wet-wood","powder","auto-or-other"] },
  { label: "Čištění, odmašťování, výroba kompozitů nebo jiná činnost", ids: ["cleaning","composites","auto-or-other"] }
];
const wasteGroups = [
  { label: "Kamenivo, deponie nebo asfalt", ids: ["crush", "store", "asphalt"] },
  { label: "Skládka, úprava odpadů, odpadní vody nebo jiné zpracování", ids: ["landfill", "biological", "compost", "water", "other-waste"] }
];
const reviewText = {
  coverage: ["Individuální posouzení technologie", "Průvodce pro zvolenou činnost zatím nemá úplná pravidla. Posoudíme ji podle Vašeho provozu."],
  combine: ["Společný provoz zařízení", "Více technologií může vyžadovat společné nebo samostatné posouzení. Prověříme jejich kapacity, návaznost a odvod emisí."],
  noSum: ["Podmínky sčítání kapacit", "Pro zadané uspořádání nemusí být splněné podmínky sčítání. Prověříme jednotlivé zdroje a výjimky podle § 4b; výsledek neznamená, že jde o nevyjmenované zdroje."],
  mixedThreshold: ["Zařízení s různými kapacitami", "Některá zařízení hranice dosahují samostatně, jiná ne. Pro tento případ posoudíme skupiny zvlášť podle § 4b odst. 5 písm. b)."],
  largeCombustion: ["Součet dosahuje 50 MW", "Pro velké spalovací provozy platí zvláštní pravidla sčítání. Porovnáme příkony, data prvních povolení a odvod spalin. Prostý součet neurčuje režim."],
  missing: ["Chybí údaj z projektu nebo technického listu", "Projektovaný údaj dohledáme v dostupné dokumentaci. Odhad ze skutečné spotřeby nebo výkonu může vést k jinému výsledku."],
  date: ["Pravidla čekají na aktualizaci", "Průvodce pro dnešní datum neuvádí kód. Prověříme účinné znění zákona a podmínky svého povolení."]
} as const;

const sourceOptions = [
  { id: "single", label: "Ano, posuzuji jednu samostatnou technologii" },
  { id: "multiple", label: "Ne, jsou tu další zařízení stejného druhu nebo související činnosti" },
  { id: "unknown", label: "Nejsem si jistý obsahem a uspořádáním provozu" }
] as const;

const exhaustOptions = [
  { id: "shared", label: "Ano, emise odcházejí společným komínem nebo výduchem" },
  { id: "separate", label: "Ne, společný odvod podle odborného posouzení není možný" },
  { id: "unknown", label: "Mají různé odvody a možnost spojení neznám" }
] as const;

function screeningNotes(answers: SourceAnswers, path: SourceStep[]) {
  const technology = answers.family && sourceFamilies[answers.family].options.find(o => o.id === answers.technology);
  const scope = sourceOptions.find(o => o.id === answers.scope);
  const notes: string[] = [];
  if (technology) notes.push(technology.label);
  if (scope) notes.push("Samostatná technologie? " + scope.label);
  for (const key of ["quantity", "quantityAlt"] as const) {
    const item = answers[key];
    const spec = getSourceQuantity(answers, key === "quantityAlt");
    if (!path.includes(key) || !item || !spec) continue;
    if (item.unknown) notes.push(spec.title + " Údaj neznám");
    else if (Object.hasOwn(spec.units, item.unit) && /^[\d.,\s]+$/.test(item.value))
      notes.push(spec.title + " " + item.value.trim().split(/\r?\n/).join("; ") + " " + item.unit);
  }
  return notes;
}

function Decision({ decision, goal, sourceChoices, onDuties, onCatalogue }: { goal: AirGoal; sourceChoices:string[]; decision: SourceResult; onDuties: (input: AirCase) => void; onCatalogue: () => void }) {
  return (
    <>
      {decision.kind === "review" ? (
        <>
          <QuestionHeading phase="source" caption="Předběžné zařazení" title={reviewText[decision.reason][0]} />
        </>
      ) : (
        <>
          <QuestionHeading phase="source" caption="Předběžné zařazení" title={decision.kind === "listed" ? "Předběžně vyjmenovaný zdroj" : "Pod hranicí této položky"} />
          <ul className={styles.resultBadges} aria-label="Položka přílohy č. 2">
            <li>{decision.kind === "listed" ? "Kód" : "Posuzovaný kód"} <strong>{decision.rule.code}</strong></li>
            {decision.rule.threshold && <li>Hranice <strong>{decision.thresholdLabel ?? decision.rule.threshold.label}</strong></li>}
          </ul>
          <p className={styles.hint}>{decision.rule.name}.</p>
          {decision.aggregate && <p className={styles.hint}>Zařazení vychází ze součtu zadaných zařízení. Limity a měření posoudíme i podle jednotlivých zařízení a výduchů.</p>}
          {decision.kind === "below" && <p className={styles.hint}>Zadaný údaj nedosahuje této hranice. Průvodce tím nevylučuje zařazení podle jiné položky ani další povinnosti.</p>}
          {decision.kind === "listed" && <div className={styles.notice}>
            <h3>Emisní limity a povolení</h3>
            <p>Pokračujte k otázkám na režim provozu a povolení. Podle odpovědí získáte přehled pravidel a bodů, které je ještě potřeba ověřit.</p>
          </div>}
        </>
      )}
      {decision.kind !== "listed" && <OperatorPlan today={czechGuideDate(new Date())} goal={goal} year={2026} cards={[]}
        label={decision.kind==="review"?sourceFamilies[decision.family].label:decision.rule.name}
        choices={[...sourceChoices,decision.kind==="review"?reviewText[decision.reason][0]:"Posuzovaný kód "+decision.rule.code]}
        links={[{label:"Příloha č. 2",href:sourceGuideReview.annex},{label:"Sčítání zdrojů",href:sourceGuideReview.aggregation}]}
        advice={{title:decision.kind==="review"?sourceFamilies[decision.family].label:"Pod hranicí položky "+decision.rule.code,
          action:decision.kind==="review"?reviewText[decision.reason][1]:"Prověříme další činnosti v provozovně a případné sčítání. Výsledek nemusí vylučovat zařazení pod jiným kódem.",
          help:"Podle popisu technologie a projektovaných parametrů prověříme, která položka se na Vás vztahuje.",service:"Odborné posudky",button:"Probrat zařazení zdroje"}}/>}
      <div className={styles.resultLinks}>
        {decision.kind === "listed" ? (
          <button type="button" className={styles.primary} onClick={() => onDuties({
            code: decision.rule.code, label: decision.rule.name, amount: decision.amount, basis: "screening",
            gasBoiler: decision.rule.gasBoiler, aggregate: decision.aggregate
          })}>Pokračovat k povinnostem <span aria-hidden="true">→</span></button>
        ) : null}
        {(decision.kind === "review" && decision.reason !== "date" || decision.kind === "below") &&
          <button type="button" className={styles.secondary} onClick={onCatalogue}>Porovnat další položky zákona</button>}
        <Link href="/sluzby/povoleni-provozu/" prefetch={false}>Povolení provozu zdroje</Link>
      </div>
      <details className={styles.sources}>
        <summary>Právní podklady</summary>
        <p>Pravidla prověřena k <time dateTime={sourceGuideReview.checkedOn}>21. 11. 2026</time>. Zařazení v řízení provádí krajský úřad.</p>
        <ul>
          <li><a href={sourceGuideReview.annex}>Zákon č. 201/2012 Sb., příloha č. 2</a></li>
          <li><a href={sourceGuideReview.classification}>§ 4a – zařazování stacionárních zdrojů</a></li>
          <li><a href={sourceGuideReview.aggregation}>§ 4b – pravidla sčítání</a></li>
          <li><a href={sourceGuideReview.decree}>Vyhláška č. 415/2012 Sb. – podmínky a limity</a></li>
        </ul>
      </details>
    </>
  );
}

export function SourceGuide({goal,onHome,direct}:{goal:AirGoal;onHome:()=>void;direct:boolean}) {
  const [guided, setGuided] = useState(false);
  const [path, setPath] = useState<SourceStep[]>(["family"]);
  const step = path[path.length - 1];
  const [answers, setAnswers] = useState<SourceAnswers>({});
  const [result, setResult] = useState<SourceResult>();
  const [dutyCase, setDutyCase] = useState<AirCase>();
  const [permitCodeEntry, setPermitCodeEntry] = useState(direct || goal==="dates" || goal==="limits");
  const [showCatalogue, setShowCatalogue] = useState(false);
  const [showUnlisted, setShowUnlisted] = useState(false);
  const [error, setError] = useState("");
  const panel = useRef<HTMLElement>(null);
  const focus = useRef(true);
  const stepIndex = sourceSteps.indexOf(step);
  const family = answers.family && sourceFamilies[answers.family];
  const [groups, setGroups] = useState<Partial<Record<SourceStep, string>>>({});
  const categories = step === "family" ? familyGroups : step === "technology" && answers.family === "waste" ? wasteGroups
    : step === "technology" && answers.family === "surfaces" ? surfaceGroups : undefined;
  const category = categories?.find(item => item.label === groups[step]);
  const choosingGroup = categories && !category;
  const quantityStep = step === "quantity" || step === "quantityAlt";
  const quantityKey = step === "quantityAlt" ? "quantityAlt" : "quantity";
  const quantity = getSourceQuantity(answers, step === "quantityAlt");
  const units = quantity ? Object.keys(quantity.units) : [];
  const input = answers[quantityKey] ?? { value: "", unit: units[0] ?? "", unknown: false };

  useEffect(() => {
    if (!focus.current) return;
    focus.current = false;
    focusGuideHeading(panel.current?.querySelector("h2"));
  }, [step, category, result, dutyCase, permitCodeEntry, showCatalogue, showUnlisted, guided]);

  function next(current: SourceAnswers=answers) {
    const confirmed = Object.fromEntries(sourceSteps.slice(0, stepIndex + 1).map(key => [key, current[key]]));
    const assessment = assessSource(confirmed, czechGuideDate(new Date()));
    if (assessment.kind === "question" && assessment.step === step) {
      setError(quantityStep ? answers.scope === "multiple" ?
        "Na každý řádek zadejte jednu hodnotu ve stejné jednotce. Použijte 2 až 20 řádků." :
        "Zadejte údaj ve správné jednotce, nebo zvolte, že jej neznáte." : "Vyberte jednu možnost.");
      return;
    }
    focus.current = true;
    setError("");
    if (assessment.kind === "question") setPath([...path, assessment.step]);
    else setResult(assessment);
  }

  function select(id: string) {
    setError("");
    if (step === "family") setGroups({ family: groups.family });
    const upstream = Object.fromEntries(sourceSteps.slice(0, stepIndex).map(key => [key, answers[key]]));
    const updated = { ...upstream, [step]: id };
    setAnswers(updated);
    next(updated);
  }

  function back() {
    focus.current = true;
    setError("");
    if (result) setResult(undefined);
    else if (category) setGroups({ ...groups, [step]: undefined });
    else if (path.length > 1) setPath(path.slice(0, -1));
    else setGuided(false);
  }

  function restart() {
    focus.current = true;
    setPath(["family"]);
    setGroups({});
    setAnswers({});
    setResult(undefined);
    setDutyCase(undefined);
    setPermitCodeEntry(false);
    setShowCatalogue(false);
    setShowUnlisted(false);
    setGuided(false);
    setError("");
  }

  const title = step === "family" ? "Jakou činnost posuzujete?"
    : step === "technology" ? (family ? family.question : "Upřesněte technologii")
    : step === "scope" ? "Jde o jednu samostatnou technologii?"
    : step === "relation" ? "Jsou zařízení stejného typu ve stejné provozovně?"
    : step === "exhaust" ? "Mají společný odvod emisí?"
    : answers.scope === "multiple" ? "Jakou hodnotu má každé zařízení zvlášť?" : quantity?.title;
  const hint = step === "family" ? "Vyberte činnost, při které vznikají emise. Pokud jich řešíte více, začněte jednou."
    : step === "scope" ? "Zohledněte další zařízení stejného druhu a související činnosti ve stejné provozovně."
    : step === "relation" ? needsIndustrialScope(answers) ? "Pro tento výpočet se musí jednat o stejnou položku zákona a zařízení mimo rodinný nebo bytový dům." :
      "U navazujících činností zkontrolujte, zda jeden stroj používá materiál z druhého. Nezapočítejte stejný vstup dvakrát."
    : step === "exhaust" ? "I při samostatných výduších může rozhodovat, zda lze podle uspořádání plyny odvádět společně."
    : quantityStep ? (answers.scope === "multiple" ? "Zadávejte hodnoty ze stejné dokumentace ve společné jednotce, každou na vlastní řádek. " : "") + (quantity?.help ?? "") : undefined;
  const options = step === "family" ? familyEntries.map(([id, item]) => ({ id, label: item.label }))
    : step === "technology" ? family && family.options : step === "scope" ? sourceOptions
    : step === "exhaust" ? exhaustOptions : step === "relation" ? [
      { id: "parallel", label: needsIndustrialScope(answers) ? "Ano, jde o stejný typ v jednom areálu mimo obytné domy" : "Ano, jde o stejnou činnost v jednom areálu bez navazujícího toku materiálu" },
      { id: "linked", label: "Zařízení jsou propojená navazujícím tokem materiálu" },
      { id: "unknown", label: "Jsou různá, v jiných areálech nebo si nejsem jistý" }
    ] : undefined;
  const describedBy = [hint && "source-guide-hint", error && "source-guide-error"].filter(Boolean).join(" ") || undefined;

  if (dutyCase) return <AirDutyWizard sourceChoices={dutyCase.basis==="screening"?screeningNotes(answers,path):[]} goal={goal} input={dutyCase} onRestart={onHome} onChooseActivity={() => { restart(); setGuided(true); }} onBack={() => {
    focus.current = true;
    setDutyCase(undefined);
  }} />;
  if (permitCodeEntry) return <PermitCodeEntry onUnknown={()=>{restart();setGuided(true);}} onSelect={setDutyCase} onBack={() => {
    focus.current = true;
    setPermitCodeEntry(false);
  }} />;
  if (showUnlisted) return <UnlistedGuide onBack={() => {
    focus.current = true;
    setShowUnlisted(false);
  }} />;
  if (showCatalogue) return <AnnexPicker onSelect={setDutyCase} onUnlisted={() => setShowUnlisted(true)} onBack={() => {
    focus.current = true;
    setShowCatalogue(false);
  }} />;

  if (!guided) return <section className={styles.panel + " " + ui.panel} aria-label="Začátek průvodce" ref={panel}>
    <QuestionHeading phase="source" title={goal==="change"?"Kterou technologii připravujete nebo měníte?":"Jak chcete začít?"} />
    <div className={ui.entryGrid}>
      <button type="button" className={ui.entry} data-route="activity" onClick={() => { focus.current = true; setGuided(true); }}>
        <span className={ui.entryIcon}><GuideIcon name="activity" /></span>
        <span className={ui.entryCopy}><strong>Najít podle činnosti</strong><span>Vyberte technologii, například kotelnu, lakovnu nebo broušení.</span></span>
        <GuideIcon name="arrow" className={ui.entryArrow} />
      </button>
      <button type="button" className={ui.entry} data-route="permit" onClick={() => setPermitCodeEntry(true)}>
        <span className={ui.entryIcon}><GuideIcon name="permit" /></span>
        <span className={ui.entryCopy}><strong>Zadat známý kód</strong><span>Použijte kód z povolení nebo projektu, například 1.1 nebo 9.8.</span></span>
        <GuideIcon name="arrow" className={ui.entryArrow} />
      </button>
    </div>
    <div className={ui.entryFoot}>
      <button type="button" className={ui.textButton} onClick={onHome}>Zpět</button>
      <button type="button" className={ui.textButton} onClick={() => setShowUnlisted(true)}>Prověřit nevyjmenovaný zdroj <GuideIcon name="arrow" /></button>
      <p><GuideIcon name="shield" /> Odpovědi zůstávají v prohlížeči.</p>
    </div>
  </section>;

  return (
    <section className={styles.panel + " " + ui.panel} aria-label="Průvodce zařazením stacionárního zdroje" ref={panel}>
      {result ? <Decision goal={goal} sourceChoices={screeningNotes(answers,path)} decision={result} onDuties={setDutyCase} onCatalogue={() => setShowCatalogue(true)} /> : (
        <>
          <QuestionHeading phase="source" caption={step === "family" ? undefined : "Otázka " + path.length}
            title={category?.label ?? title ?? "Upřesněte zdroj"} hint={hint} id="source-guide-question" hintId="source-guide-hint" />
          {choosingGroup && <div className={styles.choices}>
            {categories.map(group => (
              <button key={group.label} type="button" className={styles.option} onClick={() => {
                focus.current = true;
                setGroups({ ...groups, [step]: group.label });
                if (!group.ids.includes(String(answers[step]))) {
                  setAnswers(Object.fromEntries(sourceSteps.slice(0, stepIndex).map(key => [key, answers[key]])));
                }
              }}>
                <strong>{group.label}</strong><GuideIcon name="arrow" />
              </button>
            ))}
          </div>}
          {options && !choosingGroup && (
            <fieldset className={styles.choices} aria-labelledby="source-guide-question" aria-describedby={describedBy}>
              {options.filter(option => !category || category.ids.includes(option.id)).map(option => (
                <button key={step+option.id} className={css.choice} type="button" aria-pressed={answers[step]===option.id} onClick={()=>select(option.id)}>
                  {option.label}<GuideIcon name="arrow"/>
                </button>
              ))}
            </fieldset>
          )}
          {quantityStep && (
            <div className={styles.controls}>
              <div className={styles.powerRow}>
                <label className={styles.field}>{answers.scope === "multiple" ? "Hodnoty zařízení" : "Hodnota"}
                  {answers.scope === "multiple" ?
                    <textarea rows={4} maxLength={500} value={input.value} disabled={input.unknown} aria-invalid={Boolean(error)}
                      aria-describedby={describedBy} placeholder={"např.\n120\n200"}
                      onChange={event => { setError(""); setAnswers({ ...answers, [quantityKey]: { ...input, value: event.target.value } }); }} /> :
                  <input type="text" inputMode="decimal" autoComplete="off" maxLength={32} value={input.value}
                    disabled={input.unknown} aria-invalid={Boolean(error)} aria-describedby={describedBy}
                    onChange={event => { setError(""); setAnswers({ ...answers, [quantityKey]: { ...input, value: event.target.value } }); }}
                    onKeyDown={event => { if (event.key === "Enter") next(); }} />}
                </label>
                <label className={styles.field}>Jednotka
                  <select value={input.unit} disabled={input.unknown} onChange={event => {
                    setError("");
                    setAnswers({ ...answers, [quantityKey]: { ...input, unit: event.target.value } });
                  }}>
                    {units.map(unit => <option key={unit} value={unit}>{unit}</option>)}
                  </select>
                </label>
              </div>
              <label className={styles.unknownPower}>
                <input type="checkbox" checked={input.unknown} onChange={event => {
                  setError("");
                  setAnswers({ ...answers, [quantityKey]: { ...input, unknown: event.target.checked } });
                }} /> Údaj neznám
              </label>
            </div>
          )}
          {error && <p className={styles.error} role="alert" id="source-guide-error">{error}</p>}
        </>
      )}
      <div className={styles.actions}>
        <button type="button" className={styles.secondary} onClick={back}>{result ? "Upravit odpovědi" : "Zpět"}</button>
        {result
          ? <button type="button" className={styles.quiet} onClick={restart}>Posoudit jinou činnost</button>
          : quantityStep && <button type="button" className={styles.primary} onClick={()=>next()}>Pokračovat <span aria-hidden="true">→</span></button>}
        {!result && step === "family" && <button type="button" className={ui.textButton} onClick={() => setShowCatalogue(true)}>Otevřít úplný katalog <GuideIcon name="arrow" /></button>}
      </div>
    </section>
  );
}
