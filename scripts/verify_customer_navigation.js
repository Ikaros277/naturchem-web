/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const root = path.resolve(__dirname, "..");
const searchControl = /<input\b[^>]*\btype=["']search["']|\brole=["']search(?:box)?["']/i;
const read = file => fs.readFileSync(path.join(root, file), "utf8");

function checkCatalog(app, locale, groups) {
  const prefix = locale === "cs" ? "" : "/" + locale;
  const origin = "https://www.naturchem.cz";
  const page = slug => fs.readFileSync(path.join(app, locale, slug + ".html"), "utf8");
  const jsonLd = html => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(match => JSON.parse(match[1]));
  const html = page("sluzby");
  const nodes = jsonLd(html);
  const catalog = nodes.find(node => node["@type"] === "OfferCatalog");
  const org = nodes.find(node => node["@type"] === "Organization");
  assert.ok(catalog && org, locale + ": missing service catalog or organization");
  assert.equal(catalog["@id"], org.hasOfferCatalog["@id"]);
  assert.equal(catalog.url, origin + prefix + "/sluzby/");
  const expected = new Map(groups.flatMap(group => group.items.map(item => [origin + prefix + item.href + "/", item])));
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
  for (const offer of catalog.itemListElement) {
    assert.equal(offer["@type"], "Offer");
    const item = offer.itemOffered;
    const card = expected.get(item.url);
    assert.ok(card, "Duplicate or unknown service " + item.url);
    expected.delete(item.url);
    assert.equal(item.name, card.title);
    assert.equal(item.description, card.text);
    assert.equal(item.provider["@id"], org["@id"]);
    assert.ok(main.includes('href="' + new URL(item.url).pathname + '"'), "Missing service card link: " + item.url);
    const detail = jsonLd(page(card.href.slice(1))).find(node => node["@type"] === "Service");
    assert.equal(detail.url, item.url);
    assert.equal(detail["@id"], item.url + "#service");
    assert.equal(item["@id"], detail["@id"]);
    assert.equal(detail.provider["@id"], org["@id"]);
  }
  assert.deepEqual([...expected.keys()], [], "Service cards omitted from the catalog");
  for (const slug of ["proc-naturchem", "o-spolecnosti-naturchem", "akreditace-autorizace-dokumenty", "jihocesky-kraj"]) {
    const data = jsonLd(page(slug));
    assert.equal(data.filter(node => node["@type"] === "Organization").length, 1, slug);
    assert.equal(data.filter(node => node["@type"] === "LocalBusiness").length, 1, slug);
  }
  console.log("PASS linked service catalog:", locale, catalog.itemListElement.length, "offers and detail pages");
}

async function main() {
  if (process.argv.includes("--rendered")) {
    const app = path.join(root, ".next/server/app");
    const loadModule = require("./lib/load-typescript.js")();
    const { articleTopicCounts } = loadModule(path.join(root, "src/lib/poradna-topic.ts"));
    const { getServiceGroups } = loadModule(path.join(root, "src/lib/i18n/content.ts"));
    const { getPoradnaTopicLabels } = loadModule(path.join(root, "src/lib/i18n/poradna-topic-i18n.ts"));
    const files = fs.readdirSync(app, { recursive: true }).filter(file => /^(cs|en|de)(?:\/|\\|\.html)/.test(file) && file.endsWith(".html"));
    assert.ok(files.length > 500, "Inspect the complete localized static website");
    for (const file of files) {
      const html = fs.readFileSync(path.join(app, file), "utf8");
      assert.doesNotMatch(html, searchControl, "Public pages have no text-search controls: " + file);
      const footer = html.match(/<footer\b[^>]*class="site-footer"[^>]*>([\s\S]*?)<\/footer>/)?.[1];
      if (!footer) continue;
      const prefix = file.startsWith("cs") ? "" : "/" + file.slice(0, 2);
      const zones = new Map([...footer.matchAll(/<section class="footer-zone footer-zone--(\w+)"[^>]*>([\s\S]*?)<\/section>/g)].map(m => [m[1], m[2]]));
      assert.doesNotMatch(footer, /document-shortcuts|href="[^"]*\.pdf\b/i, "No direct downloads in footer: " + file);
      for (const [zone, slug] of [["brand", "akreditace-autorizace-dokumenty"], ["contact", "dotaznik-spokojenosti"]]) {
        const href = 'href="' + prefix + "/" + slug + '/"';
        assert.ok(zones.get(zone)?.includes(href), file + ": missing " + slug + " under " + zone);
        assert.equal(footer.split(href).length - 1, 1, file + ": duplicate " + slug);
      }
    }
    for (const locale of ["cs", "en", "de"]) {
      checkCatalog(app, locale, await getServiceGroups(locale));
      const faq = fs.readFileSync(path.join(app, locale, "faq.html"), "utf8");
      assert.ok(faq.includes('id="faq-topics"') && faq.includes('id="faq-search"'), "Keep topic navigation and the legacy fragment");
      const poradna = fs.readFileSync(path.join(app, locale, "poradna.html"), "utf8");
      assert.ok(poradna.includes('class="poradna-topic-select"') && poradna.includes('class="poradna-pagination"'), "Topics and crawlable pagination remain");
      const counts = articleTopicCounts(JSON.parse(read("public/search/poradna-listing-" + locale + ".json")));
      const labels = getPoradnaTopicLabels(locale);
      const secondPage = fs.readFileSync(path.join(app, locale, "poradna", "strana", "2.html"), "utf8");
      for (const html of [poradna, secondPage]) {
        const options = html.match(/<select[^>]*aria-controls="poradna-article-list"[\s\S]*?<\/select>/)?.[0] ?? "";
        const pills = html.match(/<div class="topic-filter-pills"[\s\S]*?<\/div>/)?.[0] ?? "";
        for (const [topic, count] of Object.entries(counts)) {
          const label = labels[topic] + " (" + count + ")";
          assert.ok(options.includes(label) && pills.includes(label), locale + ": missing or stale filter " + label);
        }
      }
    }
    const { readContactUrlPrefill } = require("./lib/load-typescript.js")()("src/lib/contact-url-prefill.ts");
    let checked = 0;
    for (const file of files) {
      const body = fs.readFileSync(path.join(app, file), "utf8").match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
      for (const [, href] of body.matchAll(/<a\b[^>]*href="([^"]*kontakt[^"]*)"/g)) {
        const url = new URL(href.replaceAll("&amp;", "&"), "https://www.naturchem.cz");
        const query = url.searchParams;
        if (!query.has("service") && !query.has("message")) continue;
        const prefill = readContactUrlPrefill(url.search);
        if (query.get("service")) assert.ok(prefill.initialServices.length, file + ": unrecognized service " + query.get("service"));
        if (query.get("message")) assert.equal(prefill.initialMessage, query.get("message").trim(), file + ": lost brief");
        checked++;
      }
    }
    assert.ok(checked > 300, "Check actual static inquiry links across languages");
    console.log("Verified " + checked + " rendered inquiry links");
    const csBody = slug => fs.readFileSync(path.join(app, "cs", slug + ".html"), "utf8").match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
    const auto = csBody("provozy-a-technologie/automotive");
    for (const target of ["mereni-vibraci", "mereni-mikroklimatu"]) assert.ok(auto.includes('href="/sluzby/' + target + '/"'), target);
    assert.ok(auto.includes("category=nevim") && !auto.includes("services="), "Do not request the whole sector by default");
    assert.ok(csBody("mereni-hluku-ceske-budejovice").includes('data-practice-case="lesni-provoz-hluk-vibrace"'));
    const home = fs.readFileSync(path.join(app, "cs.html"), "utf8");
    const footer = home.match(/<footer\b[^>]*class="site-footer"[^>]*>([\s\S]*?)<\/footer>/)?.[1] ?? "";
    assert.match(footer, /<a\b[^>]*href="\/nastroje\/"[^>]*>Kalkulačky a průvodci<\/a>/, "The tools hub must be reachable without opening a JS menu");
    const tools = fs.readFileSync(path.join(app, "cs", "nastroje.html"), "utf8");
    const toolLinks = new Set([...tools.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(match => match[1]));
    const loadCatalog = require("./lib/load-typescript.js")();
    const { NASTROJE, NASTROJE_GUIDES } = loadCatalog(path.join(root, "src/lib/nastroje/catalog.ts"));
    for (const { href } of [...NASTROJE, ...NASTROJE_GUIDES]) {
      assert.ok(toolLinks.has(href + "/"), "Missing static link from tools hub: " + href);
    }
    for (const [page, target] of [
      ["poradna/hluk-nocni-provoz-arealu", "/nastroje/scitani-hladin-hluku/"],
      ["poradna/prekroceni-emisniho-limitu-dalsi-postup", "/nastroje/prepocet-o2/"],
      ["nastroje/scitani-hladin-hluku", "/sluzby/hlukove-studie/"],
      ["nastroje/prepocet-o2", "/sluzby/mereni-emisi/"],
      ["nastroje/jak-cist-merici-protokol", "/kontakt/#poptavkovy-formular"]
    ]) {
      const html = fs.readFileSync(path.join(app, "cs", page + ".html"), "utf8");
      const content = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
      const links = [...content.matchAll(/<a\b[^>]*href="([^"]+)"/g)];
      assert.ok(links.some(match => match[1] === target), "Missing contextual link: " + page + " → " + target);
    }
    assert.match(home.match(/<footer\b[\s\S]*?<\/footer>/)?.[0] ?? "", /<a\b[^>]*href="\/kariera\/"[^>]*>Kariéra<\/a>/, "Keep a crawlable career link outside the About menu");
    const career = fs.readFileSync(path.join(app, "cs", "kariera.html"), "utf8");
    assert.match(career, /<h1 id="kariera-heading">Hledáme měřicího technika v Českých Budějovicích<\/h1>/);
    assert.doesNotMatch(career, /NATURCHEMu/i, "Keep the career headings and metadata in a natural Czech voice");
    const technician = career.indexOf('id="merici-technik"');
    const consultant = career.indexOf('id="zivotni-prostredi"');
    const technicianJump = career.indexOf('href="#merici-technik"');
    const consultantJump = career.indexOf('href="#zivotni-prostredi"');
    assert.ok(technicianJump >= 0 && consultantJump > technicianJump && technician > consultantJump, "Hero links jump to each role, with the priority role first");
    assert.ok(technician >= 0 && consultant > technician, "Field technician remains the first opening");
    const technicianCard = career.slice(technician, consultant);
    assert.ok(technicianCard.indexOf("Zaškolení s kolegou") >= 0 && technicianCard.indexOf("Zaškolení s kolegou") < technicianCard.indexOf("Náplň práce"), "Show confirmed onboarding before job details");
    assert.match(career, /rel="canonical" href="https:\/\/www\.naturchem\.cz\/kariera\/"/);
    for (const [lang, heading] of [["en", "Field measurement technician in České Budějovice"], ["de", "Messtechniker (m/w/d) in České Budějovice gesucht"]]) {
      const local = fs.readFileSync(path.join(app, lang, "kariera.html"), "utf8");
      const url = "https://www.naturchem.cz/" + lang + "/kariera/";
      assert.ok(career.toLowerCase().includes('hreflang="' + lang + '" href="' + url + '"'));
      assert.ok(local.includes('<h1 id="kariera-heading">' + heading + '</h1>'));
      assert.ok(local.includes('rel="canonical" href="' + url + '"'));
      assert.equal([...local.matchAll(/<a[^>]*data-contact-context="recruitment"/g)].length, 5);
    }
    assert.match(career, /image\/avif[^>]*prumyslove-mereni-640\.avif/, "Career uses the prepared company photograph");
    assert.equal([...career.matchAll(/<a[^>]*data-contact-context="recruitment"/g)].length, 5, "All recruitment mail links opt out of inquiry telemetry");
    const sitemap = fs.readFileSync(path.join(app, "sitemap.xml.body"), "utf8");
    for (const slug of ["pruvodce", "pruvodce-stacionarnim-zdrojem", "pruvodce-plynovou-kotelnou"]) {
      const guide = fs.readFileSync(path.join(app, "cs", "nastroje", slug + ".html"), "utf8");
      for (const lang of ["en", "de"]) {
        const url = "/" + lang + "/nastroje/" + slug + "/";
        if (slug === "pruvodce") {
          const main = fs.readFileSync(path.join(app, lang, "nastroje", slug + ".html"), "utf8");
          assert.ok(guide.includes('href="' + url + '"'), "Main guide switch: " + url);
          assert.ok(main.includes('rel="canonical" href="https://www.naturchem.cz' + url + '"'));
          assert.ok(sitemap.includes("<loc>https://www.naturchem.cz" + url + "</loc>"));
          continue;
        }
        const translated = fs.readFileSync(path.join(app, lang, "nastroje", slug + ".html"), "utf8");
        assert.ok(guide.includes('href="' + url + '"'), "Language link: " + url);
        assert.ok(translated.includes('href="/nastroje/' + slug + '/"'), "Czech link: " + url);
        assert.ok(translated.includes('href="/' + lang + '/kontakt/#poptavkovy-formular"'), "Contact: " + url);
        assert.match(translated, /<h1>(Natural gas boilers|Erdgaskessel|Stationary emission sources|Ortsfeste Emissionsquellen)<\/h1>/);
        assert.match(translated, /name="robots" content="noindex/);
      }
      assert.equal(sitemap.includes("<loc>https://www.naturchem.cz/nastroje/" + slug + "/</loc>"), slug === "pruvodce");
    }
    assert.equal([...sitemap.matchAll(/<loc>https:\/\/www\.naturchem\.cz\/kariera\/<\/loc>/g)].length, 1, "Exactly one canonical career URL");
    for (const lang of ["en", "de"]) assert.ok(sitemap.includes("<loc>https://www.naturchem.cz/" + lang + "/kariera/</loc>"));
    for (const lang of ["cs", "en", "de"]) {
      const prefix = lang === "cs" ? "" : "/" + lang;
      const hub = fs.readFileSync(path.join(app, lang, "kariera.html"), "utf8");
      assert.ok(!hub.includes('"@type":"JobPosting"'));
      for (const job of ["merici-technik", "zivotni-prostredi"]) {
        const url = prefix + "/kariera/" + job + "/";
        assert.ok(hub.includes('href="' + url + '"'));
        const detail = fs.readFileSync(path.join(app, lang, "kariera", job + ".html"), "utf8");
        assert.ok(sitemap.includes("<loc>https://www.naturchem.cz" + url + "</loc>"));
        assert.ok(detail.includes('rel="canonical" href="https://www.naturchem.cz' + url + '"'));
        const jobs = [...detail.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
          .map(m => JSON.parse(m[1])).filter(o => o["@type"] === "JobPosting");
        assert.equal(jobs.length, 1, url);
        assert.equal(jobs[0].jobLocation.address.addressLocality, "České Budějovice");
        assert.equal(jobs[0].url, "https://www.naturchem.cz" + url);
        assert.ok(detail.includes('href="#nabor"'));
      }
    }
    console.log("PASS rendered customer navigation: " + files.length + " localized HTML documents, career, preserved topic and pagination paths");
    return;
  }
  const nativeLink = ({ children, href, prefetch, ...props }) => { void prefetch; return React.createElement("a", { ...props, href }, children); };
  const load = require("./lib/load-typescript.js")({
    "next/link": { __esModule: true, default: nativeLink },
    "next/navigation": { usePathname: () => "/sluzby/" },
    "@/lib/i18n/locale-link": { LocaleLink: nativeLink },
  });
  const { LocaleProvider } = load(path.join(root, "src/lib/i18n/locale-context.tsx"));
  const { getServiceGroups, getFaqContent } = load(path.join(root, "src/lib/i18n/content.ts"));
  const { getPoradnaTopicLabels } = load(path.join(root, "src/lib/i18n/poradna-topic-i18n.ts"));
  const { ServiceGroupsIndex } = load(path.join(root, "src/components/ServiceGroupsIndex.tsx"));
  const { FaqPageContent } = load(path.join(root, "src/components/FaqPageContent.tsx"));
  const { FaqAccordionList } = load(path.join(root, "src/components/FaqAccordionList.tsx"));
  const { PoradnaFilterableList } = load(path.join(root, "src/components/PoradnaFilterableList.tsx"));
  const { localizeHref } = load(path.join(root, "src/lib/i18n/navigation.ts"));
  const { getFooterNav } = load(path.join(root, "src/lib/i18n/nav-content.ts"));
  const { careerOpenings, careerApplicationHref, careerPagePath } = load(path.join(root, "src/lib/careers.ts"));
  const { permanentRedirects } = load(path.join(root, "src/lib/redirects.ts"));
  assert.equal(careerOpenings[0]?.id, "merici-technik", "Show the priority role first");
  assert.notEqual(careerApplicationHref(careerOpenings[0]), careerApplicationHref(careerOpenings[1]), "Mail subjects distinguish the openings");
  assert.equal(permanentRedirects.find(rule => rule.source === "/kariera.php")?.destination, "/kariera/");
  assert.ok(!permanentRedirects.some(rule => rule.source === "/kariera" || rule.source === "/kariera/"), "Career page must not be redirected away");
  assert.match(read("src/components/OutboundLinkTelemetry.tsx"), /a\.dataset\.contactContext\s*===\s*"recruitment"\)\s*return;/);
  for (const locale of ["cs", "en", "de"]) {
    assert.equal(getFooterNav(locale).footerCompanyLinks.some(item => item.href === careerPagePath), true);
    assert.equal(getFooterNav(locale).footerCompanyLinks.filter(item => item.href === "/nastroje").length, 1);
    const messages = require(path.join(root, "messages", locale + ".json"));
    const render = node => renderToStaticMarkup(React.createElement(LocaleProvider, { locale, messages }, node));
    const groups = await getServiceGroups(locale);
    const services = render(React.createElement(ServiceGroupsIndex, { groups, locale }));
    assert.doesNotMatch(services, searchControl);
    assert.doesNotMatch(services, /\shidden(?:\s|=|>)/, "Do not hide services behind a query");
    for (const group of groups) {
      assert.ok(services.includes('href="#' + group.id + '"'));
      for (const item of group.items) assert.ok(services.includes('href="' + localizeHref(item.href, locale) + '"'), "Every service has a native link");
    }
    const content = await getFaqContent(locale);
    const faq = render(React.createElement(FaqPageContent, { categories: content.categories, uiLabels: content.uiLabels, locale }));
    assert.doesNotMatch(faq, searchControl);
    assert.doesNotMatch(faq, /\shidden(?:\s|=|>)/);
    for (const category of content.categories) {
      assert.ok(faq.includes('href="#' + category.id + '"') && faq.includes('value="' + category.id + '"'));
      const answers = renderToStaticMarkup(React.createElement(FaqAccordionList, { items: category.items, locale, uiLabels: content.uiLabels }));
      assert.ok(faq.includes(answers), "Preserve every answer, legal source and service link exactly");
    }
    const catalog = JSON.parse(read("public/search/poradna-listing-" + locale + ".json"));
    const articles = catalog.slice(0, 12);
    const poradna = render(React.createElement(PoradnaFilterableList, { articles, locale, topicLabels: getPoradnaTopicLabels(locale), total: catalog.length, pageCount: Math.ceil(catalog.length / 12) }));
    assert.doesNotMatch(poradna, searchControl);
    for (const article of articles) assert.ok(poradna.includes('href="' + localizeHref(article.href, locale) + '"'));
    assert.ok(poradna.includes('class="poradna-topic-select"') && poradna.includes(localizeHref("/poradna/strana/2", locale)));
  }
  for (const file of ["src/components/ServiceGroupsIndex.tsx", "src/components/PoradnaFilterableList.tsx", "src/components/FaqTopicNavigation.tsx"]) {
    assert.doesNotMatch(read(file), /usePoradnaSearchIndex|searchServiceCatalog|type="search"|role="search"/);
  }
  assert.doesNotMatch(read("src/components/FaqTopicNavigation.tsx"), /\.hidden\s*=/);
  assert.ok(read("src/components/FaqTopicNavigation.tsx").includes('window.addEventListener("hashchange", syncActiveTopic)'));
  console.log("PASS customer navigation: no public text search in 3 locales; every service, complete FAQ, legal links, article topics and native pagination preserved; no network");
}
main().catch(error => { console.error(error); process.exitCode = 1; });
