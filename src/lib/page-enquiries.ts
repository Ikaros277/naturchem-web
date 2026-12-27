import { getSeoLandings, getSiteServices } from "@/lib/i18n/content";
import { getOpenLandingBrief } from "@/lib/i18n/seo-landing-i18n";
import { serviceEnquiry } from "@/lib/i18n/service-enquiry";
import { getServiceInquiryIntent } from "@/lib/service-commercial-intent";
import { getCzechServiceSearchSupport } from "@/lib/service-search-support";
import { dedicatedServicePages } from "@/lib/dedicated-service-pages";
import type { Locale } from "@/lib/i18n/locales";
import type { PageEnquiries } from "@/lib/header-nav-data";

const specificBriefs: Record<string, string> = {
  "autorizovana-osoba-mereni-emisi": "Poptávám autorizované měření emisí. Provozovna a typ zdroje:",
  "mereni-emisi-kotelen": "Poptávám měření emisí kotelny. Místo, palivo a typ kotle:",
  "mereni-emisi-lakoven": "Poptávám měření emisí z lakovny. Místo, druh lakování a výduchy:",
  "mereni-emisi-bioplynovych-stanic": "Poptávám měření emisí bioplynové stanice. Místo a typ jednotky:",
  "mereni-emisi-drevozpracujicich-provoze": "Poptávám měření emisí z odsávání při zpracování dřeva. Provoz a výduchy:",
  "mereni-emisi-dieselagregat": "Poptávám měření emisí dieselagregátu. Místo, typ a způsob využití (např. záložní zdroj):",
  "mereni-emisi-susaren": "Poptávám měření emisí ze sušárny. Místo, sušený materiál a palivo:",
  "ispop-rocni-hlaseni-emise": "Poptávám roční hlášení emisí do ISPOP. Provozovna a ohlašovaný rok:",
  "mereni-prasnosti": "Poptávám měření prašnosti na pracovišti. Místo, činnost a zpracovávaný materiál:",
  "mereni-hluku-ceske-budejovice": "Poptávám měření hluku. Obec, zdroj hluku a účel měření:",
  "mereni-hluku-tepelneho-cerpadla-vzt": "Poptávám měření hluku zařízení. Typ zařízení, obec a doba provozu:",
  "mereni-pracovniho-prostredi-kategorizace-praci": "Potřebujeme měření pro kategorizaci prací. Místo, profese a činnosti během směny:",
  "rozptylova-studie-povoleni": "Poptávám rozptylovou studii pro povolení provozu. Místo, zdroj a plánovaná změna:"
};

export function landingBrief(slug: string, locale: Locale) {
  return locale === "cs" ? specificBriefs[slug] : undefined;
}

export function serviceBrief(slug: string, locale: Locale) {
  return locale === "cs"
    ? getCzechServiceSearchSupport(slug)?.contactMessage ?? getServiceInquiryIntent(slug)?.contactMessage
    : serviceEnquiry(slug, locale);
}

// The shared header survives client navigation. Send only the form IDs and
// editable briefs for this locale, never the content of entire service pages.
export async function pageEnquiries(locale: Locale) {
  const [services, landings] = await Promise.all([getSiteServices(locale), getSeoLandings(locale)]);
  const result: PageEnquiries = {};
  const add = (path: string, service?: string) => {
    if (service) result[path] = [service, serviceBrief(path.split("/").pop()!, locale)];
  };
  for (const entry of Object.values(dedicatedServicePages)) add("/" + entry.slug, entry.contactService);
  add("/sluzby/eia-posudky-poradenstvi", "EIA a oznámení záměru");
  for (const entry of services) add(entry.href, entry.contactService);
  for (const entry of landings) {
    const open = getOpenLandingBrief(entry.slug, locale);
    result["/" + entry.slug] = open ? [null, open.message] : [entry.contactService, landingBrief(entry.slug, locale)];
  }
  return result;
}
