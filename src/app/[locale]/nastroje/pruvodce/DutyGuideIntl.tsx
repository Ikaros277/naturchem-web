"use client";

import Link from "next/link";
import { GuidePdf } from "@/components/GuidePdf";
import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { localizeHref } from "@/lib/i18n/navigation";
import { localizeGuidance } from "@/lib/i18n/duty-guide/guidance";
import { guideText, localizeGuideMenu } from "@/lib/i18n/duty-guide/menu";
import { sourceGuidePath } from "@/lib/stationary-source-guide";
import { choiceMenu } from "./choices";
import { resolveGuide } from "./period";
import { customerGuidance, resultDocument, resultLabels } from "./customer-guidance";
import { routing, sources, sourceHref } from "./results";
import { helpFor } from "./journey";
import { useAirGuideDate } from "../pruvodce-stacionarnim-zdrojem/AirGuidePeriod";
import styles from "../pruvodce-plynovou-kotelnou/guide.module.css";

function subscribe(refresh: () => void) {
  window.addEventListener("hashchange", refresh);
  return () => window.removeEventListener("hashchange", refresh);
}

export function DutyGuideIntl({ locale }: { locale: "en" | "de" }) {
  const date = useAirGuideDate();
  const hash = useSyncExternalStore(subscribe, () => location.hash, () => "");
  const t = (en: string, de: string) => locale === "en" ? en : de;
  const [detail, open] = useState<{ hash: string; date: string; index: number }>();
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (hash || detail) heading.current?.focus(); }, [hash,detail,date]);
  const hero = <header className={styles.hero}><div className={styles.heroInner}>
      <p className={styles.preview}>{t("Czech Republic", "Tschechien")}</p>
      <h1>{t("Guide to your obligations", "Wegweiser zu Ihren Pflichten")}</h1>
      <p className={styles.heroDescription}>{t("Initial assessment under Czech law", "Ersteinschätzung nach tschechischem Recht")}</p>
    </div></header>;
  if (!date) return <main className={styles.page} lang={locale}>{hero}
    <p role="status">{t("Checking the date…","Datum wird geprüft…")}</p>
  </main>;
  const state = resolveGuide(hash,date);
  const { question, path, result } = state;
  const id = path.at(-1) ?? "start";
  const active = !state.invalid && !state.limited && !state.preparationOnly;
  const tx = (s?: string) => s ? guideText(locale,s) : "";
  const outcome = active && result ? customerGuidance(locale, path, localizeGuidance(locale, result)) : undefined;
  const showContact = Boolean(outcome?.service || outcome?.enquiry);
  const labels = resultLabels(locale, showContact);
  const items = active && question ? localizeGuideMenu(locale, choiceMenu(id,question.options)) : [];
  const group = detail?.hash === hash && detail.date === date ? items[detail.index]?.followUp : undefined;
  const options = group?.items ?? items;
  function go(route: string[], plan = state.planning && state.canPlan) {
    open(undefined);
    window.location.assign("#" + [...(plan ? ["2027"] : []), ...route].join("/"));
  }
  const link = (url: string) => localizeHref(url,locale);
  const contact = link("/kontakt/#poptavkovy-formular");
  const sourceGuide = "/" + locale + sourceGuidePath;
  const pairs = (rows?: [string,string][]) => rows?.map(([title,body]) => <div key={title}>
    <h3>{title}</h3><p>{body}</p>
  </div>);
  return <main className={styles.page} lang={locale}>
    {hero}
    <div className={styles.layout}>
      <section className={styles.panel} aria-labelledby="duty-step">
        {active && <p className={styles.eyebrow}>{state.annualResult
          ? t("Reporting year 2026", "Berichtsjahr 2026") : state.year2027 ? "2027" : "2026"}</p>}
        <h2 className={styles.question} id="duty-step" tabIndex={-1} ref={heading}>
          {active ? outcome?.title ?? group?.title ?? tx(question?.title)
            : t("Please check the period and your selection", "Bitte prüfen Sie Zeitraum und Auswahl")}
        </h2>
        {!active && <p>{t("There is no verified answer for this link. Choose your situation again or send us the details.", "Für diesen Link liegt keine geprüfte Antwort vor. Wählen Sie Ihre Situation erneut oder senden Sie uns die Einzelheiten.")}</p>}
        {active && question && <>
          {!group && question.help && <p className={styles.hint}>{tx(question.help)}</p>}
          {!group && path.length > 0 && helpFor(path) && <p className={styles.hint}>{tx(helpFor(path))}</p>}
          <div className={styles.choices}>{options.map((item,index) => {
            const label = <span><strong>{item.label}</strong>{item.note && <span style={{display:"block"}}>{item.note}</span>}</span>;
            return !("followUp" in item && item.followUp) && item.next === "zdroj"
              ? <Link key={item.next} className={styles.option} href={sourceGuide} prefetch={false}>{label}</Link>
              : <button type="button" className={styles.option} key={item.next} style={{textAlign:"left"}}
                  onClick={() => !group && items[index]?.followUp ? open({hash,date,index}) : go([...path,item.next])}>{label}</button>;
          })}</div>
        </>}
        {outcome && <>
          <div className={styles.notice}><h3>{outcome.answer}</h3>
            <p>{outcome.action}</p></div>
          <h3>{labels.rule}</h3>
          <p>{outcome.rule}</p>
          {outcome.duties?.length ? <h3>{outcome.dutiesTitle ?? labels.duties}</h3> : null}
          {pairs(outcome.duties)}
          {pairs(outcome.context)}
          <h3>{labels.offer}</h3>
          <p>{outcome.offer}</p>
          {showContact && <div className={styles.actions}>
            <Link href={contact} prefetch={false} className={styles.primary}>{outcome.contactLabel || t("Contact us","Kontakt aufnehmen")}</Link>
            {outcome.service && <Link href={link(routing[outcome.service][0])} prefetch={false}>{t("Our service","Unsere Leistung")}</Link>}
            {outcome.airGuide && <Link href={sourceGuide} prefetch={false}>{t("Check classification","Einstufung prüfen")}</Link>}
          </div>}
          <h3>{labels.docs}</h3>
          <p>{outcome.docs}</p>
          {!!outcome.sources.length && <details className={styles.sources}>
            <summary>{t("Original sources","Originalquellen")}</summary>
            <ul>{outcome.sources.map(key => <li key={key}><a lang="cs" href={sourceHref(key,state.canPlan && state.year2027 && !state.annualResult)}>{sources[key].label}</a></li>)}</ul>
          </details>}
          <GuidePdf report={resultDocument(locale, outcome,
            state.annualResult ? t("Reporting year 2026","Berichtsjahr 2026") :
              state.year2027 ? t("2027 – as of 16 December 2026","2027 – Stand 16. Dezember 2026") : "2026",
            path.map((next, i) => tx(state.graph[path[i - 1] ?? "start"]?.options.find(o => o.next === next)?.label)).filter(Boolean),
            state.canPlan && state.year2027 && !state.annualResult)} />
        </>}
        <div className={styles.actions}>
          {(group || path.length > 0) && <button className={styles.secondary} onClick={() => group ? open(undefined) : go(path.slice(0,-1))}>{group?.returnLabel ?? t("Back","Zurück")}</button>}
          {(hash || group) && <button className={styles.secondary} onClick={() => go([],false)}>{t("Start again","Neu starten")}</button>}
        </div>
      </section>
      {(state.canPlan || !outcome) && <aside className={styles.sidebar}><div className={styles.sidebarInner}>
        {state.canPlan && <button className={styles.secondary} onClick={() => go([], !state.planning)}>
          {state.planning ? t("Return to 2026","Zurück zu 2026") : t("Plan for 2027","Für 2027 planen")}
        </button>}
        {!outcome && <p><Link href={contact} prefetch={false}>{t("Discuss your situation with us","Ihre Situation mit uns besprechen")}</Link></p>}
      </div></aside>}
    </div>
  </main>;
}
