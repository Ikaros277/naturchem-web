/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const matter = require("gray-matter");
const load = require("./lib/load-typescript.js")();
const root = path.resolve(__dirname, "..");
const {
  PORADNA_TOPICS, resolveArticleTopic, resolveArticleTopics, heroThemeForArticle,
  articleTopicCounts, matchesArticleTopics
} = load(path.join(root, "src/lib/poradna-topic.ts"));
const { PORADNA_TOPICS_EN } = load(path.join(root, "src/lib/poradna-topic-en.ts"));
const { PORADNA_TOPICS_EN: PORADNA_TOPICS_DE } = load(path.join(root, "src/lib/poradna-topic-de.ts"));
const { readCatalog } = require("./scheduled_publication.js");
const { buildArticleIndexes } = require("./generate_article_indexes.js");
const { getRelatedServicesForArticle } = load(path.join(root, "src/lib/poradna-service-links.ts"));

const expectedTopics = new Map([
  ["Hluk", "Hluk a vibrace"],
  ["Noise", "Hluk a vibrace"],
  ["Work environment", "Pracovní prostředí"]
]);

for (const topic of PORADNA_TOPICS) {
  for (const label of [topic, PORADNA_TOPICS_EN[topic], PORADNA_TOPICS_DE[topic]]) {
    expectedTopics.set(label, topic);
    assert.equal(resolveArticleTopic({ title: "Neutral headline", topic: label }), topic, label);
    assert.equal(resolveArticleTopic({ title: "Neutral headline", topic: ` ${label} ` }), topic, `Trim ${label}`);
  }
}
for (const [label, topic] of expectedTopics) {
  assert.equal(resolveArticleTopic({ title: "Neutral headline", topic: label }), topic, label);
}
assert.equal(resolveArticleTopic({ title: "Měření hluku", topic: "Work environment" }), "Pracovní prostředí", "Explicit topic wins over headline keywords");
assert.equal(resolveArticleTopic({ title: "Měření hluku" }), "Hluk a vibrace", "Missing topic retains existing Czech fallback");
for (const topic of ["Unknown topic", "toString", "constructor", "__proto__"]) {
  assert.equal(resolveArticleTopic({ title: "Měření hluku", topic }), "Hluk a vibrace", `Unknown label ${topic}`);
}
assert.equal(heroThemeForArticle({ title: "Neutral headline", topic: "Work environment" }), "pracovni-prostredi");

assert.deepEqual(resolveArticleTopics({
  title: "Měření hluku", topic: "Emissions",
  topics: [" Emise ", "Staub und Deponien", "Dust and landfills", null, "unknown"]
}), ["Emise", "Prašnost a deponie"], "Keep primary, normalize secondary labels and remove duplicates");
assert.deepEqual(resolveArticleTopics({ title: "Neutral", topics: ["Noise"] }), ["Hluk a vibrace"]);
assert.deepEqual(resolveArticleTopics({ title: "Měření hluku", topics: [false, "bad label"] }), ["Hluk a vibrace"]);
const cms = require("js-yaml").load(fs.readFileSync(path.join(root, "public/admin/config.yml"), "utf8"));
const fields = cms.collections.find(c => c.name === "poradna").fields;
for (const name of ["topic", "topics"]) {
  const field = fields.find(f => f.name === name);
  assert.deepEqual(field.options, [...PORADNA_TOPICS], "CMS must offer every filter: " + name);
  assert.equal(!!field.multiple, name === "topics");
}

let checked = 0;
let fallbackOnly = 0;
for (const folder of ["articles", "articles-en", "articles-de"]) {
  for (const file of fs.readdirSync(path.join(root, "content", folder))) {
    if (!file.endsWith(".md") || file.startsWith("_") || /^(?:readme|changelog)\.md$/i.test(file)) continue;
    const { data } = matter(fs.readFileSync(path.join(root, "content", folder, file), "utf8"));
    const rawTopic = typeof data.topic === "string" ? data.topic.trim() : "";
    if (data.topics != null) {
      assert.ok(Array.isArray(data.topics), folder + "/" + file + ": topics must be a list");
      for (const label of data.topics) {
        assert.ok(expectedTopics.has(label.trim()), folder + "/" + file + ": unsupported secondary topic " + label);
      }
    }
    const actual = resolveArticleTopic({ title: data.title, topic: rawTopic });
    if (rawTopic) {
      assert.ok(expectedTopics.has(rawTopic), `${folder}/${file}: unsupported authored topic ${rawTopic}`);
      assert.equal(actual, expectedTopics.get(rawTopic), `${folder}/${file}: preserve the authored subject`);
    } else {
      fallbackOnly++;
      assert.ok(PORADNA_TOPICS.includes(actual), `${folder}/${file}: canonical fallback`);
    }
    checked++;
  }
}

