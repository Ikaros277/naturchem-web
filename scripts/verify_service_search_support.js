/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const root = path.resolve(__dirname, "..");
const inlineSlugs = new Set(["eia-posudky-poradenstvi", "mereni-emisi", "mereni-hluku", "rozptylove-studie", "pracovni-prostredi"]);
const load = require("./lib/load-typescript.js")({
  "./service-detail.module.css": { __esModule: true, default: new Proxy({}, { get: (_, name) => String(name) }) },
  "./accredited-scope.module.css": { __esModule: true, default: new Proxy({}, { get: (_, name) => String(name) }) },
  "@/app/globals.css": {},
  "@/app/services.generated.css": {},
  "@/components/HeroPhoto": { HeroPhoto: () => React.createElement("img", { src: "/fixture.webp", alt: "" }) },
  "next/link": { __esModule: true, default: ({ children, href }) => React.createElement("a", { href }, children) },
  "next/navigation": { usePathname: () => "/" },
  "@/lib/render-inline-service-page": { createInlineServicePageExports: (_, content) => ({ Page: () => content }) }
});
const { ServicePage } = load(path.join(root, "src/components/ServicePage.tsx"));
const { getDedicatedService } = load(path.join(root, "src/lib/i18n/service-pages.ts"));
const { czechServiceSearchSupport } = load(path.join(root, "src/lib/service-search-support.ts"));
const { readContactUrlPrefill } = load(path.join(root, "src/lib/contact-url-prefill.ts"));
const { getAttachmentError } = load(path.join(root, "src/lib/attachment-validation.ts"));

function checkShiftTemplate(html, slug, locale) {
  const links = [...html.matchAll(/<a\b[^>]*href="(\/dokumenty\/podklady-mereni\/[^"]+)"[^>]*>/g)];
  assert.equal(links.length, slug === "mereni-vibraci" ? 1 : 0);
  if (!links.length) return;
  const [tag, href] = links[0];
  assert.match(tag, /\bdownload\b/);
  assert.equal(href, "/dokumenty/podklady-mereni/prehled-smeny-vibrace" + (locale === "cs" ? "" : "-" + locale) + ".xlsx");
  assert.ok(html.indexOf("data-joint-workplace-inquiry") > 0 && html.indexOf("data-joint-workplace-inquiry") < links[0].index);
  const file = fs.readFileSync(path.join(root, "public", href));
  assert.equal(file.subarray(0, 4).toString("hex"), "504b0304");
  assert.equal(getAttachmentError([{ name: path.basename(href), size: file.length,
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }]), null);
}
const { normalizeBreadcrumbJsonLd } = load(path.join(root, "src/lib/breadcrumb-jsonld.ts"));
const { localizeHref } = load(path.join(root, "src/lib/i18n/navigation.ts"));
const escape = value => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");

function checkFaqAnswers(html, page) {
  const faq = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
    .map(match => JSON.parse(match[1])).find(schema => schema["@type"] === "FAQPage");
  const cards = html.replace(/<script[\s\S]*?<\/script>/g, "").split('<details class="faq-accordion">').slice(1);
  assert.equal(faq?.mainEntity.length ?? 0, cards.length, page);
  for (const [i, card] of cards.entries()) {
    const item = faq.mainEntity[i];
    assert.ok(card.includes('class="faq-accordion-summary">' + escape(item.name) + "</summary>"), page);
    for (const part of item.acceptedAnswer.text.split("\n\n")) {
      assert.ok(card.includes(escape(part)), page + ": hidden FAQ text on " + item.name);
    }
  }
}

