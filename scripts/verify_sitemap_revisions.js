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
const expected = [
  ...["", "/en", "/de"].flatMap(prefix => ["hygienicka-mereni", "hlukove-studie"]
    .map(slug => [prefix + "/typicke-zakazky/" + slug + "/", "2026-12-25T23:00:00.000Z"])),
  ...["/jihocesky-kraj/", "/en/jihocesky-kraj/", "/de/jihocesky-kraj/", "/sluzby/mereni-vibraci/", "/sluzby/mereni-emisi/"]
    .map(route => [route, "2026-12-25T23:00:00.000Z"]),
  ...["", "/en", "/de"].map(prefix => [prefix + "/sluzby/vypocty-osvetleni/", "2026-12-20T00:00:00.000Z"]),
  ["/mereni-pro-kolaudaci/", labAndReferenceDate],
  ["/akreditace-autorizace-dokumenty/", labAndReferenceDate],
  ["/en/akreditace-autorizace-dokumenty/", labAndReferenceDate],
  ["/de/akreditace-autorizace-dokumenty/", labAndReferenceDate],
  ["/mereni-hluku-ceske-budejovice/", "2026-11-05T00:00:00.000Z"],
  ["/mereni-hluku-praha/", "2026-10-29T00:00:00.000Z"]
];
for (const [route, lastmod] of expected) {
  const location = "https://www.naturchem.cz" + route;
  assert.equal(entries.get(location), lastmod, route + " must report its verified semantic revision");
}
console.log(`PASS sitemap dates: ${expected.length} verified locale-specific revisions across ${entries.size} entries`);
