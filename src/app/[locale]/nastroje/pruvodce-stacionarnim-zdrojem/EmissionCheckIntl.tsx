"use client";

import { useState, useRef, useEffect } from "react";
import { knownSourceCode } from "@/lib/air-source-codes";
import { airSources, operatingHref2027, normalizeAirDate, hasAirRuleReview, type AirSourceRef } from "@/lib/air-regulation-sources";
import { nextDutyQuestion, buildAirDuties, operatingReport2027, normalizeAirAmount, type AirCase, type DutyAnswers } from "@/lib/air-operator-rules";
import { dutyQuestionIntl, dutyReportIntl } from "@/lib/i18n/duty-guide/air-duty";
import type { Language } from "@/lib/i18n/duty-guide/air-screen";
import { codeChoices } from "@/lib/i18n/duty-guide/air-code";
import styles from "../pruvodce-plynovou-kotelnou/guide.module.css";

type Step = { answers:DutyAnswers; display:string };
type Props = { date:string; locale:Language; close:()=>void };

export function EmissionCheckIntl({date,locale,close}:Props) {
  const t=(en:string,de:string)=>locale==="en"?en:de;
  const [history,setHistory]=useState<Step[]>([]);
  const [source,setSource]=useState<AirCase>();
  const [value,setValue]=useState("");
  const [unit,setUnit]=useState(0);
  const [error,setError]=useState(false);
  const title=useRef<HTMLHeadingElement>(null);
  const current=history.at(-1);
  const operating=!!source?.operation2027;
  const permitted=hasAirRuleReview(date);
  const future=date>="2026-12-16" && date<="2027-12-31";
  const valid=operating?future:permitted;
  const start=(year27:boolean)=>{
    const code=knownSourceCode(value);
    if (!code) return setError(true);
    setSource({code,label:code,basis:"permit",...(year27?{operation2027:true}:{})});
    setHistory([{answers:year27?{stage:"running",permitPresence:"yes"}:{},display:code}]);
    reset();
  };
  function reset(){
    setUnit(0);setValue("");setError(false);
  }
  useEffect(()=>{title.current?.focus();},[history]);
  const raw=source && current && valid ? nextDutyQuestion(source,current.answers):undefined;
  const q=raw && dutyQuestionIntl(raw,locale);
  const report=source && current && valid && !raw ? dutyReportIntl(operating
    ? operatingReport2027(source,current.answers,date.startsWith("2027-")?date:"2027-01-01")
    : buildAirDuties(source,current.answers,date),locale):undefined;
  function advance(answer:string|undefined, display:string){
    if (!answer || !q || !current) return setError(true);
    setHistory([...history,{answers:{...current.answers,[q.field]:answer},display:q.title+" — "+display}]);
    reset();
  }
  function back(){
    if(!source) return close();
    reset();
    if(history.length===1){setValue(source.code);setSource(undefined);}
    setHistory(history.slice(0,-1));
  }
  function references(refs:readonly AirSourceRef[]){
    return <ul className={styles.sources} lang="cs">{[...new Set(refs)].map(key=>
      <li key={key}><a target="_blank" rel="noreferrer" href={operating?operatingHref2027(key):airSources[key].href}>{airSources[key].label}</a></li>)}</ul>;
  }
  const opts=codeChoices(source?.code ?? value,locale);
  const unknown=t("I don't know","Unbekannt");
  const u=q?.units?.[unit];
  return <section className={styles.panel}>
    <p className={styles.eyebrow}>{t("Czech emission limits and monitoring","Tschechische Emissionsgrenzwerte und Überwachung")} {source && (operating?"2027":"2026")}</p>
    {source && <p>{t("Code","Code")} {source.code}{opts.length===1 && ": "+opts[0].label}</p>}
    <h2 className={styles.question} tabIndex={-1} ref={title}>{!source?t("Which source code is listed in the permit?","Welcher Quellencode steht in der Genehmigung?"):
      q?.title ?? (report?.length?t("Results for the selected conditions","Ergebnis für die gewählten Bedingungen"):t("Individual assessment required","Einzelprüfung erforderlich"))}</h2>
    {!source ? <>
      <p className={styles.hint}>{t("Use the code under Annex 2 to Czech Act 201/2012. The 2027 check covers unchanged operation under a valid permit. For a new installation or a missing permit, use the initial assessment.","Verwenden Sie den Code nach Anlage 2 des tschechischen Gesetzes 201/2012. Die Prüfung für 2027 betrifft den unveränderten Betrieb mit gültiger Genehmigung. Bei Neuanlagen oder fehlender Genehmigung nutzen Sie die Ersteinschätzung.")}</p>
      <label className={styles.field}>{t("Source code, e.g. 1.1","Quellencode, z. B. 1.1")}
        <input maxLength={14} value={value} onChange={e=>{setValue(e.target.value);setError(false);}} />
      </label>
      {opts.length===1 && <p>{opts[0].label}</p>}
      <div className={styles.actions}>
        {permitted && <button className={styles.primary} onClick={()=>start(false)}>{t("Check 2026","2026 prüfen")}</button>}
        {future && <button className={styles.primary} onClick={()=>start(true)}>{t("Check 2027","2027 prüfen")}</button>}
      </div>
    </> : q ? <>
      <p className={styles.hint}>{q.help}</p>
      {q.helpSource && references([q.helpSource])}
      <div className={styles.choices}>{q.options?.map(o=><button key={o.value} className={styles.option} onClick={()=>advance(o.value,o.label)}>{o.label}</button>)}</div>
      {(q.date || u) && <form onSubmit={e=>{
        e.preventDefault();
        advance(u ? normalizeAirAmount(value,u.decimals):normalizeAirDate(value),u ? value+" "+u.label:value);
      }}>
        <div className={styles.powerRow}>
          <label className={styles.field}>{q.date?t("Date","Datum"):t("Value","Wert")}
            <input type={q.date?"date":"text"} inputMode={u?"decimal":undefined} value={value} maxLength={32}
              autoComplete="off" onChange={e=>{setValue(e.target.value);setError(false);}} />
          </label>
          {q.units && <label className={styles.field}>{t("Unit","Einheit")}
            <select value={unit} onChange={e=>{setUnit(Number(e.target.value));setError(false);}}>
              {q.units.map((x,i)=><option key={i} value={i}>{x.label}</option>)}
            </select>
          </label>}
        </div>
        <div className={styles.actions}>
          <button type="submit" className={styles.primary}>{t("Continue","Weiter")}</button>
          <button type="button" className={styles.secondary} onClick={()=>advance("unknown",unknown)}>{unknown}</button>
        </div>
      </form>}
    </> : report?.length ? <>
      <p className={styles.hint}>{t("Check these baseline rules against the permit for the specific outlet and pollutant.","Vergleichen Sie die Grundregeln mit der Genehmigung für die jeweilige Austrittsstelle und den Stoff.")}</p>
      {report.map(c=><article key={c.id}>
        <p className={styles.eyebrow}>{c.label}</p>
        <h3>{c.headline}</h3>
        <p>{c.text}</p>
        {c.items?.map((i,n)=><p key={n}><strong>{i.label}: </strong>{i.text}</p>)}
        {c.scopes?.map(s=><section key={s.id}>
          <h4>{s.substance}</h4>
          <p>{s.appliesTo}</p><p><strong>{s.limit}</strong></p><p>{s.method}</p>
          {s.detail && <p>{s.detail}</p>}{references(s.sources)}
        </section>)}
        {c.schedule?.map((i,n)=><p key={n}><strong>{i.when}: </strong>{i.task}</p>)}
        {references(c.sources)}
      </article>)}
    </> : <p role="status">{t("The full assessment is not yet available in English for this combination. Please contact us with the source code and operating conditions.","Die vollständige Bewertung ist für diese Kombination noch nicht auf Deutsch verfügbar. Bitte nennen Sie uns Quellencode und Betriebsbedingungen.")}</p>}
    {error && <p role="alert">{source?t("Check the value and unit or select Unknown.","Prüfen Sie die Eingabe oder wählen Sie Unbekannt."):t("Enter a valid Annex 2 code.","Geben Sie einen gültigen Code aus Anlage 2 ein.")}</p>}
    {history.length>1 && <details>
      <summary>{t("Your answers","Ihre Angaben")}</summary>
      <ol>{history.slice(1).map((s,i)=><li key={i}>{s.display}</li>)}</ol>
    </details>}
    <div className={styles.actions}>
      <button className={styles.secondary} onClick={back}>{t("Back","Zurück")}</button>
      {source && <button className={styles.secondary} onClick={close}>{t("Initial assessment","Ersteinschätzung")}</button>}
    </div>
  </section>;
}
