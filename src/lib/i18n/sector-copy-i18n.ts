import type { Locale } from "@/lib/i18n/locales";

const copy = {
  cs: {
    overviewHeading: "Stručně o provozu",
    processHeading: "Průběh zakázky",
    typicalProblems: "Co v provozu posuzujeme",
    docs: "Podklady pro nabídku",
    outputs: "Co Vám předáme",
    pitfalls: "Na co si dát pozor",
    relatedServices: "Související služby",
    viewService: "Zobrazit službu",
    breadcrumbHome: "Úvod",
    relatedListName: (title: string) => `Související služby pro ${title}`
  },
  en: {
    overviewHeading: "Facility overview",
    processHeading: "How a project works",
    typicalProblems: "What we assess on site",
    docs: "Documents to send",
    outputs: "Deliverables",
    pitfalls: "Points to check",
    relatedServices: "Related services",
    viewService: "View service",
    breadcrumbHome: "Home",
    relatedListName: (title: string) => `Related services for ${title}`
  },
  de: {
    overviewHeading: "Betriebsüberblick",
    processHeading: "Ablauf eines Projekts",
    typicalProblems: "Was wir im Betrieb prüfen",
    docs: "Einzureichende Unterlagen",
    outputs: "Ergebnisse",
    pitfalls: "Worauf Sie achten sollten",
    relatedServices: "Verwandte Leistungen",
    viewService: "Leistung anzeigen",
    breadcrumbHome: "Startseite",
    relatedListName: (title: string) => `Verwandte Leistungen für ${title}`
  }
} as const;

export function getSectorCopy(locale: Locale) {
  return copy[locale];
}
