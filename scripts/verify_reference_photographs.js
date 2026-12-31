/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");
const sharp = require("sharp");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const root = path.resolve(__dirname, "..");
const link = ({ href, children, prefetch, ...props }) => {
  void prefetch;
  return React.createElement("a", { href, ...props }, children);
};
const load = require("./lib/load-typescript.js")({
  "next/link": { __esModule: true, default: link },
  "./reference-photo-showcase.module.css": { __esModule: true, default: new Proxy({}, { get: (_, name) => String(name) }) },
  "@/components/ReferenceHashTarget": { ReferenceHashTarget: () => null }
});
const { referenceExamples, getReferenceExamplesById } = load(path.join(root, "src/lib/reference-content.ts"));
const { referenceExampleGroups } = load(path.join(root, "src/lib/reference-example-groups.ts"));
const { referencePhotographs, getReferencePhotographSources } = load(path.join(root, "src/lib/reference-photographs.ts"));
const { ReferencePhotoShowcase } = load(path.join(root, "src/components/ReferencePhotoShowcase.tsx"));
const { ReferenceExamplesIndex } = load(path.join(root, "src/components/ReferenceExamplesIndex.tsx"));
const { toReferenceExampleListingMap } = load(path.join(root, "src/lib/reference-example-listing.ts"));
const { readContactUrlPrefill } = load(path.join(root, "src/lib/contact-url-prefill.ts"));

