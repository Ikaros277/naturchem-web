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

// The two case-study releases changed Czech detail pages and all three reference catalogues.
const caseStudyPages = new Set([
  "/mereni-emisi-bioplynovych-stanic",
  "/mereni-emisi-drevozpracujicich-provoze",
  "/mereni-emisi-kotelen",
  "/mereni-emisi-lakoven",
  "/mereni-emisi-susaren",
  "/mereni-hluku-ke-kolaudaci",
  "/mereni-hluku-tepelneho-cerpadla-vzt",
  "/mereni-prasnosti",
  "/mereni-tezkych-kovu-emise",
  "/provozy-a-technologie/bioplyn-biometan",
  "/provozy-a-technologie/zemedelske-provozy",
  "/sluzby/akusticke-posudky",
  "/sluzby/bezpecnostni-listy",
  "/sluzby/chemicke-latky",
  "/sluzby/eia-posudky-poradenstvi",
  "/sluzby/hlukove-studie",
  "/sluzby/mereni-emisi",
  "/sluzby/mereni-hluku",
  "/sluzby/mereni-mikroklimatu",
  "/sluzby/mereni-osvetleni",
  "/sluzby/mereni-tepelna-chladova-zatez",
  "/sluzby/mereni-vibraci",
  "/sluzby/pracovni-prostredi",
  "/sluzby/provozni-rady",
  "/sluzby/skoleni-chemicke-legislativy",
  "/sluzby/vypocty-osvetleni",
  "/sluzby/zjistovaci-rizeni-eia"
]);

export function getPageContentRevision(route: string, locale: Locale): Date | undefined {
  if (route === "/nastroje/pruvodce/" || (locale === "cs" && [
    "/kontakt", "/mereni-hluku-ke-kolaudaci", "/mereni-hluku-tepelneho-cerpadla-vzt", "/sluzby/hlukove-studie"
  ].includes(route))) return new Date("2027-01-02T00:00:00.000Z");
  if (route === "/kontakt") return new Date("2027-01-01T00:00:00.000Z");
  if (route === "/reference" || route === "/akreditace-autorizace-dokumenty" || (locale === "cs" && caseStudyPages.has(route))) {
    return new Date("2026-12-31T00:00:00.000Z");
  }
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
