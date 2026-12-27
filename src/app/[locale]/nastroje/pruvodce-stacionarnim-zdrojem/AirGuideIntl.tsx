"use client";

import { contactFormHref } from "@/lib/contact-url";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { boilerRules } from "@/lib/boiler-guide";
import { localizeHref } from "@/lib/i18n/navigation";
import { airScreen, type Answers, type Language } from "@/lib/i18n/duty-guide/air-screen";
import { boilerGuidePath } from "@/lib/stationary-source-guide";
import { useAirGuideDate } from "./AirGuidePeriod";
import dynamic from "next/dynamic";
import type { AirGoal } from "@/lib/air-calendar";
import { assessSource } from "@/lib/stationary-source-guide";
import { OperatorPlan } from "./OperatorPlan";
import { focusGuideHeading } from "./GuideInterface";
import { CodeAssessment } from "./CodeAssessment";
import { OperatingSteps } from "./OperatingSteps";
import { EmissionCheckIntl } from "./EmissionCheckIntl";
import styles from "../pruvodce-plynovou-kotelnou/guide.module.css";

const AirStartIntl=dynamic(()=>import("./AirStartIntl").then(m=>m.AirStartIntl));

export function AirGuideIntl({ locale, mode }: { locale: Language; mode: "boiler" | "source" }) {
  const date = useAirGuideDate();
  const [detail,setDetail] = useState(false);
  const available = !!date && date >= "2026-11-21" && date <= "2027-12-31";
  const t = (en: string, de: string) => locale === "en" ? en : de;
  const title = mode === "boiler" ? t("Natural gas boilers", "Erdgaskessel") : t("Stationary emission sources", "Ortsfeste Emissionsquellen");
  return <main className={styles.page} lang={locale}>
    <header className={styles.hero}><div className={styles.heroInner}>
      <p className={styles.preview}>{t("Czech Republic · Initial assessment", "Tschechien · Ersteinschätzung")}</p>
      <h1>{title}</h1>
      <p className={styles.heroDescription}>{t("Check the classification of one activity at a time.", "Prüfen Sie die Einstufung für jeweils eine Tätigkeit.")}</p>
    </div></header>
    <div className={styles.layout}>
      {!date ? <p role="status">{t("Checking the date…", "Datum wird geprüft…")}</p>
        : mode==="source" && available ? <AirStartIntl locale={locale} date={date} key={date+locale}/> : detail && available ? <EmissionCheckIntl key={date + locale} date={date} locale={locale} close={()=>setDetail(false)} />
        : date > boilerRules.reviewThrough ? <section className={styles.panel}>
          <h2 className={styles.question}>{t("Which conditions apply to your installation?", "Welche Anforderungen gelten für Ihre Anlage?")}</h2>
          <p>{t("The classification check covers 2026. Please specify the technology, rated capacity and operating period.", "Die Einstufung gilt für 2026. Nennen Sie uns Technologie, Auslegungskapazität und Betriebszeitraum.")}</p>
          {date.startsWith("2027-") && <button type="button" className={styles.primary} onClick={()=>setDetail(true)}>{t("Check a permit code for 2027", "Genehmigungscode für 2027 prüfen")}</button>}
        </section> : <Flow key={date + locale + mode} date={date} locale={locale} mode={mode} />}
      <aside className={styles.sidebar}><div className={styles.sidebarInner}>
        {mode==="boiler" && !detail && available && date <= boilerRules.reviewThrough && <button type="button" className={styles.primary} onClick={()=>setDetail(true)}>{t("Check limits and measurement intervals by code","Grenzwerte und Messturnus nach Code prüfen")}</button>}
        <h2>{t("Discuss your installation", "Ihre Anlage besprechen")}</h2>
        <p>{t("We can check the classification, permit conditions and required measurements.", "Wir prüfen die Einstufung, die Genehmigungsauflagen und den Messbedarf.")}</p>
        <a href={localizeHref(contactFormHref, locale)}>{t("Contact NATURCHEM", "Kontakt zu NATURCHEM")}</a>
      </div></aside>
    </div>
  </main>;
}

