import type { Locale } from "./locales";

const copy = {
  cs: {
    breadcrumbs: "Drobečková navigace", docs: "Podklady pro nabídku", details: "Podrobnosti ke službě",
    scopeAndOutputs: "Rozsah a výstup zakázky", preparation: "Příprava zakázky",
    situations: "Příklady využití služby", faq: "Časté dotazy", allFaq: "Další otázky a odpovědi",
    related: "Související služby a články", moreRelated: "Další odkazy",
    response: "Ozveme se do 24 h", responseFull: "Na poptávky reagujeme do 24 hodin.",
    inquiry: "Poptat službu", lab: "Akreditovaná laboratoř č. 1599",
    labLocation: "v Českých Budějovicích",
    measurement: "Měření", studies: "Studie a výpočty", docsCategory: "Dokumentace a povolení",
    coverage: { measurement: "Měření po celé ČR", studies: "Studie a výpočty pro celou ČR", docs: "Služby pro celou ČR" },
    noiseHint: "Pro plánovanou stavbu nebo technologii", noiseLink: "Hlukové studie a výpočty",
  },
  en: {
    breadcrumbs: "Breadcrumb navigation", docs: "Documents for a quote", details: "Service details",
    scopeAndOutputs: "What the work covers", preparation: "Preparing for the work",
    situations: "When this service is useful", faq: "Frequently asked questions", allFaq: "More questions and answers",
    related: "Related services and articles", moreRelated: "More links",
    response: "We respond within 24 h", responseFull: "We respond to inquiries within 24 hours.",
    inquiry: "Request this service", lab: "Accredited laboratory No. 1599",
    labLocation: "in České Budějovice",
    measurement: "Measurements", studies: "Studies and calculations", docsCategory: "Documentation and permits",
    coverage: { measurement: "Measurements across Czechia", studies: "Studies and calculations across Czechia", docs: "Services across Czechia" },
    noiseHint: "For planned buildings or equipment", noiseLink: "Noise studies and calculations",
  },
  de: {
    breadcrumbs: "Seitennavigation", docs: "Unterlagen für ein Angebot", details: "Details zur Leistung",
    scopeAndOutputs: "Umfang und Ergebnisse", preparation: "Unterlagen und Vorbereitung",
    situations: "Typische Situationen", faq: "Häufige Fragen", allFaq: "Weitere Fragen und Antworten",
    related: "Weitere Leistungen und Fachartikel", moreRelated: "Weitere Links",
    response: "Schriftliche Antwort in 24 Std.", responseFull: "Wir antworten innerhalb von 24 Stunden. Auf Deutsch kommunizieren wir schriftlich.",
    inquiry: "Anfrage senden", lab: "Akkreditiertes Labor Nr. 1599",
    labLocation: "in České Budějovice",
    measurement: "Messungen", studies: "Studien und Berechnungen", docsCategory: "Dokumentation und Genehmigungen",
    coverage: { measurement: "Messungen in ganz Tschechien", studies: "Gutachten für ganz Tschechien", docs: "Leistungen in ganz Tschechien" },
    noiseHint: "Für geplante Gebäude oder Anlagen", noiseLink: "Lärmstudien und Berechnungen",
  },
} as const;

export function getServiceDetailCopy(locale: Locale) {
  return copy[locale];
}
