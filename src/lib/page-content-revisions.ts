import type { Locale } from "@/lib/i18n/locales";
import { pcfElettronicaProducts } from "@/lib/pcf-elettronica-catalog";

// Semantic revisions only. Never substitute build time or bump unrelated URLs.
const SEARCH_CONVERSION_REVISION = "2026-10-26T00:00:00.000Z";
// e2b3f71: accreditation details in all three languages and the Czech occupancy case.
const SOUTH_BOHEMIA_EVIDENCE_REVISION = "2026-11-10T00:00:00.000Z";
const revisedCzechServices = new Set(["/sluzby/mereni-mikroklimatu"]);
const REGIONAL_SERVICES_REVISION = "2026-12-25T23:00:00.000Z";
// 27 Dec, Prague: new visible paths between services, job examples and enquiries.
// Query-only prefill changes and shared layout changes do not revise a page.
const WORKPLACE_LINKS_REVISION = "2026-12-26T23:00:00.000Z";
const revisedServicePaths = new Set([
  "/",
  "/sluzby",
  "/kontakt",
  "/faq",
  "/sluzby/mereni-hluku",
  "/mereni-hluku-havlickuv-brod",
  "/sluzby/mereni-vibraci",
  "/akreditace-autorizace-dokumenty",
  "/reference",
  "/jihocesky-kraj",
  "/mereni-pracovniho-prostredi-kategorizace-praci",
  "/poradna/kategorizace-praci-jake-mereni-je-potreba-jako-podklad",
  "/poradna/mereni-vibraci-pri-praci-ruce-cele-telo-kategorizace-praci",
  "/poradna/protiprasna-opatreni-na-stavbe-dokumentace-urad",
  "/poradna/skladka-a-odpadove-zarizeni-jake-environmentalni-podklady-se-obvykle-resi"
]);
const revisedCatalogPages = new Set(pcfElettronicaProducts.map(product => "/prodej/pcf-elettronica/" + product.slug));
const revisedCzechLandings = new Map([
  ["/mereni-hluku-praha", "2026-10-29T00:00:00.000Z"],
  ["/mereni-hluku-ceske-budejovice", WORKPLACE_LINKS_REVISION],
  ["/mereni-nove-haly", WORKPLACE_LINKS_REVISION],
  ["/podklady-pro-khs", WORKPLACE_LINKS_REVISION],
  ["/poradna/kategorizace-praci-po-zmene-technologie-nove-mereni", WORKPLACE_LINKS_REVISION],
  ["/poradna/vyzva-khs-mereni-pracovniho-prostredi", WORKPLACE_LINKS_REVISION],
  ["/poradna/skladky-ovzdusi-povinnosti-2027", WORKPLACE_LINKS_REVISION],
  ["/poradna/zapach-z-provozovny-stiznost-pachove-latky", WORKPLACE_LINKS_REVISION],
  ["/mereni-pro-kolaudaci", SOUTH_BOHEMIA_EVIDENCE_REVISION]
]);

export function getPageContentRevision(route: string, locale: Locale): Date | undefined {
  if (route === "/typicke-zakazky/hygienicka-mereni" || route === "/typicke-zakazky/hlukove-studie") {
    return new Date(REGIONAL_SERVICES_REVISION);
  }
  if (revisedServicePaths.has(route)) return new Date(WORKPLACE_LINKS_REVISION);
  if (locale === "cs" && route === "/sluzby/mereni-emisi") {
    return new Date(REGIONAL_SERVICES_REVISION);
  }
  if (route === "/sluzby/vypocty-osvetleni") return new Date("2026-12-20T00:00:00.000Z");
  const landingRevision = locale === "cs" ? revisedCzechLandings.get(route) : undefined;
  if (landingRevision) return new Date(landingRevision);
  return revisedCatalogPages.has(route) || (locale === "cs" && revisedCzechServices.has(route))
    ? new Date(SEARCH_CONVERSION_REVISION)
    : undefined;
}
