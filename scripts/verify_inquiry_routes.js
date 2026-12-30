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
  "protiprasna-opatreni-na-stavbe-dokumentace-urad": "Technické přílohy pro investory",
  "skladka-a-odpadove-zarizeni-jake-environmentalni-podklady-se-obvykle-resi": "Odborné posudky",
  "skladky-ovzdusi-povinnosti-2027": "Povolení provozu zdroje",
  "zapach-z-provozovny-stiznost-pachove-latky": "Odborné posudky",
  "elektronicke-oznamovani-mereni-emisi-a-predavani-protokolu-prakticky-dopad-na-provozovatele": "Měření emisí",
  "ispop-u-jednorazoveho-mereni-emisi-co-musi-zajistit-provozovatel-a-co-autorizovana-osoba": "Měření emisí",
  "kdy-je-potreba-mereni-emisi-a-kdy-staci-jiny-podklad": "Měření emisí",
  "priprava-na-mereni-emisi": "Měření emisí",
  "mereni-vibraci-pri-praci-ruce-cele-telo-kategorizace-praci": "Měření vibrací",
  "prekroceni-emisniho-limitu-dalsi-postup": "Měření emisí",
  "jake-podklady-potrebujete-pro-povoleni-prumysloveho-provozu-z-hlediska-zivotniho-prostredi": "EIA a oznámení záměru",
  "jednotne-environmentalni-stanovisko-podklady-rychlejsi-rizeni": "EIA a oznámení záměru",
  "kontinualni-mereni-emisi-hlaseni-isko-2028": "Měření emisí",
  "projektant-vs-ekologicky-konzultant-kdy-zapojit-odbornika-na-ovzdusi-hluk-a-eia": "Technické přílohy pro investory",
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
  const primary = segment === "sluzby" && slug === "mereni-vibraci"
    ? require("./lib/check-field-inquiry")(main, readContactUrlPrefill, lang)
    : main;
  const standard = primary.replace(/<aside\b[^>]*data-service-placement="article_practice"[^>]*>[\s\S]*?<\/aside>/g, "");
  const links = [...standard.matchAll(/href="([^"]*kontakt[^"]*)"/g)]
    .map(m => new URL(m[1].replaceAll("&amp;", "&"), "https://www.naturchem.cz"))
    .filter(u => u.searchParams.has("service") || u.searchParams.has("services"));
  const label = lang + "/" + slug;
  if (lang === "cs" && segment === "sluzby" && slug === "pracovni-prostredi") {
    const intro = main.split("</h1>")[1]?.match(/<p\b[^>]*>[\s\S]*?<\/p>/)?.[0] ?? "";
    for (const [factor, target] of [["hluk", "sluzby/mereni-hluku"], ["vibrace", "sluzby/mereni-vibraci"],
      ["prach", "mereni-prasnosti"], ["mikroklima", "sluzby/mereni-mikroklimatu"], ["osvětlení", "sluzby/mereni-osvetleni"]]) {
      assert.ok(intro.includes('href="/' + target + '/">' + factor + '</a>'), "Direct workplace path: " + factor);
    }
    assert.match(intro, /<strong>kategorizaci prací<\/strong>/);
  }
  if (lang === "cs" && segment === "sluzby" && slug === "mereni-hluku") {
    const workplace = main.split("<h3>Na pracovišti</h3>")[1]?.split("</div>")[0];
    assert.match(workplace ?? "", /href="\/sluzby\/mereni-vibraci\/#podklady">měření vibrací<\/a>/);
    assert.equal(main.split("/sluzby/mereni-vibraci/#podklady").length, 2, "Only in the workplace scenario");
  }
  assert.equal(links.length, count, label);
  if (slug === "cena-hlukove-studie-podklady-nabidka") {
    const messages = links.map(url => readContactUrlPrefill(url.search).initialMessage);
    for (const scope of ["jednu venkovní jednotku", "několik zařízení", "výrobní areál"]) {
      assert.equal(messages.filter(message => message.includes(scope)).length, 1, scope);
    }
  }
  for (const url of links) {
    assert.equal(url.pathname, (lang === "cs" ? "" : "/" + lang) + "/kontakt/", label);
    assert.equal(url.hash, "#poptavkovy-formular", label);
    const prefill = readContactUrlPrefill(url.search);
    assert.deepEqual(prefill.initialServices, [choice], label);
    assert.ok(prefill.initialMessage.trim(), label);
    if (slug === "kontinualni-mereni-emisi-hlaseni-isko-2028") {
      assert.match(prefill.initialMessage, /\bISKO\b/, label);
      assert.doesNotMatch(prefill.initialMessage, /\bISPOP\b/, label);
    }
    if (lang !== "cs") assert.doesNotMatch(prefill.initialMessage, /Poptávám|Potřebuji|Potřebujeme/, label);
  }
}
// Deep links must ask an applicable question in each locale, not silently
// fall back to the opening menu or give advice based on an assumed answer.
const guideFolder = path.join(root, "src/app/[locale]/nastroje/pruvodce");
const { resolveGuide } = load(path.join(guideFolder, "period"));
const { customerScreen } = load(path.join(guideFolder, "customer-menu"));
const { intlStep } = load(path.join(guideFolder, "intl-step"));
const guideTargets = {
  "sluzby/mereni-osvetleni": "prace",
  "sluzby/mereni-diisokyanatu": "prace/ovzdusi/iso",
  "sluzby/provozni-rady": "emise/povoleni/rad",
  "sluzby/odborne-posudky": "emise/povoleni",
  "sluzby/ippc-integrovana-povoleni": "emise/povoleni/ippc",
  "sluzby/ghg-overovani": "emise/hlaseni/ghg",
  "sluzby/bezpecnostni-listy": "chemie/list",
  "sluzby/skoleni-chemicke-legislativy": "chemie",
  "sluzby/vypocty-osvetleni": "projekt",
  "sluzby/akusticke-posudky": "projekt/hlukProjekt",
  "sluzby/modelove-vypocty": "projekt/studie",
  "sluzby/imisni-dopady": "projekt/studie",
  "sluzby/technicke-prilohy": "projekt/studie",
  "sluzby/pracovni-prostredi": "prace",
  "sluzby/mereni-vibraci": "prace/vibrace",
  "sluzby/mereni-mikroklimatu": "prace/teplo",
  "sluzby/mereni-tepelna-chladova-zatez": "prace/teplo",
  "sluzby/mereni-hluku": "hluk",
  "sluzby/hlukove-studie": "projekt/hlukProjekt",
  "sluzby/rozptylove-studie": "projekt/rozptyl",
  "sluzby/eia-oznameni-zameru": "projekt/eia",
  "sluzby/eia-posudky-poradenstvi": "projekt/eia",
  "sluzby/zjistovaci-rizeni-eia": "projekt/eia",
  "sluzby/mereni-emisi": "emise",
  "sluzby/povoleni-provozu": "emise/povoleni",
  "sluzby/ispop": "emise/hlaseni",
  "sluzby/chemicke-latky": "chemie",
  "mereni-pracovniho-prostredi-kategorizace-praci": "prace/kategorie/kategorieVic",
  "rozptylova-studie-povoleni": "projekt/rozptyl",
  "mereni-pro-kolaudaci": "stavba/kolaudace"
};
function checkGuideLinks(folder, lang, guide) {
  const opening = guide.split("<main")[1];
  if (lang === "cs") {
    const targets = Array.from(opening.matchAll(/<a [^>]*href="#([^"]+)"/g), m => m[1]);
    for (const fragment of ["prace", "stavba", "!emise", "projekt", "hluk", "!vyzva"]) {
      assert.ok(targets.includes(fragment), "First choice before hydration: " + fragment);
    }
  }
  for (const [slug, fragment] of Object.entries(guideTargets)) {
    const main = fs.readFileSync(path.join(folder, slug + ".html"), "utf8").split("</main>")[0];
    const urls = Array.from(main.matchAll(/<a [^>]*href="([^"]*)"[^>]*data-service-guide/g), m => m[1]);
    const href = (lang === "cs" ? "" : "/" + lang) + "/nastroje/pruvodce/#" + fragment;
    assert.deepEqual(urls, [href], lang + "/" + slug);
    const hash = new URL(href, "https://www.naturchem.cz").hash;
    for (const date of ["2026-12-31", "2027-01-01", "2027-04-01"]) {
      const state = resolveGuide(hash, date);
      assert.ok(state.question && !state.invalid && !state.preparationOnly, href);
      assert.equal(state.path.join("/"), fragment, href);
      const screen = lang === "cs" ? customerScreen(state) : intlStep(lang, hash, date);
      assert.ok(screen.items.length > 0 && screen.items.length <= 6, href);
      assert.ok(screen.items.every(item => item.label.trim()), href);
    }
  }
}
// A letter from an authority or a construction brief does not identify a
// measurement. Test the actual label and destination together in both CTAs.
function checkLandingBriefs(folder, lang, prefix) {
  const cases = {
    "podklady-pro-khs": { cs: /KHS/, en: /KHS/, de: /KHS/ },
    "podklady-pro-cizp": { cs: /úřad/, en: /authority/, de: /Behörde/ },
    "mereni-tezkych-kovu-emise": { cs: /kovů/, en: /metals/, de: /Metall/ },
    "pro-stavebni-firmy": { cs: /stavbu/, en: /project/, de: /Bauvorhaben/ },
    "mereni-nove-haly": { cs: /nové haly/, en: /new hall/, de: /neue Halle/, service: "Měření nové haly" },
    "mereni-pro-kolaudaci": { cs: /kolaudaci/, en: /occupancy approval/, de: /Abnahme/, service: "Kolaudační měření" }
  };
  for (const [slug, topic] of Object.entries(cases)) {
    const id = lang + "/" + slug;
    const main = fs.readFileSync(path.join(folder, slug + ".html"), "utf8").match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
    assert.ok(main, id);
    const links = [...main.matchAll(/<a\b[^>]*href="([^"]*\/kontakt\/\?[^"]*)"[^>]*>([\s\S]*?)<\/a>/g)];
    if (slug === "mereni-tezkych-kovu-emise" && lang === "cs") {
      assert.equal(links.length, 4, id);
      const routes = links.splice(1, 2);
      for (const [index, [, href]] of routes.entries()) {
        const url = new URL(href.replaceAll("&amp;", "&"), "https://www.naturchem.cz");
        assert.equal(url.pathname + url.hash, "/kontakt/#poptavkovy-formular");
        const form = readContactUrlPrefill(url.search);
        assert.deepEqual(form.initialServices, [index ? "Měření pracovního prostředí" : "Měření emisí"]);
        assert.match(form.initialMessage, index ? /pracovním ovzduší/ : /na výduchu/);
      }
    }
    assert.equal(links.length, 2, id);
    assert.equal(links[0][1], links[1][1], id);
    for (const [, href, html] of links) {
      const label = html.split("<small")[0].replace(/<[^>]+>/g, "").trim();
      assert.match(label, topic[lang], id + ": " + label);
      const url = new URL(href.replaceAll("&amp;", "&"), "https://www.naturchem.cz");
      assert.equal(url.pathname + url.hash, prefix + "/kontakt/#poptavkovy-formular", id);
      const form = readContactUrlPrefill(url.search);
      assert.deepEqual(form.initialServices, topic.service ? [topic.service] : [], id);
      if (!topic.service) {
        assert.equal(form.initialCategory, "nevim", id);
        assert.match(form.initialMessage, topic[lang], id);
      }
    }
    if (slug === "podklady-pro-khs" && lang === "cs") {
      assert.ok(main.includes('href="/sluzby/mereni-vibraci/"'), id);
    }
  }
}

