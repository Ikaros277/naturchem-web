/**
 * English display labels for contact form service options.
 * Canonical values remain Czech in contact-services.ts for API and URL compatibility.
 */
import type { ContactServiceOption } from "@/lib/contact-services";

export const CONTACT_SERVICE_OPTIONS = [
  "Emission measurements",
  "Workplace exposure measurements",
  "Noise measurement and acoustics",
  "Lighting measurement",
  "Vibration measurement",
  "Microclimate measurement",
  "Heat and cold stress measurement",
  "Occupancy approval measurements",
  "New hall measurements",
  "Air dispersion studies",
  "Noise studies",
  "EIA and notification of intent",
  "Expert reports",
  "Operating rules",
  "IPPC and integrated permits",
  "ISPOP",
  "GHG",
  "Chemical legislation training",
  "Safety data sheets",
  "Chemical substances in operations",
  "Modelling",
  "Air quality and noise impacts",
  "Source operating permit",
  "Technical annexes for investors",
  "Other request"
] as const;

export const CONTACT_SERVICE_OPTIONS_UI = CONTACT_SERVICE_OPTIONS;

export const CONTACT_SERVICE_LABELS_EN: Record<ContactServiceOption, string> = {
  "Měření emisí": "Emission measurements",
  "Měření pracovního prostředí": "Workplace exposure measurements",
  "Měření hluku a akustika": "Noise measurement and acoustics",
  "Měření osvětlení": "Lighting measurement",
  "Měření vibrací": "Vibration measurement",
  "Měření mikroklimatu": "Microclimate measurement",
  "Měření tepelné a chladové zátěže": "Heat and cold stress measurement",
  "Kolaudační měření": "Occupancy approval measurements",
  "Měření nové haly": "New hall measurements",
  "Rozptylové studie": "Air dispersion studies",
  "Hlukové studie": "Noise studies",
  "EIA a oznámení záměru": "EIA and notification of intent",
  "Odborné posudky": "Expert reports",
  "Provozní řády": "Operating rules",
  "IPPC a integrovaná povolení": "IPPC and integrated permits",
  ISPOP: "ISPOP",
  GHG: "GHG",
  "Školení chemického zákona / chemické legislativy": "Chemical legislation training",
  "Bezpečnostní listy": "Safety data sheets",
  "Chemické látky v provozu": "Chemical substances in operations",
  "Výpočty osvětlení": "Lighting calculations",
  "Modelové výpočty": "Modelling",
  "Imisní a hlukové dopady záměrů": "Air quality and noise impacts",
  "Povolení provozu zdroje": "Source operating permit",
  "Technické přílohy pro investory": "Technical annexes for investors",
  "Jiný požadavek": "Other request",
  "Nejsem si jistý": "Other request",
  "EIA, posudky a poradenství": "EIA and notification of intent",
  "Odborný posudek a provozní řád": "Expert reports",
  "ISPOP a GHG": "ISPOP"
};

export function sectorContactMessage(sectorTitle: string): string {
  return `Inquiry regarding facility: ${sectorTitle}`;
}
