/**
 * German display labels for contact form service options.
 * Canonical values remain Czech in contact-services.ts for API and URL compatibility.
 */
import type { ContactServiceOption } from "@/lib/contact-services";

export const CONTACT_SERVICE_OPTIONS = [
  "Emissionsmessungen",
  "Arbeitsplatzmessungen",
  "Lärmmessung und Akustik",
  "Beleuchtungsmessung",
  "Vibrationsmessung",
  "Mikroklimamessung",
  "Messung von Wärme- und Kältebelastung",
  "Messungen für die Bauabnahme",
  "Messungen für eine neue Halle",
  "Ausbreitungsrechnungen für Luftschadstoffe",
  "Schallgutachten",
  "UVP und Projektanzeige in Tschechien",
  "Gutachten",
  "Betriebsvorschriften",
  "IPPC und integrierte Genehmigungen",
  "ISPOP",
  "Treibhausgasbilanz und Datenprüfung",
  "Schulung zum Chemikalienrecht",
  "Sicherheitsdatenblätter",
  "Chemische Substanzen im Betrieb",
  "Modellrechnungen",
  "Immissions- und Lärmauswirkungen",
  "Betriebsgenehmigung für Emissionsquellen",
  "Fachunterlagen für Planungsbüros und Investoren",
  "Sonstige Anfrage"
] as const;

export const CONTACT_SERVICE_OPTIONS_UI = CONTACT_SERVICE_OPTIONS;

export const CONTACT_SERVICE_LABELS_DE: Record<ContactServiceOption, string> = {
  "Měření emisí": "Emissionsmessungen",
  "Měření pracovního prostředí": "Arbeitsplatzmessungen",
  "Měření hluku a akustika": "Lärmmessung und Akustik",
  "Měření osvětlení": "Beleuchtungsmessung",
  "Měření vibrací": "Vibrationsmessung",
  "Měření mikroklimatu": "Mikroklimamessung",
  "Měření tepelné a chladové zátěže": "Messung von Wärme- und Kältebelastung",
  "Kolaudační měření": "Messungen für die Bauabnahme",
  "Měření nové haly": "Messungen für eine neue Halle",
  "Rozptylové studie": "Ausbreitungsrechnungen für Luftschadstoffe",
  "Hlukové studie": "Schallgutachten",
  "EIA a oznámení záměru": "UVP und Projektanzeige in Tschechien",
  "Odborné posudky": "Gutachten",
  "Provozní řády": "Betriebsvorschriften",
  "IPPC a integrovaná povolení": "IPPC und integrierte Genehmigungen",
  ISPOP: "ISPOP",
  GHG: "Treibhausgasbilanz und Datenprüfung",
  "Školení chemického zákona / chemické legislativy": "Schulung zum Chemikalienrecht",
  "Bezpečnostní listy": "Sicherheitsdatenblätter",
  "Chemické látky v provozu": "Chemische Substanzen im Betrieb",
  "Výpočty osvětlení": "Lichtberechnungen",
  "Modelové výpočty": "Modellrechnungen",
  "Imisní a hlukové dopady záměrů": "Immissions- und Lärmauswirkungen",
  "Povolení provozu zdroje": "Betriebsgenehmigung für Emissionsquellen",
  "Technické přílohy pro investory": "Fachunterlagen für Planungsbüros und Investoren",
  "Jiný požadavek": "Sonstige Anfrage",
  "Nejsem si jistý": "Sonstige Anfrage",
  "EIA, posudky a poradenství": "UVP und Projektanzeige in Tschechien",
  "Odborný posudek a provozní řád": "Gutachten",
  "ISPOP a GHG": "ISPOP und Treibhausgase",
};

export function sectorContactMessage(sectorTitle: string): string {
  return `Anfrage zum Betrieb: ${sectorTitle}`;
}
