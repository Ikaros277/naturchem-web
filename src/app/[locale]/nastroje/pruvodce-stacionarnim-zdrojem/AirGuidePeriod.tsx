"use client";

import { contactFormHref } from "@/lib/contact-url";
import { localizeHref } from "@/lib/i18n/navigation";
import Link from "next/link";
import { useSyncExternalStore, type ReactNode } from "react";
import { czechGuideDate } from "@/lib/boiler-guide";
import { airRegulationVersion } from "@/lib/air-regulation-sources";
import { dutyGuidePath } from "@/lib/duty-guide-path";
import styles from "../pruvodce-plynovou-kotelnou/guide.module.css";

function subscribe(refresh: () => void) {
  const timer = window.setInterval(refresh, 30000);
  window.addEventListener("pageshow", refresh);
  window.addEventListener("beforeprint", refresh);
  document.addEventListener("visibilitychange", refresh);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener("pageshow", refresh);
    window.removeEventListener("beforeprint", refresh);
    document.removeEventListener("visibilitychange", refresh);
  };
}

const today = () => czechGuideDate(new Date());
export function useAirGuideDate(initialDate = "") {
  return useSyncExternalStore(subscribe, today, () => initialDate);
}

// Keep old links useful without extending the validity of the classification
// rules. Never infer a permit, a code or a new answer from the previous tool.
export function AirGuidePeriod({ children }: { children: ReactNode }) {
  const date = useAirGuideDate();
  if (!date) return <p role="status">Ověřujeme období pro posouzení zdroje…</p>;
  if (date <= airRegulationVersion.reviewThrough) return children;
  const is2027 = date.startsWith("2027-");
  return (
    <section className={styles.panel} aria-labelledby="air-period-title">
      <h2 className={styles.question} id="air-period-title">Co potřebujete u zdroje ověřit?</h2>
      <p className={styles.hint}>{is2027
        ? "Máte platné povolení? Připravte si kód zdroje, označení výduchu a látku. Pokud kód neznáte, zařízení plánujete nebo povolení nemáte, vyberte v průvodci svou situaci."
        : "Pošlete nám popis technologie a její parametry. Pokud už máte povolení, přiložte i podmínky pro daný zdroj."}</p>
      <div className={styles.actions}>
        {is2027 && <Link className={styles.primary} href={dutyGuidePath + "#emise/zdrojRok"} prefetch={false}>Posoudit zdroj pro rok 2027</Link>}
        <a className={is2027 ? styles.secondary : styles.primary} href={localizeHref(contactFormHref, "cs")}>Probrat zdroj s námi</a>
      </div>
    </section>
  );
}
