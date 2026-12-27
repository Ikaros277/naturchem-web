import { contactUrl } from "@/lib/contact-url";
import type { Locale } from "@/lib/i18n/locales";

// The customer can deselect either service. Keep the editable brief independent of the checkboxes.
const workplaceNoiseAndVibration = {
  cs: {
    label: "Poptat měření hluku a vibrací",
    brief: "Prosím o nabídku měření na pracovišti. Obec, pracovní pozice a činnosti během směny:",
  },
  en: {
    label: "Request noise and vibration measurements",
    brief: "Please quote for workplace measurements. Site, job roles and tasks during a shift:",
  },
  de: {
    label: "Lärm- und Vibrationsmessung anfragen",
    brief: "Bitte um ein Angebot für Messungen am Arbeitsplatz. Ort, Tätigkeiten und Schichtablauf:",
  },
};

export function jointWorkplaceEnquiry(locale: Locale) {
  const { label, brief } = workplaceNoiseAndVibration[locale];
  const template = {
    cs: "Stáhnout vzor popisu směny (XLSX, volitelné)",
    en: "Download a shift template (XLSX, optional)",
    de: "Vorlage zur Schichtbeschreibung (XLSX, optional)"
  }[locale];
  return {
    label, href: contactUrl("Měření vibrací", brief, ["Měření hluku a akustika"]),
    template,
    file: "/dokumenty/podklady-mereni/prehled-smeny-vibrace" + (locale === "cs" ? "" : "-" + locale) + ".xlsx"
  };
}

// The translated label is not a form ID. Preserve the actual brief even when
// several offerings share a single option in the enquiry form.
const briefs: Record<string, readonly [de: string, en: string]> = {
  "mereni-emisi": ["Emissionsmessung: Standort in Tschechien, Anlage und Anlass der Messung:", "Emission testing: Czech site, equipment and reason for testing:"],
  "pracovni-prostredi": ["Arbeitsplatzmessung: Standort in Tschechien und Tätigkeiten während einer Schicht:", "Workplace measurements: site in Czechia and tasks during a shift:"],
  "mereni-hluku": ["Lärmmessung: Ort, Geräuschquelle und Betriebszeiten:", "Noise measurement: site, noise source and operating hours:"],
  "hlukove-studie": ["Schallgutachten: Projektort in Tschechien, geplante Anlagen und Betriebszeiten:", "Noise study: project location in Czechia, proposed equipment and operating hours:"],
  "rozptylove-studie": ["Ausbreitungsrechnung: Projektort in Tschechien, geplante Anlage oder Änderung:", "Air dispersion study: site in Czechia and proposed plant or changes:"],
  "eia-oznameni-zameru": ["EIA in Tschechien: Standort, Vorhaben und bisheriger Planungsstand:", "Czech EIA: site, proposed project and current planning stage:"],
  "provozni-rady": ["Betriebsvorschrift: Anlage in Tschechien und geplante Änderungen:", "Operating rules: Czech site, emission source and proposed changes:"],
  "eia-posudky-poradenstvi": ["Unterlagen für ein Vorhaben in Tschechien: Projektort, Planungsstand und offene Fragen:", "Permitting support in Czechia: site, project stage and questions:"],
  "akusticke-posudky": ["Akustisches Gutachten: Gebäude, Geräuschquelle und betroffene Räume:", "Acoustic assessment: building, noise source and affected rooms:"],
  "mereni-diisokyanatu": ["Diisocyanate am Arbeitsplatz: Standort, Produkte und Tätigkeiten:", "Diisocyanate exposure: site, products and tasks:"],
  "mereni-vibraci": ["Vibrationsmessung: Standort, Fahrzeuge oder Werkzeuge und Einsatzdauer:", "Vibration measurement: site, vehicles or tools and duration of use:"],
  "mereni-osvetleni": ["Beleuchtungsmessung: Standort, Räume und Tätigkeiten:", "Lighting measurement: site, rooms and tasks:"],
  "mereni-mikroklimatu": ["Raumklima am Arbeitsplatz: Standort, Arbeitsplätze und Schichtzeiten:", "Thermal conditions: location, workstations and shift times:"],
  "mereni-tepelna-chladova-zatez": ["Hitze- oder Kältebelastung: Arbeitsort, Tätigkeit und Dauer je Schicht:", "Heat or cold stress: workplace, task and time per shift:"],
  "vypocty-osvetleni": ["Lichtberechnung: Projektort, Raumnutzung und Planungsstand:", "Lighting calculations: location, use of space and design stage:"],
  "odborne-posudky": ["Fachgutachten zur Luftreinhaltung: Standort, Anlage und Anlass:", "Air quality assessment: site, emission source and purpose:"],
  "povoleni-provozu": ["Betriebsgenehmigung in Tschechien: Standort und neue oder geänderte Anlage:", "Czech operating permit: location and new or modified plant:"],
  "technicke-prilohy": ["Fachbeiträge für die Planung: Projektort in Tschechien und benötigte Unterlagen:", "Technical studies for a project in Czechia: site and documents needed:"],
  "zjistovaci-rizeni-eia": ["EIA-Vorprüfung: Vorhaben, Standort und bisheriger Schriftverkehr:", "EIA screening: project, location and correspondence to date:"],
  "ispop": ["ISPOP: Betriebsstätte, Berichtsjahr und Anliegen:", "ISPOP: site, reporting year and question:"],
  "ippc-integrovana-povoleni": ["Integrierte Genehmigung: Standort, Anlage und geplantes Vorhaben:", "Integrated permit: site, installation and proposed project:"],
  "bezpecnostni-listy": ["Sicherheitsdatenblatt: Produkt, Neufassung oder Überarbeitung:", "Safety data sheet: product, new document or revision:"],
  "chemicke-latky": ["Chemikalien im Betrieb: Produkte und Verwendung:", "Chemical management: products and how they are used:"],
  "skoleni-chemicke-legislativy": ["Schulung: Tätigkeiten, Teilnehmerzahl und Schichten:", "Training: tasks, number of participants and shifts:"],
  "ghg-overovani": ["Treibhausgasbilanz: Betrieb, Zeitraum und Verwendungszweck:", "Carbon footprint: business, period and intended use:"],
  "modelove-vypocty": ["Variantenvergleich: Projektort und geplante Änderungen:", "Comparison of options: project location and planned changes:"],
  "imisni-dopady": ["Lärm und Luftqualität: Standort, geplante Anlage und Verkehr:", "Noise and air quality: location, proposed plant and traffic:"],
};

export function serviceEnquiry(slug: string, locale: "de" | "en") {
  return briefs[slug]?.[locale === "de" ? 0 : 1];
}
