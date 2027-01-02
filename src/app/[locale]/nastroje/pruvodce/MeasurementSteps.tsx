import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n/locales";
import type { measurementPlan } from "./measurement-plan";
import styles from "./guide.module.css";

export function MeasurementSteps({ locale, plan, docs, children }: {
  locale: Locale; plan: ReturnType<typeof measurementPlan>; docs: string; children: ReactNode;
}) {
  if (!plan) return children;
  const t = (cs: string, en: string, de: string) => locale === "cs" ? cs : locale === "en" ? en : de;
  const Heading = locale === "cs" ? "h2" : "h3";
  return <>
    {plan.priority && children}
    <ol className={styles.visit}>
      <li>
        <Heading>{plan.prepareHeading}</Heading>
        <p>{plan.prepare}</p>
        {!plan.priority && <details>
          <summary>{t("Co ještě pomůže při přípravě", "More preparation tips", "Weitere Hinweise zur Vorbereitung")}</summary>
          <p>{docs}</p>
        </details>}
      </li>
      <li><Heading>{plan.heading}</Heading><p>{plan.method}</p></li>
      <li>
        <Heading>{t("Co udělat s výsledkem", "What to do with the results", "Wie Sie die Ergebnisse nutzen")}</Heading>
        <p>{plan.next}</p>
      </li>
    </ol>
    {plan.detail ? <details className={styles.categories}>
      <summary>{t("Podrobnosti ke kategorizaci práce", "Job classification details", "Details zur Einstufung der Arbeit")}</summary>
      {children}
    </details> : !plan.priority && children}
  </>;
}
