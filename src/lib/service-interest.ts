import type { ContactServiceOption } from "@/lib/contact-services";

// Reporting order is independent of the order in which the customer clicks.
// Keep existing paired CTA labels stable. The compact codes are for GA4 only.
const codes = {
  "Měření emisí": "emise",
  "Měření vibrací": "vibrace",
  "Měření hluku a akustika": "hluk",
  "Měření pracovního prostředí": "PP",
  "Měření osvětlení": "OS",
  "Měření mikroklimatu": "MK",
  "Měření tepelné a chladové zátěže": "TZ",
  "Kolaudační měření": "KO",
  "Měření nové haly": "NH",
  "Hlukové studie": "HS",
  "Rozptylové studie": "RS",
  "EIA a oznámení záměru": "EIA",
  "Odborné posudky": "OP",
  "Provozní řády": "PR",
  "IPPC a integrovaná povolení": "IP",
  "ISPOP": "IS",
  "GHG": "SG",
  "Školení chemického zákona / chemické legislativy": "SK",
  "Bezpečnostní listy": "BL",
  "Chemické látky v provozu": "CH",
  "Výpočty osvětlení": "VO",
  "Modelové výpočty": "MV",
  "Imisní a hlukové dopady záměrů": "IH",
  "Povolení provozu zdroje": "PZ",
  "Technické přílohy pro investory": "TP",
  "Jiný požadavek": "JP",
  "EIA, posudky a poradenství": "EP",
  "Odborný posudek a provozní řád": "OR",
  "ISPOP a GHG": "IG",
  "Nejsem si jistý": "NV",
} satisfies Record<ContactServiceOption, string>;

const order = Object.keys(codes) as ContactServiceOption[];

// https://support.google.com/analytics/answer/9267744
// Never truncate a service list – a service at the end matters just as much.
export function serviceInterest(selected: readonly ContactServiceOption[]) {
  const services = order.filter(service => selected.includes(service));
  const names = services.join(" | ");
  return encodeURIComponent(names).length <= 100
    ? names
    : services.map(service => codes[service]).join(".");
}