async function main() {
  const expectedCases = ["lak-automotive-emise", "bps-emise", "bps-serie-emise", "plyn-kotelna-emise", "hala-pp", "lakovna-diisokyanaty", "svarovna-pp", "kovovyroba-vibrace", "tcp-hluk"];
  const count = expectedCases.length;
  assert.deepEqual(referencePhotographs.map(photo => photo.exampleId), expectedCases, "Only individually reviewed photo/case pairs, not thematic substitutions");
  assert.equal(new Set(referencePhotographs.map(photo => photo.exampleId)).size, count);
  assert.equal(new Set(referencePhotographs.map(photo => getReferencePhotographSources(photo).src)).size, count, "Different photographs of the described cases");
  assert.equal(referenceExamples.length, 54, "Include all anonymised examples");
  const ids = referencePhotographs.map(photo => photo.exampleId);
  const examplesById = getReferenceExamplesById();
  const regionalCases = new Map([["hala-pp", 2026], ["kovovyroba-vibrace", 2025]]);
  assert.deepEqual(referencePhotographs.filter(photo => photo.region).map(photo => photo.exampleId).sort(), [...regionalCases.keys()].sort(), "Only independently checked case locations get a regional label");
  for (const [id, year] of regionalCases) {
    const photo = referencePhotographs.find(item => item.exampleId === id);
    assert.equal(photo.region, "Jihočeský kraj");
    assert.equal(photo.year, year, "Work year, not publication year");
  }
  assert.match(examplesById.get("hala-pp").output, /^Tři samostatné protokoly:/, "Three protocols of one job, not three customers or a guaranteed permit");
  assert.match(examplesById.get("kovovyroba-vibrace").scope, /pěti pracovních pozicích/, "Five job roles, not five clients or five tools");
  assert.match(referencePhotographs.find(photo => photo.exampleId === "hala-pp").caption, /Měření mikroklimatu v dílně údržby forem/, "The photograph depicts the microclimate part, not all measurements at one bench");
  const vibrationPhoto = referencePhotographs.find(photo => photo.exampleId === "kovovyroba-vibrace");
  assert.match(vibrationPhoto.caption, /Úkosovací nářadí/);
  assert.doesNotMatch(vibrationPhoto.alt + vibrationPhoto.caption, /brusk|VZV|celkov[éý] vibrac/i, "The photographed hand tool is not a grinder or a forklift");
  for (const [file, hash] of [
    ["hala-mikroklima-960.webp", "ff8f7b2e3151677ef6201b7050464c531c62ac52c0336f8211cc23bf39e170a4"],
    ["rucni-naradi-vibrace-960.webp", "a3eebfda1c42cad4efe9e5d10c2b9a05e0371b284d4d827ed50a5d85a0e3d161"]
  ]) assert.equal(createHash("sha256").update(fs.readFileSync(path.join(root, "public/reference/authentic-2026-10-08", file))).digest("hex"), hash, "Keep the individually reviewed photograph unchanged");
  assert.equal(examplesById.get("vzt-hluk-studie").contactService, "Hlukové studie", "A study inquiry must not preselect noise measurement");
  for (const photo of referencePhotographs) {
    assert.ok(examplesById.has(photo.exampleId));
    assert.ok(photo.alt.length > 20 && photo.alt.length < 140);
    assert.equal(photo.relationship, "case", "An illustrative website photo is not a photograph of the reference");
    assert.ok(!photo.caption.includes("ilustrační"));
    assert.ok(photo.asset && !photo.theme, "Do not reuse unrelated thematic website images as case evidence");
    const sources = getReferencePhotographSources(photo);
    const variants = [...sources.srcSet.split(", "), ...sources.avifSrcSet.split(", ")];
    for (const item of variants) {
      const [src, width] = item.split(" ");
      const file = path.join(root, "public", src);
      assert.ok(fs.existsSync(file));
      const meta = await sharp(file).metadata();
      assert.equal(meta.width, Number(width.replace("w", "")));
      assert.ok(!meta.exif && !meta.xmp && !meta.iptc, "No source/client/location metadata");
      if (meta.width <= 640 && src.endsWith(".avif")) assert.ok(fs.statSync(file).size < 45000, "Mobile photo budget");
    }
  }
  for (const photo of referencePhotographs) {
    assert.ok(examplesById.get(photo.exampleId).documented);
    assert.ok(Number.isInteger(photo.year) && photo.year >= 2000 && photo.year <= 2026, "Year of the documented work, not an invented recent date");
  }
  assert.equal(referencePhotographs.find(photo => photo.exampleId === "lakovna-diisokyanaty").asset, "lakovna-vzorkovaci-kazeta", "Use the actual isocyanate sample photograph, not a VOC sorbent tube");
  const directory = path.join(root, "public/reference/authentic-2026-10-08");
  const files = fs.readdirSync(directory);
  const referencedFiles = referencePhotographs.flatMap(photo => [384, 640, 960].flatMap(width => ["avif", "webp"].map(format => photo.asset + "-" + width + "." + format))).sort();
  assert.deepEqual(files.sort(), referencedFiles, "Do not ship abandoned, unreferenced photo exports");
  const bytes = files.reduce((sum, file) => sum + fs.statSync(path.join(directory, file)).size, 0);
  assert.ok(bytes < 1600000, "Bounded total deployment storage for nine responsive photo sets");
  const html = renderToStaticMarkup(React.createElement(ReferencePhotoShowcase, {examplesById}));
  assert.equal((html.match(/<img\b/g) || []).length, count);
  assert.equal((html.match(/loading="lazy"/g) || []).length, count);
  assert.equal((html.match(/fetchPriority="low"/g) || []).length, count);
  assert.equal((html.match(/data-reference-context=/g) || []).length, regionalCases.size);
  assert.equal(html.split('href="/jihocesky-kraj/"').length - 1, regionalCases.size);
  for (const [id, year] of regionalCases) {
    const card = html.match(new RegExp('<article[^>]*id="reference-' + id + '"[\\s\\S]*?</article>'))?.[0];
    assert.ok(card, "Existing case anchor stays stable");
    assert.equal((card.match(new RegExp(">" + year + "<", "g")) || []).length, 1, "Avoid repeating the visible year in category and context; asset version dates are unrelated");
    assert.ok(card.includes('data-reference-context="' + id + '"') && card.includes("Jihočeský kraj"));
  }
  assert.ok(!html.includes("/_next/image") && !html.includes("<script"), "No transform endpoint or gallery runtime");
  for (const id of ids) {
    const item = examplesById.get(id);
    assert.ok(html.includes('id="reference-' + id + '"'));
    assert.ok(html.includes(item.title) && html.includes(item.output), "Use the same verified content, no invented result");
  }
  for (const match of html.matchAll(/href="([^"]*kontakt[^"]*)"/g)) {
    const url = new URL(match[1].replaceAll("&amp;", "&"), "https://www.naturchem.cz");
    assert.equal(url.hash, "#poptavkovy-formular");
    assert.ok(readContactUrlPrefill(url.search).initialServices.length > 0, "Relevant inquiry service must be selected");
  }
  const listings = toReferenceExampleListingMap(examplesById);
  const overview = renderToStaticMarkup(await ReferenceExamplesIndex({ examplesById: listings, groups: referenceExampleGroups, locale: "cs", featuredIds: ids }));
  assert.equal((overview.match(/class="index-card-heading"/g) || []).length, referenceExamples.length - count, "Cases without a matching photograph stay in the compact overview");
  for (const id of ["vzt-hluk-studie", "rozptyl-kotelna", "ispop-vice", "provozni-rad-odpady"]) {
    assert.ok(overview.includes(examplesById.get(id).title), "Removing a mismatched photo must not remove the reference");
    assert.ok(!html.includes('id="reference-' + id + '"'));
  }
  const recycling = examplesById.get("rozptyl-recyklace");
  assert.ok(recycling.documented && overview.includes(recycling.title) && overview.includes(recycling.output));
  assert.ok(!ids.includes(recycling.id), "Do not attach an unrelated photograph to the approved text-only study case");
  assert.ok(overview.indexOf(recycling.title) < overview.indexOf(examplesById.get("rozptyl-kotelna").title), "The service-to-group link reveals the new matching case first");
  const textOnly = ["osvetleni-hala-kolaudace", "osvetleni-prodejna-tisku", "osvetleni-samoobsluha", "osvetleni-vyroba-sklady", "lesni-provoz-hluk-vibrace", "hluk-cerpaci-stanice", "terenni-upravy-studie",
    "hluk-jednotka-zatizeni", "svarovani-vrtani-brouseni", "emise-praskova-lakovna-vyduchy", "emise-spaliny-drevni-biomasa", "eia-uprava-bioplynu", "eia-upravy-staje", "mikroklima-kontrola-odlitku", "osvetleni-uceben", "emise-tryskaci-zarizeni",
    "skoleni-chemie-smesi", "denni-svetlo-vystavba", "nepruzvucnost-strop-garaz", "hluk-predavaci-stanice", "tepelna-zatez-obsluha", "kovy-svarecske-dymy",
    "prasnost-vyrobni-ukony", "natery-listy-odbery", "provozni-rad-praskova-lakovna", "emise-kogenerace-bioplyn", "emise-rozprachova-susarna", "emise-odsavani-pilnice"];
  for (const id of textOnly) {
    const item = examplesById.get(id);
    assert.ok(item?.documented && overview.includes(item.title) && overview.includes(item.output), id);
    assert.ok(!ids.includes(id), "No unapproved photograph for " + id);
  }
  const measuringSlugs = ["/sluzby/mereni-osvetleni", "/sluzby/mereni-emisi", "/sluzby/pracovni-prostredi", "/sluzby/mereni-hluku", "/sluzby/mereni-vibraci", "/sluzby/mereni-diisokyanatu"];
  const measuringCases = referenceExamples.filter(example => measuringSlugs.includes(example.href) && !textOnly.includes(example.id));
  assert.equal(measuringCases.length, count);
  for (const example of measuringCases) assert.ok(ids.includes(example.id), "Every featured measurement must have its reviewed representative photo");
  assert.ok(!examplesById.get("lak-automotive-emise").scope.includes("TZL"), "Do not add a particulate measurement not documented by the selected TOC case");
  assert.ok(examplesById.get("bps-serie-emise").scope.includes("v jedné"), "Two units at one site, not a fabricated multi-site series");
  assert.ok(examplesById.get("plyn-kotelna-emise").scope.includes("biomasu"), "Legacy stable ID is not evidence of gas fuel; use the actual biomass case");
  assert.ok(!examplesById.get("hala-pp").scope.includes("prach"), "Do not transfer dust measurement from an unrelated industrial scene");
  for (const id of ids) assert.ok(overview.includes('href="#reference-' + id + '"'), "Existing group links lead to featured case");
  const source = fs.readFileSync(path.join(root, "src/components/ReferencePhotoShowcase.tsx"), "utf8");
  assert.ok(!source.includes('"use client"'));
  const cardStyles = fs.readFileSync(path.join(root, "src/components/reference-photo-showcase.module.css"), "utf8");
  assert.match(cardStyles, /@media \(min-width: 768px\)\s*\{\s*\.figure figcaption \{ min-block-size: calc\(3em \+ 20px\); \}/, "Multi-column captions reserve two lines without clipping longer text or adding empty height on mobile");
  assert.doesNotMatch(source, /(?:from ["']next\/link|<Link\b)/, "Static photo-card navigation must not add hydrated router instances");
  function verifyCardLinks(markup, locale) {
    const prefix = locale === "cs" ? "" : "/" + locale;
    for (const id of ids) {
      const example = examplesById.get(id);
      const card = markup.split('id="reference-' + id + '"')[1].split('</article>')[0];
      const serviceLabel = card.split('href="' + prefix + example.href + '/"')[1]?.match(/^[^>]*>([^<]+)<\/a>/)?.[1];
      assert.ok(serviceLabel, id + " must link directly to the localized service");
      assert.doesNotMatch(serviceLabel, /^(O službě|About the service|Zur Leistung|undefined)$/i);
      if (id === "kovovyroba-vibrace") assert.equal(serviceLabel, { cs: "Měření vibrací", en: "Vibration measurement", de: "Vibrationsmessung" }[locale]);
      const actions = [...card.matchAll(/<a [^>]*href="([^"]*kontakt[^"]*)"/g)];
      assert.equal(actions.length, 1, id);
      const target = new URL(actions[0][1].replaceAll("&amp;", "&"), "https://www.naturchem.cz");
      assert.equal(target.pathname, prefix + "/kontakt/");
      const data = readContactUrlPrefill(target.search);
      assert.deepEqual(data.initialServices, [example.contactService], id);
      assert.ok(data.initialMessage && !data.initialMessage.includes(example.title), id);
      if (id === "kovovyroba-vibrace") assert.match(data.initialMessage, { cs: /na ruce.*nářadí/, en: /hand-arm.*tools/, de: /Hand-Arm.*Werkzeuge/ }[locale]);
      if (id === "lakovna-diisokyanaty") {
        const chemical = locale === "cs" ? /diisokyanát/i : /diisocyanat/i;
        assert.match(serviceLabel, chemical);
        assert.match(data.initialMessage, chemical);
      }
    }
  }
  verifyCardLinks(html, "cs");
  const more = html.slice(html.indexOf('<details id="dalsi-fotograficke-reference"'));
  assert.equal((more.match(/data-photographic-reference=/g) || []).length, 6, "Six further photographed cases remain in native disclosure");
  assert.equal((html.slice(0, html.indexOf('<details id="dalsi-fotograficke-reference"')).match(/data-photographic-reference=/g) || []).length, 3, "Lead with three different specialisms");
  for (const id of ["lak-automotive-emise", "hala-pp", "tcp-hluk", "kovovyroba-vibrace"]) assert.ok(html.includes('href="#reference-' + id + '"'), "Direct shortcuts to representative specialisms, including preserved emissions access");
  const firstCases = [...html.slice(0, html.indexOf('<details id="dalsi-fotograficke-reference"')).matchAll(/data-photographic-reference="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(firstCases, ["hala-pp", "tcp-hluk", "kovovyroba-vibrace"], "Owner-prioritized fields use only their individually reviewed case photos");
  const config = fs.readFileSync(path.join(root, "next.config.ts"), "utf8");
  assert.ok(config.includes('source: "/reference/authentic-2026-10-08/:path*"'), "Only dated photograph assets get immutable caching");
  assert.ok(!config.includes('source: "/reference/:path*"'), "Reference HTML must not receive a year-long browser cache");
  const logosSource = fs.readFileSync(path.join(root, "src/components/ClientLogosGrid.tsx"), "utf8");
  assert.doesNotMatch(logosSource, /(?:from ["']next\/image|<Image\b|useEffect|addEventListener\(["']resize)/, "Small customer logos use static assets and CSS previews, not image transforms or mount/resize work");
  assert.ok(logosSource.includes('aria-label={moreLabel}'), "Accessible name includes the visible customer-expansion label");
  assert.ok(!overview.includes('aria-label="Měření emisí,'), "Native summaries expose their complete visible name");
  const page = fs.readFileSync(path.join(root, "src/app/[locale]/reference/page.tsx"), "utf8");
  for (const locale of ["en", "de"]) {
    const localized = load(path.join(root, "src/lib/reference-content-" + locale + ".ts")).getReferenceExamplesById();
    assert.deepEqual([...localized.keys()].sort(), [...examplesById.keys()].sort());
    const localHtml = renderToStaticMarkup(React.createElement(ReferencePhotoShowcase, { examplesById: localized, locale }));
    verifyCardLinks(localHtml, locale);
    assert.equal(localHtml.split("data-photographic-reference=").length - 1, 9);
    assert.ok(localHtml.includes('href="/' + locale + '/kontakt/'));
    assert.equal(localHtml.split('href="/' + locale + '/jihocesky-kraj/"').length - 1, regionalCases.size);
    assert.ok(!localHtml.includes('href="/jihocesky-kraj/"'));
    assert.doesNotMatch(localHtml, /Průběh a výstup|O službě|Poptat podobnou|Jihočeský kraj|Fotografické reference/);
  }
  assert.ok(page.indexOf('id="zakaznici"') > page.indexOf("<ReferencePhotoShowcase"), "Czech visitors see the reviewed cases before the customer-logo directory");
  assert.ok(page.includes("<ClientLogosGrid expandable />"), "More customers must expand, not link back to its own anchor");
  assert.doesNotMatch(page, /page-below-fold[^"\n]*" id="priklady"|satisfaction-survey-teaser page-below-fold/, "Native reference controls keep stable geometry during audit and deep-link traversal");
  assert.ok(!source.includes("page-below-fold"), "Native deep links need stable layout, not one estimated-height giant gallery");
  const globalStyles = fs.readFileSync(path.join(root, "src/app/globals.css"), "utf8");
  assert.ok(globalStyles.includes(".reference-example-group .service-group-summary-title-row { padding-inline-end: 52px; }"), "Narrow mobile category titles reserve space for the disclosure toggle");
  console.log("PASS photographic references: 9 featured measuring cases have unique reviewed photographs, 24 compact text cases, no illustrative substitutions or unused exports; metadata-free responsive assets and contextual inquiries; " + bytes + " B storage");
}
main().catch(error => { console.error(error); process.exitCode = 1; });
