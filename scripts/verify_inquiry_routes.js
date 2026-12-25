/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const load = require("./lib/load-typescript.js")({});
const { readContactUrlPrefill } = load(path.join(root, "src/lib/contact-url-prefill.ts"));
// Business expectations independent of translated labels and of the source catalog.
const expected = {
  "akusticke-posudky": "Měření hluku a akustika",
  "bezpecnostni-listy": "Bezpečnostní listy",
  "chemicke-latky": "Chemické látky v provozu",
  "eia-oznameni-zameru": "EIA a oznámení záměru",
  "eia-posudky-poradenstvi": "EIA a oznámení záměru",
  "ghg-overovani": "GHG",
  "hlukove-studie": "Hlukové studie",
  "imisni-dopady": "Imisní a hlukové dopady záměrů",
  "ippc-integrovana-povoleni": "IPPC a integrovaná povolení",
  "ispop": "ISPOP",
  "mereni-diisokyanatu": "Měření pracovního prostředí",
  "mereni-emisi": "Měření emisí",
  "mereni-hluku": "Měření hluku a akustika",
  "mereni-mikroklimatu": "Měření mikroklimatu",
  "mereni-osvetleni": "Měření osvětlení",
  "mereni-tepelna-chladova-zatez": "Měření tepelné a chladové zátěže",
  "mereni-vibraci": "Měření vibrací",
  "modelove-vypocty": "Modelové výpočty",
  "odborne-posudky": "Odborné posudky",
  "povoleni-provozu": "Povolení provozu zdroje",
  "pracovni-prostredi": "Měření pracovního prostředí",
  "provozni-rady": "Provozní řády",
  "rozptylove-studie": "Rozptylové studie",
  "skoleni-chemicke-legislativy": "Školení chemického zákona / chemické legislativy",
  "technicke-prilohy": "Technické přílohy pro investory",
  "vypocty-osvetleni": "Výpočty osvětlení",
  "zjistovaci-rizeni-eia": "EIA a oznámení záměru"
};
const articles = {
  "recyklacni-stredisko-stavebnich-odpadu-hluk-prach-doprava-a-eia": "Imisní a hlukové dopady záměrů",
  "cena-hlukove-studie-podklady-nabidka": "Hlukové studie",
  "praskova-lakovna-povoleni": "Povolení provozu zdroje",
  "plynova-kotelna-03-50-mw-nox-co-mereni-povoleni": "Povolení provozu zdroje",
  "bezpecnostni-listy-v-provozu-co-musi-zamestnavatel": "Chemické látky v provozu",
  "rozptylova-studie-kdy-je-povinna-a-jake-podklady-jsou-potreba": "Rozptylové studie",
  "provozni-rad-zdroje-znecistovani-ovzdusi": "Provozní řády",
  "oznameni-zameru-eia-co-to-je-a-kdy-je-potreba": "EIA a oznámení záměru",
  "diisokyanaty-expozicni-limity-duben-2026": "Měření pracovního prostředí",
  "kolaudace-vyrobni-haly-provozovny-khs-mereni": "Kolaudační měření"
};

