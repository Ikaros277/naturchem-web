"use client";

import { useEffect, useRef, useState } from "react";
import { czechGuideDate, parseGuideQuantity } from "@/lib/boiler-guide";
import { unlistedSourceDuties } from "@/lib/air-unlisted-source";
import styles from "../pruvodce-plynovou-kotelnou/guide.module.css";
import { DetailCard, LeadCard } from "./DutyReport";
import { focusGuideHeading, GuideIcon, QuestionHeading } from "./GuideInterface";
import ui from "./flow.module.css";

export function UnlistedGuide({ onBack }: { onBack: () => void }) {
  const [step, setStep] = useState(0);
  const [reviewed, setReviewed] = useState("");
  const [kind, setKind] = useState("");
  const [power, setPower] = useState("");
  const [unknownPower, setUnknownPower] = useState(false);
  const [direct, setDirect] = useState("");
  const [error, setError] = useState("");
  const titleRef = useRef<HTMLHeadingElement>(null);
  const watts = unknownPower ? undefined : parseGuideQuantity(power, 3);
  const small = watts !== undefined && watts <= 300_000;
  useEffect(() => { focusGuideHeading(titleRef.current); }, [step]);

  const heading = ["Máte ověřeno, že zdroj nespadá do přílohy č. 2?", "Jaké zařízení posuzujete?", "Jaký je jmenovitý tepelný příkon v kW?",
    "Je zařízení navržené i pro přímé vytápění místa instalace?", "Obecná pravidla pro zdroj"][step];
  const steps = step === 0 ? [["yes", "Ano, zařazení mám ověřené"], ["no", "Zařazení si ještě potřebuji ověřit"]] :
    step === 1 ? [["solidWater", "Spalovací zařízení na pevná paliva pro teplovodní ústřední vytápění"],
      ["other", "Jiné zařízení nebo činnost"], ["unknown", "Typ zařízení si potřebuji ověřit"]] :
      step === 3 ? [["yes", "Ano"], ["no", "Ne"], ["unknown", "Nevím"]] : [];
  const pick = step === 0 ? reviewed : step === 1 ? kind : direct;

  function next() {
    if (step !== 2 && !pick || step === 2 && !unknownPower && watts === undefined) {
      setError(step === 2 ? "Zadejte příkon nebo zvolte, že jej neznáte." : "Vyberte jednu možnost.");
      return;
    }
    setError("");
    setStep(step === 0 ? 1 : step === 1 ? (kind === "solidWater" ? 2 : 4) : step === 2 && small ? 3 : 4);
  }

  const results = step === 4 ? unlistedSourceDuties(reviewed === "yes", czechGuideDate(new Date()), kind, watts, direct) : [];
  const goBack = () => { setError(""); if (step === 0) onBack(); else setStep(step === 4 ? (kind === "solidWater" ? (small ? 3 : 2) : 1) : step - 1); };
  return <section className={styles.panel + " " + ui.panel} aria-label="Obecné povinnosti nevyjmenovaného zdroje">
    <QuestionHeading phase={step === 4 ? "result" : step > 0 ? "conditions" : "source"} caption="Nevyjmenované zdroje"
      title={heading} id="unlisted-title" headingRef={titleRef}
      hint={step === 0 ? "Obecné povinnosti si můžete projít i před ověřením, zda do přílohy č. 2 patříte." :
        step === 2 ? "Údaj najdete na štítku nebo v technickém listu. Tepelný příkon se může lišit od udávaného výkonu." :
        step === 3 ? "Použijte určení výrobce, ne skutečný způsob vytápění." : undefined} />
    {steps.length > 0 && <fieldset className={styles.choices} aria-labelledby="unlisted-title">{steps.map(([id, label]) =>
      <label key={id} className={styles.option}><input type="radio" value={id} name={"unlisted-" + step} checked={pick === id}
        onChange={() => { setError(""); if (step === 0) setReviewed(id); else if (step === 1) setKind(id); else setDirect(id); }} /><strong>{label}</strong></label>)}</fieldset>}
    {step === 2 && <div className={styles.controls}>
      <label className={styles.field}>Tepelný příkon (kW)<input type="text" inputMode="decimal" autoComplete="off" maxLength={32} disabled={unknownPower}
        value={power} onChange={event => { setPower(event.target.value); setError(""); }} onKeyDown={event => { if (event.key === "Enter") next(); }} /></label>
      <label className={styles.unknownPower}><input type="checkbox" checked={unknownPower} onChange={event => { setUnknownPower(event.target.checked); setError(""); }} /> Údaj neznám</label>
    </div>}
    {error && <p className={styles.error} role="alert">{error}</p>}
    {results.length > 0 && <>
      <button type="button" className={ui.editButton} onClick={goBack}><GuideIcon name="tune" /> Upravit odpovědi</button>
      <LeadCard item={results[0]} />
      {results.length > 1 && <div className={ui.reportGroup}><div className={ui.detailStack}>{results.slice(1).map(item => <DetailCard key={item.id} item={item} />)}</div></div>}
    </>}
    <div className={styles.actions}>
      <button type="button" className={styles.secondary} onClick={step === 4 ? onBack : goBack}>{step === 4 ? "Zpět k výběru zdroje" : "Zpět"}</button>
      {step < 4 && <button type="button" className={styles.primary} onClick={next}>Pokračovat <span aria-hidden="true">→</span></button>}
    </div>
  </section>;
}
