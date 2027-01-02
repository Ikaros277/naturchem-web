"use client";

import { openGuideInquiry, type GuideDraft } from "@/lib/guide-handoff";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { localizeHref } from "@/lib/i18n/navigation";
import { useGuideProgress } from "./guide-progress";
import { useGuideModule } from "./use-guide-module";
import { WorkplaceChoice } from "./WorkplaceChoice";
import type { intlStep } from "./intl-step";
import { GuideChoices, nextQuestions, withPicks, draftHref, type Picks } from "./GuideChoices";
import { GuideEvidence } from "./GuideEvidence";
import { JobImpact } from "./JobImpact";
import { MeasurementSteps } from "./MeasurementSteps";
import styles from "../pruvodce-plynovou-kotelnou/guide.module.css";

const loadIntl = () => import("./intl-step").then(m => m.intlStep);
function warm() {
  void loadIntl().catch(() => {});
}

function Offer({ locale, state }: { locale: "en" | "de"; state: ReturnType<typeof intlStep> }) {
  const [combined, setCombined] = useState(false);
  const { outcome, servicePath, combinedPath, sourceGuide } = state;
  const t = (en: string, de: string) => locale === "en" ? en : de;
  const both = combined && combinedPath;
  const id = state.path.at(-1) ?? "";
  const [picks, setPicks] = useState<Picks>([]);
  const groups = id === "zadani" && outcome?.service ? [] : nextQuestions(locale, id, state.path);
  const services: GuideDraft["services"] = [state.requestService];
  if (both && state.additionalService) services.push(state.additionalService);
  const message = [
    t("Please advise on the next steps for", "Bitte beraten Sie uns zum weiteren Vorgehen für") + " " + outcome?.title,
    state.annualResult ? t("Reporting year 2026", "Berichtsjahr 2026") : state.year2027 ? "2027" : "2026",
    state.basis,
    both && t("Please include both noise and vibration measurements.", "Bitte Lärm- und Vibrationsmessungen einbeziehen.")
  ].filter(Boolean).join("\n");
  const draft = withPicks({ services, message }, picks, locale, id);
  const href = draftHref(draft, locale);
  return <>
    <GuideChoices groups={groups} picks={picks} change={setPicks} locale={locale} />
    {combinedPath && <WorkplaceChoice checked={combined} onChange={setCombined}>
      {outcome?.service === "vibrace"
        ? t("Include workplace noise measurements", "Lärmmessung am Arbeitsplatz mit anfragen")
        : t("Include workplace vibration measurements", "Vibrationsmessung am Arbeitsplatz mit anfragen")}
    </WorkplaceChoice>}
    {both && <p aria-live="polite">{outcome?.service === "vibrace"
      ? t("Note time at noisy machines. We measure noise near the ear during work.", "Notieren Sie Zeiten an lauten Maschinen. Wir messen nahe am Ohr bei der Arbeit.")
      : t("List tools and hours of use. We measure vibration at the handle, seat or underfoot.", "Nennen Sie Geräte und Einsatzzeiten. Wir messen am Griff, am Sitz oder auf der Standfläche.")}</p>}
    <div className={styles.actions}>
      <Link href={href} prefetch={false} onNavigate={event => openGuideInquiry(event, href, draft)} className={styles.primary}>
        {both ? t("Request noise and vibration measurements", "Lärm- und Vibrationsmessung anfragen") :
          picks.some(p => p.service) ? t("Discuss selected topics", "Auswahl besprechen") : outcome?.contactLabel || t("Contact us", "Kontakt aufnehmen")}
      </Link>
      {servicePath && <Link href={localizeHref(servicePath, locale)} prefetch={false}>{t("Our service","Unsere Leistung")}</Link>}
      {outcome?.airGuide && <Link href={sourceGuide} prefetch={false}>{t("Check classification","Einstufung prüfen")}</Link>}
    </div>
    <details><summary>{t("Preview your editable enquiry", "Anfrage vorab ansehen und im Formular bearbeiten")}</summary>
      <p style={{whiteSpace:"pre-line"}}>{draft.message}</p>
    </details>
  </>;
}

