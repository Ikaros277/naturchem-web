/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const root = path.resolve(__dirname, "..");
const css = { __esModule: true, default: new Proxy({}, { get: (_, name) => String(name) }) };
const load = require("./lib/load-typescript")({
  "./service-detail.module.css": css, "./accredited-scope.module.css": css,
  "@/app/services.generated.css": {},
  "@/components/HeroPhoto": { HeroPhoto: () => React.createElement("img", { src: "/fixture.webp", alt: "" }) },
  "next/link": { __esModule: true, default: ({ children, href }) => React.createElement("a", { href }, children) },
  "next/navigation": { usePathname: () => "/" },
});
const { getPageContentRevision } = load(path.join(root, "src/lib/page-content-revisions.ts"));
const { buildSalesCatalogPageSchema } = load(path.join(root, "src/lib/sales-product-schema.ts"));
const { pcfElettronicaProducts } = load(path.join(root, "src/lib/pcf-elettronica-catalog.ts"));
const { referencePhotographs, getReferencePhotographSources } = load(path.join(root, "src/lib/reference-photographs.ts"));
const { referenceExamples } = load(path.join(root, "src/lib/reference-content.ts"));
const { getCzechServiceSearchSupport } = load(path.join(root, "src/lib/service-search-support.ts"));
const { getDedicatedService } = load(path.join(root, "src/lib/i18n/service-pages.ts"));
const { ServicePage } = load(path.join(root, "src/components/ServicePage.tsx"));
const { getServiceInquiryIntent } = load(path.join(root, "src/lib/service-commercial-intent.ts"));
const { seoLandings, getSeoLanding } = load(path.join(root, "src/lib/seo-landings.ts"));
const { DemandLandingLayout } = load(path.join(root, "src/components/DemandLandingLayout.tsx"));
const { contactUrl } = load(path.join(root, "src/lib/contact-url.ts"));
const { readContactUrlPrefill } = load(path.join(root, "src/lib/contact-url-prefill.ts"));
const { getSeoLanding: getLocalizedLanding } = load(path.join(root, "src/lib/i18n/content.ts"));
const { localizeHref } = load(path.join(root, "src/lib/i18n/navigation.ts"));
const { getRelatedServicesForArticle } = load(path.join(root, "src/lib/poradna-service-links.ts"));
const escape = value => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;");

const noiseComparisonSlug = "kdy-je-potreba-hlukova-studie-a-kdy-mereni-hluku";
const occupancyNoiseSlug = "mereni-hluku-ke-kolaudaci";
const noiseMeasurementLabels = {
  cs: "Poptat měření hluku",
  en: "Request a noise measurement",
  de: "Lärmmessung anfragen"
};

function assertNoiseInquiry(href, locale, expectedServices, expectedCategory) {
  const url = new URL(href, "https://www.naturchem.cz");
  assert.equal(url.pathname, localizeHref("/kontakt", locale));
  assert.equal(url.hash, "#poptavkovy-formular");
  const prefill = readContactUrlPrefill(url.search);
  assert.deepEqual(prefill.initialServices, expectedServices, href);
  assert.equal(prefill.initialCategory ?? "nevim", expectedCategory, href);
  assert.equal(prefill.initialMessage, "", "Keep the required request description empty for the visitor");
}

function formLinks(markup) {
  return [...markup.matchAll(/href="([^"]*\/kontakt\/[^"]*#poptavkovy-formular)"/g)].map(match => match[1].replaceAll("&amp;", "&"));
}

const workplaceLandingSlug = "mereni-pracovniho-prostredi-kategorizace-praci";
const contextualServiceLinks = {
  [workplaceLandingSlug]: {
    note: "workplace-factors",
    links: [["/sluzby/mereni-mikroklimatu/", "měření mikroklimatu"], ["/sluzby/mereni-vibraci/", "měření vibrací"]]
  },
  "sluzby/povoleni-provozu": {
    note: "dispersion",
    links: [["/sluzby/rozptylove-studie/", "rozptylovou studii"]]
  }
};

