import type { ServiceIconKey } from "@/lib/service-icons";

export const accreditationPageMetadata = {
  title: {
    absolute: "Akkreditierung und Zulassungen | NATURCHEM"
  },
  description:
    "Akkreditierter Umfang des Prüflabors Nr. 1599, UVP-Zulassungen, Ausbreitungsstudien und Gutachten. Urkunden und Dokumente zum Download."
} as const;

export const accreditationFacts = [
  "Akkreditierungsurkunde Nr. 562/2023",
  "Prüflabor Nr. 1599, Abteilung „ME a PP“",
  "ČSN EN ISO/IEC 17025:2018",
  "Akkreditierung gültig bis 26. Oktober 2028"
] as const;

export const customerBenefits: Array<{ icon: ServiceIconKey; text: string }> = [
  { icon: "ippc", text: "Im Prüfbericht halten wir die Ergebnisse, die Messbedingungen und die angewandten Methoden fest" },
  { icon: "bezpecnostni-listy", text: "Protokolle direkt für ČIŽP, KHS oder das Bauamt erstellt" },
  { icon: "skoleni", text: "Wir werten die Ergebnisse aus und erläutern ihre Bedeutung" },
  { icon: "povoleni", text: "Immer im Einklang mit dem gültigen Zertifikat und dessen Anhang" }
];

export const scopeGroups = [
  {
    title: "Emissionen aus stationären Quellen",
    serviceHref: "/sluzby/mereni-emisi",
    text: "Probenahme, Bestimmung von Emissionskomponenten, TOC/VOC, Partikeln, NOx, CO, SO₂, O₂ und zugehörigen Parametern."
  },
  {
    title: "Arbeitsplatz- und Raumluft",
    serviceHref: "/sluzby/pracovni-prostredi",
    text: "Staub, organische Stoffe, Chemikalien, Aerosole, Fasern und betriebliche Belastung."
  },
  {
    title: "Mikroklima",
    serviceHref: "/sluzby/mereni-mikroklimatu",
    text: "Temperatur, Druck, Luftfeuchtigkeit und Luftgeschwindigkeit in der Arbeitsumgebung."
  },
  {
    title: "Beleuchtung",
    serviceHref: "/sluzby/mereni-osvetleni",
    text: "Künstliche Beleuchtung im Innen- und Außenbereich."
  },
  {
    title: "Vibrationsmessungen am Arbeitsplatz",
    serviceHref: "/sluzby/mereni-vibraci",
    text: "Hand-Arm-Vibrationen und Ganzkörpervibrationen."
  },
  {
    title: "Lärm",
    serviceHref: "/sluzby/mereni-hluku",
    text: "Lärm am Arbeitsplatz und außerhalb des Arbeitsplatzes gemäß den geltenden Methoden."
  }
] as const;

export const accreditationPageContent = {
  schemaName: "Akkreditierung, Zulassungen und Berufsqualifikationen",
  breadcrumbs: [
    { name: "Startseite", href: "/" },
    { name: "Akkreditierung und Qualifikationen" }
  ],
  hero: {
    eyebrow: "Nachweis der Fachkompetenz",
    title: "Akkreditierung, Zulassungen und Berufsqualifikationen",
    lead:
      "Dokumente zur Laborakkreditierung, zum Messumfang und zu fachlichen Autorisierungen. Zertifikate und Anlagen stehen zum Download bereit."
  },
  overview: {
    factsTitle: "Wichtige Akkreditierungsdetails",
    benefitsTitle: "Was Akkreditierung für den Kunden bedeutet"
  },
  labScope: {
    title: "Akkreditierter Laborbereich (ISO/IEC 17025)",
    appendixIntro: "Die vollständige Liste der Prüfverfahren und Analyten finden Sie in der",
    appendixLinkLabel: "Anlage zur Akkreditierungsurkunde (PDF)",
    equipmentNote:
      "Das Labor nutzt Analysegeräte, Probenahmegeräte, Akustik- und Vibrationsinstrumente, Luxmeter, Pumpen und Laboreinrichtungen zur Probenvorbereitung und -auswertung.",
    equipmentLinkLabel: "Ausgewählte Instrumentierung"
  },
  authorizations: {
    title: "Berechtigungen, Qualifikationen und Dokumente",
    intro:
      "Laborakkreditierung und fachliche Autorisierungen sind unterschiedliche Nachweise. Die gesonderten Autorisierungen von Ing. Hezina sind unten aufgeführt:",
    documentsSubheading: "Dokumente und Nachweise",
    downloadButtonLabel: "PDF herunterladen",
    downloadAriaSuffix: "— PDF herunterladen"
  }
} as const;