function checkVibrationCases(folder, lang, prefix) {
  const main = slug => fs.readFileSync(path.join(folder, slug + ".html"), "utf8")
    .match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
  const workplace = main("typicke-zakazky/hygienicka-mereni");
  const noise = main("typicke-zakazky/hlukove-studie");
  const target = prefix + "/sluzby/mereni-vibraci/";
  const references = main("reference");
  if (lang !== "cs") assert.doesNotMatch(references, /Fotografické reference/);
  const metal = references.split('id="reference-kovovyroba-vibrace"')[1].split("</article>")[0];
  const quote = new URL(metal.match(/href="([^"]*kontakt[^"]*)"/)[1].replaceAll("&amp;", "&"), "https://www.naturchem.cz");
  assert.equal(quote.pathname + quote.hash, prefix + "/kontakt/#poptavkovy-formular");
  const hand = readContactUrlPrefill(quote.search);
  assert.deepEqual(hand.initialServices, ["Měření vibrací"]);
  assert.match(hand.initialMessage, {cs: /na ruce.*nářadí/, en: /hand-arm.*tools/, de: /Hand-Arm.*Werkzeuge/}[lang]);
  for (const [id, services, pattern] of [
    ["mereni-vibraci-ruce", ["Měření vibrací"], /nářadí|hand-arm|Hand-Arm/],
    ["mereni-vibraci-cele-telo", ["Měření vibrací"], /řidič|whole-body|Ganzkörper/],
    ["hluk-vibrace-mobilni-cinnost", ["Měření vibrací", "Měření hluku a akustika"], /terénu|field work|Außeneinsatz/]
  ]) {
    const key = 'id="' + id + '"';
    assert.equal(workplace.split(key).length, 2, lang + ": one workplace card for " + id);
    assert.ok(!noise.includes(key), lang + ": do not route " + id + " to noise studies");
    const card = workplace.split(key)[1].split("</article>")[0];
    assert.ok(card.includes('href="' + target + '"'), id);
    const href = card.match(/href="([^"]*kontakt[^"]*)"/)?.[1];
    assert.ok(href, id);
    const url = new URL(href.replaceAll("&amp;", "&"), "https://www.naturchem.cz");
    assert.equal(url.pathname, prefix + "/kontakt/");
    assert.equal(url.hash, "#poptavkovy-formular");
    const data = readContactUrlPrefill(url.search);
    assert.deepEqual(data.initialServices, services, id);
    assert.equal(data.initialCategory, "mereni");
    assert.match(data.initialMessage, pattern);
    if (services.length > 1) assert.doesNotMatch(data.initialMessage, /hluk|vibr|noise|lärm|schwingung/i);
    if (lang !== "cs") assert.doesNotMatch(data.initialMessage, /Poptávám/);
  }
  assert.ok(noise.includes('id="mereni-hluku-dieselgenerator"'));
  const mobile = main("provozy-a-technologie").split('id="lesnictvi-doprava"')[1].split("</article>")[0];
  assert.ok(mobile.includes('href="' + target + '"'), lang);
  assert.ok(mobile.includes('href="' + prefix + '/sluzby/pracovni-prostredi/"'), lang);
  if (lang === "cs") assert.ok(main("provozy-a-technologie/odpady-recyklace").includes('href="' + target + '"'));
}