function assertContextualServiceLinks(html, route, locale) {
  const { note, links } = contextualServiceLinks[route];
  const main = html.match(/<main\b[^>]*>[\s\S]*?<\/main>/)?.[0];
  assert.ok(main, route + " main content");
  if (locale !== "cs" && route !== workplaceLandingSlug) {
    assert.ok(!main.includes("data-service-context"), "Keep the other English and German offers unchanged");
    return;
  }
  const overview = main.match(/<section\b[^>]*aria-labelledby="service-overview-heading"[^>]*>[\s\S]*?<\/section>/)?.[0];
  // The neighbouring quote panel has an optional checklist. Context links
  // must be in the offer itself, before that panel or any disclosure.
  const offer = overview?.split(/<aside\b[^>]*\bid="podklady"|<details\b/, 1)[0];
  assert.ok(offer, route + ": missing visible offer");
  const paragraph = offer.match(new RegExp('<p\\b[^>]*data-service-context="' + note + '"[^>]*>([\\s\\S]*?)<\\/p>'))?.[1];
  assert.ok(paragraph, "The links belong within the explanatory paragraph");
  const translatedLabels = {
    en: ["microclimate measurements", "vibration measurements"],
    de: ["Klimamessungen", "Vibrationsmessungen"]
  };
  const expected = links.map(([url, label], index) => [localizeHref(url, locale), translatedLabels[locale]?.[index] ?? label]);
  assert.deepEqual([...paragraph.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/g)].map(match => match.slice(1)), expected);
  if (route === workplaceLandingSlug) {
    const roles = {
      cs: /druhé kategorie[^.]*zaměstnavatel[^.]*oznámí[^.]*\. O zařazení do třetí nebo čtvrté kategorie rozhoduje tento orgán/,
      en: /employer normally assigns work to category 2[^.]*notifies[^.]*\. The authority decides on categories 3 and 4/,
      de: /Arbeitgeber[^.]*Kategorie 2[^.]*meldet[^.]*\. Über die Einstufung in Kategorie 3 oder 4 entscheidet die Behörde/
    };
    assert.match(main, roles[locale], locale + ": distinguish notification by the employer from a public authority decision");
    assert.doesNotMatch(main, /Měření potřebujete při zařazení nových prací|You need measurements when classifying new jobs|Messungen benötigen Sie bei der Einstufung neuer Arbeiten/);
  }
  assert.equal(formLinks(main).length, 2, "Retain the two existing ways to submit an inquiry");
}

