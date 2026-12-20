import { useState } from "react";
import type { Language } from "@/lib/i18n/duty-guide/air-screen";
import { airSources } from "@/lib/air-regulation-sources";
import styles from "../pruvodce-plynovou-kotelnou/guide.module.css";

type Status = "yes" | "no" | "unknown" | "planned";

export function OperatingSteps({locale,code,permit}: {locale: Language; code: string; permit?: Status}) {
  const [picked, set] = useState<Status>();
  const status = permit ?? picked;
  const t = (en: string, de: string) => locale === "en" ? en : de;
  const labels = {
    yes: t("Operating under a valid permit","Betrieb mit gültiger Genehmigung"),
    no: t("Operating without a permit","Betrieb ohne Genehmigung"),
    unknown: t("Permit status unclear","Genehmigungslage unklar"),
    planned: t("Planning a new installation","Neue Anlage in Planung")
  };
  return <section className={styles.notice}>
    <h3>{t("If the classification is confirmed","Bei bestätigter Einstufung")}</h3>
    {!status ? <div className={styles.choices}>{(Object.keys(labels) as Status[]).map(s =>
      <button key={s} className={styles.option} onClick={() => set(s)}>{labels[s]}</button>)}</div> :
      <>
        <strong>{labels[status]}</strong>
        {status === "planned" && <p>{t("Before commissioning, clarify the permit requirements with the regional authority. We can prepare the application and technical documentation.", "Klären Sie vor der Inbetriebnahme die Genehmigung mit der Regionalbehörde. Wir können Antrag und technische Unterlagen vorbereiten.")}</p>}
        {status === "unknown" && <p>{t("Check with the operator whether the operating or integrated permit covers this specific unit and capacity.", "Klären Sie mit dem Betreiber, ob die Betriebs- oder integrierte Genehmigung genau diese Anlage und Kapazität erfasst.")}</p>}
        {status === "no" && <p>{t("A listed source may operate only under the required permit. Contact the regional authority immediately. We can help with the application.", "Eine gelistete Quelle darf nur mit der erforderlichen Genehmigung betrieben werden. Wenden Sie sich umgehend an die Regionalbehörde. Wir unterstützen Sie beim Antrag.")}</p>}
        {status === "yes" && (code === "8" ?
          <p>{t("Livestock farming: § 17(4) excludes the record and annual reporting duties under § 17(3)(c). Check the permit and other reporting regimes separately.", "Für Tierhaltung entfallen nach § 17 Abs. 4 die Aufzeichnungs- und Jahresmeldepflichten aus § 17 Abs. 3 Buchst. c. Prüfen Sie die Genehmigung und andere Meldepflichten gesondert.")}</p> :
          <>
            <p>{t("Keep operating records on site for at least 6 years. File the previous calendar year’s summary in ISPOP (F_OVZ_SPE) by 31 March. The reporting exception for certain military premises is set out in § 17(3)(c).", "Bewahren Sie Betriebsaufzeichnungen mindestens 6 Jahre am Betriebsort auf. Melden Sie die Zusammenfassung für das vergangene Kalenderjahr bis 31. März über ISPOP (F_OVZ_SPE). Die Ausnahme für bestimmte militärische Liegenschaften steht in § 17 Abs. 3 Buchst. c.")}</p>
            {!permit && ["1.1","1.2","1.3"].includes(code) && <p>{t("Standby plant below 50 MW total rated thermal input: § 6(8) provides for calculation if standby use is recorded in the permit and operating hours do not exceed 500 per year as a rolling average over three calendar years.", "Reserveanlage unter 50 MW gesamter Feuerungswärmeleistung: § 6 Abs. 8 sieht die Berechnung vor, wenn der Reservebetrieb in der Genehmigung steht und der gleitende Durchschnitt über drei Kalenderjahre höchstens 500 Betriebsstunden pro Jahr beträgt.")}</p>}
            <details>
              <summary>{t("If a one-off emission measurement under § 6(4) or (5) is required", "Falls eine Einzelmessung nach § 6 Abs. 4 oder 5 erforderlich ist")}</summary>
              <p>{t("As operator, notify ISPOP using F_OVZ_TERM_JME. Allow at least 5 working days between submission and measurement, excluding both dates.", "Melden Sie als Betreiber den Termin über ISPOP mit F_OVZ_TERM_JME. Zwischen Meldung und Messung müssen mindestens 5 Arbeitstage liegen. Beide Tage zählen nicht mit.")}</p>
              <p>{t("For a foreseeable cancellation or change, notify ISPOP at least 1 working day before the original date. To reschedule, first cancel that date, then file a new notification allowing the full 5 working days.", "Melden Sie eine vorhersehbare Absage oder Änderung mindestens 1 Arbeitstag vor dem ursprünglichen Termin über ISPOP. Bei Verschiebung stornieren Sie zuerst den alten Termin und melden den neuen unter erneuter Einhaltung der 5 Arbeitstage an.")}</p>
              <p>{t("The authorised measurement provider submits the report data via F_OVZ_JME within 60 days of the measurement.", "Die autorisierte Messstelle meldet die Protokolldaten innerhalb von 60 Tagen nach der Messung über F_OVZ_JME.")}</p>
              <a href="https://mzp.gov.cz/system/files/2025-12/OOO-Sdeleni_ohlasovani_JME-20251223.pdf">{t("Ministry instructions (CZ)","Ministeriumshinweise (CZ)")}</a>
            </details>
          </>)}
        <p><a href={airSources.lawDuties.href}>201/2012 Sb., § 17</a>{" / "}<a href={airSources.lawMeasure.href}>§ 6</a></p>
        {!permit && <button className={styles.secondary} onClick={() => set(undefined)}>{t("Change answer","Antwort ändern")}</button>}
      </>}
  </section>;
}