function check(lang, segment, slug, choice, count) {
  const page = path.join(root, ".next/server/app", lang, segment, slug + ".html");
  const main = fs.readFileSync(page, "utf8").match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(main, page);
  const links = [...main.matchAll(/href="([^"]*kontakt[^"]*)"/g)]
    .map(m => new URL(m[1].replaceAll("&amp;", "&"), "https://www.naturchem.cz"))
    .filter(u => u.searchParams.has("service") || u.searchParams.has("services"));
  const label = lang + "/" + slug;
  assert.equal(links.length, count, label);
  for (const url of links) {
    assert.equal(url.pathname, (lang === "cs" ? "" : "/" + lang) + "/kontakt/", label);
    assert.equal(url.hash, "#poptavkovy-formular", label);
    const prefill = readContactUrlPrefill(url.search);
    assert.deepEqual(prefill.initialServices, [choice], label);
    assert.ok(prefill.initialMessage.trim(), label);
    if (lang !== "cs") assert.doesNotMatch(prefill.initialMessage, /Poptávám|Potřebuji|Potřebujeme/, label);
  }
}
for (const lang of ["cs", "en", "de"]) {
  const folder = path.join(root, ".next/server/app", lang);
  const guide = fs.readFileSync(path.join(folder, "nastroje/pruvodce.html"), "utf8").split("</main>")[0];
  const firstQuestion = { cs: "Co potřebujete vyřešit?", en: "What do you need help with?", de: "Worum geht es?" };
  assert.ok(guide.includes(firstQuestion[lang]), lang + ": render the first question before hydration");
  const regional = fs.readFileSync(path.join(folder, "jihocesky-kraj.html"), "utf8").split("</main>")[0];
  const bundles = [...regional.matchAll(/href="([^"]*kontakt\/\?[^"]*&amp;services=[^"]+)"/g)]
    .map(m => new URL(m[1].replaceAll("&amp;", "&"), "https://www.naturchem.cz"));
  const pairs = [["Hlukové studie", "Rozptylové studie"], ["Měření emisí", "Provozní řády"]];
  assert.equal(bundles.length, pairs.length, lang + ": both combined enquiries are available");
  for (const [i, url] of bundles.entries()) {
    assert.equal(url.pathname, (lang === "cs" ? "" : "/" + lang) + "/kontakt/");
    assert.equal(url.hash, "#poptavkovy-formular");
    const request = readContactUrlPrefill(url.search);
    assert.deepEqual(request.initialServices, pairs[i]);
    assert.ok(request.initialMessage.trim());
  }
  const pages = fs.readdirSync(path.join(root, ".next/server/app", lang, "sluzby"))
    .filter(name => name.endsWith(".html")).map(name => name.slice(0, -5));
  assert.deepEqual(pages.sort(), Object.keys(expected).sort(), "Review service coverage in " + lang);
  for (const [slug, choice] of Object.entries(expected)) check(lang, "sluzby", slug, choice, 2);
  for (const slug of pages) {
    const html = fs.readFileSync(path.join(folder, "sluzby", slug + ".html"), "utf8");
    for (const [, anchor] of html.matchAll(/href="[^"]*\/jihocesky-kraj\/#([\w-]+)"/g)) {
      assert.ok(regional.includes('id="' + anchor + '"'), lang + ": missing regional destination " + anchor);
    }
  }
  const sectors = path.join(root, ".next/server/app", lang, "provozy-a-technologie");
  let sectorCount = 0;
  for (const file of fs.readdirSync(sectors).filter(name => name.endsWith(".html"))) {
    const body = fs.readFileSync(path.join(sectors, file), "utf8").match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
    if (!body) continue; // Redirects for old sector names.
    const links = [...body.matchAll(/href="([^"]*kontakt[^"]*#poptavkovy-formular)"/g)].map(m => m[1].replaceAll("&amp;", "&"));
    assert.equal(links.length, 2, lang + "/" + file);
    assert.equal(links[0], links[1], lang + "/" + file);
    const url = new URL(links[0], "https://www.naturchem.cz");
    assert.equal(url.pathname, (lang === "cs" ? "" : "/" + lang) + "/kontakt/");
    assert.equal(url.hash, "#poptavkovy-formular");
    const request = readContactUrlPrefill(url.search);
    assert.equal(request.initialCategory, "nevim");
    assert.ok(request.initialMessage.length > 10);
    sectorCount++;
  }
  assert.equal(sectorCount, 10, lang + ": check all sector pages");
  const reading = {
    "nedostatecne-osvetleni-pracoviste-co-se-meri-podklady": "vypocty-osvetleni",
    "proc-nestaci-katalogovy-udaj-zarizeni-pro-hlukove-posouzeni": "akusticke-posudky",
    "prejimka-led-osvetleni-pracoviste": "vypocty-osvetleni",
    "akusticke-podminky-prejimka-technologie": "akusticke-posudky",
    "recyklacni-stredisko-stavebnich-odpadu-hluk-prach-doprava-a-eia": "imisni-dopady",
    "zmena-technologie-vyrobni-areal-ovzdusi-hluk-odpady-eia": "eia-posudky-poradenstvi"
  };
  const { getRelatedServicesForArticle } = load(path.join(root, "src/lib/poradna-service-links.ts"));
  for (const [slug, service] of Object.entries(reading)) {
    const choices = getRelatedServicesForArticle("", slug, undefined, lang);
    const dest = choices.find(item => item.href === "/sluzby/" + service);
    assert.ok(dest?.title && !dest.title.startsWith("/"), lang + ": service label missing on " + slug);
  }
}
for (const [slug, choice] of Object.entries(articles)) check("cs", "poradna", slug, choice, 1);
console.log("PASS inquiry links: 27 services and 10 sectors × 3 locales × 2 buttons and", Object.keys(articles).length, "Czech advisory articles");
