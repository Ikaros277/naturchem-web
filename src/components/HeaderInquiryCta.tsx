import { LocaleLink } from "@/lib/i18n/locale-link";
import { CONTACT_FORM_ID, contactFormHref, contactPageHref, contactCategoryUrl, contactUrl } from "@/lib/contact-url";
import { useLocale } from "@/lib/i18n/locale-context";
import { forkliftBrief } from "@/lib/i18n/forklift-enquiry";
import type { HeaderLabels, HeaderNavLink, PageEnquiries } from "@/lib/header-nav-data";
import { useRegionalInquiryLink } from "@/lib/regional-inquiry-link";
import { dualModel, useDetector, withDetector } from "./SalesQuote";
import styles from "./header-inquiry-cta.module.css";

// Short identifiers only: the full technical catalogue stays on the server.
const modelIds: Record<string, string> = {
  "mod-529-nr-t-total-voc-analyzer": "529/NR/T",
  "mod-530-nr-btex-aromatics-analyzer": "530/NR",
  "mod-529-nr-nmh-analyzer": "529/NR/NMH",
  "mod-529-nr-s-specific-hc-analyzer": "529/NR/S",
  "mod-110-h-fast-response-time-voc-monitor": "110 H",
  "mod-110-e-discrete-sampling-voc-monitor": "110 E",
  "mod-529-nr-h-gc-analyzer": "529/NR/H",
  "mod-529-nr-tcd-mini-industrial-gc-with-tcd-detector": "529/NR/TCD",
  "mod-2005-for-total-voc": "2005",
  "mod-2001-c-for-voc-and-check-of-ch4-fraction": "2001 C",
  "mod-c-2011-for-voc-and-ch4-simultaneously": "C 2011",
  "mod-8807-nr-portable-gc-for-nmh-or-specifics": "8807/NR",
  "fid-detector": "FID detector",
  "pid-detector": "PID detector",
  "tcd-detector": "TCD detector",
  "mod-pf-2014": "PF 2014",
  "sampling-probe-ss-1m": "Sampling probe SS 1 m",
  "heated-sampling-line": "Heated sampling line",
  "cylinder-basket-2": "Cylinder basket 2",
  "cylinder-basket-3": "Cylinder basket 3",
  "mod-9588": "9588",
  "mod-dp-99": "DP 99",
  "mod-liv-10": "LIV 10"
};
function EquipmentInquiry({ page, className, onClick }: { page: string; className: string; onClick?: () => void }) {
  const locale = useLocale();
  const variant = useDetector();
  const slug = page.startsWith("/prodej/pcf-elettronica/") ? page.split("/")[3] : "";
  const model = Object.hasOwn(modelIds, slug) ? modelIds[slug] : "";
  const href = contactCategoryUrl("pristroj", model ? "PCF Elettronica – " + model : undefined);
  const cta = model ? { cs: "Poptat tento přístroj", en: "Request a quote", de: "Gerät anfragen" }
    : { cs: "Poptat přístroj", en: "Enquire about a device", de: "Gerät anfragen" };
  return <LocaleLink href={withDetector(href, slug === dualModel ? variant : "")} className={className} onClick={onClick}>{cta[locale]}</LocaleLink>;
}

// Mixed topics stay neutral unless the visitor has made an explicit selection.
const forkliftPage = "/poradna/mereni-vibraci-ridicu-vzv-priprava-smeny";
const vibrationPages = new Set([
  "/sluzby/mereni-vibraci",
  "/poradna/mereni-vibraci-pri-praci-ruce-cele-telo-kategorizace-praci",
  forkliftPage,
  "/poradna/vibrace-vice-nastroju-v-jedne-smene",
  "/poradna/vibrace-voziku-pojezd-dva-povrchy"
]);

export function HeaderInquiryCta({ labels, className, onClick, pathname, enquiries, vibrationInquiry }: {
  labels: Pick<HeaderLabels, "cta" | "responseTime">;
  pathname: string;
  enquiries: PageEnquiries;
  vibrationInquiry: HeaderNavLink;
  className: string;
  onClick?: () => void;
}) {
  const page = pathname.replace(/\/$/, "");
  const locale = useLocale();
  const regionalHref = useRegionalInquiryLink(page === "/jihocesky-kraj");
  if (page === "/kariera" || page.startsWith("/kariera/")) {
    return <a className={className} onClick={onClick} href="#nabor">
      {{ cs: "Mám zájem o práci", en: "Apply for a job", de: "Jetzt bewerben" }[locale]}
    </a>;
  }
  if (page === "/prodej" || page.startsWith("/prodej/")) return <EquipmentInquiry page={page} className={className} onClick={onClick} />;
  const offer = vibrationPages.has(page) ? vibrationInquiry : undefined;
  const offerHref = page === forkliftPage ? contactUrl("Měření vibrací", forkliftBrief[locale]) : offer?.href;
  const prefill = enquiries?.[page];
  const pageHref = prefill && (prefill[0] === null
    ? contactCategoryUrl("nevim", prefill[1])
    : contactUrl(prefill[0], prefill[1]));
  const copy = (
    <span className={styles.copy}>
      <span>{labels.cta}</span>{" "}
      {offer ? <span className={styles.response}>{offer.label}</span>
        : <span className={styles.response} data-header-inquiry-response>{labels.responseTime}</span>}
    </span>
  );
  // A local jump keeps the query, focusable form fields and any unsent edits.
  if (page === contactPageHref) {
    return <a className={className} href={`#${CONTACT_FORM_ID}`} onClick={onClick}>{copy}</a>;
  }
  return <LocaleLink className={className} href={regionalHref ?? pageHref ?? offerHref ?? contactFormHref} onClick={onClick}>{copy}</LocaleLink>;
}
