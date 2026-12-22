"use client";

import { useEffect, useRef, useState } from "react";
import { czechGuideDate, parseGuideQuantity } from "@/lib/boiler-guide";
import { unlistedSourceDuties } from "@/lib/air-unlisted-source";
import styles from "../pruvodce-plynovou-kotelnou/guide.module.css";
import { OperatorPlan } from "./OperatorPlan";
import css from "./plan.module.css";
import { DetailCard } from "./DutyReport";
import { focusGuideHeading, GuideIcon, QuestionHeading } from "./GuideInterface";
import ui from "./flow.module.css";

import type { DutyCard } from "@/lib/air-operator-rules";
import { planText, type PlanLanguage } from "@/lib/air-calendar";

export function UnlistedGuide({ onBack, locale="cs", translate }: { onBack: () => void; locale?:PlanLanguage; translate?:(cards:DutyCard[])=>DutyCard[]|undefined }) {
  const t=planText(locale);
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

  const heading = [t("Máte ověřeno, že zdroj nespadá do přílohy č. 2?","Have you verified that your source falls outside Annex 2?","Haben Sie geprüft, dass die Quelle nicht unter Anlage 2 fällt?"), t("Jaké zařízení posuzujete?","Which equipment are you assessing?","Um welche Anlage geht es?"), t("Jaký je jmenovitý tepelný příkon v kW?","What is the rated thermal input in kW?","Wie hoch ist die Nennwärmebelastung in kW?"),
    t("Je zařízení navržené i pro přímé vytápění místa instalace?","Is the unit also designed to heat the room where it is installed directly?","Ist das Gerät auch für die direkte Beheizung des Aufstellraums vorgesehen?"), t("Obecná pravidla pro zdroj","General operating rules","Allgemeine Betriebsvorschriften")][step];
  const steps = step === 0 ? [["yes", t("Ano, zařazení mám ověřené","Yes, I have verified the classification","Ja, die Einstufung ist geprüft")], ["no", t("Zařazení si ještě potřebuji ověřit","I still need to verify the classification","Ich muss die Einstufung noch prüfen")]] :
    step === 1 ? [["solidWater", t("Spalovací zařízení na pevná paliva pro teplovodní ústřední vytápění","Solid-fuel unit for hot-water central heating","Festbrennstoffanlage für eine Warmwasserzentralheizung")],
      ["other", t("Jiné zařízení nebo činnost","Other equipment or activity","Andere Anlage oder Tätigkeit")], ["unknown", t("Typ zařízení si potřebuji ověřit","I need to check the type of unit","Ich muss den Anlagentyp prüfen")]] :
      step === 3 ? [["yes", t("Ano","Yes","Ja")], ["no", t("Ne","No","Nein")], ["unknown", t("Nevím","I do not know","Unbekannt")]] : [];
  const pick = step === 0 ? reviewed : step === 1 ? kind : direct;

  function next(selection?: string) {
    if (step !== 2 && !selection && !pick || step === 2 && !unknownPower && watts === undefined) {
      setError(step === 2 ? t("Zadejte příkon nebo zvolte, že jej neznáte.","Enter the thermal input or select the option for unknown input.","Geben Sie die Nennwärmebelastung an oder wählen Sie „Unbekannt“.") : t("Vyberte jednu možnost.","Select one option.","Wählen Sie eine Antwort."));
      return;
    }
    setError("");
    setStep(step === 0 ? 1 : step === 1 ? ((selection??kind) === "solidWater" ? 2 : 4) : step === 2 && small ? 3 : 4);
  }

  const original = step === 4 ? unlistedSourceDuties(reviewed === "yes", czechGuideDate(new Date()), kind, watts, direct) : [];
  const results=translate ? translate(original) ?? [] : original;
  const goBack = () => { setError(""); if (step === 0) onBack(); else setStep(step === 4 ? (kind === "solidWater" ? (small ? 3 : 2) : 1) : step - 1); };
  return <section className={styles.panel + " " + ui.panel} aria-label={t("Obecné povinnosti nevyjmenovaného zdroje","General duties for sources outside Annex 2","Allgemeine Pflichten für Quellen außerhalb von Anlage 2")}>
    {locale==="cs"?<QuestionHeading phase={step === 4 ? "result" : step > 0 ? "conditions" : "source"} caption={t("Nevyjmenované zdroje","Sources outside Annex 2","Quellen außerhalb von Anlage 2")}
      title={heading} id="unlisted-title" headingRef={titleRef}
      hint={step === 0 ? t("Obecné povinnosti si můžete projít i před ověřením, zda do přílohy č. 2 patříte.","You can review the general duties before confirming the classification.","Sie können die allgemeinen Pflichten bereits vor der Einstufung prüfen.") :
        step === 2 ? t("Údaj najdete na štítku nebo v technickém listu. Tepelný příkon se může lišit od udávaného výkonu.","Check the nameplate or data sheet. Thermal input can differ from the stated output.","Sie finden den Wert auf dem Typenschild oder im Datenblatt. Die Nennwärmebelastung kann von der angegebenen Wärmeleistung abweichen.") :
        step === 3 ? t("Použijte určení výrobce, ne skutečný způsob vytápění.","Use the intended purpose specified by the manufacturer, even if you run the unit differently.","Maßgeblich ist der vom Hersteller vorgesehene Zweck, auch wenn Sie die Anlage anders nutzen.") : undefined} />:<>
      <h2 tabIndex={-1} ref={titleRef} id="unlisted-title" className={styles.question}>{heading}</h2>
      <p>{step === 0 ? t("Obecné povinnosti si můžete projít i před ověřením, zda do přílohy č. 2 patříte.","You can review the general duties before confirming the classification.","Sie können die allgemeinen Pflichten bereits vor der Einstufung prüfen.") :
        step === 2 ? t("Údaj najdete na štítku nebo v technickém listu. Tepelný příkon se může lišit od udávaného výkonu.","Check the nameplate or data sheet. Thermal input can differ from the stated output.","Sie finden den Wert auf dem Typenschild oder im Datenblatt. Die Nennwärmebelastung kann von der angegebenen Wärmeleistung abweichen.") :
        step === 3 ? t("Použijte určení výrobce, ne skutečný způsob vytápění.","Use the intended purpose specified by the manufacturer, even if you run the unit differently.","Maßgeblich ist der vom Hersteller vorgesehene Zweck, auch wenn Sie die Anlage anders nutzen.") : undefined}</p>
    </>}
    {steps.length > 0 && <fieldset className={styles.choices} aria-labelledby="unlisted-title">{steps.map(([id, label]) =>
      <button key={id} type="button" className={css.choice} aria-pressed={pick===id}
        onClick={() => { if (step === 0) setReviewed(id); else if (step === 1) { setKind(id); setDirect(""); setPower(""); setUnknownPower(false); } else setDirect(id); next(id); }}>{label}</button>)}</fieldset>}
    {step === 2 && <div className={styles.controls}>
      <label className={styles.field}>{t("Tepelný příkon (kW)","Thermal input (kW)","Nennwärmebelastung (kW)")}<input type="text" inputMode="decimal" autoComplete="off" maxLength={32} disabled={unknownPower}
        value={power} onChange={event => { setPower(event.target.value); setError(""); }} onKeyDown={event => { if (event.key === "Enter") next(); }} /></label>
      <label className={styles.unknownPower}><input type="checkbox" checked={unknownPower} onChange={event => { setUnknownPower(event.target.checked); setError(""); }} /> {t("Údaj neznám","Input unknown","Unbekannt")}</label>
    </div>}
    {error && <p className={styles.error} role="alert">{error}</p>}
    {step===4 && !results.length && <p role="alert">{t("Ověřte zařazení s námi.","Please contact us to check the classification.","Bitte klären Sie die Einstufung mit uns.")}</p>}
    {results.length > 0 && <>
      <button type="button" className={ui.editButton} onClick={goBack}><GuideIcon name="tune" /> {t("Upravit odpovědi","Edit answers","Antworten ändern")}</button>
      <OperatorPlan locale={locale} cards={results} goal="permit" today={czechGuideDate(new Date())} year={2026}
        label={t("Posouzení nevyjmenovaného zdroje","Assessment of a source outside Annex 2","Prüfung einer Quelle außerhalb von Anlage 2")} choices={[reviewed==="yes"?t("Zařazení ověřeno","Classification verified","Einstufung geprüft"):t("Zařazení neověřeno","Classification pending","Einstufung offen"),
          kind==="solidWater"?t("Teplovodní zařízení na pevná paliva – ","Solid-fuel hot-water heating – ","Festbrennstoff-Warmwasserheizung – ")+(unknownPower?t("neznámý příkon","thermal input unknown","Nennwärmebelastung unbekannt"):power+" kW"):kind==="other"?t("Jiné zařízení","Other equipment","Andere Anlage"):t("Neznámý typ","Unknown type","Typ unbekannt"),
          ...(kind==="solidWater" && small ? [t("Přímé vytápění: ","Direct heating: ","Direkte Beheizung: ")+(direct==="yes"?t("ano","yes","ja"):direct==="no"?t("ne","no","nein"):t("nevím","unknown","unbekannt"))]:[])]}
        advice={{title:results[0].headline,action:results[0].text,help:t("Projdeme s Vámi technický list a související zařízení. Vysvětlíme, které podmínky platí pro Váš provoz.","We will review your data sheet and related equipment with you and explain which conditions apply to your installation.","Wir prüfen mit Ihnen das Datenblatt und die zugehörigen Anlagen. Wir erläutern die für Ihren Betrieb geltenden Bedingungen."),
          service:"Odborné posudky",button:t("Probrat podmínky provozu","Discuss operating requirements","Betriebsbedingungen besprechen")}}/>
      {results.length > 1 && <div className={ui.reportGroup}><div className={ui.detailStack}>{results.slice(1).map(item => locale==="cs"?<DetailCard key={item.id} item={item} />:<section key={item.id}>
        <h3>{item.headline}</h3><p>{item.text}</p>
        {item.items?.map(entry=><p key={entry.label}><strong>{entry.label}</strong> {entry.text}</p>)}
      </section>)}</div></div>}
    </>}
    <div className={styles.actions}>
      <button type="button" className={styles.secondary} onClick={step === 4 ? onBack : goBack}>{step === 4 ? t("Zpět k výběru zdroje","Back to source selection","Zurück zur Quellenauswahl") : t("Zpět","Back","Zurück")}</button>
      {step === 2 && <button type="button" className={styles.primary} onClick={()=>next()}>{t("Pokračovat","Continue","Weiter")} <span aria-hidden="true">→</span></button>}
    </div>
  </section>;
}
