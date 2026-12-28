/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");

// Static navigation does not need a hydrated router instance for each card.
for (const file of [
  "src/app/[locale]/page.tsx", "src/components/HomeHeroShell.tsx", "src/components/HomeHeroSection.tsx",
  "src/components/HomeServiceIndex.tsx", "src/components/HomeDemandPaths.tsx",
  "src/components/HomePoradnaStrip.tsx", "src/components/Footer.tsx",
  "src/components/ServiceDetailLayout.tsx", "src/components/FaqAccordionList.tsx"
]) {
  assert.doesNotMatch(read(file), /(?:from ["']next\/link|<Link\b)/, file + ": retain native server-rendered links");
  assert.match(read(file), /<a\b/, file + ": crawlable links remain present");
}
for (const file of ["src/app/[locale]/layout.tsx", "src/app/global-not-found.tsx"]) {
  assert.match(read(file), /import \{ fontSans \} from "@\/lib\/font"/, "One shared font instance: " + file);
  assert.doesNotMatch(read(file), /Source_Sans_3\(/, "Avoid duplicate font files: " + file);
}
assert.match(read("src/lib/font.css"), /font-display:\s*swap/, "Preserve readable fallback text while local fonts load");
assert.doesNotMatch(read("src/lib/font.ts"), /next\/font\/google/, "Use only the verified, lighter local font subsets");
const css = read("src/components/homepage.module.css");
assert.match(css, /\.section\s*\{[^}]*content-visibility:\s*auto/);
assert.match(css, /contain-intrinsic-block-size:\s*auto/);
assert.doesNotMatch(css, /\.hero\s*\{[^}]*content-visibility/, "Do not delay the LCP hero");
assert.match(css, /\.stat\s*\{[^}]*contain:\s*layout style/, "Keep counter layout work local");
assert.match(read("src/components/HomeServiceIndex.tsx"), /data-service-placement="home_service_index"/);
assert.match(read("src/components/HomeDemandPaths.tsx"), /data-b2b-audience=\{partner \? "environmental_partner" : undefined\}/);
assert.match(read("src/components/OutboundLinkTelemetry.tsx"), /document\.addEventListener\("click", onClick, true\)/, "Delegated tracking also handles native links");

if (process.argv.includes("--rendered")) {
  for (const locale of ["cs", "en", "de"]) {
    const html = read(`.next/server/app/${locale}.html`);
    assert.equal((html.match(/prefetch/g) || []).length, 0, "No serialized Next Link instances on " + locale + " homepage");
    // The production consent bootstrap is present only with configured GA/Ads.
    // Baselines with it: cs 136858 B, en 137108 B, de 138576 B (f004d29).
    // Keep both variants bounded; never disable consent/tracking to pass a test.
    const hasConsentInit = html.includes("google-consent-mode-init");
    const htmlBudget = (hasConsentInit
      ? { cs: 136500, en: 137000, de: 138500 }
      : { cs: 133500, en: 134000, de: 135500 })[locale];
    assert.ok(Buffer.byteLength(html) < htmlBudget, "Keep homepage HTML below its matching consent baseline: " + locale);
    assert.equal((html.match(/data-service-placement="home_service_index"/g) || []).length, 6);
    assert.equal((html.match(/data-service-placement="home_situation_paths"/g) || []).length, 1);
    const taskLinks = html.indexOf('data-service-placement="home_situation_paths"');
    assert.ok(html.indexOf("<h1>") < taskLinks && taskLinks < html.indexOf("<figure"), "Read the three choices before the hero photo");
    const catalogIndex = html.indexOf('id="home-offer-heading"');
    const catalog = html.slice(catalogIndex, html.indexOf('id="home-demand-paths-heading"', catalogIndex));
    const prefix = locale === "cs" ? "" : "/" + locale;
    const main = html.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0] ?? "";
    const customers = main.match(/<a\b[^>]*href="[^"]*\/reference\/?#zakaznici"[^>]*>[\s\S]*?<\/a>/g) ?? [];
    assert.equal(customers.length, 1, locale + ": one keyboard stop for the customer logos");
    assert.equal((customers[0].match(/<img\b/g) ?? []).length, 5);
    assert.ok(main.includes('href="' + prefix + '/pro-stavebni-firmy/"'));
    assert.ok(main.split('data-b2b-role="project_public_sector"')[1]?.split("</li>")[0]
      .includes('href="' + prefix + '/sluzby/technicke-prilohy/"'), locale + ": specialist project reports");
    const header = html.match(/<header\b[^>]*>[\s\S]*?<\/header>/)?.[0] ?? "";
    for (const slug of ["prodej", "kariera"]) {
      const link = 'href="' + prefix + '/' + slug + '/"';
      assert.equal(header.split(link).length - 1, 1, locale + ": one direct header link to " + slug);
      assert.ok(html.slice(html.indexOf("<footer")).includes(link), locale + ": keep footer link to " + slug);
    }
    const allServices = 'href="' + prefix + '/sluzby/"';
    assert.ok(catalogIndex > 0 && catalog.indexOf(allServices) >= 0 && catalog.indexOf(allServices) < catalog.indexOf('data-service-placement="home_service_index"'), "Place the catalogue link next to the services title");
    assert.equal(catalog.split(allServices).length - 1, 1, "Only one catalogue link in the section");
    for (const slug of ["mereni-emisi", "mereni-hluku", "pracovni-prostredi", "hlukove-studie", "rozptylove-studie", "eia-posudky-poradenstvi"]) {
      assert.ok(catalog.includes('href="' + prefix + '/sluzby/' + slug + '/"'), "Direct links to all three service areas: " + slug);
    }
    assert.equal(html.includes('href="/nastroje/pruvodce/"'), locale === "cs");
    const intro = html.split("<h1>")[1].split('data-service-placement="home_situation_paths"')[0];
    const inquiry = 'href="' + prefix + '/kontakt/#poptavkovy-formular"';
    assert.equal(header.split(inquiry).length - 1, 1, locale + ": keep one inquiry in the header");
    assert.deepEqual([...intro.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(m => m[1]), [prefix + "/nastroje/pruvodce/"], locale + ": only the guide below the homepage introduction");
    assert.equal((html.match(/data-b2b-audience="environmental_partner"/g) || []).length, 1);
    assert.ok(html.includes('id="home-demand-paths-heading"') && html.includes('id="home-poradna-heading"'));
    assert.match(html, /<h1>[^<]+<\/h1>/);
    assert.match(html, /loading="eager"[^>]*fetchPriority="high"/);
    assert.doesNotMatch(html, /rel="preload"[^>]*as="font"/, "No redundant 404 font preload on a homepage");
  }
  console.log("PASS rendered mobile budgets: native links, complete visible content, analytics attributes and eager LCP");
}
console.log("PASS mobile source checks: reduced hydration, scoped rendering and preserved conversion paths");
