import {
  isValidContactService,
  resolveContactServices,
  sectorContactMessage,
  type ContactServiceOption
} from "@/lib/contact-services";
import { resolveInquiryCategory, type InquiryCategoryId, isInquiryCategoryId } from "@/lib/contact-inquiry";

export type ContactUrlPrefill = {
  initialServices: ContactServiceOption[];
  initialCategory?: InquiryCategoryId;
  initialMessage: string;
};

function queryParam(value: string | null): string {
  if (!value) return "";
  try {
    return decodeURIComponent(value.replace(/\+/g, " "));
  } catch {
    return value;
  }
}

// Short labels used in Poradna and in links readers may have saved.
const articleServiceAliases = new Map<string, ContactServiceOption>([
  ["Měření hluku", "Měření hluku a akustika"],
  ["Pracovní prostředí", "Měření pracovního prostředí"],
  ["Povolení provozu", "Povolení provozu zdroje"]
]);

function serviceName(value: string) {
  return articleServiceAliases.get(value) ?? value;
}

/** Reads contact-form prefill values from a query string on the client. */
export function readContactUrlPrefill(search = ""): ContactUrlPrefill {
  const raw = search.startsWith("?") ? search.slice(1) : search;
  const params = new URLSearchParams(raw);
  const serviceParam = serviceName(queryParam(params.get("service")));
  const sectorParam = queryParam(params.get("sector"));
  const extraParam = queryParam(params.get("services"));
  const extraServices = extraParam
    ? extraParam.split(",").map((s) => serviceName(s.trim())).filter(Boolean)
    : [];
  const initialServices = resolveContactServices(serviceParam, sectorParam, extraServices);
  const categoryParam = queryParam(params.get("category"));
  const initialCategory = isInquiryCategoryId(categoryParam)
    ? categoryParam
    : initialServices.length > 0
      ? resolveInquiryCategory(initialServices)
      : undefined;
  // URLSearchParams has decoded the message already. Preserve literal "+" and "%".
  const messageParam = (params.get("message") ?? "").trim().slice(0, 1000);
  const initialMessage = messageParam
    ? messageParam
    : sectorParam
      ? sectorContactMessage(sectorParam)
      : !isValidContactService(serviceParam) && serviceParam
        ? sectorContactMessage(serviceParam)
        : "";

  return {
    initialServices: [...initialServices],
    initialCategory,
    initialMessage
  };
}