async function main() {
  for (const locale of ["cs", "en", "de"]) {
    const occupancy = await getLocalizedLanding(occupancyNoiseSlug, locale);
    const contactHref = localizeHref(contactUrl(occupancy.contactService), locale);
    const body = renderToStaticMarkup(await DemandLandingLayout({ landing: occupancy, locale, schemas: null, contactHref, faq: occupancy.faq }));
    assert.equal(formLinks(body).length, 2);
    for (const href of formLinks(body)) assertNoiseInquiry(href, locale, ["Měření hluku a akustika"], "mereni");
    assert.ok(body.includes("<span>" + noiseMeasurementLabels[locale] + "<small>"), "Measurement button must describe its prefilled service");
    assert.ok(body.includes('href="' + localizeHref("/sluzby/hlukove-studie", locale) + '"'), "Keep the separate path for noise studies");

    const directory = locale === "cs" ? "articles" : "articles-" + locale;
    const comparison = fs.readFileSync(path.join(root, "content", directory, noiseComparisonSlug + ".md"), "utf8");
    const links = [...comparison.matchAll(/\]\((\/(?:(?:en|de)\/)?kontakt\/[^()\s]*#poptavkovy-formular)\)/g)];
    assert.equal(links.length, 1, "Preserve one direct inquiry from the comparison article");
    assert.equal(links[0][1], localizeHref("/kontakt#poptavkovy-formular", locale));
    assertNoiseInquiry(links[0][1], locale, [], "nevim");
  }
  const explicitStudy = readContactUrlPrefill(new URL(contactUrl("Hlukové studie"), "https://www.naturchem.cz").search);
  assert.deepEqual(explicitStudy.initialServices, ["Hlukové studie"], "A dedicated study inquiry retains its exact prefill");
  assert.equal(explicitStudy.initialCategory, "studie");

  const approvalArticle = "kolaudace-vyrobni-haly-provozovny-khs-mereni";
  for (const locale of ["cs", "en", "de"]) {
    const approvalLinks = getRelatedServicesForArticle("Kolaudace haly: měření pro KHS a podklady", approvalArticle, "Pracovní prostředí", locale);
    assert.deepEqual(approvalLinks.map(link => link.href), ["/mereni-pro-kolaudaci", "/sluzby/pracovni-prostredi", "/sluzby/mereni-osvetleni"], "Whole-building inquiry must not be narrowed to noise only or chemical administration");
    assert.equal(new Set(approvalLinks.map(link => link.href)).size, approvalLinks.length);
    assert.ok(!approvalLinks[0].title.startsWith("/"), "The priority link has a customer-facing localized label");
    // Keep the genuinely noise-specific approval article on its specific path.
    const noiseApproval = getRelatedServicesForArticle("Hluk z tepelných čerpadel a VZT před kolaudací", "hluk-z-tepelnych-cerpadel-a-vzt-jednotek-co-resit-pred-kolaudaci", "Hluk a vibrace", locale);
    assert.equal(noiseApproval[0].href, "/mereni-hluku-ke-kolaudaci");
  }
  const noiseLanding = getSeoLanding("mereni-hluku-praha");
  const nextSteps = seoLandings.flatMap(landing => landing.sections.filter(section => section.nextStep).map(section => ({ slug: landing.slug, link: section.nextStep })));
  const approvalNextSteps = [
    { href: "/poradna/kolaudace-vyrobni-haly-provozovny-khs-mereni", label: "Jaká měření řešit u výrobní haly" },
    { href: "/mereni-hluku-ke-kolaudaci", label: "Kdy řešit měření a kdy hlukovou studii" }
  ];
  const vibrationPath = "/sluzby/mereni-vibraci";
  assert.deepEqual(nextSteps, [
    { slug: "podklady-pro-khs", link: { href: vibrationPath, label: "Měření vibrací pro kategorizaci prací" } },
    ...approvalNextSteps.map(link => ({ slug: "mereni-pro-kolaudaci", link })),
    { slug: "mereni-nove-haly", link: { href: vibrationPath, label: "Měření vibrací u řidičů VZV a při práci s nářadím" } },
    { slug: "pro-stavebni-firmy", link: { href: "/sluzby/technicke-prilohy", label: "Podklady pro projektanta" } },
    { slug: "pro-stavebni-firmy", link: { href: "/sluzby/vypocty-osvetleni", label: "Výpočty osvětlení" } },
    { slug: "pro-stavebni-firmy", link: { href: "/mereni-nove-haly", label: "Měření před předáním haly" } },
    { slug: "mereni-hluku-praha", link: { href: "/sluzby/hlukove-studie", label: "Nabídka hlukových studií" } }
  ]);
  const renderLanding = async locale => renderToStaticMarkup(await DemandLandingLayout({ landing: noiseLanding, locale, schemas: null, contactHref: contactUrl(noiseLanding.contactService), faq: noiseLanding.faq }));
  const landingHtml = await renderLanding("cs");
  assert.equal((landingHtml.match(/data-landing-next-step=/g) || []).length, 1);
  assert.ok(landingHtml.slice(0, landingHtml.indexOf('id="podklady"')).includes('data-landing-next-step="/sluzby/hlukove-studie"'), "Study intent has a visible, direct next step before the detailed content");
  for (const related of noiseLanding.relatedLinks) assert.ok(landingHtml.includes('href="' + related.href + '/"'), "Preserve existing destinations: " + related.href);
  for (const locale of ["en", "de"]) {
    const translatedHtml = await renderLanding(locale);
    assert.ok(!translatedHtml.includes("data-landing-next-step"), "Do not leak the Czech pilot link into translations");
    assert.equal(getPageContentRevision("/mereni-hluku-praha", locale), undefined);
  }
  assert.equal(getPageContentRevision("/mereni-hluku-praha", "cs").toISOString(), "2026-10-29T00:00:00.000Z");
  assert.deepEqual(seoLandings.filter(landing => landing.sections.some(section => section.checklist)).map(landing => landing.slug), [
    "mereni-pro-kolaudaci", "mereni-nove-haly"
  ], "Only the two Czech building/production scenarios get a checklist");
  for (const slug of ["mereni-pro-kolaudaci", "mereni-nove-haly"]) {
    const landing = getSeoLanding(slug);
    for (const locale of ["cs", "en", "de"]) {
      const body = renderToStaticMarkup(await DemandLandingLayout({ landing, locale, schemas: null, contactHref: contactUrl(landing.contactService), faq: landing.faq }));
      const approvalPilot = locale === "cs" && slug === "mereni-pro-kolaudaci";
      assert.equal(body.includes('data-approval-pilot="schematic"'), approvalPilot, "Pilot applies to just the Czech approval page");
      const panel = body.match(/<aside[^>]*id="podklady"[^>]*>([\s\S]*?)<\/aside>/)?.[1];
      assert.ok(panel, slug + " inquiry panel");
      if (locale === "cs") {
        const checklist = panel.match(/<ul[^>]*data-landing-docs-checklist[^>]*>([\s\S]*?)<\/ul>/)?.[1];
        assert.ok(checklist, slug + " scannable checklist");
        assert.equal((checklist.match(/<li>/g) || []).length, 3);
        assert.match(panel, /Chybějící podklady s Vámi upřesníme/);
        const beforeInquiry = body.slice(0, body.indexOf('id="podklady"'));
        const nextStepHrefs = [...body.matchAll(/data-landing-next-step="([^"]+)"/g)].map(match => match[1]);
        assert.deepEqual(nextStepHrefs, approvalPilot ? approvalNextSteps.map(link => link.href) : [vibrationPath], "Keep contextual routes within the corresponding technical sections");
        if (slug === "mereni-pro-kolaudaci") assert.match(panel, /Pokud požadavek úřadu ještě nemáte/);
        if (approvalPilot) {
          assert.match(body, /<h1 id="service-title">Měření pro kolaudaci<\/h1>/);
          assert.match(beforeInquiry, /Výsledky předáme v protokolech z měření/);
          const diagram = beforeInquiry.match(/<figure\b[^>]*data-approval-diagram[^>]*>[\s\S]*?<\/figure>/)?.[0];
          assert.ok(diagram, "Show one illustration of the scope before the inquiry");
          assert.deepEqual([...diagram.matchAll(/data-area="([^"]+)"/g)].map(match => match[1]), ["noise", "light", "work"]);
          assert.match(diagram, /Ilustrační schéma/);
          assert.ok(!beforeInquiry.includes("data-landing-next-step"), "Do not repeat full technical link labels before the inquiry");
          assert.ok(beforeInquiry.includes('id="kolaudace-reference-title"'), "Scope and verified outcome appear before the request for documents");
          assert.match(beforeInquiry, /85 cm/);
          assert.match(beforeInquiry, /Vlastní osvětlení strojů/);
          assert.deepEqual([...body.matchAll(/<details\b[^>]*data-practice-case="([^"]+)"/g)].map(match => match[1]),
            ["osvetleni-prodejna-tisku", "osvetleni-samoobsluha"], "Keep both shop examples accessible below the hall case");
          const inquiryLinks = [...body.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/g)]
            .map(match => new URL(match[1].replaceAll("&amp;", "&"), "https://www.naturchem.cz"))
            .filter(url => url.pathname.replace(/\/$/, "") === "/kontakt" && url.hash === "#poptavkovy-formular");
          assert.equal(inquiryLinks.length, 2, "No extra inquiry CTA");
        }
        assert.ok(panel.includes('href="' + escape(contactUrl(landing.contactService)) + '"'), "Same inquiry URL and selected service");
        assert.equal(body.includes('href="/reference/#reference-hala-pp"'), slug === "mereni-nove-haly");
      } else {
        assert.ok(!body.includes("data-landing-docs-checklist") && !body.includes("data-landing-case-link") && !body.includes("data-landing-next-step"), "Keep EN/DE unchanged");
        assert.ok(!body.includes("data-practice-case"), "No Czech examples on translated landing pages");
      }
    }
  }
  assert.ok(referenceExamples.some(example => example.id === "hala-pp" && example.documented));
  assert.ok(referencePhotographs.some(photo => photo.exampleId === "hala-pp" && photo.relationship === "case"));
  for (const slug of ["podklady-pro-khs", "mereni-nove-haly"]) {
    const landing = getSeoLanding(slug);
    for (const locale of ["cs", "en", "de"]) {
      const body = renderToStaticMarkup(await DemandLandingLayout({ landing, locale, schemas: null, contactHref: contactUrl(landing.contactService), faq: landing.faq }));
      const overview = body.split('id="podklady"')[0];
      assert.equal(overview.split('href="' + vibrationPath + '/"').length - 1, locale === "cs" ? 1 : 0, slug + ": one contextual Czech link to workplace vibration measurements");
      assert.ok(body.includes('href="' + escape(contactUrl(landing.contactService)) + '"'), slug + ": preserve the original inquiry");
    }
  }
  const localNoise = getSeoLanding("mereni-hluku-ceske-budejovice");
  for (const locale of ["cs", "en", "de"]) {
    const body = renderToStaticMarkup(await DemandLandingLayout({ landing: localNoise, locale, schemas: null, contactHref: contactUrl(localNoise.contactService), faq: localNoise.faq }));
    const hero = body.slice(0, body.indexOf("</section>"));
    if (locale === "cs") {
      assert.match(hero, /href="\/sluzby\/hlukove-studie\/"[^>]*data-regional-study-link/);
      assert.match(hero, /<a href="\/sluzby\/mereni-vibraci\/"[^>]*>Měření vibrací na pracovišti<\/a>/, "Visitors arriving for vibrations can switch before the noise brief");
      assert.match(hero, /<span>Poptat měření hluku<small>/);
      const directInquiry = new URL(hero.match(/href="([^"]*kontakt[^"]*)"/)[1], "https://www.naturchem.cz");
      assert.equal(directInquiry.hash, "#poptavkovy-formular");
      assert.deepEqual(readContactUrlPrefill(directInquiry.search).initialServices, ["Měření hluku a akustika"]);
      const fieldCase = body.match(/<details\b[^>]*data-practice-case="lesni-provoz-hluk-vibrace"[^>]*>[\s\S]*?<\/details>/)?.[0];
      assert.ok(fieldCase, "Keep the local workplace case on the noise page");
      assert.match(fieldCase, /^<details\b[^>]*\sopen(?:[=>\s])/, "Show the paired enquiry without requiring an extra click");
      assert.ok(fieldCase.includes('href="/sluzby/mereni-vibraci/"'));
      const joint = new URL(fieldCase.match(/href="([^"]*kontakt[^"]*)"/)[1].replaceAll("&amp;", "&"), "https://www.naturchem.cz");
      assert.equal(joint.pathname + joint.hash, "/kontakt/#poptavkovy-formular");
      const prefill = readContactUrlPrefill(joint.search);
      assert.deepEqual(prefill.initialServices, ["Měření vibrací", "Měření hluku a akustika"]);
      assert.match(prefill.initialMessage, /měření při práci v terénu.*činnosti během směny/);
    } else {
      assert.ok(!hero.includes("data-regional-study-link"), "Czech regional pilot must not change other locales");
      assert.ok(!hero.includes("mereni-vibraci"), "Limit the new shortcut to the Czech regional page");
      assert.ok(!body.includes("lesni-provoz-hluk-vibrace"));
    }
  }
  for (const locale of ["cs", "en", "de"]) {
    for (const product of pcfElettronicaProducts) {
      const route = "/prodej/pcf-elettronica/" + product.slug;
      const pageUrl = "https://www.naturchem.cz" + (locale === "cs" ? "" : "/" + locale) + route + "/";
      const schema = buildSalesCatalogPageSchema({ product, brand: { name: "PCF Elettronica", website: "https://www.pcfelettronica.it/" }, pageUrl });
      assert.equal(schema["@type"], "WebPage");
      assert.equal(schema.url, pageUrl);
      assert.equal(schema.about.name, product.title);
      assert.equal(schema.about.sameAs, product.sourceUrl);
      assert.equal(schema.mentions["@type"], "Brand");
      assert.equal(schema.publisher["@id"], "https://www.naturchem.cz/#organization");
      assert.doesNotMatch(JSON.stringify(schema), /"(?:offers|price|review|aggregateRating)"|"@type":"Product/);
      assert.equal(getPageContentRevision(route, locale).toISOString(), "2026-10-26T00:00:00.000Z");
    }
    assert.equal(getPageContentRevision("/kontakt", locale)?.toISOString(), locale === "cs" ? "2027-01-02T00:00:00.000Z" : "2027-01-01T00:00:00.000Z");
    for (const route of ["/", "/sluzby", "/sluzby/mereni-hluku", "/mereni-hluku-havlickuv-brod"])
      assert.equal(getPageContentRevision(route, locale)?.toISOString(), locale === "cs" && route === "/sluzby/mereni-hluku" ? "2026-12-31T00:00:00.000Z" : "2026-12-26T23:00:00.000Z");
    for (const route of ["/sluzby/hlukove-studie", "/prodej", "/prodej/pcf-elettronica", "/prodej/pcf-elettronica/missing", "/poradna", "/sluzby/rozptylove-studie"])
      assert.equal(getPageContentRevision(route, locale)?.toISOString(),
        locale === "cs" && route === "/sluzby/hlukove-studie" ? "2027-01-02T00:00:00.000Z" : undefined,
        "Check actual content revision: " + route);
  }
  for (const [slug, id] of [["mereni-vibraci", "kovovyroba-vibrace"], ["mereni-mikroklimatu", "hala-pp"]]) {
    const evidence = getCzechServiceSearchSupport(slug).evidence;
    const example = referenceExamples.find(item => item.id === id);
    const photo = referencePhotographs.find(item => item.exampleId === id);
    const sources = getReferencePhotographSources(photo);
    assert.ok(example.documented && photo.relationship === "case");
    assert.equal(evidence.summary, example.text);
    assert.equal(evidence.output, example.output);
    assert.equal(evidence.photographId, id);
    assert.equal(evidence.referenceHref, "/reference#reference-" + id);
    const content = await getDedicatedService(slug, "cs");
    const body = renderToStaticMarkup(await ServicePage({ ...content, locale: "cs" })).replace(/<script[\s\S]*?<\/script>/g, "");
    assert.ok(body.includes('data-service-reference-photo="' + id + '"'));
    assert.ok(body.includes('src="' + sources.src + '"') && body.includes(escape(photo.alt)));
    const image = body.match(new RegExp('<img[^>]*src="' + sources.src + '"[^>]*>'))[0];
    assert.match(image, /loading="lazy"/);
    assert.match(image, /decoding="async"/);
    assert.match(image, /fetchPriority="low"/i);
    assert.ok(!body.includes("/_next/image"));
    const intent = getServiceInquiryIntent(slug);
    assert.ok(body.includes(escape(intent.quoteBasis)));
    const primary = slug === "mereni-vibraci" ? require("./lib/check-field-inquiry")(body, readContactUrlPrefill) : body;
    const inquiryHrefs = [...primary.matchAll(/href="([^"]*kontakt[^"]*)"/g)].map(match => match[1].replaceAll("&amp;", "&"));
    assert.equal(inquiryHrefs.length, 2);
    for (const href of inquiryHrefs) {
      const url = new URL(href, "https://www.naturchem.cz");
      assert.equal(readContactUrlPrefill(url.search).initialMessage, intent.contactMessage.trim());
      assert.equal(url.hash, "#poptavkovy-formular");
    }
    const updated = slug === "mereni-vibraci" ? "2026-12-26T23:00:00.000Z" : "2026-10-26T00:00:00.000Z";
    assert.equal(getPageContentRevision("/sluzby/" + slug, "cs").toISOString(), "2026-12-31T00:00:00.000Z");
    for (const locale of ["en", "de"]) {
      assert.equal(getPageContentRevision("/sluzby/" + slug, locale)?.toISOString(), slug === "mereni-vibraci" ? updated : undefined);
    }
  }
  assert.ok(!fs.readFileSync(path.join(root, "src/lib/page-content-revisions.ts"), "utf8").includes("Date.now"));
  if (process.argv.includes("--rendered")) {
    const emissionsTitles = { cs: "Autorizované měření emisí", en: "Stack emission measurements in Czechia", de: "Emissionsmessungen in Tschechien" };
    const emissionsPath = "/sluzby/mereni-emisi";
    for (const [locale, title] of Object.entries(emissionsTitles)) {
      const html = fs.readFileSync(path.join(root, ".next/server/app", locale, "sluzby/mereni-emisi.html"), "utf8");
      assert.equal(html.match(/<h1\b[^>]*>([^<]+)<\/h1>/)?.[1], title);
      assert.equal(html.match(/<title>([^<]+)<\/title>/)?.[1], title + " | NATURCHEM");
      assert.ok(html.includes('rel="canonical" href="https://www.naturchem.cz' + localizeHref(emissionsPath, locale) + '"'));
      assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/);
      assert.deepEqual([...html.matchAll(/<link[^>]*rel="alternate"[^>]*hrefLang="([^"]+)"[^>]*href="([^"]+)"[^>]*>/gi)].map(match => match.slice(1)), [
        ...["cs", "en", "de"].map(lang => [lang, "https://www.naturchem.cz" + localizeHref(emissionsPath, lang)]),
        ["x-default", "https://www.naturchem.cz" + localizeHref(emissionsPath, "cs")],
      ]);
      if (locale === "cs") {
        assert.match(html, /<meta name="description" content="Provádíme jednorázové měření emisí z kotelen, lakoven a dalších stacionárních zdrojů\. Předáme protokol s výsledky a vyhodnocením\."/);
        const panel = html.match(/<aside[^>]*id="podklady"[^>]*>[\s\S]*?<\/aside>/)?.[0];
        assert.ok(panel, "The Czech emissions service retains its inquiry panel");
        const [inquiry] = formLinks(panel);
        assert.equal(formLinks(panel).length, 1);
        const url = new URL(inquiry, "https://www.naturchem.cz");
        assert.equal(url.pathname, localizeHref("/kontakt", locale));
        assert.deepEqual(readContactUrlPrefill(url.search).initialServices, ["Měření emisí"]);
      }
    }
    for (const locale of ["cs", "en", "de"]) {
      const comparison = fs.readFileSync(path.join(root, ".next/server/app", locale, "poradna", noiseComparisonSlug + ".html"), "utf8");
      const article = comparison.match(/<article\b[^>]*>[\s\S]*?<\/article>/)?.[0];
      assert.ok(article, "Read the rendered article, not the shared site header");
      assert.deepEqual(formLinks(article), [localizeHref("/kontakt#poptavkovy-formular", locale)]);
    }
    for (const locale of ["cs", "en", "de"]) {
      const home = fs.readFileSync(path.join(root, ".next/server/app", locale + ".html"), "utf8");
      const coverage = { cs: /cel(?:é|ou) ČR/, en: /across Czechia/, de: /ganz Tschechien/ }[locale];
      const directory = path.join(root, ".next/server/app", locale);
      const mainContent = html => (html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "")
        .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
      for (const route of ["", "sluzby", "kontakt"]) {
        const html = route ? fs.readFileSync(path.join(directory, route + ".html"), "utf8") : home;
        assert.match(mainContent(html).replace(/<[^>]+>/g, " "), coverage, locale + "/" + route + ": national coverage in main content");
      }
      const serviceDir = path.join(directory, "sluzby");
      const services = fs.readdirSync(serviceDir).filter(file => file.endsWith(".html"));
      assert.ok(services.length >= 27);
      for (const file of services) {
        const main = mainContent(fs.readFileSync(path.join(serviceDir, file), "utf8"));
        const intro = main.split(/<h1\b/)[0];
        const label = intro.match(/<p\b[^>]*data-service-coverage="CZ"[^>]*>([^<]+)<\/p>/)?.[1];
        assert.match(label ?? "", coverage, locale + "/" + file + ": national coverage above service title");
        if (file === "pracovni-prostredi.html") {
          for (const slug of ["mereni-vibraci", "mereni-osvetleni", "mereni-mikroklimatu"]) {
            const href = localizeHref("/sluzby/" + slug, locale);
            assert.ok(main.includes('href="' + href + '"'), "Workplace tile must lead to a page linking to " + href);
          }
        }
        if (file === "mereni-hluku.html") {
          const links = [...main.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map(m => m[1]);
          for (const city of ["praha", "havlickuv-brod", "ceske-budejovice"]) {
            const href = localizeHref("/mereni-hluku-" + city, locale);
            assert.equal(links.filter(link => link === href).length, 1, "One link to " + href);
          }
        }
      }
      const offer = mainContent(home).split('id="home-offer-heading"')[1]?.split("</section>")[0];
      assert.ok(offer, locale + ": missing homepage service section");
      const cards = offer.split("</ul>")[0];
      assert.equal((cards.match(/<a\b/g) || []).length, 7, "One catalogue link and six cards");
      assert.equal((offer.match(/<a\b/g) || []).length, locale === "cs" ? 9 : 8, "No extra link rows after the cards and regional information");
      const localLab = home.match(/<aside\b[^>]*id="laborator-ceske-budejovice"[\s\S]*?<\/aside>/)?.[0];
      if (locale === "cs") {
        assert.ok(localLab, "Czech homepage must show the verified regional lab");
        assert.match(localLab, /<h3 id="home-regional-lab-heading">Měření a studie v celé ČR<\/h3>/);
        assert.match(localLab, /v Plzni[^<]+v Jihlavě[^<]+v Praze/);
        assert.equal((localLab.match(/<a\b/g) || []).length, 2, "Keep only the lab and contact links with the map");
        assert.match(localLab, /Rudolfovská 119\/57, České Budějovice/, "Retain the exact laboratory address");
        assert.match(localLab, /href="\/jihocesky-kraj\/"/);
        assert.match(localLab, /href="\/kontakt\/"/);
      } else {
        assert.equal(localLab, undefined, "Czech regional pilot must not leak into translations");
      }
    }
    for (const locale of ["cs", "en", "de"]) {
      const article = fs.readFileSync(path.join(root, ".next/server/app", locale, "poradna", approvalArticle + ".html"), "utf8");
      const related = article.match(/<section\b[^>]*class="content-block article-related-services"[\s\S]*?<\/section>/)?.[0];
      assert.ok(related, "Approval article retains the related-services region");
      assert.equal(related.match(/href="([^"]+)"/)?.[1], (locale === "cs" ? "" : "/" + locale) + "/mereni-pro-kolaudaci/", "Rendered first link matches the complete approval service");
      assert.ok(related.includes('href="' + (locale === "cs" ? "" : "/" + locale) + '/sluzby/mereni-osvetleni/"'));
    }
    for (const locale of ["cs", "en", "de"]) for (const route of Object.keys(contextualServiceLinks)) {
      const html = fs.readFileSync(path.join(root, ".next/server/app", locale, route + ".html"), "utf8");
      assertContextualServiceLinks(html, route, locale);
      assert.ok(html.includes('rel="canonical" href="https://www.naturchem.cz' + localizeHref("/" + route, locale) + '"'));
      assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/);
    }
    let renderedProducts = 0;
    for (const locale of ["cs", "en", "de"]) for (const product of pcfElettronicaProducts) {
      const html = fs.readFileSync(path.join(root, ".next/server/app", locale, "prodej/pcf-elettronica", product.slug + ".html"), "utf8");
      const schemas = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
      assert.doesNotMatch(JSON.stringify(schemas), /"@type":"Product/);
      assert.ok(schemas.some(schema => schema["@type"] === "WebPage" && schema.about?.name && schema.url.endsWith("/" + product.slug + "/")));
      assert.ok(schemas.some(schema => schema["@type"] === "BreadcrumbList"));
      renderedProducts++;
    }
    console.log("PASS rendered inquiry-only catalog:", renderedProducts, "localized product pages, WebPage and breadcrumbs without invalid Product data");
  }
  console.log("PASS search conversion: exact noise inquiry routing, truthful inquiry-only catalog, photo/case pairs and stable sitemap dates");
}
main().catch(error => { console.error(error); process.exitCode = 1; });
