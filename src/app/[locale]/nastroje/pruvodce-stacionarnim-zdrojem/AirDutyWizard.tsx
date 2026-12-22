"use client";

import { useEffect, useRef, useState } from "react";
import { czechGuideDate } from "@/lib/boiler-guide";
import { annexRowsFor, knownSourceCode } from "@/lib/air-source-codes";
import { airSources, hasAirRuleReview, normalizeAirDate, operatingHref2027 } from "@/lib/air-regulation-sources";
import { formatAirDate } from "@/lib/air-permit-context";
import { nextDutyQuestion, normalizeAirAmount, type AirCase, type DutyAnswers, type DutyField } from "@/lib/air-operator-rules";
import styles from "../pruvodce-plynovou-kotelnou/guide.module.css";
import css from "./plan.module.css";
import type { AirGoal } from "@/lib/air-calendar";
import { OperatorPlan } from "./OperatorPlan";
import { DutyReport } from "./DutyReport";
import { focusGuideHeading, GuideIcon, QuestionHeading } from "./GuideInterface";
import ui from "./flow.module.css";

export function PermitCodeEntry({ onSelect, onBack, onUnknown, operating = false }: { onUnknown?: () => void; onSelect: (input: AirCase) => void; onBack: () => void; operating?: boolean }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => { focusGuideHeading(title.current); }, []);

  function submit() {
    const code = knownSourceCode(value);
    if (!code) {
      setError(true);
      return;
    }
    const rows = annexRowsFor(code);
    onSelect({ code, label: rows.length === 1 ? rows[0][1] : "Zdroj podle zadaného kódu", basis: "permit" });
  }

  return (
    <section className={styles.panel + " " + ui.panel} aria-label="Průvodce podle známého kódu">
      <QuestionHeading phase="source" title="Jaký je kód zdroje?"
        hint={operating ? "Pro rok 2027 vyberte jeden zdroj z platného povolení. Například 1.1 pro kotle, 9.8 pro běžné lakování. Pokud kód neznáte, vraťte se k výběru situace." :
          "Zadejte kód z povolení nebo projektu. Pokud ho neznáte, můžete začít výběrem činnosti."}
        hintId="permit-code-help" headingRef={title} />
      <div className={styles.controls + " " + ui.codeField}>
        <label className={styles.field}>Kód stacionárního zdroje
          <input type="text" autoComplete="off" maxLength={12} placeholder="např. 9.8" value={value}
            aria-invalid={error} aria-describedby={error ? "permit-code-help permit-code-error" : "permit-code-help"}
            onChange={event => { setValue(event.target.value); setError(false); }}
            onKeyDown={event => { if (event.key === "Enter") submit(); }} />
        </label>
      </div>
      {error && <p className={styles.error} id="permit-code-error" role="alert">Tento kód v příloze č. 2 nenacházíme. Zkontrolujte zápis nebo vyberte činnost.</p>}
      <div className={styles.actions}>
        <button type="button" className={styles.secondary} onClick={onBack}>Zpět</button>
        {onUnknown && <button type="button" className={ui.textButton} onClick={onUnknown}>Neznám kód zdroje</button>}
        <button type="button" className={styles.primary} onClick={submit}>Pokračovat k povinnostem <GuideIcon name="arrow" /></button>
      </div>
    </section>
  );
}