for (const lang of ["cs", "en", "de"]) {
  const folder = path.join(root, ".next/server/app", lang);
  const prefix = lang === "cs" ? "" : "/" + lang;
  // Match the exact editable brief, not just a broad service category.
  for (const route of [...Object.keys(expected).map(slug => "sluzby/" + slug),
    "mereni-pro-kolaudaci", "mereni-nove-haly", "pro-stavebni-firmy", "mereni-emisi-kotelen"]) {
    const html = fs.readFileSync(path.join(folder, route + ".html"), "utf8");
    const header = html.match(/<a\b(?=[^>]*nav-cta-main)[^>]*href="([^"]+)"/)?.[1];
    const primary = html.split(/<main\b/)[1]?.match(/href="([^"]*\/kontakt\/\?[^"]*#poptavkovy-formular)"/)?.[1];
    assert.ok(primary, lang + "/" + route + ": business inquiry link missing");
    assert.equal(header, primary, lang + "/" + route + ": header lost service or customer brief");
  }
  checkVibrationCases(folder, lang, prefix);
  checkLandingBriefs(folder, lang, prefix);
  const guide = fs.readFileSync(path.join(folder, "nastroje/pruvodce.html"), "utf8").split("</main>")[0];
  const firstQuestion = { cs: "Co potřebujete vyřešit?", en: "What do you need help with?", de: "Worum geht es?" };
  assert.ok(guide.includes(firstQuestion[lang]), lang + ": render the first question before hydration");
  checkGuideLinks(folder, lang, guide);
  const regional = fs.readFileSync(path.join(folder, "jihocesky-kraj.html"), "utf8").split("</main>")[0];
  const regionBody = regional.split(/<main\b[^>]*>/).at(-1);
  assert.ok(regionBody.includes('id="mereni-emisi"'), lang + ": South Bohemia emission target");
  for (const related of ["mereni-emisi-kotelen", "mereni-emisi-lakoven", "poradna/mereni-vibraci-ridicu-vzv-priprava-smeny", "sluzby/mereni-vibraci"]) {
    assert.ok(regionBody.includes('href="' + prefix + "/" + related + '/"'), lang + ": missing regional link to " + related);
  }
  for (const source of ["sluzby/mereni-emisi", "mereni-emisi-kotelen", "mereni-emisi-lakoven", "mereni-emisi-bioplynovych-stanic", "mereni-emisi-susaren", "mereni-emisi-dieselagregat", "mereni-emisi-drevozpracujicich-provoze"]) {
    const body = fs.readFileSync(path.join(folder, source + ".html"), "utf8").match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
    assert.ok(body?.includes('href="' + prefix + '/jihocesky-kraj/#mereni-emisi"'), lang + ": return link from " + source);
  }
  assert.equal(regionBody.split('id="poptavka"').length, 2, lang + ": one regional enquiry anchor");
  assert.ok(regionBody.includes('href="#poptavka"'), lang + ": direct jump to all enquiry choices");
  const enquiry = regionBody.split('id="poptavka"')[1];
  const mainChoices = enquiry.split("<details")[0];
  assert.equal((mainChoices.match(/type="checkbox"/g) || []).length, 10, lang + ": keep ten primary services");
  for (const name of { cs: ["Vibrace", "Měření emisí"], en: ["Vibration", "Emission measurement"], de: ["Vibrationen", "Emissionsmessung"] }[lang]) {
    assert.ok(mainChoices.includes(name), lang + ": visible choice " + name);
  }
  const bundles = [...enquiry.split("</nav>")[0].matchAll(/href="([^"]*kontakt\/\?[^"]*&amp;services=[^"]+)"/g)]
    .map(m => new URL(m[1].replaceAll("&amp;", "&"), "https://www.naturchem.cz"));
  const pairs = [["Měření vibrací", "Měření hluku a akustika"], ["Hlukové studie", "Rozptylové studie"], ["Měření emisí", "Provozní řády"]];
  assert.equal(bundles.length, pairs.length, lang + ": show all combinations after jumping to the enquiry");
  for (const [i, url] of bundles.entries()) {
    assert.equal(url.pathname, (lang === "cs" ? "" : "/" + lang) + "/kontakt/");
    assert.equal(url.hash, "#poptavkovy-formular");
    const request = readContactUrlPrefill(url.search);
    assert.deepEqual(request.initialServices, pairs[i]);
    assert.ok(request.initialMessage.trim());
    if (i === 0) {
      assert.equal(request.initialCategory, "mereni");
      assert.match(request.initialMessage, {cs: /Jihočeský kraj\nObec.*nářadí/, en: /South Bohemia\nTown.*tools/, de: /Südböhmen\nOrt.*Werkzeuge/}[lang]);
    }
  }
  const plant = regionBody.split('id="kovovyroba-vibrace"')[1].split("</article>")[0];
  assert.match(plant, {cs: /pěti pracovních pozicích/, en: /five job roles/, de: /fünf Tätigkeitsprofile/}[lang]);
  const serviceHtml = fs.readFileSync(path.join(folder, "sluzby/mereni-vibraci.html"), "utf8");
  assert.doesNotMatch(plant + serviceHtml, /pěti pracovištích|five workstations|fünf Arbeitsplätzen/i, lang + ": job roles do not establish the number of workstations");
  const pages = fs.readdirSync(path.join(root, ".next/server/app", lang, "sluzby"))
    .filter(name => name.endsWith(".html")).map(name => name.slice(0, -5));
  assert.deepEqual(pages.sort(), Object.keys(expected).sort(), "Review service coverage in " + lang);
  for (const [slug, choice] of Object.entries(expected)) check(lang, "sluzby", slug, choice, 2);
  for (const slug of pages) {
    const html = fs.readFileSync(path.join(folder, "sluzby", slug + ".html"), "utf8");
    const related = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
      .map(match => JSON.parse(match[1])).find(schema => schema["@type"] === "ItemList");
    assert.ok(related, lang + "/" + slug + ": missing related list");
    const urls = related.itemListElement.map(row => new URL(row.url).pathname);
    assert.ok(urls.some(url => url.startsWith(prefix + "/provozy-a-technologie/")), lang + "/" + slug + ": missing industry links");
    if (slug === "mereni-vibraci") {
      for (const target of ["/sluzby/pracovni-prostredi/", "/sluzby/mereni-hluku/", "/provozy-a-technologie/drevozpracujici/"]) {
        assert.ok(urls.includes(prefix + target), lang + ": vibration link " + target);
      }
      assert.ok(!urls.includes(prefix + "/sluzby/mereni-emisi/"), "Unrelated emissions fallback");
    }
    const panel = html.match(/<aside\b[^>]*id="podklady"[^>]*>[\s\S]*?<\/aside>/)?.[0];
    assert.ok(panel, lang + "/" + slug + ": missing inquiry panel");
    if (lang === "cs") {
      assert.equal((panel.match(/data-service-quote-basis/g) ?? []).length, 1, slug);
      assert.match(panel.split("<details")[0], /data-service-quote-basis[^>]*>[^<]+<\/p>/, slug);
      assert.match(panel, /<details\b[^>]*><summary>Co se k nabídce ještě hodí<\/summary>[\s\S]+?<\/details>/, slug);
      assert.match(panel.split("</details>").at(-1), /href="\/kontakt\/[^"]*#poptavkovy-formular"/, slug);
    } else assert.doesNotMatch(panel, /Co se k nabídce ještě hodí/, lang + "/" + slug);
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
    "bezpecnostni-listy-v-provozu-co-musi-zamestnavatel": "skoleni-chemicke-legislativy",
    "chlad-u-vrat-a-nakladacich-ramp": "mereni-tepelna-chladova-zatez",
    "elektronicke-oznamovani-mereni-emisi-a-predavani-protokolu-prakticky-dopad-na-provozovatele": "mereni-emisi",
    "kogeneracni-jednotka-emise-hluk-mereni-povoleni-provozu": "hlukove-studie",
    "oznameni-zameru-eia-co-to-je-a-kdy-je-potreba": "technicke-prilohy",
    "premisteni-kompresoru-overeni-hluku": "akusticke-posudky",
    "rozdeleni-spotreby-elektriny-dve-vyroby": "ghg-overovani",
    "skladky-ovzdusi-povinnosti-2027": "povoleni-provozu",
    "hluk-nocni-provoz-arealu": "akusticke-posudky",
    "protihlukova-opatreni-pred-merenim-hluku": "akusticke-posudky",
    "mereni-osvetleni-skladu-regaly-expedice": "vypocty-osvetleni",
    "odborne-prilohy-eia-hluk-rozptyl-doprava": "imisni-dopady",
    "nedostatecne-osvetleni-pracoviste-co-se-meri-podklady": "vypocty-osvetleni",
    "proc-nestaci-katalogovy-udaj-zarizeni-pro-hlukove-posouzeni": "akusticke-posudky",
    "prejimka-led-osvetleni-pracoviste": "vypocty-osvetleni",
    "akusticke-podminky-prejimka-technologie": "akusticke-posudky",
    "recyklacni-stredisko-stavebnich-odpadu-hluk-prach-doprava-a-eia": "imisni-dopady",
    "zmena-technologie-vyrobni-areal-ovzdusi-hluk-odpady-eia": "eia-posudky-poradenstvi"
  };
  const { getRelatedServicesForArticle } = load(path.join(root, "src/lib/poradna-service-links.ts"));
  const airTopics = {
    "protiprasna-opatreni-na-stavbe-dokumentace-urad": ["technicke-prilohy", "rozptylove-studie", "eia-oznameni-zameru"],
    "skladka-a-odpadove-zarizeni-jake-environmentalni-podklady-se-obvykle-resi": ["odborne-posudky", "hlukove-studie", "ippc-integrovana-povoleni"],
    "skladky-ovzdusi-povinnosti-2027": ["povoleni-provozu", "provozni-rady", "mereni-emisi"],
    "zapach-z-provozovny-stiznost-pachove-latky": ["odborne-posudky", "provozni-rady", "povoleni-provozu"],
    "co-resit-v-ochrane-ovzdusi-v-roce-2027": ["povoleni-provozu", "ispop", "mereni-emisi"],
    "kontrola-cizp-ovzdusi": ["povoleni-provozu", "provozni-rady", "mereni-emisi"],
    "novela-zakona-o-ochrane-ovzdusi-2025": ["povoleni-provozu", "odborne-posudky", "rozptylove-studie"],
    "spe-a-poplatky-jedna-evidence-dva-vystupy": ["ispop", "mereni-emisi"],
  };
  for (const [slug, services] of Object.entries(airTopics)) {
    const choices = getRelatedServicesForArticle("", slug, undefined, lang);
    assert.deepEqual(Array.from(choices, item => item.href), services.map(item => "/sluzby/" + item), lang + ": air topic " + slug);
  }
  for (const slug of ["kolaudace-prvni-casti-vyrobni-haly", "mereni-nove-haly-pred-instalaci-stroju"]) {
    const [first] = getRelatedServicesForArticle("", slug, undefined, lang);
    assert.equal(first?.href, "/mereni-pro-kolaudaci", lang + ": commissioning article " + slug);
    assert.ok(first.title && !first.title.startsWith("/"), lang + ": commissioning label on " + slug);
  }
  for (const [slug, service] of Object.entries(reading)) {
    const choices = getRelatedServicesForArticle("", slug, undefined, lang);
    const dest = choices.find(item => item.href === "/sluzby/" + service);
    assert.ok(dest?.title && !dest.title.startsWith("/"), lang + ": service label missing on " + slug);
  }
}
for (const [slug, choice] of Object.entries(articles)) check("cs", "poradna", slug, choice, slug === "cena-hlukove-studie-podklady-nabidka" ? 4 : 1);
check("cs", "", "autorizovana-osoba-mereni-emisi", "Měření emisí", 2);
for (const lang of ["cs", "en", "de"]) {
  const prefix = lang === "cs" ? "" : "/" + lang;
  for (const slug of ["faq", "pristrojove-vybaveni", "akreditace-autorizace-dokumenty"]) {
    const main = fs.readFileSync(path.join(root, ".next/server/app", lang, slug + ".html"), "utf8")
      .match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
    assert.ok(main, lang + "/" + slug);
    const urls = [...main.matchAll(/href="([^"]+)"/g)].map(m => new URL(m[1].replaceAll("&amp;", "&"), "https://www.naturchem.cz"));
    for (const service of ["mereni-vibraci", "mereni-emisi"]) {
      assert.ok(urls.some(u => u.pathname === prefix + "/sluzby/" + service + "/"), [lang, slug, service].join("/"));
    }
    if (slug === "akreditace-autorizace-dokumenty") {
      const icons = Array.from(main.matchAll(/<article\b[^>]*class="card scope-card"[^>]*>([\s\S]*?)<\/article>/g),
        match => match[1].match(/<svg\b[\s\S]*?<\/svg>/)?.[0]).filter(Boolean);
      assert.equal(icons.length, 6, lang + ": six measurement groups");
      assert.equal(new Set(icons).size, 6, lang + ": use service icons regardless of translated titles");
      if (lang === "en") assert.match(main, /test methods and analytes/);
      if (lang === "de") assert.match(main, /Prüfverfahren und Analyten finden Sie in der/);
      const section = "mereni-vibraci";
      const page = fs.readFileSync(path.join(root, ".next/server/app", lang, "sluzby", section + ".html"), "utf8")
        .match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
      assert.ok(page?.includes('href="' + prefix + '/akreditace-autorizace-dokumenty/#' + section + '"'), lang + ": direct scope link");
      assert.equal((main.match(/ id="mereni-vibraci"/g) || []).length, 1, lang + ": unique vibration scope");
      const card = main.match(/<article\b[^>]* id="mereni-vibraci"[^>]*>([\s\S]*?)<\/article>/)?.[1];
      assert.ok(card?.includes('href="' + prefix + '/sluzby/mereni-vibraci/"'), lang + ": return to service");
      const registry = "https://www.cai.cz/" + (lang === "en" ? "en/" : "") + "?subjekt=1599-naturchem-s-r-o";
      assert.ok(card.includes('href="' + registry + '"'), lang + ": official CAI profile");
      const contact = card.match(/href="([^"]*\/kontakt\/\?[^"]*)"/)?.[1];
      assert.ok(contact && page.includes('href="' + contact + '"'), lang + ": same enquiry as on service");
      const url = new URL(contact.replaceAll("&amp;", "&"), "https://www.naturchem.cz");
      assert.equal(url.pathname, prefix + "/kontakt/");
      assert.equal(url.hash, "#poptavkovy-formular");
      assert.equal(url.searchParams.get("service"), "Měření vibrací");
      assert.match(readContactUrlPrefill(url.search).initialMessage, {cs: /vibrací/, en: /Vibration/, de: /Vibrationsmessung/}[lang]);
    }
    if (slug === "faq") {
      const request = urls.find(u => u.pathname === prefix + "/kontakt/" && u.searchParams.get("service") === "Měření vibrací");
      assert.equal(request?.hash, "#poptavkovy-formular", lang + ": FAQ vibration form");
      assert.match(readContactUrlPrefill(request.search).initialMessage, {cs: /vibrací/, en: /vibration/, de: /Vibrationsmessung/}[lang]);
    }
  }
}
for (const [article, choices] of Object.entries({
  "bezpecnostni-listy-v-provozu-co-musi-zamestnavatel": ["bezpecnostni-listy", "pracovni-prostredi"],
  "provozni-rad-zdroje-znecistovani-ovzdusi": ["provozni-rady", "provozni-rady"],
  "plynova-kotelna-03-50-mw-nox-co-mereni-povoleni": ["povoleni-provozu"],
  "praskova-lakovna-povoleni": ["povoleni-provozu"],
  "oznameni-zameru-eia-co-to-je-a-kdy-je-potreba": ["eia-oznameni-zameru"],
  "kalendar-povinnosti-podnikoveho-ekologa": ["ispop"],
  "chladova-zatez-na-pracovisti": ["mereni-tepelna-chladova-zatez"],
  "odborny-posudek-podle-zakona-o-ochrane-ovzdusi-kdy-je-potreba-a-co-musi-obsahovat": ["odborne-posudky"]
})) {
  const block = fs.readFileSync(path.join(root, ".next/server/app/cs/poradna", article + ".html"), "utf8")
    .split('data-service-placement="article_practice"')[1]?.split("</aside>")[0];
  assert.ok(block, article);
  const links = [...block.matchAll(/href="([^"]*kontakt[^"]*)"/g)];
  assert.equal(links.length, choices.length, article);
  links.forEach(([, href], i) => {
    const url = new URL(href.replaceAll("&amp;", "&"), "https://www.naturchem.cz");
    assert.equal(url.pathname + url.hash, "/kontakt/#poptavkovy-formular");
    const form = readContactUrlPrefill(url.search);
    assert.deepEqual(form.initialServices, [expected[choices[i]]], article);
    assert.ok(form.initialMessage.trim(), article);
  });
}

const vibrationArticles = [
  "automotive-provoz-co-se-typicky-meri-a-posuzuje",
  "kategorizace-praci-jake-mereni-je-potreba-jako-podklad",
  "kategorizace-praci-po-zmene-technologie-nove-mereni",
  "mereni-pracovniho-prostredi-kdy-ho-muze-pozadovat-khs",
  "kolaudace-vyrobni-haly-provozovny-khs-mereni",
  "vyzva-khs-mereni-pracovniho-prostredi",
];
for (const slug of vibrationArticles) {
  const html = fs.readFileSync(path.join(root, ".next/server/app/cs/poradna", slug + ".html"), "utf8");
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.match(main, /<a\b[^>]*href="\/sluzby\/mereni-vibraci\/"[^>]*>vibrac[iíe]/i, slug);
}
console.log("PASS inquiry links: 27 services and 10 sectors × 3 locales × 2 buttons and", Object.keys(articles).length, "Czech advisory articles");
