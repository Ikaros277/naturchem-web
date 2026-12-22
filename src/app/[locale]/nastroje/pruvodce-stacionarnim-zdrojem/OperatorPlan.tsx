"use client";

import { useState } from "react";
import Link from "next/link";
import { leaveGuide } from "@/lib/guide-handoff";
import { contactUrl } from "@/lib/contact-url";
import { localizeHref } from "@/lib/i18n/navigation";
import { airSources, operatingHref2027, type AirSourceRef } from "@/lib/air-regulation-sources";
import { planText, type PlanLanguage, firstRegimes, firstCheckAvailable, calendarMode, calendarRows, calendarSources, type CalendarInput, type AirGoal } from "@/lib/air-calendar";
import { airAdvice, goalLabels, type Advice } from "@/lib/air-advice";
import { formatAirDate } from "@/lib/air-permit-context";
import type { DutyAnswers, DutyCard } from "@/lib/air-operator-rules";
import { GuideIcon } from "./GuideInterface";
import css from "./plan.module.css";

export function sourceLabel(key:AirSourceRef,locale:PlanLanguage) {
  const {label,href}=airSources[key];
  if(locale==="cs")return label;
  const en=locale==="en";
  if(href.includes("ispop.cz")) return en?"ISPOP forms (CZ)":"ISPOP-Formulare (CZ)";
  if(href.includes("mzp.gov.cz"))return (en?"Ministry guidance (CZ): ":"Ministeriumshinweis (CZ): ")+label;
  const m=href.match(/sb\/(\d{4})\/(\d+)(?:\/[^#]+)?(?:#(.+))?/);
  if(!m)return label;
  const ref=m[3]?.replace("par_","§ ").replace("pril_",en?"Annex ":"Anlage ").replaceAll(/-(odst|bod|cast|pism)_/g,". ");
  return (key.startsWith("law")?(en?"Act ":"Gesetz "):(en?"Decree ":"Verordnung "))+m[2]+"/"+m[1]+(ref?", "+ref:"")+" (CZ)";
}

type Props = {
  locale?:PlanLanguage;
  today:string; year:number; goal:AirGoal; code?:string; label:string; cards:DutyCard[];
  answers?:DutyAnswers; choices:string[]; advice?:Advice;
  links?:{label:string;href:string}[]; caution?:string;
};

export function OperatorPlan({locale='cs',today,year,goal,code="",label,cards,answers={},choices,advice,links=[],caution}:Props) {
  const t=planText(locale);
  const fmt=(value:string)=>locale==="en"?value:formatAirDate(value);
  const goals=goalLabels(locale);
  const [values,set] = useState<CalendarInput>({event:answers.targetDate==="unknown"?"":answers.targetDate});
  const first = firstCheckAvailable(cards,answers,code);
  const [done,mark] = useState<string[]>([]);
  function update(patch:CalendarInput) {
    set({...values,...patch});
    mark(old=>old.filter(id=>!["notice","cycle","gap","date","first","firstNotice"].includes(id)));
  }
  const plan = advice ?? airAdvice(cards,answers,goal,locale);
  const {years,records} = calendarMode(cards,answers,code);
  const rows = calendarRows(cards,answers,code,year,today,values,locale);
  const refs = new Set<AirSourceRef>(cards.flatMap(c=>[...c.sources,...(c.scopes??[]).flatMap(s=>s.sources)]));
  if (records) refs.add("lawDuties");
  if (years || first) { refs.add("decreePeriods"); refs.add("lawMeasure"); refs.add("ispopMeasurement"); }
  const sources = [...new Map([...links,...Array.from(refs,key=>({
    label:sourceLabel(key,locale),href:year===2027?operatingHref2027(key):airSources[key].href
  })),...(years||first?calendarSources(locale):[])].map(item=>[item.href,item])).values()];
  const context = [goals[goal],label,...choices];
  const dates = [first && values.event && t("Datum spuštění nebo změny: ", "Commissioning or change: ", "Inbetriebnahme oder Änderung: ")+fmt(values.event),
    first && values.first && (values.first==="waste"?t("Potvrzeno tepelné zpracování odpadu (§ 3 odst. 2)", "Thermal waste treatment confirmed (Section 3(2))", "Thermische Abfallbehandlung bestätigt (§ 3 Abs. 2)"):t("Potvrzen režim § 3 odst. 1 mimo tepelné zpracování odpadu", "Section 3(1) confirmed, excluding thermal waste treatment", "§ 3 Abs. 1 bestätigt, keine thermische Abfallbehandlung")),
    values.last && t("Poslední měření: ", "Last measurement: ", "Letzte Messung: ")+fmt(values.last),
    values.planned && t("Plánované měření: ", "Planned measurement: ", "Geplante Messung: ")+fmt(values.planned)].filter(Boolean);
  const message = [t("Prosím o konzultaci: ", "Please advise: ", "Bitte um Beratung: ")+plan.button+".", t("Rok ", "Year ", "Jahr ")+year,...context,...dates,t("Místo provozu a doplnění: ", "Site and additional information: ", "Standort und weitere Angaben: ")].join("\n").slice(0,3900);
  const href = localizeHref(contactUrl(plan.service).replace("#","&from=pruvodce#"),locale);
  return <div className={css.plan}>
    <div className={css.next}><span>{t("Co pro Vás platí", "What applies to you", "Was für Sie gilt")}</span><h3>{plan.title}</h3><p>{plan.action}</p>
      {caution && <p>{caution}</p>}
    </div>
    {cards.length>1 && <div className={css.factList}>{cards.filter(c=>c.state==="rule" && ["limits","periodic","monitor","initial"].includes(c.id) && c.headline!==plan.title && (c.id!=="initial" || answers.stage!=="running"))
      .map(c=><div key={c.id}><small>{c.label} – {c.state==="rule"?t("výchozí pravidlo", "standard rule", "Grundregel"):c.state==="permit"?t("podle povolení", "see permit", "laut Genehmigung"):t("k ověření", "check required", "zu prüfen")}</small>
        <strong>{c.headline}</strong>
        {c.id==="limits" && <p>{c.text}</p>}
      </div>)}</div>}
    <div className={css.help}>
      <h3>{t("S čím Vám pomůžeme", "How we can help", "So unterstützen wir Sie")}</h3><p>{plan.help}</p>
      <p>{t("Stačí stručný popis provozu. Pokud máte po ruce podklady, můžete je přiložit.","A short description of your operation is enough. Feel free to attach any documents you have.","Eine kurze Beschreibung Ihres Betriebs genügt. Vorhandene Unterlagen können Sie beifügen.")}</p>
      <Link prefetch={false} href={href} onClick={e=>{
        if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button===0)
          leaveGuide({services:[plan.service],message});
      }}>{plan.button} <GuideIcon name="arrow"/></Link>
      <details><summary>{t("Náhled poptávky", "Preview enquiry", "Anfrage ansehen")}</summary><p>{message}</p><small>{t("Text můžete ve formuláři upravit. Nic se neodešle automaticky.", "You can edit this in the form. Nothing is sent automatically.", "Sie können den Text im Formular bearbeiten. Es wird nichts automatisch gesendet.")}</small></details>
    </div>
    {rows.length>0 && <section className={css.calendar} aria-label={t("Kalendář povinností", "Compliance calendar", "Fristenkalender")}>
      <h3><GuideIcon name="clock"/>{t(" Kalendář povinností", " Compliance calendar", " Fristenkalender")}</h3>
      {first && <>
        <p>{t("První uvedení do provozu, změna paliva, suroviny či tepelně zpracovávaného odpadu v povolení nebo zásah do konstrukce či vybavení s možným vlivem na emise mohou vyžadovat samostatné měření. Pro výpočet je potřeba znát režim prvního měření. Pokud ho neznáte, prověříme ho za Vás.", "Commissioning, a permit change affecting fuel, raw material or thermally treated waste, or a modification of the installation or equipment that could affect emissions may require a separate test. The calculator requires a confirmed testing regime. We can check this for you.", "Die Erstinbetriebnahme, eine Änderung der genehmigten Brennstoffe, Rohstoffe oder thermisch behandelten Abfälle sowie bauliche oder technische Eingriffe mit möglichen Emissionsänderungen können eine gesonderte Messung erfordern. Wir klären für Sie, welche Regelung der Berechnung zugrunde liegt.")}</p>
        <div className={css.dates}>
          <label>{t("Datum spuštění nebo změny", "Commissioning or change date", "Datum der Inbetriebnahme oder Änderung")}<input type="date" min={year+"-01-01"} max={year+"-12-31"}
            value={values.event??""} onChange={e=>update({event:e.target.value})}/></label>
          <label>{t("Ověřený režim prvního měření", "Confirmed initial test rule", "Bestätigte Regel zur Erstmessung")}<select value={values.first??""} onChange={e=>update({first:e.target.value})}>
            <option value="">{t("Zatím neověřeno", "Not yet verified", "Noch ungeklärt")}</option>
            {firstRegimes(code).includes("regular") && <option value="regular">{t("§ 3 odst. 1 – mimo tepelné zpracování odpadu", "Section 3(1) – no thermal waste treatment", "§ 3 Abs. 1 – keine thermische Abfallbehandlung")}</option>}
            {firstRegimes(code).includes("waste") && <option value="waste">{t("§ 3 odst. 2 – tepelné zpracování odpadu", "Section 3(2) – thermal waste treatment", "§ 3 Abs. 2 – thermische Abfallbehandlung")}</option>}
          </select></label>
          <label>{t("Domluvený začátek měření (volitelně)", "Agreed first day of testing (optional)", "Vereinbarter Messbeginn (optional)")}<input type="date" min={values.event || year+"-01-01"}
            value={values.planned??""} onChange={e=>update({planned:e.target.value})}/></label>
        </div></>}
      {years>0 && <>
        <p>{t("Vyplňte data, která znáte. Použijte den měření uvedený v protokolu.", "Enter the dates you know. Use the actual test date in the report.", "Tragen Sie die bekannten Daten ein. Maßgeblich ist das Messdatum im Bericht.")}</p>
        <div className={css.dates}>
          <label>{t("Poslední pravidelné měření", "Last periodic measurement", "Letzte regelmäßige Messung")}<input type="date" min="2013-01-01" max={today}
            value={values.last??""} onChange={e=>update({last:e.target.value})}/></label>
          <label>{t("První den plánovaného měření", "Planned first day of testing", "Erster geplanter Messtag")}<input type="date" min={today.slice(0,4)===String(year)?today:year+"-01-01"} max={year+"-12-31"}
            value={values.planned??""} onChange={e=>update({planned:e.target.value})}/></label>
        </div>
        <label className={css.confirm}><input type="checkbox" checked={!!values.unchanged} onChange={e=>update({unchanged:e.target.checked})}/>
          {t("Jde o stejný výduch a látku. Od zadaného data neproběhlo další jednorázové měření a nezměnila se technologie, četnost ani podmínky měření.", "Same outlet and pollutant. There has been no other spot test since this date and no change to the process, frequency or measurement conditions.", "Gleiche Austrittsstelle und gleicher Stoff. Seit diesem Datum gab es keine weitere Einzelmessung und keine Änderung von Verfahren, Turnus oder Messbedingungen.")}</label>
      </>}
      <div aria-live="polite">
        {rows.map(r=><div key={r.id} className={css.row} data-state={r.check?"check":done.includes(r.id)?"done":"todo"}>
          <div><strong>{r.when}</strong><small>{r.check?t("K ověření", "Check required", "Zu prüfen"):done.includes(r.id)?t("Vyřízeno", "Done", "Erledigt"):r.id==="gap"?t("Odstup", "Gap", "Abstand"):t("V plánu", "Planned", "Geplant")}</small></div>
          <div>{r.text}
            {!r.check && r.id!=="gap" && <label className={css.confirm}>
              <input type="checkbox" checked={done.includes(r.id)} onChange={()=>mark(done.includes(r.id)?done.filter(id=>id!==r.id):[...done,r.id])}/> {t("Vyřízeno","Done","Erledigt")}
            </label>}
          </div>
        </div>)}
      </div>
      <small>{t("Termíny platí pro zadané podmínky. Stav si označujete sami. Po opuštění výsledku se smaže. Průvodce nic nehlásí do ISPOP.", "Dates depend on your input. You mark tasks as complete yourself. They are cleared when you leave this result. The guide does not file anything with ISPOP.", "Die Fristen beruhen auf Ihren Angaben. Sie markieren Aufgaben selbst als erledigt. Die Markierungen werden beim Verlassen des Ergebnisses gelöscht. Der Assistent sendet keine Meldung an ISPOP.")}</small>
    </section>}
    {sources.length>0 && <details className={css.refs}><summary>{t("Předpisy a podklady k výsledku", "Legislation and sources", "Rechtsgrundlagen und Quellen")}</summary>
      {sources.map(item=><a key={item.href} href={item.href} target="_blank" rel="noreferrer">{item.label}</a>)}</details>}
  </div>;
}
