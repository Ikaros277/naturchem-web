/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("node:fs");
const path = require("node:path");
const cp = require("node:child_process");
const crypto = require("node:crypto");
const assert = require("node:assert/strict");
const matter = require("gray-matter");
const { renderToStaticMarkup } = require("react-dom/server");
const root = path.resolve(__dirname, "..");
const baseline = "e2b3f7180b5551a4f28af383d67eaaf7d8d3734c";
const ledgerPath = path.join(root, "naturchem-projekt/revize-poradny-2026-11-19.json");
const load = require("./lib/load-typescript")();
const { renderArticleMarkdown } = load(path.join(root, "src/components/ArticleMarkdown.tsx"));
const { parseArticleHeadingIds, parseArticleHeadingAliases } = load(path.join(root, "src/lib/article-reading.ts"));
const locales = [["cs", "articles"], ["en", "articles-en"], ["de", "articles-de"]];
const normalize = body => body.replace(/^\\(#{1,6}\s)/gm, "$1").replace(/^\\-/gm, "-").replace(/\\([\\`*_{}\[\]()#+\-.!|>])/g, "$1");
const plain = html => html.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/\s+/g, " ").trim();
const words = body => (body.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) || []).length;
const hash = body => crypto.createHash("sha256").update(body.replace(/\r\n/g, "\n").trim()).digest("hex");
const files = folder => fs.readdirSync(path.join(root, "content", folder)).filter(file => file.endsWith(".md") && !file.startsWith("_") && !/^(readme|changelog)\.md$/i.test(file));
function render(article, locale, aliases = true) {
  return renderToStaticMarkup(renderArticleMarkdown(normalize(article.content), locale, parseArticleHeadingIds(article.data.headingIds), aliases ? parseArticleHeadingAliases(article.data.headingAliases) : undefined).content);
}
function headings(article, locale) {
  return [...render(article, locale, false).matchAll(/<h[2-6]\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/h[2-6]>/g)].map(match => ({ id: match[1], title: plain(match[2]) }));
}
const stop = new Set("the and for from that this what when with your into also not und der die das den dem des ein eine einer einem fuer von mit sich bei zum zur was wie sie auf nicht co jak pro pri nebo pod podle nase ktere".split(" "));
function tokens(value) {
  return new Set(value.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().replace(/ß/g, "ss").split(/[^\p{L}\p{N}]+/u).filter(x => x.length > 2 && !stop.has(x)).map(x => x.slice(0, 5)));
}
function targetFor(old, index, oldCount, current, fallback) {
  const normalizedTitle = title => title.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase();
  const sourceHeading = title => /^(sources|quellen|legal|rechtliche|rechtsgrundlagen|factual basis|vecna opora|pravni |zdroje|souvisejici pravni|souvisejici predpis|zugehorige rechts|gesetzliche grundlagen)/.test(normalizedTitle(title));
  const sourceSection = current.find(h => sourceHeading(h.title)) ?? current[current.length - 1];
  if (sourceHeading(old.title)) return sourceSection.id;
  if (typeof fallback === "number" && fallback >= 0) return current[Math.min(fallback, current.length - 1)].id;
  const terms = tokens(old.title);
  const candidates = current.map((h, i) => {
    const other = tokens(h.title);
    const overlap = [...terms].filter(x => other.has(x)).length;
    return { i, score: overlap / Math.max(1, terms.size) };
  }).filter(candidate => current[candidate.i].id !== sourceSection.id).sort((a, b) => b.score - a.score || a.i - b.i);
  if (!candidates.length) return current[0].id;
  if (candidates[0].score > 0) return current[candidates[0].i].id;
  // Retired details land within the revised article, not on an unrelated page.
  const sectionCount = Math.max(1, current.length - 1);
  return current[Math.min(sectionCount - 1, Math.floor(index / Math.max(1, oldCount) * sectionCount))].id;
}
const mappingFixture = [{ id: "kapitola-einstufung", title: "Einstufung in Tschechien" }, { id: "kapitola-betrieb", title: "Betrieb" }, { id: "kapitola-quellen", title: "Quellen" }];
assert.equal(targetFor({ title: "Eine Pulverbeschichtungsanlage ist eine gelistete stationäre Quelle" }, 0, 12, mappingFixture), "kapitola-einstufung", "A source-category chapter must not land in the bibliography because of the word Quelle");
assert.equal(targetFor({ title: "Zugehörige Rechtsvorschriften" }, 11, 12, mappingFixture), "kapitola-quellen");
assert.equal(targetFor({ title: "Právní podklady" }, 11, 12, mappingFixture), "kapitola-quellen");
const services = {
  "pracovni-prostredi": ["Workplace measurements", "Arbeitsplatzmessungen"],
  "povoleni-provozu": ["Air-source permits", "Betriebsgenehmigungen"],
  "odborne-posudky": ["Air protection reports", "Luftreinhaltegutachten"],
  "rozptylove-studie": ["Dispersion studies", "Ausbreitungsstudien"],
  "hlukove-studie": ["Noise studies", "Lärmstudien"],
  "mereni-hluku": ["Noise measurements", "Lärmmessungen"],
  "mereni-emisi": ["Emission measurements", "Emissionsmessungen"],
  "ispop": ["ISPOP reporting", "ISPOP-Meldungen"],
  "ghg-overovani": ["Greenhouse-gas calculations", "Treibhausgasberechnungen"],
  "ippc-integrovana-povoleni": ["Integrated permit documents", "IPPC-Unterlagen"],
  "technicke-prilohy": ["Environmental project documents", "Umweltprojektunterlagen"],
  "mereni-mikroklimatu": ["Workplace climate measurements", "Arbeitsplatzklimamessungen"],
  "mereni-osvetleni": ["Lighting measurements", "Beleuchtungsmessungen"],
  "mereni-vibraci": ["Vibration measurements", "Vibrationsmessungen"],
  "mereni-tepelna-chladova-zatez": ["Heat and cold assessments", "Hitze- und Kältebeurteilungen"],
  "eia-oznameni-zameru": ["EIA notifications", "UVP-Anzeigen"],
  "chemicke-latky": ["Workplace chemical assessment", "Gefahrstoffbeurteilung"],
  "provozni-rady": ["Operating rules", "Betriebsvorschriften"]
};
function polishLinks(raw, locale) {
  let result = raw.replace(/\/sluzby\/hluk\//g, "/sluzby/mereni-hluku/").replace(/\/sluzby\/eia\//g, "/sluzby/eia-oznameni-zameru/");
  if (locale === "en") result = result.replace(/\[Discuss your requirements\]\(\/en\/kontakt\/#poptavkovy-formular\) · \[Relevant service\]\(\/en\/sluzby\/([^/]+)\/\)\./g, (_, service) => {
    assert.ok(services[service], "Specific inquiry label for " + service);
    return "[" + services[service][0] + ": request an assessment](/en/kontakt/#poptavkovy-formular) · [" + services[service][0] + "](/en/sluzby/" + service + "/).";
  });
  if (locale === "de") result = result.replace(/\[Besprechen Sie Ihren Bedarf mit uns\]\(\/de\/kontakt\/#poptavkovy-formular\) · \[Passende Leistung\]\(\/de\/sluzby\/([^/]+)\/\)\./g, (_, service) => {
    assert.ok(services[service], "Specific inquiry label for " + service);
    return "[" + services[service][1] + " anfragen](/de/kontakt/#poptavkovy-formular) · [" + services[service][1] + "](/de/sluzby/" + service + "/).";
  });
  return result;
}
function identity(data) {
  const result = {};
  for (const key of ["slug", "author", "publishedAt", "heroImage", "status", "topic"]) {
    if (Object.hasOwn(data, key)) result[key] = data[key] instanceof Date ? data[key].toISOString() : data[key];
  }
  return result;
}
const prepare = process.argv.includes("--prepare");
const check = process.argv.includes("--check");
assert.ok(prepare || check, "Use --prepare for mechanical anchor/link updates or --check for read-only verification.");
const previous = check ? JSON.parse(fs.readFileSync(ledgerPath, "utf8")) : undefined;
const rows = [], englishTargets = new Map();
for (const [locale, folder] of locales) for (const file of files(folder)) {
  const relative = "content/" + folder + "/" + file;
  const location = path.join(root, relative);
  const originalRaw = cp.execFileSync("git", ["show", baseline + ":" + relative], { cwd: root, encoding: "utf8", maxBuffer: 4 * 1024 * 1024 });
  const original = matter(originalRaw);
  const onDiskRaw = fs.readFileSync(location, "utf8");
  let raw = onDiskRaw;
  if (prepare) raw = polishLinks(raw, locale);
  let article = matter(raw);
  assert.deepEqual(identity(article.data), identity(original.data), "Preserve public identity: " + relative);
  const old = headings(original, locale), current = headings(article, locale);
  assert.ok(current.length, "A readable chapter structure: " + relative);
  const currentIds = new Set(current.map(h => h.id)), aliases = {};
  for (const [i, heading] of old.entries()) {
    if (currentIds.has(heading.id)) continue;
    const english = englishTargets.get(article.data.slug);
    const englishIndex = locale === "de" && /^[A-Za-z ,:?'’()-]+$/.test(heading.title) ? english?.[heading.id] : undefined;
    aliases[heading.id] = targetFor(heading, i, old.length, current, englishIndex);
  }
  if (locale === "en") englishTargets.set(article.data.slug, Object.fromEntries(old.map(h => [h.id, current.findIndex(n => n.id === (aliases[h.id] || h.id))])));
  if (prepare && Object.keys(aliases).length) {
    raw = raw.replace(/^headingAliases:.*\r?\n/m, "").replace(/^---\r?\n/, "---\nheadingAliases: " + JSON.stringify(aliases) + "\n");
    if (raw !== onDiskRaw) fs.writeFileSync(location, raw);
    article = matter(raw);
  } else if (prepare && raw !== onDiskRaw) fs.writeFileSync(location, raw);
  const html = render(article, locale);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(ids.length, new Set(ids).size, "Unique chapter IDs: " + relative);
  for (const h of old) assert.ok(ids.includes(h.id), "Existing chapter fragment: " + relative + "#" + h.id);
  assert.ok(article.content.trim(), "Non-empty article body: " + relative);
  const state = hash(original.content) === hash(article.content) ? "reviewed-unchanged" : "rewritten";
  const row = { locale, file, slug: article.data.slug, title: article.data.title, state, beforeWords: words(original.content), afterWords: words(article.content), bodySha256: hash(article.content), identity: identity(article.data), originalHeadingIds: old.map(h => h.id), preservedLegacyFragments: Object.keys(aliases).length, sourceUrls: [...new Set([...article.content.matchAll(/\]\((https?:\/\/[^)]+)\)/g)].map(m => m[1]).filter(url => !url.includes("naturchem.cz")))], expertReview: state === "reviewed-unchanged" ? "existing-text-unchanged" : "pending-new-wording" };
  if (check) {
    const saved = previous.articles.find(x => x.locale === locale && x.file === file);
    assert.ok(saved && saved.bodySha256 === row.bodySha256, "Review coverage and current body: " + relative);
  }
  rows.push(row);
}
assert.equal(rows.length, 246, "Complete CS/EN/DE corpus");
if (prepare) fs.writeFileSync(ledgerPath, JSON.stringify({ date: "2026-11-19", baseline, scope: "All professional articles including scheduled: CS/EN/DE", total: rows.length, pendingExpertReview: true, productionChanged: false, articles: rows }, null, 2) + "\n");
console.log(JSON.stringify({ mode: prepare ? "prepare" : "check", total: rows.length, rewritten: rows.filter(x => x.state === "rewritten").length, retained: rows.filter(x => x.state === "reviewed-unchanged").length, originalChapterTargets: rows.reduce((n, x) => n + x.originalHeadingIds.length, 0), aliases: rows.reduce((n, x) => n + x.preservedLegacyFragments, 0), maxWords: Math.max(...rows.map(x => x.afterWords)) }));
