import type { Locale } from "@/lib/i18n/locales";
import { pcfElettronicaProducts } from "@/lib/pcf-elettronica-catalog";

// Semantic revisions only. Never substitute build time or bump unrelated URLs.
const SEARCH_CONVERSION_REVISION = "2026-10-26T00:00:00.000Z";
// e2b3f71: accreditation details in all three languages and the Czech occupancy case.
const SOUTH_BOHEMIA_EVIDENCE_REVISION = "2026-11-10T00:00:00.000Z";
const revisedCzechServices = new Set(["/sluzby/mereni-mikroklimatu"]);
const REGIONAL_SERVICES_REVISION = "2026-12-25T23:00:00.000Z";
const revisedCatalogPages = new Set(pcfElettronicaProducts.map(product => "/prodej/pcf-elettronica/" + product.slug));
const revisedCzechLandings = new Map([
  ["/mereni-hluku-praha", "2026-10-29T00:00:00.000Z"],
  ["/mereni-hluku-ceske-budejovice", "2026-11-05T00:00:00.000Z"],
  ["/mereni-pro-kolaudaci", SOUTH_BOHEMIA_EVIDENCE_REVISION]
]);

export function getPageContentRevision(route: string, locale: Locale): Date | undefined {
  if (route === "/typicke-zakazky/hygienicka-mereni" || route === "/typicke-zakazky/hlukove-studie") {
    return new Date(REGIONAL_SERVICES_REVISION);
  }
  if (route === "/jihocesky-kraj" || (locale === "cs" && (route === "/sluzby/mereni-vibraci" || route === "/sluzby/mereni-emisi"))) {
    return new Date(REGIONAL_SERVICES_REVISION);
  }
  if (route === "/sluzby/vypocty-osvetleni") return new Date("2026-12-20T00:00:00.000Z");
  if (route === "/akreditace-autorizace-dokumenty") return new Date(SOUTH_BOHEMIA_EVIDENCE_REVISION);
  const landingRevision = locale === "cs" ? revisedCzechLandings.get(route) : undefined;
  if (landingRevision) return new Date(landingRevision);
  return revisedCatalogPages.has(route) || (locale === "cs" && revisedCzechServices.has(route))
    ? new Date(SEARCH_CONVERSION_REVISION)
    : undefined;
}
