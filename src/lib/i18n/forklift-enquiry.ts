import type { Locale } from "./locales";

export const forkliftBrief: Record<Locale, string> = {
  cs: "Poptávám měření celkových vibrací řidičů VZV.",
  en: "Please quote for whole-body vibration measurements for forklift drivers. Site, trucks and typical routes:",
  de: "Bitte um ein Angebot für die Messung von Ganzkörpervibrationen bei Staplerfahrern. Standort, Staplertypen und übliche Fahrwege:"
};

// Match only the unedited two-field article link, never free text or combined requests.
export function isForkliftBrief(params: URLSearchParams, source: Locale): boolean {
  return params.size === 2 && params.get("service") === "Měření vibrací" &&
    params.get("message") === forkliftBrief[source];
}
