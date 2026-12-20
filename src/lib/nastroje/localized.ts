import type { Locale } from "@/lib/i18n/locales";
import { NASTROJE, NASTROJE_GUIDES, NASTROJE_HUB } from "@/lib/nastroje/catalog";
import type { NastrojCard } from "@/lib/nastroje/catalog";

const labels = {
  cs: {
    ...NASTROJE_HUB,
    label: "Nástroje", audience: "Pro ekology a technology",
    guides: "Průvodci povinnostmi", guideHint: "Vyberte podle toho, co už o svém provozu víte.",
    tools: "Výpočty a měřicí protokoly", toolHint: "Pro orientační výpočet si připravte hodnoty z měření."
  },
  en: {
    label: "Tools", audience: "For environmental and process engineers",
    title: "Calculators and compliance guides",
    intro: "Check which Czech requirements may apply to your site, convert emission data or compare noise sources.",
    metaTitle: "Environmental calculators and guides",
    metaDescription: "Explore Czech operator requirements, emission conversions, noise calculations and measurement reports.",
    guides: "Operator guides", guideHint: "Choose the guide that matches what you already know about your site.",
    tools: "Calculations and measurement reports", toolHint: "Have your measured values ready for an indicative calculation."
  },
  de: {
    label: "Werkzeuge", audience: "Für Umwelt- und Verfahrenstechnik",
    title: "Rechner und Leitfäden",
    intro: "Prüfen Sie, welche tschechischen Vorschriften für Ihren Betrieb relevant sind, rechnen Sie Emissionswerte um oder vergleichen Sie Schallquellen.",
    metaTitle: "Umweltrechner und Leitfäden für Betriebe",
    metaDescription: "Betreiberpflichten in Tschechien, Umrechnung von Emissionswerten, Schallberechnungen und Hinweise zu Messberichten.",
    guides: "Leitfäden zu Betreiberpflichten", guideHint: "Wählen Sie den Einstieg passend zu den Daten, die Ihnen bereits vorliegen.",
    tools: "Berechnungen und Messberichte", toolHint: "Halten Sie für die überschlägige Berechnung Ihre Messwerte bereit."
  }
};

type Translation = [badge: string, title: string, excerpt: string];
const cards: Record<"en" | "de", Record<string, Translation>> = {
  en: {
    pruvodce: ["Guide", "Which obligations apply?", "Describe your situation to identify relevant steps, measurements and studies."],
    "pruvodce-stacionarnim-zdrojem": ["Air quality", "Stationary emission sources", "Check how a source is classified and what to look for in your permit."],
    "pruvodce-plynovou-kotelnou": ["Boilers", "Gas boiler plants", "Find out how rated thermal input and operating conditions affect emission assessment."],
    "prepocet-o2": ["Emissions", "Emission calculators", "Convert O₂, ppm and reference conditions A/B/C. Check flow, annual emissions, solvent balances and fuel energy."],
    "scitani-hladin-hluku": ["Noise", "Adding and averaging sound levels", "Combine sources, subtract background noise and calculate time-weighted levels or exposure over eight hours."],
    "jak-cist-merici-protokol": ["Reports", "Reading a measurement report", "Find the right value in a noise, emissions or occupational hygiene report."],
    "utlum-hluku-vzdalenost": ["Noise model", "Distance and noise barriers", "Compare sources and barriers on a metre grid. Select a material or enter your own Rw."]
  },
  de: {
    pruvodce: ["Leitfaden", "Welche Pflichten gelten?", "Beschreiben Sie Ihre Situation. Wir zeigen Ihnen passende Schritte, Messungen und Studien."],
    "pruvodce-stacionarnim-zdrojem": ["Luftreinhaltung", "Stationäre Emissionsquellen", "Prüfen Sie die Einstufung der Quelle und die relevanten Angaben in der Genehmigung."],
    "pruvodce-plynovou-kotelnou": ["Kesselanlagen", "Gasheizwerke", "Wie Feuerungswärmeleistung und Betrieb der Kessel die Emissionsbeurteilung beeinflussen."],
    "prepocet-o2": ["Emissionen", "Emissionsrechner", "O₂, ppm und Bezugsbedingungen A/B/C umrechnen sowie Volumenstrom, Jahresemissionen, Lösemittelbilanz und Brennstoffenergie berechnen."],
    "scitani-hladin-hluku": ["Schall", "Schallpegel addieren und mitteln", "Quellen zusammenfassen, Hintergrund abziehen und zeitgewichtete Pegel oder die Exposition über acht Stunden berechnen."],
    "jak-cist-merici-protokol": ["Messberichte", "Messberichte verstehen", "Finden Sie die relevanten Werte in Berichten zu Lärm, Emissionen oder Arbeitsplatzmessungen."],
    "utlum-hluku-vzdalenost": ["Schallmodell", "Entfernung und Lärmschutzwände", "Vergleichen Sie Quellen und Hindernisse im Meterraster. Wählen Sie ein Material oder geben Sie Rw ein."]
  }
};

export function localizedTool(tool: NastrojCard, locale: Locale): NastrojCard {
  if (locale === "cs") return tool;
  const [badge, title, excerpt] = cards[locale][tool.id];
  const serviceLabel = {
    "prepocet-o2": ["Emission measurements", "Emissionsmessungen"],
    "scitani-hladin-hluku": ["Noise studies", "Schallimmissionsprognosen"],
    "jak-cist-merici-protokol": ["Workplace measurements", "Arbeitsplatzmessungen"],
    "utlum-hluku-vzdalenost": ["Noise measurements", "Lärmmessungen"]
  }[tool.id][locale === "de" ? 1 : 0];
  return { ...tool, badge, title, excerpt, serviceLabel };
}

export function toolHub(locale: Locale) {
  function card(tool: (typeof NASTROJE_GUIDES)[number]) {
    if (locale === "cs") return tool;
    const [badge, title, excerpt] = cards[locale][tool.id];
    return { ...tool, badge, title, excerpt };
  }
  return { ...labels[locale], guideCards: NASTROJE_GUIDES.map(card), toolCards: NASTROJE.map(tool => localizedTool(tool, locale)) };
}