export function AirDutyWizard({ sourceChoices=[], goal="all", input, onBack, onRestart, onChooseActivity, initial = {}, operatingResult }: {
  sourceChoices?:string[];
  goal?: AirGoal;
  input: AirCase;
  onBack: () => void;
  onRestart: () => void;
  onChooseActivity?: () => void;
  initial?: DutyAnswers;
  operatingResult?: (answers: DutyAnswers, records: { title: string; display: string; index: number }[], edit: (index: number) => void) => React.ReactNode;
}) {
  const [full,setFull] = useState(false);
  const [paused,setPaused] = useState(false);
  const [page,setPage] = useState(0);
  const [history, setHistory] = useState<{
    answers: DutyAnswers;
    entry?: { field: DutyField; title: string; display: string; value: string; unitIndex: number; unknown: boolean };
  }[]>([{ answers: initial }]);
  const [value, setValue] = useState("");
  const [unitIndex, setUnitIndex] = useState(0);
  const [unknown, setUnknown] = useState(false);
  const [error, setError] = useState("");
  const [today] = useState(() => czechGuideDate(new Date()));
  const [resultDate, setResultDate] = useState("");
  const panel = useRef<HTMLElement>(null);
  const nativeDate = useRef<HTMLInputElement>(null);
  const answers = history[history.length - 1].answers;
  const enabled = (date: string) => input.operation2027 ? !!operatingResult && date >= "2026-12-16" && date <= "2027-12-31" : hasAirRuleReview(date);
  const question = !resultDate && enabled(today) ? nextDutyQuestion(input, answers) : undefined;

  useEffect(() => {
    focusGuideHeading(panel.current?.querySelector("h2"));
  }, [history.length, resultDate, paused, page, full]);

  function clearDraft() {
    setPage(0);
    setPaused(false);
    setValue("");
    setUnknown(false);
    setUnitIndex(0);
    setError("");
  }

  function advance(option?: string) {
    if (!question) return;
    const unit = question.units?.[unitIndex];
    const raw = question.date ? nativeDate.current?.value ?? value : option ?? value;
    const chosen = question.date ? (unknown ? "unknown" : normalizeAirDate(raw)) :
      unit ? (unknown ? "unknown" : normalizeAirAmount(raw, unit.decimals)) : raw;
    if (!chosen) {
      setError(question.date ? "Zadejte platné datum, nebo zvolte, že jej neznáte." :
        unit ? "Zadejte údaj v uvedené jednotce, nebo zvolte, že jej neznáte." : "Vyberte jednu možnost.");
      return;
    }
    const display = question.date ? (unknown ? "Termín neznám" : formatAirDate(chosen)) :
      unit ? (unknown ? "Údaj neznám" : raw.trim() + " " + unit.label) :
        question.options?.find(option => option.value === chosen)?.label ?? chosen;
    const next = { ...answers, [question.field]: chosen };
    const date = czechGuideDate(new Date());
    const nextQuestion = enabled(date) ? nextDutyQuestion(input, next) : undefined;
    clearDraft();
    setHistory([...history, { answers: next, entry: { field: question.field, title: question.title, display, value: raw, unitIndex, unknown } }]);
    if (!nextQuestion) setResultDate(date);
  }

  function editQuestion(index: number) {
    if (index < 1) {
      onBack();
      return;
    }
    clearDraft();
    const entry = history[index].entry;
    if (entry) {
      setValue(entry.value);
      setUnitIndex(entry.unitIndex);
      setUnknown(entry.unknown);
    }
    setHistory(history.slice(0, index));
    setResultDate("");
  }

  const back = () => editQuestion(history.length - 1);
  const permitEntry = history.findIndex(item => item.entry?.field === "permitPresence" || item.entry?.field === "permit");
  const editAnswers = enabled(today) ? history.flatMap(({ entry }, index) =>
    entry ? [{ index, field: entry.field, title: entry.title, display: entry.display }] : []) : [];

  const options = (question?.options ?? []).filter(o=>!(
    question?.field==="operatingScope" && o.value==="unknown" && question.options?.some(c=>c.value==="uncertain")
  ));
  const count = options.length>5 ? 4 : 5;
  const help = question?.field === "amount" ? "V technickém listu nebo v projektu vyhledejte veličinu uvedenou v otázce. U kotle pozor na rozdíl mezi příkonem a výkonem." :
    question?.field === "stage" || question?.field === "permitPresence" ? "" :
    question?.field.startsWith("hours") ? "V provozní evidenci nebo v záznamech počítadla provozních hodin." :
    "Porovnejte popis zařízení v projektu, technický list a provozní evidenci." + (answers.permitPresence==="yes"?" V rozhodnutí vyhledejte podmínky pro tento zdroj a výduch.":"");
  if (goal==="permit" && !full && answers.permitPresence==="yes" && question?.field==="permit") {
    return <section className={styles.panel+" "+ui.panel} ref={panel}>
      <QuestionHeading phase="result" title={"Povolení pro zdroj "+input.code}/>
      <OperatorPlan today={today} year={input.operation2027?2027:2026} goal={goal}
        label={"Kód "+input.code+" – "+input.label} cards={[]} choices={[...sourceChoices,...editAnswers.map(i=>i.title+" "+i.display)]}
        links={(["lawPermit","lawDuties","annex2"] as const).map(key=>{
          return {label:airSources[key].label,href:input.operation2027?operatingHref2027(key):airSources[key].href};
        })}
        advice={{title:"Rozsah povolení provozu",action:"Pokud se zařízení, kapacita nebo výduchy liší od platného rozhodnutí včetně jeho změn, může být nutná změna povolení u krajského úřadu.",
          help:"Porovnáme rozhodnutí s popisem technologie a připravíme podklady pro případnou změnu.",service:"Povolení provozu zdroje",button:"Prověřit rozsah povolení"}}/>
      <div className={styles.actions}><button type="button" className={styles.secondary} onClick={back}>Zpět</button>
        <button type="button" className={styles.primary} onClick={()=>setFull(true)}>Zjistit i limity a měření</button></div>
    </section>;
  }
  return (
    <section className={styles.panel + " " + ui.panel} aria-label="Povinnosti provozovatele zdroje" ref={panel}>
      {question && paused ? <>
        <QuestionHeading phase="result" title="K posouzení chybí údaj" hint={question.title}/>
        <OperatorPlan today={today} year={input.operation2027?2027:2026} code={input.code} label={"Kód "+input.code+" – "+input.label}
          cards={[]} goal={goal} choices={[...sourceChoices,...editAnswers.map(i=>i.title+" "+i.display),"Nejasnost: "+question.title]}
          advice={{title:"Podmínky prověříme podle zařízení",action:"Bez tohoto údaje by mohl průvodce doporučit nesprávný postup.",
            help:"Projdeme dokumentaci a vysvětlíme Vám, jak chybějící údaj ovlivní Vaše povinnosti.",
            button:"Pomoci s chybějícím údajem",service:"Odborné posudky"}}/>
        <button type="button" className={styles.secondary} onClick={()=>setPaused(false)}>Zpět k otázce</button>
      </> : question ? (
        <>
          <QuestionHeading phase="conditions" caption={`Kód ${input.code} · Otázka ${history.length}`} title={question.title}
            hint={question.field==="periodicMethod" && answers.permitMethod ? "Teď upřesněte jen TOC/VOC na posuzovaném výduchu. U jiných látek může být postup odlišný. "+question.help : question.help} id="operator-question" hintId="operator-help">
            {question.helpSource && <a className={ui.helpLink} href={input.operation2027 ? operatingHref2027(question.helpSource) : airSources[question.helpSource].href} target="_blank" rel="noreferrer">Otevřít příslušné ustanovení <span aria-hidden="true">↗</span></a>}
          </QuestionHeading>
          {help && <details className={ui.scopeLinks}><summary>Kde tento údaj najdu?</summary><p>{help}</p></details>}
          {question.date ? (
            <div className={styles.controls + " " + ui.dateInput}>
              <label className={styles.field}>Rozhodné datum
                <input ref={nativeDate} type="date" value={value} disabled={unknown} aria-invalid={Boolean(error)}
                  aria-describedby={error ? "operator-help operator-error" : "operator-help"}
                  onChange={event => { setValue(event.target.value); setError(""); }} />
              </label>
              <label className={styles.unknownPower}>
                <input type="checkbox" checked={unknown} onChange={event => { setUnknown(event.target.checked); setError(""); }} /> Termín zatím neznám
              </label>
            </div>
          ) : question.units ? (
            <div className={styles.controls}>
              <div className={styles.powerRow}>
                <label className={styles.field}>Hodnota
                  <input type="text" inputMode="decimal" autoComplete="off" maxLength={32} disabled={unknown}
                    value={value} aria-invalid={Boolean(error)} aria-describedby={error ? "operator-help operator-error" : "operator-help"}
                    onChange={event => { setValue(event.target.value); setError(""); }}
                    onKeyDown={event => { if (event.key === "Enter") advance(); }} />
                </label>
                <label className={styles.field}>Jednotka
                  <select disabled={unknown} value={unitIndex} onChange={event => { setUnitIndex(Number(event.target.value)); setError(""); }}>
                    {question.units.map((unit, index) => <option key={unit.label} value={index}>{unit.label}</option>)}
                  </select>
                </label>
              </div>
              <label className={styles.unknownPower}>
                <input type="checkbox" checked={unknown} onChange={event => { setUnknown(event.target.checked); setError(""); }} /> Údaj neznám
              </label>
            </div>
          ) : (
            <fieldset className={styles.choices} aria-labelledby="operator-question" aria-describedby={error ? "operator-help operator-error" : "operator-help"}>
              {options.slice(page*count,(page+1)*count).map(option => (
                <button key={question.field+":"+option.value} className={css.choice} type="button" aria-pressed={value===option.value}
                  onClick={() => advance(option.value)}>{option.label}<GuideIcon name="arrow"/></button>
              ))}
              {options.length>5 && <div className={styles.actions}>
                {page>0 && <button type="button" className={styles.secondary} onClick={()=>setPage(page-1)}>Předchozí možnosti</button>}
                {(page+1)*count<options.length && <button type="button" className={styles.secondary} onClick={()=>setPage(page+1)}>Další možnosti ({options.length-(page+1)*count})</button>}
              </div>}
            </fieldset>
          )}
          {error && <p className={styles.error} role="alert" id="operator-error">{error}</p>}
          <div className={styles.actions}>
            <button type="button" className={styles.secondary} onClick={back}>Zpět</button>
            {!options.length && <button type="button" className={styles.primary} onClick={()=>advance()}>Pokračovat <GuideIcon name="arrow" /></button>}
            {options.length>0 && !options.some(o=>o.value==="unknown" || o.value==="uncertain") &&
              <button type="button" className={ui.textButton} onClick={()=>setPaused(true)}>Nevím, potřebuji poradit</button>}
          </div>
        </>
      ) : input.operation2027 && operatingResult && enabled(resultDate || today)
        ? operatingResult(answers, editAnswers, editQuestion)
        : <DutyReport sourceChoices={sourceChoices} goal={goal==="permit" && full?"all":goal} input={input} answers={answers} date={resultDate || today} editAnswers={editAnswers}
        onEditAnswer={editQuestion} onEditSource={onBack}
        onEditPermit={permitEntry > 0 && permitEntry < history.length - 1 ? () => editQuestion(permitEntry) : undefined}
        onChooseActivity={onChooseActivity} onRestart={onRestart} />}
    </section>
  );
}