export function Flow({ date, locale, mode, goal="all",leave }: { goal?:AirGoal;leave?:()=>void; date: string; locale: Language; mode: "boiler" | "source" }) {
  const t = (en: string, de: string) => locale === "en" ? en : de;
  const [more,setMore]=useState(false);
  const [showReport,setReport]=useState(false);
  const [byCode, setByCode] = useState(false);
  const [history, setHistory] = useState<Answers[]>([{}]);
  const [error, setError] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);
  const current = history[history.length - 1];
  const screen = airScreen(locale,mode,current,date);
  const { input, limits, choices } = screen;
  const values = boilerRules.limits;
  useEffect(() => {
    if (started.current || leave) focusGuideHeading(title.current);
    started.current = true;
  }, [history,leave,more,showReport]);
  function advance(answer: Answers) {
    const next = { ...current, ...answer };
    if (airScreen(locale, mode, next, date).invalid) { setError(true); return; }
    setError(false);
    setMore(false);
    setHistory([...history, next]);
  }
  const done = !input && !choices;
  const result=done && mode==="source"?assessSource(current,date):undefined;
  const selection=history.slice(0,-1).map((prior,i)=>{
    const step=airScreen(locale,mode,prior,date);
    const next=history[i+1];
    const answer=step.input && next[step.input.key];
    const detail=answer ? answer.unknown?t("Unknown","Unbekannt"):answer.value.trim().split(/\r?\n/).join("; ")+" "+answer.unit.replace("/rok",t("/year","/Jahr")).replace("/den",t("/day","/Tag")) :
      step.choices?.find(o=>Object.entries(o.answer).every(([k,v])=>next[k as keyof Answers]===v))?.label;
    return step.title+" "+(detail??"");
  });
  if(showReport && result?.kind==="listed")return <EmissionCheckIntl date={date} locale={locale} goal={goal} year={2026} close={()=>setReport(false)}
    notes={selection} initial={{code:result.rule.code,basis:"screening",label:screen.title,amount:result.amount,gasBoiler:result.rule.gasBoiler,aggregate:result.aggregate}}/>;
  if (byCode) return <CodeAssessment locale={locale} leave={() => setByCode(false)} />;
  return <section className={styles.panel} aria-labelledby="air-step">
    <p className={styles.eyebrow}>{done ? t("Result", "Ergebnis") : t("Step ", "Schritt ") + history.length}</p>
    <h2 className={styles.question} id="air-step" tabIndex={-1} ref={title}>{screen.title}</h2>
    {screen.code && <p className={styles.resultBadges}><span>{t("Annex 2, code ", "Anhang 2, Code ") + screen.code}</span></p>}
    {screen.detail && <p className={styles.hint}>{screen.detail}</p>}
    {mode === "source" && history.length === 1 && <div className={styles.actions}>
      <button className={styles.secondary} onClick={() => setByCode(true)}>{t("I know the source code", "Ich kenne den Quellencode")}</button>
    </div>}
    {choices && <div className={styles.choices}>{(choices.length>5?(more?choices.slice(4):choices.slice(0,4)):choices).map(({ label, answer }) =>
      <button key={label} type="button" className={styles.option} onClick={() => advance(answer)}>{label}</button>)}
      {choices.length>5 && <button className={styles.secondary} onClick={()=>setMore(!more)}>{more?t("Previous options","Vorherige Optionen"):t("More options","Weitere Optionen")}</button>}</div>}
    {input && <form className={styles.controls} key={input.key} onSubmit={event => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      advance({ [input.key]: { value: String(data.get("amount")), unit: String(data.get("unit")), unknown: false } });
    }}>
      <p>{t("Use a decimal point or comma. Do not use thousands separators.", "Verwenden Sie Dezimalpunkt oder Komma, keine Tausendertrennzeichen.")}
        {input.list && t(" Enter 2–20 values, one per line in the same unit.", " 2–20 Werte gleicher Einheit eingeben, einen je Zeile.")}</p>
      <div className={styles.powerRow}>
        <label className={styles.field}>{t("Value", "Wert")}
          {input.list ? <textarea name="amount" rows={4} required style={{maxWidth:"100%"}} /> : <input name="amount" inputMode="decimal" required />}
        </label>
        <label className={styles.field}>{t("Unit", "Einheit")}
          <select name="unit">{input.units.map(unit => <option key={unit} value={unit}>
            {unit.replace("EO", t("PE","EW")).replace("/rok",t("/year","/Jahr")).replace("/den",t("/day","/Tag"))}
          </option>)}</select>
        </label>
      </div>
      {error && <p role="alert" className={styles.error}>{t("Check the value, unit and number of entries.", "Prüfen Sie Wert, Einheit und Anzahl der Eingaben.")}</p>}
      <div className={styles.actions}>
        <button className={styles.primary}>{t("Continue", "Weiter")}</button>
        <button type="button" className={styles.secondary} onClick={() => advance({ [input.key]: { value: "", unit: input.units[0], unknown: true } })}>{t("Value unknown","Wert unbekannt")}</button>
      </div>
    </form>}
    {limits && <>
      <dl className={styles.limits}>
        <div><dt>NOₓ</dt><dd>{values.nox} mg/m³</dd></div>
        <div><dt>CO</dt><dd>{values.co} mg/m³</dd></div>
      </dl>
      <p>{t("Dry gas at normal conditions", "Trockenes Abgas im Normzustand")}, {values.referenceOxygen} % O₂.</p>
      {limits.conditional && <p className={styles.reference}>
        {t("Note 3: the operator must demonstrate that even a low-NOₓ burner cannot technically achieve the standard limit before the following value can be considered:", "Fußnote 3: Der Betreiber muss nachweisen, dass der Regelwert auch mit einem emissionsarmen Brenner technisch nicht erreichbar ist. Erst dann kommt dieser Wert in Betracht:")} {values.conditionalNox} mg/m³ NOₓ.{" "}
        <a href={boilerRules.sources.noxCondition}>{t("Ministry guidance (CZ)", "Ministeriumshinweis (CZ)")}</a>
      </p>}
    </>}
    {result?.kind==="listed" && <button className={styles.primary} onClick={()=>setReport(true)}>{t("Check obligations","Pflichten prüfen")}</button>}
    {result && result.kind!=="listed" && <OperatorPlan locale={locale} cards={[]} today={date} year={2026} goal={goal} label={screen.title}
      choices={selection} links={[{label:t("Act 201/2012, Annex 2","Gesetz 201/2012, Anlage 2"),href:boilerRules.sources.classification},{label:"§ 4b",href:boilerRules.sources.aggregation}]}
      advice={{title:screen.title,action:screen.detail??"",button:t("Check classification","Einstufung klären"),service:"Odborné posudky",help:t("We can check your design data and site layout.","Wir prüfen Ihre Auslegungsdaten und die Anlagenanordnung.")}}/>}
    {screen.code && mode==="boiler" && limits && <OperatingSteps key={history.length} code={screen.code} locale={locale} permit={current.permit} />}
    {screen.boiler && <p><Link href={`/${locale}${boilerGuidePath}`} prefetch={false}>{t("Check boiler conditions", "Kesselbedingungen prüfen")}</Link></p>}
    {done && <div className={styles.sources}>
      <a href={boilerRules.sources.classification}>{t("Act 201/2012, Annex 2", "Gesetz 201/2012, Anhang 2")}</a>{" / "}
      <a href={boilerRules.sources.aggregation}>§ 4b</a>{" / "}
      {current.technology === "store" && <p><a href="https://mzp.gov.cz/system/files/2026-03/OOO_sdeleni_12_1_20260206.pdf">{t("Open storage areas: ministry guidance (CZ)", "Offene Lagerflächen: Ministeriumshinweis (CZ)")}</a></p>}
      <a href={boilerRules.sources.permit}>§ 12</a>
      {limits && <p><a href={boilerRules.sources.limits}>415/2012 Sb., 3.1.1</a></p>}
    </div>}
    {history.length===1 && leave && <button className={styles.secondary} onClick={leave}>{t("Back","Zurück")}</button>}
    {history.length > 1 && <div className={styles.actions}>
      <button className={styles.secondary} onClick={() => {setError(false);setMore(false);setHistory(history.slice(0,-1));}}>{t("Back","Zurück")}</button>
      <button className={styles.secondary} onClick={() => {setError(false);setMore(false);setHistory([{}]);}}>{t("Start again","Neu starten")}</button>
    </div>}
  </section>;
}
