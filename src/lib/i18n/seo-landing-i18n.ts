import type { Locale } from "@/lib/i18n/locales";

const inquiryLabels: Record<Locale, Partial<Record<string, string>>> = {
  cs: {
    "mereni-hluku-ceske-budejovice": "Poptat měření hluku",
    "mereni-pro-kolaudaci": "Poptat měření pro kolaudaci",
    "mereni-nove-haly": "Poptat měření nové haly"
  },
  en: {
    "mereni-pro-kolaudaci": "Request measurements for occupancy approval",
    "mereni-nove-haly": "Request measurements for a new hall"
  },
  de: {
    "mereni-pro-kolaudaci": "Messungen zur Abnahme anfragen",
    "mereni-nove-haly": "Messungen für eine neue Halle anfragen"
  }
};

const copy = {
  cs: {
    processEyebrow: "Postup spolupráce",
    contactEyebrow: "Rychlá poptávka",
    ctaHeading: "Máte požadavek úřadu nebo projekt?",
    phoneLabel: "Telefon",
    emailLabel: "E-mail",
    responseLabel: "Odpověď",
    breadcrumbHome: "Úvod",
    breadcrumbServices: "Služby",
    ctaText:
      "Pošlete stručný popis provozu nebo požadavek úřadu. Na základě podkladů navrhneme rozsah prací a možný termín realizace.",
    generalServicePage: "Přehled služby",
    overviewEyebrow: "Naše služby",
    relatedEyebrow: "Navazující řešení",
    faqEyebrow: "Praktické informace",
    relatedFacility: "Související provoz",
    relatedSolutions: "Související služby a situace",
    faqTitle: "Časté dotazy",
    entitySummary:
      "Jsme akreditovaná laboratoř a autorizovaná osoba. Naše měření a odborné služby zajišťujeme po celé České republice."
  },
  en: {
    processEyebrow: "How we work",
    contactEyebrow: "Quick inquiry",
    ctaHeading: "Do you have an authority requirement or a project?",
    phoneLabel: "Phone",
    emailLabel: "Email",
    responseLabel: "Reply",
    breadcrumbHome: "Home",
    breadcrumbServices: "Services",
    ctaText:
      "Send a brief description of your operation or an authority requirement. Based on your documents we will propose the scope of work and a possible schedule.",
    generalServicePage: "Service overview",
    overviewEyebrow: "At a glance",
    relatedEyebrow: "Related solutions",
    faqEyebrow: "Practical information",
    relatedFacility: "Related facility type",
    relatedSolutions: "Related services and situations",
    faqTitle: "Frequently asked questions",
    entitySummary:
      "{company} — accredited laboratory and authorized body in the Czech Republic. This page describes: {service}."
  },
  de: {
    processEyebrow: "So arbeiten wir",
    contactEyebrow: "Schnelle Anfrage",
    ctaHeading: "Liegt Ihnen eine Behördenanforderung oder ein Projekt vor?",
    phoneLabel: "Telefon",
    emailLabel: "E-Mail",
    responseLabel: "Antwort",
    breadcrumbHome: "Startseite",
    breadcrumbServices: "Leistungen",
    ctaText:
      "Senden Sie eine kurze Beschreibung Ihres Betriebs oder eine Behördenanforderung. Auf Basis Ihrer Unterlagen schlagen wir den Arbeitsumfang und einen möglichen Termin vor.",
    generalServicePage: "Leistungsübersicht",
    overviewEyebrow: "Kurz und sachlich",
    relatedEyebrow: "Ergänzende Lösungen",
    faqEyebrow: "Praktische Informationen",
    relatedFacility: "Verwandter Betriebstyp",
    relatedSolutions: "Verwandte Leistungen und Situationen",
    faqTitle: "Häufige Fragen",
    entitySummary:
      "{company} — akkreditiertes Labor und autorisierte Stelle in Tschechien. Diese Seite beschreibt: {service}."
  }
} as const;

export function getSeoLandingCopy(locale: Locale) {
  return { ...copy[locale], inquiryLabels: inquiryLabels[locale] };
}

// These pages describe a customer's situation. The right service depends on
// the assignment, so the button and the editable enquiry share one subject.
type OpenBrief = { label: string; message: string };
const openBriefs: Record<string, Record<Locale, OpenBrief>> = {
  "podklady-pro-khs": {
    cs: { label: "Poptat podklady pro KHS", message: "Potřebujeme podklady pro hygienickou stanici. Provozovna a požadavek KHS:" },
    en: { label: "Request documents for the KHS", message: "We need documents for the Czech public health authority (KHS). Site and details of the request:" },
    de: { label: "Unterlagen für die KHS anfragen", message: "Wir benötigen Unterlagen für die tschechische Gesundheitsbehörde (KHS). Betriebsstätte und Anliegen der Behörde:" }
  },
  "podklady-pro-cizp": {
    cs: { label: "Poptat podklady pro úřad", message: "Potřebujeme podklady pro ČIŽP nebo krajský úřad. Zdroj a požadavek úřadu:" },
    en: { label: "Request documents for the authority", message: "We need documents for the Czech Environmental Inspectorate (ČIŽP) or the regional authority. Emission source and details of the request:" },
    de: { label: "Unterlagen für die Behörde anfragen", message: "Wir benötigen Unterlagen für die tschechische Umweltinspektion (ČIŽP) oder die Regionalbehörde. Emissionsquelle und Anliegen der Behörde:" }
  },
  "mereni-tezkych-kovu-emise": {
    cs: { label: "Poptat měření kovů", message: "Poptávám měření kovů. Místo odběru (výduch nebo pracoviště) a sledované látky:" },
    en: { label: "Request metals testing", message: "We need measurements of metals. Sampling location (stack or workplace) and metals of interest:" },
    de: { label: "Metallmessung anfragen", message: "Wir benötigen eine Messung von Metallen. Ort der Probenahme (Abgaskanal oder Arbeitsplatz) und relevante Metalle:" }
  },
  "pro-stavebni-firmy": {
    cs: { label: "Poptat podklady pro stavbu", message: "Poptávám podklady pro stavbu. Místo, fáze projektu a požadavek:" },
    en: { label: "Request project documents", message: "We need documents for a construction project. Location, project stage and requirements:" },
    de: { label: "Unterlagen zum Bauvorhaben anfragen", message: "Wir benötigen Unterlagen für ein Bauvorhaben. Ort, Projektphase und Anforderungen:" }
  }
};

export function getOpenLandingBrief(slug: string, locale: Locale): OpenBrief | undefined {
  return openBriefs[slug]?.[locale];
}
