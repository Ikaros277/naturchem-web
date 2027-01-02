/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { gzipSync } = require("node:zlib");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const app = path.join(root, ".next/server/app");
const load = require("./lib/load-typescript.js")();
const { poradnaPageCount, poradnaPagePath, PORADNA_PAGE_SIZE } = load(path.join(root, "src/lib/poradna-pagination.ts"));
const { localizedCanonical } = load(path.join(root, "src/lib/i18n/metadata-helpers.ts"));

function readPage(locale, route) {
  const htmlFile = path.join(app, locale + (route === "/" ? "" : route) + ".html");
  assert.equal(JSON.parse(fs.readFileSync(htmlFile.replace(/\.html$/, ".meta"), "utf8")).status ?? 200, 200, htmlFile);
  return fs.readFileSync(htmlFile, "utf8");
}
for (const locale of ["cs", "en", "de"]) {
  // Count executable modern-browser chunks, not unused legacy fallbacks or
  // scripts fetched after a user action. The rule engine alone used to add
  // over 200 kB on foreign-language entry pages.
  const guide = readPage(locale, "/nastroje/pruvodce");
  const fonts = fs.readFileSync(path.join(root, "src/lib/font.css"), "utf8");
  const hints = Array.from(guide.split("</head>")[0].matchAll(/<link [^>]+>/g), m => m[0])
    .filter(tag => tag.includes('rel="preload"') && tag.includes('as="font"'));
  assert.equal(hints.length, 2, locale + ": one preload for each local font subset");
  const urls = hints.map(tag => tag.match(/href="(\/fonts\/[^"]+\.woff2)"/)?.[1]);
  assert.equal(new Set(urls).size, 2);
  for (const [i, url] of urls.entries()) {
    assert.ok(url && fonts.includes(url) && fs.existsSync(path.join(root, "public", url)), "Stale font preload");
    assert.match(hints[i], /crossorigin="(?:anonymous)?"/i, "Match font request credentials");
  }
  const initial = new Set();
  for (const [tag, url] of guide.matchAll(/<script\b[^>]*\bsrc="(\/_next\/static\/[^"?]+\.js)(?:\?[^"]*)?"[^>]*>/g)) {
    if (!/\bnomodule\b/i.test(tag)) initial.add(url);
  }
  assert.ok(initial.size > 0, "Guide must load the interactive shell");
  let transfer = 0;
  for (const url of initial) {
    const script = fs.readFileSync(path.join(root, ".next", url.slice("/_next/".length).replace(/%5Blocale%5D/gi, "[locale]")));
    transfer += gzipSync(script).length;
  }
  assert.ok(transfer < 215000, locale + " guide: check for eagerly bundled rules (" + transfer + " B)");
  console.log("PASS " + locale + " guide: " + transfer + " B gzip of initial script tags");
  const about = readPage(locale, "/o-spolecnosti-naturchem");
  assert.equal((about.match(/class="card team-card"/g) || []).length, 2, "Only Hezina and Svátová in the public team");
  assert.doesNotMatch(about, /Žilkov|zilkova@|736\s*778\s*391/, "Removed contact must not remain in the rendered company page");
  for (const phone of ["+420603216983", "+420774100570", "+420774100572"]) {
    assert.ok(about.includes(`href="tel:${phone}"`), "Preserve the approved phone link: " + phone);
  }
  const articles = JSON.parse(fs.readFileSync(path.join(root, `public/search/poradna-listing-${locale}.json`), "utf8"));
  const found = new Set();
  for (let page = 1; page <= poradnaPageCount(articles.length); page++) {
    const route = poradnaPagePath(page);
    const html = readPage(locale, route);
    const cards = [...html.matchAll(/<a\b[^>]*class="[^"]*\barticle-list-card\b[^"]*"[^>]*>[\s\S]*?<\/a>/g)].map(match => match[0]);
    const expected = articles.slice((page - 1) * PORADNA_PAGE_SIZE, page * PORADNA_PAGE_SIZE);
    assert.equal(cards.length, expected.length, `${locale}${route}: render only this page's cards`);
    assert.ok(Buffer.byteLength(html) < 170000, `${locale}${route}: listing HTML budget 170 kB`);
    assert.ok(html.includes(`rel="canonical" href="${localizedCanonical(route, locale)}"`), "Self-canonical pagination");
    assert.ok(!/<meta name="robots" content="[^"]*noindex/.test(html), "Pagination stays crawlable/indexable");
    for (let i = 0; i < cards.length; i++) {
      assert.ok(cards[i].includes(`href="${expected[i].href}"`), "Stable chronological article order and URLs");
      assert.ok(cards[i].includes("<h2") && !cards[i].includes("<h3"), "Do not skip heading levels");
      assert.ok(cards[i].includes("<picture>") && !cards[i].includes("/_next/image"), "Static responsive article previews");
      found.add(expected[i].slug);
    }
  }
  assert.equal(found.size, articles.length, "All published articles remain reachable without JavaScript/search");
  const faq = readPage(locale, "/faq");
  const jsonld = [...faq.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
  const schema = jsonld.find(item => item["@type"] === "FAQPage");
  const visibleAnswers = (faq.match(/<details\b[^>]*class="faq-accordion"/g) || []).length;
  assert.ok(visibleAnswers > 20, "Retain the visible knowledge base");
  assert.ok(schema?.mainEntity.length > 0 && schema.mainEntity.length <= 16, "Bound redundant semantic FAQ data");
  assert.ok(Buffer.byteLength(faq) < 280000, "FAQ HTML budget 280 kB");
  console.log(`PASS ${locale}: ${articles.length} articles across ${poradnaPageCount(articles.length)} static listings; FAQ ${visibleAnswers} visible answers / ${schema.mainEntity.length} semantic examples`);
}
console.log("PASS rendered performance: pagination, discoverability, static images, metadata and bounded FAQ");
