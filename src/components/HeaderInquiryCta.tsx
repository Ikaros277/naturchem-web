import { LocaleLink } from "@/lib/i18n/locale-link";
import { CONTACT_FORM_ID, contactFormHref, contactPageHref, contactUrl } from "@/lib/contact-url";
import { useLocale } from "@/lib/i18n/locale-context";
import { forkliftBrief } from "@/lib/i18n/forklift-enquiry";
import type { HeaderLabels, HeaderNavLink } from "@/lib/header-nav-data";
import { useRegionalInquiryLink } from "@/lib/regional-inquiry-link";
import styles from "./header-inquiry-cta.module.css";

// Mixed topics stay neutral unless the visitor has made an explicit selection.
const forkliftPage = "/poradna/mereni-vibraci-ridicu-vzv-priprava-smeny";
const vibrationPages = new Set([
  "/sluzby/mereni-vibraci",
  "/poradna/mereni-vibraci-pri-praci-ruce-cele-telo-kategorizace-praci",
  forkliftPage,
  "/poradna/vibrace-vice-nastroju-v-jedne-smene",
  "/poradna/vibrace-voziku-pojezd-dva-povrchy"
]);

export function HeaderInquiryCta({ labels, className, onClick, pathname, vibrationInquiry }: {
  labels: Pick<HeaderLabels, "cta" | "responseTime">;
  pathname: string;
  vibrationInquiry: HeaderNavLink;
  className: string;
  onClick?: () => void;
}) {
  const page = pathname.replace(/\/$/, "");
  const locale = useLocale();
  const regionalHref = useRegionalInquiryLink(page === "/jihocesky-kraj");
  const offer = vibrationPages.has(page) ? vibrationInquiry : undefined;
  const offerHref = page === forkliftPage ? contactUrl("Měření vibrací", forkliftBrief[locale]) : offer?.href;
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
  return <LocaleLink className={className} href={regionalHref ?? offerHref ?? contactFormHref} onClick={onClick}>{copy}</LocaleLink>;
}
