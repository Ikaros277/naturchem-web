import { readContactSelection } from "@/lib/contact-url-prefill";
import { isInquiryCategoryId } from "@/lib/contact-inquiry";
import { isValidContactService } from "@/lib/contact-services";
import { CONTACT_FORM_ID } from "@/lib/contact-url";
import { serviceInterest } from "@/lib/service-interest";

export type InquiryCtaParams = {
  service_interest: string | undefined;
  inquiry_category: string | undefined;
  service_count: number;
};

const contactPathPattern = /^\/(?:cs\/|en\/|de\/)?kontakt\/?$/;

function publicContactLink(href: string): string {
  const queryStart = href.indexOf("?");
  const fragmentStart = href.indexOf("#");
  const queryEnd = fragmentStart < 0 ? href.length : fragmentStart;
  if (queryStart < 0 || queryStart >= queryEnd) return href;

  // Keep the original encoding of public fields. Never include a message,
  // sector free text or arbitrary values disguised as service names.
  const fields = href.slice(queryStart + 1, queryEnd).split("&");
  const retained = fields.filter((field) => {
    const [key, value] = new URLSearchParams(field).entries().next().value ?? ["", ""];
    if (key === "category") return isInquiryCategoryId(value);
    if (key === "service") return isValidContactService(value);
    if (key === "services") return value.split(",").every(item => isValidContactService(item.trim()));
    if (key === "from") return value === "pruvodce";
    return /^(utm_(source|medium|campaign|content|term|id)|gclid|msclkid)$/i.test(key);
  });
  if (retained.length === fields.length) return href;
  const query = retained.join("&");
  return href.slice(0, queryStart) + (query ? `?${query}` : "") + href.slice(queryEnd);
}

/** Strip the prefill text from custom click metrics, not from the actual link. */
export function getContactLinkAnalytics(href: string, currentUrl: string): {
  linkUrl: string;
  inquiryParams: InquiryCtaParams | null;
} {
  const unchanged = { linkUrl: href, inquiryParams: null };
  try {
    const current = new URL(currentUrl);
    const target = new URL(href, current);
    if (target.origin !== current.origin || !contactPathPattern.test(target.pathname)) return unchanged;

    const linkUrl = publicContactLink(href);
    if (target.hash !== "#" + CONTACT_FORM_ID || target.href === current.href) {
      return { linkUrl, inquiryParams: null };
    }
    const { initialServices, initialCategory } = readContactSelection(target.searchParams);
    // A click describes the proposed selection. The lead reflects the final
    // choices after edits, and is sent only after the form succeeds.
    return {
      linkUrl,
      inquiryParams: {
        service_interest: serviceInterest(initialServices) || undefined,
        service_count: initialServices.length,
        inquiry_category: initialCategory
      }
    };
  } catch {
    return unchanged;
  }
}
