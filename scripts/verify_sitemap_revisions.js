/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const sitemapPath = process.argv[2] ?? path.resolve(__dirname, "../.next/server/app/sitemap.xml.body");
const xml = fs.readFileSync(sitemapPath, "utf8");
const entries = new Map();
for (const [block] of xml.matchAll(/<url>[\s\S]*?<\/url>/g)) {
  const location = block.match(/<loc>([^<]+)<\/loc>/)?.[1];
  assert.ok(location && !entries.has(location), "Sitemap URL must be present and unique");
  entries.set(location, block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]);
}

const labAndReferenceDate = "2026-11-10T00:00:00.000Z";
const linksDate = "2026-12-26T23:00:00.000Z";
const prefixes = ["", "/en", "/de"];
// Revisions to an older article don't move cards on any of the listing pages.
let listingCount = 0;
for (const prefix of prefixes) {
  const firstPage = path.join(__dirname, "../.next/server/app", prefix.slice(1) || "cs", "poradna.html");
  const published = fs.readFileSync(firstPage, "utf8").match(/<time class="article-card-date muted" datetime="([^"]+)"/i)?.[1];
  assert.ok(published, prefix + "/poradna/: missing newest publication date");
  const base = "https://www.naturchem.cz" + prefix + "/poradna/";
  assert.ok(entries.has(base));
  for (const [url, modified] of entries) {
    if (!url.startsWith(base) || !/^(?:strana\/[0-9]+\/)?$/.test(url.slice(base.length))) continue;
    assert.equal(modified, published, url + " must track actual publications in this language, not an article body edit");
    listingCount++;
  }
}
const expected = [
  ...["", "/en", "/de"].flatMap(prefix => ["hygienicka-mereni", "hlukove-studie"]
    .map(slug => [prefix + "/typicke-zakazky/" + slug + "/", "2026-12-25T23:00:00.000Z"])),
  ["/sluzby/mereni-emisi/", "2026-12-25T23:00:00.000Z"],
  ...prefixes.map(prefix => [prefix + "/kontakt/", "2027-01-01T00:00:00.000Z"]),
  ...prefixes.flatMap(prefix => ["/", "/sluzby/", "/faq/", "/sluzby/mereni-hluku/", "/mereni-hluku-havlickuv-brod/",
    "/reference/", "/jihocesky-kraj/", "/sluzby/mereni-vibraci/", "/mereni-pracovniho-prostredi-kategorizace-praci/"]
    .map(route => [prefix + route, linksDate])),
  ...["/mereni-nove-haly/", "/podklady-pro-khs/"].flatMap(route =>
    prefixes.map(prefix => [prefix + route, prefix ? "2026-10-13T00:00:00.000Z" : linksDate])),
  ...["", "/en", "/de"].map(prefix => [prefix + "/sluzby/vypocty-osvetleni/", "2026-12-20T00:00:00.000Z"]),
  ["/mereni-pro-kolaudaci/", labAndReferenceDate],
  ["/akreditace-autorizace-dokumenty/", "2026-12-31T00:00:00.000Z"],
  ["/en/akreditace-autorizace-dokumenty/", "2026-12-31T00:00:00.000Z"],
  ["/de/akreditace-autorizace-dokumenty/", "2026-12-31T00:00:00.000Z"],
  ["/mereni-hluku-ceske-budejovice/", linksDate],
  ["/mereni-hluku-praha/", "2026-10-29T00:00:00.000Z"]
];
const casePages = [
  "/de/reference/",
  "/en/reference/",
  "/mereni-emisi-bioplynovych-stanic/",
  "/mereni-emisi-drevozpracujicich-provoze/",
  "/mereni-emisi-kotelen/",
  "/mereni-emisi-lakoven/",
  "/mereni-emisi-susaren/",
  "/mereni-hluku-ke-kolaudaci/",
  "/mereni-hluku-tepelneho-cerpadla-vzt/",
  "/mereni-prasnosti/",
  "/mereni-tezkych-kovu-emise/",
  "/provozy-a-technologie/bioplyn-biometan/",
  "/provozy-a-technologie/zemedelske-provozy/",
  "/reference/",
  "/sluzby/akusticke-posudky/",
  "/sluzby/bezpecnostni-listy/",
  "/sluzby/chemicke-latky/",
  "/sluzby/eia-posudky-poradenstvi/",
  "/sluzby/hlukove-studie/",
  "/sluzby/mereni-emisi/",
  "/sluzby/mereni-hluku/",
  "/sluzby/mereni-mikroklimatu/",
  "/sluzby/mereni-osvetleni/",
  "/sluzby/mereni-tepelna-chladova-zatez/",
  "/sluzby/mereni-vibraci/",
  "/sluzby/pracovni-prostredi/",
  "/sluzby/provozni-rady/",
  "/sluzby/skoleni-chemicke-legislativy/",
  "/sluzby/vypocty-osvetleni/",
  "/sluzby/zjistovaci-rizeni-eia/"
];
const revisions = new Map(expected);
for (const path of casePages) revisions.set(path, "2026-12-31T00:00:00.000Z");
for (const route of ["/kontakt/", "/mereni-hluku-ke-kolaudaci/", "/mereni-hluku-tepelneho-cerpadla-vzt/",
  "/sluzby/hlukove-studie/", ...prefixes.map(prefix => prefix + "/nastroje/pruvodce/")]) {
  revisions.set(route, "2027-01-02T00:00:00.000Z");
}
for (const [route, lastmod] of revisions) {
  const location = "https://www.naturchem.cz" + route;
  assert.equal(entries.get(location), lastmod, route + " must report its verified semantic revision");
}
// Use the editorial dates actually rendered by the CMS, including later updates.
const articleLinks = new Map([
  ["kategorizace-praci-jake-mereni-je-potreba-jako-podklad", prefixes],
  ["kategorizace-praci-po-zmene-technologie-nove-mereni", [""]],
  ["vyzva-khs-mereni-pracovniho-prostredi", [""]],
  ["kogeneracni-jednotka-emise-hluk-mereni-povoleni-provozu", []], // prefill parameters only
  ["mereni-vibraci-pri-praci-ruce-cele-telo-kategorizace-praci", prefixes],
  ["protiprasna-opatreni-na-stavbe-dokumentace-urad", prefixes],
  ["skladka-a-odpadove-zarizeni-jake-environmentalni-podklady-se-obvykle-resi", prefixes],
  ["skladky-ovzdusi-povinnosti-2027", [""]],
  ["zapach-z-provozovny-stiznost-pachove-latky", [""]],
  ["mereni-vibraci-ridicu-vzv-priprava-smeny", []] // prefill parameters only
]);
let articleCount = 0;
for (const [slug, changed] of articleLinks) {
  for (const prefix of prefixes) {
    const url = "https://www.naturchem.cz" + prefix + "/poradna/" + slug + "/";
    const file = path.join(__dirname, "../.next/server/app", prefix.slice(1) || "cs", "poradna", slug + ".html");
    if (!entries.has(url) && !fs.existsSync(file)) continue; // withdrawn translation
    const html = fs.readFileSync(file, "utf8");
    const edited = html.match(/"dateModified":"([^"]+)"/)?.[1];
    assert.ok(edited && Number.isFinite(Date.parse(edited)), url + ": missing editorial date");
    const revision = changed.includes(prefix) && Date.parse(linksDate) > Date.parse(edited) ? linksDate : edited;
    assert.equal(entries.get(url), new Date(revision).toISOString(), url + ": regional links vs. editorial date");
    articleCount++;
  }
}
console.log(`PASS sitemap dates: ${revisions.size} pages, ${listingCount} listings and ${articleCount} articles across ${entries.size} entries`);
