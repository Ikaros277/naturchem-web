import type { Locale } from "@/lib/i18n/locales";

const copy = {
  cs: {
    overviewHeading: "Co pro Vás zajistíme",
    scopeHeading: "Co zajišťujeme",
    whenNeededHeading: "Kdy službu využijete",
    mistakesHeading: "Co zkontrolovat předem",
    ctaStripText:
      "Pošlete nám popis technologie, požadavek úřadu nebo projekt. Navrhneme rozsah měření, studie či dokumentace.",
    outputsHeading: "Co dostanete",
    howToStartHeading: "Jak začít",
    practicalExamplesHeading: "Příklady zakázek z praxe",
    extraInfoSummary: "Jak připravit zakázku",
    relatedHeading: "Související služby",
    trustAria: "Důvěryhodnost a oprávnění",
    overviewAria: "Stručný přehled služby",
    viewService: "Zobrazit službu",
    viewSector: "Zobrazit provoz",
    breadcrumbHome: "Úvod",
    breadcrumbServices: "Služby",
    accreditationLink: "Akreditace a oprávnění",
    vibrationScopeLink: "Rozsah akreditace pro vibrace",
    entityBlurb:
      "NATURCHEM je akreditovaná zkušební laboratoř č. 1599 (ČIA) a autorizovaná osoba pro měření emisí, pracovního prostředí a hluku v celé ČR. Více o oprávněních a zkušenostech: ",
    relatedListName: (title: string) => `Související odkazy pro ${title}`
  },
  en: {
    overviewHeading: "Service overview",
    scopeHeading: "What we provide",
    whenNeededHeading: "When to request this service",
    mistakesHeading: "Points to check first",
    ctaStripText:
      "Send a description of the technology, authority requirements or available documents. We will propose the measurements, study or documentation needed for your purpose.",
    outputsHeading: "What you receive",
    howToStartHeading: "How to get started",
    practicalExamplesHeading: "Practical project examples",
    extraInfoSummary: "Additional information for preparing your inquiry",
    relatedHeading: "Related services",
    trustAria: "Credibility and authorisations",
    overviewAria: "Brief service overview",
    viewService: "View service",
    viewSector: "View industry",
    breadcrumbHome: "Home",
    breadcrumbServices: "Services",
    accreditationLink: "Accreditation & authorisations",
    vibrationScopeLink: "Accredited vibration measurements",
    entityBlurb:
      "NATURCHEM is an accredited testing laboratory No. 1599 (ČIA) and an authorised body for emission, workplace and noise measurements across the Czech Republic. More on credentials and experience: ",
    relatedListName: (title: string) => `Related links for ${title}`
  },
  de: {
    overviewHeading: "Leistungsüberblick",
    scopeHeading: "Was wir anbieten",
    whenNeededHeading: "Wann die Leistung sinnvoll ist",
    mistakesHeading: "Was Sie vorab prüfen können",
    ctaStripText:
      "Senden Sie eine Beschreibung der Technologie, Behördenanforderungen oder vorhandene Unterlagen. Wir schlagen die für Ihren Zweck erforderlichen Messungen, Studien oder Dokumentation vor.",
    outputsHeading: "Was Sie erhalten",
    howToStartHeading: "So starten Sie",
    practicalExamplesHeading: "Praktische Projektbeispiele",
    extraInfoSummary: "Zusätzliche Informationen zur Vorbereitung Ihrer Anfrage",
    relatedHeading: "Weitere Leistungen",
    trustAria: "Glaubwürdigkeit und Autorisierungen",
    overviewAria: "Kurzer Leistungsüberblick",
    viewService: "Leistung anzeigen",
    viewSector: "Betriebstyp anzeigen",
    breadcrumbHome: "Startseite",
    breadcrumbServices: "Leistungen",
    accreditationLink: "Akkreditierung und Autorisierungen",
    vibrationScopeLink: "Akkreditierte Vibrationsmessungen",
    entityBlurb:
      "NATURCHEM ist akkreditiertes Prüflabor Nr. 1599 (ČIA) und autorisierte Stelle für Emissions-, Arbeitsumfeld- und Lärmmessungen in der gesamten Tschechischen Republik. Mehr zu Berechtigungen und Erfahrung: ",
    relatedListName: (title: string) => `Verwandte Links für ${title}`
  }
} as const;

export function getServiceCopy(locale: Locale) {
  return copy[locale];
}