// Exercise the same pipeline as the static listing/filter payload, without
// writing indexes or making future/draft articles public on the real site.
const catalog = readCatalog();
const baseline = buildArticleIndexes(catalog, Date.parse("2026-12-19T15:00:00Z"));
for (const [locale, articles] of Object.entries(baseline.listings)) {
  const counts = articleTopicCounts(articles);
  const filter = (...topics) => {
    const active = new Set(topics);
    return articles.filter(article => matchesArticleTopics(article, active));
  };
  for (const topic of PORADNA_TOPICS) {
    const results = filter(topic);
    if (topic === "Technická knihovna") {
      assert.equal(results.length, 0, "No library before the first release");
      assert.equal(counts[topic], undefined);
      continue;
    }
    assert.ok(results.length > 1, locale + ": empty or single-result filter " + topic);
    assert.equal(counts[topic], results.length, locale + ": filter count for " + topic);
  }
  const stockpile = "deponie-materialu-v-arealu-povoleni-rozptylova-studie-odborny-posudek";
  for (const topic of ["Prašnost a deponie", "Rozptylové studie", "EIA a povolování"]) {
    assert.ok(filter(topic).some(a => a.slug === stockpile), locale + ": missing stockpile guidance in " + topic);
  }
  assert.ok(filter("Provozní praxe pro ekology").some(a => a.slug === "chyby-souhrnna-provozni-evidence"), locale + ": SPE");
  assert.equal(filter("Prašnost a deponie", "EIA a povolování").filter(a => a.slug === stockpile).length, 1);
  assert.equal(filter().length, articles.length);
  assert.ok(!articles.some(a => a.slug === "kalendar-povinnosti-podnikoveho-ekologa"), "Scheduled guidance stays hidden");
}
const indexes = buildArticleIndexes(catalog, Date.parse("2999-01-01"));
const technical = new Set(["Technická knihovna"]);
const series = catalog.filter(a => a.locale === "cs" && a.topics?.includes("Technická knihovna")
  && a.publishedAt && a.publishedAt < "2027-05-01").sort((a, b) => a.publishedAt.localeCompare(b.publishedAt));
assert.deepEqual(series.map(a => new Date(a.publishedAt).toLocaleDateString("sv-SE", { timeZone: "Europe/Prague" })),
  ["2027-01-08", "2027-01-25", "2027-02-05", "2027-02-22", "2027-03-05", "2027-03-22", "2027-04-14"]);
for (const article of series) {
  const release = Date.parse(article.publishedAt);
  for (const other of catalog) {
    if (article === other || !other.publishedAt) continue;
    if (article.slug === other.slug) {
      assert.notEqual(article.locale, other.locale, "Duplicate publication in one language");
      assert.equal(Date.parse(other.publishedAt), release, "Translations must launch together: " + article.slug);
      continue;
    }
    assert.ok(Math.abs(Date.parse(other.publishedAt) - release) >= 72 * 3600000, article.slug + " vs " + other.slug);
  }
  for (const locale of ["cs", "en", "de"]) {
    const visible = time => buildArticleIndexes(catalog, time).listings[locale]
      .some(a => a.slug === article.slug && matchesArticleTopics(a, technical));
    assert.equal(visible(release - 1), false, locale + "/" + article.slug);
    assert.equal(visible(release), true, locale + "/" + article.slug);
  }
}
assert.ok(indexes.listings.cs.some(a => a.slug === "kalendar-povinnosti-podnikoveho-ekologa" &&
  matchesArticleTopics(a, new Set(["Legislativa"]))), "Scheduled guidance gains secondary topics upon publication");
for (const locale of ["en", "de"]) {
  const listing = indexes.listings[locale].find(a => a.slug === "mereni-mikroklimatu-na-pracovisti-teplota-vlhkost-a-proudeni-vzduchu");
  assert.ok(listing, `${locale}: actual microclimate article`);
  assert.equal(listing.topic, "Pracovní prostředí", `${locale}: workplace filter rather than emissions`);
}
const related = getRelatedServicesForArticle("Neutral headline", "generic-article", "Pracovní prostředí", "de");
assert.ok(related.some(link => link.href === "/sluzby/pracovni-prostredi"), "Canonical subject retains the relevant inquiry path");

console.log(`PASS article topics: ${checked} sources, ${fallbackOnly} unchanged title fallbacks, canonical/EN/DE and legacy labels, prototype-safe unknowns, static filters and workplace service links`);
