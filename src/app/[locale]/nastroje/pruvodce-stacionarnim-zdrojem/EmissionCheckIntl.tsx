"use client";

import { useState, useRef, useEffect } from "react";
import type { AirGoal } from "@/lib/air-calendar";
import {OperatorPlan, sourceLabel} from "./OperatorPlan";
import {focusGuideHeading} from "./GuideInterface";
import css from "./plan.module.css";
import ui from "./flow.module.css";
import { knownSourceCode } from "@/lib/air-source-codes";
import { airSources, operatingHref2027, normalizeAirDate, hasAirRuleReview, type AirSourceRef } from "@/lib/air-regulation-sources";
import { nextDutyQuestion, buildAirDuties, operatingReport2027, normalizeAirAmount, type AirCase, type DutyAnswers } from "@/lib/air-operator-rules";
import { dutyQuestionIntl, dutyReportIntl } from "@/lib/i18n/duty-guide/air-duty";
import type { Language } from "@/lib/i18n/duty-guide/air-screen";
import { codeChoices } from "@/lib/i18n/duty-guide/air-code";
import styles from "../pruvodce-plynovou-kotelnou/guide.module.css";

type Step = { answers:DutyAnswers; display:string };
type Props = { date:string; locale:Language; year?:number; goal?:AirGoal; initial?:AirCase; notes?:string[]; unknownCode?:()=>void; close:()=>void };