export function DutyGuideIntl({ locale, initialDate, first }: {
  locale: "en" | "de"; initialDate: string; first: ReturnType<typeof intlStep>;
}) {
  const { date, hash, engine, pending, failed } = useGuideModule(initialDate, loadIntl);
  const t = (en: string, de: string) => locale === "en" ? en : de;
  const [detail, open] = useState<{ hash: string; date: string; index: number }>();
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (hash || detail) heading.current?.focus(); }, [hash,detail,date,engine]);
  const hero = <header className={styles.hero}><div className={styles.heroInner}>
      <p className={styles.preview}>{t("Czech Republic", "Tschechien")}</p>
      <h1>{t("Guide to your obligations", "Wegweiser zu Ihren Pflichten")}</h1>
      <p className={styles.heroDescription}>{t("Initial assessment under Czech law", "Ersteinschätzung nach tschechischem Recht")}</p>
    </div></header>;
  const state = engine ? engine(locale, hash, date) : first;
  useGuideProgress(hash, Boolean(state.outcome), !pending && state.active);
  if (pending) return <main className={styles.page} lang={locale}>{hero}
    {failed ? <div role="alert">
      <p>{t("The next step could not load. Your choices are saved in the link.", "Der nächste Schritt konnte nicht geladen werden. Ihre Auswahl bleibt im Link erhalten.")}</p>
      <button type="button" className={styles.secondary} onClick={() => window.location.reload()}>{t("Try again","Erneut versuchen")}</button>
      <Link href={localizeHref("/sluzby/",locale)} prefetch={false}>{t("All services","Alle Leistungen")}</Link>
    </div> : <p role="status">{t("Loading the guide…","Wegweiser wird geladen…")}</p>}
  </main>;
  const { question, path, active, outcome, showContact, labels, items, sourceGuide, citations } = state;
  const group = detail?.hash === hash && detail.date === date ? items[detail.index]?.followUp : undefined;
  const options = group?.items ?? items;
  function go(route: string[], plan = state.planning && state.canPlan) {
    open(undefined);
    window.location.assign("#" + [...(plan ? ["2027"] : []), ...route].join("/"));
  }
  const link = (url: string) => localizeHref(url,locale);
  const contact = link(state.contactPath);
  const pairs = (rows?: [string,string][]) => rows?.map(([title,body]) => <div key={title}>
    <h3>{title}</h3><p>{body}</p>
  </div>);
  return <main className={styles.page} lang={locale}>
    {hero}
    <div className={styles.layout}>
      <section className={styles.panel} aria-labelledby="duty-step">
        {active && <p className={styles.eyebrow}>{state.annualResult
          ? t("Reporting year 2026", "Berichtsjahr 2026") : state.year2027 ? t("Rules for 2027", "Regelungen für 2027") : "2026"}</p>}
        <h2 className={styles.question} id="duty-step" tabIndex={-1} ref={heading}>
          {active ? outcome?.title ?? group?.title ?? question?.title
            : t("Please check the period and your selection", "Bitte prüfen Sie Zeitraum und Auswahl")}
        </h2>
        {!active && <p>{t("There is no verified answer for this link. Choose your situation again or send us the details.", "Für diesen Link liegt keine geprüfte Antwort vor. Wählen Sie Ihre Situation erneut oder senden Sie uns die Einzelheiten.")}</p>}
        {active && question && <>
          {!group && question.help && <p className={styles.hint}>{question.help}</p>}
          {!group && question.hint && <p className={styles.hint}>{question.hint}</p>}
          <div className={styles.choices} onFocus={engine ? undefined : warm} onPointerDown={engine ? undefined : warm}>{options.map((item,index) => {
            const label = <span><strong>{item.label}</strong>{item.note && <span style={{display:"block"}}>{item.note}</span>}</span>;
            return !("followUp" in item && item.followUp) && item.next === "zdroj"
              ? <Link key={item.next} className={styles.option} href={sourceGuide} prefetch={false}>{label}</Link>
              : <button type="button" className={styles.option} key={item.next} style={{textAlign:"left"}}
                  onClick={() => !group && items[index]?.followUp ? open({hash,date,index}) : go([...path,item.next])}>{label}</button>;
          })}</div>
        </>}
        {outcome && <>
          {state.basis && <p><strong>{t("Based on your selection","Ihre Auswahl")}</strong> · {state.basis}</p>}
          <div className={styles.notice}><h3>{outcome.title===outcome.answer?labels.rule:outcome.answer}</h3>
            <p>{state.timing ? outcome.offer : outcome.action}</p></div>
          {state.timing && <><h3>{t("Delivery time", "Bearbeitungszeit")}</h3><p>{state.timing}</p></>}
          {state.timing && (!state.plan || state.plan.priority) && <><h3>{t("Your first step", "Ihr erster Schritt")}</h3><p>{outcome.action}</p></>}
          <MeasurementSteps key={hash} locale={locale} plan={state.plan} docs={outcome.action}>
            {outcome.rule!==outcome.action && <><h3>{labels.rule}</h3><p>{outcome.rule}</p></>}
            {outcome.duties?.length ? <h3>{outcome.dutiesTitle ?? labels.duties}</h3> : null}
            {pairs(outcome.duties)}
          </MeasurementSteps>
          <JobImpact locale={locale} path={path} />
          {pairs(outcome.context)}
          <h3>{labels.offer}</h3>
          <p>{state.timing ? outcome.docs : outcome.offer}</p>
          {state.timing && <p>{t("Partial records are fine. Omit personal data and passwords.", "Auch unvollständige Unterlagen helfen. Bitte personenbezogene Daten und Passwörter weglassen.")}</p>}
          {showContact && <Offer key={hash + date} locale={locale} state={state} />}
          {!state.timing && <><h3>{labels.docs}</h3>
          <p>{outcome.docs}</p>{showContact && <p>{t("Partial records are fine. Omit personal data and passwords.", "Auch unvollständige Unterlagen helfen. Bitte personenbezogene Daten und Passwörter weglassen.")}</p>}</>}
          {showContact && <GuideEvidence locale={locale} path={path} service={outcome.service} />}
          {!!citations?.length && <details className={styles.sources}>
            <summary>{t("Original sources","Originalquellen")}</summary>
            <ul>{citations.map(({key, href, label}) => <li key={key}><a lang="cs" href={href}>{label}</a></li>)}</ul>
          </details>}
        </>}
        <div className={styles.actions}>
          {(group || path.length > 0) && <button className={styles.secondary} onClick={() => group ? open(undefined) : go(path.slice(0,-1))}>{group?.returnLabel ?? t("Back","Zurück")}</button>}
          {(hash || group) && <button className={styles.secondary} onClick={() => go([],false)}>{t("Start again","Neu starten")}</button>}
        </div>
        {active && state.year2027 && !path.includes("rocni") && <small>{t(
          "Guidance dated 16 December 2026. We compared the cited Czech legislation as of 1 January 2027.",
          "Hinweise vom 16. Dezember 2026. Die zitierten tschechischen Vorschriften haben wir zum 1. Januar 2027 abgeglichen."
        )}</small>}
      </section>
      {(state.canPlan || !outcome) && <aside className={styles.sidebar}><div className={styles.sidebarInner}>
        {state.canPlan && <button className={styles.secondary} onClick={() => go([], !state.planning)}>
          {state.planning ? t("Return to 2026","Zurück zu 2026") : t("Plan for 2027","Für 2027 planen")}
        </button>}
        {!outcome && <p><a href={contact}>{t("Discuss your situation with us","Ihre Situation mit uns besprechen")}</a></p>}
      </div></aside>}
    </div>
  </main>;
}
