import type { InquiryCategoryId } from "@/lib/contact-inquiry";

export const INQUIRY_CATEGORIES = [
  { id: "mereni", label: "Measurements" },
  { id: "studie", label: "Studies / expert report" },
  { id: "eia", label: "Authority, permitting or EIA" },
  { id: "pristroj", label: "Instrument inquiry" },
  { id: "skoleni", label: "Training" },
  { id: "nevim", label: "Not sure yet — I need advice" }
] as const;

export const INQUIRY_CATEGORY_LABELS: Record<InquiryCategoryId, string> = {
  mereni: "Measurements",
  studie: "Studies / expert report",
  eia: "Authority, permitting or EIA",
  pristroj: "Instrument inquiry",
  skoleni: "Training",
  chemie: "Chemicals and safety data sheets",
  kombinace: "Services across several areas",
  nevim: "Not sure yet — I need advice"
};