export function EmissionCheckIntl({date,locale,close,goal="all",year,initial,notes=[],unknownCode}:Props) {
  const t=(en:string,de:string)=>locale==="en"?en:de;
  const [history,setHistory]=useState<Step[]>(initial?[{answers:{},display:initial.code}]:[]);
  const [source,setSource]=useState<AirCase|undefined>(initial);
  const [full,expand]=useState(false);
  const [page,setPage]=useState(0);
  const [paused,pause]=useState(false);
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
    setPage(0);pause(false);setUnit(0);setValue("");setError(false);
  }
  useEffect(()=>{focusGuideHeading(title.current);},[history,page,paused,full]);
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
    if(!source || (initial && history.length===1)) return close();
    reset();
    if(history.length===1){expand(false);setValue(source.code);setSource(undefined);}
    setHistory(history.slice(0,-1));
  }
  function references(refs:readonly AirSourceRef[]){
    return <ul className={styles.sources} >{[...new Set(refs)].map(key=>
      <li key={key}><a target="_blank" rel="noreferrer" href={operating?operatingHref2027(key):airSources[key].href}>{sourceLabel(key,locale)}</a></li>)}</ul>;
  }
  const opts=codeChoices(source?.code ?? value,locale);
  const unknown=t("I don't know","Unbekannt");
  const u=q?.units?.[unit];
  const options=q?.options?.filter(o=>q.field!=="operatingScope"||o.value!=="unknown");
  const caption="Code "+source?.code+(opts.length===1?" – "+opts[0].label:"");
  const choices=[...notes,...history.slice(1).map(s=>s.display)];
  const short=goal==="permit" && !full && current?.answers.permitPresence==="yes" && q?.field==="permit";
  if(source && q && (short || paused)) return <section className={styles.panel}>
    <h2 className={styles.question} ref={title} tabIndex={-1}>{caption}</h2>
    <OperatorPlan locale={locale} today={date} year={operating?2027:2026} label={caption} goal={goal} cards={[]}
      links={(["lawPermit","lawDuties","annex2"] as const).map(key=>({label:sourceLabel(key,locale),href:operating?operatingHref2027(key):airSources[key].href}))}
      choices={paused?[...choices,q.title]:choices}
      advice={paused?{title:q.title,action:t("The missing information can affect your obligations.","Die fehlende Angabe kann Ihre Pflichten beeinflussen."),help:t("Send us the available equipment data. We can identify the missing information.","Senden Sie uns die vorhandenen Anlagendaten. Wir klären die fehlenden Angaben."),button:t("Clarify missing details","Fehlende Angaben klären"),service:"Odborné posudky"}:{
        title:t("Scope of the permit","Umfang der Genehmigung"),
        action:t("If the equipment, capacity or outlets differ from the current permit, an amendment by the regional authority may be required.","Weichen Anlage, Kapazität oder Auslässe von der Genehmigung ab, kann eine Änderung durch die Regionalbehörde nötig sein."),
        help:t("We can check your permit and prepare supporting documents for an amendment.","Wir prüfen die Genehmigung und erstellen Unterlagen für eine Änderung."),
        button:t("Check permit scope","Genehmigungsumfang klären"),service:"Povolení provozu zdroje"}}/>
    <div className={styles.actions}><button className={styles.secondary} onClick={()=>paused?pause(false):back()}>{t("Back","Zurück")}</button>
    {short && <button className={styles.primary} onClick={()=>expand(true)}>{t("Check limits and monitoring","Grenzwerte und Überwachung prüfen")}</button>}</div>
  </section>;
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
        {permitted && year!==2027 && <button className={styles.primary} onClick={()=>start(false)}>{t("Check 2026","2026 prüfen")}</button>}
        {future && year!==2026 && <button className={styles.primary} onClick={()=>start(true)}>{t("Check 2027","2027 prüfen")}</button>}
        {unknownCode && <button className={styles.secondary} onClick={unknownCode}>{t("I do not know the code","Ich kenne den Code nicht")}</button>}
      </div>
    </> : q ? <>
      <p className={styles.hint}>{q.help}</p>
      {q.helpSource && references([q.helpSource])}
      <div className={styles.choices}>{(options && options.length>5?options.slice(page*4,page*4+4):options)?.map(o=><button key={o.value} className={styles.option} onClick={()=>advance(o.value,o.label)}>{o.label}</button>)}
      {!!options && options.length>5 && <div className={styles.actions}>
        {page>0 && <button className={styles.secondary} onClick={()=>setPage(page-1)}>{t("Previous options","Vorherige Optionen")}</button>}
        {4*(page+1)<options.length && <button className={styles.secondary} onClick={()=>setPage(page+1)}>{t("More options","Weitere Optionen")}</button>}</div>}
      {options && !options.some(o=>o.value==="unknown" || o.value==="uncertain") && <button className={ui.textButton} onClick={()=>pause(true)}>{t("I need help with this question","Ich brauche Hilfe bei dieser Frage")}</button>}
      </div>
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
      <OperatorPlan locale={locale} year={operating?2027:2026} today={date} goal={full?"all":goal}
        cards={report} answers={current?.answers} choices={choices} code={source.code} label={caption}/>
      {report.map(c=><details key={c.id} className={ui.detail} data-state={c.state}>
        <summary><span className={ui.detailLabel}><span>{c.label}</span><strong>{c.headline}</strong></span></summary>
        <div className={ui.detailBody}>
        <p>{c.text}</p>
        {c.items?.map((i,n)=><p key={n}><strong>{i.label}: </strong>{i.text}</p>)}
        {c.scopes?.map(s=><section key={s.id}>
          <h4>{s.substance}</h4>
          <p>{s.appliesTo}</p><p><strong>{s.limit}</strong></p><p>{s.method}</p>
          {s.detail && <p>{s.detail}</p>}{references(s.sources)}
        </section>)}
        {c.schedule?.map((i,n)=><p key={n}><strong>{i.when}: </strong>{i.task}</p>)}
        {references(c.sources)}
      </div></details>)}
    </> : <p role="status">{t("The full assessment is not yet available in English for this combination. Please contact us with the source code and operating conditions.","Die vollständige Bewertung ist für diese Kombination noch nicht auf Deutsch verfügbar. Bitte nennen Sie uns Quellencode und Betriebsbedingungen.")}</p>}
    {error && <p role="alert">{source?t("Check the value and unit or select Unknown.","Prüfen Sie die Eingabe oder wählen Sie Unbekannt."):t("Enter a valid Annex 2 code.","Geben Sie einen gültigen Code aus Anlage 2 ein.")}</p>}
    {history.length>1 && <details>
      <summary>{t("Your answers","Ihre Angaben")}</summary>
      <ol>{history.slice(1).map((s,i)=><li key={i}><button className={css.choice} onClick={()=>{reset();setHistory(history.slice(0,i+1));}}>{s.display}</button></li>)}</ol>
    </details>}
    <div className={styles.actions}>
      <button className={styles.secondary} onClick={back}>{t("Back","Zurück")}</button>
      {source && <button className={styles.secondary} onClick={close}>{t("Initial assessment","Ersteinschätzung")}</button>}
    </div>
  </section>;
}
