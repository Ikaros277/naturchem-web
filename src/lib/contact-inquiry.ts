import { isValidContactService, type ContactServiceOption } from "@/lib/contact-services";

export const INQUIRY_CATEGORIES = [
  { id: "mereni", label: "Měření" },
  { id: "studie", label: "Studie / posudek" },
  { id: "eia", label: "Úřad, povolení nebo EIA" },
  { id: "pristroj", label: "Poptávka přístroje" },
  { id: "skoleni", label: "Školení" },
  { id: "nevim", label: "Ještě nevím — chci poradit" }
] as const;

// Derived categories are not extra choices in the satisfaction survey or URL.
type StandaloneCategoryId = (typeof INQUIRY_CATEGORIES)[number]["id"];
export type InquiryCategoryId = StandaloneCategoryId | "kombinace" | "chemie";

export const INQUIRY_CATEGORY_LABELS: Record<InquiryCategoryId, string> = {
  mereni: "Měření",
  studie: "Studie / posudek",
  eia: "Úřad, povolení nebo EIA",
  pristroj: "Poptávka přístroje",
  skoleni: "Školení",
  chemie: "Chemické látky a bezpečnostní listy",
  kombinace: "Služby z více oblastí",
  nevim: "Ještě nevím — chci poradit"
};

const MEASUREMENT_SERVICES = new Set<ContactServiceOption>([
  "Měření emisí",
  "Měření pracovního prostředí",
  "Měření hluku a akustika",
  "Měření osvětlení",
  "Měření vibrací",
  "Měření mikroklimatu",
  "Měření tepelné a chladové zátěže",
  "Kolaudační měření",
  "Měření nové haly"
]);

const STUDY_SERVICES = new Set<ContactServiceOption>([
  "Výpočty osvětlení",
  "Modelové výpočty",
  "Imisní a hlukové dopady záměrů",
  "Rozptylové studie",
  "Hlukové studie",
  "Odborné posudky",
  "Provozní řády",
  "Odborný posudek a provozní řád"
]);

const EIA_SERVICES = new Set<ContactServiceOption>([
  "Povolení provozu zdroje",
  "Technické přílohy pro investory",
  "EIA a oznámení záměru",
  "EIA, posudky a poradenství",
  "IPPC a integrovaná povolení",
  "ISPOP",
  "GHG",
  "ISPOP a GHG"
]);

export function serviceToInquiryCategory(service: ContactServiceOption): InquiryCategoryId {
  if (service === "Jiný požadavek" || service === "Nejsem si jistý") return "nevim";
  if (MEASUREMENT_SERVICES.has(service)) return "mereni";
  if (STUDY_SERVICES.has(service)) return "studie";
  if (EIA_SERVICES.has(service)) return "eia";
  if (service === "Školení chemického zákona / chemické legislativy") return "skoleni";
  if (service === "Bezpečnostní listy" || service === "Chemické látky v provozu") return "chemie";
  return "nevim";
}

export function resolveInquiryCategory(services: readonly ContactServiceOption[]): InquiryCategoryId {
  if (services.length === 0) return "nevim";
  const first = serviceToInquiryCategory(services[0]);
  return services.every(service => serviceToInquiryCategory(service) === first) ? first : "kombinace";
}

export function isInquiryCategoryId(value: string): value is StandaloneCategoryId {
  return (INQUIRY_CATEGORIES as readonly { id: string }[]).some((item) => item.id === value);
}

// Use the checked values in the actual request, including native form submissions.
// A hidden field may still refer to the selection made before the visitor edited it.
export function readSubmittedInquiry(data: FormData) {
  const selectedServices = [...new Set(data.getAll("services")
    .map(item => typeof item === "string" ? item.trim() : "")
    .filter(isValidContactService))];
  const fallback = data.get("inquiryCategory");
  const category = !selectedServices.length && typeof fallback === "string" && isInquiryCategoryId(fallback)
    ? fallback
    : resolveInquiryCategory(selectedServices);
  return { selectedServices, category };
}
