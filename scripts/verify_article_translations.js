/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const matter = require("gray-matter");
const { renderToStaticMarkup } = require("react-dom/server");
const root = path.resolve(__dirname, "..");
const load = require("./lib/load-typescript")();
const { renderArticleMarkdown } = load(path.join(root, "src/components/ArticleMarkdown.tsx"));
const { readContactUrlPrefill } = load(path.join(root, "src/lib/contact-url-prefill.ts"));
function articleInquiry(rendered, locale, slug) {
  const links = [...rendered.matchAll(/<a\b[^>]*href="([^"]*#poptavkovy-formular)"/g)];
  assert.equal(links.length, 1, "One localized inquiry: " + locale + "/" + slug);
  const href = links[0][1].replaceAll("&amp;", "&");
  const target = new URL(href, "https://www.naturchem.cz");
  assert.equal(target.origin + target.pathname, "https://www.naturchem.cz" + (locale === "cs" ? "" : "/" + locale) + "/kontakt/");
  if (slug === "mereni-vibraci-pri-praci-ruce-cele-telo-kategorizace-praci" || slug === "mereni-vibraci-ridicu-vzv-priprava-smeny") {
    const data = readContactUrlPrefill(target.search);
    assert.deepEqual(data.initialServices, ["Měření vibrací"]);
    assert.match(data.initialMessage, locale === "de" ? /[Vv]ibration/ : /vibration/i);
    if (slug.includes("ridicu-vzv")) assert.match(data.initialMessage, locale === "de" ? /Staplerfahrer/ : /forklift drivers/);
    else assert.ok(rendered.includes('href="/' + locale + '/reference/#reference-kovovyroba-vibrace"'));
  } else if (vibrationScenarios.has(slug)) {
    const data = readContactUrlPrefill(target.search);
    if (slug === "vibrace-stroje-obsluha-a-sousedni-budova") {
      assert.deepEqual(data.initialServices, [], "Do not assume the problem is occupational or promise structural assessment");
      assert.equal(data.initialCategory, "nevim");
    } else {
      assert.deepEqual(data.initialServices, ["Měření vibrací"]);
    }
    assert.match(data.initialMessage, vibrationScenarios.get(slug)[locale]);
  } else if (slug === "kategorizace-praci-jake-mereni-je-potreba-jako-podklad") {
    assert.deepEqual(readContactUrlPrefill(target.search).initialServices, ["Měření pracovního prostředí"]);
    assert.ok(rendered.includes('href="/' + locale + '/sluzby/mereni-vibraci/"'), locale + ": go directly from job categorisation to workplace vibrations");
  } else if (slug === "kogeneracni-jednotka-emise-hluk-mereni-povoleni-provozu") {
    assert.deepEqual(readContactUrlPrefill(target.search).initialServices, ["Povolení provozu zdroje"]);
  } else {
    assert.equal(href, "/" + locale + "/kontakt/#poptavkovy-formular");
  }
  return href;
}
const { parseArticleHeadingIds, parseArticleHeadingAliases } = load(path.join(root, "src/lib/article-reading.ts"));
const ledger = JSON.parse(fs.readFileSync(path.join(root, "naturchem-projekt/revize-poradny-2026-11-19.json"), "utf8"));
function articles(folder) {
  return new Map(fs.readdirSync(path.join(root, "content", folder))
    .filter(name => name.endsWith(".md") && !name.startsWith("_") && !/^(readme|changelog)\.md$/i.test(name))
    .map(name => matter(fs.readFileSync(path.join(root, "content", folder, name), "utf8")))
    .map(article => [article.data.slug, article]));
}
const en = articles("articles-en"), de = articles("articles-de");
const ids = html => [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
const html = (a, locale) => renderToStaticMarkup(renderArticleMarkdown(a.content, locale, parseArticleHeadingIds(a.data.headingIds), parseArticleHeadingAliases(a.data.headingAliases)).content);
for (const row of ledger.articles.filter(a => a.locale === "en" || a.locale === "de")) {
  assert.ok((row.locale === "en" ? en : de).has(row.slug), "Keep every reviewed public URL: " + row.locale + "/" + row.slug);
}
assert.deepEqual([...de.keys()].sort(), [...en.keys()].sort(), "Pair every locale by public slug, not CMS filename");
let chapterTargets = 0, tables = 0;
const vibrationScenarios = new Map([
  ["vibrace-vice-nastroju-v-jedne-smene", { cs: /nářadí/, en: /tools/i, de: /Werkzeuge/ }],
  ["vibrace-voziku-pojezd-dva-povrchy", { cs: /oprav/, en: /repair/i, de: /Reparatur/ }],
  ["vibrace-stroje-obsluha-a-sousedni-budova", { cs: /stroje/, en: /machine/i, de: /Maschine/ }]
]);
for (const slug of vibrationScenarios.keys()) {
  const czech = matter(fs.readFileSync(path.join(root, "content/articles", slug + ".md"), "utf8"));
  const reading = renderArticleMarkdown(czech.content, "cs");
  assert.ok(reading.hasInquiry, "Avoid a duplicate fallback inquiry: " + slug);
  articleInquiry(renderToStaticMarkup(reading.content), "cs", slug);
  for (const pair of [en, de]) assert.equal(pair.get(slug).data.publishedAt, czech.data.publishedAt);
}
for (const [slug, german] of de) {
  const english = en.get(slug);
  for (const key of ["slug", "publishedAt", "author", "heroImage"]) assert.deepEqual(german.data[key], english.data[key], "Locale identity: " + slug + "/" + key);
  assert.notEqual(german.content.trim(), english.content.trim(), "No copied English body at a German URL: " + slug);
  assert.match(german.content, /Tschechien|tschechisch/i, "Make the Czech jurisdiction explicit: " + slug);
  assert.doesNotMatch(german.content, /^#{2,3}\s+(?:When |What |Why |Summary\b|Factual basis|Useful links|Measurement outputs|Personal and stationary)/m);
  for (const [locale, article] of [["en", english], ["de", german]]) {
    const rendered = html(article, locale);
    const targets = ids(rendered);
    assert.equal(targets.length, new Set(targets).size, "Unique chapter fragments: " + locale + "/" + slug);
    const row = ledger.articles.find(a => a.locale === locale && a.slug === slug);
    // Future CMS articles need no historical revision row; every baseline URL remains protected.
    const legacyIds = row?.originalHeadingIds ?? [];
    for (const id of legacyIds) assert.ok(targets.includes(id), "Preserve original chapter URL: " + locale + "/" + slug + "#" + id);
    const inquiry = articleInquiry(rendered, locale, slug);
    assert.ok(article.content.trim(), "Non-empty article body: " + locale + "/" + slug);
    assert.match(article.content, /\]\(https?:\/\//, "Keep the article's source links: " + locale + "/" + slug);
    chapterTargets += legacyIds.length;
    tables += (rendered.match(/class="article-table-wrap"/g) || []).length;
    if (process.argv.includes("--rendered")) {
      const file = path.join(root, ".next/server/app", locale, "poradna", slug + ".html");
      if (article.data.status === "draft" || Date.parse(article.data.publishedAt) > Date.now()) {
        // Next can prerender a notFound() document for a scheduled slug.
        // It must not be a public article, even with noindex metadata.
        if (fs.existsSync(file)) {
          const unavailable = fs.readFileSync(file, "utf8");
          assert.match(unavailable, /NEXT_HTTP_ERROR_FALLBACK;404/, file);
          assert.match(unavailable, /name="robots" content="noindex/, file);
          assert.doesNotMatch(unavailable, /<article\b|application\/ld\+json[^>]*>[^<]*"@type":"(?:BlogPosting|Article)"/, file);
          assert.ok(!unavailable.includes(article.data.title), "Future article title leaked: " + file);
        }
        continue;
      }
      const built = fs.readFileSync(file, "utf8");
      for (const id of legacyIds) assert.ok(ids(built).includes(id), "Built legacy target: " + locale + "/" + slug + "#" + id);
      const body = built.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
      assert.equal(articleInquiry(body, locale, slug), inquiry, "Built localized inquiry");
      assert.equal((built.match(/class="article-table-wrap"/g) || []).length, (rendered.match(/class="article-table-wrap"/g) || []).length, "All revised tables reach public HTML");
    }
  }
}
console.log("PASS EN/DE editorial structure: " + (en.size + de.size) + " sources, " + chapterTargets + " original chapter targets, " + tables + " accessible tables; Czech jurisdiction, identity, source links and localized inquiries; no copied English bodies");
