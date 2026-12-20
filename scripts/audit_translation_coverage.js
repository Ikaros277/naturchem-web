/* eslint-disable @typescript-eslint/no-require-imports */
// Run manually before reviewing a translation batch. A new Czech CMS entry
// should not block an unrelated deployment while translations are pending.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const matter = require("gray-matter");
const root = path.resolve(__dirname, "..");
function catalog(locale) {
  const dir = path.join(root, "content", locale === "cs" ? "articles" : "articles-" + locale);
  const items = new Map();
  for (const file of fs.readdirSync(dir).filter(name => name.endsWith(".md") && !/^(?:_|readme\.|changelog\.)/i.test(name))) {
    const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
    const slug = data.slug || file.slice(0, -3);
    assert.ok(!items.has(slug), locale + ": duplicate " + slug);
    items.set(slug, { data, content });
  }
  return items;
}

const cs = catalog("cs");
// Compare the values and notation together in reading order. Comparing only a
// sorted set of numbers misses lost roots, swapped limits and changed operators.
function figures(body) {
  return body.split(/\r?\n/)
    .filter(line => line.trim() && !/^\*(Scope:|Geltungsbereich:)/.test(line))
    .map((line, index) => [index, line.replace(/\]\(.+?\)/g, "]")
      .match(/\d+(?:[.,]\d+)*|[≈×÷√≤≥±²³⁴⁻=−%°αβγδΣΔλπρσµ]/gu) || []]).map(([index, tokens]) => [index, tokens.map(token => token.replace(/(\d),(?=\d)/g, "$1."))])
    .filter(([, values]) => values.length);
}
const refs = body => body.match(/\]\((?:https?:\/\/|\/technicka-knihovna\/)[^)]+\)/g) || [];
for (const locale of ["en", "de"]) {
  const other = catalog(locale);
  const missing = [...cs.keys()].filter(slug => !other.has(slug));
  const drafts = [];
  if (missing.length) {
    console.error(locale, "Missing translations:", missing);
    process.exitCode = 1;
  }
  for (const [slug, translation] of other) {
    const original = cs.get(slug);
    assert.ok(original, "No Czech source: " + slug);
    const key = locale + "/" + slug;
    for (const [, target] of translation.content.matchAll(/\]\(\/(?:(en|de)\/)?nastroje\/(?:prepocet-o2|utlum-hluku-vzdalenost|scitani-hladin-hluku|jak-cist-merici-protokol)\//g)) {
      assert.equal(target, locale, key + ": calculator must use the article language");
    }
    if (translation.data.status === "draft") drafts.push(slug);
    if (!/^\*(Scope:|Geltungsbereich:)/m.test(translation.content) && translation.data.status !== "draft") continue;
    assert.equal(Date.parse(translation.data.publishedAt), Date.parse(original.data.publishedAt), key + " date");
    assert.doesNotMatch(translation.content, /[©\uFFFD]/u, key + " unexpected substitution in translated copy");
    assert.deepEqual(figures(translation.content), figures(original.content), key + " values and mathematical symbols by paragraph");
    assert.deepEqual(refs(translation.content), refs(original.content), key + " citations and figures");
    assert.deepEqual(translation.content.match(/^(?:#{2,5} |\|)/gm), original.content.match(/^(?:#{2,5} |\|)/gm), key + " tables and headings");
  }
  console.log(locale + ": " + other.size + " files, " + missing.length + " missing, " + drafts.length + " unpublished drafts");
  if (process.argv.includes("--rendered")) {
    const sitemap = fs.readFileSync(path.join(root, ".next/server/app/sitemap.xml.body"), "utf8");
    for (const slug of drafts) assert.ok(!sitemap.includes("/" + locale + "/poradna/" + slug + "/"), "Draft in sitemap: " + slug);
    const app = path.join(root, ".next/server/app", locale);
    const hub = fs.readFileSync(path.join(app, "nastroje.html"), "utf8");
    const headings = {
      "prepocet-o2": ["Emission calculators", "Emissionsrechner"],
      "scitani-hladin-hluku": ["Adding and averaging sound levels", "Schallpegel addieren und mitteln"],
      "utlum-hluku-vzdalenost": ["Distance and noise barriers", "Entfernung und Lärmschutzwände"],
      "jak-cist-merici-protokol": ["Reading a measurement report", "Messberichte verstehen"]
    };
    for (const [id, titles] of Object.entries(headings)) {
      const url = "/" + locale + "/nastroje/" + id + "/";
      const html = fs.readFileSync(path.join(app, "nastroje", id + ".html"), "utf8");
      assert.ok(hub.includes('href="' + url + '"'), "Missing local tool link " + url);
      assert.ok(html.includes("<h1>" + titles[locale === "en" ? 0 : 1] + "</h1>"), "Wrong title " + url);
      const body = html.split("<main")[1].split("</main>")[0].replace(/<[^>]+>/g, " ");
      assert.ok(!/[čďěňřšťůž]/iu.test(body), "Check remaining Czech words on " + url);
    }
    console.log("PASS translated calculator and report pages: " + locale);
    const locations = [...sitemap.matchAll(/<loc>https:\/\/www\.naturchem\.cz(\/[^<]*)<\/loc>/g)].map(m => m[1]);
    const absent = locations.filter(url => !/^\/(en|de)\//.test(url) && !locations.includes("/" + locale + url));
    console.log(locale, "CZ URLs without indexed-language equivalent in sitemap:", absent.length, absent.filter(url => !url.includes("/poradna/")));
  }
}
