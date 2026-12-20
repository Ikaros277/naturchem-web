import "@/app/other.generated.css";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { boilerGuidePath } from "@/lib/stationary-source-guide";
import { airRegulationVersion, airSources } from "@/lib/air-regulation-sources";
import styles from "../pruvodce-plynovou-kotelnou/guide.module.css";
import { SourceGuide } from "./SourceGuide";
import { AirGuidePeriod } from "../pruvodce-stacionarnim-zdrojem/AirGuidePeriod";
import { AirGuideIntl } from "../pruvodce-stacionarnim-zdrojem/AirGuideIntl";
import { GuideIcon } from "./GuideInterface";
import ui from "./flow.module.css";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (locale === "en" || locale === "de") {
    return {
      title: locale === "en" ? "Stationary emission sources in Czechia" : "Ortsfeste Emissionsquellen in Tschechien",
      description: locale === "en"
        ? "Check source classification, emission limits and measurement intervals under Czech law."
        : "Prüfen Sie die Einstufung Ihrer Anlage, Emissionsgrenzwerte und Messintervalle nach tschechischem Recht.",
      robots: { index: false, follow: true }
    };
  }
  return {
    title: "Zařazení a povinnosti stacionárního zdroje",
    description: "Průvodce zařazením, emisními limity a povinnostmi provozovatele stacionárního zdroje.",
    robots: { index: false, follow: true }
  };
}

export default async function StationarySourceGuidePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale === "en" || locale === "de") {
    return <AirGuideIntl locale={locale} mode="source" />;
  }
  if (locale !== "cs") notFound();

  return (
    <main className={styles.page + " " + ui.guide}>
      <header className={ui.masthead}>
        <div className={ui.mastheadInner}>
          <nav aria-label="Drobečková navigace" className={ui.crumbs}>
            <Link href="/nastroje/pruvodce/" prefetch={false}>Průvodce povinnostmi</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Průvodce zdrojem emisí</span>
          </nav>
          <p className={ui.previewBadge}><span aria-hidden="true" /> Orientační posouzení</p>
          <h1>Povinnosti stacionárního zdroje</h1>
          <p className={ui.deck}>Prověřte zařazení zdroje, emisní limity a způsob měření.</p>
          <svg className={ui.heroDiagram} viewBox="0 0 368 160" aria-hidden="true" focusable="false" fill="none">
            <path stroke="#749caf" opacity=".19" d="M0 24h368M0 52h368M0 80h368M0 108h368M0 136h368M22 0v160M64 0v160M106 0v160M148 0v160M190 0v160M232 0v160M274 0v160M316 0v160M358 0v160"/>
            <path stroke="#83d5b9" strokeWidth="2" d="M36 80h40c12 0 20-10 20-22V38h68m-68 42h92m-92 0v20c0 12 8 22 20 22h48m24-42h35m26 0h33"/>
            <path fill="#10384a" stroke="#83d5b9" strokeWidth="2" d="M21 63h34v34H21zm141-38h40v26h-40zm0 84h40v26h-40zm61-48h39v38h-39z"/>
            <path stroke="#d6f4e8" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" d="M29 89V75l9 6v-6l9 6v8H29zm145-52h16m-16 85h16m45-42 5 5 9-10"/>
            <circle cx="96" cy="80" r="4" fill="#b0ead5"/><circle cx="188" cy="80" r="4" fill="#b0ead5"/>
            <path stroke="#83d5b9" strokeWidth="2" strokeLinecap="round" d="M286 80h15l6-14 8 29 9-38 8 23h12"/>
          </svg>
        </div>
      </header>
      <div className={ui.workspace}>
        <AirGuidePeriod><SourceGuide /></AirGuidePeriod>
        <aside className={ui.sidebar} aria-label="Podklady a rozsah průvodce">
          <section className={ui.asideCard}>
            <div className={ui.asideTitle}><GuideIcon name="permit" /><h2>Co si připravit</h2></div>
            <ul className={ui.checkList}>
              <li><GuideIcon name="check" /> Popis technologie a výduchů</li>
              <li><GuideIcon name="check" /> Projektované údaje o provozu</li>
              <li><GuideIcon name="check" /> Povolení, pokud je vydané</li>
            </ul>
            <Link href={boilerGuidePath} prefetch={false} className={ui.asideLink}>Průvodce pro plynové kotle <GuideIcon name="arrow" /></Link>
          </section>
          <section className={ui.asideSources}>
            <div className={ui.asideTitle}><GuideIcon name="shield" /><h2>Právní podklady</h2></div>
            <p>Pravidla prověřena k <time dateTime={airRegulationVersion.checkedOn}>21. 11. 2026</time>.</p>
            <a href={airSources.annex2.href} target="_blank" rel="noreferrer">Zákon č. 201/2012 Sb. <span aria-hidden="true">↗</span></a>
            <a href={airSources.decreePeriods.href} target="_blank" rel="noreferrer">Vyhláška č. 415/2012 Sb. <span aria-hidden="true">↗</span></a>
          </section>
        </aside>
      </div>
    </main>
  );
}
