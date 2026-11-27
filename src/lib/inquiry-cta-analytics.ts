export type InquiryCtaParams = {
  service_interest: string | undefined;
  inquiry_category: string | undefined;
};

const contactPathPattern = /^\/(?:cs\/|en\/|de\/)?kontakt\/?$/;

function withoutInquiryMessage(href: string): string {
  const queryStart = href.indexOf("?");
  const fragmentStart = href.indexOf("#");
  const queryEnd = fragmentStart < 0 ? href.length : fragmentStart;
  if (queryStart < 0 || queryStart >= queryEnd) return href;

  // Keep the original spelling/encoding of every remaining parameter. Only
  // inspect decoded key names, including duplicate and percent-encoded keys.
  const fields = href.slice(queryStart + 1, queryEnd).split("&");
  const retained = fields.filter((field) => {
    const key = new URLSearchParams(field).keys().next().value;
    return key?.toLowerCase() !== "message";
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

    return {
      linkUrl: withoutInquiryMessage(href),
      inquiryParams: target.hash === "#poptavkovy-formular" ? {
        service_interest: target.searchParams.get("service") || undefined,
        inquiry_category: target.searchParams.get("category") || undefined
      } : null
    };
  } catch {
    return unchanged;
  }
}
