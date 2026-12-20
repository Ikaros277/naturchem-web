/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const matter = require("gray-matter");
const { renderToStaticMarkup } = require("react-dom/server");
const root = path.resolve(__dirname, "..");
const load = require("./lib/load-typescript")();
const { renderArticleMarkdown } = load(path.join(root, "src/components/ArticleMarkdown.tsx"));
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
    assert.equal((rendered.match(new RegExp('href="/' + locale + '/kontakt/#poptavkovy-formular"', "g")) || []).length, 1, "One localized inquiry: " + locale + "/" + slug);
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
      assert.ok(built.includes('href="/' + locale + '/kontakt/#poptavkovy-formular"'), "Built localized inquiry");
      assert.equal((built.match(/class="article-table-wrap"/g) || []).length, (rendered.match(/class="article-table-wrap"/g) || []).length, "All revised tables reach public HTML");
    }
  }
}
console.log("PASS EN/DE editorial structure: " + (en.size + de.size) + " sources, " + chapterTargets + " original chapter targets, " + tables + " accessible tables; Czech jurisdiction, identity, source links and localized inquiries; no copied English bodies");
