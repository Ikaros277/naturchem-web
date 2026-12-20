"use client";

import { useState } from "react";
import { OperatingSteps } from "./OperatingSteps";
import { annexSourceRows } from "@/lib/air-source-codes";
import type { AirCase, DutyAnswers } from "@/lib/air-operator-rules";
import { parseGuideQuantity } from "@/lib/boiler-guide";
import { checkCode, codeChoices } from "@/lib/i18n/duty-guide/air-code";
import type { Language } from "@/lib/i18n/duty-guide/air-screen";
import styles from "../pruvodce-plynovou-kotelnou/guide.module.css";

export function CodeAssessment({ locale, leave }: { locale: Language; leave: () => void }) {
  const t = (en: string, de: string) => locale === "de" ? de : en;
  const [code, setCode] = useState("");
  const [source, select] = useState<AirCase>();
  const [history, setHistory] = useState<DutyAnswers[]>([{}]);
  const [error, setError] = useState(false);
  const a = history[history.length - 1];
  const rows = codeChoices(code,locale);
  const state = source && checkCode(source,a,locale);
  function next(value: string) {
    if (!state?.field) return;
    setError(false);
    setHistory([...history,{...a,[state.field]:value}]);
  }
  return <section className={styles.panel} aria-live="polite">
    {!source && <><h2 className={styles.question}>{t("Check an Annex 2 entry", "Eintrag in Anhang 2 prüfen")}</h2>
      <label className={styles.field}>{t("Source code, e.g. 9.10", "Quellencode, z. B. 9.10")}
        <input value={code} maxLength={14} onChange={event => setCode(event.target.value)} />
      </label>
      {code && !rows.length && <p>{t("Check the full code including dots.", "Prüfen Sie den vollständigen Code einschließlich der Punkte.")}</p>}
      <div className={styles.choices}>{rows.map(row => <button className={styles.option} key={row.annexRow} onClick={() => select(row)}>{row.label}</button>)}</div>
    </>}
    {source && state && <>
      <p className={styles.eyebrow} style={{textTransform: 'none'}}>{source.code}: {source.label}</p>
      <details className={styles.sources}>
        <summary>{t("Original Czech entry", "Tschechischer Originaleintrag")}</summary>
        <p lang="cs">{annexSourceRows[source.annexRow!][1]}</p>
      </details>
      {state.field && <h2 className={styles.question}>{state.title}</h2>}
      {state.options && <div className={styles.choices}>{state.options.map(o =>
        <button key={o.value} className={styles.option} onClick={() => next(o.value)}>{o.label}</button>)}</div>}
      {state.units && <form className={styles.controls} key={state.field} onSubmit={event => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const unit = state.units?.[Number(data.get("unit"))];
        const value = unit && parseGuideQuantity(String(data.get("amount")),unit.decimals,true);
        if (value === undefined) setError(true); else next(String(value));
      }}>
        <p>{t("Enter the design value without thousands separators. Use a decimal point or comma.", "Geben Sie den Auslegungswert ohne Tausendertrennzeichen ein. Dezimalpunkt oder Komma sind möglich.")}</p>
        <div className={styles.powerRow}>
          <label className={styles.field}>{t("Value","Wert")}<input name="amount" inputMode="decimal" required /></label>
          <label className={styles.field}>{t("Unit","Einheit")}<select name="unit">{state.units.map((unit,i) =>
            <option key={unit.label} value={i}>{unit.label}</option>)}</select></label>
        </div>
        {error && <p role="alert">{t("Check the value and unit.", "Prüfen Sie Wert und Einheit.")}</p>}
        <div className={styles.actions}><button className={styles.primary}>{t("Continue","Weiter")}</button>
          <button type="button" className={styles.secondary} onClick={() => next("unknown")}>{t("Value unknown","Wert unbekannt")}</button></div>
      </form>}
      {state.status && <><h2 className={styles.question}>{t("Classification check", "Prüfergebnis")}</h2><p>{state.text}</p>
        <a href="https://e-sbirka.gov.cz/sb/2012/201/2026-01-01#pril_2">{t("Act 201/2012, Annex 2","Gesetz 201/2012, Anhang 2")}</a></>}
      {state.status === "confirmed" && !(source.code === "13" && a.eligibilityVariant === "requested") && <OperatingSteps key={history.length} locale={locale} code={source.code} />}
    </>}
    <div className={styles.actions}>
      {source && <button className={styles.secondary} onClick={() => {
        setError(false);
        if (history.length > 1) setHistory(history.slice(0,-1)); else select(undefined);
      }}>{t("Back","Zurück")}</button>}
      <button className={styles.secondary} onClick={leave}>{t("Choose by activity","Nach Tätigkeit auswählen")}</button>
    </div>
  </section>;
}
