import { contactUrl } from "@/lib/contact-url";
import type { Locale } from "@/lib/i18n/locales";

// Use the same assignment for a public case card and for its shareable detail dialog.
export function caseMeasurement(id: string, locale: Locale) {
  const t = (cs: string, en: string, de: string) => locale === "cs" ? cs : locale === "de" ? de : en;
  const service = "/sluzby/mereni-vibraci";
  switch (id) {
    case "mereni-vibraci-ruce":
      return {
        service,
        label: t("Měření vibrací na ruce", "Hand-arm vibration measurement", "Messung von Hand-Arm-Vibrationen"),
        action: t("Poptat měření u nářadí", "Request a quote for hand tools", "Messung an Handwerkzeugen anfragen"),
        href: contactUrl("Měření vibrací", t(
          "Poptávám měření vibrací přenášených na ruce. Místo, používané nářadí a doba práce s ním:",
          "Please quote for hand-arm vibration measurements. Site, tools and time spent using them:",
          "Bitte um ein Angebot für die Messung von Hand-Arm-Vibrationen. Einsatzort, Werkzeuge und Nutzungsdauer:"
        ))
      };
    case "mereni-vibraci-cele-telo":
      return {
        service,
        label: t("Měření celkových vibrací", "Whole-body vibration measurement", "Messung von Ganzkörpervibrationen"),
        action: t("Poptat měření u řidičů a obsluhy", "Request a quote for drivers and operators", "Messung für Fahr- und Bedienpersonal anfragen"),
        href: contactUrl("Měření vibrací", t(
          "Poptávám měření celkových vibrací u řidičů nebo obsluhy strojů. Místo, typ vozidla či stroje a průběh směny:",
          "Please quote for whole-body vibration measurements for drivers or operators. Site, vehicles or machines and typical shift:",
          "Bitte um ein Angebot für die Messung von Ganzkörpervibrationen beim Fahr- oder Bedienpersonal. Ort, Fahrzeug oder Maschine und Schichtablauf:"
        ))
      };
    case "hluk-vibrace-mobilni-cinnost":
      return {
        service,
        label: t("Vibrace na pracovišti", "Workplace vibration", "Vibrationen am Arbeitsplatz"),
        action: t("Poptat měření hluku a vibrací", "Request noise and vibration measurements", "Lärm- und Vibrationsmessung anfragen"),
        href: contactUrl("Měření vibrací", t(
          "Poptávám měření hluku a vibrací při práci v terénu. Místo a činnosti během směny:",
          "Please quote for noise and vibration measurements during field work. Site and tasks during a shift:",
          "Bitte um ein Angebot für Lärm- und Vibrationsmessungen im Außeneinsatz. Ort und Tätigkeiten während der Schicht:"
        ), ["Měření hluku a akustika"])
      };
  }
}