async function main() {
  assert.equal(Object.keys(czechServiceSearchSupport).length, 26);
  for (const slug of ["akusticke-posudky", "imisni-dopady", "odborne-posudky", "mereni-tepelna-chladova-zatez", "eia-posudky-poradenstvi"]) {
    assert.equal(czechServiceSearchSupport[slug].faqItems.length, 3, "Use task-specific questions: " + slug);
  }
  for (const [slug, support] of Object.entries(czechServiceSearchSupport)) {
    const content = inlineSlugs.has(slug)
      ? load(path.join(root, "src/app/[locale]/sluzby", slug, "page.tsx")).default()
      : await getDedicatedService(slug, "cs");
    const html = renderToStaticMarkup(await ServicePage({ ...content, locale: "cs" }));
    const body = html.replace(/<script[\s\S]*?<\/script>/g, "");
    checkShiftTemplate(body, slug, "cs");
    checkFaqAnswers(html, "cs/" + slug);
    assert.equal((body.match(/<h1\b/g) || []).length, 1);
    const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(match => JSON.parse(match[1]));
    assert.equal(schemas.find(schema => schema["@type"] === "Service").url, "https://www.naturchem.cz/sluzby/" + slug + "/");
    const expectedFaq = content.faqItems ?? support.faqItems;
    if (expectedFaq) {
      assert.equal(expectedFaq.length, slug === "mereni-emisi" ? 2 : 3, "Emissions prototype removes only the repeated preparation answer; other service FAQ stay unchanged");
      const schemaFaq = schemas.find(schema => schema["@type"] === "FAQPage");
      assert.equal(schemaFaq.mainEntity.length, expectedFaq.length);
      for (const [index, item] of expectedFaq.entries()) {
        assert.ok(body.includes(escape(item.q)));
        const visibleParts = [...item.paragraphs, item.legal?.summary, item.tip].filter(Boolean);
        for (const paragraph of visibleParts) assert.ok(body.includes(escape(paragraph)), slug);
        assert.equal(schemaFaq.mainEntity[index].acceptedAnswer.text, visibleParts.join("\n\n"));
        for (const ref of item.legal?.refs ?? []) {
          assert.ok(body.includes('href="' + escape(ref.href) + '"') && body.includes(escape(ref.label)),
            "Show the source link and its purpose: " + slug);
        }
        for (const link of item.links ?? []) assert.ok(body.includes('href="' + escape(localizeHref(link.href, "cs")) + '"'), "FAQ links must be visible, not lost in the data: " + slug);
      }
    }
    if (slug === "mereni-diisokyanatu") {
      assert.doesNotMatch(body, /Kdo může provádět měření pro kategorizaci prací\?|Co je riziková práce\?/);
      assert.ok(body.includes("bezpečnostní listy potřebujete k měření diisokyanátů?"));
    }
    for (const item of schemas.find(schema => schema["@type"] === "BreadcrumbList").itemListElement) {
      assert.ok(!new URL(item.item).pathname.includes("//"), "Canonical breadcrumb paths");
    }
    const primary = slug === "mereni-vibraci" ? require("./lib/check-field-inquiry")(body, readContactUrlPrefill) : body;
    const inquiries = [...primary.matchAll(/href="([^"]*kontakt[^"]*)"/g)].map(match => match[1].replace(/&amp;/g, "&"));
    assert.equal(inquiries.length, 2, "Do not add more inquiry buttons");
    for (const href of inquiries) {
      const url = new URL(href, "https://www.naturchem.cz");
      const prefill = readContactUrlPrefill(url.search);
      assert.ok(prefill.initialServices.length, "Valid existing form option");
      assert.equal(url.hash, "#poptavkovy-formular");
      if (slug === "mereni-osvetleni") assert.deepEqual(prefill.initialServices, ["Měření osvětlení"]);
      if (slug === "mereni-diisokyanatu") assert.deepEqual(prefill.initialServices, ["Měření pracovního prostředí"], "Use the existing form service and precise request text");
      if (support.contactMessage) assert.equal(prefill.initialMessage, support.contactMessage.trim());
    }
    assert.equal(body.includes("data-service-evidence"), Boolean(support.evidence));
    if (support.evidence) {
      assert.ok(body.includes(escape(support.evidence.summary)));
      assert.ok(body.includes(escape(support.evidence.output)));
    }
    for (const locale of ["en", "de"]) {
      const localized = inlineSlugs.has(slug)
        ? load(path.join(root, "src/lib/inline-service-pages-" + locale + ".ts")).inlineServicePagesEn[slug]
        : await getDedicatedService(slug, locale);
      const localizedHtml = renderToStaticMarkup(await ServicePage({ ...localized, locale }));
      checkShiftTemplate(localizedHtml, slug, locale);
      checkFaqAnswers(localizedHtml, locale + "/" + slug);
      assert.ok(!localizedHtml.includes("data-service-evidence"), "Do not leak untranslated cases");
      assert.ok(!localizedHtml.includes("Z naší praxe"));
      if (support.faqItems) assert.ok(!localizedHtml.includes(escape(support.faqItems[0].q)));
      if (slug === "mereni-diisokyanatu") {
        assert.ok(!localizedHtml.includes(encodeURIComponent(support.contactMessage)), "Do not leak Czech inquiry text into localized pages");
        assert.ok(localizedHtml.includes('"@type":"FAQPage"'), "Existing localized FAQ stays available");
      }
    }
  }
  const { getFaqTeaserItemsForLocale } = load(path.join(root, "src/lib/i18n/faq-helpers.ts"));
  const workplaceFaq = await getFaqTeaserItemsForLocale("pracovni-prostredi", "cs", 5);
  assert.ok(workplaceFaq.some(item => item.q === "Co je riziková práce?"), "Preserve the general FAQ for other users");
  assert.ok(czechServiceSearchSupport["ghg-overovani"].faqItems[2].paragraphs[0].includes("neposkytujeme nezávislé akreditované ověření"));
  assert.ok(czechServiceSearchSupport["bezpecnostni-listy"].faqItems[0].paragraphs[0].includes("nové bezpečnostní listy"));
  assert.ok(!fs.readFileSync(path.join(root, "src/lib/team.ts"), "utf8").includes("ověřování emisí skleníkových"), "Do not imply an unconfirmed GHG authorization in the team profile");
  for (const [locale, exclusion] of [
    ["cs", "Nezajišťujeme nezávislé akreditované ověření"],
    ["en", "We do not provide independent accredited verification"],
    ["de", "Eine unabhängige akkreditierte Verifizierung"]
  ]) {
    const faqModule = load(path.join(root, "src/lib/faq" + (locale === "cs" ? "" : "-" + locale) + ".ts"));
    const question = faqModule.faqCategories.flatMap(category => category.items)
      .find(item => item.links?.some(link => link.href === "/sluzby/ghg-overovani"));
    assert.ok(question?.paragraphs.join(" ").includes(exclusion), "The confirmed GHG scope must also match the main FAQ: " + locale);
  }
  const original = { "@type": "BreadcrumbList", itemListElement: [{ item: "https://www.naturchem.cz//sluzby/?ref=//keep#part" }, { item: "https://example.com//keep" }] };
  const normalized = normalizeBreadcrumbJsonLd(original);
  assert.equal(normalized.itemListElement[0].item, "https://www.naturchem.cz/sluzby/?ref=//keep#part");
  assert.equal(normalized.itemListElement[1].item, original.itemListElement[1].item);
  assert.equal(original.itemListElement[0].item, "https://www.naturchem.cz//sluzby/?ref=//keep#part", "Do not mutate source data");
  const service = { "@type": "Service", url: "https://www.naturchem.cz//keep" };
  assert.equal(normalizeBreadcrumbJsonLd(service), service);
  const supportSource = fs.readFileSync(path.join(root, "src/lib/service-search-support.ts"), "utf8");
  const archiveSource = fs.readFileSync(path.join(root, "src/lib/archived-practice.ts"), "utf8");
  assert.ok(!/\b[A-Z]:[/\\]|\b20\d{5}\b|\/ARCHIV\/|\.pdf\b|ISPOP_\d+|@/i.test((supportSource + archiveSource).replaceAll("@/lib/", "")), "No private paths, job IDs, source PDFs, email addresses or system IDs; client attribution needs separate approval");
  const { archivedPractice, practiceNote } = load(path.join(root, "src/lib/archived-practice.ts"));
  assert.equal(Object.keys(archivedPractice).length, 40);
  assert.equal(Object.values(czechServiceSearchSupport).filter(item => item.evidence).length, 20);
  assert.deepEqual(czechServiceSearchSupport["imisni-dopady"].evidence, czechServiceSearchSupport["hlukove-studie"].evidence);
  const recycling = archivedPractice.recyclingDispersion;
  assert.equal(recycling.title, "Recyklační středisko — Jihočeský kraj, 2025");
  assert.equal(recycling.summary, "Pro plánované recyklační středisko v areálu lomu jsme zpracovali rozptylovou studii a odborný posudek. Ve výpočtu jsme zahrnuli drcení a třídění materiálu, manipulaci a související dopravu.");
  assert.deepEqual(czechServiceSearchSupport["rozptylove-studie"].evidence, practiceNote("recyclingDispersion"), "The service and reference share the expert-confirmed scope, not a second copy");
  assert.equal(practiceNote("recyclingDispersion").referenceHref, "/reference#studie-posudky");
  assert.equal(practiceNote("recyclingDispersion").photographId, undefined, "No unrelated image as proof of this study");
  assert.match(czechServiceSearchSupport["hlukove-studie"].evidence.title, /terénních úprav/, "Do not replace or misattribute the separate noise-study case");
  for (const key of Object.keys(archivedPractice)) {
    const note = practiceNote(key);
    assert.ok(note.summary.length < 260, "Keep practice notes compact");
    assert.ok(note.output.length < 100);
    assert.ok(!/získali jsme povolení|schválen|úspora|garant/i.test(note.summary + note.output), "No unsupported approval or business outcome");
  }
  for (const locale of ["cs", "en", "de"]) {
    const reference = load(path.join(root, "src/lib/reference-content" + (locale === "cs" ? "" : "-" + locale) + ".ts"));
    const groupModule = load(path.join(root, "src/lib/reference-example-groups" + (locale === "cs" ? "" : "-" + locale) + ".ts"));
    const groups = locale === "cs" ? groupModule.referenceExampleGroups : groupModule.referenceExampleGroupsEn;
    const examples = reference.referenceExamples;
    assert.equal(examples.length, 54, "All locales include the same 54 examples");
    const ids = groups.flatMap(group => group.exampleIds);
    assert.equal(new Set(ids).size, ids.length, "Each case belongs to one reference group, not several projects");
    assert.deepEqual([...ids].sort(), examples.map(item => item.id).sort(), "Every reference is reachable");
    const garage = examples.find(item => item.id === "nepruzvucnost-strop-garaz");
    const limitation = { cs: "mimo rozsah akreditace", en: "outside the scope of accreditation", de: "außerhalb des Akkreditierungsumfangs" }[locale];
    assert.ok(garage.text.includes(limitation) && garage.output.includes(limitation), "Preserve the scope of the indicative test");
    const ghg = examples.find(item => item.id === "ghg-overovani");
    assert.ok(ghg.text.includes(locale === "cs" ? "Nejde o akreditované" : locale === "en" ? "not accredited EU ETS" : "keine akkreditierte EU-ETS"), "No misleading verification reference");
    const { toReferenceExampleListing } = load(path.join(root, "src/lib/reference-example-listing.ts"));
    for (const example of examples) {
      const listing = toReferenceExampleListing(example);
      assert.equal(listing.output, example.documented ? example.output : undefined, "Only checked work products get an output label");
    }
    if (locale === "cs") {
      for (const item of Object.values(archivedPractice)) {
        const referenceItem = examples.find(example => example.id === item.id);
        assert.equal(referenceItem.text, item.summary);
        assert.equal(referenceItem.output, item.output, "Service and reference must share the same facts");
      }
    }
  }
  console.log(`PASS service support: ${Object.keys(czechServiceSearchSupport).length} pages, 20 compact evidence notes, 40 additional documented cases, consistent references, truthful scope and preserved inquiry/SEO context`);
}
main().catch(error => { console.error(error); process.exitCode = 1; });
